import { BrowserWindow, screen } from 'electron';
import * as path from 'path';
import { BrowserWindow as IBrowserWindow, WindowCreateOptions } from '../../interfaces/window';

export class WindowManager {
  private windows: Map<number, BrowserWindow> = new Map();

  createWindow(options: WindowCreateOptions = {}): BrowserWindow {
    const primaryDisplay = screen.getPrimaryDisplay();
    const { workAreaSize } = primaryDisplay;

    const defaultOptions = {
      width: 1200,
      height: 800,
      x: Math.floor((workAreaSize.width - 1200) / 2),
      y: Math.floor((workAreaSize.height - 800) / 2),
      title: 'Fellou Browser',
      show: false
    };

    const windowOptions = { ...defaultOptions, ...options };

    const window = new BrowserWindow({
      width: windowOptions.width,
      height: windowOptions.height,
      x: windowOptions.x,
      y: windowOptions.y,
      title: windowOptions.title,
      show: windowOptions.show,
      webPreferences: {
        nodeIntegration: false,
        contextIsolation: true,
        preload: path.join(__dirname, '../../preload/index.js'),
        webSecurity: true,
        allowRunningInsecureContent: false
      },
      titleBarStyle: 'hiddenInset',
      trafficLightPosition: { x: 20, y: 20 },
      minWidth: 800,
      minHeight: 600
    });

    this.windows.set(window.id, window);

    window.once('ready-to-show', () => {
      if (windowOptions.show !== false) {
        window.show();
      }
    });

    window.on('closed', () => {
      this.windows.delete(window.id);
    });

    window.on('focus', () => {
      console.log(`Window ${window.id} focused`);
    });

    window.on('blur', () => {
      console.log(`Window ${window.id} blurred`);
    });

    return window;
  }

  closeWindow(windowId: number): boolean {
    const window = this.windows.get(windowId);
    if (!window) return false;

    window.close();
    return true;
  }

  getWindow(windowId: number): BrowserWindow | null {
    return this.windows.get(windowId) || null;
  }

  static getAllWindows(): BrowserWindow[] {
    return BrowserWindow.getAllWindows();
  }

  getAllWindowsData(): IBrowserWindow[] {
    return Array.from(this.windows.values()).map(window => this.browserWindowToData(window));
  }

  getWindowData(windowId: number): IBrowserWindow | null {
    const window = this.windows.get(windowId);
    if (!window) return null;
    return this.browserWindowToData(window);
  }

  getFocusedWindowData(): IBrowserWindow | null {
    const focusedWindow = BrowserWindow.getFocusedWindow();
    if (!focusedWindow) return null;
    return this.browserWindowToData(focusedWindow);
  }

  private browserWindowToData(window: BrowserWindow): IBrowserWindow {
    const bounds = window.getBounds();
    return {
      id: window.id,
      title: window.getTitle(),
      isVisible: window.isVisible(),
      isMaximized: window.isMaximized(),
      isMinimized: window.isMinimized(),
      bounds: {
        x: bounds.x,
        y: bounds.y,
        width: bounds.width,
        height: bounds.height
      },
      createdAt: Date.now()
    };
  }

  cleanup() {
    for (const window of this.windows.values()) {
      if (!window.isDestroyed()) {
        window.close();
      }
    }
    this.windows.clear();
  }
}