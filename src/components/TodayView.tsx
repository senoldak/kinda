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
} from '../lib/types';
import { IconCheck, IconPrayer } from './Icons';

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
  onGoTesbih: () => void;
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
  totalXp,
  streak,
  onSetPrayer,
  onToggleHabit,
  onAddHabit,
  onRemoveHabit,
  onGoTesbih,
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

  const ringRadius = 56;
  const ringCircumference = 2 * Math.PI * ringRadius;
  const ringOffset = ringCircumference * (1 - dailyPct / 100);

  const handleSubmitHabit = (e: Event) => {
    e.preventDefault();
    const trimmed = newHabit.trim();
    if (!trimmed) return;
    onAddHabit(trimmed);
    setNewHabit('');
  };

  return (
    <div class="bento-stack">
      <section class="hero-card" aria-label="Günün özeti">
        <div>
          <p class="hero-date">{todayLabel}</p>
          <h2 class="hero-title">
            {completedPrayers === 5
              ? 'Bugünün 5 vakti mühürlendi'
              : 'Bugünkü ritmini canlı tut'}
          </h2>
          <p class="hero-sub">
            {streak > 0
              ? `${streak} günlük seridesin. Bugün +${todayXp} XP topladın.`
              : `İlk vakti veya tesbihatı işaretleyerek bugünkü serini başlat.`}
          </p>

          <div class="hero-xp-bar">
            <div class="hero-xp-meta tabular">
              <span>
                Seviye {level.level} · {level.title}
              </span>
              <span>
                {totalXp} XP ({level.nextLevelXp - level.currentXp} kaldı)
              </span>
            </div>
            <div class="hero-track">
              <div class="hero-fill" style={{ width: `${level.progressPercent}%` }} />
            </div>
          </div>
        </div>

        <div class="hero-ring-wrap" aria-label={`Günlük ilerleme yüzde ${dailyPct}`}>
          <svg class="hero-ring-svg" width="132" height="132" viewBox="0 0 132 132">
            <circle
              cx="66"
              cy="66"
              r={ringRadius}
              fill="none"
              stroke="rgba(255,255,255,0.16)"
              stroke-width="10"
            />
            <circle
              cx="66"
              cy="66"
              r={ringRadius}
              fill="none"
              stroke="#D49424"
              stroke-width="10"
              stroke-linecap="round"
              stroke-dasharray={ringCircumference}
              stroke-dashoffset={ringOffset}
            />
          </svg>
          <span class="hero-ring-pct tabular">%{dailyPct}</span>
          <span class="hero-ring-label">Günün Ritmi</span>
        </div>
      </section>

      <div class="bento-grid">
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

        <div class="bento-stack">
          <section class="card" aria-labelledby="quick-tesbih-heading">
            <div class="card-head">
              <h2 id="quick-tesbih-heading" class="card-title">
                Namaz Tesbihatı
              </h2>
              <span class={`card-badge tabular ${tesbihatDone ? 'saffron' : ''}`}>
                {day.tesbihat.subhanallah +
                  day.tesbihat.alhamdulillah +
                  day.tesbihat.allahuakbar}
                /99
              </span>
            </div>
            <p class="prayer-hint" style={{ marginBottom: '0.9rem' }}>
              {tesbihatDone
                ? 'Bugünkü 33×3 tesbihat tamamlandı.'
                : '33 Sübhanallah, 33 Elhamdülillah, 33 Allahu Ekber halkasını aç.'}
            </p>
            <button
              type="button"
              class="btn btn-primary"
              style={{ width: '100%' }}
              onClick={onGoTesbih}
            >
              Tesbih Halkasını Aç
            </button>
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
