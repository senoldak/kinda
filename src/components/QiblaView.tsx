import { useEffect, useRef, useState } from 'preact/hooks';
import { Coordinates, Qibla } from 'adhan';
import { STRINGS } from '../lib/i18n';
import {
  getCityById,
  getLocalizedCityName,
  getLocalizedCountryName,
} from '../lib/norwayCities';
import type { KindaState } from '../lib/types';

interface QiblaViewProps {
  state: KindaState;
  onBack: () => void;
}

const QIBLA_COPY = {
  tr: {
    title: 'Kıble Pusulası',
    north: 'K',
    enable: 'Canlı Pusulayı Aç',
    active: 'Telefonu yatay tutup döndür',
    aligned: 'Kıble yönündesin',
    denied: 'Sensör izni verilmedi. Ayarlardan izin verebilirsin.',
    unsupported: 'Cihazında canlı pusula sensörü yok. Sabit kıble açısı gösteriliyor.',
    desc: 'Kuzeyden saat yönünde kıble açısı',
  },
  nb: {
    title: 'Qibla-kompass',
    north: 'N',
    enable: 'Aktiver live kompass',
    active: 'Hold telefonen flatt og roter',
    aligned: 'Du peker mot Qibla',
    denied: 'Tilgang nektet. Aktiver i nettleserinnstillinger.',
    unsupported: 'Ingen kompassensor funnet. Viser fast vinkel.',
    desc: 'Grader med klokken fra nord',
  },
  ar: {
    title: 'بوصلة القبلة',
    north: 'ش',
    enable: 'تفعيل البوصلة المباشرة',
    active: 'أمسك الهاتف أفقياً وأدره',
    aligned: 'أنت باتجاه القبلة',
    denied: 'تم رفض الإذن. يمكنك تفعيله من الإعدادات.',
    unsupported: 'لا يوجد مستشعر بوصلة. يتم عرض الزاوية الثابتة.',
    desc: 'درجة باتجاه عقارب الساعة من الشمال',
  },
};

type DeviceOrientationWithiOS = typeof DeviceOrientationEvent & {
  requestPermission?: () => Promise<'granted' | 'denied'>;
};

export function QiblaView({ state, onBack }: QiblaViewProps) {
  const lang = state.settings.lang ?? 'tr';
  const t = STRINGS[lang];
  const copy = QIBLA_COPY[lang];
  const city = getCityById(state.settings.cityId);
  const cityName = getLocalizedCityName(city, lang);
  const cityCountry = getLocalizedCountryName(city.country, lang);
  const qiblaAngle = Math.round(Qibla(new Coordinates(city.lat, city.lon)));

  const [liveActive, setLiveActive] = useState(false);
  const [heading, setHeading] = useState<number | null>(null);
  const [statusMsg, setStatusMsg] = useState<string>('');
  const wasAlignedRef = useRef(false);

  const handleOrientation = (event: DeviceOrientationEvent) => {
    const ev = event as DeviceOrientationEvent & { webkitCompassHeading?: number };
    let nextHeading: number | null = null;

    if (typeof ev.webkitCompassHeading === 'number') {
      nextHeading = ev.webkitCompassHeading;
    } else if (typeof event.alpha === 'number') {
      nextHeading = (360 - event.alpha) % 360;
    }

    if (nextHeading !== null && Number.isFinite(nextHeading)) {
      setHeading(Math.round(nextHeading));
    }
  };

  useEffect(() => {
    if (!liveActive) return;
    window.addEventListener('deviceorientationabsolute', handleOrientation as EventListener, true);
    window.addEventListener('deviceorientation', handleOrientation, true);
    return () => {
      window.removeEventListener('deviceorientationabsolute', handleOrientation as EventListener, true);
      window.removeEventListener('deviceorientation', handleOrientation, true);
    };
  }, [liveActive]);

  const enableCompass = async () => {
    if (typeof window === 'undefined' || typeof DeviceOrientationEvent === 'undefined') {
      setStatusMsg(copy.unsupported);
      return;
    }

    const iOS = DeviceOrientationEvent as DeviceOrientationWithiOS;
    if (typeof iOS.requestPermission === 'function') {
      try {
        const res = await iOS.requestPermission();
        if (res === 'granted') {
          setLiveActive(true);
          setStatusMsg(copy.active);
        } else {
          setStatusMsg(copy.denied);
        }
      } catch {
        setStatusMsg(copy.denied);
      }
      return;
    }

    setLiveActive(true);
    setStatusMsg(copy.active);
  };

  const rotation = heading !== null ? (qiblaAngle - heading + 360) % 360 : qiblaAngle;
  const diff = heading !== null ? Math.min(rotation, 360 - rotation) : 180;
  const isAligned = heading !== null && diff <= 6;

  useEffect(() => {
    if (isAligned && !wasAlignedRef.current) {
      if (state.settings.haptics && typeof navigator !== 'undefined' && 'vibrate' in navigator) {
        navigator.vibrate(30);
      }
    }
    wasAlignedRef.current = isAligned;
  }, [isAligned, state.settings.haptics]);

  return (
    <div class="bento-stack">
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
        <button
          type="button"
          class="icon-btn"
          onClick={onBack}
          aria-label={t.ui.back}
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

      <section
        class="card"
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '1.15rem',
          padding: '1.75rem 1rem',
        }}
      >
        <span class={`card-badge ${isAligned ? 'saffron' : ''}`}>
          {isAligned ? copy.aligned : `${cityName} · ${cityCountry}`}
        </span>

        <div
          class="qibla-compass"
          style={
            isAligned
              ? { borderColor: 'var(--sand)', boxShadow: '0 0 0 6px var(--sand-soft)' }
              : undefined
          }
          role="img"
          aria-label={`${copy.title}: ${qiblaAngle}°`}
        >
          <span class="qibla-north">{copy.north}</span>
          <svg
            width="180"
            height="180"
            viewBox="0 0 200 200"
            style={{
              transform: `rotate(${rotation}deg)`,
              transition: heading !== null ? 'transform 0.12s linear' : 'transform 0.35s ease',
            }}
            aria-hidden="true"
          >
            <line
              x1="100"
              y1="24"
              x2="100"
              y2="100"
              stroke={isAligned ? 'var(--sand)' : 'var(--accent)'}
              stroke-width="5"
              stroke-linecap="round"
            />
            <polygon
              points="100,12 90,32 110,32"
              fill={isAligned ? 'var(--sand)' : 'var(--accent)'}
            />
            <line
              x1="100"
              y1="100"
              x2="100"
              y2="168"
              stroke="var(--rule-strong)"
              stroke-width="3"
              stroke-linecap="round"
            />
            <circle cx="100" cy="100" r="8" fill="var(--ink)" />
          </svg>
        </div>

        <div style={{ textAlign: 'center' }}>
          <p class="tesbih-count tabular" style={{ fontSize: '2.4rem' }}>
            {qiblaAngle}°
          </p>
          <p class="prayer-hint">{statusMsg || copy.desc}</p>
        </div>

        {!liveActive && (
          <button type="button" class="btn btn-primary" onClick={enableCompass}>
            {copy.enable}
          </button>
        )}
      </section>
    </div>
  );
}
