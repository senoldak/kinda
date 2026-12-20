import type { HijriInfo } from './hijri';
import type { LangKey } from './types';

export type ThreeMonthsMonth = 7 | 8 | 9;
export type ThreeMonthsPeriodId =
  | 'recep-1'
  | 'recep-2'
  | 'recep-3'
  | 'saban-1'
  | 'saban-2'
  | 'saban-3'
  | 'ramazan-1'
  | 'ramazan-2'
  | 'ramazan-3';

export interface ThreeMonthsPeriod {
  id: ThreeMonthsPeriodId;
  month: ThreeMonthsMonth;
  periodIndex: 1 | 2 | 3; // 1 = days 1..10, 2 = days 11..20, 3 = days 21..30
  transliteration: string;
  arabic: string;
  target: number;
  rangeLabel: Record<LangKey, string>;
  meaning: Record<LangKey, string>;
}

export interface ActiveThreeMonthsSlot {
  period: ThreeMonthsPeriod;
  dayInPeriod: number; // 1..10
  logKey: string; // `${hijriYear}-${periodId}-${dayInPeriod}`
}

export const THREE_MONTHS_PERIODS: ThreeMonthsPeriod[] = [
  // RECEP AYI (Month 7)
  {
    id: 'recep-1',
    month: 7,
    periodIndex: 1,
    transliteration: "Sübhânallâhi'l-Hayyi'l-Kayyûm",
    arabic: 'سُبْحَانَ اللهِ الْحَيِّ الْقَيُّومِ',
    target: 100,
    rangeLabel: {
      tr: '1–10 Receb · İlk 10 Gün',
      nb: '1.–10. Rajab · Første 10 dager',
      ar: '١–١٠ رجب · العشر الأولى',
    },
    meaning: {
      tr: "Hayy (diri) ve Kayyûm (her şeyi ayakta tutan) olan Allah'ı bütün noksan sıfatlardan tenzih ederim.",
      nb: 'Ære være Allah, den Levende, den Opprettholdende, fri fra enhver mangel.',
      ar: 'سبحان الله الحي القيوم المنزه عن كل نقص.',
    },
  },
  {
    id: 'recep-2',
    month: 7,
    periodIndex: 2,
    transliteration: "Sübhânallâhi'l-Ehadi's-Samed",
    arabic: 'سُبْحَانَ اللهِ الأَحَدِ الصَّمَدِ',
    target: 100,
    rangeLabel: {
      tr: '11–20 Receb · İkinci 10 Gün',
      nb: '11.–20. Rajab · Andre 10 dager',
      ar: '١١–٢٠ رجب · العشر الوسطى',
    },
    meaning: {
      tr: "Tek olan ve hiçbir şeye muhtaç olmayıp her şeyin kendisine muhtaç olduğu Allah'ı noksan sıfatlardan tenzih ederim.",
      nb: 'Ære være Allah, den Ene, den Evige som alt er avhengig av.',
      ar: 'سبحان الله الأحد الصمد المنزه عن كل نقص.',
    },
  },
  {
    id: 'recep-3',
    month: 7,
    periodIndex: 3,
    transliteration: "Sübhânallâhi'l-Gafûri'r-Rahîm",
    arabic: 'سُبْحَانَ اللهِ الْغَفُورِ الرَّحِيمِ',
    target: 100,
    rangeLabel: {
      tr: '21–30 Receb · Son 10 Gün',
      nb: '21.–30. Rajab · Siste 10 dager',
      ar: '٢١–٣٠ رجب · العشر الأخيرة',
    },
    meaning: {
      tr: "Çok bağışlayan ve çok merhamet eden Allah'ı noksan sıfatlardan tenzih ederim.",
      nb: 'Ære være Allah, den Tilgivende, den Barmhjertige.',
      ar: 'سبحان الله الغفور الرحيم المنزه عن كل نقص.',
    },
  },

  // ŞABAN AYI (Month 8)
  {
    id: 'saban-1',
    month: 8,
    periodIndex: 1,
    transliteration: 'Yâ Latîf celle şânühû',
    arabic: 'يَا لَطِيفُ جَلَّ شَأْنُهُ',
    target: 100,
    rangeLabel: {
      tr: '1–10 Şaban · İlk 10 Gün',
      nb: '1.–10. Shaban · Første 10 dager',
      ar: '١–١٠ شعبان · العشر الأولى',
    },
    meaning: {
      tr: "Ey lütfu bol olan (Allah'ım), Senin şanın ne yücedir.",
      nb: 'Å Du milde og nådige Allah, hvor opphøyet er Din ære.',
      ar: 'يا لطيف جل شأنه وعظمت رحمته.',
    },
  },
  {
    id: 'saban-2',
    month: 8,
    periodIndex: 2,
    transliteration: 'Yâ Rezzâk celle şânühû',
    arabic: 'يَا رَزَّاقُ جَلَّ شَأْنُهُ',
    target: 100,
    rangeLabel: {
      tr: '11–20 Şaban · İkinci 10 Gün',
      nb: '11.–20. Shaban · Andre 10 dager',
      ar: '١١–٢٠ شعبان · العشر الوسطى',
    },
    meaning: {
      tr: "Ey bütün mahlûkatın rızkını veren (Allah'ım), Senin şanın ne yücedir.",
      nb: 'Å Du som forsørger hele skaperverket, hvor opphøyet er Din ære.',
      ar: 'يا رزاق جل شأنه وعمّ عطاؤه.',
    },
  },
  {
    id: 'saban-3',
    month: 8,
    periodIndex: 3,
    transliteration: 'Yâ Azîz celle şânühû',
    arabic: 'يَا عَزِيزُ جَلَّ شَأْنُهُ',
    target: 100,
    rangeLabel: {
      tr: '21–30 Şaban · Son 10 Gün',
      nb: '21.–30. Shaban · Siste 10 dager',
      ar: '٢١–٣٠ شعبان · العشر الأخيرة',
    },
    meaning: {
      tr: "Ey izzet ve şeref sahibi, mutlak galip olan (Allah'ım), Senin şanın ne yücedir.",
      nb: 'Å Du mektige og opphøyede Allah, hvor opphøyet er Din ære.',
      ar: 'يا عزيز جل شأنه وعزّ سلطانه.',
    },
  },

  // RAMAZAN AYI (Month 9)
  {
    id: 'ramazan-1',
    month: 9,
    periodIndex: 1,
    transliteration: "Yâ Erhame'r-Râhimîn",
    arabic: 'يَا أَرْحَمَ الرَّاحِمِينَ',
    target: 100,
    rangeLabel: {
      tr: 'Rahmet Günleri · 1–10 Ramazan',
      nb: 'Barmhjertighetens dager · 1.–10. Ramadan',
      ar: 'أيام الرحمة · ١–١٠ رمضان',
    },
    meaning: {
      tr: 'Ey merhametlilerin en merhametlisi!',
      nb: 'Å Du mest barmhjertige av alle barmhjertige!',
      ar: 'يا أرحم الراحمين!',
    },
  },
  {
    id: 'ramazan-2',
    month: 9,
    periodIndex: 2,
    transliteration: "Yâ Gaffâre'z-Zünûb",
    arabic: 'يَا غَفَّارَ الذُّنُوبِ',
    target: 100,
    rangeLabel: {
      tr: 'Mağfiret Günleri · 11–20 Ramazan',
      nb: 'Tilgivelsens dager · 11.–20. Ramadan',
      ar: 'أيام المغفرة · ١١–٢٠ رمضان',
    },
    meaning: {
      tr: 'Ey günahları çokça bağışlayan!',
      nb: 'Å Du som tilgir synder i overflod!',
      ar: 'يا غفار الذنوب!',
    },
  },
  {
    id: 'ramazan-3',
    month: 9,
    periodIndex: 3,
    transliteration: "Yâ Atîka'r-Rikâb",
    arabic: 'يَا عَتِيقَ الرِّقَابِ',
    target: 100,
    rangeLabel: {
      tr: 'Kurtuluş Günleri · 21–30 Ramazan',
      nb: 'Frelsens dager · 21.–30. Ramadan',
      ar: 'أيام العتق من النار · ٢١–٣٠ رمضان',
    },
    meaning: {
      tr: 'Ey kullarını (cehennem ateşinden) azat eden!',
      nb: 'Å Du som frigjør Dine tjenere fra ilden!',
      ar: 'يا عتيق الرقاب من النار!',
    },
  },
];

