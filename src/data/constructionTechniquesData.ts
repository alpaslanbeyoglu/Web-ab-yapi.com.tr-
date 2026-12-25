import shoringBoredPileImg from '../assets/images/tech_shoring_bored_pile_1797165621660.jpg';
import caissonFoundationImg from '../assets/images/tech_caisson_foundation_1797165623431.jpg';
import raftConcreteRebarImg from '../assets/images/tech_raft_concrete_rebar_1797165622423.jpg';
import waterproofingInsulationImg from '../assets/images/tech_waterproofing_insulation_1797165621622.jpg';
import siteSafetySupervisionImg from '../assets/images/tech_site_safety_supervision_1797165624046.jpg';

export type EngineeringCategory =
  | 'Zemin & İksa'
  | 'Temel Sistemleri'
  | 'Beton & Denetim'
  | 'Kaba & İnce İnşaat'
  | 'Yalıtım & Konfor'
  | 'Ruhsat & İSG';

export interface EngineeringTopic {
  id: string;
  index: string;
  category: EngineeringCategory;
  title: string;
  subtitle: string;
  image: string;
  imageAlt: string;
  summary: string;
  whenUsed: string;
  standards: string[];
  steps: string[];
  criticalChecks: string[];
  relatedKeywords: string[];
}

export interface FoundationComparisonRow {
  id: string;
  method: string;
  group: 'İksa & Zemin' | 'Temel Sistemleri';
  suitableGround: string;
  adjacentSafety: string;
  typicalDepth: string;
  timeCostEffect: string;
  primaryAdvantage: string;
}

export interface ConstructionFAQItem {
  id: string;
  category: EngineeringCategory;
  question: string;
  answer: string;
  keywords: string[];
  highlights: string[];
  standardRef?: string;
}

export interface ConstructionPhase {
  step: string;
  phaseGroup: 'Zemin & Temel' | 'Kaba İnşaat' | 'Tesisat & Altyapı' | 'İnce İşler & Teslim';
  title: string;
  summary: string;
  controlPoint: string;
}

export interface MaterialComparisonItem {
  id: string;
  tab: 'Duvar Malzemeleri' | 'Döşeme Sistemleri' | 'Sıva, Şap & Yalıtım';
  name: string;
  thermalAcoustic: string;
  structuralLoad: string;
  applicationNote: string;
  bestUse: string;
}

export interface EngineeringGlossaryTerm {
  id: string;
  term: string;
  category: 'Zemin & Temel' | 'Kaba Yapı' | 'İnce İşler' | 'Mevzuat & Tapu';
  definition: string;
  siteImportance: string;
}

