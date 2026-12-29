import { THEMES, THEME_VAR_KEYS } from './themes.js';
import {
  curatedSet, ALL_ZONES, localTz, getParts, getTzOffsetMinutes, getDayNumber,
  getTzAbbr, formatUtcOffset, formatDiffFromLocal, getZoneInfo, escapeHtml
} from './zones.js';
import { LANGUAGES, getLanguage, getStartLanguage, setLanguage, applyTexts, t } from './i18n.js';

const api = window.clienttime;
const EASE = 'cubic-bezier(0.22, 1, 0.36, 1)';
const HAND_COLORS = ['#c8b97e', '#8cb4d9', '#90b889', '#29c3cc', '#e8945c', '#e06c75', '#a58ce0', '#d8d6cc'];
const STORE_KEY = 'clienttime_state'; // browser fallback only

let state = { language: null, theme: 'olive', ambientGlow: true, clients: [] };
let windowsThemeCache = null;
let editingId = null;
let editorOpen = false;
let editorAnim = null;
let selectedZone = 'America/New_York';
let selectedColor = HAND_COLORS[0];
let dragId = null;
let toastTimer = null;
let tickTimer = null;

const ids = [
  'grid', 'ambientLayer', 'dayBackdrop', 'editor', 'editorTitle', 'form', 'nameInput', 'noteInput', 'zoneSearch',
  'zoneList', 'swatches', 'closeEditorBtn', 'cancelBtn', 'leftCornerPill', 'rightCornerPill', 'pillTooltip',
  'openThemeBtn', 'openLanguageBtn', 'languagePopover', 'languageList', 'themePopover', 'themeList', 'toggleGlowBtn', 'toggleGlowDot', 'exportJsonBtn', 'importJsonBtn',
  'importFileInput', 'leftGearBtn', 'openSearchBtn', 'fabAddBtn', 'searchBackdrop', 'searchModal', 'searchInput',
  'searchResults', 'toast', 'winMinBtn', 'winMaxBtn', 'winMaxIcon', 'winCloseBtn'
];
const els = Object.fromEntries(ids.map((id) => [id, document.getElementById(id)]));

const newId = () => `c_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 6)}`;
const hhmm = (p) => `${String(p.hour).padStart(2, '0')}:${String(p.minute).padStart(2, '0')}`;

// --- Persistence ---
async function loadState() {
  try {
    if (api?.storage) {
      const res = await api.storage.getState();
      if (res?.state) state = res.state;
    } else {
      const raw = localStorage.getItem(STORE_KEY);
      if (raw) state = JSON.parse(raw);
    }
  } catch (err) {
    console.error('Failed to load:', err);
  }
}

async function saveState() {
  try {
    if (api?.storage) await api.storage.saveState(state);
    else localStorage.setItem(STORE_KEY, JSON.stringify(state));
  } catch (err) {
    console.error('Failed to save:', err);
    showToast(t('toastSaveError'));
  }
}

// --- Native Window Controls ---
function updateMaximizeIcon(isMaximized) {
  if (!els.winMaxIcon) return;
  if (isMaximized) {
    els.winMaxBtn.dataset.i18nTitle = 'restore';
    els.winMaxIcon.innerHTML = `
      <rect x="2.8" y="1.2" width="6" height="6" fill="none" stroke="currentColor" stroke-width="1.05"/>
      <rect x="1.2" y="2.8" width="6" height="6" fill="var(--bg-titlebar)" stroke="currentColor" stroke-width="1.05"/>
    `;
  } else {
    els.winMaxBtn.dataset.i18nTitle = 'maximize';
    els.winMaxIcon.innerHTML = `<rect x="1.5" y="1.5" width="7" height="7" fill="none" stroke="currentColor" stroke-width="1.1"/>`;
  }
  els.winMaxBtn.title = t(els.winMaxBtn.dataset.i18nTitle);
  els.winMaxBtn.setAttribute('aria-label', els.winMaxBtn.title);
}

