import type { DayRecord, VirdlyState, QadaKey } from './types';

/** The five daily prayers that bulk qada operations apply to (witr is handled manually). */
export const QADA_PRAYER_KEYS = ['fajr', 'dhuhr', 'asr', 'maghrib', 'isha'] as const;

export const QADA_KEYS: readonly QadaKey[] = [...QADA_PRAYER_KEYS, 'witr'];

export type QadaCounts = Record<QadaKey, number>;
export type QadaPrayerKey = (typeof QADA_PRAYER_KEYS)[number];

export type QadaBulkMode = 'add' | 'remove';

export interface BulkQadaResult {
  qada: QadaCounts;
  /** Actual amount completed per prayer (only populated for 'remove'). */
  paid: Partial<Record<QadaKey, number>>;
  paidTotal: number;
}

export interface QadaHistoryEntry {
  date: string;
  total: number;
  byPrayer: Partial<Record<QadaKey, number>>;
  /** True when the day only carries the legacy total (`qadaPrayed`) with no breakdown. */
  legacyOnly: boolean;
}

export interface QadaStats {
  paidByPrayer: QadaCounts;
  paidTotal: number;
  history: QadaHistoryEntry[];
}

export function createEmptyQada(): QadaCounts {
  return { fajr: 0, dhuhr: 0, asr: 0, maghrib: 0, isha: 0, witr: 0 };
}

const MAX_QADA_COUNT = 1_000_000;

function toCount(value: unknown): number {
  if (typeof value !== 'number' || !Number.isFinite(value) || value <= 0) return 0;
  return Math.min(MAX_QADA_COUNT, Math.floor(value));
}

export function normalizeQada(
  value: Partial<Record<QadaKey, number>> | undefined | null,
): QadaCounts {
  const next = createEmptyQada();
  if (!value || typeof value !== 'object') return next;
  for (const key of QADA_KEYS) {
    next[key] = toCount(value[key]);
  }
  return next;
}

/**
 * Adds or removes the same number of days for the five daily prayers.
 * Witr is never touched by bulk operations. Removal clamps at zero and reports
 * how many prayers were actually marked as paid.
 */
export function applyBulkQada(
  current: Partial<Record<QadaKey, number>> | undefined | null,
  days: number,
  mode: QadaBulkMode,
): BulkQadaResult {
  const qada = normalizeQada(current);
  const amount = toCount(days);
  const paid: Partial<Record<QadaKey, number>> = {};
  let paidTotal = 0;

  if (amount === 0) return { qada, paid, paidTotal };

  if (mode === 'add') {
    for (const key of QADA_PRAYER_KEYS) {
      qada[key] = Math.min(MAX_QADA_COUNT, qada[key] + amount);
    }
    return { qada, paid, paidTotal };
  }

  for (const key of QADA_PRAYER_KEYS) {
    const actual = Math.min(qada[key], amount);
    if (actual > 0) {
      qada[key] -= actual;
      paid[key] = actual;
      paidTotal += actual;
    }
  }
  return { qada, paid, paidTotal };
}

/** Records qada prayers completed on a day, keeping the legacy total in sync. */
export function recordQadaPaid(day: DayRecord, key: QadaKey, count: number = 1): DayRecord {
  const amount = toCount(count);
  if (amount === 0) return day;
  const byPrayer: Partial<Record<QadaKey, number>> = {
    ...(day.qadaPrayedByPrayer ?? {}),
    [key]: Math.min(MAX_QADA_COUNT, toCount(day.qadaPrayedByPrayer?.[key]) + amount),
  };
  return {
    ...day,
    qadaPrayed: Math.min(MAX_QADA_COUNT, toCount(day.qadaPrayed) + amount),
    qadaPrayedByPrayer: byPrayer,
  };
}

/** Aggregates per-prayer qada progress and a date-descending payment history. */
export function getQadaStats(state: VirdlyState): QadaStats {
  const paidByPrayer = createEmptyQada();
  let paidTotal = 0;
  const history: QadaHistoryEntry[] = [];

  for (const [date, day] of Object.entries(state.days ?? {})) {
    if (!day) continue;
    const byPrayer: Partial<Record<QadaKey, number>> = {};
    let sum = 0;

    if (day.qadaPrayedByPrayer && typeof day.qadaPrayedByPrayer === 'object') {
      for (const key of QADA_KEYS) {
        const amount = toCount(day.qadaPrayedByPrayer[key]);
        if (amount > 0) {
          byPrayer[key] = amount;
          sum += amount;
        }
      }
    }

    if (sum === 0) {
      sum = toCount(day.qadaPrayed);
    }

    if (sum === 0) continue;

    for (const key of QADA_KEYS) {
      const amount = byPrayer[key] ?? 0;
      if (amount > 0) paidByPrayer[key] += amount;
    }
    paidTotal += sum;
    history.push({
      date,
      total: sum,
      byPrayer,
      legacyOnly: Object.keys(byPrayer).length === 0,
    });
  }

  history.sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0));
  return { paidByPrayer, paidTotal, history };
}
