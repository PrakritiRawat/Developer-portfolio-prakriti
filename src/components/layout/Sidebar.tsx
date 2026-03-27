'use client';

import { useState, useRef, useEffect } from 'react';
import { ChevronDown, ChevronRight, Check, X } from 'lucide-react';
import { useIsMobile } from '@/hooks/useIsMobile';
import { useEditor } from '@/context/EditorContext';
import { useTheme } from '@/context/ThemeContext';
import { FILE_TREE, FILE_ICON_COLORS } from '@/lib/fileTree';
import FileTypeIcon from '@/components/ui/FileTypeIcon';
import { THEMES } from '@/lib/themes';
import { FileId } from '@/types/editor';
import { ThemeId } from '@/types/theme';

// ─── shared header ────────────────────────────────────────────────────────────

function PanelHeader({ title }: { title: string }) {
  return (
    <div style={{
      color: 'var(--sidebar-header)', fontSize: '11px', fontWeight: 600,
      textTransform: 'uppercase', letterSpacing: '0.1em',
      padding: '10px 16px 6px', userSelect: 'none', flexShrink: 0,
    }}>
      {title}
    </div>
  );
}

// ─── file icon ────────────────────────────────────────────────────────────────

function FileIcon({ ext }: { ext: string }) {
  return <FileTypeIcon ext={ext} size={16} />;
}

// ════════════════════════════════════════════════════════════════════════════
// PANEL 1 — EXPLORER
// ════════════════════════════════════════════════════════════════════════════

function ExplorerPanel() {
  const { activeTab, openTabs, openTab } = useEditor();
  const [folderOpen, setFolderOpen] = useState(true);
  const [hovered, setHovered] = useState<FileId | null>(null);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', overflow: 'hidden' }}>
      <PanelHeader title="Explorer" />

      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 8px 4px' }}>
        <span style={{ fontSize: '10px', color: 'var(--activity-inactive)' }}>
          {openTabs.length} file{openTabs.length !== 1 ? 's' : ''} open
        </span>
      </div>

      {/* Folder toggle */}
      <button
        onClick={() => setFolderOpen((o) => !o)}
        style={{
          background: 'transparent', border: 'none', cursor: 'pointer',
          color: 'var(--sidebar-fg)', padding: '5px 8px',
          fontSize: '11px', fontWeight: 700, userSelect: 'none', outline: 'none',
          display: 'flex', alignItems: 'center', gap: '3px', width: '100%',
          textTransform: 'uppercase', letterSpacing: '0.06em',
          transition: 'background 0.1s',
        }}
        onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.background = 'var(--sidebar-hover)'; }}
        onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.background = 'transparent'; }}
      >
        {folderOpen ? <ChevronDown size={14} style={{ flexShrink: 0 }} /> : <ChevronRight size={14} style={{ flexShrink: 0 }} />}
        <span>Portfolio</span>
      </button>

      {folderOpen && (
        <div style={{ overflow: 'auto', flex: 1, paddingBottom: '8px' }}>
          {FILE_TREE.map((file) => {
            const isActive = activeTab === file.id;
            const isOpen = openTabs.includes(file.id);
            const isHov = hovered === file.id;
            return (
              <button
                key={file.id}
                onClick={() => openTab(file.id)}
                onMouseEnter={() => setHovered(file.id)}
                onMouseLeave={() => setHovered(null)}
                style={{
                  background: isActive ? 'var(--sidebar-active-bg)' : isHov ? 'var(--sidebar-hover)' : 'transparent',
                  color: isActive ? 'var(--sidebar-active-fg)' : 'var(--sidebar-fg)',
                  border: 'none', cursor: 'pointer', outline: 'none',
                  padding: '4px 8px 4px 24px', fontSize: '13px', textAlign: 'left',
                  display: 'flex', alignItems: 'center', gap: '8px',
                  userSelect: 'none', width: '100%',
                  transition: 'background 0.1s', position: 'relative',
                }}
              >
                {isActive && (
                  <div style={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: '2px', background: 'var(--tab-active-top)' }} />
                )}
                <FileIcon ext={file.ext} />
                <span style={{ whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', flex: 1 }}>
                  {file.label}
                </span>
                {isOpen && !isActive && (
                  <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: FILE_ICON_COLORS[file.ext] ?? '#ccc', flexShrink: 0 }} />
                )}
              </button>
            );
          })}
        </div>
      )}

      <div style={{ borderTop: '1px solid var(--sidebar-border)', padding: '8px 16px', flexShrink: 0 }}>
        <div style={{ color: 'var(--activity-inactive)', fontSize: '11px', fontStyle: 'italic' }}>
          No outgoing changes
        </div>
      </div>
    </div>
  );
}

