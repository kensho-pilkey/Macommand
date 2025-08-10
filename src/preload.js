const { contextBridge, ipcRenderer } = require('electron');

// Expose protected methods that allow the renderer process to use
// the ipcRenderer without exposing the entire object
contextBridge.exposeInMainWorld('electronAPI', {
  hideWindow: () => ipcRenderer.send('hide-window'),
  getCurrentApp: () => ipcRenderer.invoke('get-current-app'),
  
  // Listen for events from main process
  onAppChanged: (callback) => {
    ipcRenderer.on('app-changed', (event, data) => callback(data));
  },
  
  onWindowHidden: (callback) => {
    ipcRenderer.on('window-hidden', callback);
  },
  
  // Remove listeners
  removeAllListeners: (channel) => {
    ipcRenderer.removeAllListeners(channel);
  }
}); 