function setupWindowControls() {
  if (!api?.window) return;
  els.winMinBtn.addEventListener('click', () => api.window.minimize());
  els.winMaxBtn.addEventListener('click', async () => {
    const maximized = await api.window.toggleMaximize();
    updateMaximizeIcon(maximized);
  });
  els.winCloseBtn.addEventListener('click', () => {
    saveState();
    api.window.close();
  });

  api.window.isMaximized().then(updateMaximizeIcon).catch(() => {});
  api.window.onMaximizedChange(updateMaximizeIcon);
}

// --- Toast (optionally with an undo button) ---
function showToast(msg, onUndo = null) {
  els.toast.textContent = msg;
  els.toast.classList.toggle('has-action', Boolean(onUndo));
  if (onUndo) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.textContent = t('undo');
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      els.toast.classList.remove('show', 'has-action');
      onUndo();
    });
    els.toast.appendChild(btn);
  }
  els.toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(
    () => els.toast.classList.remove('show', 'has-action'),
    onUndo ? 5000 : 2000
  );
}

// --- Smooth Expanding Corner Pills (with 95ms collapse delay to prevent jitter) ---
function setupCornerPills() {
  const COLLAPSE_DELAY_MS = 95;
  const pills = [els.leftCornerPill, els.rightCornerPill].filter(Boolean);

  pills.forEach((pill) => {
    let collapseTimer = null;

    const expand = () => {
      clearTimeout(collapseTimer);
      pill.classList.add('is-expanded');
    };

    const scheduleCollapse = () => {
      clearTimeout(collapseTimer);
      collapseTimer = setTimeout(() => {
        if (!pill.matches(':hover')) {
          pill.classList.remove('is-expanded');
          els.pillTooltip.classList.remove('show');
        }
      }, COLLAPSE_DELAY_MS);
    };

    pill.addEventListener('mouseenter', expand);
    pill.addEventListener('mouseleave', scheduleCollapse);
    pill.addEventListener('focusin', expand);
    pill.addEventListener('focusout', (e) => {
      if (!pill.contains(e.relatedTarget)) {
        scheduleCollapse();
      }
    });
  });
}

// --- Corner Pill Tooltips ---
function setupPillTooltips() {
  document.querySelectorAll('[data-tooltip]').forEach((btn) => {
    btn.addEventListener('mouseenter', () => {
      const parentPill = btn.closest('.corner-pill');
      if (parentPill && !parentPill.classList.contains('is-expanded')) return;

      const rect = btn.getBoundingClientRect();
      const side = btn.dataset.side || 'right';
      els.pillTooltip.textContent = btn.dataset.tooltip;
      els.pillTooltip.style.top = (rect.top + rect.height / 2) + 'px';

      if (side === 'right') {
        els.pillTooltip.style.left = (rect.right + 12) + 'px';
        els.pillTooltip.style.right = 'auto';
      } else {
        els.pillTooltip.style.right = (window.innerWidth - rect.left + 12) + 'px';
        els.pillTooltip.style.left = 'auto';
      }
      els.pillTooltip.classList.add('show');
    });
    btn.addEventListener('mouseleave', () => {
      els.pillTooltip.classList.remove('show');
    });
    btn.addEventListener('click', () => {
      els.pillTooltip.classList.remove('show');
    });
  });
}

// --- Theme & Windows Wallpaper Palette ---
function clearDynamicThemeVars() {
  THEME_VAR_KEYS.forEach((key) => {
    document.body.style.removeProperty(key);
  });
}

async function fetchWindowsTheme() {
  if (!api?.theme?.getWindowsTheme) return null;
  try {
    windowsThemeCache = await api.theme.getWindowsTheme();
  } catch (err) {
    console.error('Failed to read Windows theme:', err);
  }
  return windowsThemeCache;
}

function applyTheme() {
  clearDynamicThemeVars();

  if (state.theme === 'windows' && windowsThemeCache && windowsThemeCache.vars) {
    document.body.setAttribute('data-theme', 'windows');
    Object.entries(windowsThemeCache.vars).forEach(([k, v]) => {
      document.body.style.setProperty(k, v);
    });
  } else {
    document.body.setAttribute('data-theme', state.theme === 'windows' ? 'olive' : state.theme);
  }

  els.ambientLayer.classList.toggle('is-off', !state.ambientGlow);
  els.toggleGlowBtn.style.background = state.ambientGlow ? 'var(--accent)' : 'var(--bg-card)';
  els.toggleGlowDot.style.transform = state.ambientGlow ? 'translateX(20px)' : 'translateX(0px)';
  renderThemeList();
}

