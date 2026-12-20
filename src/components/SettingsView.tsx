import { CITIES, getCityById } from '../lib/norwayCities';
import type {
  AccentKey,
  CalcMethod,
  FontKey,
  FontScale,
  KindaState,
  ThemeMode,
} from '../lib/types';

interface SettingsViewProps {
  state: KindaState;
  onUpdateSettings: (patch: Partial<KindaState['settings']>) => void;
  onBack: () => void;
}

const THEMES: { key: ThemeMode; label: string; bg: string; fg: string }[] = [
  { key: 'light', label: 'Açık', bg: '#F7F7F5', fg: '#1C1F22' },
  { key: 'sepia', label: 'Sepya', bg: '#F2E9D8', fg: '#2C241B' },
  { key: 'dark', label: 'Koyu', bg: '#131619', fg: '#ECEEF0' },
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
  const s = state.settings;
  const theme = s.theme ?? 'light';
  const accent = s.accent ?? 'fjord';
  const font = s.font ?? 'sans';
  const fontScale = s.fontScale ?? 'md';
  const calcMethod: CalcMethod = s.calcMethod ?? 'mwl_hanafi';
  const city = getCityById(s.cityId);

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
        <h2 style={{ fontSize: '1.35rem' }}>Ayarlar</h2>
      </div>

      <section class="card" aria-labelledby="set-theme">
        <div class="card-head">
          <h3 id="set-theme" class="card-title">
            Tema & Renk
          </h3>
        </div>

        <div class="settings-theme-grid">
          {THEMES.map((t) => (
            <button
              key={t.key}
              type="button"
              class={`theme-swatch ${theme === t.key ? 'active' : ''}`}
              style={{ background: t.bg, color: t.fg }}
              aria-pressed={theme === t.key}
              onClick={() => onUpdateSettings({ theme: t.key })}
            >
              {t.label}
            </button>
          ))}
        </div>

        <p class="prayer-hint" style={{ margin: '1rem 0 0.5rem', fontWeight: 700 }}>
          Vurgu Rengi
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
              <span>{a.label}</span>
            </button>
          ))}
        </div>
      </section>

      <section class="card" aria-labelledby="set-type">
        <div class="card-head">
          <h3 id="set-type" class="card-title">
            Tipografi & Okuma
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
              {f.label}
            </button>
          ))}
        </div>

        <p class="prayer-hint" style={{ margin: '1rem 0 0.5rem', fontWeight: 700 }}>
          Yazı Boyutu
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
              {sc.label}
            </button>
          ))}
        </div>
      </section>

      <section class="card" aria-labelledby="set-prayer">
        <div class="card-head">
          <h3 id="set-prayer" class="card-title">
            Namaz Vakitleri
          </h3>
        </div>

        <label style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem', marginBottom: '0.9rem' }}>
          <span class="prayer-hint" style={{ fontWeight: 700 }}>
            Şehir (Avrupa & Türkiye)
          </span>
          <select
            class="input"
            value={city.id}
            onChange={(e) => onUpdateSettings({ cityId: (e.target as HTMLSelectElement).value })}
          >
            {CITIES.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name} — {c.country}
              </option>
            ))}
          </select>
        </label>

        <p class="prayer-hint" style={{ marginBottom: '0.5rem', fontWeight: 700 }}>
          Hesaplama Takvimi
        </p>
        <div class="settings-pill-grid" style={{ gridTemplateColumns: '1fr 1fr' }}>
          <button
            type="button"
            class={`tesbih-pill ${calcMethod === 'mwl_hanafi' ? 'active' : ''}`}
            aria-pressed={calcMethod === 'mwl_hanafi'}
            onClick={() => onUpdateSettings({ calcMethod: 'mwl_hanafi' })}
          >
            Norveç / MWL (Hanefi)
          </button>
          <button
            type="button"
            class={`tesbih-pill ${calcMethod === 'diyanet' ? 'active' : ''}`}
            aria-pressed={calcMethod === 'diyanet'}
            onClick={() => onUpdateSettings({ calcMethod: 'diyanet' })}
          >
            Diyanet
          </button>
        </div>
      </section>

      <section class="card" aria-labelledby="set-prefs">
        <div class="card-head">
          <h3 id="set-prefs" class="card-title">
            Tercihler
          </h3>
        </div>

        <div class="dial-footer" style={{ gridTemplateColumns: 'repeat(3, 1fr)' }}>
          <button
            type="button"
            class={`dial-chip ${s.showArabic ? 'active' : ''}`}
            aria-pressed={Boolean(s.showArabic)}
            onClick={() => onUpdateSettings({ showArabic: !s.showArabic })}
          >
            ع Arapça
          </button>
          <button
            type="button"
            class={`dial-chip ${s.haptics ? 'active' : ''}`}
            aria-pressed={s.haptics}
            onClick={() => onUpdateSettings({ haptics: !s.haptics })}
          >
            Titreşim
          </button>
          <button
            type="button"
            class={`dial-chip ${s.sound ? 'active' : ''}`}
            aria-pressed={s.sound}
            onClick={() => onUpdateSettings({ sound: !s.sound })}
          >
            Ses
          </button>
        </div>
      </section>
    </div>
  );
}