const PERIOD_PHRASE_NB: Record<ThreeMonthsPeriodId, string> = {
  'recep-1': "Subhanallahi'l-Hayyi'l-Qayyum",
  'recep-2': "Subhanallahi'l-Ahadi's-Samad",
  'recep-3': "Subhanallahi'l-Gafuri'r-Rahim",
  'saban-1': 'Ya Latif, jalla shanuhu',
  'saban-2': 'Ya Razzaq, jalla shanuhu',
  'saban-3': 'Ya Aziz, jalla shanuhu',
  'ramazan-1': "Ya Arhama'r-Rahimin",
  'ramazan-2': "Ya Gaffara'z-Zunub",
  'ramazan-3': "Ya Atiqa'r-Riqab",
};

export function getThreeMonthsPeriodPhrase(
  period: ThreeMonthsPeriod,
  lang: LangKey,
): string {
  if (lang === 'ar') return period.arabic;
  if (lang === 'nb') return PERIOD_PHRASE_NB[period.id] ?? period.transliteration;
  return period.transliteration;
}

export function buildThreeMonthsLogKey(
  hijriYear: number,
  periodId: ThreeMonthsPeriodId,
  dayInPeriod: number,
): string {
  const clamped = Math.max(1, Math.min(10, Math.round(dayInPeriod)));
  return `${hijriYear}-${periodId}-${clamped}`;
}

