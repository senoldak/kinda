import type { LangKey } from './types';

const MEANING_NB: Record<string, string> = {
  'Sabah namazının farzı kılınıp selâm verildikten sonra:':
    'Etter at fard av Fajr (morgenbønnen) er utført og avsluttet med salam:',
  'denir ve eller kaldırılarak Salâten Tüncînâ (Salat-ı Münciye) okunur:':
    'sies dette, og med hendene løftet leses Salaten Tuncina (Salat al-Munjiya):',
  'Bu duâ okunduktan sonra:': 'Etter at denne bønnen er lest:',
  'Akabinde şu cümle-i tevhid söylenir:':
    'Deretter sies denne tawhid-setningen:',
  'Onuncusunda ise;': 'På den tiende;',
  'denildikten sonra, eller duâ için kaldırılır (avuç içleri yere bakar şekilde) ve aşağıdaki "Ecirnâ" istiâzeleri okunur:':
    'etter å ha sagt dette, løftes hendene til bønn (med håndflatene vendt nedover), og følgende «Ajirna»-bønner om beskyttelse leses:',
  'Avuç içleri yukarı çevirilerek istiâzeye devam edilir:':
    'Med håndflatene vendt oppover fortsettes bønnene om beskyttelse:',
  'Daha sonra tesbihâta devam edilir:': 'Deretter fortsettes tasbihat:',
  'Bu duâdan sonra "Âyetü\'l Kürsî" okunur:':
    'Etter denne bønnen leses «Ayat al-Kursi»:',
  'Subhânellâhi bukraten ve esîlâ': 'Subhanallahi bukratan wa asila',
  'Elhamdulillâhi hamden kesîrâ': 'Alhamdulillahi hamdan kathira',
  'Allâhu Ekberu kebîrâ': 'Allahu Akbaru kabira',
  'Fa’lem ennehû — 33. seferde "Muhammedu’r-Rasûlullahi sallâllâhu te’âlâ aleyhi ve sellem" ilave edilir.':
    'Fa\'lam annahu — på den 33. gangen legges «Muhammadun Rasulullahi sallallahu ta\'ala alayhi wa sallam» til.',
  "Tercümân-ı İsm-i A'zam Duâsı:":
    "Bønnen for det største navn (Tercuman-e Ism-e A'zam):",
  'Sonra eller yukarı kaldırılır ve şöyle duâ edilir:':
    'Deretter løftes hendene opp og følgende bønn bes:',
  'Burada avuç içleri aşağı çevirilerek duâya devam edilir:':
    'Her snus håndflatene nedover og bønnen fortsettes:',
  'denildikten sonra avuç içleri tekrar yukarı çevirilerek duâya devam edilir:':
    'etter å ha sagt dette, snus håndflatene oppover igjen og bønnen fortsettes:',
  'Bundan sonra Haşr sûresinin son âyetleri okunur:':
    'Deretter leses de siste versene av Surah al-Hashr:',
  'Öğle namazının farzı kılınıp selâm verildikten sonra:':
    'Etter at fard av Dhuhr (middagsbønnen) er utført og avsluttet med salam:',
  'denir ve eller kaldırılarak "Salâten Tüncînâ" (Salat-ı Münciye) okunur:':
    'sies dette, og med hendene løftet leses «Salaten Tuncina» (Salat al-Munjiya):',
  'Son sünnetten sonra şu duâ okunur:':
    'Etter den siste sunnahen leses denne bønnen:',
  'İsm-i A’zam Duâsı:': "Bønnen for det største navn (Ism-i A'zam):",
  'eller yukarı kaldırılır ve şöyle duâ edilir:':
    'løftes hendene opp og følgende bønn bes:',
  'Bundan sonra Fetih sûresi son âyetleri okunur:':
    'Deretter leses de siste versene av Surah al-Fath:',
  'İkindi namazının farzı kılınıp selâm verildikten sonra:':
    'Etter at fard av Asr (ettermiddagsbønnen) er utført og avsluttet med salam:',
  'denir ve eller kaldırılarak "Salâten Tüncînâ" (Salât-ı Münciye) okunur:':
    'sies dette, og med hendene løftet leses «Salaten Tuncina» (Salat al-Munjiya):',
  'Bundan sonra tesbihâta devam edilir:': 'Deretter fortsettes tasbihat:',
  'Bundan sonra Nebe’ Sûresinin 31 ila 40. âyetleri okunur:':
    "Deretter leses versene 31 til 40 av Surah an-Naba':",
  'Akşam namazının farzı kılınıp selâm verildikten sonra:':
    'Etter at fard av Maghrib (kveldsbønnen) er utført og avsluttet med salam:',
  'Sünnetten sonra "Âmennâ biennehû" denilir, ardından şu cümle-i tevhid söylenir:':
    'Etter sunnahen sies «Amanna bihi», deretter sies denne tawhid-setningen:',
  'denildikten sonra, eller duâ için kaldırılır ve (avuç içleri yere bakar şekilde) aşağıdaki "Ecirnâ" istiâzeleri okunur:':
    'etter å ha sagt dette, løftes hendene til bønn (med håndflatene vendt nedover), og følgende «Ajirna»-bønner om beskyttelse leses:',
  'Yatsı namazının farzı kılınıp selâm verildikten sonra:':
    'Etter at fard av Isha (nattbønnen) er utført og avsluttet med salam:',
  'Son sünnetten ve vitirden sonra şu duâ okunur:':
    'Etter den siste sunnahen og witr leses denne bønnen:',
  'Bundan sonra Bakara sûresi 285-286. âyetleri (Âmenerrasûlü) okunur:':
    'Deretter leses versene 285–286 av Surah al-Baqarah (Amenerrasulu):',
};

