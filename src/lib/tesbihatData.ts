import type { PrayerKey } from './types';

export interface TesbihatStep {
  id: string;
  title: string;
  repeat?: number;
  arabic?: string;
  turkish: string;
  note?: string;
}

export const KUCUK_TESBIHAT: TesbihatStep[] = [
  {
    id: 'k-salavat',
    title: 'Salavat-ı Şerife',
    arabic: 'اللَّهُمَّ صَلِّ عَلَى سَيِّدِنَا مُحَمَّدٍ وَعَلَى آلِ سَيِّدِنَا مُحَمَّدٍ',
    turkish: 'Allâhümme salli alâ seyyidinâ Muhammedin ve alâ âli seyyidinâ Muhammed.',
    note: 'Selam verdikten sonra okunur.',
  },
  {
    id: 'k-salat-tuncina',
    title: 'Ayetel Kürsi',
    arabic:
      'اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ ۚ لَا تَأْخُذُهُ سِنَةٌ وَلَا نَوْمٌ...',
    turkish:
      'Allâhü lâ ilâhe illâ hüvel hayyül kayyûm. Lâ te’huzühû sinetün ve lâ nevm. Lehû mâ fis-semâvâti ve mâ fil-ard...',
    note: 'Bakara Suresi, 255. ayet.',
  },
  {
    id: 'k-subhanallah',
    title: 'Sübhanallah',
    repeat: 33,
    arabic: 'سُبْحَانَ اللَّهِ',
    turkish: 'Sübhânallâh',
    note: 'Allah her türlü eksiklikten uzaktır.',
  },
  {
    id: 'k-elhamdulillah',
    title: 'Elhamdülillah',
    repeat: 33,
    arabic: 'الْحَمْدُ لِلَّهِ',
    turkish: 'Elhamdülillâh',
    note: 'Tüm hamd ve şükür Allah’adır.',
  },
  {
    id: 'k-allahuekber',
    title: 'Allahu Ekber',
    repeat: 33,
    arabic: 'اللَّهُ أَكْبَرُ',
    turkish: 'Allâhü Ekber',
    note: 'Allah en büyüktür.',
  },
  {
    id: 'k-tehlil',
    title: 'Kelime-i Tevhid & Dua',
    arabic:
      'لَا إِلَٰهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ',
    turkish:
      'Lâ ilâhe illallâhü vahdehû lâ şerîke leh, lehül-mülkü ve lehül-hamdü ve hüve alâ külli şey’in kadîr.',
    note: 'Ardından eller açılarak namaz duası yapılır.',
  },
];

const COMMON_OPENING: TesbihatStep[] = [
  {
    id: 'istighfar',
    title: 'İstiğfar',
    repeat: 3,
    arabic: 'أَسْتَغْفِرُ اللَّهَ الْعَظِيمَ',
    turkish: 'Estağfirullâhel-azîm.',
  },
  {
    id: 'entesselam',
    title: 'Allâhümme Entes-Selâm',
    arabic: 'اللَّهُمَّ أَنْتَ السَّلَامُ وَمِنْكَ السَّلَامُ تَبَارَكْتَ يَا ذَا الْجَلَالِ وَالْإِكْرَامِ',
    turkish:
      'Allâhümme entes-selâmü ve minkes-selâm, tebârekte yâ zel-celâli vel-ikrâm.',
  },
  {
    id: 'salavat-tenzih',
    title: 'Sübhanallahi vel-hamdü lillahi...',
    arabic:
      'سُبْحَانَ اللَّهِ وَالْحَمْدُ لِلَّهِ وَلَا إِلَٰهَ إِلَّا اللَّهُ وَاللَّهُ أَكْبَرُ وَلَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ الْعَلِيِّ الْعَظِيمِ',
    turkish:
      'Sübhânallâhi vel-hamdü lillâhi ve lâ ilâhe illallâhü vallâhü ekber, ve lâ havle ve lâ kuvvete illâ billâhil-aliyyil-azîm.',
  },
  {
    id: 'ayetel-kursi',
    title: 'Ayetel Kürsi',
    arabic: 'اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ...',
    turkish:
      'Allâhü lâ ilâhe illâ hüvel hayyül kayyûm. Lâ te’huzühû sinetün ve lâ nevm...',
  },
  {
    id: 'tesbih-33',
    title: '33×3 Tesbihat',
    repeat: 99,
    arabic: 'سُبْحَانَ اللَّهِ · الْحَمْدُ لِلَّهِ · اللَّهُ أَكْبَرُ',
    turkish: '33 Sübhânallâh, 33 Elhamdülillâh, 33 Allâhü Ekber.',
  },
];

export const BUYUK_TESBIHAT: Record<
  PrayerKey,
  { label: string; subtitle: string; steps: TesbihatStep[] }
