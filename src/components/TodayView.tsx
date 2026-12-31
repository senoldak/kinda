import { useEffect, useState } from 'preact/hooks';
import { formatDateKey, getMissedPrayers, PRAYERS } from '../lib/defaults';
import {
  countCompletedPrayers,
  getLevelTitle,
  isTesbihatComplete,
} from '../lib/gamification';
import { formatHijriDate, getHijriDate } from '../lib/hijri';
import { fmt, STRINGS } from '../lib/i18n';
import { getCityById, resolveCityById, type CityOption } from '../lib/norwayCities';
import { getQadaStats, QADA_KEYS } from '../lib/qada';
import {
  countTerawihDays,
  formatCountdown,
  getFastingProgressPercent,
  getRamadanCountdown,
  isKadirGecesiActive,
  KADIR_DUASI_ARABIC,
} from '../lib/ramadan';
import {
  countThreeMonthsCompleted,
  getActiveThreeMonthsSlot,
  getThreeMonthsPeriodPhrase,
} from '../lib/threeMonthsData';
import {
  fetchDiyanetPrayerTimes,
  formatRemaining,
  formatTimeInZone,
  getNextPrayerInfo,
  getPrayerDateTimesForCity,
  getPrayerTimesForCity,
  type FormattedPrayerTimes,
} from '../lib/prayerTimes';
import type {
  DayRecord,
  VirdlyState,
  LevelInfo,
  PrayerKey,
  PrayerStatus,
  QadaKey,
} from '../lib/types';
import { IconCheck, IconPrayer, IconSpark } from './Icons';

interface TodayViewProps {
  state: VirdlyState;
  day: DayRecord;
  todayKey: string;
  todayLabel: string;
  level: LevelInfo;
  totalXp: number;
  streak: number;
  onSetPrayer: (key: PrayerKey, status: PrayerStatus) => void;
  onIncrementDailyQuest: (id: string, delta: number) => void;
  onUpdateQada: (key: QadaKey, delta: number) => void;
  onBulkAddQada: (days: number) => void;
  onBulkRemoveQada: (days: number) => void;
  onOpenDay: (dateKey: string) => void;
  onAddMissedToQada: (dateKey: string) => void;
  onToggleTerawih: () => void;
  onOpenThreeMonthsChart: () => void;
}

