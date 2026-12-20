import type { LangKey, PrayerKey } from './types';

export function detectBrowserLang(): LangKey {
  if (typeof navigator === 'undefined') return 'tr';
  const raw = (navigator.language || '').toLowerCase();
  if (raw.startsWith('ar')) return 'ar';
  if (raw.startsWith('nb') || raw.startsWith('nn') || raw.startsWith('no')) return 'nb';
  return 'tr';
}

export interface Strings {
  nav: { today: string; tesbih: string; vird: string; journey: string };
  prayers: Record<PrayerKey, string>;
  settings: {
    title: string;
    language: string;
    theme: string;
    accent: string;
    typography: string;
    fontSize: string;
    prayerTimes: string;
    city: string;
    method: string;
    methodNordic: string;
    methodStandard: string;
    asrSchool: string;
    hanafi: string;
    shafi: string;
    prefs: string;
    arabic: string;
    haptics: string;
    sound: string;
  };
  today: {
    prayersTitle: string;
    habitsTitle: string;
    addHabitPlaceholder: string;
    add: string;
    rhythm: string;
    completedAll: string;
    sayac: string;
    hanafi: string;
  };
  tesbih: {
    continue: string;
    finish: string;
    doneTitle: string;
    doneDesc: string;
    restart: string;
    sayac: string;
    addCustomSayac: string;
    reset: string;
  };
  themes: {
    light: string;
    sepia: string;
    dark: string;
    pop: string;
    block: string;
    arcade: string;
    space: string;
    sakura: string;
  };
}

