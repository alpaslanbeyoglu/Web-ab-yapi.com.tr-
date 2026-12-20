import React, { useState, useMemo } from 'react';
import {
  ChevronDown,
  ChevronUp,
  Search,
  HelpCircle,
  Scale,
  MessageCircle,
  CheckCircle2,
  X,
} from 'lucide-react';
import { trackEvent, trackWhatsAppClick } from '../utils/analytics';

export interface FAQItem {
  id: string;
  category:
    | 'Yasal Süreç'
    | 'Devlet Desteği ve Kira'
    | 'Maliyet ve Ödeme'
    | 'İnşaat Güvenliği ve Konfor'
    | 'Sözleşme ve Haklar';
  question: string;
  answer: string;
  lawRef?: string;
  badge?: string;
  highlightPoints?: string[];
}

const FAQ_DATA: FAQItem[] = [
  {
    id: 'yasal-50-arti-1',
    category: 'Yasal Süreç',
    question:
      '6306 Sayılı Kanun\'a göre kentsel dönüşüm kararı için %50+1 salt çoğunluk nasıl hesaplanır?',
    answer:
      'Kasım 2023\'te yürürlüğe giren yasal düzenlemeyle kentsel dönüşümde aranan 2/3 (üçte iki) oy çokluğu şartı kaldırılmıştır. Artık riskli binanın yıkımı, yeniden inşası veya müteahhit seçimi için arsa payı sahiplerinin salt çoğunluğunun (%50+1 pay) kararı yeterlidir. Bina toplantısında karar alındıktan sonra karara katılmayan veya muhalif kalan maliklere noter veya Kentsel Dönüşüm Başkanlığı aracılığıyla 15 günlük tebligat yapılır. Kabul etmeyenlerin hisseleri öncelikle diğer paydaşlara rayiç bedelle açık artırmada satılabilir.',
    lawRef: '6306 Sayılı Kanun Madde 6 (Resmi Gazete No: 32364)',
    badge: 'Güncel Mevzuat',
    highlightPoints: [
      'Arsa payı toplamının %50\'sini aşan salt çoğunluk yeterlidir.',
      'İmzalamayan maliklere 15 gün noter tebligat süresi verilir.',
      'Süreç tek bir bağımsız bölümün itirazıyla kilitlenmez.',
    ],
  },
  {
    id: 'yasal-karot-ve-risk',
    category: 'Yasal Süreç',
    question:
      'Binamız için riskli yapı tespiti (karot testi) yaptırmak adına tüm maliklerin onayı gerekir mi?',
    answer:
      'Hayır, tüm maliklerin onayı gerekmez. Apartmandaki tek bir kat malikinin veya kanuni vekilinin Çevre, Şehircilik ve İklim Değişikliği Bakanlığı lisanslı kuruluşlarına başvurması yeterlidir. Test için bina yönetim kurulu kararı veya çoğunluk aranmaz. Tespitten sonra bina riskli ilan edilirse tapuya şerh işlenir ve dönüşüm takvimi resmen başlar.',
    lawRef: '6306 Sayılı Kanun Madde 3',
    badge: 'Tek Malik Yeterli',
  },
  {
    id: 'destek-kira-yardimi',
    category: 'Devlet Desteği ve Kira',
    question:
      'İstanbul\'da kentsel dönüşüm kira ve tahliye desteği nasıl belirlenir ve kimlere sağlanır?',
    answer:
      'Riskli yapı olarak tespit edilen ve tahliyesi gerçekleşen binalardaki hak sahibi malikler ile kiracılar için kira ve taşınma destekleri, Çevre, Şehircilik ve İklim Değişikliği Bakanlığı ile Kentsel Dönüşüm Başkanlığı\'nın güncel uygulama esasları doğrultusunda belirlenir. Destek tutarları, ödeme süreleri ve başvuru şartları başvuru tarihindeki yürürlükteki resmi mevzuata göre netleşmekte olup süreç boyunca teknik ekibimiz tarafından adım adım takip edilmektedir.',
    lawRef: '6306 Sayılı Kanun Madde 5 & Güncel Bakanlık Uygulama Esasları',
    badge: 'Bakanlık Mevzuatı',
    highlightPoints: [
      'Geri ödemesiz resmi devlet desteği niteliğindedir.',
      'Güncel tutar ve süreler başvuru dönemindeki Bakanlık esaslarına göre uygulanır.',
      'Hak sahipleri ve kiracılar için ayrı başvuru koşulları mevcuttur.',
    ],
  },
  {
    id: 'destek-yarisi-bizden',
    category: 'Devlet Desteği ve Kira',
    question: '\'Yarısı Bizden\' kampanyası nedir ve şartları nelerdir?',
    answer:
      'İstanbul için yürürlüğe alınan \'Yarısı Bizden\' kampanyası kapsamında hak sahiplerine bağımsız bölüm başına karşılıksız hibe, uzun vadeli uygun kredi ve tahliye desteği sağlanmaktadır. Güncel kredi geri ödeme koşulları, hak sahipliği kriterleri ve başvuru takvimi Kentsel Dönüşüm Başkanlığı esaslarına göre yürütülmekte; bina sakinlerinin %50+1 salt çoğunlukla uzlaşarak başvuru yapması gerekmektedir.',
    lawRef: 'Cumhurbaşkanlığı Kararnamesi No: 8201',
    badge: 'Bakanlık Desteği',
  },
  {
    id: 'maliyet-kdv-muafiyeti',
    category: 'Maliyet ve Ödeme',
    question: 'Kentsel dönüşümde noter masrafları, tapu harcı ve KDV oranları nasıldır?',
    answer:
      '6306 Sayılı Kanun kapsamında yürütülen projeler önemli mali muafiyetlere tabidir. Hak sahiplerinin yeni bağımsız bölümlerini teslim alırken tabi olduğu KDV oranı mevzuat kapsamında %1 olarak uygulanır. Ayrıca tapu tescil harçları, noter sözleşme harçları, damga vergisi ve belediye harç giderlerinde yasal muafiyet sağlanır.',
    badge: 'Yasal Vergi Muafiyeti',
    highlightPoints: [
      'Kanun kapsamındaki hak sahibi konut teslimlerinde %1 KDV uygulaması.',
      'Tapu devir ve tescil harçlarında yasal muafiyet.',
      'Noter ve belediye ruhsat damga vergisi muafiyeti.',
    ],
  },
  {
    id: 'maliyet-kat-karsiligi-ve-borclanma',
    category: 'Maliyet ve Ödeme',
    question:
      'Binamızı \'Kat Karşılığı\' mı yoksa \'İnşaat Maliyetini Ödeyerek (Taahhüt)\' mi yaptırmalıyız?',
    answer:
      'Arsanızda ilave emsal veya kat hakkı varsa, ortaya çıkan ilave bağımsız bölümler üzerinden kat karşılığı modelle ilerlenebilir. Emsal artışı bulunmayan parsellerde mevcut m² haklarınızı koruyarak daire başına maliyet paylaşımlı inşaat taahhüt sözleşmesi düzenlenir. AB Yapı olarak bütçenize uygun vadeli ödeme planları ve resmi destek modelleriyle şeffaf finansman kurgusu sunuyoruz.',
    badge: 'Finansman Modeli',
  },
  {
    id: 'guvenlik-beton-standart',
    category: 'İnşaat Güvenliği ve Konfor',
    question:
      'AB Yapı projelerinde kullanılan beton sınıfı ve deprem güvenliği standartları nasıl belirlenir?',
    answer:
      'Projelerimizde güncel Türkiye Deprem Tehlike Haritası ve 2018 Türkiye Bina Deprem Yönetmeliği (TBDY) esas alınır. Taşıyıcı sistemde yönetmeliğin öngördüğü minimum C30 beton sınıfı güvence altına alınmakla birlikte, her binanın zemin etüt raporu ve onaylı statik projesine göre C35, C40 ve üzeri yüksek dayanımlı hazır beton ile B420C nervürlü çelik donatı uygulanır. Tüm dökümler bağımsız yapı denetim ve akredite laboratuvar numune kırma testleriyle belgelenir.',
    badge: 'Minimum C30 · Projeye Özel C35/C40+',
    highlightPoints: [
      'Minimum C30 yasal sınırının üzerinde, projeye özel C35/C40+ hazır beton.',
      'Radye jeneral temel ve sismik perde duvar tasarımı.',
      'Akredite laboratuvar onaylı 7 ve 28 günlük beton kırma testleri.',
    ],
  },
  {
    id: 'guvenlik-konfor-paketi',
    category: 'İnşaat Güvenliği ve Konfor',
    question: 'Opsiyonel \'Konfor Paketi\' nedir ve daire sahipleri bunu nasıl talep edebilir?',
    answer:
      'Konfor Paketi; hak sahiplerimizin yeni yaşam alanlarında üst düzey konfor elde etmesi için sunduğumuz opsiyonel donanımlar bütünüdür. İçeriğinde tam otomatik devreye giren bina jeneratörü, çizilmez ve ısıya dayanıklı porselen mutfak tezgahı, sulu yerden ısıtma, A++ inverter klima, merkezi bina su arıtma sistemi, 38°C emniyet kilitli duş bataryası, nem sensörlü banyo aspiratörü ve parmak izli akıllı çelik kapı kilitleri yer alır. Sözleşme aşamasında daire veya bina bazlı seçilebilir.',
    badge: 'Opsiyonel Donanım',
  },
  {
    id: 'sozlesme-teminat-mektubu',
    category: 'Sözleşme ve Haklar',
    question: 'İnşaatın zamanında bitmesi ve yarım kalmaması için ne gibi güvenceler sunuyorsunuz?',
    answer:
      'AB Yapı, hak sahiplerinin haklarını korumak amacıyla sözleşmede resmi noter tasdikli teknik şartname, kurumsal teminat yapısı ve gecikme cezalı teslim taahhüdü sunar. Belirlenen inşaat süresi aşıldığı takdirde gecikme tazminatı yükümlülüğü sözleşmeye bağlayıcı hüküm olarak eklenir.',
    badge: 'Sözleşme Güvencesi',
    highlightPoints: [
      'Resmi noter onaylı inşaat ve teknik şartname sözleşmesi.',
      'Gecikme cezası ve teslim süresi taahhüdü.',
      'Aşamalı ilerleme ve bağımsız yapı denetim raporlaması.',
    ],
  },
  {
    id: 'sozlesme-belediye-ruhsat',
    category: 'Sözleşme ve Haklar',
    question: 'Yıkım ruhsatı ve inşaat yapı ruhsatı alma sürecini kim takip eder?',
    answer:
      'Mimari, statik, mekanik, zemin etüt ve elektrik projelerinin hazırlanmasından ilgili ilçe belediyesi ve kadastro müdürlüklerindeki tüm ruhsat ve izin süreçlerine kadar tamamını AB Yapı\'nın mimar ve mühendis kadrosu yürütür. Hak sahipleri bürokratik işlemlerle zaman kaybetmez.',
    badge: 'Anahtar Teslim',
  },
  {
    id: 'destek-tasinma-ve-esya',
    category: 'Devlet Desteği ve Kira',
    question: 'Eski binamızın yıkımından önce yasal tahliye süresi ne kadardır?',
    answer:
      'Riskli yapı tespiti kesinleştikten sonra ilgili idare tarafından hak sahiplerine tahliye için mevzuat gereği 60 güne kadar yasal süre tanınır; gerekli durumlarda ek süre verilebilir. AB Yapı olarak tahliye ve nakliye planlamasında hak sahiplerine süreç rehberliği sağlamaktayız.',
    badge: 'Yasal Tahliye Takvimi',
  },
  {
    id: 'maliyet-pay-oranlari',
    category: 'Maliyet ve Ödeme',
    question: 'Yeni binada dairelerin kat ve cephe paylaşımı (şerefiye) nasıl yapılır?',
    answer:
      'Mevcut binadaki hak sahiplerinin kat, cephe ve alan durumları SPK lisanslı gayrimenkul değerleme kriterleri ve şerefiye prensipleriyle objektif olarak değerlendirilir. Hak sahiplerinin kazanılmış hakları korunarak adil bir kat planlaması ve noter onaylı paylaşım sözleşmesi hazırlanır.',
    badge: 'Şerefiye Kriteri',
  },
];

