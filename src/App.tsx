import React, { useState, useEffect } from 'react';
import { MotionConfig } from 'motion/react';
import {
  Project,
  IstanbulConstructionStats,
  GuideArticle,
  CompanyInfo,
  CustomerInquiry,
} from './types';
import {
  getProjects,
  saveProjects,
  getStats,
  saveStats,
  getGuides,
  saveGuides,
  getInquiries,
  saveInquiries,
  getCompanyInfo,
  saveCompanyInfo,
  checkIsAdminAuthenticated,
} from './services/adminStorage';

import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { WhatsAppButton } from './components/WhatsAppButton';
import { LiveCompassRadar } from './components/LiveCompassRadar';
import { OfflineIndicator } from './components/OfflineIndicator';
import { ScrollProgressBar } from './components/ScrollReveal';

import { Home } from './pages/Home';
import { Statistics } from './pages/Statistics';
import { Projects } from './pages/Projects';
import { MapView } from './pages/MapView';
import { KentselDonusumGuide } from './pages/KentselDonusumGuide';
import { ConstructionTechniques } from './pages/ConstructionTechniques';
import { AboutUs } from './pages/AboutUs';
import { Contact } from './pages/Contact';
import { AdminPage } from './pages/AdminPage';
import { LegalPage } from './pages/LegalPage';
import { CookieConsent } from './components/CookieConsent';
import { trackPageView, trackInquirySubmit } from './utils/analytics';

const TAB_METADATA: Record<string, { path: string; title: string; description: string }> = {
  home: {
    path: '/',
    title: 'AB Yapı - Fatih Kentsel Dönüşüm ve Güvenli Yapı Çözümleri',
    description:
      'Fatih Kentsel Dönüşüm, 6306 Sayılı Kanun, Kat Karşılığı İnşaat ve Anahtar Teslim Müteahhitlik için AB Yapı güvencesiyle güvenli yapı çözümleri.',
  },
  techniques: {
    path: '/insaat-teknikleri',
    title: 'İnşaat Teknikleri: Kaba & İnce İnşaat, İksa, Temel & Sözlük | AB Yapı',
    description:
      'İksa, fore kazık, kuyu temel, radye temel, kalıp söküm, gazbeton-tuğla, kara sıva-şap ve A-Z mühendislik terimleri sözlüğü ile kapsamlı inşaat rehberi.',
  },
  guide: {
    path: '/kentsel-donusum-rehberi',
    title: 'AB Yapı | Kentsel Dönüşüm Rehberi & 6306 Kanun',
    description:
      '6306 Sayılı Kentsel Dönüşüm Kanunu, %50+1 salt çoğunluk, Yarısı Bizden kampanyası, riskli yapı tespiti ve ruhsat süreçleri rehberi.',
  },
  stats: {
    path: '/istatistikler',
    title: 'AB Yapı | İstanbul İnşaat & Dönüşüm İstatistikleri',
    description:
      'İstanbul ve Fatih kentsel dönüşüm verileri, yapı güvenliği istatistikleri ve güncel dönüşüm göstergeleri.',
  },
  projects: {
    path: '/projelerimiz',
    title: 'AB Yapı | Projelerimiz',
    description:
      'AB Yapı tarafından Fatih ve İstanbul genelinde tamamlanan ve devam eden depreme dayanıklı konut ve iş yeri projeleri.',
  },
  map: {
    path: '/proje-haritasi',
    title: 'AB Yapı | İnteraktif Proje Haritası',
    description:
      'Fatih mahallelerindeki tamamlanan AB Yapı projelerini harita üzerinde konum ve mesafeye göre inceleyin.',
  },
  about: {
    path: '/hakkimizda',
    title: 'AB Yapı | Hakkımızda ve Faaliyet Alanlarımız',
    description:
      '1965’ten bugüne 60 yılı aşan tecrübesiyle Alpaslan Beyoğlu Yapı Ltd. Şti. (AB Yapı) kurumsal kimliği, faaliyet alanları ve mühendislik standartları.',
  },
  contact: {
    path: '/iletisim',
    title: 'AB Yapı | İletişim & Teklif Talebi',
    description:
      'Ücretsiz bina ön inceleme, kat karşılığı teklif ve teknik zemin değerlendirmesi için AB Yapı Kocamustafapaşa ofisiyle iletişime geçin.',
  },
  admin: {
    path: '/admin',
    title: 'AB Yapı | Yönetici Paneli & İçerik Yönetimi',
    description: 'AB Yapı içerik ve proje yönetim paneli.',
  },
  kvkk: {
    path: '/kvkk',
    title: 'AB Yapı | KVKK Aydınlatma Metni',
    description: '6698 Sayılı Kişisel Verilerin Korunması Kanunu kapsamında AB Yapı aydınlatma metni ve ilgili kişi hakları.',
  },
  privacy: {
    path: '/gizlilik-politikasi',
    title: 'AB Yapı | Gizlilik Politikası',
    description: 'AB Yapı web sitesi gizlilik politikası, üçüncü taraf servisler ve iletişim formu veri akışı bilgilendirmesi.',
  },
  cookies: {
    path: '/cerez-politikasi',
    title: 'AB Yapı | Çerez Politikası',
    description: 'AB Yapı çerez kategorileri, Google Consent Mode v2 uygulaması ve çerez tercihleri yönetimi.',
  },
};

