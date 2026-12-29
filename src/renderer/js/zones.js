// Time zone list and helpers
import { ZONE_NAMES } from './zone-names.js';
import { getLanguage, t } from './i18n.js';

const CURATED_ZONES = ZONE_NAMES.map((z) => ({
  tz: z.tz,
  // Search finds a city by its name in any of the languages
  tags: [z.tags, ...z.en, ...z.pl, ...z.uk, ...z.ru].join(' ').toLowerCase(),
  get city() { return z[getLanguage()][0]; },
  get region() { return z[getLanguage()][1]; }
}));

const curatedSet = new Set(CURATED_ZONES.map(z => z.tz));
const ALL_ZONES = [...CURATED_ZONES];
try {
  if (typeof Intl.supportedValuesOf === 'function') {
    for (const tz of Intl.supportedValuesOf('timeZone')) {
      if (!curatedSet.has(tz)) {
        const parts = tz.split('/');
        const city = parts[parts.length - 1].replace(/_/g, ' ');
        const region = parts.slice(0, -1).join(' / ').replace(/_/g, ' ');
        ALL_ZONES.push({ tz, city, get region() { return region || t('world'); }, tags: (tz + ' ' + city + ' ' + region).toLowerCase() });
      }
    }
  }
} catch (e) {}

const localTz = Intl.DateTimeFormat().resolvedOptions().timeZone || 'Europe/Warsaw';


// Timezone helpers
const partsFormats = new Map();
const abbrFormats = new Map();
function cachedFormat(cache, timeZone, options) {
  let f = cache.get(timeZone);
  if (!f) {
    f = new Intl.DateTimeFormat('en-US', { timeZone, ...options });
    cache.set(timeZone, f);
  }
  return f;
}

function getParts(date, timeZone) {
  const dtf = cachedFormat(partsFormats, timeZone, {
    hourCycle: 'h23',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit'
  });
  const out = {};
  for (const p of dtf.formatToParts(date)) out[p.type] = p.value;
  let h = Number(out.hour);
  if (h === 24) h = 0;
  return {
    year: Number(out.year),
    month: Number(out.month),
    day: Number(out.day),
    hour: h,
    minute: Number(out.minute),
    second: Number(out.second)
  };
}

function getTzOffsetMinutes(date, timeZone) {
  const p = getParts(date, timeZone);
  const asUTC = Date.UTC(p.year, p.month - 1, p.day, p.hour, p.minute, p.second);
  const utcSec = Math.floor(date.getTime() / 1000) * 1000;
  return Math.round((asUTC - utcSec) / 60000);
}

function getDayNumber(date, timeZone) {
  const p = getParts(date, timeZone);
  return Math.floor(Date.UTC(p.year, p.month - 1, p.day) / 86400000);
}

function getTzAbbr(date, timeZone) {
  try {
    const parts = cachedFormat(abbrFormats, timeZone, { timeZoneName: 'short' }).formatToParts(date);
    const tzPart = parts.find(p => p.type === 'timeZoneName');
    return tzPart ? tzPart.value : '';
  } catch {
    return '';
  }
}

function formatUtcOffset(offsetMin) {
  const sign = offsetMin >= 0 ? '+' : '−';
  const abs = Math.abs(offsetMin);
  const h = Math.floor(abs / 60);
  const m = abs % 60;
  return m === 0 ? `UTC${sign}${h}` : `UTC${sign}${h}:${String(m).padStart(2, '0')}`;
}

function formatDiffFromLocal(diffMin) {
  if (diffMin === 0) return t('hours', { h: 0 });
  const sign = diffMin > 0 ? '+' : '−';
  const abs = Math.abs(diffMin);
  const h = Math.floor(abs / 60);
  const m = abs % 60;
  return sign + (m === 0 ? t('hours', { h }) : t('hoursMinutes', { h, m }));
}

function getZoneInfo(tz) {
  const found = ALL_ZONES.find(z => z.tz === tz);
  if (found) return found;
  const city = tz.split('/').pop().replace(/_/g, ' ');
  return { tz, city, region: tz };
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

// Static dial ticks SVG

export { CURATED_ZONES, curatedSet, ALL_ZONES, localTz, getParts, getTzOffsetMinutes, getDayNumber, getTzAbbr, formatUtcOffset, formatDiffFromLocal, getZoneInfo, escapeHtml };
