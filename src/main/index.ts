import { app, BrowserWindow } from 'electron';
import * as path from 'path';
import { WindowManager } from './windows/windowManager';
import { TabService } from './browser/tabService';
import { initializeIPC } from './ipc';

class FellouBrowser {
  private windowManager: WindowManager;
  private tabService: TabService;

  constructor() {
    this.windowManager = new WindowManager();
    this.tabService = new TabService();
    this.initializeApp();
  }

  private initializeApp() {
    app.whenReady().then(() => {
      this.setupSecurity();
      initializeIPC(this.windowManager, this.tabService);
      this.createMainWindow();

      app.on('activate', () => {
        if (BrowserWindow.getAllWindows().length === 0) {
          this.createMainWindow();
        }
      });
    });

    app.on('window-all-closed', () => {
      if (process.platform !== 'darwin') {
        app.quit();
      }
    });

    app.on('before-quit', () => {
      this.cleanup();
    });
  }

  private setupSecurity() {
    app.on('web-contents-created', (_, contents) => {
      contents.setWindowOpenHandler(({ url }) => {
        console.log('Blocked window open to:', url);
        return { action: 'deny' };
      });
    });
  }

  private createMainWindow() {
    const window = this.windowManager.createWindow({
      width: 1200,
      height: 800,
      title: 'Fellou Browser Test',
      show: true
    });

    const isDev = process.env.NODE_ENV === 'development';
    const indexPath = isDev
      ? 'http://localhost:5173'
      : `file://${path.join(__dirname, '../renderer/index.html')}`;

    console.log('Loading URL:', indexPath);
    window.loadURL(indexPath);

    window.once('ready-to-show', () => {
      console.log('Window ready to show');
      window.show();
      window.focus();

      // Create a test tab automatically to verify BrowserView works
      setTimeout(() => {
        this.tabService.createTab({ url: 'https://www.google.com' });
      }, 2000);
    });

    // Only open DevTools when explicitly requested with debug flag
    const isDebugMode = process.env.ELECTRON_DEBUG === 'true';
    if (isDebugMode) {
      console.log('Debug mode enabled - opening DevTools');
      window.webContents.openDevTools();
    }

    // Add keyboard shortcut to toggle DevTools in debug mode (Cmd+Option+I on Mac, F12 on others)
    if (isDebugMode) {
      window.webContents.on('before-input-event', (event, input) => {
        if ((input.meta && input.alt && input.key.toLowerCase() === 'i') || input.key === 'F12') {
          window.webContents.toggleDevTools();
        }
      });
    }
  }

  private cleanup() {
    this.tabService.cleanup();
    this.windowManager.cleanup();
  }
}

new FellouBrowser();