// ════════════════════════════════════════════════════════════════════════════
// PANEL 2 — SEARCH
// ════════════════════════════════════════════════════════════════════════════

function SearchPanel() {
  const { openTab } = useEditor();
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => { inputRef.current?.focus(); }, []);

  // Simple in-memory index of file contents keywords
  const INDEX: Array<{ file: FileId; ext: string; lines: string[] }> = [
    { file: 'welcome.tsx',    ext: 'tsx',  lines: ['Welcome', 'Developer Portfolio', 'Color Theme', 'Keyboard Shortcuts', 'Explore', 'Stats', 'Years Coding', 'Projects Built'] },
    { file: 'about.md',       ext: 'md',   lines: ['About Me', 'Full Stack Developer', 'Location', 'Bio', 'Links', 'GitHub', 'LinkedIn', 'Twitter', 'Email', 'Interests', 'Quick Facts', 'Availability', 'Open Source'] },
    { file: 'projects.json',  ext: 'json', lines: ['VS Code Portfolio', 'E-Commerce Platform', 'Task Management', 'Weather Dashboard', 'Blog CMS', 'Next.js', 'React', 'TypeScript', 'featured', 'github', 'live'] },
    { file: 'skills.ts',      ext: 'ts',   lines: ['Frontend', 'Backend', 'Tools', 'DevOps', 'React', 'Next.js', 'TypeScript', 'Tailwind', 'Node.js', 'PostgreSQL', 'Docker', 'AWS', 'Rust', 'GraphQL', 'expert', 'advanced', 'intermediate', 'learning'] },
    { file: 'experience.json',ext: 'json', lines: ['Senior Frontend Developer', 'Full Stack Developer', 'Web Developer', 'Tech Startup', 'Digital Agency', 'Freelance', 'Remote', 'New York', '2022', '2020', '2018'] },
    { file: 'contact.tsx',    ext: 'tsx',  lines: ['Contact', 'Name', 'Email', 'Message', 'Send Message', 'Get In Touch', 'Form'] },
    { file: 'README.md',      ext: 'md',   lines: ['README', 'Installation', 'Usage', 'Features', 'Tech Stack', 'Deployment', 'Contributing', 'License'] },
  ];

  const results = query.trim().length < 2 ? [] : INDEX.flatMap((entry) => {
    const matches = entry.lines.filter((l) => l.toLowerCase().includes(query.toLowerCase()));
    return matches.length > 0 ? [{ file: entry.file, ext: entry.ext, matches }] : [];
  });

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', overflow: 'hidden' }}>
      <PanelHeader title="Search" />

      {/* Search input */}
      <div style={{ padding: '4px 12px 10px', flexShrink: 0 }}>
        <div style={{
          display: 'flex', alignItems: 'center',
          background: 'var(--input-bg)', border: '1px solid var(--input-border)',
          borderRadius: '4px', padding: '5px 10px', gap: '6px',
          transition: 'border-color 0.15s',
        }}
          onFocusCapture={(e) => { (e.currentTarget as HTMLElement).style.borderColor = 'var(--input-focus)'; }}
          onBlurCapture={(e) => { (e.currentTarget as HTMLElement).style.borderColor = 'var(--input-border)'; }}
        >
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ color: 'var(--activity-inactive)', flexShrink: 0 }}>
            <circle cx="11" cy="11" r="8" /><path d="m21 21-4.35-4.35" />
          </svg>
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search files…"
            style={{
              background: 'transparent', border: 'none', outline: 'none',
              color: 'var(--editor-fg)', fontFamily: 'inherit', fontSize: '13px',
              flex: 1, caretColor: 'var(--input-focus)',
            }}
          />
          {query && (
            <button
              onClick={() => setQuery('')}
              style={{ background: 'transparent', border: 'none', cursor: 'pointer', color: 'var(--activity-inactive)', padding: 0, outline: 'none', display: 'flex', alignItems: 'center' }}
            >
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 6 6 18M6 6l12 12" /></svg>
            </button>
          )}
        </div>
      </div>

      <div style={{ flex: 1, overflow: 'auto', paddingBottom: '8px' }}>
        {query.trim().length > 0 && query.trim().length < 2 && (
          <div style={{ padding: '8px 16px', fontSize: '12px', color: 'var(--activity-inactive)', fontStyle: 'italic' }}>
            Type at least 2 characters…
          </div>
        )}

        {query.trim().length >= 2 && results.length === 0 && (
          <div style={{ padding: '8px 16px', fontSize: '12px', color: 'var(--activity-inactive)', fontStyle: 'italic' }}>
            No results for &quot;{query}&quot;
          </div>
        )}

        {results.map(({ file, ext, matches }) => (
          <div key={file}>
            {/* File heading */}
            <button
              onClick={() => openTab(file)}
              style={{
                display: 'flex', alignItems: 'center', gap: '8px',
                width: '100%', padding: '5px 12px',
                background: 'transparent', border: 'none', cursor: 'pointer',
                color: 'var(--sidebar-fg)', fontSize: '12px', fontWeight: 600,
                textAlign: 'left', outline: 'none',
                transition: 'background 0.1s',
              }}
              onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.background = 'var(--sidebar-hover)'; }}
              onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.background = 'transparent'; }}
            >
              <FileIcon ext={ext} />
              <span>{file}</span>
              <span style={{ marginLeft: 'auto', fontSize: '10px', color: 'var(--activity-inactive)', background: 'var(--panel-bg)', borderRadius: '3px', padding: '1px 5px' }}>
                {matches.length}
              </span>
            </button>

            {/* Match lines */}
            {matches.slice(0, 4).map((match, i) => {
              const idx = match.toLowerCase().indexOf(query.toLowerCase());
              const before = match.slice(0, idx);
              const hit = match.slice(idx, idx + query.length);
              const after = match.slice(idx + query.length);
              return (
                <button
                  key={i}
                  onClick={() => openTab(file)}
                  style={{
                    display: 'block', width: '100%', padding: '2px 12px 2px 36px',
                    background: 'transparent', border: 'none', cursor: 'pointer',
                    color: 'var(--activity-inactive)', fontSize: '12px',
                    textAlign: 'left', outline: 'none',
                    whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis',
                    transition: 'background 0.1s',
                  }}
                  onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.background = 'var(--sidebar-hover)'; (e.currentTarget as HTMLElement).style.color = 'var(--editor-fg)'; }}
                  onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.background = 'transparent'; (e.currentTarget as HTMLElement).style.color = 'var(--activity-inactive)'; }}
                >
                  {before}
                  <mark style={{ background: 'var(--editor-selection)', color: 'var(--editor-fg)', borderRadius: '2px', padding: '0 1px' }}>{hit}</mark>
                  {after}
                </button>
              );
            })}
            {matches.length > 4 && (
              <div style={{ padding: '2px 12px 4px 36px', fontSize: '11px', color: 'var(--activity-inactive)', fontStyle: 'italic' }}>
                +{matches.length - 4} more…
              </div>
            )}
          </div>
        ))}

        {!query && (
          <div style={{ padding: '12px 16px', fontSize: '12px', color: 'var(--activity-inactive)' }}>
            <div style={{ marginBottom: '8px' }}>Search across all portfolio files.</div>
            <div style={{ fontSize: '11px', fontStyle: 'italic' }}>
              Try: &quot;React&quot;, &quot;experience&quot;, &quot;contact&quot;…
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

// ════════════════════════════════════════════════════════════════════════════
// PANEL 3 — SOURCE CONTROL
// ════════════════════════════════════════════════════════════════════════════

const COMMITS = [
  { hash: 'a3f8c21', message: 'feat: add VS Code portfolio', date: '2h ago', author: 'You' },
  { hash: 'b19de40', message: 'style: enhance UI components', date: '1d ago', author: 'You' },
  { hash: 'c72a1f3', message: 'feat: add 6 themes', date: '2d ago', author: 'You' },
  { hash: 'd45b8e9', message: 'feat: add terminal panel', date: '3d ago', author: 'You' },
  { hash: 'e8c3d12', message: 'chore: initial Next.js setup', date: '4d ago', author: 'You' },
];

function GitPanel() {
  const [expanded, setExpanded] = useState<string | null>('commits');

  const Section = ({ id, label, count, children }: { id: string; label: string; count?: number; children: React.ReactNode }) => (
    <div>
      <button
        onClick={() => setExpanded(expanded === id ? null : id)}
        style={{
          display: 'flex', alignItems: 'center', gap: '4px',
          width: '100%', padding: '6px 8px 6px 12px',
          background: 'transparent', border: 'none', cursor: 'pointer',
          color: 'var(--sidebar-fg)', fontSize: '11px', fontWeight: 700,
          textTransform: 'uppercase', letterSpacing: '0.06em',
          textAlign: 'left', outline: 'none', userSelect: 'none',
          transition: 'background 0.1s',
        }}
        onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.background = 'var(--sidebar-hover)'; }}
        onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.background = 'transparent'; }}
      >
        {expanded === id ? <ChevronDown size={13} style={{ flexShrink: 0 }} /> : <ChevronRight size={13} style={{ flexShrink: 0 }} />}
        <span>{label}</span>
        {count !== undefined && (
          <span style={{ marginLeft: 'auto', fontSize: '10px', background: 'var(--badge-bg)', color: 'var(--badge-fg)', borderRadius: '10px', padding: '1px 6px' }}>
            {count}
          </span>
        )}
      </button>
      {expanded === id && <div>{children}</div>}
    </div>
  );

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', overflow: 'hidden' }}>
      <PanelHeader title="Source Control" />

      {/* Branch info */}
      <div style={{
        display: 'flex', alignItems: 'center', gap: '8px',
        padding: '8px 16px 12px', flexShrink: 0,
        borderBottom: '1px solid var(--sidebar-border)',
      }}>
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ color: 'var(--s-function)', flexShrink: 0 }}>
          <line x1="6" y1="3" x2="6" y2="15" /><circle cx="18" cy="6" r="3" /><circle cx="6" cy="18" r="3" /><path d="M18 9a9 9 0 0 1-9 9" />
        </svg>
        <span style={{ fontSize: '13px', color: 'var(--editor-fg)', fontWeight: 600 }}>main</span>
        <span style={{ fontSize: '11px', color: 'var(--activity-inactive)', marginLeft: 'auto' }}>↑0 ↓0</span>
      </div>

      <div style={{ flex: 1, overflow: 'auto' }}>
        {/* No changes */}
        <Section id="changes" label="Changes" count={0}>
          <div style={{ padding: '12px 16px 8px 24px', fontSize: '12px', color: 'var(--activity-inactive)', fontStyle: 'italic' }}>
            No changes in working tree.
          </div>
        </Section>

        {/* Staged */}
        <Section id="staged" label="Staged" count={0}>
          <div style={{ padding: '12px 16px 8px 24px', fontSize: '12px', color: 'var(--activity-inactive)', fontStyle: 'italic' }}>
            No staged changes.
          </div>
        </Section>

        {/* Commits */}
        <Section id="commits" label="Commits">
          <div style={{ paddingBottom: '4px' }}>
            {COMMITS.map((commit) => (
              <div
                key={commit.hash}
                style={{
                  padding: '6px 12px 6px 24px', cursor: 'default',
                  transition: 'background 0.1s', fontSize: '12px',
                }}
                onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.background = 'var(--sidebar-hover)'; }}
                onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.background = 'transparent'; }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '2px' }}>
                  <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: 'var(--s-function)', border: '2px solid var(--sidebar-bg)', flexShrink: 0, boxSizing: 'border-box' }} />
                  <span style={{ color: 'var(--editor-fg)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', flex: 1 }}>
                    {commit.message}
                  </span>
                </div>
                <div style={{ paddingLeft: '14px', display: 'flex', gap: '8px', color: 'var(--activity-inactive)', fontSize: '11px' }}>
                  <span style={{ color: 'var(--s-const)', fontFamily: 'inherit' }}>{commit.hash}</span>
                  <span>{commit.date}</span>
                </div>
              </div>
            ))}
          </div>
        </Section>
      </div>
    </div>
  );
}