export const ENGINEERING_TOPICS: EngineeringTopic[] = [
  {
    id: 'iksa-fore-kazik',
    index: '01',
    category: 'Zemin & İksa',
    title: 'İksa, Fore Kazık ve Zemin İyileştirme',
    subtitle: 'Derin Kazılarda Komşu Binaları ve Şevleri Koruyan Taşıyıcı Perdeler',
    image: shoringBoredPileImg,
    imageAlt:
      'İstanbul kentsel dönüşüm şantiyesinde fore kazık iksa sistemi, çelik ankraj bağlantıları ve komşu binaları koruyan derin kazı uygulaması',
    summary:
      'Bodrum katlı yeni binaların kazısı sırasında yan parsellerdeki yapıların, yolların ve altyapı hatlarının kaymasını veya oturmasını engellemek amacıyla kazı öncesinde inşa edilen betonarme dayanma sistemleridir.',
    whenUsed:
      'Bir veya birden fazla bodrum kat kazısı yapılacaksa, yeraltı su seviyesi yüksekse, zemin gevşek kil/kum katmanlarından oluşuyorsa veya bitişik nizam yapılar kazı sınırındaysa uygulanır.',
    standards: ['TBDY 2018 Bölüm 16', 'TS EN 1536 (Fore Kazık)', 'Geoteknik Etüt Raporu'],
    steps: [
      'Zemin etüt sondajları ve laboratuvar deneyleriyle zemin taşıma gücü ile kayma parametreleri belirlenir.',
      'Geoteknik mühendislerince kazı derinliğine uygun iksa projesi (fore kazık çapı, boyu, ankraj veya gergi düzeni) hesaplanır.',
      'Özel delgi makineleriyle dairesel kuyular açılır, donatı kafesleri indirilir ve beton dökülür.',
      'Kazı kademeli olarak ilerlerken öngermeli zemin ankrajları veya çelik boru destekler (strut) gerilerek yatay toprak basıncı karşılanır.',
    ],
    criticalChecks: [
      'Kazı esnasında komşu yapılarda milimetrik oturma takibi (inklinometre ve optik okuma).',
      'Kazık başlık kirişlerinin eksiksiz bağlanması ve drenaj barbakanlarının açık tutulması.',
      'Zemin iyileştirme gerektiğinde mini kazık veya jet-grout enjeksiyonu ile taşıma kapasitesinin artırılması.',
    ],
    relatedKeywords: ['iksa nedir', 'fore kazık', 'mini kazık', 'zemin iyileştirme', 'ankraj'],
  },
  {
    id: 'kuyu-radye-temel',
    index: '02',
    category: 'Temel Sistemleri',
    title: 'Kuyu Temel ve Radye Jeneral Temel Sistemleri',
    subtitle: 'Bitişik Nizam Parsellerde Emniyetli Kazı ve Yekpare Yük Dağılımı',
    image: caissonFoundationImg,
    imageAlt:
      'Bitişik nizam kent içi parselde komşu bina temelini koruyan kademeli betonarme kuyu temel ve donatı filizleri',
    summary:
      'Fatih ve Suriçi gibi dar ve bitişik nizam sokaklarda ağır fore kazık makinelerinin çalışamadığı parsellerde kuyu temel ile komşu duvarlar güvenceye alınır; ardından tüm binanın yükünü tek parça plakada dağıtan radye jeneral temel inşa edilir.',
    whenUsed:
      'Komşu binanın temeli yüzeysel ise ve parseller sıfıra sıfır bitişikse kademeli kuyu temel uygulanır; üst yapı taşıyıcı sisteminin tümü ise deprem kuvvetlerini dengeli aktaran radye temel üzerine oturtulur.',
    standards: ['TBDY 2018', 'TS 500 Betonarme Tasarım', 'Bitişik Nizam Şantiye Yönetmeliği'],
    steps: [
      'Komşu cephe boyunca parsel şeritler (panolar) halinde 1,5–2,0 m genişliğinde ardışık olmayan hücrelere bölünür.',
      'Her kuyu hücresi kademeli kazılıp ahşap/çelik desteklerle emniyete alınarak demir donatısı örülür ve betonu dökülür.',
      'Tüm kuyu perdeleri tamamlanınca orta bölüm kazılır; grobeton ve temel bohçalama su yalıtımı serilir.',
      'Çift hasır nervürlü çelik donatı ağı ve sıklaştırılmış zımbalama donatıları yerleştirilerek tek seferde yekpare radye temel dökülür.',
    ],
    criticalChecks: [
      'Kuyu temel hücrelerinin asla yan yana aynı anda açılmaması (dama taşı / şaşırtmalı kazı sırası).',
      'Radye temel alt ve üst donatı paspayı mesafelerinin (en az 5 cm) paspayı takozlarıyla korunması.',
      'Kolon-perde filizlerinin temel içindeki gömülme (kenetlenme) boylarının eksiksiz bırakılması.',
    ],
    relatedKeywords: ['kuyu temel', 'radye temel', 'bitişik nizam', 'deprem temeli', 'zımbalama'],
  },
  {
    id: 'beton-demir-yapi-denetim',
    index: '03',
    category: 'Beton & Denetim',
    title: 'C30/C35+ Beton, Nervürlü Demir ve Yapı Denetim',
    subtitle: 'Laboratuvar Testli Hazır Beton, Sünek Donatı ve Bağımsız Mühendislik Kontrolü',
    image: raftConcreteRebarImg,
    imageAlt:
      'Çift kat nervürlü çelik donatı ağı üzerine pompa ile yüksek dayanımlı C35 hazır beton dökümü ve vibratör sıkıştırması',
    summary:
      'Binanın deprem sırasındaki dayanımı doğrudan kullanılan beton sınıfına, donatı işçiliğine ve döküm anındaki kürleme kalitesine bağlıdır. AB Yapı projelerinde onaylı statik hesaplara uygun C30 ve üzeri hazır beton ile B420C nervürlü çelik standarttır.',
    whenUsed:
      'Temel, kolon, perde duvar ve döşeme imalatlarının her kat aşamasında kesintisiz olarak uygulanır ve 4708 Sayılı Kanun kapsamında bağımsız Yapı Denetim mühendislerince onaylanır.',
    standards: ['TS EN 206 Hazır Beton', 'TS 708 B420C Çelik', '4708 Sayılı Yapı Denetim Kanunu'],
    steps: [
      'Her kat donatısı örüldükten sonra Yapı Denetim ve şantiye şefi demir çapı, etriye sıklaştırması ve 135° kanca açılarını kontrol eder.',
      'Beton dökümü öncesi transmikser irsaliyeleri, su/çimento oranı ve çökme (slump) testi şantiyede ölçülür.',
      'Çevre Bakanlığı onaylı laboratuvar ekiplerince döküm sırasında 7 ve 28 günlük basınç dayanımı için küp/silindir şahit numuneleri alınır.',
      'Döküm anında yüksek frekanslı vibratör ile hava boşlukları alınır; döküm sonrasında sıcak-soğuk hava şartlarına göre sulama ve beton kürü uygulanır.',
    ],
    criticalChecks: [
      'Şantiye betonuna kesinlikle dışarıdan kontrolsüz su ilave edilmemesi.',
      'Kolon-kiriş birleşim bölgelerinde etriye sıklaştırmalarının projedeki santimetre aralığına uygunluğu.',
      '28 günlük kırım raporları onaylanmadan üst kat yüklemesine veya kalıp alımına geçilmemesi.',
    ],
    relatedKeywords: ['C30 beton', 'C35 beton', 'B420C demir', 'yapı denetim', 'karot ve numune'],
  },
  {
    id: 'su-yalitimi-bohcalama-isi-ses',
    index: '04',
    category: 'Yalıtım & Konfor',
    title: 'Su Yalıtımı, Bohçalama ve Isı-Ses Yalıtımı',
    subtitle: 'Korozyona Karşı Temel Koruma Zırhı ve Sessiz, Enerji Verimli Konutlar',
    image: waterproofingInsulationImg,
    imageAlt:
      'Temel bohçalama membran katmanları, kabarcıklı drenaj levhası, XPS ısı yalıtımı ve akustik duvar ses yalıtımı teknik kesiti',
    summary:
      'Yeraltı suyu ve nem betonarme donatıyı zamanla paslandırarak (korozyon) binanın taşıyıcı ömrünü kısaltır. Temel altı ve perde çevresini eksiksiz saran çift kat bohçalama su yalıtımı ile yapı ömrü boyunca kuru ve korozyonsuz kalır.',
    whenUsed:
      'Temel grobetonu üzerinde radye dökülmeden önce, dış bodrum perdeleri toprakla kapatılmadan önce, ayrıca çatı, ıslak hacim, dış cephe mantolama ve kat arası şap uygulamalarında zorunlu olarak yapılır.',
    standards: ['Binalarda Su Yalıtımı Yönetmeliği', 'TS 825 Isı Yalıtımı', 'Gürültü Yönetmeliği'],
    steps: [
      'Grobeton yüzeyi temizlenip astarlanır; tüm temel altını ve yan kalıp içlerini kesintisiz saran çift kat elastomerik (SBS) bitümlü membran bohçalama yapılır.',
      'Koruma betonu atılarak radye demiri örülürken membranın delinmesi kesin olarak engellenir.',
      'Bodrum perdeleri dış yüzeyi de yalıtılıp kabarcıklı HDPE drenaj levhası, jeotekstil keçe ve delikli drenaj borusuyla su tahliye hattı kurulur.',
      'Cephelerde yüksek yoğunluklu taşyünü/XPS ısı yalıtımı, daire birleşim ve döşemelerinde ise darbe sesi kesici şilte uygulanır.',
    ],
    criticalChecks: [
      'Membran ek yerlerinin şaloma ile tam kaynaklanması ve su sızdırmazlık göllenme testi.',
      'Soğuk derz noktalarında su tutucu bant (waterstop) veya şişen bant kullanılması.',
      'Pencere ve doğrama birleşimlerinde ısı köprüsü bırakılmaması.',
    ],
    relatedKeywords: ['bohçalama', 'su yalıtımı', 'drenaj', 'taşyünü mantolama', 'ses yalıtımı'],
  },
  {
    id: 'ruhsat-isg-teslim',
    index: '05',
    category: 'Ruhsat & İSG',
    title: 'Şantiye Ruhsatı, İş Güvenliği ve Teslim Süreci',
    subtitle: 'Yasal İzinler, 6331 Sayılı İSG Standartları ve İskan Belgeli Teslim',
    image: siteSafetySupervisionImg,
    imageAlt:
      'Güvenlik filesi ve düzenli iskelesiyle çevrili kentsel dönüşüm şantiyesinde baretli inşaat mühendislerinin proje incelemesi',
    summary:
      'Sorunsuz bir kentsel dönüşüm; şeffaf noter sözleşmesiyle başlar, tüm belediye ve kurul izinlerinin eksiksiz alınmasıyla ilerler ve iş sağlığı güvenliği kurallarına tam uyumlu şantiye yönetimiyle iskan (yapı kullanma izni) alınarak tamamlanır.',
    whenUsed:
      'Kentsel dönüşüm süreci boyunca yıkım ruhsatı başvurusundan yapı ruhsatına, tüm saha imalatlarından kat mülkiyeti tapularının teslimine kadar geçerlidir.',
    standards: ['3194 İmar Kanunu', '6331 Sayılı İSG Kanunu', 'TSE & İskan Onayı'],
    steps: [
      'Zemin etüdü, mimari, statik, mekanik, elektrik ve enerji kimlik projeleri hazırlanıp belediye ruhsat onayı alınır.',
      'Şantiye çevresi güvenlik perdeleriyle kapatılır; cephe iskeleleri TS EN 12811 sertifikalı güvenlik filesi ve yaşam hatlarıyla kurulur.',
      'A sınıfı/yetkili İSG uzmanı periyodik saha denetimleri yapar; tüm çalışanların SGK, mesleki yeterlilik ve yüksekte çalışma belgeleri takip edilir.',
      'İmalat bitiminde SGK ilişiksiz belgesi, yapı denetim bitirme raporu ve belediye iskan ruhsatı alınarak anahtar teslimi gerçekleştirilir.',
    ],
    criticalChecks: [
      'Tarihi yarımada ve sit alanı kapsamındaki Fatih parsellerinde Koruma Kurulu onaylarının takibi.',
      'Kat malikleriyle yapılan teknik şartnamedeki marka ve kalite taahhütlerinin eksiksiz uygulanması.',
      'Teslim öncesi elektrik, su, doğalgaz testleri ve daire içi kontrol tutanaklarının imzalanması.',
    ],
    relatedKeywords: ['inşaat ruhsatı', 'iskan belgesi', 'iş güvenliği', 'şantiye yönetimi', 'teslim'],
  },
];

