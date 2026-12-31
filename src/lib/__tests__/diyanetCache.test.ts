// @vitest-environment jsdom
import { afterEach, beforeEach, expect, it, vi } from 'vitest';
import { getCityById } from '../norwayCities';
import { fetchDiyanetPrayerTimes } from '../prayerTimes';
import { installMemoryStorage } from './memoryStorage';

beforeEach(() => {
  installMemoryStorage();
});

afterEach(() => {
  vi.restoreAllMocks();
});

it('drops cached Diyanet times of past days and leaves everything else alone', async () => {
  const timings = { Fajr: '05:42', Sunrise: '07:12', Dhuhr: '12:55', Asr: '16:12', Maghrib: '18:48', Isha: '20:15' };
  vi.spyOn(globalThis, 'fetch').mockResolvedValue({
    ok: true,
    json: async () => ({ data: { timings } }),
  } as Response);
  const today = new Date();
  const tomorrow = new Date(today.getFullYear(), today.getMonth(), today.getDate() + 1);
  const store = window.localStorage;
  store.setItem('virdly_diyanet_TR-IST_2020-01-01_hanafi', '{}');
  store.setItem('virdly_diyanet_NO0301_2020-01-02_shafi', '{}');
  store.setItem('virdly_state_v2', 'state');

  const city = getCityById('TR-IST');
  await fetchDiyanetPrayerTimes(city, tomorrow);
  await fetchDiyanetPrayerTimes(city, today);

  const keys = Array.from({ length: store.length }, (_, i) => store.key(i)!);
  expect(keys.filter((k) => k.includes('_2020-'))).toEqual([]);
  expect(keys.filter((k) => k.startsWith('virdly_diyanet_'))).toHaveLength(2);
  expect(store.getItem('virdly_state_v2')).toBe('state');
});