// ════════════════════════════════════════════════════════════════════════════
// PANEL 4 — EXTENSIONS
// ════════════════════════════════════════════════════════════════════════════

const EXTENSIONS = [
  { id: 'prettier',     name: 'Prettier',          publisher: 'Prettier',       version: '10.4.0',  enabled: true,  color: '#F7B93E', letter: 'P', desc: 'Code formatter' },
  { id: 'eslint',       name: 'ESLint',             publisher: 'Microsoft',      version: '3.0.10',  enabled: true,  color: '#4B32C3', letter: 'E', desc: 'Linting for JS/TS' },
  { id: 'tailwind',     name: 'Tailwind CSS',       publisher: 'Tailwind Labs',  version: '0.14.6',  enabled: true,  color: '#38BDF8', letter: 'T', desc: 'IntelliSense for Tailwind' },
  { id: 'gitlens',      name: 'GitLens',            publisher: 'GitKraken',      version: '15.5.0',  enabled: true,  color: '#EA4C89', letter: 'G', desc: 'Git supercharged' },
  { id: 'ts-errors',    name: 'Pretty TypeScript',  publisher: 'yoavbls',        version: '0.7.0',   enabled: true,  color: '#3178C6', letter: 'T', desc: 'Human-readable TS errors' },
  { id: 'icons',        name: 'Material Icon Theme',publisher: 'Philipp Kief',   version: '5.1.0',   enabled: true,  color: '#90CAF9', letter: 'M', desc: 'File icon theme' },
  { id: 'copilot',      name: 'GitHub Copilot',     publisher: 'GitHub',         version: '1.234.0', enabled: true,  color: '#24292E', letter: 'C', desc: 'AI pair programmer' },
  { id: 'vim',          name: 'Vim',                publisher: 'vscodevim',      version: '1.27.3',  enabled: false, color: '#019733', letter: 'V', desc: 'Vim emulation' },
];

