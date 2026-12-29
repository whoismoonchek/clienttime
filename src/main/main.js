const fs = require('fs');
const path = require('path');
const {
  app,
  BrowserWindow,
  ipcMain,
  dialog,
  screen,
  systemPreferences
} = require('electron');

const {
  getDataFilePath,
  loadAppData,
  saveAppData,
  sanitizeState,
  loadWindowState,
  saveWindowState,
  backupDataFile,
  sanitizeClients
} = require('./storage');
const { getWindowsWallpaperTheme } = require('./wallpaperTheme');
const { DIALOG_TEXTS, resolveLanguage } = require('./language');

let mainWindow = null;
let saveBoundsTimer = null;

// Single-instance lock
const gotTheLock = app.requestSingleInstanceLock();
if (!gotTheLock) {
  app.quit();
} else {
  app.on('second-instance', () => {
    if (mainWindow) {
      if (mainWindow.isMinimized()) mainWindow.restore();
      mainWindow.focus();
    }
  });
}

function isBoundsVisible(bounds) {
  if (!bounds || bounds.x === undefined || bounds.y === undefined) return false;
  const displays = screen.getAllDisplays();
  return displays.some((display) => {
    const area = display.workArea;
    const overlapX = Math.max(0, Math.min(bounds.x + bounds.width, area.x + area.width) - Math.max(bounds.x, area.x));
    const overlapY = Math.max(0, Math.min(bounds.y + bounds.height, area.y + area.height) - Math.max(bounds.y, area.y));
    return overlapX >= 100 && overlapY >= 100;
  });
}

function persistWindowBounds() {
  if (!mainWindow || mainWindow.isDestroyed()) return;
  const isMaximized = mainWindow.isMaximized();
  const bounds = isMaximized ? mainWindow.getNormalBounds() : mainWindow.getBounds();
  saveWindowState({
    x: bounds.x,
    y: bounds.y,
    width: bounds.width,
    height: bounds.height,
    isMaximized
  });
}

function schedulePersistBounds() {
  clearTimeout(saveBoundsTimer);
  saveBoundsTimer = setTimeout(persistWindowBounds, 250);
}

function resolveAppIconPath() {
  const rawPath = path.join(__dirname, '../../assets/icon.ico');
  const unpackedPath = rawPath.replace('app.asar', 'app.asar.unpacked');
  return fs.existsSync(unpackedPath) ? unpackedPath : rawPath;
}

function createMainWindow() {
  const saved = loadWindowState();
  const windowOptions = {
    width: saved ? saved.width : 586,
    height: saved ? saved.height : 480,
    minWidth: 520,
    minHeight: 420,
    frame: false,
    thickFrame: true,
    transparent: false,
    backgroundColor: '#211f18',
    show: false,
    autoHideMenuBar: true,
    icon: resolveAppIconPath(),
    webPreferences: {
      preload: path.join(__dirname, '../preload/preload.js'),
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true,
      spellcheck: false
    }
  };

  if (saved && isBoundsVisible(saved)) {
    windowOptions.x = saved.x;
    windowOptions.y = saved.y;
  }

  mainWindow = new BrowserWindow(windowOptions);
  mainWindow.setMenuBarVisibility(false);

  mainWindow.loadFile(path.join(__dirname, '../renderer/index.html'), {
    query: { lang: resolveLanguage(loadAppData().language) }
  });

  mainWindow.once('ready-to-show', () => {
    if (saved && saved.isMaximized) {
      mainWindow.maximize();
    }
    mainWindow.show();
  });

  mainWindow.on('resize', schedulePersistBounds);
  mainWindow.on('move', schedulePersistBounds);

  mainWindow.on('maximize', () => {
    schedulePersistBounds();
    if (!mainWindow.isDestroyed()) {
      mainWindow.webContents.send('clienttime:window-maximized-changed', true);
    }
  });

  mainWindow.on('unmaximize', () => {
    schedulePersistBounds();
    if (!mainWindow.isDestroyed()) {
      mainWindow.webContents.send('clienttime:window-maximized-changed', false);
    }
  });

  mainWindow.on('close', () => {
    clearTimeout(saveBoundsTimer);
    persistWindowBounds();
  });

  mainWindow.on('closed', () => {
    mainWindow = null;
  });
}

