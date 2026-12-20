import { useEffect, useState } from 'preact/hooks';
import { PRAYERS } from '../lib/defaults';
import {
  countCompletedPrayers,
  getLevelTitle,
  isTesbihatComplete,
} from '../lib/gamification';
import { formatHijriDate, getHijriDate } from '../lib/hijri';
import { STRINGS } from '../lib/i18n';
import {
  getDailyNamazQuoteIndex,
  getNamazQuoteAt,
  NAMAZ_QUOTES,
} from '../lib/namazQuotes';
import { getCityById } from '../lib/norwayCities';
import {
  countThreeMonthsCompleted,
  getActiveThreeMonthsSlot,
} from '../lib/threeMonthsData';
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
  QadaKey,
} from '../lib/types';
import { IconCheck, IconPrayer, IconSpark } from './Icons';

interface TodayViewProps {
  state: KindaState;
  day: DayRecord;
  todayLabel: string;
  level: LevelInfo;
  totalXp: number;
  streak: number;
  onSetPrayer: (key: PrayerKey, status: PrayerStatus) => void;
  onIncrementDailyQuest: (id: string, delta: number) => void;
  onUpdateQada: (key: QadaKey, delta: number) => void;
  onBulkAddQada: (days: number) => void;
  onOpenThreeMonthsChart: () => void;
}

