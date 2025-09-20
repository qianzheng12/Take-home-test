import React from 'react';
import { Tab } from '../../interfaces/tab';

interface BrowserViewProps {
  activeTab: Tab | undefined;
}

export const BrowserView: React.FC<BrowserViewProps> = ({ activeTab }) => {
  if (!activeTab) {
    return (
      <div style={{
        flex: 1,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: '#f5f5f5',
        color: '#666',
        fontSize: '18px'
      }}>
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '48px', marginBottom: '16px' }}>🌐</div>
          <div>Welcome to Fellou Browser</div>
          <div style={{ fontSize: '14px', marginTop: '8px', color: '#999' }}>
            Create a new tab to start browsing
          </div>
        </div>
      </div>
    );
  }

  if (activeTab.url === 'about:blank') {
    return (
      <div style={{
        flex: 1,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: '#ffffff',
        color: '#666',
        fontSize: '16px'
      }}>
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '32px', marginBottom: '16px' }}>📄</div>
          <div>New Tab</div>
          <div style={{ fontSize: '14px', marginTop: '8px', color: '#999' }}>
            Enter a URL in the address bar to start browsing
          </div>
        </div>
      </div>
    );
  }

  return (
    <div style={{
      flex: 1,
      background: '#ffffff',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      color: '#666'
    }}>
      <div style={{ textAlign: 'center' }}>
        <div style={{ fontSize: '32px', marginBottom: '16px' }}>🔗</div>
        <div>Content loading...</div>
        <div style={{ fontSize: '14px', marginTop: '8px', color: '#999' }}>
          URL: {activeTab.url}
        </div>
        <div style={{
          fontSize: '12px',
          marginTop: '16px',
          padding: '8px 16px',
          background: '#f0f0f0',
          borderRadius: '4px',
          maxWidth: '400px',
          wordBreak: 'break-word'
        }}>
          Note: This is a simplified browser interface for the take-home test.
          The actual web content rendering will be handled by Electron's BrowserView
          which is attached to the tab in the main process.
        </div>
      </div>
    </div>
  );
};