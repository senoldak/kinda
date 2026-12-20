import { useState } from 'preact/hooks';
import { PRAYERS } from '../lib/defaults';
import {
  calculateDayXp,
  countCompletedPrayers,
  isTesbihatComplete,
} from '../lib/gamification';
import type {
  DayRecord,
  HabitItem,
  KindaState,
  LevelInfo,
  PrayerKey,
  PrayerStatus,
  TesbihatKey,
} from '../lib/types';
import { IconCheck, IconPrayer } from './Icons';
import { TesbihDial } from './TesbihDial';

interface TodayViewProps {
  state: KindaState;
  day: DayRecord;
  todayLabel: string;
  level: LevelInfo;
  totalXp: number;
  streak: number;
  onSetPrayer: (key: PrayerKey, status: PrayerStatus) => void;
  onToggleHabit: (habitId: string) => void;
  onAddHabit: (title: string) => void;
  onRemoveHabit: (habitId: string) => void;
  onIncrementTesbihat: (key: TesbihatKey) => void;
  onResetTesbihat: () => void;
  onIncrementCustomZikir: (id: string) => void;
  onResetCustomZikir: (id: string) => void;
  onToggleSetting: (key: 'haptics' | 'sound' | 'showArabic') => void;
}

const STATUS_OPTIONS: { value: PrayerStatus; label: string }[] = [
  { value: 'on_time', label: 'Vaktinde' },
  { value: 'congregation', label: 'Cemaatle' },
  { value: 'qada', label: 'Kaza' },
];

export function TodayView({
  state,
  day,
  todayLabel,
  level,
  streak,
  onSetPrayer,
  onToggleHabit,
  onAddHabit,
  onRemoveHabit,
  onIncrementTesbihat,
  onResetTesbihat,
  onIncrementCustomZikir,
  onResetCustomZikir,
  onToggleSetting,
}: TodayViewProps) {
  const [newHabit, setNewHabit] = useState('');

  const completedPrayers = countCompletedPrayers(day);
  const completedVirds = state.virdGoals.filter(
    (g) => (day.virdProgress[g.id] ?? 0) >= g.target,
  ).length;
  const tesbihatDone = isTesbihatComplete(day) ? 1 : 0;
  const totalTasks = 5 + state.virdGoals.length + 1 + state.habits.length;
  const doneTasks =
    completedPrayers + completedVirds + tesbihatDone + day.habitsDone.length;
  const dailyPct = Math.min(100, Math.round((doneTasks / Math.max(1, totalTasks)) * 100));
  const todayXp = calculateDayXp(day, state);

  const handleSubmitHabit = (e: Event) => {
    e.preventDefault();
    const trimmed = newHabit.trim();
    if (!trimmed) return;
    onAddHabit(trimmed);
    setNewHabit('');
  };

  return (
    <div class="bento-stack">
      <section class="nordic-strip" aria-label="Günün özeti">
        <div>
          <p class="strip-date">{todayLabel}</p>
          <h2 class="strip-title">
            {completedPrayers === 5
              ? 'Bugünün 5 vakti tamamlandı'
              : `Seviye ${level.level} · ${level.title}`}
          </h2>
        </div>

        <div class="strip-progress">
          <div style={{ flex: 1 }}>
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
              <span>Günün Ritmi</span>
              <span>
                %{dailyPct} · +{todayXp} XP {streak > 0 ? `· ${streak} gün` : ''}
              </span>
            </div>
            <div class="progress-track">
              <div class="progress-fill" style={{ width: `${dailyPct}%` }} />
            </div>
          </div>
        </div>
      </section>

      <div class="bento-grid">
        <TesbihDial
          state={state}
          day={day}
          onIncrementTesbihat={onIncrementTesbihat}
          onResetTesbihat={onResetTesbihat}
          onIncrementCustomZikir={onIncrementCustomZikir}
          onResetCustomZikir={onResetCustomZikir}
          onToggleSetting={onToggleSetting}
          compact
        />

        <div class="bento-stack">
          <section class="card" aria-labelledby="prayers-heading">
            <div class="card-head">
              <h2 id="prayers-heading" class="card-title">
                5 Vakit Namaz
              </h2>
              <span class="card-badge tabular">{completedPrayers} / 5</span>
            </div>

            <div class="prayer-list">
              {PRAYERS.map((prayer) => {
                const current = day.prayers[prayer.key];
                const isSealed = current !== 'none';
                return (
                  <div class={`prayer-item ${isSealed ? 'sealed' : ''}`} key={prayer.key}>
                    <div class="prayer-left">
                      <span class="prayer-icon">
                        <IconPrayer prayer={prayer.key} />
                      </span>
                      <div>
                        <p class="prayer-name">{prayer.label}</p>
                        <p class="prayer-hint">{prayer.hint}</p>
                      </div>
                    </div>
                    <div class="prayer-chips" role="group" aria-label={`${prayer.label} durumu`}>
                      {STATUS_OPTIONS.map((opt) => {
                        const isActive = current === opt.value;
                        return (
                          <button
                            key={opt.value}
                            type="button"
                            class={`chip ${isActive ? `active-${opt.value}` : ''}`}
                            aria-pressed={isActive}
                            onClick={() =>
                              onSetPrayer(prayer.key, isActive ? 'none' : opt.value)
                            }
                          >
                            {opt.label}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          <section class="card" aria-labelledby="habits-heading">
            <div class="card-head">
              <h2 id="habits-heading" class="card-title">
                İyilik & Sünnet
              </h2>
              <span class="card-badge tabular">
                {day.habitsDone.length}/{state.habits.length}
              </span>
            </div>

            <div class="habit-list">
              {state.habits.map((habit: HabitItem) => {
                const done = day.habitsDone.includes(habit.id);
                return (
                  <div class="habit-row" key={habit.id}>
                    <button
                      type="button"
                      class={`habit-btn ${done ? 'done' : ''}`}
                      aria-pressed={done}
                      onClick={() => onToggleHabit(habit.id)}
                    >
                      <span>{habit.title}</span>
                      <span class="habit-check" aria-hidden="true">
                        {done && <IconCheck />}
                      </span>
                    </button>
                    {state.habits.length > 1 && (
                      <button
                        type="button"
                        class="icon-btn"
                        title="Alışkanlığı kaldır"
                        aria-label={`${habit.title} alışkanlığını kaldır`}
                        onClick={() => onRemoveHabit(habit.id)}
                      >
                        ×
                      </button>
                    )}
                  </div>
                );
              })}
            </div>

            <form
              onSubmit={handleSubmitHabit}
              style={{ display: 'flex', gap: '0.5rem', marginTop: '0.9rem' }}
            >
              <input
                type="text"
                class="input"
                value={newHabit}
                onInput={(e) => setNewHabit((e.target as HTMLInputElement).value)}
                placeholder="Yeni iyilik veya sünnet..."
                maxLength={60}
              />
              <button type="submit" class="btn btn-primary">
                Ekle
              </button>
            </form>
          </section>
        </div>
      </div>
    </div>
  );
}
