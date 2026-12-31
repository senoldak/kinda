interface ThemeDefinition {
  key: string;
  isDark: boolean;
  /** Page background; also the browser's theme-color. */
  paper: string;
  ink: string;
  accent: string;
  icon: { bg: string; stroke: string; dot: string };
}

/**
 * Every theme the app offers. Types, storage validation, the settings grid, and the favicon
 * all derive from this list; the matching colour tokens live in styles/tokens.css.
 */
export const THEMES = [
  {
    key: 'light',
    isDark: false,
    paper: '#F7F7F5',
    ink: '#1C1F22',
    accent: '#3B5B6D',
    icon: { bg: '#1C1F22', stroke: '#F7F7F5', dot: '#C99A5B' },
  },
  {
    key: 'sepia',
    isDark: false,
    paper: '#F2E9D8',
    ink: '#2C241B',
    accent: '#C99A5B',
    icon: { bg: '#2C241B', stroke: '#F2E9D8', dot: '#C99A5B' },
  },
  {
    key: 'dark',
    isDark: true,
    paper: '#131619',
    ink: '#ECEEF0',
    accent: '#7DA5BC',
    icon: { bg: '#131619', stroke: '#ECEEF0', dot: '#7DA5BC' },
  },
  {
    key: 'pop',
    isDark: true,
    paper: '#0D0A0F',
    ink: '#FFF0F7',
    accent: '#FF4D9D',
    icon: { bg: '#0D0A0F', stroke: '#FF4D9D', dot: '#FFB703' },
  },
  {
    key: 'block',
    isDark: false,
    paper: '#D9E4C8',
    ink: '#23201B',
    accent: '#4E8C33',
    icon: { bg: '#2F5C1D', stroke: '#F3F6EC', dot: '#8C6239' },
  },
  {
    key: 'arcade',
    isDark: false,
    paper: '#E8EEFC',
    ink: '#121A2E',
    accent: '#2563EB',
    icon: { bg: '#2563EB', stroke: '#FFFFFF', dot: '#EF4444' },
  },
  {
    key: 'space',
    isDark: true,
    paper: '#0B1020',
    ink: '#EEF4FF',
    accent: '#38BDF8',
    icon: { bg: '#0B1020', stroke: '#38BDF8', dot: '#A78BFA' },
  },
  {
    key: 'sakura',
    isDark: false,
    paper: '#FFF5F7',
    ink: '#4A2535',
    accent: '#E05A84',
    icon: { bg: '#E05A84', stroke: '#FFF5F7', dot: '#FDE8EF' },
  },
  {
    key: 'ocean',
    isDark: false,
    paper: '#E6F4F7',
    ink: '#10323C',
    accent: '#0891B2',
    icon: { bg: '#0891B2', stroke: '#F7FCFD', dot: '#F97316' },
  },
  {
    key: 'matcha',
    isDark: false,
    paper: '#F1F3EB',
    ink: '#2B3026',
    accent: '#5F7A52',
    icon: { bg: '#455C3B', stroke: '#F1F3EB', dot: '#C28E54' },
  },
  {
    key: 'sunset',
    isDark: false,
    paper: '#FFF2E8',
    ink: '#3B1F2B',
    accent: '#EA580C',
    icon: { bg: '#EA580C', stroke: '#FFF2E8', dot: '#DB2777' },
  },
  {
    key: 'retro',
    isDark: true,
    paper: '#120B24',
    ink: '#F0F9FF',
    accent: '#2DD4BF',
    icon: { bg: '#120B24', stroke: '#2DD4BF', dot: '#E879F9' },
  },
] as const satisfies readonly ThemeDefinition[];

export type ThemeMode = (typeof THEMES)[number]['key'];
