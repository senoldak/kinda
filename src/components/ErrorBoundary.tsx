import { Component, type ComponentChildren } from 'preact';
import { STRINGS } from '../lib/i18n';
import { LEGACY_STORAGE_KEY, STORAGE_KEY } from '../lib/storage';
import type { LangKey } from '../lib/types';

interface ErrorBoundaryProps {
  lang?: LangKey;
  children: ComponentChildren;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

function resolveLang(propLang?: LangKey): LangKey {
  if (propLang === 'tr' || propLang === 'nb' || propLang === 'ar') return propLang;
  if (typeof document !== 'undefined') {
    const docLang = document.documentElement.lang;
    if (docLang === 'nb' || docLang === 'ar' || docLang === 'tr') return docLang;
  }
  return 'tr';
}

function downloadRawBackup(prefix: string): void {
  if (typeof window === 'undefined' || !window.localStorage) return;
  try {
    const raw =
      window.localStorage.getItem(STORAGE_KEY) ??
      window.localStorage.getItem(LEGACY_STORAGE_KEY);
    if (!raw) return;
    const blob = new Blob([raw], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${prefix}-recovery-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  } catch {
    // Ignore recovery download failures
  }
}

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: unknown) {
    if (typeof console !== 'undefined' && typeof console.error === 'function') {
      console.error('[Virdly ErrorBoundary]', error);
    }
  }

  handleRetry = () => {
    this.setState({ hasError: false });
  };

  render() {
    if (!this.state.hasError) {
      return this.props.children;
    }

    const lang = resolveLang(this.props.lang);
    const t = STRINGS[lang];

    return (
      <section class="error-boundary-card" role="alert">
        <h2 class="dq-card-title">{t.ui.errorTitle}</h2>
        <p class="prayer-hint" style={{ margin: 0, lineHeight: 1.55 }}>
          {t.ui.errorDesc}
        </p>
        <div class="error-boundary-actions">
          <button type="button" class="btn btn-primary" onClick={this.handleRetry}>
            {t.ui.errorRetry}
          </button>
          <button
            type="button"
            class="btn"
            onClick={() => downloadRawBackup(t.ui.backupFilePrefix)}
          >
            {t.ui.downloadBackup}
          </button>
          <button
            type="button"
            class="btn"
            onClick={() => {
              if (typeof window !== 'undefined') window.location.reload();
            }}
          >
            {t.ui.errorReload}
          </button>
        </div>
      </section>
    );
  }
}
