import { useEffect, useState } from 'preact/hooks';
import { PRAYERS } from '../lib/defaults';
import {
  calculateDayXp,
  countCompletedPrayers,
  isTesbihatComplete,
} from '../lib/gamification';
import { STRINGS } from '../lib/i18n';
import { getCityById } from '../lib/norwayCities';
import { getNextPrayerInfo, getPrayerTimesForCity } from '../lib/prayerTimes';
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
}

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
}: TodayViewProps) {
  const [newHabit, setNewHabit] = useState('');
  const [nowTick, setNowTick] = useState(() => new Date());

  useEffect(() => {
    const id = window.setInterval(() => setNowTick(new Date()), 30000);
    return () => window.clearInterval(id);
  }, []);

  const lang = state.settings.lang ?? 'tr';
  const t = STRINGS[lang];
  const selectedCity = getCityById(state.settings.cityId);
  const calcMethod = state.settings.calcMethod ?? 'mwl_hanafi';
  const asrSchool = state.settings.asrSchool ?? 'hanafi';
  const prayerTimes = getPrayerTimesForCity(selectedCity, nowTick, calcMethod, asrSchool);
  const nextPrayer = getNextPrayerInfo(selectedCity, nowTick, calcMethod, asrSchool);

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
              ? t.today.completedAll
              : `${t.today.level} ${level.level} · ${level.title}`}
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
              <span>{t.today.rhythm}</span>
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
        <section class="card" aria-labelledby="prayers-heading">
            <div class="card-head">
              <h2 id="prayers-heading" class="card-title">
                {t.today.prayersTitle}
              </h2>
              <span class="card-badge tabular">
                {selectedCity.name} · {completedPrayers}/5
              </span>
            </div>

            <div class="next-prayer-bar is-top" aria-live="polite">
              <div class="next-prayer-meta tabular">
                <span>
                  {t.prayers[nextPrayer.nextKey]} · {nextPrayer.nextTime}
                </span>
                <span class="next-prayer-rem">{nextPrayer.remainingLabel}</span>
              </div>
              <div class="progress-track">
                <div
                  class="progress-fill saffron"
                  style={{ width: `${nextPrayer.percent}%` }}
                />
              </div>
            </div>

            <div class="prayer-list">
              {PRAYERS.map((prayer, idx) => {
                const isSealed = day.prayers[prayer.key] !== 'none';
                const time = prayerTimes[prayer.key];
                const nextIdx = PRAYERS.findIndex((p) => p.key === nextPrayer.nextKey);
                const isPassed = nextIdx > 0 && idx < nextIdx;
                const isNext = prayer.key === nextPrayer.nextKey;
                return (
                  <button
                    key={prayer.key}
                    type="button"
                    class={`prayer-item ${isSealed ? 'sealed' : ''} ${isPassed ? 'is-passed' : ''} ${isNext ? 'is-next' : ''}`}
                    style={{ width: '100%', textAlign: 'left' }}
                    aria-pressed={isSealed}
                    onClick={() =>
                      onSetPrayer(prayer.key, isSealed ? 'none' : 'on_time')
                    }
                  >
                    <div class="prayer-left">
                      <span class="prayer-icon">
                        <IconPrayer prayer={prayer.key} />
                      </span>
                      <div>
                        <p class="prayer-name">{t.prayers[prayer.key]}</p>
                        <p class="prayer-hint tabular">{time}</p>
                      </div>
                    </div>
                    <span class="habit-check" aria-hidden="true">
                      {isSealed && <IconCheck />}
                    </span>
                  </button>
                );
              })}
            </div>
          </section>

          <section class="card" aria-labelledby="habits-heading">
            <div class="card-head">
              <h2 id="habits-heading" class="card-title">
                {t.today.habitsTitle}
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
                placeholder={t.today.addHabitPlaceholder}
                maxLength={60}
              />
              <button type="submit" class="btn btn-primary">
                {t.today.add}
              </button>
            </form>
        </section>
      </div>
    </div>
  );
}
