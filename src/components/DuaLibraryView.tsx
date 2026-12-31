import { useState } from 'preact/hooks';
import { ASMA_UL_HUSNA, DAILY_DUAS, MORNING_EVENING_DUAS } from '../lib/duaLibrary';
import { STRINGS } from '../lib/i18n';
import type { LangKey } from '../lib/types';

interface DuaLibraryViewProps {
  mode: 'duas' | 'asma';
  lang: LangKey;
  showArabic: boolean;
}

export function DuaLibraryView({ mode, lang, showArabic }: DuaLibraryViewProps) {
  const [query, setQuery] = useState('');
  const arabicVisible = showArabic || lang === 'ar';

  const searchPlaceholder = STRINGS[lang].ui.searchAsmaPlaceholder;

  const allDuas = [...MORNING_EVENING_DUAS, ...DAILY_DUAS];
  const trimmed = query.trim().toLowerCase();
  const filteredAsma = trimmed
    ? ASMA_UL_HUSNA.filter(
        (item) =>
          item.name.toLowerCase().includes(trimmed) ||
          item.meaning[lang].toLowerCase().includes(trimmed) ||
          String(item.id) === trimmed,
      )
    : ASMA_UL_HUSNA;

  return mode === 'duas' ? (
    <div class="prayer-list dua-list">
      {allDuas.map((dua) => (
        <div
          key={dua.id}
          class="prayer-item"
          style={{
            flexDirection: 'column',
            alignItems: 'stretch',
            gap: '0.35rem',
            padding: '0.85rem 0.95rem',
            cursor: 'default',
          }}
        >
          <span class="prayer-name">{dua.title[lang]}</span>
          {arabicVisible && (
            <p class="arabic" style={{ margin: 0, textAlign: 'end', fontSize: '1.25rem', color: 'var(--ink)' }}>
              {dua.arabic}
            </p>
          )}
          <p class="prayer-hint" style={{ margin: 0, lineHeight: 1.55 }}>
            {dua.meaning[lang]}
          </p>
        </div>
      ))}
    </div>
  ) : (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
      <input
        type="search"
        class="input"
        value={query}
        onInput={(e) => setQuery((e.target as HTMLInputElement).value)}
        placeholder={searchPlaceholder}
        aria-label={searchPlaceholder}
      />
      <div class="badge-grid">
        {filteredAsma.map((item) => (
          <div
            key={item.id}
            class="badge-card-bare unlocked"
            style={{ textAlign: 'center', alignItems: 'center', gap: '0.2rem' }}
          >
            <span class="prayer-hint tabular" style={{ fontSize: '0.68rem', margin: 0 }}>
              {item.id}
            </span>
            {arabicVisible && (
              <span class="arabic" style={{ fontSize: '1.35rem', color: 'var(--accent)', lineHeight: 1.6 }}>
                {item.arabic}
              </span>
            )}
            <span class="badge-name">{item.name}</span>
            <span class="badge-desc">{item.meaning[lang]}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
