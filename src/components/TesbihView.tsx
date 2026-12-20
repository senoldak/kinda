import { useState } from 'preact/hooks';
import type { DayRecord, KindaState, TesbihatKey } from '../lib/types';
import { TesbihDial } from './TesbihDial';

interface TesbihViewProps {
  state: KindaState;
  day: DayRecord;
  onIncrementTesbihat: (key: TesbihatKey) => void;
  onResetTesbihat: () => void;
  onIncrementCustomZikir: (id: string) => void;
  onResetCustomZikir: (id: string) => void;
  onAddCustomZikir: (title: string, target: number) => void;
  onToggleSetting: (key: 'haptics' | 'sound') => void;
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
}: TesbihViewProps) {
  const [newTitle, setNewTitle] = useState('');
  const [newTarget, setNewTarget] = useState('33');

  const handleAddZikir = (e: Event) => {
    e.preventDefault();
    const title = newTitle.trim();
    const parsedTarget = Math.max(1, Math.min(1000, Number(newTarget) || 33));
    if (!title) return;
    onAddCustomZikir(title, parsedTarget);
    setNewTitle('');
    setNewTarget('33');
  };

  return (
    <div class="bento-stack">
      <TesbihDial
        state={state}
        day={day}
        onIncrementTesbihat={onIncrementTesbihat}
        onResetTesbihat={onResetTesbihat}
        onIncrementCustomZikir={onIncrementCustomZikir}
        onResetCustomZikir={onResetCustomZikir}
        onToggleSetting={onToggleSetting}
      />

      <section class="card" aria-labelledby="custom-zikir-heading">
        <div class="card-head">
          <h2 id="custom-zikir-heading" class="card-title">
            Özel Zikir Ekle
          </h2>
        </div>
        <form
          onSubmit={handleAddZikir}
          style={{ display: 'grid', gridTemplateColumns: '1fr 90px auto', gap: '0.5rem' }}
        >
          <input
            type="text"
            class="input"
            value={newTitle}
            onInput={(e) => setNewTitle((e.target as HTMLInputElement).value)}
            placeholder="Örn: La havle vela kuvvete..."
            maxLength={50}
          />
          <input
            type="number"
            class="input tabular"
            min={1}
            max={1000}
            value={newTarget}
            onInput={(e) => setNewTarget((e.target as HTMLInputElement).value)}
            aria-label="Hedef sayı"
          />
          <button type="submit" class="btn btn-primary">
            Ekle
          </button>
        </form>
      </section>
    </div>
  );
}
