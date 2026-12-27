const fs = require('fs');
const path = require('path');
const { execFile } = require('child_process');
const execFileAsync = require('util').promisify(execFile);
const { app, nativeImage, systemPreferences } = require('electron');

function clamp(val, min, max) {
  return Math.min(max, Math.max(min, val));
}

function rgbToHsl(r, g, b) {
  const rn = r / 255;
  const gn = g / 255;
  const bn = b / 255;
  const max = Math.max(rn, gn, bn);
  const min = Math.min(rn, gn, bn);
  let h = 0;
  let s = 0;
  const l = (max + min) / 2;

  if (max !== min) {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    switch (max) {
      case rn:
        h = (gn - bn) / d + (gn < bn ? 6 : 0);
        break;
      case gn:
        h = (bn - rn) / d + 2;
        break;
      default:
        h = (rn - gn) / d + 4;
        break;
    }
    h /= 6;
  }
  return { h: h * 360, s: s * 100, l: l * 100 };
}

function hslToRgb(h, s, l) {
  const hn = ((h % 360) + 360) % 360 / 360;
  const sn = clamp(s, 0, 100) / 100;
  const ln = clamp(l, 0, 100) / 100;

  if (sn === 0) {
    const v = Math.round(ln * 255);
    return { r: v, g: v, b: v };
  }

  const hue2rgb = (p, q, t) => {
    let tn = t;
    if (tn < 0) tn += 1;
    if (tn > 1) tn -= 1;
    if (tn < 1 / 6) return p + (q - p) * 6 * tn;
    if (tn < 1 / 2) return q;
    if (tn < 2 / 3) return p + (q - p) * (2 / 3 - tn) * 6;
    return p;
  };

  const q = ln < 0.5 ? ln * (1 + sn) : ln + sn - ln * sn;
  const p = 2 * ln - q;

  return {
    r: Math.round(hue2rgb(p, q, hn + 1 / 3) * 255),
    g: Math.round(hue2rgb(p, q, hn) * 255),
    b: Math.round(hue2rgb(p, q, hn - 1 / 3) * 255)
  };
}

function rgbToHex({ r, g, b }) {
  const toHex = (n) => clamp(Math.round(n), 0, 255).toString(16).padStart(2, '0');
  return `#${toHex(r)}${toHex(g)}${toHex(b)}`;
}

function rgbaStr({ r, g, b }, alpha) {
  return `rgba(${Math.round(r)}, ${Math.round(g)}, ${Math.round(b)}, ${alpha})`;
}

function hueDistance(h1, h2) {
  const diff = Math.abs(h1 - h2) % 360;
  return diff > 180 ? 360 - diff : diff;
}

async function getWindowsSystemAccent() {
  try {
    if (typeof systemPreferences.getAccentColor === 'function') {
      const hex = systemPreferences.getAccentColor(); // rrggbbaa
      if (hex && hex.length >= 6) {
        const r = parseInt(hex.slice(0, 2), 16);
        const g = parseInt(hex.slice(2, 4), 16);
        const b = parseInt(hex.slice(4, 6), 16);
        if ([r, g, b].every((n) => Number.isFinite(n))) {
          return { r, g, b };
        }
      }
    }
  } catch (_) {}

  try {
    const { stdout: out } = await execFileAsync(
      'reg',
      ['query', 'HKCU\\Software\\Microsoft\\Windows\\DWM', '/v', 'AccentColor'],
      { encoding: 'utf8', windowsHide: true, timeout: 1500 }
    );
    const match = out.match(/0x([0-9a-fA-F]+)/);
    if (match) {
      const val = parseInt(match[1], 16) >>> 0;
      return {
        r: val & 0xff,
        g: (val >> 8) & 0xff,
        b: (val >> 16) & 0xff
      };
    }
  } catch (_) {}

  return null;
}

