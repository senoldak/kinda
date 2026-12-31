import type { HijriInfo } from './hijri';
import { STRINGS } from './i18n';
import { KADIR_DUASI_ARABIC } from './ramadan';
import { getActiveThreeMonthsSlot, getThreeMonthsPeriodPhrase } from './threeMonthsData';
import type { LangKey } from './types';

export interface DailyQuest {
  id: string;
  label: string;
  target: number;
  text?: string;
  arabic?: string;
}

/** The counter quests offered on a given Hijri day. */
export function getDailyQuests(hijri: HijriInfo, lang: LangKey): DailyQuest[] {
  const t = STRINGS[lang].today;
  const period = getActiveThreeMonthsSlot(hijri)?.period;
  return [
    ...(period
      ? [{ id: period.id, label: getThreeMonthsPeriodPhrase(period, lang), target: period.target }]
      : []),
    { id: 'istighfar', label: t.dailyQuestIstighfar, target: 100 },
    { id: 'tevhid', label: t.dailyQuestTevhid, target: 100 },
    { id: 'ihlas', label: t.dailyQuestIhlas, target: 100 },
    ...(hijri.isRamadan
      ? [
          {
            id: 'af-duasi',
            label: t.dailyQuestAf,
            target: 100,
            text: t.dailyQuestAfText,
            arabic: KADIR_DUASI_ARABIC,
          },
        ]
      : []),
  ];
}
