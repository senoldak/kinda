import { describe, expect, it } from 'vitest';
import { ASMA_UL_HUSNA, DAILY_DUAS, MORNING_EVENING_DUAS } from '../duaLibrary';

describe('duaLibrary', () => {
  it('provides non-empty dua and asma collections', () => {
    expect(DAILY_DUAS.length).toBeGreaterThan(0);
    expect(MORNING_EVENING_DUAS.length).toBeGreaterThan(0);
    expect(ASMA_UL_HUSNA.length).toBeGreaterThan(0);
  });
});
