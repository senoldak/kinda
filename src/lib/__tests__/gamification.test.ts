import { describe, expect, it } from 'vitest';
import { createEmptyDay, createInitialState, formatDateKey } from '../defaults';
import {
  buildHeatmap,
  calculateDayXp,
  calculateStreak,
  getBadges,
  getLevelInfo,
  getWeeklyQuests,
} from '../gamification';

describe('gamification engine', () => {
  it('calculates daily XP across prayers, tesbihat, vird, and habits', () => {
    const state = createInitialState();
    const day = createEmptyDay('2026-12-20');
    day.prayers.fajr = 'congregation'; // 30
    day.prayers.dhuhr = 'on_time'; // 20
    day.prayers.asr = 'qada'; // 12
    day.tesbihat = { subhanallah: 33, alhamdulillah: 33, allahuakbar: 33 }; // 20
    day.virdProgress['quran-pages'] = 2; // 20
    day.habitsDone = ['parents', 'charity']; // 20

    expect(calculateDayXp(day, state)).toBe(122);
  });

  it('levels up progressively according to XP curve', () => {
    expect(getLevelInfo(0).level).toBe(1);
    expect(getLevelInfo(150).level).toBe(2);
    expect(getLevelInfo(450).level).toBe(3); // 150 + 300
  });

  it('computes streak without breaking when today is still empty', () => {
    const state = createInitialState();
    const today = new Date(2026, 11, 20);
    const y1 = formatDateKey(new Date(2026, 11, 19));
    const y2 = formatDateKey(new Date(2026, 11, 18));

    const d1 = createEmptyDay(y1);
    d1.prayers.fajr = 'on_time';
    const d2 = createEmptyDay(y2);
    d2.prayers.dhuhr = 'on_time';

    state.days[y1] = d1;
    state.days[y2] = d2;

    expect(calculateStreak(state, today)).toBe(2);
  });

  it('unlocks first 5/5 badge when all 5 prayers are completed in a day', () => {
    const state = createInitialState();
    const day = createEmptyDay('2026-12-20');
    day.prayers = {
      fajr: 'on_time',
      dhuhr: 'on_time',
      asr: 'on_time',
      maghrib: 'on_time',
      isha: 'on_time',
    };
    state.days['2026-12-20'] = day;

    const badges = getBadges(state, new Date(2026, 11, 20));
    const firstFull = badges.find((b) => b.id === 'first-full-day');
    expect(firstFull?.unlocked).toBe(true);
  });

  it('builds an 84-day (12-week) heatmap and computes weekly quests', () => {
    const state = createInitialState();
    const today = new Date(2026, 11, 20);
    const cells = buildHeatmap(state, today);
    expect(cells).toHaveLength(84);

    const quests = getWeeklyQuests(state, today);
    expect(quests).toHaveLength(3);
  });
});
