import { Coordinates, Qibla } from 'adhan';
import { getCityById } from '../lib/norwayCities';
import type { KindaState } from '../lib/types';

interface QiblaViewProps {
  state: KindaState;
  onBack: () => void;
}

const QIBLA_TITLES = {
  tr: { title: 'Kıble Pusulası', north: 'K', desc: 'Kuzeyden saat yönünde derece' },
  nb: { title: 'Qibla-kompass', north: 'N', desc: 'Grader med klokken fra nord' },
  ar: { title: 'بوصلة القبلة', north: 'ش', desc: 'درجة باتجاه عقارب الساعة من الشمال' },
};

export function QiblaView({ state, onBack }: QiblaViewProps) {
  const lang = state.settings.lang ?? 'tr';
  const copy = QIBLA_TITLES[lang];
  const city = getCityById(state.settings.cityId);
  const angle = Math.round(Qibla(new Coordinates(city.lat, city.lon)));

  return (
    <div class="bento-stack">
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
        <button
          type="button"
          class="icon-btn"
          onClick={onBack}
          aria-label="Geri dön"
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
        <h2 style={{ fontSize: '1.35rem' }}>{copy.title}</h2>
      </div>

      <section class="card" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1.25rem', padding: '2rem 1rem' }}>
        <span class="card-badge">
          {city.name} · {city.country}
        </span>

        <div class="qibla-compass" role="img" aria-label={`${copy.title}: ${angle}°`}>
          <span class="qibla-north">{copy.north}</span>
          <svg
            width="180"
            height="180"
            viewBox="0 0 200 200"
            style={{ transform: `rotate(${angle}deg)`, transition: 'transform 0.35s ease' }}
            aria-hidden="true"
          >
            <line x1="100" y1="22" x2="100" y2="100" stroke="var(--accent)" stroke-width="5" stroke-linecap="round" />
            <polygon points="100,12 91,30 109,30" fill="var(--accent)" />
            <line x1="100" y1="100" x2="100" y2="168" stroke="var(--rule-strong)" stroke-width="3" stroke-linecap="round" />
            <circle cx="100" cy="100" r="8" fill="var(--ink)" />
          </svg>
        </div>

        <div style={{ textAlign: 'center' }}>
          <p class="tesbih-count tabular" style={{ fontSize: '2.6rem' }}>
            {angle}°
          </p>
          <p class="prayer-hint">{copy.desc}</p>
        </div>
      </section>
    </div>
  );
}
