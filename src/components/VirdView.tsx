import { useEffect, useState } from 'preact/hooks';
import { fmt, localizeDefault, localizeGoal, STRINGS } from '../lib/i18n';
import type { DayRecord, HabitItem, VirdlyState, VirdGoal } from '../lib/types';
import { DuaLibraryView } from './DuaLibraryView';
import { HatimCard } from './HatimCard';
import { IconCheck } from './Icons';
import { ThreeMonthsChart } from './ThreeMonthsChart';

interface VirdViewProps {
  state: VirdlyState;
  day: DayRecord;
  initialSubTab?: 'vird' | 'threeMonths' | 'duas' | 'asma';
  onSubTabChange?: (tab: 'vird' | 'threeMonths' | 'duas' | 'asma') => void;
  onUpdateVirdProgress: (goalId: string, delta: number) => void;
  onAddVirdGoal: (title: string, unit: string, target: number) => void;
  onRemoveVirdGoal: (goalId: string) => void;
  onToggleHabit: (habitId: string) => void;
  onAddHabit: (title: string) => void;
  onRemoveHabit: (habitId: string) => void;
  onToggleThreeMonthsDay: (logKey: string) => void;
  onAdvanceHatimPages: (delta: number) => void;
  onSetHatimPage: (page: number) => void;
  onToggleHatimJuz: (juz: number) => void;
  onResetHatim: () => void;
}

