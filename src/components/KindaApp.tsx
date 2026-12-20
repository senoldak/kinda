import { useEffect, useState } from 'preact/hooks';
import {
  createInitialState,
  formatDateKey,
  formatTurkishDate,
} from '../lib/defaults';
import {
  calculateStreak,
  calculateTotalXp,
  getDayRecord,
  getLevelInfo,
} from '../lib/gamification';
import { detectBrowserLang, STRINGS } from '../lib/i18n';
import { loadState, saveState } from '../lib/storage';
import type { KindaState, LangKey, PrayerKey, PrayerStatus, TesbihatKey } from '../lib/types';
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

const TABS: { key: NavTabKey; label: string }[] = [
  { key: 'today', label: 'Bugün' },
  { key: 'tesbih', label: 'Tesbih' },
  { key: 'vird', label: 'Vird' },
  { key: 'journey', label: 'Yolculuk' },
];

export function KindaApp() {
  const [state, setState] = useState<KindaState>(createInitialState);
  const [hydrated, setHydrated] = useState(false);
  const [activeTab, setActiveTab] = useState<TabKey>('today');
  const [sayacOpen, setSayacOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  const todayKey = formatDateKey();
  const todayLabel = formatTurkishDate();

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
    root.dataset.theme = state.settings.theme ?? 'light';
    root.dataset.accent = state.settings.accent ?? 'fjord';
    root.dataset.font = state.settings.font ?? 'sans';
    root.dataset.scale = state.settings.fontScale ?? 'md';
    root.lang = lang;
    root.dir = lang === 'ar' ? 'rtl' : 'ltr';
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
    notify('Yeni alışkanlık eklendi');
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
    notify('Tesbihat sayacı sıfırlandı');
  };

  const handleIncrementCustomZikir = (id: string) => {
    updateToday((day) => ({
      ...day,
      customZikirCounts: {
        ...day.customZikirCounts,
        [id]: (day.customZikirCounts[id] ?? 0) + 1,
      },
    }));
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
    notify('Özel sayaç eklendi');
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
    notify('Yeni vird hedefi eklendi');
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
  const lang: LangKey = state.settings.lang ?? 'tr';
  const t = STRINGS[lang];

  return (
    <div class="virdly-shell">
      {toast && (
        <div class="toast" role="status" aria-live="polite">
          {toast}
        </div>
      )}

      <header class="topbar">
        <div class="brand-mark">
          <span class="brand-seal">
            <IconBrand />
          </span>
          <h1 class="brand-title">Virdly</h1>
        </div>

        <nav class="desktop-nav" aria-label="Ana menü">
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
          <button
            type="button"
            class="stat-pill saffron tabular"
            onClick={() => setActiveTab('journey')}
            title="Günlük seri"
          >
            <IconFlame />
            <span>{streak}</span>
          </button>
          <button
            type="button"
            class="stat-pill tabular"
            onClick={() => setActiveTab('journey')}
            title="Seviye ve XP"
          >
            <IconSpark />
            <span>{totalXp} XP</span>
          </button>
          <button
            type="button"
            class={`stat-pill ${activeTab === 'qibla' ? 'saffron' : ''}`}
            style={{ padding: '0.42rem' }}
            onClick={() => setActiveTab(activeTab === 'qibla' ? 'today' : 'qibla')}
            aria-label="Kıble"
            title="Kıble"
          >
            <IconCompass />
          </button>
          <button
            type="button"
            class={`stat-pill ${activeTab === 'settings' ? 'saffron' : ''}`}
            style={{ padding: '0.42rem' }}
            onClick={() => setActiveTab(activeTab === 'settings' ? 'today' : 'settings')}
            aria-label="Ayarlar"
            title="Ayarlar"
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
          />
        )}

        {activeTab === 'vird' && (
          <VirdView
            state={state}
            day={day}
            onUpdateVirdProgress={handleUpdateVirdProgress}
            onAddVirdGoal={handleAddVirdGoal}
            onRemoveVirdGoal={handleRemoveVirdGoal}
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

      <nav class="mobile-nav" aria-label="Alt menü">
        {TABS.map((tab) => (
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
          aria-label="Hızlı Sayacı aç"
          title="Sayaç"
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
          aria-label="Hızlı Sayaç"
          onClick={(e) => {
            if (e.target === e.currentTarget) setSayacOpen(false);
          }}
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
