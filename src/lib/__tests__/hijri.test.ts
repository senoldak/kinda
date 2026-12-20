import { describe, expect, it } from 'vitest';
import { formatHijriDate, getHijriDate } from '../hijri';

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
});
