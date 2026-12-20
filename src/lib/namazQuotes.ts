export interface NamazQuote {
  id: string;
  text: string;
  source: 'Bamteli' | 'Herkül';
  title: string;
  url: string;
}

export const NAMAZ_QUOTES: readonly [NamazQuote, ...NamazQuote[]] = [
  {
    id: 'nq-01',
    text: 'Namaz kendi çizgisinde, yörüngesinde eda edildiği zaman adeta size tabiatınızın bir cebr-i lutfisini yaşatarak sizi miraç noktasına getiriyor. Bu, baştan sona kadar o namazı duymaya, o namazın içinde olmaya ve namazlaşmaya bağlıdır.',
    source: 'Bamteli',
    title: 'Namazlaşma Yolu',
    url: 'https://herkul.org/bamteli/namazlasma-yolu',
  },
  {
    id: 'nq-02',
    text: 'Namaz mü’minin miracı, miraç yolunda ışığı-burağı.. yollardaki inanmış gönüllerin sefinesi-peyki-uçağı.. kurbet ve vuslat yolcusunun ötelere en yakın karargâhı, en son otağı, gaye ile hemhudut en büyük vesilelerden biridir.',
    source: 'Herkül',
    title: 'Namaz',
    url: 'https://herkul.org/kirik-testi/kirik-testi-namaz',
  },
  {
    id: 'nq-03',
    text: 'Diğer ibadetlerden farklı olarak namaz günde beş defa farz kılınmıştır. Demek ki bizim diri kalmamız adına günde beş defa O’nun kapısına müracaat etmemiz lüzumlu ki, Cenabı Hak onu öyle vecibe kılmış.',
    source: 'Bamteli',
    title: 'Namazlaşma Yolu',
    url: 'https://herkul.org/bamteli/namazlasma-yolu',
  },
  {
    id: 'nq-04',
    text: 'Günde en az beş defa namaz adlı o tatlı su kaynağına koşmalı, onunla yunup yıkanmalı, hatalarından ve günahlarından arınarak tertemiz bir ruh haletiyle Mevlâ-yı Müteâl’e yönelmeli ve adeta her vakitte bir kere daha mi’rac yapmalıdır.',
    source: 'Herkül',
    title: 'Namazı Hissetmek İçin Ne Yaptınız?',
    url: 'https://herkul.org/article/kirik-testi6-dirilis-cagrisi-177/namazi-hissetmek-icin-ne-yaptiniz/239',
  },
  {
    id: 'nq-05',
    text: 'Namaz, bütün ibadetlerin özü, ruhu ve pîridir. O, sefine-i dinin direği ve Allah’a kulluğun remzidir.',
    source: 'Bamteli',
    title: 'Vay Haline Şöyle Namaz Kılanların!..',
    url: 'https://herkul.org/bamteli/vay-haline-soyle-namaz-kilanlarin',
  },
  {
    id: 'nq-06',
    text: 'Namazla, gece-gündüz sırlı bir taksime tâbi tutulur. Hayat, ibadet eksenli bir zaman anlayışına göre tanzim edilir.. ve bu sayede davranışlarımızın, Hak murâkabesi altında hüsnü cereyanı sağlanır.. derken, ibadet dışı hareketlerimiz de, ibadet halini alır.. ibadet rengine bürünür.. ve yeryüzündeki fâni hayatımız göklerdekilerin rengiyle tüllenmeye başlar.',
    source: 'Herkül',
    title: 'Namaz',
    url: 'https://herkul.org/kirik-testi/kirik-testi-namaz',
  },
  {
    id: 'nq-07',
    text: 'Namazı hakkıyla ikâme etmeyenlerin günahlardan uzak kalmaları mümkün olmadığı gibi, günahlardan kaçınmayanların da namazı güzelce ikâme etmeleri düşünülemez.',
    source: 'Bamteli',
    title: 'Vay Haline Şöyle Namaz Kılanların!..',
    url: 'https://herkul.org/bamteli/vay-haline-soyle-namaz-kilanlarin',
  },
  {
    id: 'nq-08',
    text: 'İnsanın, Rabbiyle münasebetinde asıl olan mânâdır, özdür, ruhtur. Fakat onları taşıyan da lafızlardır, şekillerdir, kalıplardır. Bundan dolayı, mutlaka o lafızlara, kalıplara da dikkat edilmelidir. Esas alınan mânâyı, mazmunu o kalıpların taşıması lazım. Dolayısıyla, kalıp ve şekillerin hiçbir mânâsı yok denilemez. Zâhirî ahkâm onlara bina edilir. Ne var ki, namaz vardır namazdan içeri, oruç vardır oruçtan içeri.',
    source: 'Herkül',
    title: 'Namaz (Kırık Testi 1)',
    url: 'https://herkul.org/article/kirik-testi1-kirik-testi-182/namaz/29',
  },
  {
    id: 'nq-09',
    text: 'İbadet ü taatteki kusurlarımızı, yaptığımız hizmetlerle kapatamayız. Unutmamalıyız ki, hizmetlerimizin kıymeti de Allah’la münasebetlerimizdeki derinliğe vabestedir.',
    source: 'Bamteli',
    title: 'Dinin Özündeki Kolaylık ve Zor Şartlarda Namaz',
    url: 'https://herkul.org/bamteli/dinin-ozundeki-kolaylik-ve-zor-sartlarda-namaz',
  },
  {
    id: 'nq-10',
    text: 'Evet, “ikâme etmek”; namazın içinde yer alan kıyam, rükû, secde gibi rükünleri yerli yerinde, düzgün şekilde, sükûnet içinde, hakkını vererek yapmak ve bir manada “dinin direği”ni itina ile ayağa kaldırıp yerine koymak demektir.',
    source: 'Herkül',
    title: '225. Nağme: Namazın Kıyâmı, Rükûu ve Secdesinde Neler Okunabilir?',
    url: 'https://herkul.org/herkul-nagme/225-nagme-namazin-kiyami-rukuu-ve-secdesinde-neler-okunabilir',
  },
  {
    id: 'nq-11',
    text: 'İman ve namaz aynı döl yatağında neş’et etmişlerdir; namaz, imanın ikiz kardeşidir. İman, dinin ve diyanetin nazarî yanını teşkil eder; o nazarî yanın takviye edilmesi ve tabiatın bir derinliği haline getirilmesi ise ancak başta namaz olmak üzere diğer ibadetlerle mümkün olur. Bu itibarla da, denebilir ki; namaz pratik imandır, iman da nazarî bir namazdır.',
    source: 'Bamteli',
    title: 'İmanın İkiz Kardeşi',
    url: 'https://herkul.org/bamteli/imanin-ikiz-kardesi',
  },
  {
    id: 'nq-12',
    text: 'Kıyamda başka, rükûda daha başka ve secdede bambaşka şeyler duyar; kanatlanmış gibi olursunuz. Tahiyyatı okurken meseleyi ayrı bir manaya, mana içinde manaya bağlar; bir nevi Miraç burcuna yükselir; ötelere selam verir ve yücelerden selam alırsınız.',
    source: 'Herkül',
    title: 'Seni İsterim!..',
    url: 'https://herkul.org/kirik-testi/seni-isterim-2',
  },
  {
    id: 'nq-13',
    text: 'Aslında ilk tekbîr, mâsivaya ait her şeyi kendine haram kılarak harem dairesine adım atma, bütün dünyevîlikleri kapının dışında bırakma ve yalnızca Sultan-ı Kâinat’a teveccühte bulunma adına bir söz vermedir. O andan itibaren, namazın bütün dakikalarına, saniyelerine ve saliselerine tesbîh, tahmîd ve tekbîr ruhunu işleme, bir manada bütün bütün namaz kesilme ve adeta namazlaşma ahdi demektir. Melekler, bu sözün gereğini yerine getirerek namazını ikâme eden bir âbidin âlem-i misâle yansıyan resmini çizseler, ihtimal ortaya namaz çıkar; o insan ancak mücessem bir namaz kesilmiş olarak resmedilebilir.',
    source: 'Bamteli',
    title: 'Mehdîlik İddiaları ve Sübhânallah Çizgisi',
    url: 'https://herkul.org/bamteli/mehdilik-iddialari-ve-subhanallah-cizgisi',
  },
  {
    id: 'nq-14',
    text: 'Namaz bir takvim gibi hayatın her noktasını kuşatmalı. Hayatın gerçek takviminin blokajı namaz üzerine oturtulmalı. Namaz vakitleri köşe taşları olmalı ve sair işler bu köşe taşlarına göre programlanmalı.',
    source: 'Herkül',
    title: 'Cemaatla Namaz',
    url: 'https://herkul.org/kirik-testi/cemaatla-namaz',
  },
  {
    id: 'nq-15',
    text: 'Kulluk şuuruyla başınızı yere koyduğunuz zaman, Allah’a kurbet hâsıl olur. İşte o ânı iyi değerlendirmek, Kur’an-ı Kerim’de zikredilen ve Peygamber Efendimiz’den nakledilen niyazlarla Cenâb-ı Hakk’a yönelmek, ayet ve hadislerde geçmeyen duaları ise kelam-ı nefsî türünden mülahazalara emanet edip kalbin diliyle seslendirmek lazımdır.',
    source: 'Bamteli',
    title: 'Yolda Dökülenler ve İnsani Davranışlar Manzûmesi',
    url: 'https://herkul.org/bamteli/bamteli-yolda-dokulenler-ve-insani-davranislar-manzumesi',
  },
  {
    id: 'nq-16',
    text: 'Neden biz envai türlü nimetlerin bulunduğu bir sofraya davet edilmişiz gibi bir aşk u şevkle, derin bir iştiyakla teheccüd namazına kalkamıyoruz? Neden abdest alırken aynı neşveyi duymuyoruz? Neden başımızı yere koyduğumuz zaman, ‘Allahım keşke bu secde hiç bitmese!’ diyecek kadar Allah’la münasebet içinde değiliz?',
    source: 'Herkül',
    title: 'Huşu, Haşyet ve Kalb İnceliği',
    url: 'https://herkul.org/kirik-testi/husu-hasyet-ve-kalb-inceligi',
  },
  {
    id: 'nq-17',
    text: 'Alındaki secde izi, uhrevî ve melekî bir güzelliktir; o manevî bir alâmet ve farklı buuddaki bir gökçekliktir; onu Cenâb-ı Allah, melekler ve ruhânîler görürler.',
    source: 'Bamteli',
    title: 'Secde İzindeki Tehlike',
    url: 'https://herkul.org/bamteli/secde-izindeki-tehlike',
  },
  {
    id: 'nq-18',
    text: 'Doğrusu, insan tabiatına en ağır gelen namaz da sabah namazıdır. O vakitte uykusunu bölüp sıcak yatağını terk eden, abdest alıp cemaate yetişen bir insan, kendi tabiatına ve cismaniyetine başkaldırmış demektir. Mü’minler böyle zahirî bir meşakkati imanları sayesinde aşarlar.',
    source: 'Herkül',
    title: 'Gönülden Dile Hikmet Pınarı',
    url: 'https://herkul.org/kirik-testi/gonulden-dile-hikmet-pinari',
  },
  {
    id: 'nq-19',
    text: 'Bir yönüyle Berzah âlemlerine seyahat manasına gelen, âhiret âlemlerinin projektörlerinin düğmesi mahiyetinde sayılan, öbür âlemi aydınlatabilecek projektörlerin anahtarı mahiyetinde sayılan “teheccüd”, toplumumuzca, belki İslam dünyasında pek çok toplumlarca unutulmuş bir mi’ractır, bir basamaktır veya bir merdivendir. O’na (celle celâluhu) doğru yükselme ve maiyyetine ulaşma adına bir merdiven, bir mi’rac, bir asansördür.',
    source: 'Bamteli',
    title: 'Kalb-i Selîm ve Gece',
    url: 'https://herkul.org/bamteli/bamteli-kalb-i-selim-ve-gece',
  },
  {
    id: 'nq-20',
    text: 'Secde, Allah’a kulluğun zirvesi olduğu için Efendimiz de Allah’a en yakın olunan yerde sesimizi, soluğumuzu dua ile Cenab-ı Hakk’a duyurmamızı tavsiye etmiştir.',
    source: 'Herkül',
    title: 'Hazreti Ebû Bekir’e (Radıyallahu Anh) Talim Edilen Dua',
    url: 'https://herkul.org/kirik-testi/hazret-ebu-bekire-radiyallahu-anh-talim-edilen-dua',
  },
  {
    id: 'nq-21',
    text: 'Hak dostlarının her hallerine yansıyan saygı ve haşyetleri namazda adeta zirveye ulaşır. İrfan ufkunda ihsan şuuruyla eda edilen öyle bir namaz vardır ki, o namazı ikâme eden kendini o esnada huzur-u kibriyada görebilir. Öyle ki el ve ayaklarını hareket ettirirken kendini Arş’ın örtülerine dokunuyor gibi hisseder.',
    source: 'Bamteli',
    title: 'Hâce Muhammed Lütfi (Alvarlı Efe Hazretleri)',
    url: 'https://herkul.org/bamteli/hace-muhammed-lutfi-alvarli-efe-hazretleri',
  },
  {
    id: 'nq-22',
    text: 'Namazın hakikati, insanın kendinden sıyrılması ve miraç yapıyor gibi kendisini Cenâb-ı Hakk’ın karşısında hissetmesi demektir. İnsan, irfan ufkunun açıklığı ölçüsünde daha niyet ederken kalbini bütün masivadan temizlemeli, gözü başka hiçbir şey görmez olmalı, sonra da farklı bir buutta, farklı tecelliler müşahede ediyor gibi mest ve sermest bir halde namazını ikame etmelidir.',
    source: 'Herkül',
    title: 'Nuranî Kardeşlik Bağları',
    url: 'https://herkul.org/kirik-testi/nurani-kardeslik-baglari',
  },
  {
    id: 'nq-23',
    text: 'Gecelere teheccüd ile ışık saçarak ve gündüzleri her fırsatta sohbet-i Cânân’a koyularak manen beslenmeli; dostlarımıza da ümit, inşirah ve moral kaynağı olmalıyız!..',
    source: 'Bamteli',
    title: 'Musibet Zamanı İmtihanları',
    url: 'https://herkul.org/bamteli/bamteli-musibet-zamani-imtihanlari',
  },
  {
    id: 'nq-24',
    text: 'Meselâ namaz, zatında potansiyel olarak hatırlatıcı bir güce sahiptir. Kur’an-ı Kerim, “ve ekımi’s-salâte lizikrî – Beni hatırlamak için namaz kıl” (Taha/14) ayetiyle bu hakikati nazara verir.',
    source: 'Herkül',
    title: 'Allah’ı Zikir',
    url: 'https://herkul.org/kirik-testi/allah-i-zikir',
  },
  {
    id: 'nq-25',
    text: 'Hakikaten başınızı yere koyduğunuzda, O’na en yakın olduğunuzu hissederek, “Allah’ım! Ne olur şunu lütfeyle, bunu lütfeyle!” deme mevzuu, Cenâb-ı Hakk’ın ayrı bir lütfu, ayrı bir ihsanı oluyor size.',
    source: 'Bamteli',
    title: 'Zulüm, Salgın ve Ramazan',
    url: 'https://herkul.org/bamteli/zulum-salgin-ve-ramazan',
  },
  {
    id: 'nq-26',
    text: 'Peygamber Efendimiz (sallallâhu aleyhi ve sellem), bir hadislerinde, إِنَّ اللهَ جَعَلَ لِكُلِّ نَبيٍّ شَهْوَةً، وَإِنَّ شَهْوَتِي فِي قِيَامِ اللَّيْلِ “Allah her nebiye bir arzu, istek ve şehvet vermiştir. Bana gelince, benim şehvetim, gece namaz kılmaktadır.” buyurarak, bir mânâda, “Sizin cismanî ve bedenî şeylerden lezzet aldığınız gibi, Ben de Rabbime ibadet etmekten lezzet alıyorum” demek istemiş; tabiat hâline gelmiş ibadet u taat düşüncesini nazara vermiştir. İşte her bir Müslüman’ın hedefi, böyle bir ufku yakalamaya çalışmak olmalıdır.',
    source: 'Herkül',
    title: '512. Nağme: Naz değil, niyâz!..',
    url: 'https://herkul.org/herkul-nagme/512-nagme-naz-degil-niyaz',
  },
  {
    id: 'nq-27',
    text: 'Dünya karşısında rükûa varan insanlar, er geç bir gün dünya karşısında secdeye de varırlar.',
    source: 'Bamteli',
    title: 'Diriliş Süvarileri ve İhlası Kırmanın Büyük Vebali',
    url: 'https://herkul.org/bamteli/dirilis-suvarileri-ve-ihlasi-kirmanin-buyuk-vebali',
  },
  {
    id: 'nq-28',
    text: 'Gecelerini teheccüd feneriyle gündüz gibi aydınlatmış olanların berzah hayatları da ışıl ışıl olacaktır. Teheccüd, berzah karanlığına karşı bir zırh, bir silah, bir meş’ale ve kişiyi berzah azabından koruyan bir emniyet yamacıdır. Her namaz, insanın öbür âlemdeki hayatına ait bir parçayı aydınlatmayı tekeffül etmiştir; teheccüd ise, berzahın zâdı, zahiresi, azığı ve aydınlatıcısıdır.',
    source: 'Herkül',
    title: '242. Nağme: Gece Yolculuğu ve Peygamber Edebi',
    url: 'https://herkul.org/herkul-nagme/242-nagme-gece-yolculugu-ve-peygamberane-edep',
  },
  {
    id: 'nq-29',
    text: 'Teşehhüdü okurken, “el-Hüccetü’z-Zehrâ”daki mülahazalar içinde, Allah huzurunda duruyor olma şuuru ile her kelime, âdetâ bir mızrap gibi kalbimize inmeli, ses çıkarmalı.',
    source: 'Bamteli',
    title: 'Derin Müslümanlığa İhtiyaç Var!..',
    url: 'https://herkul.org/bamteli/bamteli-derin-muslumanliga-ihtiyac-var',
  },
  {
    id: 'nq-30',
    text: 'Namazı ikame etmek demek, Allah’ın (c.c.), Resûlullah’ın (s.a.s.) ve aynı zamanda yerde ve gökteki ibâd-ı sâlihînin beğenisine sunma mülâhazasına bağlı olarak eda etme demektir.',
    source: 'Herkül',
    title: 'Kur’ân Tilâveti ve Namazda İstiâzenin Hikmeti',
    url: 'https://herkul.org/kalbin-soluklari/kuran-tilaveti-ve-namazda-istiazenin-hikmeti',
  },
];

/**
 * Deterministic daily index in [0, NAMAZ_QUOTES.length - 1] based on local calendar date.
 */
export function getDailyNamazQuoteIndex(date: Date = new Date()): number {
  const epochDays = Math.floor(
    Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()) / 86_400_000,
  );
  const len = NAMAZ_QUOTES.length;
  return ((epochDays % len) + len) % len;
}

export function getNamazQuoteAt(index: number): NamazQuote {
  const len = NAMAZ_QUOTES.length;
  const normalized = ((Math.trunc(index) % len) + len) % len;
  return NAMAZ_QUOTES[normalized] ?? NAMAZ_QUOTES[0];
}

export function getDailyNamazQuote(date: Date = new Date()): NamazQuote {
  return getNamazQuoteAt(getDailyNamazQuoteIndex(date));
}