function ExtensionsPanel() {
  const [search, setSearch] = useState('');

  const filtered = EXTENSIONS.filter(
    (e) => e.name.toLowerCase().includes(search.toLowerCase()) ||
           e.publisher.toLowerCase().includes(search.toLowerCase())
  );

  const enabled = filtered.filter((e) => e.enabled);
  const disabled = filtered.filter((e) => !e.enabled);

  const ExtGroup = ({ label, items }: { label: string; items: typeof EXTENSIONS }) => {
    const [open, setOpen] = useState(true);
    if (items.length === 0) return null;
    return (
      <div>
        <button
          onClick={() => setOpen((o) => !o)}
          style={{
            display: 'flex', alignItems: 'center', gap: '4px',
            width: '100%', padding: '5px 8px', background: 'transparent',
            border: 'none', cursor: 'pointer', color: 'var(--sidebar-fg)',
            fontSize: '11px', fontWeight: 700, textTransform: 'uppercase',
            letterSpacing: '0.06em', textAlign: 'left', outline: 'none',
            userSelect: 'none', transition: 'background 0.1s',
          }}
          onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.background = 'var(--sidebar-hover)'; }}
          onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.background = 'transparent'; }}
        >
          {open ? <ChevronDown size={13} /> : <ChevronRight size={13} />}
          <span>{label}</span>
          <span style={{ marginLeft: 'auto', fontSize: '10px', color: 'var(--activity-inactive)' }}>
            {items.length}
          </span>
        </button>
        {open && items.map((ext) => (
          <div
            key={ext.id}
            style={{
              display: 'flex', alignItems: 'flex-start', gap: '10px',
              padding: '7px 12px 7px 16px', cursor: 'default',
              transition: 'background 0.1s', opacity: ext.enabled ? 1 : 0.5,
            }}
            onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.background = 'var(--sidebar-hover)'; }}
            onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.background = 'transparent'; }}
          >
            {/* Icon */}
            <div style={{
              width: '32px', height: '32px', borderRadius: '6px',
              background: ext.color, flexShrink: 0,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              color: '#fff', fontSize: '14px', fontWeight: 700,
            }}>
              {ext.letter}
            </div>
            {/* Info */}
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <span style={{ fontSize: '12px', fontWeight: 600, color: 'var(--editor-fg)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                  {ext.name}
                </span>
                {ext.enabled && <Check size={11} style={{ color: 'var(--s-function)', flexShrink: 0 }} />}
              </div>
              <div style={{ fontSize: '11px', color: 'var(--activity-inactive)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                {ext.publisher}
              </div>
              <div style={{ fontSize: '11px', color: 'var(--activity-inactive)', marginTop: '1px' }}>
                {ext.desc}
              </div>
            </div>
            <span style={{ fontSize: '10px', color: 'var(--activity-inactive)', flexShrink: 0, paddingTop: '2px' }}>
              v{ext.version}
            </span>
          </div>
        ))}
      </div>
    );
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', overflow: 'hidden' }}>
      <PanelHeader title="Extensions" />

      {/* Search */}
      <div style={{ padding: '4px 12px 10px', flexShrink: 0 }}>
        <div style={{
          display: 'flex', alignItems: 'center',
          background: 'var(--input-bg)', border: '1px solid var(--input-border)',
          borderRadius: '4px', padding: '5px 10px', gap: '6px',
        }}>
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ color: 'var(--activity-inactive)', flexShrink: 0 }}>
            <circle cx="11" cy="11" r="8" /><path d="m21 21-4.35-4.35" />
          </svg>
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search extensions…"
            style={{
              background: 'transparent', border: 'none', outline: 'none',
              color: 'var(--editor-fg)', fontFamily: 'inherit', fontSize: '12px', flex: 1,
            }}
          />
        </div>
      </div>

      <div style={{ flex: 1, overflow: 'auto', paddingBottom: '8px' }}>
        <ExtGroup label={`Installed (${enabled.length})`} items={enabled} />
        <ExtGroup label="Disabled" items={disabled} />
      </div>
    </div>
  );
}