export const FOUNDATION_COMPARISON_ROWS: FoundationComparisonRow[] = [
  {
    id: 'comp-fore-kazik',
    method: 'Fore Kazık İksa Sistemi',
    group: 'İksa & Zemin',
    suitableGround: 'Yumuşak kil, silt, yeraltı suyu olan veya derin kazılı (6–20 m) parseller',
    adjacentSafety: 'Çok Yüksek — komşu temel yüklerini derin sağlam tabakaya aktarır',
    typicalDepth: 'Ø65 – Ø100 cm çap · 10 – 25 m derinlik',
    timeCostEffect: 'Orta-Yüksek · Ağır delgi makinesi erişimi gerektirir',
    primaryAdvantage: 'Büyük ve derin bodrumlu yapılarda yüksek yanal toprak ve su basıncını güvenle taşır',
  },
  {
    id: 'comp-mini-kazik',
    method: 'Mini Kazık / Zemin İyileştirme',
    group: 'İksa & Zemin',
    suitableGround: 'Dar sokaklı, alçak tavanlı veya zayıf üst zemin tabakalı parseller',
    adjacentSafety: 'Yüksek — düşük titreşimli delgi ile komşu yapıya zarar vermez',
    typicalDepth: 'Ø20 – Ø35 cm çap · 8 – 18 m derinlik',
    timeCostEffect: 'Orta · Kompakt makinelerle hızlı mobilizasyon',
    primaryAdvantage: 'Büyük fore kazık makinesinin giremediği dar Fatih sokaklarında zemin güçlendirmesi sağlar',
  },
  {
    id: 'comp-kuyu-temel',
    method: 'Kademeli Kuyu Temel',
    group: 'Temel Sistemleri',
    suitableGround: 'Sıfır bitişik nizamlı, makine manevra alanı kısıtlı kent içi parseller',
    adjacentSafety: 'Çok Yüksek — şaşırtmalı dar hücrelerle komşu duvarı askıya almadan korur',
    typicalDepth: '1,5–2,0 m genişlik · 4 – 12 m kademeli derinlik',
    timeCostEffect: 'Orta · Kontrollü kademeli el/mini ekipman kazısı nedeniyle sabırlı ilerler',
    primaryAdvantage: 'Tarihi ve bitişik binaların temel altını sarsıntısız biçimde perde duvarla çevreler',
  },
  {
    id: 'comp-puskurtme-iksa',
    method: 'Ankrajlı / Püskürtme Beton İksa',
    group: 'İksa & Zemin',
    suitableGround: 'Kaya, sert kil veya geçici kendini tutabilen orta derinlikli kazılar',
    adjacentSafety: 'Yüksek — öngermeli çelik halatlarla komşu parsel geriye bağlanır',
    typicalDepth: '15–25 cm beton kalınlığı · 1–3 sıra ankraj',
    timeCostEffect: 'Ekonomik & Hızlı · Kazı ile eş zamanlı kademeli uygulanır',
    primaryAdvantage: 'Sağlam veya yarı sağlam zeminlerde minimum yer kaybıyla net bodrum alanı bırakır',
  },
  {
    id: 'comp-radye-temel',
    method: 'Radye Jeneral Temel',
    group: 'Temel Sistemleri',
    suitableGround: 'Tüm yeni konut projeleri (C30/C35+ beton ile yekpare plak temel)',
    adjacentSafety: 'Çok Yüksek — farklı oturmaları önleyip binayı tek blok gibi çalıştırır',
    typicalDepth: '60 – 120 cm plak kalınlığı · Çift kat nervürlü donatı',
    timeCostEffect: 'Standart & Güvenilir · Statik projeye göre zorunlu modern temel tipi',
    primaryAdvantage: 'Deprem kuvvetlerini tüm parsel tabanına eşit yayarak yapının devrilme ve oturma riskini sıfırlar',
  },
];

