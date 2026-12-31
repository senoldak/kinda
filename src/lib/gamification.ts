import { createEmptyDay, formatDateKey, PRAYERS } from './defaults';
import { STRINGS } from './i18n';
import type {
  BadgeId,
  BadgeInfo,
  DayRecord,
  HeatmapCell,
  VirdlyState,
  LangKey,
  LevelInfo,
  WeeklyQuest,
} from './types';

export function getLevelTitle(level: number, lang: LangKey = 'tr'): string {
  const list = STRINGS[lang].gamification.levels;
  return list[Math.min(Math.max(0, level - 1), list.length - 1)] ?? list[list.length - 1]!;
}

export function getDayRecord(state: VirdlyState, dateKey: string): DayRecord {
  return state.days[dateKey] ?? createEmptyDay(dateKey);
}

export function isTesbihatComplete(day: DayRecord): boolean {
  return (
    (day.tesbihat.subhanallah >= 33 &&
      day.tesbihat.alhamdulillah >= 33 &&
      day.tesbihat.allahuakbar >= 33) ||
    (day.tesbihatSessionsDone?.length ?? 0) > 0
  );
}

export function countCompletedPrayers(day: DayRecord): number {
  return PRAYERS.filter((p) => day.prayers[p.key] !== 'none').length;
}

export function calculateDayXp(day: DayRecord, state: VirdlyState): number {
  let xp = 0;

  for (const prayer of PRAYERS) {
    // Any marked prayer counts as done (covers legacy stored statuses too).
    if (day.prayers[prayer.key] !== 'none') xp += 20;
  }

  if (
    day.tesbihat.subhanallah >= 33 &&
    day.tesbihat.alhamdulillah >= 33 &&
    day.tesbihat.allahuakbar >= 33
  ) {
    xp += 20;
  } else {
    const zikirSum =
      Math.min(day.tesbihat.subhanallah, 33) +
      Math.min(day.tesbihat.alhamdulillah, 33) +
      Math.min(day.tesbihat.allahuakbar, 33);
    xp += Math.floor(zikirSum / 11);
  }

  // Büyük Tesbihat sessions completed today (Sabah/Öğle/İkindi/Akşam/Yatsı)
  xp += (day.tesbihatSessionsDone?.length ?? 0) * 30;

  // Daily Üç Aylar quests + custom counters
  for (const [id, rawCount] of Object.entries(day.customZikirCounts)) {
    if (!rawCount || rawCount <= 0) continue;
    const customDef = state.customZikirs.find((z) => z.id === id);
    const target = customDef?.target ?? 100;
    const capped = Math.min(rawCount, target);
    xp += Math.floor(capped / 10) * 2;
    if (rawCount >= target) {
      xp += 5;
    }
  }

  for (const goal of state.virdGoals) {
    const progress = day.virdProgress[goal.id] ?? 0;
    if (progress >= goal.target && goal.target > 0) {
      xp += 20;
    } else if (progress > 0) {
      xp += 5;
    }
  }

  xp += day.habitsDone.length * 10;

  // Teravih prayed on a Ramadan night
  if (day.terawihDone) {
    xp += 15;
  }

  // Qada prayers prayed today (clamped to finite non-negative integer)
  const safeQada =
    typeof day.qadaPrayed === 'number' && Number.isFinite(day.qadaPrayed)
      ? Math.max(0, Math.min(1000, Math.floor(day.qadaPrayed)))
      : 0;
  xp += safeQada * 15;

  return Number.isFinite(xp) ? Math.max(0, Math.min(100000, xp)) : 0;
}

export function calculateTotalXp(state: VirdlyState): number {
  const daysXp = Object.values(state.days).reduce(
    (sum, day) => sum + calculateDayXp(day, state),
    0,
  );
  // Quests earned in past weeks stay earned: count every week that has a record.
  const weeks = new Map<number, Date>();
  for (const dateKey of Object.keys(state.days)) {
    const [y, m, d] = dateKey.split('-').map(Number);
    const date = new Date(y!, m! - 1, d!);
    weeks.set(getIsoWeekIndex(date), date);
  }
  let questsXp = 0;
  for (const date of weeks.values()) {
    for (const q of getWeeklyQuests(state, date)) if (q.completed) questsXp += q.xp;
  }
  const threeMonthsXp = Object.values(state.threeMonthsLog ?? {}).filter(Boolean).length * 15;
  const total = daysXp + questsXp + threeMonthsXp;
  return Number.isFinite(total) ? Math.max(0, Math.min(10_000_000, total)) : 0;
}

