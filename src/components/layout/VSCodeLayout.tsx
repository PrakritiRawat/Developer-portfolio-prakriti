'use client';

import { useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useEditor } from '@/context/EditorContext';
import { FileId } from '@/types/editor';
import { tabVariants } from '@/lib/animations';

import ActivityBar from './ActivityBar';
import Sidebar from './Sidebar';
import TabBar from './TabBar';
import StatusBar from './StatusBar';
import TerminalPanel from './TerminalPanel';
import TitleBar from './TitleBar';
import CustomCursor from '@/components/ui/CustomCursor';
import { useIsMobile } from '@/hooks/useIsMobile';

import WelcomeTab from '@/components/editor/WelcomeTab';
import AboutTab from '@/components/editor/AboutTab';
import ProjectsTab from '@/components/editor/ProjectsTab';
import SkillsTab from '@/components/editor/SkillsTab';
import ExperienceTab from '@/components/editor/ExperienceTab';
import ContactTab from '@/components/editor/ContactTab';
import ReadmeTab from '@/components/editor/ReadmeTab';

const TAB_COMPONENTS: Record<FileId, React.ComponentType> = {
  'welcome.tsx': WelcomeTab,
  'about.md': AboutTab,
  'projects.json': ProjectsTab,
  'skills.ts': SkillsTab,
  'experience.json': ExperienceTab,
  'contact.tsx': ContactTab,
  'README.md': ReadmeTab,
};

export default function VSCodeLayout() {
  const {
    activeTab,
    openTabs,
    sidebarOpen,
    terminalOpen,
    dispatch,
    closeTab,
    setActiveTab,
  } = useEditor();
  const isMobile = useIsMobile();

  // On mobile: close sidebar and terminal, they're not useful in desktop form
  useEffect(() => {
    if (isMobile) {
      if (sidebarOpen) dispatch({ type: 'TOGGLE_SIDEBAR' });
      if (terminalOpen) dispatch({ type: 'TOGGLE_TERMINAL' });
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isMobile]);

  // On mobile: close sidebar whenever active tab changes
  const prevActiveTab = useRef<FileId | null>(null);
  useEffect(() => {
    if (isMobile && sidebarOpen && prevActiveTab.current !== activeTab) {
      dispatch({ type: 'TOGGLE_SIDEBAR' });
    }
    prevActiveTab.current = activeTab;
  }, [activeTab, isMobile, sidebarOpen, dispatch]);

  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Ctrl+` → toggle terminal
      if (e.ctrlKey && e.key === '`') {
        e.preventDefault();
        dispatch({ type: 'TOGGLE_TERMINAL' });
      }
      // Ctrl+B → toggle sidebar
      if (e.ctrlKey && e.key === 'b') {
        e.preventDefault();
        dispatch({ type: 'TOGGLE_SIDEBAR' });
      }
      // Ctrl+W → close active tab
      if (e.ctrlKey && e.key === 'w') {
        e.preventDefault();
        if (activeTab) {
          closeTab(activeTab);
        }
      }
      // Ctrl+Tab → next tab
      if (e.ctrlKey && e.key === 'Tab') {
        e.preventDefault();
        if (openTabs.length > 0 && activeTab) {
          const currentIndex = openTabs.indexOf(activeTab);
          const nextIndex = (currentIndex + 1) % openTabs.length;
          setActiveTab(openTabs[nextIndex]);
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeTab, openTabs, dispatch, closeTab, setActiveTab]);

  // Direction tracking for slide transition
  const FILE_IDS = Object.keys(TAB_COMPONENTS) as FileId[];
  const prevTabRef = useRef<FileId | null>(activeTab);
  const directionRef = useRef(1);
  if (activeTab !== prevTabRef.current) {
    const prevIdx = prevTabRef.current ? FILE_IDS.indexOf(prevTabRef.current) : -1;
    const nextIdx = activeTab ? FILE_IDS.indexOf(activeTab) : -1;
    directionRef.current = nextIdx >= prevIdx ? 1 : -1;
    prevTabRef.current = activeTab;
  }

  const ActiveComponent = activeTab ? TAB_COMPONENTS[activeTab] : null;

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        height: '100vh',
        width: '100vw',
        overflow: 'hidden',
        background: 'var(--editor-bg)',
        fontFamily: "'JetBrains Mono', 'Cascadia Code', 'Fira Code', monospace",
      }}
    >
      {!isMobile && <CustomCursor />}
      {/* Title Bar */}
      <TitleBar />

      {/* Main content area */}
      <div
        style={{
          display: 'flex',
          flex: 1,
          overflow: 'hidden',
        }}
      >
        {/* Activity Bar — left side on desktop only */}
        {!isMobile && <ActivityBar />}

        {/* Sidebar — fixed drawer on mobile, inline on desktop */}
        <Sidebar />

        {/* Editor + Terminal column */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            flex: 1,
            overflow: 'hidden',
          }}
        >
          {/* Tab Bar */}
          <TabBar />

          {/* Editor Area */}
          <div
            style={{
              flex: 1,
              overflow: 'hidden',
              position: 'relative',
            }}
          >
            <AnimatePresence mode="wait" custom={directionRef.current}>
              {ActiveComponent ? (
                <motion.div
                  key={activeTab}
                  custom={directionRef.current}
                  variants={tabVariants(directionRef.current)}
                  initial="initial"
                  animate="animate"
                  exit="exit"
                  style={{ position: 'absolute', inset: 0, overflow: 'hidden' }}
                >
                  <ActiveComponent />
                </motion.div>
              ) : (
                <motion.div
                  key="empty"
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.15 }}
                  style={{
                    position: 'absolute', inset: 0,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    background: 'var(--editor-bg)', flexDirection: 'column', gap: '12px',
                  }}
                >
                  <div style={{ color: 'var(--editor-line-num)', fontSize: '14px', textAlign: 'center' }}>
                    No file open
                  </div>
                  <div style={{ color: 'var(--activity-inactive)', fontSize: '12px', textAlign: 'center', padding: '0 20px' }}>
                    {isMobile ? 'Tap an icon below to open a file.' : (
                      <>
                        Open a file from the sidebar or press{' '}
                        <kbd style={{ background: 'var(--input-bg)', border: '1px solid var(--border-color)', borderRadius: '3px', padding: '1px 5px', fontSize: '11px' }}>
                          Ctrl+B
                        </kbd>{' '}
                        to open the explorer.
                      </>
                    )}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Terminal Panel — desktop only */}
          {!isMobile && <TerminalPanel />}
        </div>
      </div>

      {/* Activity Bar — bottom nav on mobile */}
      {isMobile && <ActivityBar />}

      {/* Status Bar */}
      <StatusBar />
    </div>
  );
}
