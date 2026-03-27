'use client';

import { useState, useRef, useEffect } from 'react';
import { GitBranch, AlertCircle, AlertTriangle } from 'lucide-react';
import { useEditor } from '@/context/EditorContext';
import { useTheme } from '@/context/ThemeContext';
import { THEMES } from '@/lib/themes';
import { ThemeId } from '@/types/theme';

export default function StatusBar() {
  const { cursorPosition } = useEditor();
  const { theme, setTheme } = useTheme();
  const [showThemePicker, setShowThemePicker] = useState(false);
  const pickerRef = useRef<HTMLDivElement>(null);

  const currentTheme = THEMES.find((t) => t.id === theme);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (pickerRef.current && !pickerRef.current.contains(e.target as Node)) {
        setShowThemePicker(false);
      }
    };
    if (showThemePicker) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [showThemePicker]);

  const statusItemStyle: React.CSSProperties = {
    display: 'flex',
    alignItems: 'center',
    gap: '4px',
    padding: '0 8px',
    height: '100%',
    cursor: 'default',
    fontSize: '12px',
    whiteSpace: 'nowrap',
    transition: 'background 0.1s',
  };

  return (
    <div
      style={{
        height: '28px',
        background: 'var(--status-bg)',
        color: 'var(--status-fg)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        fontSize: '12px',
        userSelect: 'none',
        position: 'relative',
        zIndex: 50,
        gridColumn: '1 / -1',
      }}
    >
      {/* Left side */}
      <div className="flex items-center h-full">
        <div
          style={{
            ...statusItemStyle,
            cursor: 'pointer',
          }}
          onMouseEnter={(e) => {
            (e.currentTarget as HTMLElement).style.background = 'var(--status-hover)';
          }}
          onMouseLeave={(e) => {
            (e.currentTarget as HTMLElement).style.background = 'transparent';
          }}
        >
          <GitBranch size={13} />
          <span>main</span>
        </div>

        <div
          style={{ ...statusItemStyle }}
          onMouseEnter={(e) => {
            (e.currentTarget as HTMLElement).style.background = 'var(--status-hover)';
          }}
          onMouseLeave={(e) => {
            (e.currentTarget as HTMLElement).style.background = 'transparent';
          }}
        >
          <AlertCircle size={13} />
          <span>0</span>
        </div>

        <div
          style={{ ...statusItemStyle }}
          onMouseEnter={(e) => {
            (e.currentTarget as HTMLElement).style.background = 'var(--status-hover)';
          }}
          onMouseLeave={(e) => {
            (e.currentTarget as HTMLElement).style.background = 'transparent';
          }}
        >
          <AlertTriangle size={13} />
          <span>0</span>
        </div>
      </div>

      {/* Right side */}
      <div className="flex items-center h-full">
        {/* Theme switcher */}
        <div ref={pickerRef} style={{ position: 'relative', height: '100%' }}>
          <button
            onClick={() => setShowThemePicker((v) => !v)}
            style={{
              ...statusItemStyle,
              cursor: 'pointer',
              background: showThemePicker ? 'var(--status-hover)' : 'transparent',
              border: 'none',
              color: 'var(--status-fg)',
              height: '100%',
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLElement).style.background = 'var(--status-hover)';
            }}
            onMouseLeave={(e) => {
              if (!showThemePicker) {
                (e.currentTarget as HTMLElement).style.background = 'transparent';
              }
            }}
          >
            {currentTheme?.label ?? theme}
          </button>

          {showThemePicker && (
            <div
              style={{
                position: 'absolute',
                bottom: '34px',
                right: 0,
                background: 'var(--glass-bg)',
                backdropFilter: 'blur(16px) saturate(180%)',
                WebkitBackdropFilter: 'blur(16px) saturate(180%)',
                border: '1px solid var(--glass-border)',
                borderRadius: '8px',
                minWidth: '220px',
                zIndex: 100,
                boxShadow: '0 8px 32px rgba(0,0,0,0.45)',
                overflow: 'hidden',
                animation: 'fadeSlideIn 0.15s ease forwards',
              }}
            >
              <div
                style={{
                  padding: '6px 12px',
                  fontSize: '11px',
                  color: 'var(--sidebar-header)',
                  fontWeight: 600,
                  textTransform: 'uppercase',
                  letterSpacing: '0.08em',
                  borderBottom: '1px solid var(--panel-border)',
                }}
              >
                Color Theme
              </div>
              {THEMES.map((t) => (
                <button
                  key={t.id}
                  onClick={() => {
                    setTheme(t.id as ThemeId);
                    setShowThemePicker(false);
                  }}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                    width: '100%',
                    padding: '7px 12px',
                    background: theme === t.id ? 'var(--sidebar-active-bg)' : 'transparent',
                    color: theme === t.id ? 'var(--sidebar-active-fg)' : 'var(--sidebar-fg)',
                    border: 'none',
                    cursor: 'pointer',
                    fontSize: '13px',
                    textAlign: 'left',
                    outline: 'none',
                  }}
                  onMouseEnter={(e) => {
                    if (theme !== t.id) {
                      (e.currentTarget as HTMLElement).style.background = 'var(--sidebar-hover)';
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (theme !== t.id) {
                      (e.currentTarget as HTMLElement).style.background = 'transparent';
                    }
                  }}
                >
                  <span
                    style={{
                      width: '12px',
                      height: '12px',
                      borderRadius: '50%',
                      background: t.isDark ? '#444' : '#ddd',
                      border: '2px solid var(--border-color)',
                      flexShrink: 0,
                    }}
                  />
                  {t.label}
                </button>
              ))}
            </div>
          )}
        </div>

        <div style={{ ...statusItemStyle }}>
          Ln {cursorPosition.line}, Col {cursorPosition.col}
        </div>

        <div style={{ ...statusItemStyle }}>UTF-8</div>

        <div style={{ ...statusItemStyle }}>LF</div>
      </div>
    </div>
  );
}
