import {
  CalculationMethod,
  Coordinates,
  HighLatitudeRule,
  Madhab,
  PrayerTimes,
} from 'adhan';
import type { CityOption } from './norwayCities';
import type { AsrSchool, CalcMethod, PrayerKey } from './types';

export type FormattedPrayerTimes = Record<PrayerKey, string>;

export interface NextPrayerInfo {
  nextKey: PrayerKey;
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

function buildParams(method: CalcMethod, asrSchool: AsrSchool) {
  const params =
    method === 'diyanet'
      ? CalculationMethod.Turkey()
      : CalculationMethod.MuslimWorldLeague();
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
  const times = new PrayerTimes(coords, date, buildParams(method, asrSchool));

  return {
    fajr: formatTimeInZone(times.fajr, city.timeZone),
    dhuhr: formatTimeInZone(times.dhuhr, city.timeZone),
    asr: formatTimeInZone(times.asr, city.timeZone),
    maghrib: formatTimeInZone(times.maghrib, city.timeZone),
    isha: formatTimeInZone(times.isha, city.timeZone),
  };
}

export function formatRemaining(totalMinutes: number): string {
  const safe = Math.max(0, Math.round(totalMinutes));
  const h = Math.floor(safe / 60);
  const m = safe % 60;
  if (h === 0) return `${m} dk`;
  if (m === 0) return `${h} sa`;
  return `${h} sa ${m} dk`;
}

export function getNextPrayerInfo(
  city: CityOption,
  now: Date = new Date(),
  method: CalcMethod = 'mwl_hanafi',
  asrSchool: AsrSchool = 'hanafi',
): NextPrayerInfo {
  const coords = new Coordinates(city.lat, city.lon);
  const params = buildParams(method, asrSchool);
  const today = new PrayerTimes(coords, now, params);

  const ordered: { key: PrayerKey; time: Date }[] = [
    { key: 'fajr', time: today.fajr },
    { key: 'dhuhr', time: today.dhuhr },
    { key: 'asr', time: today.asr },
    { key: 'maghrib', time: today.maghrib },
    { key: 'isha', time: today.isha },
  ];

  const nowMs = now.getTime();
  let nextIdx = ordered.findIndex((p) => p.time.getTime() > nowMs);

  let prevTime: Date;
  let nextKey: PrayerKey;
  let nextTimeDate: Date;

  if (nextIdx === -1) {
    // After Isha: next prayer is tomorrow's Fajr
    const tomorrow = new Date(now.getTime() + 24 * 60 * 60 * 1000);
    const tomorrowTimes = new PrayerTimes(coords, tomorrow, params);
    prevTime = today.isha;
    nextKey = 'fajr';
    nextTimeDate = tomorrowTimes.fajr;
  } else if (nextIdx === 0) {
    // Before Fajr: previous prayer was yesterday's Isha
    const yesterday = new Date(now.getTime() - 24 * 60 * 60 * 1000);
    const yesterdayTimes = new PrayerTimes(coords, yesterday, params);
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
    nextTime: formatTimeInZone(nextTimeDate, city.timeZone),
    remainingMinutes,
    remainingLabel: formatRemaining(remainingMinutes),
    percent,
  };
}
