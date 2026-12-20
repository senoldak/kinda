import { createInitialState } from './defaults';
import type { VirdlyState, LegacyVirdlyStateV1 } from './types';

export const CURRENT_SCHEMA_VERSION = 2;
export const STORAGE_KEY = 'virdly_state_v2';
export const LEGACY_STORAGE_KEY = 'kinda_state_v1';

export const MAX_IMPORT_BYTES = 512 * 1024;
export const MAX_ARRAY_ITEMS = 200;
export const MAX_DAYS = 5000;
export const MAX_THREE_MONTHS_ENTRIES = 5000;
export const MAX_COUNT_VALUE = 1_000_000;
export const MAX_HATIM_COMPLETED_COUNT = 10_000;
const MAX_ID_LEN = 128;
const MAX_TITLE_LEN = 200;
const MAX_UNIT_LEN = 64;
const DATE_KEY_RE = /^\d{4}-\d{2}-\d{2}$/;

const FORBIDDEN_KEYS = new Set(['__proto__', 'constructor', 'prototype']);
const VALID_LANGS = new Set(['tr', 'nb', 'ar']);
const VALID_HIGH_LAT_RULES = new Set(['seventh', 'middle', 'angle']);
const VALID_PRAYER_KEYS = new Set(['fajr', 'dhuhr', 'asr', 'maghrib', 'isha']);
const VALID_PRAYER_STATUSES = new Set(['none', 'on_time']);
const VALID_TESBIHAT_KEYS = new Set(['subhanallah', 'alhamdulillah', 'allahuakbar']);
const VALID_QADA_KEYS = new Set(['fajr', 'dhuhr', 'asr', 'maghrib', 'isha', 'witr']);
const VALID_CALC_METHODS = new Set(['mwl_hanafi', 'diyanet']);
const VALID_ASR_SCHOOLS = new Set(['hanafi', 'shafi']);
const VALID_THEMES = new Set([
  'light',
  'sepia',
  'dark',
  'pop',
  'block',
  'arcade',
  'space',
  'sakura',
  'ocean',
  'matcha',
  'sunset',
  'retro',
]);
const VALID_FONTS = new Set(['sans', 'display', 'serif']);
const VALID_FONT_SCALES = new Set(['sm', 'md', 'lg']);

export type SaveResult =
  | { ok: true }
  | { ok: false; reason: 'quota' | 'unavailable' | 'unknown' };

function isPlainObject(v: unknown): v is Record<string, unknown> {
  if (!v || typeof v !== 'object' || Array.isArray(v)) return false;
  const proto = Object.getPrototypeOf(v);
  return proto === Object.prototype || proto === null;
}

function isSafeString(v: unknown, maxLen: number): v is string {
  return typeof v === 'string' && v.length <= maxLen;
}

export function isSafeId(v: unknown, maxLen: number = MAX_ID_LEN): v is string {
  return (
    typeof v === 'string' &&
    v.length > 0 &&
    v.length <= maxLen &&
    !FORBIDDEN_KEYS.has(v) &&
    !(v in Object.prototype)
  );
}

function isFiniteNonNeg(v: unknown, max: number = MAX_COUNT_VALUE): v is number {
  return typeof v === 'number' && Number.isFinite(v) && v >= 0 && v <= max;
}

function isNonNegInt(v: unknown, max: number = MAX_COUNT_VALUE): v is number {
  return isFiniteNonNeg(v, max) && Number.isInteger(v);
}

function hasForbiddenOwnKey(obj: Record<string, unknown>): boolean {
  for (const key of Object.keys(obj)) {
    if (FORBIDDEN_KEYS.has(key)) return true;
  }
  return false;
}

