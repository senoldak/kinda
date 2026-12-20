import { describe, expect, it } from 'vitest';
import { BUYUK_TESBIHAT } from '../tesbihatData';
import { getTesbihatMeaning, getTesbihatTitle } from '../tesbihatI18n';
import { getLocalizedCityName, getLocalizedCountryName, CITIES } from '../norwayCities';
import { getThreeMonthsPeriodPhrase, THREE_MONTHS_PERIODS } from '../threeMonthsData';
import { STRINGS } from '../i18n';

describe('localization completeness', () => {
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