export const CONSTRUCTION_FAQS: ConstructionFAQItem[] = [
  {
    id: 'faq-iksa-nedir',
    category: 'Zemin & İksa',
    question: 'İksa nedir ve kentsel dönüşümde neden mutlaka yapılır?',
    answer:
      'İksa, yeni binanın temel ve bodrum katları kazılırken yan parsellerdeki komşu binaların, kaldırımların ve yeraltı tesisatlarının çökmesini ya da kaymasını önlemek için kazı öncesi yapılan geçici veya kalıcı destek perdesidir. Özellikle bitişik yapılaşmanın yoğun olduğu Fatih gibi ilçelerde iksa olmadan yapılan kontrolsüz kazılar komşu yapılarda çatlaklara ve hayati risklere yol açar.',
    keywords: ['iksa nedir', 'dayanma duvarı', 'kazı güvenliği', 'komşu bina', 'bodrum kazısı'],
    highlights: [
      'Kazı başlamadan önce çevre parselleri emniyete alır.',
      'Geoteknik etüt raporuna göre ruhsat projesiyle birlikte hazırlanır.',
    ],
    standardRef: 'TBDY 2018 Bölüm 16',
  },
  {
    id: 'faq-fore-kazik-vs-mini-kazik',
    category: 'Zemin & İksa',
    question: 'Fore kazık ile mini kazık arasındaki fark nedir, hangisi seçilir?',
    answer:
      'Fore kazıklar genellikle 65 cm ile 100 cm arasında büyük çaplıdır ve yüksek yanal toprak basıncı ile yeraltı suyunun bulunduğu derin kazılarda tercih edilir. Mini kazıklar ise 20–35 cm çapındadır; dar sokaklı veya ağır iş makinesinin manevra yapamadığı parsellerde hem iksa desteği hem de zemin taşıma gücü iyileştirmesi için uygulanır. Hangisinin kullanılacağına saha erişimi ve zemin sondaj değerleri karar verir.',
    keywords: ['fore kazık', 'mini kazık', 'zemin iyileştirme', 'dar sokak', 'kazık farkı'],
    highlights: [
      'Fore kazık yüksek yük ve derin kazılarda ana çözümdür.',
      'Mini kazık dar parsellere düşük titreşimle girilebilir.',
    ],
  },
  {
    id: 'faq-kuyu-temel-nedir',
    category: 'Temel Sistemleri',
    question: 'Kuyu temel nedir, ne zaman fore kazık yerine kuyu temel uygulanır?',
    answer:
      'Kuyu temel; bitişik nizam parsellerde ağır delgi makinesinin yanaşamadığı veya komşu bina temelinin çok yüzeyde kaldığı durumlarda, kazı sınırının 1,5–2 metrelik dar şeritler halinde şaşırtmalı (dama taşı sırasıyla) kazılıp betonarme perde olarak doldurulması tekniğidir. Yan yana hücreler aynı anda açılmadığı için komşu binanın altındaki toprak boşalmaz ve yan bina sarsıntısız şekilde güvence altına alınır.',
    keywords: ['kuyu temel nedir', 'bitişik nizam', 'komşu temel', 'fatih', 'şaşırtmalı kazı'],
    highlights: [
      'Dar Fatih sokaklarında en güvenli bitişik nizam çözümüdür.',
      'Hücreler tek tek dökülerek kesintisiz çevre perdesi oluşturur.',
    ],
  },
  {
    id: 'faq-kuyu-temel-tehlikeli-mi',
    category: 'Temel Sistemleri',
    question: 'Kuyu temel uygulaması komşu binalara zarar verir mi?',
    answer:
      'Doğru mühendislik sırasıyla uygulandığında tam tersine komşu binayı korumak için yapılır. Kritik kural, hiçbir komşu kuyu hücresinin bitişiğinin eş zamanlı kazılmaması, kazı ilerledikçe ahşap/çelik desteklerin (iksanın) takılması ve donatılı betonun bekletilmeden dökülmesidir. AB Yapı şantiyelerinde her kuyu hücresi geoteknik kontrolle aşamalı tamamlanır.',
    keywords: ['kuyu temel güvenli mi', 'komşu çatlak', 'bitişik yapı', 'zarar verir mi'],
    highlights: [
      'Aynı anda yan yana iki kuyu asla açılmaz.',
      'Vibrasyonsuz ilerlediği için eski komşu yapılarda sarsıntı yaratmaz.',
    ],
  },
  {
    id: 'faq-radye-temel-avantaj',
    category: 'Temel Sistemleri',
    question: 'Radye jeneral temel neden eski tekil/münferit temellerden çok daha güvenlidir?',
    answer:
      'Eski binalarda her kolonun altına ayrı küçük pabuçlar (tekil temel) veya dar şeritler atılırdı; depremde zemin farklı çöktüğünde kolonlar birbirinden bağımsız hareket ederek binayı kırardı. Radye jeneral temelde ise tüm arsa tabanı tek parça kalın ve çift kat demirli bir betonarme plakaya dönüşür. Bina bir sal gibi yekpare çalıştığı için deprem ve zemin oturma risklerini en aza indirir.',
    keywords: ['radye temel', 'radye jeneral', 'tekil temel farkı', 'deprem dayanımı', 'plak temel'],
    highlights: [
      'Yapı yükünü tek noktaya değil tüm zemin alanına yayar.',
      'Farklı oturma ve zımbalama kırılmalarını engeller.',
    ],
    standardRef: 'TS 500 & TBDY 2018',
  },
  {
    id: 'faq-c30-c35-beton',
    category: 'Beton & Denetim',
    question: 'Projelerde C30 veya C35 beton kullanılmasının farkı nedir?',
    answer:
      'Beton sınıfındaki sayı (örneğin C30 veya C35), betonun 28 gün sonunda 1 cm² alandaki basınç dayanımını (MPa cinsinden: 30 MPa veya 35 MPa) ifade eder. Eski binaların çoğu elle karılmış C10–C14 seviyesindeyken, modern AB Yapı projelerinde statik mühendisliği ve zemin etüdü gereksinimine göre minimum C30 ve yüksek katlı veya zorlu zeminlerde C35/C40 sınıfı fabrika çıkışlı hazır beton kullanılır.',
    keywords: ['c30 beton', 'c35 beton', 'beton sınıfı', 'hazır beton', 'basınç dayanımı'],
    highlights: [
      'Minimum C30, proje gereksinimine göre C35+ dayanım sınıfı.',
      'Eski yapılara göre 2 ila 3 kat daha yüksek taşıma kapasitesi.',
    ],
    standardRef: 'TS EN 206',
  },
  {
    id: 'faq-demir-ve-etriye',
    category: 'Beton & Denetim',
    question: 'Nervürlü B420C demir ve etriye sıklaştırması neden hayati önem taşır?',
    answer:
      'Eski binalarda kullanılan düz yüzeyli demirler betonla güçlü kenetlenemez ve deprem anında betonun içinden sıyrılırdı. Günümüzde kullanılan nervürlü B420C çelik donatılar yüzeyindeki dişler sayesinde betona kilitlenir. Ayrıca kolon ve kirişlerin birleşim noktalarında etriye denilen sargı demirlerinin sık aralıklı bağlanması ve 135° içe bükülmesi binaya depremde yıkılmadan esneme (süneklik) kabiliyeti kazandırır.',
    keywords: ['nervürlü demir', 'B420C', 'etriye sıklaştırması', 'kanca', 'deprem sünekliği'],
    highlights: [
      'Yüzeyindeki nervürler betonla mekanik kenetlenme sağlar.',
      'Kolon-kiriş düğüm noktalarında sıklaştırılmış 135° kancalı etriye.',
    ],
    standardRef: 'TS 708',
  },
  {
    id: 'faq-yapi-denetim-numune',
    category: 'Beton & Denetim',
    question: 'Şantiyede beton ve demir kalitesi bağımsız olarak nasıl denetlenir?',
    answer:
      'Her inşaat projesi Çevre, Şehircilik ve İklim Değişikliği Bakanlığı tarafından elektronik sistemle atanan bağımsız Yapı Denetim firmasının gözetimindedir. Her beton dökümü öncesinde demir çap ve aralıkları tutanakla onaylanır; döküm anında ise akredite laboratuvar görevlileri sahadan taze beton numuneleri (çipli takip küpleri) alarak 7 ve 28 gün sonra kırım testine tabi tutar.',
    keywords: ['yapı denetim', 'beton numunesi', 'çipli beton', 'laboratuvar testi', 'ebis'],
    highlights: [
      'EBİS elektronik çipli beton numunesi takibi.',
      'Bağımsız yapı denetim onayı olmadan üst kat imalatı yapılmaz.',
    ],
    standardRef: '4708 Sayılı Kanun',
  },
  {
    id: 'faq-bohcalama-su-yalitimi',
    category: 'Yalıtım & Konfor',
    question: 'Temelde bohçalama su yalıtımı nedir, yalnızca sürme yalıtım yeterli midir?',
    answer:
      'Bohçalama, binanın temel altından başlayıp tüm bodrum perdelerini dıştan kesintisiz şekilde adeta bir bohça gibi saran çift katlı (örneğin 3 mm + 4 mm SBS polimer bitümlü membran) yalıtım sistemidir. Sadece içten sürülen malzemeler su basıncı altında dıştan betonun içine su girmesini ve demirlerin paslanmasını engelleyemez. Gerçek koruma için dıştan bohçalama ve çevresel drenaj hattı şarttır.',
    keywords: ['bohçalama nedir', 'su yalıtımı', 'sürme yalıtım', 'temel nemi', 'rutubet'],
    highlights: [
      'Yeraltı suyunun donatı çeliğine ulaşarak paslanmayı başlatmasını önler.',
      'Drenaj levhası ve delikli drenaj borusuyla su basıncını tahliye eder.',
    ],
  },
  {
    id: 'faq-isi-ses-yalitimi',
    category: 'Yalıtım & Konfor',
    question: 'Yeni yapılarda komşular arası ses ve ısı yalıtımı nasıl sağlanır?',
    answer:
      'Dış cephede TS 825 standartlarına uygun yüksek yoğunluklu taşyünü veya karbonlu yalıtım levhaları ile ısı köprüleri kapatılır; doğramalarda ısıcamlı profiller kullanılır. Daireler arası bölme duvarlarda ses yutucu dolgu ve kat döşemelerinde şap altı akustik darbe sesi şiltesi uygulanarak üst kattan gelen ayak sesi ve dış ortam gürültüsü belirgin biçimde azaltılır.',
    keywords: ['ses yalıtımı', 'ısı yalıtımı', 'mantolama', 'taşyünü', 'şap altı şilte'],
    highlights: [
      'Enerji Kimlik Belgesi (EKB) ile düşük ısınma ve soğutma gideri.',
      'Akustik şilteler ve yalıtımlı duvarlarla huzurlu yaşam alanı.',
    ],
    standardRef: 'TS 825',
  },
  {
    id: 'faq-ruhsat-ve-sit-fatih',
    category: 'Ruhsat & İSG',
    question: 'Fatih’te inşaat ruhsatı ve Koruma Kurulu süreçleri ne kadar sürer, nasıl yönetilir?',
    answer:
      'Kentsel dönüşümde riskli yapı tespitinden ve kat maliklerinin %50+1 çoğunlukla anlaşmasından sonra zemin etüdü, mimari, statik ve tesisat projeleri hazırlanır. Eğer parsel tarihi eser komşuluğu veya sit alanı içindeyse Fatih Belediyesi ile birlikte Kültür Varlıklarını Koruma Bölge Kurulu onayları da yürütülür. AB Yapı olarak tüm belediye ve kurul dosyalarını teknik ekibimizle baştan sona takip ediyoruz.',
    keywords: ['inşaat ruhsatı', 'koruma kurulu', 'fatih belediyesi', 'sit alanı', 'yıkım ruhsatı'],
    highlights: [
      '6306 Sayılı Kanun kapsamında ruhsat ve noter harç muafiyetleri.',
      'Tarihi yarımada imar ve cephe mevzuatına tam uyumlu projelendirme.',
    ],
  },
  {
    id: 'faq-isg-ve-komsu-hakki',
    category: 'Ruhsat & İSG',
    question: 'Şantiye sürecinde iş güvenliği ve çevredeki binaların güvenliği kimlerin sorumluluğundadır?',
    answer:
      'Şantiye kurulduğu andan itibaren 6331 Sayılı İş Sağlığı ve Güvenliği Kanunu gereği tüm saha önlemleri yetkili müteahhit, şantiye şefi ve bağımsız İSG uzmanının gözetimindedir. Çalışma saatleri belediye sınırlarına göre düzenlenir; toz ve parça düşmesine karşı tam boy güvenlik filesi, kapalı sundurma geçişleri ve sertifikalı dış cephe iskeleleri kurulur.',
    keywords: ['iş güvenliği', 'isg', 'güvenlik filesi', 'şantiye şefi', 'çalışma saatleri'],
    highlights: [
      'Tam çevre güvenlik perdesi ve sertifikalı dış cephe iskele sistemleri.',
      'Periyodik İSG uzman denetimi ve sigortalı saha personeli.',
    ],
    standardRef: '6331 Sayılı Kanun',
  },
  {
    id: 'faq-iskan-ve-teslim',
    category: 'Ruhsat & İSG',
    question: 'İnşaat bittikten sonra İskan (Yapı Kullanma İzni) alınmazsa ne olur, AB Yapı iskan garantisi verir mi?',
    answer:
      'İskan belgesi, binanın onaylı projesine, deprem yönetmeliğine ve teknik standartlara eksiksiz uygun yapıldığını belediye nezdinde onaylayan resmi belgedir. İskan alınmadan kat mülkiyeti tapusu çıkmaz ve abonelikler şantiye tarifesinde kalabilir. AB Yapı tüm projelerini iskan ruhsatı ve kat mülkiyeti tapuları alınmış olarak anahtar teslim teslim eder.',
    keywords: ['iskan nedir', 'yapı kullanma izni', 'kat mülkiyeti', 'anahtar teslim'],
    highlights: [
      'Kat mülkiyeti tapusu için iskan ruhsatı zorunludur.',
      'Tüm resmi belediye ve SGK ilişiksiz işlemleri tamamlanarak teslim edilir.',
    ],
  },
  {
    id: 'faq-kira-sureci',
    category: 'Ruhsat & İSG',
    question: 'Şantiye aşamasında kira ve tahliye destekleri hakkında nasıl bilgi alabiliriz?',
    answer:
      'Kira yardımları ve tahliye destekleri il/ilçe müdürlüklerinin ve bakanlığın güncel uygulama esaslarına tabi olduğundan, bina inceleme ve sözleşme aşamasında resmi merciler üzerinden teyit edilmektedir.',
    keywords: ['kira yardımı', 'tahliye desteği', 'bakanlık desteği'],
    highlights: [
      'Güncel tutar ve şartlar sözleşme öncesi resmi mercilerden teyit edilir.',
    ],
  },
  {
    id: 'faq-kalip-sokum-suresi',
    category: 'Kaba & İnce İnşaat',
    question: 'Kaba inşaatta beton dökümünden kaç gün sonra kalıp sökülür?',
    answer:
      'Kalıp söküm süresi elemanın yük taşıma biçimine ve ortam sıcaklığına göre değişir. Kolon ve perde duvar yan kalıpları beton kendi ağırlığını taşıyacak prizi aldığında genellikle 2–3 gün içinde sökülebilirken, yük taşıyan döşeme ve kiriş alt kalıpları betonun hedef basınç dayanımının önemli bölümüne ulaşması için ortalama 14–21 gün (kış aylarında daha uzun) dikme destekleriyle yerinde tutulur.',
    keywords: ['kalıp ne zaman sökülür', 'kalıp alma süresi', 'kaba inşaat', 'döşeme kalıbı', 'priz'],
    highlights: [
      'Kolon/perde yan kalıpları 2–3 gün, kiriş/döşeme altı 14–21 gün bekletilir.',
      'Erken kalıp sökümü döşemelerde sehim ve çatlak riski doğurur.',
    ],
    standardRef: 'TS 500 & TS EN 13670',
  },
  {
    id: 'faq-asmolen-vs-plak-doseme',
    category: 'Kaba & İnce İnşaat',
    question: 'Asmolen (dişli) döşeme ile kirişli plak döşeme arasındaki fark nedir, depremde hangisi güvenlidir?',
    answer:
      'Kirişli plak döşemede yükler doğrudan kolonları birbirine bağlayan derin çerçeve kirişlerine aktarılır; yapı rijit bir çerçeve gibi çalışır. Asmolen döşemede ise tavanı düz göstermek amacıyla köpük/tuğla dolgulu sığ kirişler kullanılır. 2018 Türkiye Bina Deprem Yönetmeliği (TBDY 2018), yüksek depremli bölgelerde asmolen döşemenin süneklik performansını sınırlandırdığı için yeni yapılarda perde duvarlarla desteklenen kirişli plak döşeme sistemleri çok daha güvenli standart haline gelmiştir.',
    keywords: ['asmolen döşeme', 'kirişli plak döşeme', 'döşeme farkı', 'deprem güvenliği'],
    highlights: [
      'Kirişli plak döşeme deprem yüklerini kolonlara çerçeve etkisiyle aktarır.',
      'Yatay rijitlik ve süneklik açısından yüksek güvenlik sağlar.',
    ],
    standardRef: 'TBDY 2018 Bölüm 4',
  },
  {
    id: 'faq-soguk-derz-ve-beton-kuru',
    category: 'Kaba & İnce İnşaat',
    question: 'Betonda soğuk derz nedir ve beton kürü (sulama) neden ilk 7 gün çok kritiktir?',
    answer:
      'Soğuk derz, önceki dökülen beton tabakası sertleşmeye başladıktan sonra üzerine gecikmeli olarak yeni beton dökülmesiyle oluşan zayıf birleşme düzlemidir; özellikle temel-perde birleşimlerinde su sızıntısına yol açabilir ve su tutucu şişen bantlarla önlenir. Beton kürü ise döküm sonrası betonun içindeki suyun hızla buharlaşmasını önlemek için ilk 7 gün düzenli sulama veya kür örtüsü uygulanmasıdır; sulanmayan betonda rötre çatlakları oluşur ve tasarım dayanımına ulaşılamaz.',
    keywords: ['soğuk derz', 'beton kürü', 'beton sulama', 'rötre çatlağı', 'şişen bant'],
    highlights: [
      'Temel-perde derzlerinde mutlaka su tutucu veya şişen bant kullanılır.',
      'İlk 7 gün düzenli beton kürü çatlakları önler ve nihai dayanımı yükseltir.',
    ],
  },
  {
    id: 'faq-gazbeton-tugla-bims',
    category: 'Kaba & İnce İnşaat',
    question: 'Duvar örme aşamasında Gazbeton (Ytong), Tuğla veya Bims bloktan hangisi tercih edilmelidir?',
    answer:
      'Gazbeton çok hafif olduğu için binanın deprem anındaki ölü ağırlığını azaltır, ısı yalıtımı yüksektir ve düzgün kesimi sayesinde sıva kalınlığını düşürür. Bims (pomza) bloklar ses yalıtımı ve yangın dayanımında güçlüdür. Yatay delikli klasik tuğlalar ise ağır ancak dübel tutma ve yüksek ses kütlesi gereken ortak duvarlarda tercih edilebilir. AB Yapı projelerinde cephede ve daire bölme duvarlarında ısı, ses ve yük optimizasyonuna göre gazbeton veya yüksek yoğunluklu bims/tuğla sistemleri birlikte projelendirilir.',
    keywords: ['gazbeton', 'ytong', 'tuğla duvar', 'bims', 'duvar örme'],
    highlights: [
      'Gazbeton hafifliği sayesinde binanın deprem yükünü azaltır.',
      'Bims ve dolu sistemler daire arası ses yalıtımında avantaj sunar.',
    ],
    standardRef: 'TS EN 771',
  },
  {
    id: 'faq-kara-siva-alci-siva',
    category: 'Kaba & İnce İnşaat',
    question: 'İnce inşaatta kara sıva (çimento sıva) ile alçı sıva arasındaki fark nedir, fileli sıva neden yapılır?',
    answer:
      'Kara sıva kum ve çimento esaslıdır; suya, neme ve darbeye dayanıklı olduğu için dış cephelerde, banyo-tuvalet gibi ıslak hacimlerde ve kaba duvar tesviyesinde zorunludur. Alçı sıva ve saten alçı ise iç mekan kuru duvarlarda nefes alan, pürüzsüz boya altı yüzeyi oluşturur. Betonarme kolon ile tuğla/gazbeton duvar birleşim hatlarına sıva filesi konulmazsa farklı malzeme genleşmesinden dolayı boya altında ince dikey çatlaklar oluşur.',
    keywords: ['kara sıva', 'alçı sıva', 'sıva filesi', 'ince inşaat', 'duvar çatlağı'],
    highlights: [
      'Islak hacimlerde seramik altı mutlaka çimento esaslı kara sıva yapılır.',
      'Kolon-duvar birleşimlerinde alkali dayanımlı sıva filesi çatlakları önler.',
    ],
  },
  {
    id: 'faq-sap-ve-islak-hacim',
    category: 'Kaba & İnce İnşaat',
    question: 'Lazer kotlu şap nedir ve banyolarda su kaçağını önlemek için nasıl yalıtım yapılır?',
    answer:
      'Şap, tesisat borularının üzerini kapatan ve parke veya seramik döşeme için zemini teraziye getiren tesviye tabakasıdır; lazer kot ölçümü ve şap altı akustik darbe şiltesi ile daireler arası terazi ve ses konforu sağlanır. Banyo, duş ve balkonlarda ise şap ve seramik döşenmeden önce duvar-zemin köşelerine elastik pah bandı çekilip çift kat çimento/polimer esaslı sürme su yalıtımı uygulanarak alt kata su sızması tamamen önlenir.',
    keywords: ['şap nedir', 'lazer şap', 'banyo su yalıtımı', 'pah bandı', 'sürme yalıtım'],
    highlights: [
      'Şap altı akustik şilte üst kat ayak sesi iletimini keser.',
      'Islak hacimlerde köşe pah bandı + çift kat sürme yalıtım uygulanır.',
    ],
  },
  {
    id: 'faq-tesisat-yerden-isitma',
    category: 'Kaba & İnce İnşaat',
    question: 'Mekanik ve elektrik tesisatta yerden ısıtma mı radyatör mü tercih edilir, hangi testler yapılır?',
    answer:
      'Yerden ısıtma sistemi düşük kazan suyu sıcaklığında (35–45 °C) homojen ısı dağılımı sağlayarak kombi verimliliğini artırır ve duvarlarda petek işgali bırakmaz. Temiz ve pis su tesisatı kapatılmadan önce PPRC/PEX hatlarına yüksek barlı basınç testi uygulanarak ek yerleri kontrol edilir. Elektrik panolarında ise tüm hatlarda 30 mA hayat koruma kaçak akım rölesi, yangın koruma rölesi ve temel topraklaması test tutanağına bağlanır.',
    keywords: ['yerden ısıtma', 'radyatör', 'tesisat basınç testi', 'kaçak akım rölesi', 'elektrik tesisatı'],
    highlights: [
      'Şap atılmadan önce temiz su ve ısıtma boruları basınç altında test edilir.',
      'Temel topraklama ve 30 mA kaçak akım koruması zorunlu güvenlik standardıdır.',
    ],
  },
  {
    id: 'faq-cati-ve-dograma',
    category: 'Kaba & İnce İnşaat',
    question: 'Çatı sistemlerinde ve pencere doğramalarında ısı ve su kaybı nasıl önlenir?',
    answer:
      'Kırma veya teras çatılarda ahşap/çelik karkas üzerine nem kesici buhar dengeleyici örtü, çift kat su yalıtım membranı, yüksek yoğunluklu ısı yalıtımı ve gizli dere tahliye detayları uygulanır. Pencerelerde ise çok odacıklı ısı yalıtımlı PVC veya ısı bariyerli alüminyum profiller, Low-E güneş kontrollü çift/üçlü ısıcamlar ve kasa çevresinde hava sızdırmaz yalıtım bantları kullanılarak yoğuşma ve enerji kaybı engellenir.',
    keywords: ['çatı yalıtımı', 'teras çatı', 'pvc doğrama', 'alüminyum doğrama', 'ısıcam'],
    highlights: [
      'Gizli dere ve çatı parapet dönüşlerinde çift kat yalıtım uygulanır.',
      'Isı kontrollü camlar yazın güneş ısısını, kışın ısı kaybını düşürür.',
    ],
  },
];

