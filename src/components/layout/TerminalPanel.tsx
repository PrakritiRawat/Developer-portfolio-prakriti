'use client';

import { useState, useRef, useEffect, KeyboardEvent } from 'react';
import { X, Minus } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useEditor } from '@/context/EditorContext';
import { FILE_TREE } from '@/lib/fileTree';
import { FileId } from '@/types/editor';
import { termLineVariants, containerVariants } from '@/lib/animations';

interface OutputLine {
  text: string;
  color?: string;
}

interface HistoryEntry {
  command: string;
  output: OutputLine[];
}

const PROMPT_COLOR = 'var(--terminal-prompt)';
const ERROR_COLOR = 'var(--s-tag)';
const INFO_COLOR = 'var(--s-const)';
const DIM_COLOR = 'var(--editor-line-num)';
const SUCCESS_COLOR = 'var(--s-function)';

const HELP_OUTPUT: OutputLine[] = [
  { text: 'Available commands:', color: INFO_COLOR },
  { text: '' },
  { text: '  help              Show this help message', color: DIM_COLOR },
  { text: '  ls                List portfolio files', color: DIM_COLOR },
  { text: '  open [filename]   Open a file in the editor', color: DIM_COLOR },
  { text: '  whoami            Developer info', color: DIM_COLOR },
  { text: '  pwd               Print working directory', color: DIM_COLOR },
  { text: '  clear             Clear terminal', color: DIM_COLOR },
];

function processCommand(cmd: string, openTab: (id: FileId) => void): OutputLine[] | '__CLEAR__' {
  const trimmed = cmd.trim();
  const lower = trimmed.toLowerCase();
  const parts = lower.split(/\s+/);

  if (lower === 'help') return HELP_OUTPUT;
  if (lower === 'clear') return '__CLEAR__';
  if (lower === 'pwd') return [{ text: '  /home/portfolio/src', color: INFO_COLOR }];
  if (lower === 'whoami') return [
    { text: '  developer    <passionate, caffeinated>', color: SUCCESS_COLOR },
  ];
  if (lower === 'ls' || lower === 'ls -la') {
    return [
      { text: '  total 7', color: DIM_COLOR },
      ...FILE_TREE.map((f) => ({
        text: `  ${f.ext === 'md' ? '📄' : f.ext === 'json' ? '📋' : '📝'}  ${f.label}`,
        color: f.ext === 'json' ? 'var(--s-number)' : f.ext === 'md' ? 'var(--s-string)' : 'var(--s-const)',
      })),
    ];
  }
  if (parts[0] === 'open') {
    const filename = parts[1];
    if (!filename) return [{ text: '  Usage: open [filename]', color: ERROR_COLOR }];
    const file = FILE_TREE.find((f) => f.label.toLowerCase() === filename.toLowerCase());
    if (file) {
      openTab(file.id);
      return [{ text: `  ✓ Opened ${file.label}`, color: SUCCESS_COLOR }];
    }
    return [
      { text: `  Error: File not found: ${filename}`, color: ERROR_COLOR },
      { text: '  Tip: run "ls" to see available files', color: DIM_COLOR },
    ];
  }
  if (trimmed === '') return [];
  return [
    { text: `  ${parts[0]}: command not found`, color: ERROR_COLOR },
    { text: '  Type "help" for available commands', color: DIM_COLOR },
  ];
}