function isValidSettings(settings: unknown, requireBooleans: boolean): boolean {
  if (!isPlainObject(settings) || hasForbiddenOwnKey(settings)) return false;

  if (requireBooleans) {
    if (typeof settings.haptics !== 'boolean') return false;
    if (typeof settings.sound !== 'boolean') return false;
  } else {
    if (settings.haptics !== undefined && typeof settings.haptics !== 'boolean') return false;
    if (settings.sound !== undefined && typeof settings.sound !== 'boolean') return false;
  }

  if (settings.showArabic !== undefined && typeof settings.showArabic !== 'boolean') return false;
  if (settings.gamification !== undefined && typeof settings.gamification !== 'boolean') return false;
  if (settings.cityId !== undefined && !isSafeString(settings.cityId, 64)) return false;

  if (
    settings.lang !== undefined &&
    (typeof settings.lang !== 'string' || !VALID_LANGS.has(settings.lang))
  ) {
    return false;
  }
  if (
    settings.calcMethod !== undefined &&
    (typeof settings.calcMethod !== 'string' || !VALID_CALC_METHODS.has(settings.calcMethod))
  ) {
    return false;
  }
  if (
    settings.asrSchool !== undefined &&
    (typeof settings.asrSchool !== 'string' || !VALID_ASR_SCHOOLS.has(settings.asrSchool))
  ) {
    return false;
  }
  if (
    settings.theme !== undefined &&
    (typeof settings.theme !== 'string' || !VALID_THEMES.has(settings.theme))
  ) {
    return false;
  }
  if (
    settings.font !== undefined &&
    (typeof settings.font !== 'string' || !VALID_FONTS.has(settings.font))
  ) {
    return false;
  }
  if (
    settings.fontScale !== undefined &&
    (typeof settings.fontScale !== 'string' || !VALID_FONT_SCALES.has(settings.fontScale))
  ) {
    return false;
  }
  if (
    settings.hijriOffset !== undefined &&
    settings.hijriOffset !== -1 &&
    settings.hijriOffset !== 0 &&
    settings.hijriOffset !== 1
  ) {
    return false;
  }
  if (
    settings.highLatRule !== undefined &&
    (typeof settings.highLatRule !== 'string' || !VALID_HIGH_LAT_RULES.has(settings.highLatRule))
  ) {
    return false;
  }
  if (settings.timeOffsets !== undefined) {
    if (!isPlainObject(settings.timeOffsets) || hasForbiddenOwnKey(settings.timeOffsets)) {
      return false;
    }
    for (const [key, offset] of Object.entries(settings.timeOffsets)) {
      if (!VALID_PRAYER_KEYS.has(key)) return false;
      if (typeof offset !== 'number' || !Number.isFinite(offset) || Math.abs(offset) > 60) {
        return false;
      }
    }
  }
  return true;
}

