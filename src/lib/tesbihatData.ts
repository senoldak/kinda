import type { PrayerKey } from './types';

export interface TesbihatStep {
  id: string;
  title: string;
  repeat: number; // 1 = tek okuma, >1 = dairesel sayaçla sayma
  arabic: string;
  turkish: string;
  lines?: string[];
  meaning?: string;
}

export const BUYUK_TESBIHAT: Record<
  PrayerKey,
  { label: string; subtitle: string; steps: TesbihatStep[] }
> = {
  "fajr": {
    "label": "Sabah",
    "subtitle": "Sabah namazı tesbihatı",
    "steps": [
      {
        "id": "fajr-1",
        "title": "Estağfirullâh",
        "repeat": 3,
        "arabic": "أَسْتَغْفِرُ اللّٰهَ",
        "turkish": "Estağfirullâh",
        "meaning": "Sabah namazının farzı kılınıp selâm verildikten sonra:"
      },
      {
        "id": "fajr-2",
        "title": "Allâhumme ente’s-selâmu ve minke’s-selâm…",
        "repeat": 1,
        "arabic": "اَللّٰهُمَّ أَنْتَ السَّلَامُ وَمِنْكَ السَّلَامُ، تَبَارَكْتَ يَا ذَا الْجَلَالِ وَالْإِكْرَامِ❁",
        "turkish": "Allâhumme ente’s-selâmu ve minke’s-selâm, tebârakte Yâ Ze’l-Celâli ve’l İkrâm."
      },
      {
        "id": "fajr-3",
        "title": "denir ve eller kaldırılarak Salâten Tüncînâ (Salat-ı",
        "repeat": 1,
        "arabic": "اَللّٰهُمَّ صَلِّ عَلَى سَيِّدِنَا مُحَمَّدٍ وَعَلىَ آلِ سَيِّدِنَا مُحَمَّدٍ، صَلَاةً تُنْجِينَا بِهَا مِنْ جَمِيعِ الْأَهْوَالِ وَالْأَفَاتِ، وَتَقْضِى لَنَا بِهَا جَمِيعَ الْحَاجَاتِ، وَتُطَهِّرُنَا بِهَا مِنْ جَمِيعِ السَّيِّئَاتِ، وَتَرْفَعُنَا بِهَا عِنْدَكَ أَعْلَى الدَّرَجَاتِ، وَتُبَلِّغُنَا بِهَا أَقْصَى الْغَايَاتِ، مِنْ جَمِيعِ الْخَيْرَاتِ فِي الْحَيَاةِ وَبَعْدَ الْمَمَاتِ، آمِينَ يَا مُجِيبَ الدَّعَوَاتِ، وَالْحَمْدُ لِلّٰهِ رَبِّ الْعَالَمِينَ❁\nاَللّٰهُمَّ إِنَّا نُقَدِّمُ إِلَيْكَ بَيْنَ يَدَىْ كُلِّ نَفَسٍ وَلَمْحَةٍ وَلَحْظَةٍ وَطَرْفَةٍ يَطْرِفُ بِهَا أَهْلُ السَّمَاوَاتِ وَأَهْلُ الْأَرَضِينَ شَهَادَةً: أَشْهَدُ أَنْ...❁\n[لَا إِلٰهَ إِلَّا اللّٰهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ ولَهُ الْحَمْدُ، وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ]\n\"لَا إِلٰهَ إِلَّا اللّٰهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ، يُحْيِي وَيُمِيتُ، وَهُوَ حَيٌّ لَا يَمُوتُ، بِيَدِهِ الْخَيْرُ، وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ وَإِلَيْهِ الْمَصِيرُ\"",
        "turkish": "Allâhumme salli ‘alâ seyyidinâ Muhammedin ve ‘alâ âl-i seyyidinâ Muhammed. Salâten tuncînâ bihâ min cemî’i’l-ehvâli ve’l-‘âfât. Ve takdî lenâ bihâ cemî’a’l-hâcât. Ve tutahhirunâ bihâ min cemî’i’s-seyyiât.",
        "meaning": "denir ve eller kaldırılarak Salâten Tüncînâ (Salat-ı Münciye) okunur:"
      },
      {
        "id": "fajr-4",
        "title": "Ve terfe’unâ bihâ ‘indeke a’le’d-derecât…",
        "repeat": 1,
        "arabic": "[اَللّٰهُمَّ أَجِرْنَا مِنَ النَّارِ]❁\nاَللّٰهُمَّ أَجِرْنَا مِنْ كُلِّ نَارٍ❁\nاَللّٰهُمَّ أَجِرْنَا مِنَ الْفِتْنَةِ الدِّينِيَّةِ وَالدُّنْيَوِيَّةِ❁",
        "turkish": "Ve terfe’unâ bihâ ‘indeke a’le’d-derecât. Ve tubelliğunâ bihâ aksa’l-ğâyât, min cemî’i’l-hayrâti fi’l-hayâti ve be’de’l-memât. Âmîn Yâ Mucîbe’d-de’avât, ve’l-hamdu lillâhi Rabbi’l ‘âlemîn."
      },
      {
        "id": "fajr-5",
        "title": "Bu duâ okunduktan sonra 1 defa",
        "repeat": 1,
        "arabic": "اَللّٰهُمَّ أَجِرْنَا مِنْ فِتْنَةِ آخِرِ الزَّمَانِ❁",
        "turkish": "Allâhumme innâ nukaddimu ‘ileyke beyne yedey kulli nefesin ve lemhatin ve lahzatin ve tarfetin yetrifû bihâ ehlu’s-semâvâti ve ehlu’l-eradîne şehadeten, eşhedu en...",
        "meaning": "Bu duâ okunduktan sonra:"
      },
      {
        "id": "fajr-6",
        "title": "Zikir (9×)",
        "repeat": 9,
        "arabic": "اَللّٰهُمَّ أَجِرْنَا مِنْ فِتْنَةِ الْمَسِيحِ الدَّجَّالِ وَالسُّفْيَانِ❁",
        "turkish": "Lâ ilâhe illallâhu vahdehû lâ şerîke leh, lehu’l-mulku ve lehu’l-hamdu ve huve ‘alâ kulli şey’in Kadîr.",
        "meaning": "Akabinde şu cümle-i tevhid söylenir:"
      },
      {
        "id": "fajr-7",
        "title": "Onuncusunda ise;",
        "repeat": 1,
        "arabic": "اَللّٰهُمَّ أَجِرْنَا مِنَ الضَّلَالَاتِ وَالْبِدْعِيَّاتِ وَالْبَلِيَّاتِ❁",
        "turkish": "Lâ ilâhe illallâhu vahdehû lâ şerîke leh, lehu’l-mulku ve lehu’l-hamdu yuhyî ve yumît, ve huve hayyun lâ yemût, biyedihi’l-hayr, ve huve ‘alâ kulli şey’in Kadîrun ve ileyhi’l masîr.",
        "meaning": "Onuncusunda ise;"
      },
      {
        "id": "fajr-8",
        "title": "Allâhumme ecirnâ mine’n-nâr",
        "repeat": 7,
        "arabic": "اَللّٰهُمَّ أَجِرْنَا مِنْ شَرِّ النَّفْسِ الْأَمَّارَةِ❁",
        "turkish": "Allâhumme ecirnâ mine’n-nâr",
        "meaning": "denildikten sonra, eller duâ için kaldırılır (avuç içleri yere bakar şekilde) ve aşağıdaki \"Ecirnâ\" istiâzeleri okunur:"
      },
      {
        "id": "fajr-9",
        "title": "Allâhumme ecirnâ min kulli nâr",
        "repeat": 1,
        "arabic": "اَللّٰهُمَّ أَجِرْنَا مِنْ شُرُورِ النُّفُوسِ الْأَمَّارَاتِ الْفِرْعَوْنِيَّةِ❁\nاَللّٰهُمَّ أَجِرْنَا مِنْ شَرِّ النِّسَاءِ❁\nاَللّٰهُمَّ أَجِرْنَا مِنْ بَلَاءِ النِّسَاءِ❁\nاَللّٰهُمَّ أَجِرْنَا مِنْ فِتْنَةِ النِّسَاءِ❁",
        "turkish": "Allâhumme ecirnâ min kulli nâr Allâhumme ecirnâ mine’l-fitneti’d-dînîyyeti ve’d-dünyeviyyeh Allâhumme ecirnâ min fitneti âhiri’z-zamân Allâhumme ecirnâ min fitneti’l-mesîhi’deccâli ve’s-sufyân"
      },
      {
        "id": "fajr-10",
        "title": "Allâhumme ecirnâ mine’d-dalâlâti ve’l-bi…",
        "repeat": 1,
        "arabic": "اَللّٰهُمَّ أَجِرْنَا مِنْ عَذَابِ الْقَبْرِ❁\nاَللّٰهُمَّ أَجِرْنَا مِنْ عَذَابِ يَوْمِ الْقِيَامَةِ❁\nاَللّٰهُمَّ أَجِرْنَا مِنْ عَذَابِ جَهَنَّمَ❁\nاَللّٰهُمَّ أَجِرْنَا مِنْ عَذَابِ قَهْرِكَ❁",
        "turkish": "Allâhumme ecirnâ mine’d-dalâlâti ve’l-bid’iyyâti ve’l-beliyyât Allâhumme ecirnâ min şerri’n-nefsi’l emmârah Allâhumme ecirnâ min şurûri’n-nufûsi’l-emmârati’l-fir’avniyyeh Allâhumme ecirnâ min şerri’n-nisâ’"
      },
      {
        "id": "fajr-11",
        "title": "Allâhumme ecirnâ min belâi’n-nisâ’",
        "repeat": 1,
        "arabic": "اَللّٰهُمَّ أَجِرْنَا مِنْ نَارِ قَهْرِكَ❁\nاَللّٰهُمَّ أَجِرْنَا مِنْ عَذَابِ الْقَبْرِ وَالنِّيرَانِ❁\nاَللّٰهُمَّ أَجِرْنَا مِنَ الرِّيَاءِ وَالسُّمْعَةِ وَالْعُجُبِ وَالْفَخْرِ❁\nاَللّٰهُمَّ أَجِرْنَا مِنْ تَجَاوُزِ الْمُلْحِدِينَ❁",
        "turkish": "Allâhumme ecirnâ min belâi’n-nisâ’ Allâhumme ecirnâ min fitneti’n-nisâ’ Allâhumme ecirnâ min azâbi’l-kabr Allâhumme ecirnâ min azâbi yevmi'l-kıyâmeh"
      },
      {
        "id": "fajr-12",
        "title": "Allâhumme ecirnâ min azâbi cehennem",
        "repeat": 1,
        "arabic": "اَللّٰهُمَّ أَجِرْنَا مِنْ شَرِّ الْمُنَافِقِينَ❁\nاَللّٰهُمَّ أَجِرْنَا مِنْ فِتْنَةِ الْفَاسِقِينَ❁\nاَللّٰهُمَّ أَجِرْنَا وَأَجِرْ أُسْتَاذَنَا وَخُوجَا أَفَنْدِي وَوَالِدِينَا وَرُفَقَائَنَا وَأَجْدَادَنَا وَجَدَّاتِنَا وَأَعْمَامَنَا وَعَمَّاتِنَا وَأَخْوَالَنَا وَخَالَاتِنَا وَإِخْوَانَنَا وَأَخَوَاتِنَا وَأَقْرِبَائَنَا وَأَصْدِقَائَنَا وَصَدَائِقَنَا وَأَحْبَابَنَا وَأَحِبَّائَنَا الْمُؤْمِنِينَ وَالْمُؤْمِنَاتِ وَالْمُسْلِمِينَ وَالْمُسْلِمَاتِ فِي خِدْمَتِنَا فِي كُلِّ أَنْحَاءِ الْعَالَمِ وَفِي كُلِّ نَوَاحِي الْحَيَاةِ وَجَمِيعَ طُلَّابِ النُّورِ مِنَ النَّارِ، وَمِنْ كُلِّ نَارٍ؛\nبِعَفْوِكَ يَا مُجِيرُ، بِفَضْلِكَ يَا غَفَّارُ، بِرَحْمَتِكَ يَا أَرْحَمَ الرَّاحِمِينَ❁[اَللّٰهُمَّ أَدْخِلْنَا الْجَنَّةَ مَعَ الْأَبْرَارِ]، بِشَفَاعَةِ نَبِيِّكَ الْمُخْتَارِ، وَآلِهِ الْأَطْهَارِ، وَأَصْحَابِهِ الْأَخْيَارِ، وَسَلِّمْ مَا دَامَ اللَّيْلُ وَالنَّهَارُ، آمِينَ، وَالْحَمْدُ لِلّٰهِ رَبِّ الْعَالَمِينَ❁",
        "turkish": "Allâhumme ecirnâ min azâbi cehennem Allâhumme ecirnâ min azâbi kahrik Allâhumme ecirnâ min nâri kahrik Allâhumme ecirnâ min azâbi’l-kabri ve’n-nîrân"
      },
      {
        "id": "fajr-13",
        "title": "Allâhumme ecirnâ mine’r-riyâ’i ve’s-sum’…",
        "repeat": 1,
        "arabic": "سُبْحَانَ اللّٰهِ وَالْحَمْدُ ِلِلّٰهِ وَلَا إِلٰهَ إِلَّا اللّٰهُ وَاللّٰهُ أَكْبَرُ، وَلَاحَوْلَ وَلَا قُوَّةَ إِلَّا بِاللّٰهِ الْعَلِيِّ الْعَظِيمِ❁\nبِسْـــــمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيـمِ\n﴿اَللّٰهُ لَا إِلَهَ إِلَّا هُوَ الْحَيُّ القَيُّومُ، لَا تَأْخُذُهُ سِنَةٌ وَلَا نَوْمٌ، لَهُ مَا فِي السَّمَاوَاتِ وَمَا فِي الْأَرْضِ، مَنْ ذَا الَّذِي يَشْفَعُ عِنْدَهُ إِلَّا بِإِذْنِهِ، يَعْلَمُ مَا بَيْنَ أَيْدِيهِمْ وَمَا خَلْفَهُمْ، وَلَا يُحِيطُونَ بِشَيْءٍ مِنْ عِلْمِهِ إِلَّا بِمَا شَآءَ، وَسِعَ كُرْسِيُّهُ السَّمَاوَاتِ وَالْأَرْضَ، وَلَا يَؤُدُهُ حِفْظُهُمَا وَهُوَ الْعَلِيُّ الْعَظِيمُ﴾❁\nسُبْحَانَ اللّٰهِ بُكْرَةً وَأَصِيلًا ﴿سُبْحَانَ اللّٰهِ﴾",
        "turkish": "Allâhumme ecirnâ mine’r-riyâ’i ve’s-sum’ati ve’l-ucubi ve’l-fahr Allâhumme ecirnâ min tecâvuzi’l-mulhidîn Allâhumme ecirnâ min şerri’l-munafikîn Allâhumme ecirnâ min fitneti’l-fasikîn."
      },
      {
        "id": "fajr-14",
        "title": "Allahumme ecirnâ ve ecir Üstâzenâ ve Hoc…",
        "repeat": 1,
        "arabic": "اَلْحَمْدُ لِلّٰهِ حَمْدًا كَثِيرًا ﴿اَلْحَمْدُ لِلّٰهِ﴾",
        "turkish": "Allahumme ecirnâ ve ecir Üstâzenâ ve Hocaefendi ve vâlidînâ ve rufekâenâ ve ecdâdenâ ve ceddâtinâ ve e’mâmenâ ve ‘ammâtina ve ahvâlenâ ve hâlâtinâ ve ihvânenâ ve ahavâtinâ ve ekribâenâ ve esdikâenâ ve sadâikanâ ve ahbâbenâ ve ehibbâena’l-mu’minîne ve’l-mu’minât ve’l-muslimîne ve’l-muslimât fî hidmetinâ fî kulli enhâi’l-‘âlem ve fî kulli nevâhi’l-hayât(h) ve cemî’a tullâbi’n-nûri mine’n-nâr ve min kulli nâr."
      },
      {
        "id": "fajr-15",
        "title": "Avuç içleri yukarı çevirilerek istiâzeye devam edili",
        "repeat": 1,
        "arabic": "اللّٰهُ أَكْبَرُ كَبِيرًا ﴿اللّٰهُ أَكْبَرُ﴾",
        "turkish": "Bi ‘afvike Yâ Mucîr, bi fadlike Yâ Ğaffâr, bi rahmetike Yâ Erhame’r-Râhimîn.",
        "meaning": "Avuç içleri yukarı çevirilerek istiâzeye devam edilir:"
      },
      {
        "id": "fajr-16",
        "title": "Zikir (3×)",
        "repeat": 3,
        "arabic": "لَا إِلٰهَ إِلَّا اللّٰهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ، يُحْيِي وَيُمِيتُ، وَهُوَ حَيٌّ لَا يَمُوتُ، بِيَدِهِ الْخَيْرُ، وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ وَإِلَيْهِ الْمَصِيرُ❁",
        "turkish": "Allâhumme edhilne’l-cennete me’a’l-ebrâr, bi şefâ’ati nebiyyike’l-muhtâr, ve âlihi’l-ethâr, ve eshâbihi’l-ehyâr, ve sellim mâ dâme’l-leylu ve’n-nehâr, Âmîn, ve’l-hamdu lillâhi Rabbi’l-‘âlemîn."
      },
      {
        "id": "fajr-17",
        "title": "Daha sonra tesbihâta devam edilir",
        "repeat": 1,
        "arabic": "[لَا إِلٰهَ إِلَّا اللّٰهُ اَلْمَلِكُ الْحَقُّ الْمُبِينُ، مُحَمَّدٌ رَسُولُ اللّٰهِ صَادِقُ الْوَعْدِ الْأَمِينُ]",
        "turkish": "Subhanellâhi ve’l-hamdu lillâhi ve lâ ilâhe illallâhu ve’llâhu ekber, ve lâ havle ve lâ kuvvete illâ billâhi’l-‘aliyyi’l-‘azîm.",
        "meaning": "Daha sonra tesbihâta devam edilir:"
      },
      {
        "id": "fajr-18",
        "title": "Bu duâdan sonra \"Âyetü'l Kürsî\" okunur",
        "repeat": 1,
        "arabic": "بِسْـــــمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيـمِ❁ ﴿إِنَّ اللّٰهَ وَمَلٓئِكَتَهُ يُصَلُّونَ عَلَى النَّبِيِّ يَا أَيُّهَا الَّذِينَ أٰمَنُوا صَلُّوا عَلَيْهِ وَسَلِّمُوا تَسْلِيمًا﴾❁ لَبَّيْكَ، [اَللّٰهُمَّ صَلِّ عَلَى سَيِّدِنَا مُحَمَّدٍ وَعَلَى آلِ سَيِّدِنَا مُحَمَّدٍ، بِعَدَدِ كُلِّ دَاءٍ وَدَوَاءٍ وَبَارِكْ وَسَلِّمْ عَلَيْهِ وَعَلَيْهِمْ كَثِيرًا] كَثِيرًا❁ صَلِّ وَسَلِّمْ يَا رَبِّ عَلَى حَبِيبِكَ مُحَمَّدٍ وَعَلَى جَمِيعِ الْأَنْبِيَاءِ وَالْمُرْسَلِينَ❁ وَعَلَى آلِ كُلٍّ وَصَحْبِ كُلٍّ أَجْمَعِينَ، آمِينَ، وَالْحَمْدُ لِلّٰهِ رَبِّ الْعَالَمِينَ❁",
        "turkish": "Bismillâhirrahmânirrahîm.",
        "meaning": "Bu duâdan sonra \"Âyetü'l Kürsî\" okunur:"
      },
      {
        "id": "fajr-19",
        "title": "Allâhu lâ ilâhe illâ huve’l-Hayyu’l-Kayy…",
        "repeat": 1,
        "arabic": "أَلْفُ أَلْفِ صَلَاةٍ وَأَلْفُ أَلْفِ سَلَامٍ عَلَيْكَ يَا رَسُولَ اللّٰهِ❁",
        "turkish": "Allâhu lâ ilâhe illâ huve’l-Hayyu’l-Kayyûm, lâ te’huzuhû sinetun ve lâ nevm, lehû mâ fi’s-semâvâti ve mâ fi’l-ard, men ze’llezî yeşfe’u ‘indehû illâ bi iznih, ye’lemu mâ beyne eydîhim ve mâ halfehum, ve lâ yuhîtûne bi şey’in min ‘ilmihî illâ bimâ şâ’, vesi’a kursiyyuhu’s-semâvâti ve’l-ard, ve lâ ye’ûduhû hifzuhumâ ve huve’l-‘Aliyyu’l-‘Azîm."
      },
      {
        "id": "fajr-20a",
        "title": "Sübhânallâh",
        "repeat": 33,
        "arabic": "سُبْحَانَ اللّٰهِ",
        "turkish": "Sübhânallâh",
        "meaning": "Subhânellâhi bukraten ve esîlâ"
      },
      {
        "id": "fajr-20b",
        "title": "Elhamdülillâh",
        "repeat": 33,
        "arabic": "اَلْحَمْدُ لِلّٰهِ",
        "turkish": "Elhamdülillâh",
        "meaning": "Elhamdulillâhi hamden kesîrâ"
      },
      {
        "id": "fajr-20c",
        "title": "Allâhu Ekber",
        "repeat": 33,
        "arabic": "اَللّٰهُ أَكْبَرُ",
        "turkish": "Allâhu Ekber",
        "meaning": "Allâhu Ekberu kebîrâ"
      },
      {
        "id": "fajr-21",
        "title": "Lâ ilâhe illallâhu vahdehû",
        "repeat": 1,
        "arabic": "لَا إِلٰهَ إِلَّا اللّٰهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ وَإِلَيْهِ الْمَصِيرُ",
        "turkish": "Lâ ilâhe illallâhu vahdehû lâ şerîke leh, lehu’l-mulku ve lehu’l-hamdu ve huve ‘alâ kulli şey’in kadîr ve ileyhi’l-masîr."
      },
      {
        "id": "fajr-21b",
        "title": "Lâ ilâhe illallâh",
        "repeat": 33,
        "arabic": "لَا إِلٰهَ إِلَّا اللّٰهُ",
        "turkish": "Lâ ilâhe illallâh",
        "meaning": "Fa’lem ennehû — 33. seferde \"Muhammedu’r-Rasûlullahi sallâllâhu te’âlâ aleyhi ve sellem\" ilave edilir."
      },
      {
        "id": "fajr-21c",
        "title": "Lâ ilâhe illallâhu’l-Meliku’l-Hakku’l-Mubîn",
        "repeat": 10,
        "arabic": "لَا إِلٰهَ إِلَّا اللّٰهُ الْمَلِكُ الْحَقُّ الْمُبِينُ، مُحَمَّدٌ رَسُولُ اللّٰهِ صَادِقُ الْوَعْدِ الْأَمِينُ",
        "turkish": "Lâ ilâhe illallâhu’l-Meliku’l-Hakku’l-Mubîn, Muhammedu’r-Rasûlullahi Sâdiku’l-va’di’l-emîn."
      },
      {
        "id": "fajr-22",
        "title": "İnne’llâhe ve melâiketehû",
        "repeat": 1,
        "arabic": "بِسْـــــمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيـمِ ﴿إِنَّ اللّٰهَ وَمَلَائِكَتَهُ يُصَلُّونَ عَلَى النَّبِيِّ يَا أَيُّهَا الَّذِينَ آمَنُوا صَلُّوا عَلَيْهِ وَسَلِّمُوا تَسْلِيمًا﴾ لَبَّيْكَ",
        "turkish": "Bismillâhirrahmânirrahîm. İnne’llâhe ve melâiketehû yusallûne ‘ale’n-nebiyy, yâ eyyuhe’llezîne âmenû sallû aleyhi ve sellimû teslîmâ, lebbeyk."
      },
      {
        "id": "fajr-23",
        "title": "Salavat",
        "repeat": 3,
        "arabic": "اَللّٰهُمَّ صَلِّ عَلَى سَيِّدِنَا مُحَمَّدٍ وَعَلَى آلِ سَيِّدِنَا مُحَمَّدٍ، بِعَدَدِ كُلِّ دَاءٍ وَدَوَاءٍ وَبَارِكْ وَسَلِّمْ عَلَيْهِ وَعَلَيْهِمْ كَثِيرًا",
        "turkish": "Allâhumme salli ‘alâ seyyidinâ Muhammedin ve ‘alâ âl-i seyyidinâ Muhammed, bi ‘adedi kulli dâin ve devâin ve bârik ve sellim ‘aleyhi ve ‘aleyhim kesîrân kesîrâ."
      },
      {
        "id": "fajr-24",
        "title": "Salli ve sellim Yâ Rabbi ‘alâ habîbike M…",
        "repeat": 1,
        "arabic": "سُبْحَانَكَ يَا رَحِيمُ تَعَالَيْتَ يَا كَرِيمُ\nأَجِرْنَا مِنَ النَّارِ بِعَفْوِكَ يَا رَحْمٰنُ❁",
        "turkish": "Salli ve sellim Yâ Rabbi ‘alâ habîbike Muhammedin ve ‘alâ cemî’i’l-enbiyâi ve’l-murselîn, ve ‘alâ âl’-i kullin ve sahbi kullin ecme’în, âmîn ve’l-hamdu li’llâhi Rabbi’l-‘alemîn. Elfu elfi salâtin ve elfu elfi selâmin ‘aleyke Yâ Râsulallâh"
      },
      {
        "id": "fajr-25",
        "title": "Elfu elfi salâtin ve elfu elfi selâmin ‘…",
        "repeat": 1,
        "arabic": "سُبْحَانَكَ يَا حَمِيدُ تَعَالَيْتَ يَا حَكِيمُ\nأَجِرْنَا مِنَ النَّارِ بِعَفْوِكَ يَا رَحْمٰنُ❁",
        "turkish": "Elfu elfi salâtin ve elfu elfi selâmin ‘aleyke Yâ Habîballâh Elfu elfi salâtin ve elfu elfi selâmin ‘aleyke Yâ Emîne vahyillâh."
      },
      {
        "id": "fajr-26",
        "title": "Allâhumme salli ve sellim ve bârik ‘alâ …",
        "repeat": 1,
        "arabic": "سُبْحَانَكَ يَا مَجِيدُ تَعَالَيْتَ يَا مَلِكُ",
        "turkish": "Allâhumme salli ve sellim ve bârik ‘alâ seyyidinâ Muhammedin ve ‘alâ ‘âlihî ve ashâbih, bi ‘adedi evrâki’l-eşcâr, ve emvâci’l-bihâr, ve katerâti’l-emtâr. Vağfir lenâ ve’rhamnâ ve’ltuf binâ Yâ İlâhenâ bi kulli salâtin minhâ şehadeh, eşhedu en lâ ilâhe illa’llâh, ve eşhedu enne Muhammede’r-Rasûlullahi sallallâhu te’âlâ ‘aleyhi ve sellem:"
      },
      {
        "id": "fajr-27",
        "title": "Tercümân-ı İsm-i A'zam Duâsı",
        "repeat": 1,
        "arabic": "أَجِرْنَا مِنَ النَّارِ بِعَفْوِكَ يَا رَحْمٰنُ❁\nسُبْحَانَكَ يَا قُدُّوسُ تَعَالَيْتَ يَا سَلَامُ\nأَجِرْنَا مِنَ النَّارِ بِعَفْوِكَ يَا رَحْمٰنُ❁\nسُبْحَانَكَ يَا مُؤْمِنُ تَعَالَيْتَ يَا مُهَيْمِنُ",
        "turkish": "Bismillâhirrahmânirrahîm Subhâneke Yâ Allah te'âleyte Yâ Rahmân ecirnâ mine'n-nâr bi 'afvike Yâ Rahmân Subhâneke Yâ Rahîm te'âleyte Yâ Kerîm ecirnâ mine'n-nâr bi 'afvike Yâ Rahmân Subhâneke Yâ Hamîd te'âleyte Yâ Hakîm ecirnâ mine'n-nâr bi 'afvike Yâ Rahmân",
        "meaning": "Tercümân-ı İsm-i A'zam Duâsı:"
      },
      {
        "id": "fajr-28",
        "title": "Subhâneke Yâ Mecîd te'âleyte Yâ Melik ec…",
        "repeat": 1,
        "arabic": "أَجِرْنَا مِنَ النَّارِ بِعَفْوِكَ يَا رَحْمٰنُ❁\nسُبْحَانَكَ يَا عَزِيزُ تَعَالَيْتَ يَا جَبَّارُ\nأَجِرْنَا مِنَ النَّارِ بِعَفْوِكَ يَا رَحْمٰنُ❁",
        "turkish": "Subhâneke Yâ Mecîd te'âleyte Yâ Melik ecirnâ mine'n-nâr bi 'afvike Yâ Rahmân Subhâneke Yâ Kuddûs te'âleyte Yâ Selâm ecirnâ mine'n-nâr bi 'afvike Yâ Rahmân Subhâneke Yâ Mu'min te'âleyte Yâ Muheymin ecirnâ mine'n-nâr bi 'afvike Yâ Rahmân"
      },
      {
        "id": "fajr-29",
        "title": "Subhâneke Yâ Azîz te'âleyte Yâ Cebbâr ec…",
        "repeat": 1,
        "arabic": "سُبْحَانَكَ يَا مُتَكَبِّرُ تَعَالَيْتَ يَا خَالِقُ\nأَجِرْنَا مِنَ النَّارِ بِعَفْوِكَ يَا رَحْمٰنُ❁\nسُبْحَانَكَ يَا أَوَّلُ تَعَالَيْتَ يَا آخِرُ",
        "turkish": "Subhâneke Yâ Azîz te'âleyte Yâ Cebbâr ecirnâ mine'n-nâr bi 'afvike Yâ Rahmân Subhâneke Yâ Mutekebbir te'âleyte Yâ Hâlik ecirnâ mine'n-nâr bi 'afvike Yâ Rahmân Subhâneke Yâ Evvel te'âleyte Yâ Âhir ecirnâ mine'n-nâr bi 'afvike Yâ Rahmân"
      },
      {
        "id": "fajr-30",
        "title": "Subhâneke Yâ Zâhir te'âleyte Yâ Bâtın ec…",
        "repeat": 1,
        "arabic": "أَجِرْنَا مِنَ النَّارِ بِعَفْوِكَ يَا رَحْمٰنُ❁\nسُبْحَانَكَ يَا ظَاهِرُ تَعَالَيْتَ يَا بَاطِنُ\nأَجِرْنَا مِنَ النَّارِ بِعَفْوِكَ يَا رَحْمٰنُ❁",
        "turkish": "Subhâneke Yâ Zâhir te'âleyte Yâ Bâtın ecirnâ mine'n-nâr bi 'afvike Yâ Rahmân Subhâneke Yâ Bâri' te'âleyte Yâ Musavvir ecirnâ mine'n-nâr bi 'afvike Yâ Rahmân Subhâneke Yâ Tevvâb te'âleyte Yâ Vehhâb ecirnâ mine'n-nâr bi 'afvike Yâ Rahmân"
      },
      {
        "id": "fajr-31",
        "title": "Subhâneke Yâ Bâis te'âleyte Yâ Vâris eci…",
        "repeat": 1,
        "arabic": "سُبْحَانَكَ يَا بَارِئُ تَعَالَيْتَ يَا مُصَوِّرُ\nأَجِرْنَا مِنَ النَّارِ بِعَفْوِكَ يَا رَحْمٰنُ❁\nسُبْحَانَكَ يَا تَوَّابُ تَعَالَيْتَ يَا وَهَّابُ",
        "turkish": "Subhâneke Yâ Bâis te'âleyte Yâ Vâris ecirnâ mine'n-nâr bi 'afvike Yâ Rahmân Subhâneke Yâ Kadîm te'âleyte Yâ Mukîm ecirnâ mine'n-nâr bi 'afvike Yâ Rahmân Subhâneke Yâ Ferd te'âleyte Yâ Vitr ecirnâ mine'n-nâr bi 'afvike Yâ Rahmân"
      },
      {
        "id": "fajr-32",
        "title": "Subhâneke Yâ Nûr te'âleyte Yâ Settâr eci…",
        "repeat": 1,
        "arabic": "أَجِرْنَا مِنَ النَّارِ بِعَفْوِكَ يَا رَحْمٰنُ❁\nسُبْحَانَكَ يَا بَاعِثُ تَعَالَيْتَ يَا وَارِثُ\nأَجِرْنَا مِنَ النَّارِ بِعَفْوِكَ يَا رَحْمٰنُ❁",
        "turkish": "Subhâneke Yâ Nûr te'âleyte Yâ Settâr ecirnâ mine'n-nâr bi 'afvike Yâ Rahmân Subhâneke Yâ Celîl te'âleyte Yâ Cemîl ecirnâ mine'n-nâr bi 'afvike Yâ Rahmân Subhâneke Yâ Kâhir te'âleyte Yâ Kâdir ecirnâ mine'n-nâr bi 'afvike Yâ Rahmân"
      },
      {
        "id": "fajr-33",
        "title": "Subhâneke Yâ Melik te'âleyte Yâ Muktedir…",
        "repeat": 1,
        "arabic": "سُبْحَانَكَ يَا قَدِيمُ تَعَالَيْتَ يَا مُقِيمُ\nأَجِرْنَا مِنَ النَّارِ بِعَفْوِكَ يَا رَحْمٰنُ❁\nسُبْحَانَكَ يَا فَرْدُ تَعَالَيْتَ يَا وِتْرُ",
        "turkish": "Subhâneke Yâ Melik te'âleyte Yâ Muktedir ecirnâ mine'n-nâr bi 'afvike Yâ Rahmân Subhâneke Yâ 'Alîm te'âleyte Yâ 'Allâm ecirnâ mine'n-nâr bi 'afvike Yâ Rahmân Subhâneke Yâ 'Azîm te'âleyte Yâ Ğafûr ecirnâ mine'n-nâr bi 'afvike Yâ Rahmân"
      },
      {
        "id": "fajr-34",
        "title": "Subhâneke Yâ Halîm te'âleyte Yâ Vedûd ec…",
        "repeat": 1,
        "arabic": "أَجِرْنَا مِنَ النَّارِ بِعَفْوِكَ يَا رَحْمٰنُ❁\nسُبْحَانَكَ يَا نُورُ تَعَالَيْتَ يَا سَتَّارُ\nأَجِرْنَا مِنَ النَّارِ بِعَفْوِكَ يَا رَحْمٰنُ❁",
        "turkish": "Subhâneke Yâ Halîm te'âleyte Yâ Vedûd ecirnâ mine'n-nâr bi 'afvike Yâ Rahmân Subhâneke Yâ Şehîd te'âleyte Yâ Şâhid ecirnâ mine'n-nâr bi 'afvike Yâ Rahmân Subhâneke Yâ Kebîr te'âleyte Yâ Mute'âl ecirnâ mine'n-nâr bi 'afvike Yâ Rahmân"
      },
      {
        "id": "fajr-35",
        "title": "Subhâneke Yâ Nûr te'âleyte Yâ Latîf ecir…",
        "repeat": 1,
        "arabic": "سُبْحَانَكَ يَا جَلِيلُ تَعَالَيْتَ يَا جَمِيلُ\nأَجِرْنَا مِنَ النَّارِ بِعَفْوِكَ يَا رَحْمٰنُ❁\nسُبْحَانَكَ يَا قَاهِرُ تَعَالَيْتَ يَا قَادِرُ",
        "turkish": "Subhâneke Yâ Nûr te'âleyte Yâ Latîf ecirnâ mine'n-nâr bi 'afvike Yâ Rahmân Subhâneke Yâ Semî' te'âleyte Yâ Kefîl ecirnâ mine'n-nâr bi 'afvike Yâ Rahmân Subhâneke Yâ Karîb te'âleyte Yâ Basîr ecirnâ mine'n-nâr bi 'afvike Yâ Rahmân"
      },
      {
        "id": "fajr-36",
        "title": "Subhâneke Yâ Hakk te'âleyte Yâ Mubîn eci…",
        "repeat": 1,
        "arabic": "أَجِرْنَا مِنَ النَّارِ بِعَفْوِكَ يَا رَحْمٰنُ❁\nسُبْحَانَكَ يَا مَلِيكُ تَعَالَيْتَ يَا مُقْتَدِرُ\nأَجِرْنَا مِنَ النَّارِ بِعَفْوِكَ يَا رَحْمٰنُ❁",
        "turkish": "Subhâneke Yâ Hakk te'âleyte Yâ Mubîn ecirnâ mine'n-nâr bi 'afvike Yâ Rahmân Subhâneke Yâ Raûf te'âleyte Yâ Rahîm ecirnâ mine'n-nâr bi 'afvike Yâ Rahmân Subhâneke Yâ Tâhir te'âleyte Yâ Mutahhir ecirnâ mine'n-nâr bi 'afvike Yâ Rahmân"
      },
      {
        "id": "fajr-37",
        "title": "Subhâneke Yâ Mucemmil te'âleyte Yâ Mufad…",
        "repeat": 1,
        "arabic": "سُبْحَانَكَ يَا عَلِيمُ تَعَالَيْتَ يَا عَلَّامُ\nأَجِرْنَا مِنَ النَّارِ بِعَفْوِكَ يَا رَحْمٰنُ❁\nسُبْحَانَكَ يَا عَظِيمُ تَعَالَيْتَ يَا غَفُورُ",
        "turkish": "Subhâneke Yâ Mucemmil te'âleyte Yâ Mufaddil ecirnâ mine'n-nâr bi 'afvike Yâ Rahmân Subhâneke Yâ Muzhir te'âleyte Yâ Mun'im ecirnâ mine'n-nâr bi 'afvike Yâ Rahmân Subhâneke Yâ Deyyân te'âleyte Yâ Sultân ecirnâ mine'n-nâr bi 'afvike Yâ Rahmân"
      },
      {
        "id": "fajr-38",
        "title": "Subhâneke Yâ Hannân te'âleyte Yâ Mennân …",
        "repeat": 1,
        "arabic": "أَجِرْنَا مِنَ النَّارِ بِعَفْوِكَ يَا رَحْمٰنُ❁\nسُبْحَانَكَ يَا حَلِيمُ تَعَالَيْتَ يَا وَدُودُ\nأَجِرْنَا مِنَ النَّارِ بِعَفْوِكَ يَا رَحْمٰنُ❁",
        "turkish": "Subhâneke Yâ Hannân te'âleyte Yâ Mennân ecirnâ mine'n-nâr bi 'afvike Yâ Rahmân Subhâneke Yâ Ehad te'âleyte Yâ Samed ecirnâ mine'n-nâr bi 'afvike Yâ Rahmân Subhâneke Yâ Hayy te'âleyte Yâ Kayyûm ecirnâ mine'n-nâr bi 'afvike Yâ Rahmân"
      },
      {
        "id": "fajr-39",
        "title": "Subhâneke Yâ Adl te'âleyte Yâ Hakem ecir…",
        "repeat": 1,
        "arabic": "سُبْحَانَكَ يَا شَهِيدُ تَعَالَيْتَ يَا شَاهِدُ\nأَجِرْنَا مِنَ النَّارِ بِعَفْوِكَ يَا رَحْمٰنُ❁",
        "turkish": "Subhâneke Yâ Adl te'âleyte Yâ Hakem ecirnâ mine'n-nâr bi 'afvike Yâ Rahmân Subhâneke Yâ Ferd te'âleyte Yâ Kuddûs ecirnâ mine'n-nâr bi 'afvike Yâ Rahmân"
      },
      {
        "id": "fajr-40",
        "title": "Sonra eller yukarı kaldırılır ve şöyle duâ edilir",
        "repeat": 1,
        "arabic": "سُبْحَانَكَ يَا كَبِيرُ تَعَالَيْتَ يَا مُتَعَالِ",
        "turkish": "Âmîn. Subhâneke âhiyyen şerâhiyyen te’aleyte lâ ilâhe illâ ente ecirnâ ve ecir Üstâzenâ ve Hocaefendi ve vâlidînâ ve rufekâenâ ve ecdâdenâ ve ceddâtinâ ve e’mâmenâ ve ‘ammâtinâ ve ehvâlenâ ve hâlâtinâ ve ihvânenâ ve ehavâtinâ ve ekribâena ve esdikâenâ ve sadâikanâ ve ehbâbenâ ve ehibbâenâ’l mu’minîne ve’l-mu’minâti ve’l-muslimîne ve’l-muslimâti fî hidmetinâ fî kulli enhâi’l-‘âlem ve fî kulli nevâhi’l-hayâti ve cemî’a tullâbi’n-nûri mine’n-nâr.",
        "meaning": "Sonra eller yukarı kaldırılır ve şöyle duâ edilir:"
      },
      {
        "id": "fajr-41",
        "title": "Burada avuç içleri aşağı çevirilerek duâya devam edi",
        "repeat": 1,
        "arabic": "أَجِرْنَا مِنَ النَّارِ بِعَفْوِكَ يَا رَحْمٰنُ❁",
        "turkish": "Ve min kulli nâr, vehfeznâ min şerri’n-nefsi ve’ş-şeytân, ve min şerri’l-cinni ve’l-insân, ve min şerri’l-bid’ati ve’d-dalâlâti ve’l-ilhâdi ve’t-tuğyân.",
        "meaning": "Burada avuç içleri aşağı çevirilerek duâya devam edilir:"
      },
      {
        "id": "fajr-42",
        "title": "denildikten sonra avuç içleri tekrar yukarı çevirile",
        "repeat": 1,
        "arabic": "سُبْحَانَكَ يَا نُورُ تَعَالَيْتَ يَا لَطِيفُ",
        "turkish": "Bi afvike Yâ Mucîr, bi fadlike Yâ Ğaffâr, birahmetike Yâ Erhame’r-râhimîn. Allâhumme edhilne’l-cennete me’a’l-ebrâr bi şefâ’ati nebiyyike’l-muhtâr, ve âlihi’l-ethâr, ve eshâbihi’l-ahyâr, ve sellim mâ dâme’l-leylu ve’n-nehâr, Âmîn, ve’l-hamdu lillâhi Rabbi’l-‘âlemîn.",
        "meaning": "denildikten sonra avuç içleri tekrar yukarı çevirilerek duâya devam edilir:"
      },
      {
        "id": "fajr-43",
        "title": "Zikir (3×)",
        "repeat": 3,
        "arabic": "أَجِرْنَا مِنَ النَّارِ بِعَفْوِكَ يَا رَحْمٰنُ❁",
        "turkish": "E’ûzu bi’llahi’s-semî’i’l-‘alîmi mine’ş-şeytânirracîm",
        "meaning": "Bundan sonra Haşr sûresinin son âyetleri okunur:"
      },
      {
        "id": "fajr-44",
        "title": "Bismillâhirrahmânirrahîm",
        "repeat": 1,
        "arabic": "سُبْحَانَكَ يَا سَمِيعُ تَعَالَيْتَ يَا كَفِيلُ\nأَجِرْنَا مِنَ النَّارِ بِعَفْوِكَ يَا رَحْمٰنُ❁\nسُبْحَانَكَ يَا قَرِيبُ تَعَالَيْتَ يَا بَصِيرُ",
        "turkish": "Bismillâhirrahmânirrahîm Huve’llâhullezî lâ ilâhe illâhû, ‘Âlimu’l-ğaybi ve’ş-şehâdeti Huve’r-Rahmânu’r-Rahîm. Huve’llâhullezî lâ ilâhe illâhû, el-Meliku’l-Kuddûsu’s-Selâmu’l-Mu’minu’l-Muheyminu’l-‘Azîzu’l-Cebbâru’l-Mutekebbir, Subhâne’llâhi ammâ yuşrikûn."
      },
      {
        "id": "fajr-45",
        "title": "Huve’llâhu’l-Hâliku’l-Bâriu’l-Musavviru …",
        "repeat": 1,
        "arabic": "أَجِرْنَا مِنَ النَّارِ بِعَفْوِكَ يَا رَحْمٰنُ❁\nسُبْحَانَكَ يَا حَقُّ تَعَالَيْتَ يَا مُبِينُ",
        "turkish": "Huve’llâhu’l-Hâliku’l-Bâriu’l-Musavviru lehu’l-esmâul husnâ, yusebbihu lehû mâ fi’s-semâvâti ve’l-ard, ve huve’l-‘Azîzu’l-Hakîm. Sadekallahu’l-‘Azîm."
      }
    ]
  },
  "dhuhr": {
    "label": "Öğle",
    "subtitle": "Öğle namazı tesbihatı",
    "steps": [
      {
        "id": "dhuhr-1",
        "title": "Estağfirullâh",
        "repeat": 3,
        "arabic": "أَسْتَغْفِرُ اللّٰهَ",
        "turkish": "Estağfirullâh",
        "meaning": "Öğle namazının farzı kılınıp selâm verildikten sonra:"
      },
      {
        "id": "dhuhr-2",
        "title": "Allâhumme ente’s-selâmu ve minke’s-selâm…",
        "repeat": 1,
        "arabic": "اَللّٰهُمَّ أَنْتَ السَّلَامُ وَمِنْكَ السَّلَامُ، تَبَارَكْتَ يَا ذَا الْجَلَالِ وَالْإِكْرَامِ❁",
        "turkish": "Allâhumme ente’s-selâmu ve minke’s-selâm, tebârakte Yâ Ze’l-Celâli ve’l İkrâm."
      },
      {
        "id": "dhuhr-3",
        "title": "denir ve eller kaldırılarak \"Salâten Tüncînâ\" (Salat",
        "repeat": 1,
        "arabic": "اَللّٰهُمَّ صَلِّ عَلَى سَيِّدِنَا مُحَمَّدٍ وَعَلىَ آلِ سَيِّدِنَا مُحَمَّدٍ، صَلَاةً تُنْجِينَا بِهَا مِنْ جَمِيعِ الْأَهْوَالِ وَالْأَفَاتِ، وَتَقْضِى لَنَا بِهَا جَمِيعَ الْحَاجَاتِ، وَتُطَهِّرُنَا بِهَا مِنْ جَمِيعِ السَّيِّئَاتِ، وَتَرْفَعُنَا بِهَا عِنْدَكَ أَعْلَى الدَّرَجَاتِ، وَتُبَلِّغُنَا بِهَا أَقْصَى الْغَايَاتِ، مِنْ جَمِيعِ الْخَيْرَاتِ فِي الْحَيَاةِ وَبَعْدَ الْمَمَاتِ، آمِينَ يَا مُجِيبَ الدَّعَوَاتِ، وَالْحَمْدُ لِلّٰهِ رَبِّ الْعَالَمِينَ❁\nسُبْحَانَ اللّٰهِ وَالْحَمْدُ لِلّٰهِ وَلَا إِلٰهَ إِلَّا اللّٰهُ وَاللّٰهُ أَكْبَرُ، وَلَاحَوْلَ وَلَا قُوَّةَ إِلَّا بِاللّٰهِ الْعَلِيِّ الْعَظِيمِ❁\nبِسْـــــمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيـمِ\n﴿اَللّٰهُ لَا إِلَهَ إِلَّا هُوَ الْحَيُّ القَيُّومُ، لَا تَأْخُذُهُ سِنَةٌ وَلَا نَوْمٌ، لَهُ مَا فِي السَّمَاوَاتِ وَمَا فِي الْأَرْضِ، مَنْ ذَا الَّذِي يَشْفَعُ عِنْدَهُ إِلَّا بِإِذْنِهِ، يَعْلَمُ مَا بَيْنَ أَيْدِيهِمْ وَمَا خَلْفَهُمْ، وَلَا يُحِيطُونَ بِشَيْءٍ مِنْ عِلْمِهِ إِلَّا بِمَا شَآءَ، وَسِعَ كُرْسِيُّهُ السَّمَاوَاتِ وَالْأَرْضَ، وَلَا يَؤُدُهُ حِفْظُهُمَا وَهُوَ الْعَلِيُّ الْعَظِيمُ﴾❁",
        "turkish": "Allâhumme salli ‘alâ seyyidinâ Muhammedin ve ‘alâ âl-i seyyidinâ Muhammed. Salâten tuncînâ bihâ min cemî’i’l-ehvâli ve’l-‘âfât. Ve takdî lenâ bihâ cemî’a’l-hâcât. Ve tutahhirunâ bihâ min cemî’i’s-seyyiât.",
        "meaning": "denir ve eller kaldırılarak \"Salâten Tüncînâ\" (Salat-ı Münciye) okunur:"
      },
      {
        "id": "dhuhr-4",
        "title": "Ve terfe’unâ bihâ ‘indeke a’le’d-derecât…",
        "repeat": 1,
        "arabic": "سُبْحَانَ اللّٰهِ بُكْرَةً وَأَصِيلًا ﴿سُبْحَانَ اللّٰهِ﴾\nاَلْحَمْدُ لِلّٰهِ حَمْدًا كَثِيرًا ﴿اَلْحَمْدُ لِلّٰهِ﴾\nاللّٰهُ أَكْبَرُ كَبِيرًا ﴿اللّٰهُ أَكْبَرُ﴾",
        "turkish": "Ve terfe’unâ bihâ ‘indeke a’le’d-derecât. Ve tubelliğunâ bihâ aksa’l-ğâyât, min cemî’i’l-hayrâti fi’l-hayâti ve be’de’l-memât. Âmîn Yâ Mucîbe’d-de’avât, ve’l-hamdu lillâhi Rabbi’l ‘âlemîn."
      },
      {
        "id": "dhuhr-5",
        "title": "Son sünnetten sonra şu duâ okunur",
        "repeat": 1,
        "arabic": "لَا إِلٰهَ إِلَّا اللّٰهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ، يُحْيِي وَيُمِيتُ، وَهُوَ حَيٌّ لَا يَمُوتُ، بِيَدِهِ الْخَيْرُ، وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ وَإِلَيْهِ الْمَصِيرُ❁",
        "turkish": "Subhanellâhi ve’l-hamdu lillâhi ve lâ ilâhe illallâhu ve’llâhu ekber, ve lâ havle ve lâ kuvvete illâ billâhi’l-‘aliyyi’l-‘azîm.",
        "meaning": "Son sünnetten sonra şu duâ okunur:"
      },
      {
        "id": "dhuhr-6",
        "title": "Bu duâdan sonra \"Âyetü'l Kürsî\" okunur",
        "repeat": 1,
        "arabic": "بِسْـــــمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيـمِ❁ ﴿إِنَّ اللّٰهَ وَمَلٓئِكَتَهُ يُصَلُّونَ عَلَى النَّبِيِّ يَا أَيُّهَا الَّذِينَ أٰمَنُوا صَلُّوا عَلَيْهِ وَسَلِّمُوا تَسْلِيمًا﴾❁ لَبَّيْكَ، [اَللّٰهُمَّ صَلِّ عَلَى سَيِّدِنَا مُحَمَّدٍ وَعَلَى آلِ سَيِّدِنَا مُحَمَّدٍ، بِعَدَدِ كُلِّ دَاءٍ وَدَوَاءٍ وَبَارِكْ وَسَلِّمْ عَلَيْهِ وَعَلَيْهِمْ كَثِيرًا] كَثِيرًا❁ صَلِّ وَسَلِّمْ يَا رَبِّ عَلَى حَبِيبِكَ مُحَمَّدٍ وَعَلَى جَمِيعِ الْأَنْبِيَاءِ وَالْمُرْسَلِينَ❁ وَعَلَى آلِ كُلٍّ وَصَحْبِ كُلٍّ أَجْمَعِينَ، آمِينَ، وَالْحَمْدُ لِلّٰهِ رَبِّ الْعَالَمِينَ❁",
        "turkish": "Bismillâhirrahmânirrahîm.",
        "meaning": "Bu duâdan sonra \"Âyetü'l Kürsî\" okunur:"
      },
      {
        "id": "dhuhr-7",
        "title": "Allâhu lâ ilâhe illâ huve’l-Hayyu’l-Kayy…",
        "repeat": 1,
        "arabic": "أَلْفُ أَلْفِ صَلَاةٍ وَأَلْفُ أَلْفِ سَلَامٍ عَلَيْكَ يَا رَسُولَ اللّٰهِ❁",
        "turkish": "Allâhu lâ ilâhe illâ huve’l-Hayyu’l-Kayyûm, lâ te’huzuhû sinetun ve lâ nevm, lehû mâ fi’s-semâvâti ve mâ fi’l-ard, men ze’llezî yeşfe’u ‘indehû illâ bi iznih, ye’lemu mâ beyne eydîhim ve mâ halfehum, ve lâ yuhîtûne bi şey’in min ‘ilmihî illâ bimâ şâ’, vesi’a kursiyyuhu’s-semâvâti ve’l-ard, ve lâ ye’ûduhû hifzuhumâ ve huve’l-‘Aliyyu’l-‘Azîm."
      },
      {
        "id": "dhuhr-8a",
        "title": "Sübhânallâh",
        "repeat": 33,
        "arabic": "سُبْحَانَ اللّٰهِ",
        "turkish": "Sübhânallâh",
        "meaning": "Subhânellâhi bukraten ve esîlâ"
      },
      {
        "id": "dhuhr-8b",
        "title": "Elhamdülillâh",
        "repeat": 33,
        "arabic": "اَلْحَمْدُ لِلّٰهِ",
        "turkish": "Elhamdülillâh",
        "meaning": "Elhamdulillâhi hamden kesîrâ"
      },
      {
        "id": "dhuhr-8c",
        "title": "Allâhu Ekber",
        "repeat": 33,
        "arabic": "اَللّٰهُ أَكْبَرُ",
        "turkish": "Allâhu Ekber",
        "meaning": "Allâhu Ekberu kebîrâ"
      },
      {
        "id": "dhuhr-9",
        "title": "Lâ ilâhe illallâhu vahdehû",
        "repeat": 1,
        "arabic": "لَا إِلٰهَ إِلَّا اللّٰهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ وَإِلَيْهِ الْمَصِيرُ",
        "turkish": "Lâ ilâhe illallâhu vahdehû lâ şerîke leh, lehu’l-mulku ve lehu’l-hamdu ve huve ‘alâ kulli şey’in kadîr ve ileyhi’l-masîr."
      },
      {
        "id": "dhuhr-9b",
        "title": "Lâ ilâhe illallâh",
        "repeat": 33,
        "arabic": "لَا إِلٰهَ إِلَّا اللّٰهُ",
        "turkish": "Lâ ilâhe illallâh",
        "meaning": "Fa’lem ennehû — 33. seferde \"Muhammedu’r-Rasûlullahi sallâllâhu te’âlâ aleyhi ve sellem\" ilave edilir."
      },
      {
        "id": "dhuhr-10",
        "title": "İnne’llâhe ve melâiketehû",
        "repeat": 1,
        "arabic": "بِسْـــــمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيـمِ ﴿إِنَّ اللّٰهَ وَمَلَائِكَتَهُ يُصَلُّونَ عَلَى النَّبِيِّ يَا أَيُّهَا الَّذِينَ آمَنُوا صَلُّوا عَلَيْهِ وَسَلِّمُوا تَسْلِيمًا﴾ لَبَّيْكَ",
        "turkish": "Bismillâhirrahmânirrahîm. İnne’llâhe ve melâiketehû yusallûne ‘ale’n-nebiyy, yâ eyyuhe’llezîne âmenû sallû aleyhi ve sellimû teslîmâ, lebbeyk."
      },
      {
        "id": "dhuhr-11",
        "title": "Zikir (3×)",
        "repeat": 3,
        "arabic": "يَا مُجِيبُ يَا اَللّٰهُ❁ يَا حَبِيبُ يَا اَللّٰهُ❁",
        "turkish": "Allâhumme salli ‘alâ seyyidinâ Muhammedin ve ‘alâ âl-i seyyidinâ Muhammed, bi ‘adedi kulli dâin ve devâin ve bârik ve sellim ‘aleyhi ve ‘aleyhim kesîrân kesîrâ."
      },
      {
        "id": "dhuhr-12",
        "title": "Salli ve sellim Yâ Rabbi ‘alâ habîbike M…",
        "repeat": 1,
        "arabic": "يَا رَؤُوفُ يَا اَللّٰهُ❁ يَا عَطُوفُ يَا اَللّٰهُ❁\nيَا مَعْروُفُ يَا اَللّٰهُ❁ يَا لَطِيفُ يَا اَللّٰهُ❁",
        "turkish": "Salli ve sellim Yâ Rabbi ‘alâ habîbike Muhammedin ve ‘alâ cemî’i’l-enbiyâi ve’l-murselîn, ve ‘alâ âl’-i kullin ve sahbi kullin ecme’în, âmîn ve’l-hamdu li’llâhi Rabbi’l-‘alemîn. Elfu elfi salâtin ve elfu elfi selâmin ‘aleyke Yâ Râsulâllâh"
      },
      {
        "id": "dhuhr-13",
        "title": "Elfu elfi salâtin ve elfu elfi selâmin ‘…",
        "repeat": 1,
        "arabic": "يَا عَظِيمُ يَا اَللّٰهُ❁ يَا حَنَّانُ يَا اَللّٰهُ❁\nيَا مَنَّانُ يَا اَللّٰهُ❁ يَا دَيَّانُ يَا اَللّٰهُ❁",
        "turkish": "Elfu elfi salâtin ve elfu elfi selâmin ‘aleyke Yâ Habîballâh Elfu elfi salâtin ve elfu elfi selâmin ‘aleyke Yâ Emîne Vahyillâh."
      },
      {
        "id": "dhuhr-14",
        "title": "Allâhumme salli ve sellim ve bârik ‘alâ …",
        "repeat": 1,
        "arabic": "يَا سُبْحَانُ يَا اَللّٰهُ❁ يَا أَمَانُ يَا اَللّٰهُ❁",
        "turkish": "Allâhumme salli ve sellim ve bârik ‘alâ seyyidinâ Muhammedin ve ‘alâ ‘âlihî ve ashâbih, bi ‘adedi evrâki’l-eşcâr, ve emvâci’l-bihâr, ve katerâti’l-emtâr. Vağfir lenâ ve’rhamnâ ve’ltuf binâ Yâ İlâhenâ bi kulli salâtin minhâ şehadeh, eşhedu en lâ ilâhe illa’llâh, ve eşhedu enne Muhammede’r-Rasûlullahi sallâllâhu te’âlâ ‘aleyhi ve sellem:"
      },
      {
        "id": "dhuhr-15",
        "title": "İsm-i A’zam Duâsı",
        "repeat": 1,
        "arabic": "يَا بُرْهَانُ يَا اَللّٰهُ❁ يَا سُلطَانُ يَا اَللّٰهُ❁\nيَا مُسْتَعَانُ يَا اَللّٰهُ❁ يَا مُحْسِنُ يَا اَللّٰهُ❁\nيَا مُتَعَالِ يَا اَللّٰهُ❁ يَا رَحْمٰنُ يَا اَللّٰهُ❁\nيَا رَحِيمُ يَا اَللّٰهُ❁ يَا كَرِيمُ يَا اَللّٰهُ❁",
        "turkish": "Bismillâhirrahmânirrahîm Yâ Cemîlu Yâ Allah, Yâ Karîbu Yâ Allah Yâ Mucîbu Yâ Allah, Yâ Habîbu Yâ Allah Yâ Raûfu Yâ Allah, Yâ Atûfu Yâ Allah Yâ Ma’rûfu Yâ Allah, Yâ Latîfu Yâ Allah Yâ Azîmu Yâ Allah, Yâ Hannânu Yâ Allah Yâ Mennânu Yâ Allah, Yâ Deyyânu Yâ Allah",
        "meaning": "İsm-i A’zam Duâsı:"
      },
      {
        "id": "dhuhr-16",
        "title": "Yâ Subhânu Yâ Allah, Yâ Emânu Yâ Allah Y…",
        "repeat": 1,
        "arabic": "يَا مَجِيدُ يَا اَللّٰهُ❁ يَا فَرْدُ يَا اَللّٰهُ❁\nيَا وِتْرُ يَا اَللّٰهُ❁ يَا أَحَدُ يَا اَللّٰهُ❁\nيَا صَمَدُ يَا اَللّٰهُ❁ يَا مَحْمُودُ يَا اَللّٰهُ❁",
        "turkish": "",
        "lines": [
          "Yâ Subhânu Yâ Allah, Yâ Emânu Yâ Allah Yâ Burhânu Yâ Allah, Yâ Sultânu Yâ Allah",
          "Yâ Muste’ânu Yâ Allah, Yâ Muhsinu Yâ Allah Yâ Mute’âl Yâ Allah, Yâ Rahmânu Yâ Allah",
          "Yâ Rahîmu Yâ Allah, Yâ Kerîmu Yâ Allah Yâ Mecîdu Yâ Allah, Yâ Ferdu Yâ Allah"
        ]
      },
      {
        "id": "dhuhr-17",
        "title": "Yâ Vitru Yâ Allah, Yâ Ehadu Yâ Allah Yâ …",
        "repeat": 1,
        "arabic": "يَا صَادِقَ الْوَعْدِ يَا اَللّٰهُ❁ يَا عَلِيُّ يَا اَللّٰهُ❁\nيَا غَنِيُّ يَا اَللّٰهُ❁ يَا شَافِي يَا اَللّٰهُ❁\nيَا كَافِي يَا اَللّٰهُ❁ يَا مُعَافِي يَا اَللّٰهُ❁",
        "turkish": "",
        "lines": [
          "Yâ Vitru Yâ Allah, Yâ Ehadu Yâ Allah Yâ Samedu Yâ Allah, Yâ Mahmûdu Yâ Allah",
          "Yâ Sâdika’l-va’di Yâ Allah, Yâ ‘Aliyyu Yâ Allah Yâ Ğaniyyu Yâ Allah, Yâ Şâfî Yâ Allah",
          "Yâ Kâfî Yâ Allah, Yâ Mu’âfî Yâ Allah Yâ Bâkî Yâ Allah, Yâ Hâdî Yâ Allah"
        ]
      },
      {
        "id": "dhuhr-18",
        "title": "Yâ Kâdiru Yâ Allah, Yâ Sâtiru Yâ Allah Y…",
        "repeat": 1,
        "arabic": "يَا بَاقِي يَا اَللّٰهُ❁ يَا هَادِي يَااَللّٰهُ❁",
        "turkish": "Yâ Kâdiru Yâ Allah, Yâ Sâtiru Yâ Allah Yâ Kahhâru Yâ Allah, Yâ Cebbâru Yâ Allah Yâ Ğaffâru Yâ Allah, Yâ Fettâhu Yâ Allah"
      },
      {
        "id": "dhuhr-19",
        "title": "eller yukarı kaldırılır ve şöyle duâ edilir",
        "repeat": 1,
        "arabic": "يَا قَادِرُ يَا اَللّٰهُ❁ يَا سَاتِرُ يَا اَللّٰهُ❁",
        "turkish": "Yâ Rabbe’s-semâvâti ve’l-ard, Yâ Ze’l-celâli ve’l-ikrâm. Nes’eluke bi hakkı hâzihi’l-esmâi kullihâ en tusalliye ‘alâ seyyidinâ Muhammedin ve ‘alâ âl-i seyyidinâ Muhammed, ve’rham seyyidenâ Muhammeden kemâ salleyte ve sellemte ve bârakte ve rahimte ve terahhamte ‘alâ seyyidinâ İbrâhîme ve ‘alâ âl-i seyyidinâ İbrâhîme fi’l-‘âlemîn, Rabbenâ inneke hamîdun mecîd, bi rahmetike Yâ Erhame’r-Râhimîn, ve’l-hamdu lillâhi Rabbi’l-‘alemîn.",
        "meaning": "eller yukarı kaldırılır ve şöyle duâ edilir:"
      },
      {
        "id": "dhuhr-20",
        "title": "Bundan sonra Fetih sûresi son âyetleri okunur",
        "repeat": 1,
        "arabic": "يَا قَهَّارُ يَا اَللّٰهُ❁ يَا جَبَّارُ يَا اَللّٰهُ❁\nيَا غَفَّارُ يَا اَللّٰهُ❁ يَا فَتَّاحُ يَا اَللّٰهُ❁\nجَلَّ جَلَالُهُ، يَا رَبَّ السَّمَاوَاتِ وَاْلأَرْضِ يَا ذَا الْجَلَالِ وَالْإِكْرَامِ، نَسْأَلُكَ بِحَقِّ هٰذِهِ الْأَسْمَاءِ كُلِّهَا أَنْ تُصَلِّيَ عَلَى سَيِّدِنَا مُحَمَّدٍ وَعَلَى آلِ سَيِّدِنَا مُحَمَّدٍ، وَارْحَمْ سَيِّدَنَا مُحَمَّدًا كَمَا صَلَّيْتَ وَسَلَّمْتَ وَبَارَكْتَ وَرَحِمْتَ وَتَرَحَّمْتَ عَلَى سَيِّدِنَا إِبْرَاهِيمَ وَعَلَى آلِ سَيِّدِنَا إِبْرَاهِيمَ فِي الْعَالَمِينَ ربَّنَا إِنَّكَ حَمِيدٌ مَجِيدٌ، بِرَحْمَتِكَ يَا أَرْحَمَ الرَّاحِمِينَ، آمِينَ، وَالْحَمْدُ لِلّٰهِ رَبِّ الْعَالَمِينَ❁",
        "turkish": "E’ûzu bi’llahi mine’ş-şeytânirracîm Bismillâhirrahmânirrahîm Lekad sadekallâhu Rasûlehu’r-ru’yâ bi’l-hakk, letedhulunne’l-mescide’l-harâme inşâallâhu âminîne muhallikîne ru’ûsekum ve mukassirîne lâ tehâfûn, fe ‘alime mâ lem te’lemû fece’ale min dûni zâlike fethan karîbâ.",
        "meaning": "Bundan sonra Fetih sûresi son âyetleri okunur:"
      },
      {
        "id": "dhuhr-21",
        "title": "Huve’llezî ersele Rasûlehû bi’l-hudâ ve …",
        "repeat": 1,
        "arabic": "﴿لَقَدْ صَدَقَ اللّٰهُ رَسُولَهُ الرُّءْيَا بِالْحَقِّۚ لَتَدْخُلُنَّ الْمَسْجِدَ الْحَرَامَ اِنْ شَٓاءَ اللّٰهُ اٰمِن۪ينَۙ مُحَلِّق۪ينَ رُؤُ۫سَكُمْ وَمُقَصِّر۪ينَۙ لَا تَخَافُونَۜ فَعَلِمَ مَا لَمْ تَعْلَمُوا فَجَعَلَ مِنْ دُونِ ذٰلِكَ فَتْحًا قَر۪يبًا❁ هُوَ الَّذ۪ٓي اَرْسَلَ رَسُولَهُ بِالْهُدٰى وَد۪ينِ الْحَقِّ لِيُظْهِرَهُ عَلَى الدّ۪ينِ كُلِّه۪ۜ وَكَفٰى بِاللّٰهِ شَه۪يدًاۜ❁ مُحَمَّدٌ رَسُولُ اللّٰهِۜ وَالَّذ۪ينَ مَعَهُٓ اَشِدَّٓاءُ عَلَى الْكُفَّارِ رُحَمَٓاءُ بَيْنَهُمْ تَرٰيهُمْ رُكَّعًا سُجَّدًا يَبْتَغُونَ فَضْلًا مِنَ اللّٰهِ وَرِضْوَانًاۘ س۪يمَاهُمْ ف۪ي وُجُوهِهِمْ مِنْ اَثَرِ السُّجُودِۜ ذٰلِكَ مَثَلُهُمْ فِي التَّوْرٰيةِۚۛ وَمَثَلُهُمْ فِي الْاِنْج۪يلِ۠ۛ كَزَرْعٍ اَخْرَجَ شَطْـَٔهُ۫ فَاٰزَرَهُ فَاسْتَغْلَظَ فَاسْتَوٰى عَلٰى سُوقِه۪ يُعْجِبُ الزُّرَّاعَ لِيَغ۪يظَ بِهِمُ الْكُفَّارَۜ وَعَدَ اللّٰهُ الَّذ۪ينَ اٰمَنُوا وَعَمِلُوا الصَّالِحَاتِ مِنْهُمْ مَغْفِرَةً وَاَجْرًا عَظ۪يمًا❁﴾",
        "turkish": "Huve’llezî ersele Rasûlehû bi’l-hudâ ve dîni’l-hakki li yuzhirahû ‘ale’d-dîni kullih, ve kefâ bi’llâhi şehîdâ."
      },
      {
        "id": "dhuhr-22",
        "title": "Muhammedu’r-Rasûlullâh, ve’llezîne me’ah…",
        "repeat": 1,
        "arabic": "صَدَقَ اللّٰهُ العَظِيمُ",
        "turkish": "Muhammedu’r-Rasûlullâh, ve’llezîne me’ahû eşiddâu âle’l-kuffâri ruhamâu beynehum terâhum rukke’an succeden yebteğûne fadlen mine’llâhi ve ridvânâ, sîmâhum fî vucûhihim min eseri’s-sucûd, zâlike meseluhum fi’t-tevrâh, ve meseluhum fi’l-incîli ke zer’in ehrace şet’ehû fe âzerahû fe’steğleza fe’stevâ ‘alâ sûgıhî yu’cibu’z-zurrâ’a li yeğîza bihimu’l-kuffâra ve’adellâhu’llezîne âmenû ve ‘amilu’s-sâlihâti minhum meğfiraten ve ecran azîmâ."
      },
      {
        "id": "dhuhr-23",
        "title": "Sadekallahu’l-‘Azîm.",
        "repeat": 1,
        "arabic": "صَدَقَ اللّٰهُ الْعَظِيمُ",
        "turkish": "Sadekallahu’l-‘Azîm."
      }
    ]
  },
  "asr": {
    "label": "İkindi",
    "subtitle": "İkindi namazı tesbihatı",
    "steps": [
      {
        "id": "asr-1",
        "title": "Estağfirullâh",
        "repeat": 3,
        "arabic": "أَسْتَغْفِرُ اللّٰهَ",
        "turkish": "Estağfirullâh",
        "meaning": "İkindi namazının farzı kılınıp selâm verildikten sonra:"
      },
      {
        "id": "asr-2",
        "title": "Allâhumme ente’s-selâmu ve minke’s-selâm…",
        "repeat": 1,
        "arabic": "اَللّٰهُمَّ أَنْتَ السَّلَامُ وَمِنْكَ السَّلَامُ، تَبَارَكْتَ يَا ذَا الْجَلَالِ وَالْإِكْرَامِ❁",
        "turkish": "Allâhumme ente’s-selâmu ve minke’s-selâm, tebârakte Yâ Ze’l-Celâli ve’l İkrâm."
      },
      {
        "id": "asr-3",
        "title": "denir ve eller kaldırılarak \"Salâten Tüncînâ\" (Salât",
        "repeat": 1,
        "arabic": "اَللّٰهُمَّ صَلِّ عَلَى سَيِّدِنَا مُحَمَّدٍ وَعَلىَ آلِ سَيِّدِنَا مُحَمَّدٍ، صَلَاةً تُنْجِينَا بِهَا مِنْ جَمِيعِ الْأَهْوَالِ وَالْأَفَاتِ، وَتَقْضِى لَنَا بِهَا جَمِيعَ الْحَاجَاتِ، وَتُطَهِّرُنَا بِهَا مِنْ جَمِيعِ السَّيِّئَاتِ، وَتَرْفَعُنَا بِهَا عِنْدَكَ أَعْلَى الدَّرَجَاتِ، وَتُبَلِّغُنَا بِهَا أَقْصَى الْغَايَاتِ، مِنْ جَمِيعِ الْخَيْرَاتِ فِي الْحَيَاةِ وَبَعْدَ الْمَمَاتِ، آمِينَ يَا مُجِيبَ الدَّعَوَاتِ، وَالْحَمْدُ لِلّٰهِ رَبِّ الْعَالَمِينَ❁\nسُبْحَانَ اللّٰهِ وَالْحَمْدُ لِلّٰهِ وَلَا إِلٰهَ إِلَّا اللّٰهُ وَاللّٰهُ أَكْبَرُ، وَلَاحَوْلَ وَلَا قُوَّةَ إِلَّا بِاللّٰهِ الْعَلِيِّ الْعَظِيمِ❁\nبِسْـــــمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيـمِ\n﴿اَللّٰهُ لَٓا اِلٰهَ اِلَّا هُوَۚ اَلْحَيُّ الْقَيُّومُۚ لَا تَأْخُذُهُ سِنَةٌ وَلَا نَوْمٌۜ لَهُ مَا فِي السَّمٰوَاتِ وَمَا فِي الْاَرْضِۜ مَنْ ذَا الَّذ۪ي يَشْفَعُ عِنْدَهُٓ اِلَّا بِاِذْنِه۪ۜ يَعْلَمُ مَا بَيْنَ اَيْد۪يهِمْ وَمَا خَلْفَهُمْۚ وَلَا يُح۪يطُونَ بِشَيْءٍ مِنْ عِلْمِه۪ٓ اِلَّا بِمَا شَٓاءَۚ وَسِعَ كُرْسِيُّهُ السَّمٰوَاتِ وَالْاَرْضَۚ وَلَا يَؤُ۫دُهُ حِفْظُهُمَاۚ وَهُوَ الْعَلِيُّ الْعَظ۪يمُ❁﴾",
        "turkish": "Allâhumme salli ‘alâ seyyidinâ Muhammedin ve ‘alâ âl-i seyyidinâ Muhammed. Salâten tuncînâ bihâ min cemî’i’l-ehvâli ve’l-‘âfât. Ve takdî lenâ bihâ cemî’a’l-hâcât. Ve tutahhirunâ bihâ min cemî’i’s-seyyiât.",
        "meaning": "denir ve eller kaldırılarak \"Salâten Tüncînâ\" (Salât-ı Münciye) okunur:"
      },
      {
        "id": "asr-4",
        "title": "Ve terfe’unâ bihâ ‘indeke a’le’d-derecât…",
        "repeat": 1,
        "arabic": "سُبْحَانَ اللّٰهِ بُكْرَةً وَأَصِيلًا ﴿سُبْحَانَ اللّٰهِ﴾\nاَلْحَمْدُ لِلّٰهِ حَمْدًا كَثِيرًا ﴿اَلْحَمْدُ لِلّٰهِ﴾\nاللّٰهُ أَكْبَرُ كَبِيرًا ﴿اللّٰهُ أَكْبَرُ﴾",
        "turkish": "Ve terfe’unâ bihâ ‘indeke a’le’d-derecât. Ve tubelliğunâ bihâ aksa’l-ğâyât, min cemî’i’l-hayrâti fi’l-hayâti ve be’de’l-memât. Âmîn Yâ Mucîbe’d-de’avât, ve’l-hamdu lillâhi Rabbi’l ‘âlemîn."
      },
      {
        "id": "asr-5",
        "title": "Bundan sonra tesbihâta devam edilir",
        "repeat": 1,
        "arabic": "لَا إِلٰهَ إِلَّا اللّٰهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ، يُحْيِي وَيُمِيتُ، وَهُوَ حَيٌّ لَا يَمُوتُ، بِيَدِهِ الْخَيْرُ، وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ وَإِلَيْهِ الْمَصِيرُ❁",
        "turkish": "Subhanellahi ve’l-hamdu lillâhi ve lâ ilâhe illallâhu va’llâhu ekber, ve lâ havle ve lâ kuvvete illâ billâhi’l-‘aliyyi’l-‘azîm.",
        "meaning": "Bundan sonra tesbihâta devam edilir:"
      },
      {
        "id": "asr-6",
        "title": "Bu duâdan sonra \"Âyetü'l Kürsî\" okunur",
        "repeat": 1,
        "arabic": "بِسْـــــمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيـمِ❁ ﴿إِنَّ اللّٰهَ وَمَلٓئِكَتَهُ يُصَلُّونَ عَلَى النَّبِيِّ يَا أَيُّهَا الَّذِينَ أٰمَنُوا صَلُّوا عَلَيْهِ وَسَلِّمُوا تَسْلِيمًا﴾❁ لَبَّيْكَ، [اَللّٰهُمَّ صَلِّ عَلَى سَيِّدِنَا مُحَمَّدٍ وَعَلَى آلِ سَيِّدِنَا مُحَمَّدٍ، بِعَدَدِ كُلِّ دَاءٍ وَدَوَاءٍ وَبَارِكْ وَسَلِّمْ عَلَيْهِ وَعَلَيْهِمْ كَثِيرًا] كَثِيرًا❁ صَلِّ وَسَلِّمْ يَا رَبِّ عَلَى حَبِيبِكَ مُحَمَّدٍ وَعَلَى جَمِيعِ الْأَنْبِيَاءِ وَالْمُرْسَلِينَ❁ وَعَلَى آلِ كُلٍّ وَصَحْبِ كُلٍّ أَجْمَعِينَ، آمِينَ، وَالْحَمْدُ لِلّٰهِ رَبِّ الْعَالَمِينَ❁",
        "turkish": "Bismillâhirrahmânirrahîm.",
        "meaning": "Bu duâdan sonra \"Âyetü'l Kürsî\" okunur:"
      },
      {
        "id": "asr-7",
        "title": "Allâhu lâ ilâhe illâ huve’l-Hayyu’l-Kayy…",
        "repeat": 1,
        "arabic": "أَلْفُ أَلْفِ صَلَاةٍ وَأَلْفُ أَلْفِ سَلَامٍ عَلَيْكَ يَا رَسُولَ اللّٰهِ❁",
        "turkish": "Allâhu lâ ilâhe illâ huve’l-Hayyu’l-Kayyûm, lâ te’huzuhû sinetun ve lâ nevm, lehû mâ fi’s-semâvâti ve mâ fi’l-ard, men ze’llezî yeşfe’u ‘indehû illâ bi iznih, ye’lemu mâ beyne eydîhim ve mâ halfehum, ve lâ yuhîtûne bi şey’in min ‘ilmihî illâ bimâ şâ’, vesi’a kursiyyuhu’s-semâvâti ve’l-ard, ve lâ ye’ûduhû hifzuhumâ ve huve’l-‘Aliyyu’l-‘Azîm."
      },
      {
        "id": "asr-8a",
        "title": "Sübhânallâh",
        "repeat": 33,
        "arabic": "سُبْحَانَ اللّٰهِ",
        "turkish": "Sübhânallâh",
        "meaning": "Subhânellâhi bukraten ve esîlâ"
      },
      {
        "id": "asr-8b",
        "title": "Elhamdülillâh",
        "repeat": 33,
        "arabic": "اَلْحَمْدُ لِلّٰهِ",
        "turkish": "Elhamdülillâh",
        "meaning": "Elhamdulillâhi hamden kesîrâ"
      },
      {
        "id": "asr-8c",
        "title": "Allâhu Ekber",
        "repeat": 33,
        "arabic": "اَللّٰهُ أَكْبَرُ",
        "turkish": "Allâhu Ekber",
        "meaning": "Allâhu Ekberu kebîrâ"
      },
      {
        "id": "asr-9",
        "title": "Lâ ilâhe illallâhu vahdehû",
        "repeat": 1,
        "arabic": "لَا إِلٰهَ إِلَّا اللّٰهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ وَإِلَيْهِ الْمَصِيرُ",
        "turkish": "Lâ ilâhe illallâhu vahdehû lâ şerîke leh, lehu’l-mulku ve lehu’l-hamdu ve huve ‘alâ kulli şey’in kadîr ve ileyhi’l-masîr."
      },
      {
        "id": "asr-9b",
        "title": "Lâ ilâhe illallâh",
        "repeat": 33,
        "arabic": "لَا إِلٰهَ إِلَّا اللّٰهُ",
        "turkish": "Lâ ilâhe illallâh",
        "meaning": "Fa’lem ennehû — 33. seferde \"Muhammedu’r-Rasûlullahi sallâllâhu te’âlâ aleyhi ve sellem\" ilave edilir."
      },
      {
        "id": "asr-10",
        "title": "İnne’llâhe ve melâiketehû",
        "repeat": 1,
        "arabic": "بِسْـــــمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيـمِ ﴿إِنَّ اللّٰهَ وَمَلَائِكَتَهُ يُصَلُّونَ عَلَى النَّبِيِّ يَا أَيُّهَا الَّذِينَ آمَنُوا صَلُّوا عَلَيْهِ وَسَلِّمُوا تَسْلِيمًا﴾ لَبَّيْكَ",
        "turkish": "Bismillâhirrahmânirrahîm. İnne’llâhe ve melâiketehû yusallûne ‘ale’n-nebiyy, yâ eyyuhe’llezîne âmenû sallû aleyhi ve sellimû teslîmâ, lebbeyk."
      },
      {
        "id": "asr-11",
        "title": "Zikir (3×)",
        "repeat": 3,
        "arabic": "أَجِرْنَا مِنَ النَّارِ بِعَفْوِكَ يَا رَحْمٰنُ❁",
        "turkish": "Allâhumme salli ‘alâ seyyidinâ Muhammedin ve ‘alâ âl-i seyyidinâ Muhammed, bi ‘adedi kulli dâin ve devâin ve bârik ve sellim ‘aleyhi ve ‘aleyhim kesîrân kesîrâ."
      },
      {
        "id": "asr-12",
        "title": "Salli ve sellim Yâ Rabbi ‘alâ habîbike M…",
        "repeat": 1,
        "arabic": "سُبْحَانَكَ يَا رَحِيمُ تَعَالَيْتَ يَا كَرِيمُ\nأَجِرْنَا مِنَ النَّارِ بِعَفْوِكَ يَا رَحْمٰنُ❁",
        "turkish": "Salli ve sellim Yâ Rabbi ‘alâ habîbike Muhammedin ve ‘alâ cemî’i’l-enbiyâi ve’l-murselîn, ve ‘alâ âl’-i kullin ve sahbi kullin ecma’în, âmîn ve’l-hamdu li’llâhi Rabbi’l-‘alemîn. Elfu elfi salâtin ve elfu elfi selâmin ‘aleyke Yâ Râsulâllâh"
      },
      {
        "id": "asr-13",
        "title": "Elfu elfi salâtin ve elfu elfi selâmin ‘…",
        "repeat": 1,
        "arabic": "سُبْحَانَكَ يَا حَمِيدُ تَعَالَيْتَ يَا حَكِيمُ\nأَجِرْنَا مِنَ النَّارِ بِعَفْوِكَ يَا رَحْمٰنُ❁",
        "turkish": "Elfu elfi salâtin ve elfu elfi selâmin ‘aleyke Yâ Habîballâh Elfu elfi salâtin ve elfu elfi selâmin ‘aleyke Yâ Emîne vahyillâh."
      },
      {
        "id": "asr-14",
        "title": "Allâhumme salli ve sellim ve bârik ‘alâ …",
        "repeat": 1,
        "arabic": "سُبْحَانَكَ يَا مَجِيدُ تَعَالَيْتَ يَا مَلِكُ",
        "turkish": "Allâhumme salli ve sellim ve bârik ‘alâ seyyidinâ Muhammedin ve ‘alâ ‘âlihî ve ashâbih, bi ‘adedi evrâki’l-eşcâr, ve emvâci’l-bihâr, ve katerâti’l-emtâr. Vağfir lenâ ve’rhamnâ ve’ltuf binâ Yâ İlâhenâ bi kulli salâtin minhâ şehadeh, eşhedu en lâ ilâhe illa’llâh, ve eşhedu enne Muhammede’r-Rasûlullahi sallallâhu te’âlâ ‘aleyhi ve sellem:"
      },
      {
        "id": "asr-15",
        "title": "Tercümân-ı İsm-i A'zam Duâsı",
        "repeat": 1,
        "arabic": "أَجِرْنَا مِنَ النَّارِ بِعَفْوِكَ يَا رَحْمٰنُ❁\nسُبْحَانَكَ يَا قُدُّوسُ تَعَالَيْتَ يَا سَلَامُ\nأَجِرْنَا مِنَ النَّارِ بِعَفْوِكَ يَا رَحْمٰنُ❁\nسُبْحَانَكَ يَا مُؤْمِنُ تَعَالَيْتَ يَا مُهَيْمِنُ",
        "turkish": "Bismillâhirrahmânirrahîm Subhâneke Yâ Allah te'âleyte Yâ Rahmân ecirnâ mine'n-nâr bi 'afvike Yâ Rahmân Subhâneke Yâ Rahîm te'âleyte Yâ Kerîm ecirnâ mine'n-nâr bi 'afvike Yâ Rahmân Subhâneke Yâ Hamîd te'âleyte Yâ Hakîm ecirnâ mine'n-nâr bi 'afvike Yâ Rahmân",
        "meaning": "Tercümân-ı İsm-i A'zam Duâsı:"
      },
      {
        "id": "asr-16",
        "title": "Subhâneke Yâ Mecîd te'âleyte Yâ Melik ec…",
        "repeat": 1,
        "arabic": "أَجِرْنَا مِنَ النَّارِ بِعَفْوِكَ يَا رَحْمٰنُ❁\nسُبْحَانَكَ يَا عَزِيزُ تَعَالَيْتَ يَا جَبَّارُ\nأَجِرْنَا مِنَ النَّارِ بِعَفْوِكَ يَا رَحْمٰنُ❁",
        "turkish": "Subhâneke Yâ Mecîd te'âleyte Yâ Melik ecirnâ mine'n-nâr bi 'afvike Yâ Rahmân Subhâneke Yâ Kuddûs te'âleyte Yâ Selâm ecirnâ mine'n-nâr bi 'afvike Yâ Rahmân Subhâneke Yâ Mu'min te'âleyte Yâ Muheymin ecirnâ mine'n-nâr bi 'afvike Yâ Rahmân"
      },
      {
        "id": "asr-17",
        "title": "Subhâneke Yâ Azîz te'âleyte Yâ Cebbâr ec…",
        "repeat": 1,
        "arabic": "سُبْحَانَكَ يَا مُتَكَبِّرُ تَعَالَيْتَ يَا خَالِقُ\nأَجِرْنَا مِنَ النَّارِ بِعَفْوِكَ يَا رَحْمٰنُ❁\nسُبْحَانَكَ يَا أَوَّلُ تَعَالَيْتَ يَا آخِرُ",
        "turkish": "Subhâneke Yâ Azîz te'âleyte Yâ Cebbâr ecirnâ mine'n-nâr bi 'afvike Yâ Rahmân Subhâneke Yâ Mutekebbir te'âleyte Yâ Hâlik ecirnâ mine'n-nâr bi 'afvike Yâ Rahmân Subhâneke Yâ Evvel te'âleyte Yâ Âhir ecirnâ mine'n-nâr bi 'afvike Yâ Rahmân"
      },
      {
        "id": "asr-18",
        "title": "Subhâneke Yâ Zâhir te'âleyte Yâ Bâtın ec…",
        "repeat": 1,
        "arabic": "أَجِرْنَا مِنَ النَّارِ بِعَفْوِكَ يَا رَحْمٰنُ❁\nسُبْحَانَكَ يَا ظَاهِرُ تَعَالَيْتَ يَا بَاطِنُ\nأَجِرْنَا مِنَ النَّارِ بِعَفْوِكَ يَا رَحْمٰنُ❁",
        "turkish": "Subhâneke Yâ Zâhir te'âleyte Yâ Bâtın ecirnâ mine'n-nâr bi 'afvike Yâ Rahmân Subhâneke Yâ Bâri' te'âleyte Yâ Musavvir ecirnâ mine'n-nâr bi 'afvike Yâ Rahmân Subhâneke Yâ Tevvâb te'âleyte Yâ Vehhâb ecirnâ mine'n-nâr bi 'afvike Yâ Rahmân"
      },
      {
        "id": "asr-19",
        "title": "Subhâneke Yâ Bâis te'âleyte Yâ Vâris eci…",
        "repeat": 1,
        "arabic": "سُبْحَانَكَ يَا بَارِئُ تَعَالَيْتَ يَا مُصَوِّرُ\nأَجِرْنَا مِنَ النَّارِ بِعَفْوِكَ يَا رَحْمٰنُ❁\nسُبْحَانَكَ يَا تَوَّابُ تَعَالَيْتَ يَا وَهَّابُ",
        "turkish": "Subhâneke Yâ Bâis te'âleyte Yâ Vâris ecirnâ mine'n-nâr bi 'afvike Yâ Rahmân Subhâneke Yâ Kadîm te'âleyte Yâ Mukîm ecirnâ mine'n-nâr bi 'afvike Yâ Rahmân Subhâneke Yâ Ferd te'âleyte Yâ Vitr ecirnâ mine'n-nâr bi 'afvike Yâ Rahmân"
      },
      {
        "id": "asr-20",
        "title": "Subhâneke Yâ Nûr te'âleyte Yâ Settâr eci…",
        "repeat": 1,
        "arabic": "أَجِرْنَا مِنَ النَّارِ بِعَفْوِكَ يَا رَحْمٰنُ❁\nسُبْحَانَكَ يَا بَاعِثُ تَعَالَيْتَ يَا وَارِثُ\nأَجِرْنَا مِنَ النَّارِ بِعَفْوِكَ يَا رَحْمٰنُ❁",
        "turkish": "Subhâneke Yâ Nûr te'âleyte Yâ Settâr ecirnâ mine'n-nâr bi 'afvike Yâ Rahmân Subhâneke Yâ Celîl te'âleyte Yâ Cemîl ecirnâ mine'n-nâr bi 'afvike Yâ Rahmân Subhâneke Yâ Kâhir te'âleyte Yâ Kâdir ecirnâ mine'n-nâr bi 'afvike Yâ Rahmân"
      },
      {
        "id": "asr-21",
        "title": "Subhâneke Yâ Melik te'âleyte Yâ Muktedir…",
        "repeat": 1,
        "arabic": "سُبْحَانَكَ يَا قَدِيمُ تَعَالَيْتَ يَا مُقِيمُ\nأَجِرْنَا مِنَ النَّارِ بِعَفْوِكَ يَا رَحْمٰنُ❁\nسُبْحَانَكَ يَا فَرْدُ تَعَالَيْتَ يَا وِتْرُ",
        "turkish": "Subhâneke Yâ Melik te'âleyte Yâ Muktedir ecirnâ mine'n-nâr bi 'afvike Yâ Rahmân Subhâneke Yâ 'Alîm te'âleyte Yâ 'Allâm ecirnâ mine'n-nâr bi 'afvike Yâ Rahmân Subhâneke Yâ 'Azîm te'âleyte Yâ Ğafûr ecirnâ mine'n-nâr bi 'afvike Yâ Rahmân"
      },
      {
        "id": "asr-22",
        "title": "Subhâneke Yâ Halîm te'âleyte Yâ Vedûd ec…",
        "repeat": 1,
        "arabic": "أَجِرْنَا مِنَ النَّارِ بِعَفْوِكَ يَا رَحْمٰنُ❁\nسُبْحَانَكَ يَا نُورُ تَعَالَيْتَ يَا سَتَّارُ\nأَجِرْنَا مِنَ النَّارِ بِعَفْوِكَ يَا رَحْمٰنُ❁",
        "turkish": "Subhâneke Yâ Halîm te'âleyte Yâ Vedûd ecirnâ mine'n-nâr bi 'afvike Yâ Rahmân Subhâneke Yâ Şehîd te'âleyte Yâ Şâhid ecirnâ mine'n-nâr bi 'afvike Yâ Rahmân Subhâneke Yâ Kebîr te'âleyte Yâ Mute'âl ecirnâ mine'n-nâr bi 'afvike Yâ Rahmân"
      },
      {
        "id": "asr-23",
        "title": "Subhâneke Yâ Nûr te'âleyte Yâ Latîf ecir…",
        "repeat": 1,
        "arabic": "سُبْحَانَكَ يَا جَلِيلُ تَعَالَيْتَ يَا جَمِيلُ\nأَجِرْنَا مِنَ النَّارِ بِعَفْوِكَ يَا رَحْمٰنُ❁\nسُبْحَانَكَ يَا قَاهِرُ تَعَالَيْتَ يَا قَادِرُ",
        "turkish": "Subhâneke Yâ Nûr te'âleyte Yâ Latîf ecirnâ mine'n-nâr bi 'afvike Yâ Rahmân Subhâneke Yâ Semî' te'âleyte Yâ Kefîl ecirnâ mine'n-nâr bi 'afvike Yâ Rahmân Subhâneke Yâ Karîb te'âleyte Yâ Basîr ecirnâ mine'n-nâr bi 'afvike Yâ Rahmân"
      },
      {
        "id": "asr-24",
        "title": "Subhâneke Yâ Hakk te'âleyte Yâ Mubîn eci…",
        "repeat": 1,
        "arabic": "أَجِرْنَا مِنَ النَّارِ بِعَفْوِكَ يَا رَحْمٰنُ❁\nسُبْحَانَكَ يَا مَلِيكُ تَعَالَيْتَ يَا مُقْتَدِرُ\nأَجِرْنَا مِنَ النَّارِ بِعَفْوِكَ يَا رَحْمٰنُ❁",
        "turkish": "Subhâneke Yâ Hakk te'âleyte Yâ Mubîn ecirnâ mine'n-nâr bi 'afvike Yâ Rahmân Subhâneke Yâ Raûf te'âleyte Yâ Rahîm ecirnâ mine'n-nâr bi 'afvike Yâ Rahmân Subhâneke Yâ Tâhir te'âleyte Yâ Mutahhir ecirnâ mine'n-nâr bi 'afvike Yâ Rahmân"
      },
      {
        "id": "asr-25",
        "title": "Subhâneke Yâ Mucemmil te'âleyte Yâ Mufad…",
        "repeat": 1,
        "arabic": "سُبْحَانَكَ يَا عَلِيمُ تَعَالَيْتَ يَا عَلَّامُ\nأَجِرْنَا مِنَ النَّارِ بِعَفْوِكَ يَا رَحْمٰنُ❁\nسُبْحَانَكَ يَا عَظِيمُ تَعَالَيْتَ يَا غَفُورُ",
        "turkish": "Subhâneke Yâ Mucemmil te'âleyte Yâ Mufaddil ecirnâ mine'n-nâr bi 'afvike Yâ Rahmân Subhâneke Yâ Muzhir te'âleyte Yâ Mun'im ecirnâ mine'n-nâr bi 'afvike Yâ Rahmân Subhâneke Yâ Deyyân te'âleyte Yâ Sultân ecirnâ mine'n-nâr bi 'afvike Yâ Rahmân"
      },
      {
        "id": "asr-26",
        "title": "Subhâneke Yâ Hannân te'âleyte Yâ Mennân …",
        "repeat": 1,
        "arabic": "أَجِرْنَا مِنَ النَّارِ بِعَفْوِكَ يَا رَحْمٰنُ❁\nسُبْحَانَكَ يَا حَلِيمُ تَعَالَيْتَ يَا وَدُودُ\nأَجِرْنَا مِنَ النَّارِ بِعَفْوِكَ يَا رَحْمٰنُ❁",
        "turkish": "Subhâneke Yâ Hannân te'âleyte Yâ Mennân ecirnâ mine'n-nâr bi 'afvike Yâ Rahmân Subhâneke Yâ Ehad te'âleyte Yâ Samed ecirnâ mine'n-nâr bi 'afvike Yâ Rahmân Subhâneke Yâ Hayy te'âleyte Yâ Kayyûm ecirnâ mine'n-nâr bi 'afvike Yâ Rahmân"
      },
      {
        "id": "asr-27",
        "title": "Subhâneke Yâ Adl te'âleyte Yâ Hakem ecir…",
        "repeat": 1,
        "arabic": "سُبْحَانَكَ يَا شَهِيدُ تَعَالَيْتَ يَا شَاهِدُ\nأَجِرْنَا مِنَ النَّارِ بِعَفْوِكَ يَا رَحْمٰنُ❁",
        "turkish": "Subhâneke Yâ Adl te'âleyte Yâ Hakem ecirnâ mine'n-nâr bi 'afvike Yâ Rahmân Subhâneke Yâ Ferd te'âleyte Yâ Kuddûs ecirnâ mine'n-nâr bi 'afvike Yâ Rahmân"
      },
      {
        "id": "asr-28",
        "title": "Sonra eller yukarı kaldırılır ve şöyle duâ edilir",
        "repeat": 1,
        "arabic": "سُبْحَانَكَ يَا كَبِيرُ تَعَالَيْتَ يَا مُتَعَالِ",
        "turkish": "Âmîn. Subhâneke âhiyyen şerâhiyyen te’aleyte lâ ilâhe illâ ente ecirnâ ve ecir Üstâzenâ ve Hocaefendi ve vâlidînâ ve rufekâenâ ve ecdâdenâ ve ceddâtinâ ve e’mâmenâ ve ‘ammâtinâ ve ehvâlenâ ve hâlâtinâ ve ihvânenâ ve ehavâtinâ ve ekribâena ve esdikâenâ ve sadâikanâ ve ehbâbenâ ve ehibbâenâ’l mu’minîne ve’l-mu’minâti ve’l-muslimîne ve’l-muslimâti fî hidmetinâ fî kulli enhâi’l-‘âlem ve fî kulli nevâhi’l-hayâti ve cemî’a tullâbi’n-nûri mine’n-nâr.",
        "meaning": "Sonra eller yukarı kaldırılır ve şöyle duâ edilir:"
      },
      {
        "id": "asr-29",
        "title": "Burada avuç içleri aşağı çevirilerek duâya devam edi",
        "repeat": 1,
        "arabic": "أَجِرْنَا مِنَ النَّارِ بِعَفْوِكَ يَا رَحْمٰنُ❁",
        "turkish": "Ve min kulli nâr, vehfeznâ min şerri’n-nefsi ve’ş-şeytân, ve min şerri’l-cinni ve’l-insân, ve min şerri’l-bid’ati ve’d-dalâlâti ve’l-ilhâdi ve’t-tuğyân.",
        "meaning": "Burada avuç içleri aşağı çevirilerek duâya devam edilir:"
      },
      {
        "id": "asr-30",
        "title": "denildikten sonra avuç içleri tekrar yukarı çevirile",
        "repeat": 1,
        "arabic": "سُبْحَانَكَ يَا نُورُ تَعَالَيْتَ يَا لَطِيفُ",
        "turkish": "Bi afvike Yâ Mucîr, bi fadlike Yâ Ğaffâr, birahmetike Yâ Erhame’r-râhimîn. Allâhumme edhilne’l-cennete me’a’l-ebrâr bi şefâ’ati nebiyyike’l-muhtâr, ve âlihi’l-ethâr, ve eshâbihi’l-ahyâr, ve sellim mâ dâme’l-leylu ve’n-nehâr, Âmîn, ve’l-hamdu lillâhi Rabbi’l-‘âlemîn.",
        "meaning": "denildikten sonra avuç içleri tekrar yukarı çevirilerek duâya devam edilir:"
      },
      {
        "id": "asr-31",
        "title": "Bundan sonra Nebe’ Sûresinin 31 ila 40. âyetleri oku",
        "repeat": 1,
        "arabic": "أَجِرْنَا مِنَ النَّارِ بِعَفْوِكَ يَا رَحْمٰنُ❁\nسُبْحَانَكَ يَا سَمِيعُ تَعَالَيْتَ يَا كَفِيلُ",
        "turkish": "E’ûzu bi’llahi mine’ş-şeytânirracîm Bismillâhirrahmânirrahîm",
        "meaning": "Bundan sonra Nebe’ Sûresinin 31 ila 40. âyetleri okunur:"
      },
      {
        "id": "asr-32",
        "title": "İnne li’l-muttekîne mefâzâ, hadâika ve e…",
        "repeat": 1,
        "arabic": "أَجِرْنَا مِنَ النَّارِ بِعَفْوِكَ يَا رَحْمٰنُ❁",
        "turkish": "İnne li’l-muttekîne mefâzâ, hadâika ve e’nâba, ve kevâ’ibe etrâba, ve ke’sen dihâkâ, lâ yesme’ûne fîhâ leğven ve lâ kizzâbâ, cezâen min Rabbike atâen hisâba, Rabbi’s-semâvâti ve’l-‘ardi ve mâ beynehumâ’r-Rahmâni lâ yemlikûne minhu hitâbâ, yevme yekûmu’r-rûhu ve’l-melâiketu saffen lâ yetekellemûne illâ men ezine lehu’r-Rahmânu ve kâle savâbâ, zâlike’l-yevmu’l-hakk, fe men şâe’t-tehaze ilâ Rabbihî meâbâ, innâ enzernâkum azâben karîbâ, yevme yenzuru’l-mer’u mâ kaddemet yedâhu ve yekûlu’l-kâfiru yâ leytenî kuntu turâbâ."
      },
      {
        "id": "asr-33",
        "title": "Sadekallahu’l-‘Azîm.",
        "repeat": 1,
        "arabic": "سُبْحَانَكَ يَا قَرِيبُ تَعَالَيْتَ يَا بَصِيرُ",
        "turkish": "Sadekallahu’l-‘Azîm."
      }
    ]
  },
  "maghrib": {
    "label": "Akşam",
    "subtitle": "Akşam namazı tesbihatı",
    "steps": [
      {
        "id": "maghrib-1",
        "title": "Estağfirullâh",
        "repeat": 3,
        "arabic": "أَسْتَغْفِرُ اللّٰهَ",
        "turkish": "Estağfirullâh",
        "meaning": "Akşam namazının farzı kılınıp selâm verildikten sonra:"
      },
      {
        "id": "maghrib-2",
        "title": "Allâhumme ente’s-selâmu ve minke’s-selâm…",
        "repeat": 1,
        "arabic": "اَللّٰهُمَّ أَنْتَ السَّلَامُ وَمِنْكَ السَّلَامُ، تَبَارَكْتَ يَا ذَا الْجَلَالِ وَالْإِكْرَامِ❁",
        "turkish": "Allâhumme ente’s-selâmu ve minke’s-selâm, tebârakte Yâ Ze’l-Celâli ve’l İkrâm."
      },
      {
        "id": "maghrib-3",
        "title": "denir ve eller kaldırılarak \"Salâten Tüncînâ\" (Salat",
        "repeat": 1,
        "arabic": "اَللّٰهُمَّ صَلِّ عَلَى سَيِّدِنَا مُحَمَّدٍ وَعَلىَ آلِ سَيِّدِنَا مُحَمَّدٍ، صَلَاةً تُنْجِينَا بِهَا مِنْ جَمِيعِ الْأَهْوَالِ وَالْأَفَاتِ، وَتَقْضِى لَنَا بِهَا جَمِيعَ الْحَاجَاتِ، وَتُطَهِّرُنَا بِهَا مِنْ جَمِيعِ السَّيِّئَاتِ، وَتَرْفَعُنَا بِهَا عِنْدَكَ أَعْلَى الدَّرَجَاتِ، وَتُبَلِّغُنَا بِهَا أَقْصَى الْغَايَاتِ، مِنْ جَمِيعِ الْخَيْرَاتِ فِي الْحَيَاةِ وَبَعْدَ الْمَمَاتِ، آمِينَ يَا مُجِيبَ الدَّعَوَاتِ، وَالْحَمْدُ لِلّٰهِ رَبِّ الْعَالَمِينَ❁\n[لَا إِلٰهَ إِلَّا اللّٰهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ ولَهُ الْحَمْدُ، وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ]\n\"لَا إِلٰهَ إِلَّا اللّٰهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ، يُحْيِي وَيُمِيتُ، وَهُوَ حَيٌّ لَا يَمُوتُ، بِيَدِهِ الْخَيْرُ، وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ وَإِلَيْهِ الْمَصِيرُ\"\n[اَللّٰهُمَّ أَجِرْنَا مِنَ النَّارِ]❁",
        "turkish": "Allâhumme salli ‘alâ seyyidinâ Muhammedin ve ‘alâ âl-i seyyidinâ Muhammed. Salâten tuncînâ bihâ min cemî’i’l-ehvâli ve’l-‘âfât. Ve takdî lenâ bihâ cemî’a’l-hâcât. Ve tutahhirunâ bihâ min cemî’i’s-seyyiât.",
        "meaning": "denir ve eller kaldırılarak \"Salâten Tüncînâ\" (Salat-ı Münciye) okunur:"
      },
      {
        "id": "maghrib-4",
        "title": "Ve terfe’unâ bihâ ‘indeke a’le’d-derecât…",
        "repeat": 1,
        "arabic": "اَللّٰهُمَّ أَجِرْنَا مِنْ كُلِّ نَارٍ❁\nاَللّٰهُمَّ أَجِرْنَا مِنَ الْفِتْنَةِ الدِّينِيَّةِ وَالدُّنْيَوِيَّةِ❁\nاَللّٰهُمَّ أَجِرْنَا مِنْ فِتْنَةِ آخِرِ الزَّمَانِ❁",
        "turkish": "Ve terfe’unâ bihâ ‘indeke a’le’d-derecât. Ve tubelliğunâ bihâ aksa’l-ğâyât, min cemî’i’l-hayrâti fi’l-hayâti ve be’de’l-memât. Âmîn Yâ Mucîbe’d-de’avât, ve’l-hamdu lillâhi Rabbi’l ‘âlemîn."
      },
      {
        "id": "maghrib-5",
        "title": "Zikir (9×)",
        "repeat": 9,
        "arabic": "اَللّٰهُمَّ أَجِرْنَا مِنْ فِتْنَةِ الْمَسِيحِ الدَّجَّالِ وَالسُّفْيَانِ❁",
        "turkish": "Lâ ilâhe illallâhu vahdehû lâ şerîke leh, lehu’l-mulku ve lehu’l-hamdu ve huve ‘alâ kulli şey’in Kadîr.",
        "meaning": "Sünnetten sonra \"Âmennâ biennehû\" denilir, ardından şu cümle-i tevhid söylenir:"
      },
      {
        "id": "maghrib-6",
        "title": "Onuncusunda ise;",
        "repeat": 1,
        "arabic": "اَللّٰهُمَّ أَجِرْنَا مِنَ الضَّلَالَاتِ وَالْبِدْعِيَّاتِ وَالْبَلِيَّاتِ❁",
        "turkish": "Lâ ilâhe illallâhu vahdehû lâ şerîke leh, lehu’l-mulku ve lehu’l-hamdu yuhyî ve yumît, ve huve hayyun lâ yemût, biyedihi’l-hayr, ve huve ‘alâ kulli şey’in Kadîrun ve ileyhi’l masîr.",
        "meaning": "Onuncusunda ise;"
      },
      {
        "id": "maghrib-7",
        "title": "Allâhumme ecirnâ mine’n-nâr",
        "repeat": 7,
        "arabic": "اَللّٰهُمَّ أَجِرْنَا مِنْ شَرِّ النَّفْسِ الْأَمَّارَةِ❁",
        "turkish": "Allâhumme ecirnâ mine’n-nâr",
        "meaning": "denildikten sonra, eller duâ için kaldırılır ve (avuç içleri yere bakar şekilde) aşağıdaki \"Ecirnâ\" istiâzeleri okunur:"
      },
      {
        "id": "maghrib-8",
        "title": "Allâhumme ecirnâ min kulli nâr",
        "repeat": 1,
        "arabic": "اَللّٰهُمَّ أَجِرْنَا مِنْ شُرُورِ النُّفُوسِ الْأَمَّارَاتِ الْفِرْعَوْنِيَّةِ❁\nاَللّٰهُمَّ أَجِرْنَا مِنْ شَرِّ النِّسَاءِ❁\nاَللّٰهُمَّ أَجِرْنَا مِنْ بَلَاءِ النِّسَاءِ❁\nاَللّٰهُمَّ أَجِرْنَا مِنْ فِتْنَةِ النِّسَاءِ❁",
        "turkish": "Allâhumme ecirnâ min kulli nâr Allâhumme ecirnâ mine’l-fitneti’d-dînîyyeti ve’d-dünyeviyyeh Allâhumme ecirnâ min fitneti âhiri’z-zamân Allâhumme ecirnâ min fitneti’l-mesîhi’deccâli ve’s-sufyân"
      },
      {
        "id": "maghrib-9",
        "title": "Allâhumme ecirnâ mine’d-dalâlâti ve’l-bi…",
        "repeat": 1,
        "arabic": "اَللّٰهُمَّ أَجِرْنَا مِنْ عَذَابِ الْقَبْرِ❁\nاَللّٰهُمَّ أَجِرْنَا مِنْ عَذَابِ يَوْمِ الْقِيَامَةِ❁\nاَللّٰهُمَّ أَجِرْنَا مِنْ عَذَابِ جَهَنَّمَ❁\nاَللّٰهُمَّ أَجِرْنَا مِنْ عَذَابِ قَهْرِكَ❁",
        "turkish": "Allâhumme ecirnâ mine’d-dalâlâti ve’l-bid’iyyâti ve’l-beliyyât Allâhumme ecirnâ min şerri’n-nefsi’l emmârah Allâhumme ecirnâ min şurûri’n-nufûsi’l-emmârati’l-fir’avniyyeh Allâhumme ecirnâ min şerri’n-nisâ’"
      },
      {
        "id": "maghrib-10",
        "title": "Allâhumme ecirnâ min belâi’n-nisâ’",
        "repeat": 1,
        "arabic": "اَللّٰهُمَّ أَجِرْنَا مِنْ نَارِ قَهْرِكَ❁\nاَللّٰهُمَّ أَجِرْنَا مِنْ عَذَابِ الْقَبْرِ وَالنِّيرَانِ❁\nاَللّٰهُمَّ أَجِرْنَا مِنَ الرِّيَاءِ وَالسُّمْعَةِ وَالْعُجُبِ وَالْفَخْرِ❁\nاَللّٰهُمَّ أَجِرْنَا مِنْ تَجَاوُزِ الْمُلْحِدِينَ❁",
        "turkish": "Allâhumme ecirnâ min belâi’n-nisâ’ Allâhumme ecirnâ min fitneti’n-nisâ’ Allâhumme ecirnâ min azâbi’l-kabr Allâhumme ecirnâ min azâbi yevmi'l-kıyâmeh"
      },
      {
        "id": "maghrib-11",
        "title": "Allâhumme ecirnâ min azâbi cehennem",
        "repeat": 1,
        "arabic": "اَللّٰهُمَّ أَجِرْنَا مِنْ شَرِّ الْمُنَافِقِينَ❁\nاَللّٰهُمَّ أَجِرْنَا مِنْ فِتْنَةِ الْفَاسِقِينَ❁\nاَللّٰهُمَّ أَجِرْنَا وَأَجِرْ أُسْتَاذَنَا وَخُوجَا أَفَنْدِي وَوَالِدِينَا وَرُفَقَائَنَا وَأَجْدَادَنَا وَجَدَّاتِنَا وَأَعْمَامَنَا وَعَمَّاتِنَا وَأَخْوَالَنَا وَخَالَاتِنَا وَإِخْوَانَنَا وَأَخَوَاتِنَا وَأَقْرِبَائَنَا وَأَصْدِقَائَنَا وَصَدَائِقَنَا وَأَحْبَابَنَا وَأَحِبَّائَنَا الْمُؤْمِنِينَ وَالْمُؤْمِنَاتِ وَالْمُسْلِمِينَ وَالْمُسْلِمَاتِ فِي خِدْمَتِنَا فِي كُلِّ أَنْحَاءِ الْعَالَمِ وَفِي كُلِّ نَوَاحِي الْحَيَاةِ وَجَمِيعَ طُلَّابِ النُّورِ مِنَ النَّارِ، وَمِنْ كُلِّ نَارٍ؛\nبِعَفْوِكَ يَا مُجِيرُ، بِفَضْلِكَ يَا غَفَّارُ، بِرَحْمَتِكَ يَا أَرْحَمَ الرَّاحِمِينَ❁[اَللّٰهُمَّ أَدْخِلْنَا الْجَنَّةَ مَعَ الْأَبْرَارِ]، بِشَفَاعَةِ نَبِيِّكَ الْمُخْتَارِ، وَآلِهِ الْأَطْهَارِ، وَأَصْحَابِهِ الْأَخْيَارِ، وَسَلِّمْ مَا دَامَ اللَّيْلُ وَالنَّهَارُ، آمِينَ، وَالْحَمْدُ لِلّٰهِ رَبِّ الْعَالَمِينَ❁",
        "turkish": "Allâhumme ecirnâ min azâbi cehennem Allâhumme ecirnâ min azâbi kahrik Allâhumme ecirnâ min nâri kahrik Allâhumme ecirnâ min azâbi’l-kabri ve’n-nîrân"
      },
      {
        "id": "maghrib-12",
        "title": "Allâhumme ecirnâ mine’r-riyâ’i ve’s-sum’…",
        "repeat": 1,
        "arabic": "سُبْحَانَ اللّٰهِ وَالْحَمْدُ ِلِلّٰهِ وَلَا إِلٰهَ إِلَّا اللّٰهُ وَاللّٰهُ أَكْبَرُ، وَلَاحَوْلَ وَلَا قُوَّةَ إِلَّا بِاللّٰهِ الْعَلِيِّ الْعَظِيمِ❁\nبِسْـــــمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيـمِ\n﴿اَللّٰهُ لَا إِلَهَ إِلَّا هُوَ الْحَيُّ القَيُّومُ، لَا تَأْخُذُهُ سِنَةٌ وَلَا نَوْمٌ، لَهُ مَا فِي السَّمَاوَاتِ وَمَا فِي الْأَرْضِ، مَنْ ذَا الَّذِي يَشْفَعُ عِنْدَهُ إِلَّا بِإِذْنِهِ، يَعْلَمُ مَا بَيْنَ أَيْدِيهِمْ وَمَا خَلْفَهُمْ، وَلَا يُحِيطُونَ بِشَيْءٍ مِنْ عِلْمِهِ إِلَّا بِمَا شَآءَ، وَسِعَ كُرْسِيُّهُ السَّمَاوَاتِ وَالْأَرْضَ، وَلَا يَؤُدُهُ حِفْظُهُمَا وَهُوَ الْعَلِيُّ الْعَظِيمُ﴾❁\nسُبْحَانَ اللّٰهِ بُكْرَةً وَأَصِيلًا ﴿سُبْحَانَ اللّٰهِ﴾",
        "turkish": "Allâhumme ecirnâ mine’r-riyâ’i ve’s-sum’ati ve’l-ucubi ve’l-fahr Allâhumme ecirnâ min tecâvuzi’l-mulhidîn Allâhumme ecirnâ min şerri’l-munafikîn Allâhumme ecirnâ min fitneti’l-fasikîn."
      },
      {
        "id": "maghrib-13",
        "title": "Allahumme ecirnâ ve ecir Üstâzenâ ve Hoc…",
        "repeat": 1,
        "arabic": "اَلْحَمْدُ لِلّٰهِ حَمْدًا كَثِيرًا ﴿اَلْحَمْدُ لِلّٰهِ﴾",
        "turkish": "Allahumme ecirnâ ve ecir Üstâzenâ ve Hocaefendi ve vâlidînâ ve rufekâenâ ve ecdâdenâ ve ceddâtinâ ve e’mâmenâ ve ‘ammâtina ve ahvâlenâ ve hâlâtinâ ve ihvânenâ ve ahavâtinâ ve ekribâenâ ve esdikâenâ ve sadâikanâ ve ahbâbenâ ve ehibbâena’l-mu’minîne ve’l-mu’minât ve’l-muslimîne ve’l-muslimât fî hidmetinâ fî kulli enhâi’l-‘âlem ve fî kulli nevâhi’l-hayât(h) ve cemî’a tullâbi’n-nûri mine’n-nâr ve min kulli nâr."
      },
      {
        "id": "maghrib-14",
        "title": "Avuç içleri yukarı çevirilerek istiâzeye devam edili",
        "repeat": 1,
        "arabic": "اللّٰهُ أَكْبَرُ كَبِيرًا ﴿اللّٰهُ أَكْبَرُ﴾",
        "turkish": "Bi ‘afvike Yâ Mucîr, bi fadlike Yâ Ğaffâr, bi rahmetike Yâ Erhame’r-Râhimîn.",
        "meaning": "Avuç içleri yukarı çevirilerek istiâzeye devam edilir:"
      },
      {
        "id": "maghrib-15",
        "title": "Allâhumme edhilne’l-cennete me’a’l-ebrâr",
        "repeat": 3,
        "arabic": "لَا إِلٰهَ إِلَّا اللّٰهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ، يُحْيِي وَيُمِيتُ، وَهُوَ حَيٌّ لَا يَمُوتُ، بِيَدِهِ الْخَيْرُ، وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ وَإِلَيْهِ الْمَصِيرُ❁",
        "turkish": "Allâhumme edhilne’l-cennete me’a’l-ebrâr"
      },
      {
        "id": "maghrib-16",
        "title": "Bi-şefâ’ati nebiyyike’l-muhtâr, ve âlihi…",
        "repeat": 1,
        "arabic": "بِسْـــــمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيـمِ❁ ﴿إِنَّ اللّٰهَ وَمَلٓئِكَتَهُ يُصَلُّونَ عَلَى النَّبِيِّ يَا أَيُّهَا الَّذِينَ أٰمَنُوا صَلُّوا عَلَيْهِ وَسَلِّمُوا تَسْلِيمًا﴾❁ لَبَّيْكَ، [اَللّٰهُمَّ صَلِّ عَلَى سَيِّدِنَا مُحَمَّدٍ وَعَلَى آلِ سَيِّدِنَا مُحَمَّدٍ، بِعَدَدِ كُلِّ دَاءٍ وَدَوَاءٍ وَبَارِكْ وَسَلِّمْ عَلَيْهِ وَعَلَيْهِمْ كَثِيرًا] كَثِيرًا❁ صَلِّ وَسَلِّمْ يَا رَبِّ عَلَى حَبِيبِكَ مُحَمَّدٍ وَعَلَى جَمِيعِ الْأَنْبِيَاءِ وَالْمُرْسَلِينَ❁ وَعَلَى آلِ كُلٍّ وَصَحْبِ كُلٍّ أَجْمَعِينَ، آمِينَ، وَالْحَمْدُ لِلّٰهِ رَبِّ الْعَالَمِينَ❁",
        "turkish": "Bi-şefâ’ati nebiyyike’l-muhtâr, ve âlihi’l-ethâr, ve eshâbihi’l-ehyâr, ve sellim mâ dâme’l-leylu ve’n-nehâr, Âmîn, ve’l-hamdu lillâhi Rabbi’l-‘âlemîn."
      },
      {
        "id": "maghrib-17",
        "title": "Daha sonra tesbihâta devam edilir",
        "repeat": 1,
        "arabic": "أَلْفُ أَلْفِ صَلَاةٍ وَأَلْفُ أَلْفِ سَلَامٍ عَلَيْكَ يَا رَسُولَ اللّٰهِ❁",
        "turkish": "Subhanellâhi ve’l-hamdu lillâhi ve lâ ilâhe illallâhu va’llâhu ekber, ve lâ havle ve lâ kuvvete illâ billâhi’l-‘aliyyi’l-‘azîm.",
        "meaning": "Daha sonra tesbihâta devam edilir:"
      },
      {
        "id": "maghrib-18",
        "title": "Bu duâdan sonra \"Âyetü'l Kürsî\" okunur",
        "repeat": 1,
        "arabic": "أَلْفُ أَلْفِ صَلَاةٍ وَأَلْفُ أَلْفِ سَلَامٍ عَلَيْكَ يَا حَبِيبَ اللّٰهِ❁",
        "turkish": "Bismillâhirrahmânirrahîm.",
        "meaning": "Bu duâdan sonra \"Âyetü'l Kürsî\" okunur:"
      },
      {
        "id": "maghrib-19",
        "title": "Allâhu lâ ilâhe illâ huve’l-Hayyu’l-Kayy…",
        "repeat": 1,
        "arabic": "أَلْفُ أَلْفِ صَلَاةٍ وَأَلْفُ أَلْفِ سَلَامٍ عَلَيْكَ يَا أَمِينَ وَحْيِ اللّٰهِ❁",
        "turkish": "Allâhu lâ ilâhe illâ huve’l-Hayyu’l-Kayyûm, lâ te’huzuhû sinetun ve lâ nevm, lehû mâ fi’s-semâvâti ve mâ fi’l-ard, men ze’llezî yeşfe’u ‘indehû illâ bi iznih, ye’lemu mâ beyne eydîhim ve mâ halfehum, ve lâ yuhîtûne bi şey’in min ‘ilmihî illâ bimâ şâ’, vesi’a kursiyyuhu’s-semâvâti ve’l-ard, ve lâ ye’ûduhû hifzuhumâ ve huve’l-‘Aliyyu’l-‘Azîm."
      },
      {
        "id": "maghrib-20a",
        "title": "Sübhânallâh",
        "repeat": 33,
        "arabic": "سُبْحَانَ اللّٰهِ",
        "turkish": "Sübhânallâh",
        "meaning": "Subhânellâhi bukraten ve esîlâ"
      },
      {
        "id": "maghrib-20b",
        "title": "Elhamdülillâh",
        "repeat": 33,
        "arabic": "اَلْحَمْدُ لِلّٰهِ",
        "turkish": "Elhamdülillâh",
        "meaning": "Elhamdulillâhi hamden kesîrâ"
      },
      {
        "id": "maghrib-20c",
        "title": "Allâhu Ekber",
        "repeat": 33,
        "arabic": "اَللّٰهُ أَكْبَرُ",
        "turkish": "Allâhu Ekber",
        "meaning": "Allâhu Ekberu kebîrâ"
      },
      {
        "id": "maghrib-21",
        "title": "Lâ ilâhe illallâhu vahdehû",
        "repeat": 1,
        "arabic": "لَا إِلٰهَ إِلَّا اللّٰهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ وَإِلَيْهِ الْمَصِيرُ",
        "turkish": "Lâ ilâhe illallâhu vahdehû lâ şerîke leh, lehu’l-mulku ve lehu’l-hamdu ve huve ‘alâ kulli şey’in kadîrun ve ileyhi’l-masîr."
      },
      {
        "id": "maghrib-21b",
        "title": "Lâ ilâhe illallâh",
        "repeat": 33,
        "arabic": "لَا إِلٰهَ إِلَّا اللّٰهُ",
        "turkish": "Lâ ilâhe illallâh",
        "meaning": "Fa’lem ennehû — 33. seferde \"Muhammedu’r-Rasûlullahi sallâllâhu te’âlâ aleyhi ve sellem\" ilave edilir."
      },
      {
        "id": "maghrib-22",
        "title": "İnne’llâhe ve melâiketehû",
        "repeat": 1,
        "arabic": "بِسْـــــمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيـمِ ﴿إِنَّ اللّٰهَ وَمَلَائِكَتَهُ يُصَلُّونَ عَلَى النَّبِيِّ يَا أَيُّهَا الَّذِينَ آمَنُوا صَلُّوا عَلَيْهِ وَسَلِّمُوا تَسْلِيمًا﴾ لَبَّيْكَ",
        "turkish": "Bismillâhirrahmânirrahîm. İnne’llâhe ve melâiketehû yusallûne ‘ale’n-nebiyy, yâ eyyuhe’llezîne âmenû sallû aleyhi ve sellimû teslîmâ, lebbeyk."
      },
      {
        "id": "maghrib-23",
        "title": "Salavat",
        "repeat": 3,
        "arabic": "اَللّٰهُمَّ صَلِّ عَلَى سَيِّدِنَا مُحَمَّدٍ وَعَلَى آلِ سَيِّدِنَا مُحَمَّدٍ، بِعَدَدِ كُلِّ دَاءٍ وَدَوَاءٍ وَبَارِكْ وَسَلِّمْ عَلَيْهِ وَعَلَيْهِمْ كَثِيرًا",
        "turkish": "Allâhumme salli ‘alâ seyyidinâ Muhammedin ve ‘alâ âl-i seyyidinâ Muhammed, bi ‘adedi kulli dâin ve devâin ve bârik ve sellim ‘aleyhi ve ‘aleyhim kesîrân kesîrâ."
      },
      {
        "id": "maghrib-24",
        "title": "Salli ve sellim Yâ Rabbi ‘alâ habîbike M…",
        "repeat": 1,
        "arabic": "يَا عَظِيمُ يَا اَللّٰهُ❁ يَا حَنَّانُ يَا اَللّٰهُ❁\nيَا مَنَّانُ يَا اَللّٰهُ❁ يَا دَيَّانُ يَا اَللّٰهُ❁",
        "turkish": "Salli ve sellim Yâ Rabbi ‘alâ habîbike Muhammedin ve ‘alâ cemî’i’l-enbiyâi ve’l-murselîn, ve ‘alâ âl’-i külli ve sahbi kullin ecme’în, âmîn ve’l-hamdu li’llâhi Rabbi’l-‘alemîn. Elfu elfi salâtin ve elfu elfi selâmin ‘aleyke Yâ Râsulallâh"
      },
      {
        "id": "maghrib-25",
        "title": "Elfu elfi salâtin ve elfu elfi selâmin ‘…",
        "repeat": 1,
        "arabic": "يَا سُبْحَانُ يَا اَللّٰهُ❁ يَا أَمَانُ يَا اَللّٰهُ❁\nيَا بُرْهَانُ يَا اَللّٰهُ❁ يَا سُلطَانُ يَا اَللّٰهُ❁",
        "turkish": "Elfu elfi salâtin ve elfu elfi selâmin ‘aleyke Yâ Habîballâh Elfu elfi salâtin ve elfu elfi selâmin ‘aleyke Yâ Emîne vahyillâh."
      },
      {
        "id": "maghrib-26",
        "title": "Allâhumme salli ve sellim ve bârik ‘alâ …",
        "repeat": 1,
        "arabic": "يَا مُسْتَعَانُ يَا اَللّٰهُ❁ يَا مُحْسِنُ يَا اَللّٰهُ❁",
        "turkish": "Allâhumme salli ve sellim ve bârik ‘alâ seyyidinâ Muhammedin ve ‘alâ ‘âlihî ve ashâbih, bi ‘adedi evrâki’l-eşcâr, ve emvâci’l-bihâr, ve katerâti’l-emtâr. Vağfir lenâ ve’rhamnâ ve’ltuf binâ Yâ İlâhenâ bi kulli salâtin minhâ şehadeh, eşhedu en lâ ilâhe illa’llâh, ve eşhedu enne Muhammede’r-Rasûlullahi sallallâhu te’âlâ ‘aleyhi ve sellem:"
      },
      {
        "id": "maghrib-27",
        "title": "İsm-i A’zam Duâsı",
        "repeat": 1,
        "arabic": "يَا مُتَعَالِ يَا اَللّٰهُ❁ يَا رَحْمٰنُ يَا اَللّٰهُ❁\nيَا رَحِيمُ يَا اَللّٰهُ❁ يَا كَرِيمُ يَا اَللّٰهُ❁\nيَا مَجِيدُ يَا اَللّٰهُ❁ يَا فَرْدُ يَا اَللّٰهُ❁\nيَا وِتْرُ يَا اَللّٰهُ❁ يَا أَحَدُ يَا اَللّٰهُ❁",
        "turkish": "Bismillâhirrahmânirrahîm Yâ Cemîlu Yâ Allah, Yâ Karîbu Yâ Allah Yâ Mucîbu Yâ Allah, Yâ Habîbu Yâ Allah Yâ Raûfu Yâ Allah, Yâ Atûfu Yâ Allah Yâ Ma’rûfu Yâ Allah, Yâ Latîfu Yâ Allah Yâ Azîmu Yâ Allah, Yâ Hannânu Yâ Allah Yâ Mennânu Yâ Allah, Yâ Deyyânu Yâ Allah",
        "meaning": "İsm-i A’zam Duâsı:"
      },
      {
        "id": "maghrib-28",
        "title": "Yâ Subhânu Yâ Allah, Yâ Emânu Yâ Allah Y…",
        "repeat": 1,
        "arabic": "يَا صَمَدُ يَا اَللّٰهُ❁ يَا مَحْمُودُ يَا اَللّٰهُ❁\nيَا صَادِقَ الْوَعْدِ يَا اَللّٰهُ❁ يَا عَلِيُّ يَا اَللّٰهُ❁\nيَا غَنِيُّ يَا اَللّٰهُ❁ يَا شَافِي يَا اَللّٰهُ❁",
        "turkish": "",
        "lines": [
          "Yâ Subhânu Yâ Allah, Yâ Emânu Yâ Allah Yâ Burhânu Yâ Allah, Yâ Sultânu Yâ Allah",
          "Yâ Muste’ânu Yâ Allah, Yâ Muhsinu Yâ Allah Yâ Mute’âl Yâ Allah, Yâ Rahmânu Yâ Allah",
          "Yâ Rahîmu Yâ Allah, Yâ Kerîmu Yâ Allah Yâ Mecîdu Yâ Allah, Yâ Ferdu Yâ Allah"
        ]
      },
      {
        "id": "maghrib-29",
        "title": "Yâ Vitru Yâ Allah, Yâ Ehadu Yâ Allah Yâ …",
        "repeat": 1,
        "arabic": "يَا كَافِي يَا اَللّٰهُ❁ يَا مُعَافِي يَا اَللّٰهُ❁\nيَا بَاقِي يَا اَللّٰهُ❁ يَا هَادِي يَااَللّٰهُ❁\nيَا قَادِرُ يَا اَللّٰهُ❁ يَا سَاتِرُ يَا اَللّٰهُ❁",
        "turkish": "",
        "lines": [
          "Yâ Vitru Yâ Allah, Yâ Ehadu Yâ Allah Yâ Samedu Yâ Allah, Yâ Mahmûdu Yâ Allah",
          "Yâ Sâdika’l-va’di Yâ Allah, Yâ ‘Aliyyu Yâ Allah Yâ Ğaniyyu Yâ Allah, Yâ Şâfî Yâ Allah",
          "Yâ Kâfî Yâ Allah, Yâ Mu’âfî Yâ Allah Yâ Bâkî Yâ Allah, Yâ Hâdî Yâ Allah"
        ]
      },
      {
        "id": "maghrib-30",
        "title": "Yâ Kâdiru Yâ Allah, Yâ Sâtiru Yâ Allah Y…",
        "repeat": 1,
        "arabic": "يَا قَهَّارُ يَا اَللّٰهُ❁ يَا جَبَّارُ يَا اَللّٰهُ❁",
        "turkish": "Yâ Kâdiru Yâ Allah, Yâ Sâtiru Yâ Allah Yâ Kahhâru Yâ Allah, Yâ Cebbâru Yâ Allah Yâ Ğaffâru Yâ Allah, Yâ Fettâhu Yâ Allah"
      },
      {
        "id": "maghrib-31",
        "title": "Sonra eller yukarı kaldırılır ve şöyle duâ edilir",
        "repeat": 1,
        "arabic": "يَا غَفَّارُ يَا اَللّٰهُ❁ يَا فَتَّاحُ يَا اَللّٰهُ❁",
        "turkish": "Yâ Rabbe’s-semâvâti ve’l-ard, Yâ Ze’l-celâli ve’l-ikrâm. Nes’eluke bi hakki hâzihi’l-esmâi kullihâ en tusalliye ‘alâ seyyidinâ Muhammedin ve ‘alâ âl-i seyyidinâ Muhammed, ve’rham seyyidenâ Muhammeden kemâ salleyte ve sellemte ve bârakte ve rahimte ve terahhamte ‘alâ seyyidinâ İbrâhîme ve ‘alâ âl-i seyyidinâ İbrâhîme fi’l-‘âlemîn, Rabbenâ inneke hamîdun mecîd, bi rahmetike Yâ Erhame’r-Râhimîn, ve’l-hamdu lillâhi Rabbi’l-‘alemîn.",
        "meaning": "Sonra eller yukarı kaldırılır ve şöyle duâ edilir:"
      },
      {
        "id": "maghrib-32",
        "title": "Zikir (3×)",
        "repeat": 3,
        "arabic": "جَلَّ جَلَالُهُ، يَا رَبَّ السَّمَاوَاتِ وَاْلأَرْضِ يَا ذَا الْجَلَالِ وَالْإِكْرَامِ، نَسْأَلُكَ بِحَقِّ هٰذِهِ الْأَسْمَاءِ كُلِّهَا أَنْ تُصَلِّيَ عَلَى سَيِّدِنَا مُحَمَّدٍ وَعَلَى آلِ سَيِّدِنَا مُحَمَّدٍ، وَارْحَمْ سَيِّدَنَا مُحَمَّدًا كَمَا صَلَّيْتَ وَسَلَّمْتَ وَبَارَكْتَ وَرَحِمْتَ وَتَرَحَّمْتَ عَلَى سَيِّدِنَا إِبْرَاهِيمَ وَعَلَى آلِ سَيِّدِنَا إِبْرَاهِيمَ فِي الْعَالَمِينَ ربَّنَا إِنَّكَ حَمِيدٌ مَجِيدٌ، بِرَحْمَتِكَ يَا أَرْحَمَ الرَّاحِمِينَ، آمِينَ، وَالْحَمْدُ لِلّٰهِ رَبِّ الْعَالَمِينَ❁",
        "turkish": "E’ûzu bi’llahi’s-semî’i’l-‘alîmi mine’ş-şeytânirracîm",
        "meaning": "Bundan sonra Haşr sûresinin son âyetleri okunur:"
      },
      {
        "id": "maghrib-33",
        "title": "Bismillâhirrahmânirrahîm",
        "repeat": 1,
        "arabic": "﴿ هُوَ اللّٰهُ الَّذ۪ي لَٓا اِلٰهَ اِلَّا هُوَۚ عَالِمُ الْغَيْبِ وَالشَّهَادَةِۚ هُوَ الرَّحْمٰنُ الرَّح۪يمُ❁ هُوَ اللّٰهُ الَّذ۪ي لَٓا اِلٰهَ اِلَّا هُوَۚ اَلْمَلِكُ الْقُدُّوسُ السَّلَامُ الْمُؤْمِنُ الْمُهَيْمِنُ الْعَز۪يزُ الْجَبَّارُ الْمُتَكَبِّرُۜ سُبْحَانَ اللّٰهِ عَمَّا يُشْرِكُونَ❁ هُوَ اللّٰهُ الْخَالِقُ الْبَارِئُ الْمُصَوِّرُ لَهُ الْاَسْمَٓاءُ الْحُسْنٰىۜ يُسَبِّحُ لَهُ مَا فِي السَّمٰوَاتِ وَالْاَرْضِۚ وَهُوَ الْعَز۪يزُ الْحَك۪يمُ❁﴾\nصَدَقَ اللّٰهُ العَظِيمُ",
        "turkish": "Bismillâhirrahmânirrahîm Huve’llâhullezî lâ ilâhe illâhû, ‘Âlimu’l-ğaybi ve’ş-şehâdeti huve’r-Rahmânu’r-Rahîm. Huve’llâhullezî lâ ilâhe illâhû, el-Meliku’l-Kuddûsu’s-Selâmu’l-Mu’minu’l-Muheyminu’l-‘Azîzu’l-Cebbâru’l-Mutekebbir, Subhâne’llâhi ammâ yuşrikûn."
      },
      {
        "id": "maghrib-34",
        "title": "Huve’llâhu’l-Hâliku’l-Bâriu’l-Musavviru …",
        "repeat": 1,
        "arabic": "هُوَ اللّٰهُ الْخَالِقُ الْبَارِئُ الْمُصَوِّرُ لَهُ الْأَسْمَاءُ الْحُسْنَىٰ يُسَبِّحُ لَهُ مَا فِي السَّمَاوَاتِ وَالْأَرْضِ وَهُوَ الْعَزِيزُ الْحَكِيمُ",
        "turkish": "Huve’llâhu’l-Hâliku’l-Bâriu’l-Musavviru lehu’l-esmâul husnâ, yusebbihu lehû mâ fi’s-semâvâti ve’l-ard, ve huve’l-‘Azîzu’l-Hakîm. Sadekallahu’l-‘Azîm."
      }
    ]
  },
  "isha": {
    "label": "Yatsı",
    "subtitle": "Yatsı namazı tesbihatı",
    "steps": [
      {
        "id": "isha-1",
        "title": "Estağfirullâh",
        "repeat": 3,
        "arabic": "أَسْتَغْفِرُ اللّٰهَ",
        "turkish": "Estağfirullâh",
        "meaning": "Yatsı namazının farzı kılınıp selâm verildikten sonra:"
      },
      {
        "id": "isha-2",
        "title": "Allâhumme ente’s-selâmu ve minke’s-selâm…",
        "repeat": 1,
        "arabic": "اَللّٰهُمَّ أَنْتَ السَّلَامُ وَمِنْكَ السَّلَامُ، تَبَارَكْتَ يَا ذَا الْجَلَالِ وَالْإِكْرَامِ❁",
        "turkish": "Allâhumme ente’s-selâmu ve minke’s-selâm, tebârakte Yâ Ze’l-Celâli ve’l İkrâm."
      },
      {
        "id": "isha-3",
        "title": "denir ve eller kaldırılarak \"Salâten Tüncînâ\" (Salat",
        "repeat": 1,
        "arabic": "اَللّٰهُمَّ صَلِّ عَلَى سَيِّدِنَا مُحَمَّدٍ وَعَلىَ آلِ سَيِّدِنَا مُحَمَّدٍ، صَلَاةً تُنْجِينَا بِهَا مِنْ جَمِيعِ الْأَهْوَالِ وَالْأَفَاتِ، وَتَقْضِى لَنَا بِهَا جَمِيعَ الْحَاجَاتِ، وَتُطَهِّرُنَا بِهَا مِنْ جَمِيعِ السَّيِّئَاتِ، وَتَرْفَعُنَا بِهَا عِنْدَكَ أَعْلَى الدَّرَجَاتِ، وَتُبَلِّغُنَا بِهَا أَقْصَى الْغَايَاتِ، مِنْ جَمِيعِ الْخَيْرَاتِ فِي الْحَيَاةِ وَبَعْدَ الْمَمَاتِ، آمِينَ يَا مُجِيبَ الدَّعَوَاتِ، وَالْحَمْدُ لِلّٰهِ رَبِّ الْعَالَمِينَ❁\nسُبْحَانَ اللّٰهِ وَالْحَمْدُ لِلّٰهِ وَلَا إِلٰهَ إِلَّا اللّٰهُ وَاللّٰهُ أَكْبَرُ، وَلَاحَوْلَ وَلَا قُوَّةَ إِلَّا بِاللّٰهِ الْعَلِيِّ الْعَظِيمِ❁\nبِسْـــــمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيـمِ\n﴿اَللّٰهُ لَا إِلَهَ إِلَّا هُوَ الْحَيُّ القَيُّومُ، لَا تَأْخُذُهُ سِنَةٌ وَلَا نَوْمٌ، لَهُ مَا فِي السَّمَاوَاتِ وَمَا فِي الْأَرْضِ، مَنْ ذَا الَّذِي يَشْفَعُ عِنْدَهُ إِلَّا بِإِذْنِهِ، يَعْلَمُ مَا بَيْنَ أَيْدِيهِمْ وَمَا خَلْفَهُمْ، وَلَا يُحِيطُونَ بِشَيْءٍ مِنْ عِلْمِهِ إِلَّا بِمَا شَآءَ، وَسِعَ كُرْسِيُّهُ السَّمَاوَاتِ وَالْأَرْضَ، وَلَا يَؤُدُهُ حِفْظُهُمَا وَهُوَ الْعَلِيُّ الْعَظِيمُ﴾❁",
        "turkish": "Allâhumme salli ‘alâ seyyidinâ Muhammedin ve ‘alâ âl-i seyyidinâ Muhammed. Salâten tuncînâ bihâ min cemî’i’l-ehvâli ve’l-‘âfât. Ve takdî lenâ bihâ cemî’a’l-hâcât. Ve tutahhirunâ bihâ min cemî’i’s-seyyiât.",
        "meaning": "denir ve eller kaldırılarak \"Salâten Tüncînâ\" (Salat-ı Münciye) okunur:"
      },
      {
        "id": "isha-4",
        "title": "Ve terfe’unâ bihâ ‘indeke a’le’d-derecât…",
        "repeat": 1,
        "arabic": "سُبْحَانَ اللّٰهِ بُكْرَةً وَأَصِيلًا ﴿سُبْحَانَ اللّٰهِ﴾\nاَلْحَمْدُ لِلّٰهِ حَمْدًا كَثِيرًا ﴿اَلْحَمْدُ لِلّٰهِ﴾\nاللّٰهُ أَكْبَرُ كَبِيرًا ﴿اللّٰهُ أَكْبَرُ﴾",
        "turkish": "Ve terfe’unâ bihâ ‘indeke a’le’d-derecât. Ve tubelliğunâ bihâ aksa’l-ğâyât, min cemî’i’l-hayrâti fi’l-hayâti ve be’de’l-memât. Âmîn Yâ Mucîbe’d-de’avât, ve’l-hamdu lillâhi Rabbi’l ‘âlemîn."
      },
      {
        "id": "isha-5",
        "title": "Son sünnetten ve vitirden sonra şu duâ okunur",
        "repeat": 1,
        "arabic": "لَا إِلٰهَ إِلَّا اللّٰهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ، يُحْيِي وَيُمِيتُ، وَهُوَ حَيٌّ لَا يَمُوتُ، بِيَدِهِ الْخَيْرُ، وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ وَإِلَيْهِ الْمَصِيرُ❁",
        "turkish": "Subhanellâhi ve’l-hamdu lillâhi ve lâ ilâhe illallâhu ve’llâhu ekber, ve lâ havle ve lâ kuvvete illâ billâhi’l-‘aliyyi’l-‘azîm.",
        "meaning": "Son sünnetten ve vitirden sonra şu duâ okunur:"
      },
      {
        "id": "isha-6",
        "title": "Bu duâdan sonra \"Âyetü'l Kürsî\" okunur",
        "repeat": 1,
        "arabic": "بِسْـــــمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيـمِ❁ ﴿إِنَّ اللّٰهَ وَمَلٓئِكَتَهُ يُصَلُّونَ عَلَى النَّبِيِّ يَا أَيُّهَا الَّذِينَ أٰمَنُوا صَلُّوا عَلَيْهِ وَسَلِّمُوا تَسْلِيمًا﴾❁ لَبَّيْكَ، [اَللّٰهُمَّ صَلِّ عَلَى سَيِّدِنَا مُحَمَّدٍ وَعَلَى آلِ سَيِّدِنَا مُحَمَّدٍ، بِعَدَدِ كُلِّ دَاءٍ وَدَوَاءٍ وَبَارِكْ وَسَلِّمْ عَلَيْهِ وَعَلَيْهِمْ كَثِيرًا] كَثِيرًا❁ صَلِّ وَسَلِّمْ يَا رَبِّ عَلَى حَبِيبِكَ مُحَمَّدٍ وَعَلَى جَمِيعِ الْأَنْبِيَاءِ وَالْمُرْسَلِينَ❁ وَعَلَى آلِ كُلٍّ وَصَحْبِ كُلٍّ أَجْمَعِينَ، آمِينَ، وَالْحَمْدُ لِلّٰهِ رَبِّ الْعَالَمِينَ❁",
        "turkish": "Bismillâhirrahmânirrahîm.",
        "meaning": "Bu duâdan sonra \"Âyetü'l Kürsî\" okunur:"
      },
      {
        "id": "isha-7",
        "title": "Allâhu lâ ilâhe illâ huve’l-Hayyu’l-Kayy…",
        "repeat": 1,
        "arabic": "أَلْفُ أَلْفِ صَلَاةٍ وَأَلْفُ أَلْفِ سَلَامٍ عَلَيْكَ يَا رَسُولَ اللّٰهِ❁",
        "turkish": "Allâhu lâ ilâhe illâ huve’l-Hayyu’l-Kayyûm, lâ te’huzuhû sinetun ve lâ nevm, lehû mâ fi’s-semâvâti ve mâ fi’l-ard, men ze’llezî yeşfe’u ‘indehû illâ bi iznih, ye’lemu mâ beyne eydîhim ve mâ halfehum, ve lâ yuhîtûne bi şey’in min ‘ilmihî illâ bimâ şâ’, vesi’a kursiyyuhu’s-semâvâti ve’l-ard, ve lâ ye’ûduhû hifzuhumâ ve huve’l-‘Aliyyu’l-‘Azîm."
      },
      {
        "id": "isha-8a",
        "title": "Sübhânallâh",
        "repeat": 33,
        "arabic": "سُبْحَانَ اللّٰهِ",
        "turkish": "Sübhânallâh",
        "meaning": "Subhânellâhi bukraten ve esîlâ"
      },
      {
        "id": "isha-8b",
        "title": "Elhamdülillâh",
        "repeat": 33,
        "arabic": "اَلْحَمْدُ لِلّٰهِ",
        "turkish": "Elhamdülillâh",
        "meaning": "Elhamdulillâhi hamden kesîrâ"
      },
      {
        "id": "isha-8c",
        "title": "Allâhu Ekber",
        "repeat": 33,
        "arabic": "اَللّٰهُ أَكْبَرُ",
        "turkish": "Allâhu Ekber",
        "meaning": "Allâhu Ekberu kebîrâ"
      },
      {
        "id": "isha-9",
        "title": "Lâ ilâhe illallâhu vahdehû",
        "repeat": 1,
        "arabic": "لَا إِلٰهَ إِلَّا اللّٰهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ وَإِلَيْهِ الْمَصِيرُ",
        "turkish": "Lâ ilâhe illallâhu vahdehû lâ şerîke leh, lehu’l-mulku ve lehu’l-hamdu ve huve ‘alâ kulli şey’in kadîr ve ileyhi’l-masîr."
      },
      {
        "id": "isha-9b",
        "title": "Lâ ilâhe illallâh",
        "repeat": 33,
        "arabic": "لَا إِلٰهَ إِلَّا اللّٰهُ",
        "turkish": "Lâ ilâhe illallâh",
        "meaning": "Fa’lem ennehû — 33. seferde \"Muhammedu’r-Rasûlullahi sallâllâhu te’âlâ aleyhi ve sellem\" ilave edilir."
      },
      {
        "id": "isha-10",
        "title": "İnne’llâhe ve melâiketehû",
        "repeat": 1,
        "arabic": "بِسْـــــمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيـمِ ﴿إِنَّ اللّٰهَ وَمَلَائِكَتَهُ يُصَلُّونَ عَلَى النَّبِيِّ يَا أَيُّهَا الَّذِينَ آمَنُوا صَلُّوا عَلَيْهِ وَسَلِّمُوا تَسْلِيمًا﴾ لَبَّيْكَ",
        "turkish": "Bismillâhirrahmânirrahîm. İnne’llâhe ve melâiketehû yusallûne ‘ale’n-nebiyy, yâ eyyuhe’llezîne âmenû sallû aleyhi ve sellimû teslîmâ, lebbeyk."
      },
      {
        "id": "isha-11",
        "title": "Salavat",
        "repeat": 3,
        "arabic": "اَللّٰهُمَّ صَلِّ عَلَى سَيِّدِنَا مُحَمَّدٍ وَعَلَى آلِ سَيِّدِنَا مُحَمَّدٍ، بِعَدَدِ كُلِّ دَاءٍ وَدَوَاءٍ وَبَارِكْ وَسَلِّمْ عَلَيْهِ وَعَلَيْهِمْ كَثِيرًا",
        "turkish": "Allâhumme salli ‘alâ seyyidinâ Muhammedin ve ‘alâ âl-i seyyidinâ Muhammed, bi ‘adedi kulli dâin ve devâin ve bârik ve sellim ‘aleyhi ve ‘aleyhim kesîrân kesîrâ."
      },
      {
        "id": "isha-12",
        "title": "Salli ve sellim Yâ Rabbi ‘alâ habîbike M…",
        "repeat": 1,
        "arabic": "يَا رَؤُوفُ يَا اَللّٰهُ❁ يَا عَطُوفُ يَا اَللّٰهُ❁\nيَا مَعْروُفُ يَا اَللّٰهُ❁ يَا لَطِيفُ يَا اَللّٰهُ❁",
        "turkish": "Salli ve sellim Yâ Rabbi ‘alâ habîbike Muhammedin ve ‘alâ cemî’i’l-enbiyâi ve’l-murselîn, ve ‘alâ âl’-i kullin ve sahbi kullin ecme’în, âmîn ve’l-hamdu li’llâhi Rabbi’l-‘alemîn. Elfu elfi salâtin ve elfu elfi selâmin ‘aleyke Yâ Râsulallâh"
      },
      {
        "id": "isha-13",
        "title": "Elfu elfi salâtin ve elfu elfi selâmin ‘…",
        "repeat": 1,
        "arabic": "يَا عَظِيمُ يَا اَللّٰهُ❁ يَا حَنَّانُ يَا اَللّٰهُ❁\nيَا مَنَّانُ يَا اَللّٰهُ❁ يَا دَيَّانُ يَا اَللّٰهُ❁",
        "turkish": "Elfu elfi salâtin ve elfu elfi selâmin ‘aleyke Yâ Habîballâh Elfu elfi salâtin ve elfu elfi selâmin ‘aleyke Yâ Emîne Vahyillâh."
      },
      {
        "id": "isha-14",
        "title": "Allâhumme salli ve sellim ve bârik ‘alâ …",
        "repeat": 1,
        "arabic": "يَا سُبْحَانُ يَا اَللّٰهُ❁ يَا أَمَانُ يَا اَللّٰهُ❁",
        "turkish": "Allâhumme salli ve sellim ve bârik ‘alâ seyyidinâ Muhammedin ve ‘alâ ‘âlihî ve ashâbih, bi ‘adedi evrâki’l-eşcâr, ve emvâci’l-bihâr, ve katerâti’l-emtâr. Vağfir lenâ ve’rhamnâ ve’ltuf binâ Yâ İlâhenâ bi kulli salâtin minhâ şehadeh, eşhedu en lâ ilâhe illa’llâh, ve eşhedu enne Muhammede’r-Rasûlullâhi sallâllâhu te’âlâ ‘aleyhi ve sellem:"
      },
      {
        "id": "isha-15",
        "title": "İsm-i A’zam Duâsı",
        "repeat": 1,
        "arabic": "يَا بُرْهَانُ يَا اَللّٰهُ❁ يَا سُلطَانُ يَا اَللّٰهُ❁\nيَا مُسْتَعَانُ يَا اَللّٰهُ❁ يَا مُحْسِنُ يَا اَللّٰهُ❁\nيَا مُتَعَالِ يَا اَللّٰهُ❁ يَا رَحْمٰنُ يَا اَللّٰهُ❁\nيَا رَحِيمُ يَا اَللّٰهُ❁ يَا كَرِيمُ يَا اَللّٰهُ❁",
        "turkish": "Bismillâhirrahmânirrahîm Yâ Cemîlu Yâ Allah, Yâ Karîbu Yâ Allah Yâ Mucîbu Yâ Allah, Yâ Habîbu Yâ Allah Yâ Raûfu Yâ Allah, Yâ Atûfu Yâ Allah Yâ Ma’rûfu Yâ Allah, Yâ Latîfu Yâ Allah Yâ Azîmu Yâ Allah, Yâ Hannânu Yâ Allah Yâ Mennânu Yâ Allah, Yâ Deyyânu Yâ Allah",
        "meaning": "İsm-i A’zam Duâsı:"
      },
      {
        "id": "isha-16",
        "title": "Yâ Subhânu Yâ Allah, Yâ Emânu Yâ Allah Y…",
        "repeat": 1,
        "arabic": "يَا مَجِيدُ يَا اَللّٰهُ❁ يَا فَرْدُ يَا اَللّٰهُ❁\nيَا وِتْرُ يَا اَللّٰهُ❁ يَا أَحَدُ يَا اَللّٰهُ❁\nيَا صَمَدُ يَا اَللّٰهُ❁ يَا مَحْمُودُ يَا اَللّٰهُ❁",
        "turkish": "",
        "lines": [
          "Yâ Subhânu Yâ Allah, Yâ Emânu Yâ Allah Yâ Burhânu Yâ Allah, Yâ Sultânu Yâ Allah",
          "Yâ Muste’ânu Yâ Allah, Yâ Muhsinu Yâ Allah Yâ Mute’âl Yâ Allah, Yâ Rahmânu Yâ Allah",
          "Yâ Rahîmu Yâ Allah, Yâ Kerîmu Yâ Allah Yâ Mecîdu Yâ Allah, Yâ Ferdu Yâ Allah"
        ]
      },
      {
        "id": "isha-17",
        "title": "Yâ Vitru Yâ Allah, Yâ Ehadu Yâ Allah Yâ …",
        "repeat": 1,
        "arabic": "يَا صَادِقَ الْوَعْدِ يَا اَللّٰهُ❁ يَا عَلِيُّ يَا اَللّٰهُ❁\nيَا غَنِيُّ يَا اَللّٰهُ❁ يَا شَافِي يَا اَللّٰهُ❁\nيَا كَافِي يَا اَللّٰهُ❁ يَا مُعَافِي يَا اَللّٰهُ❁",
        "turkish": "",
        "lines": [
          "Yâ Vitru Yâ Allah, Yâ Ehadu Yâ Allah Yâ Samedu Yâ Allah, Yâ Mahmûdu Yâ Allah",
          "Yâ Sâdika’l-va’di Yâ Allah, Yâ ‘Aliyyu Yâ Allah Yâ Ğaniyyu Yâ Allah, Yâ Şâfî Yâ Allah",
          "Yâ Kâfî Yâ Allah, Yâ Mu’âfî Yâ Allah Yâ Bâkî Yâ Allah, Yâ Hâdî Yâ Allah"
        ]
      },
      {
        "id": "isha-18",
        "title": "Yâ Kâdiru Yâ Allah, Yâ Sâtiru Yâ Allah Y…",
        "repeat": 1,
        "arabic": "يَا بَاقِي يَا اَللّٰهُ❁ يَا هَادِي يَااَللّٰهُ❁",
        "turkish": "Yâ Kâdiru Yâ Allah, Yâ Sâtiru Yâ Allah Yâ Kahhâru Yâ Allah, Yâ Cebbâru Yâ Allah Yâ Ğaffâru Yâ Allah, Yâ Fettâhu Yâ Allah"
      },
      {
        "id": "isha-19",
        "title": "Sonra eller yukarı kaldırılır ve şöyle duâ edilir",
        "repeat": 1,
        "arabic": "يَا قَادِرُ يَا اَللّٰهُ❁ يَا سَاتِرُ يَا اَللّٰهُ❁\nيَا قَهَّارُ يَا اَللّٰهُ❁ يَا جَبَّارُ يَا اَللّٰهُ❁",
        "turkish": "Yâ Rabbe’s-semâvâti ve’l-ard, Yâ Ze’l-celâli ve’l-ikrâm. Nes’eluke bi-hakkı hâzihi’l-esmâi kullihâ en-tusalliye ‘alâ seyyidinâ Muhammedin ve ‘alâ âl-i seyyidinâ Muhammed.",
        "meaning": "Sonra eller yukarı kaldırılır ve şöyle duâ edilir:"
      },
      {
        "id": "isha-20",
        "title": "Ve’rham seyyidenâ Muhammeden kemâ salley…",
        "repeat": 1,
        "arabic": "يَا غَفَّارُ يَا اَللّٰهُ❁ يَا فَتَّاحُ يَا اَللّٰهُ❁",
        "turkish": "Ve’rham seyyidenâ Muhammeden kemâ salleyte ve sellemte ve bârakte ve rahimte ve terahhamte ‘alâ seyyidinâ İbrâhîme ve ‘alâ âl-i seyyidinâ İbrâhîme fi’l-‘âlemîn, Rabbenâ inneke hamîdun mecîd, bi rahmetike Yâ Erhame’r-Râhimîn, ve’l-hamdu lillâhi Rabbi’l-‘alemîn."
      },
      {
        "id": "isha-21",
        "title": "Bundan sonra Bakara sûresi 285-286. âyetleri (Âmener",
        "repeat": 1,
        "arabic": "جَلَّ جَلَالُهُ، يَا رَبَّ السَّمَاوَاتِ وَاْلأَرْضِ يَا ذَا الْجَلَالِ وَالْإِكْرَامِ، نَسْأَلُكَ بِحَقِّ هٰذِهِ الْأَسْمَاءِ كُلِّهَا أَنْ تُصَلِّيَ عَلَى سَيِّدِنَا مُحَمَّدٍ وَعَلَى آلِ سَيِّدِنَا مُحَمَّدٍ، وَارْحَمْ سَيِّدَنَا مُحَمَّدًا كَمَا صَلَّيْتَ وَسَلَّمْتَ وَبَارَكْتَ وَرَحِمْتَ وَتَرَحَّمْتَ عَلَى سَيِّدِنَا إِبْرَاهِيمَ وَعَلَى آلِ سَيِّدِنَا إِبْرَاهِيمَ فِي الْعَالَمِينَ ربَّنَا إِنَّكَ حَمِيدٌ مَجِيدٌ، بِرَحْمَتِكَ يَا أَرْحَمَ الرَّاحِمِينَ، آمِينَ، وَالْحَمْدُ لِلّٰهِ رَبِّ الْعَالَمِينَ❁\n﴿اٰمَنَ الرَّسُولُ بِمَٓا اُنْزِلَ اِلَيْهِ مِنْ رَبِّه۪ وَالْمُؤْمِنُونَۜ كُلٌّ اٰمَنَ بِاللّٰهِ وَمَلٰٓئِكَتِه۪ وَكُتُبِه۪ وَرُسُلِه۪ۜ لَا نُفَرِّقُ بَيْنَ اَحَدٍ مِنْ رُسُلِه۪۠ وَقَالُوا سَمِعْنَا وَاَطَعْنَا غُفْرَانَكَ رَبَّنَا وَاِلَيْكَ الْمَص۪يرُ❁ لَا يُكَلِّفُ اللّٰهُ نَفْسًا اِلَّا وُسْعَهَاۜ لَهَا مَا كَسَبَتْ وَعَلَيْهَا مَا اكْتَسَبَتْۜ رَبَّنَا لَا تُؤَاخِذْنَٓا اِنْ نَس۪ينَٓا اَوْ اَخْطَأْنَاۚ رَبَّنَا وَلَا تَحْمِلْ عَلَيْنَٓا اِصْرًا كَمَا حَمَلْتَهُ عَلَى الَّذ۪ينَ مِنْ قَبْلِنَاۚ رَبَّنَا وَلَا تُحَمِّلْنَا مَا لَا طَاقَةَ لَنَا بِه۪ۚ وَاعْفُ عَنَّا۠ وَاغْفِرْ لَنَا۠ وَارْحَمْنَا۠ اَنْتَ مَوْلٰينَا فَانْصُرْنَا عَلَى الْقَوْمِ الْكَافِر۪ينَ❁﴾",
        "turkish": "E’ûzu bi’llahi mine’ş-şeytânirracîm Bismillâhirrahmânirrahîm",
        "meaning": "Bundan sonra Bakara sûresi 285-286. âyetleri (Âmenerrasûlü) okunur:"
      },
      {
        "id": "isha-22",
        "title": "Âmene’r-rasûlu bimâ unzile ileyhi mi’r-r…",
        "repeat": 1,
        "arabic": "صَدَقَ اللّٰهُ العَظِيمُ",
        "turkish": "Âmene’r-rasûlu bimâ unzile ileyhi mi’r-rabbihî ve’l-mu’minûn. Kullun âmene bi’llâhi ve melâiketihî ve kutubihî ve rusulih, la nuferriku beyne ehadi’m-mi’r-rusulih, ve kâlû semi’nâ ve ata’nâ ğufrâneke Rabbenâ ve ileyke’l-masîr."
      },
      {
        "id": "isha-23",
        "title": "Lâ yukellifullâhu nefsen illâ vus’ahâ, l…",
        "repeat": 1,
        "arabic": "لَا يُكَلِّفُ اللّٰهُ نَفْسًا إِلَّا وُسْعَهَا لَهَا مَا كَسَبَتْ وَعَلَيْهَا مَا اكْتَسَبَتْ رَبَّنَا لَا تُؤَاخِذْنَا إِنْ نَسِينَا أَوْ أَخْطَأْنَا رَبَّنَا وَلَا تَحْمِلْ عَلَيْنَا إِصْرًا كَمَا حَمَلْتَهُ عَلَى الَّذِينَ مِنْ قَبْلِنَا رَبَّنَا وَلَا تُحَمِّلْنَا مَا لَا طَاقَةَ لَنَا بِهِ",
        "turkish": "Lâ yukellifullâhu nefsen illâ vus’ahâ, lehâ mâ kesebet ve ‘aleyhâ me’ktesebet. Rabbenâ lâ tuâhiznâ in nesînâ ev ahta’nâ. Rabbenâ ve lâ tahmil ‘aleynâ isran kemâ hameltehû ‘ale’llezîne min kablinâ. Rabbenâ ve lâ tuhammilnâ mâ lâ tâkate lenâ bih."
      },
      {
        "id": "isha-24",
        "title": "Va’fu’annâ va’ğfirlenâ ve’rhamnâ, ente M…",
        "repeat": 1,
        "arabic": "وَاعْفُ عَنَّا وَاغْفِرْ لَنَا وَارْحَمْنَا أَنْتَ مَوْلَانَا فَانْصُرْنَا عَلَى الْقَوْمِ الْكَافِرِينَ، صَدَقَ اللّٰهُ الْعَظِيمُ",
        "turkish": "Va’fu’annâ va’ğfirlenâ ve’rhamnâ, ente Mevlânâ fe’nsurnâ ‘ale’l-kavmi’l-kâfirîn. Sadekallahu’l-‘Azîm."
      }
    ]
  }
};
