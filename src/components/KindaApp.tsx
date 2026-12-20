import { useEffect, useState } from 'preact/hooks';
import {
  createInitialState,
  formatDateKey,
  formatTurkishDate,
} from '../lib/defaults';
import {
  calculateTotalXp,
  getDayRecord,
  getLevelInfo,
} from '../lib/gamification';
import { loadState, saveState } from '../lib/storage';
import type { KindaState, PrayerKey, PrayerStatus, TesbihatKey } from '../lib/types';
import { JourneyView } from './JourneyView';
import { TesbihView } from './TesbihView';
import { TodayView } from './TodayView';
import { VirdView } from './VirdView';

type TabKey = 'today' | 'tesbih' | 'vird' | 'journey';

const TABS: { key: TabKey; label: string }[] = [
  { key: 'today', label: 'Bugün' },
  { key: 'tesbih', label: 'Tesbih' },
  { key: 'vird', label: 'Vird' },
  { key: 'journey', label: 'Yolculuk' },
];

export function KindaApp() {
  const [state, setState] = useState<KindaState>(createInitialState);
  const [hydrated, setHydrated] = useState(false);
  const [activeTab, setActiveTab] = useState<TabKey>('today');
  const [toast, setToast] = useState<string | null>(null);

  const todayKey = formatDateKey();
  const todayLabel = formatTurkishDate();

  useEffect(() => {
    setState(loadState());
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (hydrated) {
      saveState(state);
    }
  }, [state, hydrated]);

  const notify = (message: string) => {
    setToast(message);
    window.setTimeout(() => {
      setToast((curr) => (curr === message ? null : curr));
    }, 2400);
  };

  const updateToday = (updater: (day: ReturnType<typeof getDayRecord>) => ReturnType<typeof getDayRecord>) => {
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
    notify('Özel zikir eklendi');
  };

  const handleToggleSetting = (key: 'haptics' | 'sound') => {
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

  return (
    <div class="kinda-shell">
      {toast && (
        <div class="toast" role="status" aria-live="polite">
          {toast}
        </div>
      )}

      <header class="kinda-header">
        <div class="brand-group">
          <div class="brand-mark">
            <span class="brand-seal" aria-hidden="true">
              <svg width="18" height="18" viewBox="0 0 64 64" fill="none">
                <path
                  d="M32 14L36.5 23.5L47 25L39.5 32.5L41.5 43L32 38L22.5 43L24.5 32.5L17 25L27.5 23.5L32 14Z"
                  stroke="#F7F3EB"
                  stroke-width="3.5"
                  stroke-linejoin="round"
                />
                <circle cx="32" cy="30" r="4" fill="#C88A1E" />
              </svg>
            </span>
            <h1 class="brand-title">Kinda</h1>
          </div>
          <p class="brand-date">{todayLabel}</p>
        </div>

        <button
          type="button"
          class="level-pill tabular"
          onClick={() => setActiveTab('journey')}
          title="Yolculuk ve rozetleri gör"
        >
          <span class="level-dot" aria-hidden="true" />
          Sv. {level.level} · {totalXp} XP
        </button>
      </header>

      <nav class="desktop-nav" aria-label="Ana menü">
        {TABS.map((tab) => (
          <button
            key={tab.key}
            type="button"
            class="desktop-nav-btn"
            aria-current={activeTab === tab.key ? 'page' : undefined}
            onClick={() => setActiveTab(tab.key)}
          >
            {tab.label}
          </button>
        ))}
      </nav>

      <main>
        {activeTab === 'today' && (
          <TodayView
            state={state}
            day={day}
            onSetPrayer={handleSetPrayer}
            onToggleHabit={handleToggleHabit}
            onAddHabit={handleAddHabit}
            onRemoveHabit={handleRemoveHabit}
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
            <span class="nav-indicator" aria-hidden="true" />
            <span>{tab.label}</span>
          </button>
        ))}
      </nav>
    </div>
  );
}