function renderThemeList() {
  els.themeList.innerHTML = '';
  THEMES.forEach((theme) => {
    const active = state.theme === theme.id;
    const previewBg = theme.dynamic && windowsThemeCache ? windowsThemeCache.previewBg : theme.bg;
    const previewAccent = theme.dynamic && windowsThemeCache ? windowsThemeCache.previewAccent : theme.accent;

    const btn = document.createElement('button');
    btn.className = 'w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-medium border transition-colors';
    btn.style.background = active ? 'var(--bg-card-hover)' : 'var(--bg-input)';
    btn.style.borderColor = active ? 'var(--accent)' : 'var(--border-subtle)';
    btn.style.color = 'var(--text-primary)';
    btn.innerHTML = `
      <span class="flex items-center gap-2.5">
        <span class="w-4 h-4 rounded-full border border-white/20 flex items-center justify-center shrink-0" style="background:${previewBg}">
          <span class="w-2 h-2 rounded-full" style="background:${previewAccent}"></span>
        </span>
        <span>${t(theme.name)}</span>
      </span>
      ${active ? '<span style="color:var(--accent)">●</span>' : ''}
    `;
    btn.addEventListener('click', async () => {
      state.theme = theme.id;
      if (theme.id === 'windows') {
        await fetchWindowsTheme();
      }
      saveState();
      applyTheme();
    });
    els.themeList.appendChild(btn);
  });
}

// --- Language ---
function changeLanguage(id) {
  state.language = id;
  saveState();
  setLanguage(id);
  applyTexts();
  renderLanguageList();
  renderThemeList();
  renderGrid();
}

function renderLanguageList() {
  els.languageList.innerHTML = '';
  LANGUAGES.forEach(({ id, name }) => {
    const active = id === getLanguage();
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.lang = id;
    btn.className = 'w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-medium border transition-colors';
    btn.style.background = active ? 'var(--bg-card-hover)' : 'var(--bg-input)';
    btn.style.borderColor = active ? 'var(--accent)' : 'var(--border-subtle)';
    btn.style.color = 'var(--text-primary)';
    btn.innerHTML = `<span>${name}</span>${active ? '<span style="color:var(--accent)">●</span>' : ''}`;
    btn.addEventListener('click', () => changeLanguage(id));
    els.languageList.appendChild(btn);
  });
}

// --- Clock cards ---
const TICKS = Array.from({ length: 12 }, (_, i) => {
  const big = i % 3 === 0;
  return `<line class="tick" x1="60" y1="9" x2="60" y2="${big ? 18 : 14}" stroke-width="${big ? 2.6 : 1.3}" transform="rotate(${i * 30} 60 60)"/>`;
}).join('');

const PEN = '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"/></svg>';

let cards = [];

