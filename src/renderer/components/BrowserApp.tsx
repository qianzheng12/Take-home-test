import React, { useState, useEffect } from 'react';
import { Tab } from '../../interfaces/tab';
import { TabBar } from './TabBar';
import { AddressBar } from './AddressBar';
import { BrowserView } from './BrowserView';

export const BrowserApp: React.FC = () => {
  const [tabs, setTabs] = useState<Tab[]>([]);
  const [activeTabId, setActiveTabId] = useState<number | null>(null);
  const [loading, setLoading] = useState(false);
  const [currentWindowId, setCurrentWindowId] = useState<number | null>(null);

  useEffect(() => {
    loadTabs();
    loadCurrentWindow();
    setupEventListeners();
    return () => {
      cleanupEventListeners();
    };
  }, []);

  const loadCurrentWindow = async () => {
    try {
      const window = await window.electronAPI['windows:get-focused']();
      if (window) {
        setCurrentWindowId(window.id);
      }
    } catch (error) {
      console.error('Failed to get current window:', error);
    }
  };

  const loadTabs = async () => {
    try {
      const allTabs = await window.electronAPI['tabs:get-all']();
      setTabs(allTabs);
      if (allTabs.length > 0 && !activeTabId) {
        setActiveTabId(allTabs[0].id);
      }
    } catch (error) {
      console.error('Failed to load tabs:', error);
    }
  };

  const setupEventListeners = () => {
    window.electronAPI.on['tab:created']((tab) => {
      setTabs(prev => [...prev, tab]);
      setActiveTabId(tab.id);
    });

    window.electronAPI.on['tab:removed']((tabId) => {
      setTabs(prev => {
        const newTabs = prev.filter(tab => tab.id !== tabId);
        if (activeTabId === tabId && newTabs.length > 0) {
          setActiveTabId(newTabs[0].id);
        } else if (newTabs.length === 0) {
          setActiveTabId(null);
        }
        return newTabs;
      });
    });

    window.electronAPI.on['tab:updated']((updatedTab) => {
      setTabs(prev => prev.map(tab =>
        tab.id === updatedTab.id ? updatedTab : tab
      ));
    });

    window.electronAPI.on['tab:navigation-started'](({ tabId }) => {
      if (tabId === activeTabId) {
        setLoading(true);
      }
    });

    window.electronAPI.on['tab:navigation-completed'](({ tabId }) => {
      if (tabId === activeTabId) {
        setLoading(false);
      }
    });
  };

  const cleanupEventListeners = () => {
    window.electronAPI.removeAllListeners('tab:created');
    window.electronAPI.removeAllListeners('tab:removed');
    window.electronAPI.removeAllListeners('tab:updated');
    window.electronAPI.removeAllListeners('tab:navigation-started');
    window.electronAPI.removeAllListeners('tab:navigation-completed');
  };

  const createNewTab = async (url?: string) => {
    try {
      await window.electronAPI['tabs:create']({ url: url || 'about:blank' });
    } catch (error) {
      console.error('Failed to create tab:', error);
    }
  };

  const selectTab = async (tabId: number) => {
    if (!currentWindowId) return;

    try {
      await window.electronAPI['tabs:set-active'](tabId, currentWindowId);
      setActiveTabId(tabId);
    } catch (error) {
      console.error('Failed to select tab:', error);
    }
  };

  const closeTab = async (tabId: number) => {
    try {
      await window.electronAPI['tabs:remove'](tabId);
    } catch (error) {
      console.error('Failed to close tab:', error);
    }
  };

  const navigateTab = async (url: string) => {
    if (!activeTabId) {
      await createNewTab(url);
      return;
    }

    try {
      await window.electronAPI['tabs:navigate'](activeTabId, url);
    } catch (error) {
      console.error('Failed to navigate tab:', error);
    }
  };

  const reloadTab = async () => {
    if (!activeTabId) return;

    try {
      await window.electronAPI['tabs:reload'](activeTabId);
    } catch (error) {
      console.error('Failed to reload tab:', error);
    }
  };

  const goBack = async () => {
    if (!activeTabId) return;

    try {
      await window.electronAPI['tabs:go-back'](activeTabId);
    } catch (error) {
      console.error('Failed to go back:', error);
    }
  };

  const goForward = async () => {
    if (!activeTabId) return;

    try {
      await window.electronAPI['tabs:go-forward'](activeTabId);
    } catch (error) {
      console.error('Failed to go forward:', error);
    }
  };

  const activeTab = tabs.find(tab => tab.id === activeTabId);

  return (
    <div style={{ height: '100vh', display: 'flex', flexDirection: 'column' }}>
      <div style={{
        background: '#ffffff',
        borderBottom: '1px solid #e0e0e0',
        paddingTop: '40px' // Space for macOS traffic lights
      }}>
        <TabBar
          tabs={tabs}
          activeTabId={activeTabId}
          onTabSelect={selectTab}
          onTabClose={closeTab}
          onNewTab={() => createNewTab()}
        />
        <AddressBar
          url={activeTab?.url || ''}
          loading={loading}
          canGoBack={activeTab?.canGoBack || false}
          canGoForward={activeTab?.canGoForward || false}
          onNavigate={navigateTab}
          onReload={reloadTab}
          onGoBack={goBack}
          onGoForward={goForward}
        />
      </div>
      <BrowserView activeTab={activeTab} />
    </div>
  );
};