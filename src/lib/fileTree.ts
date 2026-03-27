import { FileId, FileNode } from '@/types/editor';

export const FILE_TREE: FileNode[] = [
  { id: 'welcome.tsx', label: 'welcome.tsx', ext: 'tsx', icon: 'tsx' },
  { id: 'about.md', label: 'about.md', ext: 'md', icon: 'md' },
  { id: 'projects.json', label: 'projects.json', ext: 'json', icon: 'json' },
  { id: 'skills.ts', label: 'skills.ts', ext: 'ts', icon: 'ts' },
  { id: 'experience.json', label: 'experience.json', ext: 'json', icon: 'json' },
  { id: 'contact.tsx', label: 'contact.tsx', ext: 'tsx', icon: 'tsx' },
  { id: 'README.md', label: 'README.md', ext: 'md', icon: 'md' },
];

export const FILE_ICON_COLORS: Record<string, string> = {
  tsx:  '#1F9CF0',
  ts:   '#3178C6',
  json: '#C09B25',
  md:   '#519ABA',
};

export function getFileNode(id: FileId): FileNode | undefined {
  return FILE_TREE.find((f) => f.id === id);
}
