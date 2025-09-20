export interface Tab {
  id: number;
  url: string;
  title: string;
  isLoading: boolean;
  favicon?: string;
  windowId?: number;
  groupId?: number;
  isBackground?: boolean;
  canGoBack?: boolean;
  canGoForward?: boolean;
  createdAt: number;
  updatedAt: number;
}

export interface TabCreateOptions {
  url?: string;
  windowId?: number;
  groupId?: number;
  isBackground?: boolean;
}

export interface TabUpdateData {
  url?: string;
  title?: string;
  isLoading?: boolean;
  favicon?: string;
  canGoBack?: boolean;
  canGoForward?: boolean;
}