export function TodayView({
  state,
  day,
  todayKey,
  todayLabel,
  level,
  onSetPrayer,
  onIncrementDailyQuest,
  onUpdateQada,
  onBulkAddQada,
  onBulkRemoveQada,
  onOpenDay,
  onAddMissedToQada,
  onToggleTerawih,
  onOpenThreeMonthsChart,
}: TodayViewProps) {
  const [nowTick, setNowTick] = useState(() => new Date());
  const [liveDiyanet, setLiveDiyanet] = useState<FormattedPrayerTimes | null>(null);
  const [liveDiyanetTomorrow, setLiveDiyanetTomorrow] =
    useState<FormattedPrayerTimes | null>(null);
  const [showQada, setShowQada] = useState(false);

  const hijriOffset = state.settings.hijriOffset ?? 0;
  const hijri = getHijriDate(nowTick, hijriOffset);
  const viewDateKey = formatDateKey(nowTick);

  useEffect(() => {
    const id = window.setInterval(
      () => setNowTick(new Date()),
      hijri.isRamadan ? 1000 : 30000,
    );
    return () => window.clearInterval(id);
  }, [hijri.isRamadan]);

  const lang = state.settings.lang ?? 'tr';
  const t = STRINGS[lang];
  const [selectedCity, setSelectedCity] = useState<CityOption>(() =>
    getCityById(state.settings.cityId),
  );

  useEffect(() => {
    let alive = true;
    resolveCityById(state.settings.cityId).then((found) => {
      if (alive) setSelectedCity(found);
    });
    return () => {
      alive = false;
    };
  }, [state.settings.cityId]);
  const calcMethod = state.settings.calcMethod ?? 'mwl_hanafi';
  const asrSchool = state.settings.asrSchool ?? 'hanafi';

  useEffect(() => {
    let cancelled = false;
    if (calcMethod !== 'diyanet') {
      setLiveDiyanet(null);
      setLiveDiyanetTomorrow(null);
      return;
    }
    fetchDiyanetPrayerTimes(selectedCity, new Date(), asrSchool).then((res) => {
      if (!cancelled && res) setLiveDiyanet(res);
    });
    if (hijri.isRamadan) {
      const tomorrow = new Date();
      tomorrow.setDate(tomorrow.getDate() + 1);
      fetchDiyanetPrayerTimes(selectedCity, tomorrow, asrSchool).then((res) => {
        if (!cancelled && res) setLiveDiyanetTomorrow(res);
      });
    }
    return () => {
      cancelled = true;
    };
  }, [selectedCity.id, calcMethod, asrSchool, hijri.isRamadan, viewDateKey]);

  const highLatRule = state.settings.highLatRule ?? 'seventh';
  const timeOffsets = state.settings.timeOffsets ?? {};
  const overrideTimes = calcMethod === 'diyanet' ? liveDiyanet : null;
  const prayerTimes = getPrayerTimesForCity(selectedCity, nowTick, calcMethod, asrSchool, {
    lang,
    highLatRule,
    offsets: timeOffsets,
    overrideTimes,
  });
  const nextPrayer = getNextPrayerInfo(
    selectedCity,
    nowTick,
    calcMethod,
    asrSchool,
    overrideTimes,
    lang,
    highLatRule,
    timeOffsets,
  );
  const prayerDates = getPrayerDateTimesForCity(selectedCity, nowTick, calcMethod, asrSchool, {
    highLatRule,
    offsets: timeOffsets,
    overrideTimes,
  });
  // Fajr is the only prayer whose window closes before the next one opens.
  const fajrMinutesLeft =
    prayerDates.sunrise && nowTick >= prayerDates.fajr && nowTick < prayerDates.sunrise
      ? (prayerDates.sunrise.getTime() - nowTick.getTime()) / 60000
      : null;
  const tomorrowDate = new Date(
    nowTick.getFullYear(),
    nowTick.getMonth(),
    nowTick.getDate() + 1,
    12,
    0,
    0,
  );
  const tomorrowOverride = calcMethod === 'diyanet' ? liveDiyanetTomorrow : null;
  const tomorrowDates = getPrayerDateTimesForCity(
    selectedCity,
    tomorrowDate,
    calcMethod,
    asrSchool,
    {
      highLatRule,
      offsets: timeOffsets,
      overrideTimes: tomorrowOverride,
    },
  );
  const ramadanCountdown = hijri.isRamadan
    ? getRamadanCountdown(nowTick, prayerDates.fajr, prayerDates.maghrib, tomorrowDates.fajr)
    : null;
  const fastingPct = hijri.isRamadan
    ? getFastingProgressPercent(nowTick, prayerDates.fajr, prayerDates.maghrib)
    : 0;
  const terawihCount = hijri.isRamadan
    ? countTerawihDays(state, hijri.year, hijriOffset)
    : 0;
  const kadirActive =
    hijri.isRamadan && isKadirGecesiActive(hijri, nowTick, prayerDates.maghrib);

  const completedPrayers = countCompletedPrayers(day);
  const completedVirds = state.virdGoals.filter(
    (g) => (day.virdProgress[g.id] ?? 0) >= g.target,
  ).length;
  const tesbihatDone = isTesbihatComplete(day) ? 1 : 0;

  const gamificationOn = state.settings.gamification !== false;
  const qadaStats = getQadaStats(state);
  const qadaTotal = Object.values(state.qada ?? {}).reduce((a, b) => a + b, 0);
  const qadaLabels: Record<QadaKey, string> = {
    fajr: t.prayers.fajr,
    dhuhr: t.prayers.dhuhr,
    asr: t.prayers.asr,
    maghrib: t.prayers.maghrib,
    isha: t.prayers.isha,
    witr: t.today.witr,
  };
  const hijriLabel = formatHijriDate(hijri, lang);
  const activeThreeMonths = getActiveThreeMonthsSlot(hijri);
  const threeMonthsTotalDone = countThreeMonthsCompleted(state.threeMonthsLog, hijri.year);

  const yesterdayDate = new Date(
    nowTick.getFullYear(),
    nowTick.getMonth(),
    nowTick.getDate() - 1,
  );
  const yesterdayKey = formatDateKey(yesterdayDate);
  const pendingMissed = yesterdayKey < todayKey ? getMissedPrayers(state.days[yesterdayKey]) : [];
  const pendingMissedLabels = pendingMissed.map((k) => t.prayers[k]).join(', ');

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
            label: getThreeMonthsPeriodPhrase(activeThreeMonths.period, lang),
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
    5 +
    dailyQuests.length +
    state.virdGoals.length +
    1 +
    state.habits.length +
    (hijri.isRamadan ? 1 : 0);
  const doneTasks =
    completedPrayers +
    completedQuestsCount +
    completedVirds +
    tesbihatDone +
    day.habitsDone.length +
    (hijri.isRamadan && day.terawihDone ? 1 : 0);
  const dailyPct = Math.min(100, Math.round((doneTasks / Math.max(1, totalTasks)) * 100));
  const ramadanQuest = dailyQuests.find((q) => q.id === 'af-duasi');

  return (
    <div class="bento-stack today-view">
      <section class="today-hero-bare" aria-label={t.ui.daySummary}>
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
      </section>

      {hijri.isRamadan && ramadanCountdown && (
        <section class="today-section ramadan-card" aria-label={t.ramadan.title}>
          <div class="dq-card-head">
            <h3 class="dq-card-title">
              <IconSpark />
              {t.ramadan.title}
            </h3>
            <span class="prayer-hint tabular">
              {hijri.day}
              {t.today.daySuffix}
            </span>
          </div>

          <div class="ramadan-countdown">
            <span class="ramadan-countdown-label">
              {ramadanCountdown.phase === 'sahur'
                ? t.ramadan.countdownSahur
                : ramadanCountdown.phase === 'fasting'
                  ? t.ramadan.countdownIftar
                  : t.ramadan.countdownNextSahur}
            </span>
            <span class="ramadan-countdown-time tabular">
              {formatCountdown(ramadanCountdown.remainingSeconds)}
            </span>
          </div>

          <div class="progress-track" style={{ height: '4px' }}>
            <div class="progress-fill" style={{ width: `${fastingPct}%` }} />
          </div>

          <div class="ramadan-times">
            <div class="ramadan-time-item">
              <span class="ramadan-time-label">
                {t.ramadan.sahur} · {t.ramadan.imsak}
              </span>
              <span class="ramadan-time-value tabular">
                {formatTimeInZone(prayerDates.fajr, selectedCity.timeZone, lang)}
              </span>
            </div>
            <div class="ramadan-time-item">
              <span class="ramadan-time-label">{t.ramadan.iftar}</span>
              <span class="ramadan-time-value tabular">
                {formatTimeInZone(prayerDates.maghrib, selectedCity.timeZone, lang)}
              </span>
            </div>
          </div>

          <button
            type="button"
            class={`ramadan-terawih-btn ${day.terawihDone ? 'active' : ''}`}
            aria-pressed={Boolean(day.terawihDone)}
            onClick={onToggleTerawih}
          >
            <span class="habit-check" aria-hidden="true">
              {day.terawihDone && <IconCheck />}
            </span>
            <span>{t.ramadan.terawih}</span>
          </button>
          <p class="prayer-hint tabular">
            {fmt(t.ramadan.terawihCount, String(terawihCount))}
          </p>

          {kadirActive && (
            <div class="kadir-banner">
              <p class="kadir-title">{t.ramadan.kadirTitle}</p>
              <p class="prayer-hint">{t.ramadan.kadirDesc}</p>
              {Boolean(state.settings.showArabic) && lang !== 'ar' && (
                <p class="kadir-arabic arabic">{KADIR_DUASI_ARABIC}</p>
              )}
              <p class="kadir-dua">{t.ramadan.kadirDua}</p>
            </div>
          )}
        </section>
      )}

      {pendingMissed.length > 0 && (
        <section class="today-section pending-qada" aria-label={t.today.pendingQadaTitle}>
          <div class="dq-card-head">
            <h3 class="dq-card-title">
              <IconSpark />
              {t.today.pendingQadaTitle}
            </h3>
            <span class="prayer-hint tabular">{pendingMissed.length}/5</span>
          </div>
          <p class="prayer-hint" style={{ color: 'var(--ink)', fontWeight: 600 }}>
            {fmt(t.today.pendingQadaDesc, pendingMissedLabels)}
          </p>
          <div class="pending-qada-actions">
            <button
              type="button"
              class="set-opt active"
              onClick={() => onAddMissedToQada(yesterdayKey)}
            >
              {t.today.pendingQadaAdd}
            </button>
            <button
              type="button"
              class="set-opt"
              onClick={() => onOpenDay(yesterdayKey)}
            >
              {t.today.pendingQadaOpen}
            </button>
          </div>
        </section>
      )}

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

      <section class="today-section prayer-section" aria-label={showQada ? t.today.qadaTitle : t.today.prayersTitle}>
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
          {showQada && <span class="hero-pct-plain tabular">{qadaTotal}</span>}
        </div>

        {showQada ? (
          <div class="qada-panel">
            <div class="qada-bulk-row">
              <span class="prayer-hint">{t.today.qadaAddDays}</span>
              <div class="qada-bulk-links">
                {[1, 7, 30].map((d) => (
                  <button
                    key={`qada-add-${d}`}
                    type="button"
                    class="qada-bulk-link tabular"
                    onClick={() => onBulkAddQada(d)}
                    aria-label={`${t.today.qadaAddDays} +${d}`}
                  >
                    +{d}
                  </button>
                ))}
              </div>
            </div>
            <div class="qada-bulk-row">
              <span class="prayer-hint">{t.today.qadaBulkRemove}</span>
              <div class="qada-bulk-links">
                {[1, 7, 30].map((d) => (
                  <button
                    key={`qada-remove-${d}`}
                    type="button"
                    class="qada-bulk-link tabular"
                    disabled={qadaTotal === 0}
                    onClick={() => onBulkRemoveQada(d)}
                    aria-label={`${t.today.qadaBulkRemove} −${d}`}
                  >
                    −{d}
                  </button>
                ))}
              </div>
            </div>
            <p class="prayer-hint qada-bulk-hint">{t.today.qadaBulkHint}</p>

            <div class="prayer-list">
              {QADA_KEYS.map((key) => {
                const label = qadaLabels[key];
                const count = state.qada?.[key] ?? 0;
                const paid = qadaStats.paidByPrayer[key];
                const doneTotal = paid + count;
                const progressPct =
                  doneTotal > 0 ? Math.min(100, Math.round((paid / doneTotal) * 100)) : 0;
                return (
                  <div class={`prayer-item qada-row ${count === 0 ? 'is-zero' : ''}`} key={key}>
                    {progressPct > 0 && (
                      <span
                        class="qada-progress-fill"
                        style={{ width: `${progressPct}%` }}
                        aria-hidden="true"
                      />
                    )}
                    <div class="prayer-left">
                      <span class="prayer-icon">
                        {key === 'witr' ? <IconSpark /> : <IconPrayer prayer={key} />}
                      </span>
                      <div class="qada-progress-label">
                        <span class="prayer-name">{label}</span>
                        {doneTotal > 0 && (
                          <span class="qada-progress-meta tabular">
                            {paid} {t.ui.qadaDone} · {count} {t.ui.qadaLeft}
                          </span>
                        )}
                      </div>
                    </div>
                    <div class="qada-stepper">
                      <button
                        type="button"
                        class="qada-step-btn"
                        disabled={count <= 0}
                        onClick={() => onUpdateQada(key, -1)}
                        aria-label={fmt(t.ui.qadaPrayed, label)}
                      >
                        −
                      </button>
                      <span class={`qada-count tabular ${count === 0 ? 'is-zero' : ''}`}>
                        {count}
                      </span>
                      <button
                        type="button"
                        class="qada-step-btn"
                        onClick={() => onUpdateQada(key, 1)}
                        aria-label={fmt(t.ui.qadaAdd, label)}
                      >
                        +
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>

            <div class="qada-history">
              <div class="dq-card-head">
                <h3 class="dq-card-title">{t.today.qadaHistoryTitle}</h3>
                <span class="prayer-hint tabular">{qadaStats.paidTotal}</span>
              </div>
              {qadaStats.history.length === 0 ? (
                <p class="prayer-hint">{t.today.qadaHistoryEmpty}</p>
              ) : (
                <div class="qada-history-list">
                  {qadaStats.history.slice(0, 7).map((entry) => (
                    <div class="qada-history-row" key={entry.date}>
                      <span class="qada-history-date tabular">{entry.date}</span>
                      {!entry.legacyOnly && (
                        <span class="qada-history-breakdown tabular">
                          {QADA_KEYS.filter((k) => (entry.byPrayer[k] ?? 0) > 0)
                            .map((k) => `${qadaLabels[k]} ${entry.byPrayer[k]}`)
                            .join(' · ')}
                        </span>
                      )}
                      <span class="qada-history-total tabular">+{entry.total}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        ) : (
          <div class="prayer-list">
            {PRAYERS.map((prayer, idx) => {
              const isSealed = day.prayers[prayer.key] !== 'none';
              const time = prayerTimes[prayer.key];
              const isNext = nextPrayer.nextTodayIndex === idx;
              const isFuture =
                nextPrayer.nextTodayIndex !== -1 && idx >= nextPrayer.nextTodayIndex;
              const isLatest =
                idx === (nextPrayer.nextTodayIndex === -1 ? 4 : nextPrayer.nextTodayIndex - 1);
              const fajrEnded =
                prayer.key === 'fajr' && prayerDates.sunrise !== null && fajrMinutesLeft === null;
              const isCurrent = isLatest && !fajrEnded;
              const isPassed = !isFuture && !isCurrent;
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
                    <div class="prayer-label">
                      <div class="prayer-inline">
                        <span class="prayer-name">{t.prayers[prayer.key]}</span>
                        <span class="prayer-sep" aria-hidden="true">·</span>
                        <span class="prayer-hint tabular">
                          <bdi>{time}</bdi>
                          {prayer.key === 'fajr' && prayerTimes.sunrise && (
                            <>
                              {' – '}
                              <bdi>{prayerTimes.sunrise}</bdi>
                            </>
                          )}
                        </span>
                      </div>
                      {prayer.key === 'fajr' && fajrMinutesLeft !== null && (
                        <span class="prayer-ends tabular">
                          {fmt(t.today.windowEnds, formatRemaining(fajrMinutesLeft, lang))}
                        </span>
                      )}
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

    </div>
  );
}