async function findWallpaperPath() {
  const candidates = [];

  // 1. Registry WallPaper path
  try {
    const { stdout: out } = await execFileAsync(
      'reg',
      ['query', 'HKCU\\Control Panel\\Desktop', '/v', 'WallPaper'],
      { encoding: 'utf8', windowsHide: true, timeout: 1500 }
    );
    const match = out.match(/WallPaper\s+REG_SZ\s+(.+)/i);
    if (match && match[1]) {
      const regPath = match[1].trim();
      if (regPath && fs.existsSync(regPath)) {
        candidates.push(regPath);
      }
    }
  } catch (_) {}

  // 2. Windows TranscodedWallpaper cache (works for Spotlight & slideshow too)
  try {
    const appData = app.getPath('appData');
    const transcoded = path.join(appData, 'Microsoft', 'Windows', 'Themes', 'TranscodedWallpaper');
    if (fs.existsSync(transcoded)) {
      candidates.push(transcoded);
    }
  } catch (_) {}

  return candidates[0] || null;
}

function extractWallpaperColors(wallpaperPath) {
  if (!wallpaperPath) return null;

  try {
    const buffer = fs.readFileSync(wallpaperPath);
    if (!buffer || buffer.length === 0) return null;

    const img = nativeImage.createFromBuffer(buffer);
    if (img.isEmpty()) return null;

    const resized = img.resize({ width: 48, height: 48, quality: 'good' });
    const bitmap = resized.toBitmap(); // BGRA on Windows
    if (!bitmap || bitmap.length < 4) return null;

    const BIN_COUNT = 18;
    const bins = Array.from({ length: BIN_COUNT }, () => ({
      weight: 0,
      rSum: 0,
      gSum: 0,
      bSum: 0
    }));

    let avgR = 0;
    let avgG = 0;
    let avgB = 0;
    let pixelCount = 0;

    for (let i = 0; i < bitmap.length; i += 4) {
      const b = bitmap[i];
      const g = bitmap[i + 1];
      const r = bitmap[i + 2];
      const a = bitmap[i + 3];
      if (a < 128) continue;

      avgR += r;
      avgG += g;
      avgB += b;
      pixelCount++;

      const { h, s, l } = rgbToHsl(r, g, b);
      // Skip near-black, near-white, or completely desaturated pixels for accent extraction
      if (s < 12 || l < 10 || l > 90) continue;

      const satWeight = (s / 100) ** 1.35;
      const lumWeight = 1 - Math.abs(l - 52) / 52;
      const weight = Math.max(0.05, satWeight * Math.max(0.2, lumWeight));

      const binIdx = Math.floor(((h % 360) / 360) * BIN_COUNT) % BIN_COUNT;
      bins[binIdx].weight += weight;
      bins[binIdx].rSum += r * weight;
      bins[binIdx].gSum += g * weight;
      bins[binIdx].bSum += b * weight;
    }

    const sorted = bins
      .filter((bin) => bin.weight > 0)
      .sort((a, b) => b.weight - a.weight);

    if (sorted.length === 0) {
      if (pixelCount > 0) {
        return {
          primary: { r: avgR / pixelCount, g: avgG / pixelCount, b: avgB / pixelCount },
          secondary: null,
          isMonochrome: true
        };
      }
      return null;
    }

    const top = sorted[0];
    const primary = {
      r: top.rSum / top.weight,
      g: top.gSum / top.weight,
      b: top.bSum / top.weight
    };
    const primaryHsl = rgbToHsl(primary.r, primary.g, primary.b);

    let secondary = null;
    for (let i = 1; i < sorted.length; i++) {
      const candidate = {
        r: sorted[i].rSum / sorted[i].weight,
        g: sorted[i].gSum / sorted[i].weight,
        b: sorted[i].bSum / sorted[i].weight
      };
      const candHsl = rgbToHsl(candidate.r, candidate.g, candidate.b);
      if (hueDistance(primaryHsl.h, candHsl.h) >= 35) {
        secondary = candidate;
        break;
      }
    }

    return { primary, secondary, isMonochrome: false };
  } catch (err) {
    console.error('Wallpaper extraction error:', err);
    return null;
  }
}

