import { useEffect, useRef } from 'preact/hooks';
import { PRAYERS, TESBIHAT_SET, getMissedPrayers } from '../lib/defaults';
import { getDayRecord } from '../lib/gamification';
import { formatHijriDate, getHijriDate } from '../lib/hijri';
import { fmt, getLocale, localizeDefault, localizeGoal, STRINGS } from '../lib/i18n';
import { getActiveThreeMonthsSlot, getThreeMonthsPeriodPhrase } from '../lib/threeMonthsData';
import type {
  VirdlyState,
  LangKey,
  PrayerKey,
  PrayerStatus,
  TesbihatKey,
} from '../lib/types';
import { IconCheck, IconPrayer, IconSpark } from './Icons';

interface DayDetailModalProps {
  state: VirdlyState;
  dateKey: string;
  todayKey: string;
  onClose: () => void;
  onSetPrayer: (dateKey: string, key: PrayerKey, status: PrayerStatus) => void;
  onToggleHabit: (dateKey: string, habitId: string) => void;
  onUpdateVird: (dateKey: string, goalId: string, delta: number) => void;
  onUpdateTesbihat: (dateKey: string, key: TesbihatKey, delta: number) => void;
  onUpdateQuestCount: (dateKey: string, id: string, delta: number) => void;
  onAddMissedToQada: (dateKey: string) => void;
  onToggleTerawih: (dateKey: string) => void;
  onToggleRestDay: (dateKey: string) => void;
}

function parseDateKey(dateKey: string): Date {
  const [y, m, d] = dateKey.split('-').map(Number);
  return new Date(y ?? 1970, (m ?? 1) - 1, d ?? 1, 12, 0, 0);
}

