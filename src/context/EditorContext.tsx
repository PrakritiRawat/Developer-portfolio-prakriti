'use client';

import { createContext, useContext, useReducer } from 'react';
import { EditorAction, EditorState, FileId, SidebarPanel } from '@/types/editor';

const initialState: EditorState = {
  openTabs: ['welcome.tsx'],
  activeTab: 'welcome.tsx',
  sidebarOpen: true,
  terminalOpen: false,
  activeSidebarPanel: 'explorer',
  cursorPosition: { line: 1, col: 1 },
};

function editorReducer(state: EditorState, action: EditorAction): EditorState {
  switch (action.type) {
    case 'OPEN_TAB': {
      const alreadyOpen = state.openTabs.includes(action.fileId);
      return {
        ...state,
        openTabs: alreadyOpen ? state.openTabs : [...state.openTabs, action.fileId],
        activeTab: action.fileId,
      };
    }
    case 'CLOSE_TAB': {
      const idx = state.openTabs.indexOf(action.fileId);
      const newTabs = state.openTabs.filter((t) => t !== action.fileId);
      let newActive = state.activeTab;
      if (state.activeTab === action.fileId) {
        if (newTabs.length === 0) {
          newActive = null;
        } else {
          newActive = newTabs[Math.max(0, idx - 1)];
        }
      }
      return { ...state, openTabs: newTabs, activeTab: newActive };
    }
    case 'SET_ACTIVE_TAB':
      return { ...state, activeTab: action.fileId };
    case 'REORDER_TABS':
      return { ...state, openTabs: action.newOrder };
    case 'SET_CURSOR':
      return { ...state, cursorPosition: { line: action.line, col: action.col } };
    case 'TOGGLE_SIDEBAR':
      return { ...state, sidebarOpen: !state.sidebarOpen };
    case 'TOGGLE_TERMINAL':
      return { ...state, terminalOpen: !state.terminalOpen };
    case 'SET_SIDEBAR_PANEL':
      return {
        ...state,
        activeSidebarPanel: action.panel,
        sidebarOpen: state.activeSidebarPanel === action.panel ? !state.sidebarOpen : true,
      };
    default:
      return state;
  }
}

interface EditorContextValue extends EditorState {
  dispatch: React.Dispatch<EditorAction>;
  openTab: (id: FileId) => void;
  closeTab: (id: FileId) => void;
  setActiveTab: (id: FileId) => void;
}

const EditorContext = createContext<EditorContextValue>({
  ...initialState,
  dispatch: () => {},
  openTab: () => {},
  closeTab: () => {},
  setActiveTab: () => {},
});

export function EditorProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(editorReducer, initialState);

  const openTab = (id: FileId) => dispatch({ type: 'OPEN_TAB', fileId: id });
  const closeTab = (id: FileId) => dispatch({ type: 'CLOSE_TAB', fileId: id });
  const setActiveTab = (id: FileId) => dispatch({ type: 'SET_ACTIVE_TAB', fileId: id });

  return (
    <EditorContext.Provider value={{ ...state, dispatch, openTab, closeTab, setActiveTab }}>
      {children}
    </EditorContext.Provider>
  );
}

export const useEditor = () => useContext(EditorContext);
