import { useState } from 'preact/hooks';
import { PRAYERS } from '../lib/defaults';
import { BUYUK_TESBIHAT, KUCUK_TESBIHAT, type TesbihatStep } from '../lib/tesbihatData';
import type { DayRecord, KindaState, PrayerKey, TesbihatKey } from '../lib/types';
import { IconCheck } from './Icons';
import { TesbihDial } from './TesbihDial';

interface TesbihViewProps {
  state: KindaState;
  day: DayRecord;
  onIncrementTesbihat: (key: TesbihatKey) => void;
  onResetTesbihat: () => void;
  onIncrementCustomZikir: (id: string) => void;
  onResetCustomZikir: (id: string) => void;
  onAddCustomZikir: (title: string, target: number) => void;
  onToggleSetting: (key: 'haptics' | 'sound' | 'showArabic') => void;
}

type TesbihMode = 'kucuk' | 'buyuk' | 'zikirmatik';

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
  const [mode, setMode] = useState<TesbihMode>('kucuk');
  const [selectedPrayer, setSelectedPrayer] = useState<PrayerKey>('fajr');
  const [stepIndex, setStepIndex] = useState(0);
  const [stepCount, setStepCount] = useState(0);
  const [finished, setFinished] = useState(false);

  const [newTitle, setNewTitle] = useState('');
  const [newTarget, setNewTarget] = useState('33');

  const steps: TesbihatStep[] =
    mode === 'kucuk' ? KUCUK_TESBIHAT : BUYUK_TESBIHAT[selectedPrayer].steps;

  const currentStep = steps[Math.min(stepIndex, steps.length - 1)] ?? steps[0]!;

  const resetReader = () => {
    setStepIndex(0);
    setStepCount(0);
    setFinished(false);
  };

  const handleModeChange = (nextMode: TesbihMode) => {
    setMode(nextMode);
    resetReader();
  };

  const handlePrayerChange = (prayer: PrayerKey) => {
    setSelectedPrayer(prayer);
    resetReader();
  };

  const advanceStep = () => {
    if (stepIndex + 1 >= steps.length) {
      setFinished(true);
    } else {
      setStepIndex((i) => i + 1);
      setStepCount(0);
    }
  };

  const handleActionTap = () => {
    if (state.settings.haptics && typeof navigator !== 'undefined' && 'vibrate' in navigator) {
      navigator.vibrate(12);
    }

    if (currentStep.repeat <= 1) {
      advanceStep();
      return;
    }

    const nextCount = stepCount + 1;
    if (nextCount >= currentStep.repeat) {
      advanceStep();
    } else {
      setStepCount(nextCount);
    }
  };

  const handlePrev = () => {
    if (finished) {
      setFinished(false);
      setStepCount(0);
      return;
    }
    if (stepIndex > 0) {
      setStepIndex((i) => i - 1);
      setStepCount(0);
    }
  };

  const handleAddZikir = (e: Event) => {
    e.preventDefault();
    const title = newTitle.trim();
    const parsedTarget = Math.max(1, Math.min(1000, Number(newTarget) || 33));
    if (!title) return;
    onAddCustomZikir(title, parsedTarget);
    setNewTitle('');
    setNewTarget('33');
  };

  const progressPct = finished
    ? 100
    : Math.round(((stepIndex + stepCount / Math.max(1, currentStep.repeat)) / steps.length) * 100);

  return (
    <div class="bento-stack">
      <div class="tesbih-pills" role="tablist" aria-label="Tesbihat modu">
        <button
          type="button"
          role="tab"
          aria-selected={mode === 'kucuk'}
          class={`tesbih-pill ${mode === 'kucuk' ? 'active' : ''}`}
          onClick={() => handleModeChange('kucuk')}
        >
          Küçük Tesbihat
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={mode === 'buyuk'}
          class={`tesbih-pill ${mode === 'buyuk' ? 'active' : ''}`}
          onClick={() => handleModeChange('buyuk')}
        >
          Büyük Tesbihat (5 Vakit)
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={mode === 'zikirmatik'}
          class={`tesbih-pill ${mode === 'zikirmatik' ? 'active' : ''}`}
          onClick={() => handleModeChange('zikirmatik')}
        >
          Özel Zikirmatik
        </button>
      </div>

      {(mode === 'kucuk' || mode === 'buyuk') && (
        <section class="card reader-card" aria-live="polite">
          {mode === 'buyuk' && (
            <div
              class="tesbih-pills"
              style={{ justifyContent: 'flex-start', marginBottom: '1rem' }}
              role="tablist"
              aria-label="Vakit seçimi"
            >
              {PRAYERS.map((p) => (
                <button
                  key={p.key}
                  type="button"
                  role="tab"
                  aria-selected={selectedPrayer === p.key}
                  class={`tesbih-pill ${selectedPrayer === p.key ? 'active' : ''}`}
                  onClick={() => handlePrayerChange(p.key)}
                >
                  {p.label}
                </button>
              ))}
            </div>
          )}

          <div class="reader-top">
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
              <button
                type="button"
                class={`tesbih-pill ${state.settings.showArabic ? 'active' : ''}`}
                aria-pressed={Boolean(state.settings.showArabic)}
                onClick={() => onToggleSetting('showArabic')}
                title="Arapça metni göster veya gizle"
              >
                ع Arapça
              </button>
              <span class="prayer-hint tabular">
                {finished
                  ? 'Tamamlandı'
                  : `Adım ${stepIndex + 1} / ${steps.length}`}
              </span>
            </div>
            <div style={{ display: 'flex', gap: '0.4rem' }}>
              <button
                type="button"
                class="icon-btn"
                disabled={stepIndex === 0 && !finished}
                onClick={handlePrev}
                aria-label="Önceki adım"
                title="Önceki adım"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path d="M15 6L9 12L15 18" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" />
                </svg>
              </button>
              <button
                type="button"
                class="icon-btn"
                disabled={finished}
                onClick={advanceStep}
                aria-label="Sonraki adım"
                title="Sonraki adım"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path d="M9 6L15 12L9 18" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" />
                </svg>
              </button>
              <button
                type="button"
                class="icon-btn"
                onClick={resetReader}
                aria-label="Baştan başla"
                title="Baştan başla"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path d="M4 12A8 8 0 1 0 6.3 6.3L4 8.5" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" />
                  <path d="M4 4V8.5H8.5" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" />
                </svg>
              </button>
            </div>
          </div>

          <div class="progress-track" style={{ marginBottom: '1.25rem' }}>
            <div
              class={`progress-fill ${finished ? 'saffron' : ''}`}
              style={{ width: `${progressPct}%` }}
            />
          </div>

          {finished ? (
            <div class="reader-done">
              <span class="reader-done-badge">
                <IconCheck />
              </span>
              <h2 class="card-title">Tesbihat Tamamlandı</h2>
              <p class="prayer-hint">
                Allah kabul etsin. İstersen baştan başlayabilir veya başka bir vakit seçebilirsin.
              </p>
              <button type="button" class="btn btn-primary" onClick={resetReader}>
                Baştan Başla
              </button>
            </div>
          ) : (
            <div class="reader-body">
              {currentStep.repeat > 1 && (
                <button
                  type="button"
                  class="reader-dial"
                  onClick={handleActionTap}
                  aria-label={`${currentStep.title} sayacını bir artır`}
                >
                  <svg class="tesbih-beads-svg" viewBox="0 0 156 156" aria-hidden="true">
                    {Array.from({ length: currentStep.repeat }, (_, idx) => {
                      const angle = (idx / currentStep.repeat) * 2 * Math.PI - Math.PI / 2;
                      const cx = 78 + Math.cos(angle) * 64;
                      const cy = 78 + Math.sin(angle) * 64;
                      const isFilled = idx < stepCount;
                      const isCurrent = idx === stepCount - 1;
                      const r = currentStep.repeat <= 10 ? 4.8 : 3.2;
                      return (
                        <circle
                          key={idx}
                          cx={cx}
                          cy={cy}
                          r={isCurrent ? r + 1.2 : r}
                          fill={isFilled ? '#3B5B6D' : '#DFDDD6'}
                        />
                      );
                    })}
                  </svg>
                  <span class="reader-dial-num tabular">{stepCount}</span>
                  <span class="reader-dial-sub tabular">/ {currentStep.repeat}</span>
                </button>
              )}

              <div class="reader-head">
                <h2 class="reader-title">{currentStep.title}</h2>
              </div>

              {Boolean(state.settings.showArabic) && (
                <p class="arabic reader-arabic">{currentStep.arabic}</p>
              )}
              <p class="reader-turkish">{currentStep.turkish}</p>
              {currentStep.meaning && <p class="prayer-hint">{currentStep.meaning}</p>}

              {currentStep.repeat <= 1 && (
                <button
                  type="button"
                  class="reader-next-pill"
                  onClick={handleActionTap}
                >
                  <span>
                    {stepIndex + 1 === steps.length
                      ? 'Tesbihatı Tamamla'
                      : `Sıradaki: ${steps[stepIndex + 1]?.title}`}
                  </span>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <path
                      d="M9 6L15 12L9 18"
                      stroke="currentColor"
                      stroke-width="2.2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                  </svg>
                </button>
              )}
            </div>
          )}
        </section>
      )}

      {mode === 'zikirmatik' && (
        <>
          <TesbihDial
            state={state}
            day={day}
            onIncrementTesbihat={onIncrementTesbihat}
            onResetTesbihat={onResetTesbihat}
            onIncrementCustomZikir={onIncrementCustomZikir}
            onResetCustomZikir={onResetCustomZikir}
            onToggleSetting={onToggleSetting}
          />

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
        </>
      )}
    </div>
  );
}
