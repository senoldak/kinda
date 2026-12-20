import { useState } from 'preact/hooks';
import { PRAYERS } from '../lib/defaults';
import { calculateDayXp, countCompletedPrayers } from '../lib/gamification';
import type { DayRecord, HabitItem, KindaState, PrayerKey, PrayerStatus } from '../lib/types';

interface TodayViewProps {
  state: KindaState;
  day: DayRecord;
  onSetPrayer: (key: PrayerKey, status: PrayerStatus) => void;
  onToggleHabit: (habitId: string) => void;
  onAddHabit: (title: string) => void;
  onRemoveHabit: (habitId: string) => void;
}

const STATUS_OPTIONS: { value: PrayerStatus; label: string }[] = [
  { value: 'on_time', label: 'Vaktinde' },
  { value: 'congregation', label: 'Cemaatle' },
  { value: 'qada', label: 'Kaza' },
];

export function TodayView({
  state,
  day,
  onSetPrayer,
  onToggleHabit,
  onAddHabit,
  onRemoveHabit,
}: TodayViewProps) {
  const [newHabit, setNewHabit] = useState('');
  const completedPrayers = countCompletedPrayers(day);
  const todayXp = calculateDayXp(day, state);

  const handleSubmitHabit = (e: Event) => {
    e.preventDefault();
    const trimmed = newHabit.trim();
    if (!trimmed) return;
    onAddHabit(trimmed);
    setNewHabit('');
  };

  return (
    <div class="section-stack">
      <section class="sheet" aria-labelledby="prayers-heading">
        <div class="sheet-header">
          <div>
            <h2 id="prayers-heading" class="sheet-title">
              5 Vakit Namaz
            </h2>
            <p class="sheet-meta tabular">
              {completedPrayers} / 5 vakit mühürlendi · Bugün +{todayXp} XP
            </p>
          </div>
        </div>

        <div class="progress-track" style={{ marginBottom: '1.15rem' }}>
          <div
            class="progress-fill"
            style={{ width: `${(completedPrayers / 5) * 100}%` }}
          />
        </div>

        <div class="prayer-list">
          {PRAYERS.map((prayer) => {
            const current = day.prayers[prayer.key];
            return (
              <div class="prayer-row" key={prayer.key}>
                <div class="prayer-info">
                  <span class="prayer-name">{prayer.label}</span>
                  <span class="prayer-sub">{prayer.hint}</span>
                </div>
                <div class="prayer-actions" role="group" aria-label={`${prayer.label} namazı durumu`}>
                  {STATUS_OPTIONS.map((opt) => {
                    const isActive = current === opt.value;
                    return (
                      <button
                        key={opt.value}
                        type="button"
                        class={`status-chip ${isActive ? `active-${opt.value}` : ''}`}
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

      <section class="sheet" aria-labelledby="habits-heading">
        <div class="sheet-header">
          <div>
            <h2 id="habits-heading" class="sheet-title">
              İyilik & Sünnet Defteri
            </h2>
            <p class="sheet-meta tabular">
              {day.habitsDone.length} / {state.habits.length} tamamlandı
            </p>
          </div>
        </div>

        <div class="habit-grid">
          {state.habits.map((habit: HabitItem) => {
            const done = day.habitsDone.includes(habit.id);
            return (
              <div key={habit.id} style={{ display: 'flex', gap: '0.35rem' }}>
                <button
                  type="button"
                  class={`habit-btn ${done ? 'done' : ''}`}
                  style={{ flex: 1 }}
                  aria-pressed={done}
                  onClick={() => onToggleHabit(habit.id)}
                >
                  <span>{habit.title}</span>
                  <span class="habit-check" aria-hidden="true">
                    {done ? '✓' : ''}
                  </span>
                </button>
                {state.habits.length > 1 && (
                  <button
                    type="button"
                    class="step-btn"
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
          style={{ display: 'flex', gap: '0.5rem', marginTop: '1rem' }}
        >
          <input
            type="text"
            class="input"
            value={newHabit}
            onInput={(e) => setNewHabit((e.target as HTMLInputElement).value)}
            placeholder="Yeni iyilik veya sünnet ekle..."
            maxLength={60}
          />
          <button type="submit" class="btn btn-primary" style={{ whiteSpace: 'nowrap' }}>
            Ekle
          </button>
        </form>
      </section>
    </div>
  );
}
