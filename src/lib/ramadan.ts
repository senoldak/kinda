import { getHijriDate, type HijriInfo } from './hijri';
import type { VirdlyState } from './types';

export type RamadanPhase = 'sahur' | 'fasting' | 'after_iftar';

export interface RamadanCountdown {
  phase: RamadanPhase;
  remainingSeconds: number;
  targetTime: Date;
}

export const KADIR_DUASI_ARABIC =
  'اللَّهُمَّ إِنَّكَ عَفُوٌّ كَرِيمٌ تُحِبُّ الْعَفْوَ فَاعْفُ عَنِّي';

const MS_PER_SECOND = 1000;

function secondsUntil(target: Date, now: Date): number {
  const diff = (target.getTime() - now.getTime()) / MS_PER_SECOND;
  if (!Number.isFinite(diff)) return 0;
  return Math.max(0, Math.ceil(diff));
}

/**
 * Ramazan günü içindeki aşamayı ve bir sonraki eşiğe kalan süreyi hesaplar.
 * - sahur: imsaktan önce (sahur bitişi = imsak)
 * - fasting: imsak ile iftar (akşam) arasında
 * - after_iftar: iftar sonrası yarınki imsaka kadar
 */
export function getRamadanCountdown(
  now: Date,
  todayImsak: Date,
  todayIftar: Date,
  tomorrowImsak: Date,
): RamadanCountdown {
  if (now.getTime() < todayImsak.getTime()) {
    return {
      phase: 'sahur',
      remainingSeconds: secondsUntil(todayImsak, now),
      targetTime: todayImsak,
    };
  }
  if (now.getTime() < todayIftar.getTime()) {
    return {
      phase: 'fasting',
      remainingSeconds: secondsUntil(todayIftar, now),
      targetTime: todayIftar,
    };
  }
  return {
    phase: 'after_iftar',
    remainingSeconds: secondsUntil(tomorrowImsak, now),
    targetTime: tomorrowImsak,
  };
}

export function formatCountdown(totalSeconds: number): string {
  const safe = Math.max(
    0,
    Math.floor(Number.isFinite(totalSeconds) ? totalSeconds : 0),
  );
  const hours = Math.floor(safe / 3600);
  const minutes = Math.floor((safe % 3600) / 60);
  const seconds = safe % 60;
  return [hours, minutes, seconds]
    .map((part) => String(part).padStart(2, '0'))
    .join(':');
}

export function getFastingProgressPercent(now: Date, imsak: Date, iftar: Date): number {
  const span = iftar.getTime() - imsak.getTime();
  if (span <= 0) return 0;
  const elapsed = now.getTime() - imsak.getTime();
  return Math.max(0, Math.min(100, Math.round((elapsed / span) * 100)));
}

/** 27 Ramazan günü (Kadir Gecesi'nin kendisi). */
export function isKadirGecesi(hijri: HijriInfo): boolean {
  return hijri.isRamadan && hijri.day === 27;
}

/** 26 Ramazan günü (Kadir Gecesi'nin akşamı). */
export function isKadirGecesiEve(hijri: HijriInfo): boolean {
  return hijri.isRamadan && hijri.day === 26;
}

/**
 * Kadir Gecesi penceresi: 26 Ramazan akşamı maghrib sonrası başlar
 * ve 27 Ramazan günü boyunca devam eder.
 */
export function isKadirGecesiActive(
  hijri: HijriInfo,
  now: Date,
  todayMaghrib: Date,
): boolean {
  if (isKadirGecesi(hijri)) return true;
  return isKadirGecesiEve(hijri) && now.getTime() >= todayMaghrib.getTime();
}

/** Bu hicri yıldaki Ramazan günlerinde teravih işaretli gün sayısı. */
export function countTerawihDays(
  state: VirdlyState,
  hijriYear: number,
  offsetDays: number = 0,
): number {
  let count = 0;
  for (const [dateKey, day] of Object.entries(state.days)) {
    if (!day.terawihDone) continue;
    const [y, m, d] = dateKey.split('-').map(Number);
    if (!y || !m || !d) continue;
    const date = new Date(y, m - 1, d, 12, 0, 0);
    const hijri = getHijriDate(date, offsetDays);
    if (hijri.isRamadan && hijri.year === hijriYear) {
      count += 1;
    }
  }
  return count;
}