export function getLevelInfo(totalXp: number): LevelInfo {
  // Progressive curve: level L requires 150 * L XP for the next step
  let level = 1;
  let remaining = Number.isFinite(totalXp) ? Math.max(0, Math.min(10_000_000, totalXp)) : 0;
  let threshold = 150;

  while (remaining >= threshold && level < 500) {
    remaining -= threshold;
    level += 1;
    threshold = 150 * level;
  }

  const title = getLevelTitle(level, 'tr');
  const progressPercent = Math.min(100, Math.round((remaining / threshold) * 100));

  return {
    level,
    title,
    currentXp: remaining,
    nextLevelXp: threshold,
    progressPercent,
  };
}

export function calculateStreak(state: VirdlyState, today: Date = new Date()): number {
  let streak = 0;
  const cursor = new Date(today.getFullYear(), today.getMonth(), today.getDate());

  for (let i = 0; i < 365; i += 1) {
    const key = formatDateKey(cursor);
    const day = state.days[key];
    const hasActivity = day ? calculateDayXp(day, state) >= 20 : false;
    const isRestDay = Boolean(day?.restDay);

    if (hasActivity) {
      streak += 1;
    } else if (isRestDay) {
      // Neutral pause day preserves the streak without incrementing it
      cursor.setDate(cursor.getDate() - 1);
      continue;
    } else if (i === 0) {
      // Today not yet completed does not break yesterday's streak
      cursor.setDate(cursor.getDate() - 1);
      continue;
    } else {
      break;
    }

    cursor.setDate(cursor.getDate() - 1);
  }

  return streak;
}

export function getTotalZikirCount(state: VirdlyState): number {
  return Object.values(state.days).reduce((sum, day) => {
    const base =
      day.tesbihat.subhanallah +
      day.tesbihat.alhamdulillah +
      day.tesbihat.allahuakbar;
    const custom = Object.values(day.customZikirCounts).reduce((a, b) => a + b, 0);
    return sum + base + custom;
  }, 0);
}

export function getBadges(state: VirdlyState, today: Date = new Date()): BadgeInfo[] {
  const days = Object.values(state.days);
  const fullPrayerDays = days.filter((d) => countCompletedPrayers(d) === 5).length;
  const fajrCount = days.filter((d) => d.prayers.fajr !== 'none').length;
  const totalZikir = getTotalZikirCount(state);
  const streak = calculateStreak(state, today);
  const totalHabits = days.reduce((sum, d) => sum + d.habitsDone.length, 0);
  const completedVirdDays = days.filter((d) =>
    state.virdGoals.some((g) => (d.virdProgress[g.id] ?? 0) >= g.target),
  ).length;
  const threeMonthsEntries = Object.entries(state.threeMonthsLog ?? {}).filter(([, v]) => v);
  const threeMonthsDays = threeMonthsEntries.length;
  const recepDays = threeMonthsEntries.filter(([k]) => k.includes('-recep-')).length;
  const sabanDays = threeMonthsEntries.filter(([k]) => k.includes('-saban-')).length;
  const ramazanDays = threeMonthsEntries.filter(([k]) => k.includes('-ramazan-')).length;
  const fullThreeMonthsDay = days.some(
    (d) =>
      (d.customZikirCounts['istighfar'] ?? 0) >= 100 &&
      (d.customZikirCounts['tevhid'] ?? 0) >= 100 &&
      (d.customZikirCounts['ihlas'] ?? 0) >= 100,
  );
  const totalQadaPrayed = days.reduce((sum, d) => sum + (d.qadaPrayed ?? 0), 0);
  const badgeText = STRINGS[state.settings.lang ?? 'tr'].gamification.badges;

  const b = (id: BadgeId, unlocked: boolean, current?: number, target?: number): BadgeInfo => {
    const [title, description] = badgeText[id];
    return {
      id,
      title,
      description,
      unlocked,
      ...(current !== undefined && target !== undefined
        ? { current: Math.min(current, target), target }
        : {}),
    };
  };

  return [
    b('first-full-day', fullPrayerDays >= 1, fullPrayerDays, 1),
    b('streak-7', streak >= 7, streak, 7),
    b('tesbih-master', totalZikir >= 500, totalZikir, 500),
    b('fajr-hero', fajrCount >= 5, fajrCount, 5),
    b('kind-heart', totalHabits >= 10, totalHabits, 10),
    b('vird-keeper', completedVirdDays >= 3, completedVirdDays, 3),
    b('three-months-daily', fullThreeMonthsDay, fullThreeMonthsDay ? 1 : 0, 1),
    b('three-months-10', threeMonthsDays >= 10, threeMonthsDays, 10),
    b('recep-done', recepDays >= 29, recepDays, 29),
    b('saban-done', sabanDays >= 29, sabanDays, 29),
    b('ramazan-done', ramazanDays >= 29, ramazanDays, 29),
    b('qada-keeper', totalQadaPrayed >= 5, totalQadaPrayed, 5),
  ];
}

