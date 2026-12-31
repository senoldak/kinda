import fs from 'node:fs';
import { describe, expect, it } from 'vitest';
import { createInitialState } from '../defaults';
import { STRINGS } from '../i18n';
import { isValidState } from '../storage';
import { THEMES } from '../themes';

const tokens = fs.readFileSync('src/styles/tokens.css', 'utf8');

describe('theme registry', () => {
  it.each(THEMES.map((theme) => theme.key))('%s is storable, styled, and named', (key) => {
    const state = createInitialState();
    state.settings.theme = key;
    expect(isValidState(state)).toBe(true);
    if (key !== 'light') expect(tokens).toContain(`[data-theme='${key}']`);
    for (const strings of Object.values(STRINGS)) expect(strings.themes[key]).toBeTruthy();
  });
});
