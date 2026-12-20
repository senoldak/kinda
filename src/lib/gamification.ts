import { createEmptyDay, formatDateKey, PRAYERS } from './defaults';
import type {
  BadgeInfo,
  DayRecord,
  HeatmapCell,
  KindaState,
  LevelInfo,
  WeeklyQuest,
} from './types';

const LEVEL_TITLES = [
  'İlk Adım',
  'Yolcu',
  'Gayretli',
  'Muvazıp',
  'Müdavim',
  'Sabır Ehli',
  'Tesbih Dostu',
  'Vakit Bekçisi',
  'Nur Taşıyıcı',
  'İstikamet Ustası',
];

export function getDayRecord(state: KindaState, dateKey: string): DayRecord {
  return state.days[dateKey] ?? createEmptyDay(dateKey);
}

export function isTesbihatComplete(day: DayRecord): boolean {
  return (
    day.tesbihat.subhanallah >= 33 &&
    day.tesbihat.alhamdulillah >= 33 &&
    day.tesbihat.allahuakbar >= 33
  );
}

export function countCompletedPrayers(day: DayRecord): number {
  return PRAYERS.filter((p) => day.prayers[p.key] !== 'none').length;
}

export function calculateDayXp(day: DayRecord, state: KindaState): number {
  let xp = 0;

  for (const prayer of PRAYERS) {
    const status = day.prayers[prayer.key];
    if (status === 'on_time') xp += 20;
    else if (status === 'congregation') xp += 30;
    else if (status === 'qada') xp += 12;
  }

  if (isTesbihatComplete(day)) {
    xp += 20;
  } else {
    const zikirSum =
      Math.min(day.tesbihat.subhanallah, 33) +
      Math.min(day.tesbihat.alhamdulillah, 33) +
      Math.min(day.tesbihat.allahuakbar, 33);
    xp += Math.floor(zikirSum / 11);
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

  return xp;
}

export function calculateTotalXp(state: KindaState): number {
  const daysXp = Object.values(state.days).reduce(
    (sum, day) => sum + calculateDayXp(day, state),
    0,
  );
  const questsXp = getWeeklyQuests(state).reduce(
    (sum, q) => sum + (q.completed ? q.xp : 0),
    0,
  );
  return daysXp + questsXp;
}

export function getLevelInfo(totalXp: number): LevelInfo {
  // Progressive curve: level L requires 150 * L XP for the next step
  let level = 1;
  let remaining = totalXp;
  let threshold = 150;

  while (remaining >= threshold) {
    remaining -= threshold;
    level += 1;
    threshold = 150 * level;
  }

  const title = LEVEL_TITLES[Math.min(level - 1, LEVEL_TITLES.length - 1)] ?? 'İstikamet Ustası';
  const progressPercent = Math.min(100, Math.round((remaining / threshold) * 100));

  return {
    level,
    title,
    currentXp: remaining,
    nextLevelXp: threshold,
    progressPercent,
  };
}

export function calculateStreak(state: KindaState, today: Date = new Date()): number {
  let streak = 0;
  const cursor = new Date(today.getFullYear(), today.getMonth(), today.getDate());

  for (let i = 0; i < 365; i += 1) {
    const key = formatDateKey(cursor);
    const day = state.days[key];
    const hasActivity = day ? calculateDayXp(day, state) >= 20 : false;

    if (hasActivity) {
      streak += 1;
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

export function getTotalZikirCount(state: KindaState): number {
  return Object.values(state.days).reduce((sum, day) => {
    const base =
      day.tesbihat.subhanallah +
      day.tesbihat.alhamdulillah +
      day.tesbihat.allahuakbar;
    const custom = Object.values(day.customZikirCounts).reduce((a, b) => a + b, 0);
    return sum + base + custom;
  }, 0);
}

export function getBadges(state: KindaState, today: Date = new Date()): BadgeInfo[] {
  const days = Object.values(state.days);
  const fullPrayerDays = days.filter((d) => countCompletedPrayers(d) === 5).length;
  const fajrCount = days.filter((d) => d.prayers.fajr !== 'none').length;
  const totalZikir = getTotalZikirCount(state);
  const streak = calculateStreak(state, today);
  const totalHabits = days.reduce((sum, d) => sum + d.habitsDone.length, 0);
  const completedVirdDays = days.filter((d) =>
    state.virdGoals.some((g) => (d.virdProgress[g.id] ?? 0) >= g.target),
  ).length;

  return [
    {
      id: 'first-full-day',
      title: 'İlk 5/5 Gün',
      description: 'Bir günde 5 vakit namazın tamamını işaretle',
      unlocked: fullPrayerDays >= 1,
    },
    {
      id: 'streak-7',
      title: '7 Günlük İstikamet',
      description: 'Üst üste 7 gün defterini canlı tut',
      unlocked: streak >= 7,
    },
    {
      id: 'tesbih-master',
      title: 'Tesbih Dostu',
      description: 'Toplamda 500 tesbih sayısına ulaş',
      unlocked: totalZikir >= 500,
    },
    {
      id: 'fajr-hero',
      title: 'Sabah Yolcusu',
      description: '5 farklı günde sabah namazını işaretle',
      unlocked: fajrCount >= 5,
    },
    {
      id: 'kind-heart',
      title: 'Cömert Kalp',
      description: 'Toplam 10 iyilik veya sünnet alışkanlığı tamamla',
      unlocked: totalHabits >= 10,
    },
    {
      id: 'vird-keeper',
      title: 'Vird Takipçisi',
      description: '3 farklı günde en az bir vird hedefini bitir',
      unlocked: completedVirdDays >= 3,
    },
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

export function getWeeklyQuests(state: KindaState, today: Date = new Date()): WeeklyQuest[] {
  const weekKeys = getCurrentWeekKeys(today);
  const weekDays = weekKeys.map((k) => state.days[k]).filter((d): d is DayRecord => Boolean(d));

  const prayersThisWeek = weekDays.reduce((sum, d) => sum + countCompletedPrayers(d), 0);
  const tesbihatDays = weekDays.filter(isTesbihatComplete).length;
  const habitsThisWeek = weekDays.reduce((sum, d) => sum + d.habitsDone.length, 0);

  return [
    {
      id: 'weekly-prayers',
      title: 'Bu hafta 20 vakit namaz işaretle',
      xp: 80,
      current: Math.min(prayersThisWeek, 20),
      target: 20,
      completed: prayersThisWeek >= 20,
    },
    {
      id: 'weekly-tesbihat',
      title: '3 gün boyunca 33×3 tesbihatı tamamla',
      xp: 75,
      current: Math.min(tesbihatDays, 3),
      target: 3,
      completed: tesbihatDays >= 3,
    },
    {
      id: 'weekly-habits',
      title: 'Hafta içinde 7 iyilik/sünnet görevi yap',
      xp: 60,
      current: Math.min(habitsThisWeek, 7),
      target: 7,
      completed: habitsThisWeek >= 7,
    },
  ];
}

export function buildHeatmap(state: KindaState, today: Date = new Date()): HeatmapCell[] {
  const cells: HeatmapCell[] = [];
  const totalDays = 12 * 7; // 12 weeks

  for (let offset = totalDays - 1; offset >= 0; offset -= 1) {
    const d = new Date(today.getFullYear(), today.getMonth(), today.getDate() - offset);
    const key = formatDateKey(d);
    const day = state.days[key];
    const xp = day ? calculateDayXp(day, state) : 0;

    let level: 0 | 1 | 2 | 3 = 0;
    if (xp >= 110) level = 3;
    else if (xp >= 55) level = 2;
    else if (xp >= 15) level = 1;

    cells.push({ date: key, score: xp, level });
  }

  return cells;
}
