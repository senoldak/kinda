import { useEffect, useMemo, useRef, useState } from 'preact/hooks';
import { clampHijriOffset } from '../lib/hijri';
import { fmt, getLocale, STRINGS } from '../lib/i18n';
import {
  CITIES,
  findNearestCityAsync,
  getCityById,
  getLocalizedCityName,
  getLocalizedCountryName,
  loadAllCities,
  resolveCityById,
  type CityOption,
} from '../lib/norwayCities';
import { PRAYER_ORDER, clampTimeOffset, normalizeTimeOffsets } from '../lib/prayerTimes';
import type {
  CalcMethod,
  FontKey,
  FontScale,
  HighLatRule,
  VirdlyState,
  LangKey,
  PrayerKey,
  ThemeMode,
} from '../lib/types';

interface SettingsViewProps {
  state: VirdlyState;
  onUpdateSettings: (patch: Partial<VirdlyState['settings']>) => void;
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
  const [allCities, setAllCities] = useState<CityOption[]>(CITIES);
  const [resolvedCity, setResolvedCity] = useState<CityOption>(() =>
    getCityById(state.settings.cityId),
  );
  const [geoLoading, setGeoLoading] = useState(false);
  const [geoStatus, setGeoStatus] = useState('');
  const [highLatHintKey, setHighLatHintKey] = useState<HighLatRule | null>(null);
  const highLatTimerRef = useRef<number | null>(null);

  useEffect(() => {
    let alive = true;
    resolveCityById(state.settings.cityId).then((found) => {
      if (alive) setResolvedCity(found);
    });
    return () => {
      alive = false;
    };
  }, [state.settings.cityId]);

  useEffect(() => {
    if (!cityOpen) return;
    let alive = true;
    loadAllCities().then((loaded) => {
      if (alive) setAllCities(loaded);
    });
    return () => {
      alive = false;
    };
  }, [cityOpen]);

  const selectHighLatRule = (rule: HighLatRule) => {
    onUpdateSettings({ highLatRule: rule });
    setHighLatHintKey(rule);
    if (highLatTimerRef.current !== null) {
      window.clearTimeout(highLatTimerRef.current);
    }
    highLatTimerRef.current = window.setTimeout(() => {
      setHighLatHintKey(null);
      highLatTimerRef.current = null;
    }, 4500);
  };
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
  const highLatRule: HighLatRule = s.highLatRule ?? 'seventh';
  const hijriOffset = clampHijriOffset(s.hijriOffset ?? 0);
  const timeOffsets = normalizeTimeOffsets(s.timeOffsets);
  const hasTimeOffsets = PRAYER_ORDER.some((key) => timeOffsets[key] !== 0);
  const highLatOptions: { key: HighLatRule; label: string }[] = [
    { key: 'seventh', label: t.settings.highLatSeventh },
    { key: 'middle', label: t.settings.highLatMiddle },
    { key: 'angle', label: t.settings.highLatAngle },
  ];
  const hijriOptions: { value: -1 | 0 | 1; label: string }[] = [
    { value: -1, label: t.settings.hijriOffsetMinus },
    { value: 0, label: t.settings.hijriOffsetNone },
    { value: 1, label: t.settings.hijriOffsetPlus },
  ];
  const updateTimeOffset = (key: PrayerKey, delta: number) => {
    const next = clampTimeOffset(timeOffsets[key] + delta);
    onUpdateSettings({
      timeOffsets: {
        ...timeOffsets,
        [key]: next,
      },
    });
  };
  const city = resolvedCity;
  const cityName = getLocalizedCityName(city, lang);
  const cityCountry = getLocalizedCountryName(city.country, lang);

  const sortedCities = useMemo(() => {
    const q = cityQuery.trim().toLowerCase();
    const locale = getLocale(lang);
    return [...allCities]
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
  }, [allCities, cityQuery, lang]);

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
      <div class="settings-cols">
      <div class="settings-col">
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
              <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
                <input
                  type="search"
                  class="input"
                  style={{ width: '100%', paddingInlineEnd: '2.4rem' }}
                  value={cityQuery}
                  onInput={(e) => setCityQuery((e.target as HTMLInputElement).value)}
                  placeholder={t.settings.searchCity}
                  autoFocus
                />
                <button
                  type="button"
                  class="icon-btn"
                  style={{
                    position: 'absolute',
                    insetInlineEnd: '0.25rem',
                    width: '32px',
                    height: '32px',
                    minWidth: '32px',
                    minHeight: '32px',
                    opacity: geoLoading ? 0.5 : 1,
                  }}
                  disabled={geoLoading}
                  aria-label={t.ui.findNearestCity}
                  title={t.ui.findNearestCity}
                  onClick={() => {
                    if (typeof navigator === 'undefined' || !('geolocation' in navigator)) {
                      setGeoStatus(t.ui.geoUnsupported);
                      return;
                    }
                    setGeoLoading(true);
                    setGeoStatus('');
                    navigator.geolocation.getCurrentPosition(
                      async (pos) => {
                        const nearest = await findNearestCityAsync(
                          pos.coords.latitude,
                          pos.coords.longitude,
                        );
                        onUpdateSettings({ cityId: nearest.city.id });
                        setGeoStatus(
                          `${getLocalizedCityName(nearest.city, lang)} (~${nearest.distanceKm} km)`,
                        );
                        setGeoLoading(false);
                      },
                      () => {
                        setGeoStatus(t.ui.geoDenied);
                        setGeoLoading(false);
                      },
                      { enableHighAccuracy: false, timeout: 10000, maximumAge: 300000 },
                    );
                  }}
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <path
                      d="M12 21C12 21 18.5 14.8 18.5 9.8C18.5 6.2 15.6 3.5 12 3.5C8.4 3.5 5.5 6.2 5.5 9.8C5.5 14.8 12 21 12 21Z"
                      stroke="currentColor"
                      stroke-width="1.9"
                      stroke-linejoin="round"
                    />
                    <circle cx="12" cy="9.8" r="2.4" stroke="currentColor" stroke-width="1.9" />
                  </svg>
                </button>
              </div>
              {geoStatus && (
                <span class="prayer-hint tabular" style={{ margin: 0 }}>
                  {geoStatus}
                </span>
              )}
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
                      style={{ justifyContent: 'flex-start', alignItems: 'baseline', gap: '0.4rem' }}
                      onClick={() => {
                        onUpdateSettings({ cityId: c.id });
                        setCityQuery('');
                        setCityOpen(false);
                      }}
                    >
                      <span>{localizedCity}</span>
                      <span
                        class="city-picker-country"
                        style={{ fontSize: '0.72rem', color: 'var(--ink-faint)', fontWeight: 400 }}
                      >
                        {localizedCountry}
                      </span>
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

