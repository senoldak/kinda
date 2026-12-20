const HAPTICS_PROMPTED_KEY = 'virdly_haptics_prompted_v1';
const IOS_HAPTIC_INPUT_ID = 'virdly-ios-haptic-switch';

let cachedLabel: HTMLLabelElement | null = null;

function getOrCreateIosHapticLabel(): HTMLLabelElement | null {
  if (typeof document === 'undefined' || !document.body) return null;
  if (cachedLabel && document.body.contains(cachedLabel)) return cachedLabel;

  let input = document.getElementById(IOS_HAPTIC_INPUT_ID) as HTMLInputElement | null;
  if (!input) {
    input = document.createElement('input');
    input.id = IOS_HAPTIC_INPUT_ID;
    input.type = 'checkbox';
    input.setAttribute('switch', '');
    input.tabIndex = -1;
    input.setAttribute('aria-hidden', 'true');
    input.style.cssText =
      'position:fixed;left:-9999px;top:-9999px;width:1px;height:1px;opacity:0;pointer-events:none;';
    document.body.appendChild(input);
  }

  let label = document.querySelector<HTMLLabelElement>(
    `label[for="${IOS_HAPTIC_INPUT_ID}"]`,
  );
  if (!label) {
    label = document.createElement('label');
    label.htmlFor = IOS_HAPTIC_INPUT_ID;
    label.setAttribute('aria-hidden', 'true');
    label.style.cssText =
      'position:fixed;left:-9999px;top:-9999px;width:1px;height:1px;opacity:0;pointer-events:none;';
    document.body.appendChild(label);
  }

  cachedLabel = label;
  return label;
}

/**
 * Triggers tactile haptic feedback inside a user gesture.
 * Uses Vibration API on Android/Chromium and Safari's native `<input type="checkbox" switch>`
 * Taptic Engine trigger on iOS 17.4+.
 */
export function triggerHaptic(kind: 'tap' | 'complete' = 'tap'): void {
  if (typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function') {
    try {
      const ok = navigator.vibrate(kind === 'complete' ? [18, 40, 18] : 12);
      if (ok) return;
    } catch {
      // Fall through to iOS switch fallback
    }
  }

  try {
    const label = getOrCreateIosHapticLabel();
    label?.click();
  } catch {
    // Ignore on unsupported browsers
  }
}

export function isHapticsPrompted(): boolean {
  if (typeof window === 'undefined') return true;
  try {
    return window.localStorage.getItem(HAPTICS_PROMPTED_KEY) === '1';
  } catch {
    return true;
  }
}

export function markHapticsPrompted(): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(HAPTICS_PROMPTED_KEY, '1');
  } catch {
    // Ignore storage quota / privacy mode errors
  }
}
