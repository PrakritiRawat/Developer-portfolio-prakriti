'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useEditor } from '@/context/EditorContext';
import { FileId } from '@/types/editor';
import { useIsMobile } from '@/hooks/useIsMobile';

// ─── Types ────────────────────────────────────────────────────────────────────

type MenuItemDef =
  | { type: 'separator' }
  | { type: 'item'; label: string; shortcut?: string; disabled?: boolean; action?: () => void };

interface MenuDef {
  label: string;
  items: MenuItemDef[];
}

// ─── Single dropdown menu ─────────────────────────────────────────────────────

function DropdownMenu({
  items,
  onClose,
}: {
  items: MenuItemDef[];
  onClose: () => void;
}) {
  const [focused, setFocused] = useState<number>(-1);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      const actionable = items
        .map((it, i) => ({ it, i }))
        .filter(({ it }) => it.type === 'item' && !(it as { disabled?: boolean }).disabled);

      if (e.key === 'Escape') { onClose(); return; }
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        const cur = actionable.findIndex(({ i }) => i === focused);
        const next = actionable[(cur + 1) % actionable.length];
        setFocused(next?.i ?? -1);
      }
      if (e.key === 'ArrowUp') {
        e.preventDefault();
        const cur = actionable.findIndex(({ i }) => i === focused);
        const prev = actionable[(cur - 1 + actionable.length) % actionable.length];
        setFocused(prev?.i ?? -1);
      }
      if (e.key === 'Enter' && focused >= 0) {
        const item = items[focused];
        if (item.type === 'item' && item.action) { item.action(); onClose(); }
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [items, focused, onClose]);

  return (
    <motion.div
      ref={menuRef}
      initial={{ opacity: 0, y: -4, scaleY: 0.95 }}
      animate={{ opacity: 1, y: 0, scaleY: 1 }}
      exit={{ opacity: 0, y: -4, scaleY: 0.95 }}
      transition={{ duration: 0.1, ease: 'easeOut' }}
      style={{
        position: 'absolute',
        top: 'calc(100% + 2px)',
        left: 0,
        minWidth: '220px',
        background: 'var(--panel-bg)',
        border: '1px solid var(--panel-border)',
        borderRadius: '6px',
        boxShadow: '0 8px 32px rgba(0,0,0,0.4), 0 2px 8px rgba(0,0,0,0.3)',
        zIndex: 9999,
        overflow: 'hidden',
        transformOrigin: 'top left',
        padding: '4px 0',
      }}
    >
      {items.map((item, i) => {
        if (item.type === 'separator') {
          return (
            <div key={i} style={{ height: '1px', background: 'var(--panel-border)', margin: '4px 0' }} />
          );
        }
        const isDisabled = item.disabled;
        const isFocused = focused === i;
        return (
          <div
            key={i}
            onMouseEnter={() => setFocused(i)}
            onMouseLeave={() => setFocused(-1)}
            onClick={() => {
              if (!isDisabled && item.action) { item.action(); onClose(); }
            }}
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '5px 16px 5px 24px',
              fontSize: '12px',
              color: isDisabled ? 'var(--activity-inactive)' : isFocused ? 'var(--editor-fg)' : 'var(--editor-fg)',
              background: isFocused && !isDisabled ? 'var(--tab-active-top)' : 'transparent',
              cursor: isDisabled ? 'default' : 'default',
              opacity: isDisabled ? 0.45 : 1,
              transition: 'background 0.08s',
              gap: '24px',
              userSelect: 'none',
            }}
          >
            <span>{item.label}</span>
            {item.shortcut && (
              <span style={{
                fontSize: '11px',
                color: isFocused && !isDisabled ? 'rgba(255,255,255,0.75)' : 'var(--activity-inactive)',
                whiteSpace: 'nowrap',
              }}>
                {item.shortcut}
              </span>
            )}
          </div>
        );
      })}
    </motion.div>
  );
}

// ─── Menu button + dropdown ───────────────────────────────────────────────────

