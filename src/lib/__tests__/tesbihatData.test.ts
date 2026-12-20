import { describe, expect, it } from 'vitest';
import { BUYUK_TESBIHAT } from '../tesbihatData';
import type { PrayerKey } from '../types';

const PRAYER_KEYS: PrayerKey[] = ['fajr', 'dhuhr', 'asr', 'maghrib', 'isha'];

describe('BUYUK_TESBIHAT integrity across all 5 prayers', () => {
  it('has interactive 33x Sübhânallâh, Elhamdülillâh, Allâhu Ekber, and Lâ ilâhe illallâh in every prayer', () => {
    for (const key of PRAYER_KEYS) {
      const steps = BUYUK_TESBIHAT[key].steps;
      expect(steps.length).toBeGreaterThan(20);

      const repeats33 = steps.filter((s) => s.repeat === 33);
      expect(repeats33.length).toBe(4);
      expect(repeats33.map((s) => s.turkish)).toEqual([
        'Sübhânallâh',
        'Elhamdülillâh',
        'Allâhu Ekber',
        'Lâ ilâhe illallâh',
      ]);
    }
  });

  it('includes the 10x Lâ ilâhe illallâhu’l-Meliku’l-Hakku’l-Mubîn counter in Fajr', () => {
    const fajr10 = BUYUK_TESBIHAT.fajr.steps.find((s) => s.repeat === 10);
    expect(fajr10).toBeDefined();
    expect(fajr10?.turkish).toContain('Meliku’l-Hakku’l-Mubîn');
  });

  it('has zero leftover raw repeat brackets or "defa" text in any step', () => {
    for (const key of PRAYER_KEYS) {
      for (const step of BUYUK_TESBIHAT[key].steps) {
        expect(step.arabic.trim().length).toBeGreaterThan(0);
        const hasContent =
          step.turkish.trim().length > 0 || (step.lines?.length ?? 0) > 0;
        expect(hasContent).toBe(true);
        expect(step.turkish).not.toMatch(/\[|\]/);
        expect(step.meaning ?? '').not.toMatch(/\b\d+\s*defa\b/i);
      }
    }
  });
});
