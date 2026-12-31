import { useEffect, useState } from 'preact/hooks';
import { PRAYERS } from '../lib/defaults';
import { triggerHaptic } from '../lib/haptics';
import { fmt, STRINGS } from '../lib/i18n';
import { playSoftClick } from '../lib/sound';
import type { TesbihatStep } from '../lib/tesbihatData';
import type { DayRecord, VirdlyState, LangKey, PrayerKey, TesbihatKey } from '../lib/types';
import { useWakeLock } from '../lib/useWakeLock';
import { IconCheck } from './Icons';
import { TesbihDial } from './TesbihDial';

interface TesbihatBundle {
  BUYUK_TESBIHAT: Record<PrayerKey, { steps: TesbihatStep[] }>;
  getTesbihatMeaning: (lang: LangKey, meaning?: string) => string | undefined;
  getTesbihatTitle: (lang: LangKey, title: string) => string;
}

let cachedTesbihatBundle: TesbihatBundle | null = null;
let tesbihatBundlePromise: Promise<TesbihatBundle> | null = null;

function loadTesbihatBundle(): Promise<TesbihatBundle> {
  if (cachedTesbihatBundle) return Promise.resolve(cachedTesbihatBundle);
  if (!tesbihatBundlePromise) {
    tesbihatBundlePromise = Promise.all([
      import('../lib/tesbihatData'),
      import('../lib/tesbihatI18n'),
    ]).then(([dataMod, i18nMod]) => {
      cachedTesbihatBundle = {
        BUYUK_TESBIHAT: dataMod.BUYUK_TESBIHAT,
        getTesbihatMeaning: i18nMod.getTesbihatMeaning,
        getTesbihatTitle: i18nMod.getTesbihatTitle,
      };
      return cachedTesbihatBundle;
    });
  }
  return tesbihatBundlePromise;
}

interface TesbihViewProps {
  state: VirdlyState;
  day: DayRecord;
  onIncrementTesbihat: (key: TesbihatKey) => void;
  onResetTesbihat: () => void;
  onIncrementCustomZikir: (id: string) => void;
  onResetCustomZikir: (id: string) => void;
  onAddCustomZikir: (title: string, target: number) => void;
  onToggleSetting: (key: 'haptics' | 'sound' | 'showArabic') => void;
  onCompleteTesbihatSession?: (prayer: PrayerKey) => void;
}

type TesbihTab = PrayerKey | 'zikirmatik';

type FormattedTesbihat =
  | { kind: 'couplets'; bismillah?: string; items: { lead: string; refrain?: string }[] }
  | { kind: 'esma'; bismillah?: string; items: string[] }
  | { kind: 'plain'; text: string };

function formatTesbihatText(text: string): FormattedTesbihat {
  const raw = text.trim();
  let rest = raw;
  let bismillah: string | undefined;
  if (/^Bismillâhirrahmânirrahîm\.?\s+/i.test(rest)) {
    bismillah = 'Bismillâhirrahmânirrahîm';
    rest = rest.replace(/^Bismillâhirrahmânirrahîm\.?\s+/i, '').trim();
  }

  // 1. Tercüman-ı İsm-i A'zam (Subhâneke Yâ ... ecirnâ ...)
  if ((rest.match(/Subhâneke Yâ/g)?.length ?? 0) >= 2) {
    const parts = rest.split(/(?=Subhâneke Yâ)/).map((s) => s.trim()).filter(Boolean);
    return {
      kind: 'couplets',
      bismillah,
      items: parts.map((part) => {
        const idx = part.indexOf('ecirnâ');
        return idx > 0
          ? { lead: part.slice(0, idx).trim(), refrain: part.slice(idx).trim() }
          : { lead: part };
      }),
    };
  }

  // 2. İsm-i A'zam (Yâ Cemîlu Yâ Allah, Yâ Karîbu Yâ Allah ...)
  const esmaMatches = rest.match(/Yâ [^,]+? Yâ All[âa]h\.?/g);
  if (esmaMatches && esmaMatches.length >= 3) {
    return {
      kind: 'esma',
      bismillah,
      items: esmaMatches.map((m) => m.replace(/\.$/, '').trim()),
    };
  }

  // 3. Ecirnâ lists (Allâhumme ecirnâ ...)
  if ((rest.match(/Allâhumme ecirnâ/gi)?.length ?? 0) >= 2) {
    const parts = rest.split(/(?=Allâhumme ecirnâ)/i).map((s) => s.trim()).filter(Boolean);
    return {
      kind: 'couplets',
      bismillah,
      items: parts.map((lead) => ({ lead })),
    };
  }

  // 4. Elfu elfi salâtin pairs
  if ((rest.match(/Elfu elfi salâtin/gi)?.length ?? 0) >= 2) {
    const parts = rest.split(/(?=Elfu elfi salâtin)/i).map((s) => s.trim()).filter(Boolean);
    return {
      kind: 'couplets',
      bismillah,
      items: parts.map((lead) => ({ lead })),
    };
  }

  // 5. Long duas & Quranic verses: split cleanly by sentences, commas, or " ve " breathing phrases
  if (rest.length >= 110) {
    const sentences = rest
      .split(/(?<=\.)\s+/)
      .map((s) => s.trim())
      .filter(Boolean);
    if (sentences.length >= 2) {
      return {
        kind: 'couplets',
        bismillah,
        items: sentences.map((lead) => ({ lead })),
      };
    }

    const commaParts = rest
      .split(/,\s+/)
      .map((s) => s.trim())
      .filter(Boolean);
    if (commaParts.length >= 2) {
      const grouped: string[] = [];
      for (const part of commaParts) {
        const last = grouped[grouped.length - 1];
        if (last && last.length + part.length < 78) {
          grouped[grouped.length - 1] = `${last}, ${part}`;
        } else {
          grouped.push(part);
        }
      }
      if (grouped.length >= 2) {
        return {
          kind: 'couplets',
          bismillah,
          items: grouped.map((lead) => ({ lead })),
        };
      }
    }

    // Long comma-less litanies (e.g., "Allahumme ecirnâ ve ecir Üstâzenâ ve ...")
    if (rest.length >= 160) {
      const veParts = rest.split(/(?=\s+ve\s+)/).map((s) => s.trim()).filter(Boolean);
      const grouped: string[] = [];
      for (const part of veParts) {
        const last = grouped[grouped.length - 1];
        if (last && last.length + part.length < 95) {
          grouped[grouped.length - 1] = `${last} ${part}`;
        } else {
          grouped.push(part);
        }
      }
      if (grouped.length >= 2) {
        return {
          kind: 'couplets',
          bismillah,
          items: grouped.map((lead) => ({ lead })),
        };
      }
    }
  }

  return { kind: 'plain', text: raw };
}