export interface ParsedThreeMonthsLogKey {
  hijriYear: number;
  periodId: ThreeMonthsPeriodId;
  dayInPeriod: number;
}

export function parseThreeMonthsLogKey(logKey: string): ParsedThreeMonthsLogKey | null {
  const parts = logKey.split('-');
  if (parts.length < 4) return null;
  const hijriYear = Number(parts[0]);
  const dayInPeriod = Number(parts[parts.length - 1]);
  const periodId = parts.slice(1, -1).join('-') as ThreeMonthsPeriodId;
  if (!Number.isFinite(hijriYear)) return null;
  if (!Number.isInteger(dayInPeriod) || dayInPeriod < 1 || dayInPeriod > 10) return null;
  if (!THREE_MONTHS_PERIODS.some((p) => p.id === periodId)) return null;
  return { hijriYear, periodId, dayInPeriod };
}

/** Converts a 10-day period cell to the Hijri day of the month (1..30). */
export function getThreeMonthsDayOfMonth(
  periodId: ThreeMonthsPeriodId,
  dayInPeriod: number,
): number {
  const period = THREE_MONTHS_PERIODS.find((p) => p.id === periodId);
  const periodIndex = period?.periodIndex ?? 1;
  const clamped = Math.max(1, Math.min(10, Math.round(dayInPeriod)));
  return (periodIndex - 1) * 10 + clamped;
}

export function isThreeMonthsCellFuture(
  today: HijriInfo,
  hijriYear: number,
  periodId: ThreeMonthsPeriodId,
  dayInPeriod: number,
): boolean {
  const period = THREE_MONTHS_PERIODS.find((p) => p.id === periodId);
  if (!period) return false;
  if (hijriYear !== today.year) return hijriYear > today.year;
  if (period.month !== today.month) return period.month > today.month;
  return getThreeMonthsDayOfMonth(periodId, dayInPeriod) > today.day;
}

export function isThreeMonthsLogKeyFuture(today: HijriInfo, logKey: string): boolean {
  const parsed = parseThreeMonthsLogKey(logKey);
  if (!parsed) return false;
  return isThreeMonthsCellFuture(
    today,
    parsed.hijriYear,
    parsed.periodId,
    parsed.dayInPeriod,
  );
}

export function getActiveThreeMonthsSlot(hijri: HijriInfo): ActiveThreeMonthsSlot | null {
  if (!hijri.isThreeMonths) return null;
  const month = hijri.month as ThreeMonthsMonth;
  const periodIndex: 1 | 2 | 3 = hijri.day <= 10 ? 1 : hijri.day <= 20 ? 2 : 3;
  const dayInPeriod = Math.max(1, Math.min(10, hijri.day - (periodIndex - 1) * 10));
  const period = THREE_MONTHS_PERIODS.find(
    (p) => p.month === month && p.periodIndex === periodIndex,
  );
  if (!period) return null;
  return {
    period,
    dayInPeriod,
    logKey: buildThreeMonthsLogKey(hijri.year, period.id, dayInPeriod),
  };
}

export function getPeriodsByMonth(month: ThreeMonthsMonth): ThreeMonthsPeriod[] {
  return THREE_MONTHS_PERIODS.filter((p) => p.month === month);
}

export function countThreeMonthsCompleted(
  log: Record<string, boolean> | undefined,
  hijriYear: number,
): number {
  if (!log) return 0;
  const prefix = `${hijriYear}-`;
  let count = 0;
  for (const [k, v] of Object.entries(log)) {
    if (v && k.startsWith(prefix)) count += 1;
  }
  return count;
}
