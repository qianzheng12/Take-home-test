import { ipcMain } from 'electron';
import { WindowManager } from '../windows/windowManager';
import { TabService } from '../browser/tabService';
import { setupTabsIPC } from './tabs';
import { setupWindowsIPC } from './windows';
import { setupAppIPC } from './app';

export function initializeIPC(windowManager: WindowManager, tabService: TabService) {
  setupTabsIPC(tabService);
  setupWindowsIPC(windowManager);
  setupAppIPC();

  console.log('IPC handlers initialized');
}

export function broadcastToAllWindows(channel: string, ...args: any[]) {
  const windows = WindowManager.getAllWindows();
  windows.forEach(window => {
    if (!window.isDestroyed()) {
      window.webContents.send(channel, ...args);
    }
  });
}