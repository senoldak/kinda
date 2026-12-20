import { createEmptyDay, formatDateKey, PRAYERS } from './defaults';
import type {
  BadgeInfo,
  DayRecord,
  HeatmapCell,
  VirdlyState,
  LangKey,
  LevelInfo,
  WeeklyQuest,
} from './types';

const LEVEL_TITLES_BY_LANG: Record<LangKey, string[]> = {
  tr: [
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
  ],
  nb: [
    'Første Steg',
    'Vandrer',
    'Ivrig',
    'Trofast',
    'Standhaftig',
    'Tålmodig',
    'Tasbih-venn',
    'Tidsvokter',
    'Lysbærer',
    'Mester i Kurs',
  ],
  ar: [
    'الخطوة الأولى',
    'السالك',
    'المجتهد',
    'المواظب',
    'المداوم',
    'أهل الصبر',
    'رفيق التسبيح',
    'حافظ الأوقات',
    'حامل النور',
    'أهل الاستقامة',
  ],
};

export function getLevelTitle(level: number, lang: LangKey = 'tr'): string {
  const list = LEVEL_TITLES_BY_LANG[lang] ?? LEVEL_TITLES_BY_LANG.tr;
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
  const questsXp = getWeeklyQuests(state).reduce(
    (sum, q) => sum + (q.completed ? q.xp : 0),
    0,
  );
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
  const lang = state.settings.lang ?? 'tr';

  const badgeText: Record<string, { tr: [string, string]; nb: [string, string]; ar: [string, string] }> = {
    'first-full-day': {
      tr: ['Beş Vakit İstikamet', 'Bir günde 5 vakit namazın tamamını eda et'],
      nb: ['Fem daglige bønner', 'Fullfør alle 5 bønner på én dag'],
      ar: ['استقامة الصلوات الخمس', 'أدِّ جميع الصلوات الخمس في يوم واحد'],
    },
    'streak-7': {
      tr: ['Yedi Gün Sebat', 'Üst üste 7 gün defterini canlı tut'],
      nb: ['Sju dagers rekke', 'Hold dagboken aktiv 7 dager på rad'],
      ar: ['ثبات سبعة أيام', 'حافظ على نشاطك 7 أيام متتالية'],
    },
    'tesbih-master': {
      tr: ['Tesbih Sâdıkı', 'Toplamda 500 tesbih sayısına ulaş'],
      nb: ['Tasbih-mester', 'Nå 500 totale tasbih'],
      ar: ['مداوم على التسبيح', 'الوصول إلى 500 تسبيحة إجمالاً'],
    },
    'fajr-hero': {
      tr: ['Seher Vakti', '5 farklı günde sabah namazını eda et'],
      nb: ['Morgengry', 'Fullfør Fajr på 5 ulike dager'],
      ar: ['وقت السحر', 'أدِّ صلاة الفجر في 5 أيام مختلفة'],
    },
    'kind-heart': {
      tr: ['İhsan & İnfak', 'Toplam 10 iyilik veya sünnet alışkanlığı tamamla'],
      nb: ['Gode gjerninger', 'Fullfør 10 gode vaner totalt'],
      ar: ['الإحسان والإنفاق', 'أكمل 10 أعمال صالحة أو سنن'],
    },
    'vird-keeper': {
      tr: ['Vird Müdavimi', '3 farklı günde en az bir vird hedefini tamamla'],
      nb: ['Wird-holder', 'Fullfør minst ett wird-mål på 3 dager'],
      ar: ['المداوم على الورد', 'أكمل هدف ورد واحد على الأقل في 3 أيام'],
    },
    'three-months-daily': {
      tr: ['Üç Aylar Muvazebeti', 'Bir günde 100 Estağfirullah, Tevhid ve İhlası tamamla'],
      nb: ['Tre måneders daglig mål', 'Fullfør 100 Astaghfirullah, Tawhid og Ikhlas'],
      ar: ['مواظبة الأشهر الثلاثة', 'أكمل 100 استغفار وتوحيد وإخلاص في يوم واحد'],
    },
    'three-months-10': {
      tr: ['Üç Aylar Sâliki', 'Üç Aylar çizelgesinde 10 günü tamamla'],
      nb: ['10 dager i tre måneder', 'Fullfør 10 dager i tre måneders oversikten'],
      ar: ['سالك الأشهر الثلاثة', 'أكمل 10 أيام في جدول الأشهر الثلاثة'],
    },
    'recep-done': {
      tr: ['Receb-i Şerîf', 'Recep ayı çizelgesini eksiksiz tamamla'],
      nb: ['Rajab fullført', 'Fullfør hele Rajab-oversikten'],
      ar: ['رجب الشريف', 'أكمل جدول شهر رجب بالكامل'],
    },
    'saban-done': {
      tr: ['Şabân-ı Şerîf', 'Şaban ayı çizelgesini eksiksiz tamamla'],
      nb: ['Shaban fullført', 'Fullfør hele Shaban-oversikten'],
      ar: ['شعبان الشريف', 'أكمل جدول شهر شعبان بالكامل'],
    },
    'ramazan-done': {
      tr: ['Ramazân-ı Şerîf', 'Ramazan ayı çizelgesini eksiksiz tamamla'],
      nb: ['Ramadan fullført', 'Fullfør hele Ramadan-oversikten'],
      ar: ['رمضان الشريف', 'أكمل جدول شهر رمضان بالكامل'],
    },
    'qada-keeper': {
      tr: ['Kaza Hassasiyeti', 'En az 5 kaza namazı kılıp çeteleden düş'],
      nb: ['Qada-fokus', 'Fullfør minst 5 qada-bønner'],
      ar: ['الحرص على القضاء', 'أدِّ 5 صلوات قضاء على الأقل'],
    },
  };

  const b = (id: string, unlocked: boolean, current?: number, target?: number): BadgeInfo => {
    const [title, description] = badgeText[id]![lang];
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

  const lang = state.settings.lang ?? 'tr';
  const pool: WeeklyQuest[] = [
    {
      id: 'weekly-prayers',
      title:
        lang === 'nb'
          ? 'Merk av 20 bønner denne uken'
          : lang === 'ar'
            ? 'سجّل 20 صلاة هذا الأسبوع'
            : 'Bu hafta 20 vakit namaz işaretle',
      xp: 80,
      current: Math.min(prayersThisWeek, 20),
      target: 20,
      completed: prayersThisWeek >= 20,
    },
    {
      id: 'weekly-three-months',
      title:
        lang === 'nb'
          ? 'Fullfør tre måneders dhikr (100×) 5 dager denne uken'
          : lang === 'ar'
            ? 'أكمل أذكار الأشهر الثلاثة (100×) 5 أيام هذا الأسبوع'
            : 'Bu hafta 5 gün Üç Aylar tesbihi (100×) tamamla',
      xp: 90,
      current: Math.min(threeMonthsThisWeek, 5),
      target: 5,
      completed: threeMonthsThisWeek >= 5,
    },
    {
      id: 'weekly-tesbihat',
      title:
        lang === 'nb'
          ? 'Fullfør tasbih 3 dager denne uken'
          : lang === 'ar'
            ? 'أكمل التسبيح 3 أيام هذا الأسبوع'
            : '3 gün boyunca tesbihatı tamamla',
      xp: 75,
      current: Math.min(tesbihatDays, 3),
      target: 3,
      completed: tesbihatDays >= 3,
    },
    {
      id: 'weekly-habits',
      title:
        lang === 'nb'
          ? 'Fullfør 7 gode vaner denne uken'
          : lang === 'ar'
            ? 'أكمل 7 أعمال صالحة هذا الأسبوع'
            : 'Hafta içinde 7 iyilik/sünnet görevi yap',
      xp: 60,
      current: Math.min(habitsThisWeek, 7),
      target: 7,
      completed: habitsThisWeek >= 7,
    },
    {
      id: 'weekly-fajr-3',
      title:
        lang === 'nb'
          ? 'Be Fajr 3 dager denne uken'
          : lang === 'ar'
            ? 'أدِّ صلاة الفجر 3 أيام هذا الأسبوع'
            : 'Bu hafta 3 gün sabah namazını işaretle',
      xp: 70,
      current: Math.min(fajrDays, 3),
      target: 3,
      completed: fajrDays >= 3,
    },
    {
      id: 'weekly-vird-3',
      title:
        lang === 'nb'
          ? 'Fullfør et wird-mål 3 dager denne uken'
          : lang === 'ar'
            ? 'أكمل هدف ورد 3 أيام هذا الأسبوع'
            : 'Bu hafta 3 gün bir vird hedefini tamamla',
      xp: 65,
      current: Math.min(virdDays, 3),
      target: 3,
      completed: virdDays >= 3,
    },
    {
      id: 'weekly-qada-2',
      title:
        lang === 'nb'
          ? 'Fullfør 2 qada-bønner denne uken'
          : lang === 'ar'
            ? 'أدِّ صلاتَي قضاء هذا الأسبوع'
            : 'Bu hafta 2 kaza namazı tamamla',
      xp: 60,
      current: Math.min(qadaThisWeek, 2),
      target: 2,
      completed: qadaThisWeek >= 2,
    },
    {
      id: 'weekly-zikir-300',
      title:
        lang === 'nb'
          ? 'Nå 300 dhikr denne uken'
          : lang === 'ar'
            ? 'صل إلى 300 ذكر هذا الأسبوع'
            : 'Bu hafta toplam 300 zikir çek',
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

    let level: 0 | 1 | 2 | 3 = 0;
    if (xp >= 110) level = 3;
    else if (xp >= 55) level = 2;
    else if (xp >= 15) level = 1;

    cells.push({ date: key, score: xp, level });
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
