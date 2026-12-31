import {
  CalculationMethod,
  CalculationParameters,
  Coordinates,
  HighLatitudeRule,
  Madhab,
  PrayerTimes,
} from 'adhan';
import { formatDateKey } from './defaults';
import { getLocale, STRINGS } from './i18n';
import type { CityOption } from './norwayCities';
import type { AsrSchool, CalcMethod, HighLatRule, LangKey, PrayerKey } from './types';

/** `sunrise` closes the Fajr window; it is absent when no sunrise falls between Fajr and Dhuhr. */
export type FormattedPrayerTimes = Record<PrayerKey, string> & { sunrise?: string };
export type PrayerDates = Record<PrayerKey, Date> & { sunrise: Date | null };

export const PRAYER_ORDER: PrayerKey[] = ['fajr', 'dhuhr', 'asr', 'maghrib', 'isha'];
export const MAX_TIME_OFFSET = 30;

const MECCA_LATITUDE = 21.4225;
const LATITUDE_STEP = 0.1;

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
  let diffMin = h * 60 + m - (Number(fhStr) * 60 + Number(fmStr));
  // The two clocks may sit on either side of midnight; take the nearer reading.
  if (diffMin > 720) diffMin -= 1440;
  else if (diffMin < -720) diffMin += 1440;
  return new Date(fallback.getTime() + diffMin * 60000);
}

export interface PrayerTimeOptions {
  lang?: LangKey;
  highLatRule?: HighLatRule;
  offsets?: Partial<Record<PrayerKey, number>> | null;
  overrideTimes?: FormattedPrayerTimes | null;
}

/** Altitude of the sun's centre at local noon, in degrees (low-precision solar position). */
function getNoonAltitude(latitude: number, date: Date): number {
  const rad = Math.PI / 180;
  const noon = Date.UTC(date.getFullYear(), date.getMonth(), date.getDate(), 12);
  const n = (noon - Date.UTC(2000, 0, 1, 12)) / 86400000;
  const anomaly = (357.528 + 0.9856003 * n) * rad;
  const longitude =
    280.46 + 0.9856474 * n + 1.915 * Math.sin(anomaly) + 0.02 * Math.sin(2 * anomaly);
  const declination = Math.asin(Math.sin(23.439 * rad) * Math.sin(longitude * rad)) / rad;
  return 90 - Math.abs(latitude - declination);
}

/** Every time exists and falls at least a minute after the one before it. */
function isOrdered(dates: PrayerDates): boolean {
  const sequence = [
    dates.fajr,
    ...(dates.sunrise ? [dates.sunrise] : []),
    dates.dhuhr,
    dates.asr,
    dates.maghrib,
    dates.isha,
  ].map((time) => Math.round(time.getTime() / 60000));
  return sequence.every(
    (time, i) => Number.isFinite(time) && (i === 0 || time > sequence[i - 1]!),
  );
}

/**
 * Times for a day whose own sun yields no usable set (polar day, polar night, and
 * the days around them when prayers collide). Each method follows its own authority:
 * - 'mwl_hanafi': the latitude of Mecca at the city's own solar noon, as bonnetid.no
 *   publishes for northern Norway (without its gradual transition into those days).
 * - 'diyanet': the nearest latitude where the times do occur (Din İşleri Yüksek Kurulu).
 */
function getPolarFallback(
  city: CityOption,
  method: CalcMethod,
  localSunrise: Date,
  timesAt: (latitude: number) => PrayerTimes,
  isUsable: (dates: PrayerDates, latitude: number) => boolean,
): PrayerDates {
  if (method !== 'diyanet') {
    const dates: PrayerDates = { ...timesAt(MECCA_LATITUDE), sunrise: localSunrise };
    return isOrdered(dates) ? dates : { ...dates, sunrise: null };
  }
  const step = Math.sign(city.lat) * LATITUDE_STEP;
  let latitude = city.lat - step;
  let dates: PrayerDates = timesAt(latitude);
  while (!isUsable(dates, latitude) && Math.abs(latitude) > LATITUDE_STEP) {
    latitude -= step;
    dates = timesAt(latitude);
  }
  return dates;
}

function getDayPrayerDates(
  city: CityOption,
  date: Date,
  method: CalcMethod,
  asrSchool: AsrSchool,
  options: PrayerTimeOptions = {},
): PrayerDates {
  const params = buildParams(method, asrSchool, date, options.highLatRule);
  const timesAt = (latitude: number) =>
    new PrayerTimes(new Coordinates(latitude, city.lon), date, params);
  // adhan derives a meaningless Asr when the noon sun is below the horizon.
  const isUsable = (dates: PrayerDates, latitude: number) =>
    isOrdered(dates) && getNoonAltitude(latitude, date) > 0;
  const local = timesAt(city.lat);

  let base: PrayerDates = local;
  if (!isUsable(local, city.lat)) {
    // Live times are skipped too: the API returns colliding times on these days.
    base = getPolarFallback(city, method, local.sunrise, timesAt, isUsable);
  } else if (options.overrideTimes) {
    const live = { ...base };
    for (const key of [...PRAYER_ORDER, 'sunrise'] as const) {
      live[key] = parseTimeInZone(options.overrideTimes[key], local[key], city.timeZone);
    }
    if (isOrdered(live)) base = live;
  }

  const offsets = normalizeTimeOffsets(options.offsets);
  const result = { sunrise: base.sunrise } as PrayerDates;
  for (const key of PRAYER_ORDER) result[key] = applyOffset(base[key], offsets[key]);
  return result;
}

export function getPrayerDateTimesForCity(
  city: CityOption,
  date: Date = new Date(),
  method: CalcMethod = 'mwl_hanafi',
  asrSchool: AsrSchool = 'hanafi',
  options: PrayerTimeOptions = {},
): PrayerDates {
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
    ...(dates.sunrise && { sunrise: formatTimeInZone(dates.sunrise, city.timeZone, lang) }),
  };
}

function cleanApiTime(raw: string | undefined): string {
  if (!raw) return '00:00';
  const match = raw.match(/\d{2}:\d{2}/);
  return match ? match[0] : '00:00';
}

const DIYANET_CACHE_PREFIX = 'virdly_diyanet_';

/** Cached times are only ever read for today and tomorrow, so past days can go. */
function dropPastDiyanetTimes(storage: Storage): void {
  const todayKey = formatDateKey();
  const keys = Array.from({ length: storage.length }, (_, i) => storage.key(i));
  for (const key of keys) {
    if (!key?.startsWith(DIYANET_CACHE_PREFIX)) continue;
    const cachedDay = key.match(/\d{4}-\d{2}-\d{2}/)?.[0];
    if (cachedDay && cachedDay < todayKey) storage.removeItem(key);
  }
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
  const cacheKey = `${DIYANET_CACHE_PREFIX}${city.id}_${yyyy}-${mm}-${dd}_${asrSchool}`;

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
      ...(t.Sunrise && { sunrise: cleanApiTime(t.Sunrise) }),
    };

    if (typeof window !== 'undefined' && window.localStorage) {
      try {
        dropPastDiyanetTimes(window.localStorage);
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
