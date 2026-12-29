const fs = require('fs');
const path = require('path');
const { app } = require('electron');
const { LANGUAGES } = require('./language');

const APP_DIR_NAME = 'ClientTime';

const VALID_THEMES = new Set(['olive', 'graphite', 'midnight', 'pine', 'vintage', 'windows']);

function getDataDir() {
  const dir = path.join(app.getPath('appData'), APP_DIR_NAME);
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
  return dir;
}

function getDataFilePath() {
  return path.join(getDataDir(), 'data.json');
}

function getWindowStateFilePath() {
  return path.join(getDataDir(), 'window-state.json');
}

function createDefaultState() {
  return { language: null, theme: 'olive', ambientGlow: true, clients: [] }; // language null: use the Windows language
}

// An unknown time zone would make Intl throw and stop every clock
function isValidZone(tz) {
  try {
    new Intl.DateTimeFormat('en-US', { timeZone: tz });
    return true;
  } catch (_) {
    return false;
  }
}

function sanitizeClients(list) {
  return list
    .filter((c) => c && typeof c.name === 'string' && typeof c.tz === 'string' && c.tz && isValidZone(c.tz))
    .map((c, i) => ({
      id: String(c.id || `c_${Date.now()}_${i}`),
      name: c.name,
      note: typeof c.note === 'string' ? c.note : '',
      tz: c.tz,
      color: /^#[0-9a-fA-F]{6}$/.test(c.color || '') ? c.color : '#c8b97e'
    }));
}

function sanitizeState(parsed) {
  if (!parsed || typeof parsed !== 'object') return createDefaultState();
  return {
    language: LANGUAGES.includes(parsed.language) ? parsed.language : null,
    theme: VALID_THEMES.has(parsed.theme) ? parsed.theme : 'olive',
    ambientGlow: parsed.ambientGlow !== undefined ? Boolean(parsed.ambientGlow) : true,
    clients: Array.isArray(parsed.clients) ? sanitizeClients(parsed.clients) : []
  };
}

function writeJsonAtomic(filePath, data) {
  const dir = path.dirname(filePath);
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
  const content = JSON.stringify(data, null, 2);
  const tmpPath = `${filePath}.${process.pid}.tmp`;
  try {
    fs.writeFileSync(tmpPath, content, 'utf8');
    fs.renameSync(tmpPath, filePath);
  } catch (err) {
    try {
      if (fs.existsSync(tmpPath)) fs.unlinkSync(tmpPath);
    } catch (_) {}
    fs.writeFileSync(filePath, content, 'utf8');
  }
}

// Copy data.json aside before anything could overwrite it
function backupDataFile(label) {
  const filePath = getDataFilePath();
  if (!fs.existsSync(filePath)) return;
  try {
    fs.copyFileSync(filePath, path.join(getDataDir(), `data.${label}.json`));
  } catch (err) {
    console.error('Backup failed:', err);
  }
}

function loadAppData() {
  const filePath = getDataFilePath();
  if (!fs.existsSync(filePath)) {
    const initial = createDefaultState();
    writeJsonAtomic(filePath, initial);
    return initial;
  }
  try {
    const raw = fs.readFileSync(filePath, 'utf8');
    const parsed = JSON.parse(raw);
    return sanitizeState(parsed);
  } catch (err) {
    console.error('Failed to read data.json, falling back to default:', err);
    backupDataFile(`corrupt-${Date.now()}`);
    return createDefaultState();
  }
}

function saveAppData(state) {
  const sanitized = sanitizeState(state);
  writeJsonAtomic(getDataFilePath(), sanitized);
  return sanitized;
}

function loadWindowState() {
  const filePath = getWindowStateFilePath();
  if (!fs.existsSync(filePath)) return null;
  try {
    const raw = fs.readFileSync(filePath, 'utf8');
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object') return null;
    const width = Number(parsed.width);
    const height = Number(parsed.height);
    if (!Number.isFinite(width) || !Number.isFinite(height)) return null;
    return {
      x: Number.isFinite(Number(parsed.x)) ? Math.round(Number(parsed.x)) : undefined,
      y: Number.isFinite(Number(parsed.y)) ? Math.round(Number(parsed.y)) : undefined,
      width: Math.max(520, Math.round(width)),
      height: Math.max(420, Math.round(height)),
      isMaximized: Boolean(parsed.isMaximized)
    };
  } catch (_) {
    return null;
  }
}

function saveWindowState(winState) {
  try {
    writeJsonAtomic(getWindowStateFilePath(), winState);
  } catch (err) {
    console.error('Failed to save window-state.json:', err);
  }
}

module.exports = {
  getDataDir,
  getDataFilePath,
  createDefaultState,
  sanitizeState,
  sanitizeClients,
  loadAppData,
  saveAppData,
  loadWindowState,
  saveWindowState,
  backupDataFile
};
