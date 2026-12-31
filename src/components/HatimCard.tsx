import { useState } from 'preact/hooks';
import {
  estimateCompletion,
  getHatimProgress,
  getJuzEndPage,
  JUZ_START_PAGES,
  normalizeHatim,
  TOTAL_JUZ,
} from '../lib/hatim';
import { fmt, getLocale, STRINGS } from '../lib/i18n';
import type { HatimState, LangKey } from '../lib/types';

interface HatimCardProps {
  lang: LangKey;
  hatim?: HatimState;
  dailyQuranTarget: number;
  onAdvancePages: (delta: number) => void;
  onSetPage: (page: number) => void;
  onToggleJuz: (juz: number) => void;
  onResetHatim: () => void;
}

export function HatimCard({
  lang,
  hatim,
  dailyQuranTarget,
  onAdvancePages,
  onSetPage,
  onToggleJuz,
  onResetHatim,
}: HatimCardProps) {
  const [selectedJuz, setSelectedJuz] = useState<number | null>(null);
  const t = STRINGS[lang];
  const state = normalizeHatim(hatim);
  const progress = getHatimProgress(state);
  const pace = state.dailyPageTarget ?? dailyQuranTarget;
  const eta = estimateCompletion(progress.remainingPages, pace);
  const completedSet = new Set(state.completedJuz);
  const locale = getLocale(lang);

  const etaDate = eta ? new Date(`${eta.estimatedDateKey}T00:00:00`) : null;
  const formattedEtaDate =
    etaDate && !Number.isNaN(etaDate.getTime())
      ? new Intl.DateTimeFormat(locale, { day: 'numeric', month: 'short' }).format(etaDate)
      : null;

  const selectedStart = selectedJuz ? JUZ_START_PAGES[selectedJuz - 1]! : 1;
  const selectedEnd = selectedJuz ? getJuzEndPage(selectedJuz) : 21;
  const selectedPages = selectedJuz
    ? Array.from({ length: selectedEnd - selectedStart + 1 }, (_, i) => selectedStart + i)
    : [];

  return (
    <section class="today-section" aria-labelledby="hatim-heading">
      <div class="dq-card-head">
        <h2 id="hatim-heading" class="dq-card-title">
          {t.hatim.title}
        </h2>
        <span class="prayer-hint tabular">
          {progress.currentPage}/{progress.totalPages} {t.hatim.pageLabel} · %{progress.percent}
        </span>
      </div>

      <div class="progress-track" style={{ height: '6px' }}>
        <div class="progress-fill" style={{ width: `${progress.percent}%` }} />
      </div>

      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: '0.4rem',
          fontSize: '0.82rem',
          color: 'var(--ink-muted)',
        }}
      >
        <span class="tabular">
          {t.hatim.juzLabel} {progress.completedJuzCount}/{TOTAL_JUZ}
          {state.completedCount > 0 && ` · ${fmt(t.hatim.completedBadge, String(state.completedCount))}`}
        </span>
        {eta && formattedEtaDate && (
          <span class="tabular">
            {t.hatim.etaLabel}: {fmt(t.hatim.etaDays, String(eta.daysLeft))} ({formattedEtaDate})
          </span>
        )}
      </div>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem' }}>
        {[-1, 1, 5, 20].map((delta) => (
          <button
            key={delta}
            type="button"
            class="dq-tile-plus10 tabular"
            style={{ minHeight: 'calc(var(--u) * 34)', paddingInline: '0.65rem' }}
            disabled={delta < 0 ? progress.currentPage <= 0 : progress.currentPage >= progress.totalPages}
            onClick={() => onAdvancePages(delta)}
          >
            {delta > 0 ? `+${delta}` : delta} {t.hatim.pageLabel}
          </button>
        ))}
      </div>

      {progress.isComplete && (
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: '0.5rem',
            padding: '0.55rem 0.7rem',
            borderRadius: '10px',
            background: 'var(--surface-2, rgba(128,128,128,0.1))',
          }}
        >
          <span style={{ fontSize: '0.85rem', fontWeight: 600 }}>{t.hatim.completeTitle}</span>
          <button type="button" class="btn btn-primary" style={{ minHeight: 'calc(var(--u) * 34)' }} onClick={onResetHatim}>
            {t.hatim.startNew}
          </button>
        </div>
      )}

      <div
        role="group"
        aria-label={t.hatim.juzGridLabel}
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(6, minmax(0, 1fr))',
          gap: '0.32rem',
        }}
      >
        {Array.from({ length: TOTAL_JUZ }, (_, idx) => {
          const juz = idx + 1;
          const done = completedSet.has(juz);
          const isOpen = selectedJuz === juz;
          return (
            <button
              key={juz}
              type="button"
              aria-expanded={isOpen}
              aria-label={fmt(t.hatim.juzAria, String(juz))}
              class={`btn tabular ${done ? 'btn-primary' : ''}`}
              style={{
                minHeight: 'calc(var(--u) * 36)',
                padding: '0.2rem',
                fontSize: '0.8rem',
                fontWeight: done || isOpen ? 700 : 500,
                outline: isOpen ? '2px solid var(--accent)' : undefined,
              }}
              onClick={() => setSelectedJuz((prev) => (prev === juz ? null : juz))}
            >
              {juz}
            </button>
          );
        })}
      </div>

      {selectedJuz !== null && (
        <div class="set-city-drawer" style={{ gap: '0.5rem' }}>
          <div class="dq-card-head" style={{ margin: 0 }}>
            <span class="prayer-name tabular">
              {t.hatim.juzLabel} {selectedJuz} · {selectedStart}–{selectedEnd}
            </span>
            <button
              type="button"
              class="dq-chart-link"
              onClick={() => onToggleJuz(selectedJuz)}
            >
              {completedSet.has(selectedJuz) ? t.ui.hatimRemoveMark : t.ui.hatimCompleteJuz}
            </button>
          </div>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(7, minmax(0, 1fr))',
              gap: '0.28rem',
            }}
          >
            {selectedPages.map((page) => {
              const read = progress.currentPage >= page;
              return (
                <button
                  key={page}
                  type="button"
                  class={`btn tabular ${read ? 'btn-primary' : ''}`}
                  style={{
                    minHeight: 'calc(var(--u) * 32)',
                    padding: '0.15rem',
                    fontSize: '0.75rem',
                  }}
                  onClick={() => onSetPage(page === progress.currentPage ? page - 1 : page)}
                >
                  {page}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </section>
  );
}
