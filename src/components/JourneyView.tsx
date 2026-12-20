import { useRef } from 'preact/hooks';
import {
  buildHeatmap,
  calculateStreak,
  calculateTotalXp,
  getBadges,
  getLevelInfo,
  getTotalZikirCount,
  getWeeklyQuests,
} from '../lib/gamification';
import { STRINGS } from '../lib/i18n';
import { exportStateJson, parseImportedState } from '../lib/storage';
import type { KindaState } from '../lib/types';
import { IconCheck, IconFlame, IconSpark } from './Icons';

interface JourneyViewProps {
  state: KindaState;
  onImportState: (next: KindaState) => void;
  onNotify: (message: string) => void;
}

export function JourneyView({ state, onImportState, onNotify }: JourneyViewProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const lang = state.settings.lang ?? 'tr';
  const t = STRINGS[lang];

  const totalXp = calculateTotalXp(state);
  const level = getLevelInfo(totalXp);
  const streak = calculateStreak(state);
  const totalZikir = getTotalZikirCount(state);
  const badges = getBadges(state);
  const quests = getWeeklyQuests(state);
  const heatmap = buildHeatmap(state);

  const weeks = Array.from({ length: 12 }, (_, colIdx) =>
    heatmap.slice(colIdx * 7, colIdx * 7 + 7),
  );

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

  return (
    <div class="bento-stack">
      <section class="nordic-strip" aria-labelledby="level-heading">
        <div>
          <p class="strip-date">{t.journey.eyebrow}</p>
          <h2 id="level-heading" class="strip-title tabular">
            {t.today.level} {level.level} · {level.title}
          </h2>
        </div>

        <div class="strip-progress">
          <div style={{ flex: 1 }}>
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                fontSize: '0.8rem',
                fontWeight: 700,
                color: 'var(--ink-muted)',
                marginBottom: '0.35rem',
              }}
              class="tabular"
            >
              <span>{totalXp} XP</span>
              <span>
                {level.nextLevelXp - level.currentXp} {t.journey.xpLeft}
              </span>
            </div>
            <div class="progress-track">
              <div class="progress-fill saffron" style={{ width: `${level.progressPercent}%` }} />
            </div>
          </div>
        </div>
      </section>

      <div class="stats-strip-3">
        <div class="card stat-mini">
          <span class="stat-mini-icon"><IconFlame /></span>
          <span class="stat-mini-val tabular">{streak}</span>
          <span class="prayer-hint">{t.journey.streak}</span>
        </div>
        <div class="card stat-mini">
          <span class="stat-mini-icon"><IconSpark /></span>
          <span class="stat-mini-val tabular">{totalZikir}</span>
          <span class="prayer-hint">{t.journey.totalTesbih}</span>
        </div>
        <div class="card stat-mini">
          <span class="stat-mini-icon"><IconCheck /></span>
          <span class="stat-mini-val tabular">
            {unlockedCount}/{badges.length}
          </span>
          <span class="prayer-hint">{t.journey.badgesOpen}</span>
        </div>
      </div>

      <div class="bento-grid">
        <section class="card" aria-labelledby="quests-heading">
          <div class="card-head">
            <h2 id="quests-heading" class="card-title">
              {t.journey.weeklyQuests}
            </h2>
            <span class="card-badge saffron">{t.journey.everyMonday}</span>
          </div>

          <div class="quest-list">
            {quests.map((quest) => {
              const pct = Math.min(100, Math.round((quest.current / quest.target) * 100));
              return (
                <div class={`quest-card ${quest.completed ? 'done' : ''}`} key={quest.id}>
                  <div class="quest-head">
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
                      {quest.completed && <IconCheck />}
                      {quest.title}
                    </span>
                    <span class="card-badge saffron tabular">+{quest.xp} XP</span>
                  </div>
                  <div class="progress-track">
                    <div
                      class={`progress-fill ${quest.completed ? 'saffron' : ''}`}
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

        <section class="card" aria-labelledby="heatmap-heading">
          <div class="card-head">
            <h2 id="heatmap-heading" class="card-title">
              {t.journey.last12Weeks}
            </h2>
            <span class="card-badge">{t.journey.heatmap}</span>
          </div>

          <div class="heatmap-grid" role="img" aria-label={t.journey.last12Weeks}>
            {weeks.map((week, idx) => (
              <div class="heatmap-col" key={idx}>
                {week.map((cell) => (
                  <div
                    key={cell.date}
                    class={`heatmap-cell ${cell.level > 0 ? `lvl-${cell.level}` : ''}`}
                    title={`${cell.date}: ${cell.score} XP`}
                  />
                ))}
              </div>
            ))}
          </div>
        </section>
      </div>

      <section class="card" aria-labelledby="badges-heading">
        <div class="card-head">
          <h2 id="badges-heading" class="card-title">
            {t.journey.badgesTitle}
          </h2>
          <span class="card-badge saffron tabular">
            {unlockedCount}/{badges.length}
          </span>
        </div>

        <div class="badge-grid">
          {badges.map((badge) => (
            <div
              key={badge.id}
              class={`badge-card ${badge.unlocked ? 'unlocked' : 'locked'}`}
            >
              <span class="badge-icon">
                <IconSpark />
              </span>
              <span class="badge-name">{badge.title}</span>
              <span class="badge-desc">{badge.description}</span>
            </div>
          ))}
        </div>
      </section>

      <section class="card" style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '0.75rem' }}>
        <div>
          <h2 class="card-title" style={{ fontSize: '1.05rem' }}>
            {t.journey.backupTitle}
          </h2>
          <p class="prayer-hint">{t.journey.backupDesc}</p>
        </div>

        <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
          <button type="button" class="btn btn-primary" onClick={handleExport}>
            {t.journey.exportJson}
          </button>
          <button
            type="button"
            class="btn"
            onClick={() => fileInputRef.current?.click()}
          >
            {t.journey.importJson}
          </button>
          <input
            ref={fileInputRef}
            type="file"
            accept="application/json"
            style={{ display: 'none' }}
            onChange={handleFileChange}
          />
        </div>
      </section>
    </div>
  );
}
