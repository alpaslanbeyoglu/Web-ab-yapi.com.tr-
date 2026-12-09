import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Project, IstanbulConstructionStats, CompanyInfo } from '../types';
import { KentselDonusumCalculator } from '../components/KentselDonusumCalculator';
import { Architectural3DViewer, CameraPreset } from '../components/Architectural3DViewer';
import { useLanguage } from '../context/LanguageContext';
import {
  Building2,
  MapPin,
  ArrowRight,
  ArrowUpRight,
  Bot,
  Layers,
  ShieldCheck,
  Compass,
} from 'lucide-react';

interface HomeProps {
  stats: IstanbulConstructionStats;
  projects: Project[];
  companyInfo: CompanyInfo;
  setActiveTab: (tab: string) => void;
  onSelectProject: (project: Project) => void;
  openAIConsultant: () => void;
}

const sectionReveal = {
  initial: { opacity: 0, y: 18 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.12 as const },
  transition: { duration: 0.35, ease: 'easeOut' as const },
};

export const Home: React.FC<HomeProps> = ({
  stats,
  projects,
  companyInfo,
  setActiveTab,
  onSelectProject,
  openAIConsultant,
}) => {
  const featuredProjects = projects.slice(0, 3);
  const { t, language } = useLanguage();
  const [heroImgError, setHeroImgError] = useState(false);
  const [materialImgError, setMaterialImgError] = useState(false);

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
      {/* 1. ARCHITECTURAL SPLIT HERO & PROOF STRIP (Immediate visibility, no initial opacity trap) */}
      <section className="bg-[#111315] text-stone-100 border-b border-stone-800">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
            {/* Left Editorial Proposition */}
            <div className="lg:col-span-6 py-12 md:py-16 lg:py-20 lg:pr-12 flex flex-col justify-center space-y-6">
              <div className="flex flex-wrap items-center gap-2 text-xs text-stone-400 font-medium">
                <span>Fatih, İstanbul</span>
                <span aria-hidden="true">·</span>
                <span>6306 Sayılı Kanun</span>
                <span aria-hidden="true">·</span>
                <span>1960&apos;tan Beri</span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-[2.85rem] font-bold font-outfit tracking-tight leading-[1.12] text-white max-w-xl">
                {t('hero.title')}
              </h1>

              <p className="text-sm md:text-base text-stone-300 leading-relaxed max-w-lg">
                {t('hero.desc')}
              </p>

              <div className="flex flex-wrap items-center gap-5 pt-2">
                <button
                  onClick={() => {
                    setActiveTab('projects');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="bg-amber-600 hover:bg-amber-500 text-white font-semibold px-6 py-3 rounded-lg transition-colors duration-150 inline-flex items-center gap-2 text-sm cursor-pointer whitespace-nowrap shrink-0"
                >
                  <span>{t('hero.btnProjects')} ({projects.length})</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>

                <button
                  onClick={() => {
                    setActiveTab('contact');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="text-stone-200 hover:text-white font-medium text-sm inline-flex items-center gap-1.5 border-b border-stone-700 hover:border-stone-300 pb-0.5 transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  <span>{language === 'tr' ? 'Ücretsiz Bina Ön İnceleme' : language === 'ar' ? 'فحص مبدئي مجاني' : 'Free Building Inspection'}</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Right Architectural Visual */}
            <div className="lg:col-span-6 relative min-h-[280px] sm:min-h-[360px] lg:min-h-full overflow-hidden border-t lg:border-t-0 lg:border-l border-stone-800">
              {!heroImgError ? (
                <img
                  src="/src/assets/images/hero_fatih_architecture_1796823823481.jpg"
                  alt="AB Yapı Fatih Kentsel Dönüşüm Modern Mimari Yapısı"
                  referrerPolicy="no-referrer"
                  onError={() => setHeroImgError(true)}
                  className="w-full h-full object-cover object-center"
                />
              ) : (
                <div className="w-full h-full bg-stone-900 flex items-center justify-center p-8 text-center">
                  <div className="space-y-2">
                    <Building2 className="w-10 h-10 text-amber-500 mx-auto" />
                    <p className="text-sm font-medium text-stone-300">AB Yapı · Fatih Kentsel Dönüşüm Mimarisi</p>
                  </div>
                </div>
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-[#111315]/85 via-[#111315]/15 to-transparent pointer-events-none" />
              <div className="absolute bottom-4 left-5 right-5 flex items-center justify-between text-xs text-stone-200">
                <span>Fatih Suriçi · Depreme Dayanıklı Konut Mimarisi</span>
                <button
                  onClick={() => {
                    setActiveTab('map');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="inline-flex items-center gap-1 text-amber-400 hover:text-amber-300 font-medium cursor-pointer"
                >
                  <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{t('hero.btnMap')}</span>
                </button>
              </div>
            </div>
          </div>

          {/* 4-Column Architectural Proof Strip */}
          <div className="border-t border-stone-800 grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-stone-800">
            <div className="py-5 pr-4 lg:pr-6">
              <div className="text-lg md:text-xl font-bold text-white font-outfit tabular-nums">
                ₺1.875.000
              </div>
              <p className="text-xs text-stone-400 mt-1">
                {t('stats.halfUs')}
              </p>
            </div>

            <div className="py-5 px-4 lg:px-6">
              <div className="text-lg md:text-xl font-bold text-white font-outfit tabular-nums">
                {projects.length}+ Yapı
              </div>
              <p className="text-xs text-stone-400 mt-1">
                {t('stats.totalProjects')}
              </p>
            </div>

            <div className="py-5 pr-4 lg:px-6">
              <div className="text-lg md:text-xl font-bold text-white font-outfit">
                TBDY 2018
              </div>
              <p className="text-xs text-stone-400 mt-1">
                {t('stats.safety')}
              </p>
            </div>

            <div className="py-5 pl-4 lg:pl-6">
              <div className="text-lg md:text-xl font-bold text-white font-outfit">
                %50 + 1
              </div>
              <p className="text-xs text-stone-400 mt-1">
                6306 Sayılı Kanun Salt Çoğunluk
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 2. ASYMMETRIC CAPABILITIES & TECHNICAL STANDARDS */}
      <motion.section
        {...sectionReveal}
        className="max-w-7xl mx-auto px-4 md:px-8 space-y-8"
        aria-labelledby="home-standards-heading"
      >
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

          <button
            onClick={() => {
              setActiveTab('about');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="text-xs font-semibold text-stone-800 hover:text-teal-800 inline-flex items-center gap-1.5 cursor-pointer shrink-0 whitespace-nowrap"
          >
            <span>{language === 'tr' ? 'Kurumsal Tarihçe ve Standartlar' : language === 'ar' ? 'التاريخ المؤسسي والمعايير' : 'Corporate Heritage & Standards'}</span>
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </div>

        {/* Asymmetric Bento Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Marquee Feature Card */}
          <article className="lg:col-span-7 bg-white rounded-2xl border border-stone-200 overflow-hidden flex flex-col justify-between">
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
                  ? 'Fatih genelinde arsa payı sahiplerinin %50+1 salt çoğunluk kararından riskli yapı tespitine, Yarısı Bizden başvuru sürecinden noter onaylı şeffaf kat paylaşım sözleşmelerine kadar tüm aşamaları hukuki ve teknik güvenceyle yönetiyoruz.'
                  : language === 'ar'
                  ? 'ندير جميع مراحل التحول الحضري في الفاتح بشفافية تامة من قرار الأغلبية ٥٠٪+١ إلى فحص المباني وعقود الشراكة الموثقة.'
                  : 'We manage every stage across Fatih from 50%+1 majority resolutions and licensed risk assessments to transparent notarized land-share agreements.'}
              </p>
            </div>

            <div className="aspect-4/3 max-h-[290px] w-full overflow-hidden border-t border-stone-200 bg-stone-100">
              {!materialImgError ? (
                <img
                  src="/src/assets/images/engineering_material_studio_1796823824128.jpg"
                  alt="AB Yapı statik proje çizimi ve beton karot örneği"
                  referrerPolicy="no-referrer"
                  onError={() => setMaterialImgError(true)}
                  className="w-full h-full object-cover object-center"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-xs text-stone-500 p-6">
                  Statik Proje & Zemin Etüdü Mühendisliği
                </div>
              )}
            </div>
          </article>

          {/* Right Editorial Numbered Stack */}
          <div className="lg:col-span-5 bg-white rounded-2xl border border-stone-200 p-6 md:p-8 flex flex-col justify-between divide-y divide-stone-200">
            <article className="pb-6 space-y-1.5">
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
            </article>

            <article className="py-6 space-y-1.5">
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
            </article>

            <article className="pt-6 space-y-1.5">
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
            </article>
          </div>
        </div>
      </motion.section>

      {/* 3. INTERACTIVE 3D ARCHITECTURAL & STRUCTURAL VIEWER (Three.js) */}
      <motion.section
        {...sectionReveal}
        className="max-w-7xl mx-auto px-4 md:px-8 space-y-6"
        aria-labelledby="home-3d-heading"
      >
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

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <div className="lg:col-span-8">
            <Architectural3DViewer
              externalPreset={viewerPreset}
              externalExploded={viewerExploded}
              externalXray={viewerXray}
              language={language}
            />
          </div>

          {/* Clickable 3D Layer Controls */}
          <div className="lg:col-span-4 flex flex-col justify-between gap-3">
            <button
              onClick={() => handleSelectStructuralLayer('foundation')}
              className={`text-left p-5 rounded-2xl border transition-colors cursor-pointer flex-1 flex flex-col justify-center space-y-1.5 ${
                activeLayerFocus === 'foundation'
                  ? 'bg-[#111315] text-stone-100 border-stone-800'
                  : 'bg-white text-stone-900 border-stone-200 hover:border-stone-400'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono text-amber-500">01 · ZEMİN & TEMEL</span>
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

            <button
              onClick={() => handleSelectStructuralLayer('core')}
              className={`text-left p-5 rounded-2xl border transition-colors cursor-pointer flex-1 flex flex-col justify-center space-y-1.5 ${
                activeLayerFocus === 'core'
                  ? 'bg-[#111315] text-stone-100 border-stone-800'
                  : 'bg-white text-stone-900 border-stone-200 hover:border-stone-400'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono text-amber-500">02 · STATİK ÇEKİRDEK</span>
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

            <button
              onClick={() => handleSelectStructuralLayer('facade')}
              className={`text-left p-5 rounded-2xl border transition-colors cursor-pointer flex-1 flex flex-col justify-center space-y-1.5 ${
                activeLayerFocus === 'facade'
                  ? 'bg-[#111315] text-stone-100 border-stone-800'
                  : 'bg-white text-stone-900 border-stone-200 hover:border-stone-400'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono text-amber-500">03 · CEPHE & YALITIM</span>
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
          </div>
        </div>
      </motion.section>

      {/* 4. FEATURED FATIH PROJECTS (Proof Adjacent to Claims) */}
      <motion.section
        {...sectionReveal}
        className="max-w-7xl mx-auto px-4 md:px-8 space-y-6"
        aria-labelledby="home-projects-heading"
      >
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 border-b border-stone-200 pb-4">
          <div className="space-y-1">
            <span className="text-xs font-medium text-teal-800">Fatih Suriçi Referans Yapılar</span>
            <h2 id="home-projects-heading" className="text-2xl md:text-3xl font-bold text-stone-950 font-outfit tracking-tight">
              {t('home.projectsSubtitle')}
            </h2>
          </div>
          <button
            onClick={() => {
              setActiveTab('projects');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="text-xs font-semibold text-stone-800 hover:text-teal-800 inline-flex items-center gap-1 cursor-pointer shrink-0 whitespace-nowrap"
          >
            <span>{t('home.viewAll')} ({projects.length})</span>
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {featuredProjects.map((project) => (
            <article
              key={project.id}
              onClick={() => onSelectProject(project)}
              className="bg-white rounded-2xl border border-stone-200 overflow-hidden hover:border-stone-400 transition-colors cursor-pointer flex flex-col justify-between group"
            >
              <div className="aspect-16/10 bg-stone-100 overflow-hidden border-b border-stone-200">
                <img
                  src={project.featuredImage}
                  alt={project.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-200"
                />
              </div>
              <div className="p-5 space-y-2">
                <div className="flex items-center gap-2 text-xs text-stone-500">
                  <span>{project.district}</span>
                  <span aria-hidden="true">·</span>
                  <span>{project.neighborhood}</span>
                  <span aria-hidden="true">·</span>
                  <span className="text-teal-800 font-medium">
                    {project.status === 'completed' ? t('home.completed') : 'Devam Ediyor'}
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
          ))}
        </div>
      </motion.section>

      {/* 5. INTERACTIVE COST SIMULATOR */}
      <motion.section {...sectionReveal} className="max-w-7xl mx-auto px-4 md:px-8">
        <KentselDonusumCalculator
          rentAssistanceTL={stats.rentAssistancePerMonthTL}
          whatsappNumber={companyInfo.whatsapp}
        />
      </motion.section>

      {/* 6. QUIET EDITORIAL CONSULTATION CTA */}
      <motion.section {...sectionReveal} className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="bg-[#111315] text-stone-100 rounded-2xl p-8 md:p-10 border border-stone-800 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-xl">
            <span className="text-xs font-medium text-amber-500">
              6306 Sayılı Kanun · Mevzuat & Süreç Danışmanlığı
            </span>
            <h2 className="text-2xl md:text-3xl font-bold font-outfit text-white tracking-tight">
              {language === 'tr' ? 'Binanızın Kentsel Dönüşüm Şartlarını Öğrenin' : language === 'ar' ? 'تعرف على شروط التحول الحضري لمبناك' : 'Learn the Urban Transformation Conditions of Your Building'}
            </h2>
            <p className="text-xs md:text-sm text-stone-300 leading-relaxed">
              {language === 'tr'
                ? '%50+1 çoğunluk kararı, hibe ve geri ödemeli kredi şartları ile resmi dönüşüm süreçleri hakkında uzman danışmanımızdan anında bilgi alın.'
                : language === 'ar'
                ? 'احصل على معلومات فورية حول قرار الأغلبية ٥٠٪+١، وشروط المنح والقروض وإجراءات التحول الرسمية.'
                : 'Get instant information about the 50%+1 majority decision, grant and loan conditions, and official transformation procedures.'}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4 shrink-0">
            <button
              onClick={openAIConsultant}
              className="bg-amber-600 hover:bg-amber-500 text-white font-semibold px-5 py-3 rounded-lg transition-colors text-xs md:text-sm inline-flex items-center gap-2 cursor-pointer whitespace-nowrap shrink-0"
            >
              <Bot className="w-4 h-4" aria-hidden="true" />
              <span>{t('hero.btnAI')}</span>
            </button>

            <button
              onClick={() => {
                setActiveTab('contact');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="text-stone-200 hover:text-white font-medium text-xs md:text-sm inline-flex items-center gap-1.5 border-b border-stone-700 hover:border-stone-300 pb-0.5 transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <span>{t('nav.contact')}</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </motion.section>
    </div>
  );
};
