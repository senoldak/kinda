import type { PrayerKey } from './types';

export interface TesbihatStep {
  id: string;
  title: string;
  repeat: number; // 1 = tek okuma, >1 = dokunarak sayma
  arabic: string;
  turkish: string;
  meaning?: string;
}

const AYETEL_KURSI: TesbihatStep = {
  id: 'ayetel-kursi',
  title: 'Ayetel Kürsi',
  repeat: 1,
  arabic:
    'اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ ۚ لَا تَأْخُذُهُ سِنَةٌ وَلَا نَوْمٌ ۚ لَهُ مَا فِي السَّمَاوَاتِ وَمَا فِي الْأَرْضِ ۗ مَنْ ذَا الَّذِي يَشْفَعُ عِنْدَهُ إِلَّا بِإِذْنِهِ ۚ يَعْلَمُ مَا بَيْنَ أَيْدِيهِمْ وَمَا خَلْفَهُمْ ۖ وَلَا يُحِيطُونَ بِشَيْءٍ مِنْ عِلْمِهِ إِلَّا بِمَا شَاءَ ۚ وَسِعَ كُرْسِيُّهُ السَّمَاوَاتِ وَالْأَرْضَ ۖ وَلَا يَئُودُهُ حِفْظُهُمَا ۚ وَهُوَ الْعَلِيُّ الْعَظِيمُ',
  turkish:
    'Allâhü lâ ilâhe illâ hüvel hayyül kayyûm. Lâ te’huzühû sinetün ve lâ nevm. Lehû mâ fis-semâvâti ve mâ fil-ard. Men zellezî yeşfeu indehû illâ bi-iznih. Ya’lemü mâ beyne eydîhim ve mâ halfehüm ve lâ yühîtûne bi-şey’in min ilmihî illâ bi-mâ şâe. Vesia kürsiyyühüs-semâvâti vel-ard. Ve lâ yeûdühû hıfzuhümâ ve hüvel aliyyül azîm.',
  meaning: 'Bakara Suresi, 255. ayet.',
};

const SALAVAT: TesbihatStep = {
  id: 'salavat',
  title: 'Salavat-ı Şerife',
  repeat: 1,
  arabic: 'اللَّهُمَّ صَلِّ عَلَى سَيِّدِنَا مُحَمَّدٍ وَعَلَى آلِ سَيِّدِنَا مُحَمَّدٍ',
  turkish: 'Allâhümme salli alâ seyyidinâ Muhammedin ve alâ âli seyyidinâ Muhammed.',
  meaning: 'Allah’ım, Efendimiz Muhammed’e ve O’nun ailesine salât eyle.',
};

const ISTIGHFAR: TesbihatStep = {
  id: 'istighfar',
  title: 'İstiğfar',
  repeat: 3,
  arabic: 'أَسْتَغْفِرُ اللَّهَ الْعَظِيمَ',
  turkish: 'Estağfirullâhel-azîm.',
  meaning: 'Yüce Allah’tan bağışlanma dilerim.',
};

const ENTESSELAM: TesbihatStep = {
  id: 'entesselam',
  title: 'Allâhümme Entes-Selâm',
  repeat: 1,
  arabic: 'اللَّهُمَّ أَنْتَ السَّلَامُ وَمِنْكَ السَّلَامُ تَبَارَكْتَ يَا ذَا الْجَلَالِ وَالْإِكْرَامِ',
  turkish: 'Allâhümme entes-selâmü ve minkes-selâm, tebârekte yâ zel-celâli vel-ikrâm.',
  meaning: 'Allah’ım! Selâm sensin, esenlik sendendir. Ey celâl ve ikram sahibi, sen yücesin.',
};

const SUBHANALLAH_33: TesbihatStep = {
  id: 'subhanallah-33',
  title: 'Sübhanallah',
  repeat: 33,
  arabic: 'سُبْحَانَ اللَّهِ',
  turkish: 'Sübhânallâh',
  meaning: 'Allah her türlü eksiklikten uzaktır.',
};

const ELHAMDULILLAH_33: TesbihatStep = {
  id: 'elhamdulillah-33',
  title: 'Elhamdülillah',
  repeat: 33,
  arabic: 'الْحَمْدُ لِلَّهِ',
  turkish: 'Elhamdülillâh',
  meaning: 'Tüm hamd ve şükür Allah’adır.',
};

