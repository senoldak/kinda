import {
  CalculationMethod,
  CalculationParameters,
  Coordinates,
  HighLatitudeRule,
  Madhab,
  PrayerTimes,
} from 'adhan';
import { getLocale, STRINGS } from './i18n';
import type { CityOption } from './norwayCities';
import type { AsrSchool, CalcMethod, HighLatRule, LangKey, PrayerKey } from './types';

export type FormattedPrayerTimes = Record<PrayerKey, string>;

export const PRAYER_ORDER: PrayerKey[] = ['fajr', 'dhuhr', 'asr', 'maghrib', 'isha'];
export const MAX_TIME_OFFSET = 30;

const HIGH_LAT_RULES: Record<HighLatRule, CalculationParameters['highLatitudeRule']> = {
  seventh: HighLatitudeRule.SeventhOfTheNight,
  middle: HighLatitudeRule.MiddleOfTheNight,
  angle: HighLatitudeRule.TwilightAngle,
};

/** Latin-digit 24h clock used internally to align HH:MM overrides with a date. */
function formatClock24(date: Date, timeZone: string): string {
  return new Intl.DateTimeFormat('en-GB', {
    timeZone,
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23',
  }).format(date);
}

export function formatTimeInZone(date: Date, timeZone: string, lang: LangKey = 'tr'): string {
  return new Intl.DateTimeFormat(getLocale(lang), {
    timeZone,
    hour: '2-digit',
    minute: '2-digit',
    hour12: lang === 'ar',
    numberingSystem: 'latn',
  }).format(date);
}

export function clampTimeOffset(value: unknown): number {
  const n = typeof value === 'number' && Number.isFinite(value) ? Math.round(value) : 0;
  return Math.max(-MAX_TIME_OFFSET, Math.min(MAX_TIME_OFFSET, n));
}

export function normalizeTimeOffsets(
  offsets?: Partial<Record<PrayerKey, number>> | null,
): Record<PrayerKey, number> {
  return {
    fajr: clampTimeOffset(offsets?.fajr),
    dhuhr: clampTimeOffset(offsets?.dhuhr),
    asr: clampTimeOffset(offsets?.asr),
    maghrib: clampTimeOffset(offsets?.maghrib),
    isha: clampTimeOffset(offsets?.isha),
  };
}

export interface NextPrayerInfo {
  nextKey: PrayerKey;
  nextTodayIndex: number; // 0..4 if next prayer is today, -1 if after Isha
  nextTime: string;
  remainingMinutes: number;
  remainingLabel: string;
  percent: number;
}

function isSummerDhuhrOffset(date: Date): boolean {
  const m = date.getMonth() + 1; // 1..12
  const d = date.getDate();
  if (m > 3 && m < 9) return true;
  if (m === 3 && d >= 21) return true;
  if (m === 9 && d <= 20) return true;
  return false;
}

/**
 * Builds prayer calculation parameters:
 * - 'mwl_hanafi' (İskandinav): Official Islamsk Råd Norge (bonnetid.no) parameters
 *   (Fajr 16°, Isha 15°, Maghrib +5 min, Dhuhr +10 min Mar 21–Sep 20 else +5 min)
 * - 'diyanet' (Standart): CalculationMethod.Turkey()
 */
function buildParams(
  method: CalcMethod,
  asrSchool: AsrSchool,
  date: Date,
  highLatRule: HighLatRule = 'seventh',
): CalculationParameters {
  let params: CalculationParameters;

  if (method === 'diyanet') {
    params = CalculationMethod.Turkey();
  } else {
    params = new CalculationParameters('Other', 16, 15);
    params.adjustments.maghrib = 5;
    params.adjustments.dhuhr = isSummerDhuhrOffset(date) ? 10 : 5;
  }

  params.madhab = asrSchool === 'shafi' ? Madhab.Shafi : Madhab.Hanafi;
  params.highLatitudeRule = HIGH_LAT_RULES[highLatRule] ?? HighLatitudeRule.SeventhOfTheNight;
  return params;
}

function applyOffset(date: Date, minutes: number): Date {
  return minutes ? new Date(date.getTime() + minutes * 60000) : date;
}