function isValidStateCore(value: Record<string, unknown>, requireSettingsBooleans: boolean): boolean {
  if (hasForbiddenOwnKey(value)) return false;
  if (!isValidSettings(value.settings, requireSettingsBooleans)) return false;

  if (!Array.isArray(value.virdGoals) || value.virdGoals.length > MAX_ARRAY_ITEMS) return false;
  for (const g of value.virdGoals) {
    if (
      !isPlainObject(g) ||
      hasForbiddenOwnKey(g) ||
      !isSafeId(g.id, MAX_ID_LEN) ||
      !isSafeString(g.title, MAX_TITLE_LEN) ||
      !isSafeString(g.unit, MAX_UNIT_LEN) ||
      !isNonNegInt(g.target) ||
      g.target < 1
    ) {
      return false;
    }
  }

  if (!Array.isArray(value.habits) || value.habits.length > MAX_ARRAY_ITEMS) return false;
  for (const h of value.habits) {
    if (
      !isPlainObject(h) ||
      hasForbiddenOwnKey(h) ||
      !isSafeId(h.id, MAX_ID_LEN) ||
      !isSafeString(h.title, MAX_TITLE_LEN)
    ) {
      return false;
    }
  }

  if (!Array.isArray(value.customZikirs) || value.customZikirs.length > MAX_ARRAY_ITEMS) {
    return false;
  }
  for (const z of value.customZikirs) {
    if (
      !isPlainObject(z) ||
      hasForbiddenOwnKey(z) ||
      !isSafeId(z.id, MAX_ID_LEN) ||
      !isSafeString(z.title, MAX_TITLE_LEN) ||
      !isNonNegInt(z.target) ||
      z.target < 1
    ) {
      return false;
    }
  }

  if (value.qada !== undefined) {
    if (!isPlainObject(value.qada) || hasForbiddenOwnKey(value.qada)) return false;
    for (const [k, count] of Object.entries(value.qada)) {
      if (!VALID_QADA_KEYS.has(k) || !isNonNegInt(count)) return false;
    }
  }

  if (value.threeMonthsLog !== undefined) {
    if (!isPlainObject(value.threeMonthsLog) || hasForbiddenOwnKey(value.threeMonthsLog)) {
      return false;
    }
    const entries = Object.entries(value.threeMonthsLog);
    if (entries.length > MAX_THREE_MONTHS_ENTRIES) return false;
    for (const [k, done] of entries) {
      if (!isSafeString(k, 64) || typeof done !== 'boolean') return false;
    }
  }

  if (!isPlainObject(value.days) || hasForbiddenOwnKey(value.days)) return false;
  const dayEntries = Object.entries(value.days);
  if (dayEntries.length > MAX_DAYS) return false;

  for (const [k, d] of dayEntries) {
    if (!DATE_KEY_RE.test(k)) return false;
    if (
      !isPlainObject(d) ||
      hasForbiddenOwnKey(d) ||
      d.date !== k ||
      !isPlainObject(d.prayers) ||
      hasForbiddenOwnKey(d.prayers) ||
      !isPlainObject(d.tesbihat) ||
      hasForbiddenOwnKey(d.tesbihat) ||
      !isPlainObject(d.customZikirCounts) ||
      hasForbiddenOwnKey(d.customZikirCounts) ||
      !isPlainObject(d.virdProgress) ||
      hasForbiddenOwnKey(d.virdProgress) ||
      !Array.isArray(d.habitsDone) ||
      d.habitsDone.length > MAX_ARRAY_ITEMS
    ) {
      return false;
    }

    for (const [pk, status] of Object.entries(d.prayers)) {
      if (!VALID_PRAYER_KEYS.has(pk)) return false;
      if (typeof status !== 'string' || !VALID_PRAYER_STATUSES.has(status)) return false;
    }

    for (const [tk, count] of Object.entries(d.tesbihat)) {
      if (!VALID_TESBIHAT_KEYS.has(tk) || !isNonNegInt(count, 33)) return false;
    }

    if (d.tesbihatSessionsDone !== undefined) {
      if (!Array.isArray(d.tesbihatSessionsDone) || d.tesbihatSessionsDone.length > 5) {
        return false;
      }
      for (const key of d.tesbihatSessionsDone) {
        if (typeof key !== 'string' || !VALID_PRAYER_KEYS.has(key)) return false;
      }
    }

    for (const [zk, count] of Object.entries(d.customZikirCounts)) {
      if (!isSafeId(zk, MAX_ID_LEN) || !isFiniteNonNeg(count)) return false;
    }

    for (const [vk, count] of Object.entries(d.virdProgress)) {
      if (!isSafeId(vk, MAX_ID_LEN) || !isFiniteNonNeg(count)) return false;
    }

    for (const hid of d.habitsDone) {
      if (!isSafeId(hid, MAX_ID_LEN)) return false;
    }

    if (d.qadaPrayed !== undefined && !isFiniteNonNeg(d.qadaPrayed)) {
      return false;
    }
    if (d.terawihDone !== undefined && typeof d.terawihDone !== 'boolean') {
      return false;
    }
    if (d.restDay !== undefined && typeof d.restDay !== 'boolean') {
      return false;
    }
    if (d.qadaAdded !== undefined) {
      if (!Array.isArray(d.qadaAdded) || d.qadaAdded.length > 5) return false;
      for (const key of d.qadaAdded) {
        if (typeof key !== 'string' || !VALID_PRAYER_KEYS.has(key)) return false;
      }
    }
    if (d.qadaPrayedByPrayer !== undefined) {
      if (!isPlainObject(d.qadaPrayedByPrayer) || hasForbiddenOwnKey(d.qadaPrayedByPrayer)) {
        return false;
      }
      for (const [key, count] of Object.entries(d.qadaPrayedByPrayer)) {
        if (!VALID_QADA_KEYS.has(key)) return false;
        if (!isFiniteNonNeg(count)) return false;
      }
    }
  }

  if (value.hatim !== undefined) {
    if (!isPlainObject(value.hatim) || hasForbiddenOwnKey(value.hatim)) return false;
    const h = value.hatim;
    if (!isNonNegInt(h.currentPage, 604)) return false;
    if (!Array.isArray(h.completedJuz) || h.completedJuz.length > 30) return false;
    for (const j of h.completedJuz) {
      if (typeof j !== 'number' || !Number.isInteger(j) || j < 1 || j > 30) return false;
    }
    if (
      h.dailyPageTarget !== undefined &&
      (!isNonNegInt(h.dailyPageTarget, 604) || h.dailyPageTarget < 1)
    ) {
      return false;
    }
    if (h.startedAt !== undefined && (!isSafeString(h.startedAt, 32) || !DATE_KEY_RE.test(h.startedAt))) {
      return false;
    }
    if (!isNonNegInt(h.completedCount, MAX_HATIM_COMPLETED_COUNT)) return false;
  }

  return true;
}

