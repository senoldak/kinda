import { createInitialState } from './defaults';
import type { KindaState } from './types';

export const STORAGE_KEY = 'kinda_state_v1';

export function isValidState(value: unknown): value is KindaState {
  if (!value || typeof value !== 'object') return false;
  const candidate = value as Partial<KindaState>;
  return (
    candidate.version === 1 &&
    typeof candidate.settings === 'object' &&
    candidate.settings !== null &&
    Array.isArray(candidate.virdGoals) &&
    Array.isArray(candidate.habits) &&
    Array.isArray(candidate.customZikirs) &&
    typeof candidate.days === 'object' &&
    candidate.days !== null
  );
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
  try {
    const parsed: unknown = JSON.parse(raw);
    if (!isValidState(parsed)) return null;
    return parsed;
  } catch {
    return null;
  }
}
