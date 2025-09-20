import { ipcMain } from 'electron';
import { WindowManager } from '../windows/windowManager';
import { WindowCreateOptions } from '../../interfaces/window';
import { broadcastToAllWindows } from './index';

export function setupWindowsIPC(windowManager: WindowManager) {
  ipcMain.handle('windows:create', async (_, options?: WindowCreateOptions) => {
    const window = windowManager.createWindow(options);
    const windowData = windowManager.getWindowData(window.id);
    if (windowData) {
      broadcastToAllWindows('window:created', windowData);
    }
    return windowData;
  });

  ipcMain.handle('windows:close', async (_, windowId: number) => {
    const success = windowManager.closeWindow(windowId);
    if (success) {
      broadcastToAllWindows('window:closed', windowId);
    }
    return success;
  });

  ipcMain.handle('windows:get-all', async () => {
    return windowManager.getAllWindowsData();
  });

  ipcMain.handle('windows:get-focused', async () => {
    return windowManager.getFocusedWindowData();
  });
}