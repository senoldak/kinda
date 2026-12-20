import type { PrayerKey } from '../lib/types';

export function IconBrand() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M5 7.5C6.8 7.5 8.6 15.2 12 17.8C15.4 15.2 17.2 7.5 19 7.5"
        stroke="currentColor"
        stroke-width="3.2"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
      <circle cx="12" cy="6.8" r="2.2" fill="currentColor" />
    </svg>
  );
}

export function IconFlame() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M12.5 2.5C12.5 2.5 18 7 18 13C18 16.6 15.3 19.5 12 19.5C8.7 19.5 6 16.6 6 13C6 10.6 7.2 8.4 8.7 6.8C8.6 8.5 9.6 9.8 10.6 10.2C10.1 7.6 11.2 4.6 12.5 2.5Z"
        fill="currentColor"
      />
    </svg>
  );
}

export function IconSpark() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M12 3L14.4 9.6L21 12L14.4 14.4L12 21L9.6 14.4L3 12L9.6 9.6L12 3Z"
        fill="currentColor"
      />
    </svg>
  );
}

export function IconSettings() {
  return (
    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="12" r="3" stroke="currentColor" stroke-width="2" />
      <path
        d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9c0 .66.26 1.3.73 1.77.47.47 1.11.73 1.77.73H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1Z"
        stroke="currentColor"
        stroke-width="1.8"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
    </svg>
  );
}

export function IconCompass() {
  return (
    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="12" r="9" stroke="currentColor" stroke-width="1.9" />
      <path
        d="M16.2 7.8L14 14L7.8 16.2L10 10L16.2 7.8Z"
        stroke="currentColor"
        stroke-width="1.8"
        stroke-linejoin="round"
      />
    </svg>
  );
}

export function IconCheck() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M5 12.5L9.8 17.3L19 7.5"
        stroke="currentColor"
        stroke-width="2.8"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
    </svg>
  );
}

export function IconNav({ tab }: { tab: 'today' | 'tesbih' | 'vird' | 'journey' }) {
  if (tab === 'today') {
    return (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <rect x="4" y="4" width="16" height="16" rx="4" stroke="currentColor" stroke-width="2" />
        <path d="M8.5 12.2L10.8 14.5L15.8 9.5" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
      </svg>
    );
  }
  if (tab === 'tesbih') {
    return (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <circle cx="12" cy="12" r="7.5" stroke="currentColor" stroke-width="2" stroke-dasharray="3 3" />
        <circle cx="12" cy="4.5" r="2" fill="currentColor" />
      </svg>
    );
  }
  if (tab === 'vird') {
    return (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M4 6.5C4 5.4 4.9 4.5 6 4.5H11V19.5H6C4.9 19.5 4 18.6 4 17.5V6.5Z" stroke="currentColor" stroke-width="2" />
        <path d="M20 6.5C20 5.4 19.1 4.5 18 4.5H13V19.5H18C19.1 19.5 20 18.6 20 17.5V6.5Z" stroke="currentColor" stroke-width="2" />
      </svg>
    );
  }
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M5 17L9.5 12.5L13 15.5L19 8.5" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" />
      <circle cx="19" cy="8.5" r="2" fill="currentColor" />
    </svg>
  );
}

export function IconPrayer({ prayer }: { prayer: PrayerKey }) {
  if (prayer === 'fajr') {
    return (
      <svg width="19" height="19" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M4 17H20" stroke="currentColor" stroke-width="2" stroke-linecap="round" />
        <path d="M7.5 17C7.5 14.5 9.5 12.5 12 12.5C14.5 12.5 16.5 14.5 16.5 17" stroke="currentColor" stroke-width="2" />
        <path d="M12 6V9M6.5 9.5L8.2 11.2M17.5 9.5L15.8 11.2" stroke="currentColor" stroke-width="2" stroke-linecap="round" />
      </svg>
    );
  }
  if (prayer === 'dhuhr') {
    return (
      <svg width="19" height="19" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <circle cx="12" cy="12" r="4.2" stroke="currentColor" stroke-width="2" />
        <path d="M12 3.5V5.5M12 18.5V20.5M3.5 12H5.5M18.5 12H20.5M6 6L7.4 7.4M16.6 16.6L18 18M18 6L16.6 7.4M7.4 16.6L6 18" stroke="currentColor" stroke-width="2" stroke-linecap="round" />
      </svg>
    );
  }
  if (prayer === 'asr') {
    return (
      <svg width="19" height="19" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <circle cx="13" cy="10" r="3.5" stroke="currentColor" stroke-width="2" />
        <path d="M4 16.5H16.5C18.4 16.5 20 15.1 20 13.3C20 11.7 18.8 10.4 17.2 10.2" stroke="currentColor" stroke-width="2" stroke-linecap="round" />
      </svg>
    );
  }
  if (prayer === 'maghrib') {
    return (
      <svg width="19" height="19" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M4 16H20" stroke="currentColor" stroke-width="2" stroke-linecap="round" />
        <path d="M8 16C8 13.8 9.8 12 12 12C14.2 12 16 13.8 16 16" stroke="currentColor" stroke-width="2" />
        <path d="M12 7V9.5" stroke="currentColor" stroke-width="2" stroke-linecap="round" />
      </svg>
    );
  }
  return (
    <svg width="19" height="19" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M17.8 14.8A6.5 6.5 0 0 1 9.2 6.2A6.8 6.8 0 1 0 17.8 14.8Z"
        stroke="currentColor"
        stroke-width="2"
        stroke-linejoin="round"
      />
    </svg>
  );
}

