import { ipcMain } from 'electron';
import { TabService } from '../browser/tabService';
import { TabCreateOptions, TabUpdateData } from '../../interfaces/tab';
import { broadcastToAllWindows } from './index';

export function setupTabsIPC(tabService: TabService) {
  ipcMain.handle('tabs:create', async (_, options?: TabCreateOptions) => {
    const tab = await tabService.createTab(options);
    broadcastToAllWindows('tab:created', tab);
    return tab;
  });

  ipcMain.handle('tabs:remove', async (_, tabId: number) => {
    const success = await tabService.removeTab(tabId);
    if (success) {
      broadcastToAllWindows('tab:removed', tabId);
    }
    return success;
  });

  ipcMain.handle('tabs:update', async (_, tabId: number, data: TabUpdateData) => {
    const tab = await tabService.updateTab(tabId, data);
    if (tab) {
      broadcastToAllWindows('tab:updated', tab);
    }
    return tab;
  });

  ipcMain.handle('tabs:get-all', async () => {
    return tabService.getAllTabs();
  });

  ipcMain.handle('tabs:get', async (_, tabId: number) => {
    return tabService.getTab(tabId);
  });

  ipcMain.handle('tabs:navigate', async (_, tabId: number, url: string) => {
    broadcastToAllWindows('tab:navigation-started', { tabId, url });
    const success = await tabService.navigateTab(tabId, url);
    if (success) {
      const tab = tabService.getTab(tabId);
      if (tab) {
        broadcastToAllWindows('tab:navigation-completed', {
          tabId,
          url: tab.url,
          title: tab.title
        });
      }
    }
    return success;
  });

  ipcMain.handle('tabs:reload', async (_, tabId: number) => {
    return tabService.reloadTab(tabId);
  });

  ipcMain.handle('tabs:go-back', async (_, tabId: number) => {
    return tabService.goBack(tabId);
  });

  ipcMain.handle('tabs:go-forward', async (_, tabId: number) => {
    return tabService.goForward(tabId);
  });

  ipcMain.handle('tabs:set-active', async (_, tabId: number, windowId: number) => {
    return tabService.setActiveTab(tabId, windowId);
  });
}