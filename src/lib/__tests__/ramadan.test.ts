import { describe, expect, it } from 'vitest';
import { createEmptyDay, createInitialState, formatDateKey } from '../defaults';
import { getHijriDate, type HijriInfo } from '../hijri';
import {
  countTerawihDays,
  formatCountdown,
  getFastingProgressPercent,
  getRamadanCountdown,
  isKadirGecesi,
  isKadirGecesiActive,
  isKadirGecesiEve,
  KADIR_DUASI_ARABIC,
} from '../ramadan';

function hijriDay(day: number, overrides: Partial<HijriInfo> = {}): HijriInfo {
  return {
    day,
    month: 9,
    year: 1448,
    isThreeMonths: true,
    isRamadan: true,
    ...overrides,
  };
}

function findRamadanStart(gregorianYear: number): Date {
  for (let i = 0; i < 400; i += 1) {
    const date = new Date(gregorianYear, 0, 1 + i, 12, 0, 0);
    if (getHijriDate(date).isRamadan) return date;
  }
  throw new Error('Ramadan start not found');
}

describe('ramadan countdown', () => {
  const imsak = new Date(2027, 1, 8, 5, 0, 0);
  const iftar = new Date(2027, 1, 8, 19, 0, 0);
  const tomorrowImsak = new Date(2027, 1, 9, 5, 0, 0);

  it('reports sahur before imsak with the time left until imsak', () => {
    const now = new Date(2027, 1, 8, 4, 30, 0);
    const result = getRamadanCountdown(now, imsak, iftar, tomorrowImsak);
    expect(result.phase).toBe('sahur');
    expect(result.remainingSeconds).toBe(1800);
    expect(result.targetTime).toEqual(imsak);
  });

  it('reports fasting between imsak and iftar with the time left until iftar', () => {
    const atImsak = getRamadanCountdown(imsak, imsak, iftar, tomorrowImsak);
    expect(atImsak.phase).toBe('fasting');
    expect(atImsak.remainingSeconds).toBe(14 * 3600);

    const midday = getRamadanCountdown(new Date(2027, 1, 8, 12, 0, 0), imsak, iftar, tomorrowImsak);
    expect(midday.phase).toBe('fasting');
    expect(midday.remainingSeconds).toBe(7 * 3600);
    expect(midday.targetTime).toEqual(iftar);
  });

  it('reports after_iftar from iftar until tomorrow imsak', () => {
    const atIftar = getRamadanCountdown(iftar, imsak, iftar, tomorrowImsak);
    expect(atIftar.phase).toBe('after_iftar');
    expect(atIftar.remainingSeconds).toBe(10 * 3600);
    expect(atIftar.targetTime).toEqual(tomorrowImsak);

    const lateNight = getRamadanCountdown(
      new Date(2027, 1, 8, 21, 0, 0),
      imsak,
      iftar,
      tomorrowImsak,
    );
    expect(lateNight.phase).toBe('after_iftar');
    expect(lateNight.remainingSeconds).toBe(8 * 3600);
  });

  it('rounds partial seconds up and never returns negative values', () => {
    const now = new Date(imsak.getTime() - 500);
    expect(getRamadanCountdown(now, imsak, iftar, tomorrowImsak).remainingSeconds).toBe(1);
    const past = new Date(tomorrowImsak.getTime() + 60_000);
    expect(
      getRamadanCountdown(past, imsak, iftar, tomorrowImsak).remainingSeconds,
    ).toBe(0);
  });

  it('formats countdown as HH:MM:SS', () => {
    expect(formatCountdown(0)).toBe('00:00:00');
    expect(formatCountdown(9)).toBe('00:00:09');
    expect(formatCountdown(3661)).toBe('01:01:01');
    expect(formatCountdown(90061)).toBe('25:01:01');
    expect(formatCountdown(-5)).toBe('00:00:00');
    expect(formatCountdown(Number.NaN)).toBe('00:00:00');
  });

  it('computes fasting progress percent clamped between 0 and 100', () => {
    expect(getFastingProgressPercent(new Date(2027, 1, 8, 4, 0, 0), imsak, iftar)).toBe(0);
    expect(getFastingProgressPercent(new Date(2027, 1, 8, 12, 0, 0), imsak, iftar)).toBe(50);
    expect(getFastingProgressPercent(new Date(2027, 1, 8, 20, 0, 0), imsak, iftar)).toBe(100);
    expect(getFastingProgressPercent(imsak, iftar, imsak)).toBe(0);
  });
});

