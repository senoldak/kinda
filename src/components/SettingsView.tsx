import { useMemo, useState } from 'preact/hooks';
import { STRINGS } from '../lib/i18n';
import {
  CITIES,
  getCityById,
  getLocalizedCityName,
  getLocalizedCountryName,
} from '../lib/norwayCities';
import type {
  CalcMethod,
  FontKey,
  FontScale,
  KindaState,
  LangKey,
  ThemeMode,
} from '../lib/types';

interface SettingsViewProps {
  state: KindaState;
  onUpdateSettings: (patch: Partial<KindaState['settings']>) => void;
  onBack: () => void;
}

const LANGS: { key: LangKey; label: string }[] = [
  { key: 'tr', label: 'Türkçe' },
  { key: 'nb', label: 'Norsk' },
  { key: 'ar', label: 'العربية' },
];

const THEMES: { key: ThemeMode; bg: string; fg: string; dot: string }[] = [
  { key: 'light', bg: '#F7F7F5', fg: '#1C1F22', dot: '#3B5B6D' },
  { key: 'sepia', bg: '#F2E9D8', fg: '#2C241B', dot: '#C99A5B' },
  { key: 'dark', bg: '#131619', fg: '#ECEEF0', dot: '#7DA5BC' },
  { key: 'pop', bg: '#0D0A0F', fg: '#FFF0F7', dot: '#FF4D9D' },
  { key: 'block', bg: '#D9E4C8', fg: '#23201B', dot: '#4E8C33' },
  { key: 'arcade', bg: '#E8EEFC', fg: '#121A2E', dot: '#2563EB' },
  { key: 'space', bg: '#0B1020', fg: '#EEF4FF', dot: '#38BDF8' },
  { key: 'sakura', bg: '#FFF5F7', fg: '#4A2535', dot: '#E05A84' },
  { key: 'ocean', bg: '#E6F4F7', fg: '#10323C', dot: '#0891B2' },
  { key: 'matcha', bg: '#F1F3EB', fg: '#2B3026', dot: '#5F7A52' },
  { key: 'sunset', bg: '#FFF2E8', fg: '#3B1F2B', dot: '#EA580C' },
  { key: 'retro', bg: '#120B24', fg: '#F0F9FF', dot: '#2DD4BF' },
];

const FONTS: { key: FontKey; preview: string }[] = [
  { key: 'sans', preview: 'Inter' },
  { key: 'display', preview: 'Nunito' },
  { key: 'serif', preview: 'Lora' },
];

const SCALES: FontScale[] = ['sm', 'md', 'lg'];

