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
import { AIConsultantModal } from './components/AIConsultantModal';
import { OfflineIndicator } from './components/OfflineIndicator';
import { ScrollProgressBar } from './components/ScrollReveal';

import { Home } from './pages/Home';
import { Statistics } from './pages/Statistics';
import { Projects } from './pages/Projects';
import { MapView } from './pages/MapView';
import { KentselDonusumGuide } from './pages/KentselDonusumGuide';
import { AboutUs } from './pages/AboutUs';
import { Contact } from './pages/Contact';
import { AdminPage } from './pages/AdminPage';
import { trackPageView, trackInquirySubmit } from './utils/analytics';

const TAB_METADATA: Record<string, { path: string; title: string }> = {
  home: { path: '/', title: 'AB Yapı - Fatih Kentsel Dönüşüm ve Güvenli Yapı Çözümleri' },
  guide: { path: '/kentsel-donusum-rehberi', title: 'AB Yapı | Kentsel Dönüşüm Rehberi & 6306 Kanun' },
  stats: { path: '/istatistikler', title: 'AB Yapı | İstanbul İnşaat & Dönüşüm İstatistikleri' },
  projects: { path: '/projelerimiz', title: 'AB Yapı | Projelerimiz' },
  map: { path: '/proje-haritasi', title: 'AB Yapı | İnteraktif Proje Haritası' },
  about: { path: '/hakkimizda', title: 'AB Yapı | Hakkımızda & Vizyonumuz' },
  contact: { path: '/iletisim', title: 'AB Yapı | İletişim & Teklif Talebi' },
  admin: { path: '/admin', title: 'AB Yapı | Yönetici Paneli & İçerik Yönetimi' },
};

export default function App() {
  const [activeTab, setActiveTab] = useState<string>(() => {
    try {
      const pathToTabMap: Record<string, string> = {
        '/': 'home',
        '/projelerimiz': 'projects',
        '/kentsel-donusum-rehberi': 'guide',
        '/istatistikler': 'stats',
        '/proje-haritasi': 'map',
        '/hakkimizda': 'about',
        '/iletisim': 'contact',
        '/admin': 'admin',
        'projelerimiz': 'projects',
        'kentsel-donusum-rehberi': 'guide',
        'istatistikler': 'stats',
        'proje-haritasi': 'map',
        'hakkimizda': 'about',
        'iletisim': 'contact',
        'admin': 'admin',
        'home': 'home',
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

  const [isAIConsultantOpen, setIsAIConsultantOpen] = useState<boolean>(false);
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

  // Google Analytics 4 page view tracking & URL history sync
  useEffect(() => {
    const meta = TAB_METADATA[activeTab] || {
      path: `/${activeTab}`,
      title: `AB Yapı - ${activeTab}`,
    };
    trackPageView(meta.path, meta.title);
    try {
      window.history.pushState(null, meta.title, meta.path);
      document.title = meta.title;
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
      <div className="min-h-screen flex flex-col bg-[#FAF9F6] text-stone-900 antialiased font-sans">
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
          />
        ) : activeTab === 'map' ? (
          <MapView
            projects={projects}
            setSelectedProject={setSelectedProject}
            setActiveTab={setActiveTab}
            initialNeighborhood={mapNeighborhood}
          />
        ) : activeTab === 'guide' ? (
          <KentselDonusumGuide
            guides={guides}
            rentAssistanceTL={stats.rentAssistancePerMonthTL}
            whatsappNumber={companyInfo.whatsapp}
            openAIConsultant={() => setIsAIConsultantOpen(true)}
          />
        ) : activeTab === 'about' ? (
          <AboutUs companyInfo={companyInfo} setActiveTab={setActiveTab} />
        ) : activeTab === 'contact' ? (
          <Contact companyInfo={companyInfo} onAddInquiry={handleAddInquiry} />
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
            openAIConsultant={() => setIsAIConsultantOpen(true)}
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

      {/* AI Kentsel Dönüşüm Consultant Modal */}
      <AIConsultantModal
        isOpen={isAIConsultantOpen}
        onClose={() => setIsAIConsultantOpen(false)}
        whatsappNumber={companyInfo.whatsapp}
      />

      {/* Corporate Footer */}
      <Footer companyInfo={companyInfo} setActiveTab={setActiveTab} />
      </div>
    </MotionConfig>
  );
}
