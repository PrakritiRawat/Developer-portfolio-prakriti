'use client';

import { motion } from 'framer-motion';
import { Files, Search, GitBranch, Puzzle, Settings, Download } from 'lucide-react';
import { useEditor } from '@/context/EditorContext';
import { SidebarPanel } from '@/types/editor';
import { useIsMobile } from '@/hooks/useIsMobile';

interface ActivityItem {
  panel: SidebarPanel;
  icon: React.ReactNode;
  title: string;
}

function ActivityButton({
  panel,
  icon,
  title,
  isActive,
  isMobile,
  onClick,
}: {
  panel: SidebarPanel;
  icon: React.ReactNode;
  title: string;
  isActive: boolean;
  isMobile: boolean;
  onClick: () => void;
}) {
  return (
    <motion.button
      title={title}
      onClick={onClick}
      animate={{
        color: isActive ? 'var(--activity-fg)' : 'var(--activity-inactive)',
      }}
      whileHover={{
        scale: 1.12,
        color: 'var(--activity-fg)',
        transition: { duration: 0.12 },
      }}
      whileTap={{ scale: 0.9, transition: { duration: 0.08 } }}
      style={{
        width: isMobile ? '100%' : '48px',
        height: '48px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: isActive ? 'var(--activity-active-bg)' : 'transparent',
        borderTop: isMobile && isActive ? '2px solid var(--activity-active-border)' : 'none',
        borderRight: 'none',
        borderBottom: 'none',
        borderLeft: !isMobile && isActive ? '2px solid var(--activity-active-border)' : (!isMobile ? '2px solid transparent' : 'none'),
        cursor: 'pointer',
        outline: 'none',
        position: 'relative',
        transition: 'background 0.15s',
      }}
    >
      {/* Glow halo — only when active */}
      {isActive && (
        <motion.div
          layoutId="activity-glow"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          style={{
            position: 'absolute',
            inset: '6px',
            borderRadius: '8px',
            background: 'var(--glow-color)',
            filter: 'blur(8px)',
            pointerEvents: 'none',
            zIndex: 0,
          }}
        />
      )}
      {/* Tooltip — desktop only */}
      {!isMobile && (
        <span
          style={{
            position: 'absolute',
            left: '52px',
            top: '50%',
            transform: 'translateY(-50%)',
            background: 'var(--glass-bg)',
            backdropFilter: 'blur(12px)',
            WebkitBackdropFilter: 'blur(12px)',
            border: '1px solid var(--glass-border)',
            borderRadius: '5px',
            padding: '4px 10px',
            fontSize: '12px',
            color: 'var(--editor-fg)',
            whiteSpace: 'nowrap',
            pointerEvents: 'none',
            opacity: 0,
            zIndex: 100,
            boxShadow: '0 4px 16px rgba(0,0,0,0.3)',
            transition: 'opacity 0.15s',
          }}
          className="activity-tooltip"
        >
          {title}
        </span>
      )}
      <span style={{ position: 'relative', zIndex: 1 }}>{icon}</span>
    </motion.button>
  );
}

export default function ActivityBar() {
  const { activeSidebarPanel, sidebarOpen, dispatch } = useEditor();
  const isMobile = useIsMobile();

  const items: ActivityItem[] = [
    { panel: 'explorer',   icon: <Files size={22} />,     title: 'Explorer' },
    { panel: 'search',     icon: <Search size={22} />,    title: 'Search' },
    { panel: 'git',        icon: <GitBranch size={22} />, title: 'Source Control' },
    { panel: 'extensions', icon: <Puzzle size={22} />,    title: 'Extensions' },
  ];

  const handleClick = (panel: SidebarPanel) =>
    dispatch({ type: 'SET_SIDEBAR_PANEL', panel });

  const isActive = (panel: SidebarPanel) =>
    activeSidebarPanel === panel && sidebarOpen;

  return (
    <>
      <style>{`
        .activity-btn:hover .activity-tooltip { opacity: 1 !important; }
      `}</style>
      <div
        className="activity-bar"
        style={{
          width: isMobile ? '100%' : '48px',
          height: isMobile ? '50px' : '100%',
          background: 'var(--activity-bg)',
          borderRight: !isMobile ? '1px solid var(--border-color)' : 'none',
          borderTop: isMobile ? '1px solid var(--border-color)' : 'none',
          flexShrink: 0,
          display: 'flex',
          flexDirection: isMobile ? 'row' : 'column',
          alignItems: 'center',
          justifyContent: isMobile ? 'space-around' : 'flex-start',
        }}
      >
        {items.map(({ panel, icon, title }) => (
          <div
            key={panel}
            className="activity-btn"
            style={{ position: 'relative', flex: isMobile ? 1 : 'none' }}
          >
            <ActivityButton
              panel={panel}
              icon={icon}
              title={title}
              isActive={isActive(panel)}
              isMobile={isMobile}
              onClick={() => handleClick(panel)}
            />
          </div>
        ))}

        {/* Download Resume */}
        <div
          className="activity-btn"
          style={{ position: 'relative', flex: isMobile ? 1 : 'none' }}
        >
          <a
            href="/prakriti_rawat_resume.pdf"
            download="Prakriti_Rawat_Resume.pdf"
            title="Download Resume"
            style={{
              width: isMobile ? '100%' : '48px',
              height: '48px',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              color: 'var(--activity-inactive)',
              borderLeft: !isMobile ? '2px solid transparent' : 'none',
              textDecoration: 'none',
              transition: 'color 0.15s',
              position: 'relative',
            }}
            onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.color = 'var(--activity-fg)'; }}
            onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.color = 'var(--activity-inactive)'; }}
          >
            <Download size={22} />
            {!isMobile && (
              <span
                className="activity-tooltip"
                style={{
                  position: 'absolute', left: '52px', top: '50%', transform: 'translateY(-50%)',
                  background: 'var(--glass-bg)', backdropFilter: 'blur(12px)',
                  WebkitBackdropFilter: 'blur(12px)', border: '1px solid var(--glass-border)',
                  borderRadius: '5px', padding: '4px 10px', fontSize: '12px',
                  color: 'var(--editor-fg)', whiteSpace: 'nowrap',
                  pointerEvents: 'none', opacity: 0, zIndex: 100,
                  boxShadow: '0 4px 16px rgba(0,0,0,0.3)', transition: 'opacity 0.15s',
                }}
              >
                Download Resume
              </span>
            )}
          </a>
        </div>

        {/* Settings — pinned to bottom on desktop, in-line on mobile */}
        <div
          className="activity-btn"
          style={{ marginTop: isMobile ? 0 : 'auto', position: 'relative', flex: isMobile ? 1 : 'none' }}
        >
          <ActivityButton
            panel="settings"
            icon={<Settings size={22} />}
            title="Settings"
            isActive={isActive('settings')}
            isMobile={isMobile}
            onClick={() => handleClick('settings')}
          />
        </div>
      </div>
    </>
  );
}
