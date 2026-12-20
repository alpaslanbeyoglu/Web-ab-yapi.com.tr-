import React, { useState, useRef } from 'react';
import { Project, IstanbulConstructionStats, CompanyInfo } from '../types';
import { KentselDonusumCalculator } from '../components/KentselDonusumCalculator';
import { Architectural3DViewer, CameraPreset } from '../components/Architectural3DViewer';
import { Reveal, CountUpNumber } from '../components/ScrollReveal';
import { useHeroParallax } from '../hooks/useScrollMotion';
import { useLanguage } from '../context/LanguageContext';
import heroFatihProjectPhoto from '../assets/images/hero_fatih_architecture_1796823823481.jpg';
import engineeringMaterialPhoto from '../assets/images/engineering_material_studio_1796823824128.jpg';
import {
  MapPin,
  ArrowRight,
  ArrowUpRight,
  Layers,
  ShieldCheck,
  Compass,
  PhoneCall,
} from 'lucide-react';

// Hero proje fotoğrafını değiştirmek için yalnızca bu değişkeni güncelleyin:
const HERO_PROJECT_IMAGE: string = heroFatihProjectPhoto;

interface HomeProps {
  stats: IstanbulConstructionStats;
  projects: Project[];
  companyInfo: CompanyInfo;
  setActiveTab: (tab: string) => void;
  onSelectProject: (project: Project) => void;
}

