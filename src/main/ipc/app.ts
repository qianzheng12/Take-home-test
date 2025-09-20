import { ipcMain, app } from 'electron';

export function setupAppIPC() {
  ipcMain.handle('app:quit', async () => {
    app.quit();
  });

  ipcMain.handle('app:get-version', async () => {
    return app.getVersion();
  });
}