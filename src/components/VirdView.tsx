import { useState } from 'preact/hooks';
import type { DayRecord, KindaState, VirdGoal } from '../lib/types';

interface VirdViewProps {
  state: KindaState;
  day: DayRecord;
  onUpdateVirdProgress: (goalId: string, delta: number) => void;
  onAddVirdGoal: (title: string, unit: string, target: number) => void;
  onRemoveVirdGoal: (goalId: string) => void;
}

export function VirdView({
  state,
  day,
  onUpdateVirdProgress,
  onAddVirdGoal,
  onRemoveVirdGoal,
}: VirdViewProps) {
  const [title, setTitle] = useState('');
  const [unit, setUnit] = useState('sayfa');
  const [target, setTarget] = useState('2');

  const handleAdd = (e: Event) => {
    e.preventDefault();
    const trimmed = title.trim();
    const parsedTarget = Math.max(1, Math.min(500, Number(target) || 1));
    if (!trimmed) return;
    onAddVirdGoal(trimmed, unit.trim() || 'adet', parsedTarget);
    setTitle('');
    setTarget('1');
  };

  return (
    <div class="section-stack">
      <section class="sheet" aria-labelledby="vird-heading">
        <div class="sheet-header">
          <div>
            <h2 id="vird-heading" class="sheet-title">
              Günlük Vird & Kur’an Hedefleri
            </h2>
            <p class="sheet-meta">
              Az ama devamlı olan amel en bereketlisidir
            </p>
          </div>
        </div>

        <div>
          {state.virdGoals.map((goal: VirdGoal) => {
            const current = day.virdProgress[goal.id] ?? 0;
            const pct = Math.min(100, Math.round((current / Math.max(1, goal.target)) * 100));
            const done = current >= goal.target;

            return (
              <div class="vird-item" key={goal.id}>
                <div class="vird-top">
                  <div>
                    <p class="prayer-name">{goal.title}</p>
                    <p class="prayer-sub tabular">
                      {current} / {goal.target} {goal.unit} {done ? '· Tamamlandı' : ''}
                    </p>
                  </div>
                  <div class="vird-stepper">
                    <button
                      type="button"
                      class="step-btn"
                      aria-label={`${goal.title} azalt`}
                      onClick={() => onUpdateVirdProgress(goal.id, -1)}
                    >
                      −
                    </button>
                    <button
                      type="button"
                      class="step-btn"
                      aria-label={`${goal.title} artır`}
                      onClick={() => onUpdateVirdProgress(goal.id, 1)}
                    >
                      +
                    </button>
                    {state.virdGoals.length > 1 && (
                      <button
                        type="button"
                        class="step-btn"
                        title="Virdi sil"
                        aria-label={`${goal.title} hedefini sil`}
                        onClick={() => onRemoveVirdGoal(goal.id)}
                      >
                        ×
                      </button>
                    )}
                  </div>
                </div>
                <div class="progress-track">
                  <div
                    class={`progress-fill ${done ? 'saffron' : ''}`}
                    style={{ width: `${pct}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <section class="sheet" aria-labelledby="new-vird-heading">
        <div class="sheet-header">
          <h2 id="new-vird-heading" class="sheet-title">
            Yeni Vird Hedefi Ekle
          </h2>
        </div>

        <form
          onSubmit={handleAdd}
          style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}
        >
          <input
            type="text"
            class="input"
            value={title}
            onInput={(e) => setTitle((e.target as HTMLInputElement).value)}
            placeholder="Örn: Yasin Suresi, Cevşen, Günlük Meal..."
            maxLength={60}
          />
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr auto', gap: '0.5rem' }}>
            <input
              type="number"
              class="input tabular"
              min={1}
              max={500}
              value={target}
              onInput={(e) => setTarget((e.target as HTMLInputElement).value)}
              placeholder="Hedef"
            />
            <input
              type="text"
              class="input"
              value={unit}
              onInput={(e) => setUnit((e.target as HTMLInputElement).value)}
              placeholder="Birim (sayfa, adet...)"
              maxLength={20}
            />
            <button type="submit" class="btn btn-primary">
              Ekle
            </button>
          </div>
        </form>
      </section>
    </div>
  );
}