export const CONSTRUCTION_PHASES: ConstructionPhase[] = [
  {
    step: '01',
    phaseGroup: 'Zemin & Temel',
    title: 'Aplikasyon, Zemin Etüdü & Yıkım',
    summary: 'Belediye ve harita mühendisliği ile parsel sınırlarının işaretlenmesi, sondaj etüdü ve eski yapının kontrollü yıkımı.',
    controlPoint: 'Lisanslı yıkım ruhsatı, toz önleyici sulama ve komşu duvar koruma tespiti.',
  },
  {
    step: '02',
    phaseGroup: 'Zemin & Temel',
    title: 'İksa, Fore Kazık veya Kuyu Temel',
    summary: 'Derin kazı öncesi çevre parselleri ve yolları güvenceye alan betonarme iksa/kuyu perdelerinin kademeli inşası.',
    controlPoint: 'Bitişik yapılarda sıfır oturma takibi ve şaşırtmalı kuyu kazı sırası.',
  },
  {
    step: '03',
    phaseGroup: 'Zemin & Temel',
    title: 'Grobeton & Temel Bohçalama Yalıtımı',
    summary: 'Kazı tabanının C16 grobeton ile düzlenmesi ve temeli çepeçevre saran çift kat bitümlü membran bohçalama uygulaması.',
    controlPoint: 'Membran ek yerlerinin şaloma kaynağı ve koruma şapı ile delinme önlemi.',
  },
  {
    step: '04',
    phaseGroup: 'Zemin & Temel',
    title: 'Radye Jeneral Temel & Topraklama',
    summary: 'Çift kat B420C nervürlü demir donatı, temel topraklama şeridi ve C30/C35+ betonun yekpare dökülmesi.',
    controlPoint: '5 cm paspayı takozları, zımbalama donatıları ve Yapı Denetim şahit numuneleri.',
  },
  {
    step: '05',
    phaseGroup: 'Kaba İnşaat',
    title: 'Bodrum Perdeleri, Drenaj & Dolgu',
    summary: 'Perde duvarların dökülmesi, dış yüzeye sürme/membran yalıtım, kabarcıklı drenaj levhası ve drenaj borusu döşenmesi.',
    controlPoint: 'Temel-perde soğuk derzinde şişen su tutucu bant ve doğru dolgu sıkıştırması.',
  },
  {
    step: '06',
    phaseGroup: 'Kaba İnşaat',
    title: 'Kat Kalıp, Demir & Betonarme Karkas',
    summary: 'Her katta kolon, perde duvar, kiriş ve döşeme kalıplarının kurulması, etriye sıklaştırması ve hazır beton dökümü.',
    controlPoint: '135° etriye kancaları, düzenli beton sulama kürü ve 14–21 gün kalıp bekleme süresi.',
  },
  {
    step: '07',
    phaseGroup: 'Kaba İnşaat',
    title: 'Çatı Karkası & Duvar Örümü',
    summary: 'Gazbeton, bims veya tuğla ile dış ve iç bölme duvarların örülmesi; çatı konstrüksiyonu ve çatı su/ısı yalıtımı.',
    controlPoint: 'Duvarların kiriş altlarına esnek köpük/kama ile bağlanması ve şakul kontrolü.',
  },
  {
    step: '08',
    phaseGroup: 'Tesisat & Altyapı',
    title: 'Elektrik, Sıhhi Tesisat & Doğalgaz Altyapısı',
    summary: 'Duvar kırım kanallarına elektrik borulaması, temiz/pis su kolonları, yerden ısıtma/radyatör ve klima altyapısı.',
    controlPoint: 'Duvar ve şap kapatılmadan önce boruların yüksek basınç altında sızdırmazlık testi.',
  },
  {
    step: '09',
    phaseGroup: 'İnce İşler & Teslim',
    title: 'Kara Sıva, Şap & Islak Hacim Yalıtımı',
    summary: 'Kolon-duvar birleşimlerinde sıva filesiyle kara sıva, banyo/balkonlarda pah bandı + sürme yalıtım ve lazer kotlu şap.',
    controlPoint: 'Şap altı darbe sesi şiltesi serimi ve banyo su göllenme sızdırmazlık testi.',
  },
  {
    step: '10',
    phaseGroup: 'İnce İşler & Teslim',
    title: 'Dış Cephe Mantolama & Doğramalar',
    summary: 'TS 825 uyumlu ısı yalıtımı; projeye ve sözleşme tercihine göre dış cephe kaplaması ve ısıcamlı doğrama uygulamaları.',
    controlPoint: 'Dübel sayısı, denizlik damlalık profili ve pencere kenarı ısı köprüsü izolasyonu.',
  },
  {
    step: '11',
    phaseGroup: 'İnce İşler & Teslim',
    title: 'Alçı Boya, Seramik, Parke & Dolap Montajı',
    summary: 'Saten alçı, silinebilir iç cephe boyası, 1. sınıf granit/seramik, laminat/lamine parke, iç kapı, mutfak ve vitrifiye işleri.',
    controlPoint: 'Asansör CE sertifikasyonu, yangın merdiveni kapıları ve ortak alan mermer işçiliği.',
  },
  {
    step: '12',
    phaseGroup: 'İnce İşler & Teslim',
    title: 'Testler, İskan Ruhsatı & Anahtar Teslimi',
    summary: 'Elektrik, doğalgaz ve su sayaç uygunlukları, Yapı Denetim bitirme raporu ve belediyeden İskan alınarak kat mülkiyeti teslimi.',
    controlPoint: 'Daire teslim tutanağı, garanti belgeleri ve kat malikleri yönetim devri.',
  },
];

