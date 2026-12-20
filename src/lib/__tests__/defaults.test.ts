import { describe, expect, it } from 'vitest';
import { createEmptyDay, getMissedPrayers } from '../defaults';

describe('getMissedPrayers', () => {
  it('returns all five prayers for an untouched day and respects marked ones', () => {
    expect(getMissedPrayers(undefined)).toEqual([]);

    const day = createEmptyDay('2026-12-19');
    expect(getMissedPrayers(day)).toEqual(['fajr', 'dhuhr', 'asr', 'maghrib', 'isha']);

    day.prayers.fajr = 'on_time';
    expect(getMissedPrayers(day)).toEqual(['dhuhr', 'asr', 'maghrib', 'isha']);
  });

  it('excludes prayers already added to the qada ledger', () => {
    const day = createEmptyDay('2026-12-19');
    day.qadaAdded = ['dhuhr', 'isha'];
    expect(getMissedPrayers(day)).toEqual(['fajr', 'asr', 'maghrib']);
  });
});
