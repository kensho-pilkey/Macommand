const { app, BrowserWindow, globalShortcut, screen, ipcMain } = require('electron');
const path = require('path');
const activeWin = require('active-win');

class ShortcutViewer {
  constructor() {
    this.window = null;
    this.isVisible = false;
    this.currentApp = null;
  }

  createWindow() {
    const { width, height } = screen.getPrimaryDisplay().workAreaSize;
    
    this.window = new BrowserWindow({
      width: 800,
      height: 600,
      x: Math.floor((width - 800) / 2),
      y: Math.floor((height - 600) / 3),
      frame: false,
      transparent: true,
      alwaysOnTop: true,
      skipTaskbar: true,
      movable: false,
      resizable: false,
      minimizable: false,
      maximizable: false,
      show: false,
      webPreferences: {
        nodeIntegration: false,
        contextIsolation: true,
        preload: path.join(__dirname, 'preload.js')
      }
    });

    this.window.loadFile(path.join(__dirname, 'index.html'));
    
    // Hide window when it loses focus
    this.window.on('blur', () => {
      if (this.isVisible) {
        this.hideWindow();
      }
    });

    // Development tools
    if (process.env.NODE_ENV === 'development') {
      this.window.webContents.openDevTools();
    }
  }

  async showWindow() {
    if (this.isVisible) return;
    
    try {
      // Get currently active application
      const activeWindow = await activeWin();
      this.currentApp = activeWindow?.owner?.name || 'System';
      
      // Send app info to renderer
      this.window.webContents.send('app-changed', {
        name: this.currentApp,
        title: activeWindow?.title || ''
      });
      
      // Center window on current screen
      const cursor = screen.getCursorScreenPoint();
      const display = screen.getDisplayNearestPoint(cursor);
      const { x, y, width, height } = display.workArea;
      
      this.window.setBounds({
        x: x + Math.floor((width - 800) / 2),
        y: y + Math.floor((height - 600) / 3),
        width: 800,
        height: 600
      });
      
      this.window.show();
      this.window.focus();
      this.isVisible = true;
      
    } catch (error) {
      console.error('Error showing window:', error);
      this.currentApp = 'System';
      this.window.show();
      this.window.focus();
      this.isVisible = true;
    }
  }

  hideWindow() {
    if (!this.isVisible) return;
    
    this.window.hide();
    this.isVisible = false;
    
    // Send hide event to renderer for cleanup
    this.window.webContents.send('window-hidden');
  }

  toggleWindow() {
    if (this.isVisible) {
      this.hideWindow();
    } else {
      this.showWindow();
    }
  }

  registerGlobalShortcuts() {
    // Register Cmd+/ as the main trigger
    const ret = globalShortcut.register('CommandOrControl+/', () => {
      this.toggleWindow();
    });

    if (!ret) {
      console.error('Failed to register global shortcut Cmd+/');
      
      // Fallback to Cmd+Shift+/
      const fallback = globalShortcut.register('CommandOrControl+Shift+/', () => {
        this.toggleWindow();
      });
      
      if (!fallback) {
        console.error('Failed to register fallback shortcut');
      } else {
        console.log('Using fallback shortcut: Cmd+Shift+/');
      }
    } else {
      console.log('Registered global shortcut: Cmd+/');
    }
  }

  setupIPC() {
    // Handle hide requests from renderer
    ipcMain.on('hide-window', () => {
      this.hideWindow();
    });

    // Handle app info requests
    ipcMain.handle('get-current-app', () => {
      return this.currentApp;
    });
  }
}

// App event handlers
app.whenReady().then(() => {
  const shortcutViewer = new ShortcutViewer();
  
  // Hide dock icon
  app.dock?.hide();
  
  shortcutViewer.createWindow();
  shortcutViewer.registerGlobalShortcuts();
  shortcutViewer.setupIPC();
  
  console.log('Shortcut Viewer started. Press Cmd+/ to toggle.');
});

app.on('window-all-closed', () => {
  // Keep app running even when window is closed
  // Don't quit on macOS
});

app.on('will-quit', () => {
  // Unregister all shortcuts
  globalShortcut.unregisterAll();
});

app.on('activate', () => {
  // Re-create window if needed
  if (BrowserWindow.getAllWindows().length === 0) {
    const shortcutViewer = new ShortcutViewer();
    shortcutViewer.createWindow();
  }
}); 