> = {
  fajr: {
    label: 'Sabah',
    subtitle: 'Sabah namazı büyük tesbihatı',
    steps: [
      ...COMMON_OPENING,
      {
        id: 'fajr-tehlil-10',
        title: 'Sabah Tehlili',
        repeat: 10,
        arabic:
          'لَا إِلَٰهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ يُحْيِي وَيُمِيتُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ',
        turkish:
          'Lâ ilâhe illallâhü vahdehû lâ şerîke leh, lehül-mülkü ve lehül-hamdü yuhyî ve yümît ve hüve alâ külli şey’in kadîr.',
      },
      {
        id: 'fajr-ecirna',
        title: 'Ecirnâ Duası',
        repeat: 7,
        arabic: 'اللَّهُمَّ أَجِرْنَا مِنَ النَّارِ',
        turkish: 'Allâhümme ecirnâ minen-nâr (ve sabah duaları).',
      },
      {
        id: 'fajr-ismiazam',
        title: 'İsm-i Azam & Hüvallahüllezi',
        arabic: 'هُوَ اللَّهُ الَّذِي لَا إِلَٰهَ إِلَّا هُوَ عَالِمُ الْغَيْبِ وَالشَّهَادَةِ...',
        turkish: 'Haşr Suresi son 3 ayeti (Hüvallâhüllezî...) okunur ve dua edilir.',
      },
    ],
  },
  dhuhr: {
    label: 'Öğle',
    subtitle: 'Öğle namazı büyük tesbihatı',
    steps: [
      ...COMMON_OPENING,
      {
        id: 'dhuhr-salat',
        title: 'Salat-ı Tefriciye / Salavat',
        arabic: 'اللَّهُمَّ صَلِّ عَلَى سَيِّدِنَا مُحَمَّدٍ صَلَاةً تُنْجِينَا بِهَا...',
        turkish: 'Salat-ı Tüncîna ve kısa salavatlar okunur.',
      },
      {
        id: 'dhuhr-fetih',
        title: 'Fetih Suresi Son Ayeti & İsm-i Azam',
        arabic: 'مُحَمَّدٌ رَسُولُ اللَّهِ وَالَّذِينَ مَعَهُ...',
        turkish: 'İsm-i Azam duaları, Fetih Suresi 29. ayet okunur ve dua edilir.',
      },
    ],
  },
  asr: {
    label: 'İkindi',
    subtitle: 'İkindi namazı büyük tesbihatı',
    steps: [
      ...COMMON_OPENING,
      {
        id: 'asr-nebe',
        title: 'Amme (Nebe) Suresi',
        arabic: 'عَمَّ يَتَسَاءَلُونَ ۝ عَنِ النَّبَإِ الْعَظِيمِ...',
        turkish: 'Nebe Suresi (veya son bölümü) ile İsm-i Azam okunur.',
      },
      {
        id: 'asr-dua',
        title: 'İkindi Duası',
        turkish: 'Yâ Cemîlü yâ Allâh, yâ Karîbü yâ Allâh... zikri ve dua ile tamamlanır.',
      },
    ],
  },
  maghrib: {
    label: 'Akşam',
    subtitle: 'Akşam namazı büyük tesbihatı',
    steps: [
      ...COMMON_OPENING,
      {
        id: 'maghrib-tehlil-10',
        title: 'Akşam Tehlili',
        repeat: 10,
        arabic:
          'لَا إِلَٰهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ يُحْيِي وَيُمِيتُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ',
        turkish:
          'Lâ ilâhe illallâhü vahdehû lâ şerîke leh, lehül-mülkü ve lehül-hamdü yuhyî ve yümît ve hüve alâ külli şey’in kadîr.',
      },
      {
        id: 'maghrib-ecirna',
        title: 'Ecirnâ Duası',
        repeat: 7,
        arabic: 'اللَّهُمَّ أَجِرْنَا مِنَ النَّارِ',
        turkish: 'Allâhümme ecirnâ minen-nâr.',
      },
      {
        id: 'maghrib-hasr',
        title: 'Hüvallahüllezi (Haşr Son 3 Ayet)',
        arabic: 'هُوَ اللَّهُ الَّذِي لَا إِلَٰهَ إِلَّا هُوَ...',
        turkish: 'Haşr Suresi son 3 ayeti okunur ve akşam duası yapılır.',
      },
    ],
  },
  isha: {
    label: 'Yatsı',
    subtitle: 'Yatsı namazı büyük tesbihatı',
    steps: [
      ...COMMON_OPENING,
      {
        id: 'isha-amenerrasulu',
        title: 'Amenerrasulü (Bakara 285-286)',
        arabic: 'آمَنَ الرَّسُولُ بِمَا أُنْزِلَ إِلَيْهِ مِنْ رَبِّهِ وَالْمُؤْمِنُونَ...',
        turkish:
          'Âmener-rasûlü bimâ ünzile ileyhi min rabbihî vel-mü’minûn... (Bakara Suresi son 2 ayet).',
      },
      {
        id: 'isha-dua',
        title: 'Yatsı Duası & İsm-i Azam',
        turkish: 'Gece duası ve İsm-i Azam okunarak gün huzurla kapatılır.',
      },
    ],
  },
};
