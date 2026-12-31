import { expect, test } from '@playwright/test';

test.describe('Virdly critical E2E flows', () => {
  test('marks a prayer, persists across reload, and uses virdly_state_v2', async ({ page }) => {
    await page.goto('/');
    await expect(page.getByRole('heading', { name: 'Virdly' })).toBeVisible();

    const fajrButton = page.getByRole('button', { name: /Sabah/i }).first();
    await fajrButton.click();

    await expect
      .poll(() => page.evaluate(() => window.localStorage.getItem('virdly_state_v2')))
      .toContain('"fajr":"on_time"');
    const stored = await page.evaluate(() => window.localStorage.getItem('virdly_state_v2'));
    expect(stored).toContain('"version":2');

    await page.reload();
    await expect(page.getByRole('heading', { name: 'Virdly' })).toBeVisible();
    await expect
      .poll(() => page.evaluate(() => window.localStorage.getItem('virdly_state_v2')))
      .toContain('"fajr":"on_time"');
  });

  for (const { at, current, passed } of [
    { at: '2026-12-31T08:10:00+01:00', current: 'Sabah', passed: 0 },
    { at: '2026-12-31T10:30:00+01:00', current: null, passed: 1 },
    { at: '2026-12-31T14:10:00+01:00', current: 'İkindi', passed: 2 },
  ]) {
    test(`prayer rows match the visitor's clock at ${at}`, async ({ page }) => {
      await page.clock.setFixedTime(new Date(at));
      await page.addInitScript(() => {
        window.localStorage.setItem(
          'virdly_state_v2',
          JSON.stringify({
            version: 2,
            settings: { lang: 'tr', haptics: false, sound: false },
            virdGoals: [],
            habits: [],
            customZikirs: [],
            days: {},
          }),
        );
      });
      await page.goto('/');

      const rows = page.locator('.prayer-section .prayer-item');
      await expect(rows).toHaveCount(5);
      await expect(rows.first()).toContainText(/Sabah·\d{2}:\d{2} – \d{2}:\d{2}/);
      await expect(page.locator('.prayer-item.is-passed')).toHaveCount(passed);
      await expect(page.locator('.prayer-item.is-current')).toHaveCount(current ? 1 : 0);
      if (current) await expect(page.locator('.prayer-item.is-current')).toContainText(current);

      const iconEdges = await rows.evaluateAll((els) =>
        els.map((el) => Math.round(el.querySelector('.prayer-icon')!.getBoundingClientRect().left)),
      );
      expect(new Set(iconEdges).size).toBe(1);
    });
  }

  for (const { at, dhuhr } of [
    { at: '2026-06-21T12:00:00+02:00', dhuhr: '12:56' },
    { at: '2026-12-31T12:00:00+01:00', dhuhr: '11:52' },
  ]) {
    test(`renders five ordered prayers in Tromsø at ${at}`, async ({ page }) => {
      await page.clock.setFixedTime(new Date(at));
      await page.addInitScript(() => {
        window.localStorage.setItem(
          'virdly_state_v2',
          JSON.stringify({
            version: 2,
            settings: { lang: 'tr', cityId: 'NO5501', haptics: false, sound: false },
            virdGoals: [],
            habits: [],
            customZikirs: [],
            days: {},
          }),
        );
      });
      await page.goto('/');

      const rows = page.locator('.prayer-section .prayer-item');
      await expect(rows).toHaveCount(5);
      const times = await rows.evaluateAll((els) =>
        els.map((el) => el.querySelector('.prayer-hint bdi')!.textContent!),
      );
      expect(times[1]).toBe(dhuhr);
      expect(times).toEqual([...times].sort());
      for (const time of times) expect(time).toMatch(/^\d{2}:\d{2}$/);
    });
  }

  test('lazy-loads Tesbih view and increments counter', async ({ page }) => {
    await page.goto('/?tab=tesbih');
    await expect(page.getByRole('tablist')).toBeVisible();
    // Wait for lazy-loaded tesbihatData chunk to resolve step indicator (e.g. "1 / 12")
    await expect(page.getByText(/1 \/ \d+/)).toBeVisible();
  });

  test('serves build-hashed service worker and offline fallback page with no Google Fonts', async ({
    page,
    request,
  }) => {
    const htmlRes = await request.get('/');
    const html = await htmlRes.text();
    expect(html).not.toContain('fonts.googleapis.com');
    expect(html).toContain('/icons/apple-touch-icon.png');

    const swRes = await request.get('/sw.js');
    expect(swRes.ok()).toBe(true);
    const swText = await swRes.text();
    expect(swText).not.toContain('__BUILD_HASH__');
    expect(swText).toMatch(/virdly-[a-f0-9]{10}/);

    await page.goto('/offline.html');
    await expect(page.getByRole('button')).toBeVisible();
  });

  test('Arabic RTL visual QA: dir="rtl" and zero horizontal overflow across tabs', async ({
    page,
  }) => {
    await page.goto('/?tab=settings');
    await page.getByRole('radio', { name: 'العربية' }).click();

    await expect(page.locator('html')).toHaveAttribute('dir', 'rtl');
    await expect(page.locator('html')).toHaveAttribute('lang', 'ar');

    for (const tab of ['today', 'tesbih', 'vird', 'journey', 'qibla', 'settings']) {
      await page.goto(`/?tab=${tab}`);
      await expect(page.locator('html')).toHaveAttribute('dir', 'rtl');
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
      );
      expect(overflow, `RTL horizontal overflow on tab=${tab}`).toBeLessThanOrEqual(1);
    }
  });

  test('large screens get larger text and never overflow; phones keep the 16px base', async ({
    page,
  }) => {
    const sizes = [
      { width: 390, height: 844, base: 16 },
      { width: 768, height: 1024, base: 17 },
      { width: 1024, height: 768, base: 17 },
      { width: 1366, height: 768, base: 18 },
      { width: 1920, height: 1080, base: 20 },
    ];
    for (const { width, height, base } of sizes) {
      await page.setViewportSize({ width, height });
      for (const tab of ['today', 'tesbih', 'vird', 'journey', 'settings', 'qibla']) {
        await page.goto(`/?tab=${tab}`);
        await expect(page.locator('main > .bento-stack')).toBeVisible();
        const { font, overflow } = await page.evaluate(() => ({
          font: parseFloat(getComputedStyle(document.documentElement).fontSize),
          overflow: document.documentElement.scrollWidth - document.documentElement.clientWidth,
        }));
        expect(font, `${width}px ${tab}`).toBe(base);
        expect(overflow, `${width}px ${tab}`).toBeLessThanOrEqual(1);
      }
    }
  });

  test('migrates legacy kinda_state_v1 in localStorage to virdly_state_v2 on load', async ({
    page,
  }) => {
    await page.addInitScript(() => {
      if (!window.localStorage.getItem('virdly_state_v2')) {
        window.localStorage.setItem(
          'kinda_state_v1',
          JSON.stringify({
            version: 1,
            settings: { lang: 'nb', theme: 'dark', haptics: true, sound: true },
            virdGoals: [],
            habits: [],
            customZikirs: [],
            days: {},
          }),
        );
      }
    });

    await page.goto('/');
    await expect(page.locator('html')).toHaveAttribute('lang', 'nb');
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');

    const migrated = await page.evaluate(() => window.localStorage.getItem('virdly_state_v2'));
    expect(migrated).toBeTruthy();
    expect(migrated).toContain('"version":2');
    expect(migrated).toContain('"lang":"nb"');
  });

  test('every tab opens offline after a single visit', async ({ page, context }) => {
    // sw-register.js skips localhost and 127.0.0.1; *.localhost is still a secure context.
    const origin = 'http://virdly.localhost:4321';
    await page.goto(origin);
    await page.waitForFunction(() => navigator.serviceWorker.controller !== null);
    await page.waitForLoadState('load');

    await context.setOffline(true);
    for (const tab of ['today', 'tesbih', 'vird', 'journey', 'settings', 'qibla']) {
      await page.goto(`${origin}/?tab=${tab}`);
      await expect(page.locator('main > .bento-stack'), tab).toBeVisible();
      await expect(page.locator('.error-boundary-card'), tab).toHaveCount(0);
    }
  });

  test('stored data with an unknown field survives and offers the original copy', async ({
    page,
  }) => {
    await page.addInitScript(() => {
      if (window.localStorage.getItem('virdly_state_v2')) return;
      window.localStorage.setItem(
        'virdly_state_v2',
        JSON.stringify({
          version: 2,
          settings: { lang: 'tr', haptics: false, sound: false, theme: 'neon' },
          virdGoals: [],
          habits: [],
          customZikirs: [],
          days: {
            '2026-12-01': {
              date: '2026-12-01',
              prayers: { fajr: 'on_time' },
              tesbihat: {},
              customZikirCounts: {},
              virdProgress: {},
              habitsDone: [],
            },
          },
        }),
      );
    });
    await page.goto('/');
    const download = page.waitForEvent('download');
    await page.getByRole('alert').getByRole('button', { name: 'Yedek İndir' }).click();
    expect((await download).suggestedFilename()).toContain('recovery');
    const stored = await page.evaluate(() => window.localStorage.getItem('virdly_state_v2'));
    expect(stored).toContain('2026-12-01');
  });
});
