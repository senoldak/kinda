import { useRef, useState } from 'preact/hooks';
import {
  buildHeatmap,
  calculateStreak,
  calculateTotalXp,
  getBadges,
  getLevelInfo,
  getLevelTitle,
  getThreeMonthsSummary,
  getTotalZikirCount,
  getWeeklyQuests,
} from '../lib/gamification';
import { getHijriDate } from '../lib/hijri';
import { STRINGS } from '../lib/i18n';
import { exportStateJson, parseImportedState } from '../lib/storage';
import { countThreeMonthsCompleted } from '../lib/threeMonthsData';
import type { KindaState } from '../lib/types';
import { IconCheck, IconFlame, IconSpark } from './Icons';

interface JourneyViewProps {
  state: KindaState;
  onImportState: (next: KindaState) => void;
  onNotify: (message: string) => void;
}

export function JourneyView({ state, onImportState, onNotify }: JourneyViewProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [rangeWeeks, setRangeWeeks] = useState<12 | 26 | 52>(12);
  const lang = state.settings.lang ?? 'tr';
  const t = STRINGS[lang];

  const totalXp = calculateTotalXp(state);
  const level = getLevelInfo(totalXp);
  const streak = calculateStreak(state);
  const totalZikir = getTotalZikirCount(state);
  const badges = getBadges(state);
  const quests = getWeeklyQuests(state);
  const tmSummary = getThreeMonthsSummary(state);
  const heatmap = buildHeatmap(state, new Date(), rangeWeeks);

  const weeks = Array.from({ length: rangeWeeks }, (_, colIdx) =>
    heatmap.slice(colIdx * 7, colIdx * 7 + 7),
  );

  const rangeLabels: { weeks: 12 | 26 | 52; label: string }[] =
    lang === 'nb'
      ? [
          { weeks: 12, label: '12 uker' },
          { weeks: 26, label: '6 mnd' },
          { weeks: 52, label: '1 år' },
        ]
      : lang === 'ar'
        ? [
            { weeks: 12, label: '١٢ أسبوعاً' },
            { weeks: 26, label: '٦ أشهر' },
            { weeks: 52, label: 'سنة' },
          ]
        : [
            { weeks: 12, label: '12 Hafta' },
            { weeks: 26, label: '6 Ay' },
            { weeks: 52, label: '1 Yıl' },
          ];

  const handleExport = () => {
    const json = exportStateJson(state);
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `virdly-yedek-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    onNotify('JSON');
  };

  const handleFileChange = async (e: Event) => {
    const input = e.target as HTMLInputElement;
    const file = input.files?.[0];
    if (!file) return;
    const text = await file.text();
    const parsed = parseImportedState(text);
    if (!parsed) return;
    onImportState(parsed);
    input.value = '';
  };

  const unlockedCount = badges.filter((b) => b.unlocked).length;
  const gamificationOn = state.settings.gamification !== false;
  const hijri = getHijriDate();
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
    <div class="bento-stack">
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

      <section class="today-section" aria-label={t.today.threeMonthsTab}>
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
            const dayWord = lang === 'nb' ? 'dager' : lang === 'ar' ? 'يوم' : 'gün';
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
                {tmSummary.qadaPrayed}{' '}
                {lang === 'nb' ? 'fullført' : lang === 'ar' ? 'مقضية' : 'eda'}
                {tmSummary.qadaRemaining > 0
                  ? ` · ${tmSummary.qadaRemaining} ${lang === 'nb' ? 'igjen' : lang === 'ar' ? 'متبقية' : 'kalan'}`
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
            <span class="prayer-hint">{t.journey.everyMonday}</span>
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
                    <span class="dq-chart-link tabular">+{quest.xp} SP</span>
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

        <section class="today-section" aria-label={t.journey.last12Weeks}>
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

          <div class="heatmap-wrap-bare">
            <div
              class={`heatmap-grid ${rangeWeeks > 12 ? 'is-wide' : ''}`}
              style={
                rangeWeeks > 12
                  ? { gridTemplateColumns: `repeat(${rangeWeeks}, minmax(10px, 1fr))` }
                  : undefined
              }
              role="img"
              aria-label={t.journey.last12Weeks}
            >
              {weeks.map((week, idx) => (
                <div class="heatmap-col" key={idx}>
                  {week.map((cell) => (
                    <div
                      key={cell.date}
                      class={`heatmap-cell ${cell.level > 0 ? `lvl-${cell.level}` : ''}`}
                      title={`${cell.date}: ${cell.score} SP`}
                    />
                  ))}
                </div>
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
            {badges.map((badge) => (
              <div
                key={badge.id}
                class={`badge-card-bare ${badge.unlocked ? 'unlocked' : 'locked'}`}
              >
                <span class="badge-icon-bare">
                  <IconSpark />
                </span>
                <span class="badge-name">{badge.title}</span>
                <span class="badge-desc">{badge.description}</span>
              </div>
            ))}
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
