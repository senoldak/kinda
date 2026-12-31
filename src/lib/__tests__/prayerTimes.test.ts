import { CalculationMethod, Coordinates, HighLatitudeRule, Madhab, PrayerTimes } from 'adhan';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { EXTRA_NORWAY_CITIES } from '../norwayAllCities';
import { CITIES, getCityById } from '../norwayCities';
import {
  clampTimeOffset,
  fetchDiyanetPrayerTimes,
  formatTimeInZone,
  getPrayerDateTimesForCity,
  getPrayerTimesForCity,
  getNextPrayerInfo,
  normalizeTimeOffsets,
  PRAYER_ORDER,
  type PrayerDates,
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

  it('closes the Fajr window at sunrise, before Dhuhr, all year round', () => {
    for (const id of ['NO0301', 'NO3103', 'TR-IST']) {
      const city = getCityById(id);
      for (let month = 0; month < 12; month++) {
        const dates = getPrayerDateTimesForCity(city, new Date(2026, month, 21, 12));
        expect(dates.sunrise!.getTime()).toBeGreaterThan(dates.fajr.getTime());
        expect(dates.sunrise!.getTime()).toBeLessThan(dates.dhuhr.getTime());
      }
    }
  });

  it('keeps sunrise independent of the Fajr offset and honours the live override', () => {
    const ist = getCityById('TR-IST');
    const date = new Date(2026, 11, 20, 12);
    const base = getPrayerTimesForCity(ist, date, 'diyanet');
    const shifted = getPrayerTimesForCity(ist, date, 'diyanet', 'hanafi', {
      offsets: { fajr: 10 },
    });
    expect(shifted.sunrise).toBe(base.sunrise);

    const { sunrise: _sunrise, ...cachedBeforeSunrise } = base;
    const live = { ...base, sunrise: '08:01' };
    const opts = (overrideTimes: typeof cachedBeforeSunrise) => ({ overrideTimes });
    expect(getPrayerTimesForCity(ist, date, 'diyanet', 'hanafi', opts(live)).sunrise).toBe('08:01');
    expect(
      getPrayerTimesForCity(ist, date, 'diyanet', 'hanafi', opts(cachedBeforeSunrise)).sunrise,
    ).toBe(base.sunrise);
  });

  it('reports no sunrise during the polar night', () => {
    const tromso = getCityById('NO5501');
    expect(getPrayerDateTimesForCity(tromso, new Date(2026, 11, 31, 12)).sunrise).toBeNull();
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

describe('days without a usable sunrise or sunset', () => {
  const tromso = getCityById('NO5501');
  const METHODS = ['mwl_hanafi', 'diyanet'] as const;

  function isOrdered(d: PrayerDates): boolean {
    const times = [d.fajr, ...(d.sunrise ? [d.sunrise] : []), d.dhuhr, d.asr, d.maghrib, d.isha];
    return times.every(
      (t, i) =>
        Number.isFinite(t.getTime()) &&
        (i === 0 || Math.round((t.getTime() - times[i - 1]!.getTime()) / 60000) >= 1),
    );
  }

  function maghribJumps(cityId: string, method: (typeof METHODS)[number], minutes: number): string[] {
    const city = getCityById(cityId);
    const jumps: string[] = [];
    let previous: number | null = null;
    for (let day = 1; day <= 366; day++) {
      const date = new Date(2026, 0, day, 12);
      const { maghrib } = getPrayerDateTimesForCity(city, date, method);
      const sinceNoon = (maghrib.getTime() - Date.UTC(2026, 0, day, 12)) / 60000;
      if (previous !== null && Math.abs(sinceNoon - previous) > minutes) jumps.push(date.toDateString());
      previous = sinceNoon;
    }
    return jumps;
  }

  it('enters and leaves each polar season once instead of flickering', () => {
    for (const id of ['NO5501', 'NO1804', 'NO5603']) {
      expect(maghribJumps(id, 'mwl_hanafi', 60).length, id).toBeLessThanOrEqual(4);
    }
  });

  it('moves the Diyanet Maghrib smoothly from day to day', () => {
    expect(maghribJumps('NO5501', 'diyanet', 40)).toEqual([]);
  });

  it('yields valid, ordered times for every city on every day in both methods', () => {
    const failures: string[] = [];
    for (const city of [...CITIES, ...EXTRA_NORWAY_CITIES]) {
      for (const method of METHODS) {
        for (let day = 1; day <= 365; day++) {
          const dates = getPrayerDateTimesForCity(city, new Date(2026, 0, day, 12), method);
          if (!isOrdered(dates)) failures.push(`${city.id} ${method} day ${day}`);
        }
      }
    }
    expect(failures).toEqual([]);
  }, 120_000);

  it('stays ordered in Tromsø for every Asr school and high-latitude rule', () => {
    const failures: string[] = [];
    for (const method of METHODS) {
      for (const school of ['hanafi', 'shafi'] as const) {
        for (const highLatRule of ['seventh', 'middle', 'angle'] as const) {
          for (let day = 1; day <= 365; day++) {
            const date = new Date(2026, 0, day, 12);
            const dates = getPrayerDateTimesForCity(tromso, date, method, school, { highLatRule });
            if (!isOrdered(dates)) failures.push(`${method} ${school} ${highLatRule} day ${day}`);
          }
        }
      }
    }
    expect(failures).toEqual([]);
  }, 60_000);

  it('follows the Dhuhr and Maghrib bonnetid.no publishes for Tromsø', () => {
    const published = [
      { date: new Date(2026, 5, 21, 12), dhuhr: '12:57', maghrib: '19:35' },
      { date: new Date(2026, 11, 31, 12), dhuhr: '11:53', maghrib: '17:18' },
    ];
    const minutes = (hhmm: string) => Number(hhmm.slice(0, 2)) * 60 + Number(hhmm.slice(3));
    for (const { date, dhuhr, maghrib } of published) {
      const times = getPrayerTimesForCity(tromso, date);
      expect(Math.abs(minutes(times.dhuhr) - minutes(dhuhr))).toBeLessThanOrEqual(1);
      expect(Math.abs(minutes(times.maghrib) - minutes(maghrib))).toBeLessThanOrEqual(1);
    }
  });

  it('uses the nearest latitude with ordered times for Diyanet', () => {
    const times = getPrayerTimesForCity(tromso, new Date(2026, 11, 31, 12), 'diyanet');
    expect(times).toMatchObject({ dhuhr: '11:52' });
  });

  it('ignores the incoherent live times Aladhan returns for the polar night', () => {
    const date = new Date(2026, 11, 31, 12);
    const overrideTimes = {
      fajr: '06:29',
      sunrise: '11:40',
      dhuhr: '11:52',
      asr: '12:27',
      maghrib: '11:54',
      isha: '16:53',
    };
    expect(
      getPrayerTimesForCity(tromso, date, 'diyanet', 'hanafi', { overrideTimes }),
    ).toEqual(getPrayerTimesForCity(tromso, date, 'diyanet'));
  });

  it('keeps a live Isha on the right side of midnight', () => {
    const trondheim = getCityById('NO5001');
    const overrideTimes = {
      fajr: '02:01',
      sunrise: '02:55',
      dhuhr: '13:25',
      asr: '19:37',
      maghrib: '23:45',
      isha: '00:36',
    };
    const date = new Date(2026, 5, 21, 12);
    const dates = getPrayerDateTimesForCity(trondheim, date, 'diyanet', 'hanafi', {
      overrideTimes,
    });
    expect(isOrdered(dates)).toBe(true);
    expect(Math.round((dates.isha.getTime() - dates.maghrib.getTime()) / 60000)).toBe(51);
  });

  it('finds the next prayer at any hour of a polar day', () => {
    for (const method of METHODS) {
      for (const [month, day] of [[5, 21], [11, 31]] as const) {
        for (let hour = 0; hour < 24; hour++) {
          const info = getNextPrayerInfo(tromso, new Date(2026, month, day, hour), method);
          expect(PRAYER_ORDER).toContain(info.nextKey);
          expect(info.remainingMinutes).toBeGreaterThan(0);
          expect(info.remainingMinutes).toBeLessThan(24 * 60);
        }
      }
    }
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
            Sunrise: '07:12 (+03)',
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
      sunrise: '07:12',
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