function formatLocalDate(date: Date, lang: LangKey): string {
  return new Intl.DateTimeFormat(getLocale(lang), {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(date);
}

export function DayDetailModal({
  state,
  dateKey,
  todayKey,
  onClose,
  onSetPrayer,
  onToggleHabit,
  onUpdateVird,
  onUpdateTesbihat,
  onUpdateQuestCount,
  onAddMissedToQada,
  onToggleTerawih,
  onToggleRestDay,
}: DayDetailModalProps) {
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    closeBtnRef.current?.focus();
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onClose]);

  const lang: LangKey = state.settings.lang ?? 'tr';
  const t = STRINGS[lang];
  const date = parseDateKey(dateKey);
  const day = getDayRecord(state, dateKey);
  const offset = state.settings.hijriOffset ?? 0;
  const dayHijri = getHijriDate(date, offset);
  const isPast = dateKey < todayKey;
  const showArabic = Boolean(state.settings.showArabic) || lang === 'ar';
  const activeSlot = getActiveThreeMonthsSlot(dayHijri);
  const missed = isPast ? getMissedPrayers(day) : [];
  const missedLabels = missed.map((k) => t.prayers[k]).join(', ');

  const quests: {
    id: string;
    label: string;
    target: number;
    arabic?: string;
  }[] = [
    ...(activeSlot
      ? [
          {
            id: activeSlot.period.id,
            label: getThreeMonthsPeriodPhrase(activeSlot.period, lang),
            target: activeSlot.period.target,
          },
        ]
      : []),
    { id: 'istighfar', label: t.today.dailyQuestIstighfar, target: 100 },
    { id: 'tevhid', label: t.today.dailyQuestTevhid, target: 100 },
    { id: 'ihlas', label: t.today.dailyQuestIhlas, target: 100 },
    ...(dayHijri.isRamadan
      ? [
          {
            id: 'af-duasi',
            label: t.today.dailyQuestAf,
            target: 100,
            arabic: 'اللَّهُمَّ إِنَّكَ عَفُوٌّ كَرِيمٌ تُحِبُّ الْعَفْوَ فَاعْفُ عَنِّي',
          },
        ]
      : []),
  ];

  return (
    <div
      class="modal-backdrop"
      role="presentation"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        class="modal-sheet day-modal-sheet"
        role="dialog"
        aria-modal="true"
        aria-label={`${t.dayDetail.title} · ${formatLocalDate(date, lang)}`}
      >
        <div class="day-modal-head">
          <div class="day-modal-title-wrap">
            <p class="strip-date" style={{ margin: 0 }}>
              {formatLocalDate(date, lang)}
            </p>
            <p class="strip-date" style={{ margin: 0, color: 'var(--accent)' }}>
              {formatHijriDate(dayHijri, lang)}
            </p>
          </div>
          <button
            ref={closeBtnRef}
            type="button"
            class="icon-btn dial-close"
            onClick={onClose}
            aria-label={t.ui.close}
          >
            ×
          </button>
        </div>

        <p class="prayer-hint">{t.dayDetail.editHint}</p>

        <section class="day-block" aria-label={t.dayDetail.restDay}>
          <button
            type="button"
            class={`prayer-item ${day.restDay ? 'sealed' : ''}`}
            style={{ width: '100%', textAlign: 'left' }}
            aria-pressed={Boolean(day.restDay)}
            onClick={() => onToggleRestDay(dateKey)}
          >
            <div class="prayer-left">
              <div>
                <div class="prayer-name">
                  {day.restDay ? t.dayDetail.restDayActive : t.dayDetail.restDay}
                </div>
                <div class="prayer-hint" style={{ margin: 0 }}>
                  {t.dayDetail.restDayHint}
                </div>
              </div>
            </div>
            <span class="habit-check" aria-hidden="true">
              {day.restDay && <IconCheck />}
            </span>
          </button>
        </section>

        {missed.length > 0 && (
          <section class="day-block day-missed" aria-label={t.dayDetail.missedTitle}>
            <div class="dq-card-head">
              <h3 class="dq-card-title">{t.dayDetail.missedTitle}</h3>
              <span class="prayer-hint tabular">{missed.length}/5</span>
            </div>
            <p class="prayer-hint" style={{ color: 'var(--ink)', fontWeight: 600 }}>
              {fmt(t.dayDetail.missedDesc, missedLabels)}
            </p>
            <button
              type="button"
              class="set-opt active"
              onClick={() => onAddMissedToQada(dateKey)}
            >
              {t.dayDetail.missedAdd}
            </button>
          </section>
        )}

        <section class="day-block" aria-label={t.today.prayersTitle}>
          <div class="dq-card-head">
            <h3 class="dq-card-title">{t.today.prayersTitle}</h3>
            <span class="prayer-hint tabular">
              {PRAYERS.filter((p) => day.prayers[p.key] !== 'none').length}/5
            </span>
          </div>
          <div class="prayer-list">
            {PRAYERS.map((prayer) => {
              const done = day.prayers[prayer.key] !== 'none';
              return (
                <button
                  key={prayer.key}
                  type="button"
                  class={`prayer-item ${done ? 'sealed' : ''}`}
                  style={{ width: '100%', textAlign: 'left' }}
                  aria-pressed={done}
                  onClick={() => onSetPrayer(dateKey, prayer.key, done ? 'none' : 'on_time')}
                >
                  <div class="prayer-left">
                    <span class="prayer-icon">
                      <IconPrayer prayer={prayer.key} />
                    </span>
                    <span class="prayer-name">{t.prayers[prayer.key]}</span>
                  </div>
                  <span class="habit-check" aria-hidden="true">
                    {done && <IconCheck />}
                  </span>
                </button>
              );
            })}
          </div>
        </section>

        {dayHijri.isRamadan && (
          <section class="day-block" aria-label={t.ramadan.terawih}>
            <div class="dq-card-head">
              <h3 class="dq-card-title">{t.ramadan.terawih}</h3>
            </div>
            <button
              type="button"
              class={`ramadan-terawih-btn ${day.terawihDone ? 'active' : ''}`}
              aria-pressed={Boolean(day.terawihDone)}
              onClick={() => onToggleTerawih(dateKey)}
            >
              <span class="habit-check" aria-hidden="true">
                {day.terawihDone && <IconCheck />}
              </span>
              <span>{t.ramadan.terawih}</span>
            </button>
          </section>
        )}

        <section class="day-block" aria-label={t.dayDetail.questsTitle}>
          <div class="dq-card-head">
            <h3 class="dq-card-title">
              <IconSpark />
              {t.dayDetail.questsTitle}
            </h3>
          </div>
          <div class="day-stepper-list">
            {quests.map((q) => {
              const count = day.customZikirCounts[q.id] ?? 0;
              const done = count >= q.target;
              return (
                <div class={`day-stepper-row ${done ? 'is-done' : ''}`} key={q.id}>
                  <div class="day-stepper-info">
                    <span class="day-stepper-name">{q.label}</span>
                    {showArabic && q.arabic && lang !== 'ar' && (
                      <span class="arabic" style={{ fontSize: '0.86rem' }}>
                        {q.arabic}
                      </span>
                    )}
                  </div>
                  <div class="qada-stepper">
                    <button
                      type="button"
                      class="qada-step-btn"
                      disabled={count <= 0}
                      onClick={() => onUpdateQuestCount(dateKey, q.id, -1)}
                      aria-label={fmt(t.ui.decrease, q.label)}
                    >
                      −
                    </button>
                    <span class={`qada-count tabular ${count === 0 ? 'is-zero' : ''}`}>
                      {count}/{q.target}
                    </span>
                    <button
                      type="button"
                      class="qada-step-btn"
                      onClick={() => onUpdateQuestCount(dateKey, q.id, 1)}
                      aria-label={fmt(t.ui.incrementStep, q.label)}
                    >
                      +
                    </button>
                    <button
                      type="button"
                      class="day-plus10 tabular"
                      onClick={() => onUpdateQuestCount(dateKey, q.id, 10)}
                      aria-label={`+10 ${q.label}`}
                    >
                      +10
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        <section class="day-block" aria-label={t.dayDetail.tesbihatTitle}>
          <div class="dq-card-head">
            <h3 class="dq-card-title">{t.dayDetail.tesbihatTitle}</h3>
          </div>
          <div class="day-stepper-list">
            {TESBIHAT_SET.map((item) => {
              const count = day.tesbihat[item.key] ?? 0;
              const done = count >= 33;
              return (
                <div class={`day-stepper-row ${done ? 'is-done' : ''}`} key={item.key}>
                  <div class="day-stepper-info">
                    <span class="day-stepper-name">{t.content.tesbih[item.key].name}</span>
                  </div>
                  <div class="qada-stepper">
                    <button
                      type="button"
                      class="qada-step-btn"
                      disabled={count <= 0}
                      onClick={() => onUpdateTesbihat(dateKey, item.key, -1)}
                      aria-label={fmt(t.ui.decrease, t.content.tesbih[item.key].name)}
                    >
                      −
                    </button>
                    <span class={`qada-count tabular ${count === 0 ? 'is-zero' : ''}`}>
                      {count}/33
                    </span>
                    <button
                      type="button"
                      class="qada-step-btn"
                      onClick={() => onUpdateTesbihat(dateKey, item.key, 1)}
                      aria-label={fmt(t.ui.incrementStep, t.content.tesbih[item.key].name)}
                    >
                      +
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {state.virdGoals.length > 0 && (
          <section class="day-block" aria-label={t.nav.vird}>
            <div class="dq-card-head">
              <h3 class="dq-card-title">{t.nav.vird}</h3>
            </div>
            <div class="day-stepper-list">
              {state.virdGoals.map((goal) => {
                const localizedGoal = localizeGoal(lang, goal.id, goal.title, goal.unit);
                const count = day.virdProgress[goal.id] ?? 0;
                const done = count >= goal.target;
                return (
                  <div class={`day-stepper-row ${done ? 'is-done' : ''}`} key={goal.id}>
                    <div class="day-stepper-info">
                      <span class="day-stepper-name">{localizedGoal.title}</span>
                    </div>
                    <div class="qada-stepper">
                      <button
                        type="button"
                        class="qada-step-btn"
                        disabled={count <= 0}
                        onClick={() => onUpdateVird(dateKey, goal.id, -1)}
                        aria-label={fmt(t.ui.decrease, localizedGoal.title)}
                      >
                        −
                      </button>
                      <span class={`qada-count tabular ${count === 0 ? 'is-zero' : ''}`}>
                        {count}/{goal.target}
                      </span>
                      <button
                        type="button"
                        class="qada-step-btn"
                        onClick={() => onUpdateVird(dateKey, goal.id, 1)}
                        aria-label={fmt(t.ui.incrementStep, localizedGoal.title)}
                      >
                        +
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        )}

        {state.habits.length > 0 && (
          <section class="day-block" aria-label={t.today.habitsTitle}>
            <div class="dq-card-head">
              <h3 class="dq-card-title">{t.today.habitsTitle}</h3>
              <span class="prayer-hint tabular">
                {day.habitsDone.length}/{state.habits.length}
              </span>
            </div>
            <div class="day-habit-grid">
              {state.habits.map((habit) => {
                const done = day.habitsDone.includes(habit.id);
                const title = localizeDefault(lang, 'habits', habit.id, habit.title);
                return (
                  <button
                    key={habit.id}
                    type="button"
                    class={`day-habit-chip ${done ? 'active' : ''}`}
                    aria-pressed={done}
                    onClick={() => onToggleHabit(dateKey, habit.id)}
                  >
                    <span class="habit-check" aria-hidden="true">
                      {done && <IconCheck />}
                    </span>
                    <span>{title}</span>
                  </button>
                );
              })}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