export function IconBadge({ id }: { id: string }) {
  switch (id) {
    case 'first-full-day':
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="8.5" stroke="currentColor" stroke-width="1.8" />
          <path d="M8.5 12.2L10.8 14.5L15.8 9.5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" />
        </svg>
      );
    case 'streak-7':
      return <IconFlame />;
    case 'tesbih-master':
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <circle cx="12" cy="5.5" r="1.8" stroke="currentColor" stroke-width="1.6" />
          <circle cx="17.2" cy="8.5" r="1.8" stroke="currentColor" stroke-width="1.6" />
          <circle cx="17.2" cy="14.5" r="1.8" stroke="currentColor" stroke-width="1.6" />
          <circle cx="12" cy="17.5" r="1.8" stroke="currentColor" stroke-width="1.6" />
          <circle cx="6.8" cy="14.5" r="1.8" stroke="currentColor" stroke-width="1.6" />
          <circle cx="6.8" cy="8.5" r="1.8" stroke="currentColor" stroke-width="1.6" />
          <path d="M12 19.3V21.5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" />
        </svg>
      );
    case 'fajr-hero':
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M4 17H20" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" />
          <path d="M7.5 17C7.5 14.5 9.5 12.5 12 12.5C14.5 12.5 16.5 14.5 16.5 17" stroke="currentColor" stroke-width="1.8" />
          <path d="M12 6V9M6.5 9.5L8.2 11.2M17.5 9.5L15.8 11.2" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" />
        </svg>
      );
    case 'kind-heart':
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M12 19.5C12 19.5 4.5 14.8 4.5 9.4C4.5 7 6.3 5.2 8.6 5.2C10 5.2 11.3 5.9 12 7C12.7 5.9 14 5.2 15.4 5.2C17.7 5.2 19.5 7 19.5 9.4C19.5 14.8 12 19.5 12 19.5Z"
            stroke="currentColor"
            stroke-width="1.8"
            stroke-linejoin="round"
          />
        </svg>
      );
    case 'vird-keeper':
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M4.5 6.5C7 5.5 9.8 5.5 12 7C14.2 5.5 17 5.5 19.5 6.5V18C17 17 14.2 17 12 18.5C9.8 17 7 17 4.5 18V6.5Z"
            stroke="currentColor"
            stroke-width="1.8"
            stroke-linejoin="round"
          />
          <path d="M12 7V18.5" stroke="currentColor" stroke-width="1.6" />
        </svg>
      );
    case 'three-months-10':
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <rect x="4.5" y="6" width="15" height="13.5" rx="2.5" stroke="currentColor" stroke-width="1.8" />
          <path d="M8.5 4V7.5M15.5 4V7.5M4.5 10.5H19.5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" />
        </svg>
      );
    case 'recep-done':
    case 'saban-done':
    case 'ramazan-done':
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M17.2 14.5A6 6 0 0 1 9.5 6.8A6.5 6.5 0 1 0 17.2 14.5Z"
            stroke="currentColor"
            stroke-width="1.8"
            stroke-linejoin="round"
          />
          <path d="M16.5 5.5L17.2 7.2L19 7.5L17.6 8.8L18 10.5L16.5 9.6L15 10.5L15.4 8.8L14 7.5L15.8 7.2L16.5 5.5Z" stroke="currentColor" stroke-width="1.2" stroke-linejoin="round" />
        </svg>
      );
    case 'qada-keeper':
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M4.5 12A7.5 7.5 0 1 0 6.7 6.7L4.5 9" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" />
          <path d="M4.5 5.2V9H8.3" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" />
          <path d="M12 8.5V12.2L14.5 13.8" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" />
        </svg>
      );
    default:
      return <IconSpark />;
  }
}
