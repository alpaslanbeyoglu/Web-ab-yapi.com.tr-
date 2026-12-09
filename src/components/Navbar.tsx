import React, { useState } from 'react';
import { Logo } from './Logo';
import { PWAInstallButton } from './PWAInstallButton';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

interface NavbarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  whatsappNumber: string;
  phoneNumber: string;
  logoUrl?: string;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  setActiveTab,
  logoUrl,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { language, setLanguage, t } = useLanguage();

  const navLinks = [
    { id: 'home', label: t('nav.home') },
    { id: 'guide', label: t('nav.guide') },
    { id: 'projects', label: t('nav.projects') },
    { id: 'map', label: t('nav.map') },
    { id: 'stats', label: t('nav.stats') },
    { id: 'about', label: t('nav.about') },
  ];

  const handleNavClick = (id: string) => {
    setActiveTab(id);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="sticky top-0 z-50 bg-[#FAF9F6]/95 backdrop-blur-md border-b border-stone-200/90">
      <div className="max-w-7xl mx-auto px-4 md:px-8 h-16 md:h-20 flex items-center justify-between gap-8">
        {/* Zone 1: Brand Wordmark */}
        <button
          onClick={() => handleNavClick('home')}
          className="text-left focus-visible:outline-2 focus-visible:outline-teal-700 rounded-md shrink-0 cursor-pointer"
          aria-label="AB Yapı Anasayfa"
        >
          <Logo variant="full" size="sm" logoUrl={logoUrl} />
        </button>

        {/* Zone 2: Clean Typographic Navigation Links */}
        <nav className="hidden lg:flex items-center gap-6" aria-label="Ana Navigasyon">
          {navLinks.map((link) => {
            const isActive = activeTab === link.id;
            return (
              <button
                key={link.id}
                onClick={() => handleNavClick(link.id)}
                className={`relative py-2 text-sm font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-teal-700 rounded-sm ${
                  isActive
                    ? 'text-stone-950 font-semibold'
                    : 'text-stone-600 hover:text-stone-950'
                }`}
              >
                {link.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute bottom-0 left-0 right-0 h-0.5 bg-teal-800"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Single Primary Action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            onClick={() => handleNavClick('contact')}
            className="hidden sm:inline-flex items-center gap-1.5 bg-stone-950 hover:bg-teal-900 text-stone-50 text-xs font-semibold px-4 py-2.5 rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-teal-700"
          >
            <span>{t('nav.contact')}</span>
            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
          </button>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2.5 text-stone-800 hover:text-stone-950 rounded-lg focus-visible:outline-2 focus-visible:outline-teal-700 cursor-pointer"
            aria-label={mobileMenuOpen ? 'Menüyü Kapat' : 'Menüyü Aç'}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#FAF9F6] border-b border-stone-200 px-4 py-4 space-y-1 shadow-lg animate-fadeIn">
          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => handleNavClick(link.id)}
              className={`w-full text-left px-3.5 py-3 rounded-lg text-sm font-medium transition-colors cursor-pointer ${
                activeTab === link.id
                  ? 'bg-stone-900 text-stone-50 font-semibold'
                  : 'text-stone-700 hover:bg-stone-200/60'
              }`}
            >
              {link.label}
            </button>
          ))}
          <button
            onClick={() => handleNavClick('contact')}
            className="w-full text-left px-3.5 py-3 rounded-lg text-sm font-semibold bg-teal-800 text-white cursor-pointer flex items-center justify-between"
          >
            <span>{t('nav.contact')}</span>
            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </button>

          <div className="pt-1">
            <PWAInstallButton variant="drawer" />
          </div>

          <div className="pt-3 mt-2 border-t border-stone-200 flex items-center gap-2">
            <span className="text-xs text-stone-500 font-medium">Dil:</span>
            {(['tr', 'en', 'ar'] as const).map((lang) => (
              <button
                key={lang}
                onClick={() => setLanguage(lang)}
                className={`px-2.5 py-1.5 rounded-md text-xs font-semibold cursor-pointer ${
                  language === lang
                    ? 'bg-stone-900 text-white'
                    : 'bg-stone-200/70 text-stone-700 hover:bg-stone-200'
                }`}
              >
                {lang === 'ar' ? 'العربية' : lang.toUpperCase()}
              </button>
            ))}
          </div>
        </div>
      )}
    </header>
  );
};