type CategoryFilter = 'Tümü' | FAQItem['category'];

const CATEGORIES: CategoryFilter[] = [
  'Tümü',
  'Yasal Süreç',
  'Devlet Desteği ve Kira',
  'Maliyet ve Ödeme',
  'İnşaat Güvenliği ve Konfor',
  'Sözleşme ve Haklar',
];

interface KentselDonusumFAQProps {
  whatsappNumber?: string;
  onSelectCategory?: (category: string) => void;
}

export const KentselDonusumFAQ: React.FC<KentselDonusumFAQProps> = ({
  whatsappNumber = '905322813536',
  onSelectCategory,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<CategoryFilter>('Tümü');
  const [searchQuery, setSearchQuery] = useState('');
  const [openIds, setOpenIds] = useState<Set<string>>(new Set(['yasal-50-arti-1']));

  const formattedWhatsapp = whatsappNumber.replace(/\D/g, '');

  const toggleItem = (id: string, questionTitle: string) => {
    setOpenIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
        trackEvent('faq_accordion_open', {
          faq_id: id,
          faq_title: questionTitle,
          faq_category: selectedCategory,
        });
      }
      return next;
    });
  };

  const handleCategoryChange = (cat: CategoryFilter) => {
    setSelectedCategory(cat);
    if (onSelectCategory) {
      onSelectCategory(cat);
    }
    trackEvent('faq_category_filter', {
      selected_category: cat,
    });
  };

  const toggleAll = (expand: boolean) => {
    if (expand) {
      setOpenIds(new Set(filteredFaqs.map((f) => f.id)));
      trackEvent('faq_toggle_all', { action: 'expand' });
    } else {
      setOpenIds(new Set());
      trackEvent('faq_toggle_all', { action: 'collapse' });
    }
  };

  const filteredFaqs = useMemo(() => {
    return FAQ_DATA.filter((item) => {
      const matchesCategory =
        selectedCategory === 'Tümü' || item.category === selectedCategory;

      if (!matchesCategory) return false;

      if (!searchQuery.trim()) return true;

      const q = searchQuery.toLowerCase().trim();
      const matchQ = item.question.toLowerCase().includes(q);
      const matchA = item.answer.toLowerCase().includes(q);
      const matchLaw = item.lawRef?.toLowerCase().includes(q);
      const matchBadge = item.badge?.toLowerCase().includes(q);

      return matchQ || matchA || matchLaw || matchBadge;
    });
  }, [selectedCategory, searchQuery]);

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { Tümü: FAQ_DATA.length };
    FAQ_DATA.forEach((item) => {
      counts[item.category] = (counts[item.category] || 0) + 1;
    });
    return counts;
  }, []);

  return (
    <section
      id="sikca-sorulan-sorular"
      className="bg-white rounded-2xl border border-stone-200 p-6 md:p-10 space-y-8 scroll-mt-24"
    >
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-5 border-b border-stone-200">
        <div className="space-y-2">
          <p className="text-xs font-semibold text-teal-800">
            Kentsel Dönüşüm Soru ve Cevap Rehberi
          </p>
          <h2 className="text-2xl md:text-3xl font-bold text-[#1A1C1E] font-outfit tracking-tight">
            Sıkça Sorulan Sorular ve Yasal Cevapları
          </h2>
          <p className="text-stone-600 text-xs md:text-sm max-w-2xl leading-relaxed">
            Kat maliklerinin merak ettiği 6306 Sayılı Kanun, %50+1 salt çoğunluk, resmi destekler, vergi muafiyetleri ve AB Yapı sözleşme güvenceleri hakkında teknik yanıtlar.
          </p>
        </div>

        <div className="flex items-center gap-2 self-start md:self-end shrink-0">
          <button
            onClick={() => toggleAll(true)}
            className="text-xs font-semibold text-teal-800 hover:text-teal-900 bg-teal-50 hover:bg-teal-100 px-3.5 py-2 rounded-lg transition-colors border border-teal-200 cursor-pointer"
          >
            Tümünü Aç
          </button>
          <button
            onClick={() => toggleAll(false)}
            className="text-xs font-semibold text-stone-600 hover:text-[#1A1C1E] bg-stone-100 hover:bg-stone-200 px-3.5 py-2 rounded-lg transition-colors cursor-pointer"
          >
            Kapat
          </button>
        </div>
      </div>

      {/* Search Bar */}
      <div className="relative">
        <Search className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Sorularda, kanun maddelerinde veya konularda ara (ör: %50+1, kira desteği, C30/C40 beton, noter)..."
          className="w-full pl-10 pr-10 py-3 bg-[#F7F5F0] border border-stone-200 rounded-xl text-xs md:text-sm text-[#1A1C1E] placeholder-stone-400 focus:outline-none focus:ring-2 focus:ring-teal-700/20 focus:border-teal-800 focus:bg-white transition-colors"
        />
        {searchQuery && (
          <button
            onClick={() => setSearchQuery('')}
            className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-stone-400 hover:text-stone-700 rounded-md hover:bg-stone-200 cursor-pointer"
            aria-label="Aramayı Temizle"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>

      {/* Category Filter Buttons */}
      <div className="space-y-2">
        <div className="text-xs font-semibold text-stone-500">Konuya Göre Filtrele</div>
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => {
            const isSelected = selectedCategory === cat;
            const count = categoryCounts[cat] || 0;
            return (
              <button
                key={cat}
                onClick={() => handleCategoryChange(cat)}
                className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
                  isSelected
                    ? 'bg-[#1A1C1E] text-white'
                    : 'bg-[#F7F5F0] hover:bg-stone-100 text-stone-700 border border-stone-200'
                }`}
              >
                <span>{cat}</span>
                <span
                  className={`text-[11px] tabular-nums ${
                    isSelected ? 'text-amber-400 font-bold' : 'text-stone-400 font-medium'
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Accordion FAQ Items List */}
      <div className="space-y-3">
        {filteredFaqs.length === 0 ? (
          <div className="bg-[#F7F5F0] border border-dashed border-stone-300 rounded-xl p-8 text-center space-y-3">
            <HelpCircle className="w-9 h-9 text-stone-300 mx-auto" />
            <div className="text-sm font-bold text-[#1A1C1E] font-outfit">
              Aramanızla eşleşen soru bulunamadı.
            </div>
            <p className="text-xs text-stone-500 max-w-md mx-auto">
              "{searchQuery}" araması için sonuç bulunamadı. Filtreyi sıfırlayabilir veya uzmanımıza doğrudan WhatsApp üzerinden sorabilirsiniz.
            </p>
            <div className="flex items-center justify-center gap-3 pt-2">
              <button
                onClick={() => {
                  setSearchQuery('');
                  setSelectedCategory('Tümü');
                }}
                className="text-xs font-semibold text-teal-800 bg-teal-50 px-4 py-2 rounded-lg hover:bg-teal-100 border border-teal-200 cursor-pointer"
              >
                Filtreleri Sıfırla
              </button>
              <a
                href={`https://wa.me/${formattedWhatsapp}?text=${encodeURIComponent(
                  `Merhaba AB Yapı, kentsel dönüşüm hakkında bir sorum olacaktı: "${searchQuery}"`
                )}`}
                onClick={() => trackWhatsAppClick('faq_empty_search', searchQuery)}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-semibold text-white bg-teal-800 hover:bg-teal-900 px-4 py-2 rounded-lg flex items-center gap-1.5"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                WhatsApp'tan Sor
              </a>
            </div>
          </div>
        ) : (
          filteredFaqs.map((item) => {
            const isOpen = openIds.has(item.id);
            return (
              <div
                key={item.id}
                className={`border rounded-xl transition-colors overflow-hidden ${
                  isOpen
                    ? 'border-teal-700/40 bg-white'
                    : 'border-stone-200 bg-white hover:border-stone-300'
                }`}
              >
                <button
                  onClick={() => toggleItem(item.id, item.question)}
                  className="w-full text-left p-4 md:p-5 flex items-start justify-between gap-4 transition-colors cursor-pointer"
                  aria-expanded={isOpen}
                >
                  <div className="space-y-1.5 pr-2">
                    <div className="flex flex-wrap items-center gap-1.5 text-[11px] font-semibold">
                      <span className="text-teal-800">{item.category}</span>
                      {item.badge && (
                        <>
                          <span className="text-stone-300">·</span>
                          <span className="text-amber-700">{item.badge}</span>
                        </>
                      )}
                    </div>
                    <h3 className="font-bold text-[#1A1C1E] text-sm md:text-base leading-snug font-outfit">
                      {item.question}
                    </h3>
                  </div>

                  <div className="shrink-0 pt-1">
                    <div
                      className={`w-7 h-7 rounded-lg flex items-center justify-center transition-colors ${
                        isOpen
                          ? 'bg-teal-800 text-white'
                          : 'bg-stone-100 text-stone-500'
                      }`}
                    >
                      {isOpen ? (
                        <ChevronUp className="w-4 h-4" />
                      ) : (
                        <ChevronDown className="w-4 h-4" />
                      )}
                    </div>
                  </div>
                </button>

                {isOpen && (
                  <div className="px-4 pb-5 md:px-5 md:pb-6 text-xs md:text-sm text-stone-700 space-y-3.5 border-t border-stone-100 pt-3.5">
                    <p className="leading-relaxed text-stone-700">{item.answer}</p>

                    {item.highlightPoints && (
                      <div className="bg-[#F7F5F0] p-3.5 rounded-xl border border-stone-200 space-y-2">
                        <div className="text-xs font-semibold text-[#1A1C1E]">
                          Öne Çıkan Noktalar
                        </div>
                        <ul className="space-y-1.5 text-xs text-stone-600">
                          {item.highlightPoints.map((point, idx) => (
                            <li key={idx} className="flex items-start gap-2">
                              <CheckCircle2 className="w-3.5 h-3.5 text-teal-700 shrink-0 mt-0.5" />
                              <span>{point}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {item.lawRef && (
                      <div className="flex items-center gap-2 text-xs text-amber-900 font-medium bg-amber-50/70 px-3.5 py-2 rounded-lg border border-amber-200/80">
                        <Scale className="w-3.5 h-3.5 text-amber-700 shrink-0" />
                        <span>Resmi Mevzuat: {item.lawRef}</span>
                      </div>
                    )}
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>

      {/* Bottom Consultation Banner */}
      <div className="bg-[#1A1C1E] text-white rounded-2xl p-6 md:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 border border-stone-800">
        <div className="space-y-2">
          <p className="text-xs font-semibold text-amber-400">
            Binanıza Özel Teknik Danışmanlık
          </p>
          <h3 className="text-lg md:text-xl font-bold font-outfit">
            Aklınıza takılan başka bir kentsel dönüşüm sorusu mu var?
          </h3>
          <p className="text-stone-300 text-xs md:text-sm max-w-xl leading-relaxed">
            Binanızın mevcut imar durumu, kat malikleri uzlaşması ve güncel resmi destek şartları için inşaat mühendislerimiz ve teknik danışmanlarımızla görüşebilirsiniz.
          </p>
        </div>

        <a
          href={`https://wa.me/${formattedWhatsapp}?text=${encodeURIComponent(
            'Merhaba AB Yapı, binamızın kentsel dönüşümü hakkında teknik ve yasal detayları danışmak istiyorum.'
          )}`}
          onClick={() => trackWhatsAppClick('faq_bottom_expert_cta')}
          target="_blank"
          rel="noopener noreferrer"
          className="shrink-0 bg-teal-700 hover:bg-teal-600 text-white font-semibold text-xs md:text-sm px-6 py-3.5 rounded-xl flex items-center gap-2 transition-colors"
        >
          <MessageCircle className="w-4 h-4" />
          <span>Uzmanımıza Danışın</span>
        </a>
      </div>
    </section>
  );
};
