// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/preact';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { STORAGE_KEY } from '../../lib/storage';
import { VirdlyApp } from '../VirdlyApp';

function createMemoryStorage() {
  const store = new Map<string, string>();
  return {
    getItem: vi.fn((k: string) => store.get(k) ?? null),
    setItem: vi.fn((k: string, v: string) => {
      store.set(k, String(v));
    }),
    removeItem: vi.fn((k: string) => {
      store.delete(k);
    }),
    clear: vi.fn(() => {
      store.clear();
    }),
    key: vi.fn((i: number) => [...store.keys()][i] ?? null),
    get length() {
      return store.size;
    },
  };
}

describe('VirdlyApp integration', () => {
  let memStorage: ReturnType<typeof createMemoryStorage>;

  beforeEach(() => {
    memStorage = createMemoryStorage();
    Object.defineProperty(window, 'localStorage', {
      value: memStorage,
      configurable: true,
      writable: true,
    });
    window.history.replaceState({}, '', '/');
  });

  afterEach(() => {
    cleanup();
    vi.restoreAllMocks();
  });

  it('renders TodayView and persists prayer toggle to virdly_state_v2', async () => {
    render(<VirdlyApp />);

    expect(screen.getByRole('heading', { name: 'Virdly' })).toBeTruthy();

    const fajrBtn = screen.getByRole('button', { name: /Sabah/i });
    fireEvent.click(fajrBtn);

    await waitFor(() => {
      const raw = memStorage.getItem(STORAGE_KEY);
      expect(raw).toBeTruthy();
      expect(raw).toContain('"version":2');
      expect(raw).toContain('"fajr":"on_time"');
    });
  });

  it('shows storage quota warning banner when localStorage throws QuotaExceededError', async () => {
    const quotaErr = new Error('Quota exceeded');
    quotaErr.name = 'QuotaExceededError';
    memStorage.setItem.mockImplementation(() => {
      throw quotaErr;
    });

    render(<VirdlyApp />);

    await waitFor(() => {
      expect(screen.getByRole('alert')).toBeTruthy();
      expect(screen.getByText(/depolama alanı doldu/i)).toBeTruthy();
    });
  });

  it('shows SW update banner when virdly:sw-update fires and posts SKIP_WAITING on click', async () => {
    render(<VirdlyApp />);

    const postMessage = vi.fn();
    const fakeReg = { waiting: { postMessage } } as unknown as ServiceWorkerRegistration;
    window.dispatchEvent(
      new CustomEvent('virdly:sw-update', { detail: { registration: fakeReg } }),
    );

    const updateBtn = await screen.findByRole('button', { name: 'Güncelle' });
    fireEvent.click(updateBtn);
    expect(postMessage).toHaveBeenCalledWith({ type: 'SKIP_WAITING' });
  });
});
