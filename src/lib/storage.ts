import { createEmptyDay, createInitialState } from './defaults';
import { createInitialHatim } from './hatim';
import { THEMES } from './themes';
import type { DayRecord, HatimState, VirdlyState, LegacyVirdlyStateV1 } from './types';

export const CURRENT_SCHEMA_VERSION = 2;
export const STORAGE_KEY = 'virdly_state_v2';
export const LEGACY_STORAGE_KEY = 'kinda_state_v1';

/** Original text of a stored state that could not be read in full. */
export const UNREADABLE_STATE_KEY = 'virdly_state_unreadable';

/** Fits a full MAX_DAYS export; anything the app can save must be importable. */
export const MAX_IMPORT_CHARS = 8 * 1024 * 1024;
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
const VALID_THEMES = new Set<string>(THEMES.map((theme) => theme.key));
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

function isValidVirdGoal(g: unknown): boolean {
  return (
    isPlainObject(g) &&
    !hasForbiddenOwnKey(g) &&
    isSafeId(g.id, MAX_ID_LEN) &&
    isSafeString(g.title, MAX_TITLE_LEN) &&
    isSafeString(g.unit, MAX_UNIT_LEN) &&
    isNonNegInt(g.target) &&
    g.target >= 1
  );
}

function isValidHabit(h: unknown): boolean {
  return (
    isPlainObject(h) &&
    !hasForbiddenOwnKey(h) &&
    isSafeId(h.id, MAX_ID_LEN) &&
    isSafeString(h.title, MAX_TITLE_LEN)
  );
}

function isValidCustomZikir(z: unknown): boolean {
  return (
    isPlainObject(z) &&
    !hasForbiddenOwnKey(z) &&
    isSafeId(z.id, MAX_ID_LEN) &&
    isSafeString(z.title, MAX_TITLE_LEN) &&
    isNonNegInt(z.target) &&
    z.target >= 1
  );
}

function isValidList(list: unknown, isValidItem: (item: unknown) => boolean): boolean {
  return Array.isArray(list) && list.length <= MAX_ARRAY_ITEMS && list.every(isValidItem);
}

function isValidQada(qada: unknown): boolean {
  if (!isPlainObject(qada) || hasForbiddenOwnKey(qada)) return false;
  return Object.entries(qada).every(([k, count]) => VALID_QADA_KEYS.has(k) && isNonNegInt(count));
}

function isValidThreeMonthsEntry([k, done]: [string, unknown]): boolean {
  return isSafeString(k, 64) && !FORBIDDEN_KEYS.has(k) && typeof done === 'boolean';
}

function isValidThreeMonthsLog(log: unknown): boolean {
  if (!isPlainObject(log)) return false;
  const entries = Object.entries(log);
  return entries.length <= MAX_THREE_MONTHS_ENTRIES && entries.every(isValidThreeMonthsEntry);
}

function isValidDay(k: string, d: unknown): boolean {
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
  return true;
}

function isValidHatim(h: unknown): boolean {
  if (!isPlainObject(h) || hasForbiddenOwnKey(h)) return false;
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
  return isNonNegInt(h.completedCount, MAX_HATIM_COMPLETED_COUNT);
}

