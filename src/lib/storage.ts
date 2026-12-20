import { createInitialState } from './defaults';
import type { KindaState } from './types';

export const STORAGE_KEY = 'kinda_state_v1';
const MAX_IMPORT_BYTES = 512 * 1024;
const VALID_LANGS = new Set(['tr', 'nb', 'ar']);

function isPlainObject(v: unknown): v is Record<string, unknown> {
  return Boolean(v) && typeof v === 'object' && !Array.isArray(v);
}

function isFiniteNonNeg(v: unknown): v is number {
  return typeof v === 'number' && Number.isFinite(v) && v >= 0 && v <= 1_000_000;
}

export function isValidState(value: unknown): value is KindaState {
  if (!isPlainObject(value)) return false;
  if (value.version !== 1) return false;
  if (!isPlainObject(value.settings)) return false;
  if (
    value.settings.lang !== undefined &&
    (typeof value.settings.lang !== 'string' || !VALID_LANGS.has(value.settings.lang))
  ) {
    return false;
  }

  if (!Array.isArray(value.virdGoals) || value.virdGoals.length > 200) return false;
  for (const g of value.virdGoals) {
    if (
      !isPlainObject(g) ||
      typeof g.id !== 'string' ||
      typeof g.title !== 'string' ||
      typeof g.unit !== 'string' ||
      !isFiniteNonNeg(g.target)
    ) {
      return false;
    }
  }

  if (!Array.isArray(value.habits) || value.habits.length > 200) return false;
  for (const h of value.habits) {
    if (!isPlainObject(h) || typeof h.id !== 'string' || typeof h.title !== 'string') {
      return false;
    }
  }

  if (!Array.isArray(value.customZikirs) || value.customZikirs.length > 200) return false;
  for (const z of value.customZikirs) {
    if (
      !isPlainObject(z) ||
      typeof z.id !== 'string' ||
      typeof z.title !== 'string' ||
      !isFiniteNonNeg(z.target)
    ) {
      return false;
    }
  }

  if (!isPlainObject(value.days)) return false;
  for (const [k, d] of Object.entries(value.days)) {
    if (k === '__proto__' || k === 'constructor' || k === 'prototype') return false;
    if (
      !isPlainObject(d) ||
      typeof d.date !== 'string' ||
      !isPlainObject(d.prayers) ||
      !isPlainObject(d.tesbihat) ||
      !isPlainObject(d.customZikirCounts) ||
      !isPlainObject(d.virdProgress) ||
      !Array.isArray(d.habitsDone)
    ) {
      return false;
    }
    if (d.qadaPrayed !== undefined && !isFiniteNonNeg(d.qadaPrayed)) {
      return false;
    }
  }

  return true;
}

export function loadState(): KindaState {
  if (typeof window === 'undefined' || !window.localStorage) {
    return createInitialState();
  }
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return createInitialState();
    const parsed: unknown = JSON.parse(raw);
    if (isValidState(parsed)) {
      return parsed;
    }
    return createInitialState();
  } catch {
    return createInitialState();
  }
}

export function saveState(state: KindaState): void {
  if (typeof window === 'undefined' || !window.localStorage) return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore quota errors gracefully
  }
}

export function exportStateJson(state: KindaState): string {
  return JSON.stringify(state, null, 2);
}

export function parseImportedState(raw: string): KindaState | null {
  if (typeof raw !== 'string' || raw.length > MAX_IMPORT_BYTES) return null;
  try {
    const parsed: unknown = JSON.parse(raw);
    if (!isValidState(parsed)) return null;
    return parsed;
  } catch {
    return null;
  }
}
