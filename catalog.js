const STORE = {
  brand: "Florist Bey",
  tagline: "Çiçek ve bitki koleksiyonu",
  whatsapp: "", // Örn: "905321234567" — boş bırakılırsa WhatsApp kişi seçiciyle açılır
  instagram: "", // Örn: "floristbey"
  deliveryNote: "Aynı gün özenli teslimat · Günlük taze seçki",
  hours: "Her gün 09:00 – 21:00"
};

const products = [
  [
    "Kırmızı Güller",
    "Kadife dokulu kırmızı güller, zarif cipso dokunuşları ve saten kurdele.",
    "f0cdcd",
    "13",
    "#b00824"
  ],
  [
    "Pembe Şakayık",
    "Yumuşak pembe tonlarda kat kat açan bahçe şakayıkları.",
    "f6dedf",
    "12",
    "#ee91ab"
  ],
  [
    "Beyaz Lilyum",
    "Beyaz lilyumların arasında ferah okaliptüs dalları ve saten kurdele.",
    "e6eadb",
    "34",
    "#fffdf1"
  ],
  [
    "Ayçiçeği",
    "Güneş sarısı ayçiçeklerine eşlik eden minik beyaz kır papatyaları.",
    "f8e3ae",
    "24",
    "#ffc017"
  ],
  [
    "Pembe Laleler",
    "Kıvrımlı saplar üzerinde taze pembe bahar laleleri.",
    "f6d7dc",
    "12",
    "#ef7899"
  ],
  [
    "Mavi Ortanca",
    "Bulut mavisi ortancalarla hazırlanan dolgun ve huzurlu bir buket.",
    "d5e3ef",
    "23",
    "#85b7ec"
  ],
  [
    "Mor Lisyantus",
    "Lavanta tonlarında ince yapraklı, zarif katmerli lisyantuslar.",
    "e6daef",
    "14",
    "#9261ca"
  ],
  [
    "Beyaz Papatya",
    "Sarı merkezli taze papatyalardan oluşan sade ve samimi bir kır buketi.",
    "f2ebcc",
    "24",
    "#fffef7"
  ],
  [
    "Krem Güller",
    "Fildişi ve şampanya tonlarında zamansız, zarif bir gül buketi.",
    "f0e4cd",
    "13",
    "#ffe6b8"
  ],
  [
    "Fuşya Gerbera",
    "Canlı fuşya gerberalarla enerji dolu, renkli bir kutlama buketi.",
    "f4cfde",
    "23",
    "#e01677"
  ],
  [
    "Turuncu Ranunkulus",
    "Mandalina tonlarında katmerli, ipeksi düğün çiçekleri.",
    "f9d9bb",
    "23",
    "#ff7625"
  ],
  [
    "Lavanta",
    "Mor lavanta başakları arasında hafif beyaz cipso çiçekleri.",
    "e3dcef",
    "34",
    "#a188d7"
  ],
  [
    "Bordo Yıldız",
    "Derin bordo tonlarında heybetli ve karakterli yıldız çiçekleri.",
    "e3c5cb",
    "13",
    "#891137"
  ],
  [
    "Pembe Lilyum",
    "Pembe oryantal lilyumların geniş, kokulu taç yaprakları.",
    "f3d8de",
    "12",
    "#f88aaf"
  ],
  [
    "Sarı Mimoza",
    "İnce yeşil dallar üzerinde güneş sarısı kadifemsi mimoza kümeleri.",
    "f6e8b8",
    "24",
    "#ffd427"
  ],
  [
    "Beyaz Orkide",
    "Beyaz orkidelerle hazırlanan incelikli ve gösterişli kutlama buketi.",
    "e1e9de",
    "34",
    "#fffff6"
  ],
  [
    "Bahar Buketi",
    "Pastel tonlardaki mevsim çiçeklerinin dengeli ve neşeli uyumu.",
    "f1dcd2",
    "24",
    "#f4acbe"
  ],
  [
    "Mercan Gülleri",
    "Sıcak mercan tonlarında katmerli bahçe gülleri.",
    "f6d6c5",
    "12",
    "#ff745e"
  ],
  [
    "Mor Laleler",
    "Koyu mor lalelerin yalın, asil ve modern silüeti.",
    "e1d3ea",
    "14",
    "#683783"
  ],
  [
    "Beyaz Gala",
    "Uzun saplı beyaz gala çiçeklerinin heykelsi doğal kıvrımları.",
    "e5ebcf",
    "34",
    "#fffef3"
  ],
  [
    "Saksılı Orkide",
    "Kavisli dallarda uzun süre canlı kalan zarif beyaz orkide çiçekleri.",
    "e7e9db",
    "63",
    "#fffef5"
  ],
  [
    "Antoryum",
    "Parlak kırmızı çiçekleri ve kalp biçimli yapraklarıyla canlı bir saksı klasiği.",
    "f2d3ce",
    "61",
    "#d72330"
  ],
  [
    "Pembe Siklamen",
    "Desenli kalp yaprakların üzerinde yükselen pembe siklamen çiçekleri.",
    "f6dbe4",
    "62",
    "#e54188"
  ],
  [
    "Afrika Menekşesi",
    "Kadifemsi koyu yapraklar arasında açan derin mor menekşe kümeleri.",
    "e7ddf0",
    "64",
    "#7541ad"
  ],
  [
    "Altın Fıçı",
    "Altın sarısı dikenlerle çevrili, yuvarlak formlu dekoratif mini kaktüs.",
    "ede3bd",
    "72",
    "#cda632"
  ],
  [
    "Tavşan Kulağı",
    "Çift kulakları andıran sevimli oval gövdeli mini kaktüs.",
    "dfe9ce",
    "74",
    "#86a443"
  ],
  [
    "Sütun Kaktüs",
    "Bir arada yükselen ince yeşil gövdeleriyle minimalist masa kaktüsü.",
    "e4e2cf",
    "73",
    "#46784c"
  ],
  [
    "Çiçekli Kaktüs",
    "Tepesinde minik pembe çiçek tacı taşıyan zarif bir Mammillaria.",
    "f1d9df",
    "71",
    "#ff89b2"
  ],
  [
    "Eçeverya",
    "Gül rozeti biçiminde dizilen mavi yeşil etli yapraklar.",
    "d5e8e3",
    "81",
    "#87bbaa"
  ],
  [
    "Zebra Sukulent",
    "Koyu yeşil sivri yapraklar üzerinde belirgin beyaz yatay çizgiler.",
    "e2e8d2",
    "84",
    "#417346"
  ],
  [
    "Para Ağacı",
    "Yuvarlak parlak yapraklı, bereket simgesi minyatür Crassula.",
    "efe2cd",
    "83",
    "#639448"
  ],
  [
    "Aloe Vera",
    "Sivri uçlu etli yapraklarıyla doğal, sade ve bakımı kolay bir sukulent.",
    "dce9d9",
    "82",
    "#6d9c50"
  ],
  [
    "Areka",
    "İnce yaprakları ve yayvan dallarıyla mekâna ferahlık katan salon palmiyesi.",
    "dce6cb",
    "a3",
    "#749830"
  ],
  [
    "Starliçe",
    "Geniş tropik yapraklar arasından yükselen heykelsi turuncu cennet kuşu çiçeği.",
    "f6dfcf",
    "a4",
    "#ff7722"
  ],
  [
    "Muz Ağacı",
    "Büyük parlak yeşil yapraklarıyla yaşam alanlarında tropik bir köşe yaratır.",
    "dbe8bf",
    "a2",
    "#79a52c"
  ],
  [
    "Yuka",
    "Sağlam gövde ucunda sivri yaprak demetleriyle mimari bir salon bitkisi.",
    "e8e2c8",
    "a1",
    "#537132"
  ],
  [
    "Deve Tabanı",
    "Derin yarıklı, parlak yeşil yapraklarıyla modern mekânların gözdesi.",
    "cfe2cf",
    "a3",
    "#306940"
  ],
  [
    "Bonsai",
    "Kıvrımlı gövdesi ve dengeli tacıyla huzur veren minyatür bir ağaç.",
    "e5dcc6",
    "a4",
    "#547832"
  ],
  [
    "Palmiye",
    "Yelpaze yapraklı formuyla aydınlık köşelere zarif bir yükseklik katar.",
    "efe5cc",
    "a2",
    "#738c38"
  ],
  [
    "Japon Kirazı",
    "İnce dalları saran pastel pembe bahar çiçekleriyle şiirsel bir görünüm.",
    "f4d7e0",
    "a1",
    "#f392ad"
  ],
  [
    "Orkide Vazosu",
    "Klasik krem vazoda kavisli beyaz orkide dallarıyla zamansız zarafet.",
    "e5eada",
    "b3",
    "#fffdf1"
  ],
  [
    "Gül Vazosu",
    "Pudra pembesi katmerli bahçe gülleri ve okaliptüsle romantik vazo aranjmanı.",
    "f6dcdc",
    "b4",
    "#eda4b6"
  ],
  [
    "Mavi Bulut",
    "Açık mavi ortancalardan oluşan hacimli ve ferah bir masa aranjmanı.",
    "dae6f4",
    "b2",
    "#8cb9ea"
  ],
  [
    "Mercan Şakayık",
    "Katmerli şakayıkların sıcak mercan tonlarıyla zenginleşen vazo tasarımı.",
    "f5d2c4",
    "b1",
    "#f86f63"
  ],
  [
    "Beyaz Zambak",
    "Krem vazoda canlı yapraklar üzerinde açan gösterişli beyaz lilyumlar.",
    "ebe9cf",
    "b3",
    "#fffff5"
  ],
  [
    "Gün Işığı",
    "Sarı ayçiçekleriyle masalara sıcaklık ve enerji taşıyan aranjman.",
    "f7e6b3",
    "b4",
    "#ffc321"
  ],
  [
    "Lavanta Vazosu",
    "Mor lavanta başaklarıyla dingin, doğal ve rustik bir vazo tasarımı.",
    "e7dff0",
    "b2",
    "#9671c2"
  ],
  [
    "Lale Vazosu",
    "Açık pembe lalelerle baharın tazeliğini yansıtan zarif masa vazosu.",
    "f7dde2",
    "b1",
    "#f690ab"
  ],
  [
    "Papatya Vazosu",
    "Beyaz kır papatyalarından oluşan içten ve aydınlık bir seçki.",
    "f5ebce",
    "b3",
    "#fffff4"
  ],
  [
    "Mimoza Vazosu",
    "Küçük sarı çiçek kümeleriyle ışıldayan dallı bahar mimozası.",
    "f9e8b7",
    "b4",
    "#ffda29"
  ],
  [
    "Krem Pampas",
    "Doğal krem tonlarında yumuşak dokulu dekoratif kuru pampas başakları.",
    "efe3d5",
    "b2",
    "#e4c28b"
  ],
  [
    "Gala Vazosu",
    "Uzun saplı beyaz galaların sade ve heykelsi vazo düzenlemesi.",
    "e5ecda",
    "b1",
    "#fffdf6"
  ],
  [
    "Antoryum Vazosu",
    "Kalp biçimli parlak kırmızı çiçeklerle mekâna güçlü ve canlı bir vurgu.",
    "f2d7ce",
    "b3",
    "#e31f2a"
  ],
  [
    "Barış Çiçeği",
    "Klasik ayaklı krem saksıda koyu yeşil yapraklar arasından yükselen beyaz çiçekler.",
    "e7e9d9",
    "64",
    "#fffff6"
  ],
  [
    "Eğrelti Otu",
    "Ayaklı seramik saksıdan zarifçe dökülen gür ve ince yeşil yapraklar.",
    "e2eacb",
    "62",
    "#78a837"
  ],
  [
    "Paşa Kılıcı",
    "Ayaklı krem saksıda dik, sarı şeritli yapraklarıyla yalın ve dayanıklı bir form.",
    "eee7d0",
    "61",
    "#577f3f"
  ],
  [
    "Pembe Kalanşo",
    "Parlak etli yaprakların üzerinde uzun süre açan pembe kalanşo kümeleri.",
    "f7dce4",
    "62",
    "#ee5d91"
  ],
  [
    "Guzmanya",
    "Kemerli yeşil yaprakların merkezinden yükselen parlak kızıl tropik rozet.",
    "f2dcd6",
    "63",
    "#dc1a32"
  ],
  [
    "Açelya",
    "Canlı pembe tonlarda bol çiçekli, kompakt ve gösterişli saksı çalısı.",
    "f4d7e3",
    "64",
    "#ef5b9b"
  ],
  [
    "Gardenya",
    "Parlak koyu yapraklar arasında yoğun kokulu, krem beyazı katmerli çiçekler.",
    "e6eadb",
    "61",
    "#fffcf0"
  ],
  [
    "Begonya",
    "Yumuşak pembe katmerli çiçekleriyle yaşam alanlarına romantik bir dokunuş.",
    "f5dde1",
    "62",
    "#ed7e9a"
  ],
  [
    "Atatürk Çiçeği",
    "Kadifemsi kırmızı üst yapraklarıyla kış dönemine sıcak ve iddialı bir renk.",
    "f0d5d3",
    "63",
    "#c51d2e"
  ],
  [
    "Klivya",
    "Uzun şerit yapraklar arasından açan sıcak turuncu çiçek demetleri.",
    "f6e2cf",
    "64",
    "#ff7423"
  ],
  [
    "Çan Çiçeği",
    "İnce yaprakların üzerinde mor çan biçimli zarif bahar çiçekleri.",
    "e6def2",
    "61",
    "#7951bf"
  ],
  [
    "Sümbül",
    "Hoş kokulu pembe çiçek başaklarıyla baharı eve taşıyan saksı sümbülü.",
    "f3dce7",
    "62",
    "#ef88b1"
  ],
  [
    "Nergis",
    "Güneş sarısı taze çiçekleri ve ferah kokusuyla aydınlık bahar nergisleri.",
    "f6ecc8",
    "63",
    "#fdd532"
  ],
  [
    "Çuha Çiçeği",
    "Açık pembe katmerli çiçekleriyle pencere kenarlarına neşe katan saksı çiçeği.",
    "f5dae4",
    "64",
    "#f25c91"
  ],
  [
    "Mini Gül",
    "Seramik saksıda kadife kırmızı minyatür güllerle kalıcı bir hediye.",
    "f2d4d8",
    "61",
    "#c00d27"
  ],
  [
    "Spiral Kaktüs",
    "Sarmal kıvrımlı gövdesiyle koleksiyonluk, heykelsi bir mini kaktüs.",
    "e3ead9",
    "72",
    "#518442"
  ],
  [
    "Mercan Kaktüsü",
    "Saksı kenarından yumuşakça sarkan ince yeşil mercan sürgünleri.",
    "e9ebd5",
    "73",
    "#6b9438"
  ],
  [
    "Dikenli İncir",
    "Yassı ve oval gövdeleriyle doğal çöl estetiği taşıyan klasik Opuntia.",
    "ede6d4",
    "74",
    "#719039"
  ],
  [
    "Maymun Kuyruğu",
    "Beyaz yumuşak tüylerle kaplı uzun ve sarkık dallarıyla dikkat çekici bir tür.",
    "ece7d7",
    "71",
    "#93a555"
  ],
  [
    "Mavi Kaktüs",
    "Pudralı maviye çalan dik sütun formuyla modern masa üstü kaktüsü.",
    "dae8ea",
    "72",
    "#598e91"
  ],
  [
    "Yıldız Kaktüs",
    "Geometrik yıldız kesiti ve kompakt yapısıyla zarif bir Astrophytum.",
    "f3ebd0",
    "73",
    "#e8bf39"
  ],
  [
    "Yaşlı Adam Kaktüsü",
    "Gümüşi beyaz tüylerle sarılı dik sütun gövdeli karakteristik kaktüs.",
    "eae5dc",
    "74",
    "#e6e3d8"
  ],
  [
    "Ay Kaktüsü",
    "Yeşil gövde üzerinde parlak kızıl tepesiyle kontrast yaratan aşılı kaktüs.",
    "f4dbd8",
    "71",
    "#e73039"
  ],
  [
    "İnci Tanesi",
    "Saksı kenarından inci dizisi gibi dökülen zarif yuvarlak yapraklar.",
    "e2ebd8",
    "82",
    "#79a450"
  ],
  [
    "Mor Aeonyum",
    "Derin mürdüm ve mor tonlarında gül biçimli yaprak rozetleri.",
    "e8dce6",
    "83",
    "#622b55"
  ],
  [
    "Eşek Kuyruğu",
    "Dolgun mavi yeşil yapraklarla bezeli, zarifçe sarkan sukulent dalları.",
    "dceae3",
    "84",
    "#83b493"
  ],
  [
    "Panda Bitkisi",
    "Kadifemsi gümüşi yaprak uçlarında koyu kahve benekli sevimli Kalanchoe.",
    "e8e7dc",
    "81",
    "#94a885"
  ],
  [
    "Bordo Kauçuk",
    "Derin bordo ve koyu yeşil parlak yapraklarıyla güçlü bir salon bitkisi.",
    "ebd8dd",
    "a2",
    "#773649"
  ],
  [
    "Keman Yapraklı Fikus",
    "Geniş, dalgalı ve damarlı yapraklarıyla salonların en ikonik bitkisi.",
    "dde8d8",
    "a3",
    "#458439"
  ],
  [
    "Zamia",
    "Mumsu parlak yapraklı dik sürgünleriyle az ışıkta bile kolayca büyür.",
    "e3eadc",
    "a4",
    "#46844a"
  ],
  [
    "Dua Çiçeği",
    "Gümüşi desenli yuvarlak yaprakları gün ışığına göre nazikçe hareket eder.",
    "e4ebdf",
    "a1",
    "#81a36b"
  ],
  [
    "Pembe Fittonya",
    "Koyu yeşil minik yapraklar üzerinde ince pembe damar ağıyla göz alıcı.",
    "f4dfe4",
    "a2",
    "#e68ba3"
  ],
  [
    "Salon Sarmaşığı",
    "Kalp biçimli parlak yeşil yapraklarıyla raflardan zarifçe sarkan sarmaşık.",
    "e6edd6",
    "a3",
    "#8aad3d"
  ],
  [
    "Kurdele Çiçeği",
    "Krem ve yeşil çizgili şerit yapraklarıyla havayı ferahlatan klasik tür.",
    "edf0d9",
    "a4",
    "#afbf57"
  ],
  [
    "Karpuz Peperomya",
    "Gümüşi karpuz desenli yuvarlak yapraklarıyla masalara karakter katar.",
    "e0eadf",
    "a1",
    "#7fa674"
  ],
  [
    "Fil Kulağı",
    "Belirgin açık damarlı, ok biçimli koyu yapraklarıyla dramatik bir Alocasia.",
    "dce7df",
    "a2",
    "#356941"
  ],
  [
    "Kentya",
    "Hafifçe kemerlenen ince palmiye yapraklarıyla dingin ve sofistike bir silüet.",
    "e8edd8",
    "a3",
    "#759836"
  ],
  [
    "Marginata",
    "İnce kızıl kenarlı sivri yapraklarıyla dik ve modern bir Dracaena.",
    "ede4db",
    "a4",
    "#8c644c"
  ],
  [
    "Maranta",
    "Kızıl damarlı kadifemsi desenli yapraklarıyla tropik bir masa bitkisi.",
    "f0dde2",
    "a1",
    "#c85772"
  ],
  [
    "Kuru Palmiye",
    "Doğal krem palmiye yaprakları ve yumuşak pampas başaklarının uyumu.",
    "f1e7d8",
    "b2",
    "#dcb98b"
  ],
  [
    "Mor Statik",
    "Rengini uzun süre koruyan mor kuru çiçeklerle kalıcı bir vazo seçkisi.",
    "e8dff2",
    "b3",
    "#9561c0"
  ],
  [
    "Renkli Gerbera",
    "Fuşya, turuncu ve sarı gerberalarla masalara coşku katan canlı aranjman.",
    "f6dce6",
    "b4",
    "#ef4083"
  ],
  [
    "Turuncu Lilyum",
    "Seramik vazoda sıcak turuncu tonlu, geniş taç yapraklı kokulu lilyumlar.",
    "f8e2cf",
    "b1",
    "#f47720"
  ],
  [
    "Kırmızı Lale",
    "Vazoda taze kırmızı bahar lalelerinin yalın ve çarpıcı duruşu.",
    "f3d6da",
    "b2",
    "#cc142a"
  ],
  [
    "Mavi Delfinyum",
    "Uzun zarif dallarda sıralanan gök mavisi çiçeklerle ferah bir vazo düzeni.",
    "dce6f4",
    "b3",
    "#5087df"
  ],
  [
    "Pembe Karanfil",
    "Katmerli pembe karanfillerin romantik ve uzun ömürlü vazo aranjmanı.",
    "f6dfe8",
    "b4",
    "#f794ba"
  ],
  [
    "Beyaz Kasımpatı",
    "Seramik vazoda dolgun beyaz kasımpatılarla sade ve aydınlık bir görünüm.",
    "ebe9db",
    "b1",
    "#fffff5"
  ]
];
const sourcesNames = [
  "images/01-kirmizi-guller.webp",
  "images/02-pembe-sakayik.webp",
  "images/03-beyaz-lilyum.webp",
  "images/04-aycicegi.webp",
  "images/05-pembe-laleler.webp",
  "images/06-mavi-ortanca.webp",
  "images/07-mor-lisyantus.webp",
  "images/08-beyaz-papatya.webp",
  "images/09-krem-guller.webp",
  "images/10-fusya-gerbera.webp",
  "images/11-turuncu-ranunkulus.webp",
  "images/12-lavanta.webp",
  "images/13-bordo-yildiz.webp",
  "images/14-pembe-lilyum.webp",
  "images/15-sari-mimoza.webp",
  "images/16-beyaz-orkide.webp",
  "images/17-bahar-buketi.webp",
  "images/18-mercan-gulleri.webp",
  "images/19-mor-laleler.webp",
  "images/20-beyaz-gala.webp",
  "images/21-saksili-orkide.webp",
  "images/22-antoryum.webp",
  "images/23-pembe-siklamen.webp",
  "images/24-afrika-meneksesi.webp",
  "images/25-altin-fici.webp",
  "images/26-tavsan-kulagi.webp",
  "images/27-sutun-kaktus.webp",
  "images/28-cicekli-kaktus.webp",
  "images/29-eceverya.webp",
  "images/30-zebra-sukulent.webp",
  "images/31-para-agaci.webp",
  "images/32-aloe-vera.webp",
  "images/33-areka.webp",
  "images/34-starlice.webp",
  "images/35-muz-agaci.webp",
  "images/36-yuka.webp",
  "images/37-deve-tabani.webp",
  "images/38-bonsai.webp",
  "images/39-palmiye.webp",
  "images/40-japon-kirazi.webp",
  "images/41-orkide-vazosu.webp",
  "images/42-gul-vazosu.webp",
  "images/43-mavi-bulut.webp",
  "images/44-mercan-sakayik.webp",
  "images/45-beyaz-zambak.webp",
  "images/46-gun-isigi.webp",
  "images/47-lavanta-vazosu.webp",
  "images/48-lale-vazosu.webp",
  "images/49-papatya-vazosu.webp",
  "images/50-mimoza-vazosu.webp",
  "images/51-krem-pampas.webp",
  "images/52-gala-vazosu.webp",
  "images/53-antoryum-vazosu.webp",
  "images/54-baris-cicegi.webp",
  "images/55-egrelti-otu.webp",
  "images/56-pasa-kilici.webp",
  "images/57-florist.webp",
  "images/58-florist.webp",
  "images/59-florist.webp",
  "images/60-florist.webp",
  "images/61-florist.webp",
  "images/62-florist.webp",
  "images/63-florist.webp",
  "images/64-florist.webp",
  "images/65-florist.webp",
  "images/66-florist.webp",
  "images/67-florist.webp",
  "images/68-florist.webp",
  "images/69-florist.webp",
  "images/70-florist.webp",
  "images/71-florist.webp",
  "images/72-florist.webp",
  "images/73-florist.webp",
  "images/74-florist.webp",
  "images/75-florist.webp",
  "images/76-florist.webp",
  "images/77-florist.webp",
  "images/78-florist.webp",
  "images/79-florist.webp",
  "images/80-florist.webp",
  "images/81-florist.webp",
  "images/82-florist.webp",
  "images/83-florist.webp",
  "images/84-florist.webp",
  "images/85-florist.webp",
  "images/86-florist.webp",
  "images/87-florist.webp",
  "images/88-florist.webp",
  "images/89-florist.webp",
  "images/90-florist.webp",
  "images/91-florist.webp",
  "images/92-florist.webp",
  "images/93-florist.webp",
  "images/94-florist.webp",
  "images/95-florist.webp",
  "images/96-florist.webp",
  "images/97-florist.webp",
  "images/98-florist.webp",
  "images/99-florist.webp",
  "images/100-florist.webp"
];
const sources = sourcesNames, variants = [
  ["variants/01-3.webp", "variants/01-7.webp", "variants/01-15.webp"],
  ["variants/02-3.webp", "variants/02-7.webp", "variants/02-15.webp"],
  ["variants/03-3.webp", "images/03-beyaz-lilyum.webp", "variants/03-15.webp"],
  ["variants/04-3.webp", "variants/04-7.webp", "variants/04-15.webp"],
  ["variants/05-3.webp", "variants/05-7.webp", "variants/05-15.webp"],
  ["variants/06-3.webp", "variants/06-7.webp", "variants/06-15.webp"],
  ["variants/07-3.webp", "variants/07-7.webp", "variants/07-15.webp"],
  ["variants/08-3.webp", "variants/08-7.webp", "variants/08-15.webp"],
  ["variants/09-3.webp", "variants/09-7.webp", "variants/09-15.webp"],
  ["variants/10-3.webp", "variants/10-7.webp", "variants/10-15.webp"],
  ["variants/11-3.webp", "variants/11-7.webp", "variants/11-15.webp"],
  ["variants/12-3.webp", "variants/12-7.webp", "variants/12-15.webp"],
  ["variants/13-3.webp", "variants/13-7.webp", "variants/13-15.webp"],
  ["variants/14-3.webp", "variants/14-7.webp", "variants/14-15.webp"],
  ["variants/15-3.webp", "variants/15-7.webp", "variants/15-15.webp"],
  ["variants/16-3.webp", "variants/16-7.webp", "variants/16-15.webp"],
  ["variants/17-3.webp", "variants/17-7.webp", "variants/17-15.webp"],
  ["variants/18-3.webp", "variants/18-7.webp", "variants/18-15.webp"],
  ["variants/19-3.webp", "variants/19-7.webp", "variants/19-15.webp"],
  ["variants/20-3.webp", "variants/20-7.webp", "variants/20-15.webp"]
];