export function TesbihView({
  state,
  day,
  onIncrementTesbihat,
  onResetTesbihat,
  onIncrementCustomZikir,
  onResetCustomZikir,
  onAddCustomZikir,
  onToggleSetting,
  onCompleteTesbihatSession,
}: TesbihViewProps) {
  const [activeTab, setActiveTab] = useState<TesbihTab>('fajr');
  const lang = state.settings.lang ?? 'tr';
  const t = STRINGS[lang];
  const [stepIndex, setStepIndex] = useState(0);
  const [stepCount, setStepCount] = useState(0);
  const [finished, setFinished] = useState(false);

  const [newTitle, setNewTitle] = useState('');
  const [newTarget, setNewTarget] = useState('33');
  const [bundle, setBundle] = useState<TesbihatBundle | null>(() => cachedTesbihatBundle);

  const isPrayerTab = activeTab !== 'zikirmatik';

  useEffect(() => {
    if (!isPrayerTab || bundle) return;
    let alive = true;
    loadTesbihatBundle().then((loaded) => {
      if (alive) setBundle(loaded);
    });
    return () => {
      alive = false;
    };
  }, [isPrayerTab, bundle]);

  const steps: TesbihatStep[] =
    isPrayerTab && bundle ? bundle.BUYUK_TESBIHAT[activeTab].steps : [];
  const currentStep = steps[Math.min(stepIndex, Math.max(0, steps.length - 1))];
  const showArabicText = Boolean(state.settings.showArabic) || lang === 'ar';
  const currentMeaning = bundle ? bundle.getTesbihatMeaning(lang, currentStep?.meaning) : undefined;
  const currentTitle = currentStep && bundle ? bundle.getTesbihatTitle(lang, currentStep.title) : '';

  useWakeLock(isPrayerTab && Boolean(currentStep) && !finished);

  const resetReader = () => {
    setStepIndex(0);
    setStepCount(0);
    setFinished(false);
  };

  const handleTabChange = (next: TesbihTab) => {
    setActiveTab(next);
    resetReader();
  };

  const advanceStep = () => {
    if (stepIndex + 1 >= steps.length) {
      setFinished(true);
      if (activeTab !== 'zikirmatik') {
        onCompleteTesbihatSession?.(activeTab);
      }
    } else {
      setStepIndex((i) => i + 1);
      setStepCount(0);
    }
  };

  const handleActionTap = () => {
    if (!currentStep) return;
    if (state.settings.haptics) {
      triggerHaptic(stepCount + 1 >= currentStep.repeat ? 'complete' : 'tap');
    }
    if (state.settings.sound) {
      playSoftClick();
    }

    if (currentStep.repeat <= 1) {
      advanceStep();
      return;
    }

    const nextCount = stepCount + 1;
    if (nextCount >= currentStep.repeat) {
      advanceStep();
    } else {
      setStepCount(nextCount);
    }
  };

  const handlePrev = () => {
    if (finished) {
      setFinished(false);
      setStepCount(0);
      return;
    }
    if (stepIndex > 0) {
      setStepIndex((i) => i - 1);
      setStepCount(0);
    }
  };

  const handleAddZikir = (e: Event) => {
    e.preventDefault();
    const title = newTitle.trim();
    const parsedTarget = Math.max(1, Math.min(1000, Number(newTarget) || 33));
    if (!title) return;
    onAddCustomZikir(title, parsedTarget);
    setNewTitle('');
    setNewTarget('33');
  };

  const progressPct = !currentStep
    ? 0
    : finished
      ? 100
      : Math.round(
          ((stepIndex + stepCount / Math.max(1, currentStep.repeat)) / steps.length) * 100,
        );

  return (
    <div class="bento-stack tesbih-view">
      <div class="tesbih-tabs-bare" role="tablist" aria-label={t.ui.tesbihatTimes}>
        {PRAYERS.map((p) => (
          <button
            key={p.key}
            type="button"
            role="tab"
            aria-selected={activeTab === p.key}
            class={`card-tab-link tesbih-tab-link ${activeTab === p.key ? 'active' : ''}`}
            onClick={() => handleTabChange(p.key)}
          >
            {t.prayers[p.key]}
          </button>
        ))}
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'zikirmatik'}
          class={`card-tab-link tesbih-tab-link ${activeTab === 'zikirmatik' ? 'active' : ''}`}
          onClick={() => handleTabChange('zikirmatik')}
        >
          {t.tesbih.sayac}
        </button>
      </div>

      {isPrayerTab && currentStep && (
        <section class="reader-bare" aria-live="polite">
          <div class="reader-top">
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
              <button
                type="button"
                class={`reader-ghost-text ${state.settings.showArabic ? 'active' : ''}`}
                aria-pressed={Boolean(state.settings.showArabic)}
                onClick={() => onToggleSetting('showArabic')}
                title={t.ui.toggleArabic}
              >
                {t.settings.arabic}
              </button>
              <span class="prayer-hint tabular">
                {!bundle
                  ? t.ui.loading
                  : finished
                    ? '✓'
                    : `${stepIndex + 1} / ${steps.length}`}
              </span>
            </div>

            <div style={{ display: 'flex', gap: '0.15rem' }}>
              <button
                type="button"
                class="qada-step-btn"
                disabled={stepIndex === 0 && !finished}
                onClick={handlePrev}
                aria-label={t.ui.prevStep}
                title={t.ui.prevStep}
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path
                    d="M15 6L9 12L15 18"
                    stroke="currentColor"
                    stroke-width="2.2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                </svg>
              </button>
              <button
                type="button"
                class="qada-step-btn"
                disabled={finished}
                onClick={advanceStep}
                aria-label={t.ui.nextStep}
                title={t.ui.nextStep}
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path
                    d="M9 6L15 12L9 18"
                    stroke="currentColor"
                    stroke-width="2.2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                </svg>
              </button>
              <button
                type="button"
                class="qada-step-btn"
                onClick={resetReader}
                aria-label={t.ui.restart}
                title={t.ui.restart}
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path
                    d="M4 12A8 8 0 1 0 6.3 6.3L4 8.5"
                    stroke="currentColor"
                    stroke-width="2.2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                  <path
                    d="M4 4V8.5H8.5"
                    stroke="currentColor"
                    stroke-width="2.2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                </svg>
              </button>
            </div>
          </div>

          <div class="progress-track" style={{ height: '5px', marginBottom: '0.8rem' }}>
            <div
              class={`progress-fill ${finished ? 'saffron' : ''}`}
              style={{ width: `${progressPct}%` }}
            />
          </div>

          {!finished && currentMeaning && (
            <p
              class="prayer-hint"
              style={{
                textAlign: 'center',
                marginBottom: '0.9rem',
                fontSize: '0.82rem',
              }}
            >
              {currentMeaning}
            </p>
          )}

          {finished ? (
            <div class="reader-done">
              <span class="reader-done-badge">
                <IconCheck />
              </span>
              <h2 class="card-title">{t.tesbih.doneTitle}</h2>
              <p class="prayer-hint">{t.tesbih.doneDesc}</p>
              <button type="button" class="btn btn-primary" onClick={resetReader}>
                {t.tesbih.restart}
              </button>
            </div>
          ) : (
            <div class="reader-body">
              {currentStep.repeat > 1 && (
                <button
                  type="button"
                  class="reader-dial"
                  onClick={handleActionTap}
                  aria-label={fmt(t.ui.incrementStep, currentTitle)}
                >
                  <svg class="tesbih-beads-svg" viewBox="0 0 156 156" aria-hidden="true">
                    {Array.from({ length: currentStep.repeat }, (_, idx) => {
                      const angle = (idx / currentStep.repeat) * 2 * Math.PI - Math.PI / 2;
                      const cx = 78 + Math.cos(angle) * 64;
                      const cy = 78 + Math.sin(angle) * 64;
                      const isFilled = idx < stepCount;
                      const isCurrent = idx === stepCount - 1;
                      const r = currentStep.repeat <= 10 ? 4.8 : 3.2;
                      return (
                        <circle
                          key={idx}
                          cx={cx}
                          cy={cy}
                          r={isCurrent ? r + 1.2 : r}
                          fill={isFilled ? 'var(--accent)' : 'var(--rule-strong)'}
                        />
                      );
                    })}
                  </svg>
                  <span class="reader-dial-num tabular">{stepCount}</span>
                  <span class="reader-dial-sub tabular">/ {currentStep.repeat}</span>
                </button>
              )}

              {showArabicText && (
                <p class="arabic reader-arabic">{currentStep.arabic}</p>
              )}
              {lang !== 'ar' && currentStep.lines && currentStep.lines.length > 0 && (
                <div class="esma-grid">
                  {currentStep.lines.map((line) => (
                    <span class="esma-pill" key={line}>
                      {line}
                    </span>
                  ))}
                </div>
              )}
              {lang !== 'ar' && currentStep.turkish && (() => {
                const formatted = formatTesbihatText(currentStep.turkish);
                if (formatted.kind === 'plain') {
                  return (
                    <div class="subhaneke-list">
                      <div class="subhaneke-card">
                        <span class="subhaneke-lead">{formatted.text}</span>
                      </div>
                    </div>
                  );
                }
                if (formatted.kind === 'esma') {
                  return (
                    <div class="subhaneke-list">
                      {formatted.bismillah && (
                        <p class="subhaneke-bismillah">{formatted.bismillah}</p>
                      )}
                      <div class="esma-grid">
                        {formatted.items.map((line, i) => (
                          <span class="esma-pill" key={i}>
                            {line}
                          </span>
                        ))}
                      </div>
                    </div>
                  );
                }
                return (
                  <div class="subhaneke-list">
                    {formatted.bismillah && (
                      <p class="subhaneke-bismillah">{formatted.bismillah}</p>
                    )}
                    {formatted.items.map((item, i) => (
                      <div class="subhaneke-card" key={i}>
                        <span class="subhaneke-lead">{item.lead}</span>
                        {item.refrain && (
                          <span class="subhaneke-refrain">{item.refrain}</span>
                        )}
                      </div>
                    ))}
                  </div>
                );
              })()}

              {currentStep.repeat <= 1 && (
                <button
                  type="button"
                  class="reader-next-pill"
                  onClick={handleActionTap}
                >
                  <span>
                    {stepIndex + 1 === steps.length
                      ? t.tesbih.finish
                      : t.tesbih.continue}
                  </span>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <path
                      d="M9 6L15 12L9 18"
                      stroke="currentColor"
                      stroke-width="2.2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                  </svg>
                </button>
              )}
            </div>
          )}
        </section>
      )}

      {activeTab === 'zikirmatik' && (
        <>
          <TesbihDial
            state={state}
            day={day}
            onIncrementTesbihat={onIncrementTesbihat}
            onResetTesbihat={onResetTesbihat}
            onIncrementCustomZikir={onIncrementCustomZikir}
            onResetCustomZikir={onResetCustomZikir}
            onToggleSetting={onToggleSetting}
          />

          <section class="today-section" aria-labelledby="custom-sayac-heading">
            <div class="dq-card-head">
              <h2 id="custom-sayac-heading" class="dq-card-title">
                {t.tesbih.addCustomSayac}
              </h2>
            </div>
            <form
              onSubmit={handleAddZikir}
              style={{ display: 'grid', gridTemplateColumns: '1fr 82px auto', gap: '0.45rem' }}
            >
              <input
                type="text"
                class="input"
                value={newTitle}
                onInput={(e) => setNewTitle((e.target as HTMLInputElement).value)}
                placeholder={t.ui.zikirPlaceholder}
                maxLength={50}
              />
              <input
                type="number"
                class="input tabular"
                min={1}
                max={1000}
                value={newTarget}
                onInput={(e) => setNewTarget((e.target as HTMLInputElement).value)}
                aria-label={t.ui.targetCount}
              />
              <button type="submit" class="btn btn-primary">
                {t.today.add}
              </button>
            </form>
          </section>
        </>
      )}
    </div>
  );
}
