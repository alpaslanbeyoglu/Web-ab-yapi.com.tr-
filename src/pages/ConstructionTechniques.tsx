import React, { useState, useMemo, useEffect } from 'react';
import {
  ENGINEERING_TOPICS,
  FOUNDATION_COMPARISON_ROWS,
  CONSTRUCTION_FAQS,
  CONSTRUCTION_PHASES,
  MATERIAL_COMPARISONS,
  ENGINEERING_GLOSSARY,
  EngineeringCategory,
  getConstructionFaqSchema,
  getConstructionGlossarySchema,
  getConstructionServiceSchema,
} from '../data/constructionTechniquesData';
import { CompanyInfo } from '../types';
import { Reveal } from '../components/ScrollReveal';
import {
  Search,
  ChevronDown,
  ChevronUp,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  PhoneCall,
  MessageCircle,
  X,
  Layers,
  ShieldCheck,
  HardHat,
  BookOpen,
} from 'lucide-react';

interface ConstructionTechniquesProps {
  companyInfo: CompanyInfo;
  setActiveTab: (tab: string) => void;
}

const FAQ_CATEGORIES: Array<'Tümü' | EngineeringCategory> = [
  'Tümü',
  'Zemin & İksa',
  'Temel Sistemleri',
  'Beton & Denetim',
  'Kaba & İnce İnşaat',
  'Yalıtım & Konfor',
  'Ruhsat & İSG',
];

const PHASE_GROUPS = [
  'Tümü',
  'Zemin & Temel',
  'Kaba İnşaat',
  'Tesisat & Altyapı',
  'İnce İşler & Teslim',
] as const;

const MATERIAL_TABS = [
  'Duvar Malzemeleri',
  'Döşeme Sistemleri',
  'Sıva, Şap & Yalıtım',
] as const;

const GLOSSARY_CATEGORIES = [
  'Tümü',
  'Zemin & Temel',
  'Kaba Yapı',
  'İnce İşler',
  'Mevzuat & Tapu',
] as const;

function normalizeTurkish(text: string): string {
  return text
    .toLocaleLowerCase('tr-TR')
    .replace(/ğ/g, 'g')
    .replace(/ü/g, 'u')
    .replace(/ş/g, 's')
    .replace(/ı/g, 'i')
    .replace(/ö/g, 'o')
    .replace(/ç/g, 'c')
    .trim();
}

const HighlightMatch: React.FC<{ text: string; query: string }> = ({ text, query }) => {
  const cleanQuery = query.trim();
  if (!cleanQuery || cleanQuery.length < 2) {
    return <>{text}</>;
  }

  const normalizedText = normalizeTurkish(text);
  const normalizedQuery = normalizeTurkish(cleanQuery);
  const matchIndex = normalizedText.indexOf(normalizedQuery);

  if (matchIndex === -1) {
    return <>{text}</>;
  }

  const before = text.slice(0, matchIndex);
  const match = text.slice(matchIndex, matchIndex + cleanQuery.length);
  const after = text.slice(matchIndex + cleanQuery.length);

  return (
    <>
      {before}
      <mark className="bg-amber-200/80 text-stone-950 rounded-xs px-0.5">{match}</mark>
      {after}
    </>
  );
};