function createCard(client) {
  const card = document.createElement('div');
  card.className = 'clock-card';
  card.dataset.id = client.id;
  card.draggable = true;
  card.tabIndex = 0;
  card.innerHTML = `
    <div class="card-tools">
      <button type="button" class="tool edit" title="${t('edit')}" aria-label="${t('edit')}">${PEN}</button>
      <button type="button" class="tool del" title="${t('remove')}" aria-label="${t('remove')}">✕</button>
    </div>
    <div class="digital">--:--</div>
    <svg class="dial" viewBox="0 0 120 120" aria-hidden="true">
      <circle class="face" cx="60" cy="60" r="56"/>${TICKS}
      <line class="h" x1="60" y1="60" x2="60" y2="33" stroke-width="3.8"/>
      <line class="m" x1="60" y1="60" x2="60" y2="21" stroke-width="2.5"/>
      <line class="s" x1="60" y1="69" x2="60" y2="17" stroke="${client.color}" stroke-width="1.5" stroke-linecap="round"/>
      <circle cx="60" cy="60" r="3.4" fill="${client.color}"/>
    </svg>
    <div class="name" title="${escapeHtml(client.name)}">${escapeHtml(client.name)}</div>
    <div class="note"></div>`;

  card.querySelector('.edit').addEventListener('click', () => openEditor(client.id, card));
  card.querySelector('.del').addEventListener('click', () => deleteClient(client.id, card));
  card.addEventListener('dblclick', (e) => {
    if (!e.target.closest('.tool')) openEditor(client.id, card);
  });
  card.addEventListener('dragstart', (e) => {
    dragId = client.id;
    card.classList.add('dragging');
    e.dataTransfer.effectAllowed = 'move';
  });
  card.addEventListener('dragend', () => {
    dragId = null;
    els.grid.querySelectorAll('.clock-card').forEach((c) => c.classList.remove('dragging', 'drag-over'));
  });
  card.addEventListener('dragover', (e) => {
    e.preventDefault();
    if (dragId && dragId !== client.id) card.classList.add('drag-over');
  });
  card.addEventListener('dragleave', () => card.classList.remove('drag-over'));
  card.addEventListener('drop', (e) => {
    e.preventDefault();
    const from = state.clients.findIndex((c) => c.id === dragId);
    const to = state.clients.findIndex((c) => c.id === client.id);
    if (from < 0 || to < 0 || from === to) return;
    const [moved] = state.clients.splice(from, 1);
    state.clients.splice(to, 0, moved);
    saveState();
    renderGrid();
  });

  const $ = (sel) => card.querySelector(sel);
  return { client, el: card, digital: $('.digital'), h: $('.h'), m: $('.m'), s: $('.s'), note: $('.note') };
}

let firstRender = true;

function renderGrid() {
  // Remember where each card was, so it can glide to its new place
  const before = new Map(cards.map((c) => [c.client.id, c.el.getBoundingClientRect()]));
  cards = state.clients.map(createCard);
  els.grid.replaceChildren(...cards.map((c) => c.el));
  if (!cards.length) {
    els.grid.innerHTML = `<div class="empty"><strong>${t('emptyTitle')}</strong>${t('emptyText')}</div>`;
  }
  updateClocks();

  if (!firstRender) {
    cards.forEach(({ client, el }) => {
      const was = before.get(client.id);
      if (!was) {
        el.animate([{ opacity: 0, transform: 'scale(0.9)' }, { opacity: 1, transform: 'none' }], { duration: 300, easing: EASE });
        return;
      }
      const now = el.getBoundingClientRect();
      const dx = was.left - now.left;
      const dy = was.top - now.top;
      if (dx || dy) el.animate([{ transform: `translate(${dx}px, ${dy}px)` }, { transform: 'none' }], { duration: 320, easing: EASE });
    });
  }
  firstRender = false;
}

function updateClocks() {
  const now = new Date();
  const localOffset = getTzOffsetMinutes(now, localTz);
  const localDay = getDayNumber(now, localTz);

  cards.forEach((card) => {
    const { client } = card;
    const p = getParts(now, client.tz);
    const time = hhmm(p);
    if (card.digital.textContent !== time) card.digital.textContent = time;
    card.h.setAttribute('transform', `rotate(${(p.hour % 12) * 30 + p.minute * 0.5} 60 60)`);
    card.m.setAttribute('transform', `rotate(${p.minute * 6 + p.second * 0.1} 60 60)`);
    card.s.setAttribute('transform', `rotate(${p.second * 6} 60 60)`);

    // The note only changes once a minute
    const stamp = `${time}|${localDay}`;
    if (card.stamp === stamp) return;
    card.stamp = stamp;

    const zone = getZoneInfo(client.tz);
    const offset = getTzOffsetMinutes(now, client.tz);
    const abbr = getTzAbbr(now, client.tz);
    const base = client.note.trim() || `${zone.city.split(/ [/(]/)[0]} · ${abbr || formatUtcOffset(offset)}`;
    const day = getDayNumber(now, client.tz) - localDay;
    card.note.innerHTML = escapeHtml(base) + (day ? ` <b>· ${day < 0 ? t('yesterday') : t('tomorrow')}</b>` : '');
    card.el.title = t('cardTitle', {
      city: zone.city,
      offset: formatUtcOffset(offset),
      diff: formatDiffFromLocal(offset - localOffset)
    });
  });
}

