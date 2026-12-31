import { useRef, useState } from 'preact/hooks';
import { formatDateKey } from '../lib/defaults';
import {
  buildHeatmap,
  calculateDayXp,
  calculateStreak,
  calculateTotalXp,
  getBadges,
  getLastWeekQuestSummary,
  getLevelInfo,
  getLevelTitle,
  getThreeMonthsSummary,
  getTotalZikirCount,
  getWeeklyQuests,
} from '../lib/gamification';
import { getHijriDate } from '../lib/hijri';
import { fmt, getLocale, STRINGS } from '../lib/i18n';
import { exportStateJson, parseImportedState } from '../lib/storage';
import { countThreeMonthsCompleted } from '../lib/threeMonthsData';
import type { VirdlyState } from '../lib/types';
import { IconBadge, IconCheck, IconFlame, IconSpark } from './Icons';

interface JourneyViewProps {
  state: VirdlyState;
  onImportState: (next: VirdlyState) => void;
  onNotify: (message: string) => void;
  onOpenDay: (dateKey: string) => void;
}

function heatLevel(xp: number): 0 | 1 | 2 | 3 {
  if (xp >= 110) return 3;
  if (xp >= 55) return 2;
  if (xp >= 15) return 1;
  return 0;
}

export function JourneyView({ state, onImportState, onNotify, onOpenDay }: JourneyViewProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [rangeWeeks, setRangeWeeks] = useState<12 | 26 | 52>(12);
  const now = new Date();
  const [calYear, setCalYear] = useState(now.getFullYear());
  const [calMonth, setCalMonth] = useState(now.getMonth());
  const lang = state.settings.lang ?? 'tr';
  const t = STRINGS[lang];
  const locale = getLocale(lang);
  const todayKey = formatDateKey(now);
  const todayYear = now.getFullYear();
  const todayMonth = now.getMonth();

  const totalXp = calculateTotalXp(state);
  const level = getLevelInfo(totalXp);
  const streak = calculateStreak(state);
  const totalZikir = getTotalZikirCount(state);
  const badges = getBadges(state);
  const quests = getWeeklyQuests(state);
  const lastWeekSummary = getLastWeekQuestSummary(state);
  const tmSummary = getThreeMonthsSummary(state);
  const heatmap = buildHeatmap(state, new Date(), rangeWeeks);

  const rangeLabels: { weeks: 12 | 26 | 52; label: string }[] = [
    { weeks: 12, label: t.ui.range12w },
    { weeks: 26, label: t.ui.range6m },
    { weeks: 52, label: t.ui.range1y },
  ];

  const handleExport = () => {
    const json = exportStateJson(state);
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${t.ui.backupFilePrefix}-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    onNotify(t.ui.toastBackup);
  };

  const handleFileChange = async (e: Event) => {
    const input = e.target as HTMLInputElement;
    const file = input.files?.[0];
    if (!file) return;
    const text = await file.text();
    const parsed = parseImportedState(text);
    input.value = '';
    if (!parsed) {
      onNotify(t.ui.toastImportInvalid);
      return;
    }
    onImportState(parsed);
    onNotify(t.ui.toastImportSuccess);
  };

  const goToMonth = (delta: number) => {
    const next = new Date(calYear, calMonth + delta, 1);
    if (next > new Date(todayYear, todayMonth, 1)) return;
    setCalYear(next.getFullYear());
    setCalMonth(next.getMonth());
  };

  const firstWeekday = (new Date(calYear, calMonth, 1).getDay() + 6) % 7; // Monday = 0
  const daysInMonth = new Date(calYear, calMonth + 1, 0).getDate();
  const calendarCells: (number | null)[] = [
    ...Array.from({ length: firstWeekday }, () => null),
    ...Array.from({ length: daysInMonth }, (_, i) => i + 1),
  ];
  const monthLabel = new Intl.DateTimeFormat(locale, {
    month: 'long',
    year: 'numeric',
  }).format(new Date(calYear, calMonth, 1));
  const weekdayLabels = Array.from({ length: 7 }, (_, i) =>
    new Intl.DateTimeFormat(locale, { weekday: 'short' }).format(new Date(2024, 0, 1 + i)),
  );
  const canGoNextMonth = calYear < todayYear || (calYear === todayYear && calMonth < todayMonth);

  const unlockedCount = badges.filter((b) => b.unlocked).length;
  const gamificationOn = state.settings.gamification !== false;
  const hijri = getHijriDate(now, state.settings.hijriOffset ?? 0);
  const log = state.threeMonthsLog ?? {};
  const tmPrefix = `${hijri.year}-`;
  const tmTotal = countThreeMonthsCompleted(log, hijri.year);
  const tmMonths = [
    {
      key: 'recep' as const,
      label: t.today.monthsThree.recep,
      done: Object.entries(log).filter(([k, v]) => v && k.startsWith(`${tmPrefix}recep-`)).length,
    },
    {
      key: 'saban' as const,
      label: t.today.monthsThree.saban,
      done: Object.entries(log).filter(([k, v]) => v && k.startsWith(`${tmPrefix}saban-`)).length,
    },
    {
      key: 'ramazan' as const,
      label: t.today.monthsThree.ramazan,
      done: Object.entries(log).filter(([k, v]) => v && k.startsWith(`${tmPrefix}ramazan-`)).length,
    },
  ];

  return (
    <div class="bento-stack journey-view">
      {gamificationOn && (
        <section class="today-hero-bare" aria-labelledby="level-heading">
          <div class="today-hero-meta">
            <p class="strip-date">{t.journey.eyebrow}</p>
            <span class="prayer-hint tabular">
              {totalXp} SP · {level.nextLevelXp - level.currentXp} {t.journey.xpLeft}
            </span>
          </div>
          <h2 id="level-heading" class="strip-title hero-level-line tabular">
            <span>{getLevelTitle(level.level, lang)}</span>
            <span class="hero-level-tag">
              {t.today.level} {level.level}
            </span>
          </h2>
          <div class="progress-track" style={{ height: '6px' }}>
            <div class="progress-fill" style={{ width: `${level.progressPercent}%` }} />
          </div>
        </section>
      )}

      <div class="stats-strip-3">
        <div class="stat-mini-bare">
          <span class="stat-mini-icon"><IconFlame /></span>
          <span class="stat-mini-val tabular">{streak}</span>
          <span class="prayer-hint">{t.journey.streak}</span>
        </div>
        <div class="stat-mini-bare">
          <span class="stat-mini-icon"><IconSpark /></span>
          <span class="stat-mini-val tabular">{totalZikir}</span>
          <span class="prayer-hint">{t.journey.totalTesbih}</span>
        </div>
        <div class="stat-mini-bare">
          <span class="stat-mini-icon"><IconCheck /></span>
          <span class="stat-mini-val tabular">
            {unlockedCount}/{badges.length}
          </span>
          <span class="prayer-hint">{t.journey.badgesOpen}</span>
        </div>
      </div>

      <section class="today-section journey-half" aria-labelledby="calendar-heading">
        <div class="dq-card-head">
          <h2 id="calendar-heading" class="dq-card-title">
            {t.journey.calendarTitle}
          </h2>
          <div class="cal-month-nav">
            <button
              type="button"
              class="qada-step-btn"
              onClick={() => goToMonth(-1)}
              aria-label={t.ui.prevMonth}
              title={t.ui.prevMonth}
            >
              ‹
            </button>
            <span class="cal-month-label tabular">{monthLabel}</span>
            <button
              type="button"
              class="qada-step-btn"
              disabled={!canGoNextMonth}
              onClick={() => goToMonth(1)}
              aria-label={t.ui.nextMonth}
              title={t.ui.nextMonth}
            >
              ›
            </button>
          </div>
        </div>
        <p class="prayer-hint">{t.journey.calendarHint}</p>
        <div class="cal-grid" role="grid" aria-label={monthLabel}>
          {weekdayLabels.map((label, idx) => (
            <span class="cal-weekday" key={`wd-${idx}`} role="columnheader">
              {label}
            </span>
          ))}
          {calendarCells.map((dayNum, idx) => {
            if (dayNum === null) {
              return <span class="cal-empty" key={`empty-${idx}`} aria-hidden="true" />;
            }
            const cellDate = new Date(calYear, calMonth, dayNum);
            const dateKey = formatDateKey(cellDate);
            const isFuture = dateKey > todayKey;
            const isToday = dateKey === todayKey;
            const rec = state.days[dateKey];
            const level = rec ? heatLevel(calculateDayXp(rec, state)) : 0;
            return (
              <button
                key={dateKey}
                type="button"
                class={`cal-day tabular ${level > 0 ? `lvl-${level}` : ''} ${isToday ? 'is-today' : ''} ${isFuture ? 'is-future' : ''}`}
                disabled={isFuture}
                aria-label={`${dayNum} ${monthLabel}${isToday ? ` · ${t.ui.todayLabel}` : ''}`}
                aria-current={isToday ? 'date' : undefined}
                onClick={() => onOpenDay(dateKey)}
              >
                {dayNum}
              </button>
            );
          })}
        </div>
      </section>

      <section class="today-section journey-half" aria-label={t.today.threeMonthsTab}>
        <div class="dq-card-head">
          <h2 class="dq-card-title">{t.today.threeMonthsTab}</h2>
          <span class="prayer-hint tabular">{tmTotal}/90</span>
        </div>
        <div class="stats-strip-3">
          {tmMonths.map((m) => {
            const pct = Math.min(100, Math.round((m.done / 30) * 100));
            return (
              <div class="stat-mini-bare" style={{ gap: '0.35rem' }} key={m.key}>
                <span class="prayer-name" style={{ fontSize: '0.86rem' }}>{m.label}</span>
                <span class="prayer-hint tabular">{m.done}/30</span>
                <div class="progress-track" style={{ height: '4px' }}>
                  <div class="progress-fill" style={{ width: `${pct}%` }} />
                </div>
              </div>
            );
          })}
        </div>

        <div class="tm-summary-list">
          {tmSummary.items.map((item) => {
            const labelMap = {
              istighfar: `100 ${t.today.dailyQuestIstighfar}`,
              tevhid: `100 ${t.today.dailyQuestTevhid}`,
              ihlas: `100 ${t.today.dailyQuestIhlas}`,
              'af-duasi': t.today.dailyQuestAf,
            };
            const dayWord = t.ui.dayWord;
            const pct = Math.min(100, Math.round((item.daysDone / item.targetDays) * 100));
            return (
              <div class="tm-summary-row" key={item.id}>
                <div class="tm-summary-top">
                  <span class="tm-summary-name">{labelMap[item.id]}</span>
                  <span class="prayer-hint tabular">
                    {item.daysDone}/{item.targetDays} {dayWord}
                  </span>
                </div>
                <div class="progress-track" style={{ height: '4px' }}>
                  <div class="progress-fill" style={{ width: `${pct}%` }} />
                </div>
              </div>
            );
          })}

          <div class="tm-summary-row">
            <div class="tm-summary-top">
              <span class="tm-summary-name">{t.today.qadaTitle}</span>
              <span class="prayer-hint tabular">
                {tmSummary.qadaPrayed} {t.ui.qadaDone}
                {tmSummary.qadaRemaining > 0
                  ? ` · ${tmSummary.qadaRemaining} ${t.ui.qadaLeft}`
                  : ''}
              </span>
            </div>
            <div class="progress-track" style={{ height: '4px' }}>
              <div
                class="progress-fill"
                style={{
                  width: `${
                    tmSummary.qadaPrayed + tmSummary.qadaRemaining > 0
                      ? Math.min(
                          100,
                          Math.round(
                            (tmSummary.qadaPrayed /
                              (tmSummary.qadaPrayed + tmSummary.qadaRemaining)) *
                              100,
                          ),
                        )
                      : 0
                  }%`,
                }}
              />
            </div>
          </div>
        </div>
      </section>

      <div class="bento-grid">
        <section class="today-section" aria-labelledby="quests-heading">
          <div class="dq-card-head">
            <h2 id="quests-heading" class="dq-card-title">
              {t.journey.weeklyQuests}
            </h2>
            <span class="prayer-hint tabular">
              {t.journey.everyMonday} ·{' '}
              {fmt(
                t.ui.journeyLastWeek,
                `${lastWeekSummary.completed}/${lastWeekSummary.total}`,
              )}
            </span>
          </div>

          <div class="quest-list">
            {quests.map((quest) => {
              const pct = Math.min(100, Math.round((quest.current / quest.target) * 100));
              return (
                <div class={`quest-row-bare ${quest.completed ? 'done' : ''}`} key={quest.id}>
                  <div class="quest-head">
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
                      {quest.completed && <IconCheck />}
                      {quest.title}
                    </span>
                    <span class="dq-chart-link tabular" style={{ whiteSpace: 'nowrap', flexShrink: 0 }}>
                      +{quest.xp} SP
                    </span>
                  </div>
                  <div class="progress-track" style={{ height: '5px' }}>
                    <div
                      class="progress-fill"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                  <span class="prayer-hint tabular">
                    {quest.current} / {quest.target}
                  </span>
                </div>
              );
            })}
          </div>
        </section>

        <section
          class="today-section"
          aria-label={t.journey.last12Weeks}
          style={{ display: 'flex', flexDirection: 'column', height: '100%' }}
        >
          <div class="dq-card-head">
            <div class="card-tabs-text" role="tablist" aria-label={t.journey.last12Weeks}>
              {rangeLabels.map((opt) => (
                <button
                  key={opt.weeks}
                  type="button"
                  role="tab"
                  aria-selected={rangeWeeks === opt.weeks}
                  class={`card-tab-link heatmap-tab-link ${rangeWeeks === opt.weeks ? 'active' : ''}`}
                  onClick={() => setRangeWeeks(opt.weeks)}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          <div class="heatmap-wrap-bare" style={{ flex: 1, display: 'flex' }}>
            <div
              class="heatmap-grid"
              style={{
                width: '100%',
                height: '100%',
                display: 'grid',
                gridTemplateColumns:
                  rangeWeeks === 52
                    ? 'repeat(26, minmax(0, 1fr))'
                    : rangeWeeks === 26
                      ? 'repeat(20, minmax(0, 1fr))'
                      : 'repeat(12, minmax(0, 1fr))',
                gridAutoRows: '1fr',
                gap: rangeWeeks === 52 ? '3px' : rangeWeeks === 26 ? '4px' : '5px',
              }}
              role="group"
              aria-label={t.journey.last12Weeks}
            >
              {heatmap.map((cell) => (
                <button
                  key={cell.date}
                  type="button"
                  class={`heatmap-cell ${cell.level > 0 ? `lvl-${cell.level}` : ''}`}
                  style={{ width: '100%', height: '100%', minHeight: 0 }}
                  title={`${cell.date}: ${cell.score} SP`}
                  aria-label={`${cell.date}: ${cell.score} SP`}
                  onClick={() => onOpenDay(cell.date)}
                />
              ))}
            </div>
          </div>
        </section>
      </div>

      {gamificationOn && (
        <section class="today-section" aria-labelledby="badges-heading">
          <div class="dq-card-head">
            <h2 id="badges-heading" class="dq-card-title">
              {t.journey.badgesTitle}
            </h2>
            <span class="prayer-hint tabular">
              {unlockedCount}/{badges.length}
            </span>
          </div>

          <div class="badge-grid">
            {badges.map((badge) => {
              const hasProgress = !badge.unlocked && typeof badge.target === 'number' && badge.target > 0;
              const current = badge.current ?? 0;
              const target = badge.target ?? 1;
              const pct = hasProgress ? Math.min(100, Math.round((current / target) * 100)) : 0;
              return (
                <div
                  key={badge.id}
                  class={`badge-card-bare ${badge.unlocked ? 'unlocked badge-unlock-anim' : 'locked'}`}
                >
                  <span class="badge-icon-bare">
                    <IconBadge id={badge.id} />
                  </span>
                  <span class="badge-name">{badge.title}</span>
                  <span class="badge-desc">{badge.description}</span>
                  {hasProgress && (
                    <div style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: '0.2rem', marginTop: '0.25rem' }}>
                      <div class="progress-track" style={{ height: '4px' }}>
                        <div class="progress-fill" style={{ width: `${pct}%` }} />
                      </div>
                      <span class="prayer-hint tabular" style={{ fontSize: '0.7rem', margin: 0 }}>
                        {current}/{target}
                      </span>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      )}

      <section class="today-section" aria-label={t.journey.backupTitle}>
        <div class="dq-card-head">
          <h2 class="dq-card-title">{t.journey.backupTitle}</h2>
        </div>
        <p class="prayer-hint">{t.journey.backupDesc}</p>
        <div class="settings-pill-grid" style={{ gridTemplateColumns: '1fr 1fr', marginTop: '0.25rem' }}>
          <button type="button" class="set-opt active" onClick={handleExport}>
            {t.journey.exportJson}
          </button>
          <button
            type="button"
            class="set-opt"
            onClick={() => fileInputRef.current?.click()}
          >
            {t.journey.importJson}
          </button>
        </div>
        <input
          ref={fileInputRef}
          type="file"
          accept="application/json"
          style={{ display: 'none' }}
          onChange={handleFileChange}
        />
      </section>
    </div>
  );
}