function buildDarkPalette(primaryRgb, secondaryRgb, source) {
  const pHsl = rgbToHsl(primaryRgb.r, primaryRgb.g, primaryRgb.b);
  const isNeutral = pHsl.s < 10;

  const baseHue = pHsl.h;
  const bgSat = isNeutral ? 4 : clamp(pHsl.s * 0.28, 12, 22);
  const accentSat = isNeutral ? 8 : clamp(pHsl.s * 0.78, 38, 56);
  const accentLight = isNeutral ? 88 : 72;
  const accentHoverLight = isNeutral ? 94 : 78;

  const secHue = secondaryRgb
    ? rgbToHsl(secondaryRgb.r, secondaryRgb.g, secondaryRgb.b).h
    : (baseHue + 48) % 360;
  const secSat = secondaryRgb
    ? clamp(rgbToHsl(secondaryRgb.r, secondaryRgb.g, secondaryRgb.b).s * 0.72, 34, 54)
    : Math.max(24, accentSat * 0.85);

  const bgBase = hslToRgb(baseHue, bgSat, 9);
  const bgTitlebar = hslToRgb(baseHue, bgSat, 7);
  const bgSurface = hslToRgb(baseHue, bgSat, 13);
  const bgCard = hslToRgb(baseHue, bgSat, 15.5);
  const bgCardHover = hslToRgb(baseHue, bgSat, 19);
  const bgInput = hslToRgb(baseHue, bgSat, 10.5);

  const borderLight = hslToRgb(baseHue, Math.min(24, bgSat + 6), 94);
  const textPrimary = hslToRgb(baseHue, Math.min(18, bgSat), 95);
  const textSecondary = hslToRgb(baseHue, Math.min(16, bgSat), 64);
  const textMuted = hslToRgb(baseHue, Math.min(14, bgSat), 43);

  const accent = hslToRgb(baseHue, accentSat, accentLight);
  const accentHover = hslToRgb(baseHue, Math.min(64, accentSat + 5), accentHoverLight);
  const secondaryGlow = hslToRgb(secHue, secSat, 64);

  return {
    source,
    previewBg: rgbToHex(bgBase),
    previewAccent: rgbToHex(accent),
    vars: {
      '--bg-base': rgbToHex(bgBase),
      '--bg-titlebar': rgbToHex(bgTitlebar),
      '--bg-surface': rgbToHex(bgSurface),
      '--bg-card': rgbToHex(bgCard),
      '--bg-card-hover': rgbToHex(bgCardHover),
      '--bg-input': rgbToHex(bgInput),
      '--bg-glass': rgbaStr(bgSurface, 0.88),
      '--border-subtle': rgbaStr(borderLight, 0.075),
      '--border-strong': rgbaStr(borderLight, 0.15),
      '--text-primary': rgbToHex(textPrimary),
      '--text-secondary': rgbToHex(textSecondary),
      '--text-muted': rgbToHex(textMuted),
      '--accent': rgbToHex(accent),
      '--accent-hover': rgbToHex(accentHover),
      '--accent-text': rgbToHex(bgBase),
      '--accent-glow': rgbaStr(accent, 0.24),
      '--ambient-1': rgbaStr(accent, 0.13),
      '--ambient-2': rgbaStr(secondaryGlow, 0.09)
    }
  };
}

let cache = { key: null, theme: null };

async function getWindowsWallpaperTheme() {
  const [sysAccent, wallpaperPath] = await Promise.all([getWindowsSystemAccent(), findWallpaperPath()]);

  // Re-read the picture only when the wallpaper or accent actually changed
  let stamp = 0;
  try {
    if (wallpaperPath) stamp = (await fs.promises.stat(wallpaperPath)).mtimeMs;
  } catch (_) {}
  const key = JSON.stringify([sysAccent, wallpaperPath, stamp]);
  if (cache.key === key) return cache.theme;

  cache = { key, theme: buildTheme(sysAccent, extractWallpaperColors(wallpaperPath)) };
  return cache.theme;
}

function buildTheme(sysAccent, wallpaper) {
  if (wallpaper && !wallpaper.isMonochrome) {
    // Combine wallpaper dominant color with secondary wallpaper color (or system accent if wallpaper is single-hue)
    const secondary = wallpaper.secondary || sysAccent;
    return buildDarkPalette(wallpaper.primary, secondary, 'wallpaper');
  }

  if (sysAccent) {
    return buildDarkPalette(sysAccent, null, 'accent');
  }

  // Fallback to signature olive accent
  return buildDarkPalette({ r: 214, g: 208, b: 140 }, { r: 144, g: 184, b: 137 }, 'fallback');
}

module.exports = {
  getWindowsWallpaperTheme
};
