import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { BUYUK_TESBIHAT } from '../tesbihatData';
import { getTesbihatMeaning, getTesbihatTitle } from '../tesbihatI18n';
import { getLocalizedCityName, getLocalizedCountryName, CITIES } from '../norwayCities';
import { getThreeMonthsPeriodPhrase, THREE_MONTHS_PERIODS } from '../threeMonthsData';
import { getLocale, STRINGS } from '../i18n';

function collectLeafPaths(obj: unknown, prefix = ''): Map<string, string> {
  const out = new Map<string, string>();
  if (typeof obj === 'string') {
    out.set(prefix, obj);
    return out;
  }
  if (Array.isArray(obj)) {
    obj.forEach((item, idx) => {
      for (const [k, v] of collectLeafPaths(item, `${prefix}[${idx}]`)) {
        out.set(k, v);
      }
    });
    return out;
  }
  if (obj && typeof obj === 'object') {
    for (const [k, v] of Object.entries(obj)) {
      const next = prefix ? `${prefix}.${k}` : k;
      for (const [subK, subV] of collectLeafPaths(v, next)) {
        out.set(subK, subV);
      }
    }
  }
  return out;
}

function extractPlaceholders(str: string): string[] {
  return (str.match(/\{[a-zA-Z0-9_]+\}/g) ?? []).sort();
}

describe('localization completeness & key parity', () => {
  it('has identical key trees, non-empty strings, and matching placeholders across tr, nb, and ar', () => {
    const trLeaves = collectLeafPaths(STRINGS.tr);
    const nbLeaves = collectLeafPaths(STRINGS.nb);
    const arLeaves = collectLeafPaths(STRINGS.ar);

    const trKeys = [...trLeaves.keys()].sort();
    const nbKeys = [...nbLeaves.keys()].sort();
    const arKeys = [...arLeaves.keys()].sort();

    expect(nbKeys).toEqual(trKeys);
    expect(arKeys).toEqual(trKeys);

    for (const key of trKeys) {
      const trVal = trLeaves.get(key)!;
      const nbVal = nbLeaves.get(key)!;
      const arVal = arLeaves.get(key)!;

      expect(trVal.trim().length, `empty tr value at ${key}`).toBeGreaterThan(0);
      expect(nbVal.trim().length, `empty nb value at ${key}`).toBeGreaterThan(0);
      expect(arVal.trim().length, `empty ar value at ${key}`).toBeGreaterThan(0);

      expect(extractPlaceholders(nbVal), `nb placeholders mismatch at ${key}`).toEqual(
        extractPlaceholders(trVal),
      );
      expect(extractPlaceholders(arVal), `ar placeholders mismatch at ${key}`).toEqual(
        extractPlaceholders(trVal),
      );
    }
  });

  it('maps languages to canonical BCP-47 locales', () => {
    expect(getLocale('tr')).toBe('tr-TR');
    expect(getLocale('nb')).toBe('nb-NO');
    expect(getLocale('ar')).toBe('ar-SA');
  });

  it('has no inline hardcoded locale ternaries or language copy branches in components', () => {
    const componentsDir = path.resolve(process.cwd(), 'src/components');
    const files = fs
      .readdirSync(componentsDir)
      .filter((f) => f.endsWith('.tsx'));

    const violations: string[] = [];
    for (const file of files) {
      const content = fs.readFileSync(path.join(componentsDir, file), 'utf8');
      if (content.includes("'nb-NO'") || content.includes("'tr-TR'") || content.includes("'ar-SA'")) {
        violations.push(`${file}: hardcoded BCP-47 locale`);
      }
      if (file !== 'VirdlyApp.tsx' && /lang\s*===\s*'nb'\s*\?/.test(content)) {
        violations.push(`${file}: inline lang === 'nb' ternary`);
      }
    }
    expect(violations).toEqual([]);
  });

  it('translates every visible tesbihat meaning and step title for nb and ar', () => {
    const missing: string[] = [];
    for (const prayer of Object.values(BUYUK_TESBIHAT)) {
      for (const step of prayer.steps) {
        for (const lang of ['nb', 'ar'] as const) {
          if (step.meaning && getTesbihatMeaning(lang, step.meaning) === step.meaning) {
            missing.push(`${lang} meaning: ${step.meaning}`);
          }
          if (getTesbihatTitle(lang, step.title) === step.title) {
            missing.push(`${lang} title: ${step.title}`);
          }
        }
      }
    }
    expect(missing).toEqual([]);
  });

  it('localizes all featured country and city names outside Turkish', () => {
    for (const city of CITIES.slice(0, 67)) {
      expect(getLocalizedCityName(city, 'nb')).toBeTruthy();
      expect(getLocalizedCityName(city, 'ar')).not.toMatch(/[A-Za-zÇĞİÖŞÜçğıöşü]/);
      expect(getLocalizedCountryName(city.country, 'ar')).not.toMatch(/[A-Za-zÇĞİÖŞÜçğıöşü]/);
      expect(getLocalizedCountryName(city.country, 'nb')).not.toBe('Norveç');
    }
  });

  it('provides localized three-months period phrases', () => {
    for (const period of THREE_MONTHS_PERIODS) {
      expect(getThreeMonthsPeriodPhrase(period, 'nb')).not.toBe(period.transliteration);
      expect(getThreeMonthsPeriodPhrase(period, 'ar')).toBe(period.arabic);
    }
  });

  it('provides meta title and description in all languages', () => {
    for (const lang of ['tr', 'nb', 'ar'] as const) {
      expect(STRINGS[lang].meta.title.length).toBeGreaterThan(5);
      expect(STRINGS[lang].meta.description.length).toBeGreaterThan(10);
    }
  });
});