// Tick on the second, and not at all while the window is hidden
function tick() {
  clearTimeout(tickTimer);
  if (document.hidden) return;
  updateClocks();
  tickTimer = setTimeout(tick, 1000 - (Date.now() % 1000) + 5);
}

function deleteClient(id, card) {
  if (card.dataset.leaving) return;
  card.dataset.leaving = '1';
  card.animate(
    [{ opacity: 1, transform: 'none' }, { opacity: 0, transform: 'scale(0.88)' }],
    { duration: 180, easing: 'ease-in', fill: 'forwards' }
  ).onfinish = () => {
    const index = state.clients.findIndex((c) => c.id === id);
    if (index < 0) return;
    const [removed] = state.clients.splice(index, 1);
    saveState();
    renderGrid();
    showToast(t('toastDeleted', { name: removed.name }), () => {
      state.clients.splice(index, 0, removed);
      saveState();
      renderGrid();
    });
  };
}

// --- Add / edit window (grows out of the card or the + button, like a day in DayFlow) ---
function sourceTransform(source, panelRect) {
  const r = source.getBoundingClientRect();
  return `translate(${r.left - panelRect.left}px, ${r.top - panelRect.top}px) scale(${r.width / panelRect.width}, ${r.height / panelRect.height})`;
}

function editorSource() {
  return (editingId && els.grid.querySelector(`[data-id="${CSS.escape(editingId)}"]`)) || els.fabAddBtn;
}

function renderSwatches() {
  els.swatches.innerHTML = '';
  HAND_COLORS.forEach((color) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = `swatch ${color === selectedColor ? 'active' : ''}`;
    b.style.background = color;
    b.setAttribute('aria-label', t('color', { color }));
    b.addEventListener('click', () => {
      selectedColor = color;
      renderSwatches();
    });
    els.swatches.appendChild(b);
  });
}

function renderZones() {
  const q = els.zoneSearch.value.trim().toLowerCase();
  const now = new Date();
  const matches = ALL_ZONES.filter((z) => {
    if (!q) return curatedSet.has(z.tz);
    const off = formatUtcOffset(getTzOffsetMinutes(now, z.tz)).toLowerCase();
    return [z.city.toLowerCase(), z.region.toLowerCase(), z.tz.toLowerCase(), z.tags || '', off, off.replace('−', '-')]
      .some((v) => v.includes(q));
  }).slice(0, 40);
  if (!q && !matches.some((z) => z.tz === selectedZone)) matches.unshift(getZoneInfo(selectedZone));

  els.zoneList.innerHTML = matches.length ? '' : `<div class="zone">${t('zoneNotFound')}</div>`;
  matches.forEach((z) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = `zone ${z.tz === selectedZone ? 'selected' : ''}`;
    b.innerHTML = `<span>${escapeHtml(z.city)} <small>${escapeHtml(z.region)}</small></span><span>${hhmm(getParts(now, z.tz))}</span>`;
    b.addEventListener('click', () => {
      selectedZone = z.tz;
      els.zoneList.querySelector('.selected')?.classList.remove('selected');
      b.classList.add('selected');
    });
    els.zoneList.appendChild(b);
  });
}

function openEditor(id = null) {
  closeAllPopovers();
  closeSearch();
  editingId = id;
  editorOpen = true;
  const client = state.clients.find((c) => c.id === id);
  els.editorTitle.textContent = client ? t('editClient') : t('newClient');
  els.nameInput.value = client?.name || '';
  els.noteInput.value = client?.note || '';
  els.zoneSearch.value = '';
  selectedZone = client?.tz || 'America/New_York';
  selectedColor = client?.color || HAND_COLORS[state.clients.length % HAND_COLORS.length];
  renderSwatches();
  renderZones();

  const panel = els.editor;
  editorAnim?.cancel();
  panel.classList.remove('closing');
  panel.classList.add('open');
  panel.setAttribute('aria-hidden', 'false');
  els.dayBackdrop.classList.add('open');

  const from = sourceTransform(editorSource(), panel.getBoundingClientRect());
  editorAnim = panel.animate(
    [{ transform: from, opacity: 0 }, { opacity: 1, offset: 0.4 }, { transform: 'none', opacity: 1 }],
    { duration: 320, easing: EASE }
  );
  els.form.getAnimations().forEach((a) => a.cancel());
  els.form.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 220, delay: 90, fill: 'backwards' });
  els.nameInput.focus({ preventScroll: true });
}

