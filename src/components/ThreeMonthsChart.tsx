import { useEffect, useState } from 'preact/hooks';
import { getHijriDate } from '../lib/hijri';
import { STRINGS } from '../lib/i18n';
import {
  buildThreeMonthsLogKey,
  countThreeMonthsCompleted,
  getActiveThreeMonthsSlot,
  getPeriodsByMonth,
  getThreeMonthsPeriodPhrase,
  isThreeMonthsCellFuture,
  type ThreeMonthsMonth,
} from '../lib/threeMonthsData';
import type { VirdlyState } from '../lib/types';

interface ThreeMonthsChartProps {
  state: VirdlyState;
  onToggleDay: (logKey: string) => void;
}

const MONTHS: { month: ThreeMonthsMonth; key: 'recep' | 'saban' | 'ramazan' }[] = [
  { month: 7, key: 'recep' },
  { month: 8, key: 'saban' },
  { month: 9, key: 'ramazan' },
];

export function ThreeMonthsChart({ state, onToggleDay }: ThreeMonthsChartProps) {
  const hijri = getHijriDate(new Date(), state.settings.hijriOffset ?? 0);
  const activeSlot = getActiveThreeMonthsSlot(hijri);
  const defaultMonth: ThreeMonthsMonth =
    hijri.month === 7 || hijri.month === 8 || hijri.month === 9 ? hijri.month : 7;

  const [selectedMonth, setSelectedMonth] = useState<ThreeMonthsMonth>(defaultMonth);
  const [selectedYear, setSelectedYear] = useState(hijri.year);
  const year = Math.min(selectedYear, hijri.year);

  useEffect(() => {
    if (selectedYear > hijri.year) setSelectedYear(hijri.year);
  }, [selectedYear, hijri.year]);

  const lang = state.settings.lang ?? 'tr';
  const t = STRINGS[lang];
  const showArabic = Boolean(state.settings.showArabic) || lang === 'ar';
  const log = state.threeMonthsLog ?? {};
  const totalDone = countThreeMonthsCompleted(log, year);
  const periods = getPeriodsByMonth(selectedMonth);

  return (
    <div class="tm-chart">
      <div class="tm-year-nav">
        <button
          type="button"
          class="qada-step-btn"
          onClick={() => setSelectedYear(year - 1)}
          aria-label={t.ui.prevYear}
          title={t.ui.prevYear}
        >
          ‹
        </button>
        <span class="tm-year-label tabular" aria-live="polite">
          {year}
        </span>
        <button
          type="button"
          class="qada-step-btn"
          disabled={year >= hijri.year}
          onClick={() => setSelectedYear(Math.min(year + 1, hijri.year))}
          aria-label={t.ui.nextYear}
          title={t.ui.nextYear}
        >
          ›
        </button>
      </div>

      <div class="tm-month-bar">
        <div class="card-tabs-text" role="tablist" aria-label={t.today.threeMonthsTab}>
          {MONTHS.map((m) => (
            <button
              key={m.month}
              type="button"
              role="tab"
              aria-selected={selectedMonth === m.month}
              class={`card-tab-link ${selectedMonth === m.month ? 'active' : ''}`}
              onClick={() => setSelectedMonth(m.month)}
            >
              {t.today.monthsThree[m.key]}
            </button>
          ))}
        </div>
        <span class="hero-pct-plain tabular">{totalDone}/90</span>
      </div>

      <div class="tm-period-list">
        {periods.map((period) => {
          const isCurrentPeriod = year === hijri.year && activeSlot?.period.id === period.id;
          const periodPhrase = getThreeMonthsPeriodPhrase(period, lang);
          let doneInPeriod = 0;
          for (let d = 1; d <= 10; d++) {
            if (log[buildThreeMonthsLogKey(year, period.id, d)]) doneInPeriod += 1;
          }

          return (
            <section
              class={`tm-period ${isCurrentPeriod ? 'is-current' : ''}`}
              key={period.id}
              aria-label={periodPhrase}
            >
              <div class="tm-period-head">
                <span class="tm-period-range">{period.rangeLabel[lang]}</span>
                <span class="prayer-hint tabular">{doneInPeriod}/10</span>
              </div>

              <p class="tm-period-phrase">{periodPhrase}</p>

              {showArabic && lang !== 'ar' && (
                <p class="arabic tm-period-ar">{period.arabic}</p>
              )}

              <p class="tm-period-meaning">{period.meaning[lang]}</p>

              <div class="tm-days-grid">
                {Array.from({ length: 10 }, (_, idx) => {
                  const dayNum = idx + 1;
                  const logKey = buildThreeMonthsLogKey(year, period.id, dayNum);
                  const checked = Boolean(log[logKey]);
                  const isToday =
                    year === hijri.year && isCurrentPeriod && activeSlot?.dayInPeriod === dayNum;
                  const isFuture = isThreeMonthsCellFuture(hijri, year, period.id, dayNum);
                  return (
                    <button
                      key={dayNum}
                      type="button"
                      class={`tm-day-cell tabular ${checked ? 'done' : ''} ${isToday ? 'is-today' : ''} ${isFuture ? 'is-future' : ''}`}
                      aria-pressed={checked}
                      disabled={isFuture}
                      aria-label={`${period.rangeLabel[lang]} ${dayNum}${t.today.daySuffix}`}
                      onClick={() => {
                        if (!isFuture) onToggleDay(logKey);
                      }}
                    >
                      {checked ? '✓' : dayNum}
                    </button>
                  );
                })}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}
