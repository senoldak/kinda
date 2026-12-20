import type { PrayerKey } from './types';

export interface TesbihatStep {
  id: string;
  title: string;
  repeat: number; // 1 = tek okuma, >1 = dairesel sayaçla sayma
  arabic: string;
  turkish: string;
  lines?: string[]; // İsm-i Azam gibi ritmik listeler için ferah 2 sütunlu görünüm
  meaning?: string;
}

const ISTIGHFAR_3: TesbihatStep = {
  id: 'istighfar-3',
  title: 'İstiğfar',
  repeat: 3,
  arabic: 'أَسْتَغْفِرُ اللَّهَ الْعَظِيمَ',
  turkish: 'Estağfirullâhel-azîm.',
  meaning: 'Farz namazdan selam verince 3 defa okunur.',
};

const ENTESSELAM: TesbihatStep = {
  id: 'entesselam',
  title: 'Allâhümme Entes-Selâm',
  repeat: 1,
  arabic: 'اللَّهُمَّ أَنْتَ السَّلَامُ وَمِنْكَ السَّلَامُ تَبَارَكْتَ يَا ذَا الْجَلَالِ وَالْإِكْرَامِ',
  turkish: 'Allâhümme entes-selâmü ve minkes-selâm, tebârekte yâ zel-celâli vel-ikrâm.',
  meaning: 'Allah’ım! Selâm sensin, esenlik sendendir. Ey celâl ve ikram sahibi, sen yücesin.',
};

const SALAVAT: TesbihatStep = {
  id: 'salavat',
  title: 'Salavat-ı Şerife',
  repeat: 1,
  arabic: 'اللَّهُمَّ صَلِّ عَلَى سَيِّدِنَا مُحَمَّدٍ وَعَلَى آلِ سَيِّدِنَا مُحَمَّدٍ',
  turkish: 'Allâhümme salli alâ seyyidinâ Muhammedin ve alâ âli seyyidinâ Muhammed.',
  meaning: 'Allah’ım, Efendimiz Muhammed’e ve ailesine salât eyle.',
};

const SALATEN_TUNCINA_PARTS: TesbihatStep[] = [
  {
    id: 'tuncina-1',
    title: 'Salâten Tüncînâ (1/2)',
    repeat: 1,
    arabic:
      'اللَّهُمَّ صَلِّ عَلَى سَيِّدِنَا مُحَمَّدٍ وَعَلَى آلِ سَيِّدِنَا مُحَمَّدٍ، صَلَاةً تُنْجِينَا بِهَا مِنْ جَمِيعِ الْأَهْوَالِ وَالْآفَاتِ، وَتَقْضِي لَنَا بِهَا جَمِيعَ الْحَاجَاتِ، وَتُطَهِّرُنَا بِهَا مِنْ جَمِيعِ السَّيِّئَاتِ',
    turkish:
      'Allâhümme salli alâ seyyidinâ Muhammedin ve alâ âli seyyidinâ Muhammed. Salâten tüncînâ bihâ min cemîil-ehvâli vel-âfât. Ve takdî lenâ bihâ cemîal-hâcât. Ve tütahhirunâ bihâ min cemîis-seyyiât.',
  },
  {
    id: 'tuncina-2',
    title: 'Salâten Tüncînâ (2/2)',
    repeat: 1,
    arabic:
      'وَتَرْفَعُنَا بِهَا عِنْدَكَ أَعْلَى الدَّرَجَاتِ، وَتُبَلِّغُنَا بِهَا أَقْصَى الْغَايَاتِ مِنْ جَمِيعِ الْخَيْرَاتِ فِي الْحَيَاةِ وَبَعْدَ الْمَمَاتِ، آمِينَ يَا مُجِيبَ الدَّعَوَاتِ وَالْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ',
    turkish:
      'Ve terfeunâ bihâ indeke a’led-derecât. Ve tübelliğunâ bihâ aksal-ğâyâti min cemîil-hayrâti fil-hayâti ve ba’del-memât. Âmîn yâ mücîbed-deavât, vel-hamdü lillâhi rabbil-âlemîn.',
  },
];

