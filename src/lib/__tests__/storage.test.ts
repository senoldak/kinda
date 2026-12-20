import { describe, expect, it } from 'vitest';
import { createInitialState } from '../defaults';
import { exportStateJson, isValidState, parseImportedState } from '../storage';

describe('storage serialization', () => {
  it('round-trips valid state through JSON export and import', () => {
    const initial = createInitialState();
    initial.settings.sound = true;
    const raw = exportStateJson(initial);
    const parsed = parseImportedState(raw);

    expect(parsed).not.toBeNull();
    expect(parsed?.settings.sound).toBe(true);
    expect(isValidState(parsed)).toBe(true);
  });

  it('rejects malformed or incompatible JSON payloads', () => {
    expect(parseImportedState('not-json')).toBeNull();
    expect(parseImportedState(JSON.stringify({ version: 2 }))).toBeNull();
  });
});
