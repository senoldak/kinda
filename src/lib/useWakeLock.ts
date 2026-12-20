import { useEffect } from 'preact/hooks';

interface WakeLockSentinelLike {
  released: boolean;
  release: () => Promise<void>;
}

interface WakeLockNavigator {
  wakeLock?: {
    request: (type: 'screen') => Promise<WakeLockSentinelLike>;
  };
}

export function isWakeLockSupported(): boolean {
  return (
    typeof navigator !== 'undefined' &&
    Boolean((navigator as unknown as WakeLockNavigator).wakeLock?.request)
  );
}

/**
 * Keeps the screen awake while `active` is true. Re-acquires the lock when the
 * tab becomes visible again and gracefully no-ops where the API is unavailable.
 */
export function useWakeLock(active: boolean): void {
  useEffect(() => {
    if (!active) return;
    if (typeof navigator === 'undefined' || typeof document === 'undefined') return;
    const wakeLock = (navigator as unknown as WakeLockNavigator).wakeLock;
    if (!wakeLock?.request) return;

    let cancelled = false;
    let sentinel: WakeLockSentinelLike | null = null;

    const request = async () => {
      if (cancelled || document.visibilityState === 'hidden') return;
      try {
        const next = await wakeLock.request('screen');
        if (cancelled) {
          if (!next.released) void next.release().catch(() => undefined);
          return;
        }
        sentinel = next;
      } catch {
        // Wake Lock can be rejected (battery saver, insecure context, policy).
      }
    };

    const release = () => {
      const current = sentinel;
      sentinel = null;
      if (current && !current.released) {
        void current.release().catch(() => undefined);
      }
    };

    const onVisibilityChange = () => {
      if (document.visibilityState === 'visible' && (!sentinel || sentinel.released)) {
        void request();
      }
    };

    void request();
    document.addEventListener('visibilitychange', onVisibilityChange);

    return () => {
      cancelled = true;
      document.removeEventListener('visibilitychange', onVisibilityChange);
      release();
    };
  }, [active]);
}