export default function App() {
  const [activeTab, setActiveTab] = useState<string>(() => {
    try {
      const pathToTabMap: Record<string, string> = {
        '/': 'home',
        '/insaat-teknikleri': 'techniques',
        '/projelerimiz': 'projects',
        '/kentsel-donusum-rehberi': 'guide',
        '/istatistikler': 'stats',
        '/proje-haritasi': 'map',
        '/hakkimizda': 'about',
        '/iletisim': 'contact',
        '/admin': 'admin',
        '/kvkk': 'kvkk',
        '/gizlilik-politikasi': 'privacy',
        '/cerez-politikasi': 'cookies',
        'insaat-teknikleri': 'techniques',
        'projelerimiz': 'projects',
        'kentsel-donusum-rehberi': 'guide',
        'istatistikler': 'stats',
        'proje-haritasi': 'map',
        'hakkimizda': 'about',
        'iletisim': 'contact',
        'admin': 'admin',
        'kvkk': 'kvkk',
        'gizlilik-politikasi': 'privacy',
        'cerez-politikasi': 'cookies',
        'privacy': 'privacy',
        'cookies': 'cookies',
        'home': 'home',
        'techniques': 'techniques',
        'stats': 'stats',
        'projects': 'projects',
        'map': 'map',
        'guide': 'guide',
        'about': 'about',
        'contact': 'contact',
      };

      const params = new URLSearchParams(window.location.search);
      const p = params.get('p');
      if (p) {
        if (pathToTabMap[p]) return pathToTabMap[p];
        const cleaned = p.replace('/', '');
        if (pathToTabMap[cleaned]) return pathToTabMap[cleaned];
      }
      const pathname = window.location.pathname;
      if (pathname && pathToTabMap[pathname]) {
        return pathToTabMap[pathname];
      }
      const hash = window.location.hash.replace('#', '');
      if (hash && pathToTabMap[hash]) return pathToTabMap[hash];
    } catch {
      // ignore
    }
    return 'home';
  });

  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [mapNeighborhood, setMapNeighborhood] = useState<string>('Tümü');

  // Admin authentication state
  const [isAdminAuth, setIsAdminAuth] = useState<boolean>(() => checkIsAdminAuthenticated());

  // Dynamic Persistent Data States with localStorage Sync
  const [companyInfo, setCompanyInfo] = useState<CompanyInfo>(() => getCompanyInfo());
  const [stats, setStats] = useState<IstanbulConstructionStats>(() => getStats());
  const [projects, setProjects] = useState<Project[]>(() => getProjects());
  const [guides, setGuides] = useState<GuideArticle[]>(() => getGuides());
  const [inquiries, setInquiries] = useState<CustomerInquiry[]>(() => getInquiries());

  // Sync state changes with localStorage
  useEffect(() => {
    saveCompanyInfo(companyInfo);
  }, [companyInfo]);

  useEffect(() => {
    saveStats(stats);
  }, [stats]);

  useEffect(() => {
    saveProjects(projects);
  }, [projects]);

  useEffect(() => {
    saveGuides(guides);
  }, [guides]);

  useEffect(() => {
    saveInquiries(inquiries);
  }, [inquiries]);

  // Google Analytics 4 page view tracking, URL history & dynamic SEO metadata sync
  useEffect(() => {
    const meta = TAB_METADATA[activeTab] || {
      path: `/${activeTab}`,
      title: `AB Yapı - ${activeTab}`,
      description:
        'AB Yapı Fatih Kentsel Dönüşüm, iksa, fore kazık, kuyu temel ve radye temel mühendislik çözümleri.',
    };
    trackPageView(meta.path, meta.title);
    try {
      window.history.pushState(null, meta.title, meta.path);
      document.title = meta.title;

      const canonicalUrl = `https://ab-yapi.com.tr${meta.path === '/' ? '/' : meta.path}`;
      const setMetaContent = (selector: string, content: string) => {
        const el = document.querySelector<HTMLMetaElement>(selector);
        if (el) el.setAttribute('content', content);
      };

      setMetaContent('meta[name="description"]', meta.description);
      setMetaContent('meta[property="og:title"]', meta.title);
      setMetaContent('meta[property="og:description"]', meta.description);
      setMetaContent('meta[property="og:url"]', canonicalUrl);
      setMetaContent('meta[name="twitter:title"]', meta.title);
      setMetaContent('meta[name="twitter:description"]', meta.description);

      const canonicalLink = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
      if (canonicalLink) canonicalLink.setAttribute('href', canonicalUrl);
    } catch {
      // ignore
    }
  }, [activeTab]);

  // Handle new customer inquiry from contact form or calculator
  const handleAddInquiry = (
    newInquiryData: Omit<CustomerInquiry, 'id' | 'createdAt' | 'status'>
  ) => {
    const newInquiry: CustomerInquiry = {
      ...newInquiryData,
      id: `inq-${Date.now()}`,
      status: 'Yeni',
      createdAt: new Date().toLocaleString('tr-TR', { dateStyle: 'short', timeStyle: 'short' }),
    };
    // Track Google Analytics conversion lead
    trackInquirySubmit(newInquiryData.subject || 'Form Başvurusu', newInquiryData.district);
    setInquiries((prev) => [newInquiry, ...prev]);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-[#F7F5F0] text-stone-900 antialiased font-sans">
        {/* Top Reading Progress Bar (scaleX GPU-composited) */}
        <ScrollProgressBar />

        {/* Offline status notice when network is unavailable */}
        <OfflineIndicator />

        {/* Top Navbar */}
        <Navbar
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          whatsappNumber={companyInfo.whatsapp}
          phoneNumber={companyInfo.phone}
          logoUrl={companyInfo.logoUrl}
        />

      {/* Main Page Router View */}
      <main className="flex-1">
        {activeTab === 'admin' ? (
          <AdminPage
            projects={projects}
            setProjects={setProjects}
            stats={stats}
            setStats={setStats}
            guides={guides}
            setGuides={setGuides}
            inquiries={inquiries}
            setInquiries={setInquiries}
            companyInfo={companyInfo}
            setCompanyInfo={setCompanyInfo}
            isAdminAuth={isAdminAuth}
            setIsAdminAuth={setIsAdminAuth}
            setActiveTab={setActiveTab}
          />
        ) : activeTab === 'stats' ? (
          <Statistics
            stats={stats}
            setActiveTab={setActiveTab}
          />
        ) : activeTab === 'projects' ? (
          <Projects
            projects={projects}
            selectedProject={selectedProject}
            setSelectedProject={setSelectedProject}
            whatsappNumber={companyInfo.whatsapp}
            setActiveTab={setActiveTab}
          />
        ) : activeTab === 'map' ? (
          <MapView
            projects={projects}
            setSelectedProject={setSelectedProject}
            setActiveTab={setActiveTab}
            initialNeighborhood={mapNeighborhood}
          />
        ) : activeTab === 'techniques' ? (
          <ConstructionTechniques
            companyInfo={companyInfo}
            setActiveTab={setActiveTab}
          />
        ) : activeTab === 'guide' ? (
          <KentselDonusumGuide
            guides={guides}
            rentAssistanceTL={stats.rentAssistancePerMonthTL}
            whatsappNumber={companyInfo.whatsapp}
          />
        ) : activeTab === 'about' ? (
          <AboutUs companyInfo={companyInfo} setActiveTab={setActiveTab} />
        ) : activeTab === 'contact' ? (
          <Contact companyInfo={companyInfo} onAddInquiry={handleAddInquiry} />
        ) : activeTab === 'kvkk' || activeTab === 'privacy' || activeTab === 'cookies' ? (
          <LegalPage
            docKey={activeTab}
            companyInfo={companyInfo}
            onSelectDoc={(doc) => {
              setActiveTab(doc);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onBackHome={() => {
              setActiveTab('home');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
        ) : (
          <Home
            stats={stats}
            projects={projects}
            companyInfo={companyInfo}
            setActiveTab={setActiveTab}
            onSelectProject={(proj) => {
              setSelectedProject(proj);
              setActiveTab('projects');
            }}
          />
        )}
      </main>

      {/* Floating Interactive WhatsApp Widget */}
      <WhatsAppButton whatsappNumber={companyInfo.whatsapp} />

      {/* Real-time Compass & Proximity Radar */}
      <LiveCompassRadar
        projects={projects}
        companyInfo={companyInfo}
        onSelectProject={(proj) => {
          setSelectedProject(proj);
          setActiveTab('projects');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        setActiveTab={setActiveTab}
        onOpenMapWithNeighborhood={(neighborhood) => {
          setMapNeighborhood(neighborhood);
          setActiveTab('map');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
      />

      {/* Corporate Footer */}
      <Footer companyInfo={companyInfo} setActiveTab={setActiveTab} />

      {/* KVKK Cookie Consent Banner, Preferences Modal & Inline Policy Viewer */}
      <CookieConsent
        companyInfo={companyInfo}
        onNavigateLegal={(doc) => {
          setActiveTab(doc);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
      />
      </div>
    </MotionConfig>
  );
}
