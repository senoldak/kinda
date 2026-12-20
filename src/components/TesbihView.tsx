import { useEffect, useState } from 'preact/hooks';
import { TESBIHAT_SET } from '../lib/defaults';
import { isTesbihatComplete } from '../lib/gamification';
import type { CustomZikir, DayRecord, KindaState, TesbihatKey } from '../lib/types';

interface TesbihViewProps {
  state: KindaState;
  day: DayRecord;
  onIncrementTesbihat: (key: TesbihatKey) => void;
  onResetTesbihat: () => void;
  onIncrementCustomZikir: (id: string) => void;
  onResetCustomZikir: (id: string) => void;
  onAddCustomZikir: (title: string, target: number) => void;
  onToggleSetting: (key: 'haptics' | 'sound') => void;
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
    osc.frequency.value = 540;
    gain.gain.setValueAtTime(0.06, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.05);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.05);
  } catch {
    // Ignore audio errors
  }
}

export function TesbihView({
  state,
  day,
  onIncrementTesbihat,
  onResetTesbihat,
  onIncrementCustomZikir,
  onResetCustomZikir,
  onAddCustomZikir,
  onToggleSetting,
}: TesbihViewProps) {
  const [selected, setSelected] = useState<string>('subhanallah');
  const [newTitle, setNewTitle] = useState('');
  const [newTarget, setNewTarget] = useState('33');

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
    if (state.settings.haptics && typeof navigator !== 'undefined' && 'vibrate' in navigator) {
      navigator.vibrate(14);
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

  const handleAddZikir = (e: Event) => {
    e.preventDefault();
    const title = newTitle.trim();
    const parsedTarget = Math.max(1, Math.min(1000, Number(newTarget) || 33));
    if (!title) return;
    onAddCustomZikir(title, parsedTarget);
    setNewTitle('');
    setNewTarget('33');
  };

  const tesbihatDone = isTesbihatComplete(day);

  return (
    <div class="bento-stack">
      <section class="card" aria-labelledby="tesbih-heading">
        <div class="card-head">
          <h2 id="tesbih-heading" class="card-title">
            Tesbihat & Zikirmatik
          </h2>
          <span class={`card-badge ${tesbihatDone ? 'saffron' : ''}`}>
            {tesbihatDone ? '33×3 Tamamlandı' : 'Dokun veya Boşluk'}
          </span>
        </div>

        <div class="tesbih-stage">
          <div class="tesbih-pills" role="tablist" aria-label="Zikir seçimi">
            {TESBIHAT_SET.map((item) => (
              <button
                key={item.key}
                type="button"
                role="tab"
                aria-selected={selected === item.key}
                class={`tesbih-pill tabular ${selected === item.key ? 'active' : ''}`}
                onClick={() => setSelected(item.key)}
              >
                {item.tr} ({day.tesbihat[item.key]}/33)
              </button>
            ))}
            {state.customZikirs.map((z) => (
              <button
                key={z.id}
                type="button"
                role="tab"
                aria-selected={selected === z.id}
                class={`tesbih-pill tabular ${selected === z.id ? 'active' : ''}`}
                onClick={() => setSelected(z.id)}
              >
                {z.title} ({day.customZikirCounts[z.id] ?? 0}/{z.target})
              </button>
            ))}
          </div>

          <div class="tesbih-phrase">
            {active.kind === 'standard' && standardItem ? (
              <>
                <p class="arabic tesbih-arabic">{standardItem.arabic}</p>
                <p class="tesbih-tr">{standardItem.tr}</p>
                <p class="tesbih-meaning">{standardItem.meaning}</p>
              </>
            ) : (
              <p class="tesbih-tr">{active.kind === 'custom' ? active.zikir.title : ''}</p>
            )}
          </div>

          <button
            type="button"
            class="tesbih-dial"
            onClick={handleTap}
            aria-label="Zikir sayacını bir artır"
          >
            <svg class="tesbih-beads-svg" viewBox="0 0 270 270" aria-hidden="true">
              {Array.from({ length: beadCount }, (_, idx) => {
                const angle = (idx / beadCount) * 2 * Math.PI - Math.PI / 2;
                const cx = 135 + Math.cos(angle) * 116;
                const cy = 135 + Math.sin(angle) * 116;
                const isFilled = idx < filledBeads;
                const isCurrent = idx === filledBeads - 1;
                return (
                  <circle
                    key={idx}
                    cx={cx}
                    cy={cy}
                    r={isCurrent ? 6.5 : 5}
                    fill={
                      isFilled
                        ? count >= target
                          ? '#D49424'
                          : '#0D4A3B'
                        : '#DCD4C4'
                    }
                  />
                );
              })}
            </svg>
            <span class="tesbih-count tabular">{count}</span>
            <span class="tesbih-target tabular">Hedef {target}</span>
          </button>

          <div style={{ display: 'flex', gap: '0.6rem', flexWrap: 'wrap', justifyContent: 'center' }}>
            <button
              type="button"
              class="btn"
              aria-pressed={state.settings.haptics}
              onClick={() => onToggleSetting('haptics')}
            >
              Titreşim: {state.settings.haptics ? 'Açık' : 'Kapalı'}
            </button>
            <button
              type="button"
              class="btn"
              aria-pressed={state.settings.sound}
              onClick={() => onToggleSetting('sound')}
            >
              Ses: {state.settings.sound ? 'Açık' : 'Kapalı'}
            </button>
            <button
              type="button"
              class="btn"
              onClick={() => {
                if (active.kind === 'standard') {
                  onResetTesbihat();
                  setSelected('subhanallah');
                } else {
                  onResetCustomZikir(active.zikir.id);
                }
              }}
            >
              Sıfırla
            </button>
          </div>
        </div>
      </section>

      <section class="card" aria-labelledby="custom-zikir-heading">
        <div class="card-head">
          <h2 id="custom-zikir-heading" class="card-title">
            Özel Zikir Ekle
          </h2>
        </div>
        <form
          onSubmit={handleAddZikir}
          style={{ display: 'grid', gridTemplateColumns: '1fr 90px auto', gap: '0.5rem' }}
        >
          <input
            type="text"
            class="input"
            value={newTitle}
            onInput={(e) => setNewTitle((e.target as HTMLInputElement).value)}
            placeholder="Örn: La havle vela kuvvete..."
            maxLength={50}
          />
          <input
            type="number"
            class="input tabular"
            min={1}
            max={1000}
            value={newTarget}
            onInput={(e) => setNewTarget((e.target as HTMLInputElement).value)}
            aria-label="Hedef sayı"
          />
          <button type="submit" class="btn btn-primary">
            Ekle
          </button>
        </form>
      </section>
    </div>
  );
}
