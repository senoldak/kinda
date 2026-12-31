import { lazy, Suspense } from 'preact/compat';
import { useEffect, useState } from 'preact/hooks';
import { STRINGS } from '../lib/i18n';
import { useVirdlyState } from '../lib/useVirdlyState';
import type { LangKey } from '../lib/types';
import { ErrorBoundary } from './ErrorBoundary';
import { IconBrand, IconCompass, IconFlame, IconNav, IconSettings, IconSpark } from './Icons';
import { TodayView } from './TodayView';

const DayDetailModal = lazy(() =>
  import('./DayDetailModal').then((m) => ({ default: m.DayDetailModal })),
);
const JourneyView = lazy(() =>
  import('./JourneyView').then((m) => ({ default: m.JourneyView })),
);
const QiblaView = lazy(() =>
  import('./QiblaView').then((m) => ({ default: m.QiblaView })),
);
const SettingsView = lazy(() =>
  import('./SettingsView').then((m) => ({ default: m.SettingsView })),
);
const TesbihDial = lazy(() =>
  import('./TesbihDial').then((m) => ({ default: m.TesbihDial })),
);
const TesbihView = lazy(() =>
  import('./TesbihView').then((m) => ({ default: m.TesbihView })),
);
const VirdView = lazy(() =>
  import('./VirdView').then((m) => ({ default: m.VirdView })),
);

type NavTabKey = 'today' | 'tesbih' | 'vird' | 'journey';
type TabKey = NavTabKey | 'settings' | 'qibla';

const TABS: { key: NavTabKey }[] = [
  { key: 'today' },
  { key: 'tesbih' },
  { key: 'vird' },
  { key: 'journey' },
];

const THEME_ICON_COLORS: Record<
  string,
  { bg: string; stroke: string; dot: string; paper: string; isDark: boolean }
> = {
  light: { bg: '#1C1F22', stroke: '#F7F7F5', dot: '#C99A5B', paper: '#f7f7f5', isDark: false },
  sepia: { bg: '#2C241B', stroke: '#F2E9D8', dot: '#C99A5B', paper: '#f2e9d8', isDark: false },
  dark: { bg: '#131619', stroke: '#ECEEF0', dot: '#7DA5BC', paper: '#131619', isDark: true },
  pop: { bg: '#0D0A0F', stroke: '#FF4D9D', dot: '#FFB703', paper: '#0d0a0f', isDark: true },
  block: { bg: '#2F5C1D', stroke: '#F3F6EC', dot: '#8C6239', paper: '#d9e4c8', isDark: false },
  arcade: { bg: '#2563EB', stroke: '#FFFFFF', dot: '#EF4444', paper: '#e8eefc', isDark: false },
  space: { bg: '#0B1020', stroke: '#38BDF8', dot: '#A78BFA', paper: '#0b1020', isDark: true },
  sakura: { bg: '#E05A84', stroke: '#FFF5F7', dot: '#FDE8EF', paper: '#fff5f7', isDark: false },
  ocean: { bg: '#0891B2', stroke: '#F7FCFD', dot: '#F97316', paper: '#e6f4f7', isDark: false },
  matcha: { bg: '#455C3B', stroke: '#F1F3EB', dot: '#C28E54', paper: '#f1f3eb', isDark: false },
  sunset: { bg: '#EA580C', stroke: '#FFF2E8', dot: '#DB2777', paper: '#fff2e8', isDark: false },
  retro: { bg: '#120B24', stroke: '#2DD4BF', dot: '#E879F9', paper: '#120b24', isDark: true },
};

function applyThemeFaviconAndBar(theme: string) {
  const c = THEME_ICON_COLORS[theme] ?? THEME_ICON_COLORS.light!;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" fill="none"><rect width="64" height="64" fill="${c.bg}"/><path d="M16 21C20.5 21 24.5 40 32 46C39.5 40 43.5 21 48 21" stroke="${c.stroke}" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/><circle cx="32" cy="19" r="5" fill="${c.dot}"/></svg>`;
  const href = `data:image/svg+xml,${encodeURIComponent(svg)}`;
  let link = document.querySelector<HTMLLinkElement>('link[rel="icon"]');
  if (!link) {
    link = document.createElement('link');
    link.rel = 'icon';
    document.head.appendChild(link);
  }
  link.type = 'image/svg+xml';
  link.href = href;

  document.documentElement.style.colorScheme = c.isDark ? 'dark' : 'light';

  const meta = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]');
  if (meta) {
    meta.content = c.paper;
  }
}