export function SettingsView({ state, onUpdateSettings, onBack }: SettingsViewProps) {
  const [cityOpen, setCityOpen] = useState(false);
  const [cityQuery, setCityQuery] = useState('');
  const [wipeOpen, setWipeOpen] = useState(false);
  const [wipeAnswer, setWipeAnswer] = useState('');
  const [wipeNums] = useState(() => {
    const a = 2 + Math.floor(Math.random() * 6);
    const b = 2 + Math.floor(Math.random() * 6);
    return { a, b, sum: a + b };
  });

  const handleWipeEverything = async (e: Event) => {
    e.preventDefault();
    if (Number(wipeAnswer.trim()) !== wipeNums.sum) return;
    try {
      window.localStorage.clear();
      window.sessionStorage.clear();
    } catch {
      // Ignore storage errors
    }
    try {
      if ('caches' in window) {
        const keys = await window.caches.keys();
        await Promise.all(keys.map((k) => window.caches.delete(k)));
      }
      if ('serviceWorker' in navigator) {
        const regs = await navigator.serviceWorker.getRegistrations();
        await Promise.all(regs.map((r) => r.unregister()));
      }
    } catch {
      // Ignore cache/SW errors
    }
    window.location.reload();
  };

  const s = state.settings;
  const lang: LangKey = s.lang ?? 'tr';
  const t = STRINGS[lang];
  const theme = s.theme ?? 'light';
  const font = s.font ?? 'sans';
  const fontScale = s.fontScale ?? 'md';
  const calcMethod: CalcMethod = s.calcMethod ?? 'mwl_hanafi';
  const asrSchool = s.asrSchool ?? 'hanafi';
  const city = getCityById(s.cityId);
  const cityName = getLocalizedCityName(city, lang);
  const cityCountry = getLocalizedCountryName(city.country, lang);

  const sortedCities = useMemo(() => {
    const q = cityQuery.trim().toLowerCase();
    const locale = lang === 'ar' ? 'ar' : lang === 'nb' ? 'nb' : 'tr';
    return [...CITIES]
      .sort((a, b) => {
        const byCity = getLocalizedCityName(a, lang).localeCompare(
          getLocalizedCityName(b, lang),
          locale,
        );
        if (byCity !== 0) return byCity;
        return getLocalizedCountryName(a.country, lang).localeCompare(
          getLocalizedCountryName(b.country, lang),
          locale,
        );
      })
      .filter((c) => {
        if (!q) return true;
        return [
          getLocalizedCityName(c, lang),
          getLocalizedCountryName(c.country, lang),
          c.name,
          c.country,
        ].some((value) => value.toLowerCase().includes(q));
      });
  }, [cityQuery, lang]);

  const prefItems = [
    {
      key: 'gamification',
      label: t.settings.gamification,
      on: s.gamification !== false,
      toggle: () => onUpdateSettings({ gamification: s.gamification === false }),
    },
    {
      key: 'showArabic',
      label: t.settings.arabic,
      on: Boolean(s.showArabic),
      toggle: () => onUpdateSettings({ showArabic: !s.showArabic }),
    },
    {
      key: 'haptics',
      label: t.settings.haptics,
      on: s.haptics,
      toggle: () => onUpdateSettings({ haptics: !s.haptics }),
    },
    {
      key: 'sound',
      label: t.settings.sound,
      on: s.sound,
      toggle: () => onUpdateSettings({ sound: !s.sound }),
    },
  ];

  return (
    <div class="bento-stack">
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
        <button
          type="button"
          class="qada-step-btn"
          onClick={onBack}
          aria-label={t.ui.back}
          title={t.ui.back}
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path
              d="M15 6L9 12L15 18"
              stroke="currentColor"
              stroke-width="2.2"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </svg>
        </button>
        <h2 style={{ fontSize: '1.22rem' }}>{t.settings.title}</h2>
      </div>

      {/* Görünüm & Dil */}
      <section class="today-section" aria-labelledby="set-appearance">
        <h3 id="set-appearance" class="dq-card-title">
          {t.settings.language} · {t.settings.typography}
        </h3>
        <div class="set-list">
          <div class="set-row">
            <span class="set-row-label">{t.settings.language}</span>
            <div class="set-inline-opts" role="radiogroup" aria-label={t.settings.language}>
              {LANGS.map((l) => (
                <button
                  key={l.key}
                  type="button"
                  role="radio"
                  aria-checked={lang === l.key}
                  class={`set-inline-btn ${lang === l.key ? 'active' : ''}`}
                  onClick={() => onUpdateSettings({ lang: l.key })}
                >
                  {l.label}
                </button>
              ))}
            </div>
          </div>

          <div class="set-row">
            <span class="set-row-label">{t.settings.typography}</span>
            <div class="set-inline-opts" role="radiogroup" aria-label={t.settings.typography}>
              {FONTS.map((f) => (
                <button
                  key={f.key}
                  type="button"
                  role="radio"
                  aria-checked={font === f.key}
                  class={`set-inline-btn ${font === f.key ? 'active' : ''}`}
                  style={{ fontFamily: `'${f.preview}', sans-serif` }}
                  onClick={() => onUpdateSettings({ font: f.key })}
                >
                  {t.settings.fonts[f.key]}
                </button>
              ))}
            </div>
          </div>

          <div class="set-row">
            <span class="set-row-label">{t.settings.fontSize}</span>
            <div class="set-inline-opts" role="radiogroup" aria-label={t.settings.fontSize}>
              {SCALES.map((sc) => (
                <button
                  key={sc}
                  type="button"
                  role="radio"
                  aria-checked={fontScale === sc}
                  class={`set-inline-btn ${fontScale === sc ? 'active' : ''}`}
                  onClick={() => onUpdateSettings({ fontScale: sc })}
                >
                  {t.settings.scales[sc]}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 12 Tema */}
      <section class="today-section" aria-labelledby="set-theme">
        <h3 id="set-theme" class="dq-card-title">
          {t.settings.theme}
        </h3>
        <div class="set-theme-grid">
          {THEMES.map((th) => {
            const active = theme === th.key;
            return (
              <button
                key={th.key}
                type="button"
                class={`set-theme-item ${active ? 'active' : ''}`}
                style={{ background: th.bg, color: th.fg }}
                aria-pressed={active}
                onClick={() => onUpdateSettings({ theme: th.key })}
              >
                <span class="set-theme-dot" style={{ background: th.dot }} aria-hidden="true" />
                <span>{t.themes[th.key]}</span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Namaz Vakitleri */}
      <section class="today-section" aria-labelledby="set-prayer">
        <h3 id="set-prayer" class="dq-card-title">
          {t.settings.prayerTimes}
        </h3>
        <div class="set-list">
          <button
            type="button"
            class="set-row set-row-btn"
            aria-expanded={cityOpen}
            onClick={() => setCityOpen((v) => !v)}
          >
            <span class="set-row-label">{t.settings.city}</span>
            <span class="set-row-val">
              {cityName} ({cityCountry}) {cityOpen ? '▴' : '▾'}
            </span>
          </button>

          {cityOpen && (
            <div class="set-city-drawer">
              <input
                type="search"
                class="input"
                value={cityQuery}
                onInput={(e) => setCityQuery((e.target as HTMLInputElement).value)}
                placeholder={t.settings.searchCity}
                autoFocus
              />
              <div class="city-picker-list" role="listbox" aria-label={t.settings.city}>
                {sortedCities.map((c) => {
                  const active = c.id === city.id;
                  const localizedCity = getLocalizedCityName(c, lang);
                  const localizedCountry = getLocalizedCountryName(c.country, lang);
                  return (
                    <button
                      key={c.id}
                      type="button"
                      role="option"
                      aria-selected={active}
                      class={`city-picker-item ${active ? 'active' : ''}`}
                      onClick={() => {
                        onUpdateSettings({ cityId: c.id });
                        setCityQuery('');
                        setCityOpen(false);
                      }}
                    >
                      <span>{localizedCity}</span>
                      <span class="city-picker-country">{localizedCountry}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          <div class="set-row">
            <span class="set-row-label">{t.settings.method}</span>
            <div class="set-inline-opts" role="radiogroup" aria-label={t.settings.method}>
              <button
                type="button"
                role="radio"
                aria-checked={calcMethod === 'mwl_hanafi'}
                class={`set-inline-btn ${calcMethod === 'mwl_hanafi' ? 'active' : ''}`}
                onClick={() => onUpdateSettings({ calcMethod: 'mwl_hanafi' })}
              >
                {t.settings.methodNordic}
              </button>
              <button
                type="button"
                role="radio"
                aria-checked={calcMethod === 'diyanet'}
                class={`set-inline-btn ${calcMethod === 'diyanet' ? 'active' : ''}`}
                onClick={() => onUpdateSettings({ calcMethod: 'diyanet' })}
              >
                {t.settings.methodStandard}
              </button>
            </div>
          </div>

          <div class="set-row">
            <span class="set-row-label">{t.settings.asrSchool}</span>
            <div class="set-inline-opts" role="radiogroup" aria-label={t.settings.asrSchool}>
              <button
                type="button"
                role="radio"
                aria-checked={asrSchool === 'hanafi'}
                class={`set-inline-btn ${asrSchool === 'hanafi' ? 'active' : ''}`}
                onClick={() => onUpdateSettings({ asrSchool: 'hanafi' })}
              >
                {t.settings.hanafi}
              </button>
              <button
                type="button"
                role="radio"
                aria-checked={asrSchool === 'shafi'}
                class={`set-inline-btn ${asrSchool === 'shafi' ? 'active' : ''}`}
                onClick={() => onUpdateSettings({ asrSchool: 'shafi' })}
              >
                {t.settings.shafi}
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Tercihler */}
      <section class="today-section" aria-labelledby="set-prefs">
        <h3 id="set-prefs" class="dq-card-title">
          {t.settings.prefs}
        </h3>
        <div class="set-list">
          {prefItems.map((item) => (
            <button
              key={item.key}
              type="button"
              role="switch"
              aria-checked={item.on}
              class="set-row set-row-btn"
              onClick={item.toggle}
            >
              <span class="set-row-label">{item.label}</span>
              <span class={`set-switch ${item.on ? 'on' : ''}`} aria-hidden="true">
                <span class="set-switch-knob" />
              </span>
            </button>
          ))}
        </div>
      </section>

      {/* Verileri Temizle */}
      <section class="today-section" aria-labelledby="set-danger">
        <h3 id="set-danger" class="dq-card-title">
          {t.settings.dangerTitle}
        </h3>
        {!wipeOpen ? (
          <button
            type="button"
            class="set-row set-row-btn set-danger-row"
            onClick={() => {
              setWipeOpen(true);
              setWipeAnswer('');
            }}
          >
            <span class="prayer-hint" style={{ flex: 1, minWidth: '180px' }}>
              {t.settings.dangerDesc}
            </span>
            <span style={{ fontSize: '0.84rem', fontWeight: 700, color: 'var(--danger)', whiteSpace: 'nowrap' }}>
              {t.settings.dangerBtn}
            </span>
          </button>
        ) : (
          <form onSubmit={handleWipeEverything} class="vird-add-form">
            <p class="prayer-hint" style={{ color: 'var(--danger)', fontWeight: 700 }}>
              {t.settings.dangerWarn} <span class="tabular">{wipeNums.a} + {wipeNums.b} = ?</span>
            </p>
            <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', alignItems: 'center' }}>
              <input
                type="number"
                class="input tabular"
                style={{ maxWidth: '100px' }}
                value={wipeAnswer}
                onInput={(e) => setWipeAnswer((e.target as HTMLInputElement).value)}
                placeholder="?"
                autoFocus
              />
              <button
                type="submit"
                class="btn btn-danger"
                style={{ minHeight: '38px' }}
                disabled={Number(wipeAnswer.trim()) !== wipeNums.sum}
              >
                {t.settings.dangerConfirm}
              </button>
              <button
                type="button"
                class="dq-chart-link"
                style={{ color: 'var(--ink-muted)' }}
                onClick={() => {
                  setWipeOpen(false);
                  setWipeAnswer('');
                }}
              >
                {t.settings.dangerCancel}
              </button>
            </div>
          </form>
        )}
      </section>
    </div>
  );
}