function MenuButton({
  label,
  items,
  isOpen,
  onOpen,
  onClose,
}: {
  label: string;
  items: MenuItemDef[];
  isOpen: boolean;
  onOpen: () => void;
  onClose: () => void;
}) {
  const ref = useRef<HTMLDivElement>(null);

  return (
    <div ref={ref} style={{ position: 'relative', height: '100%', display: 'flex', alignItems: 'center' }}>
      <button
        onMouseDown={(e) => { e.preventDefault(); isOpen ? onClose() : onOpen(); }}
        style={{
          background: isOpen ? 'var(--activity-active-bg)' : 'transparent',
          border: 'none',
          color: isOpen ? 'var(--editor-fg)' : 'var(--activity-inactive)',
          fontSize: '12px',
          padding: '0 9px',
          height: '100%',
          cursor: 'default',
          outline: 'none',
          fontFamily: 'inherit',
          borderRadius: '3px',
          transition: 'background 0.1s, color 0.1s',
          whiteSpace: 'nowrap',
        }}
        onMouseEnter={(e) => {
          if (!isOpen) {
            (e.currentTarget as HTMLElement).style.background = 'var(--activity-active-bg)';
            (e.currentTarget as HTMLElement).style.color = 'var(--editor-fg)';
          }
        }}
        onMouseLeave={(e) => {
          if (!isOpen) {
            (e.currentTarget as HTMLElement).style.background = 'transparent';
            (e.currentTarget as HTMLElement).style.color = 'var(--activity-inactive)';
          }
        }}
      >
        {label}
      </button>
      <AnimatePresence>
        {isOpen && <DropdownMenu items={items} onClose={onClose} />}
      </AnimatePresence>
    </div>
  );
}

// ─── TitleBar ─────────────────────────────────────────────────────────────────