function parseTimeInZone(hhmm: string | undefined, fallback: Date, timeZone: string): Date {
  if (!hhmm) return fallback;
  const [hStr, mStr] = hhmm.split(':');
  const h = Number(hStr);
  const m = Number(mStr);
  if (!Number.isFinite(h) || !Number.isFinite(m)) return fallback;
  const [fhStr, fmStr] = formatClock24(fallback, timeZone).split(':');
  const diffMin = h * 60 + m - (Number(fhStr) * 60 + Number(fmStr));
  return new Date(fallback.getTime() + diffMin * 60000);
}

export interface PrayerTimeOptions {
  lang?: LangKey;
  highLatRule?: HighLatRule;
  offsets?: Partial<Record<PrayerKey, number>> | null;
  overrideTimes?: FormattedPrayerTimes | null;
}

function getDayPrayerDates(
  city: CityOption,
  date: Date,
  method: CalcMethod,
  asrSchool: AsrSchool,
  options: PrayerTimeOptions = {},
): Record<PrayerKey, Date> {
  const coords = new Coordinates(city.lat, city.lon);
  const times = new PrayerTimes(
    coords,
    date,
    buildParams(method, asrSchool, date, options.highLatRule),
  );
  const offsets = normalizeTimeOffsets(options.offsets);
  const base: Record<PrayerKey, Date> = {
    fajr: times.fajr,
    dhuhr: times.dhuhr,
    asr: times.asr,
    maghrib: times.maghrib,
    isha: times.isha,
  };
  const result = {} as Record<PrayerKey, Date>;
  for (const key of PRAYER_ORDER) {
    const override = options.overrideTimes?.[key];
    const reference = override ? parseTimeInZone(override, base[key], city.timeZone) : base[key];
    result[key] = applyOffset(reference, offsets[key]);
  }
  return result;
}

export function getPrayerDateTimesForCity(
  city: CityOption,
  date: Date = new Date(),
  method: CalcMethod = 'mwl_hanafi',
  asrSchool: AsrSchool = 'hanafi',
  options: PrayerTimeOptions = {},
): Record<PrayerKey, Date> {
  return getDayPrayerDates(city, date, method, asrSchool, options);
}

export function getPrayerTimesForCity(
  city: CityOption,
  date: Date = new Date(),
  method: CalcMethod = 'mwl_hanafi',
  asrSchool: AsrSchool = 'hanafi',
  options: PrayerTimeOptions = {},
): FormattedPrayerTimes {
  const lang = options.lang ?? 'tr';
  const dates = getDayPrayerDates(city, date, method, asrSchool, options);
  return {
    fajr: formatTimeInZone(dates.fajr, city.timeZone, lang),
    dhuhr: formatTimeInZone(dates.dhuhr, city.timeZone, lang),
    asr: formatTimeInZone(dates.asr, city.timeZone, lang),
    maghrib: formatTimeInZone(dates.maghrib, city.timeZone, lang),
    isha: formatTimeInZone(dates.isha, city.timeZone, lang),
  };
}

function cleanApiTime(raw: string | undefined): string {
  if (!raw) return '00:00';
  const match = raw.match(/\d{2}:\d{2}/);
  return match ? match[0] : '00:00';
}

/**
 * Fetches official Diyanet (method=13) prayer times via Aladhan API,
 * cached per city/day/school in localStorage, with offline fallback.
 */
