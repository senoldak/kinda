// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from '@testing-library/preact';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { ErrorBoundary } from '../ErrorBoundary';

let shouldThrow = true;

function FlakyChild() {
  if (shouldThrow) {
    throw new Error('Synthetic render failure');
  }
  return <div data-testid="recovered">Recovered OK</div>;
}

describe('ErrorBoundary', () => {
  afterEach(() => {
    cleanup();
    vi.restoreAllMocks();
  });

  it('catches render errors and recovers on retry click', () => {
    vi.spyOn(console, 'error').mockImplementation(() => {});
    shouldThrow = true;

    render(
      <ErrorBoundary lang="tr">
        <FlakyChild />
      </ErrorBoundary>,
    );

    expect(screen.getByRole('alert')).toBeTruthy();
    expect(screen.getByText('Beklenmeyen bir hata oluştu')).toBeTruthy();

    shouldThrow = false;
    fireEvent.click(screen.getByRole('button', { name: 'Tekrar Dene' }));
    expect(screen.getByTestId('recovered').textContent).toBe('Recovered OK');
  });

  it('renders localized fallback in Arabic when lang="ar"', () => {
    vi.spyOn(console, 'error').mockImplementation(() => {});
    shouldThrow = true;

    render(
      <ErrorBoundary lang="ar">
        <FlakyChild />
      </ErrorBoundary>,
    );

    expect(screen.getByText('حدث خطأ غير متوقع')).toBeTruthy();
  });
});