export const ConstructionTechniques: React.FC<ConstructionTechniquesProps> = ({
  companyInfo,
  setActiveTab,
}) => {
  const [expandedTopics, setExpandedTopics] = useState<Record<string, boolean>>({
    'iksa-fore-kazik': true,
    'kuyu-radye-temel': true,
  });
  const [imgErrors, setImgErrors] = useState<Record<string, boolean>>({});
  const [comparisonFilter, setComparisonFilter] = useState<
    'Tümü' | 'İksa & Zemin' | 'Temel Sistemleri'
  >('Tümü');
  const [faqSearch, setFaqSearch] = useState<string>('');
  const [faqCategory, setFaqCategory] = useState<'Tümü' | EngineeringCategory>('Tümü');
  const [openFaqIds, setOpenFaqIds] = useState<Record<string, boolean>>({
    'faq-iksa-nedir': true,
    'faq-kuyu-temel-nedir': true,
  });
  const [phaseFilter, setPhaseFilter] = useState<(typeof PHASE_GROUPS)[number]>('Tümü');
  const [materialTab, setMaterialTab] =
    useState<(typeof MATERIAL_TABS)[number]>('Duvar Malzemeleri');
  const [glossarySearch, setGlossarySearch] = useState<string>('');
  const [glossaryCategory, setGlossaryCategory] =
    useState<(typeof GLOSSARY_CATEGORIES)[number]>('Tümü');

  // Inject page-specific Schema.org FAQPage, DefinedTermSet & Service structured data for SEO
  useEffect(() => {
    const faqScriptId = 'abyapi-techniques-faq-jsonld';
    const glossaryScriptId = 'abyapi-techniques-glossary-jsonld';
    const serviceScriptId = 'abyapi-techniques-service-jsonld';

    document.getElementById(faqScriptId)?.remove();
    document.getElementById(glossaryScriptId)?.remove();
    document.getElementById(serviceScriptId)?.remove();

    const faqScript = document.createElement('script');
    faqScript.id = faqScriptId;
    faqScript.type = 'application/ld+json';
    faqScript.text = JSON.stringify(getConstructionFaqSchema());
    document.head.appendChild(faqScript);

    const glossaryScript = document.createElement('script');
    glossaryScript.id = glossaryScriptId;
    glossaryScript.type = 'application/ld+json';
    glossaryScript.text = JSON.stringify(getConstructionGlossarySchema());
    document.head.appendChild(glossaryScript);

    const serviceScript = document.createElement('script');
    serviceScript.id = serviceScriptId;
    serviceScript.type = 'application/ld+json';
    serviceScript.text = JSON.stringify(getConstructionServiceSchema());
    document.head.appendChild(serviceScript);

    return () => {
      document.getElementById(faqScriptId)?.remove();
      document.getElementById(glossaryScriptId)?.remove();
      document.getElementById(serviceScriptId)?.remove();
    };
  }, []);

  const filteredComparisonRows = useMemo(() => {
    if (comparisonFilter === 'Tümü') return FOUNDATION_COMPARISON_ROWS;
    return FOUNDATION_COMPARISON_ROWS.filter((row) => row.group === comparisonFilter);
  }, [comparisonFilter]);

  const filteredPhases = useMemo(() => {
    if (phaseFilter === 'Tümü') return CONSTRUCTION_PHASES;
    return CONSTRUCTION_PHASES.filter((p) => p.phaseGroup === phaseFilter);
  }, [phaseFilter]);

  const filteredMaterials = useMemo(() => {
    return MATERIAL_COMPARISONS.filter((m) => m.tab === materialTab);
  }, [materialTab]);

  const filteredGlossary = useMemo(() => {
    const q = normalizeTurkish(glossarySearch);
    return ENGINEERING_GLOSSARY.filter((item) => {
      const catMatch = glossaryCategory === 'Tümü' || item.category === glossaryCategory;
      if (!catMatch) return false;
      if (!q) return true;
      return normalizeTurkish(
        `${item.term} ${item.definition} ${item.siteImportance} ${item.category}`
      ).includes(q);
    });
  }, [glossarySearch, glossaryCategory]);

  const filteredFaqs = useMemo(() => {
    const q = normalizeTurkish(faqSearch);
    return CONSTRUCTION_FAQS.filter((item) => {
      const catMatch = faqCategory === 'Tümü' || item.category === faqCategory;
      if (!catMatch) return false;
      if (!q) return true;
      const haystack = normalizeTurkish(
        `${item.question} ${item.answer} ${item.keywords.join(' ')} ${item.category}`
      );
      return haystack.includes(q);
    });
  }, [faqSearch, faqCategory]);

  const toggleTopic = (id: string) => {
    setExpandedTopics((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const toggleFaq = (id: string) => {
    setOpenFaqIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const scrollToSection = (elementId: string) => {
    const el = document.getElementById(elementId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const jumpToFaqCategory = (category: EngineeringCategory) => {
    setFaqCategory(category);
    setFaqSearch('');
    const firstMatch = CONSTRUCTION_FAQS.find((f) => f.category === category);
    if (firstMatch) {
      setOpenFaqIds((prev) => ({ ...prev, [firstMatch.id]: true }));
    }
    scrollToSection('teknik-sss');
  };

  const telHref = `tel:${companyInfo.phone.replace(/[^+\d]/g, '')}`;
  const cleanWhatsapp = companyInfo.whatsapp.replace(/[^0-9]/g, '');
  const whatsappQuestionHref = `https://wa.me/${cleanWhatsapp}?text=${encodeURIComponent(
    'Merhaba, inşaat teknikleri (iksa, fore kazık, kuyu temel / radye temel) ve bina ön inceleme hakkında bilgi almak istiyorum.'
  )}`;

  return (
    <div className="space-y-14 md:space-y-16 pb-16">
      {/* 1. CORPORATE ENGINEERING HEADER */}
      <section className="bg-[#111315] text-stone-100 border-b border-stone-800">
        <div className="max-w-7xl mx-auto px-4 md:px-8 py-10 md:py-14 space-y-6">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-stone-400 font-medium">
            <span className="text-amber-500">Fatih & İstanbul Şantiye Mühendisliği</span>
            <span aria-hidden="true">·</span>
            <span>TBDY 2018</span>
            <span aria-hidden="true">·</span>
            <span>TS 500 & TS EN 206</span>
            <span aria-hidden="true">·</span>
            <span>4708 Yapı Denetim</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-8 space-y-3">
              <h1 className="text-2xl sm:text-4xl lg:text-[2.65rem] font-bold font-outfit tracking-tight leading-[1.15] text-white max-w-3xl">
                İnşaat Teknikleri: İksa, Fore Kazık, Kuyu Temel ve Radye Temel Rehberi
              </h1>
              <p className="text-sm sm:text-base text-stone-300 leading-relaxed max-w-2xl">
                Binanızı yenilerken mühendislerin ve şantiye ekiplerinin uyguladığı zemin güçlendirme, temel, beton, yalıtım ve ruhsat aşamalarını teknik görsellerle sade biçimde inceleyin.
              </p>
            </div>

            <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-2.5">
              <button
                onClick={() => scrollToSection('teknik-sss')}
                className="min-h-[48px] bg-amber-600 hover:bg-amber-500 text-white font-semibold px-5 py-3 rounded-xl text-sm inline-flex items-center justify-center gap-2 cursor-pointer whitespace-nowrap shrink-0 press-feedback"
              >
                <Search className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Teknik Sorularda Ara ({CONSTRUCTION_FAQS.length})</span>
              </button>
              <button
                onClick={() => scrollToSection('karsilastirma-tablosu')}
                className="min-h-[48px] border border-stone-700 hover:border-amber-500/70 text-stone-200 hover:text-amber-400 font-semibold px-5 py-3 rounded-xl text-sm inline-flex items-center justify-center gap-2 cursor-pointer whitespace-nowrap shrink-0 press-feedback"
              >
                <Layers className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Temel & İksa Karşılaştırması</span>
              </button>
            </div>
          </div>

          {/* Quick Jump Topic Bar */}
          <nav
            aria-label="Konu Başlıklarına Hızlı Erişim"
            className="pt-4 border-t border-stone-800 flex items-center gap-2 overflow-x-auto pb-1"
          >
            {ENGINEERING_TOPICS.map((topic) => (
              <button
                key={topic.id}
                onClick={() => scrollToSection(topic.id)}
                className="px-3.5 min-h-[40px] rounded-lg bg-stone-900 hover:bg-stone-800 border border-stone-800 hover:border-amber-500/60 text-xs font-medium text-stone-200 hover:text-amber-400 whitespace-nowrap shrink-0 cursor-pointer inline-flex items-center gap-2 press-feedback"
              >
                <span className="font-mono text-amber-500 tabular-nums">{topic.index}</span>
                <span>{topic.category}</span>
              </button>
            ))}
            <button
              onClick={() => scrollToSection('kaba-ince-asamalar')}
              className="px-3.5 min-h-[40px] rounded-lg bg-stone-900 hover:bg-stone-800 border border-stone-800 hover:border-amber-500/60 text-xs font-medium text-stone-200 hover:text-amber-400 whitespace-nowrap shrink-0 cursor-pointer inline-flex items-center gap-2 press-feedback"
            >
              <span className="font-mono text-amber-500 tabular-nums">12</span>
              <span>Kaba &amp; İnce Aşamalar</span>
            </button>
            <button
              onClick={() => scrollToSection('malzeme-kiyaslama')}
              className="px-3.5 min-h-[40px] rounded-lg bg-stone-900 hover:bg-stone-800 border border-stone-800 hover:border-amber-500/60 text-xs font-medium text-stone-200 hover:text-amber-400 whitespace-nowrap shrink-0 cursor-pointer whitespace-nowrap press-feedback"
            >
              Duvar, Döşeme &amp; Sıva Kıyaslaması
            </button>
            <button
              onClick={() => scrollToSection('terimler-sozlugu')}
              className="px-3.5 min-h-[40px] rounded-lg bg-stone-900 hover:bg-stone-800 border border-stone-800 hover:border-amber-500/60 text-xs font-medium text-stone-200 hover:text-amber-400 whitespace-nowrap shrink-0 cursor-pointer inline-flex items-center gap-1.5 press-feedback"
            >
              <BookOpen className="w-3.5 h-3.5 text-amber-500 shrink-0" aria-hidden="true" />
              <span>Terimler Sözlüğü ({ENGINEERING_GLOSSARY.length})</span>
            </button>
          </nav>
        </div>
      </section>

      {/* 2. VISUAL TECHNICAL MODULES (5 Core Disciplines) */}
      <section
        className="max-w-7xl mx-auto px-4 md:px-8 space-y-8"
        aria-labelledby="techniques-modules-heading"
      >
        <Reveal duration={600} yOffset={24}>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-stone-200 pb-5">
            <div className="space-y-1.5 max-w-2xl">
              <span className="text-xs font-medium text-teal-800">
                Görselli Saha Mühendisliği Anlatımı
              </span>
              <h2
                id="techniques-modules-heading"
                className="text-2xl md:text-3xl font-bold text-stone-950 font-outfit tracking-tight"
              >
                Zeminden Çatıya 5 Temel İnşaat Aşaması
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-stone-600 max-w-md leading-relaxed">
              Her yöntem parselin zemin etüt raporu ve bitişik nizam koşullarına göre statik ve geoteknik mühendisleri tarafından seçilir.
            </p>
          </div>
        </Reveal>

        <div className="space-y-8">
          {ENGINEERING_TOPICS.map((topic, idx) => {
            const isExpanded = !!expandedTopics[topic.id];
            const hasImageError = !!imgErrors[topic.id];
            const isReversed = idx % 2 === 1;

            return (
              <Reveal
                key={topic.id}
                as="article"
                delay={(idx % 2) * 80}
                duration={600}
                yOffset={26}
              >
                <div
                  id={topic.id}
                  className="scroll-mt-24 bg-white rounded-2xl border border-stone-200 overflow-hidden group"
                >
                  <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
                    {/* Visual Column */}
                    <div
                      className={`lg:col-span-5 relative bg-stone-900 overflow-hidden min-h-[240px] sm:min-h-[280px] ${
                        isReversed ? 'lg:order-2 lg:border-l' : 'lg:border-r'
                      } border-b lg:border-b-0 border-stone-200`}
                    >
                      {!hasImageError ? (
                        <>
                          <img
                            src={topic.image}
                            alt={topic.imageAlt}
                            loading={idx === 0 ? 'eager' : 'lazy'}
                            decoding="async"
                            referrerPolicy="no-referrer"
                            onError={() =>
                              setImgErrors((prev) => ({ ...prev, [topic.id]: true }))
                            }
                            className="w-full h-full object-cover object-center card-image-zoom"
                          />
                          <div
                            aria-hidden="true"
                            className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent pointer-events-none"
                          />
                          <div className="absolute bottom-3.5 left-4 right-4 flex items-center justify-between gap-2 text-xs text-stone-100">
                            <span className="font-mono text-amber-400 font-semibold tabular-nums">
                              {topic.index} · {topic.category}
                            </span>
                            <span className="text-stone-200 truncate">
                              {topic.standards[0]}
                            </span>
                          </div>
                        </>
                      ) : (
                        <div className="w-full h-full min-h-[240px] p-6 flex flex-col justify-center items-center text-center bg-gradient-to-br from-stone-900 to-stone-800 text-stone-200 space-y-2">
                          <HardHat className="w-8 h-8 text-amber-500" aria-hidden="true" />
                          <span className="text-xs font-mono text-amber-400 tabular-nums">
                            {topic.index} · {topic.category}
                          </span>
                          <p className="text-sm font-semibold">{topic.title}</p>
                        </div>
                      )}
                    </div>

                    {/* Editorial Content Column */}
                    <div
                      className={`lg:col-span-7 p-6 md:p-8 flex flex-col justify-between space-y-5 ${
                        isReversed ? 'lg:order-1' : ''
                      }`}
                    >
                      <div className="space-y-3">
                        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-stone-500 font-medium">
                          <span className="font-mono text-amber-700 font-semibold tabular-nums">
                            {topic.index}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span className="text-teal-800 font-semibold">{topic.category}</span>
                          {topic.standards.map((std) => (
                            <React.Fragment key={std}>
                              <span aria-hidden="true">·</span>
                              <span>{std}</span>
                            </React.Fragment>
                          ))}
                        </div>

                        <h3 className="text-xl md:text-2xl font-bold text-stone-950 font-outfit tracking-tight">
                          {topic.title}
                        </h3>

                        <p className="text-xs sm:text-sm font-medium text-stone-700">
                          {topic.subtitle}
                        </p>

                        <p className="text-sm text-stone-600 leading-relaxed">{topic.summary}</p>

                        <div className="pt-1 text-xs sm:text-sm text-stone-700 leading-relaxed">
                          <span className="font-semibold text-stone-950">Ne Zaman Uygulanır? </span>
                          <span>{topic.whenUsed}</span>
                        </div>
                      </div>

                      {/* Expandable Engineering Steps & Critical Checks */}
                      {isExpanded && (
                        <div className="pt-4 border-t border-stone-200 grid grid-cols-1 md:grid-cols-2 gap-5 text-xs sm:text-sm animate-fadeIn">
                          <div className="space-y-2">
                            <h4 className="font-bold text-stone-950 font-outfit">
                              Sahada Uygulama Adımları
                            </h4>
                            <ol className="space-y-1.5 text-stone-600 leading-relaxed">
                              {topic.steps.map((step, sIdx) => (
                                <li key={sIdx} className="flex items-start gap-2">
                                  <span className="font-mono text-amber-700 font-semibold shrink-0 tabular-nums">
                                    {sIdx + 1}.
                                  </span>
                                  <span>{step}</span>
                                </li>
                              ))}
                            </ol>
                          </div>

                          <div className="space-y-2">
                            <h4 className="font-bold text-stone-950 font-outfit">
                              Kritik Kalite ve Güvenlik Kontrolleri
                            </h4>
                            <ul className="space-y-1.5 text-stone-600 leading-relaxed">
                              {topic.criticalChecks.map((check, cIdx) => (
                                <li key={cIdx} className="flex items-start gap-2">
                                  <CheckCircle2
                                    className="w-4 h-4 text-teal-700 shrink-0 mt-0.5"
                                    aria-hidden="true"
                                  />
                                  <span>{check}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      )}

                      {/* Card Action Row */}
                      <div className="pt-3 border-t border-stone-100 flex flex-wrap items-center justify-between gap-3">
                        <button
                          onClick={() => toggleTopic(topic.id)}
                          aria-expanded={isExpanded}
                          className="min-h-[42px] px-4 py-2 rounded-lg bg-stone-100 hover:bg-stone-200 text-stone-900 font-semibold text-xs inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap shrink-0 press-feedback"
                        >
                          <span>
                            {isExpanded
                              ? 'Uygulama Adımlarını Gizle'
                              : 'Uygulama Adımları & Kontrolleri Gör'}
                          </span>
                          {isExpanded ? (
                            <ChevronUp className="w-4 h-4" aria-hidden="true" />
                          ) : (
                            <ChevronDown className="w-4 h-4" aria-hidden="true" />
                          )}
                        </button>

                        <button
                          onClick={() => jumpToFaqCategory(topic.category)}
                          className="min-h-[42px] text-xs font-semibold text-teal-800 hover:text-amber-700 inline-flex items-center gap-1 cursor-pointer whitespace-nowrap shrink-0 press-feedback"
                        >
                          <span>{topic.category} Sorularını İncele</span>
                          <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* 3. CLEAN TECHNICAL CUTAWAY SCHEMATIC (SVG Cross-Section Diagram in Turkish) */}
      <section
        className="max-w-7xl mx-auto px-4 md:px-8"
        aria-labelledby="cutaway-diagram-heading"
      >
        <Reveal duration={620} yOffset={26}>
          <div className="bg-[#111315] text-stone-100 rounded-2xl border border-stone-800 p-6 md:p-8 space-y-6">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-stone-800 pb-4">
              <div className="space-y-1">
                <span className="text-xs font-medium text-amber-500">
                  Şematik Mühendislik Kesiti
                </span>
                <h2
                  id="cutaway-diagram-heading"
                  className="text-xl md:text-2xl font-bold text-white font-outfit tracking-tight"
                >
                  Bitişik Nizam Parselde Kuyu Temel, Bohçalama ve Radye Temel Katmanları
                </h2>
              </div>
              <p className="text-xs text-stone-400 max-w-md">
                Komşu bina güvenliğini sağlayan iksa/kuyu perdesi ile su sızdırmaz bohçalama ve yekpare radye temel ilişkisini inceleyin.
              </p>
            </div>

            <div className="w-full overflow-x-auto">
              <svg
                viewBox="0 0 920 360"
                className="w-full min-w-[640px] h-auto rounded-xl bg-[#181B1F] border border-stone-800"
                role="img"
                aria-label="Bitişik nizam yapıda komşu bina, kuyu temel iksa perdesi, drenaj levhası, bohçalama su yalıtımı, grobeton ve radye jeneral temel katman şeması"
              >
                {/* Soil Background */}
                <rect x="0" y="130" width="920" height="230" fill="#231F1C" />
                <line x1="0" y1="130" x2="920" y2="130" stroke="#57534E" strokeWidth="2" />

                {/* Adjacent Old Building (Left) */}
                <rect
                  x="30"
                  y="30"
                  width="185"
                  height="145"
                  fill="#292524"
                  stroke="#78716C"
                  strokeWidth="2"
                />
                <rect x="52" y="55" width="38" height="42" fill="#44403C" stroke="#78716C" />
                <rect x="115" y="55" width="38" height="42" fill="#44403C" stroke="#78716C" />
                <text x="122" y="122" textAnchor="middle" fill="#E7E5E4" fontSize="13" fontWeight="700">
                  Komşu Bitişik Bina
                </text>
                <text x="122" y="142" textAnchor="middle" fill="#A8A29E" fontSize="11">
                  Mevcut Yüzeysel Temel
                </text>

                {/* Kuyu Temel / Fore Kazık İksa Perdesi */}
                <rect
                  x="220"
                  y="115"
                  width="44"
                  height="220"
                  fill="#44403C"
                  stroke="#D97706"
                  strokeWidth="2.5"
                />
                <line x1="232" y1="125" x2="232" y2="325" stroke="#F59E0B" strokeWidth="2" strokeDasharray="6 4" />
                <line x1="252" y1="125" x2="252" y2="325" stroke="#F59E0B" strokeWidth="2" strokeDasharray="6 4" />

                {/* Drainage & Bohçalama Waterproofing Layer */}
                <rect x="266" y="130" width="10" height="175" fill="#0F766E" />
                <rect x="266" y="295" width="545" height="10" fill="#0F766E" />
                {/* Perforated Drain Pipe */}
                <circle cx="286" cy="285" r="9" fill="#0284C7" stroke="#BAE6FD" strokeWidth="2" />

                {/* Grobeton */}
                <rect x="266" y="305" width="545" height="18" fill="#57534E" />

                {/* Radye Jeneral Temel */}
                <rect
                  x="276"
                  y="245"
                  width="530"
                  height="50"
                  fill="#52525B"
                  stroke="#E7E5E4"
                  strokeWidth="2"
                />
                {/* Rebar lines inside Radye */}
                <line x1="286" y1="257" x2="796" y2="257" stroke="#FBBF24" strokeWidth="2.5" />
                <line x1="286" y1="283" x2="796" y2="283" stroke="#FBBF24" strokeWidth="2.5" />

                {/* New Structural Columns / Shear Walls */}
                <rect x="330" y="50" width="42" height="195" fill="#3F3F46" stroke="#D4D4D8" strokeWidth="2" />
                <rect x="535" y="50" width="56" height="195" fill="#3F3F46" stroke="#D4D4D8" strokeWidth="2" />
                <rect x="740" y="50" width="42" height="195" fill="#3F3F46" stroke="#D4D4D8" strokeWidth="2" />
                {/* Slab */}
                <rect x="315" y="110" width="490" height="18" fill="#52525B" stroke="#D4D4D8" strokeWidth="1.5" />

                {/* Callout Labels */}
                <g fontSize="12" fontWeight="600">
                  {/* Kuyu Temel Callout */}
                  <line x1="242" y1="185" x2="292" y2="162" stroke="#F59E0B" strokeWidth="1.5" />
                  <text x="298" y="158" fill="#FBBF24">
                    1. Kuyu Temel / Fore Kazık İksa
                  </text>
                  <text x="298" y="174" fill="#D6D3D1" fontSize="10.5" fontWeight="400">
                    Komşu parsel yükünü güvenle tutar
                  </text>

                  {/* Bohçalama Callout */}
                  <line x1="286" y1="285" x2="365" y2="212" stroke="#2DD4BF" strokeWidth="1.5" />
                  <text x="372" y="206" fill="#2DD4BF">
                    2. Bohçalama Su Yalıtımı + Drenaj
                  </text>
                  <text x="372" y="222" fill="#D6D3D1" fontSize="10.5" fontWeight="400">
                    Çift kat membran, drenaj levhası ve borusu
                  </text>

                  {/* Radye Temel Label */}
                  <text x="540" y="274" textAnchor="middle" fill="#FFFFFF" fontSize="12.5" fontWeight="700">
                    3. Yekpare Radye Jeneral Temel (Çift Hasır B420C Demir + C30/C35+ Beton)
                  </text>

                  {/* Grobeton Label */}
                  <text x="540" y="318" textAnchor="middle" fill="#E7E5E4" fontSize="10.5">
                    4. Tesviye Grobetonu &amp; Sıkıştırılmış Doğal Zemin
                  </text>

                  {/* Columns Label */}
                  <text x="563" y="88" textAnchor="middle" fill="#FFFFFF" fontSize="12" fontWeight="700">
                    5. Perde &amp; Kolon Taşıyıcı Çekirdek
                  </text>
                </g>
              </svg>
            </div>
          </div>
        </Reveal>
      </section>

      {/* 4. TECHNICAL COMPARISON MATRIX TABLE */}
      <section
        id="karsilastirma-tablosu"
        className="scroll-mt-24 max-w-7xl mx-auto px-4 md:px-8 space-y-6"
        aria-labelledby="comparison-heading"
      >
        <Reveal duration={600} yOffset={24}>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-stone-200 pb-4">
            <div className="space-y-1.5 max-w-2xl">
              <span className="text-xs font-medium text-teal-800">
                Mühendislik Kıyaslama Matrisi
              </span>
              <h2
                id="comparison-heading"
                className="text-2xl md:text-3xl font-bold text-stone-950 font-outfit tracking-tight"
              >
                İksa, Fore Kazık, Kuyu Temel ve Radye Temel Karşılaştırması
              </h2>
            </div>

            {/* Interactive Segmented Filter */}
            <div
              role="group"
              aria-label="Karşılaştırma Yöntem Filtresi"
              className="inline-flex items-center gap-1 p-1 bg-stone-200/80 rounded-xl self-start md:self-auto"
            >
              {(['Tümü', 'İksa & Zemin', 'Temel Sistemleri'] as const).map((tab) => (
                <button
                  key={tab}
                  onClick={() => setComparisonFilter(tab)}
                  className={`px-3.5 min-h-[38px] rounded-lg text-xs font-semibold cursor-pointer whitespace-nowrap shrink-0 press-feedback ${
                    comparisonFilter === tab
                      ? 'bg-white text-stone-950 shadow-xs'
                      : 'text-stone-600 hover:text-stone-950'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>
        </Reveal>

        {/* Desktop Table */}
        <Reveal duration={620} yOffset={24} className="hidden md:block">
          <div className="bg-white rounded-2xl border border-stone-200 overflow-hidden">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-[#111315] text-stone-100 text-xs font-semibold">
                  <th className="py-4 px-5">Uygulama Yöntemi</th>
                  <th className="py-4 px-5">Uygun Zemin & Parsel</th>
                  <th className="py-4 px-5">Bitişik Nizam Güvenliği</th>
                  <th className="py-4 px-5">Tipik Kesit / Derinlik</th>
                  <th className="py-4 px-5">Süre & Maliyet Etkisi</th>
                  <th className="py-4 px-5">Başlıca Mühendislik Avantajı</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-200 text-xs sm:text-sm text-stone-700">
                {filteredComparisonRows.map((row) => (
                  <tr key={row.id} className="hover:bg-stone-50/90 transition-colors align-top">
                    <td className="py-4 px-5 font-bold text-stone-950 font-outfit">
                      <div>{row.method}</div>
                      <div className="text-xs font-normal text-teal-800 mt-0.5">{row.group}</div>
                    </td>
                    <td className="py-4 px-5 leading-relaxed">{row.suitableGround}</td>
                    <td className="py-4 px-5 leading-relaxed">{row.adjacentSafety}</td>
                    <td className="py-4 px-5 font-mono text-xs tabular-nums text-stone-800">
                      {row.typicalDepth}
                    </td>
                    <td className="py-4 px-5 leading-relaxed">{row.timeCostEffect}</td>
                    <td className="py-4 px-5 leading-relaxed text-stone-800">
                      {row.primaryAdvantage}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Reveal>

        {/* Mobile Stacked Cards (<768px — zero horizontal overflow on 390px) */}
        <div className="md:hidden space-y-4">
          {filteredComparisonRows.map((row) => (
            <div
              key={row.id}
              className="bg-white rounded-2xl border border-stone-200 p-5 space-y-3 text-xs"
            >
              <div className="border-b border-stone-100 pb-2.5">
                <div className="text-teal-800 font-semibold">{row.group}</div>
                <h3 className="text-base font-bold text-stone-950 font-outfit mt-0.5">
                  {row.method}
                </h3>
              </div>
              <dl className="space-y-2 text-stone-700">
                <div>
                  <dt className="font-semibold text-stone-900">Uygun Zemin & Parsel:</dt>
                  <dd className="leading-relaxed">{row.suitableGround}</dd>
                </div>
                <div>
                  <dt className="font-semibold text-stone-900">Bitişik Nizam Güvenliği:</dt>
                  <dd className="leading-relaxed">{row.adjacentSafety}</dd>
                </div>
                <div>
                  <dt className="font-semibold text-stone-900">Tipik Kesit / Derinlik:</dt>
                  <dd className="font-mono tabular-nums text-stone-800">{row.typicalDepth}</dd>
                </div>
                <div>
                  <dt className="font-semibold text-stone-900">Süre & Maliyet Etkisi:</dt>
                  <dd className="leading-relaxed">{row.timeCostEffect}</dd>
                </div>
                <div>
                  <dt className="font-semibold text-stone-900">Avantajı:</dt>
                  <dd className="leading-relaxed">{row.primaryAdvantage}</dd>
                </div>
              </dl>
            </div>
          ))}
        </div>
      </section>

      {/* 5. SEARCHABLE & CATEGORIZED TECHNICAL FAQ */}
      <section
        id="teknik-sss"
        className="scroll-mt-24 max-w-7xl mx-auto px-4 md:px-8 space-y-6"
        aria-labelledby="tech-faq-heading"
      >
        <Reveal duration={600} yOffset={24}>
          <div className="bg-white rounded-2xl border border-stone-200 p-6 md:p-8 space-y-6">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 border-b border-stone-200 pb-5">
              <div className="space-y-1.5 max-w-2xl">
                <span className="text-xs font-medium text-teal-800">
                  Müşterilerin En Çok Merak Ettiği Teknik Sorular
                </span>
                <h2
                  id="tech-faq-heading"
                  className="text-2xl md:text-3xl font-bold text-stone-950 font-outfit tracking-tight"
                >
                  İnşaat ve Şantiye Süreçleri Sıkça Sorulan Sorular
                </h2>
              </div>

              {/* Search Input */}
              <div className="w-full lg:w-96 relative">
                <label htmlFor="faq-search-input" className="sr-only">
                  Teknik sorularda ara
                </label>
                <Search
                  className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  id="faq-search-input"
                  type="search"
                  value={faqSearch}
                  onChange={(e) => setFaqSearch(e.target.value)}
                  placeholder="Ara: iksa, fore kazık, kuyu temel, bohçalama..."
                  className="w-full min-h-[46px] pl-10 pr-10 py-2.5 text-sm bg-stone-50 border border-stone-300 rounded-xl text-stone-900 placeholder:text-stone-400 focus:outline-none focus:border-amber-600 focus:ring-2 focus:ring-amber-500/20"
                />
                {faqSearch && (
                  <button
                    type="button"
                    onClick={() => setFaqSearch('')}
                    aria-label="Aramayı temizle"
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 w-7 h-7 rounded-md hover:bg-stone-200 flex items-center justify-center text-stone-500 cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>

            {/* Category Tabs + Result Counter */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div
                role="tablist"
                aria-label="SSS Kategori Filtresi"
                className="flex items-center gap-1.5 overflow-x-auto pb-1"
              >
                {FAQ_CATEGORIES.map((cat) => (
                  <button
                    key={cat}
                    role="tab"
                    aria-selected={faqCategory === cat}
                    onClick={() => setFaqCategory(cat)}
                    className={`px-3.5 min-h-[40px] rounded-lg text-xs font-semibold cursor-pointer whitespace-nowrap shrink-0 press-feedback ${
                      faqCategory === cat
                        ? 'bg-[#111315] text-white'
                        : 'bg-stone-100 text-stone-700 hover:bg-stone-200 hover:text-stone-950'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              <div className="text-xs text-stone-500 font-medium tabular-nums shrink-0">
                Gösterilen: {filteredFaqs.length} / {CONSTRUCTION_FAQS.length} soru
              </div>
            </div>

            {/* Accordion List or Empty State */}
            {filteredFaqs.length > 0 ? (
              <div className="divide-y divide-stone-200 border-t border-stone-200">
                {filteredFaqs.map((faq, index) => {
                  const isOpen = !!openFaqIds[faq.id];
                  const numLabel = String(index + 1).padStart(2, '0');

                  return (
                    <div key={faq.id} className="py-1">
                      <button
                        type="button"
                        onClick={() => toggleFaq(faq.id)}
                        aria-expanded={isOpen}
                        className="w-full py-4 text-left flex items-start justify-between gap-4 cursor-pointer group focus-visible:outline-2 focus-visible:outline-amber-600 rounded-lg"
                      >
                        <div className="space-y-1">
                          <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-stone-500">
                            <span className="font-mono text-amber-700 font-semibold tabular-nums">
                              {numLabel}
                            </span>
                            <span aria-hidden="true">·</span>
                            <span className="text-teal-800 font-medium">{faq.category}</span>
                            {faq.standardRef && (
                              <>
                                <span aria-hidden="true">·</span>
                                <span>{faq.standardRef}</span>
                              </>
                            )}
                          </div>
                          <h3 className="text-base sm:text-lg font-bold text-stone-950 font-outfit group-hover:text-amber-700 transition-colors">
                            <HighlightMatch text={faq.question} query={faqSearch} />
                          </h3>
                        </div>

                        <span className="w-9 h-9 rounded-lg bg-stone-100 group-hover:bg-stone-200 flex items-center justify-center text-stone-700 shrink-0 mt-1">
                          {isOpen ? (
                            <ChevronUp className="w-4 h-4" aria-hidden="true" />
                          ) : (
                            <ChevronDown className="w-4 h-4" aria-hidden="true" />
                          )}
                        </span>
                      </button>

                      {isOpen && (
                        <div className="pb-5 pr-2 sm:pr-12 space-y-3 animate-fadeIn">
                          <p className="text-sm text-stone-700 leading-relaxed">
                            <HighlightMatch text={faq.answer} query={faqSearch} />
                          </p>
                          {faq.highlights.length > 0 && (
                            <ul className="space-y-1.5 pt-1">
                              {faq.highlights.map((pt, pIdx) => (
                                <li
                                  key={pIdx}
                                  className="flex items-start gap-2 text-xs sm:text-sm text-stone-700"
                                >
                                  <CheckCircle2
                                    className="w-4 h-4 text-teal-700 shrink-0 mt-0.5"
                                    aria-hidden="true"
                                  />
                                  <span>{pt}</span>
                                </li>
                              ))}
                            </ul>
                          )}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="py-10 text-center space-y-4 border-t border-stone-200">
                <p className="text-sm text-stone-600">
                  “<span className="font-semibold text-stone-950">{faqSearch}</span>” aramanızla eşleşen teknik soru bulunamadı.
                </p>
                <div className="flex flex-wrap items-center justify-center gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      setFaqSearch('');
                      setFaqCategory('Tümü');
                    }}
                    className="min-h-[44px] px-5 py-2.5 rounded-xl bg-stone-900 text-white text-xs font-semibold cursor-pointer press-feedback"
                  >
                    Tüm Soruları Göster
                  </button>
                  <a
                    href={whatsappQuestionHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-[44px] px-5 py-2.5 rounded-xl border border-teal-700 text-teal-800 hover:bg-teal-50 text-xs font-semibold inline-flex items-center gap-2 press-feedback"
                  >
                    <MessageCircle className="w-4 h-4" aria-hidden="true" />
                    <span>Soruyu Mühendisimize Sorun</span>
                  </a>
                </div>
              </div>
            )}
          </div>
        </Reveal>
      </section>

      {/* 6. 12-STEP CHRONOLOGICAL GUIDE: ZEMİN -> KABA -> TESİSAT -> İNCE -> İSKAN */}
      <section
        id="kaba-ince-asamalar"
        className="scroll-mt-24 max-w-7xl mx-auto px-4 md:px-8 space-y-6"
        aria-labelledby="phases-heading"
      >
        <Reveal duration={600} yOffset={24}>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 border-b border-stone-200 pb-4">
            <div className="space-y-1.5 max-w-2xl">
              <span className="text-xs font-medium text-teal-800">
                Kazıdan Anahtar Teslimine Şantiye Sırası
              </span>
              <h2
                id="phases-heading"
                className="text-2xl md:text-3xl font-bold text-stone-950 font-outfit tracking-tight"
              >
                Kaba ve İnce İnşaatın 12 Temel Aşaması
              </h2>
            </div>

            <div
              role="tablist"
              aria-label="İnşaat Aşamaları Faz Filtresi"
              className="flex items-center gap-1.5 overflow-x-auto pb-1"
            >
              {PHASE_GROUPS.map((group) => (
                <button
                  key={group}
                  role="tab"
                  aria-selected={phaseFilter === group}
                  onClick={() => setPhaseFilter(group)}
                  className={`px-3.5 min-h-[38px] rounded-lg text-xs font-semibold cursor-pointer whitespace-nowrap shrink-0 press-feedback ${
                    phaseFilter === group
                      ? 'bg-[#111315] text-white'
                      : 'bg-stone-100 text-stone-700 hover:bg-stone-200 hover:text-stone-950'
                  }`}
                >
                  {group}
                </button>
              ))}
            </div>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredPhases.map((phase, idx) => (
            <Reveal key={phase.step} delay={(idx % 3) * 70} duration={560} yOffset={22}>
              <article className="h-full bg-white rounded-2xl border border-stone-200 p-5 md:p-6 flex flex-col justify-between space-y-4">
                <div className="space-y-2.5">
                  <div className="flex items-center gap-2 text-xs text-stone-500 font-medium">
                    <span className="font-mono text-amber-700 font-bold tabular-nums">
                      {phase.step}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="text-teal-800 font-semibold">{phase.phaseGroup}</span>
                  </div>
                  <h3 className="text-base md:text-lg font-bold text-stone-950 font-outfit">
                    {phase.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
                    {phase.summary}
                  </p>
                </div>

                <div className="pt-3 border-t border-stone-100 text-xs text-stone-700 leading-relaxed">
                  <span className="font-semibold text-stone-950">Kontrol Noktası: </span>
                  <span>{phase.controlPoint}</span>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* 7. KABA & İNCE İNŞAAT MALZEME / SİSTEM KIYASLAMA REHBERİ */}
      <section
        id="malzeme-kiyaslama"
        className="scroll-mt-24 max-w-7xl mx-auto px-4 md:px-8 space-y-6"
        aria-labelledby="material-comparison-heading"
      >
        <Reveal duration={600} yOffset={24}>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 border-b border-stone-200 pb-4">
            <div className="space-y-1.5 max-w-2xl">
              <span className="text-xs font-medium text-teal-800">
                Kaba &amp; İnce Yapı Malzeme Seçimi
              </span>
              <h2
                id="material-comparison-heading"
                className="text-2xl md:text-3xl font-bold text-stone-950 font-outfit tracking-tight"
              >
                Duvar, Döşeme, Sıva ve Şap Sistemleri Kıyaslaması
              </h2>
            </div>

            <div
              role="tablist"
              aria-label="Malzeme Kıyaslama Sekmeleri"
              className="inline-flex flex-wrap items-center gap-1 p-1 bg-stone-200/80 rounded-xl self-start lg:self-auto"
            >
              {MATERIAL_TABS.map((tab) => (
                <button
                  key={tab}
                  role="tab"
                  aria-selected={materialTab === tab}
                  onClick={() => setMaterialTab(tab)}
                  className={`px-3.5 min-h-[38px] rounded-lg text-xs font-semibold cursor-pointer whitespace-nowrap shrink-0 press-feedback ${
                    materialTab === tab
                      ? 'bg-white text-stone-950 shadow-xs'
                      : 'text-stone-600 hover:text-stone-950'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>
        </Reveal>

        {/* Desktop Table */}
        <Reveal duration={600} yOffset={22} className="hidden md:block">
          <div className="bg-white rounded-2xl border border-stone-200 overflow-hidden">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-[#111315] text-stone-100 text-xs font-semibold">
                  <th className="py-4 px-5">Malzeme / Sistem</th>
                  <th className="py-4 px-5">Isı, Ses &amp; Nem Performansı</th>
                  <th className="py-4 px-5">Yapısal Ağırlık &amp; Deprem Etkisi</th>
                  <th className="py-4 px-5">Şantiye Uygulama Notu</th>
                  <th className="py-4 px-5">En Uygun Kullanım Alanı</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-200 text-xs sm:text-sm text-stone-700">
                {filteredMaterials.map((item) => (
                  <tr key={item.id} className="hover:bg-stone-50/90 transition-colors align-top">
                    <td className="py-4 px-5 font-bold text-stone-950 font-outfit">
                      {item.name}
                    </td>
                    <td className="py-4 px-5 leading-relaxed">{item.thermalAcoustic}</td>
                    <td className="py-4 px-5 leading-relaxed tabular-nums">
                      {item.structuralLoad}
                    </td>
                    <td className="py-4 px-5 leading-relaxed">{item.applicationNote}</td>
                    <td className="py-4 px-5 leading-relaxed text-stone-800">{item.bestUse}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Reveal>

        {/* Mobile Stacked Cards */}
        <div className="md:hidden space-y-4">
          {filteredMaterials.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-2xl border border-stone-200 p-5 space-y-2.5 text-xs"
            >
              <h3 className="text-base font-bold text-stone-950 font-outfit border-b border-stone-100 pb-2">
                {item.name}
              </h3>
              <dl className="space-y-2 text-stone-700">
                <div>
                  <dt className="font-semibold text-stone-900">Isı, Ses &amp; Nem:</dt>
                  <dd className="leading-relaxed">{item.thermalAcoustic}</dd>
                </div>
                <div>
                  <dt className="font-semibold text-stone-900">Yapısal Yük / Davranış:</dt>
                  <dd className="leading-relaxed tabular-nums">{item.structuralLoad}</dd>
                </div>
                <div>
                  <dt className="font-semibold text-stone-900">Uygulama Notu:</dt>
                  <dd className="leading-relaxed">{item.applicationNote}</dd>
                </div>
                <div>
                  <dt className="font-semibold text-stone-900">Kullanım Alanı:</dt>
                  <dd className="leading-relaxed">{item.bestUse}</dd>
                </div>
              </dl>
            </div>
          ))}
        </div>
      </section>

      {/* 8. A'DAN Z'YE ARANABİLİR İNŞAAT & MÜHENDİSLİK TERİMLERİ SÖZLÜĞÜ */}
      <section
        id="terimler-sozlugu"
        className="scroll-mt-24 max-w-7xl mx-auto px-4 md:px-8 space-y-6"
        aria-labelledby="glossary-heading"
      >
        <Reveal duration={600} yOffset={24}>
          <div className="bg-white rounded-2xl border border-stone-200 p-6 md:p-8 space-y-6">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 border-b border-stone-200 pb-5">
              <div className="space-y-1.5 max-w-2xl">
                <span className="text-xs font-medium text-teal-800">
                  Şantiye &amp; Mühendislik Sözlüğü
                </span>
                <h2
                  id="glossary-heading"
                  className="text-2xl md:text-3xl font-bold text-stone-950 font-outfit tracking-tight"
                >
                  A&apos;dan Z&apos;ye İnşaat Terimleri Rehberi
                </h2>
              </div>

              <div className="w-full lg:w-88 relative">
                <label htmlFor="glossary-search-input" className="sr-only">
                  İnşaat terimi ara
                </label>
                <Search
                  className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  id="glossary-search-input"
                  type="search"
                  value={glossarySearch}
                  onChange={(e) => setGlossarySearch(e.target.value)}
                  placeholder="Terim ara: grobeton, paspayı, etriye, mastar..."
                  className="w-full min-h-[46px] pl-10 pr-10 py-2.5 text-sm bg-stone-50 border border-stone-300 rounded-xl text-stone-900 placeholder:text-stone-400 focus:outline-none focus:border-amber-600 focus:ring-2 focus:ring-amber-500/20"
                />
                {glossarySearch && (
                  <button
                    type="button"
                    onClick={() => setGlossarySearch('')}
                    aria-label="Terim aramasını temizle"
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 w-7 h-7 rounded-md hover:bg-stone-200 flex items-center justify-center text-stone-500 cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div
                role="tablist"
                aria-label="Sözlük Kategori Filtresi"
                className="flex items-center gap-1.5 overflow-x-auto pb-1"
              >
                {GLOSSARY_CATEGORIES.map((cat) => (
                  <button
                    key={cat}
                    role="tab"
                    aria-selected={glossaryCategory === cat}
                    onClick={() => setGlossaryCategory(cat)}
                    className={`px-3.5 min-h-[38px] rounded-lg text-xs font-semibold cursor-pointer whitespace-nowrap shrink-0 press-feedback ${
                      glossaryCategory === cat
                        ? 'bg-[#111315] text-white'
                        : 'bg-stone-100 text-stone-700 hover:bg-stone-200 hover:text-stone-950'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              <span className="text-xs text-stone-500 font-medium tabular-nums shrink-0">
                Listelenen: {filteredGlossary.length} / {ENGINEERING_GLOSSARY.length} terim
              </span>
            </div>

            {filteredGlossary.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 pt-1">
                {filteredGlossary.map((item) => (
                  <article
                    key={item.id}
                    className="rounded-xl border border-stone-200 bg-[#FAF9F6] p-4 sm:p-5 flex flex-col justify-between space-y-2.5"
                  >
                    <div className="space-y-1.5">
                      <span className="text-[11px] font-medium text-teal-800">
                        {item.category}
                      </span>
                      <h3 className="text-base font-bold text-stone-950 font-outfit">
                        <HighlightMatch text={item.term} query={glossarySearch} />
                      </h3>
                      <p className="text-xs text-stone-700 leading-relaxed">
                        <HighlightMatch text={item.definition} query={glossarySearch} />
                      </p>
                    </div>
                    <p className="pt-2 border-t border-stone-200/80 text-[11px] text-stone-600 leading-relaxed">
                      <span className="font-semibold text-stone-900">Neden Önemli? </span>
                      <span>{item.siteImportance}</span>
                    </p>
                  </article>
                ))}
              </div>
            ) : (
              <div className="py-8 text-center space-y-3 border-t border-stone-200">
                <p className="text-sm text-stone-600">
                  “<span className="font-semibold text-stone-950">{glossarySearch}</span>” ile eşleşen terim bulunamadı.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setGlossarySearch('');
                    setGlossaryCategory('Tümü');
                  }}
                  className="min-h-[42px] px-5 py-2 rounded-xl bg-stone-900 text-white text-xs font-semibold cursor-pointer press-feedback"
                >
                  Tüm Terimleri Göster
                </button>
              </div>
            )}
          </div>
        </Reveal>
      </section>

      {/* 9. ENGINEER SITE INSPECTION CTA */}
      <Reveal as="section" duration={620} yOffset={26} className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="bg-[#111315] text-stone-100 rounded-2xl p-7 md:p-10 border border-stone-800 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-2 text-xs font-medium text-amber-500">
              <ShieldCheck className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Ücretsiz Zemin & Bitişik Nizam Ön İncelemesi</span>
            </div>
            <h2 className="text-2xl md:text-3xl font-bold font-outfit text-white tracking-tight">
              Arsanız İçin Kuyu Temel mi Fore Kazık mı Gerekiyor?
            </h2>
            <p className="text-sm text-stone-300 leading-relaxed">
              İnşaat mühendislerimiz parselinizin sokak genişliğini, bitişik bina temellerini ve imar durumunu yerinde inceleyerek en güvenli ve ekonomik temel çözümünü raporlasın.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3 w-full lg:w-auto shrink-0">
            <button
              onClick={() => {
                setActiveTab('contact');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="min-h-[48px] bg-amber-600 hover:bg-amber-500 text-white font-semibold px-6 py-3 rounded-xl text-sm inline-flex items-center justify-center gap-2 cursor-pointer whitespace-nowrap shrink-0 press-feedback"
            >
              <span>Ücretsiz Yerinde İnceleme Talep Et</span>
              <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            </button>

            <a
              href={whatsappQuestionHref}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[48px] border border-stone-700 hover:border-amber-500 text-stone-100 hover:text-amber-400 font-semibold px-5 py-3 rounded-xl text-sm inline-flex items-center justify-center gap-2 whitespace-nowrap shrink-0 press-feedback"
            >
              <MessageCircle className="w-4 h-4 text-emerald-400 shrink-0" aria-hidden="true" />
              <span>WhatsApp Teknik Destek</span>
            </a>

            <a
              href={telHref}
              className="min-h-[48px] px-3 text-sm font-semibold text-amber-400 hover:text-amber-300 inline-flex items-center justify-center gap-2 whitespace-nowrap shrink-0 tabular-nums press-feedback"
            >
              <PhoneCall className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{companyInfo.phone}</span>
            </a>
          </div>
        </div>
      </Reveal>
    </div>
  );
};