const TENZIH: TesbihatStep = {
  id: 'tenzih',
  title: 'Sübhânallâhi vel-Hamdü Lillâh',
  repeat: 1,
  arabic:
    'سُبْحَانَ اللَّهِ وَالْحَمْدُ لِلَّهِ وَلَا إِلَٰهَ إِلَّا اللَّهُ وَاللَّهُ أَكْبَرُ وَلَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ الْعَلِيِّ الْعَظِيمِ',
  turkish:
    'Sübhânallâhi vel-hamdü lillâhi ve lâ ilâhe illallâhü vallâhü ekber, ve lâ havle ve lâ kuvvete illâ billâhil-aliyyil-azîm.',
};

const AYETEL_KURSI_PARTS: TesbihatStep[] = [
  {
    id: 'ayetel-kursi-1',
    title: 'Ayetel Kürsi (1/3)',
    repeat: 1,
    arabic:
      'اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ ۚ لَا تَأْخُذُهُ سِنَةٌ وَلَا نَوْمٌ ۚ لَهُ مَا فِي السَّمَاوَاتِ وَمَا فِي الْأَرْضِ',
    turkish:
      'Allâhü lâ ilâhe illâ hüvel hayyül kayyûm. Lâ te’huzühû sinetün ve lâ nevm. Lehû mâ fis-semâvâti ve mâ fil-ard.',
    meaning: 'Bakara Suresi, 255. ayet.',
  },
  {
    id: 'ayetel-kursi-2',
    title: 'Ayetel Kürsi (2/3)',
    repeat: 1,
    arabic:
      'مَنْ ذَا الَّذِي يَشْفَعُ عِنْدَهُ إِلَّا بِإِذْنِهِ ۚ يَعْلَمُ مَا بَيْنَ أَيْدِيهِمْ وَمَا خَلْفَهُمْ ۖ وَلَا يُحِيطُونَ بِشَيْءٍ مِنْ عِلْمِهِ إِلَّا بِمَا شَاءَ',
    turkish:
      'Men zellezî yeşfeu indehû illâ bi-iznih. Ya’lemü mâ beyne eydîhim ve mâ halfehüm ve lâ yühîtûne bi-şey’in min ilmihî illâ bi-mâ şâe.',
  },
  {
    id: 'ayetel-kursi-3',
    title: 'Ayetel Kürsi (3/3)',
    repeat: 1,
    arabic:
      'وَسِعَ كُرْسِيُّهُ السَّمَاوَاتِ وَالْأَرْضَ ۖ وَلَا يَئُودُهُ حِفْظُهُمَا ۚ وَهُوَ الْعَلِيُّ الْعَظِيمُ',
    turkish:
      'Vesia kürsiyyühüs-semâvâti vel-ard. Ve lâ yeûdühû hıfzuhümâ ve hüvel aliyyül azîm.',
  },
];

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
};

const TEHLIL_10: TesbihatStep = {
  id: 'tehlil-10',
  title: 'Sabah / Akşam Tehlili',
  repeat: 10,
  arabic:
    'لَا إِلَٰهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ يُحْيِي وَيُمِيتُ وَهُوَ حَيٌّ لَا يَمُوتُ بِيَدِهِ الْخَيْرُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ',
  turkish:
    'Lâ ilâhe illallâhü vahdehû lâ şerîke leh, lehül-mülkü ve lehül-hamdü yuhyî ve yümît ve hüve hayyün lâ yemût bi-yedihil-hayr ve hüve alâ külli şey’in kadîr.',
  meaning: 'Sabah ve akşam farzından sonra 10 defa okunur.',
};

const ECIRNA_7: TesbihatStep = {
  id: 'ecirna-7',
  title: 'Ecirnâ Duası (1/2)',
  repeat: 7,
  arabic: 'اللَّهُمَّ أَجِرْنَا مِنَ النَّارِ',
  turkish: 'Allâhümme ecirnâ minen-nâr.',
  meaning: 'Allah’ım, bizi ateşten koru (7 defa).',
};

