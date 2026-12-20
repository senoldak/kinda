import { describe, expect, it } from 'vitest';
import { ASMA_UL_HUSNA, DAILY_DUAS, getDailyDua, MORNING_EVENING_DUAS } from '../duaLibrary';

describe('duaLibrary', () => {
  it('provides non-empty dua and asma collections', () => {
    expect(DAILY_DUAS.length).toBeGreaterThan(0);
    expect(MORNING_EVENING_DUAS.length).toBeGreaterThan(0);
    expect(ASMA_UL_HUSNA.length).toBeGreaterThan(0);
  });

  it('returns deterministic daily dua for the same date', () => {
    const d1 = new Date(2026, 11, 20);
    expect(getDailyDua(d1).id).toBe(getDailyDua(d1).id);
  });
});
