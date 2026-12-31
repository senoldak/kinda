// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen, waitFor, within } from '@testing-library/preact';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { createEmptyDay, createInitialState } from '../../lib/defaults';
import { installMemoryStorage } from '../../lib/__tests__/memoryStorage';
import { STORAGE_KEY } from '../../lib/storage';
import type { VirdlyState } from '../../lib/types';
import { VirdlyApp } from '../VirdlyApp';

function stored(): VirdlyState {
  return JSON.parse(window.localStorage.getItem(STORAGE_KEY)!) as VirdlyState;
}

describe('yesterday’s missed prayers', () => {
  beforeEach(() => {
    installMemoryStorage();
    vi.useFakeTimers({ toFake: ['Date'] });
    vi.setSystemTime(new Date(2026, 11, 31, 14, 10));
    window.history.replaceState({}, '', '/');
    const state = createInitialState();
    state.settings.lang = 'tr';
    const yesterday = createEmptyDay('2026-12-30');
    yesterday.prayers.fajr = 'on_time';
    state.days['2026-12-30'] = yesterday;
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  });

  afterEach(() => {
    cleanup();
    vi.useRealTimers();
  });

  it('can be corrected in the day sheet, which edits that day and not today', async () => {
    render(<VirdlyApp />);
    const pending = await screen.findByRole('region', { name: /kaza|kılınmayan|dün/i });
    fireEvent.click(within(pending).getAllByRole('button')[1]!);

    const sheet = await screen.findByRole('dialog');
    fireEvent.click(within(sheet).getByRole('button', { name: /Öğle/ }));

    await waitFor(() => expect(stored().days['2026-12-30']?.prayers.dhuhr).toBe('on_time'));
    expect(stored().days['2026-12-31']).toBeUndefined();
  });

  it('move to the qada ledger once and then stop being offered', async () => {
    render(<VirdlyApp />);
    const pending = await screen.findByRole('region', { name: /kaza|kılınmayan|dün/i });
    fireEvent.click(within(pending).getAllByRole('button')[0]!);

    await waitFor(() => expect(stored().qada).toMatchObject({ fajr: 0, dhuhr: 1, isha: 1 }));
    expect(document.querySelector('.pending-qada')).toBeNull();
  });
});
