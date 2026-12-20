import {
  CalculationMethod,
  Coordinates,
  HighLatitudeRule,
  Madhab,
  PrayerTimes,
} from 'adhan';
import type { NorwayCity } from './norwayCities';
import type { PrayerKey } from './types';

export type FormattedPrayerTimes = Record<PrayerKey, string>;

const osloFormatter = new Intl.DateTimeFormat('tr-TR', {
  timeZone: 'Europe/Oslo',
  hour: '2-digit',
  minute: '2-digit',
  hour12: false,
});

function formatOsloTime(date: Date): string {
  return osloFormatter.format(date);
}

/**
 * Calculates daily prayer times for a Norwegian location.
 * Strictly enforces Hanafi Asr (Madhab.Hanafi) and high-latitude handling.
 */
export function getNorwayPrayerTimes(
  city: NorwayCity,
  date: Date = new Date(),
): FormattedPrayerTimes {
  const coords = new Coordinates(city.lat, city.lon);
  const params = CalculationMethod.MuslimWorldLeague();
  params.madhab = Madhab.Hanafi;
  params.highLatitudeRule = HighLatitudeRule.SeventhOfTheNight;

  const times = new PrayerTimes(coords, date, params);

  return {
    fajr: formatOsloTime(times.fajr),
    dhuhr: formatOsloTime(times.dhuhr),
    asr: formatOsloTime(times.asr),
    maghrib: formatOsloTime(times.maghrib),
    isha: formatOsloTime(times.isha),
  };
}
