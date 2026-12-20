import { useEffect, useRef, useState } from 'preact/hooks';
import { Coordinates, Qibla } from 'adhan';
import { STRINGS } from '../lib/i18n';
import {
  getCityById,
  getLocalizedCityName,
  getLocalizedCountryName,
  resolveCityById,
  type CityOption,
} from '../lib/norwayCities';
import type { VirdlyState } from '../lib/types';

interface QiblaViewProps {
  state: VirdlyState;
  onBack: () => void;
}

type DeviceOrientationWithiOS = typeof DeviceOrientationEvent & {
  requestPermission?: () => Promise<'granted' | 'denied'>;
};

const TICKS = Array.from({ length: 36 }, (_, i) => i * 10);

export function QiblaView({ state, onBack }: QiblaViewProps) {
  const lang = state.settings.lang ?? 'tr';
  const t = STRINGS[lang];
  const copy = t.qibla;
  const [city, setCity] = useState<CityOption>(() => getCityById(state.settings.cityId));

  useEffect(() => {
    let alive = true;
    resolveCityById(state.settings.cityId).then((found) => {
      if (alive) setCity(found);
    });
    return () => {
      alive = false;
    };
  }, [state.settings.cityId]);
  const cityName = getLocalizedCityName(city, lang);
  const cityCountry = getLocalizedCountryName(city.country, lang);
  const qiblaAngle = Math.round(Qibla(new Coordinates(city.lat, city.lon)));

  const [liveActive, setLiveActive] = useState(false);
  const [permissionDenied, setPermissionDenied] = useState(false);
  const [heading, setHeading] = useState<number | null>(null);
  const [statusMsg, setStatusMsg] = useState<string>('');
  const wasAlignedRef = useRef(false);
  const smoothedHeadingRef = useRef<number | null>(null);

  const handleOrientation = (event: DeviceOrientationEvent) => {
    const ev = event as DeviceOrientationEvent & { webkitCompassHeading?: number };
    let rawHeading: number | null = null;

    if (typeof ev.webkitCompassHeading === 'number') {
      rawHeading = ev.webkitCompassHeading;
    } else if (typeof event.alpha === 'number') {
      rawHeading = (360 - event.alpha) % 360;
    }

    if (rawHeading !== null && Number.isFinite(rawHeading)) {
      const prev = smoothedHeadingRef.current;
      let next: number;
      if (prev === null) {
        next = rawHeading;
      } else {
        const delta = ((rawHeading - prev + 540) % 360) - 180;
        next = (prev + delta * 0.2 + 360) % 360;
      }
      smoothedHeadingRef.current = next;
      setHeading(Math.round(next));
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
          setPermissionDenied(false);
          setLiveActive(true);
          setStatusMsg(copy.active);
        } else {
          setPermissionDenied(true);
          setStatusMsg(copy.denied);
        }
      } catch {
        setPermissionDenied(true);
        setStatusMsg(copy.denied);
      }
      return;
    }

    setPermissionDenied(false);
    setLiveActive(true);
    setStatusMsg(copy.active);
  };

  const dialRotation = heading !== null ? -heading : 0;
  const relativeQibla = heading !== null ? (qiblaAngle - heading + 360) % 360 : qiblaAngle;
  const diff = heading !== null ? Math.min(relativeQibla, 360 - relativeQibla) : 180;
  const isAligned = heading !== null && diff <= 6;

  useEffect(() => {
    if (isAligned && !wasAlignedRef.current) {
      if (state.settings.haptics && typeof navigator !== 'undefined' && 'vibrate' in navigator) {
        navigator.vibrate(30);
      }
    }
    wasAlignedRef.current = isAligned;
  }, [isAligned, state.settings.haptics]);

  const accentColor = isAligned ? 'var(--sand)' : 'var(--accent)';

  return (
    <div class="bento-stack">
      <div class="dq-card-head" style={{ alignItems: 'center' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
          <button type="button" class="icon-btn" onClick={onBack} aria-label={t.ui.back}>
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
          <h2 class="strip-title" style={{ margin: 0, fontSize: '1.25rem' }}>
            {copy.title}
          </h2>
        </div>
        <span class="prayer-hint" style={{ margin: 0 }}>
          {cityName} · {cityCountry}
        </span>
      </div>

      <section
        class="today-hero-bare"
        style={{
          alignItems: 'center',
          textAlign: 'center',
          gap: '1.25rem',
          paddingTop: '0.75rem',
        }}
        aria-label={`${copy.title}: ${qiblaAngle}°`}
      >
        <div
          aria-hidden="true"
          style={{
            width: '8px',
            height: '8px',
            borderRadius: '50%',
            background: isAligned ? 'var(--sand)' : 'var(--rule-strong)',
            transition: 'background-color 0.2s ease',
          }}
        />

        <div
          role="img"
          aria-label={`${copy.title}: ${qiblaAngle}°`}
          style={{
            position: 'relative',
            width: 'min(272px, 78vw)',
            aspectRatio: '1 / 1',
            display: 'grid',
            placeItems: 'center',
          }}
        >
          <svg
            viewBox="0 0 260 260"
            width="100%"
            height="100%"
            style={{
              overflow: 'visible',
              transform: `rotate(${dialRotation}deg)`,
              transition: heading !== null ? 'transform 0.12s linear' : 'transform 0.35s ease',
            }}
          >
            <circle
              cx="130"
              cy="130"
              r="118"
              fill="var(--paper-elevated)"
              stroke={isAligned ? 'var(--sand)' : 'var(--rule)'}
              stroke-width={isAligned ? '2.5' : '1.25'}
            />

            {TICKS.map((deg) => {
              const isCardinal = deg % 90 === 0;
              const isMajor = deg % 30 === 0;
              const len = isCardinal ? 10 : isMajor ? 7 : 4;
              return (
                <line
                  key={deg}
                  x1="130"
                  y1={14}
                  x2="130"
                  y2={14 + len}
                  stroke={deg === 0 ? accentColor : isCardinal ? 'var(--ink-muted)' : 'var(--rule-strong)'}
                  stroke-width={isCardinal ? '2' : '1.2'}
                  stroke-linecap="round"
                  transform={`rotate(${deg} 130 130)`}
                />
              );
            })}

            <text x="130" y="38" text-anchor="middle" fill={accentColor} font-size="12" font-weight="700">
              {copy.cardinals[0]}
            </text>
            <text x="224" y="134" text-anchor="middle" fill="var(--ink-muted)" font-size="11" font-weight="600">
              {copy.cardinals[1]}
            </text>
            <text x="130" y="232" text-anchor="middle" fill="var(--ink-muted)" font-size="11" font-weight="600">
              {copy.cardinals[2]}
            </text>
            <text x="36" y="134" text-anchor="middle" fill="var(--ink-muted)" font-size="11" font-weight="600">
              {copy.cardinals[3]}
            </text>

            <g transform={`rotate(${qiblaAngle} 130 130)`}>
              <line
                x1="130"
                y1="52"
                x2="130"
                y2="130"
                stroke={accentColor}
                stroke-width="3.5"
                stroke-linecap="round"
              />
              <line
                x1="130"
                y1="130"
                x2="130"
                y2="178"
                stroke="var(--rule-strong)"
                stroke-width="2"
                stroke-linecap="round"
              />
              <rect x="122" y="38" width="16" height="16" rx="3" fill={accentColor} />
              <line
                x1="124"
                y1="43"
                x2="136"
                y2="43"
                stroke="var(--paper-elevated)"
                stroke-width="1.4"
              />
            </g>

            <circle cx="130" cy="130" r="6" fill="var(--ink)" />
            <circle cx="130" cy="130" r="2.2" fill="var(--paper-elevated)" />
          </svg>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
          <p class="tesbih-count tabular" style={{ fontSize: '2.5rem', margin: 0, color: isAligned ? 'var(--sand)' : 'var(--ink)' }}>
            {qiblaAngle}°
          </p>
          <p class="prayer-hint" style={{ margin: 0, color: isAligned ? 'var(--sand)' : 'var(--ink-muted)', fontWeight: isAligned ? 600 : 400 }}>
            {isAligned ? copy.aligned : statusMsg || copy.desc}
          </p>
          {liveActive && (
            <p class="prayer-hint" style={{ margin: '0.25rem 0 0', fontSize: '0.78rem', opacity: 0.8 }}>
              {copy.calibrate}
            </p>
          )}
        </div>

        {!liveActive && (
          <button type="button" class="btn btn-primary" onClick={enableCompass}>
            {permissionDenied ? copy.retry : copy.enable}
          </button>
        )}
      </section>
    </div>
  );
}
