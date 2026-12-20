import { useState } from 'preact/hooks';
import { STRINGS } from '../lib/i18n';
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
  const [showAdd, setShowAdd] = useState(false);

  const lang = state.settings.lang ?? 'tr';
  const t = STRINGS[lang];

  const completedCount = state.virdGoals.filter(
    (g) => (day.virdProgress[g.id] ?? 0) >= g.target,
  ).length;
  const totalCount = Math.max(1, state.virdGoals.length);
  const pctTotal = Math.round((completedCount / totalCount) * 100);

  const handleAdd = (e: Event) => {
    e.preventDefault();
    const trimmed = title.trim();
    const parsedTarget = Math.max(1, Math.min(500, Number(target) || 1));
    if (!trimmed) return;
    onAddVirdGoal(trimmed, unit.trim() || 'adet', parsedTarget);
    setTitle('');
    setTarget('1');
    setShowAdd(false);
  };

  return (
    <div class="bento-stack">
      <section class="nordic-strip" aria-label={t.nav.vird}>
        <div>
          <p class="strip-date">{t.nav.vird}</p>
          <h2 class="strip-title tabular">
            {completedCount} / {state.virdGoals.length}
          </h2>
        </div>

        <div class="strip-progress">
          <div style={{ flex: 1 }}>
            <div class="progress-track">
              <div class="progress-fill saffron" style={{ width: `${pctTotal}%` }} />
            </div>
          </div>
          <button
            type="button"
            class="btn btn-primary"
            style={{ minHeight: '38px', padding: '0.4rem 0.9rem' }}
            onClick={() => setShowAdd((v) => !v)}
          >
            {showAdd ? '×' : `+ ${t.today.add}`}
          </button>
        </div>
      </section>

      {showAdd && (
        <section class="card">
          <form
            onSubmit={handleAdd}
            style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}
          >
            <input
              type="text"
              class="input"
              value={title}
              onInput={(e) => setTitle((e.target as HTMLInputElement).value)}
              placeholder="Yasin, Cevşen, Salavat..."
              maxLength={60}
              autoFocus
            />
            <div style={{ display: 'grid', gridTemplateColumns: '90px 1fr auto', gap: '0.5rem' }}>
              <input
                type="number"
                class="input tabular"
                min={1}
                max={500}
                value={target}
                onInput={(e) => setTarget((e.target as HTMLInputElement).value)}
              />
              <input
                type="text"
                class="input"
                value={unit}
                onInput={(e) => setUnit((e.target as HTMLInputElement).value)}
                maxLength={20}
              />
              <button type="submit" class="btn btn-primary">
                {t.today.add}
              </button>
            </div>
          </form>
        </section>
      )}

      <div class="vird-grid">
        {state.virdGoals.map((goal: VirdGoal) => {
          const current = day.virdProgress[goal.id] ?? 0;
          const pct = Math.min(100, Math.round((current / Math.max(1, goal.target)) * 100));
          const done = current >= goal.target;

          return (
            <div class={`vird-card ${done ? 'done' : ''}`} key={goal.id}>
              <div class="vird-top">
                <div>
                  <p class="prayer-name">{goal.title}</p>
                  <p class="prayer-hint tabular">
                    {current} / {goal.target} {goal.unit}
                  </p>
                </div>
                {state.virdGoals.length > 1 && (
                  <button
                    type="button"
                    class="icon-btn"
                    style={{ minWidth: '30px', minHeight: '30px' }}
                    aria-label={`${goal.title} sil`}
                    onClick={() => onRemoveVirdGoal(goal.id)}
                  >
                    ×
                  </button>
                )}
              </div>

              <div class="progress-track">
                <div
                  class={`progress-fill ${done ? 'saffron' : ''}`}
                  style={{ width: `${pct}%` }}
                />
              </div>

              <div class="vird-actions">
                <button
                  type="button"
                  class="icon-btn"
                  aria-label={`${goal.title} azalt`}
                  onClick={() => onUpdateVirdProgress(goal.id, -1)}
                >
                  −
                </button>
                <button
                  type="button"
                  class="btn btn-primary"
                  style={{ flex: 1, minHeight: '36px' }}
                  onClick={() => onUpdateVirdProgress(goal.id, 1)}
                >
                  +1 {goal.unit}
                </button>
                {goal.target >= 5 && (
                  <button
                    type="button"
                    class="btn"
                    style={{ minHeight: '36px', padding: '0.35rem 0.7rem' }}
                    onClick={() => onUpdateVirdProgress(goal.id, 5)}
                  >
                    +5
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
