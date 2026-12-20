import {
  CalculationMethod,
  Coordinates,
  HighLatitudeRule,
  Madhab,
  PrayerTimes,
} from 'adhan';
import type { CityOption } from './norwayCities';
import type { CalcMethod, PrayerKey } from './types';

export type FormattedPrayerTimes = Record<PrayerKey, string>;

function formatTimeInZone(date: Date, timeZone: string): string {
  return new Intl.DateTimeFormat('tr-TR', {
    timeZone,
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  }).format(date);
}

/**
 * Calculates daily prayer times for the selected European/Turkish city.
 * Supports:
 * - 'mwl_hanafi': Muslim World League + strict Hanafi Asr + SeventhOfTheNight
 * - 'diyanet': Diyanet (CalculationMethod.Turkey) + Hanafi Asr + SeventhOfTheNight
 */
export function getPrayerTimesForCity(
  city: CityOption,
  date: Date = new Date(),
  method: CalcMethod = 'mwl_hanafi',
): FormattedPrayerTimes {
  const coords = new Coordinates(city.lat, city.lon);
  const params =
    method === 'diyanet'
      ? CalculationMethod.Turkey()
      : CalculationMethod.MuslimWorldLeague();

  params.madhab = Madhab.Hanafi;
  params.highLatitudeRule = HighLatitudeRule.SeventhOfTheNight;

  const times = new PrayerTimes(coords, date, params);

  return {
    fajr: formatTimeInZone(times.fajr, city.timeZone),
    dhuhr: formatTimeInZone(times.dhuhr, city.timeZone),
    asr: formatTimeInZone(times.asr, city.timeZone),
    maghrib: formatTimeInZone(times.maghrib, city.timeZone),
    isha: formatTimeInZone(times.isha, city.timeZone),
  };
}
