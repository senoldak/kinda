import {
  CalculationMethod,
  CalculationParameters,
  Coordinates,
  HighLatitudeRule,
  Madhab,
  PrayerTimes,
} from 'adhan';
import { STRINGS } from './i18n';
import type { CityOption } from './norwayCities';
import type { AsrSchool, CalcMethod, LangKey, PrayerKey } from './types';

export type FormattedPrayerTimes = Record<PrayerKey, string>;

export interface NextPrayerInfo {
  nextKey: PrayerKey;
  nextTodayIndex: number; // 0..4 if next prayer is today, -1 if after Isha
  nextTime: string;
  remainingMinutes: number;
  remainingLabel: string;
  percent: number;
}

function formatTimeInZone(date: Date, timeZone: string): string {
  return new Intl.DateTimeFormat('tr-TR', {
    timeZone,
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  }).format(date);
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
function buildParams(method: CalcMethod, asrSchool: AsrSchool, date: Date): CalculationParameters {
  let params: CalculationParameters;

  if (method === 'diyanet') {
    params = CalculationMethod.Turkey();
  } else {
    params = new CalculationParameters('Other', 16, 15);
    params.adjustments.maghrib = 5;
    params.adjustments.dhuhr = isSummerDhuhrOffset(date) ? 10 : 5;
  }

  params.madhab = asrSchool === 'shafi' ? Madhab.Shafi : Madhab.Hanafi;
  params.highLatitudeRule = HighLatitudeRule.SeventhOfTheNight;
  return params;
}

export function getPrayerTimesForCity(
  city: CityOption,
  date: Date = new Date(),
  method: CalcMethod = 'mwl_hanafi',
  asrSchool: AsrSchool = 'hanafi',
): FormattedPrayerTimes {
  const coords = new Coordinates(city.lat, city.lon);
  const times = new PrayerTimes(coords, date, buildParams(method, asrSchool, date));

  return {
    fajr: formatTimeInZone(times.fajr, city.timeZone),
    dhuhr: formatTimeInZone(times.dhuhr, city.timeZone),
    asr: formatTimeInZone(times.asr, city.timeZone),
    maghrib: formatTimeInZone(times.maghrib, city.timeZone),
    isha: formatTimeInZone(times.isha, city.timeZone),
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

  try {
    const school = asrSchool === 'shafi' ? 0 : 1;
    const url = `https://api.aladhan.com/v1/timings/${dd}-${mm}-${yyyy}?latitude=${city.lat}&longitude=${city.lon}&method=13&school=${school}`;
    const res = await fetch(url);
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
): NextPrayerInfo {
  const coords = new Coordinates(city.lat, city.lon);
  const today = new PrayerTimes(coords, now, buildParams(method, asrSchool, now));

  const parseOverride = (hhmm: string | undefined, fallback: Date): Date => {
    if (!hhmm) return fallback;
    const [hStr, mStr] = hhmm.split(':');
    const h = Number(hStr);
    const m = Number(mStr);
    if (!Number.isFinite(h) || !Number.isFinite(m)) return fallback;
    const d = new Date(fallback);
    const currentFormatted = formatTimeInZone(fallback, city.timeZone);
    const [fhStr, fmStr] = currentFormatted.split(':');
    const diffMin = h * 60 + m - (Number(fhStr) * 60 + Number(fmStr));
    d.setTime(d.getTime() + diffMin * 60000);
    return d;
  };

  const ordered: { key: PrayerKey; time: Date }[] = [
    { key: 'fajr', time: parseOverride(overrideTimes?.fajr, today.fajr) },
    { key: 'dhuhr', time: parseOverride(overrideTimes?.dhuhr, today.dhuhr) },
    { key: 'asr', time: parseOverride(overrideTimes?.asr, today.asr) },
    { key: 'maghrib', time: parseOverride(overrideTimes?.maghrib, today.maghrib) },
    { key: 'isha', time: parseOverride(overrideTimes?.isha, today.isha) },
  ];

  const nowMs = now.getTime();
  const nextIdx = ordered.findIndex((p) => p.time.getTime() > nowMs);

  let prevTime: Date;
  let nextKey: PrayerKey;
  let nextTimeDate: Date;

  if (nextIdx === -1) {
    const tomorrow = new Date(now.getTime() + 24 * 60 * 60 * 1000);
    const tomorrowTimes = new PrayerTimes(
      coords,
      tomorrow,
      buildParams(method, asrSchool, tomorrow),
    );
    prevTime = today.isha;
    nextKey = 'fajr';
    nextTimeDate = tomorrowTimes.fajr;
  } else if (nextIdx === 0) {
    const yesterday = new Date(now.getTime() - 24 * 60 * 60 * 1000);
    const yesterdayTimes = new PrayerTimes(
      coords,
      yesterday,
      buildParams(method, asrSchool, yesterday),
    );
    prevTime = yesterdayTimes.isha;
    nextKey = ordered[0]!.key;
    nextTimeDate = ordered[0]!.time;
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
    nextTime: formatTimeInZone(nextTimeDate, city.timeZone),
    remainingMinutes,
    remainingLabel: formatRemaining(remainingMinutes, lang),
    percent,
  };
}
