export type ThemeId =
  | 'catppuccin-mocha'
  | 'tokyo-night'
  | 'rose-pine'
  | 'github-dark'
  | 'ayu-mirage'
  | 'midnight';

export interface Theme {
  id: ThemeId;
  label: string;
  isDark: boolean;
}