const MEANING_AR: Record<string, string> = {
  'Sabah namazının farzı kılınıp selâm verildikten sonra:':
    'بعد أداء فرض صلاة الفجر والتسليم:',
  'denir ve eller kaldırılarak Salâten Tüncînâ (Salat-ı Münciye) okunur:':
    'يُقال وترفع اليدان ثم تُقرأ صلاة المنجية:',
  'Bu duâ okunduktan sonra:': 'بعد قراءة هذا الدعاء:',
  'Akabinde şu cümle-i tevhid söylenir:':
    'ثم تُقال جملة التوحيد التالية:',
  'Onuncusunda ise;': 'وفي المرة العاشرة:',
  'denildikten sonra, eller duâ için kaldırılır (avuç içleri yere bakar şekilde) ve aşağıdaki "Ecirnâ" istiâzeleri okunur:':
    'بعد أن يُقال ذلك، تُرفع اليدان للدعاء (والراحتان إلى الأرض) وتُقرأ أدعية الاستعاذة «أجرنا» التالية:',
  'Avuç içleri yukarı çevirilerek istiâzeye devam edilir:':
    'تُقلب الراحتان إلى الأعلى ويُستمر في الاستعاذة:',
  'Daha sonra tesbihâta devam edilir:': 'ثم يُستمر في التسبيح:',
  'Bu duâdan sonra "Âyetü\'l Kürsî" okunur:':
    'بعد هذا الدعاء تُقرأ «آية الكرسي»:',
  'Subhânellâhi bukraten ve esîlâ': 'سُبْحَانَ اللَّهِ بُكْرَةً وَأَصِيلًا',
  'Elhamdulillâhi hamden kesîrâ': 'الْحَمْدُ لِلَّهِ حَمْدًا كَثِيرًا',
  'Allâhu Ekberu kebîrâ': 'اللَّهُ أَكْبَرُ كَبِيرًا',
  'Fa’lem ennehû — 33. seferde "Muhammedu’r-Rasûlullahi sallâllâhu te’âlâ aleyhi ve sellem" ilave edilir.':
    'فاعلم أنه — في المرة الثالثة والثلاثين تُضاف «محمد رسول الله صلى الله عليه وسلم».',
  "Tercümân-ı İsm-i A'zam Duâsı:":
    'دعاء الاسم الأعظم (ترجمان الاسم الأعظم):',
  'Sonra eller yukarı kaldırılır ve şöyle duâ edilir:':
    'ثم تُرفع اليدان ويُدعى بهذا الدعاء:',
  'Burada avuç içleri aşağı çevirilerek duâya devam edilir:':
    'هنا تُقلب الراحتان إلى الأسفل ويُستمر في الدعاء:',
  'denildikten sonra avuç içleri tekrar yukarı çevirilerek duâya devam edilir:':
    'بعد أن يُقال ذلك تُقلب الراحتان إلى الأعلى مرة أخرى ويُستمر في الدعاء:',
  'Bundan sonra Haşr sûresinin son âyetleri okunur:':
    'ثم تُقرأ الآيات الأخيرة من سورة الحشر:',
  'Öğle namazının farzı kılınıp selâm verildikten sonra:':
    'بعد أداء فرض صلاة الظهر والتسليم:',
  'denir ve eller kaldırılarak "Salâten Tüncînâ" (Salat-ı Münciye) okunur:':
    'يُقال وترفع اليدان ثم تُقرأ «صلاة المنجية»:',
  'Son sünnetten sonra şu duâ okunur:':
    'بعد السنة الأخيرة يُقرأ هذا الدعاء:',
  'İsm-i A’zam Duâsı:': 'دعاء الاسم الأعظم:',
  'eller yukarı kaldırılır ve şöyle duâ edilir:':
    'تُرفع اليدان ويُدعى بهذا الدعاء:',
  'Bundan sonra Fetih sûresi son âyetleri okunur:':
    'ثم تُقرأ الآيات الأخيرة من سورة الفتح:',
  'İkindi namazının farzı kılınıp selâm verildikten sonra:':
    'بعد أداء فرض صلاة العصر والتسليم:',
  'denir ve eller kaldırılarak "Salâten Tüncînâ" (Salât-ı Münciye) okunur:':
    'يُقال وترفع اليدان ثم تُقرأ «صلاة المنجية»:',
  'Bundan sonra tesbihâta devam edilir:': 'ثم يُستمر في التسبيح:',
  'Bundan sonra Nebe’ Sûresinin 31 ila 40. âyetleri okunur:':
    'ثم تُقرأ الآيات 31 إلى 40 من سورة النبأ:',
  'Akşam namazının farzı kılınıp selâm verildikten sonra:':
    'بعد أداء فرض صلاة المغرب والتسليم:',
  'Sünnetten sonra "Âmennâ biennehû" denilir, ardından şu cümle-i tevhid söylenir:':
    'بعد السنة يُقال «آمنا به» ثم تُقال جملة التوحيد التالية:',
  'denildikten sonra, eller duâ için kaldırılır ve (avuç içleri yere bakar şekilde) aşağıdaki "Ecirnâ" istiâzeleri okunur:':
    'بعد أن يُقال ذلك، تُرفع اليدان للدعاء (والراحتان إلى الأرض) وتُقرأ أدعية الاستعاذة «أجرنا» التالية:',
  'Yatsı namazının farzı kılınıp selâm verildikten sonra:':
    'بعد أداء فرض صلاة العشاء والتسليم:',
  'Son sünnetten ve vitirden sonra şu duâ okunur:':
    'بعد السنة الأخيرة والوتر يُقرأ هذا الدعاء:',
  'Bundan sonra Bakara sûresi 285-286. âyetleri (Âmenerrasûlü) okunur:':
    'ثم تُقرأ الآيتان 285–286 من سورة البقرة (آمن الرسول):',
};