function closeEditor() {
  if (!editorOpen) return;
  editorOpen = false;
  const panel = els.editor;
  els.dayBackdrop.classList.remove('open');
  document.activeElement?.blur();
  editorAnim?.cancel();
  panel.classList.add('closing');
  const to = sourceTransform(editorSource(), panel.getBoundingClientRect());
  els.form.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 120, fill: 'forwards' });
  editorAnim = panel.animate(
    [{ transform: 'none', opacity: 1 }, { opacity: 1, offset: 0.5 }, { transform: to, opacity: 0 }],
    { duration: 260, easing: EASE, fill: 'forwards' }
  );
  const anim = editorAnim;
  anim.onfinish = () => {
    panel.classList.remove('open', 'closing');
    panel.setAttribute('aria-hidden', 'true');
    anim.cancel();
    els.form.getAnimations().forEach((a) => a.cancel());
  };
}

function submitEditor(e) {
  e.preventDefault();
  const name = els.nameInput.value.trim();
  if (!name || !editorOpen) return;
  const data = { name, note: els.noteInput.value.trim(), tz: selectedZone, color: selectedColor };
  const existing = state.clients.find((c) => c.id === editingId);
  if (existing) Object.assign(existing, data);
  else state.clients.push({ id: newId(), ...data });
  saveState();
  renderGrid();
  closeEditor();
  if (!existing) cards[cards.length - 1].el.scrollIntoView({ block: 'nearest' });
  showToast(existing ? t('toastSaved') : t('toastAdded', { name }));
}

// --- Popovers & search ---
function closeAllPopovers() {
  els.themePopover.classList.remove('open');
  els.languagePopover.classList.remove('open');
}

function openSearch() {
  closeAllPopovers();
  closeEditor();
  els.searchBackdrop.classList.add('open');
  els.searchModal.classList.add('open');
  els.searchModal.style.transform = 'translateX(-50%) scale(1)';
  els.searchInput.value = '';
  renderSearch();
  setTimeout(() => els.searchInput.focus(), 40);
}

function closeSearch() {
  els.searchBackdrop.classList.remove('open');
  els.searchModal.classList.remove('open');
  els.searchModal.style.transform = 'translateX(-50%) scale(0.96)';
}

function renderSearch() {
  const q = els.searchInput.value.trim().toLowerCase();
  const now = new Date();
  const hits = state.clients.filter((c) =>
    [c.name, c.note, getZoneInfo(c.tz).city, c.tz].some((v) => v.toLowerCase().includes(q)));
  els.searchResults.innerHTML = hits.length ? '' : `<div class="text-xs text-center py-6" style="color: var(--text-muted);">${t('nothingFound')}</div>`;
  hits.forEach((c) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'zone rounded-xl';
    b.innerHTML = `<span>${escapeHtml(c.name)} <small>${escapeHtml(getZoneInfo(c.tz).city)}</small></span><span>${hhmm(getParts(now, c.tz))}</span>`;
    b.addEventListener('click', () => {
      closeSearch();
      const el = els.grid.querySelector(`[data-id="${CSS.escape(c.id)}"]`);
      el.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
      el.classList.add('flash');
      setTimeout(() => el.classList.remove('flash'), 1400);
    });
    els.searchResults.appendChild(b);
  });
}

// --- Export / import ---
function afterImport(count) {
  saveState();
  renderGrid();
  showToast(t('toastImported', { n: count }));
}