export function TodayView({
  state,
  day,
  todayLabel,
  level,
  onSetPrayer,
  onIncrementDailyQuest,
  onUpdateQada,
  onOpenThreeMonthsChart,
}: TodayViewProps) {
  const [nowTick, setNowTick] = useState(() => new Date());
  const [liveDiyanet, setLiveDiyanet] = useState<FormattedPrayerTimes | null>(null);
  const [showQada, setShowQada] = useState(false);
  const [quoteOpen, setQuoteOpen] = useState(false);
  const [activeQuoteIdx, setActiveQuoteIdx] = useState(() => getDailyNamazQuoteIndex(new Date()));

  useEffect(() => {
    const id = window.setInterval(() => setNowTick(new Date()), 30000);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    if (!quoteOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setQuoteOpen(false);
      } else if (e.key === 'ArrowLeft') {
        setActiveQuoteIdx((i) => (i - 1 + NAMAZ_QUOTES.length) % NAMAZ_QUOTES.length);
      } else if (e.key === 'ArrowRight') {
        setActiveQuoteIdx((i) => (i + 1) % NAMAZ_QUOTES.length);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [quoteOpen]);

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

  const gamificationOn = state.settings.gamification !== false;
  const hijri = getHijriDate(nowTick);
  const hijriLabel = formatHijriDate(hijri, lang);
  const activeThreeMonths = getActiveThreeMonthsSlot(hijri);
  const threeMonthsTotalDone = countThreeMonthsCompleted(state.threeMonthsLog, hijri.year);

  const dailyQuests: {
    id: string;
    label: string;
    target: number;
    text?: string;
    arabic?: string;
  }[] = [
    ...(activeThreeMonths
      ? [
          {
            id: activeThreeMonths.period.id,
            label:
              lang === 'ar'
                ? activeThreeMonths.period.arabic
                : activeThreeMonths.period.transliteration,
            target: activeThreeMonths.period.target,
          },
        ]
      : []),
    { id: 'istighfar', label: t.today.dailyQuestIstighfar, target: 100 },
    { id: 'tevhid', label: t.today.dailyQuestTevhid, target: 100 },
    { id: 'ihlas', label: t.today.dailyQuestIhlas, target: 100 },
    ...(hijri.isRamadan
      ? [
          {
            id: 'af-duasi',
            label: t.today.dailyQuestAf,
            target: 100,
            text: t.today.dailyQuestAfText,
            arabic: 'اللَّهُمَّ إِنَّكَ عَفُوٌّ كَرِيمٌ تُحِبُّ الْعَفْوَ فَاعْفُ عَنِّي',
          },
        ]
      : []),
  ];

  const completedQuestsCount = dailyQuests.filter(
    (q) => (day.customZikirCounts[q.id] ?? 0) >= q.target,
  ).length;
  const totalTasks =
    5 + dailyQuests.length + state.virdGoals.length + 1 + state.habits.length;
  const doneTasks =
    completedPrayers + completedQuestsCount + completedVirds + tesbihatDone + day.habitsDone.length;
  const dailyPct = Math.min(100, Math.round((doneTasks / Math.max(1, totalTasks)) * 100));
  const ramadanQuest = dailyQuests.find((q) => q.id === 'af-duasi');
  const dailyQuoteIdx = getDailyNamazQuoteIndex(nowTick);
  const dailyQuote = getNamazQuoteAt(dailyQuoteIdx);
  const modalQuote = getNamazQuoteAt(activeQuoteIdx);

  const openQuoteModal = () => {
    setActiveQuoteIdx(dailyQuoteIdx);
    setQuoteOpen(true);
  };

  return (
    <div class="bento-stack">
      <section class="today-hero-bare" aria-label="Günün özeti">
        <p class="strip-date">
          {todayLabel} · {hijriLabel}
        </p>
        <h2 class="strip-title hero-level-line">
          {completedPrayers === 5 ? (
            t.today.completedAll
          ) : gamificationOn ? (
            <>
              <span>{getLevelTitle(level.level, lang)}</span>
              <span class="hero-level-tag tabular">
                {t.today.level} {level.level}
              </span>
            </>
          ) : (
            t.today.rhythm
          )}
        </h2>
        <div class="progress-track" style={{ height: '6px' }}>
          <div class="progress-fill" style={{ width: `${dailyPct}%` }} />
        </div>
        <button
          type="button"
          class="today-quote-strip"
          onClick={openQuoteModal}
          aria-label={`Günün namaz sözü: ${dailyQuote.title}. Tamamını okumak için dokun.`}
        >
          <span class="today-quote-text">“{dailyQuote.text}”</span>
        </button>
      </section>

      <section class="today-section dq-section" aria-label={t.today.dailyQuestBadge}>
        <div class="dq-card-head">
          <span class="dq-card-title">
            <IconSpark />
            {hijri.isRamadan
              ? t.today.dailyQuestRamadanBadge
              : hijri.isThreeMonths
                ? t.today.dailyQuestBadge
                : t.nav.vird}
          </span>
          {activeThreeMonths ? (
            <button
              type="button"
              class="dq-chart-link tabular"
              onClick={onOpenThreeMonthsChart}
              aria-label={t.today.chartLink}
            >
              {threeMonthsTotalDone}/90
            </button>
          ) : (
            <span class="prayer-hint tabular">
              {completedQuestsCount}/{dailyQuests.length}
            </span>
          )}
        </div>

        <div class="dq-list">
          {dailyQuests.map((q) => {
            const c = day.customZikirCounts[q.id] ?? 0;
            const done = c >= q.target;
            const pct = Math.min(100, Math.round((c / q.target) * 100));
            return (
              <div class={`dq-tile ${done ? 'done' : ''}`} key={q.id}>
                <span class="prayer-fill" style={{ width: `${pct}%` }} aria-hidden="true" />
                <button
                  type="button"
                  class="dq-tile-body"
                  onClick={() => onIncrementDailyQuest(q.id, 1)}
                  aria-label={`+1 ${q.label} (${c}/${q.target})`}
                >
                  <span class="dq-tile-name">{q.label}</span>
                  <span class="dq-tile-count tabular">
                    {done ? '✓' : `${c}/${q.target}`}
                  </span>
                </button>
                {!done && (
                  <button
                    type="button"
                    class="dq-tile-plus10 tabular"
                    onClick={() => onIncrementDailyQuest(q.id, 10)}
                    aria-label={`+10 ${q.label}`}
                  >
                    +10
                  </button>
                )}
              </div>
            );
          })}
        </div>

        {ramadanQuest?.text && (
          <div class="daily-quest-dua">
            {Boolean(state.settings.showArabic) && ramadanQuest.arabic && lang !== 'ar' && (
              <p class="arabic" style={{ fontSize: '1.1rem', color: 'var(--accent)' }}>
                {ramadanQuest.arabic}
              </p>
            )}
            <p class="prayer-hint" style={{ color: 'var(--ink)', fontWeight: 600 }}>
              {ramadanQuest.text}
            </p>
          </div>
        )}
      </section>

      <section class="today-section" aria-label={showQada ? t.today.qadaTitle : t.today.prayersTitle}>
        <div class="card-head">
          <div class="card-tabs-text" role="tablist" aria-label={t.today.prayersTitle}>
            <button
              type="button"
              role="tab"
              aria-selected={!showQada}
              class={`card-tab-link ${!showQada ? 'active' : ''}`}
              onClick={() => setShowQada(false)}
            >
              {t.nav.today}
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={showQada}
              class={`card-tab-link ${showQada ? 'active' : ''}`}
              onClick={() => setShowQada(true)}
            >
              {t.today.qadaBtn}
            </button>
          </div>
          {showQada && (
            <span class="hero-pct-plain tabular">
              {Object.values(state.qada ?? {}).reduce((a, b) => a + b, 0)}
            </span>
          )}
        </div>

        {showQada ? (
          <div class="prayer-list">
            {(
              [
                { key: 'fajr', label: t.prayers.fajr },
                { key: 'dhuhr', label: t.prayers.dhuhr },
                { key: 'asr', label: t.prayers.asr },
                { key: 'maghrib', label: t.prayers.maghrib },
                { key: 'isha', label: t.prayers.isha },
                { key: 'witr', label: t.today.witr },
              ] as { key: QadaKey; label: string }[]
            ).map((item) => {
              const count = state.qada?.[item.key] ?? 0;
              return (
                <div class={`prayer-item qada-row ${count === 0 ? 'is-zero' : ''}`} key={item.key}>
                  <div class="prayer-left">
                    <span class="prayer-icon">
                      {item.key === 'witr' ? <IconSpark /> : <IconPrayer prayer={item.key} />}
                    </span>
                    <span class="prayer-name">{item.label}</span>
                  </div>
                  <div class="qada-stepper">
                    <button
                      type="button"
                      class="qada-step-btn"
                      disabled={count <= 0}
                      onClick={() => onUpdateQada(item.key, -1)}
                      aria-label={`${item.label} kaza kıldım`}
                    >
                      −
                    </button>
                    <span class={`qada-count tabular ${count === 0 ? 'is-zero' : ''}`}>
                      {count}
                    </span>
                    <button
                      type="button"
                      class="qada-step-btn"
                      onClick={() => onUpdateQada(item.key, 1)}
                      aria-label={`${item.label} kaza ekle`}
                    >
                      +
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div class="prayer-list">
            {PRAYERS.map((prayer, idx) => {
              const isSealed = day.prayers[prayer.key] !== 'none';
              const time = prayerTimes[prayer.key];
              const isNext = nextPrayer.nextTodayIndex === idx;
              const isCurrent =
                nextPrayer.nextTodayIndex === -1
                  ? idx === 4
                  : idx === nextPrayer.nextTodayIndex - 1;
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
                  class={`prayer-item ${isSealed ? 'sealed' : ''} ${isCurrent ? 'is-current' : ''} ${isPassed ? 'is-passed' : ''} ${isNext ? 'is-next' : ''} ${isFuture && !isNext ? 'is-future' : ''}`}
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
        )}
      </section>

      {quoteOpen && (
        <div
          class="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="quote-modal-source"
          onClick={(e) => {
            if (e.target === e.currentTarget) setQuoteOpen(false);
          }}
        >
          <div class="modal-sheet quote-modal-sheet">
            <div class="quote-modal-head">
              <span id="quote-modal-source" class="quote-modal-source">
                {modalQuote.source}
              </span>
              <button
                type="button"
                class="quote-modal-close"
                onClick={() => setQuoteOpen(false)}
                aria-label="Kapat"
              >
                ×
              </button>
            </div>
            <blockquote class="quote-modal-body">
              “{modalQuote.text}”
            </blockquote>
            <a
              class="quote-modal-link"
              href={modalQuote.url}
              target="_blank"
              rel="noopener noreferrer"
            >
              {modalQuote.title} ↗
            </a>
            <div class="quote-modal-nav">
              <button
                type="button"
                class="quote-nav-btn"
                onClick={() =>
                  setActiveQuoteIdx(
                    (i) => (i - 1 + NAMAZ_QUOTES.length) % NAMAZ_QUOTES.length,
                  )
                }
                aria-label="Önceki söz"
              >
                ‹
              </button>
              <span class="quote-nav-counter tabular">
                {activeQuoteIdx + 1} / {NAMAZ_QUOTES.length}
              </span>
              <button
                type="button"
                class="quote-nav-btn"
                onClick={() =>
                  setActiveQuoteIdx((i) => (i + 1) % NAMAZ_QUOTES.length)
                }
                aria-label="Sonraki söz"
              >
                ›
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
