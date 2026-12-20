export type PrayerKey = 'fajr' | 'dhuhr' | 'asr' | 'maghrib' | 'isha';
export type QadaKey = PrayerKey | 'witr';

export type PrayerStatus = 'none' | 'on_time';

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
  /** Per-prayer qada prayers completed on this day. */
  qadaPrayedByPrayer?: Partial<Record<QadaKey, number>>;
  /** Unmarked prayers already transferred to the qada ledger. */
  qadaAdded?: PrayerKey[];
  /** Whether tarawih was prayed on this Ramadan night. */
  terawihDone?: boolean;
  /** Neutral pause/rest day that preserves the streak without incrementing it. */
  restDay?: boolean;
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
export type FontKey = 'sans' | 'display' | 'serif';
export type FontScale = 'sm' | 'md' | 'lg';
export type CalcMethod = 'mwl_hanafi' | 'diyanet';
export type AsrSchool = 'hanafi' | 'shafi';
export type LangKey = 'tr' | 'nb' | 'ar';
export type HijriOffset = -1 | 0 | 1;
export type HighLatRule = 'seventh' | 'middle' | 'angle';

export interface VirdlySettings {
  haptics: boolean;
  sound: boolean;
  showArabic?: boolean;
  gamification?: boolean;
  cityId?: string;
  calcMethod?: CalcMethod;
  asrSchool?: AsrSchool;
  lang?: LangKey;
  theme?: ThemeMode;
  font?: FontKey;
  fontScale?: FontScale;
  hijriOffset?: HijriOffset;
  highLatRule?: HighLatRule;
  timeOffsets?: Partial<Record<PrayerKey, number>>;
}

export interface HatimState {
  /** Standard Madani mushaf page count read in current hatim (0–604). */
  currentPage: number;
  /** Manually completed juz numbers (1–30). */
  completedJuz: number[];
  /** Optional daily page target for ETA calculation. */
  dailyPageTarget?: number;
  /** Start date key (YYYY-MM-DD) of the active hatim. */
  startedAt?: string;
  /** Total completed hatims count. */
  completedCount: number;
}

export interface VirdlyState {
  version: 2;
  settings: VirdlySettings;
  virdGoals: VirdGoal[];
  habits: HabitItem[];
  customZikirs: CustomZikir[];
  qada?: Record<QadaKey, number>;
  hatim?: HatimState;
  threeMonthsLog?: Record<string, boolean>;
  days: Record<string, DayRecord>;
}

export type LegacyVirdlyStateV1 = Omit<VirdlyState, 'version'> & { version: 1 };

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
  current?: number;
  target?: number;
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
