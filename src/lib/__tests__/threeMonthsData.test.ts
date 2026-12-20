import { describe, expect, it } from 'vitest';
import type { HijriInfo } from '../hijri';
import {
  buildThreeMonthsLogKey,
  countThreeMonthsCompleted,
  getActiveThreeMonthsSlot,
  getPeriodsByMonth,
  THREE_MONTHS_PERIODS,
} from '../threeMonthsData';

function makeHijri(month: number, day: number, year = 1448): HijriInfo {
  return {
    day,
    month,
    year,
    isThreeMonths: month === 7 || month === 8 || month === 9,
    isRamadan: month === 9,
  };
}

describe('THREE_MONTHS_PERIODS (PDF Page 2)', () => {
  it('defines all 9 ten-day periods across Recep, Şaban, and Ramazan', () => {
    expect(THREE_MONTHS_PERIODS).toHaveLength(9);
    expect(getPeriodsByMonth(7)).toHaveLength(3);
    expect(getPeriodsByMonth(8)).toHaveLength(3);
    expect(getPeriodsByMonth(9)).toHaveLength(3);

    for (const p of THREE_MONTHS_PERIODS) {
      expect(p.transliteration.length).toBeGreaterThan(5);
      expect(p.arabic.length).toBeGreaterThan(5);
      expect(p.target).toBe(100);
      expect(p.meaning.tr.length).toBeGreaterThan(10);
      expect(p.meaning.nb.length).toBeGreaterThan(10);
      expect(p.meaning.ar.length).toBeGreaterThan(5);
    }
  });

  it('maps boundary Hijri days to the exact period and dayInPeriod', () => {
    const r1 = getActiveThreeMonthsSlot(makeHijri(7, 1));
    expect(r1?.period.id).toBe('recep-1');
    expect(r1?.dayInPeriod).toBe(1);
    expect(r1?.logKey).toBe('1448-recep-1-1');

    const r10 = getActiveThreeMonthsSlot(makeHijri(7, 10));
    expect(r10?.period.id).toBe('recep-1');
    expect(r10?.dayInPeriod).toBe(10);

    const r11 = getActiveThreeMonthsSlot(makeHijri(7, 11));
    expect(r11?.period.id).toBe('recep-2');
    expect(r11?.period.transliteration).toBe("Sübhânallâhi'l-Ehadi's-Samed");
    expect(r11?.dayInPeriod).toBe(1);

    const r21 = getActiveThreeMonthsSlot(makeHijri(7, 21));
    expect(r21?.period.id).toBe('recep-3');
    expect(r21?.dayInPeriod).toBe(1);

    const s15 = getActiveThreeMonthsSlot(makeHijri(8, 15));
    expect(s15?.period.id).toBe('saban-2');
    expect(s15?.period.transliteration).toBe('Yâ Rezzâk celle şânühû');
    expect(s15?.dayInPeriod).toBe(5);

    const ram29 = getActiveThreeMonthsSlot(makeHijri(9, 29));
    expect(ram29?.period.id).toBe('ramazan-3');
    expect(ram29?.period.transliteration).toBe("Yâ Atîka'r-Rikâb");
    expect(ram29?.dayInPeriod).toBe(9);

    expect(getActiveThreeMonthsSlot(makeHijri(10, 1))).toBeNull();
    expect(getActiveThreeMonthsSlot(makeHijri(6, 30))).toBeNull();
  });

  it('counts completed days scoped to the Hijri year', () => {
    const log = {
      [buildThreeMonthsLogKey(1448, 'recep-1', 1)]: true,
      [buildThreeMonthsLogKey(1448, 'recep-2', 1)]: true,
      [buildThreeMonthsLogKey(1448, 'recep-2', 2)]: false,
      [buildThreeMonthsLogKey(1447, 'recep-1', 1)]: true,
    };
    expect(countThreeMonthsCompleted(log, 1448)).toBe(2);
    expect(countThreeMonthsCompleted(log, 1447)).toBe(1);
    expect(countThreeMonthsCompleted(undefined, 1448)).toBe(0);
  });
});
