export type FileId =
  | 'welcome.tsx'
  | 'about.md'
  | 'projects.json'
  | 'skills.ts'
  | 'experience.json'
  | 'contact.tsx'
  | 'README.md';

export interface FileNode {
  id: FileId;
  label: string;
  ext: string;
  icon: 'tsx' | 'md' | 'json' | 'ts';
}

export interface Tab {
  id: FileId;
  isDirty?: boolean;
}

export type SidebarPanel = 'explorer' | 'search' | 'git' | 'extensions' | 'settings';

export interface EditorState {
  openTabs: FileId[];
  activeTab: FileId | null;
  sidebarOpen: boolean;
  terminalOpen: boolean;
  activeSidebarPanel: SidebarPanel;
  cursorPosition: { line: number; col: number };
}

export type EditorAction =
  | { type: 'OPEN_TAB'; fileId: FileId }
  | { type: 'CLOSE_TAB'; fileId: FileId }
  | { type: 'SET_ACTIVE_TAB'; fileId: FileId }
  | { type: 'REORDER_TABS'; newOrder: FileId[] }
  | { type: 'SET_CURSOR'; line: number; col: number }
  | { type: 'TOGGLE_SIDEBAR' }
  | { type: 'TOGGLE_TERMINAL' }
  | { type: 'SET_SIDEBAR_PANEL'; panel: SidebarPanel };
