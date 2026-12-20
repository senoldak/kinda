import type { LangKey } from './types';

export interface DuaEntry {
  id: string;
  arabic: string;
  repeat?: number;
  title: Record<LangKey, string>;
  meaning: Record<LangKey, string>;
}

export interface AsmaEntry {
  id: number;
  arabic: string;
  name: string;
  meaning: Record<LangKey, string>;
}

export const DAILY_DUAS: DuaEntry[] = [
  {
    id: 'rabbena',
    arabic: 'رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ',
    title: { tr: 'Rabbenâ Âtinâ', nb: 'Rabbana Atina', ar: 'ربنا آتنا' },
    meaning: {
      tr: 'Rabbimiz! Bize dünyada ve ahirette iyilik ver ve bizi ateş azabından koru.',
      nb: 'Vår Herre! Gi oss det gode i denne verden og det gode i det neste, og beskytt oss mot ildens straff.',
      ar: 'ربنا آتنا في الدنيا حسنة وفي الآخرة حسنة وقنا عذاب النار.',
    },
  },
  {
    id: 'ilm',
    arabic: 'رَبِّ زِدْنِي عِلْمًا',
    title: { tr: 'İlim Duası', nb: 'Bønn om kunnskap', ar: 'دعاء العلم' },
    meaning: {
      tr: 'Rabbim! İlmimi artır.',
      nb: 'Min Herre! Øk min kunnskap.',
      ar: 'ربِّ زدني علماً نافعاً.',
    },
  },
  {
    id: 'shukr',
    arabic: 'اللَّهُمَّ أَعِنِّي عَلَى ذِكْرِكَ وَشُكْرِكَ وَحُسْنِ عِبَادَتِكَ',
    title: { tr: 'Zikir ve Şükür Duası', nb: 'Bønn om dhikr og takknemlighet', ar: 'دعاء الذكر والشكر' },
    meaning: {
      tr: 'Allah’ım! Seni anmakta, sana şükretmekte ve sana güzelce kulluk etmekte bana yardım et.',
      nb: 'Allah! Hjelp meg å huske Deg, takke Deg og tilbe Deg på beste måte.',
      ar: 'اللهم أعني على ذكرك وشكرك وحسن عبادتك.',
    },
  },
  {
    id: 'hidayah',
    arabic: 'اللَّهُمَّ إِنِّي أَسْأَلُكَ الْهُدَى وَالتُّقَى وَالْعَفَافَ وَالْغِنَى',
    title: { tr: 'Hidayet ve Takva Duası', nb: 'Bønn om veiledning', ar: 'دعاء الهداية والتقى' },
    meaning: {
      tr: 'Allah’ım! Senden hidayet, takva, iffet ve gönül zenginliği dilerim.',
      nb: 'Allah! Jeg ber Deg om veiledning, gudsfrykt, ærbarhet og indre rikdom.',
      ar: 'اللهم إني أسألك الهدى والتقى والعفاف والغنى.',
    },
  },
];