export function isValidStateV1(value: unknown): value is LegacyVirdlyStateV1 {
  if (!isPlainObject(value)) return false;
  if (value.version !== 1) return false;
  return isValidStateCore(value, false);
}

export function isValidState(value: unknown): value is VirdlyState {
  if (!isPlainObject(value)) return false;
  if (value.version !== CURRENT_SCHEMA_VERSION) return false;
  return isValidStateCore(value, true);
}

export function migrateState(value: unknown): VirdlyState | null {
  if (isValidState(value)) {
    return value;
  }
  if (isValidStateV1(value)) {
    const defaults = createInitialState();
    return {
      ...value,
      version: CURRENT_SCHEMA_VERSION,
      settings: {
        ...defaults.settings,
        ...value.settings,
        haptics: typeof value.settings.haptics === 'boolean' ? value.settings.haptics : defaults.settings.haptics,
        sound: typeof value.settings.sound === 'boolean' ? value.settings.sound : defaults.settings.sound,
      },
    };
  }
  return null;
}

function isQuotaError(err: unknown): boolean {
  if (!err || typeof err !== 'object') return false;
  const e = err as { name?: string; code?: number };
  return (
    e.name === 'QuotaExceededError' ||
    e.name === 'NS_ERROR_DOM_QUOTA_REACHED' ||
    e.code === 22 ||
    e.code === 1014
  );
}

export function loadState(): VirdlyState {
  if (typeof window === 'undefined' || !window.localStorage) {
    return createInitialState();
  }
  try {
    const rawV2 = window.localStorage.getItem(STORAGE_KEY);
    if (rawV2) {
      const migrated = migrateState(JSON.parse(rawV2));
      if (migrated) return migrated;
    }

    const rawV1 = window.localStorage.getItem(LEGACY_STORAGE_KEY);
    if (rawV1) {
      const migrated = migrateState(JSON.parse(rawV1));
      if (migrated) {
        saveState(migrated);
        return migrated;
      }
    }
    return createInitialState();
  } catch {
    return createInitialState();
  }
}

export function saveState(state: VirdlyState): SaveResult {
  if (typeof window === 'undefined' || !window.localStorage) {
    return { ok: false, reason: 'unavailable' };
  }
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    return { ok: true };
  } catch (err) {
    return { ok: false, reason: isQuotaError(err) ? 'quota' : 'unknown' };
  }
}

export function exportStateJson(state: VirdlyState): string {
  return JSON.stringify(state, null, 2);
}

export function parseImportedState(raw: string): VirdlyState | null {
  if (typeof raw !== 'string' || raw.length > MAX_IMPORT_BYTES) return null;
  try {
    const parsed: unknown = JSON.parse(raw);
    return migrateState(parsed);
  } catch {
    return null;
  }
}
