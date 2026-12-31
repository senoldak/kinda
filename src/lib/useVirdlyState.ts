import { useEffect, useMemo, useState } from 'preact/hooks';
import {
  createInitialState,
  formatDateKey,
  formatLocalizedDate,
  getMissedPrayers,
} from './defaults';
import {
  calculateStreak,
  calculateTotalXp,
  getDayRecord,
  getLevelInfo,
} from './gamification';
import {
  advanceHatimPages,
  completeAndResetHatim,
  setHatimPage,
  toggleJuz,
} from './hatim';
import { downloadJson } from './download';
import { getHijriDate } from './hijri';
import { detectBrowserLang, fmt, STRINGS } from './i18n';
import { applyBulkQada, normalizeQada, recordQadaPaid } from './qada';
import {
  MAX_ARRAY_ITEMS,
  MAX_COUNT_VALUE,
  exportStateJson,
  isSafeId,
  loadState,
  saveState,
} from './storage';
import { getActiveThreeMonthsSlot, isThreeMonthsLogKeyFuture } from './threeMonthsData';
import type {
  LangKey,
  PrayerKey,
  PrayerStatus,
  QadaKey,
  TesbihatKey,
  VirdlyState,
} from './types';

function makeId(prefix: string): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return `${prefix}-${crypto.randomUUID()}`;
  }
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

function ownCount(map: Record<string, number>, key: string): number {
  if (!Object.prototype.hasOwnProperty.call(map, key)) return 0;
  const val = map[key];
  return typeof val === 'number' && Number.isFinite(val) ? val : 0;
}

function clampCount(value: number): number {
  if (!Number.isFinite(value)) return 0;
  return Math.max(0, Math.min(MAX_COUNT_VALUE, value));
}

const DAY_CHECK_INTERVAL_MS = 1000;

/** Today's date key, kept current while the app stays open or resumes from suspension. */
function useTodayKey(): string {
  const [todayKey, setTodayKey] = useState(() => formatDateKey());
  useEffect(() => {
    const check = () => setTodayKey(formatDateKey());
    check();
    const id = window.setInterval(check, DAY_CHECK_INTERVAL_MS);
    document.addEventListener('visibilitychange', check);
    return () => {
      window.clearInterval(id);
      document.removeEventListener('visibilitychange', check);
    };
  }, []);
  return todayKey;
}

