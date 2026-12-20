import { describe, expect, it } from 'vitest';
import {
  advanceHatimPages,
  completeAndResetHatim,
  createInitialHatim,
  estimateCompletion,
  getHatimProgress,
  getJuzForPage,
  toggleJuz,
  TOTAL_JUZ,
  TOTAL_PAGES,
} from '../hatim';

describe('hatim utilities', () => {
  it('maps pages to correct juz numbers', () => {
    expect(getJuzForPage(1)).toBe(1);
    expect(getJuzForPage(21)).toBe(1);
    expect(getJuzForPage(22)).toBe(2);
    expect(getJuzForPage(582)).toBe(30);
    expect(getJuzForPage(TOTAL_PAGES)).toBe(30);
  });

  it('advances pages and syncs completed juz', () => {
    const start = createInitialHatim('2026-12-20');
    const after21 = advanceHatimPages(start, 21);
    expect(after21.currentPage).toBe(21);
    expect(after21.completedJuz).toEqual([1]);

    const afterBack = advanceHatimPages(after21, -5);
    expect(afterBack.currentPage).toBe(16);
    expect(afterBack.completedJuz).toEqual([]);

    const capped = advanceHatimPages(start, 999);
    expect(capped.currentPage).toBe(TOTAL_PAGES);
    expect(capped.completedJuz.length).toBe(TOTAL_JUZ);
  });

  it('toggles juz completion and updates currentPage', () => {
    const start = createInitialHatim();
    const j1 = toggleJuz(start, 1);
    expect(j1.completedJuz).toEqual([1]);
    expect(j1.currentPage).toBe(21);

    const undone = toggleJuz(j1, 1);
    expect(undone.completedJuz).toEqual([]);
    expect(undone.currentPage).toBe(0);
  });

  it('estimates completion date accurately', () => {
    const eta = estimateCompletion(200, 10, new Date(2026, 11, 20));
    expect(eta).toEqual({
      daysLeft: 20,
      estimatedDateKey: '2027-01-09',
    });
    expect(estimateCompletion(0, 10)).toBeNull();
    expect(estimateCompletion(100, 0)).toBeNull();
  });

  it('computes progress and resets on completion', () => {
    const h = advanceHatimPages(createInitialHatim(), TOTAL_PAGES);
    const p = getHatimProgress(h);
    expect(p.percent).toBe(100);
    expect(p.isComplete).toBe(true);
    expect(p.remainingPages).toBe(0);

    const next = completeAndResetHatim(h, '2026-12-20');
    expect(next.currentPage).toBe(0);
    expect(next.completedJuz).toEqual([]);
    expect(next.completedCount).toBe(1);
    expect(next.startedAt).toBe('2026-12-20');
  });

  it('guards against tiny fractional paces overflowing Date and caps completedCount', () => {
    expect(estimateCompletion(604, 1e-10, new Date(2026, 11, 20))).toBeNull();
    expect(estimateCompletion(604, 0.0001, new Date(2026, 11, 20))).toBeNull();
    expect(estimateCompletion(604, Number.NaN)).toBeNull();

    const maxed = completeAndResetHatim(
      { currentPage: TOTAL_PAGES, completedJuz: [], completedCount: 10_000 },
      '2026-12-20',
    );
    expect(maxed.completedCount).toBe(10_000);
  });
});
