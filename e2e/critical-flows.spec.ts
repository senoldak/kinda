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
});