const ALLAHUEKBER_33: TesbihatStep = {
  id: 'allahuekber-33',
  title: 'Allahu Ekber',
  repeat: 33,
  arabic: 'اللَّهُ أَكْبَرُ',
  turkish: 'Allâhü Ekber',
  meaning: 'Allah en büyüktür.',
};

const TEHLIL_ONCE: TesbihatStep = {
  id: 'tehlil-once',
  title: 'Kelime-i Tevhid',
  repeat: 1,
  arabic:
    'لَا إِلَٰهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ',
  turkish:
    'Lâ ilâhe illallâhü vahdehû lâ şerîke leh, lehül-mülkü ve lehül-hamdü ve hüve alâ külli şey’in kadîr.',
  meaning: 'Allah’tan başka ilah yoktur, O tektir, ortağı yoktur. Mülk ve hamd O’nundur, O her şeye gücü yetendir.',
};

const TEHLIL_10: TesbihatStep = {
  id: 'tehlil-10',
  title: 'Sabah / Akşam Tehlili',
  repeat: 10,
  arabic:
    'لَا إِلَٰهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ يُحْيِي وَيُمِيتُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ',
  turkish:
    'Lâ ilâhe illallâhü vahdehû lâ şerîke leh, lehül-mülkü ve lehül-hamdü yuhyî ve yümît ve hüve alâ külli şey’in kadîr.',
  meaning: 'Dirilten de öldüren de O’dur; O her şeye kadirdir.',
};

const ECIRNA_7: TesbihatStep = {
  id: 'ecirna-7',
  title: 'Ecirnâ Duası',
  repeat: 7,
  arabic: 'اللَّهُمَّ أَجِرْنَا مِنَ النَّارِ',
  turkish: 'Allâhümme ecirnâ minen-nâr.',
  meaning: 'Allah’ım, bizi ateşten koru.',
};

const HUVALLAHULLEZI: TesbihatStep = {
  id: 'huvallahullezi',
  title: 'Hüvallahüllezi (Haşr 22-24)',
  repeat: 1,
  arabic:
    'هُوَ اللَّهُ الَّذِي لَا إِلَٰهَ إِلَّا هُوَ ۖ عَالِمُ الْغَيْبِ وَالشَّهَادَةِ ۖ هُوَ الرَّحْمَٰنُ الرَّحِيمُ ۝ هُوَ اللَّهُ الَّذِي لَا إِلَٰهَ إِلَّا هُوَ الْمَلِكُ الْقُدُّوسُ السَّلَامُ الْمُؤْمِنُ الْمُهَيْمِنُ الْعَزِيزُ الْجَبَّارُ الْمُتَكَبِّرُ ۚ سُبْحَانَ اللَّهِ عَمَّا يُشْرِكُونَ ۝ هُوَ اللَّهُ الْخَالِقُ الْبَارِئُ الْمُصَوِّرُ ۖ لَهُ الْأَسْمَاءُ الْحُسْنَىٰ ۚ يُسَبِّحُ لَهُ مَا فِي السَّمَاوَاتِ وَالْأَرْضِ ۖ وَهُوَ الْعَزِيزُ الْحَكِيمُ',
  turkish:
    'Hüvallâhüllezî lâ ilâhe illâ hû. Âlimül-ğaybi veş-şehâdeti hüver-rahmânür-rahîm. Hüvallâhüllezî lâ ilâhe illâ hüvel-melikül-kuddûsüs-selâmül-mü’minül-müheyminül-azîzül-cebbârül-mütekebbir. Sübhânallâhi ammâ yüşrikûn. Hüvallâhül-hâlikul-bâriül-musavviru lehül-esmâül-hüsnâ. Yüsebbihu lehû mâ fis-semâvâti vel-ard, ve hüvel-azîzül-hakîm.',
  meaning: 'Haşr Suresi son 3 ayet.',
};