export const STRINGS: Record<LangKey, Strings> = {
  tr: {
    nav: { today: 'Bugün', tesbih: 'Tesbih', vird: 'Vird', journey: 'Yolculuk' },
    prayers: {
      fajr: 'Sabah',
      dhuhr: 'Öğle',
      asr: 'İkindi',
      maghrib: 'Akşam',
      isha: 'Yatsı',
    },
    settings: {
      title: 'Ayarlar',
      language: 'Dil',
      theme: 'Tema & Renk',
      accent: 'Vurgu Rengi',
      typography: 'Tipografi & Okuma',
      fontSize: 'Yazı Boyutu',
      prayerTimes: 'Namaz Vakitleri',
      city: 'Şehir (Avrupa & Türkiye)',
      method: 'Hesaplama Takvimi',
      methodNordic: 'İskandinav',
      methodStandard: 'Standart',
      asrSchool: 'İkindi Hesabı',
      hanafi: 'Hanefi',
      shafi: 'Şafii',
      prefs: 'Tercihler',
      arabic: 'ع Arapça',
      haptics: 'Titreşim',
      sound: 'Ses',
    },
    today: {
      prayersTitle: '5 Vakit Namaz',
      habitsTitle: 'İyilik & Sünnet',
      addHabitPlaceholder: 'Yeni iyilik veya sünnet...',
      add: 'Ekle',
      rhythm: 'Günün Ritmi',
      completedAll: 'Bugünün 5 vakti tamamlandı',
      sayac: 'Sayaç',
      hanafi: 'Hanefi',
    },
    tesbih: {
      continue: 'Devam Et',
      finish: 'Tesbihatı Tamamla',
      doneTitle: 'Tesbihat Tamamlandı',
      doneDesc: 'Allah kabul etsin. İstersen baştan başlayabilir veya başka bir vakit seçebilirsin.',
      restart: 'Baştan Başla',
      sayac: 'Sayaç',
      addCustomSayac: 'Özel Sayaç Ekle',
      reset: 'Sıfırla',
    },
    themes: {
      light: 'Açık',
      sepia: 'Sepya',
      dark: 'Koyu',
      pop: 'Pembe Pop',
      block: 'Blok',
      arcade: 'Oyun',
      space: 'Uzay',
      sakura: 'Sakura',
    },
  },
  nb: {
    nav: { today: 'I dag', tesbih: 'Tasbih', vird: 'Wird', journey: 'Reise' },
    prayers: {
      fajr: 'Fajr',
      dhuhr: 'Dhuhr',
      asr: 'Asr',
      maghrib: 'Maghrib',
      isha: 'Isha',
    },
    settings: {
      title: 'Innstillinger',
      language: 'Språk',
      theme: 'Tema og farger',
      accent: 'Aksentfarge',
      typography: 'Typografi',
      fontSize: 'Skriftstørrelse',
      prayerTimes: 'Bønnetider',
      city: 'By (Europa og Tyrkia)',
      method: 'Beregningsmetode',
      methodNordic: 'Skandinavisk',
      methodStandard: 'Standard',
      asrSchool: 'Asr-metode',
      hanafi: 'Hanafi',
      shafi: 'Shafi',
      prefs: 'Preferanser',
      arabic: 'ع Arabisk',
      haptics: 'Vibrasjon',
      sound: 'Lyd',
    },
    today: {
      prayersTitle: '5 daglige bønner',
      habitsTitle: 'Gode vaner',
      addHabitPlaceholder: 'Legg til en god vane...',
      add: 'Legg til',
      rhythm: 'Dagens rytme',
      completedAll: 'Alle 5 bønner er fullført',
      sayac: 'Teller',
      hanafi: 'Hanafi',
    },
    tesbih: {
      continue: 'Neste',
      finish: 'Fullfør',
      doneTitle: 'Tasbih fullført',
      doneDesc: 'Måtte Allah godta den. Du kan starte på nytt eller velge en annen tid.',
      restart: 'Start på nytt',
      sayac: 'Teller',
      addCustomSayac: 'Ny teller',
      reset: 'Nullstill',
    },
    themes: {
      light: 'Lys',
      sepia: 'Sepia',
      dark: 'Mørk',
      pop: 'Rosa Pop',
      block: 'Blokk',
      arcade: 'Spill',
      space: 'Verdensrom',
      sakura: 'Sakura',
    },
  },
  ar: {
    nav: { today: 'اليوم', tesbih: 'التسبيح', vird: 'الورد', journey: 'رحلتي' },
    prayers: {
      fajr: 'الفجر',
      dhuhr: 'الظهر',
      asr: 'العصر',
      maghrib: 'المغرب',
      isha: 'العشاء',
    },
    settings: {
      title: 'الإعدادات',
      language: 'اللغة',
      theme: 'المظهر والألوان',
      accent: 'لون التمييز',
      typography: 'الخط والقراءة',
      fontSize: 'حجم الخط',
      prayerTimes: 'مواقيت الصلاة',
      city: 'المدينة (أوروبا وتركيا)',
      method: 'طريقة الحساب',
      methodNordic: 'إسكندنافي',
      methodStandard: 'قياسي',
      asrSchool: 'حساب العصر',
      hanafi: 'حنفي',
      shafi: 'شافعي',
      prefs: 'التفضيلات',
      arabic: 'ع عربي',
      haptics: 'الاهتزاز',
      sound: 'الصوت',
    },
    today: {
      prayersTitle: 'الصلوات الخمس',
      habitsTitle: 'الأعمال الصالحة',
      addHabitPlaceholder: 'أضف عملاً صالحاً...',
      add: 'إضافة',
      rhythm: 'إيقاع اليوم',
      completedAll: 'تمت الصلوات الخمس اليوم',
      sayac: 'العدّاد',
      hanafi: 'حنفي',
    },
    tesbih: {
      continue: 'التالي',
      finish: 'إنهاء',
      doneTitle: 'تم التسبيح',
      doneDesc: 'تقبل الله منكم. يمكنك البدء من جديد أو اختيار صلاة أخرى.',
      restart: 'البدء من جديد',
      sayac: 'العدّاد',
      addCustomSayac: 'إضافة عدّاد خاص',
      reset: 'إعادة',
    },
    themes: {
      light: 'فاتح',
      sepia: 'دافئ',
      dark: 'داكن',
      pop: 'وردي بوب',
      block: 'مكعبات',
      arcade: 'ألعاب',
      space: 'فضاء',
      sakura: 'ساكورا',
    },
  },
};
