import { CalculationMethod, Coordinates, HighLatitudeRule, Madhab, PrayerTimes } from 'adhan';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { getCityById } from '../norwayCities';
import {
  clampTimeOffset,
  fetchDiyanetPrayerTimes,
  formatTimeInZone,
  getPrayerDateTimesForCity,
  getPrayerTimesForCity,
  normalizeTimeOffsets,
} from '../prayerTimes';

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

  it('applies per-prayer minute offsets on top of the base calculation', () => {
    const moss = getCityById('NO3103');
    const date = new Date(2026, 11, 20);
    const plus = getPrayerTimesForCity(moss, date, 'mwl_hanafi', 'hanafi', {
      offsets: { maghrib: 10 },
    });
    const minus = getPrayerTimesForCity(moss, date, 'mwl_hanafi', 'hanafi', {
      offsets: { maghrib: -10 },
    });
    expect(plus.maghrib).toBe('15:31');
    expect(minus.maghrib).toBe('15:11');
  });

  it('clamps offsets to ±30 minutes and normalizes missing keys to zero', () => {
    expect(clampTimeOffset(45)).toBe(30);
    expect(clampTimeOffset(-99)).toBe(-30);
    expect(clampTimeOffset(Number.NaN)).toBe(0);
    const normalized = normalizeTimeOffsets({ fajr: 5, isha: 100 });
    expect(normalized).toEqual({ fajr: 5, dhuhr: 0, asr: 0, maghrib: 0, isha: 30 });
  });

  it('uses the selected high-latitude rule', () => {
    const oslo = getCityById('NO0301');
    const date = new Date(2026, 5, 21);
    const seventh = getPrayerTimesForCity(oslo, date, 'mwl_hanafi', 'hanafi', {
      highLatRule: 'seventh',
    });
    const middle = getPrayerTimesForCity(oslo, date, 'mwl_hanafi', 'hanafi', {
      highLatRule: 'middle',
    });
    expect(seventh.fajr).not.toBe(middle.fajr);
  });

  it('returns Date objects that match the formatted prayer times', () => {
    const moss = getCityById('NO3103');
    const date = new Date(2026, 11, 20, 12, 0, 0);
    const options = { lang: 'tr' as const, offsets: { maghrib: 10 } };
    const dates = getPrayerDateTimesForCity(moss, date, 'mwl_hanafi', 'hanafi', options);
    const formatted = getPrayerTimesForCity(moss, date, 'mwl_hanafi', 'hanafi', options);

    expect(dates.fajr).toBeInstanceOf(Date);
    expect(dates.fajr.getTime()).toBeLessThan(dates.maghrib.getTime());
    expect(formatTimeInZone(dates.maghrib, moss.timeZone, 'tr')).toBe(formatted.maghrib);
    expect(formatted.maghrib).toBe('15:31');
  });

  it('localizes time formatting per language', () => {
    const moss = getCityById('NO3103');
    const date = new Date(2026, 11, 20);
    const tr = getPrayerTimesForCity(moss, date, 'mwl_hanafi', 'hanafi', { lang: 'tr' });
    const nb = getPrayerTimesForCity(moss, date, 'mwl_hanafi', 'hanafi', { lang: 'nb' });
    const ar = getPrayerTimesForCity(moss, date, 'mwl_hanafi', 'hanafi', { lang: 'ar' });
    expect(tr.maghrib).toMatch(/^\d{2}:\d{2}$/);
    expect(nb.maghrib).toMatch(/^\d{2}:\d{2}$/);
    expect(ar.maghrib).not.toBe(tr.maghrib);
    expect(ar.maghrib).toContain(':');
  });
});

describe('fetchDiyanetPrayerTimes (mocked network & error paths)', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('parses valid Aladhan timings, strips timezone suffixes, and passes an AbortSignal', async () => {
    const fetchSpy = vi.spyOn(globalThis, 'fetch').mockResolvedValueOnce({
      ok: true,
      json: async () => ({
        data: {
          timings: {
            Fajr: '05:42 (+03)',
            Dhuhr: '12:55 (+03)',
            Asr: '16:12 (+03)',
            Maghrib: '18:48 (+03)',
            Isha: '20:15 (+03)',
          },
        },
      }),
    } as Response);

    const ist = getCityById('TR-IST');
    const result = await fetchDiyanetPrayerTimes(ist, new Date(2026, 11, 20), 'hanafi');

    expect(result).toEqual({
      fajr: '05:42',
      dhuhr: '12:55',
      asr: '16:12',
      maghrib: '18:48',
      isha: '20:15',
    });
    expect(fetchSpy).toHaveBeenCalledTimes(1);
    const [, init] = fetchSpy.mock.calls[0]!;
    expect(init?.signal).toBeInstanceOf(AbortSignal);
  });

  it('returns null on HTTP error, missing timings, or aborted/network failure', async () => {
    const ist = getCityById('TR-IST');
    const date = new Date(2026, 11, 21);

    vi.spyOn(globalThis, 'fetch').mockResolvedValueOnce({ ok: false, status: 503 } as Response);
    expect(await fetchDiyanetPrayerTimes(ist, date, 'shafi')).toBeNull();

    vi.spyOn(globalThis, 'fetch').mockResolvedValueOnce({
      ok: true,
      json: async () => ({ data: {} }),
    } as Response);
    expect(await fetchDiyanetPrayerTimes(ist, date, 'shafi')).toBeNull();

    vi.spyOn(globalThis, 'fetch').mockRejectedValueOnce(new DOMException('Aborted', 'AbortError'));
    expect(await fetchDiyanetPrayerTimes(ist, date, 'shafi')).toBeNull();
  });
});
