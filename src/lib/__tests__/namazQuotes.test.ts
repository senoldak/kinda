import { describe, expect, it } from 'vitest';
import {
  getDailyNamazQuote,
  getDailyNamazQuoteIndex,
  NAMAZ_QUOTES,
} from '../namazQuotes';

describe('namazQuotes', () => {
  it('contains 30 unique, well-formed quotes hosted on herkul.org', () => {
    expect(NAMAZ_QUOTES).toHaveLength(30);

    const ids = new Set<string>();
    const texts = new Set<string>();

    for (const q of NAMAZ_QUOTES) {
      expect(q.id.trim().length).toBeGreaterThan(0);
      expect(ids.has(q.id)).toBe(false);
      ids.add(q.id);

      expect(q.text.trim().length).toBeGreaterThan(30);
      expect(texts.has(q.text)).toBe(false);
      texts.add(q.text);

      expect(['Bamteli', 'Herkül']).toContain(q.source);
      expect(q.title.trim().length).toBeGreaterThan(0);
      expect(q.url.startsWith('https://herkul.org/')).toBe(true);
    }
  });

  it('cycles through all 30 quotes over 30 consecutive days without repeating', () => {
    const seen = new Set<number>();
    const start = new Date(2026, 0, 1);

    for (let i = 0; i < 30; i += 1) {
      const d = new Date(start.getFullYear(), start.getMonth(), start.getDate() + i);
      const idx = getDailyNamazQuoteIndex(d);
      expect(idx).toBeGreaterThanOrEqual(0);
      expect(idx).toBeLessThan(30);
      seen.add(idx);
      expect(getDailyNamazQuote(d)).toBe(NAMAZ_QUOTES[idx]);
    }

    expect(seen.size).toBe(30);
  });
});
