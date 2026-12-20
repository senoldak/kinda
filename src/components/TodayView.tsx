import { useEffect, useState } from 'preact/hooks';
import { PRAYERS } from '../lib/defaults';
import {
  calculateDayXp,
  countCompletedPrayers,
  isTesbihatComplete,
} from '../lib/gamification';
import { STRINGS } from '../lib/i18n';
import { getCityById } from '../lib/norwayCities';
import {
  fetchDiyanetPrayerTimes,
  getNextPrayerInfo,
  getPrayerTimesForCity,
  type FormattedPrayerTimes,
} from '../lib/prayerTimes';
import type {
  DayRecord,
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
}

export function TodayView({
  state,
  day,
  todayLabel,
  level,
  streak,
  onSetPrayer,
}: TodayViewProps) {
  const [nowTick, setNowTick] = useState(() => new Date());
  const [liveDiyanet, setLiveDiyanet] = useState<FormattedPrayerTimes | null>(null);

  useEffect(() => {
    const id = window.setInterval(() => setNowTick(new Date()), 30000);
    return () => window.clearInterval(id);
  }, []);

  const lang = state.settings.lang ?? 'tr';
  const t = STRINGS[lang];
  const selectedCity = getCityById(state.settings.cityId);
  const calcMethod = state.settings.calcMethod ?? 'mwl_hanafi';
  const asrSchool = state.settings.asrSchool ?? 'hanafi';

  useEffect(() => {
    let cancelled = false;
    if (calcMethod !== 'diyanet') {
      setLiveDiyanet(null);
      return;
    }
    fetchDiyanetPrayerTimes(selectedCity, new Date(), asrSchool).then((res) => {
      if (!cancelled && res) setLiveDiyanet(res);
    });
    return () => {
      cancelled = true;
    };
  }, [selectedCity.id, calcMethod, asrSchool]);

  const prayerTimes =
    calcMethod === 'diyanet' && liveDiyanet
      ? liveDiyanet
      : getPrayerTimesForCity(selectedCity, nowTick, calcMethod, asrSchool);
  const nextPrayer = getNextPrayerInfo(
    selectedCity,
    nowTick,
    calcMethod,
    asrSchool,
    calcMethod === 'diyanet' ? liveDiyanet : null,
  );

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

      <section class="card" aria-labelledby="prayers-heading">
        <div class="card-head">
          <h2 id="prayers-heading" class="card-title">
            {t.today.prayersTitle}
          </h2>
          <span class="card-badge tabular">
            {selectedCity.name} · {completedPrayers}/5
          </span>
        </div>

        <div class="prayer-list">
          {PRAYERS.map((prayer, idx) => {
            const isSealed = day.prayers[prayer.key] !== 'none';
            const time = prayerTimes[prayer.key];
            const isNext = nextPrayer.nextTodayIndex === idx;
            const isFuture =
              nextPrayer.nextTodayIndex !== -1 && idx >= nextPrayer.nextTodayIndex;
            const isPassed =
              nextPrayer.nextTodayIndex === -1
                ? idx < 4
                : idx < nextPrayer.nextTodayIndex - 1;
            return (
              <button
                key={prayer.key}
                type="button"
                disabled={isFuture}
                class={`prayer-item ${isSealed ? 'sealed' : ''} ${isPassed ? 'is-passed' : ''} ${isNext ? 'is-next' : ''} ${isFuture && !isNext ? 'is-future' : ''}`}
                style={{ width: '100%', textAlign: 'left' }}
                aria-pressed={isFuture ? undefined : isSealed}
                onClick={() => {
                  if (isFuture) return;
                  onSetPrayer(prayer.key, isSealed ? 'none' : 'on_time');
                }}
              >
                {isNext && (
                  <span
                    class="prayer-fill"
                    style={{ width: `${nextPrayer.percent}%` }}
                    aria-hidden="true"
                  />
                )}
                <div class="prayer-left" style={{ position: 'relative', zIndex: 1 }}>
                  <span class="prayer-icon">
                    <IconPrayer prayer={prayer.key} />
                  </span>
                  <div class="prayer-inline">
                    <span class="prayer-name">{t.prayers[prayer.key]}</span>
                    <span class="prayer-sep" aria-hidden="true">·</span>
                    <span class="prayer-hint tabular">{time}</span>
                  </div>
                </div>
                {isNext ? (
                  <span class="prayer-rem tabular">{nextPrayer.remainingLabel}</span>
                ) : !isFuture ? (
                  <span class="habit-check" aria-hidden="true" style={{ position: 'relative', zIndex: 1 }}>
                    {isSealed && <IconCheck />}
                  </span>
                ) : null}
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
}