const TITLE_NB: Record<string, string> = {
  'Estağfirullâh': 'Astaghfirullah',
  'Allâhumme ente’s-selâmu ve minke’s-selâm…':
    'Allahumma anta as-salam wa minka as-salam…',
  'denir ve eller kaldırılarak Salâten Tüncînâ (Salat-ı':
    'sies, og med hendene løftet leses Salaten Tuncina (Salat al-Munjiya)',
  'Ve terfe’unâ bihâ ‘indeke a’le’d-derecât…':
    "Wa tarfa'una biha indaka a'lad-darajat…",
  'Bu duâ okunduktan sonra 1 defa':
    'Etter at denne bønnen er lest, 1 gang',
  'Zikir (9×)': 'Dhikr (9×)',
  'Onuncusunda ise;': 'På den tiende;',
  'Allâhumme ecirnâ mine’n-nâr': 'Allahumma ajirna min an-nar',
  'Allâhumme ecirnâ min kulli nâr': 'Allahumma ajirna min kulli nar',
  'Allâhumme ecirnâ mine’d-dalâlâti ve’l-bi…':
    'Allahumma ajirna min ad-dalalati wal-bi…',
  'Allâhumme ecirnâ min belâi’n-nisâ’':
    "Allahumma ajirna min bala'in-nisa'",
  'Allâhumme ecirnâ min azâbi cehennem':
    'Allahumma ajirna min adhabi jahannam',
  'Allâhumme ecirnâ mine’r-riyâ’i ve’s-sum’…':
    "Allahumma ajirna min ar-riya'i was-sum'…",
  'Allahumme ecirnâ ve ecir Üstâzenâ ve Hoc…':
    'Allahumma, frels oss og frels vår lærer og vår veileder…',
  'Avuç içleri yukarı çevirilerek istiâzeye devam edili':
    'Med håndflatene vendt oppover fortsettes bønnene om beskyttelse',
  'Zikir (3×)': 'Dhikr (3×)',
  'Daha sonra tesbihâta devam edilir': 'Deretter fortsettes tasbihat',
  'Bu duâdan sonra "Âyetü\'l Kürsî" okunur':
    'Etter denne bønnen leses «Ayat al-Kursi»',
  'Allâhu lâ ilâhe illâ huve’l-Hayyu’l-Kayy…':
    'Allahu la ilaha illa huwa al-Hayyu al-Qayy…',
  'Sübhânallâh': 'Subhanallah',
  'Elhamdülillâh': 'Alhamdulillah',
  'Allâhu Ekber': 'Allahu Akbar',
  'Lâ ilâhe illallâhu vahdehû': 'La ilaha illallahu wahdahu',
  'Lâ ilâhe illallâh': 'La ilaha illallah',
  'Lâ ilâhe illallâhu’l-Meliku’l-Hakku’l-Mubîn':
    'La ilaha illallahu al-Maliku al-Haqqu al-Mubin',
  'İnne’llâhe ve melâiketehû': "Innallaha wa mala'ikatahu",
  'Salavat': 'Salawat',
  'Salli ve sellim Yâ Rabbi ‘alâ habîbike M…':
    'Salli wa sallim ya Rabbi ala habibika M…',
  'Elfu elfi salâtin ve elfu elfi selâmin ‘…':
    'Alfu alfi salatin wa alfu alfi salamin…',
  'Allâhumme salli ve sellim ve bârik ‘alâ …':
    'Allahumma salli wa sallim wa barik ala…',
  "Tercümân-ı İsm-i A'zam Duâsı":
    "Bønnen for det største navn (Tercuman-e Ism-e A'zam)",
  "Subhâneke Yâ Mecîd te'âleyte Yâ Melik ec…":
    "Subhanaka ya Majid ta'alayta ya Malik aj…",
  "Subhâneke Yâ Azîz te'âleyte Yâ Cebbâr ec…":
    "Subhanaka ya Aziz ta'alayta ya Jabbar aj…",
  "Subhâneke Yâ Zâhir te'âleyte Yâ Bâtın ec…":
    "Subhanaka ya Zahir ta'alayta ya Batin aj…",
  "Subhâneke Yâ Bâis te'âleyte Yâ Vâris eci…":
    "Subhanaka ya Ba'ith ta'alayta ya Warith ajir…",
  "Subhâneke Yâ Nûr te'âleyte Yâ Settâr eci…":
    "Subhanaka ya Nur ta'alayta ya Sattar ajir…",
  "Subhâneke Yâ Melik te'âleyte Yâ Muktedir…":
    "Subhanaka ya Malik ta'alayta ya Muqtadir…",
  "Subhâneke Yâ Halîm te'âleyte Yâ Vedûd ec…":
    "Subhanaka ya Halim ta'alayta ya Wadud aj…",
  "Subhâneke Yâ Nûr te'âleyte Yâ Latîf ecir…":
    "Subhanaka ya Nur ta'alayta ya Latif ajir…",
  "Subhâneke Yâ Hakk te'âleyte Yâ Mubîn eci…":
    "Subhanaka ya Haqq ta'alayta ya Mubin ajir…",
  "Subhâneke Yâ Mucemmil te'âleyte Yâ Mufad…":
    "Subhanaka ya Mujammil ta'alayta ya Mufadd…",
  "Subhâneke Yâ Hannân te'âleyte Yâ Mennân …":
    "Subhanaka ya Hannan ta'alayta ya Mannan…",
  "Subhâneke Yâ Adl te'âleyte Yâ Hakem ecir…":
    "Subhanaka ya Adl ta'alayta ya Hakam ajir…",
  'Sonra eller yukarı kaldırılır ve şöyle duâ edilir':
    'Deretter løftes hendene opp og følgende bønn bes',
  'Burada avuç içleri aşağı çevirilerek duâya devam edi':
    'Her snus håndflatene nedover og bønnen fortsettes',
  'denildikten sonra avuç içleri tekrar yukarı çevirile':
    'etter å ha sagt dette, snus håndflatene oppover igjen',
  'Bismillâhirrahmânirrahîm': 'Bismillahir-Rahmanir-Rahim',
  'Huve’llâhu’l-Hâliku’l-Bâriu’l-Musavviru …':
    "Huwallahu al-Khaliqu al-Bari'u al-Musawwiru…",
  'denir ve eller kaldırılarak "Salâten Tüncînâ" (Salat':
    'sies, og med hendene løftet leses «Salaten Tuncina» (Salat al-Munjiya)',
  'Son sünnetten sonra şu duâ okunur':
    'Etter den siste sunnahen leses denne bønnen',
  'İsm-i A’zam Duâsı': "Bønnen for det største navn (Ism-i A'zam)",
  'Yâ Subhânu Yâ Allah, Yâ Emânu Yâ Allah Y…':
    'Ya Subhanu ya Allah, ya Amanu ya Allah y…',
  'Yâ Vitru Yâ Allah, Yâ Ehadu Yâ Allah Yâ …':
    'Ya Witru ya Allah, ya Ahadu ya Allah ya…',
  'Yâ Kâdiru Yâ Allah, Yâ Sâtiru Yâ Allah Y…':
    'Ya Qadiru ya Allah, ya Satiru ya Allah y…',
  'eller yukarı kaldırılır ve şöyle duâ edilir':
    'løftes hendene opp og følgende bønn bes',
  'Bundan sonra Fetih sûresi son âyetleri okunur':
    'Deretter leses de siste versene av Surah al-Fath',
  'Huve’llezî ersele Rasûlehû bi’l-hudâ ve …':
    'Huwalladhi arsala Rasulahu bil-huda wa…',
  'Muhammedu’r-Rasûlullâh, ve’llezîne me’ah…':
    "Muhammadun Rasulullah, walladhina ma'ah…",
  'Sadekallahu’l-‘Azîm.': 'Sadaqallahu al-Azim.',
  'denir ve eller kaldırılarak "Salâten Tüncînâ" (Salât':
    'sies, og med hendene løftet leses «Salaten Tuncina» (Salat al-Munjiya)',
  'Bundan sonra tesbihâta devam edilir': 'Deretter fortsettes tasbihat',
  'Bundan sonra Nebe’ Sûresinin 31 ila 40. âyetleri oku':
    "Deretter leses versene 31 til 40 av Surah an-Naba'",
  'İnne li’l-muttekîne mefâzâ, hadâika ve e…':
    "Inna lil-muttaqina mafazan, hada'iqa wa a…",
  'Allâhumme edhilne’l-cennete me’a’l-ebrâr':
    "Allahumma adkhilna al-jannata ma'al-abrar",
  'Bi-şefâ’ati nebiyyike’l-muhtâr, ve âlihi…':
    "Bi-shafa'ati nabiyyika al-mukhtar, wa alihi…",
  'Son sünnetten ve vitirden sonra şu duâ okunur':
    'Etter den siste sunnahen og witr leses denne bønnen',
  'Ve’rham seyyidenâ Muhammeden kemâ salley…':
    'Warham sayyidana Muhammadan kama sallay…',
  'Bundan sonra Bakara sûresi 285-286. âyetleri (Âmener':
    'Deretter leses versene 285–286 av Surah al-Baqarah (Amener…',
  'Âmene’r-rasûlu bimâ unzile ileyhi mi’r-r…':
    'Amanar-rasulu bima unzila ilayhi mir-r…',
  'Lâ yukellifullâhu nefsen illâ vus’ahâ, l…':
    "La yukallifullahu nafsan illa wus'aha, l…",
  'Va’fu’annâ va’ğfirlenâ ve’rhamnâ, ente M…':
    "Wa'fu anna waghfir lana warhamna, anta M…",
};

