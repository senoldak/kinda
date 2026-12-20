import { describe, expect, it } from 'vitest';
import {
  CITIES,
  findNearestCity,
  findNearestCityAsync,
  loadAllCities,
  resolveCityById,
} from '../norwayCities';

describe('norwayCities & lazy city loader', () => {
  it('finds Oslo for Oslo coordinates synchronously', () => {
    const res = findNearestCity(59.9139, 10.7522);
    expect(res.city.id).toBe('NO0301');
    expect(res.distanceKm).toBe(0);
  });

  it('finds Istanbul for Istanbul coordinates synchronously', () => {
    const res = findNearestCity(41.0082, 28.9784);
    expect(res.city.id).toBe('TR-IST');
    expect(res.distanceKm).toBeLessThan(15);
  });

  it('lazy-loads extra Norwegian municipalities and resolves them by id', async () => {
    const all = await loadAllCities();
    expect(all.length).toBeGreaterThan(CITIES.length + 200);
    const extra = all[CITIES.length]!;
    const resolved = await resolveCityById(extra.id);
    expect(resolved.id).toBe(extra.id);

    const nearest = await findNearestCityAsync(extra.lat, extra.lon);
    expect(nearest.distanceKm).toBeLessThanOrEqual(5);
  });
});