function isValidStateCore(value: Record<string, unknown>, requireSettingsBooleans: boolean): boolean {
  if (hasForbiddenOwnKey(value)) return false;
  if (!isValidSettings(value.settings, requireSettingsBooleans)) return false;
  if (!isValidList(value.virdGoals, isValidVirdGoal)) return false;
  if (!isValidList(value.habits, isValidHabit)) return false;
  if (!isValidList(value.customZikirs, isValidCustomZikir)) return false;
  if (value.qada !== undefined && !isValidQada(value.qada)) return false;
  if (value.threeMonthsLog !== undefined && !isValidThreeMonthsLog(value.threeMonthsLog)) {
    return false;
  }
  if (value.hatim !== undefined && !isValidHatim(value.hatim)) return false;

  if (!isPlainObject(value.days)) return false;
  const dayEntries = Object.entries(value.days);
  return dayEntries.length <= MAX_DAYS && dayEntries.every(([k, d]) => isValidDay(k, d));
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

/** Copies the fields of `source` onto `base` one by one, skipping those that break `isValid`. */
function mergeValidFields<T extends object>(
  base: T,
  source: unknown,
  isValid: (candidate: unknown) => boolean,
): T {
  if (!isPlainObject(source)) return base;
  let result = base;
  for (const [key, value] of Object.entries(source)) {
    if (FORBIDDEN_KEYS.has(key)) continue;
    const candidate = { ...result, [key]: value };
    if (isValid(candidate)) result = candidate;
  }
  return result;
}

function keepValidItems<T>(list: unknown, fallback: T[], isValidItem: (v: unknown) => boolean): T[] {
  if (!Array.isArray(list)) return fallback;
  return (list.filter(isValidItem) as T[]).slice(0, MAX_ARRAY_ITEMS);
}

/** Rebuilds a valid state from the readable parts of an invalid one. */
function repairState(value: unknown): VirdlyState | null {
  if (!isPlainObject(value)) return null;
  const base = createInitialState();

  const days: Record<string, DayRecord> = {};
  const rawDays = isPlainObject(value.days) ? Object.entries(value.days) : [];
  const datedDays = rawDays.filter(([k, d]) => DATE_KEY_RE.test(k) && isPlainObject(d));
  // Keep the most recent days when there are more than the schema allows.
  datedDays.sort(([a], [b]) => (a < b ? -1 : 1));
  for (const [k, d] of datedDays.slice(-MAX_DAYS)) {
    days[k] = isValidDay(k, d)
      ? (d as unknown as DayRecord)
      : mergeValidFields(createEmptyDay(k), d, (candidate) => isValidDay(k, candidate));
  }

  return {
    ...base,
    settings: mergeValidFields(base.settings, value.settings, (c) => isValidSettings(c, true)),
    virdGoals: keepValidItems(value.virdGoals, base.virdGoals, isValidVirdGoal),
    habits: keepValidItems(value.habits, base.habits, isValidHabit),
    customZikirs: keepValidItems(value.customZikirs, base.customZikirs, isValidCustomZikir),
    qada: mergeValidFields(base.qada!, value.qada, isValidQada),
    ...(isPlainObject(value.hatim) && {
      hatim: mergeValidFields<HatimState>(createInitialHatim(), value.hatim, isValidHatim),
    }),
    ...(isPlainObject(value.threeMonthsLog) && {
      threeMonthsLog: Object.fromEntries(
        Object.entries(value.threeMonthsLog)
          .filter(isValidThreeMonthsEntry)
          .slice(-MAX_THREE_MONTHS_ENTRIES),
      ) as Record<string, boolean>,
    }),
    days,
  };
}

function parseJson(raw: string): unknown {
  try {
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

export interface LoadResult {
  state: VirdlyState;
  /** The stored text when it was not fully readable; also kept under UNREADABLE_STATE_KEY. */
  unreadableRaw: string | null;
}

export function loadState(): LoadResult {
  let unreadableRaw: string | null = null;
  try {
    if (typeof window === 'undefined' || !window.localStorage) {
      return { state: createInitialState(), unreadableRaw };
    }
    const rawV2 = window.localStorage.getItem(STORAGE_KEY);
    if (rawV2) {
      const parsed = parseJson(rawV2);
      const migrated = migrateState(parsed);
      if (migrated) return { state: migrated, unreadableRaw };

      // The next save overwrites STORAGE_KEY, so set the original aside first.
      unreadableRaw = rawV2;
      try {
        window.localStorage.setItem(UNREADABLE_STATE_KEY, rawV2);
      } catch {
        // No room for a second copy; the caller can still offer it for download.
      }
      const repaired = repairState(parsed);
      if (repaired) return { state: repaired, unreadableRaw };
    }

    const rawV1 = window.localStorage.getItem(LEGACY_STORAGE_KEY);
    if (rawV1) {
      const migrated = migrateState(parseJson(rawV1));
      if (migrated) {
        saveState(migrated);
        return { state: migrated, unreadableRaw };
      }
    }
  } catch {
    // Storage is blocked (privacy mode); start fresh.
  }
  return { state: createInitialState(), unreadableRaw };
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
  if (typeof raw !== 'string' || raw.length > MAX_IMPORT_CHARS) return null;
  try {
    const parsed: unknown = JSON.parse(raw);
    return migrateState(parsed);
  } catch {
    return null;
  }
}
