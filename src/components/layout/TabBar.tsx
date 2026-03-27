'use client';

import { useState } from 'react';
import { X } from 'lucide-react';
import {
  DndContext, closestCenter, PointerSensor,
  useSensor, useSensors, DragEndEvent,
} from '@dnd-kit/core';
import {
  SortableContext, horizontalListSortingStrategy,
  useSortable, arrayMove,
} from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { useEditor } from '@/context/EditorContext';
import { FILE_ICON_COLORS } from '@/lib/fileTree';
import FileTypeIcon from '@/components/ui/FileTypeIcon';
import { FileId } from '@/types/editor';

interface SortableTabProps {
  id: FileId;
  isActive: boolean;
  onActivate: () => void;
  onClose: (e: React.MouseEvent) => void;
}

function SortableTab({ id, isActive, onActivate, onClose }: SortableTabProps) {
  const [hovered, setHovered] = useState(false);
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({ id });

  const ext = id.split('.').pop() ?? '';
  const dotColor = FILE_ICON_COLORS[ext] ?? '#ccc';

  return (
    <div
      ref={setNodeRef}
      suppressHydrationWarning
      style={{
        transform: CSS.Transform.toString(transform),
        transition,
        opacity: isDragging ? 0.5 : 1,
        display: 'flex',
        alignItems: 'center',
        height: '100%',
        paddingLeft: '1px',
        flexShrink: 0,
        position: 'relative',
      }}
      {...attributes}
      {...listeners}
    >
      {/* Active top border */}
      {isActive && (
        <div style={{
          position: 'absolute', top: 0, left: 1, right: 0,
          height: '2px', background: 'var(--tab-active-top)',
          zIndex: 1,
        }} />
      )}

      <div
        onClick={onActivate}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        style={{
          display: 'flex', alignItems: 'center', gap: '7px',
          padding: '0 8px 0 12px',
          height: '100%',
          cursor: 'pointer', userSelect: 'none',
          background: isActive ? 'var(--tab-active-bg)' : hovered ? 'var(--editor-active-line)' : 'var(--tab-inactive-bg)',
          color: isActive ? 'var(--tab-active-fg)' : 'var(--tab-inactive-fg)',
          borderRight: '1px solid var(--tab-border)',
          fontSize: '13px', whiteSpace: 'nowrap', minWidth: 0,
          transition: 'background 0.1s, color 0.1s',
        }}
      >
        {/* File type icon */}
        <FileTypeIcon ext={ext} size={15} />

        <span style={{ fontSize: '13px' }}>{id}</span>

        {/* Close button */}
        <button
          onClick={(e) => { e.stopPropagation(); onClose(e); }}
          style={{
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            width: '18px', height: '18px', borderRadius: '4px',
            background: 'transparent', border: 'none', cursor: 'pointer',
            color: isActive ? 'var(--tab-active-fg)' : 'var(--tab-inactive-fg)',
            opacity: hovered || isActive ? 1 : 0,
            padding: 0, flexShrink: 0, outline: 'none',
            transition: 'opacity 0.1s, background 0.1s, color 0.1s',
            marginLeft: '2px',
          }}
          onMouseEnter={(e) => {
            (e.currentTarget as HTMLElement).style.background = 'rgba(128,128,128,0.25)';
            (e.currentTarget as HTMLElement).style.color = 'var(--s-tag)';
          }}
          onMouseLeave={(e) => {
            (e.currentTarget as HTMLElement).style.background = 'transparent';
            (e.currentTarget as HTMLElement).style.color = isActive ? 'var(--tab-active-fg)' : 'var(--tab-inactive-fg)';
          }}
        >
          <X size={12} />
        </button>
      </div>
    </div>
  );
}

export default function TabBar() {
  const { openTabs, activeTab, setActiveTab, closeTab, dispatch } = useEditor();

  const sensors = useSensors(useSensor(PointerSensor, { activationConstraint: { distance: 5 } }));

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    if (over && active.id !== over.id) {
      const oldIdx = openTabs.indexOf(active.id as FileId);
      const newIdx = openTabs.indexOf(over.id as FileId);
      dispatch({ type: 'REORDER_TABS', newOrder: arrayMove([...openTabs], oldIdx, newIdx) });
    }
  };

  return (
    <div style={{
      height: '37px',
      background: 'var(--tab-bar-bg)',
      display: 'flex', alignItems: 'stretch',
      overflowX: 'auto', overflowY: 'hidden',
      flexShrink: 0,
      borderBottom: '1px solid var(--tab-border)',
    }}>
      {openTabs.length === 0 ? (
        <div style={{ flex: 1, background: 'var(--tab-bar-bg)' }} />
      ) : (
        <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
          <SortableContext items={openTabs} strategy={horizontalListSortingStrategy}>
            <div style={{ display: 'flex', height: '100%' }}>
              {openTabs.map((tabId) => (
                <SortableTab
                  key={tabId}
                  id={tabId}
                  isActive={activeTab === tabId}
                  onActivate={() => setActiveTab(tabId)}
                  onClose={() => closeTab(tabId)}
                />
              ))}
            </div>
          </SortableContext>
        </DndContext>
      )}
    </div>
  );
}
