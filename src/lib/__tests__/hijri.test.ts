import { describe, expect, it } from 'vitest';
import { clampHijriOffset, formatHijriDate, getHijriDate } from '../hijri';

describe('hijri calendar & Ramadan/Three-Months detection', () => {
  it('detects Ramadan accurately (e.g., March 1, 2026 = Ramadan 1447)', () => {
    const info = getHijriDate(new Date(2026, 2, 1));
    expect(info.month).toBe(9);
    expect(info.isRamadan).toBe(true);
    expect(info.isThreeMonths).toBe(true);
    expect(formatHijriDate(info, 'tr')).toContain('Ramazan');
  });

  it('detects Rajab (Three Months, not Ramadan) on Dec 20, 2026', () => {
    const info = getHijriDate(new Date(2026, 11, 20));
    expect(info.month).toBe(7);
    expect(info.isThreeMonths).toBe(true);
    expect(info.isRamadan).toBe(false);
    expect(formatHijriDate(info, 'tr')).toContain('Receb');
  });

  it('detects non-Three-Months dates accurately (e.g., June 1, 2026 = Dhu al-Hijjah)', () => {
    const info = getHijriDate(new Date(2026, 5, 1));
    expect(info.isThreeMonths).toBe(false);
    expect(info.isRamadan).toBe(false);
  });

  it('shifts the Hijri date by ±1 day when an offset is set', () => {
    const march1 = new Date(2026, 2, 1);
    const standard = getHijriDate(march1, 0);
    const minus = getHijriDate(march1, -1);
    const plus = getHijriDate(march1, 1);

    expect(standard.month).toBe(9);
    expect(minus.day).toBe(standard.day - 1);
    expect(plus.day).toBe(standard.day + 1);
    expect(minus.day).not.toBe(standard.day);
    expect(plus.day).not.toBe(standard.day);
  });

  it('clamps Hijri offset values to -1, 0, or 1', () => {
    expect(clampHijriOffset(-5)).toBe(-1);
    expect(clampHijriOffset(0)).toBe(0);
    expect(clampHijriOffset(9)).toBe(1);
    expect(clampHijriOffset(undefined)).toBe(0);
    expect(clampHijriOffset('2')).toBe(0);
  });
});
