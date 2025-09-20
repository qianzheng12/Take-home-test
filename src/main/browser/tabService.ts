import { BrowserView, BrowserWindow } from 'electron';
import { Tab, TabCreateOptions, TabUpdateData } from '../../interfaces/tab';

export class TabService {
  private tabs: Map<number, Tab> = new Map();
  private browserViews: Map<number, BrowserView> = new Map();
  private nextTabId = 1;

  async createTab(options: TabCreateOptions = {}): Promise<Tab> {
    const tabId = this.nextTabId++;
    const now = Date.now();

    const tab: Tab = {
      id: tabId,
      url: options.url || 'about:blank',
      title: 'New Tab',
      isLoading: false,
      windowId: options.windowId,
      groupId: options.groupId,
      isBackground: options.isBackground || false,
      canGoBack: false,
      canGoForward: false,
      createdAt: now,
      updatedAt: now
    };

    this.tabs.set(tabId, tab);

    const browserView = new BrowserView({
      webPreferences: {
        nodeIntegration: false,
        contextIsolation: true,
        webSecurity: true,
        allowRunningInsecureContent: false,
        experimentalFeatures: false
      }
    });

    this.browserViews.set(tabId, browserView);

    browserView.webContents.on('did-start-loading', () => {
      this.updateTab(tabId, { isLoading: true });
    });

    browserView.webContents.on('did-stop-loading', () => {
      this.updateTab(tabId, { isLoading: false });
    });

    browserView.webContents.on('did-navigate', (_, url) => {
      this.updateTab(tabId, {
        url,
        canGoBack: browserView.webContents.canGoBack(),
        canGoForward: browserView.webContents.canGoForward()
      });
    });

    browserView.webContents.on('page-title-updated', (_, title) => {
      this.updateTab(tabId, { title });
    });

    browserView.webContents.on('page-favicon-updated', (_, favicons) => {
      if (favicons.length > 0) {
        this.updateTab(tabId, { favicon: favicons[0] });
      }
    });

    // Auto-attach to focused window if no windowId specified
    if (!options.windowId) {
      const focusedWindow = BrowserWindow.getFocusedWindow();
      if (focusedWindow) {
        this.attachTabToWindow(tabId, focusedWindow.id);
      }
    } else {
      this.attachTabToWindow(tabId, options.windowId);
    }

    if (tab.url !== 'about:blank') {
      await this.navigateTab(tabId, tab.url);
    }

    return tab;
  }

  async removeTab(tabId: number): Promise<boolean> {
    const tab = this.tabs.get(tabId);
    if (!tab) return false;

    const browserView = this.browserViews.get(tabId);
    if (browserView && !browserView.webContents.isDestroyed()) {
      browserView.webContents.close();
      this.browserViews.delete(tabId);
    }

    this.tabs.delete(tabId);
    return true;
  }

  async updateTab(tabId: number, data: TabUpdateData): Promise<Tab | null> {
    const tab = this.tabs.get(tabId);
    if (!tab) return null;

    const updatedTab = {
      ...tab,
      ...data,
      updatedAt: Date.now()
    };

    this.tabs.set(tabId, updatedTab);
    return updatedTab;
  }

  getAllTabs(): Tab[] {
    return Array.from(this.tabs.values());
  }

  getTab(tabId: number): Tab | null {
    return this.tabs.get(tabId) || null;
  }

  getBrowserView(tabId: number): BrowserView | null {
    return this.browserViews.get(tabId) || null;
  }

  async navigateTab(tabId: number, url: string): Promise<boolean> {
    const browserView = this.browserViews.get(tabId);
    if (!browserView) return false;

    try {
      await browserView.webContents.loadURL(url);
      return true;
    } catch (error) {
      console.error('Failed to navigate tab:', error);
      return false;
    }
  }

  async reloadTab(tabId: number): Promise<boolean> {
    const browserView = this.browserViews.get(tabId);
    if (!browserView) return false;

    try {
      browserView.webContents.reload();
      return true;
    } catch (error) {
      console.error('Failed to reload tab:', error);
      return false;
    }
  }

  async goBack(tabId: number): Promise<boolean> {
    const browserView = this.browserViews.get(tabId);
    if (!browserView || !browserView.webContents.canGoBack()) return false;

    try {
      browserView.webContents.goBack();
      return true;
    } catch (error) {
      console.error('Failed to go back:', error);
      return false;
    }
  }

  async goForward(tabId: number): Promise<boolean> {
    const browserView = this.browserViews.get(tabId);
    if (!browserView || !browserView.webContents.canGoForward()) return false;

    try {
      browserView.webContents.goForward();
      return true;
    } catch (error) {
      console.error('Failed to go forward:', error);
      return false;
    }
  }

  attachTabToWindow(tabId: number, windowId: number): boolean {
    const browserView = this.browserViews.get(tabId);
    const window = BrowserWindow.fromId(windowId);

    if (!browserView || !window) return false;

    window.setBrowserView(browserView);
    this.updateBrowserViewBounds(browserView, window);

    // Handle window resize
    const resizeHandler = () => {
      if (!browserView.webContents.isDestroyed()) {
        this.updateBrowserViewBounds(browserView, window);
      }
    };
    window.on('resize', resizeHandler);
    window.on('maximize', resizeHandler);
    window.on('unmaximize', resizeHandler);

    const tab = this.tabs.get(tabId);
    if (tab) {
      const updatedTab = { ...tab, windowId, updatedAt: Date.now() };
      this.tabs.set(tabId, updatedTab);
    }

    console.log(`Attached tab ${tabId} to window ${windowId}, bounds:`, browserView.getBounds());
    return true;
  }

  private updateBrowserViewBounds(browserView: BrowserView, window: BrowserWindow) {
    const contentBounds = window.getContentBounds();

    // Increase chrome height to account for tab bar (~40px) + address bar (~50px) + padding
    const chromeHeight = 140;

    const viewBounds = {
      x: 0,
      y: chromeHeight,
      width: contentBounds.width,
      height: Math.max(contentBounds.height - chromeHeight, 200)
    };

    console.log('Setting BrowserView bounds:', viewBounds);
    browserView.setBounds(viewBounds);
  }

  setActiveTab(tabId: number, windowId: number): boolean {
    const browserView = this.browserViews.get(tabId);
    const window = BrowserWindow.fromId(windowId);

    if (!browserView || !window) return false;

    // Switch to the selected tab's browser view
    window.setBrowserView(browserView);

    // Use the same bounds calculation as other methods
    this.updateBrowserViewBounds(browserView, window);

    console.log(`Switched to tab ${tabId} in window ${windowId}`);
    return true;
  }

  cleanup() {
    for (const browserView of this.browserViews.values()) {
      if (!browserView.webContents.isDestroyed()) {
        browserView.webContents.close();
      }
    }
    this.browserViews.clear();
    this.tabs.clear();
  }
}