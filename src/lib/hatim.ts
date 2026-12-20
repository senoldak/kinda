import { formatDateKey } from './defaults';
import type { HatimState } from './types';

export const TOTAL_PAGES = 604;
export const TOTAL_JUZ = 30;
const MAX_ETA_DAYS = 36_500;
const MAX_HATIM_COMPLETED_COUNT = 10_000;

/**
 * Standard Madani Mushaf (604 pages) start page for each Juz (1–30).
 */
export const JUZ_START_PAGES: readonly number[] = [
  1, 22, 42, 62, 82, 102, 121, 142, 162, 182,
  201, 222, 242, 262, 282, 302, 322, 342, 362, 382,
  402, 422, 442, 462, 482, 502, 522, 542, 562, 582,
] as const;

export function getJuzEndPage(juz: number): number {
  if (juz < 1) return JUZ_START_PAGES[0]!;
  if (juz >= TOTAL_JUZ) return TOTAL_PAGES;
  return JUZ_START_PAGES[juz]! - 1;
}

export function getJuzForPage(page: number): number {
  if (page <= 1) return 1;
  if (page >= TOTAL_PAGES) return TOTAL_JUZ;
  for (let i = JUZ_START_PAGES.length - 1; i >= 0; i--) {
    if (page >= JUZ_START_PAGES[i]!) {
      return i + 1;
    }
  }
  return 1;
}

export function createInitialHatim(startedAt?: string): HatimState {
  return {
    currentPage: 0,
    completedJuz: [],
    completedCount: 0,
    ...(startedAt ? { startedAt } : {}),
  };
}

export function normalizeHatim(hatim?: HatimState): HatimState {
  if (!hatim) return createInitialHatim();
  const currentPage = Math.max(0, Math.min(TOTAL_PAGES, Math.floor(hatim.currentPage || 0)));
  const juzSet = new Set<number>();
  if (Array.isArray(hatim.completedJuz)) {
    for (const j of hatim.completedJuz) {
      if (Number.isInteger(j) && j >= 1 && j <= TOTAL_JUZ) {
        juzSet.add(j);
      }
    }
  }
  const completedJuz = Array.from(juzSet).sort((a, b) => a - b);
  const completedCount = Math.max(0, Math.min(MAX_HATIM_COMPLETED_COUNT, Math.floor(hatim.completedCount || 0)));
  const result: HatimState = {
    currentPage,
    completedJuz,
    completedCount,
  };
  if (
    typeof hatim.dailyPageTarget === 'number' &&
    Number.isFinite(hatim.dailyPageTarget) &&
    hatim.dailyPageTarget >= 1
  ) {
    result.dailyPageTarget = Math.min(TOTAL_PAGES, Math.floor(hatim.dailyPageTarget));
  }
  if (typeof hatim.startedAt === 'string' && hatim.startedAt.length > 0) {
    result.startedAt = hatim.startedAt;
  }
  return result;
}

export interface HatimProgress {
  currentPage: number;
  totalPages: number;
  percent: number;
  completedJuzCount: number;
  remainingPages: number;
  activeJuz: number;
  isComplete: boolean;
}

export function getHatimProgress(hatim?: HatimState): HatimProgress {
  const state = normalizeHatim(hatim);
  const remainingPages = Math.max(0, TOTAL_PAGES - state.currentPage);
  const percent = Math.min(100, Math.round((state.currentPage / TOTAL_PAGES) * 100));
  const isComplete = state.currentPage >= TOTAL_PAGES || state.completedJuz.length === TOTAL_JUZ;
  const activeJuz = state.currentPage >= TOTAL_PAGES ? TOTAL_JUZ : getJuzForPage(state.currentPage + 1);
  return {
    currentPage: state.currentPage,
    totalPages: TOTAL_PAGES,
    percent,
    completedJuzCount: state.completedJuz.length,
    remainingPages,
    activeJuz,
    isComplete,
  };
}

export interface HatimEta {
  daysLeft: number;
  estimatedDateKey: string;
}

export function estimateCompletion(
  remainingPages: number,
  dailyPace: number,
  fromDate: Date = new Date(),
): HatimEta | null {
  if (remainingPages <= 0) return null;
  if (!Number.isFinite(dailyPace) || dailyPace <= 0) return null;
  const daysLeft = Math.ceil(remainingPages / dailyPace);
  if (!Number.isFinite(daysLeft) || daysLeft <= 0 || daysLeft > MAX_ETA_DAYS) return null;
  const target = new Date(fromDate.getFullYear(), fromDate.getMonth(), fromDate.getDate() + daysLeft);
  if (Number.isNaN(target.getTime())) return null;
  return {
    daysLeft,
    estimatedDateKey: formatDateKey(target),
  };
}

function syncCompletedJuzFromPage(currentPage: number, existing: number[]): number[] {
  const juzSet = new Set(existing);
  for (let j = 1; j <= TOTAL_JUZ; j++) {
    const end = getJuzEndPage(j);
    if (currentPage >= end) {
      juzSet.add(j);
    }
  }
  return Array.from(juzSet).sort((a, b) => a - b);
}

export function advanceHatimPages(hatim: HatimState | undefined, delta: number): HatimState {
  const state = normalizeHatim(hatim);
  if (!Number.isFinite(delta) || delta === 0) return state;
  return setHatimPage(state, state.currentPage + Math.round(delta));
}

export function setHatimPage(hatim: HatimState | undefined, page: number): HatimState {
  const state = normalizeHatim(hatim);
  if (!Number.isFinite(page)) return state;
  const nextPage = Math.max(0, Math.min(TOTAL_PAGES, Math.round(page)));
  const completedJuz =
    nextPage >= state.currentPage
      ? syncCompletedJuzFromPage(nextPage, state.completedJuz)
      : state.completedJuz.filter((j) => getJuzEndPage(j) <= nextPage);
  return {
    ...state,
    currentPage: nextPage,
    completedJuz,
  };
}

export function toggleJuz(hatim: HatimState | undefined, juz: number): HatimState {
  const state = normalizeHatim(hatim);
  if (!Number.isInteger(juz) || juz < 1 || juz > TOTAL_JUZ) return state;
  const has = state.completedJuz.includes(juz);
  if (has) {
    const nextJuz = state.completedJuz.filter((j) => j !== juz);
    const nextPage = Math.min(state.currentPage, JUZ_START_PAGES[juz - 1]! - 1);
    return {
      ...state,
      completedJuz: nextJuz,
      currentPage: Math.max(0, nextPage),
    };
  }
  const nextJuz = Array.from(new Set([...state.completedJuz, juz])).sort((a, b) => a - b);
  const nextPage = Math.max(state.currentPage, getJuzEndPage(juz));
  return {
    ...state,
    completedJuz: nextJuz,
    currentPage: Math.min(TOTAL_PAGES, nextPage),
  };
}

export function completeAndResetHatim(hatim: HatimState | undefined, todayKey: string): HatimState {
  const state = normalizeHatim(hatim);
  return {
    currentPage: 0,
    completedJuz: [],
    completedCount: Math.min(MAX_HATIM_COMPLETED_COUNT, state.completedCount + 1),
    startedAt: todayKey,
    ...(state.dailyPageTarget ? { dailyPageTarget: state.dailyPageTarget } : {}),
  };
}
