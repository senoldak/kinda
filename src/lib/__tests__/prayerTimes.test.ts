import { CalculationMethod, Coordinates, HighLatitudeRule, Madhab, PrayerTimes } from 'adhan';
import { describe, expect, it } from 'vitest';
import { getCityById } from '../norwayCities';
import { getPrayerTimesForCity } from '../prayerTimes';

describe('prayerTimes (IRN bonnetid.no / Hanafi Asr & Standart)', () => {
  it('computes Hanafi Asr strictly later than Shafi Asr in Oslo', () => {
    const oslo = getCityById('NO0301');
    const coords = new Coordinates(oslo.lat, oslo.lon);
    const date = new Date(2026, 5, 21);

    const hanafiParams = CalculationMethod.MuslimWorldLeague();
    hanafiParams.madhab = Madhab.Hanafi;
    hanafiParams.highLatitudeRule = HighLatitudeRule.SeventhOfTheNight;

    const shafiParams = CalculationMethod.MuslimWorldLeague();
    shafiParams.madhab = Madhab.Shafi;
    shafiParams.highLatitudeRule = HighLatitudeRule.SeventhOfTheNight;

    const hanafi = new PrayerTimes(coords, date, hanafiParams);
    const shafi = new PrayerTimes(coords, date, shafiParams);

    expect(hanafi.asr.getTime()).toBeGreaterThan(shafi.asr.getTime());
  });

  it('formats all 5 prayer times in HH:MM for Oslo and Istanbul', () => {
    const oslo = getCityById('NO0301');
    const ist = getCityById('TR-IST');
    for (const value of Object.values(getPrayerTimesForCity(oslo, new Date(2026, 11, 20), 'mwl_hanafi'))) {
      expect(value).toMatch(/^\d{2}:\d{2}$/);
    }
    for (const value of Object.values(getPrayerTimesForCity(ist, new Date(2026, 11, 20), 'diyanet'))) {
      expect(value).toMatch(/^\d{2}:\d{2}$/);
    }
  });

  it('matches bonnetid.no Maghrib (+5m safety) for Moss on Dec 20 (15:21)', () => {
    const moss = getCityById('NO3103');
    const times = getPrayerTimesForCity(moss, new Date(2026, 11, 20), 'mwl_hanafi', 'hanafi');
    expect(times.maghrib).toBe('15:21');
  });
});