export const MATERIAL_COMPARISONS: MaterialComparisonItem[] = [
  {
    id: 'mat-gazbeton',
    tab: 'Duvar Malzemeleri',
    name: 'Gazbeton (Ytong) Blok',
    thermalAcoustic: 'Çok Yüksek Isı Yalıtımı · İyi Ses Yutumu',
    structuralLoad: 'Çok Hafif (~400–600 kg/m³) — Deprem yükünü azaltır',
    applicationNote: 'Özel yapıştırıcı ile ince derz örülür; düzgün yüzeyi sıva sarfiyatını düşürür.',
    bestUse: 'Dış duvarlar, yangın duvarları ve yüksek katlı konut bölme duvarları',
  },
  {
    id: 'mat-bims',
    tab: 'Duvar Malzemeleri',
    name: 'Pomza (Bims) Blok',
    thermalAcoustic: 'Yüksek Ses Yalıtımı · İyi Isı Dengesi',
    structuralLoad: 'Orta Hafif (~750–950 kg/m³)',
    applicationNote: 'Gözenekli volkanik yapısı sayesinde ağır mutfak/TV dolabı dübellerini sağlam tutar.',
    bestUse: 'Komşu daire ayırıcı ortak duvarlar ve iç mekan bölmeleri',
  },
  {
    id: 'mat-tugla',
    tab: 'Duvar Malzemeleri',
    name: 'Yatay Delikli Pişmiş Kil Tuğla',
    thermalAcoustic: 'Orta Isı (Mantolama gerektirir) · İyi Kütle Ses Kesimi',
    structuralLoad: 'Daha Ağır (~1.000–1.200 kg/m³)',
    applicationNote: 'Geleneksel çimento harcı ile örülür; yüksek darbe direnci ve nem dengesi sunar.',
    bestUse: 'Islak hacim iç duvarları ve yüksek mekanik dayanım istenen şaft çevreleri',
  },
  {
    id: 'mat-plak-doseme',
    tab: 'Döşeme Sistemleri',
    name: 'Kirişli Plak Döşeme (TBDY 2018 Standart)',
    thermalAcoustic: 'Yüksek Kütle ile İyi Katlar Arası Ses Azaltımı',
    structuralLoad: 'Yüksek Deprem Rijitliği & Çerçeve Sünekliği',
    applicationNote: 'Kolonları bağlayan derin kirişler yatay deprem enerjisini emmede en güvenli geometridir.',
    bestUse: 'İstanbul gibi 1. derece deprem kuşağındaki tüm modern konut ve ticari binalar',
  },
  {
    id: 'mat-asmolen',
    tab: 'Döşeme Sistemleri',
    name: 'Asmolen (Dişli) Döşeme',
    thermalAcoustic: 'Dolgu malzemesine göre orta-düşük darbe sesi direnci',
    structuralLoad: 'Depremde zayıf çerçeve davranışı (TBDY 2018’de kısıtlı)',
    applicationNote: 'Düz tavan sağlasa da sığ kirişleri sebebiyle yüksek deprem bölgelerinde tercih edilmez.',
    bestUse: 'Yalnızca yönetmelikçe izin verilen düşük riskli / düşük katlı özel durumlar',
  },
  {
    id: 'mat-kara-siva',
    tab: 'Sıva, Şap & Yalıtım',
    name: 'Çimento Esaslı Kara Sıva + File',
    thermalAcoustic: 'Yüksek Nem & Darbe Direnci · Nefes Alan Yapı',
    structuralLoad: 'Kalınlığa bağlı standart duvar kaplama yükü',
    applicationNote: 'Islak hacimlerde seramik altı ve dış cephelerde mantolama altı vazgeçilmez zemin katmanıdır.',
    bestUse: 'Banyo, mutfak tezgah arkası, ortak merdiven boşlukları ve dış cepheler',
  },
  {
    id: 'mat-alci-siva',
    tab: 'Sıva, Şap & Yalıtım',
    name: 'Makine Alçı Sıva + Saten Alçı',
    thermalAcoustic: 'İç ortam nem dengesi · Pürüzsüz akustik boya yüzeyi',
    structuralLoad: 'Kara sıvaya göre daha hafif',
    applicationNote: 'İç mekan oda duvarlarında keskin mastarlı köşe ve pürüzsüz boya altı kalitesi verir.',
    bestUse: 'Salon, yatak odası ve antre gibi kuru iç yaşam alanları',
  },
  {
    id: 'mat-lazer-sap',
    tab: 'Sıva, Şap & Yalıtım',
    name: 'Akustik Şilteli Lazer Kotlu Şap',
    thermalAcoustic: 'Katlar arası ayak/darbe sesinde belirgin düşüş',
    structuralLoad: 'Kontrollü kalınlık (5–7 cm) ile dengeli döşeme yükü',
    applicationNote: 'Yüzey bozukluklarını sıfırlayarak parke ve büyük ebatlı granitlerin kusursuz döşenmesini sağlar.',
    bestUse: 'Tüm daire zeminleri ve yerden ısıtma borusu üzeri kaplamalar',
  },
];