function registerIpcHandlers() {
  // Window controls
  ipcMain.handle('clienttime:window-minimize', () => {
    if (mainWindow && !mainWindow.isDestroyed()) mainWindow.minimize();
  });

  ipcMain.handle('clienttime:window-toggle-maximize', () => {
    if (!mainWindow || mainWindow.isDestroyed()) return false;
    if (mainWindow.isMaximized()) {
      mainWindow.unmaximize();
      return false;
    }
    mainWindow.maximize();
    return true;
  });

  ipcMain.handle('clienttime:window-close', () => {
    if (mainWindow && !mainWindow.isDestroyed()) mainWindow.close();
  });

  ipcMain.handle('clienttime:window-is-maximized', () => {
    return mainWindow && !mainWindow.isDestroyed() ? mainWindow.isMaximized() : false;
  });

  // Data persistence (%APPDATA%/ClientTime/data.json)
  ipcMain.handle('clienttime:get-state', () => {
    return {
      state: loadAppData(),
      dataFilePath: getDataFilePath()
    };
  });

  ipcMain.handle('clienttime:save-state', (_event, newState) => {
    try {
      saveAppData(newState);
      return { ok: true };
    } catch (err) {
      console.error('Error saving state:', err);
      return { ok: false, error: err.message };
    }
  });

  // Native Export / Import JSON dialogs
  ipcMain.handle('clienttime:export-json', async (_event, stateToExport, suggestedFileName) => {
    if (!mainWindow || mainWindow.isDestroyed()) return { ok: false, canceled: true };
    const texts = DIALOG_TEXTS[resolveLanguage(loadAppData().language)];
    const { canceled, filePath } = await dialog.showSaveDialog(mainWindow, {
      title: texts.exportTitle,
      defaultPath: suggestedFileName || 'client-time-backup.json',
      filters: [
        { name: texts.json, extensions: ['json'] },
        { name: texts.all, extensions: ['*'] }
      ]
    });

    if (canceled || !filePath) {
      return { ok: false, canceled: true };
    }

    try {
      const sanitized = sanitizeState(stateToExport);
      fs.writeFileSync(filePath, JSON.stringify(sanitized, null, 2), 'utf8');
      return { ok: true, canceled: false, filePath };
    } catch (err) {
      return { ok: false, canceled: false, error: err.message };
    }
  });

  ipcMain.handle('clienttime:import-json', async () => {
    if (!mainWindow || mainWindow.isDestroyed()) return { ok: false, canceled: true };
    const texts = DIALOG_TEXTS[resolveLanguage(loadAppData().language)];
    const { canceled, filePaths } = await dialog.showOpenDialog(mainWindow, {
      title: texts.importTitle,
      properties: ['openFile'],
      filters: [
        { name: texts.json, extensions: ['json'] },
        { name: texts.all, extensions: ['*'] }
      ]
    });

    if (canceled || !filePaths || filePaths.length === 0) {
      return { ok: false, canceled: true };
    }

    try {
      const raw = fs.readFileSync(filePaths[0], 'utf8');
      const parsed = JSON.parse(raw);
      const list = Array.isArray(parsed) ? parsed : parsed && parsed.clients;
      const clients = Array.isArray(list) ? sanitizeClients(list) : null;
      if (!clients || (list.length && !clients.length)) {
        throw new Error('Not a ClientTime client list');
      }
      backupDataFile('before-import');
      const merged = { ...loadAppData(), clients };
      saveAppData(merged);
      return { ok: true, canceled: false, state: merged, filePath: filePaths[0] };
    } catch (err) {
      return { ok: false, canceled: false, error: err.message };
    }
  });

  // Windows Wallpaper / System Accent Theme
  ipcMain.handle('clienttime:get-windows-theme', () => {
    return getWindowsWallpaperTheme();
  });
}

app.whenReady().then(() => {
  app.setAppUserModelId('com.clienttime.desktop');
  registerIpcHandlers();
  createMainWindow();

  if (process.platform === 'win32') {
    systemPreferences.on('accent-color-changed', () => {
      getWindowsWallpaperTheme().then((themeData) => {
        if (!mainWindow || mainWindow.isDestroyed()) return;
        mainWindow.webContents.send('clienttime:windows-theme-updated', themeData);
      });
    });
  }

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createMainWindow();
    }
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});