export default function TerminalPanel() {
  const { terminalOpen, dispatch, openTab } = useEditor();
  const [panelTab, setPanelTab] = useState<'TERMINAL' | 'OUTPUT' | 'PROBLEMS'>('TERMINAL');
  const [history, setHistory] = useState<HistoryEntry[]>([]);
  const [currentInput, setCurrentInput] = useState('');
  const [cmdHistory, setCmdHistory] = useState<string[]>([]);
  const [historyIdx, setHistoryIdx] = useState(-1);
  const [focused, setFocused] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (terminalOpen) setTimeout(() => inputRef.current?.focus(), 50);
  }, [terminalOpen]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [history, currentInput]);

  const handleSubmit = () => {
    const cmd = currentInput;
    const result = processCommand(cmd, openTab);

    if (result === '__CLEAR__') {
      setHistory([]);
    } else {
      setHistory((prev) => [...prev, { command: cmd, output: result }]);
    }

    if (cmd.trim()) setCmdHistory((prev) => [cmd, ...prev]);
    setCurrentInput('');
    setHistoryIdx(-1);
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleSubmit();
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      const idx = Math.min(historyIdx + 1, cmdHistory.length - 1);
      setHistoryIdx(idx);
      setCurrentInput(cmdHistory[idx] ?? '');
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      const idx = Math.max(historyIdx - 1, -1);
      setHistoryIdx(idx);
      setCurrentInput(idx === -1 ? '' : cmdHistory[idx] ?? '');
    }
  };

  const tabs = ['TERMINAL', 'OUTPUT', 'PROBLEMS'] as const;

  return (
    <AnimatePresence>
      {terminalOpen && (
        <motion.div
          key="terminal"
          initial={{ height: 0 }}
          animate={{ height: 260 }}
          exit={{ height: 0 }}
          transition={{ duration: 0.2, ease: 'easeInOut' }}
          style={{
            background: 'var(--panel-bg)',
            borderTop: '1px solid var(--panel-border)',
            overflow: 'hidden',
            display: 'flex',
            flexDirection: 'column',
            flexShrink: 0,
          }}
        >
          {/* Header */}
          <div style={{
            display: 'flex', alignItems: 'center',
            background: 'var(--panel-bg)',
            borderBottom: '1px solid var(--panel-border)',
            height: '36px', flexShrink: 0,
          }}>
            <div style={{ display: 'flex', height: '100%' }}>
              {tabs.map((tab) => (
                <button
                  key={tab}
                  onClick={() => setPanelTab(tab)}
                  style={{
                    background: 'transparent', border: 'none',
                    borderBottom: panelTab === tab
                      ? '2px solid var(--tab-active-top)'
                      : '2px solid transparent',
                    color: panelTab === tab ? 'var(--editor-fg)' : 'var(--activity-inactive)',
                    cursor: 'pointer', fontSize: '12px',
                    padding: '0 16px', height: '100%',
                    outline: 'none', fontFamily: 'inherit',
                    transition: 'color 0.1s',
                    letterSpacing: '0.03em',
                  }}
                  onMouseEnter={(e) => {
                    if (panelTab !== tab) (e.currentTarget as HTMLElement).style.color = 'var(--editor-fg)';
                  }}
                  onMouseLeave={(e) => {
                    if (panelTab !== tab) (e.currentTarget as HTMLElement).style.color = 'var(--activity-inactive)';
                  }}
                >
                  {tab}
                </button>
              ))}
            </div>

            <div style={{ flex: 1 }} />

            {/* Controls */}
            <div style={{ display: 'flex', alignItems: 'center', paddingRight: '8px', gap: '2px' }}>
              <button
                onClick={() => dispatch({ type: 'TOGGLE_TERMINAL' })}
                title="Minimize"
                style={{
                  background: 'transparent', border: 'none',
                  color: 'var(--activity-inactive)', cursor: 'pointer',
                  padding: '4px 6px', display: 'flex', alignItems: 'center',
                  outline: 'none', borderRadius: '4px',
                  transition: 'background 0.1s, color 0.1s',
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.background = 'var(--sidebar-hover)';
                  (e.currentTarget as HTMLElement).style.color = 'var(--editor-fg)';
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.background = 'transparent';
                  (e.currentTarget as HTMLElement).style.color = 'var(--activity-inactive)';
                }}
              >
                <Minus size={14} />
              </button>
              <button
                onClick={() => dispatch({ type: 'TOGGLE_TERMINAL' })}
                title="Close"
                style={{
                  background: 'transparent', border: 'none',
                  color: 'var(--activity-inactive)', cursor: 'pointer',
                  padding: '4px 6px', display: 'flex', alignItems: 'center',
                  outline: 'none', borderRadius: '4px',
                  transition: 'background 0.1s, color 0.1s',
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.background = 'var(--sidebar-hover)';
                  (e.currentTarget as HTMLElement).style.color = 'var(--s-tag)';
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.background = 'transparent';
                  (e.currentTarget as HTMLElement).style.color = 'var(--activity-inactive)';
                }}
              >
                <X size={14} />
              </button>
            </div>
          </div>

          {/* Body */}
          <div
            style={{
              flex: 1, overflow: 'auto',
              background: 'var(--terminal-bg)',
              color: 'var(--terminal-fg)',
              fontFamily: 'inherit', fontSize: '13px',
              padding: '10px 16px', cursor: 'text',
              lineHeight: '1.6',
              position: 'relative',
            }}
            onClick={() => inputRef.current?.focus()}
          >
            {/* scanline overlay */}
            <div style={{
              position: 'absolute', inset: 0, pointerEvents: 'none', zIndex: 10,
              backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,0,0,0.03) 2px, rgba(0,0,0,0.03) 4px)',
              mixBlendMode: 'overlay',
            }} />
            {panelTab === 'TERMINAL' ? (
              <>
                {/* Welcome */}
                <div style={{ marginBottom: '8px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <span style={{ color: PROMPT_COLOR, fontWeight: 600 }}>portfolio</span>
                  <span style={{ color: 'var(--activity-inactive)' }}>terminal</span>
                  <span style={{ color: INFO_COLOR, fontSize: '11px' }}>— type &quot;help&quot; to get started</span>
                </div>

                {history.map((entry, i) => (
                  <motion.div
                    key={i}
                    style={{ marginBottom: '4px' }}
                    variants={containerVariants}
                    initial="hidden"
                    animate="visible"
                  >
                    {/* Command line */}
                    <motion.div
                      variants={termLineVariants}
                      style={{ display: 'flex', alignItems: 'center' }}
                    >
                      <span style={{ color: PROMPT_COLOR, fontWeight: 600, userSelect: 'none' }}>❯ </span>
                      <span style={{ color: 'var(--terminal-fg)' }}>{entry.command}</span>
                      <span style={{
                        display: 'inline-block', width: '0.6em', height: '1.15em',
                        background: 'var(--terminal-fg)', verticalAlign: 'text-bottom',
                        marginLeft: '1px', opacity: 0.2, borderRadius: '1px',
                      }} />
                    </motion.div>
                    {/* Output lines — staggered */}
                    {entry.output.map((line, j) => (
                      <motion.div
                        key={j}
                        variants={termLineVariants}
                        style={{ color: line.color ?? 'var(--terminal-fg)', paddingLeft: '2px' }}
                      >
                        {line.text}
                      </motion.div>
                    ))}
                  </motion.div>
                ))}

                {/* Current prompt */}
                <div style={{ display: 'flex', alignItems: 'center', position: 'relative' }}>
                  <span style={{ color: PROMPT_COLOR, fontWeight: 600, userSelect: 'none', flexShrink: 0 }}>❯ </span>
                  {/* invisible real input for capturing keystrokes */}
                  <input
                    ref={inputRef}
                    value={currentInput}
                    onChange={(e) => setCurrentInput(e.target.value)}
                    onKeyDown={handleKeyDown}
                    onFocus={() => setFocused(true)}
                    onBlur={() => setFocused(false)}
                    style={{
                      position: 'absolute', left: 0, top: 0,
                      width: '100%', height: '100%',
                      background: 'transparent', border: 'none', outline: 'none',
                      color: 'transparent', fontFamily: 'inherit',
                      fontSize: '13px', caretColor: 'transparent',
                      zIndex: 1,
                    }}
                    spellCheck={false}
                    autoComplete="off"
                    autoCapitalize="off"
                  />
                  {/* visual typed text + blinking block cursor */}
                  <span style={{ color: 'var(--terminal-fg)', fontFamily: 'inherit', fontSize: '13px', position: 'relative' }}>
                    {currentInput}
                    <span
                      className={focused ? 'animate-blink' : ''}
                      style={{
                        display: 'inline-block',
                        width: '0.6em',
                        height: '1.15em',
                        background: PROMPT_COLOR,
                        verticalAlign: 'text-bottom',
                        marginLeft: '1px',
                        opacity: focused ? 1 : 0.35,
                        borderRadius: '1px',
                      }}
                    />
                  </span>
                </div>
                <div ref={bottomRef} />
              </>
            ) : (
              <div style={{ color: DIM_COLOR, padding: '8px', fontStyle: 'italic' }}>
                No {panelTab.toLowerCase()} to display.
              </div>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
