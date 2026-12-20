// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/preact';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { createInitialState } from '../../lib/defaults';
import { SettingsView } from '../SettingsView';

describe('SettingsView', () => {
  afterEach(() => {
    cleanup();
    vi.restoreAllMocks();
  });

  it('updates language and lazy-loads extra Norwegian municipalities when city picker opens', async () => {
    const onUpdateSettings = vi.fn();
    const state = createInitialState();
    state.settings.lang = 'tr';

    render(
      <SettingsView
        state={state}
        onUpdateSettings={onUpdateSettings}
        onBack={() => {}}
      />,
    );

    fireEvent.click(screen.getByRole('radio', { name: 'العربية' }));
    expect(onUpdateSettings).toHaveBeenCalledWith({ lang: 'ar' });

    fireEvent.click(screen.getByRole('button', { name: /Moss/i }));

    const searchInput = await screen.findByPlaceholderText(/Şehir veya ülke ara/i);
    fireEvent.input(searchInput, { target: { value: 'Kautokeino' } });

    await waitFor(() => {
      expect(screen.getByText(/Kautokeino/i)).toBeTruthy();
    });
  });
});
