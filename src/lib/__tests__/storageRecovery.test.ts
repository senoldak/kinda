// @vitest-environment jsdom
import { beforeEach, describe, expect, it } from 'vitest';
import { createEmptyDay, createInitialState } from '../defaults';
import {
  MAX_DAYS,
  STORAGE_KEY,
  UNREADABLE_STATE_KEY,
  exportStateJson,
  isValidState,
  loadState,
  parseImportedState,
} from '../storage';
import type { DayRecord, VirdlyState } from '../types';
import { installMemoryStorage } from './memoryStorage';

function dateKey(index: number): string {
  return new Date(Date.UTC(2020, 0, 1) + index * 86_400_000).toISOString().slice(0, 10);
}

function fullDay(date: string): DayRecord {
  return {
    ...createEmptyDay(date),
    prayers: { fajr: 'on_time', dhuhr: 'on_time', asr: 'on_time', maghrib: 'on_time', isha: 'on_time' },
    tesbihat: { subhanallah: 33, alhamdulillah: 33, allahuakbar: 33 },
    customZikirCounts: { istighfar: 100, tevhid: 100, ihlas: 100 },
    virdProgress: { 'quran-pages': 2, salawat: 10 },
    habitsDone: ['parents', 'smile'],
    tesbihatSessionsDone: ['fajr'],
  };
}

function stateWithDays(count: number): VirdlyState {
  const state = createInitialState();
  for (let i = 0; i < count; i += 1) state.days[dateKey(i)] = fullDay(dateKey(i));
  return state;
}

type Loose = Record<string, any>;

describe('loading a stored state that fails validation', () => {
  beforeEach(() => {
    installMemoryStorage();
  });

  function loadBroken(mutate: (state: Loose) => void) {
    const broken = stateWithDays(10) as Loose;
    mutate(broken);
    const raw = JSON.stringify(broken);
    window.localStorage.setItem(STORAGE_KEY, raw);
    const result = loadState();
    expect(isValidState(result.state)).toBe(true);
    expect(result.unreadableRaw).toBe(raw);
    expect(window.localStorage.getItem(UNREADABLE_STATE_KEY)).toBe(raw);
    return result.state;
  }

  it('keeps every day when a setting is unknown, dropping only that setting', () => {
    const state = loadBroken((s) => {
      s.settings.theme = 'neon';
      s.settings.lang = 'nb';
    });
    expect(Object.keys(state.days)).toHaveLength(10);
    expect(state.settings.lang).toBe('nb');
    expect(state.settings.theme).toBe('light');
  });

  it('keeps the data written by a newer schema version', () => {
    const state = loadBroken((s) => {
      s.version = 3;
    });
    expect(Object.keys(state.days)).toHaveLength(10);
  });

  it('drops only the broken field of a broken day', () => {
    const state = loadBroken((s) => {
      s.days[dateKey(4)].tesbihat.subhanallah = 34;
    });
    expect(state.days[dateKey(4)]).toEqual({
      ...fullDay(dateKey(4)),
      tesbihat: { subhanallah: 0, alhamdulillah: 0, allahuakbar: 0 },
    });
    expect(state.days[dateKey(5)]).toEqual(fullDay(dateKey(5)));
  });

  it('drops only the broken item of a list and the broken key of a date map', () => {
    const state = loadBroken((s) => {
      s.habits.push(null);
      s.days['not-a-date'] = {};
    });
    expect(state.habits).toEqual(createInitialState().habits);
    expect(Object.keys(state.days)).toHaveLength(10);
  });

  it('keeps an intentionally empty list empty', () => {
    const state = loadBroken((s) => {
      s.habits = [];
      s.settings.theme = 'neon';
    });
    expect(state.habits).toEqual([]);
  });

  it('preserves text that is not JSON at all', () => {
    window.localStorage.setItem(STORAGE_KEY, '{"version":2,"days":{');
    const result = loadState();
    expect(result.state).toEqual(createInitialState());
    expect(window.localStorage.getItem(UNREADABLE_STATE_KEY)).toBe('{"version":2,"days":{');
  });

  it('does not report anything for a valid state', () => {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(stateWithDays(3)));
    const result = loadState();
    expect(result.unreadableRaw).toBeNull();
    expect(result.state).toEqual(stateWithDays(3));
    expect(window.localStorage.getItem(UNREADABLE_STATE_KEY)).toBeNull();
  });
});

describe('backup round trip', () => {
  it('re-imports the largest state the app accepts', () => {
    const state = stateWithDays(MAX_DAYS);
    expect(parseImportedState(exportStateJson(state))).toEqual(state);
  });
});