async function exportClients() {
  const payload = { clients: state.clients, exportedAt: new Date().toISOString() };
  if (api?.storage?.exportJson) {
    const res = await api.storage.exportJson(state, 'client-time-backup.json');
    if (res?.ok) showToast(t('toastExported'));
    else if (res && !res.canceled) showToast(t('toastExportFailed'));
    return;
  }
  const url = URL.createObjectURL(new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' }));
  const a = document.createElement('a');
  a.href = url;
  a.download = 'client-time-backup.json';
  a.click();
  URL.revokeObjectURL(url);
}

async function importClients() {
  if (!api?.storage?.importJson) return els.importFileInput.click();
  const res = await api.storage.importJson();
  if (res?.ok) {
    state = res.state;
    renderGrid();
    showToast(t('toastImported', { n: state.clients.length }));
  } else if (res && !res.canceled) {
    showToast(t('toastNotClients'));
  }
}

// --- Events ---
function bindEvents() {
  els.fabAddBtn.addEventListener('click', () => openEditor());
  els.closeEditorBtn.addEventListener('click', closeEditor);
  els.cancelBtn.addEventListener('click', closeEditor);
  els.dayBackdrop.addEventListener('click', closeEditor);
  els.form.addEventListener('submit', submitEditor);
  els.zoneSearch.addEventListener('input', renderZones);
  els.openSearchBtn.addEventListener('click', openSearch);
  els.searchBackdrop.addEventListener('click', closeSearch);
  els.searchInput.addEventListener('input', renderSearch);
  els.exportJsonBtn.addEventListener('click', exportClients);
  els.importJsonBtn.addEventListener('click', importClients);

  els.openThemeBtn.addEventListener('click', async (e) => {
    e.stopPropagation();
    if (els.themePopover.classList.contains('open')) return closeAllPopovers();
    closeAllPopovers();
    els.themePopover.classList.add('open');
    await fetchWindowsTheme();
    renderThemeList();
  });
  els.themePopover.addEventListener('click', (e) => e.stopPropagation());
  els.openLanguageBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    const wasOpen = els.languagePopover.classList.contains('open');
    closeAllPopovers();
    if (!wasOpen) els.languagePopover.classList.add('open');
  });
  els.languagePopover.addEventListener('click', (e) => e.stopPropagation());
  document.querySelectorAll('.close-popover-btn').forEach((btn) => btn.addEventListener('click', closeAllPopovers));
  els.toggleGlowBtn.addEventListener('click', () => {
    state.ambientGlow = !state.ambientGlow;
    saveState();
    applyTheme();
  });
  document.addEventListener('click', closeAllPopovers);

  // Browser fallback for import
  els.importFileInput.addEventListener('change', async () => {
    const file = els.importFileInput.files[0];
    if (!file) return;
    try {
      const data = JSON.parse(await file.text());
      const list = Array.isArray(data) ? data : data.clients;
      const valid = list.filter((c) => c && typeof c.name === 'string' && ALL_ZONES.some((z) => z.tz === c.tz));
      if (list.length && !valid.length) throw new Error('Invalid');
      state.clients = valid.map((c) => ({ id: c.id || newId(), name: c.name, note: c.note || '', tz: c.tz, color: c.color || HAND_COLORS[0] }));
      afterImport(valid.length);
    } catch {
      showToast(t('toastNotClients'));
    }
    els.importFileInput.value = '';
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (els.searchModal.classList.contains('open')) closeSearch();
      else if (editorOpen) closeEditor();
      else closeAllPopovers();
      return;
    }
    if ((e.ctrlKey || e.metaKey) && e.code === 'KeyK') {
      e.preventDefault();
      openSearch();
      return;
    }
    const typing = ['INPUT', 'TEXTAREA'].includes(document.activeElement?.tagName);
    if (typing || editorOpen || e.ctrlKey || e.metaKey || e.altKey) return;
    if (e.key === '+' || e.key === '=' || e.code === 'KeyN') {
      e.preventDefault();
      openEditor();
    }
  });

  document.addEventListener('visibilitychange', tick);
  api?.theme?.onWindowsThemeUpdated?.((data) => {
    windowsThemeCache = data;
    if (state.theme === 'windows') applyTheme();
  });
}

async function init() {
  setLanguage(getStartLanguage());
  applyTexts();
  renderLanguageList();
  setupWindowControls();
  setupCornerPills();
  setupPillTooltips();
  bindEvents();
  await loadState();
  if (state.theme === 'windows') await fetchWindowsTheme();
  applyTheme();
  renderGrid();
  tick();
}

init();
