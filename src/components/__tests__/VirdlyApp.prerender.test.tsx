import renderToString from 'preact-render-to-string';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { VirdlyApp } from '../VirdlyApp';

describe('VirdlyApp prerender', () => {
  afterEach(() => {
    vi.useRealTimers();
  });

  it('emits the same markup whatever time the site was built', () => {
    vi.useFakeTimers();
    const renderAt = (iso: string) => {
      vi.setSystemTime(new Date(iso));
      return renderToString(<VirdlyApp />);
    };
    expect(renderAt('2026-12-31T04:00:00Z')).toBe(renderAt('2027-02-20T13:00:00Z'));
  });
});