export function VirdView({
  state,
  day,
  initialSubTab = 'vird',
  onSubTabChange,
  onUpdateVirdProgress,
  onAddVirdGoal,
  onRemoveVirdGoal,
  onToggleHabit,
  onAddHabit,
  onRemoveHabit,
  onToggleThreeMonthsDay,
  onAdvanceHatimPages,
  onSetHatimPage,
  onToggleHatimJuz,
  onResetHatim,
}: VirdViewProps) {
  const [subTab, setSubTab] = useState<'vird' | 'threeMonths' | 'duas' | 'asma'>(initialSubTab);
  const [title, setTitle] = useState('');
  const [unit, setUnit] = useState(
    () => STRINGS[state.settings.lang ?? 'tr'].content.goals['quran-pages']!.unit,
  );
  const [target, setTarget] = useState('2');
  const [showAdd, setShowAdd] = useState(false);
  const [newHabit, setNewHabit] = useState('');
  const [confirmRemoveId, setConfirmRemoveId] = useState<string | null>(null);
  const [duaShowArabic, setDuaShowArabic] = useState(() => Boolean(state.settings.showArabic));

  useEffect(() => {
    setSubTab(initialSubTab);
  }, [initialSubTab]);

  const switchSubTab = (next: 'vird' | 'threeMonths' | 'duas' | 'asma') => {
    setSubTab(next);
    onSubTabChange?.(next);
  };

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
    onAddVirdGoal(trimmed, unit.trim() || STRINGS[lang].content.goals.salawat!.unit, parsedTarget);
    setTitle('');
    setTarget('1');
    setShowAdd(false);
  };

  const handleAddHabit = (e: Event) => {
    e.preventDefault();
    const trimmed = newHabit.trim();
    if (!trimmed) return;
    onAddHabit(trimmed);
    setNewHabit('');
  };

  return (
    <div class="bento-stack">
      <div class="vird-subtabs">
        <div class="card-tabs-text" role="tablist" aria-label={t.nav.vird}>
          <button
            type="button"
            role="tab"
            aria-selected={subTab === 'vird'}
            class={`card-tab-link ${subTab === 'vird' ? 'active' : ''}`}
            onClick={() => switchSubTab('vird')}
          >
            {t.nav.vird}
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={subTab === 'threeMonths'}
            class={`card-tab-link ${subTab === 'threeMonths' ? 'active' : ''}`}
            onClick={() => switchSubTab('threeMonths')}
          >
            {t.today.threeMonthsTab}
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={subTab === 'duas'}
            class={`card-tab-link ${subTab === 'duas' ? 'active' : ''}`}
            onClick={() => switchSubTab('duas')}
          >
            {t.ui.virdDuasTab}
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={subTab === 'asma'}
            class={`card-tab-link ${subTab === 'asma' ? 'active' : ''}`}
            onClick={() => switchSubTab('asma')}
          >
            {t.ui.virdAsmaTab}
          </button>
        </div>
        {subTab === 'vird' && (
          <button
            type="button"
            class="dq-chart-link"
            onClick={() => setShowAdd((v) => !v)}
          >
            {showAdd ? '×' : `+ ${t.today.add}`}
          </button>
        )}
        {(subTab === 'duas' || subTab === 'asma') && (
          <button
            type="button"
            class="dq-chart-link"
            aria-pressed={duaShowArabic}
            onClick={() => setDuaShowArabic((v) => !v)}
          >
            {t.ui.arabicShort}
          </button>
        )}
      </div>

      {subTab === 'threeMonths' ? (
        <ThreeMonthsChart state={state} onToggleDay={onToggleThreeMonthsDay} />
      ) : subTab === 'duas' || subTab === 'asma' ? (
        <DuaLibraryView mode={subTab} lang={lang} showArabic={duaShowArabic} />
      ) : (
        <>
          <div class="progress-track" style={{ height: '5px' }}>
            <div class="progress-fill" style={{ width: `${pctTotal}%` }} />
          </div>

          {showAdd && (
            <form
              onSubmit={handleAdd}
              class="vird-add-form"
            >
              <input
                type="text"
                class="input"
                value={title}
                onInput={(e) => setTitle((e.target as HTMLInputElement).value)}
                placeholder={t.ui.virdPlaceholder}
                maxLength={60}
                autoFocus
              />
              <div style={{ display: 'grid', gridTemplateColumns: '84px 1fr auto', gap: '0.45rem' }}>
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
                <button type="submit" class="btn btn-primary" style={{ minHeight: '38px' }}>
                  {t.today.add}
                </button>
              </div>
            </form>
          )}

          <div class="vird-cols">
          <div class="dq-list">
            {state.virdGoals.map((goal: VirdGoal) => {
              const current = day.virdProgress[goal.id] ?? 0;
              const pct = Math.min(100, Math.round((current / Math.max(1, goal.target)) * 100));
              const done = current >= goal.target;
              const localizedGoal = localizeGoal(lang, goal.id, goal.title, goal.unit);

              return (
                <div class={`dq-tile ${done ? 'done' : ''}`} key={goal.id}>
                  <span class="prayer-fill" style={{ width: `${pct}%` }} aria-hidden="true" />
                  <button
                    type="button"
                    class="dq-tile-body"
                    onClick={() => onUpdateVirdProgress(goal.id, 1)}
                    aria-label={`+1 ${localizedGoal.title}`}
                  >
                    <span class="dq-tile-name">{localizedGoal.title}</span>
                    <span class="dq-tile-count tabular">
                      {done ? '✓' : `${current}/${goal.target} ${localizedGoal.unit}`}
                    </span>
                  </button>
                  {current > 0 && (
                    <button
                      type="button"
                      class="qada-step-btn"
                      style={{ position: 'relative', zIndex: 1 }}
                      aria-label={fmt(t.ui.decrease, localizedGoal.title)}
                      onClick={() => onUpdateVirdProgress(goal.id, -1)}
                    >
                      −
                    </button>
                  )}
                  {goal.target >= 5 && !done && (
                    <button
                      type="button"
                      class="dq-tile-plus10 tabular"
                      onClick={() => onUpdateVirdProgress(goal.id, 5)}
                      aria-label={`+5 ${localizedGoal.title}`}
                    >
                      +5
                    </button>
                  )}
                  {state.virdGoals.length > 1 && (
                    confirmRemoveId === `vird:${goal.id}` ? (
                      <span style={{ position: 'relative', zIndex: 1, display: 'inline-flex', alignItems: 'center', gap: '0.25rem', paddingInlineEnd: '0.35rem' }}>
                        <button
                          type="button"
                          class="dq-chart-link"
                          style={{ color: 'var(--danger)' }}
                          onClick={() => {
                            onRemoveVirdGoal(goal.id);
                            setConfirmRemoveId(null);
                          }}
                        >
                          {t.ui.confirmDelete}
                        </button>
                        <button
                          type="button"
                          class="dq-chart-link"
                          style={{ color: 'var(--ink-muted)' }}
                          onClick={() => setConfirmRemoveId(null)}
                        >
                          {t.settings.dangerCancel}
                        </button>
                      </span>
                    ) : (
                      <button
                        type="button"
                        class="qada-step-btn"
                        style={{ position: 'relative', zIndex: 1, fontSize: '0.95rem' }}
                        aria-label={fmt(t.ui.remove, localizedGoal.title)}
                        onClick={() => setConfirmRemoveId(`vird:${goal.id}`)}
                      >
                        ×
                      </button>
                    )
                  )}
                </div>
              );
            })}
          </div>

          <HatimCard
            lang={lang}
            hatim={state.hatim}
            dailyQuranTarget={state.virdGoals.find((g) => g.id === 'quran-pages')?.target ?? 2}
            onAdvancePages={onAdvanceHatimPages}
            onSetPage={onSetHatimPage}
            onToggleJuz={onToggleHatimJuz}
            onResetHatim={onResetHatim}
          />

          <section class="today-section" aria-labelledby="habits-heading">
            <div class="dq-card-head">
              <h2 id="habits-heading" class="dq-card-title">
                {t.today.habitsTitle}
              </h2>
              <span class="prayer-hint tabular">
                {day.habitsDone.length}/{state.habits.length}
              </span>
            </div>

            <div class="prayer-list">
              {state.habits.map((habit: HabitItem) => {
                const done = day.habitsDone.includes(habit.id);
                const localizedTitle = localizeDefault(lang, 'habits', habit.id, habit.title);
                return (
                  <div class={`prayer-item ${done ? 'sealed' : ''}`} style={{ padding: '0.2rem 0.45rem 0.2rem 0' }} key={habit.id}>
                    <button
                      type="button"
                      class="dq-tile-body"
                      aria-pressed={done}
                      onClick={() => onToggleHabit(habit.id)}
                    >
                      <span class="dq-tile-name">{localizedTitle}</span>
                      <span class="habit-check" aria-hidden="true">
                        {done && <IconCheck />}
                      </span>
                    </button>
                    {state.habits.length > 1 && (
                      confirmRemoveId === `habit:${habit.id}` ? (
                        <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.25rem' }}>
                          <button
                            type="button"
                            class="dq-chart-link"
                            style={{ color: 'var(--danger)' }}
                            onClick={() => {
                              onRemoveHabit(habit.id);
                              setConfirmRemoveId(null);
                            }}
                          >
                            {t.ui.confirmDelete}
                          </button>
                          <button
                            type="button"
                            class="dq-chart-link"
                            style={{ color: 'var(--ink-muted)' }}
                            onClick={() => setConfirmRemoveId(null)}
                          >
                            {t.settings.dangerCancel}
                          </button>
                        </span>
                      ) : (
                        <button
                          type="button"
                          class="qada-step-btn"
                          style={{ fontSize: '0.95rem' }}
                          aria-label={fmt(t.ui.remove, localizedTitle)}
                          onClick={() => setConfirmRemoveId(`habit:${habit.id}`)}
                        >
                          ×
                        </button>
                      )
                    )}
                  </div>
                );
              })}
            </div>

            <form
              onSubmit={handleAddHabit}
              style={{ display: 'flex', gap: '0.45rem', marginTop: '0.35rem' }}
            >
              <input
                type="text"
                class="input"
                value={newHabit}
                onInput={(e) => setNewHabit((e.target as HTMLInputElement).value)}
                placeholder={t.today.addHabitPlaceholder}
                maxLength={60}
              />
              <button type="submit" class="btn btn-primary" style={{ minHeight: '38px' }}>
                {t.today.add}
              </button>
            </form>
          </section>
          </div>
        </>
      )}
    </div>
  );
}
