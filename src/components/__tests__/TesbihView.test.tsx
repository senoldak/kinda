// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/preact';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { createEmptyDay, createInitialState } from '../../lib/defaults';
import { TesbihView } from '../TesbihView';

describe('TesbihView lazy-loaded tesbihat & zikirmatik', () => {
  afterEach(() => {
    cleanup();
    vi.restoreAllMocks();
  });

  it('lazy-loads tesbihat steps, advances to next step, and adds a custom zikir', async () => {
    const state = createInitialState();
    state.settings.lang = 'tr';
    const day = createEmptyDay('2026-12-20');
    const onAddCustomZikir = vi.fn();

    render(
      <TesbihView
        state={state}
        day={day}
        onIncrementTesbihat={() => {}}
        onResetTesbihat={() => {}}
        onIncrementCustomZikir={() => {}}
        onResetCustomZikir={() => {}}
        onAddCustomZikir={onAddCustomZikir}
        onToggleSetting={() => {}}
      />,
    );

    await waitFor(() => {
      expect(screen.getByText(/^1 \/ \d+$/)).toBeTruthy();
    });

    fireEvent.click(screen.getByRole('button', { name: 'Sonraki adım' }));
    expect(screen.getByText(/^2 \/ \d+$/)).toBeTruthy();

    fireEvent.click(screen.getByRole('tab', { name: /Sayaç/i }));
    const titleInput = screen.getByPlaceholderText(/La havle/i);
    fireEvent.input(titleInput, { target: { value: 'Salavat-ı Şerife' } });
    fireEvent.submit(titleInput.closest('form')!);

    expect(onAddCustomZikir).toHaveBeenCalledWith('Salavat-ı Şerife', 33);
  });
});