          <div class="set-row" style={{ flexDirection: 'column', alignItems: 'stretch', gap: '0.45rem' }}>
            <span class="set-row-label">{t.settings.highLatRule}</span>
            <div
              class="set-inline-opts"
              style={{ flexWrap: 'wrap', gap: '0.35rem 0.85rem', justifyContent: 'flex-start' }}
              role="radiogroup"
              aria-label={t.settings.highLatRule}
            >
              {highLatOptions.map((opt) => (
                <button
                  key={opt.key}
                  type="button"
                  role="radio"
                  aria-checked={highLatRule === opt.key}
                  class={`set-inline-btn ${highLatRule === opt.key ? 'active' : ''}`}
                  style={{ whiteSpace: 'nowrap' }}
                  onClick={() => selectHighLatRule(opt.key)}
                >
                  {opt.label}
                </button>
              ))}
            </div>
            <div
              style={{
                maxHeight: highLatHintKey ? '80px' : '0px',
                opacity: highLatHintKey ? 1 : 0,
                overflow: 'hidden',
                transition: 'max-height 0.28s ease, opacity 0.24s ease',
              }}
              aria-live="polite"
            >
              <p class="prayer-hint" style={{ margin: '0.2rem 0 0', lineHeight: 1.45 }}>
                {highLatHintKey === 'seventh'
                  ? t.ui.highLatExplainSeventh
                  : highLatHintKey === 'middle'
                    ? t.ui.highLatExplainMiddle
                    : highLatHintKey === 'angle'
                      ? t.ui.highLatExplainAngle
                      : ''}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Vakit Düzeltmeleri */}
      </div>
      <div class="settings-col">
      <section class="today-section" aria-label={t.settings.timeOffsets}>
        <div class="dq-card-head">
          <h3 class="dq-card-title">{t.settings.timeOffsets}</h3>
          {hasTimeOffsets && (
            <button
              type="button"
              class="dq-chart-link"
              onClick={() => onUpdateSettings({ timeOffsets: {} })}
            >
              {t.settings.resetOffsets}
            </button>
          )}
        </div>
        <p class="prayer-hint" style={{ margin: 0 }}>{t.settings.timeOffsetsHint}</p>
        <div class="set-list">
          {PRAYER_ORDER.map((key) => {
            const value = timeOffsets[key];
            return (
              <div class="set-row set-offset-row" key={key}>
                <span class="set-row-label">{t.prayers[key]}</span>
                <div class="qada-stepper">
                  <button
                    type="button"
                    class="qada-step-btn"
                    disabled={value <= -30}
                    onClick={() => updateTimeOffset(key, -1)}
                    aria-label={fmt(t.ui.decrease, t.prayers[key])}
                  >
                    −
                  </button>
                  <span class={`qada-count tabular ${value === 0 ? 'is-zero' : ''}`}>
                    {value > 0 ? '+' : ''}
                    {value} {t.ui.minutesShort}
                  </span>
                  <button
                    type="button"
                    class="qada-step-btn"
                    disabled={value >= 30}
                    onClick={() => updateTimeOffset(key, 1)}
                    aria-label={fmt(t.ui.incrementStep, t.prayers[key])}
                  >
                    +
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Hicri Takvim */}
      <section class="today-section" aria-labelledby="set-hijri">
        <h3 id="set-hijri" class="dq-card-title">
          {t.settings.hijriTitle}
        </h3>
        <div class="set-list">
          <div class="set-row">
            <span class="set-row-label">{t.settings.hijriOffsetLabel}</span>
            <div
              class="set-inline-opts"
              role="radiogroup"
              aria-label={t.settings.hijriOffsetLabel}
            >
              {hijriOptions.map((opt) => (
                <button
                  key={opt.value}
                  type="button"
                  role="radio"
                  aria-checked={hijriOffset === opt.value}
                  class={`set-inline-btn ${hijriOffset === opt.value ? 'active' : ''}`}
                  onClick={() => onUpdateSettings({ hijriOffset: clampHijriOffset(opt.value) })}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>
          <p class="prayer-hint" style={{ paddingInline: '0.75rem' }}>
            {t.settings.hijriHint}
          </p>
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
      </div>
    </div>
  );
}