export const ENGINEERING_GLOSSARY: EngineeringGlossaryTerm[] = [
  {
    id: 'term-aplikasyon',
    term: 'Aplikasyon',
    category: 'Zemin & Temel',
    definition: 'Onaylı mimari ve imar projesindeki bina köşe koordinatlarının harita mühendisleri tarafından sahaya kazık ve ip çekilerek birebir işaretlenmesidir.',
    siteImportance: 'Komşu parsellere veya yola tecavüz edilmesini önleyen ilk saha adımıdır.',
  },
  {
    id: 'term-ankraj',
    term: 'Zemin Ankrajı',
    category: 'Zemin & Temel',
    definition: 'Derin kazılarda iksa perdesinin arkasındaki sağlam zemine eğimli olarak delinen ve yüksek dayanımlı çelik halatların enjeksiyonla kilitlenip gerildiği destek sistemidir.',
    siteImportance: 'Kazı duvarının içeri doğru devrilmesini önler; kazı içinde geniş çalışma alanı bırakır.',
  },
  {
    id: 'term-asmolen',
    term: 'Asmolen Döşeme',
    category: 'Kaba Yapı',
    definition: 'Sık aralıklı sığ betonarme dişler arasına hafif dolgu blokları (köpük, tuğla, bims) yerleştirilerek alt yüzeyi düz elde edilen döşeme tipidir.',
    siteImportance: 'TBDY 2018 sonrası deprem güvenliği açısından yüksek binalarda kirişli plak döşeme kadar tercih edilmemektedir.',
  },
  {
    id: 'term-beton-kuru',
    term: 'Beton Kürü (Sulama)',
    category: 'Kaba Yapı',
    definition: 'Taze beton döküldükten sonraki ilk 7 gün içinde hidrasyon tepkimesinin tam gerçekleşmesi için betonun nemli ve kontrollü sıcaklıkta tutulması işlemidir.',
    siteImportance: 'Kür uygulanmayan betonda kılcal rötre çatlakları artar ve hedeflenen C30/C35 dayanımına ulaşılamaz.',
  },
  {
    id: 'term-bohcalama',
    term: 'Bohçalama Su Yalıtımı',
    category: 'Zemin & Temel',
    definition: 'Binanın temel altını ve dış bodrum perdelerini yeraltı suyuna karşı kesintisiz çift kat elastomerik membran ile bir bohça gibi sarmalama yöntemidir.',
    siteImportance: 'Temel demirlerinin su ve nem nedeniyle paslanmasını (korozyonu) ömür boyu engeller.',
  },
  {
    id: 'term-ciroz',
    term: 'Çiroz',
    category: 'Kaba Yapı',
    definition: 'Perde duvarlarda ve geniş kolonlarda karşılıklı düşey donatıları birbirine bağlayarak beton döküm basıncında veya depremde açılmayı engelleyen kancalı demir elemandır.',
    siteImportance: 'Depremde perde duvarların burkulmasını önleyen zorunlu donatı detayıdır.',
  },
  {
    id: 'term-dilatasyon',
    term: 'Dilatasyon Derzi',
    category: 'Kaba Yapı',
    definition: 'Büyük veya bitişik yapılarda ısı değişimi, farklı zemin oturması ve deprem çarpışmasını önlemek amacıyla iki blok arasında bırakılan kontrollü ayrım boşluğudur.',
    siteImportance: 'Bitişik nizam yapılarda deprem anında binaların birbirine çekiçleme (çarpma) yapmasını engeller.',
  },
  {
    id: 'term-etriye',
    term: 'Etriye',
    category: 'Kaba Yapı',
    definition: 'Kolon ve kirişlerde ana boyuna demirleri dıştan sararak kesme kuvvetlerine ve burkulmaya karşı bir arada tutan kapalı sargı demiridir.',
    siteImportance: '135° içe kıvrılmış kancalı ve sıklaştırılmış etriyeler binaya depremde yıkılmadan esneme gücü verir.',
  },
  {
    id: 'term-filiz',
    term: 'Filiz Demiri',
    category: 'Kaba Yapı',
    definition: 'Alt kat betonundan bir üst kattaki kolon veya perde demirleriyle bindirme ek yapmak üzere proje boyunda yukarıya bırakılan bağlantı donatılarıdır.',
    siteImportance: 'Katların tek parça (monolitik) bir taşıyıcı sistem gibi çalışmasını sağlar.',
  },
  {
    id: 'term-fore-kazik',
    term: 'Fore Kazık',
    category: 'Zemin & Temel',
    definition: 'Delgi makineleriyle zeminde açılan derin dairesel kuyulara çelik donatı kafesi indirilip beton dökülmesiyle oluşturulan yüksek kapasiteli kazık elemanıdır.',
    siteImportance: 'Derin kazılarda iksa duvarı veya zayıf zeminlerde yükü sağlam kaya tabakasına aktaran temel kazığı olarak kullanılır.',
  },
  {
    id: 'term-grobeton',
    term: 'Grobeton',
    category: 'Zemin & Temel',
    definition: 'Asıl temel betonu dökülmeden önce toprak zemini düzeltmek, temiz bir çalışma yüzeyi oluşturmak ve yalıtıma zemin hazırlamak için serilen düşük dozlu (genellikle 10 cm) tesviye betonudur.',
    siteImportance: 'Temel demirinin çamurla temasını ve bohçalama membranının taşlara basıp delinmesini önler.',
  },
  {
    id: 'term-iksa',
    term: 'İksa Sistemi',
    category: 'Zemin & Temel',
    definition: 'Derin temel kazılarında kazı duvarlarının ve komşu binaların kaymasını önlemek amacıyla inşa edilen fore kazık, kuyu perde veya ankrajlı destek yapısıdır.',
    siteImportance: 'Kent içi bitişik yapılarda güvenli kazı yapabilmenin temel şartıdır.',
  },
  {
    id: 'term-iskan',
    term: 'İskan (Yapı Kullanma İzni)',
    category: 'Mevzuat & Tapu',
    definition: 'İnşaatın onaylı ruhsat projesine, yangın ve deprem kurallarına tam uygun bittiğini gösteren ve belediyece verilen resmi oturum iznidir.',
    siteImportance: 'Kat mülkiyeti tapusuna geçiş ve şantiye aboneliklerinin mesken tarifesine dönmesi için zorunludur.',
  },
  {
    id: 'term-kat-irtifaki',
    term: 'Kat İrtifakı ve Kat Mülkiyeti',
    category: 'Mevzuat & Tapu',
    definition: 'Kat irtifakı inşaat aşamasındaki projeye dayalı arsa paylı geçici tapu hakkı; kat mülkiyeti ise iskan alındıktan sonra kesinleşen bağımsız bölüm tapusudur.',
    siteImportance: 'Dönüşüm sonunda her daire sahibinin bağımsız mülkiyet güvencesini tanımlar.',
  },
  {
    id: 'term-kirim-raporu',
    term: 'Kırım Raporu (Şahit Numune)',
    category: 'Kaba Yapı',
    definition: 'Şantiyede dökülen her parti hazır betondan alınan küp/silindir numunelerin 7 ve 28 gün sonra laboratuvar presinde kırılarak MPa dayanımının belgelenmesidir.',
    siteImportance: 'Dökülen betonun projedeki C30/C35 sınıfını gerçekten sağladığının resmi kanıtıdır.',
  },
  {
    id: 'term-kot',
    term: 'Kot (Sıfır Kotu)',
    category: 'Zemin & Temel',
    definition: 'Bir yapının temel tabanı, bodrum döşemesi veya yol seviyesinin onaylı referans noktasına göre yüksekliğini ifade eden ölçü değeridir.',
    siteImportance: 'Bina girişi, su basmanı ve atık su eğimlerinin belediye yol kotuna tam oturmasını belirler.',
  },
  {
    id: 'term-kuyu-temel',
    term: 'Kuyu Temel',
    category: 'Zemin & Temel',
    definition: 'Ağır delgi makinesinin giremediği dar ve bitişik nizam parsellerde parsel sınırının şaşırtmalı dar hücreler halinde kazılıp betonarme perdeye dönüştürülmesidir.',
    siteImportance: 'Fatih gibi tarihi bitişik sokaklarda komşu bina temelini sarsmadan koruyan en güvenli yöntemdir.',
  },
  {
    id: 'term-mastar',
    term: 'Mastar',
    category: 'İnce İşler',
    definition: 'Sıva, şap veya seramik uygulamalarında yüzeyin tamamen düz, terazisinde ve dalgasız olmasını sağlayan uzun alüminyum gönyeli kontrol aletidir.',
    siteImportance: 'İnce işçilik kalitesini ve süpürgelik/mobilya yerleşim kusursuzluğunu belirler.',
  },
  {
    id: 'term-pah-bandi',
    term: 'Pah Bandı',
    category: 'İnce İşler',
    definition: 'Banyo, tuvalet, balkon ve teraslarda duvar ile zemin birleşim köşelerine sürme su yalıtımı arasına gömülen elastik su geçirmez köşe bandıdır.',
    siteImportance: 'Bina hareketiyle oluşan köşe kılcal çatlaklarından alt kata su sızmasını keser.',
  },
  {
    id: 'term-paspayi',
    term: 'Paspayı',
    category: 'Kaba Yapı',
    definition: 'Betonarme elemanlarda çelik donatının dış yüzeyle arasında bırakılması gereken koruyucu beton örtüsü kalınlığıdır (temelde min. 5 cm, kolon/kirişte 2,5–4 cm).',
    siteImportance: 'Paspayı takozu kullanılmazsa demir dış hava ve nemle temas ederek paslanır ve beton patlar.',
  },
  {
    id: 'term-perde-duvar',
    term: 'Perde Duvar',
    category: 'Kaba Yapı',
    definition: 'Uzunluğu kalınlığının en az 6 katı olan, yapının deprem yatay kuvvetlerinin büyük kısmını karşılayan yüksek rijitlikli betonarme taşıyıcı duvardır.',
    siteImportance: 'Depremde binanın yatay salınımını ve katlar arası göreli ötelemeyi sınırlar.',
  },
  {
    id: 'term-radye-temel',
    term: 'Radye Jeneral Temel',
    category: 'Zemin & Temel',
    definition: 'Tüm bina tabanını kesintisiz kaplayan kalın, çift kat nervürlü donatılı yekpare plak temel sistemidir.',
    siteImportance: 'Kolon yüklerini geniş alana dağıtarak zemin oturmalarını ve deprem devrilme riskini önler.',
  },
  {
    id: 'term-soguk-derz',
    term: 'Soğuk Derz',
    category: 'Kaba Yapı',
    definition: 'Farklı zamanlarda dökülen iki beton yüzeyi arasında oluşan tam kaynaşmamış birleşim çizgisidir.',
    siteImportance: 'Su basıncı olan perde-temel derzlerinde mutlaka su tutucu şişen bant ile yalıtılmalıdır.',
  },
  {
    id: 'term-zimbalama',
    term: 'Zımbalama (Punching)',
    category: 'Kaba Yapı',
    definition: 'Kolon veya perdelerin taşıdığı yüksek düşey yük nedeniyle radye temel veya kirişsiz döşeme plağını bir çivi gibi delip geçme riskidir.',
    siteImportance: 'Kolon çevrelerinde sık etriye ve özel zımbalama donatıları yerleştirilerek tamamen önlenir.',
  },
];