const ECIRNA_DEVAM: TesbihatStep = {
  id: 'ecirna-devam',
  title: 'Ecirnâ Duası (2/2)',
  repeat: 1,
  arabic:
    'اللَّهُمَّ أَجِرْنَا مِنْ كُلِّ نَارٍ، اللَّهُمَّ أَجِرْنَا مِنْ فِتْنَةِ الدِّينِيَّةِ وَالدُّنْيَوِيَّةِ، اللَّهُمَّ أَدْخِلْنَا الْجَنَّةَ مَعَ الْأَبْرَارِ، بِشَفَاعَةِ نَبِيِّكَ الْمُخْتَارِ',
  turkish:
    'Allâhümme ecirnâ min külli nâr. Allâhümme ecirnâ min fitnetid-dîniyyeti ved-dünyeviyyeh. Allâhümme edhılnel-cennete meal-ebrâr, bi-şefâati nebiyyikel-muhtâr.',
  meaning: 'Akşam ve sabah namazında Ecirnâ’nın devamı.',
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

const FALEM_ENNEHU: TesbihatStep = {
  id: 'falem-ennehu',
  title: 'Fa’lem Ennehû',
  repeat: 1,
  arabic: 'فَاعْلَمْ أَنَّهُ',
  turkish: 'Fa’lem ennehû (Bil ki)...',
  meaning: 'Ardından 33 defa Lâ ilâhe illallâh okunur.',
};

const LA_ILAHE_ILLALLAH_33: TesbihatStep = {
  id: 'tevhid-33',
  title: 'Lâ İlâhe İllallâh',
  repeat: 33,
  arabic: 'لَا إِلَٰهَ إِلَّا اللَّهُ',
  turkish: 'Lâ ilâhe illallâh',
  meaning: '33. seferde "Muhammedür-rasûlullâhi sallallâhü teâlâ aleyhi ve sellem" diye tamamlanır.',
};

const ISM_I_AZAM_PARTS: TesbihatStep[] = [
  {
    id: 'ism-i-azam-1',
    title: 'İsm-i Azam (1/3)',
    repeat: 1,
    arabic:
      'يَا جَمِيلُ يَا اللَّهُ · يَا قَرِيبُ يَا اللَّهُ · يَا مُجِيبُ يَا اللَّهُ · يَا حَبِيبُ يَا اللَّهُ · يَا رَؤُوفُ يَا اللَّهُ · يَا عَطُوفُ يَا اللَّهُ · يَا مَعْرُوفُ يَا اللَّهُ · يَا لَطِيفُ يَا اللَّهُ · يَا عَظِيمُ يَا اللَّهُ · يَا حَنَّانُ يَا اللَّهُ · يَا مَنَّانُ يَا اللَّهُ',
    turkish: '',
    lines: [
      'Yâ Cemîlü yâ Allâh',
      'Yâ Karîbü yâ Allâh',
      'Yâ Mücîbü yâ Allâh',
      'Yâ Habîbü yâ Allâh',
      'Yâ Raûfü yâ Allâh',
      'Yâ Atûfü yâ Allâh',
      'Yâ Ma’rûfü yâ Allâh',
      'Yâ Latîfü yâ Allâh',
      'Yâ Azîmü yâ Allâh',
      'Yâ Hannânü yâ Allâh',
      'Yâ Mennânü yâ Allâh',
    ],
  },
  {
    id: 'ism-i-azam-2',
    title: 'İsm-i Azam (2/3)',
    repeat: 1,
    arabic:
      'يَا دَيَّانُ يَا اللَّهُ · يَا سُبْحَانُ يَا اللَّهُ · يَا أَمَانُ يَا اللَّهُ · يَا بُرْهَانُ يَا اللَّهُ · يَا سُلْطَانُ يَا اللَّهُ · يَا مُسْتَعَانُ يَا اللَّهُ · يَا مُحْسِنُ يَا اللَّهُ · يَا مُتَعَالُ يَا اللَّهُ · يَا رَحْمَٰنُ يَا اللَّهُ · يَا رَحِيمُ يَا اللَّهُ · يَا كَرِيمُ يَا اللَّهُ',
    turkish: '',
    lines: [
      'Yâ Deyyânü yâ Allâh',
      'Yâ Sübhânü yâ Allâh',
      'Yâ Emânü yâ Allâh',
      'Yâ Bürhânü yâ Allâh',
      'Yâ Sultânü yâ Allâh',
      'Yâ Müsteânü yâ Allâh',
      'Yâ Muhsinü yâ Allâh',
      'Yâ Müteâlü yâ Allâh',
      'Yâ Rahmânü yâ Allâh',
      'Yâ Rahîmü yâ Allâh',
      'Yâ Kerîmü yâ Allâh',
    ],
  },
  {
    id: 'ism-i-azam-3',
    title: 'İsm-i Azam (3/3)',
    repeat: 1,
    arabic:
      'يَا مَجِيدُ يَا اللَّهُ · يَا فَرْدُ يَا اللَّهُ · يَا وِتْرُ يَا اللَّهُ · يَا أَحَدُ يَا اللَّهُ · يَا صَمَدُ يَا اللَّهُ · يَا مَحْمُودُ يَا اللَّهُ · يَا صَادِقَ الْوَعْدِ يَا اللَّهُ · يَا عَلِيُّ يَا اللَّهُ · يَا غَنِيُّ يَا اللَّهُ · يَا شَافِي يَا اللَّهُ · يَا كَافِي يَا اللَّهُ',
    turkish: 'Celle celâlühû ve amme nevâlühû ve lâ ilâhe ğayruhû.',
    lines: [
      'Yâ Mecîdü yâ Allâh',
      'Yâ Ferdü yâ Allâh',
      'Yâ Vitru yâ Allâh',
      'Yâ Ehadü yâ Allâh',
      'Yâ Samedü yâ Allâh',
      'Yâ Mahmûdü yâ Allâh',
      'Yâ Sâdıkal-va’di yâ Allâh',
      'Yâ Aliyyü yâ Allâh',
      'Yâ Ğaniyyü yâ Allâh',
      'Yâ Şâfî yâ Allâh',
      'Yâ Kâfî yâ Allâh',
    ],
  },
];

const HUVALLAHULLEZI_PARTS: TesbihatStep[] = [
  {
    id: 'hasr-22',
    title: 'Hüvallahüllezi (1/3)',
    repeat: 1,
    arabic:
      'هُوَ اللَّهُ الَّذِي لَا إِلَٰهَ إِلَّا هُوَ ۖ عَالِمُ الْغَيْبِ وَالشَّهَادَةِ ۖ هُوَ الرَّحْمَٰنُ الرَّحِيمُ',
    turkish:
      'Hüvallâhüllezî lâ ilâhe illâ hû. Âlimül-ğaybi veş-şehâdeti hüver-rahmânür-rahîm.',
    meaning: 'Haşr Suresi, 22. ayet.',
  },
  {
    id: 'hasr-23',
    title: 'Hüvallahüllezi (2/3)',
    repeat: 1,
    arabic:
      'هُوَ اللَّهُ الَّذِي لَا إِلَٰهَ إِلَّا هُوَ الْمَلِكُ الْقُدُّوسُ السَّلَامُ الْمُؤْمِنُ الْمُهَيْمِنُ الْعَزِيزُ الْجَبَّارُ الْمُتَكَبِّرُ ۚ سُبْحَانَ اللَّهِ عَمَّا يُشْرِكُونَ',
    turkish:
      'Hüvallâhüllezî lâ ilâhe illâ hüvel-melikül-kuddûsüs-selâmül-mü’minül-müheyminül-azîzül-cebbârül-mütekebbir. Sübhânallâhi ammâ yüşrikûn.',
    meaning: 'Haşr Suresi, 23. ayet.',
  },
  {
    id: 'hasr-24',
    title: 'Hüvallahüllezi (3/3)',
    repeat: 1,
    arabic:
      'هُوَ اللَّهُ الْخَالِقُ الْبَارِئُ الْمُصَوِّرُ ۖ لَهُ الْأَسْمَاءُ الْحُسْنَىٰ ۚ يُسَبِّحُ لَهُ مَا فِي السَّمَاوَاتِ وَالْأَرْضِ ۖ وَهُوَ الْعَزِيزُ الْحَكِيمُ',
    turkish:
      'Hüvallâhül-hâlikul-bâriül-musavviru lehül-esmâül-hüsnâ. Yüsebbihu lehû mâ fis-semâvâti vel-ard, ve hüvel-azîzül-hakîm.',
    meaning: 'Haşr Suresi, 24. ayet.',
  },
];

const FETIH_29_PARTS: TesbihatStep[] = [
  {
    id: 'fetih-29-1',
    title: 'Fetih Suresi 29. Ayet (1/3)',
    repeat: 1,
    arabic:
      'مُحَمَّدٌ رَسُولُ اللَّهِ ۚ وَالَّذِينَ مَعَهُ أَشِدَّاءُ عَلَى الْكُفَّارِ رُحَمَاءُ بَيْنَهُمْ ۖ تَرَاهُمْ رُكَّعًا سُجَّدًا يَبْتَغُونَ فَضْلًا مِنَ اللَّهِ وَرِضْوَانًا ۖ سِيمَاهُمْ فِي وُجُوهِهِمْ مِنْ أَثَرِ السُّجُودِ',
    turkish:
      'Muhammedün rasûlullâh. Vellezîne meahû eşiddâü alel-küffâri ruhamâü beynehüm terâhüm rukkean sücceden yebteğûne fadlen minallâhi ve rıdvânâ. Sîmâhüm fî vucûhihim min eseris-sücûd.',
  },
  {
    id: 'fetih-29-2',
    title: 'Fetih Suresi 29. Ayet (2/3)',
    repeat: 1,
    arabic:
      'ذَٰلِكَ مَثَلُهُمْ فِي التَّوْرَاةِ ۚ وَمَثَلُهُمْ فِي الْإِنْجِيلِ كَزَرْعٍ أَخْرَجَ شَطْأَهُ فَآزَرَهُ فَاسْتَغْلَظَ فَاسْتَوَىٰ عَلَىٰ سُوقِهِ يُعْجِبُ الزُّرَّاعَ لِيَغِيظَ بِهِمُ الْكُفَّارَ',
    turkish:
      'Zâlike meselühüm fit-tevrâti ve meselühüm fil-incîl ke-zer’in ahrace şat’ehû fe-âzerahû festağleza festevâ alâ sûkihî yu’cibüz-zürrâa li-yeğîza bihimül-küffâr.',
  },
  {
    id: 'fetih-29-3',
    title: 'Fetih Suresi 29. Ayet (3/3)',
    repeat: 1,
    arabic:
      'وَعَدَ اللَّهُ الَّذِينَ آمَنُوا وَعَمِلُوا الصَّالِحَاتِ مِنْهُمْ مَغْفِرَةً وَأَجْرًا عَظِيمًا',
    turkish:
      'Veadallâhüllezîne âmenû ve amilus-sâlihâti minhüm mağfiraten ve ecran azîmâ.',
  },
];

const NEBE_PARTS: TesbihatStep[] = [
  {
    id: 'nebe-1',
    title: 'Nebe Suresi (31–36. Ayetler)',
    repeat: 1,
    arabic:
      'إِنَّ لِلْمُتَّقِينَ مَفَازًا ۝ حَدَائِقَ وَأَعْنَابًا ۝ وَكَوَاعِبَ أَتْرَابًا ۝ وَكَأْسًا دِهَاقًا ۝ لَا يَسْمَعُونَ فِيهَا لَغْوًا وَلَا كِذَّابًا ۝ جَزَاءً مِنْ رَبِّكَ عَطَاءً حِسَابًا',
    turkish:
      'İnne lil-müttekîne mefâzâ. Hadâika ve a’nâbâ. Ve kevâibe etrâbâ. Ve ke’sen dihâkâ. Lâ yesmeûne fîhâ lağven ve lâ kizzâbâ. Cezâen min rabbike atâen hisâbâ.',
  },
  {
    id: 'nebe-2',
    title: 'Nebe Suresi (37–40. Ayetler)',
    repeat: 1,
    arabic:
      'رَبِّ السَّمَاوَاتِ وَالْأَرْضِ وَمَا بَيْنَهُمَا الرَّحْمَٰنِ ۖ لَا يَمْلِكُونَ مِنْهُ خِطَابًا ۝ يَوْمَ يَقُومُ الرُّوحُ وَالْمَلَائِكَةُ صَفًّا ۖ لَا يَتَكَلَّمُونَ إِلَّا مَنْ أَذِنَ لَهُ الرَّحْمَٰنُ وَقَالَ صَوَابًا ۝ ذَٰلِكَ الْيَوْمُ الْحَقُّ ۖ فَمَنْ شَاءَ اتَّخَذَ إِلَىٰ رَبِّهِ مَآبًا ۝ إِنَّا أَنْذَرْنَاكُمْ عَذَابًا قَرِيبًا يَوْمَ يَنْظُرُ الْمَرْءُ مَا قَدَّمَتْ يَدَاهُ وَيَقُولُ الْكَافِرُ يَا لَيْتَنِي كُنْتُ تُرَابًا',
    turkish:
      'Rabbis-semâvâti vel-ardi ve mâ beynehümer-rahmâni lâ yemlikûne minhü hıtâbâ. Yevme yekûmür-rûhu vel-melâiketü saffen lâ yetekellemûne illâ men ezine lehür-rahmânü ve kâle savâbâ. Zâlikel-yevmül-hakku fe-men şâettehaze ilâ rabbihî meâbâ. İnnâ enzernâküm azâben karîben yevme yenzurul-mer’ü mâ kaddemet yedâhü ve yekûlül-kâfiru yâ leytenî küntü türâbâ.',
  },
];

const AMENERRASULU_PARTS: TesbihatStep[] = [
  {
    id: 'amenerrasulu-1',
    title: 'Amenerrasulü (1/3)',
    repeat: 1,
    arabic:
      'آمَنَ الرَّسُولُ بِمَا أُنْزِلَ إِلَيْهِ مِنْ رَبِّهِ وَالْمُؤْمِنُونَ ۚ كُلٌّ آمَنَ بِاللَّهِ وَمَلَائِكَتِهِ وَكُتُبِهِ وَرُسُلِهِ لَا نُفَرِّقُ بَيْنَ أَحَدٍ مِنْ رُسُلِهِ ۚ وَقَالُوا سَمِعْنَا وَأَطَعْنَا ۖ غُفْرَانَكَ رَبَّنَا وَإِلَيْكَ الْمَصِيرُ',
    turkish:
      'Âmener-rasûlü bimâ ünzile ileyhi min rabbihî vel-mü’minûn. Küllün âmene billâhi ve melâiketihî ve kütübihî ve rusülih. Lâ nüferriku beyne ehadin min rusülih. Ve kâlû semi’nâ ve eta’nâ ğufrâneke rabbenâ ve ileykel-masîr.',
    meaning: 'Bakara Suresi, 285. ayet.',
  },
  {
    id: 'amenerrasulu-2',
    title: 'Amenerrasulü (2/3)',
    repeat: 1,
    arabic:
      'لَا يُكَلِّفُ اللَّهُ نَفْسًا إِلَّا وُسْعَهَا ۚ لَهَا مَا كَسَبَتْ وَعَلَيْهَا مَا اكْتَسَبَتْ ۗ رَبَّنَا لَا تُؤَاخِذْنَا إِنْ نَسِينَا أَوْ أَخْطَأْنَا ۚ رَبَّنَا وَلَا تَحْمِلْ عَلَيْنَا إِصْرًا كَمَا حَمَلْتَهُ عَلَى الَّذِينَ مِنْ قَبْلِنَا',
    turkish:
      'Lâ yükellifullâhü nefsen illâ vüs’ahâ. Lehâ mâ kesebet ve aleyhâ mektesebet. Rabbenâ lâ tüâhıznâ in nesînâ ev ahta’nâ. Rabbenâ ve lâ tahmil aleynâ ısran kemâ hameltehû alellezîne min kablinâ.',
    meaning: 'Bakara Suresi, 286. ayet (ilk kısım).',
  },
  {
    id: 'amenerrasulu-3',
    title: 'Amenerrasulü (3/3)',
    repeat: 1,
    arabic:
      'رَبَّنَا وَلَا تُحَمِّلْنَا مَا لَا طَاقَةَ لَنَا بِهِ ۖ وَاعْفُ عَنَّا وَاغْفِرْ لَنَا وَارْحَمْنَا ۚ أَنْتَ مَوْلَانَا فَانْصُرْنَا عَلَى الْقَوْمِ الْكَافِرِينَ',
    turkish:
      'Rabbenâ ve lâ tühammilnâ mâ lâ tâkate lenâ bih. Va’fü annâ vağfir lenâ verhamnâ. Ente mevlânâ fensurnâ alel-kavmil-kâfirîn.',
    meaning: 'Bakara Suresi, 286. ayet (son kısım).',
  },
];

export const KUCUK_TESBIHAT: TesbihatStep[] = [
  SALAVAT,
  ...AYETEL_KURSI_PARTS,
  SUBHANALLAH_33,
  ELHAMDULILLAH_33,
  ALLAHUEKBER_33,
  TEHLIL_ONCE,
  DUA_STEP,
];

const CORE_AFTER_SUNNAH: TesbihatStep[] = [
  ...SALATEN_TUNCINA_PARTS,
  TENZIH,
  ...AYETEL_KURSI_PARTS,
  SUBHANALLAH_33,
  ELHAMDULILLAH_33,
  ALLAHUEKBER_33,
  TEHLIL_ONCE,
  DUA_STEP,
  FALEM_ENNEHU,
  LA_ILAHE_ILLALLAH_33,
  ...ISM_I_AZAM_PARTS,
];

export const BUYUK_TESBIHAT: Record<
  PrayerKey,
  { label: string; subtitle: string; steps: TesbihatStep[] }
> = {
  fajr: {
    label: 'Sabah',
    subtitle: 'Sabah namazı büyük tesbihatı',
    steps: [
      ISTIGHFAR_3,
      ENTESSELAM,
      TEHLIL_10,
      ECIRNA_7,
      ECIRNA_DEVAM,
      ...CORE_AFTER_SUNNAH,
      ...HUVALLAHULLEZI_PARTS,
    ],
  },
  dhuhr: {
    label: 'Öğle',
    subtitle: 'Öğle namazı büyük tesbihatı',
    steps: [ISTIGHFAR_3, ENTESSELAM, ...CORE_AFTER_SUNNAH, ...FETIH_29_PARTS],
  },
  asr: {
    label: 'İkindi',
    subtitle: 'İkindi namazı büyük tesbihatı',
    steps: [ISTIGHFAR_3, ENTESSELAM, ...CORE_AFTER_SUNNAH, ...NEBE_PARTS],
  },
  maghrib: {
    label: 'Akşam',
    subtitle: 'Akşam namazı büyük tesbihatı',
    steps: [
      ISTIGHFAR_3,
      ENTESSELAM,
      TEHLIL_10,
      ECIRNA_7,
      ECIRNA_DEVAM,
      ...CORE_AFTER_SUNNAH,
      ...HUVALLAHULLEZI_PARTS,
    ],
  },
  isha: {
    label: 'Yatsı',
    subtitle: 'Yatsı namazı büyük tesbihatı',
    steps: [ISTIGHFAR_3, ENTESSELAM, ...CORE_AFTER_SUNNAH, ...AMENERRASULU_PARTS],
  },
};