// ════════════════════════════════════════════════════════════════════════════
// PANEL 5 — SETTINGS
// ════════════════════════════════════════════════════════════════════════════

function SettingsPanel() {
  const { theme, setTheme } = useTheme();
  const { dispatch, terminalOpen, sidebarOpen } = useEditor();
  const [fontSize, setFontSize] = useState(13);
  const [lineHeight, setLineHeight] = useState(1.6);
  const [minimap, setMinimap] = useState(false);
  const [wordWrap, setWordWrap] = useState(false);
  const [tabSize, setTabSize] = useState(2);

  const SettingRow = ({ label, children }: { label: string; children: React.ReactNode }) => (
    <div style={{
      padding: '8px 16px', borderBottom: '1px solid var(--sidebar-border)',
      display: 'flex', flexDirection: 'column', gap: '6px',
    }}>
      <span style={{ fontSize: '11px', color: 'var(--sidebar-header)', textTransform: 'uppercase', letterSpacing: '0.06em', fontWeight: 600 }}>
        {label}
      </span>
      {children}
    </div>
  );

  const Toggle = ({ value, onChange }: { value: boolean; onChange: (v: boolean) => void }) => (
    <div
      onClick={() => onChange(!value)}
      style={{
        width: '36px', height: '18px', borderRadius: '9px',
        background: value ? 'var(--btn-bg)' : 'var(--border-color)',
        position: 'relative', cursor: 'pointer', flexShrink: 0,
        transition: 'background 0.2s',
      }}
    >
      <div style={{
        position: 'absolute', top: '2px',
        left: value ? '20px' : '2px',
        width: '14px', height: '14px', borderRadius: '50%',
        background: '#fff', transition: 'left 0.2s',
        boxShadow: '0 1px 3px rgba(0,0,0,0.3)',
      }} />
    </div>
  );

  const NumberInput = ({ value, onChange, min, max, step = 1 }: { value: number; onChange: (v: number) => void; min: number; max: number; step?: number }) => (
    <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
      <button
        onClick={() => onChange(Math.max(min, parseFloat((value - step).toFixed(1))))}
        style={{ background: 'var(--input-bg)', border: '1px solid var(--border-color)', borderRadius: '3px', color: 'var(--editor-fg)', width: '22px', height: '22px', cursor: 'pointer', outline: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '14px', flexShrink: 0 }}
      >−</button>
      <span style={{ fontSize: '12px', color: 'var(--editor-fg)', minWidth: '28px', textAlign: 'center' }}>{value}</span>
      <button
        onClick={() => onChange(Math.min(max, parseFloat((value + step).toFixed(1))))}
        style={{ background: 'var(--input-bg)', border: '1px solid var(--border-color)', borderRadius: '3px', color: 'var(--editor-fg)', width: '22px', height: '22px', cursor: 'pointer', outline: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '14px', flexShrink: 0 }}
      >+</button>
    </div>
  );

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', overflow: 'hidden' }}>
      <PanelHeader title="Settings" />

      <div style={{ flex: 1, overflow: 'auto' }}>
        {/* Theme */}
        <SettingRow label="Color Theme">
          <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
            {THEMES.map((t) => (
              <button
                key={t.id}
                onClick={() => setTheme(t.id as ThemeId)}
                style={{
                  display: 'flex', alignItems: 'center', gap: '8px',
                  padding: '5px 8px', background: theme === t.id ? 'var(--sidebar-active-bg)' : 'transparent',
                  color: theme === t.id ? 'var(--sidebar-active-fg)' : 'var(--sidebar-fg)',
                  border: 'none', borderRadius: '4px', cursor: 'pointer',
                  fontSize: '12px', textAlign: 'left', outline: 'none',
                  transition: 'background 0.1s',
                }}
                onMouseEnter={(e) => { if (theme !== t.id) (e.currentTarget as HTMLElement).style.background = 'var(--sidebar-hover)'; }}
                onMouseLeave={(e) => { if (theme !== t.id) (e.currentTarget as HTMLElement).style.background = 'transparent'; }}
              >
                <span style={{ width: '10px', height: '10px', borderRadius: '50%', background: t.isDark ? '#444' : '#ddd', border: '2px solid var(--border-color)', flexShrink: 0, display: 'inline-block' }} />
                <span style={{ flex: 1, textAlign: 'left' }}>{t.label}</span>
                {theme === t.id && <Check size={12} style={{ color: 'var(--s-function)', flexShrink: 0 }} />}
              </button>
            ))}
          </div>
        </SettingRow>

        {/* Font size */}
        <SettingRow label="Font Size">
          <NumberInput value={fontSize} onChange={setFontSize} min={10} max={24} />
        </SettingRow>

        {/* Line height */}
        <SettingRow label="Line Height">
          <NumberInput value={lineHeight} onChange={setLineHeight} min={1.0} max={2.5} step={0.1} />
        </SettingRow>

        {/* Tab size */}
        <SettingRow label="Tab Size">
          <div style={{ display: 'flex', gap: '6px' }}>
            {[2, 4].map((n) => (
              <button
                key={n}
                onClick={() => setTabSize(n)}
                style={{
                  padding: '3px 12px', fontSize: '12px', cursor: 'pointer',
                  background: tabSize === n ? 'var(--btn-bg)' : 'var(--input-bg)',
                  color: tabSize === n ? 'var(--btn-fg)' : 'var(--editor-fg)',
                  border: '1px solid var(--border-color)', borderRadius: '4px', outline: 'none',
                  transition: 'background 0.15s',
                }}
              >{n} spaces</button>
            ))}
          </div>
        </SettingRow>

        {/* Toggles */}
        <SettingRow label="Minimap">
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <span style={{ fontSize: '12px', color: 'var(--sidebar-fg)' }}>Show minimap</span>
            <Toggle value={minimap} onChange={setMinimap} />
          </div>
        </SettingRow>

        <SettingRow label="Word Wrap">
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <span style={{ fontSize: '12px', color: 'var(--sidebar-fg)' }}>Enable word wrap</span>
            <Toggle value={wordWrap} onChange={setWordWrap} />
          </div>
        </SettingRow>

        {/* Layout toggles */}
        <SettingRow label="Layout">
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <span style={{ fontSize: '12px', color: 'var(--sidebar-fg)' }}>Show terminal</span>
              <Toggle value={terminalOpen} onChange={() => dispatch({ type: 'TOGGLE_TERMINAL' })} />
            </div>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <span style={{ fontSize: '12px', color: 'var(--sidebar-fg)' }}>Show sidebar</span>
              <Toggle value={sidebarOpen} onChange={() => dispatch({ type: 'TOGGLE_SIDEBAR' })} />
            </div>
          </div>
        </SettingRow>

        {/* Version info */}
        <div style={{ padding: '12px 16px', fontSize: '11px', color: 'var(--activity-inactive)' }}>
          <div>VS Code Portfolio v1.0.0</div>
          <div style={{ marginTop: '2px' }}>Built with Next.js 16 · React 19</div>
        </div>
      </div>
    </div>
  );
}

