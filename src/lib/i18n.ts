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
    gamification: string;
    searchCity: string;
    dangerTitle: string;
    dangerDesc: string;
    dangerBtn: string;
    dangerWarn: string;
    dangerConfirm: string;
    dangerCancel: string;
    fonts: { sans: string; display: string; serif: string };
    scales: { sm: string; md: string; lg: string };
    accents: { fjord: string; sage: string; indigo: string; amber: string; rose: string };
  };
  today: {
    prayersTitle: string;
    habitsTitle: string;
    addHabitPlaceholder: string;
    add: string;
    rhythm: string;
    level: string;
    completedAll: string;
    sayac: string;
    hanafi: string;
    dailyQuestBadge: string;
    dailyQuestRamadanBadge: string;
    dailyQuestIstighfar: string;
    dailyQuestTevhid: string;
    dailyQuestIhlas: string;
    dailyQuestAf: string;
    dailyQuestAfText: string;
    qadaBtn: string;
    qadaTitle: string;
    witr: string;
    qadaAddDays: string;
    chartLink: string;
    meaningToggle: string;
    monthsThree: { recep: string; saban: string; ramazan: string };
    threeMonthsTab: string;
    daySuffix: string;
  };
  journey: {
    eyebrow: string;
    xpLeft: string;
    streak: string;
    totalTesbih: string;
    badgesOpen: string;
    weeklyQuests: string;
    everyMonday: string;
    last12Weeks: string;
    heatmap: string;
    badgesTitle: string;
    backupTitle: string;
    backupDesc: string;
    exportJson: string;
    importJson: string;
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
    ocean: string;
    matcha: string;
    sunset: string;
    retro: string;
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
      gamification: 'Seviye & SP',
      searchCity: 'Şehir veya ülke ara...',
      dangerTitle: 'Verileri ve Önbelleği Temizle',
      dangerDesc: 'Tüm namaz kayıtların, SP, rozetler, tercihler ve cihaz önbelleği kalıcı olarak silinir.',
      dangerBtn: 'Her Şeyi Sil',
      dangerWarn: 'Bu işlem geri alınamaz. Devam etmek için işlemin sonucunu yaz:',
      dangerConfirm: 'Kalıcı Olarak Sil',
      dangerCancel: 'Vazgeç',
      fonts: { sans: 'Modern', display: 'Yuvarlak', serif: 'Kitap' },
      scales: { sm: 'Küçük', md: 'Normal', lg: 'Büyük' },
      accents: { fjord: 'Fiyort', sage: 'Adaçayı', indigo: 'Gece', amber: 'Amber', rose: 'Gül' },
    },
    today: {
      prayersTitle: '5 Vakit Namaz',
      habitsTitle: 'İyilik & Sünnet',
      addHabitPlaceholder: 'Yeni iyilik veya sünnet...',
      add: 'Ekle',
      rhythm: 'Günün Ritmi',
      level: 'Seviye',
      completedAll: 'Bugünün 5 vakti tamamlandı',
      sayac: 'Sayaç',
      hanafi: 'Hanefi',
      dailyQuestBadge: 'Üç Aylar',
      dailyQuestRamadanBadge: 'Ramazan',
      dailyQuestIstighfar: 'Estağfirullah',
      dailyQuestTevhid: 'Lâ ilâhe illallah',
      dailyQuestIhlas: 'İhlas',
      dailyQuestAf: 'Af Duası',
      dailyQuestAfText: 'Allâhümme inneke afüvvün kerîmün tuhibbul-afve fa’fu annî.',
      qadaBtn: 'Kaza',
      qadaTitle: 'Kaza Çetelesi',
      witr: 'Vitir',
      qadaAddDays: 'Toplu ekle:',
      chartLink: 'Çizelge',
      meaningToggle: 'Anlamı',
      monthsThree: { recep: 'Recep', saban: 'Şaban', ramazan: 'Ramazan' },
      threeMonthsTab: 'Üç Aylar',
      daySuffix: '. Gün',
    },
    journey: {
      eyebrow: 'Yolculuk',
      xpLeft: 'SP kaldı',
      streak: 'günlük seri',
      totalTesbih: 'toplam tesbih',
      badgesOpen: 'rozet açık',
      weeklyQuests: 'Haftalık Görevler',
      everyMonday: 'Her Pazartesi',
      last12Weeks: 'Son 12 Hafta',
      heatmap: 'Isı Haritası',
      badgesTitle: 'Rozet Vitrini',
      backupTitle: 'Defter Yedeği',
      backupDesc: 'Verilerin yalnızca bu cihazda saklanır. İstediğin zaman JSON olarak indirip başka cihaza aktarabilirsin.',
      exportJson: 'Yedeği indir (JSON)',
      importJson: 'Yedekten geri yükle',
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
      ocean: 'Okyanus',
      matcha: 'Matcha',
      sunset: 'Gün Batımı',
      retro: 'Retro',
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
      gamification: 'Nivå & SP',
      searchCity: 'Søk etter by eller land...',
      dangerTitle: 'Slett alle data og hurtigbuffer',
      dangerDesc: 'Alle bønner, SP, merker, innstillinger og lokal hurtigbuffer slettes permanent.',
      dangerBtn: 'Slett alt',
      dangerWarn: 'Denne handlingen kan ikke angres. Skriv svaret for å bekrefte:',
      dangerConfirm: 'Slett permanent',
      dangerCancel: 'Avbryt',
      fonts: { sans: 'Moderne', display: 'Rund', serif: 'Bok' },
      scales: { sm: 'Liten', md: 'Normal', lg: 'Stor' },
      accents: { fjord: 'Fjord', sage: 'Salvie', indigo: 'Natt', amber: 'Rav', rose: 'Rose' },
    },
    today: {
      prayersTitle: '5 daglige bønner',
      habitsTitle: 'Gode vaner',
      addHabitPlaceholder: 'Legg til en god vane...',
      add: 'Legg til',
      rhythm: 'Dagens rytme',
      level: 'Nivå',
      completedAll: 'Alle 5 bønner er fullført',
      sayac: 'Teller',
      hanafi: 'Hanafi',
      dailyQuestBadge: 'Tre måneder',
      dailyQuestRamadanBadge: 'Ramadan',
      dailyQuestIstighfar: 'Astaghfirullah',
      dailyQuestTevhid: 'La ilaha illallah',
      dailyQuestIhlas: 'Ikhlas',
      dailyQuestAf: 'Tilgivelse',
      dailyQuestAfText: 'Allahumme inneke afuvvun kerimun tuhibbul-afve fa’fu anni.',
      qadaBtn: 'Qada',
      qadaTitle: 'Qada-oversikt',
      witr: 'Witr',
      qadaAddDays: 'Legg til:',
      chartLink: 'Oversikt',
      meaningToggle: 'Betydning',
      monthsThree: { recep: 'Rajab', saban: 'Shaban', ramazan: 'Ramadan' },
      threeMonthsTab: 'Tre måneder',
      daySuffix: '. dag',
    },
    journey: {
      eyebrow: 'Reise',
      xpLeft: 'SP igjen',
      streak: 'dagers rekke',
      totalTesbih: 'totalt tasbih',
      badgesOpen: 'merker låst opp',
      weeklyQuests: 'Ukentlige mål',
      everyMonday: 'Hver mandag',
      last12Weeks: 'Siste 12 uker',
      heatmap: 'Aktivitet',
      badgesTitle: 'Merker',
      backupTitle: 'Sikkerhetskopi',
      backupDesc: 'Dataene dine lagres kun på denne enheten. Du kan når som helst eksportere eller gjenopprette en JSON-fil.',
      exportJson: 'Last ned (JSON)',
      importJson: 'Gjenopprett',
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
      ocean: 'Hav',
      matcha: 'Matcha',
      sunset: 'Solnedgang',
      retro: 'Retro',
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
      gamification: 'المستوى والنقاط',
      searchCity: 'ابحث عن مدينة أو دولة...',
      dangerTitle: 'مسح جميع البيانات والذاكرة المؤقتة',
      dangerDesc: 'سيتم حذف جميع الصلوات والنقاط والأوسمة والإعدادات والذاكرة المؤقتة نهائياً.',
      dangerBtn: 'مسح كل شيء',
      dangerWarn: 'لا يمكن التراجع عن هذا الإجراء. اكتب النتيجة للتأكيد:',
      dangerConfirm: 'حذف نهائي',
      dangerCancel: 'إلغاء',
      fonts: { sans: 'عصري', display: 'مستدير', serif: 'كتاب' },
      scales: { sm: 'صغير', md: 'عادي', lg: 'كبير' },
      accents: { fjord: 'أزرق', sage: 'مريمية', indigo: 'ليلي', amber: 'كهرمان', rose: 'وردي' },
    },
    today: {
      prayersTitle: 'الصلوات الخمس',
      habitsTitle: 'الأعمال الصالحة',
      addHabitPlaceholder: 'أضف عملاً صالحاً...',
      add: 'إضافة',
      rhythm: 'إيقاع اليوم',
      level: 'المستوى',
      completedAll: 'تمت الصلوات الخمس اليوم',
      sayac: 'العدّاد',
      hanafi: 'حنفي',
      dailyQuestBadge: 'الأشهر الثلاثة',
      dailyQuestRamadanBadge: 'رمضان',
      dailyQuestIstighfar: 'استغفار',
      dailyQuestTevhid: 'لا إله إلا الله',
      dailyQuestIhlas: 'الإخلاص',
      dailyQuestAf: 'دعاء العفو',
      dailyQuestAfText: 'اللَّهُمَّ إِنَّكَ عَفُوٌّ كَرِيمٌ تُحِبُّ الْعَفْوَ فَاعْفُ عَنِّي',
      qadaBtn: 'القضاء',
      qadaTitle: 'سجل القضاء',
      witr: 'الوتر',
      qadaAddDays: 'إضافة أيام:',
      chartLink: 'الجدول',
      meaningToggle: 'المعنى',
      monthsThree: { recep: 'رجب', saban: 'شعبان', ramazan: 'رمضان' },
      threeMonthsTab: 'الأشهر الثلاثة',
      daySuffix: ' يوم',
    },
    journey: {
      eyebrow: 'رحلتي',
      xpLeft: 'SP متبقية',
      streak: 'أيام متتالية',
      totalTesbih: 'إجمالي التسبيح',
      badgesOpen: 'أوسمة مفتوحة',
      weeklyQuests: 'المهام الأسبوعية',
      everyMonday: 'كل يوم إثنين',
      last12Weeks: 'آخر ١٢ أسبوعاً',
      heatmap: 'النشاط',
      badgesTitle: 'الأوسمة',
      backupTitle: 'النسخ الاحتياطي',
      backupDesc: 'تُحفظ بياناتك على هذا الجهاز فقط. يمكنك تنزيل نسخة JSON أو استعادتها في أي وقت.',
      exportJson: 'تنزيل (JSON)',
      importJson: 'استعادة',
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
      ocean: 'محيط',
      matcha: 'ماتشا',
      sunset: 'غروب',
      retro: 'ريترو',
    },
  },
};
