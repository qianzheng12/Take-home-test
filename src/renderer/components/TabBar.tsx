import React from 'react';
import { Tab } from '../../interfaces/tab';

interface TabBarProps {
  tabs: Tab[];
  activeTabId: number | null;
  onTabSelect: (tabId: number) => void;
  onTabClose: (tabId: number) => void;
  onNewTab: () => void;
}

export const TabBar: React.FC<TabBarProps> = ({
  tabs,
  activeTabId,
  onTabSelect,
  onTabClose,
  onNewTab
}) => {
  const truncateTitle = (title: string, maxLength: number = 20) => {
    if (title.length <= maxLength) return title;
    return title.substring(0, maxLength) + '...';
  };

  return (
    <div style={{
      display: 'flex',
      alignItems: 'center',
      height: '40px',
      paddingLeft: '80px', // Space for macOS traffic lights
      background: '#f5f5f5',
      borderBottom: '1px solid #e0e0e0'
    }}>
      {tabs.map(tab => (
        <div
          key={tab.id}
          style={{
            display: 'flex',
            alignItems: 'center',
            padding: '8px 12px',
            minWidth: '120px',
            maxWidth: '200px',
            background: tab.id === activeTabId ? '#ffffff' : 'transparent',
            border: tab.id === activeTabId ? '1px solid #e0e0e0' : 'none',
            borderBottom: 'none',
            borderRadius: '8px 8px 0 0',
            cursor: 'pointer',
            marginRight: '2px',
            position: 'relative'
          }}
          onClick={() => onTabSelect(tab.id)}
        >
          {tab.favicon && (
            <img
              src={tab.favicon}
              alt=""
              style={{
                width: '16px',
                height: '16px',
                marginRight: '8px'
              }}
            />
          )}
          <span style={{
            fontSize: '13px',
            color: '#333',
            overflow: 'hidden',
            whiteSpace: 'nowrap',
            textOverflow: 'ellipsis',
            flex: 1
          }}>
            {truncateTitle(tab.title || 'New Tab')}
          </span>
          {tab.isLoading && (
            <div style={{
              width: '12px',
              height: '12px',
              border: '2px solid #e0e0e0',
              borderTop: '2px solid #007AFF',
              borderRadius: '50%',
              animation: 'spin 1s linear infinite',
              marginLeft: '8px'
            }} />
          )}
          <button
            style={{
              width: '16px',
              height: '16px',
              border: 'none',
              background: 'transparent',
              cursor: 'pointer',
              marginLeft: '8px',
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '12px',
              color: '#666'
            }}
            onClick={(e) => {
              e.stopPropagation();
              onTabClose(tab.id);
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = '#f0f0f0';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = 'transparent';
            }}
          >
            ×
          </button>
        </div>
      ))}

      <button
        style={{
          width: '30px',
          height: '30px',
          border: 'none',
          background: 'transparent',
          cursor: 'pointer',
          marginLeft: '8px',
          borderRadius: '50%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: '18px',
          color: '#666'
        }}
        onClick={onNewTab}
        onMouseEnter={(e) => {
          e.currentTarget.style.background = '#f0f0f0';
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.background = 'transparent';
        }}
      >
        +
      </button>

      <style>
        {`
          @keyframes spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
          }
        `}
      </style>
    </div>
  );
};