export async function fetchDiyanetPrayerTimes(
  city: CityOption,
  date: Date = new Date(),
  asrSchool: AsrSchool = 'hanafi',
): Promise<FormattedPrayerTimes | null> {
  const dd = String(date.getDate()).padStart(2, '0');
  const mm = String(date.getMonth() + 1).padStart(2, '0');
  const yyyy = date.getFullYear();
  const cacheKey = `virdly_diyanet_${city.id}_${yyyy}-${mm}-${dd}_${asrSchool}`;

  if (typeof window !== 'undefined' && window.localStorage) {
    try {
      const cached = window.localStorage.getItem(cacheKey);
      if (cached) return JSON.parse(cached) as FormattedPrayerTimes;
    } catch {
      // Ignore cache read errors
    }
  }

  const controller = typeof AbortController !== 'undefined' ? new AbortController() : null;
  const timeoutId = controller ? setTimeout(() => controller.abort(), 8000) : null;

  try {
    const school = asrSchool === 'shafi' ? 0 : 1;
    const url = `https://api.aladhan.com/v1/timings/${dd}-${mm}-${yyyy}?latitude=${city.lat}&longitude=${city.lon}&method=13&school=${school}`;
    const res = await fetch(url, controller ? { signal: controller.signal } : undefined);
    if (!res.ok) return null;
    const json = (await res.json()) as {
      data?: { timings?: Record<string, string> };
    };
    const t = json.data?.timings;
    if (!t) return null;

    const formatted: FormattedPrayerTimes = {
      fajr: cleanApiTime(t.Fajr),
      dhuhr: cleanApiTime(t.Dhuhr),
      asr: cleanApiTime(t.Asr),
      maghrib: cleanApiTime(t.Maghrib),
      isha: cleanApiTime(t.Isha),
    };

    if (typeof window !== 'undefined' && window.localStorage) {
      try {
        window.localStorage.setItem(cacheKey, JSON.stringify(formatted));
      } catch {
        // Ignore quota errors
      }
    }
    return formatted;
  } catch {
    return null;
  } finally {
    if (timeoutId !== null) clearTimeout(timeoutId);
  }
}

export function formatRemaining(totalMinutes: number, lang: LangKey = 'tr'): string {
  const safe = Math.max(0, Math.round(totalMinutes));
  const h = Math.floor(safe / 60);
  const m = safe % 60;
  const { minutesShort, hoursShort } = STRINGS[lang].ui;
  if (h === 0) return `${m} ${minutesShort}`;
  if (m === 0) return `${h} ${hoursShort}`;
  return `${h} ${hoursShort} ${m} ${minutesShort}`;
}

export function getNextPrayerInfo(
  city: CityOption,
  now: Date = new Date(),
  method: CalcMethod = 'mwl_hanafi',
  asrSchool: AsrSchool = 'hanafi',
  overrideTimes?: FormattedPrayerTimes | null,
  lang: LangKey = 'tr',
  highLatRule: HighLatRule = 'seventh',
  offsets?: Partial<Record<PrayerKey, number>> | null,
): NextPrayerInfo {
  const todayDates = getDayPrayerDates(city, now, method, asrSchool, {
    highLatRule,
    offsets,
    overrideTimes,
  });
  const ordered = PRAYER_ORDER.map((key) => ({ key, time: todayDates[key] }));

  const nowMs = now.getTime();
  const nextIdx = ordered.findIndex((p) => p.time.getTime() > nowMs);

  let prevTime: Date;
  let nextKey: PrayerKey;
  let nextTimeDate: Date;

  if (nextIdx === -1) {
    const tomorrow = new Date(now.getTime() + 24 * 60 * 60 * 1000);
    const tomorrowDates = getDayPrayerDates(city, tomorrow, method, asrSchool, {
      highLatRule,
      offsets,
    });
    prevTime = todayDates.isha;
    nextKey = 'fajr';
    nextTimeDate = tomorrowDates.fajr;
  } else if (nextIdx === 0) {
    const yesterday = new Date(now.getTime() - 24 * 60 * 60 * 1000);
    const yesterdayDates = getDayPrayerDates(city, yesterday, method, asrSchool, {
      highLatRule,
      offsets,
    });
    prevTime = yesterdayDates.isha;
    nextKey = 'fajr';
    nextTimeDate = todayDates.fajr;
  } else {
    prevTime = ordered[nextIdx - 1]!.time;
    nextKey = ordered[nextIdx]!.key;
    nextTimeDate = ordered[nextIdx]!.time;
  }

  const totalSpan = Math.max(1, nextTimeDate.getTime() - prevTime.getTime());
  const elapsed = Math.max(0, Math.min(totalSpan, nowMs - prevTime.getTime()));
  const percent = Math.round((elapsed / totalSpan) * 100);
  const remainingMinutes = Math.max(0, (nextTimeDate.getTime() - nowMs) / 60000);

  return {
    nextKey,
    nextTodayIndex: nextIdx,
    nextTime: formatTimeInZone(nextTimeDate, city.timeZone, lang),
    remainingMinutes,
    remainingLabel: formatRemaining(remainingMinutes, lang),
    percent,
  };
}