export const MORNING_EVENING_DUAS: DuaEntry[] = [
  {
    id: 'me-sabah',
    arabic:
      'اَللّٰهُمَّ أَنْتَ السَّلاَمُ وَمِنْكَ السَّلاَمُ تَبَارَكْتَ وَتَعَالَيْتَ يَا ذَا الْجَلَالِ وَالْإِكْرَامِ',
    title: {
      tr: 'Sabah Namazından Sonra',
      nb: 'Etter morgenbønnen (Fajr)',
      ar: 'بعد صلاة الصبح',
    },
    meaning: {
      tr: 'Allahım! Selam Sensin, selam ve selamet de Sendendir. Çok yücesin, hayrın ve bereketin sınırsızdır ya Ze’l-Celâli ve’l-İkram.',
      nb: 'Allah! Du er Fred, og fra Deg kommer fred. Velsignet og opphøyd er Du, eier av majestet og ære.',
      ar: 'اللهم أنت السلام ومنك السلام تباركت وتعاليت يا ذا الجلال والإكرام.',
    },
  },
  {
    id: 'me-aksam',
    arabic:
      'سُبْحَانَ اللّٰهِ وَالْحَمْدُ لِلّٰهِ وَلاَ إِلٰهَ إِلاَّ اللّٰهُ وَاللّٰهُ أَكْبَرُ وَلاَ حَوْلَ وَلاَ قُوَّةَ إِلاَّ بِاللّٰهِ الْعَلِيِّ الْعَظ۪يمِ',
    title: {
      tr: 'Akşam Namazından Sonra',
      nb: 'Etter kveldsbønnen (Maghrib)',
      ar: 'بعد صلاة المغرب',
    },
    meaning: {
      tr: 'Allah’ı tüm noksan sıfatlardan tenzih ederim; bütün hamdler, övgüler, Âlemlerin Rabbi Allah’adır; Allah’tan başka tanrı yoktur; Allah çok büyüktür; güç ve kuvvet, yüce ve kuvvet sahibi olan Allah’ındır.',
      nb: 'Ære være Allah, all lovprisning tilhører Allah, ingen gud utenom Allah, Allah er størst, og det finnes ingen kraft utenom Allah.',
      ar: 'سبحان الله والحمد لله ولا إله إلا الله والله أكبر ولا حول ولا قوة إلا بالله العلي العظيم.',
    },
  },
  {
    id: 'me-yatak',
    arabic:
      'اَللّٰهُمَّ أَنْتَ خَلَقْتَ نَفْس۪ي وَأَنْتَ تَتَوَفَّاهَا، لَكَ مَمَاتُهَا وَمَحْيَاهَا إِنْ أَحْيَيْتَهَا فَاحْفَظْهَا وَإِنْ أَمَتَّهَا فَاغْفِرْ لَهَا، اَللّٰهُمَّ إِنّ۪ي أَسْأَلُكَ الْعَافِيَةَ',
    title: {
      tr: 'Yatağa Girdiğinde',
      nb: 'Ved leggetid',
      ar: 'إذا أوى إلى فراشه',
    },
    meaning: {
      tr: 'Allahım! Nefsimi Sen yarattın, onu öldürecek de Sensin. Onun ölümü de hayatı da Senin elindedir. Eğer yaşatırsan, onu koru; öldürürsen, mağfiret eyle. Allahım! Senden afiyet diliyorum.',
      nb: 'Allah! Du skapte min sjel og Du tar den tilbake. Om Du lar den leve, beskytt den; om Du lar den dø, tilgi den. Allah, jeg ber Deg om velbefinnende.',
      ar: 'اللهم أنت خلقت نفسي وأنت توفاها لك مماتها ومحياها إن أحييتها فاحفظها وإن أمتها فاغفر لها اللهم إني أسألك العافية.',
    },
  },
  {
    id: 'me-uyanis',
    arabic:
      'اَلْحَمْدُ لِلّٰهِ الَّذ۪ي أَحْيَانَا بَعْدَ مَا أَمَاتَنَا وَإِلَيْهِ النُّشُورُ',
    title: {
      tr: 'Uyandığında',
      nb: 'Når man våkner',
      ar: 'عند الاستيقاظ',
    },
    meaning: {
      tr: 'Bizi öldürdükten sonra dirilten Allah’a hamd olsun; dönüş Onadır.',
      nb: 'All lovprisning tilhører Allah, som ga oss livet tilbake etter søvnen, og til Ham er oppstandelsen.',
      ar: 'الحمد لله الذي أحيانا بعد ما أماتنا وإليه النشور.',
    },
  },
];