const TITLE_AR: Record<string, string> = {
  'Estağfirullâh': 'أستغفر الله',
  'Allâhumme ente’s-selâmu ve minke’s-selâm…':
    'اللهم أنت السلام ومنك السلام…',
  'denir ve eller kaldırılarak Salâten Tüncînâ (Salat-ı':
    'يُقال وترفع اليدان ثم تُقرأ صلاة المنجية',
  'Ve terfe’unâ bihâ ‘indeke a’le’d-derecât…':
    'وترفعنا بها عندك أعلى الدرجات…',
  'Bu duâ okunduktan sonra 1 defa':
    'بعد قراءة هذا الدعاء مرة واحدة',
  'Zikir (9×)': 'ذكر (٩×)',
  'Onuncusunda ise;': 'وفي المرة العاشرة:',
  'Allâhumme ecirnâ mine’n-nâr': 'اللهم أجرنا من النار',
  'Allâhumme ecirnâ min kulli nâr': 'اللهم أجرنا من كل نار',
  'Allâhumme ecirnâ mine’d-dalâlâti ve’l-bi…':
    'اللهم أجرنا من الضلالات والبدع…',
  'Allâhumme ecirnâ min belâi’n-nisâ’':
    'اللهم أجرنا من بلاء النساء',
  'Allâhumme ecirnâ min azâbi cehennem':
    'اللهم أجرنا من عذاب جهنم',
  'Allâhumme ecirnâ mine’r-riyâ’i ve’s-sum’…':
    'اللهم أجرنا من الرياء والسمعة…',
  'Allahumme ecirnâ ve ecir Üstâzenâ ve Hoc…':
    'اللهم أجرنا وأجر أستاذنا وشيخنا…',
  'Avuç içleri yukarı çevirilerek istiâzeye devam edili':
    'تُقلب الراحتان إلى الأعلى ويُستمر في الاستعاذة',
  'Zikir (3×)': 'ذكر (٣×)',
  'Daha sonra tesbihâta devam edilir': 'ثم يُستمر في التسبيح',
  'Bu duâdan sonra "Âyetü\'l Kürsî" okunur':
    'بعد هذا الدعاء تُقرأ «آية الكرسي»',
  'Allâhu lâ ilâhe illâ huve’l-Hayyu’l-Kayy…':
    'الله لا إله إلا هو الحي القيوم…',
  'Sübhânallâh': 'سبحان الله',
  'Elhamdülillâh': 'الحمد لله',
  'Allâhu Ekber': 'الله أكبر',
  'Lâ ilâhe illallâhu vahdehû': 'لا إله إلا الله وحده',
  'Lâ ilâhe illallâh': 'لا إله إلا الله',
  'Lâ ilâhe illallâhu’l-Meliku’l-Hakku’l-Mubîn':
    'لا إله إلا الله الملك الحق المبين',
  'İnne’llâhe ve melâiketehû': 'إن الله وملائكته',
  'Salavat': 'الصلاة على النبي',
  'Salli ve sellim Yâ Rabbi ‘alâ habîbike M…':
    'صل وسلم يا رب على حبيبك محمد…',
  'Elfu elfi salâtin ve elfu elfi selâmin ‘…':
    'ألف ألف صلاة وألف ألف سلام…',
  'Allâhumme salli ve sellim ve bârik ‘alâ …':
    'اللهم صل وسلم وبارك على…',
  "Tercümân-ı İsm-i A'zam Duâsı": 'دعاء الاسم الأعظم',
  "Subhâneke Yâ Mecîd te'âleyte Yâ Melik ec…":
    'سبحانك يا مجيد تعاليت يا ملك أجرنا…',
  "Subhâneke Yâ Azîz te'âleyte Yâ Cebbâr ec…":
    'سبحانك يا عزيز تعاليت يا جبار أجرنا…',
  "Subhâneke Yâ Zâhir te'âleyte Yâ Bâtın ec…":
    'سبحانك يا ظاهر تعاليت يا باطن أجرنا…',
  "Subhâneke Yâ Bâis te'âleyte Yâ Vâris eci…":
    'سبحانك يا باعث تعاليت يا وارث أجرنا…',
  "Subhâneke Yâ Nûr te'âleyte Yâ Settâr eci…":
    'سبحانك يا نور تعاليت يا ستار أجرنا…',
  "Subhâneke Yâ Melik te'âleyte Yâ Muktedir…":
    'سبحانك يا ملك تعاليت يا مقتدر…',
  "Subhâneke Yâ Halîm te'âleyte Yâ Vedûd ec…":
    'سبحانك يا حليم تعاليت يا ودود أجرنا…',
  "Subhâneke Yâ Nûr te'âleyte Yâ Latîf ecir…":
    'سبحانك يا نور تعاليت يا لطيف أجرنا…',
  "Subhâneke Yâ Hakk te'âleyte Yâ Mubîn eci…":
    'سبحانك يا حق تعاليت يا مبين أجرنا…',
  "Subhâneke Yâ Mucemmil te'âleyte Yâ Mufad…":
    'سبحانك يا مجمّل تعاليت يا مفضّل…',
  "Subhâneke Yâ Hannân te'âleyte Yâ Mennân …":
    'سبحانك يا حنان تعاليت يا منان…',
  "Subhâneke Yâ Adl te'âleyte Yâ Hakem ecir…":
    'سبحانك يا عدل تعاليت يا حكم أجرنا…',
  'Sonra eller yukarı kaldırılır ve şöyle duâ edilir':
    'ثم تُرفع اليدان ويُدعى بهذا الدعاء',
  'Burada avuç içleri aşağı çevirilerek duâya devam edi':
    'هنا تُقلب الراحتان إلى الأسفل ويُستمر في الدعاء',
  'denildikten sonra avuç içleri tekrar yukarı çevirile':
    'بعد أن يُقال ذلك تُقلب الراحتان إلى الأعلى مرة أخرى',
  'Bismillâhirrahmânirrahîm': 'بسم الله الرحمن الرحيم',
  'Huve’llâhu’l-Hâliku’l-Bâriu’l-Musavviru …':
    'هو الله الخالق البارئ المصور…',
  'denir ve eller kaldırılarak "Salâten Tüncînâ" (Salat':
    'يُقال وترفع اليدان ثم تُقرأ «صلاة المنجية»',
  'Son sünnetten sonra şu duâ okunur':
    'بعد السنة الأخيرة يُقرأ هذا الدعاء',
  'İsm-i A’zam Duâsı': 'دعاء الاسم الأعظم',
  'Yâ Subhânu Yâ Allah, Yâ Emânu Yâ Allah Y…':
    'يا سبوح يا الله، يا أمان يا الله…',
  'Yâ Vitru Yâ Allah, Yâ Ehadu Yâ Allah Yâ …':
    'يا وتر يا الله، يا أحد يا الله…',
  'Yâ Kâdiru Yâ Allah, Yâ Sâtiru Yâ Allah Y…':
    'يا قادر يا الله، يا ساتر يا الله…',
  'eller yukarı kaldırılır ve şöyle duâ edilir':
    'تُرفع اليدان ويُدعى بهذا الدعاء',
  'Bundan sonra Fetih sûresi son âyetleri okunur':
    'ثم تُقرأ الآيات الأخيرة من سورة الفتح',
  'Huve’llezî ersele Rasûlehû bi’l-hudâ ve …':
    'هو الذي أرسل رسوله بالهدى…',
  'Muhammedu’r-Rasûlullâh, ve’llezîne me’ah…':
    'محمد رسول الله والذين معه…',
  'Sadekallahu’l-‘Azîm.': 'صدق الله العظيم.',
  'denir ve eller kaldırılarak "Salâten Tüncînâ" (Salât':
    'يُقال وترفع اليدان ثم تُقرأ «صلاة المنجية»',
  'Bundan sonra tesbihâta devam edilir': 'ثم يُستمر في التسبيح',
  'Bundan sonra Nebe’ Sûresinin 31 ila 40. âyetleri oku':
    'ثم تُقرأ الآيات 31 إلى 40 من سورة النبأ',
  'İnne li’l-muttekîne mefâzâ, hadâika ve e…':
    'إن للمتقين مفازاً حدائق وأعناباً…',
  'Allâhumme edhilne’l-cennete me’a’l-ebrâr':
    'اللهم أدخلنا الجنة مع الأبرار',
  'Bi-şefâ’ati nebiyyike’l-muhtâr, ve âlihi…':
    'بشفاعة نبيك المختار وآله…',
  'Son sünnetten ve vitirden sonra şu duâ okunur':
    'بعد السنة الأخيرة والوتر يُقرأ هذا الدعاء',
  'Ve’rham seyyidenâ Muhammeden kemâ salley…':
    'وارحم سيدنا محمداً كما صليت…',
  'Bundan sonra Bakara sûresi 285-286. âyetleri (Âmener':
    'ثم تُقرأ الآيتان 285–286 من سورة البقرة (آمن الرسول…',
  'Âmene’r-rasûlu bimâ unzile ileyhi mi’r-r…':
    'آمن الرسول بما أنزل إليه من ربه…',
  'Lâ yukellifullâhu nefsen illâ vus’ahâ, l…':
    'لا يكلف الله نفساً إلا وسعها…',
  'Va’fu’annâ va’ğfirlenâ ve’rhamnâ, ente M…':
    'واعف عنا واغفر لنا وارحمنا أنت مولانا…',
};

export function getTesbihatMeaning(
  lang: LangKey,
  meaning: string | undefined,
): string | undefined {
  if (!meaning || lang === 'tr') return meaning;
  return (lang === 'nb' ? MEANING_NB : MEANING_AR)[meaning] ?? meaning;
}

export function getTesbihatTitle(lang: LangKey, title: string): string {
  if (lang === 'tr') return title;
  return (lang === 'nb' ? TITLE_NB : TITLE_AR)[title] ?? title;
}
