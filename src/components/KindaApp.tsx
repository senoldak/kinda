import { useEffect, useState } from 'preact/hooks';
import {
  createInitialState,
  formatDateKey,
  formatLocalizedDate,
} from '../lib/defaults';
import {
  calculateStreak,
  calculateTotalXp,
  getDayRecord,
  getLevelInfo,
} from '../lib/gamification';
import { getHijriDate } from '../lib/hijri';
import { detectBrowserLang, STRINGS } from '../lib/i18n';
import { loadState, saveState } from '../lib/storage';
import { getActiveThreeMonthsSlot } from '../lib/threeMonthsData';
import type { KindaState, LangKey, PrayerKey, PrayerStatus, QadaKey, TesbihatKey } from '../lib/types';
import { IconBrand, IconCompass, IconFlame, IconNav, IconSettings, IconSpark } from './Icons';
import { JourneyView } from './JourneyView';
import { QiblaView } from './QiblaView';
import { SettingsView } from './SettingsView';
import { TesbihDial } from './TesbihDial';
import { TesbihView } from './TesbihView';
import { TodayView } from './TodayView';
import { VirdView } from './VirdView';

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

export function KindaApp() {
  const [state, setState] = useState<KindaState>(createInitialState);
  const [hydrated, setHydrated] = useState(false);
  const [activeTab, setActiveTab] = useState<TabKey>('today');
  const [virdSubTab, setVirdSubTab] = useState<'vird' | 'threeMonths'>('vird');
  const [sayacOpen, setSayacOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  const lang: LangKey = state.settings.lang ?? 'tr';
  const t = STRINGS[lang];
  const todayKey = formatDateKey();
  const todayLabel = formatLocalizedDate(new Date(), lang);

  useEffect(() => {
    const loaded = loadState();
    if (!loaded.settings.lang) {
      loaded.settings.lang = detectBrowserLang();
    }
    setState(loaded);
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (hydrated) {
      saveState(state);
    }
    const lang: LangKey = state.settings.lang ?? 'tr';
    const root = document.documentElement;
    const activeTheme = state.settings.theme ?? 'light';
    root.dataset.theme = activeTheme;
    delete root.dataset.accent;
    root.dataset.font = state.settings.font ?? 'sans';
    root.dataset.scale = state.settings.fontScale ?? 'md';
    root.lang = lang;
    root.dir = lang === 'ar' ? 'rtl' : 'ltr';
    const strings = STRINGS[lang];
    document.title = strings.meta.title;
    const description = document.querySelector<HTMLMetaElement>('meta[name="description"]');
    if (description) {
      description.content = strings.meta.description;
    }
    const manifestHref =
      lang === 'nb'
        ? '/manifest.nb.webmanifest'
        : lang === 'ar'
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
  }, [state, hydrated]);

  const notify = (message: string) => {
    setToast(message);
    window.setTimeout(() => {
      setToast((curr) => (curr === message ? null : curr));
    }, 2400);
  };

  const updateToday = (
    updater: (day: ReturnType<typeof getDayRecord>) => ReturnType<typeof getDayRecord>,
  ) => {
    setState((prev) => {
      const currentDay = getDayRecord(prev, todayKey);
      const nextDay = updater(currentDay);
      return {
        ...prev,
        days: {
          ...prev.days,
          [todayKey]: nextDay,
        },
      };
    });
  };

  const handleSetPrayer = (key: PrayerKey, status: PrayerStatus) => {
    updateToday((day) => ({
      ...day,
      prayers: { ...day.prayers, [key]: status },
    }));
  };

  const handleToggleHabit = (habitId: string) => {
    updateToday((day) => {
      const exists = day.habitsDone.includes(habitId);
      return {
        ...day,
        habitsDone: exists
          ? day.habitsDone.filter((id) => id !== habitId)
          : [...day.habitsDone, habitId],
      };
    });
  };

  const handleAddHabit = (title: string) => {
    const id = `habit-${Date.now()}`;
    setState((prev) => ({
      ...prev,
      habits: [...prev.habits, { id, title }],
    }));
    notify(t.ui.toastHabitAdded);
  };

  const handleRemoveHabit = (habitId: string) => {
    setState((prev) => ({
      ...prev,
      habits: prev.habits.filter((h) => h.id !== habitId),
    }));
  };

  const handleIncrementTesbihat = (key: TesbihatKey) => {
    updateToday((day) => ({
      ...day,
      tesbihat: {
        ...day.tesbihat,
        [key]: Math.min(33, day.tesbihat[key] + 1),
      },
    }));
  };

  const handleResetTesbihat = () => {
    updateToday((day) => ({
      ...day,
      tesbihat: { subhanallah: 0, alhamdulillah: 0, allahuakbar: 0 },
    }));
    notify(t.ui.toastTesbihReset);
  };

  const handleIncrementCustomZikir = (id: string, delta: number = 1) => {
    setState((prev) => {
      const current = getDayRecord(prev, todayKey);
      const nextCount = Math.max(0, (current.customZikirCounts[id] ?? 0) + delta);
      const updatedDay = {
        ...current,
        customZikirCounts: {
          ...current.customZikirCounts,
          [id]: nextCount,
        },
      };
      const slot = getActiveThreeMonthsSlot(getHijriDate());
      const shouldMarkThreeMonths =
        slot && slot.period.id === id && nextCount >= slot.period.target;
      return {
        ...prev,
        ...(shouldMarkThreeMonths
          ? {
              threeMonthsLog: {
                ...(prev.threeMonthsLog ?? {}),
                [slot.logKey]: true,
              },
            }
          : {}),
        days: {
          ...prev.days,
          [todayKey]: updatedDay,
        },
      };
    });
  };

  const handleToggleThreeMonthsDay = (logKey: string) => {
    setState((prev) => {
      const currentLog = prev.threeMonthsLog ?? {};
      const nextVal = !currentLog[logKey];
      return {
        ...prev,
        threeMonthsLog: {
          ...currentLog,
          [logKey]: nextVal,
        },
      };
    });
  };

  const handleResetCustomZikir = (id: string) => {
    updateToday((day) => ({
      ...day,
      customZikirCounts: {
        ...day.customZikirCounts,
        [id]: 0,
      },
    }));
  };

  const handleAddCustomZikir = (title: string, target: number) => {
    const id = `zikir-${Date.now()}`;
    setState((prev) => ({
      ...prev,
      customZikirs: [...prev.customZikirs, { id, title, target }],
    }));
    notify(t.ui.toastZikirAdded);
  };

  const handleUpdateSettings = (patch: Partial<KindaState['settings']>) => {
    setState((prev) => ({
      ...prev,
      settings: {
        ...prev.settings,
        ...patch,
      },
    }));
  };

  const handleToggleSetting = (key: 'haptics' | 'sound' | 'showArabic') => {
    setState((prev) => ({
      ...prev,
      settings: {
        ...prev.settings,
        [key]: !prev.settings[key],
      },
    }));
  };

  const handleUpdateVirdProgress = (goalId: string, delta: number) => {
    updateToday((day) => {
      const next = Math.max(0, (day.virdProgress[goalId] ?? 0) + delta);
      return {
        ...day,
        virdProgress: { ...day.virdProgress, [goalId]: next },
      };
    });
  };

  const handleAddVirdGoal = (title: string, unit: string, target: number) => {
    const id = `vird-${Date.now()}`;
    setState((prev) => ({
      ...prev,
      virdGoals: [...prev.virdGoals, { id, title, unit, target }],
    }));
    notify(t.ui.toastVirdAdded);
  };

  const handleUpdateQada = (key: QadaKey, delta: number) => {
    setState((prev) => {
      const current = prev.qada ?? { fajr: 0, dhuhr: 0, asr: 0, maghrib: 0, isha: 0, witr: 0 };
      const prevVal = current[key] ?? 0;
      const nextVal = Math.max(0, prevVal + delta);
      const prayedOne = delta < 0 && prevVal > 0;
      const todayRec = getDayRecord(prev, todayKey);
      return {
        ...prev,
        qada: {
          ...current,
          [key]: nextVal,
        },
        ...(prayedOne
          ? {
              days: {
                ...prev.days,
                [todayKey]: {
                  ...todayRec,
                  qadaPrayed: (todayRec.qadaPrayed ?? 0) + 1,
                },
              },
            }
          : {}),
      };
    });
  };

  const handleCompleteTesbihatSession = (prayer: PrayerKey) => {
    updateToday((day) => {
      const done = day.tesbihatSessionsDone ?? [];
      if (done.includes(prayer)) return day;
      return {
        ...day,
        tesbihatSessionsDone: [...done, prayer],
      };
    });
  };

  const handleBulkAddQada = (days: number) => {
    setState((prev) => {
      const current = prev.qada ?? { fajr: 0, dhuhr: 0, asr: 0, maghrib: 0, isha: 0, witr: 0 };
      return {
        ...prev,
        qada: {
          fajr: current.fajr + days,
          dhuhr: current.dhuhr + days,
          asr: current.asr + days,
          maghrib: current.maghrib + days,
          isha: current.isha + days,
          witr: current.witr + days,
        },
      };
    });
  };

  const handleRemoveVirdGoal = (goalId: string) => {
    setState((prev) => ({
      ...prev,
      virdGoals: prev.virdGoals.filter((g) => g.id !== goalId),
    }));
  };

  const day = getDayRecord(state, todayKey);
  const totalXp = calculateTotalXp(state);
  const level = getLevelInfo(totalXp);
  const streak = calculateStreak(state);

  return (
    <div class="virdly-shell">
      {toast && (
        <div class="toast" role="status" aria-live="polite">
          {toast}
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
        {activeTab === 'today' && (
          <TodayView
            state={state}
            day={day}
            todayLabel={todayLabel}
            level={level}
            totalXp={totalXp}
            streak={streak}
            onSetPrayer={handleSetPrayer}
            onIncrementDailyQuest={(id, delta) => handleIncrementCustomZikir(id, delta)}
            onUpdateQada={handleUpdateQada}
            onBulkAddQada={handleBulkAddQada}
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
            onIncrementTesbihat={handleIncrementTesbihat}
            onResetTesbihat={handleResetTesbihat}
            onIncrementCustomZikir={handleIncrementCustomZikir}
            onResetCustomZikir={handleResetCustomZikir}
            onAddCustomZikir={handleAddCustomZikir}
            onToggleSetting={handleToggleSetting}
            onCompleteTesbihatSession={handleCompleteTesbihatSession}
          />
        )}

        {activeTab === 'vird' && (
          <VirdView
            state={state}
            day={day}
            initialSubTab={virdSubTab}
            onSubTabChange={setVirdSubTab}
            onUpdateVirdProgress={handleUpdateVirdProgress}
            onAddVirdGoal={handleAddVirdGoal}
            onRemoveVirdGoal={handleRemoveVirdGoal}
            onToggleHabit={handleToggleHabit}
            onAddHabit={handleAddHabit}
            onRemoveHabit={handleRemoveHabit}
            onToggleThreeMonthsDay={handleToggleThreeMonthsDay}
          />
        )}

        {activeTab === 'journey' && (
          <JourneyView
            state={state}
            onImportState={(next) => setState(next)}
            onNotify={notify}
          />
        )}

        {activeTab === 'settings' && (
          <SettingsView
            state={state}
            onUpdateSettings={handleUpdateSettings}
            onBack={() => setActiveTab('today')}
          />
        )}

        {activeTab === 'qibla' && (
          <QiblaView
            state={state}
            onBack={() => setActiveTab('today')}
          />
        )}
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

      {sayacOpen && (
        <div
          class="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={t.ui.quickCounter}
        >
          <div class="modal-sheet">
            <TesbihDial
              state={state}
              day={day}
              onIncrementTesbihat={handleIncrementTesbihat}
              onResetTesbihat={handleResetTesbihat}
              onIncrementCustomZikir={handleIncrementCustomZikir}
              onResetCustomZikir={handleResetCustomZikir}
              onToggleSetting={handleToggleSetting}
              compact
              onClose={() => setSayacOpen(false)}
            />
          </div>
        </div>
      )}
    </div>
  );
}
