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
import { exportStateJson, parseImportedState } from '../lib/storage';
import type { KindaState } from '../lib/types';

interface JourneyViewProps {
  state: KindaState;
  onImportState: (next: KindaState) => void;
  onNotify: (message: string) => void;
}

export function JourneyView({ state, onImportState, onNotify }: JourneyViewProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const totalXp = calculateTotalXp(state);
  const level = getLevelInfo(totalXp);
  const streak = calculateStreak(state);
  const totalZikir = getTotalZikirCount(state);
  const badges = getBadges(state);
  const quests = getWeeklyQuests(state);
  const heatmap = buildHeatmap(state);

  // Group 84 days into 12 columns of 7 days
  const weeks = Array.from({ length: 12 }, (_, colIdx) =>
    heatmap.slice(colIdx * 7, colIdx * 7 + 7),
  );

  const handleExport = () => {
    const json = exportStateJson(state);
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `kinda-yedek-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    onNotify('Yedek dosyası indirildi');
  };

  const handleFileChange = async (e: Event) => {
    const input = e.target as HTMLInputElement;
    const file = input.files?.[0];
    if (!file) return;
    const text = await file.text();
    const parsed = parseImportedState(text);
    if (!parsed) {
      onNotify('Geçersiz yedek dosyası');
      return;
    }
    onImportState(parsed);
    onNotify('Yedek başarıyla geri yüklendi');
    input.value = '';
  };

  return (
    <div class="section-stack">
      <section class="sheet" aria-labelledby="level-heading">
        <div class="sheet-header">
          <div>
            <h2 id="level-heading" class="sheet-title">
              Seviye {level.level}: {level.title}
            </h2>
            <p class="sheet-meta tabular">
              Sonraki seviye için {level.nextLevelXp - level.currentXp} XP kaldı
            </p>
          </div>
          <span class="xp-tag tabular">{totalXp} XP</span>
        </div>

        <div class="progress-track" style={{ marginBottom: '1.1rem' }}>
          <div
            class="progress-fill saffron"
            style={{ width: `${level.progressPercent}%` }}
          />
        </div>

        <div class="stats-strip">
          <div class="stat-box">
            <span class="stat-value tabular">{streak}</span>
            <span class="stat-label">Günlük seri</span>
          </div>
          <div class="stat-box">
            <span class="stat-value tabular">{totalZikir}</span>
            <span class="stat-label">Toplam zikir</span>
          </div>
          <div class="stat-box">
            <span class="stat-value tabular">
              {badges.filter((b) => b.unlocked).length}/{badges.length}
            </span>
            <span class="stat-label">Kazanılan rozet</span>
          </div>
        </div>
      </section>

      <section class="sheet" aria-labelledby="quests-heading">
        <div class="sheet-header">
          <div>
            <h2 id="quests-heading" class="sheet-title">
              Haftalık Görevler
            </h2>
            <p class="sheet-meta">Her Pazartesi yenilenir</p>
          </div>
        </div>

        <div>
          {quests.map((quest) => {
            const pct = Math.min(100, Math.round((quest.current / quest.target) * 100));
            return (
              <div class="quest-row" key={quest.id}>
                <div class="quest-head">
                  <span>
                    {quest.completed ? '✓ ' : ''}
                    {quest.title}
                  </span>
                  <span class="xp-tag tabular">+{quest.xp} XP</span>
                </div>
                <div class="progress-track">
                  <div
                    class={`progress-fill ${quest.completed ? 'saffron' : ''}`}
                    style={{ width: `${pct}%` }}
                  />
                </div>
                <span class="prayer-sub tabular">
                  {quest.current} / {quest.target}
                </span>
              </div>
            );
          })}
        </div>
      </section>

      <section class="sheet" aria-labelledby="heatmap-heading">
        <div class="sheet-header">
          <div>
            <h2 id="heatmap-heading" class="sheet-title">
              Son 12 Hafta
            </h2>
            <p class="sheet-meta">Her kare bir günün ibadet yoğunluğunu gösterir</p>
          </div>
        </div>

        <div class="heatmap-grid" role="img" aria-label="Son 12 haftalık ibadet ısı haritası">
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

      <section class="sheet" aria-labelledby="badges-heading">
        <div class="sheet-header">
          <h2 id="badges-heading" class="sheet-title">
            Rozetler
          </h2>
        </div>

        <div class="badge-grid">
          {badges.map((badge) => (
            <div
              key={badge.id}
              class={`badge-card ${badge.unlocked ? 'unlocked' : 'locked'}`}
            >
              <span class="badge-name">
                {badge.unlocked ? '★ ' : '○ '}
                {badge.title}
              </span>
              <span class="badge-desc">{badge.description}</span>
            </div>
          ))}
        </div>
      </section>

      <section class="sheet" aria-labelledby="backup-heading">
        <div class="sheet-header">
          <div>
            <h2 id="backup-heading" class="sheet-title">
              Defter Yedeği
            </h2>
            <p class="sheet-meta">
              Verilerin yalnızca bu cihazda saklanır. İstediğin zaman JSON olarak indirip başka cihaza taşıyabilirsin.
            </p>
          </div>
        </div>

        <div style={{ display: 'flex', gap: '0.6rem', flexWrap: 'wrap' }}>
          <button type="button" class="btn btn-primary" onClick={handleExport}>
            Yedeği indir (JSON)
          </button>
          <button
            type="button"
            class="btn"
            onClick={() => fileInputRef.current?.click()}
          >
            Yedekten geri yükle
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
