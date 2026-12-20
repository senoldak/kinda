import { useEffect, useState } from 'preact/hooks';
import { TESBIHAT_SET } from '../lib/defaults';
import { isHapticsPrompted, markHapticsPrompted, triggerHaptic } from '../lib/haptics';
import { localizeDefault, STRINGS } from '../lib/i18n';
import type { CustomZikir, DayRecord, KindaState, TesbihatKey } from '../lib/types';

interface TesbihDialProps {
  state: KindaState;
  day: DayRecord;
  onIncrementTesbihat: (key: TesbihatKey) => void;
  onResetTesbihat: () => void;
  onIncrementCustomZikir: (id: string) => void;
  onResetCustomZikir: (id: string) => void;
  onToggleSetting: (key: 'haptics' | 'sound' | 'showArabic') => void;
  compact?: boolean;
  onClose?: () => void;
}

type ActiveTarget =
  | { kind: 'standard'; key: TesbihatKey }
  | { kind: 'custom'; zikir: CustomZikir };

function playSoftClick() {
  if (typeof window === 'undefined') return;
  try {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.value = 520;
    gain.gain.setValueAtTime(0.05, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.045);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.045);
  } catch {
    // Ignore audio errors
  }
}

export function TesbihDial({
  state,
  day,
  onIncrementTesbihat,
  onResetTesbihat,
  onIncrementCustomZikir,
  onResetCustomZikir,
  onToggleSetting,
  compact = false,
  onClose,
}: TesbihDialProps) {
  const [selected, setSelected] = useState<string>('subhanallah');
  const [hapticsPrompted, setHapticsPrompted] = useState<boolean>(() => isHapticsPrompted());
  const lang = state.settings.lang ?? 'tr';
  const t = STRINGS[lang];

  const standardItem = TESBIHAT_SET.find((t) => t.key === selected);
  const customItem = state.customZikirs.find((z) => z.id === selected);

  const active: ActiveTarget = standardItem
    ? { kind: 'standard', key: standardItem.key }
    : customItem
      ? { kind: 'custom', zikir: customItem }
      : { kind: 'standard', key: 'subhanallah' };

  const count =
    active.kind === 'standard'
      ? day.tesbihat[active.key]
      : day.customZikirCounts[active.zikir.id] ?? 0;

  const target = active.kind === 'standard' ? 33 : active.zikir.target;
  const beadCount = 33;
  const filledBeads = Math.min(
    beadCount,
    Math.round((Math.min(count, target) / Math.max(1, target)) * beadCount),
  );

  const handleTap = () => {
    if (state.settings.haptics) {
      triggerHaptic(count + 1 === target ? 'complete' : 'tap');
    }
    if (state.settings.sound) {
      playSoftClick();
    }

    if (active.kind === 'standard') {
      onIncrementTesbihat(active.key);
      if (count + 1 === 33) {
        if (active.key === 'subhanallah') setSelected('alhamdulillah');
        else if (active.key === 'alhamdulillah') setSelected('allahuakbar');
      }
    } else {
      onIncrementCustomZikir(active.zikir.id);
    }
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (
        e.code === 'Space' &&
        document.activeElement?.tagName !== 'INPUT' &&
        document.activeElement?.tagName !== 'BUTTON'
      ) {
        e.preventDefault();
        handleTap();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  });

  const handleReset = () => {
    if (active.kind === 'standard') {
      onResetTesbihat();
      setSelected('subhanallah');
    } else {
      onResetCustomZikir(active.zikir.id);
    }
  };

  const handleHapticsChoice = (allow: boolean) => {
    markHapticsPrompted();
    setHapticsPrompted(true);
    if (allow) {
      if (!state.settings.haptics) {
        onToggleSetting('haptics');
      }
      triggerHaptic('tap');
    } else if (state.settings.haptics) {
      onToggleSetting('haptics');
    }
  };

  return (
    <div class={compact ? 'dial-modal-inner' : 'card'}>
      <div class="dial-header">
        <div class="dial-segment" role="tablist" aria-label={t.ui.tesbihSelect}>
          {TESBIHAT_SET.map((item) => {
            const isActive = selected === item.key;
            const c = day.tesbihat[item.key];
            return (
              <button
                key={item.key}
                type="button"
                role="tab"
                aria-selected={isActive}
                class={`dial-seg-btn ${isActive ? 'active' : ''}`}
                onClick={() => setSelected(item.key)}
              >
                <span class="dial-seg-name">{t.content.tesbih[item.key].name}</span>
                <span class="dial-seg-num tabular">{c}/33</span>
              </button>
            );
          })}
        </div>
        {onClose && (
          <button
            type="button"
            class="icon-btn dial-close"
            onClick={onClose}
            aria-label={t.ui.close}
          >
            ×
          </button>
        )}
      </div>

      {!compact && state.customZikirs.length > 0 && (
        <div class="tesbih-pills" style={{ marginTop: '0.65rem' }}>
          {state.customZikirs.map((z) => {
            const title = localizeDefault(lang, 'zikirs', z.id, z.title);
            return (
              <button
                key={z.id}
                type="button"
                role="tab"
                aria-selected={selected === z.id}
                class={`tesbih-pill tabular ${selected === z.id ? 'active' : ''}`}
                onClick={() => setSelected(z.id)}
              >
                {title} ({day.customZikirCounts[z.id] ?? 0}/{z.target})
              </button>
            );
          })}
        </div>
      )}

      <div class="dial-center">
        <button
          type="button"
          class={`tesbih-dial ${compact ? 'is-compact' : ''}`}
          onClick={handleTap}
          aria-label={t.ui.incrementCounter}
        >
          <svg class="tesbih-beads-svg" viewBox="0 0 220 220" aria-hidden="true">
            {Array.from({ length: beadCount }, (_, idx) => {
              const angle = (idx / beadCount) * 2 * Math.PI - Math.PI / 2;
              const cx = 110 + Math.cos(angle) * 94;
              const cy = 110 + Math.sin(angle) * 94;
              const isFilled = idx < filledBeads;
              const isCurrent = idx === filledBeads - 1;
              return (
                <circle
                  key={idx}
                  cx={cx}
                  cy={cy}
                  r={isCurrent ? 5.2 : 4}
                  fill={
                    isFilled
                      ? count >= target
                        ? 'var(--sand)'
                        : 'var(--accent)'
                      : 'var(--rule-strong)'
                  }
                />
              );
            })}
          </svg>
          <span class="tesbih-count tabular">{count}</span>
          <span class="tesbih-target tabular">/ {target}</span>
        </button>

        <div class="dial-caption">
          {Boolean(state.settings.showArabic) && active.kind === 'standard' && standardItem && (
            <p class="arabic dial-arabic">{standardItem.arabic}</p>
          )}
          {active.kind === 'standard' && standardItem ? (
            <p class="dial-meaning">{t.content.tesbih[active.key].meaning}</p>
          ) : (
            <p class="dial-meaning">
              {active.kind === 'custom'
                ? localizeDefault(lang, 'zikirs', active.zikir.id, active.zikir.title)
                : ''}
            </p>
          )}
        </div>
      </div>

      {!hapticsPrompted && (
        <div class="dial-haptic-prompt" role="region" aria-label={t.ui.hapticRegion}>
          <span class="dial-haptic-text">{t.ui.hapticAsk}</span>
          <div class="dial-haptic-actions">
            <button
              type="button"
              class="dial-haptic-allow"
              onClick={() => handleHapticsChoice(true)}
            >
              {t.ui.hapticAllow}
            </button>
            <button
              type="button"
              class="dial-haptic-deny"
              onClick={() => handleHapticsChoice(false)}
            >
              {t.ui.hapticDeny}
            </button>
          </div>
        </div>
      )}

      <div class="dial-footer">
        <button
          type="button"
          class={`dial-chip ${state.settings.showArabic ? 'active' : ''}`}
          aria-pressed={Boolean(state.settings.showArabic)}
          onClick={() => onToggleSetting('showArabic')}
        >
          {t.settings.arabic}
        </button>
        <button
          type="button"
          class={`dial-chip ${state.settings.haptics ? 'active' : ''}`}
          aria-pressed={state.settings.haptics}
          onClick={() => {
            markHapticsPrompted();
            setHapticsPrompted(true);
            const nextOn = !state.settings.haptics;
            onToggleSetting('haptics');
            if (nextOn) triggerHaptic('tap');
          }}
        >
          {t.settings.haptics}
        </button>
        <button
          type="button"
          class={`dial-chip ${state.settings.sound ? 'active' : ''}`}
          aria-pressed={state.settings.sound}
          onClick={() => onToggleSetting('sound')}
        >
          {t.settings.sound}
        </button>
        <button
          type="button"
          class="dial-chip"
          onClick={handleReset}
        >
          {t.tesbih.reset}
        </button>
      </div>
    </div>
  );
}
