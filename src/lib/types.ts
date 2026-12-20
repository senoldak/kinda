export type PrayerKey = 'fajr' | 'dhuhr' | 'asr' | 'maghrib' | 'isha';
export type QadaKey = PrayerKey | 'witr';

export type PrayerStatus = 'none' | 'on_time' | 'congregation' | 'qada';

export type TesbihatKey = 'subhanallah' | 'alhamdulillah' | 'allahuakbar';

export interface VirdGoal {
  id: string;
  title: string;
  unit: string;
  target: number;
}

export interface HabitItem {
  id: string;
  title: string;
}

export interface CustomZikir {
  id: string;
  title: string;
  target: number;
}

export interface DayRecord {
  date: string; // YYYY-MM-DD
  prayers: Record<PrayerKey, PrayerStatus>;
  tesbihat: Record<TesbihatKey, number>;
  tesbihatSessionsDone?: PrayerKey[];
  customZikirCounts: Record<string, number>;
  virdProgress: Record<string, number>;
  habitsDone: string[];
  qadaPrayed?: number;
}

export type ThemeMode =
  | 'light'
  | 'sepia'
  | 'dark'
  | 'pop'
  | 'block'
  | 'arcade'
  | 'space'
  | 'sakura'
  | 'ocean'
  | 'matcha'
  | 'sunset'
  | 'retro';
export type AccentKey = 'fjord' | 'sage' | 'indigo' | 'amber' | 'rose';
export type FontKey = 'sans' | 'display' | 'serif';
export type FontScale = 'sm' | 'md' | 'lg';
export type CalcMethod = 'mwl_hanafi' | 'diyanet';
export type AsrSchool = 'hanafi' | 'shafi';
export type LangKey = 'tr' | 'nb' | 'ar';

export interface KindaSettings {
  haptics: boolean;
  sound: boolean;
  showArabic?: boolean;
  gamification?: boolean;
  cityId?: string;
  calcMethod?: CalcMethod;
  asrSchool?: AsrSchool;
  lang?: LangKey;
  theme?: ThemeMode;
  accent?: AccentKey;
  font?: FontKey;
  fontScale?: FontScale;
  displayName: string;
}

export interface KindaState {
  version: 1;
  settings: KindaSettings;
  virdGoals: VirdGoal[];
  habits: HabitItem[];
  customZikirs: CustomZikir[];
  qada?: Record<QadaKey, number>;
  threeMonthsLog?: Record<string, boolean>;
  days: Record<string, DayRecord>;
}

export interface LevelInfo {
  level: number;
  title: string;
  currentXp: number;
  nextLevelXp: number;
  progressPercent: number;
}

export interface BadgeInfo {
  id: string;
  title: string;
  description: string;
  unlocked: boolean;
}

export interface WeeklyQuest {
  id: string;
  title: string;
  xp: number;
  current: number;
  target: number;
  completed: boolean;
}

export interface HeatmapCell {
  date: string;
  score: number;
  level: 0 | 1 | 2 | 3;
}
