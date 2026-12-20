import { getLocale } from './i18n';
import type {
  CustomZikir,
  DayRecord,
  HabitItem,
  VirdlyState,
  PrayerKey,
  TesbihatKey,
  VirdGoal,
} from './types';

export const PRAYERS: { key: PrayerKey; label: string; hint: string }[] = [
  { key: 'fajr', label: 'Sabah', hint: 'Güne erken ve diri başla' },
  { key: 'dhuhr', label: 'Öğle', hint: 'Günün ortasında kısa bir mola' },
  { key: 'asr', label: 'İkindi', hint: 'Günün bereketini tazele' },
  { key: 'maghrib', label: 'Akşam', hint: 'Günü şükürle karşıla' },
  { key: 'isha', label: 'Yatsı', hint: 'Huzurla günü mühürle' },
];

export const TESBIHAT_SET: {
  key: TesbihatKey;
  arabic: string;
  tr: string;
  meaning: string;
  target: number;
}[] = [
  {
    key: 'subhanallah',
    arabic: 'سُبْحَانَ اللَّهِ',
    tr: 'Sübhanallah',
    meaning: 'Allah her türlü eksiklikten uzaktır',
    target: 33,
  },
  {
    key: 'alhamdulillah',
    arabic: 'الْحَمْدُ لِلَّهِ',
    tr: 'Elhamdülillah',
    meaning: 'Tüm hamd ve şükür Allah’adır',
    target: 33,
  },
  {
    key: 'allahuakbar',
    arabic: 'اللَّهُ أَكْبَرُ',
    tr: 'Allahu Ekber',
    meaning: 'Allah en büyüktür',
    target: 33,
  },
];

export const DEFAULT_VIRD_GOALS: VirdGoal[] = [
  { id: 'quran-pages', title: 'Kur’an-ı Kerim Okuma', unit: 'sayfa', target: 2 },
  { id: 'salawat', title: 'Günlük Salavat', unit: 'adet', target: 10 },
  { id: 'morning-evening', title: 'Sabah-Akşam Duası', unit: 'vakit', target: 2 },
];

export const DEFAULT_HABITS: HabitItem[] = [
  { id: 'parents', title: 'Anne-babaya yardım ettim' },
  { id: 'charity', title: 'Sadaka / paylaşım yaptım' },
  { id: 'sleep-dua', title: 'Uyku duasını okudum' },
  { id: 'smile', title: 'Birini gülümsettim' },
];

export const DEFAULT_CUSTOM_ZIKIRS: CustomZikir[] = [
  { id: 'istighfar', title: 'Estağfirullah', target: 100 },
  { id: 'tevhid', title: 'Lâ ilâhe illallah', target: 100 },
  { id: 'ihlas', title: 'İhlas Suresi', target: 100 },
  { id: 'af-duasi', title: 'Af Duası (Ramazan)', target: 100 },
];

/** Unmarked prayers of a past day that were not yet moved to the qada ledger. */
export function getMissedPrayers(day: DayRecord | undefined): PrayerKey[] {
  if (!day) return [];
  const added = new Set(day.qadaAdded ?? []);
  return PRAYERS.filter((p) => day.prayers[p.key] === 'none' && !added.has(p.key)).map(
    (p) => p.key,
  );
}

export function createEmptyDay(date: string): DayRecord {
  return {
    date,
    prayers: {
      fajr: 'none',
      dhuhr: 'none',
      asr: 'none',
      maghrib: 'none',
      isha: 'none',
    },
    tesbihat: {
      subhanallah: 0,
      alhamdulillah: 0,
      allahuakbar: 0,
    },
    customZikirCounts: {},
    virdProgress: {},
    habitsDone: [],
  };
}

export function createInitialState(): VirdlyState {
  return {
    version: 2,
    settings: {
      haptics: true,
      sound: false,
      showArabic: false,
      gamification: true,
      cityId: 'NO3103',
      calcMethod: 'mwl_hanafi',
      asrSchool: 'hanafi',
      hijriOffset: 0,
      highLatRule: 'seventh',
      timeOffsets: {},
      theme: 'light',
      font: 'sans',
      fontScale: 'md',
    },
    virdGoals: DEFAULT_VIRD_GOALS.map((g) => ({ ...g })),
    habits: DEFAULT_HABITS.map((h) => ({ ...h })),
    customZikirs: DEFAULT_CUSTOM_ZIKIRS.map((z) => ({ ...z })),
    qada: { fajr: 0, dhuhr: 0, asr: 0, maghrib: 0, isha: 0, witr: 0 },
    days: {},
  };
}

export function formatDateKey(date: Date = new Date()): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function formatLocalizedDate(
  date: Date = new Date(),
  lang: 'tr' | 'nb' | 'ar' = 'tr',
): string {
  return new Intl.DateTimeFormat(getLocale(lang), {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
  }).format(date);
}

export function formatTurkishDate(date: Date = new Date()): string {
  return formatLocalizedDate(date, 'tr');
}