export const Home: React.FC<HomeProps> = ({
  stats,
  projects,
  companyInfo,
  setActiveTab,
  onSelectProject,
}) => {
  const featuredProjects = projects.slice(0, 3);
  const { t, language } = useLanguage();
  const [materialImgError, setMaterialImgError] = useState(false);

  // Refs for GPU-composited hero parallax (transform & opacity only)
  const heroSectionRef = useRef<HTMLElement | null>(null);
  const heroImageRef = useRef<HTMLImageElement | null>(null);
  const heroContentRef = useRef<HTMLDivElement | null>(null);
  useHeroParallax(heroSectionRef, heroImageRef, heroContentRef);

  const telHref = `tel:${companyInfo.phone.replace(/[^+\d]/g, '')}`;

  // 3D Architectural Viewer linked focus state
  const [activeLayerFocus, setActiveLayerFocus] = useState<'foundation' | 'core' | 'facade'>('facade');
  const [viewerPreset, setViewerPreset] = useState<CameraPreset>('facade');
  const [viewerExploded, setViewerExploded] = useState<boolean>(false);
  const [viewerXray, setViewerXray] = useState<boolean>(false);

  const handleSelectStructuralLayer = (layer: 'foundation' | 'core' | 'facade') => {
    setActiveLayerFocus(layer);
    if (layer === 'foundation') {
      setViewerPreset('foundation');
      setViewerExploded(true);
      setViewerXray(false);
    } else if (layer === 'core') {
      setViewerPreset('facade');
      setViewerExploded(true);
      setViewerXray(true);
    } else {
      setViewerPreset('facade');
      setViewerExploded(false);
      setViewerXray(false);
    }
  };

  return (
    <div className="space-y-16 md:space-y-20 pb-16">
      {/* 1. MOBILE-FIRST ARCHITECTURAL SPLIT HERO WITH SUBTLE GPU PARALLAX */}
      <section
        ref={heroSectionRef}
        className="bg-[#1A1C1E] text-stone-100 border-b border-stone-800 overflow-x-clip"
      >
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch gap-6 lg:gap-0">
            {/* Left Editorial Proposition (drifts gently upward & fades on scroll) */}
            <div
              ref={heroContentRef}
              className="lg:col-span-6 pt-7 pb-2 sm:py-12 lg:py-16 lg:pr-12 flex flex-col justify-center space-y-4 sm:space-y-5"
            >
              <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-stone-400 font-medium">
                <span>
                  {language === 'tr' ? 'Fatih, İstanbul' : language === 'ar' ? 'الفاتح، إسطنبول' : 'Fatih, Istanbul'}
                </span>
                <span aria-hidden="true">·</span>
                <span>
                  {language === 'tr' ? '6306 Sayılı Kanun' : language === 'ar' ? 'القانون رقم 6306' : 'Law No. 6306'}
                </span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">
                  {language === 'tr' ? (
                    <CountUpNumber target={65} suffix="+ Yıllık Tecrübe (1960)" duration={1500} />
                  ) : language === 'ar' ? (
                    <CountUpNumber target={65} prefix="+" suffix=" عاماً من الخبرة (1960)" duration={1500} />
                  ) : (
                    <CountUpNumber target={65} suffix="+ Years Heritage (Since 1960)" duration={1500} />
                  )}
                </span>
              </div>

              <h1 className="text-[1.75rem] sm:text-4xl lg:text-[2.75rem] font-bold font-outfit tracking-tight leading-[1.15] text-white max-w-xl">
                {t('hero.title')}
              </h1>

              {/* Max 2-line concise description + 1-line local highlight */}
              <div className="space-y-2 max-w-lg">
                <p className="text-sm sm:text-base text-stone-300 leading-snug line-clamp-2">
                  {t('hero.desc')}
                </p>
                <p className="text-sm font-semibold text-amber-400 leading-snug">
                  {t('hero.highlight')}
                </p>
              </div>

              {/* Mobile-first Touch-Friendly CTA Buttons (min 48px height, tactile scale 0.97) */}
              <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 pt-1">
                <button
                  onClick={() => {
                    setActiveTab('projects');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="w-full sm:w-auto min-h-[48px] bg-amber-600 hover:bg-amber-500 active:bg-amber-700 text-white font-semibold px-6 py-3 rounded-xl inline-flex items-center justify-center gap-2 text-sm cursor-pointer whitespace-nowrap shrink-0 press-feedback"
                >
                  <span>{t('hero.btnProjects')}</span>
                  <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </button>

                <button
                  onClick={() => {
                    setActiveTab('contact');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="w-full sm:w-auto min-h-[48px] border-2 border-amber-500 text-amber-400 hover:bg-amber-500/15 hover:text-amber-300 active:bg-amber-500/25 font-semibold px-6 py-3 rounded-xl inline-flex items-center justify-center gap-2 text-sm cursor-pointer whitespace-nowrap shrink-0 press-feedback"
                >
                  <span>
                    {language === 'tr'
                      ? 'Ücretsiz Bina Ön İnceleme'
                      : language === 'ar'
                      ? 'فحص مبدئي مجاني للمبنى'
                      : 'Free Building Inspection'}
                  </span>
                  <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </button>
              </div>

              {/* Direct Call Strip inside Hero for 1-Tap Mobile Calling */}
              <div className="pt-1">
                <a
                  href={telHref}
                  className="inline-flex items-center gap-2.5 min-h-[48px] px-1 text-sm font-medium text-stone-300 hover:text-amber-400 press-feedback"
                >
                  <span className="w-9 h-9 rounded-lg bg-stone-800/90 border border-stone-700 flex items-center justify-center text-amber-400 shrink-0">
                    <PhoneCall className="w-4 h-4" aria-hidden="true" />
                  </span>
                  <span className="flex flex-wrap items-center gap-x-2">
                    <span className="font-semibold text-white">{t('nav.callNow')}:</span>
                    <span className="tabular-nums text-amber-400 font-semibold">{companyInfo.phone}</span>
                  </span>
                </a>
              </div>
            </div>

            {/* Right / Below-Headline Real Project Photo with Parallax & Scale 1.0 -> 1.08 */}
            <div className="lg:col-span-6 pb-6 lg:pb-0">
              <div className="relative w-full aspect-[16/10] sm:aspect-[16/9] lg:aspect-auto lg:h-full lg:min-h-[430px] rounded-2xl lg:rounded-none overflow-hidden border border-stone-800 lg:border-y-0 lg:border-r-0 lg:border-l bg-stone-900">
                <img
                  ref={heroImageRef}
                  src={HERO_PROJECT_IMAGE}
                  alt="AB Yapı Fatih Kentsel Dönüşüm Modern Mimari Yapısı"
                  loading="eager"
                  decoding="async"
                  fetchPriority="high"
                  className="w-full h-full object-cover object-center origin-center"
                />
                {/* Soft dark gradient overlay for crisp text readability */}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#1A1C1E]/90 via-[#1A1C1E]/35 to-[#1A1C1E]/15 pointer-events-none"
                />
                <div className="absolute bottom-3.5 left-4 right-4 flex flex-wrap items-center justify-between gap-2 text-xs text-stone-100">
                  <span className="font-medium drop-shadow-xs">
                    {language === 'tr'
                      ? 'Fatih Suriçi · Depreme Dayanıklı Konut Mimarisi'
                      : language === 'ar'
                      ? 'الفاتح التاريخي · عمارة سكنية مقاومة للزلازل'
                      : 'Historic Fatih · Earthquake-Resistant Residential Architecture'}
                  </span>
                  <button
                    onClick={() => {
                      setActiveTab('map');
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="inline-flex items-center gap-1.5 text-amber-400 hover:text-amber-300 font-semibold cursor-pointer min-h-[36px] px-2 -mr-2 rounded-lg press-feedback"
                  >
                    <MapPin className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>{t('hero.btnMap')}</span>
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* 4-Column Architectural Proof Strip with Count-Up Animations (~1.5s ease-out) */}
          <div className="border-t border-stone-800 grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-stone-800">
            <div className="py-4 sm:py-5 pr-3 lg:pr-6">
              <div className="text-base sm:text-lg md:text-xl font-bold text-white font-outfit tabular-nums">
                <CountUpNumber target={1875000} prefix="₺" duration={1500} />
              </div>
              <p className="text-xs text-stone-400 mt-1">
                {t('stats.halfUs')}
              </p>
            </div>

            <div className="py-4 sm:py-5 pl-3 sm:px-4 lg:px-6">
              <div className="text-base sm:text-lg md:text-xl font-bold text-white font-outfit tabular-nums leading-snug">
                {language === 'tr' ? (
                  <CountUpNumber target={120} suffix="+ Konut ve İş Yeri" duration={1500} />
                ) : language === 'ar' ? (
                  <CountUpNumber target={120} prefix="+" suffix=" وحدة سكنية وتجارية" duration={1500} />
                ) : (
                  <CountUpNumber target={120} suffix="+ Residences & Shops" duration={1500} />
                )}
              </div>
              <p className="text-xs text-stone-400 mt-1">
                {t('stats.totalProjects')}
              </p>
            </div>

            <div className="py-4 sm:py-5 pr-3 lg:px-6">
              <div className="text-base sm:text-lg md:text-xl font-bold text-white font-outfit tabular-nums">
                {language === 'tr' ? (
                  <CountUpNumber target={65} suffix="+ Yıl (1960)" duration={1500} />
                ) : language === 'ar' ? (
                  <CountUpNumber target={65} prefix="+" suffix=" عاماً (1960)" duration={1500} />
                ) : (
                  <CountUpNumber target={65} suffix="+ Years (1960)" duration={1500} />
                )}
              </div>
              <p className="text-xs text-stone-400 mt-1">
                TBDY 2018 · {t('stats.safety')}
              </p>
            </div>

            <div className="py-4 sm:py-5 pl-3 sm:pl-4 lg:pl-6">
              <div className="text-base sm:text-lg md:text-xl font-bold text-white font-outfit tabular-nums">
                {language === 'tr' ? (
                  <CountUpNumber target={50} prefix="%" suffix="+1" duration={1500} />
                ) : (
                  <CountUpNumber target={50} suffix="%+1" duration={1500} />
                )}
              </div>
              <p className="text-xs text-stone-400 mt-1">
                {language === 'tr'
                  ? '6306 Sayılı Kanun Salt Çoğunluk'
                  : language === 'ar'
                  ? 'الأغلبية البسيطة وفق القانون رقم 6306'
                  : 'Law No. 6306 Simple Majority'}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 2. ASYMMETRIC CAPABILITIES & TECHNICAL STANDARDS (IntersectionObserver + Staggered Reveal) */}
      <section
        className="max-w-7xl mx-auto px-4 md:px-8 space-y-8"
        aria-labelledby="home-standards-heading"
      >
        <Reveal duration={600} yOffset={26}>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-stone-200 pb-5">
            <div className="space-y-1.5 max-w-2xl">
              <span className="text-xs font-medium text-teal-800">
                {language === 'tr' ? 'Müteahhitlik & Mühendislik İlkeleri' : language === 'ar' ? 'مبادئ المقاولات والهندسة' : 'Contracting & Engineering Principles'}
              </span>
              <h2 id="home-standards-heading" className="text-2xl md:text-3xl font-bold text-stone-950 font-outfit tracking-tight">
                {language === 'tr'
                  ? 'Fatih Kentsel Dönüşüm Hizmetlerimiz ve Teknik Standartlarımız'
                  : language === 'ar'
                  ? 'خدمات التحول الحضري في الفاتح ومعاييرنا الفنية'
                  : 'Fatih Urban Transformation Services & Technical Standards'}
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-4 shrink-0">
              <button
                onClick={() => {
                  setActiveTab('techniques');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="text-xs font-semibold text-amber-700 hover:text-amber-600 inline-flex items-center gap-1.5 cursor-pointer shrink-0 whitespace-nowrap press-feedback"
              >
                <span>
                  {language === 'tr'
                    ? 'İksa, Fore Kazık & Kuyu Temel Rehberi'
                    : language === 'ar'
                    ? 'دليل التدعيم والأساسات'
                    : 'Shoring, Piles & Foundation Guide'}
                </span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>

              <button
                onClick={() => {
                  setActiveTab('about');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="text-xs font-semibold text-stone-800 hover:text-teal-800 inline-flex items-center gap-1.5 cursor-pointer shrink-0 whitespace-nowrap press-feedback"
              >
                <span>{language === 'tr' ? 'Kurumsal Tarihçe ve Standartlar' : language === 'ar' ? 'التاريخ المؤسسي والمعايير' : 'Corporate Heritage & Standards'}</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </Reveal>

        {/* Asymmetric Bento Grid with 90ms Staggered Service List */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Marquee Feature Card */}
          <Reveal
            as="article"
            delay={0}
            duration={620}
            yOffset={28}
            className="lg:col-span-7 bg-white rounded-2xl border border-stone-200 overflow-hidden flex flex-col justify-between group"
          >
            <div className="p-6 md:p-8 space-y-3">
              <span className="text-xs font-mono text-stone-500 tabular-nums">01</span>
              <h3 className="text-xl md:text-2xl font-bold text-stone-950 font-outfit">
                {language === 'tr'
                  ? '6306 Sayılı Kanun & Kat Karşılığı İnşaat'
                  : language === 'ar'
                  ? 'القانون رقم 6306 والبناء بنظام الشراكة'
                  : 'Law No. 6306 & Land-Share Construction'}
              </h3>
              <p className="text-sm text-stone-600 leading-relaxed max-w-xl">
                {language === 'tr'
                  ? '1960’lı yıllarda İstanbul’da kat karşılığı inşaat modelinin ilk uygulayıcıları arasında yer alan birikimimizle; Fatih genelinde %50+1 salt çoğunluk kararından riskli yapı tespitine, Yarısı Bizden başvuru sürecinden noter onaylı şeffaf kat paylaşım sözleşmelerine kadar tüm aşamaları hukuki ve teknik güvenceyle yönetiyoruz.'
                  : language === 'ar'
                  ? 'انطلاقاً من إرثنا كأحد أوائل مطبّقي البناء بنظام الشراكة في إسطنبول منذ الستينيات، ندير جميع مراحل التحول الحضري في الفاتح بشفافية تامة من قرار الأغلبية 50%+1 إلى فحص المباني وعقود الشراكة الموثقة.'
                  : 'Backed by a legacy among Istanbul’s earliest land-share builders since the 1960s, we manage every stage across Fatih from 50%+1 majority resolutions and licensed risk assessments to transparent notarized land-share agreements.'}
              </p>
            </div>

            <div className="aspect-4/3 max-h-[290px] w-full overflow-hidden border-t border-stone-200 bg-stone-100">
              {!materialImgError ? (
                <img
                  src={engineeringMaterialPhoto}
                  alt="AB Yapı statik proje çizimi ve beton karot örneği"
                  loading="lazy"
                  decoding="async"
                  onError={() => setMaterialImgError(true)}
                  className="w-full h-full object-cover object-center card-image-zoom"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-xs text-stone-500 p-6">
                  Statik Proje & Zemin Etüdü Mühendisliği
                </div>
              )}
            </div>
          </Reveal>

          {/* Right Editorial Numbered Stack (Staggered 90ms intervals) */}
          <div className="lg:col-span-5 bg-white rounded-2xl border border-stone-200 p-6 md:p-8 flex flex-col justify-between divide-y divide-stone-200">
            <Reveal as="article" delay={90} duration={580} yOffset={24} className="pb-6 space-y-1.5">
              <span className="text-xs font-mono text-stone-500 tabular-nums">02</span>
              <h3 className="text-lg font-bold text-stone-950 font-outfit">
                {language === 'tr'
                  ? 'Anahtar Teslim Müteahhitlik'
                  : language === 'ar'
                  ? 'مقاولات تسليم المفتاح'
                  : 'Turnkey General Contracting'}
              </h3>
              <p className="text-xs md:text-sm text-stone-600 leading-relaxed">
                {language === 'tr'
                  ? 'Ruhsat, yıkım, hafriyat, kaba ve ince inşaat ile iskan aşamalarının tamamını kapsayan, sözleşme takvimine sadık zamanında teslim garantisi.'
                  : language === 'ar'
                  ? 'إدارة كاملة للتراخيص والهدم والبناء حتى تسليم السكن في الموعد المحدد.'
                  : 'End-to-end delivery covering permits, demolition, structural and finishing works with contracted schedule commitment.'}
              </p>
            </Reveal>

            <Reveal as="article" delay={180} duration={580} yOffset={24} className="py-6 space-y-1.5">
              <span className="text-xs font-mono text-stone-500 tabular-nums">03</span>
              <h3 className="text-lg font-bold text-stone-950 font-outfit">
                {language === 'tr'
                  ? 'C30+ Beton ve Radye Temel Mühendisliği'
                  : language === 'ar'
                  ? 'خرسانة C30+ وأساس حصيري'
                  : 'C30+ Concrete & Raft Foundation'}
              </h3>
              <p className="text-xs md:text-sm text-stone-600 leading-relaxed">
                {language === 'tr'
                  ? 'Zemin etüdü ve onaylı statik hesaplara tam uyumlu minimum C30 ve projeye göre daha yüksek dayanımlı beton sınıfları, radye jeneral temel ve nervürlü çelik donatı.'
                  : language === 'ar'
                  ? 'خرسانة C30 وما فوق حسب الدراسة الإنشائية وأساس حصيري مقاوم للزلازل.'
                  : 'Project-specific C30 and higher concrete grades paired with raft foundation systems and ribbed structural steel under TBDY 2018.'}
              </p>
            </Reveal>

            <Reveal as="article" delay={270} duration={580} yOffset={24} className="pt-6 space-y-1.5">
              <span className="text-xs font-mono text-stone-500 tabular-nums">04</span>
              <h3 className="text-lg font-bold text-stone-950 font-outfit">
                {language === 'tr'
                  ? '1. Sınıf Malzeme & Yapı Denetim Taahhüdü'
                  : language === 'ar'
                  ? 'مواد بناء من الدرجة الأولى ورقابة هندسية'
                  : '1st Class Material & Inspection Commitment'}
              </h3>
              <p className="text-xs md:text-sm text-stone-600 leading-relaxed">
                {language === 'tr'
                  ? 'Bağımsız yapı denetim gözetiminde TSE ve CE belgeli 1. sınıf yapı malzemeleri, ısı, ses ve su yalıtımı çözümleri ile kalıcı yapı kalitesi.'
                  : language === 'ar'
                  ? 'مواد معتمدة بمعايير TSE وCE تحت إشراف رقابة هندسية مستقلة.'
                  : 'TSE and CE certified 1st class building materials, thermal and acoustic insulation verified under independent building inspection.'}
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 3. INTERACTIVE 3D ARCHITECTURAL & STRUCTURAL VIEWER (Three.js) */}
      <section
        className="max-w-7xl mx-auto px-4 md:px-8 space-y-6"
        aria-labelledby="home-3d-heading"
      >
        <Reveal duration={600} yOffset={26}>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-stone-200 pb-4">
            <div className="space-y-1 max-w-2xl">
              <span className="text-xs font-medium text-teal-800">
                {language === 'tr'
                  ? 'İnteraktif 3B Statik & Mimari İnceleme'
                  : language === 'ar'
                  ? 'معاينة هندسية ثلاثية الأبعاد تفاعلية'
                  : 'Interactive 3D Structural & Architectural Inspection'}
              </span>
              <h2 id="home-3d-heading" className="text-2xl md:text-3xl font-bold text-stone-950 font-outfit tracking-tight">
                {language === 'tr'
                  ? 'Depreme Dayanıklı Taşıyıcı Sistemi 3 Boyutlu İnceleyin'
                  : language === 'ar'
                  ? 'استكشف الهيكل الإنشائي المقاوم للزلازل ثلاثي الأبعاد'
                  : 'Inspect the Seismic Structural System in 3D'}
              </h2>
            </div>

            <p className="text-xs text-stone-600 max-w-sm">
              {language === 'tr'
                ? 'Radye temel, perde beton çekirdek ve cephe katmanlarını parmak veya fare hareketiyle döndürün, kesiti açarak inceleyin.'
                : language === 'ar'
                ? 'قم بتدوير النموذج باللمس أو الماوس وافتح الطبقات لفحص الأساس الحصيري وجدران القص.'
                : 'Orbit with touch or mouse and explode structural layers to inspect the raft foundation, shear core, and facade.'}
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <Reveal delay={0} duration={640} yOffset={28} className="lg:col-span-8">
            <Architectural3DViewer
              externalPreset={viewerPreset}
              externalExploded={viewerExploded}
              externalXray={viewerXray}
              language={language}
            />
          </Reveal>

          {/* Clickable 3D Layer Controls (Staggered 90ms + Tactile press-feedback) */}
          <div className="lg:col-span-4 flex flex-col justify-between gap-3">
            <Reveal delay={90} duration={560} yOffset={24} className="flex-1 flex">
              <button
                onClick={() => handleSelectStructuralLayer('foundation')}
                className={`w-full text-left p-5 rounded-2xl border cursor-pointer flex-1 flex flex-col justify-center space-y-1.5 press-feedback ${
                  activeLayerFocus === 'foundation'
                    ? 'bg-[#1A1C1E] text-stone-100 border-stone-800'
                    : 'bg-white text-stone-900 border-stone-200 hover:border-stone-400'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono text-amber-500 tabular-nums">
                    {language === 'tr' ? '01 · Zemin & Temel' : language === 'ar' ? '01 · التربة والأساس' : '01 · Soil & Foundation'}
                  </span>
                  <Layers className="w-4 h-4 text-amber-500 shrink-0" aria-hidden="true" />
                </div>
                <h3 className={`text-base font-bold font-outfit ${activeLayerFocus === 'foundation' ? 'text-white' : 'text-stone-950'}`}>
                  {language === 'tr' ? 'Radye Jeneral Temel Sistemi' : language === 'ar' ? 'نظام الأساس الحصيري' : 'Raft Foundation System'}
                </h3>
                <p className={`text-xs leading-relaxed ${activeLayerFocus === 'foundation' ? 'text-stone-300' : 'text-stone-600'}`}>
                  {language === 'tr'
                    ? 'Zemin etüdüne uygun donatılı radye temel plakası ile deprem yükleri tabana dengeli aktarılır.'
                    : language === 'ar'
                    ? 'توزيع متوازن لأحمال الزلازل عبر صفيحة الأساس الحصيري المسلحة.'
                    : 'Reinforced continuous mat foundation engineered to distribute seismic loads uniformly.'}
                </p>
              </button>
            </Reveal>

            <Reveal delay={180} duration={560} yOffset={24} className="flex-1 flex">
              <button
                onClick={() => handleSelectStructuralLayer('core')}
                className={`w-full text-left p-5 rounded-2xl border cursor-pointer flex-1 flex flex-col justify-center space-y-1.5 press-feedback ${
                  activeLayerFocus === 'core'
                    ? 'bg-[#1A1C1E] text-stone-100 border-stone-800'
                    : 'bg-white text-stone-900 border-stone-200 hover:border-stone-400'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono text-amber-500 tabular-nums">
                    {language === 'tr' ? '02 · Statik Çekirdek' : language === 'ar' ? '02 · النواة الإنشائية' : '02 · Structural Core'}
                  </span>
                  <ShieldCheck className="w-4 h-4 text-amber-500 shrink-0" aria-hidden="true" />
                </div>
                <h3 className={`text-base font-bold font-outfit ${activeLayerFocus === 'core' ? 'text-white' : 'text-stone-950'}`}>
                  {language === 'tr' ? 'C30+ Beton & Perde Çekirdek' : language === 'ar' ? 'خرسانة C30+ وجدران القص' : 'C30+ Concrete & Shear Core'}
                </h3>
                <p className={`text-xs leading-relaxed ${activeLayerFocus === 'core' ? 'text-stone-300' : 'text-stone-600'}`}>
                  {language === 'tr'
                    ? 'Statik projeye göre C30 ve üzeri hazır beton sınıfı, sürekli perde duvarlar ve sıklaştırılmış etriye düzeni.'
                    : language === 'ar'
                    ? 'خرسانة C30 وما فوق وجدران قص متصلة وفق الكود التركي للزلازل.'
                    : 'Project-specified C30+ ready-mix concrete paired with continuous shear walls and ductile frames.'}
                </p>
              </button>
            </Reveal>

            <Reveal delay={270} duration={560} yOffset={24} className="flex-1 flex">
              <button
                onClick={() => handleSelectStructuralLayer('facade')}
                className={`w-full text-left p-5 rounded-2xl border cursor-pointer flex-1 flex flex-col justify-center space-y-1.5 press-feedback ${
                  activeLayerFocus === 'facade'
                    ? 'bg-[#1A1C1E] text-stone-100 border-stone-800'
                    : 'bg-white text-stone-900 border-stone-200 hover:border-stone-400'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono text-amber-500 tabular-nums">
                    {language === 'tr' ? '03 · Cephe & Yalıtım' : language === 'ar' ? '03 · الواجهة والعزل' : '03 · Facade & Insulation'}
                  </span>
                  <Compass className="w-4 h-4 text-amber-500 shrink-0" aria-hidden="true" />
                </div>
                <h3 className={`text-base font-bold font-outfit ${activeLayerFocus === 'facade' ? 'text-white' : 'text-stone-950'}`}>
                  {language === 'tr' ? 'Doğal Taş & Isı Kontrollü Cephe' : language === 'ar' ? 'واجهة حجرية وعزل حراري' : 'Stone Cladding & Insulated Envelope'}
                </h3>
                <p className={`text-xs leading-relaxed ${activeLayerFocus === 'facade' ? 'text-stone-300' : 'text-stone-600'}`}>
                  {language === 'tr'
                    ? 'Fatih dokusuyla uyumlu küfeki/traverten cephe kaplaması, ısıcamlı doğrama ve cam balkon korkulukları.'
                    : language === 'ar'
                    ? 'إكساء حجري متناسق مع طراز الفاتح وزجاج مزدوج عازل للحرارة.'
                    : 'Fatih-compatible natural stone facade panels, thermally broken bronze frames, and safety glass balconies.'}
                </p>
              </button>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 4. FEATURED FATIH PROJECTS (Staggered 90ms Cards + Tactile Scale 0.97 + Slow Image Zoom) */}
      <section
        className="max-w-7xl mx-auto px-4 md:px-8 space-y-6"
        aria-labelledby="home-projects-heading"
      >
        <Reveal duration={600} yOffset={26}>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 border-b border-stone-200 pb-4">
            <div className="space-y-1">
              <span className="text-xs font-medium text-teal-800">
                {language === 'tr'
                  ? 'Fatih Suriçi Referans Yapılar'
                  : language === 'ar'
                  ? 'مشاريع مرجعية في الفاتح التاريخي'
                  : 'Historic Fatih Reference Buildings'}
              </span>
              <h2 id="home-projects-heading" className="text-2xl md:text-3xl font-bold text-stone-950 font-outfit tracking-tight">
                {t('home.projectsSubtitle')}
              </h2>
            </div>
            <button
              onClick={() => {
                setActiveTab('projects');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="text-xs font-semibold text-stone-800 hover:text-teal-800 inline-flex items-center gap-1 cursor-pointer shrink-0 whitespace-nowrap press-feedback"
            >
              <span>{t('home.viewAll')}</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {featuredProjects.map((project, idx) => (
            <Reveal key={project.id} delay={idx * 90} duration={600} yOffset={28}>
              <article
                onClick={() => onSelectProject(project)}
                className="h-full bg-white rounded-2xl border border-stone-200 overflow-hidden hover:border-stone-400 cursor-pointer flex flex-col justify-between group press-feedback"
              >
                <div className="aspect-16/10 bg-stone-100 overflow-hidden border-b border-stone-200">
                  <img
                    src={project.featuredImage}
                    alt={project.title}
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover card-image-zoom"
                  />
                </div>
                <div className="p-5 space-y-2">
                  <div className="flex items-center gap-2 text-xs text-stone-500">
                    <span>{project.district}</span>
                    <span aria-hidden="true">·</span>
                    <span>{project.neighborhood}</span>
                    <span aria-hidden="true">·</span>
                    <span className="text-teal-800 font-medium">
                      {project.status === 'completed' ? t('home.completed') : t('home.ongoing')}
                    </span>
                  </div>
                  <h3 className="text-base font-bold text-stone-950 font-outfit">
                    {project.title}
                  </h3>
                  <p className="text-xs text-stone-600 line-clamp-2">
                    {project.address}
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* 5. INTERACTIVE COST SIMULATOR */}
      <Reveal as="section" duration={640} yOffset={30} className="max-w-7xl mx-auto px-4 md:px-8">
        <KentselDonusumCalculator
          rentAssistanceTL={stats.rentAssistancePerMonthTL}
          whatsappNumber={companyInfo.whatsapp}
        />
      </Reveal>

      {/* 6. QUIET EDITORIAL CONSULTATION CTA */}
      <Reveal as="section" duration={640} yOffset={28} className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="bg-[#1A1C1E] text-stone-100 rounded-2xl p-8 md:p-10 border border-stone-800 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-xl">
            <span className="text-xs font-medium text-amber-500">
              {language === 'tr'
                ? '6306 Sayılı Kanun · Mevzuat ve Süreç Danışmanlığı'
                : language === 'ar'
                ? 'القانون رقم 6306 · استشارات التشريعات والإجراءات'
                : 'Law No. 6306 · Legislation & Process Advisory'}
            </span>
            <h2 className="text-2xl md:text-3xl font-bold font-outfit text-white tracking-tight">
              {language === 'tr' ? 'Binanızın Kentsel Dönüşüm Şartlarını Öğrenin' : language === 'ar' ? 'تعرف على شروط التحول الحضري لمبناك' : 'Learn the Urban Transformation Conditions of Your Building'}
            </h2>
            <p className="text-xs md:text-sm text-stone-300 leading-relaxed">
              {language === 'tr'
                ? '%50+1 çoğunluk kararı, hibe ve geri ödemeli kredi şartları ile resmi dönüşüm süreçleri hakkında uzman ekibimizden bilgi alın.'
                : language === 'ar'
                ? 'تواصل مع فريقنا المتخصص للحصول على معلومات حول قرار الأغلبية 50%+1، وشروط المنح والقروض وإجراءات التحول الرسمية.'
                : 'Contact our specialist team for information about the 50%+1 majority decision, grant and loan conditions, and official transformation procedures.'}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full md:w-auto shrink-0">
            <button
              onClick={() => {
                setActiveTab('contact');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="min-h-[48px] bg-amber-600 hover:bg-amber-500 text-white font-semibold px-5 py-3 rounded-xl text-xs md:text-sm inline-flex items-center justify-center gap-2 cursor-pointer whitespace-nowrap shrink-0 press-feedback"
            >
              <span>{t('nav.contact')}</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </button>

            <a
              href={telHref}
              className="min-h-[48px] border-2 border-amber-500/80 text-amber-400 hover:bg-amber-500/15 font-semibold px-5 py-3 rounded-xl text-xs md:text-sm inline-flex items-center justify-center gap-2 cursor-pointer whitespace-nowrap shrink-0 press-feedback"
            >
              <PhoneCall className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{t('nav.callNow')}</span>
            </a>
          </div>
        </div>
      </Reveal>
    </div>
  );
};