const AMENERRASULU: TesbihatStep = {
  id: 'amenerrasulu',
  title: 'Amenerrasulü (Bakara 285-286)',
  repeat: 1,
  arabic:
    'آمَنَ الرَّسُولُ بِمَا أُنْزِلَ إِلَيْهِ مِنْ رَبِّهِ وَالْمُؤْمِنُونَ ۚ كُلٌّ آمَنَ بِاللَّهِ وَمَلَائِكَتِهِ وَكُتُبِهِ وَرُسُلِهِ لَا نُفَرِّقُ بَيْنَ أَحَدٍ مِنْ رُسُلِهِ ۚ وَقَالُوا سَمِعْنَا وَأَطَعْنَا ۖ غُفْرَانَكَ رَبَّنَا وَإِلَيْكَ الْمَصِيرُ ۝ لَا يُكَلِّفُ اللَّهُ نَفْسًا إِلَّا وُسْعَهَا ۚ لَهَا مَا كَسَبَتْ وَعَلَيْهَا مَا اكْتَسَبَتْ ۗ رَبَّنَا لَا تُؤَاخِذْنَا إِنْ نَسِينَا أَوْ أَخْطَأْنَا ۚ رَبَّنَا وَلَا تَحْمِلْ عَلَيْنَا إِصْرًا كَمَا حَمَلْتَهُ عَلَى الَّذِينَ مِنْ قَبْلِنَا ۚ رَبَّنَا وَلَا تُحَمِّلْنَا مَا لَا طَاقَةَ لَنَا بِهِ ۖ وَاعْفُ عَنَّا وَاغْفِرْ لَنَا وَارْحَمْنَا ۚ أَنْتَ مَوْلَانَا فَانْصُرْنَا عَلَى الْقَوْمِ الْكَافِرِينَ',
  turkish:
    'Âmener-rasûlü bimâ ünzile ileyhi min rabbihî vel-mü’minûn. Küllün âmene billâhi ve melâiketihî ve kütübihî ve rusülih. Lâ nüferriku beyne ehadin min rusülih. Ve kâlû semi’nâ ve eta’nâ ğufrâneke rabbenâ ve ileykel-masîr. Lâ yükellifullâhü nefsen illâ vüs’ahâ. Lehâ mâ kesebet ve aleyhâ mektesebet. Rabbenâ lâ tüâhıznâ in nesînâ ev ahta’nâ. Rabbenâ ve lâ tahmil aleynâ ısran kemâ hameltehû alellezîne min kablinâ. Rabbenâ ve lâ tühammilnâ mâ lâ tâkate lenâ bih. Va’fü annâ vağfir lenâ verhamnâ. Ente mevlânâ fensurnâ alel-kavmil-kâfirîn.',
  meaning: 'Bakara Suresi son 2 ayet.',
};

const DUA_STEP: TesbihatStep = {
  id: 'dua',
  title: 'Namaz Duası',
  repeat: 1,
  arabic: 'رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الْآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ',
  turkish:
    'Rabbenâ âtinâ fid-dünyâ haseneten ve fil-âhireti haseneten ve kınâ azâben-nâr. Birahmetike yâ erhamer-râhimîn. Vel-hamdü lillâhi rabbil-âlemîn.',
  meaning: 'Ellerini açıp içinden geçen güzel duaları da ekle.',
};

export const KUCUK_TESBIHAT: TesbihatStep[] = [
  SALAVAT,
  AYETEL_KURSI,
  SUBHANALLAH_33,
  ELHAMDULILLAH_33,
  ALLAHUEKBER_33,
  TEHLIL_ONCE,
  DUA_STEP,
];

const COMMON_BIG: TesbihatStep[] = [
  ISTIGHFAR,
  ENTESSELAM,
  SALAVAT,
  AYETEL_KURSI,
  SUBHANALLAH_33,
  ELHAMDULILLAH_33,
  ALLAHUEKBER_33,
  TEHLIL_ONCE,
];

export const BUYUK_TESBIHAT: Record<
  PrayerKey,
  { label: string; subtitle: string; steps: TesbihatStep[] }
> = {
  fajr: {
    label: 'Sabah',
    subtitle: 'Sabah namazı büyük tesbihatı',
    steps: [...COMMON_BIG, TEHLIL_10, ECIRNA_7, HUVALLAHULLEZI, DUA_STEP],
  },
  dhuhr: {
    label: 'Öğle',
    subtitle: 'Öğle namazı büyük tesbihatı',
    steps: [...COMMON_BIG, DUA_STEP],
  },
  asr: {
    label: 'İkindi',
    subtitle: 'İkindi namazı büyük tesbihatı',
    steps: [...COMMON_BIG, DUA_STEP],
  },
  maghrib: {
    label: 'Akşam',
    subtitle: 'Akşam namazı büyük tesbihatı',
    steps: [...COMMON_BIG, TEHLIL_10, ECIRNA_7, HUVALLAHULLEZI, DUA_STEP],
  },
  isha: {
    label: 'Yatsı',
    subtitle: 'Yatsı namazı büyük tesbihatı',
    steps: [...COMMON_BIG, AMENERRASULU, DUA_STEP],
  },
};