export function getConstructionFaqSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: CONSTRUCTION_FAQS.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };
}

export function getConstructionGlossarySchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'DefinedTermSet',
    name: 'AB Yapı İnşaat ve Mühendislik Terimleri Sözlüğü',
    description:
      'Kaba inşaat, ince inşaat, iksa, fore kazık, kuyu temel, radye temel ve yapı denetim terimlerinin teknik açıklamaları.',
    url: 'https://ab-yapi.com.tr/insaat-teknikleri',
    hasDefinedTerm: ENGINEERING_GLOSSARY.map((item) => ({
      '@type': 'DefinedTerm',
      name: item.term,
      description: `${item.definition} ${item.siteImportance}`,
    })),
  };
}

export function getConstructionServiceSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: 'AB Yapı İnşaat Teknikleri, İksa, Fore Kazık, Kuyu Temel, Kaba ve İnce İnşaat Mühendisliği',
    provider: {
      '@type': 'GeneralContractor',
      name: 'AB Yapı - Alpaslan Beyoğlu Yapı Ltd. Şti.',
      url: 'https://ab-yapi.com.tr/insaat-teknikleri',
      telephone: '+905510102200',
    },
    areaServed: {
      '@type': 'City',
      name: 'İstanbul',
    },
    description:
      'Fatih ve İstanbul genelinde iksa, fore kazık, mini kazık, kuyu temel, radye jeneral temel, C30/C35+ hazır beton, kaba ve ince inşaat, bohçalama su yalıtımı ve 6306 Sayılı Kanun kapsamında anahtar teslim müteahhitlik mühendisliği.',
  };
}
