// @vitest-environment jsdom
import { act, cleanup, renderHook } from '@testing-library/preact';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { STORAGE_KEY } from '../storage';
import type { VirdlyState } from '../types';
import { useVirdlyState } from '../useVirdlyState';
import { installMemoryStorage } from './memoryStorage';

function setup() {
  const { result } = renderHook(() => useVirdlyState());
  return result;
}

function stored(): VirdlyState {
  return JSON.parse(window.localStorage.getItem(STORAGE_KEY)!) as VirdlyState;
}

describe('useVirdlyState', () => {
  beforeEach(() => {
    installMemoryStorage();
    vi.useFakeTimers();
    vi.setSystemTime(new Date(2026, 11, 30, 23, 59, 50));
  });

  afterEach(() => {
    cleanup();
    vi.useRealTimers();
  });

  it('moves to the new day while the app stays open past midnight', () => {
    const result = setup();
    expect(result.current.todayKey).toBe('2026-12-30');
    act(() => {
      vi.advanceTimersByTime(12_000);
    });
    expect(result.current.todayKey).toBe('2026-12-31');
  });

  it('moves to the new day as soon as a suspended app becomes visible', () => {
    const result = setup();
    act(() => {
      vi.setSystemTime(new Date(2026, 11, 31, 8, 30));
      document.dispatchEvent(new Event('visibilitychange'));
    });
    act(() => result.current.actions.setPrayer(result.current.todayKey, 'fajr', 'on_time'));
    expect(Object.keys(stored().days)).toEqual(['2026-12-31']);
  });

  it('exposes the unreadable copy when stored data had to be repaired', () => {
    window.localStorage.setItem(STORAGE_KEY, '{"version":2');
    expect(setup().current.unreadableRaw).toBe('{"version":2');
  });

  it('records paid qada on today and never goes below zero', () => {
    const result = setup();
    act(() => result.current.actions.bulkAddQada(2));
    act(() => result.current.actions.updateQada('fajr', -5));
    expect(result.current.state.qada?.fajr).toBe(0);
    expect(result.current.day.qadaPrayedByPrayer).toEqual({ fajr: 2 });
    act(() => result.current.actions.bulkRemoveQada(7));
    expect(result.current.day.qadaPrayed).toBe(10);
  });

  it('transfers missed prayers to the qada ledger only once', () => {
    const result = setup();
    act(() => result.current.actions.setPrayer('2026-12-29', 'fajr', 'on_time'));
    act(() => result.current.actions.addMissedToQada('2026-12-29'));
    act(() => result.current.actions.addMissedToQada('2026-12-29'));
    expect(result.current.state.qada).toEqual({
      fajr: 0, dhuhr: 1, asr: 1, maghrib: 1, isha: 1, witr: 0,
    });
  });

  it('advances the hatim only by the pages actually applied', () => {
    const result = setup();
    act(() => result.current.actions.updateVirdProgress('quran-pages', 3));
    act(() => result.current.actions.updateVirdProgress('quran-pages', -10));
    expect(result.current.day.virdProgress['quran-pages']).toBe(0);
    expect(result.current.state.hatim?.currentPage).toBe(0);
  });

  it('caps tesbihat at 33 and ignores unsafe ids', () => {
    const result = setup();
    act(() => {
      for (let i = 0; i < 40; i += 1) result.current.actions.incrementTesbihat('subhanallah');
      result.current.actions.incrementCustomZikir('__proto__', 5);
      result.current.actions.toggleHabit('2026-12-30', 'constructor');
    });
    expect(result.current.day.tesbihat.subhanallah).toBe(33);
    expect(result.current.day.customZikirCounts).toEqual({});
    expect(result.current.day.habitsDone).toEqual([]);
  });
});
