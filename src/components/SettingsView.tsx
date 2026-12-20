import { useMemo, useState } from 'preact/hooks';
import { STRINGS } from '../lib/i18n';
import { CITIES, getCityById } from '../lib/norwayCities';
import type {
  AccentKey,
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

const THEMES: { key: ThemeMode; bg: string; fg: string }[] = [
  { key: 'light', bg: '#F7F7F5', fg: '#1C1F22' },
  { key: 'sepia', bg: '#F2E9D8', fg: '#2C241B' },
  { key: 'dark', bg: '#131619', fg: '#ECEEF0' },
  { key: 'pop', bg: '#0D0A0F', fg: '#FF4D9D' },
  { key: 'block', bg: '#D9E4C8', fg: '#2F5C1D' },
  { key: 'arcade', bg: '#E8EEFC', fg: '#2563EB' },
  { key: 'space', bg: '#0B1020', fg: '#38BDF8' },
  { key: 'sakura', bg: '#FFF5F7', fg: '#E05A84' },
  { key: 'ocean', bg: '#E6F4F7', fg: '#0891B2' },
  { key: 'matcha', bg: '#F1F3EB', fg: '#455C3B' },
  { key: 'sunset', bg: '#FFF2E8', fg: '#EA580C' },
  { key: 'retro', bg: '#120B24', fg: '#2DD4BF' },
];

const ACCENTS: { key: AccentKey; label: string; color: string }[] = [
  { key: 'fjord', label: 'Fiyort', color: '#3B5B6D' },
  { key: 'sage', label: 'Adaçayı', color: '#4E6B5C' },
  { key: 'indigo', label: 'Gece', color: '#3D4E7A' },
  { key: 'amber', label: 'Amber', color: '#B37D3B' },
  { key: 'rose', label: 'Gül', color: '#8F5560' },
];

const FONTS: { key: FontKey; label: string; preview: string }[] = [
  { key: 'sans', label: 'Modern', preview: 'Plus Jakarta Sans' },
  { key: 'display', label: 'Yuvarlak', preview: 'Outfit' },
  { key: 'serif', label: 'Kitap', preview: 'Fraunces' },
];

const SCALES: { key: FontScale; label: string }[] = [
  { key: 'sm', label: 'Küçük' },
  { key: 'md', label: 'Normal' },
  { key: 'lg', label: 'Büyük' },
];

export function SettingsView({ state, onUpdateSettings, onBack }: SettingsViewProps) {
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
  const accent = s.accent ?? 'fjord';
  const font = s.font ?? 'sans';
  const fontScale = s.fontScale ?? 'md';
  const calcMethod: CalcMethod = s.calcMethod ?? 'mwl_hanafi';
  const city = getCityById(s.cityId);

  const sortedCities = useMemo(() => {
    const q = cityQuery.trim().toLowerCase();
    return [...CITIES]
      .sort((a, b) => a.name.localeCompare(b.name, 'tr'))
      .filter((c) => !q || c.name.toLowerCase().includes(q) || c.country.toLowerCase().includes(q));
  }, [cityQuery]);

  return (
    <div class="bento-stack">
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
        <button
          type="button"
          class="icon-btn"
          onClick={onBack}
          aria-label="Geri dön"
          title="Geri dön"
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
        <h2 style={{ fontSize: '1.35rem' }}>{t.settings.title}</h2>
      </div>

      <section class="card" aria-labelledby="set-lang">
        <div class="card-head">
          <h3 id="set-lang" class="card-title">
            {t.settings.language}
          </h3>
        </div>
        <div class="settings-pill-grid">
          {LANGS.map((l) => (
            <button
              key={l.key}
              type="button"
              class={`tesbih-pill ${lang === l.key ? 'active' : ''}`}
              aria-pressed={lang === l.key}
              onClick={() => onUpdateSettings({ lang: l.key })}
            >
              {l.label}
            </button>
          ))}
        </div>
      </section>

      <section class="card" aria-labelledby="set-theme">
        <div class="card-head">
          <h3 id="set-theme" class="card-title">
            {t.settings.theme}
          </h3>
        </div>

        <div class="settings-theme-grid">
          {THEMES.map((th) => (
            <button
              key={th.key}
              type="button"
              class={`theme-swatch ${theme === th.key ? 'active' : ''}`}
              style={{ background: th.bg, color: th.fg }}
              aria-pressed={theme === th.key}
              onClick={() => onUpdateSettings({ theme: th.key })}
            >
              {t.themes[th.key]}
            </button>
          ))}
        </div>

        <p class="prayer-hint" style={{ margin: '1rem 0 0.5rem', fontWeight: 700 }}>
          {t.settings.accent}
        </p>
        <div class="accent-row">
          {ACCENTS.map((a) => (
            <button
              key={a.key}
              type="button"
              class={`accent-dot-btn ${accent === a.key ? 'active' : ''}`}
              aria-pressed={accent === a.key}
              onClick={() => onUpdateSettings({ accent: a.key })}
            >
              <span class="accent-swatch" style={{ background: a.color }} />
              <span>{t.settings.accents[a.key]}</span>
            </button>
          ))}
        </div>
      </section>

      <section class="card" aria-labelledby="set-type">
        <div class="card-head">
          <h3 id="set-type" class="card-title">
            {t.settings.typography}
          </h3>
        </div>

        <div class="settings-pill-grid">
          {FONTS.map((f) => (
            <button
              key={f.key}
              type="button"
              class={`tesbih-pill ${font === f.key ? 'active' : ''}`}
              style={{ fontFamily: `'${f.preview}', sans-serif` }}
              aria-pressed={font === f.key}
              onClick={() => onUpdateSettings({ font: f.key })}
            >
              {t.settings.fonts[f.key]}
            </button>
          ))}
        </div>

        <p class="prayer-hint" style={{ margin: '1rem 0 0.5rem', fontWeight: 700 }}>
          {t.settings.fontSize}
        </p>
        <div class="settings-pill-grid">
          {SCALES.map((sc) => (
            <button
              key={sc.key}
              type="button"
              class={`tesbih-pill ${fontScale === sc.key ? 'active' : ''}`}
              aria-pressed={fontScale === sc.key}
              onClick={() => onUpdateSettings({ fontScale: sc.key })}
            >
              {t.settings.scales[sc.key]}
            </button>
          ))}
        </div>
      </section>

      <section class="card" aria-labelledby="set-prayer">
        <div class="card-head">
          <h3 id="set-prayer" class="card-title">
            {t.settings.prayerTimes}
          </h3>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', marginBottom: '0.9rem' }}>
          <span class="prayer-hint" style={{ fontWeight: 700 }}>
            {t.settings.city}: <strong style={{ color: 'var(--ink)' }}>{city.name} ({city.country})</strong>
          </span>
          <input
            type="search"
            class="input"
            value={cityQuery}
            onInput={(e) => setCityQuery((e.target as HTMLInputElement).value)}
            placeholder={t.settings.searchCity}
          />
          <div class="city-picker-list" role="listbox" aria-label={t.settings.city}>
            {sortedCities.map((c) => {
              const active = c.id === city.id;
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
                  }}
                >
                  <span>{c.name}</span>
                  <span class="city-picker-country">{c.country}</span>
                </button>
              );
            })}
          </div>
        </div>

        <p class="prayer-hint" style={{ marginBottom: '0.5rem', fontWeight: 700 }}>
          {t.settings.method}
        </p>
        <div class="settings-pill-grid" style={{ gridTemplateColumns: '1fr 1fr', marginBottom: '0.9rem' }}>
          <button
            type="button"
            class={`tesbih-pill ${calcMethod === 'mwl_hanafi' ? 'active' : ''}`}
            aria-pressed={calcMethod === 'mwl_hanafi'}
            onClick={() => onUpdateSettings({ calcMethod: 'mwl_hanafi' })}
          >
            {t.settings.methodNordic}
          </button>
          <button
            type="button"
            class={`tesbih-pill ${calcMethod === 'diyanet' ? 'active' : ''}`}
            aria-pressed={calcMethod === 'diyanet'}
            onClick={() => onUpdateSettings({ calcMethod: 'diyanet' })}
          >
            {t.settings.methodStandard}
          </button>
        </div>

        <p class="prayer-hint" style={{ marginBottom: '0.5rem', fontWeight: 700 }}>
          {t.settings.asrSchool}
        </p>
        <div class="settings-pill-grid" style={{ gridTemplateColumns: '1fr 1fr' }}>
          <button
            type="button"
            class={`tesbih-pill ${(s.asrSchool ?? 'hanafi') === 'hanafi' ? 'active' : ''}`}
            aria-pressed={(s.asrSchool ?? 'hanafi') === 'hanafi'}
            onClick={() => onUpdateSettings({ asrSchool: 'hanafi' })}
          >
            {t.settings.hanafi}
          </button>
          <button
            type="button"
            class={`tesbih-pill ${(s.asrSchool ?? 'hanafi') === 'shafi' ? 'active' : ''}`}
            aria-pressed={(s.asrSchool ?? 'hanafi') === 'shafi'}
            onClick={() => onUpdateSettings({ asrSchool: 'shafi' })}
          >
            {t.settings.shafi}
          </button>
        </div>
      </section>

      <section class="card" aria-labelledby="set-prefs">
        <div class="card-head">
          <h3 id="set-prefs" class="card-title">
            {t.settings.prefs}
          </h3>
        </div>

        <div class="dial-footer" style={{ gridTemplateColumns: 'repeat(3, 1fr)' }}>
          <button
            type="button"
            class={`dial-chip ${s.showArabic ? 'active' : ''}`}
            aria-pressed={Boolean(s.showArabic)}
            onClick={() => onUpdateSettings({ showArabic: !s.showArabic })}
          >
            {t.settings.arabic}
          </button>
          <button
            type="button"
            class={`dial-chip ${s.haptics ? 'active' : ''}`}
            aria-pressed={s.haptics}
            onClick={() => onUpdateSettings({ haptics: !s.haptics })}
          >
            {t.settings.haptics}
          </button>
          <button
            type="button"
            class={`dial-chip ${s.sound ? 'active' : ''}`}
            aria-pressed={s.sound}
            onClick={() => onUpdateSettings({ sound: !s.sound })}
          >
            {t.settings.sound}
          </button>
        </div>
      </section>

      <section class="card danger-card" aria-labelledby="set-danger">
        <div class="card-head">
          <div>
            <h3 id="set-danger" class="card-title" style={{ color: 'var(--danger)' }}>
              {t.settings.dangerTitle}
            </h3>
            <p class="prayer-hint" style={{ marginTop: '0.2rem' }}>
              {t.settings.dangerDesc}
            </p>
          </div>
        </div>

        {!wipeOpen ? (
          <button
            type="button"
            class="btn btn-danger"
            onClick={() => {
              setWipeOpen(true);
              setWipeAnswer('');
            }}
          >
            {t.settings.dangerBtn}
          </button>
        ) : (
          <form onSubmit={handleWipeEverything} style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
            <p class="prayer-hint" style={{ color: 'var(--danger)', fontWeight: 700 }}>
              {t.settings.dangerWarn} <span class="tabular">{wipeNums.a} + {wipeNums.b} = ?</span>
            </p>
            <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
              <input
                type="number"
                class="input tabular"
                style={{ maxWidth: '120px' }}
                value={wipeAnswer}
                onInput={(e) => setWipeAnswer((e.target as HTMLInputElement).value)}
                placeholder="?"
                autoFocus
              />
              <button
                type="submit"
                class="btn btn-danger"
                disabled={Number(wipeAnswer.trim()) !== wipeNums.sum}
              >
                {t.settings.dangerConfirm}
              </button>
              <button
                type="button"
                class="btn"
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
