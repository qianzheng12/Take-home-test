import React, { useState, useEffect } from 'react';

interface AddressBarProps {
  url: string;
  loading: boolean;
  canGoBack: boolean;
  canGoForward: boolean;
  onNavigate: (url: string) => void;
  onReload: () => void;
  onGoBack: () => void;
  onGoForward: () => void;
}

export const AddressBar: React.FC<AddressBarProps> = ({
  url,
  loading,
  canGoBack,
  canGoForward,
  onNavigate,
  onReload,
  onGoBack,
  onGoForward
}) => {
  const [inputValue, setInputValue] = useState(url);
  const [isEditing, setIsEditing] = useState(false);

  useEffect(() => {
    if (!isEditing) {
      setInputValue(url);
    }
  }, [url, isEditing]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    let navigateUrl = inputValue.trim();

    if (!navigateUrl) return;

    if (!navigateUrl.includes('.') && !navigateUrl.startsWith('http')) {
      navigateUrl = `https://www.google.com/search?q=${encodeURIComponent(navigateUrl)}`;
    } else if (!navigateUrl.startsWith('http://') && !navigateUrl.startsWith('https://')) {
      navigateUrl = `https://${navigateUrl}`;
    }

    onNavigate(navigateUrl);
    setIsEditing(false);
  };

  const ButtonStyle: React.CSSProperties = {
    width: '32px',
    height: '32px',
    border: 'none',
    background: 'transparent',
    cursor: 'pointer',
    borderRadius: '6px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '14px',
    color: '#666'
  };

  const DisabledButtonStyle: React.CSSProperties = {
    ...ButtonStyle,
    color: '#ccc',
    cursor: 'not-allowed'
  };

  return (
    <div style={{
      display: 'flex',
      alignItems: 'center',
      padding: '8px 16px',
      background: '#ffffff',
      gap: '8px'
    }}>
      <button
        style={canGoBack ? ButtonStyle : DisabledButtonStyle}
        onClick={canGoBack ? onGoBack : undefined}
        disabled={!canGoBack}
        onMouseEnter={(e) => {
          if (canGoBack) e.currentTarget.style.background = '#f0f0f0';
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.background = 'transparent';
        }}
      >
        ←
      </button>

      <button
        style={canGoForward ? ButtonStyle : DisabledButtonStyle}
        onClick={canGoForward ? onGoForward : undefined}
        disabled={!canGoForward}
        onMouseEnter={(e) => {
          if (canGoForward) e.currentTarget.style.background = '#f0f0f0';
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.background = 'transparent';
        }}
      >
        →
      </button>

      <button
        style={ButtonStyle}
        onClick={onReload}
        onMouseEnter={(e) => {
          e.currentTarget.style.background = '#f0f0f0';
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.background = 'transparent';
        }}
      >
        {loading ? '×' : '↻'}
      </button>

      {/* TODO: Candidate needs to implement recording and workflow functionality */}
      <button
        style={{
          ...ButtonStyle,
          width: 'auto',
          padding: '6px 12px',
          fontSize: '12px',
          color: '#007AFF',
          border: '1px solid #007AFF',
          borderRadius: '4px',
          background: 'transparent',
          marginLeft: '8px'
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.background = '#f0f8ff';
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.background = 'transparent';
        }}
        onClick={() => {
          // TODO: Candidate needs to implement recording toggle logic
          console.log('Recording button clicked - implement recording functionality');
        }}
      >
        🔴 Record
      </button>

      <button
        style={{
          ...ButtonStyle,
          width: 'auto',
          padding: '6px 12px',
          fontSize: '12px',
          color: '#666',
          border: '1px solid #ccc',
          borderRadius: '4px',
          background: 'transparent'
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.background = '#f0f0f0';
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.background = 'transparent';
        }}
        onClick={() => {
          // TODO: Candidate needs to implement workflow loading logic
          console.log('Load Workflow button clicked - implement workflow loading functionality');
        }}
      >
        📂 Load Workflow
      </button>

      <form onSubmit={handleSubmit} style={{ flex: 1, marginLeft: '16px' }}>
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onFocus={() => setIsEditing(true)}
          onBlur={() => setIsEditing(false)}
          placeholder="Search or enter address"
          style={{
            width: '100%',
            padding: '8px 12px',
            border: '1px solid #e0e0e0',
            borderRadius: '20px',
            fontSize: '14px',
            outline: 'none',
            background: '#f8f8f8'
          }}
        />
      </form>
    </div>
  );
};