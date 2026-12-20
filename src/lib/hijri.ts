import type { LangKey } from './types';

export interface HijriInfo {
  day: number;
  month: number; // 1..12 (7=Receb, 8=Şaban, 9=Ramazan)
  year: number;
  isThreeMonths: boolean;
  isRamadan: boolean;
}

const HIJRI_MONTHS: Record<LangKey, string[]> = {
  tr: [
    'Muharrem',
    'Safer',
    'Rebiülevvel',
    'Rebiülahir',
    'Cemaziyelevvel',
    'Cemaziyelahir',
    'Receb',
    'Şaban',
    'Ramazan',
    'Şevval',
    'Zilkade',
    'Zilhicce',
  ],
  nb: [
    'Muharram',
    'Safar',
    'Rabi al-awwal',
    'Rabi al-thani',
    'Jumada al-awwal',
    'Jumada al-thani',
    'Rajab',
    'Shaban',
    'Ramadan',
    'Shawwal',
    'Dhu al-Qadah',
    'Dhu al-Hijjah',
  ],
  ar: [
    'محرم',
    'صفر',
    'ربيع الأول',
    'ربيع الآخر',
    'جمادى الأولى',
    'جمادى الآخرة',
    'رجب',
    'شعبان',
    'رمضان',
    'شوال',
    'ذو القعدة',
    'ذو الحجة',
  ],
};

export const HIJRI_OFFSETS = [-1, 0, 1] as const;

export function clampHijriOffset(value: unknown): -1 | 0 | 1 {
  const n = typeof value === 'number' && Number.isFinite(value) ? Math.round(value) : 0;
  return (n < 0 ? -1 : n > 0 ? 1 : 0) as -1 | 0 | 1;
}

export function getHijriDate(date: Date = new Date(), offsetDays: number = 0): HijriInfo {
  const adjusted = new Date(date);
  const safeOffset = clampHijriOffset(offsetDays);
  if (safeOffset !== 0) {
    adjusted.setDate(adjusted.getDate() + safeOffset);
  }
  const parts = new Intl.DateTimeFormat('en-u-ca-islamic-umalqura', {
    day: 'numeric',
    month: 'numeric',
    year: 'numeric',
  }).formatToParts(adjusted);

  const day = Number(parts.find((p) => p.type === 'day')?.value ?? 1);
  const month = Number(parts.find((p) => p.type === 'month')?.value ?? 1);
  const year = Number(parts.find((p) => p.type === 'year')?.value ?? 1448);

  return {
    day,
    month,
    year,
    isThreeMonths: month === 7 || month === 8 || month === 9,
    isRamadan: month === 9,
  };
}

export function formatHijriDate(info: HijriInfo, lang: LangKey = 'tr'): string {
  const monthName = HIJRI_MONTHS[lang][Math.max(0, Math.min(11, info.month - 1))] ?? '';
  return `${info.day} ${monthName} ${info.year}`;
}
