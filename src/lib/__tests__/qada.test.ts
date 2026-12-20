import { describe, expect, it } from 'vitest';
import { createEmptyDay, createInitialState } from '../defaults';
import {
  applyBulkQada,
  createEmptyQada,
  getQadaStats,
  normalizeQada,
  recordQadaPaid,
} from '../qada';

describe('qada ledger helpers', () => {
  it('bulk add affects only the five daily prayers and never witr', () => {
    const current = { fajr: 1, dhuhr: 0, asr: 2, maghrib: 0, isha: 3, witr: 4 };
    const result = applyBulkQada(current, 7, 'add');

    expect(result.qada).toEqual({
      fajr: 8,
      dhuhr: 7,
      asr: 9,
      maghrib: 7,
      isha: 10,
      witr: 4,
    });
    expect(result.paid).toEqual({});
    expect(result.paidTotal).toBe(0);
    expect(current).toEqual({ fajr: 1, dhuhr: 0, asr: 2, maghrib: 0, isha: 3, witr: 4 });
  });

  it('bulk remove clamps at zero and reports actual paid counts', () => {
    const current = { fajr: 2, dhuhr: 0, asr: 10, maghrib: 1, isha: 3, witr: 5 };
    const result = applyBulkQada(current, 4, 'remove');

    expect(result.qada).toEqual({
      fajr: 0,
      dhuhr: 0,
      asr: 6,
      maghrib: 0,
      isha: 0,
      witr: 5,
    });
    expect(result.paid).toEqual({ fajr: 2, asr: 4, maghrib: 1, isha: 3 });
    expect(result.paidTotal).toBe(10);
  });

  it('bulk remove is a no-op when nothing is owed or the amount is invalid', () => {
    const empty = createEmptyQada();
    const nothing = applyBulkQada(empty, 7, 'remove');
    expect(nothing.qada).toEqual(empty);
    expect(nothing.paidTotal).toBe(0);

    const invalid = applyBulkQada({ fajr: 3 }, -5, 'add');
    expect(invalid.qada.fajr).toBe(3);
    expect(invalid.paidTotal).toBe(0);
  });

  it('normalizes missing or malformed qada values safely', () => {
    const normalized = normalizeQada({
      fajr: 2.9,
      isha: -3,
      witr: Number.NaN,
    });
    expect(normalized).toEqual({
      fajr: 2,
      dhuhr: 0,
      asr: 0,
      maghrib: 0,
      isha: 0,
      witr: 0,
    });
  });

  it('records paid prayers per prayer while keeping the legacy total in sync', () => {
    const base = createEmptyDay('2026-12-20');
    const once = recordQadaPaid(base, 'fajr', 2);
    expect(base.qadaPrayed).toBeUndefined();
    expect(base.qadaPrayedByPrayer).toBeUndefined();
    expect(once.qadaPrayed).toBe(2);
    expect(once.qadaPrayedByPrayer).toEqual({ fajr: 2 });

    const twice = recordQadaPaid(once, 'fajr', 1);
    expect(twice.qadaPrayed).toBe(3);
    expect(twice.qadaPrayedByPrayer).toEqual({ fajr: 3 });

    const witr = recordQadaPaid(twice, 'witr', 1);
    expect(witr.qadaPrayed).toBe(4);
    expect(witr.qadaPrayedByPrayer).toEqual({ fajr: 3, witr: 1 });

    expect(recordQadaPaid(witr, 'isha', 0)).toBe(witr);
  });

  it('aggregates per-prayer progress and newest-first history', () => {
    const state = createInitialState();
    state.days = {
      '2026-12-17': createEmptyDay('2026-12-17'),
      '2026-12-18': {
        ...createEmptyDay('2026-12-18'),
        qadaPrayed: 2,
        qadaPrayedByPrayer: { fajr: 1, isha: 1 },
      },
      '2026-12-19': {
        ...createEmptyDay('2026-12-19'),
        qadaPrayed: 3,
      },
      '2026-12-20': {
        ...createEmptyDay('2026-12-20'),
        qadaPrayed: 1,
        qadaPrayedByPrayer: { witr: 1 },
      },
    };

    const stats = getQadaStats(state);
    expect(stats.paidByPrayer).toEqual({
      fajr: 1,
      dhuhr: 0,
      asr: 0,
      maghrib: 0,
      isha: 1,
      witr: 1,
    });
    expect(stats.paidTotal).toBe(6);
    expect(stats.history.map((h) => h.date)).toEqual([
      '2026-12-20',
      '2026-12-19',
      '2026-12-18',
    ]);
    expect(stats.history[0]).toMatchObject({
      total: 1,
      byPrayer: { witr: 1 },
      legacyOnly: false,
    });
    expect(stats.history[1]).toMatchObject({
      total: 3,
      byPrayer: {},
      legacyOnly: true,
    });
    expect(stats.history[2]).toMatchObject({
      total: 2,
      byPrayer: { fajr: 1, isha: 1 },
      legacyOnly: false,
    });
  });
});