export function VirdlyApp() {
  const {
    state,
    setState,
    hydrated,
    lang,
    t,
    todayKey,
    todayLabel,
    day,
    totalXp,
    level,
    streak,
    toast,
    notify,
    storageQuotaError,
    dismissStorageQuotaError,
    exportBackup,
    actions,
  } = useVirdlyState();

  const [activeTab, setActiveTab] = useState<TabKey>('today');
  const [virdSubTab, setVirdSubTab] = useState<'vird' | 'threeMonths' | 'duas' | 'asma'>('vird');
  const [sayacOpen, setSayacOpen] = useState(false);
  const [selectedDateKey, setSelectedDateKey] = useState<string | null>(null);
  const [swUpdateReg, setSwUpdateReg] = useState<ServiceWorkerRegistration | null>(null);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const requestedTab = params.get('tab');
    if (
      requestedTab === 'today' ||
      requestedTab === 'tesbih' ||
      requestedTab === 'vird' ||
      requestedTab === 'journey' ||
      requestedTab === 'settings' ||
      requestedTab === 'qibla'
    ) {
      setActiveTab(requestedTab);
    }

    const onSwUpdate = (event: Event) => {
      const detail = (event as CustomEvent<{ registration?: ServiceWorkerRegistration }>).detail;
      if (detail?.registration) {
        setSwUpdateReg(detail.registration);
      }
    };
    window.addEventListener('virdly:sw-update', onSwUpdate);
    return () => {
      window.removeEventListener('virdly:sw-update', onSwUpdate);
    };
  }, []);

  useEffect(() => {
    const currentLang: LangKey = state.settings.lang ?? 'tr';
    const root = document.documentElement;
    const activeTheme = state.settings.theme ?? 'light';
    root.dataset.theme = activeTheme;
    root.dataset.font = state.settings.font ?? 'sans';
    root.dataset.scale = state.settings.fontScale ?? 'md';
    root.lang = currentLang;
    root.dir = currentLang === 'ar' ? 'rtl' : 'ltr';
    const strings = STRINGS[currentLang];
    document.title = strings.meta.title;
    const description = document.querySelector<HTMLMetaElement>('meta[name="description"]');
    if (description) {
      description.content = strings.meta.description;
    }
    const manifestHref =
      currentLang === 'nb'
        ? '/manifest.nb.webmanifest'
        : currentLang === 'ar'
          ? '/manifest.ar.webmanifest'
          : '/manifest.webmanifest';
    let manifest = document.querySelector<HTMLLinkElement>('link[rel="manifest"]');
    if (!manifest) {
      manifest = document.createElement('link');
      manifest.rel = 'manifest';
      document.head.appendChild(manifest);
    }
    manifest.href = manifestHref;
    applyThemeFaviconAndBar(activeTheme);
  }, [state.settings]);

  const handleApplySwUpdate = () => {
    if (swUpdateReg?.waiting) {
      swUpdateReg.waiting.postMessage({ type: 'SKIP_WAITING' });
    } else if (typeof window !== 'undefined') {
      window.location.reload();
    }
  };

  const lazyFallback = (
    <div class="lazy-fallback" role="status" aria-live="polite">
      {t.ui.loading}
    </div>
  );

  return (
    <ErrorBoundary lang={lang}>
      <div class="virdly-shell">
        {toast && (
          <div class="toast" role="status" aria-live="polite">
            {toast}
          </div>
        )}

        {swUpdateReg && (
          <div class="system-banner system-banner-info" role="status" aria-live="polite">
            <span>{t.ui.updateAvailable}</span>
            <div class="system-banner-actions">
              <button type="button" class="btn btn-primary btn-sm" onClick={handleApplySwUpdate}>
                {t.ui.updateNow}
              </button>
              <button
                type="button"
                class="btn btn-sm"
                onClick={() => setSwUpdateReg(null)}
                aria-label={t.ui.dismiss}
              >
                ×
              </button>
            </div>
          </div>
        )}

        {storageQuotaError && (
          <div class="system-banner system-banner-warn" role="alert">
            <span>{t.ui.storageQuotaWarning}</span>
            <div class="system-banner-actions">
              <button type="button" class="btn btn-sm" onClick={exportBackup}>
                {t.ui.downloadBackup}
              </button>
              <button
                type="button"
                class="btn btn-sm"
                onClick={dismissStorageQuotaError}
                aria-label={t.ui.dismiss}
              >
                ×
              </button>
            </div>
          </div>
        )}

        <header class="topbar">
          <button
            type="button"
            class="brand-mark"
            onClick={() => setActiveTab('today')}
            aria-label={t.ui.homeLabel}
          >
            <span class="brand-seal">
              <IconBrand />
            </span>
            <h1 class="brand-title">Virdly</h1>
          </button>

          <nav class="desktop-nav" aria-label={t.ui.mainMenu}>
            {TABS.map((tab) => (
              <button
                key={tab.key}
                type="button"
                class="desktop-nav-btn"
                aria-current={activeTab === tab.key ? 'page' : undefined}
                onClick={() => setActiveTab(tab.key)}
              >
                <IconNav tab={tab.key} />
                <span>{t.nav[tab.key]}</span>
              </button>
            ))}
          </nav>

          <div class="topbar-pills">
            {state.settings.gamification !== false && (
              <>
                <button
                  type="button"
                  class="stat-pill saffron tabular"
                  onClick={() => setActiveTab('journey')}
                  title={t.ui.dailyStreak}
                >
                  <IconFlame />
                  <span>{streak}</span>
                </button>
                <button
                  type="button"
                  class="stat-pill tabular"
                  onClick={() => setActiveTab('journey')}
                  title={t.ui.levelSp}
                >
                  <IconSpark />
                  <span>{totalXp} SP</span>
                </button>
              </>
            )}
            <button
              type="button"
              class={`stat-pill ${activeTab === 'qibla' ? 'is-active' : ''}`}
              style={{ padding: '0.42rem' }}
              onClick={() => setActiveTab(activeTab === 'qibla' ? 'today' : 'qibla')}
              aria-label={t.ui.qibla}
              title={t.ui.qibla}
            >
              <IconCompass />
            </button>
            <button
              type="button"
              class={`stat-pill ${activeTab === 'settings' ? 'is-active' : ''}`}
              style={{ padding: '0.42rem' }}
              onClick={() => setActiveTab(activeTab === 'settings' ? 'today' : 'settings')}
              aria-label={t.settings.title}
              title={t.settings.title}
            >
              <IconSettings />
            </button>
          </div>
        </header>

        <main>
          <ErrorBoundary lang={lang}>
            <Suspense fallback={lazyFallback}>
              {/* Time-dependent: prerendering it would hydrate against build-time markup. */}
              {hydrated && activeTab === 'today' && (
                <TodayView
                  state={state}
                  day={day}
                  todayKey={todayKey}
                  todayLabel={todayLabel}
                  level={level}
                  totalXp={totalXp}
                  streak={streak}
                  onSetPrayer={(key, status) => actions.setPrayer(todayKey, key, status)}
                  onIncrementDailyQuest={(id, delta) => actions.incrementCustomZikir(id, delta)}
                  onUpdateQada={actions.updateQada}
                  onBulkAddQada={actions.bulkAddQada}
                  onBulkRemoveQada={actions.bulkRemoveQada}
                  onOpenDay={(dateKey) => setSelectedDateKey(dateKey)}
                  onAddMissedToQada={actions.addMissedToQada}
                  onToggleTerawih={() => actions.toggleTerawih(todayKey)}
                  onOpenThreeMonthsChart={() => {
                    setVirdSubTab('threeMonths');
                    setActiveTab('vird');
                  }}
                />
              )}

              {activeTab === 'tesbih' && (
                <TesbihView
                  state={state}
                  day={day}
                  onIncrementTesbihat={actions.incrementTesbihat}
                  onResetTesbihat={actions.resetTesbihat}
                  onIncrementCustomZikir={actions.incrementCustomZikir}
                  onResetCustomZikir={actions.resetCustomZikir}
                  onAddCustomZikir={actions.addCustomZikir}
                  onToggleSetting={actions.toggleSetting}
                  onCompleteTesbihatSession={actions.completeTesbihatSession}
                />
              )}

              {activeTab === 'vird' && (
                <VirdView
                  state={state}
                  day={day}
                  initialSubTab={virdSubTab}
                  onSubTabChange={setVirdSubTab}
                  onUpdateVirdProgress={actions.updateVirdProgress}
                  onAddVirdGoal={actions.addVirdGoal}
                  onRemoveVirdGoal={actions.removeVirdGoal}
                  onToggleHabit={(habitId) => actions.toggleHabit(todayKey, habitId)}
                  onAddHabit={actions.addHabit}
                  onRemoveHabit={actions.removeHabit}
                  onToggleThreeMonthsDay={actions.toggleThreeMonthsDay}
                  onAdvanceHatimPages={actions.advanceHatim}
                  onSetHatimPage={actions.setHatimCurrentPage}
                  onToggleHatimJuz={actions.toggleHatimJuz}
                  onResetHatim={actions.resetHatim}
                />
              )}

              {activeTab === 'journey' && (
                <JourneyView
                  state={state}
                  onImportState={(next) => setState(next)}
                  onNotify={notify}
                  onOpenDay={(dateKey) => setSelectedDateKey(dateKey)}
                />
              )}

              {activeTab === 'settings' && (
                <SettingsView
                  state={state}
                  onUpdateSettings={actions.updateSettings}
                  onBack={() => setActiveTab('today')}
                />
              )}

              {activeTab === 'qibla' && (
                <QiblaView
                  state={state}
                  onBack={() => setActiveTab('today')}
                />
              )}
            </Suspense>
          </ErrorBoundary>
        </main>

        <nav class="mobile-nav" aria-label={t.ui.bottomMenu}>
          {TABS.slice(0, 2).map((tab) => (
            <button
              key={tab.key}
              type="button"
              class="mobile-nav-btn"
              aria-current={activeTab === tab.key ? 'page' : undefined}
              onClick={() => setActiveTab(tab.key)}
            >
              <IconNav tab={tab.key} />
              <span>{t.nav[tab.key]}</span>
            </button>
          ))}

          <button
            type="button"
            class="mobile-sayac-btn"
            onClick={() => setSayacOpen(true)}
            aria-label={t.today.sayac}
            title={t.today.sayac}
          >
            <IconNav tab="tesbih" />
          </button>

          {TABS.slice(2).map((tab) => (
            <button
              key={tab.key}
              type="button"
              class="mobile-nav-btn"
              aria-current={activeTab === tab.key ? 'page' : undefined}
              onClick={() => setActiveTab(tab.key)}
            >
              <IconNav tab={tab.key} />
              <span>{t.nav[tab.key]}</span>
            </button>
          ))}
        </nav>

        {activeTab !== 'tesbih' && activeTab !== 'settings' && (
          <button
            type="button"
            class="fab-sayac"
            onClick={() => setSayacOpen(true)}
            aria-label={t.ui.openCounter}
            title={t.today.sayac}
          >
            <IconNav tab="tesbih" />
            <span>{t.today.sayac}</span>
          </button>
        )}

        {selectedDateKey && (
          <Suspense fallback={null}>
            <DayDetailModal
              state={state}
              dateKey={selectedDateKey}
              todayKey={todayKey}
              onClose={() => setSelectedDateKey(null)}
              onSetPrayer={actions.setPrayer}
              onToggleHabit={actions.toggleHabit}
              onUpdateVird={actions.updateVirdProgressForDate}
              onUpdateTesbihat={actions.updateTesbihatForDate}
              onUpdateQuestCount={actions.updateQuestCountForDate}
              onAddMissedToQada={actions.addMissedToQada}
              onToggleTerawih={actions.toggleTerawih}
              onToggleRestDay={actions.toggleRestDay}
            />
          </Suspense>
        )}

        {sayacOpen && (
          <div
            class="modal-backdrop"
            role="dialog"
            aria-modal="true"
            aria-label={t.ui.quickCounter}
          >
            <div class="modal-sheet">
              <Suspense fallback={lazyFallback}>
                <TesbihDial
                  state={state}
                  day={day}
                  onIncrementTesbihat={actions.incrementTesbihat}
                  onResetTesbihat={actions.resetTesbihat}
                  onIncrementCustomZikir={actions.incrementCustomZikir}
                  onResetCustomZikir={actions.resetCustomZikir}
                  onToggleSetting={actions.toggleSetting}
                  compact
                  onClose={() => setSayacOpen(false)}
                />
              </Suspense>
            </div>
          </div>
        )}
      </div>
    </ErrorBoundary>
  );
}
