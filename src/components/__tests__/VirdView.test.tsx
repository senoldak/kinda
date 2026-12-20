// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from '@testing-library/preact';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { createEmptyDay, createInitialState } from '../../lib/defaults';
import { VirdView } from '../VirdView';

describe('VirdView goals, sub-tabs, and Asma ul-Husna filter', () => {
  afterEach(() => {
    cleanup();
    vi.restoreAllMocks();
  });

  it('switches to Asma ul-Husna sub-tab and filters names by search query', () => {
    const state = createInitialState();
    state.settings.lang = 'tr';
    const day = createEmptyDay('2026-12-20');
    const onUpdateVirdProgress = vi.fn();

    render(
      <VirdView
        state={state}
        day={day}
        onUpdateVirdProgress={onUpdateVirdProgress}
        onAddVirdGoal={() => {}}
        onRemoveVirdGoal={() => {}}
        onToggleHabit={() => {}}
        onAddHabit={() => {}}
        onRemoveHabit={() => {}}
        onToggleThreeMonthsDay={() => {}}
        onAdvanceHatimPages={() => {}}
        onSetHatimPage={() => {}}
        onToggleHatimJuz={() => {}}
        onResetHatim={() => {}}
      />,
    );

    const asmaTab = screen.getByRole('tab', { name: /Esmâü’l-Hüsnâ/i });
    fireEvent.click(asmaTab);

    const search = screen.getByPlaceholderText(/İsim veya anlam ara/i);
    fireEvent.input(search, { target: { value: 'Er-Rahmân' } });

    expect(screen.getByText('Er-Rahmân')).toBeTruthy();
    expect(screen.queryByText('Es-Sabûr')).toBeNull();
  });
});
