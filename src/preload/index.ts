import { contextBridge, ipcRenderer } from 'electron';
import { IPCChannels, IPCEvents } from '../interfaces/ipc';

type IPCInvoke = {
  [K in keyof IPCChannels]: (...args: Parameters<IPCChannels[K]>) => Promise<ReturnType<IPCChannels[K]>>;
};

type IPCListen = {
  [K in keyof IPCEvents]: (callback: (data: IPCEvents[K]) => void) => () => void;
};

const api: IPCInvoke & {
  on: IPCListen;
  removeAllListeners: (channel: keyof IPCEvents) => void;
} = {
  'tabs:create': (...args) => ipcRenderer.invoke('tabs:create', ...args),
  'tabs:remove': (...args) => ipcRenderer.invoke('tabs:remove', ...args),
  'tabs:update': (...args) => ipcRenderer.invoke('tabs:update', ...args),
  'tabs:get-all': (...args) => ipcRenderer.invoke('tabs:get-all', ...args),
  'tabs:get': (...args) => ipcRenderer.invoke('tabs:get', ...args),
  'tabs:navigate': (...args) => ipcRenderer.invoke('tabs:navigate', ...args),
  'tabs:reload': (...args) => ipcRenderer.invoke('tabs:reload', ...args),
  'tabs:go-back': (...args) => ipcRenderer.invoke('tabs:go-back', ...args),
  'tabs:go-forward': (...args) => ipcRenderer.invoke('tabs:go-forward', ...args),
  'tabs:set-active': (...args) => ipcRenderer.invoke('tabs:set-active', ...args),

  'windows:create': (...args) => ipcRenderer.invoke('windows:create', ...args),
  'windows:close': (...args) => ipcRenderer.invoke('windows:close', ...args),
  'windows:get-all': (...args) => ipcRenderer.invoke('windows:get-all', ...args),
  'windows:get-focused': (...args) => ipcRenderer.invoke('windows:get-focused', ...args),

  'app:quit': (...args) => ipcRenderer.invoke('app:quit', ...args),
  'app:get-version': (...args) => ipcRenderer.invoke('app:get-version', ...args),

  on: {
    'tab:created': (callback) => {
      const listener = (_: any, data: any) => callback(data);
      ipcRenderer.on('tab:created', listener);
      return () => ipcRenderer.removeListener('tab:created', listener);
    },
    'tab:removed': (callback) => {
      const listener = (_: any, data: any) => callback(data);
      ipcRenderer.on('tab:removed', listener);
      return () => ipcRenderer.removeListener('tab:removed', listener);
    },
    'tab:updated': (callback) => {
      const listener = (_: any, data: any) => callback(data);
      ipcRenderer.on('tab:updated', listener);
      return () => ipcRenderer.removeListener('tab:updated', listener);
    },
    'tab:navigation-started': (callback) => {
      const listener = (_: any, data: any) => callback(data);
      ipcRenderer.on('tab:navigation-started', listener);
      return () => ipcRenderer.removeListener('tab:navigation-started', listener);
    },
    'tab:navigation-completed': (callback) => {
      const listener = (_: any, data: any) => callback(data);
      ipcRenderer.on('tab:navigation-completed', listener);
      return () => ipcRenderer.removeListener('tab:navigation-completed', listener);
    },
    'window:created': (callback) => {
      const listener = (_: any, data: any) => callback(data);
      ipcRenderer.on('window:created', listener);
      return () => ipcRenderer.removeListener('window:created', listener);
    },
    'window:closed': (callback) => {
      const listener = (_: any, data: any) => callback(data);
      ipcRenderer.on('window:closed', listener);
      return () => ipcRenderer.removeListener('window:closed', listener);
    },
    'window:focused': (callback) => {
      const listener = (_: any, data: any) => callback(data);
      ipcRenderer.on('window:focused', listener);
      return () => ipcRenderer.removeListener('window:focused', listener);
    }
  },

  removeAllListeners: (channel) => {
    ipcRenderer.removeAllListeners(channel as string);
  }
};

contextBridge.exposeInMainWorld('electronAPI', api);

declare global {
  interface Window {
    electronAPI: typeof api;
  }
}