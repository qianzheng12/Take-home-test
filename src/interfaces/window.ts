export interface BrowserWindow {
  id: number;
  title: string;
  isVisible: boolean;
  isMaximized: boolean;
  isMinimized: boolean;
  bounds: {
    x: number;
    y: number;
    width: number;
    height: number;
  };
  createdAt: number;
}

export interface WindowCreateOptions {
  width?: number;
  height?: number;
  x?: number;
  y?: number;
  title?: string;
  show?: boolean;
}