export default function TitleBar() {
  const { activeTab, openTabs, dispatch, openTab, closeTab } = useEditor();
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const menuBarRef = useRef<HTMLDivElement>(null);
  const isMobile = useIsMobile();

  const close = useCallback(() => setOpenMenu(null), []);

  // Close on outside click
  useEffect(() => {
    if (!openMenu) return;
    const handler = (e: MouseEvent) => {
      if (!menuBarRef.current?.contains(e.target as Node)) close();
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, [openMenu, close]);

  // Hover to switch menus when one is already open
  const handleHover = (label: string) => {
    if (openMenu && openMenu !== label) setOpenMenu(label);
  };

  const MENUS: MenuDef[] = [
    {
      label: 'File',
      items: [
        { type: 'item', label: 'New File',          shortcut: 'Ctrl+N',       disabled: true },
        { type: 'item', label: 'Open File…',         shortcut: 'Ctrl+O',       disabled: true },
        { type: 'separator' },
        { type: 'item', label: 'Save',               shortcut: 'Ctrl+S',       disabled: true },
        { type: 'item', label: 'Save All',           shortcut: 'Ctrl+Shift+S', disabled: true },
        { type: 'separator' },
        {
          type: 'item', label: 'Close Editor',
          shortcut: 'Ctrl+W',
          disabled: !activeTab,
          action: () => activeTab && closeTab(activeTab),
        },
        {
          type: 'item', label: 'Close All Editors',
          disabled: openTabs.length === 0,
          action: () => [...openTabs].forEach((t) => closeTab(t as FileId)),
        },
        { type: 'separator' },
        { type: 'item', label: 'Exit',               disabled: true },
      ],
    },
    {
      label: 'Edit',
      items: [
        { type: 'item', label: 'Undo',   shortcut: 'Ctrl+Z',       disabled: true },
        { type: 'item', label: 'Redo',   shortcut: 'Ctrl+Shift+Z', disabled: true },
        { type: 'separator' },
        { type: 'item', label: 'Cut',    shortcut: 'Ctrl+X',       disabled: true },
        { type: 'item', label: 'Copy',   shortcut: 'Ctrl+C',       disabled: true },
        { type: 'item', label: 'Paste',  shortcut: 'Ctrl+V',       disabled: true },
        { type: 'separator' },
        { type: 'item', label: 'Find',   shortcut: 'Ctrl+F',       disabled: true },
        { type: 'item', label: 'Replace',shortcut: 'Ctrl+H',       disabled: true },
      ],
    },
    {
      label: 'View',
      items: [
        {
          type: 'item', label: 'Explorer',
          shortcut: 'Ctrl+Shift+E',
          action: () => dispatch({ type: 'SET_SIDEBAR_PANEL', panel: 'explorer' }),
        },
        {
          type: 'item', label: 'Search',
          shortcut: 'Ctrl+Shift+F',
          action: () => dispatch({ type: 'SET_SIDEBAR_PANEL', panel: 'search' }),
        },
        {
          type: 'item', label: 'Source Control',
          shortcut: 'Ctrl+Shift+G',
          action: () => dispatch({ type: 'SET_SIDEBAR_PANEL', panel: 'git' }),
        },
        {
          type: 'item', label: 'Extensions',
          shortcut: 'Ctrl+Shift+X',
          action: () => dispatch({ type: 'SET_SIDEBAR_PANEL', panel: 'extensions' }),
        },
        { type: 'separator' },
        {
          type: 'item', label: 'Toggle Primary Sidebar',
          shortcut: 'Ctrl+B',
          action: () => dispatch({ type: 'TOGGLE_SIDEBAR' }),
        },
        {
          type: 'item', label: 'Toggle Panel',
          shortcut: 'Ctrl+`',
          action: () => dispatch({ type: 'TOGGLE_TERMINAL' }),
        },
        { type: 'separator' },
        { type: 'item', label: 'Word Wrap',         shortcut: 'Alt+Z',  disabled: true },
        { type: 'item', label: 'Minimap',           disabled: true },
        { type: 'item', label: 'Breadcrumbs',       disabled: true },
        { type: 'separator' },
        {
          type: 'item', label: 'Color Theme',
          shortcut: 'Ctrl+K T',
          action: () => { openTab('welcome.tsx'); close(); },
        },
      ],
    },
    {
      label: 'Go',
      items: [
        { type: 'item', label: 'Back',            shortcut: 'Alt+←',      disabled: true },
        { type: 'item', label: 'Forward',         shortcut: 'Alt+→',      disabled: true },
        { type: 'separator' },
        { type: 'item', label: 'Go to File…',     shortcut: 'Ctrl+P',     disabled: true },
        { type: 'item', label: 'Go to Symbol…',   shortcut: 'Ctrl+Shift+O', disabled: true },
        { type: 'item', label: 'Go to Line…',     shortcut: 'Ctrl+G',     disabled: true },
        { type: 'separator' },
        {
          type: 'item', label: 'Go to about.md',
          action: () => openTab('about.md'),
        },
        {
          type: 'item', label: 'Go to projects.json',
          action: () => openTab('projects.json'),
        },
        {
          type: 'item', label: 'Go to skills.ts',
          action: () => openTab('skills.ts'),
        },
        {
          type: 'item', label: 'Go to contact.tsx',
          action: () => openTab('contact.tsx'),
        },
      ],
    },
    {
      label: 'Run',
      items: [
        { type: 'item', label: 'Start Debugging',          shortcut: 'F5',          disabled: true },
        { type: 'item', label: 'Run Without Debugging',    shortcut: 'Ctrl+F5',     disabled: true },
        { type: 'item', label: 'Stop Debugging',           shortcut: 'Shift+F5',    disabled: true },
        { type: 'separator' },
        { type: 'item', label: 'Toggle Breakpoint',        shortcut: 'F9',          disabled: true },
        { type: 'separator' },
        { type: 'item', label: 'Add Configuration…',       disabled: true },
      ],
    },
    {
      label: 'Terminal',
      items: [
        {
          type: 'item', label: 'New Terminal',
          shortcut: 'Ctrl+`',
          action: () => dispatch({ type: 'TOGGLE_TERMINAL' }),
        },
        { type: 'separator' },
        { type: 'item', label: 'Split Terminal',    disabled: true },
        { type: 'item', label: 'Kill Terminal',     disabled: true },
        { type: 'separator' },
        { type: 'item', label: 'Clear',             disabled: true },
        { type: 'separator' },
        { type: 'item', label: 'Select Default Profile', disabled: true },
      ],
    },
    {
      label: 'Help',
      items: [
        {
          type: 'item', label: 'Welcome',
          action: () => openTab('welcome.tsx'),
        },
        {
          type: 'item', label: 'Documentation',
          action: () => openTab('README.md'),
        },
        { type: 'separator' },
        { type: 'item', label: 'Keyboard Shortcuts',  shortcut: 'Ctrl+K Ctrl+S', disabled: true },
        { type: 'item', label: 'Command Palette…',    shortcut: 'Ctrl+Shift+P',  disabled: true },
        { type: 'separator' },
        { type: 'item', label: 'Check for Updates…',  disabled: true },
        { type: 'separator' },
        {
          type: 'item', label: 'About',
          action: () => openTab('README.md'),
        },
      ],
    },
  ];

  const parts = activeTab ? ['portfolio', activeTab] : ['portfolio'];

  return (
    <div
      style={{
        height: '38px',
        background: 'var(--glass-bg)',
        backdropFilter: 'blur(12px) saturate(160%)',
        WebkitBackdropFilter: 'blur(12px) saturate(160%)',
        borderBottom: '1px solid var(--glass-border)',
        display: 'flex',
        alignItems: 'center',
        flexShrink: 0,
        userSelect: 'none',
        position: 'relative',
        zIndex: 100,
      }}
    >
      {/* Traffic lights */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '0 12px', zIndex: 1, flexShrink: 0 }}>
        {[
          { color: '#ff5f57', shadow: 'rgba(255,95,87,0.6)' },
          { color: '#febc2e', shadow: 'rgba(254,188,46,0.6)' },
          { color: '#28c840', shadow: 'rgba(40,200,64,0.6)' },
        ].map((btn, i) => (
          <motion.div
            key={i}
            whileHover={{ scale: 1.2, boxShadow: `0 0 8px 2px ${btn.shadow}` }}
            whileTap={{ scale: 0.85 }}
            style={{
              width: '12px', height: '12px', borderRadius: '50%',
              background: btn.color, flexShrink: 0, cursor: 'default',
              boxShadow: '0 0 0 0.5px rgba(0,0,0,0.25)',
            }}
          />
        ))}
      </div>

      {/* Menu bar — desktop only */}
      {!isMobile && (
        <div
          ref={menuBarRef}
          style={{ display: 'flex', alignItems: 'center', height: '100%', gap: '2px', zIndex: 1, flexShrink: 0 }}
        >
          {MENUS.map((menu) => (
            <div
              key={menu.label}
              onMouseEnter={() => handleHover(menu.label)}
              style={{ height: '100%', display: 'flex', alignItems: 'center' }}
            >
              <MenuButton
                label={menu.label}
                items={menu.items}
                isOpen={openMenu === menu.label}
                onOpen={() => setOpenMenu(menu.label)}
                onClose={close}
              />
            </div>
          ))}
        </div>
      )}

      {/* Animated breadcrumb — centered */}
      <div style={{
        position: 'absolute', left: '50%', transform: 'translateX(-50%)',
        display: 'flex', alignItems: 'center', gap: '4px',
        fontSize: '12px', pointerEvents: 'none',
      }}>
        <AnimatePresence mode="popLayout">
          {parts.map((part, i) => (
            <motion.span
              key={part}
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 6 }}
              transition={{ duration: 0.2, delay: i * 0.05 }}
              style={{ display: 'flex', alignItems: 'center', gap: '4px' }}
            >
              <span style={{ color: i === parts.length - 1 ? 'var(--editor-fg)' : 'var(--activity-inactive)' }}>
                {part}
              </span>
              {i < parts.length - 1 && (
                <span style={{ color: 'var(--activity-inactive)', opacity: 0.5 }}>›</span>
              )}
            </motion.span>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
}
