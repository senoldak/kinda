import { describe, expect, it, vi } from 'vitest';
import { createInitialState } from '../defaults';
import {
  CURRENT_SCHEMA_VERSION,
  LEGACY_STORAGE_KEY,
  STORAGE_KEY,
  exportStateJson,
  isValidState,
  loadState,
  migrateState,
  parseImportedState,
  saveState,
} from '../storage';

function makeValidV2() {
  return {
    version: 2,
    settings: {
      haptics: true,
      sound: false,
      lang: 'tr',
      hijriOffset: 1,
      highLatRule: 'middle',
      timeOffsets: { fajr: -15, isha: 30 },
    },
    virdGoals: [],
    habits: [],
    customZikirs: [],
    days: {
      '2026-12-20': {
        date: '2026-12-20',
        prayers: { fajr: 'on_time', dhuhr: 'none' },
        tesbihat: { subhanallah: 33, alhamdulillah: 0, allahuakbar: 0 },
        customZikirCounts: { istighfar: 10 },
        virdProgress: { 'quran-pages': 2 },
        habitsDone: ['parents'],
        qadaAdded: ['isha'],
        qadaPrayed: 3,
        qadaPrayedByPrayer: { fajr: 2, witr: 1 },
      },
    },
  };
}

describe('storage serialization & deep validation', () => {
  it('round-trips valid v2 state through JSON export and import', () => {
    const initial = createInitialState();
    expect(initial.version).toBe(CURRENT_SCHEMA_VERSION);
    initial.settings.sound = true;
    const raw = exportStateJson(initial);
    const parsed = parseImportedState(raw);

    expect(parsed).not.toBeNull();
    expect(parsed?.version).toBe(2);
    expect(parsed?.settings.sound).toBe(true);
    expect(isValidState(parsed)).toBe(true);
  });

  it('migrates legacy v1 backups into v2 cleanly', () => {
    const legacyV1 = {
      ...makeValidV2(),
      version: 1,
      settings: { lang: 'nb', theme: 'dark' },
    };
    const migrated = parseImportedState(JSON.stringify(legacyV1));
    expect(migrated).not.toBeNull();
    expect(migrated?.version).toBe(2);
    expect(migrated?.settings.lang).toBe('nb');
    expect(migrated?.settings.theme).toBe('dark');
    expect(migrated?.settings.haptics).toBe(true);
    expect(migrated?.settings.sound).toBe(false);
    expect(isValidState(migrated)).toBe(true);
  });

  it('rejects malformed, prototype-polluted, or out-of-range JSON payloads', () => {
    expect(parseImportedState('not-json')).toBeNull();
    expect(parseImportedState(JSON.stringify({ version: 99 }))).toBeNull();
    expect(migrateState(null)).toBeNull();

    const badGoal = makeValidV2();
    (badGoal.virdGoals as unknown[]).push(null);
    expect(parseImportedState(JSON.stringify(badGoal))).toBeNull();

    const badLang = makeValidV2();
    (badLang.settings as Record<string, unknown>).lang = 'constructor';
    expect(parseImportedState(JSON.stringify(badLang))).toBeNull();

    const badTheme = makeValidV2();
    (badTheme.settings as Record<string, unknown>).theme = 'invalid-theme';
    expect(parseImportedState(JSON.stringify(badTheme))).toBeNull();

    const badFont = makeValidV2();
    (badFont.settings as Record<string, unknown>).font = 'comic-sans';
    expect(parseImportedState(JSON.stringify(badFont))).toBeNull();

    const badPrayerStatus = makeValidV2();
    (badPrayerStatus.days['2026-12-20'].prayers as Record<string, unknown>).fajr = 'maybe';
    expect(parseImportedState(JSON.stringify(badPrayerStatus))).toBeNull();

    const badTesbihat = makeValidV2();
    (badTesbihat.days['2026-12-20'].tesbihat as Record<string, unknown>).subhanallah = 99;
    expect(parseImportedState(JSON.stringify(badTesbihat))).toBeNull();

    const badDateKey = makeValidV2();
    (badDateKey.days as Record<string, unknown>)['not-a-date'] = {
      ...badDateKey.days['2026-12-20'],
      date: 'not-a-date',
    };
    expect(parseImportedState(JSON.stringify(badDateKey))).toBeNull();

    const badQada = makeValidV2();
    (badQada as Record<string, unknown>).qada = { fajr: -5 };
    expect(parseImportedState(JSON.stringify(badQada))).toBeNull();

    const badThreeMonths = makeValidV2();
    (badThreeMonths as Record<string, unknown>).threeMonthsLog = { '1447-7-1': 'yes' };
    expect(parseImportedState(JSON.stringify(badThreeMonths))).toBeNull();

    const badHabitsDone = makeValidV2();
    (badHabitsDone.days['2026-12-20'].habitsDone as unknown[]).push(123);
    expect(parseImportedState(JSON.stringify(badHabitsDone))).toBeNull();
  });

  it('validates settings offsets, highLatRule, qada, and terawih fields', () => {
    expect(parseImportedState(JSON.stringify(makeValidV2()))).not.toBeNull();

    const badOffset = makeValidV2();
    (badOffset.settings as { hijriOffset?: number }).hijriOffset = 2;
    expect(parseImportedState(JSON.stringify(badOffset))).toBeNull();

    const badRule = makeValidV2();
    (badRule.settings as { highLatRule?: string }).highLatRule = 'unknown';
    expect(parseImportedState(JSON.stringify(badRule))).toBeNull();

    const badTimeOffset = makeValidV2();
    (badTimeOffset.settings as { timeOffsets?: Record<string, number> }).timeOffsets = {
      fajr: 99,
    };
    expect(parseImportedState(JSON.stringify(badTimeOffset))).toBeNull();

    const badQadaKey = makeValidV2();
    (badQadaKey.days['2026-12-20'] as { qadaAdded?: string[] }).qadaAdded = ['witr'];
    expect(parseImportedState(JSON.stringify(badQadaKey))).toBeNull();

    const badPaidKey = makeValidV2();
    (
      badPaidKey.days['2026-12-20'] as { qadaPrayedByPrayer?: Record<string, number> }
    ).qadaPrayedByPrayer = { sunnah: 1 };
    expect(parseImportedState(JSON.stringify(badPaidKey))).toBeNull();

    const badTerawih = makeValidV2();
    (badTerawih.days['2026-12-20'] as { terawihDone?: unknown }).terawihDone = 'yes';
    expect(parseImportedState(JSON.stringify(badTerawih))).toBeNull();
  });

  it('migrates kinda_state_v1 from localStorage to virdly_state_v2 and reports quota errors', () => {
    const store = new Map<string, string>();
    const legacy = { ...makeValidV2(), version: 1 };
    store.set(LEGACY_STORAGE_KEY, JSON.stringify(legacy));

    const mockStorage = {
      getItem: vi.fn((k: string) => store.get(k) ?? null),
      setItem: vi.fn((k: string, v: string) => {
        store.set(k, v);
      }),
    };

    const prevWindow = globalThis.window;
    Object.defineProperty(globalThis, 'window', {
      value: { localStorage: mockStorage },
      configurable: true,
    });

    try {
      const { state: loaded } = loadState();
      expect(loaded.version).toBe(2);
      expect(store.has(STORAGE_KEY)).toBe(true);

      const quotaErr = new Error('Quota exceeded');
      quotaErr.name = 'QuotaExceededError';
      mockStorage.setItem.mockImplementationOnce(() => {
        throw quotaErr;
      });
      expect(saveState(loaded)).toEqual({ ok: false, reason: 'quota' });
    } finally {
      Object.defineProperty(globalThis, 'window', {
        value: prevWindow,
        configurable: true,
      });
    }
  });

  it('rejects Object.prototype property names as IDs and fractional or zero targets', () => {
    for (const protoId of ['toString', 'valueOf', 'constructor', '__proto__', 'hasOwnProperty']) {
      const badGoalId = makeValidV2();
      (badGoalId.virdGoals as unknown[]).push({
        id: protoId,
        title: 'Test',
        unit: 'sayfa',
        target: 2,
      });
      expect(parseImportedState(JSON.stringify(badGoalId))).toBeNull();

      const badZikirId = makeValidV2();
      (badZikirId.customZikirs as unknown[]).push({
        id: protoId,
        title: 'Test',
        target: 33,
      });
      expect(parseImportedState(JSON.stringify(badZikirId))).toBeNull();

      const badHabitId = makeValidV2();
      (badHabitId.habits as unknown[]).push({ id: protoId, title: 'Test' });
      expect(parseImportedState(JSON.stringify(badHabitId))).toBeNull();
    }

    for (const badTarget of [0, 1e-10, 0.5, -1]) {
      const badGoalTarget = makeValidV2();
      (badGoalTarget.virdGoals as unknown[]).push({
        id: 'quran-pages',
        title: 'Quran',
        unit: 'sayfa',
        target: badTarget,
      });
      expect(parseImportedState(JSON.stringify(badGoalTarget))).toBeNull();

      const badZikirTarget = makeValidV2();
      (badZikirTarget.customZikirs as unknown[]).push({
        id: 'salawat',
        title: 'Salawat',
        target: badTarget,
      });
      expect(parseImportedState(JSON.stringify(badZikirTarget))).toBeNull();
    }
  });
});