const RAW_ASMA: [string, string, string, string, string][] = [
  ['الرَّحْمَنُ', 'Er-Rahmân', 'Sonsuz merhamet sahibi', 'Den Mest Nåderike', 'ذو الرحمة الواسعة'],
  ['الرَّحِيمُ', 'Er-Rahîm', 'Çok bağışlayıcı ve şefkatli', 'Den Barmhjertige', 'الرحيم بعباده'],
  ['الْمَلِكُ', 'El-Melik', 'Her şeyin gerçek sahibi', 'Kongen', 'مالك الملك'],
  ['الْقُدُّوسُ', 'El-Kuddûs', 'Her eksiklikten münezzeh', 'Den Hellige', 'المنزه عن النقص'],
  ['السَّلَامُ', 'Es-Selâm', 'Esenlik kaynağı', 'Fredens Kilde', 'مصدر السلام'],
  ['الْمُؤْمِنُ', 'El-Mü’min', 'Güven veren', 'Trygghetens Giver', 'المؤمّن لعباده'],
  ['الْمُهَيْمِنُ', 'El-Müheymin', 'Gözetip koruyan', 'Beskytteren', 'الرقيب الحافظ'],
  ['الْعَزِيزُ', 'El-Azîz', 'Üstün kudret sahibi', 'Den Mektige', 'القوي الغالب'],
  ['الْجَبَّارُ', 'El-Cebbâr', 'Dilediğini yaptıran, onaran', 'Den Uimotståelige', 'الذي يجبر القلوب'],
  ['الْمُتَكَبِّرُ', 'El-Mütekebbir', 'Büyüklükte eşsiz olan', 'Den Opphøyde', 'المتعالي عن النقائص'],
  ['الْخَالِقُ', 'El-Hâlık', 'Yoktan yaratan', 'Skaperen', 'الموجد من العدم'],
  ['الْبَارِئُ', 'El-Bâri’', 'Kusursuz şekil veren', 'Formgiveren', 'خالق الخلق بانتظام'],
  ['الْمُصَوِّرُ', 'El-Musavvir', 'Suret veren', 'Skaperen av former', 'معطي الصور'],
  ['الْغَفَّارُ', 'El-Gaffâr', 'Günahları çokça örten', 'Den Stadig Tilgivende', 'كثير المغفرة'],
  ['الْقَهَّارُ', 'El-Kahhâr', 'Her şeye galip gelen', 'Den Allmektige', 'الغالب لكل شيء'],
  ['الْوَهَّابُ', 'El-Vehhâb', 'Karşılıksız bolca veren', 'Den Gavmilde', 'كثير العطاء'],
  ['الرَّزَّاقُ', 'Er-Rezzâk', 'Rızıkları yaratan', 'Forsørgeren', 'خالق الأرزاق'],
  ['الْفَتَّاحُ', 'El-Fettâh', 'Kapıları açan', 'Åpneren', 'فاتح أبواب الخير'],
  ['الْعَلِيمُ', 'El-Alîm', 'Her şeyi bilen', 'Den Allvitende', 'العالم بكل شيء'],
  ['الْقَابِضُ', 'El-Kâbıd', 'Dilediğini daraltan', 'Den som holder tilbake', 'الممسك بقدرته'],
  ['الْبَاسِطُ', 'El-Bâsıt', 'Dilediğini genişleten', 'Den som utvider', 'الباسط للرزق'],
  ['الْخَافِضُ', 'El-Hâfıd', 'Dereceleri alçaltan', 'Den som senker', 'الخافض من يشاء'],
  ['الرَّافِعُ', 'Er-Râfi’', 'Dereceleri yükselten', 'Den som løfter', 'الرافع من يشاء'],
  ['الْمُعِزُّ', 'El-Muiz', 'İzzet veren', 'Den som ærer', 'معطي العزة'],
  ['الْمُذِلُّ', 'El-Müzil', 'Zillete düşüren', 'Den som ydmyker', 'مذل المتكبرين'],
  ['السَّمِيعُ', 'Es-Semî’', 'Her şeyi işiten', 'Den Allhørende', 'السامع لكل شيء'],
  ['الْبَصِيرُ', 'El-Basîr', 'Her şeyi gören', 'Den Allseende', 'البصير بكل شيء'],
  ['الْحَكَمُ', 'El-Hakem', 'Hükmeden, haklıyı ayıran', 'Dommeren', 'الحاكم بالحق'],
  ['الْعَدْلُ', 'El-Adl', 'Sonsuz adalet sahibi', 'Den Rettferdige', 'العدل المطلق'],
  ['اللَّطِيفُ', 'El-Latîf', 'Lütfu ince olan', 'Den Mildt Vennlige', 'الرفيق بعباده'],
  ['الْخَبِيرُ', 'El-Habîr', 'Her şeyden haberdar', 'Den Allvitende om det skjulte', 'العالم ببواطن الأمور'],
  ['الْحَلِيمُ', 'El-Halîm', 'Yumuşak ve sabırlı', 'Den Overbærende', 'الذي لا يعاجل بالعقوبة'],
  ['الْعَظِيمُ', 'El-Azîm', 'Pek yüce ve azametli', 'Den Storslagne', 'العظيم الشأن'],
  ['الْغَفُورُ', 'El-Gafûr', 'Çok bağışlayan', 'Den Tilgivende', 'كثير العفو والمغفرة'],
  ['الشَّكُورُ', 'Eş-Şekûr', 'Az iyiliğe çok karşılık veren', 'Den Takknemlige', 'المثيب على القليل بالكثير'],
  ['الْعَلِيُّ', 'El-Aliyy', 'Çok yüce', 'Den Høyeste', 'الرفيع القدر'],
  ['الْكَبِيرُ', 'El-Kebîr', 'Büyüklükte sınırsız', 'Den Store', 'الكبير المتعال'],
  ['الْحَفِيظُ', 'El-Hafîz', 'Her şeyi koruyup gözeten', 'Vokteren', 'الحافظ لكل شيء'],
  ['الْمُقِيتُ', 'El-Mukît', 'Her canlının gıdasını veren', 'Opprettholderen', 'القائم على الأقوات'],
  ['الْحَسِيبُ', 'El-Hasîb', 'Hesaba çeken, yeterli olan', 'Den som krever regnskap', 'الكافي والمحاسب'],
  ['الْجَلِيلُ', 'El-Celîl', 'Celal ve ululuk sahibi', 'Den Majestetiske', 'ذو الجلال والعظمة'],
  ['الْكَرِيمُ', 'El-Kerîm', 'Çok cömert', 'Den Edelmodige', 'الجواد المعطي'],
  ['الرَّقِيبُ', 'Er-Rakîb', 'Her an gözetleyen', 'Den Våkne', 'المطلع على كل شيء'],
  ['الْمُجِيبُ', 'El-Mücîb', 'Duaları kabul eden', 'Den som svarer', 'مجيب الدعاء'],
  ['الْوَاسِعُ', 'El-Vâsi’', 'İlmi ve rahmeti geniş', 'Den Ubegrensede', 'واسع الرحمة والعلم'],
  ['الْحَكِيمُ', 'El-Hakîm', 'Sonsuz hikmet sahibi', 'Den Vise', 'ذو الحكمة البالغة'],
  ['الْوَدُودُ', 'El-Vedûd', 'Çok seven ve sevilen', 'Den Kjærlige', 'المحب لعباده'],
  ['الْمَجِيدُ', 'El-Mecîd', 'Şanı pek yüce', 'Den Ærerike', 'ذو المجد والكرم'],
  ['الْبَاعِثُ', 'El-Bâis', 'Ölüleri dirilten', 'Gjenoppvekkeren', 'باعث الموتى'],
  ['الشَّهِيدُ', 'Eş-Şehîd', 'Her şeye şahit', 'Vitnet', 'الشاهد على كل شيء'],
  ['الْحَقُّ', 'El-Hakk', 'Varlığı değişmeyen gerçek', 'Sannheten', 'الثابت الوجود'],
  ['الْوَكِيلُ', 'El-Vekîl', 'Güvenilip dayanılan', 'Forvalteren', 'المتوكل بأمور العباد'],
  ['الْقَوِيُّ', 'El-Kaviyy', 'Gücü sonsuz', 'Den Sterke', 'القوي التام'],
  ['الْمَتِينُ', 'El-Metîn', 'Pek sağlam ve sarsılmaz', 'Den Urokkelige', 'الشديد القوة'],
  ['الْوَلِيُّ', 'El-Veliyy', 'Müminlerin dostu', 'Beskyttervennen', 'الناصر والمحب'],
  ['الْحَمِيدُ', 'El-Hamîd', 'Her türlü övgüye layık', 'Den Prisverdige', 'المستحق للحمد'],
  ['الْمُحْصِي', 'El-Muhsî', 'Her şeyin sayısını bilen', 'Opptelleren', 'المحيط بكل عدد'],
  ['الْمُبْدِئُ', 'El-Mübdi’', 'İlk kez yaratan', 'Opprinnelsen', 'المبدئ للخلق'],
  ['الْمُعِيدُ', 'El-Muîd', 'Yeniden yaratan', 'Gjenoppretteren', 'المعيد للخلق'],
  ['الْمُحْيِي', 'El-Muhyî', 'Hayat veren', 'Livgiveren', 'واهب الحياة'],
  ['الْمُمِيتُ', 'El-Mümît', 'Hayatı sonlandıran', 'Dødens Skaper', 'خالق الموت'],
  ['الْحَيُّ', 'El-Hayy', 'Ebediyen diri', 'Den Evig Levende', 'الحي الذي لا يموت'],
  ['الْقَيُّومُ', 'El-Kayyûm', 'Her şeyi ayakta tutan', 'Den Selvbestående', 'القائم على كل شيء'],
  ['الْوَاجِدُ', 'El-Vâcid', 'Dilediğini bulan', 'Finneren', 'الذي لا يعجزه شيء'],
  ['الْمَاجِدُ', 'El-Mâcid', 'Şanı ve keremi yüce', 'Den Edle', 'العظيم الشأن'],
  ['الْوَاحِدُ', 'El-Vâhid', 'Tek olan', 'Den Ene', 'الفرد الصمد'],
  ['الْأَحَدُ', 'El-Ehad', 'Eşi benzeri olmayan bir', 'Den Unike', 'الذي لا شريك له'],
  ['الصَّمَدُ', 'Es-Samed', 'Her şeyin muhtaç olduğu', 'Den Evige Tilflukt', 'المقصود في الحوائج'],
  ['الْقَادِرُ', 'El-Kâdir', 'Her şeye gücü yeten', 'Den Mektige', 'القادر على كل شيء'],
  ['الْمُقْتَدِرُ', 'El-Muktedir', 'Mutlak kudret sahibi', 'Den Allmektige', 'المالك للقدرة التامة'],
  ['الْمُقَدِّمُ', 'El-Mukaddim', 'Dilediğini öne geçiren', 'Den som fremmer', 'المقدم من يشاء'],
  ['الْمُؤَخِّرُ', 'El-Muahhir', 'Dilediğini geriye bırakan', 'Den som utsetter', 'المؤخر من يشاء'],
  ['الْأَوَّلُ', 'El-Evvel', 'Başlangıcı olmayan', 'Den Første', 'الذي لا بداية له'],
  ['الْآخِرُ', 'El-Âhir', 'Sonu olmayan', 'Den Siste', 'الذي لا نهاية له'],
  ['الظَّاهِرُ', 'Ez-Zâhir', 'Varlığı apaçık', 'Den Åpenbare', 'الظاهر بآياته'],
  ['الْبَاطِنُ', 'El-Bâtın', 'Akılla kavranamayan', 'Den Skjulte', 'الذي لا تدركه الأبصار'],
  ['الْوَالِي', 'El-Vâlî', 'Kâinatı idare eden', 'Herskeren', 'المتولي لأمور الخلق'],
  ['الْمُتَعَالِي', 'El-Müteâlî', 'Aşkın ve pek yüce', 'Den Aller Høyeste', 'المتعالي على كل شيء'],
  ['الْبَرُّ', 'El-Berr', 'İyiliği ve ihsanı bol', 'Den Gode', 'كثير الإحسان والبر'],
  ['التَّوَّابُ', 'Et-Tevvâb', 'Tövbeleri çok kabul eden', 'Den som tar imot anger', 'قابل التوبة'],
  ['الْمُنْتَقِمُ', 'El-Müntakim', 'Zalimlere karşılık veren', 'Den som straffer rettferdig', 'المنتصر للمظلومين'],
  ['الْعَفُوُّ', 'El-Afüvv', 'Çok affedici', 'Den Tilgivende', 'الماحي للذنوب'],
  ['الرَّؤُوفُ', 'Er-Raûf', 'Çok şefkatli', 'Den Medfølende', 'شديد الرحمة'],
  ['مَالِكُ الْمُلْكِ', 'Mâlikü’l-Mülk', 'Mülkün ebedi sahibi', 'Eieren av all makt', 'مالك الملك كله'],
  ['ذُو الْجَلَالِ وَالْإِكْرَامِ', 'Zü’l-Celâli ve’l-İkrâm', 'Celal ve ikram sahibi', 'Eier av majestet og ære', 'صاحب العظمة والكرم'],
  ['الْمُقْسِطُ', 'El-Muksit', 'Adaletle hükmeden', 'Den Rettferdige', 'العادل في حكمه'],
  ['الْجَامِعُ', 'El-Câmi’', 'Bir araya getiren', 'Samleren', 'جامع الخلائق'],
  ['الْغَنِيُّ', 'El-Ganiyy', 'Hiçbir şeye muhtaç olmayan', 'Den Uavhengige', 'المستغني عن كل شيء'],
  ['الْمُغْنِي', 'El-Muğnî', 'Zenginlik veren', 'Den som beriker', 'مغني من يشاء'],
  ['الْمَانِعُ', 'El-Mâni’', 'Dilediğine engel olan', 'Forhindreren', 'المانع بحكمته'],
  ['الضَّارُّ', 'Ed-Dârr', 'Zarar verecek şeyleri yaratan', 'Skaperen av prøvelser', 'المقدر للضر بحكمة'],
  ['النَّافِعُ', 'En-Nâfi’', 'Fayda veren', 'Den som gagner', 'خالق النفع والخير'],
  ['النُّورُ', 'En-Nûr', 'Âlemleri nurlandıran', 'Lyset', 'منور السماوات والأرض'],
  ['الْهَادِي', 'El-Hâdî', 'Doğru yolu gösteren', 'Veilederen', 'المرشد إلى الحق'],
  ['الْبَدِيعُ', 'El-Bedî’', 'Eşsiz ve benzersiz yaratan', 'Den Makeløse Skaper', 'خالق بلا مثال سابق'],
  ['الْبَاقِي', 'El-Bâkî', 'Varlığı ebedi olan', 'Den Evige', 'الدائم بلا فناء'],
  ['الْوَارِثُ', 'El-Vâris', 'Her şeyin gerçek varisi', 'Arvingen', 'الباقي بعد فناء الخلق'],
  ['الرَّشِيدُ', 'Er-Reşîd', 'Doğruya ulaştıran', 'Den Rette Veileder', 'المرشد بالحكمة'],
  ['الصَّبُورُ', 'Es-Sabûr', 'Çok sabırlı olan', 'Den Tålmodige', 'الحليم الصبور'],
];

export const ASMA_UL_HUSNA: AsmaEntry[] = RAW_ASMA.map(
  ([arabic, name, tr, nb, ar], idx) => ({
    id: idx + 1,
    arabic,
    name,
    meaning: { tr, nb, ar },
  }),
);

export function getDailyDua(date: Date = new Date()): DuaEntry {
  const start = new Date(date.getFullYear(), 0, 0);
  const diff = date.getTime() - start.getTime();
  const dayOfYear = Math.floor(diff / 86_400_000);
  return DAILY_DUAS[Math.abs(dayOfYear) % DAILY_DUAS.length]!;
}
