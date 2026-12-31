import { describe, expect, it } from 'vitest';
import { createEmptyDay, createInitialState, formatDateKey } from '../defaults';
import {
  buildHeatmap,
  calculateDayXp,
  calculateStreak,
  calculateTotalXp,
  getBadges,
  getLevelInfo,
  getThreeMonthsSummary,
  getWeeklyQuests,
} from '../gamification';

describe('gamification engine', () => {
  it('calculates daily XP across prayers, tesbihat, vird, and habits', () => {
    const state = createInitialState();
    const day = createEmptyDay('2026-12-20');
    day.prayers.fajr = 'on_time'; // 20
    day.prayers.dhuhr = 'on_time'; // 20
    day.tesbihat = { subhanallah: 33, alhamdulillah: 33, allahuakbar: 33 }; // 20
    day.virdProgress['quran-pages'] = 2; // 20
    day.habitsDone = ['parents', 'charity']; // 20

    expect(calculateDayXp(day, state)).toBe(100);
  });

  it('awards +15 XP for terawih on a Ramadan night', () => {
    const state = createInitialState();
    const day = createEmptyDay('2027-02-08');
    expect(calculateDayXp(day, state)).toBe(0);
    day.terawihDone = true;
    expect(calculateDayXp(day, state)).toBe(15);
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
    expect(quests).toHaveLength(4);
  });

  it('awards XP and badges for Üç Aylar quests, 90-day chart, Qada prayed, and Büyük Tesbihat', () => {
    const state = createInitialState();
    const day = createEmptyDay('2026-12-20');
    day.customZikirCounts['istighfar'] = 100; // 20 + 5 = 25
    day.customZikirCounts['recep-2'] = 50; // 10
    day.tesbihatSessionsDone = ['fajr']; // 30
    day.qadaPrayed = 5; // 75
    state.days['2026-12-20'] = day;

    state.threeMonthsLog = {};
    for (let i = 1; i <= 10; i++) {
      state.threeMonthsLog[`1448-recep-1-${i}`] = true; // 10 * 15 = 150
    }

    expect(calculateDayXp(day, state)).toBe(140);
    expect(calculateTotalXp(state)).toBe(290);

    const badges = getBadges(state, new Date(2026, 11, 20));
    expect(badges.find((b) => b.id === 'three-months-10')?.unlocked).toBe(true);
    expect(badges.find((b) => b.id === 'qada-keeper')?.unlocked).toBe(true);
  });

  it('computes 90-day/30-day Üç Aylar summary and guards getLevelInfo against Infinity', () => {
    const state = createInitialState();
    const d1 = createEmptyDay('2026-12-20');
    d1.customZikirCounts = { istighfar: 100, tevhid: 100, ihlas: 50, 'af-duasi': 100 };
    d1.qadaPrayed = 3;
    state.days['2026-12-20'] = d1;
    state.qada = { fajr: 2, dhuhr: 0, asr: 0, maghrib: 0, isha: 0, witr: 0 };

    const summary = getThreeMonthsSummary(state);
    expect(summary.items.find((i) => i.id === 'istighfar')?.daysDone).toBe(1);
    expect(summary.items.find((i) => i.id === 'ihlas')?.daysDone).toBe(0);
    expect(summary.items.find((i) => i.id === 'af-duasi')?.targetDays).toBe(30);
    expect(summary.qadaPrayed).toBe(3);
    expect(summary.qadaRemaining).toBe(2);

    // Security regression: Infinity must never hang getLevelInfo
    expect(getLevelInfo(Number.POSITIVE_INFINITY).level).toBe(1);
  });

  it('keeps weekly quest XP after the week ends', () => {
    const state = createInitialState();
    for (let d = 21; d <= 27; d += 1) {
      const key = `2026-12-${d}`;
      const day = createEmptyDay(key);
      day.prayers = {
        fajr: 'on_time',
        dhuhr: 'on_time',
        asr: 'on_time',
        maghrib: 'on_time',
        isha: 'on_time',
      };
      day.tesbihat = { subhanallah: 33, alhamdulillah: 33, allahuakbar: 33 };
      day.habitsDone = ['parents'];
      state.days[key] = day;
    }
    const earned = getWeeklyQuests(state, new Date(2026, 11, 27))
      .filter((q) => q.completed)
      .reduce((sum, q) => sum + q.xp, 0);
    const daysXp = Object.values(state.days).reduce((sum, d) => sum + calculateDayXp(d, state), 0);

    expect(earned).toBeGreaterThan(0);
    // Another active week must add to the total, never replace the first week's quests.
    state.days['2025-01-01'] = createEmptyDay('2025-01-01');
    expect(calculateTotalXp(state)).toBe(daysXp + earned);
  });
});
