import { describe, expect, it } from 'vitest';
import { getDailyQuests } from '../dailyQuests';
import { getHijriDate } from '../hijri';

const idsOn = (date: Date) => getDailyQuests(getHijriDate(date), 'tr').map((q) => q.id);

describe('getDailyQuests', () => {
  it('offers the period dhikr only in the three months and the pardon dua only in Ramadan', () => {
    expect(idsOn(new Date(2026, 8, 1, 12))).toEqual(['istighfar', 'tevhid', 'ihlas']);
    expect(idsOn(new Date(2026, 11, 31, 12))).toEqual(['recep-3', 'istighfar', 'tevhid', 'ihlas']);
    expect(idsOn(new Date(2027, 1, 12, 12))).toEqual([
      'ramazan-1',
      'istighfar',
      'tevhid',
      'ihlas',
      'af-duasi',
    ]);
  });
});
