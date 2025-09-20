# Fellou Browser - Take Home Test

A basic Electron browser implementation for the take-home test. This browser follows the same architectural patterns as the production Fellou browser but with minimal features to serve as a foundation for implementing recording and replay functionality.

## Architecture Overview

This browser follows the same multi-process architecture as described in the Fellou production browser:

- **Main Process**: Handles application lifecycle, window management, and browser logic
- **Renderer Process**: React-based UI for the browser interface
- **Preload Scripts**: Secure bridge between main and renderer processes using IPC

## Key Features

- ✅ Basic tab management (create, close, navigate)
- ✅ Window management
- ✅ Address bar with navigation controls
- ✅ IPC communication system
- ✅ TypeScript support
- ✅ React-based UI

## Project Structure

```
src/
├── main/                    # Main Electron process
│   ├── index.ts            # Application entry point
│   ├── browser/            # Browser logic
│   │   └── tabService.ts   # Tab management service
│   ├── windows/            # Window management
│   │   └── windowManager.ts
│   └── ipc/                # IPC handlers
│       ├── index.ts        # IPC initialization
│       ├── tabs.ts         # Tab-related IPC
│       ├── windows.ts      # Window-related IPC
│       └── app.ts          # App-related IPC
├── renderer/               # Renderer process (UI)
│   ├── index.tsx          # Renderer entry point
│   └── components/        # React components
│       ├── BrowserApp.tsx # Main app component
│       ├── TabBar.tsx     # Tab bar component
│       ├── AddressBar.tsx # Address bar component
│       └── BrowserView.tsx # Browser view placeholder
├── preload/               # Preload scripts
│   └── index.ts          # Main preload script
├── interfaces/           # TypeScript interfaces
│   ├── tab.ts           # Tab-related types
│   ├── window.ts        # Window-related types
│   └── ipc.ts           # IPC channel definitions
└── common/              # Shared utilities (empty for now)
```

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start development mode:
```bash
npm run dev
```

This will start both the Vite dev server for the renderer process and Electron.

### Building

To build the application:

```bash
npm run build
```

To package the application:

```bash
npm run pack
```

## Available Scripts

- `npm run dev` - Start development mode with hot reload
- `npm run dev:debug` - Start development mode with DevTools enabled for debugging
- `npm run build` - Build both main and renderer processes
- `npm run start` - Start the built application
- `npm run pack` - Package the application with electron-builder
- `npm run clean` - Clean build artifacts

## Debugging

For debugging during development:

```bash
npm run dev:debug
```

This will:
- Start the development server with hot reload
- Open Chrome DevTools automatically for the main UI
- Enable keyboard shortcuts (Cmd+Option+I on Mac, F12 on others) to toggle DevTools
- Allow inspection of React components, console logs, and network requests

## IPC Communication

The browser uses a comprehensive IPC system for communication between processes:

### Tab Management
- `tabs:create` - Create a new tab
- `tabs:remove` - Close a tab
- `tabs:navigate` - Navigate to a URL
- `tabs:reload` - Reload current tab
- `tabs:go-back` / `tabs:go-forward` - Navigation history

### Window Management
- `windows:create` - Create a new window
- `windows:close` - Close a window
- `windows:get-all` - Get all windows

### Events
- `tab:created` / `tab:removed` / `tab:updated` - Tab lifecycle events
- `window:created` / `window:closed` - Window lifecycle events
