import { CalculationMethod, Coordinates, HighLatitudeRule, Madhab, PrayerTimes } from 'adhan';
import { describe, expect, it } from 'vitest';
import { getCityById } from '../norwayCities';
import { getNorwayPrayerTimes } from '../prayerTimes';

describe('prayerTimes (Norway / Hanafi Asr)', () => {
  it('computes Hanafi Asr strictly later than Shafi Asr in Oslo', () => {
    const oslo = getCityById('NO0301');
    const coords = new Coordinates(oslo.lat, oslo.lon);
    const date = new Date(2026, 5, 21); // Summer solstice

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

  it('formats all 5 prayer times in HH:MM for Oslo', () => {
    const oslo = getCityById('NO0301');
    const times = getNorwayPrayerTimes(oslo, new Date(2026, 11, 20));
    for (const value of Object.values(times)) {
      expect(value).toMatch(/^\d{2}:\d{2}$/);
    }
  });
});