export function getCurrentWeekKeys(today: Date = new Date()): string[] {
  const dayOfWeek = today.getDay(); // 0 = Sun, 1 = Mon
  const diffToMonday = dayOfWeek === 0 ? -6 : 1 - dayOfWeek;
  const monday = new Date(
    today.getFullYear(),
    today.getMonth(),
    today.getDate() + diffToMonday,
  );
  const keys: string[] = [];
  for (let i = 0; i < 7; i += 1) {
    const d = new Date(monday.getFullYear(), monday.getMonth(), monday.getDate() + i);
    keys.push(formatDateKey(d));
  }
  return keys;
}

export function getIsoWeekIndex(date: Date = new Date()): number {
  const utc = Date.UTC(date.getFullYear(), date.getMonth(), date.getDate());
  return Math.floor((utc + 3 * 86_400_000) / (7 * 86_400_000));
}

export function getWeeklyQuests(
  state: VirdlyState,
  today: Date = new Date(),
  weekOffset: number = 0,
): WeeklyQuest[] {
  const shifted = new Date(today.getFullYear(), today.getMonth(), today.getDate() + weekOffset * 7);
  const weekKeys = getCurrentWeekKeys(shifted);
  const weekDays = weekKeys.map((k) => state.days[k]).filter((d): d is DayRecord => Boolean(d));

  const prayersThisWeek = weekDays.reduce((sum, d) => sum + countCompletedPrayers(d), 0);
  const fajrDays = weekDays.filter((d) => d.prayers.fajr !== 'none').length;
  const tesbihatDays = weekDays.filter(isTesbihatComplete).length;
  const habitsThisWeek = weekDays.reduce((sum, d) => sum + d.habitsDone.length, 0);
  const virdDays = weekDays.filter((d) =>
    state.virdGoals.some((g) => (d.virdProgress[g.id] ?? 0) >= g.target && g.target > 0),
  ).length;
  const qadaThisWeek = weekDays.reduce((sum, d) => sum + (d.qadaPrayed ?? 0), 0);
  const zikirThisWeek = weekDays.reduce((sum, d) => {
    const base = d.tesbihat.subhanallah + d.tesbihat.alhamdulillah + d.tesbihat.allahuakbar;
    const custom = Object.values(d.customZikirCounts).reduce((a, b) => a + b, 0);
    return sum + base + custom;
  }, 0);
  const threeMonthsThisWeek = weekDays.filter(
    (d) =>
      (d.customZikirCounts['istighfar'] ?? 0) >= 100 ||
      (d.customZikirCounts['tevhid'] ?? 0) >= 100 ||
      (d.customZikirCounts['ihlas'] ?? 0) >= 100,
  ).length;

  const titles = STRINGS[state.settings.lang ?? 'tr'].gamification.weeklyQuests;
  const pool: WeeklyQuest[] = [
    {
      id: 'weekly-prayers',
      title: titles['weekly-prayers'],
      xp: 80,
      current: Math.min(prayersThisWeek, 20),
      target: 20,
      completed: prayersThisWeek >= 20,
    },
    {
      id: 'weekly-three-months',
      title: titles['weekly-three-months'],
      xp: 90,
      current: Math.min(threeMonthsThisWeek, 5),
      target: 5,
      completed: threeMonthsThisWeek >= 5,
    },
    {
      id: 'weekly-tesbihat',
      title: titles['weekly-tesbihat'],
      xp: 75,
      current: Math.min(tesbihatDays, 3),
      target: 3,
      completed: tesbihatDays >= 3,
    },
    {
      id: 'weekly-habits',
      title: titles['weekly-habits'],
      xp: 60,
      current: Math.min(habitsThisWeek, 7),
      target: 7,
      completed: habitsThisWeek >= 7,
    },
    {
      id: 'weekly-fajr-3',
      title: titles['weekly-fajr-3'],
      xp: 70,
      current: Math.min(fajrDays, 3),
      target: 3,
      completed: fajrDays >= 3,
    },
    {
      id: 'weekly-vird-3',
      title: titles['weekly-vird-3'],
      xp: 65,
      current: Math.min(virdDays, 3),
      target: 3,
      completed: virdDays >= 3,
    },
    {
      id: 'weekly-qada-2',
      title: titles['weekly-qada-2'],
      xp: 60,
      current: Math.min(qadaThisWeek, 2),
      target: 2,
      completed: qadaThisWeek >= 2,
    },
    {
      id: 'weekly-zikir-300',
      title: titles['weekly-zikir-300'],
      xp: 85,
      current: Math.min(zikirThisWeek, 300),
      target: 300,
      completed: zikirThisWeek >= 300,
    },
  ];

  const start = ((getIsoWeekIndex(shifted) * 2) % pool.length + pool.length) % pool.length;
  return Array.from({ length: 4 }, (_, i) => pool[(start + i) % pool.length]!);
}