// ════════════════════════════════════════════════════════════════════════════
// ROOT SIDEBAR — switches between panels
// ════════════════════════════════════════════════════════════════════════════

export default function Sidebar() {
  const { sidebarOpen, activeSidebarPanel, dispatch } = useEditor();
  const isMobile = useIsMobile();

  const panel = activeSidebarPanel === 'explorer'   ? <ExplorerPanel />
              : activeSidebarPanel === 'search'     ? <SearchPanel />
              : activeSidebarPanel === 'git'        ? <GitPanel />
              : activeSidebarPanel === 'extensions' ? <ExtensionsPanel />
              : activeSidebarPanel === 'settings'   ? <SettingsPanel />
              : null;

  if (isMobile) {
    return (
      <>
        {/* Backdrop */}
        {sidebarOpen && (
          <div
            onClick={() => dispatch({ type: 'TOGGLE_SIDEBAR' })}
            style={{
              position: 'fixed', inset: 0,
              background: 'rgba(0,0,0,0.55)',
              zIndex: 199,
            }}
          />
        )}
        {/* Slide-in drawer */}
        <div style={{
          position: 'fixed',
          top: 0,
          left: sidebarOpen ? 0 : '-85%',
          width: '85%',
          maxWidth: '320px',
          height: '100%',
          zIndex: 200,
          background: 'var(--sidebar-bg)',
          borderRight: '1px solid var(--sidebar-border)',
          transition: 'left 0.25s ease',
          display: 'flex',
          flexDirection: 'column',
          overflow: 'hidden',
        }}>
          {/* Close button row */}
          <div style={{
            display: 'flex', alignItems: 'center', justifyContent: 'flex-end',
            padding: '8px 10px 0', flexShrink: 0,
          }}>
            <button
              onClick={() => dispatch({ type: 'TOGGLE_SIDEBAR' })}
              style={{
                background: 'transparent', border: 'none',
                color: 'var(--activity-inactive)', padding: '6px',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                borderRadius: '4px',
              }}
            >
              <X size={16} />
            </button>
          </div>
          <div style={{ flex: 1, overflow: 'hidden' }}>
            {panel}
          </div>
        </div>
      </>
    );
  }

  return (
    <div style={{
      width: sidebarOpen ? '260px' : '0px',
      height: '100%',
      background: 'var(--sidebar-bg)',
      borderRight: sidebarOpen ? '1px solid var(--sidebar-border)' : 'none',
      overflow: 'hidden',
      flexShrink: 0,
      transition: 'width 0.2s ease',
      display: 'flex',
      flexDirection: 'column',
    }}>
      <div style={{ minWidth: '260px', height: '100%', overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
        {panel}
      </div>
    </div>
  );
}
