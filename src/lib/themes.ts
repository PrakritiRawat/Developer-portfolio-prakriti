import { Theme, ThemeId } from '@/types/theme';

export const THEMES: Theme[] = [
  { id: 'catppuccin-mocha', label: 'Catppuccin Mocha', isDark: true },
  { id: 'tokyo-night',      label: 'Tokyo Night',      isDark: true },
  { id: 'rose-pine',        label: 'Rosé Pine',        isDark: true },
  { id: 'github-dark',      label: 'GitHub Dark',      isDark: true },
  { id: 'ayu-mirage',       label: 'Ayu Mirage',       isDark: true },
  { id: 'midnight',         label: 'Midnight',         isDark: true },
];

export const DEFAULT_THEME: ThemeId = 'catppuccin-mocha';
