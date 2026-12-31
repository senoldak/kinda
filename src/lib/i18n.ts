import type { BadgeId, LangKey, PrayerKey, ThemeMode, WeeklyQuestId } from './types';

export function detectBrowserLang(): LangKey {
  if (typeof navigator === 'undefined') return 'tr';
  const raw = (navigator.language || '').toLowerCase();
  if (raw.startsWith('ar')) return 'ar';
  if (raw.startsWith('nb') || raw.startsWith('nn') || raw.startsWith('no')) return 'nb';
  return 'tr';
}

export function getLocale(lang: LangKey): string {
  if (lang === 'nb') return 'nb-NO';
  if (lang === 'ar') return 'ar-SA';
  return 'tr-TR';
}

export interface Strings {
  meta: { title: string; description: string };
  nav: { today: string; tesbih: string; vird: string; journey: string };
  prayers: Record<PrayerKey, string>;
  settings: {
    title: string;
    language: string;
    theme: string;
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
    hijriTitle: string;
    hijriOffsetLabel: string;
    hijriOffsetMinus: string;
    hijriOffsetNone: string;
    hijriOffsetPlus: string;
    hijriHint: string;
    highLatRule: string;
    highLatSeventh: string;
    highLatMiddle: string;
    highLatAngle: string;
    timeOffsets: string;
    timeOffsetsHint: string;
    resetOffsets: string;
    fonts: { sans: string; display: string; serif: string };
    scales: { sm: string; md: string; lg: string };
  };
  today: {
    prayersTitle: string;
    windowEnds: string;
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
    qadaBulkRemove: string;
    qadaBulkHint: string;
    qadaHistoryTitle: string;
    qadaHistoryEmpty: string;
    chartLink: string;
    meaningToggle: string;
    monthsThree: { recep: string; saban: string; ramazan: string };
    threeMonthsTab: string;
    daySuffix: string;
    pendingQadaTitle: string;
    pendingQadaDesc: string;
    pendingQadaAdd: string;
    pendingQadaOpen: string;
  };
  ramadan: {
    title: string;
    sahur: string;
    imsak: string;
    iftar: string;
    countdownIftar: string;
    countdownSahur: string;
    countdownNextSahur: string;
    terawih: string;
    terawihCount: string;
    kadirTitle: string;
    kadirDesc: string;
    kadirDua: string;
  };
  hatim: {
    title: string;
    pageLabel: string;
    juzLabel: string;
    etaLabel: string;
    etaDays: string;
    completedBadge: string;
    completeTitle: string;
    startNew: string;
    juzGridLabel: string;
    juzAria: string;
  };
  dayDetail: {
    title: string;
    editHint: string;
    restDay: string;
    restDayActive: string;
    restDayHint: string;
    questsTitle: string;
    tesbihatTitle: string;
    missedTitle: string;
    missedDesc: string;
    missedAdd: string;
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
    calendarTitle: string;
    calendarHint: string;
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
  ui: {
    homeLabel: string;
    mainMenu: string;
    bottomMenu: string;
    dailyStreak: string;
    levelSp: string;
    qibla: string;
    openCounter: string;
    quickCounter: string;
    back: string;
    close: string;
    tesbihSelect: string;
    incrementCounter: string;
    hapticRegion: string;
    hapticAsk: string;
    hapticAllow: string;
    hapticDeny: string;
    tesbihatTimes: string;
    toggleArabic: string;
    prevStep: string;
    nextStep: string;
    restart: string;
    incrementStep: string;
    zikirPlaceholder: string;
    targetCount: string;
    daySummary: string;
    qadaPrayed: string;
    qadaAdd: string;
    virdPlaceholder: string;
    decrease: string;
    remove: string;
    toastHabitAdded: string;
    toastTesbihReset: string;
    toastZikirAdded: string;
    toastVirdAdded: string;
    toastBackup: string;
    backupFilePrefix: string;
    range12w: string;
    range6m: string;
    range1y: string;
    dayWord: string;
    qadaDone: string;
    qadaLeft: string;
    confirmDelete: string;
    minutesShort: string;
    hoursShort: string;
    prevMonth: string;
    nextMonth: string;
    prevYear: string;
    nextYear: string;
    todayLabel: string;
    toastQadaAdded: string;
    loading: string;
    searchAsmaPlaceholder: string;
    virdDuasTab: string;
    virdAsmaTab: string;
    arabicShort: string;
    hatimRemoveMark: string;
    hatimCompleteJuz: string;
    journeyLastWeek: string;
    findNearestCity: string;
    geoUnsupported: string;
    geoDenied: string;
    highLatExplainSeventh: string;
    highLatExplainMiddle: string;
    highLatExplainAngle: string;
    toastImportInvalid: string;
    toastImportSuccess: string;
    updateAvailable: string;
    updateNow: string;
    storageQuotaWarning: string;
    storageRecovered: string;
    downloadBackup: string;
    dismiss: string;
    errorTitle: string;
    errorDesc: string;
    errorRetry: string;
    errorReload: string;
  };
  qibla: {
    title: string;
    cardinals: readonly [string, string, string, string];
    enable: string;
    active: string;
    aligned: string;
    denied: string;
    retry: string;
    calibrate: string;
    unsupported: string;
    desc: string;
  };
  content: {
    goals: Record<string, { title: string; unit: string }>;
    habits: Record<string, string>;
    zikirs: Record<string, string>;
    tesbih: Record<'subhanallah' | 'alhamdulillah' | 'allahuakbar', { name: string; meaning: string }>;
  };
  gamification: {
    levels: readonly string[];
    /** [title, description] */
    badges: Record<BadgeId, readonly [string, string]>;
    weeklyQuests: Record<WeeklyQuestId, string>;
  };
  themes: Record<ThemeMode, string>;
}

/** Fills `{name}` placeholders in a UI string. */
export function fmt(template: string, name: string): string {
  return template.replace('{name}', name);
}

/**
 * Shows the localized title for a built-in default item, but keeps the user's own text
 * if they renamed it (i.e. the stored title no longer matches the Turkish default).
 */
export function localizeDefault(
  lang: LangKey,
  kind: 'habits' | 'zikirs',
  id: string,
  storedTitle: string,
): string {
  const trTitle = STRINGS.tr.content[kind][id];
  if (!trTitle || trTitle !== storedTitle) return storedTitle;
  return STRINGS[lang].content[kind][id] ?? storedTitle;
}

export function localizeGoal(
  lang: LangKey,
  id: string,
  storedTitle: string,
  storedUnit: string,
): { title: string; unit: string } {
  const trGoal = STRINGS.tr.content.goals[id];
  const goal = STRINGS[lang].content.goals[id];
  if (!trGoal || !goal) return { title: storedTitle, unit: storedUnit };
  return {
    title: trGoal.title === storedTitle ? goal.title : storedTitle,
    unit: trGoal.unit === storedUnit ? goal.unit : storedUnit,
  };
}

export const STRINGS: Record<LangKey, Strings> = {
  tr: {
    meta: {
      title: 'Virdly — İbadet, Vird & Tesbihat Defteri',
      description:
        'Gençler ve çocuklar için girişsiz, dokunsal ve oyunlaştırılmış namaz, tesbihat, vird ve iyilik takip defteri.',
    },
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
      hijriTitle: 'Hicri Takvim',
      hijriOffsetLabel: 'Hicri tarih kaydırması',
      hijriOffsetMinus: '−1 Gün',
      hijriOffsetNone: 'Standart',
      hijriOffsetPlus: '+1 Gün',
      hijriHint: 'Üç Aylar ve Ramazan görevleri bu tarihe göre hesaplanır.',
      highLatRule: 'Yüksek Enlem Kuralı',
      highLatSeventh: 'Gecenin 1/7’si',
      highLatMiddle: 'Gecenin Yarısı',
      highLatAngle: 'Alacakaranlık Açısı',
      timeOffsets: 'Vakit Düzeltmeleri (dakika)',
      timeOffsetsHint: 'Her vakit için −30 ile +30 dakika arası ince ayar yapabilirsin.',
      resetOffsets: 'Düzeltmeleri sıfırla',
      fonts: { sans: 'Modern', display: 'Yuvarlak', serif: 'Kitap' },
      scales: { sm: 'Küçük', md: 'Normal', lg: 'Büyük' },
    },
    today: {
      prayersTitle: '5 Vakit Namaz',
      windowEnds: 'Çıkmasına {name}',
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
      qadaBulkRemove: 'Toplu azalt:',
      qadaBulkHint: 'Toplu işlemler beş vakit içindir; Vitir yalnızca tek tek değişir.',
      qadaHistoryTitle: 'Kaza Geçmişi',
      qadaHistoryEmpty: 'Henüz kaza kaydı yok.',
      chartLink: 'Çizelge',
      meaningToggle: 'Anlamı',
      monthsThree: { recep: 'Recep', saban: 'Şaban', ramazan: 'Ramazan' },
      threeMonthsTab: 'Üç Aylar',
      daySuffix: '. Gün',
      pendingQadaTitle: 'Kaza Önerisi',
      pendingQadaDesc: 'Dün {name} vakit işaretlenmedi. Kaza defterine eklemek ister misin?',
      pendingQadaAdd: 'Kaza defterine ekle',
      pendingQadaOpen: 'Günü aç',
    },
    ramadan: {
      title: 'Ramazan',
      sahur: 'Sahur',
      imsak: 'İmsak',
      iftar: 'İftar',
      countdownIftar: 'İftara kalan',
      countdownSahur: 'İmsaka kalan',
      countdownNextSahur: 'Yarınki imsaka kalan',
      terawih: 'Teravih namazı kıldım',
      terawihCount: 'Bu Ramazan {name} gece teravih kılındı',
      kadirTitle: 'Kadir Gecesi',
      kadirDesc:
        'Bin aydan hayırlı olan bu geceyi ibadetle, dua ve tövbeyle geçirmeye gayret et.',
      kadirDua: 'Allâhümme inneke afüvvün kerîmün tuhibbul-afve fa’fu annî.',
    },
    hatim: {
      title: 'Hatim Takibi',
      pageLabel: 'sayfa',
      juzLabel: 'Cüz',
      etaLabel: 'Tahmini bitiş',
      etaDays: '{name} gün',
      completedBadge: '{name} hatim tamamlandı',
      completeTitle: 'Hatim tamamlandı, tebrikler!',
      startNew: 'Yeni Hatim Başlat',
      juzGridLabel: '30 Cüz cetveli',
      juzAria: '{name}. cüzü işaretle',
    },
    dayDetail: {
      title: 'Gün Detayı',
      editHint: 'Bu günün kayıtlarını inceleyip düzenleyebilirsin.',
      restDay: 'Mola günü',
      restDayActive: 'Mola günü açık',
      restDayHint: 'Bu gün serini kırmaz.',
      questsTitle: 'Günlük Zikirler',
      tesbihatTitle: 'Tesbihat',
      missedTitle: 'Eksik Vakitler',
      missedDesc: '{name} vakit işaretlenmemiş.',
      missedAdd: 'Kaza defterine ekle',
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
      calendarTitle: 'Takvim / Geçmiş',
      calendarHint: 'Bir güne dokunarak o günün kayıtlarını görüntüle ve düzenle.',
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
    ui: {
      homeLabel: 'Virdly ana sayfa',
      mainMenu: 'Ana menü',
      bottomMenu: 'Alt menü',
      dailyStreak: 'Günlük seri',
      levelSp: 'Seviye ve SP',
      qibla: 'Kıble',
      openCounter: 'Hızlı Sayacı aç',
      quickCounter: 'Hızlı Sayaç',
      back: 'Geri dön',
      close: 'Kapat',
      tesbihSelect: 'Tesbih seçimi',
      incrementCounter: 'Sayacı bir artır',
      hapticRegion: 'Titreşim izni',
      hapticAsk: 'Sayaçta titreşim kullanılsın mı?',
      hapticAllow: 'İzin Ver',
      hapticDeny: 'Şimdi Değil',
      tesbihatTimes: 'Tesbihat vakitleri',
      toggleArabic: 'Arapça metni göster veya gizle',
      prevStep: 'Önceki adım',
      nextStep: 'Sonraki adım',
      restart: 'Baştan başla',
      incrementStep: '{name} sayacını bir artır',
      zikirPlaceholder: 'Örn: La havle vela kuvvete...',
      targetCount: 'Hedef sayı',
      daySummary: 'Günün özeti',
      qadaPrayed: '{name} kaza kıldım',
      qadaAdd: '{name} kaza ekle',
      virdPlaceholder: 'Yasin, Cevşen, Salavat...',
      decrease: '{name} azalt',
      remove: '{name} sil',
      toastHabitAdded: 'Yeni alışkanlık eklendi',
      toastTesbihReset: 'Tesbihat sayacı sıfırlandı',
      toastZikirAdded: 'Özel sayaç eklendi',
      toastVirdAdded: 'Yeni vird hedefi eklendi',
      toastBackup: 'Yedek indirildi',
      backupFilePrefix: 'virdly-yedek',
      range12w: '12 Hafta',
      range6m: '6 Ay',
      range1y: '1 Yıl',
      dayWord: 'gün',
      qadaDone: 'eda',
      qadaLeft: 'kalan',
      confirmDelete: 'Sil?',
      minutesShort: 'dk',
      hoursShort: 'sa',
      prevMonth: 'Önceki ay',
      nextMonth: 'Sonraki ay',
      prevYear: 'Önceki yıl',
      nextYear: 'Sonraki yıl',
      todayLabel: 'Bugün',
      toastQadaAdded: '{name} vakit kaza defterine eklendi',
      loading: 'Yükleniyor…',
      searchAsmaPlaceholder: 'İsim veya anlam ara…',
      virdDuasTab: 'Dualar',
      virdAsmaTab: 'Esmâü’l-Hüsnâ',
      arabicShort: 'Arapça',
      hatimRemoveMark: 'İşareti kaldır',
      hatimCompleteJuz: 'Cüzü tamamla',
      journeyLastWeek: 'Geçen hafta: {name}',
      findNearestCity: 'Konumdan bul',
      geoUnsupported: 'Konum desteklenmiyor.',
      geoDenied: 'Konum izni verilmedi.',
      highLatExplainSeventh:
        'Gece 7 eşit parçaya bölünür; yatsı ilk 1/7’de, imsak son 1/7’de hesaplanır (Norveç/IRN standardı).',
      highLatExplainMiddle:
        'Yatsı ve imsak, güneşin batışı ile doğuşu arasındaki gecenin tam ortasına göre sınırlanır.',
      highLatExplainAngle:
        'Gece süresi, seçili hesaplama yönteminin açı oranına (ör. 18°/60) göre paylaştırılır.',
      toastImportInvalid: 'Geçersiz veya bozuk yedek dosyası',
      toastImportSuccess: 'Yedek başarıyla yüklendi',
      updateAvailable: 'Yeni sürüm hazır',
      updateNow: 'Güncelle',
      storageQuotaWarning: 'Cihaz depolama alanı doldu; son değişiklikler kaydedilemedi.',
      storageRecovered: 'Kayıtlı verinin bir bölümü okunamadı. Okunabilen kısım açıldı, özgün kopya saklandı.',
      downloadBackup: 'Yedek İndir',
      dismiss: 'Kapat',
      errorTitle: 'Beklenmeyen bir hata oluştu',
      errorDesc: 'Verilerin güvende. Aşağıdan tekrar deneyebilir veya yedeğini indirebilirsin.',
      errorRetry: 'Tekrar Dene',
      errorReload: 'Sayfayı Yenile',
    },
    qibla: {
      title: 'Kıble Pusulası',
      cardinals: ['K', 'D', 'G', 'B'] as const,
      enable: 'Canlı Pusulayı Aç',
      active: 'Telefonu yatay tutup döndür',
      aligned: 'Kıble yönündesin',
      denied: 'Sensör izni verilmedi. Safari ayarlarından izin verip tekrar dene.',
      retry: 'Tekrar Dene',
      calibrate: 'Hassasiyet düşükse telefonla havada 8 çizerek kalibre et.',
      unsupported: 'Cihazında canlı pusula sensörü yok. Sabit kıble açısı gösteriliyor.',
      desc: 'Kuzeyden saat yönünde kıble açısı',
    },
    content: {
      goals: {
        'quran-pages': { title: 'Kur’an-ı Kerim Okuma', unit: 'sayfa' },
        salawat: { title: 'Günlük Salavat', unit: 'adet' },
        'morning-evening': { title: 'Sabah-Akşam Duası', unit: 'vakit' },
      },
      habits: {
        parents: 'Anne-babaya yardım ettim',
        charity: 'Sadaka / paylaşım yaptım',
        'sleep-dua': 'Uyku duasını okudum',
        smile: 'Birini gülümsettim',
      },
      zikirs: {
        istighfar: 'Estağfirullah',
        tevhid: 'Lâ ilâhe illallah',
        ihlas: 'İhlas Suresi',
        'af-duasi': 'Af Duası (Ramazan)',
      },
      tesbih: {
        subhanallah: { name: 'Sübhanallah', meaning: 'Allah her türlü eksiklikten uzaktır' },
        alhamdulillah: { name: 'Elhamdülillah', meaning: 'Tüm hamd ve şükür Allah’adır' },
        allahuakbar: { name: 'Allahu Ekber', meaning: 'Allah en büyüktür' },
      },
    },
    gamification: {
      levels: [
        'İlk Adım',
        'Yolcu',
        'Gayretli',
        'Muvazıp',
        'Müdavim',
        'Sabır Ehli',
        'Tesbih Dostu',
        'Vakit Bekçisi',
        'Nur Taşıyıcı',
        'İstikamet Ustası',
      ],
      badges: {
        'first-full-day': ['Beş Vakit İstikamet', 'Bir günde 5 vakit namazın tamamını eda et'],
        'streak-7': ['Yedi Gün Sebat', 'Üst üste 7 gün defterini canlı tut'],
        'tesbih-master': ['Tesbih Sâdıkı', 'Toplamda 500 tesbih sayısına ulaş'],
        'fajr-hero': ['Seher Vakti', '5 farklı günde sabah namazını eda et'],
        'kind-heart': ['İhsan & İnfak', 'Toplam 10 iyilik veya sünnet alışkanlığı tamamla'],
        'vird-keeper': ['Vird Müdavimi', '3 farklı günde en az bir vird hedefini tamamla'],
        'three-months-daily': ['Üç Aylar Muvazebeti', 'Bir günde 100 Estağfirullah, Tevhid ve İhlası tamamla'],
        'three-months-10': ['Üç Aylar Sâliki', 'Üç Aylar çizelgesinde 10 günü tamamla'],
        'recep-done': ['Receb-i Şerîf', 'Recep ayı çizelgesini eksiksiz tamamla'],
        'saban-done': ['Şabân-ı Şerîf', 'Şaban ayı çizelgesini eksiksiz tamamla'],
        'ramazan-done': ['Ramazân-ı Şerîf', 'Ramazan ayı çizelgesini eksiksiz tamamla'],
        'qada-keeper': ['Kaza Hassasiyeti', 'En az 5 kaza namazı kılıp çeteleden düş'],
      },
      weeklyQuests: {
        'weekly-prayers': 'Bu hafta 20 vakit namaz işaretle',
        'weekly-three-months': 'Bu hafta 5 gün Üç Aylar tesbihi (100×) tamamla',
        'weekly-tesbihat': '3 gün boyunca tesbihatı tamamla',
        'weekly-habits': 'Hafta içinde 7 iyilik/sünnet görevi yap',
        'weekly-fajr-3': 'Bu hafta 3 gün sabah namazını işaretle',
        'weekly-vird-3': 'Bu hafta 3 gün bir vird hedefini tamamla',
        'weekly-qada-2': 'Bu hafta 2 kaza namazı tamamla',
        'weekly-zikir-300': 'Bu hafta toplam 300 zikir çek',
      },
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
    meta: {
      title: 'Virdly — Bønn, Wird og Tasbih-dagbok',
      description:
        'En enkel dagbok uten innlogging for bønn, tasbih, wird og gode gjerninger for ungdom og barn, med taktil og spillifisert oppfølging.',
    },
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
      hijriTitle: 'Hijri-kalender',
      hijriOffsetLabel: 'Hijri datojustering',
      hijriOffsetMinus: '−1 dag',
      hijriOffsetNone: 'Standard',
      hijriOffsetPlus: '+1 dag',
      hijriHint: 'Tre måneder- og Ramadan-mål beregnes ut fra denne datoen.',
      highLatRule: 'Høybredde-regel',
      highLatSeventh: '1/7 av natten',
      highLatMiddle: 'Midt på natten',
      highLatAngle: 'Skumringsvinkel',
      timeOffsets: 'Tidsjusteringer (minutter)',
      timeOffsetsHint: 'Juster hver bønn mellom −30 og +30 minutter.',
      resetOffsets: 'Nullstill justeringer',
      fonts: { sans: 'Moderne', display: 'Rund', serif: 'Bok' },
      scales: { sm: 'Liten', md: 'Normal', lg: 'Stor' },
    },
    today: {
      prayersTitle: '5 daglige bønner',
      windowEnds: 'Går ut om {name}',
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
      qadaBulkRemove: 'Fjern:',
      qadaBulkHint: 'Massehandlinger gjelder de fem bønnene; Witr endres enkeltvis.',
      qadaHistoryTitle: 'Qada-historikk',
      qadaHistoryEmpty: 'Ingen qada-registreringer ennå.',
      chartLink: 'Oversikt',
      meaningToggle: 'Betydning',
      monthsThree: { recep: 'Rajab', saban: 'Shaban', ramazan: 'Ramadan' },
      threeMonthsTab: 'Tre måneder',
      daySuffix: '. dag',
      pendingQadaTitle: 'Qada-forslag',
      pendingQadaDesc: 'I går ble {name} bønn(er) ikke markert. Vil du legge dem til qada-oversikten?',
      pendingQadaAdd: 'Legg til i qada',
      pendingQadaOpen: 'Åpne dagen',
    },
    ramadan: {
      title: 'Ramadan',
      sahur: 'Sahur',
      imsak: 'Imsak',
      iftar: 'Iftar',
      countdownIftar: 'Tid til iftar',
      countdownSahur: 'Tid til imsak',
      countdownNextSahur: 'Tid til morgendagens imsak',
      terawih: 'Jeg ba tarawih',
      terawihCount: 'Tarawih bedt {name} kvelder denne Ramadan',
      kadirTitle: 'Kadir-natten',
      kadirDesc:
        'Prøv å tilbringe denne natten, som er bedre enn tusen måneder, i bønn, dua og anger.',
      kadirDua: 'Allahumme inneke afuvvun kerimun tuhibbul-afve fa’fu anni.',
    },
    hatim: {
      title: 'Hatim-sporing',
      pageLabel: 'sider',
      juzLabel: 'Juz',
      etaLabel: 'Estimert ferdig',
      etaDays: '{name} dager',
      completedBadge: '{name} hatim fullført',
      completeTitle: 'Hatim fullført, gratulerer!',
      startNew: 'Start ny Hatim',
      juzGridLabel: '30 Juz oversikt',
      juzAria: 'Marker juz {name}',
    },
    dayDetail: {
      title: 'Daglige detaljer',
      editHint: 'Du kan se og redigere denne dagens registreringer.',
      restDay: 'Pause-dag',
      restDayActive: 'Pause-dag på',
      restDayHint: 'Denne dagen bryter ikke rekken din.',
      questsTitle: 'Daglige dhikr',
      tesbihatTitle: 'Tasbih',
      missedTitle: 'Manglende bønner',
      missedDesc: '{name} bønn(er) er ikke markert.',
      missedAdd: 'Legg til i qada',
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
      calendarTitle: 'Kalender / Historikk',
      calendarHint: 'Trykk på en dag for å se og redigere registreringene.',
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
    ui: {
      homeLabel: 'Virdly startside',
      mainMenu: 'Hovedmeny',
      bottomMenu: 'Bunnmeny',
      dailyStreak: 'Daglig rekke',
      levelSp: 'Nivå og SP',
      qibla: 'Qibla',
      openCounter: 'Åpne hurtigteller',
      quickCounter: 'Hurtigteller',
      back: 'Tilbake',
      close: 'Lukk',
      tesbihSelect: 'Velg tasbih',
      incrementCounter: 'Øk telleren med én',
      hapticRegion: 'Vibrasjonstillatelse',
      hapticAsk: 'Aktivere vibrasjon i telleren?',
      hapticAllow: 'Tillat',
      hapticDeny: 'Ikke nå',
      tesbihatTimes: 'Tasbih-tider',
      toggleArabic: 'Vis eller skjul arabisk tekst',
      prevStep: 'Forrige steg',
      nextStep: 'Neste steg',
      restart: 'Start på nytt',
      incrementStep: 'Øk telleren for {name}',
      zikirPlaceholder: 'F.eks. La hawla wa la quwwata...',
      targetCount: 'Målantall',
      daySummary: 'Dagens oversikt',
      qadaPrayed: '{name} qada fullført',
      qadaAdd: 'Legg til {name} qada',
      virdPlaceholder: 'Yasin, Jawshan, Salawat...',
      decrease: 'Reduser {name}',
      remove: 'Slett {name}',
      toastHabitAdded: 'Ny vane lagt til',
      toastTesbihReset: 'Tasbih-telleren er nullstilt',
      toastZikirAdded: 'Ny teller lagt til',
      toastVirdAdded: 'Nytt wird-mål lagt til',
      toastBackup: 'Sikkerhetskopi lastet ned',
      backupFilePrefix: 'virdly-sikkerhetskopi',
      range12w: '12 uker',
      range6m: '6 mnd',
      range1y: '1 år',
      dayWord: 'dager',
      qadaDone: 'fullført',
      qadaLeft: 'igjen',
      confirmDelete: 'Slett?',
      minutesShort: 'min',
      hoursShort: 't',
      prevMonth: 'Forrige måned',
      nextMonth: 'Neste måned',
      prevYear: 'Forrige år',
      nextYear: 'Neste år',
      todayLabel: 'I dag',
      toastQadaAdded: '{name} bønn(er) lagt til qada',
      loading: 'Laster…',
      searchAsmaPlaceholder: 'Søk i navn…',
      virdDuasTab: 'Duaer',
      virdAsmaTab: 'Asma ul-Husna',
      arabicShort: 'Arabisk',
      hatimRemoveMark: 'Fjern markering',
      hatimCompleteJuz: 'Fullfør hele juz',
      journeyLastWeek: 'Forrige: {name}',
      findNearestCity: 'Finn nærmeste by',
      geoUnsupported: 'Posisjon støttes ikke.',
      geoDenied: 'Posisjonstilgang nektet.',
      highLatExplainSeventh:
        'Natten deles i 7 deler; Isha i første 1/7 og Fajr i siste 1/7 (IRN-standard).',
      highLatExplainMiddle:
        'Isha og Fajr begrenses til midten av natten mellom solnedgang og soloppgang.',
      highLatExplainAngle:
        'Natten fordeles proporsjonalt etter valgt beregningsvinkel (f.eks. 18°/60).',
      toastImportInvalid: 'Ugyldig eller skadet sikkerhetskopi',
      toastImportSuccess: 'Sikkerhetskopi gjenopprettet',
      updateAvailable: 'Ny versjon er klar',
      updateNow: 'Oppdater',
      storageQuotaWarning: 'Lagringsplassen er full; siste endringer kunne ikke lagres.',
      storageRecovered: 'Noe av de lagrede dataene kunne ikke leses. Resten er åpnet, og originalen er tatt vare på.',
      downloadBackup: 'Last ned kopi',
      dismiss: 'Lukk',
      errorTitle: 'Noe gikk galt',
      errorDesc: 'Dataene dine er trygge. Du kan prøve igjen eller laste ned en sikkerhetskopi.',
      errorRetry: 'Prøv igjen',
      errorReload: 'Last inn på nytt',
    },
    qibla: {
      title: 'Qibla-kompass',
      cardinals: ['N', 'Ø', 'S', 'V'] as const,
      enable: 'Aktiver live kompass',
      active: 'Hold telefonen flatt og roter',
      aligned: 'Du peker mot Qibla',
      denied: 'Tilgang nektet. Aktiver i nettleserinnstillinger og prøv igjen.',
      retry: 'Prøv igjen',
      calibrate: 'Tegn et 8-tall i luften med telefonen for å kalibrere.',
      unsupported: 'Ingen kompassensor funnet. Viser fast vinkel.',
      desc: 'Grader med klokken fra nord',
    },
    content: {
      goals: {
        'quran-pages': { title: 'Lese Koranen', unit: 'sider' },
        salawat: { title: 'Daglig salawat', unit: 'stk' },
        'morning-evening': { title: 'Morgen- og kveldsdua', unit: 'ganger' },
      },
      habits: {
        parents: 'Hjalp foreldrene mine',
        charity: 'Ga sadaqa / delte med andre',
        'sleep-dua': 'Leste søvndua',
        smile: 'Fikk noen til å smile',
      },
      zikirs: {
        istighfar: 'Astaghfirullah',
        tevhid: 'La ilaha illallah',
        ihlas: 'Surat al-Ikhlas',
        'af-duasi': 'Tilgivelsesdua (Ramadan)',
      },
      tesbih: {
        subhanallah: { name: 'Subhanallah', meaning: 'Allah er fri for enhver mangel' },
        alhamdulillah: { name: 'Alhamdulillah', meaning: 'All lovprisning og takk tilhører Allah' },
        allahuakbar: { name: 'Allahu Akbar', meaning: 'Allah er den største' },
      },
    },
    gamification: {
      levels: [
        'Første Steg',
        'Vandrer',
        'Ivrig',
        'Trofast',
        'Standhaftig',
        'Tålmodig',
        'Tasbih-venn',
        'Tidsvokter',
        'Lysbærer',
        'Mester i Kurs',
      ],
      badges: {
        'first-full-day': ['Fem daglige bønner', 'Fullfør alle 5 bønner på én dag'],
        'streak-7': ['Sju dagers rekke', 'Hold dagboken aktiv 7 dager på rad'],
        'tesbih-master': ['Tasbih-mester', 'Nå 500 totale tasbih'],
        'fajr-hero': ['Morgengry', 'Fullfør Fajr på 5 ulike dager'],
        'kind-heart': ['Gode gjerninger', 'Fullfør 10 gode vaner totalt'],
        'vird-keeper': ['Wird-holder', 'Fullfør minst ett wird-mål på 3 dager'],
        'three-months-daily': ['Tre måneders daglig mål', 'Fullfør 100 Astaghfirullah, Tawhid og Ikhlas'],
        'three-months-10': ['10 dager i tre måneder', 'Fullfør 10 dager i tre måneders oversikten'],
        'recep-done': ['Rajab fullført', 'Fullfør hele Rajab-oversikten'],
        'saban-done': ['Shaban fullført', 'Fullfør hele Shaban-oversikten'],
        'ramazan-done': ['Ramadan fullført', 'Fullfør hele Ramadan-oversikten'],
        'qada-keeper': ['Qada-fokus', 'Fullfør minst 5 qada-bønner'],
      },
      weeklyQuests: {
        'weekly-prayers': 'Merk av 20 bønner denne uken',
        'weekly-three-months': 'Fullfør tre måneders dhikr (100×) 5 dager denne uken',
        'weekly-tesbihat': 'Fullfør tasbih 3 dager denne uken',
        'weekly-habits': 'Fullfør 7 gode vaner denne uken',
        'weekly-fajr-3': 'Be Fajr 3 dager denne uken',
        'weekly-vird-3': 'Fullfør et wird-mål 3 dager denne uken',
        'weekly-qada-2': 'Fullfør 2 qada-bønner denne uken',
        'weekly-zikir-300': 'Nå 300 dhikr denne uken',
      },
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
    meta: {
      title: 'Virdly — دفتر الصلاة والورد والتسبيح',
      description:
        'دفتر بسيط بلا تسجيل دخول لمتابعة الصلاة والتسبيح والورد والأعمال الصالحة للشباب والأطفال، بتجربة تفاعلية ومحفّزة باللعب.',
    },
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
      hijriTitle: 'التقويم الهجري',
      hijriOffsetLabel: 'إزاحة التاريخ الهجري',
      hijriOffsetMinus: '−١ يوم',
      hijriOffsetNone: 'افتراضي',
      hijriOffsetPlus: '+١ يوم',
      hijriHint: 'تُحسب مهام الأشهر الثلاثة ورمضان وفق هذا التاريخ.',
      highLatRule: 'قاعدة خطوط العرض العالية',
      highLatSeventh: 'سُبع الليل',
      highLatMiddle: 'منتصف الليل',
      highLatAngle: 'زاوية الشفق',
      timeOffsets: 'تعديل المواقيت (دقائق)',
      timeOffsetsHint: 'عدّل كل صلاة بين −٣٠ و +٣٠ دقيقة.',
      resetOffsets: 'إعادة ضبط التعديلات',
      fonts: { sans: 'عصري', display: 'مستدير', serif: 'كتاب' },
      scales: { sm: 'صغير', md: 'عادي', lg: 'كبير' },
    },
    today: {
      prayersTitle: 'الصلوات الخمس',
      windowEnds: 'ينتهي بعد {name}',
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
      qadaBulkRemove: 'إنقاص:',
      qadaBulkHint: 'العمليات الجماعية للصلوات الخمس فقط؛ الوتر يُعدّل يدوياً.',
      qadaHistoryTitle: 'سجل القضاء',
      qadaHistoryEmpty: 'لا توجد سجلات قضاء بعد.',
      chartLink: 'الجدول',
      meaningToggle: 'المعنى',
      monthsThree: { recep: 'رجب', saban: 'شعبان', ramazan: 'رمضان' },
      threeMonthsTab: 'الأشهر الثلاثة',
      daySuffix: ' يوم',
      pendingQadaTitle: 'اقتراح قضاء',
      pendingQadaDesc: 'لم يُسجَّل {name} صلاة أمس. هل تريد إضافتها إلى سجل القضاء؟',
      pendingQadaAdd: 'أضف إلى سجل القضاء',
      pendingQadaOpen: 'افتح اليوم',
    },
    ramadan: {
      title: 'رمضان',
      sahur: 'السحور',
      imsak: 'الإمساك',
      iftar: 'الإفطار',
      countdownIftar: 'المتبقي للإفطار',
      countdownSahur: 'المتبقي للإمساك',
      countdownNextSahur: 'المتبقي لإمساك الغد',
      terawih: 'صليت التراويح',
      terawihCount: 'صليت التراويح {name} ليلة هذا الرمضان',
      kadirTitle: 'ليلة القدر',
      kadirDesc: 'اجتهد في إحياء هذه الليلة الخير من ألف شهر بالعبادة والدعاء والتوبة.',
      kadirDua: 'اللَّهُمَّ إِنَّكَ عَفُوٌّ كَرِيمٌ تُحِبُّ الْعَفْوَ فَاعْفُ عَنِّي',
    },
    hatim: {
      title: 'متابعة الختمة',
      pageLabel: 'صفحة',
      juzLabel: 'جزء',
      etaLabel: 'الإنهاء المتوقع',
      etaDays: '{name} يوم',
      completedBadge: 'أتممت {name} ختمة',
      completeTitle: 'تمت الختمة، مبارك!',
      startNew: 'ابدأ ختمة جديدة',
      juzGridLabel: 'جدول ٣٠ جزءاً',
      juzAria: 'تحديد الجزء {name}',
    },
    dayDetail: {
      title: 'تفاصيل اليوم',
      editHint: 'يمكنك عرض سجلات هذا اليوم وتعديلها.',
      restDay: 'يوم استراحة',
      restDayActive: 'يوم استراحة مفعّل',
      restDayHint: 'هذا اليوم يحفظ سلسلتك دون انقطاع.',
      questsTitle: 'الأذكار اليومية',
      tesbihatTitle: 'التسبيح',
      missedTitle: 'الصلوات الناقصة',
      missedDesc: 'لم يُسجَّل {name} صلاة.',
      missedAdd: 'أضف إلى سجل القضاء',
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
      calendarTitle: 'التقويم / السجل',
      calendarHint: 'اضغط على أي يوم لعرض سجلاته وتعديلها.',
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
    ui: {
      homeLabel: 'الصفحة الرئيسية لـ Virdly',
      mainMenu: 'القائمة الرئيسية',
      bottomMenu: 'القائمة السفلية',
      dailyStreak: 'الأيام المتتالية',
      levelSp: 'المستوى والنقاط',
      qibla: 'القبلة',
      openCounter: 'فتح العدّاد السريع',
      quickCounter: 'العدّاد السريع',
      back: 'رجوع',
      close: 'إغلاق',
      tesbihSelect: 'اختيار التسبيح',
      incrementCounter: 'زد العدّاد واحداً',
      hapticRegion: 'إذن الاهتزاز',
      hapticAsk: 'هل تريد تفعيل الاهتزاز في العدّاد؟',
      hapticAllow: 'سماح',
      hapticDeny: 'ليس الآن',
      tesbihatTimes: 'أوقات التسبيح',
      toggleArabic: 'إظهار أو إخفاء النص العربي',
      prevStep: 'الخطوة السابقة',
      nextStep: 'الخطوة التالية',
      restart: 'البدء من جديد',
      incrementStep: 'زد عدّاد {name} واحداً',
      zikirPlaceholder: 'مثال: لا حول ولا قوة...',
      targetCount: 'العدد المستهدف',
      daySummary: 'ملخص اليوم',
      qadaPrayed: 'قضيت {name}',
      qadaAdd: 'إضافة قضاء {name}',
      virdPlaceholder: 'يس، الجوشن، الصلاة على النبي...',
      decrease: 'إنقاص {name}',
      remove: 'حذف {name}',
      toastHabitAdded: 'تمت إضافة عادة جديدة',
      toastTesbihReset: 'تمت إعادة ضبط عدّاد التسبيح',
      toastZikirAdded: 'تمت إضافة عدّاد خاص',
      toastVirdAdded: 'تمت إضافة هدف ورد جديد',
      toastBackup: 'تم تنزيل النسخة الاحتياطية',
      backupFilePrefix: 'virdly-backup',
      range12w: '١٢ أسبوعاً',
      range6m: '٦ أشهر',
      range1y: 'سنة',
      dayWord: 'يوم',
      qadaDone: 'مقضية',
      qadaLeft: 'متبقية',
      confirmDelete: 'حذف؟',
      minutesShort: 'د',
      hoursShort: 'س',
      prevMonth: 'الشهر السابق',
      nextMonth: 'الشهر التالي',
      prevYear: 'السنة السابقة',
      nextYear: 'السنة التالية',
      todayLabel: 'اليوم',
      toastQadaAdded: 'تمت إضافة {name} صلاة إلى سجل القضاء',
      loading: 'جارٍ التحميل…',
      searchAsmaPlaceholder: 'ابحث…',
      virdDuasTab: 'الأدعية',
      virdAsmaTab: 'الأسماء',
      arabicShort: 'عربي',
      hatimRemoveMark: 'إلغاء الإتمام',
      hatimCompleteJuz: 'إتمام الجزء',
      journeyLastWeek: 'السابق: {name}',
      findNearestCity: 'تحديد أقرب مدينة',
      geoUnsupported: 'الموقع غير مدعوم.',
      geoDenied: 'تم رفض إذن الموقع.',
      highLatExplainSeventh:
        'يُقسم الليل إلى 7 أجزاء؛ العشاء في السُبع الأول والفجر في السُبع الأخير.',
      highLatExplainMiddle:
        'يُحسب العشاء والفجر بالاعتماد على منتصف الليل بين الغروب والشروق.',
      highLatExplainAngle:
        'تُوزّع مدة الليل بنسبة الزاوية المعتمدة في طريقة الحساب.',
      toastImportInvalid: 'ملف النسخة الاحتياطية غير صالح',
      toastImportSuccess: 'تم استيراد النسخة الاحتياطية بنجاح',
      updateAvailable: 'يتوفر إصدار جديد',
      updateNow: 'تحديث',
      storageQuotaWarning: 'مساحة التخزين ممتلئة؛ تعذّر حفظ آخر التغييرات.',
      storageRecovered: 'تعذّرت قراءة جزء من البيانات المحفوظة. فُتح الجزء المقروء، وحُفظت النسخة الأصلية.',
      downloadBackup: 'تنزيل نسخة',
      dismiss: 'إغلاق',
      errorTitle: 'حدث خطأ غير متوقع',
      errorDesc: 'بياناتك بأمان. يمكنك المحاولة مرة أخرى أو تنزيل نسخة احتياطية.',
      errorRetry: 'أعد المحاولة',
      errorReload: 'إعادة التحميل',
    },
    qibla: {
      title: 'بوصلة القبلة',
      cardinals: ['ش', 'شر', 'ج', 'غ'] as const,
      enable: 'تفعيل البوصلة المباشرة',
      active: 'أمسك الهاتف أفقياً وأدره',
      aligned: 'أنت باتجاه القبلة',
      denied: 'تم رفض الإذن. فعّله من الإعدادات ثم أعد المحاولة.',
      retry: 'أعد المحاولة',
      calibrate: 'لمعايرة البوصلة حرّك الهاتف في الهواء على شكل رقم 8.',
      unsupported: 'لا يوجد مستشعر بوصلة. يتم عرض الزاوية الثابتة.',
      desc: 'درجة باتجاه عقارب الساعة من الشمال',
    },
    content: {
      goals: {
        'quran-pages': { title: 'قراءة القرآن الكريم', unit: 'صفحات' },
        salawat: { title: 'الصلاة على النبي يومياً', unit: 'مرة' },
        'morning-evening': { title: 'أذكار الصباح والمساء', unit: 'وقت' },
      },
      habits: {
        parents: 'ساعدت والديّ',
        charity: 'تصدّقت / شاركت',
        'sleep-dua': 'قرأت دعاء النوم',
        smile: 'أدخلت السرور على أحد',
      },
      zikirs: {
        istighfar: 'أستغفر الله',
        tevhid: 'لا إله إلا الله',
        ihlas: 'سورة الإخلاص',
        'af-duasi': 'دعاء العفو (رمضان)',
      },
      tesbih: {
        subhanallah: { name: 'سبحان الله', meaning: 'تنزيه الله عن كل نقص' },
        alhamdulillah: { name: 'الحمد لله', meaning: 'الحمد والشكر كله لله' },
        allahuakbar: { name: 'الله أكبر', meaning: 'الله أعظم من كل شيء' },
      },
    },
    gamification: {
      levels: [
        'الخطوة الأولى',
        'السالك',
        'المجتهد',
        'المواظب',
        'المداوم',
        'أهل الصبر',
        'رفيق التسبيح',
        'حافظ الأوقات',
        'حامل النور',
        'أهل الاستقامة',
      ],
      badges: {
        'first-full-day': ['استقامة الصلوات الخمس', 'أدِّ جميع الصلوات الخمس في يوم واحد'],
        'streak-7': ['ثبات سبعة أيام', 'حافظ على نشاطك 7 أيام متتالية'],
        'tesbih-master': ['مداوم على التسبيح', 'الوصول إلى 500 تسبيحة إجمالاً'],
        'fajr-hero': ['وقت السحر', 'أدِّ صلاة الفجر في 5 أيام مختلفة'],
        'kind-heart': ['الإحسان والإنفاق', 'أكمل 10 أعمال صالحة أو سنن'],
        'vird-keeper': ['المداوم على الورد', 'أكمل هدف ورد واحد على الأقل في 3 أيام'],
        'three-months-daily': ['مواظبة الأشهر الثلاثة', 'أكمل 100 استغفار وتوحيد وإخلاص في يوم واحد'],
        'three-months-10': ['سالك الأشهر الثلاثة', 'أكمل 10 أيام في جدول الأشهر الثلاثة'],
        'recep-done': ['رجب الشريف', 'أكمل جدول شهر رجب بالكامل'],
        'saban-done': ['شعبان الشريف', 'أكمل جدول شهر شعبان بالكامل'],
        'ramazan-done': ['رمضان الشريف', 'أكمل جدول شهر رمضان بالكامل'],
        'qada-keeper': ['الحرص على القضاء', 'أدِّ 5 صلوات قضاء على الأقل'],
      },
      weeklyQuests: {
        'weekly-prayers': 'سجّل 20 صلاة هذا الأسبوع',
        'weekly-three-months': 'أكمل أذكار الأشهر الثلاثة (100×) 5 أيام هذا الأسبوع',
        'weekly-tesbihat': 'أكمل التسبيح 3 أيام هذا الأسبوع',
        'weekly-habits': 'أكمل 7 أعمال صالحة هذا الأسبوع',
        'weekly-fajr-3': 'أدِّ صلاة الفجر 3 أيام هذا الأسبوع',
        'weekly-vird-3': 'أكمل هدف ورد 3 أيام هذا الأسبوع',
        'weekly-qada-2': 'أدِّ صلاتَي قضاء هذا الأسبوع',
        'weekly-zikir-300': 'صل إلى 300 ذكر هذا الأسبوع',
      },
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
