import { Tab, TabCreateOptions, TabUpdateData } from './tab';
import { BrowserWindow, WindowCreateOptions } from './window';

export interface IPCChannels {
  'tabs:create': (options?: TabCreateOptions) => Promise<Tab>;
  'tabs:remove': (tabId: number) => Promise<boolean>;
  'tabs:update': (tabId: number, data: TabUpdateData) => Promise<Tab>;
  'tabs:get-all': () => Promise<Tab[]>;
  'tabs:get': (tabId: number) => Promise<Tab | null>;
  'tabs:navigate': (tabId: number, url: string) => Promise<boolean>;
  'tabs:reload': (tabId: number) => Promise<boolean>;
  'tabs:go-back': (tabId: number) => Promise<boolean>;
  'tabs:go-forward': (tabId: number) => Promise<boolean>;
  'tabs:set-active': (tabId: number, windowId: number) => Promise<boolean>;

  'windows:create': (options?: WindowCreateOptions) => Promise<BrowserWindow>;
  'windows:close': (windowId: number) => Promise<boolean>;
  'windows:get-all': () => Promise<BrowserWindow[]>;
  'windows:get-focused': () => Promise<BrowserWindow | null>;

  'app:quit': () => Promise<void>;
  'app:get-version': () => Promise<string>;
}

export interface IPCEvents {
  'tab:created': Tab;
  'tab:removed': number;
  'tab:updated': Tab;
  'tab:navigation-started': { tabId: number; url: string };
  'tab:navigation-completed': { tabId: number; url: string; title: string };
  'window:created': BrowserWindow;
  'window:closed': number;
  'window:focused': number;
}