export function getLastWeekQuestSummary(
  state: VirdlyState,
  today: Date = new Date(),
): { completed: number; total: number; xpEarned: number } {
  const quests = getWeeklyQuests(state, today, -1);
  return {
    completed: quests.filter((q) => q.completed).length,
    total: quests.length,
    xpEarned: quests.reduce((sum, q) => sum + (q.completed ? q.xp : 0), 0),
  };
}

export function getHeatLevel(xp: number): HeatmapCell['level'] {
  if (xp >= 110) return 3;
  if (xp >= 55) return 2;
  if (xp >= 15) return 1;
  return 0;
}

export function buildHeatmap(
  state: VirdlyState,
  today: Date = new Date(),
  weeksCount: number = 12,
): HeatmapCell[] {
  const cells: HeatmapCell[] = [];
  const totalDays = weeksCount * 7;

  for (let offset = totalDays - 1; offset >= 0; offset -= 1) {
    const d = new Date(today.getFullYear(), today.getMonth(), today.getDate() - offset);
    const key = formatDateKey(d);
    const day = state.days[key];
    const xp = day ? calculateDayXp(day, state) : 0;

    cells.push({ date: key, score: xp, level: getHeatLevel(xp) });
  }

  return cells;
}

export interface ThreeMonthsSummaryItem {
  id: 'istighfar' | 'tevhid' | 'ihlas' | 'af-duasi';
  daysDone: number;
  targetDays: number;
  totalCount: number;
}

export interface ThreeMonthsSummary {
  items: ThreeMonthsSummaryItem[];
  qadaPrayed: number;
  qadaRemaining: number;
}

export function getThreeMonthsSummary(state: VirdlyState): ThreeMonthsSummary {
  const days = Object.values(state.days);
  const defs: { id: ThreeMonthsSummaryItem['id']; targetDays: number }[] = [
    { id: 'istighfar', targetDays: 90 },
    { id: 'tevhid', targetDays: 90 },
    { id: 'ihlas', targetDays: 90 },
    { id: 'af-duasi', targetDays: 30 },
  ];

  const items: ThreeMonthsSummaryItem[] = defs.map((def) => {
    let daysDone = 0;
    let totalCount = 0;
    for (const d of days) {
      const c = d.customZikirCounts?.[def.id] ?? 0;
      if (typeof c === 'number' && Number.isFinite(c) && c > 0) {
        totalCount += Math.floor(c);
        if (c >= 100) daysDone += 1;
      }
    }
    return {
      id: def.id,
      daysDone: Math.min(def.targetDays, daysDone),
      targetDays: def.targetDays,
      totalCount,
    };
  });

  const qadaPrayed = days.reduce((sum, d) => {
    const q = d.qadaPrayed ?? 0;
    return sum + (typeof q === 'number' && Number.isFinite(q) && q > 0 ? Math.floor(q) : 0);
  }, 0);

  const qadaRemaining = Object.values(state.qada ?? {}).reduce((sum, v) => {
    return sum + (typeof v === 'number' && Number.isFinite(v) && v > 0 ? Math.floor(v) : 0);
  }, 0);

  return { items, qadaPrayed, qadaRemaining };
}
