const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('clienttime', {
  window: {
    minimize: () => ipcRenderer.invoke('clienttime:window-minimize'),
    toggleMaximize: () => ipcRenderer.invoke('clienttime:window-toggle-maximize'),
    close: () => ipcRenderer.invoke('clienttime:window-close'),
    isMaximized: () => ipcRenderer.invoke('clienttime:window-is-maximized'),
    onMaximizedChange: (callback) => {
      const listener = (_event, isMaximized) => callback(isMaximized);
      ipcRenderer.on('clienttime:window-maximized-changed', listener);
      return () => ipcRenderer.removeListener('clienttime:window-maximized-changed', listener);
    }
  },
  storage: {
    getState: () => ipcRenderer.invoke('clienttime:get-state'),
    saveState: (state) => ipcRenderer.invoke('clienttime:save-state', state),
    exportJson: (state, suggestedFileName) =>
      ipcRenderer.invoke('clienttime:export-json', state, suggestedFileName),
    importJson: () => ipcRenderer.invoke('clienttime:import-json')
  },
  theme: {
    getWindowsTheme: () => ipcRenderer.invoke('clienttime:get-windows-theme'),
    onWindowsThemeUpdated: (callback) => {
      const listener = (_event, themeData) => callback(themeData);
      ipcRenderer.on('clienttime:windows-theme-updated', listener);
      return () => ipcRenderer.removeListener('clienttime:windows-theme-updated', listener);
    }
  }
});