describe('Kadir Gecesi window', () => {
  it('recognizes 27 Ramadan and its eve (26 Ramadan)', () => {
    expect(isKadirGecesi(hijriDay(27))).toBe(true);
    expect(isKadirGecesi(hijriDay(26))).toBe(false);
    expect(isKadirGecesi(hijriDay(27, { isRamadan: false, month: 10 }))).toBe(false);

    expect(isKadirGecesiEve(hijriDay(26))).toBe(true);
    expect(isKadirGecesiEve(hijriDay(27))).toBe(false);
    expect(isKadirGecesiEve(hijriDay(26, { isRamadan: false, month: 8 }))).toBe(false);
  });

  it('is active from the 26th evening maghrib through the whole 27th day', () => {
    const maghrib = new Date(2027, 1, 8, 19, 0, 0);
    const before = new Date(2027, 1, 8, 18, 59, 0);
    const after = new Date(2027, 1, 8, 19, 0, 0);

    expect(isKadirGecesiActive(hijriDay(26), before, maghrib)).toBe(false);
    expect(isKadirGecesiActive(hijriDay(26), after, maghrib)).toBe(true);
    expect(isKadirGecesiActive(hijriDay(27), before, maghrib)).toBe(true);
    expect(isKadirGecesiActive(hijriDay(25), after, maghrib)).toBe(false);
  });

  it('exposes the Arabic Kadir dua text', () => {
    expect(KADIR_DUASI_ARABIC).toContain('اللَّهُمَّ');
    expect(KADIR_DUASI_ARABIC).toContain('فَاعْفُ عَنِّي');
  });
});

describe('terawih counting', () => {
  it('counts only marked Ramadan days in the given Hijri year', () => {
    const start = findRamadanStart(2027);
    const startHijri = getHijriDate(start);
    const dayKey = (offset: number) =>
      formatDateKey(
        new Date(start.getFullYear(), start.getMonth(), start.getDate() + offset, 12),
      );

    const state = createInitialState();
    const d0 = createEmptyDay(dayKey(0));
    d0.terawihDone = true;
    const d1 = createEmptyDay(dayKey(1));
    d1.terawihDone = true;
    const d2 = createEmptyDay(dayKey(2)); // not marked
    const beforeRamadan = createEmptyDay(dayKey(-1));
    beforeRamadan.terawihDone = true;

    // A marked Ramadan day in the following Hijri year should not be counted.
    const nextYearStart = findRamadanStart(2028);
    const nextYearKey = formatDateKey(nextYearStart);
    const nextYearDay = createEmptyDay(nextYearKey);
    nextYearDay.terawihDone = true;

    state.days = {
      [d0.date]: d0,
      [d1.date]: d1,
      [d2.date]: d2,
      [beforeRamadan.date]: beforeRamadan,
      [nextYearKey]: nextYearDay,
    };

    expect(countTerawihDays(state, startHijri.year, 0)).toBe(2);
    // +1 offset shifts the day before Ramadan into Ramadan day 1.
    expect(countTerawihDays(state, startHijri.year, 1)).toBe(3);
    // -1 offset shifts the first Ramadan day back to Sha'ban; day 2 remains.
    expect(countTerawihDays(state, startHijri.year, -1)).toBe(1);
    expect(countTerawihDays(createInitialState(), startHijri.year, 0)).toBe(0);
  });
});
