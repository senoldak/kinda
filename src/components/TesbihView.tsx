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
  onToggleSetting: (key: 'haptics' | 'sound') => void;
}

type TesbihMode = 'zikirmatik' | 'kucuk' | 'buyuk';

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
  const [checkedSteps, setCheckedSteps] = useState<Record<string, boolean>>({});
  const [newTitle, setNewTitle] = useState('');
  const [newTarget, setNewTarget] = useState('33');

  const toggleStep = (stepKey: string) => {
    setCheckedSteps((prev) => ({ ...prev, [stepKey]: !prev[stepKey] }));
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

  const renderStepList = (steps: TesbihatStep[], prefix: string) => {
    const doneCount = steps.filter((s) => checkedSteps[`${prefix}:${s.id}`]).length;
    const pct = Math.round((doneCount / Math.max(1, steps.length)) * 100);

    return (
      <div>
        <div style={{ marginBottom: '1rem' }}>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              fontSize: '0.82rem',
              fontWeight: 700,
              color: 'var(--ink-muted)',
              marginBottom: '0.35rem',
            }}
            class="tabular"
          >
            <span>İlerleme</span>
            <span>
              {doneCount} / {steps.length} adım
            </span>
          </div>
          <div class="progress-track">
            <div class="progress-fill" style={{ width: `${pct}%` }} />
          </div>
        </div>

        <div class="habit-list">
          {steps.map((step, idx) => {
            const key = `${prefix}:${step.id}`;
            const done = Boolean(checkedSteps[key]);
            return (
              <button
                key={key}
                type="button"
                class={`tesbihat-step ${done ? 'done' : ''}`}
                aria-pressed={done}
                onClick={() => toggleStep(key)}
              >
                <div class="tesbihat-step-top">
                  <span class="tesbihat-step-title">
                    {idx + 1}. {step.title}
                    {step.repeat ? ` (${step.repeat}×)` : ''}
                  </span>
                  <span class="habit-check" aria-hidden="true">
                    {done && <IconCheck />}
                  </span>
                </div>
                {step.arabic && <p class="arabic tesbihat-step-arabic">{step.arabic}</p>}
                <p class="tesbihat-step-tr">{step.turkish}</p>
                {step.note && <p class="prayer-hint">{step.note}</p>}
              </button>
            );
          })}
        </div>
      </div>
    );
  };

  const currentBig = BUYUK_TESBIHAT[selectedPrayer];

  return (
    <div class="bento-stack">
      <div class="tesbih-pills" role="tablist" aria-label="Tesbihat modu">
        <button
          type="button"
          role="tab"
          aria-selected={mode === 'kucuk'}
          class={`tesbih-pill ${mode === 'kucuk' ? 'active' : ''}`}
          onClick={() => setMode('kucuk')}
        >
          Küçük Tesbihat
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={mode === 'buyuk'}
          class={`tesbih-pill ${mode === 'buyuk' ? 'active' : ''}`}
          onClick={() => setMode('buyuk')}
        >
          Büyük Tesbihat (5 Vakit)
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={mode === 'zikirmatik'}
          class={`tesbih-pill ${mode === 'zikirmatik' ? 'active' : ''}`}
          onClick={() => setMode('zikirmatik')}
        >
          Zikirmatik & Özel Zikir
        </button>
      </div>

      {mode === 'kucuk' && (
        <section class="card" aria-labelledby="kucuk-heading">
          <div class="card-head">
            <div>
              <h2 id="kucuk-heading" class="card-title">
                Küçük Tesbihat
              </h2>
              <p class="prayer-hint">Namaz sonrası kısa ve öz tesbihat akışı</p>
            </div>
            <button
              type="button"
              class="btn"
              onClick={() => setCheckedSteps({})}
            >
              Temizle
            </button>
          </div>
          {renderStepList(KUCUK_TESBIHAT, 'kucuk')}
        </section>
      )}

      {mode === 'buyuk' && (
        <section class="card" aria-labelledby="buyuk-heading">
          <div class="card-head">
            <div>
              <h2 id="buyuk-heading" class="card-title">
                Büyük Tesbihat · {currentBig.label}
              </h2>
              <p class="prayer-hint">{currentBig.subtitle}</p>
            </div>
            <button
              type="button"
              class="btn"
              onClick={() => setCheckedSteps({})}
            >
              Temizle
            </button>
          </div>

          <div
            class="tesbih-pills"
            style={{ justifyContent: 'flex-start', marginBottom: '1.1rem' }}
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
                onClick={() => setSelectedPrayer(p.key)}
              >
                {p.label}
              </button>
            ))}
          </div>

          {renderStepList(currentBig.steps, `buyuk-${selectedPrayer}`)}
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