export function useVirdlyState() {
  const [state, setState] = useState<VirdlyState>(createInitialState);
  const [hydrated, setHydrated] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const [storageQuotaError, setStorageQuotaError] = useState(false);
  const [unreadableRaw, setUnreadableRaw] = useState<string | null>(null);

  const lang: LangKey = state.settings.lang ?? 'tr';
  const t = STRINGS[lang];
  const todayKey = useTodayKey();
  const todayLabel = formatLocalizedDate(new Date(), lang);

  useEffect(() => {
    const { state: loaded, unreadableRaw: raw } = loadState();
    setUnreadableRaw(raw);
    if (!loaded.settings.lang) {
      loaded.settings.lang = detectBrowserLang();
    }
    setState(loaded);
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    const res = saveState(state);
    if (!res.ok && res.reason === 'quota') {
      setStorageQuotaError(true);
    } else if (res.ok && storageQuotaError) {
      setStorageQuotaError(false);
    }
  }, [state, hydrated]);

  const notify = (message: string) => {
    setToast(message);
    window.setTimeout(() => {
      setToast((curr) => (curr === message ? null : curr));
    }, 2400);
  };

  const updateDay = (
    dateKey: string,
    updater: (day: ReturnType<typeof getDayRecord>) => ReturnType<typeof getDayRecord>,
  ) => {
    setState((prev) => {
      const currentDay = getDayRecord(prev, dateKey);
      const nextDay = updater(currentDay);
      return {
        ...prev,
        days: {
          ...prev.days,
          [dateKey]: nextDay,
        },
      };
    });
  };

  const updateToday = (
    updater: (day: ReturnType<typeof getDayRecord>) => ReturnType<typeof getDayRecord>,
  ) => updateDay(todayKey, updater);

  const setPrayer = (dateKey: string, key: PrayerKey, status: PrayerStatus) => {
    updateDay(dateKey, (day) => ({
      ...day,
      prayers: { ...day.prayers, [key]: status },
    }));
  };

  const toggleHabit = (dateKey: string, habitId: string) => {
    if (!isSafeId(habitId)) return;
    updateDay(dateKey, (day) => {
      const exists = day.habitsDone.includes(habitId);
      if (!exists && day.habitsDone.length >= MAX_ARRAY_ITEMS) return day;
      return {
        ...day,
        habitsDone: exists
          ? day.habitsDone.filter((id) => id !== habitId)
          : [...day.habitsDone, habitId],
      };
    });
  };

  const toggleTerawih = (dateKey: string) => {
    updateDay(dateKey, (day) => ({
      ...day,
      terawihDone: !day.terawihDone,
    }));
  };

  const addHabit = (title: string) => {
    const id = makeId('habit');
    setState((prev) => {
      if (prev.habits.length >= MAX_ARRAY_ITEMS) return prev;
      return {
        ...prev,
        habits: [...prev.habits, { id, title }],
      };
    });
    notify(t.ui.toastHabitAdded);
  };

  const removeHabit = (habitId: string) => {
    setState((prev) => ({
      ...prev,
      habits: prev.habits.filter((h) => h.id !== habitId),
    }));
  };

  const updateTesbihatForDate = (dateKey: string, key: TesbihatKey, delta: number) => {
    updateDay(dateKey, (day) => ({
      ...day,
      tesbihat: {
        ...day.tesbihat,
        [key]: Math.max(0, Math.min(33, (day.tesbihat[key] ?? 0) + delta)),
      },
    }));
  };

  const incrementTesbihat = (key: TesbihatKey) => {
    updateTesbihatForDate(todayKey, key, 1);
  };

  const updateQuestCountForDate = (dateKey: string, id: string, delta: number) => {
    if (!isSafeId(id)) return;
    updateDay(dateKey, (day) => {
      const nextCount = clampCount(ownCount(day.customZikirCounts, id) + delta);
      return {
        ...day,
        customZikirCounts: {
          ...day.customZikirCounts,
          [id]: nextCount,
        },
      };
    });
  };

  const resetTesbihat = () => {
    updateToday((day) => ({
      ...day,
      tesbihat: { subhanallah: 0, alhamdulillah: 0, allahuakbar: 0 },
    }));
    notify(t.ui.toastTesbihReset);
  };

  const incrementCustomZikir = (id: string, delta: number = 1) => {
    if (!isSafeId(id)) return;
    setState((prev) => {
      const current = getDayRecord(prev, todayKey);
      const nextCount = clampCount(ownCount(current.customZikirCounts, id) + delta);
      const updatedDay = {
        ...current,
        customZikirCounts: {
          ...current.customZikirCounts,
          [id]: nextCount,
        },
      };
      const slot = getActiveThreeMonthsSlot(
        getHijriDate(new Date(), prev.settings.hijriOffset ?? 0),
      );
      const shouldMarkThreeMonths =
        slot && slot.period.id === id && nextCount >= slot.period.target;
      return {
        ...prev,
        ...(shouldMarkThreeMonths
          ? {
              threeMonthsLog: {
                ...(prev.threeMonthsLog ?? {}),
                [slot.logKey]: true,
              },
            }
          : {}),
        days: {
          ...prev.days,
          [todayKey]: updatedDay,
        },
      };
    });
  };

  const toggleThreeMonthsDay = (logKey: string) => {
    setState((prev) => {
      const todayHijri = getHijriDate(new Date(), prev.settings.hijriOffset ?? 0);
      if (isThreeMonthsLogKeyFuture(todayHijri, logKey)) return prev;
      const currentLog = prev.threeMonthsLog ?? {};
      const nextVal = !currentLog[logKey];
      return {
        ...prev,
        threeMonthsLog: {
          ...currentLog,
          [logKey]: nextVal,
        },
      };
    });
  };

  const addMissedToQada = (dateKey: string) => {
    const current = getDayRecord(state, dateKey);
    const missedNow = getMissedPrayers(current);
    if (missedNow.length === 0) return;
    setState((prev) => {
      const rec = getDayRecord(prev, dateKey);
      const missed = getMissedPrayers(rec);
      if (missed.length === 0) return prev;
      const nextQada = normalizeQada(prev.qada);
      for (const key of missed) {
        nextQada[key] = clampCount((nextQada[key] ?? 0) + 1);
      }
      return {
        ...prev,
        qada: nextQada,
        days: {
          ...prev.days,
          [dateKey]: {
            ...rec,
            qadaAdded: [...(rec.qadaAdded ?? []), ...missed],
          },
        },
      };
    });
    notify(fmt(t.ui.toastQadaAdded, String(missedNow.length)));
  };

  const resetCustomZikir = (id: string) => {
    if (!isSafeId(id)) return;
    updateToday((day) => ({
      ...day,
      customZikirCounts: {
        ...day.customZikirCounts,
        [id]: 0,
      },
    }));
  };

  const addCustomZikir = (title: string, target: number) => {
    const id = makeId('zikir');
    const safeTarget = Math.max(1, Math.min(MAX_COUNT_VALUE, Math.round(target || 1)));
    setState((prev) => {
      if (prev.customZikirs.length >= MAX_ARRAY_ITEMS) return prev;
      return {
        ...prev,
        customZikirs: [...prev.customZikirs, { id, title, target: safeTarget }],
      };
    });
    notify(t.ui.toastZikirAdded);
  };

  const updateSettings = (patch: Partial<VirdlyState['settings']>) => {
    setState((prev) => ({
      ...prev,
      settings: {
        ...prev.settings,
        ...patch,
      },
    }));
  };

  const toggleSetting = (key: 'haptics' | 'sound' | 'showArabic') => {
    setState((prev) => ({
      ...prev,
      settings: {
        ...prev.settings,
        [key]: !prev.settings[key],
      },
    }));
  };

  const updateVirdProgressForDate = (dateKey: string, goalId: string, delta: number) => {
    if (!isSafeId(goalId)) return;
    updateDay(dateKey, (day) => {
      const next = clampCount(ownCount(day.virdProgress, goalId) + delta);
      return {
        ...day,
        virdProgress: { ...day.virdProgress, [goalId]: next },
      };
    });
  };

  const updateVirdProgress = (goalId: string, delta: number) => {
    if (!isSafeId(goalId)) return;
    setState((prev) => {
      const currentDay = getDayRecord(prev, todayKey);
      const prevVal = ownCount(currentDay.virdProgress, goalId);
      const nextVal = clampCount(prevVal + delta);
      const appliedDelta = nextVal - prevVal;
      return {
        ...prev,
        ...(goalId === 'quran-pages' && appliedDelta !== 0
          ? { hatim: advanceHatimPages(prev.hatim, appliedDelta) }
          : {}),
        days: {
          ...prev.days,
          [todayKey]: {
            ...currentDay,
            virdProgress: { ...currentDay.virdProgress, [goalId]: nextVal },
          },
        },
      };
    });
  };

  const advanceHatim = (delta: number) => {
    setState((prev) => ({
      ...prev,
      hatim: advanceHatimPages(prev.hatim, delta),
    }));
  };

  const setHatimCurrentPage = (page: number) => {
    setState((prev) => ({
      ...prev,
      hatim: setHatimPage(prev.hatim, page),
    }));
  };

  const toggleHatimJuz = (juz: number) => {
    setState((prev) => ({
      ...prev,
      hatim: toggleJuz(prev.hatim, juz),
    }));
  };

  const toggleRestDay = (dateKey: string) => {
    updateDay(dateKey, (day) => ({
      ...day,
      restDay: !day.restDay,
    }));
  };

  const resetHatim = () => {
    setState((prev) => ({
      ...prev,
      hatim: completeAndResetHatim(prev.hatim, todayKey),
    }));
    notify(t.hatim.completeTitle);
  };

  const addVirdGoal = (title: string, unit: string, target: number) => {
    const id = makeId('vird');
    const safeTarget = Math.max(1, Math.min(MAX_COUNT_VALUE, Math.round(target || 1)));
    setState((prev) => {
      if (prev.virdGoals.length >= MAX_ARRAY_ITEMS) return prev;
      return {
        ...prev,
        virdGoals: [...prev.virdGoals, { id, title, unit, target: safeTarget }],
      };
    });
    notify(t.ui.toastVirdAdded);
  };

  const removeVirdGoal = (goalId: string) => {
    setState((prev) => ({
      ...prev,
      virdGoals: prev.virdGoals.filter((g) => g.id !== goalId),
    }));
  };

  const updateQada = (key: QadaKey, delta: number) => {
    setState((prev) => {
      const current = normalizeQada(prev.qada);
      const prevVal = current[key];
      const nextVal = clampCount(prevVal + delta);
      const nextQada = { ...current, [key]: nextVal };
      const paidAmount = prevVal - nextVal;
      if (paidAmount <= 0) {
        return { ...prev, qada: nextQada };
      }
      const todayRec = getDayRecord(prev, todayKey);
      return {
        ...prev,
        qada: nextQada,
        days: {
          ...prev.days,
          [todayKey]: recordQadaPaid(todayRec, key, paidAmount),
        },
      };
    });
  };

  const completeTesbihatSession = (prayer: PrayerKey) => {
    updateToday((day) => {
      const done = day.tesbihatSessionsDone ?? [];
      if (done.includes(prayer)) return day;
      return {
        ...day,
        tesbihatSessionsDone: [...done, prayer],
      };
    });
  };

  const bulkAddQada = (days: number) => {
    setState((prev) => {
      const result = applyBulkQada(prev.qada, days, 'add');
      return {
        ...prev,
        qada: result.qada,
      };
    });
  };

  const bulkRemoveQada = (days: number) => {
    setState((prev) => {
      const result = applyBulkQada(prev.qada, days, 'remove');
      if (result.paidTotal === 0) return prev;
      let todayRec = getDayRecord(prev, todayKey);
      for (const key of ['fajr', 'dhuhr', 'asr', 'maghrib', 'isha'] as const) {
        const amount = result.paid[key] ?? 0;
        if (amount > 0) {
          todayRec = recordQadaPaid(todayRec, key, amount);
        }
      }
      return {
        ...prev,
        qada: result.qada,
        days: {
          ...prev.days,
          [todayKey]: todayRec,
        },
      };
    });
  };

  const exportBackup = () => {
    downloadJson(t.ui.backupFilePrefix, exportStateJson(state));
    notify(t.ui.toastBackup);
  };

  const day = getDayRecord(state, todayKey);
  const totalXp = useMemo(() => calculateTotalXp(state), [state]);
  const level = getLevelInfo(totalXp);
  const streak = calculateStreak(state);

  return {
    state,
    setState,
    hydrated,
    lang,
    t,
    todayKey,
    todayLabel,
    day,
    totalXp,
    level,
    streak,
    toast,
    notify,
    storageQuotaError,
    dismissStorageQuotaError: () => setStorageQuotaError(false),
    unreadableRaw,
    dismissUnreadable: () => setUnreadableRaw(null),
    exportBackup,
    actions: {
      setPrayer,
      toggleHabit,
      toggleTerawih,
      addHabit,
      removeHabit,
      updateTesbihatForDate,
      incrementTesbihat,
      updateQuestCountForDate,
      resetTesbihat,
      incrementCustomZikir,
      toggleThreeMonthsDay,
      addMissedToQada,
      resetCustomZikir,
      addCustomZikir,
      updateSettings,
      toggleSetting,
      updateVirdProgressForDate,
      updateVirdProgress,
      advanceHatim,
      setHatimCurrentPage,
      toggleHatimJuz,
      toggleRestDay,
      resetHatim,
      addVirdGoal,
      removeVirdGoal,
      updateQada,
      completeTesbihatSession,
      bulkAddQada,
      bulkRemoveQada,
    },
  };
}
