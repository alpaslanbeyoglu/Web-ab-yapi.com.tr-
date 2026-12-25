import React, { useState, useEffect } from 'react';
import { Logo } from './Logo';
import { PWAInstallButton } from './PWAInstallButton';
import { Menu, X, PhoneCall, ArrowUpRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useScrollHeaderState } from '../hooks/useScrollMotion';
import { trackPhoneClick } from '../utils/analytics';
import { getTelHref } from '../utils/contactLinks';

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
  phoneNumber,
  logoUrl,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { language, setLanguage, t } = useLanguage();
  const { isScrolled, isHidden } = useScrollHeaderState(mobileMenuOpen);
  const [isHeaderTransitioning, setIsHeaderTransitioning] = useState(false);

  // Only apply will-change: transform during active header hide/show transition
  useEffect(() => {
    setIsHeaderTransitioning(true);
    const timer = window.setTimeout(() => setIsHeaderTransitioning(false), 360);
    return () => window.clearTimeout(timer);
  }, [isHidden]);

  const telHref = getTelHref(phoneNumber);

  const navLinks = [
    { id: 'home', label: t('nav.home') },
    { id: 'techniques', label: t('nav.techniques') },
    { id: 'guide', label: t('nav.guide') },
    { id: 'projects', label: t('nav.projects') },
    { id: 'map', label: t('nav.map') },
    { id: 'stats', label: t('nav.stats') },
    { id: 'about', label: t('nav.about') },
    { id: 'contact', label: t('nav.contact') },
  ];

  const handleNavClick = (id: string) => {
    setActiveTab(id);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header
      className={`sticky top-0 z-50 text-stone-100 border-b transition-[transform,background-color,box-shadow,border-color] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
        isScrolled
          ? 'bg-[#1A1C1E]/88 backdrop-blur-md shadow-[0_10px_30px_rgba(0,0,0,0.32)] border-stone-800/90'
          : 'bg-[#1A1C1E] border-stone-800/60'
      }`}
      style={{
        transform: isHidden ? 'translate3d(0, -100%, 0)' : 'translate3d(0, 0, 0)',
        willChange: isHeaderTransitioning ? 'transform' : 'auto',
      }}
    >
      <div className="max-w-7xl mx-auto px-3.5 sm:px-6 md:px-8 h-16 md:h-20 flex items-center justify-between gap-3 md:gap-6">
        {/* Zone 1: Transparent Brand Logo on Dark Header */}
        <button
          onClick={() => handleNavClick('home')}
          className="text-left focus-visible:outline-2 focus-visible:outline-amber-500 rounded-md shrink-0 cursor-pointer py-1 press-feedback"
          aria-label="AB Yapı Anasayfa"
        >
          <Logo variant="light" size="sm" logoUrl={logoUrl} />
        </button>

        {/* Zone 2: Clean Typographic Navigation Links */}
        <nav className="hidden lg:flex items-center gap-3 xl:gap-5" aria-label="Ana Navigasyon">
          {navLinks.map((link) => {
            const isActive = activeTab === link.id;
            return (
              <button
                key={link.id}
                onClick={() => handleNavClick(link.id)}
                className={`relative py-2 text-[12px] xl:text-[13px] font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-amber-500 rounded-sm press-feedback ${
                  isActive
                    ? 'text-white font-semibold'
                    : 'text-stone-400 hover:text-stone-100'
                }`}
              >
                {link.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute bottom-0 left-0 right-0 h-0.5 bg-amber-500"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Direct Call CTA + Mobile Menu Toggle */}
        <div className="flex items-center gap-2 shrink-0">
          <a
            href={telHref}
            onClick={() => trackPhoneClick('navbar_call')}
            className="inline-flex items-center justify-center gap-1.5 bg-amber-600 hover:bg-amber-500 text-white text-xs font-semibold px-3 sm:px-4 min-h-[40px] sm:min-h-[44px] rounded-lg whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-amber-400 press-feedback"
            aria-label={`${t('nav.callNow')} ${phoneNumber}`}
          >
            <PhoneCall className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>{t('nav.callNow')}</span>
          </a>

          {/* Mobile Menu Toggle (>= 44px touch target) */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden min-w-[44px] min-h-[44px] flex items-center justify-center text-stone-200 hover:text-white hover:bg-stone-800 rounded-lg focus-visible:outline-2 focus-visible:outline-amber-500 cursor-pointer press-feedback"
            aria-label={mobileMenuOpen ? 'Menüyü Kapat' : 'Menüyü Aç'}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Dark Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#1A1C1E] border-b border-stone-800 px-4 py-4 space-y-1.5 shadow-2xl animate-fadeIn">
          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => handleNavClick(link.id)}
              className={`w-full text-left px-4 min-h-[48px] rounded-xl text-sm font-medium cursor-pointer flex items-center press-feedback ${
                activeTab === link.id
                  ? 'bg-stone-800 text-amber-400 font-semibold'
                  : 'text-stone-300 hover:bg-stone-800/70 hover:text-white'
              }`}
            >
              {link.label}
            </button>
          ))}

          <div className="pt-2 space-y-2 border-t border-stone-800">
            <a
              href={telHref}
              onClick={() => trackPhoneClick('mobile_drawer_call')}
              className="w-full px-4 min-h-[48px] rounded-xl text-sm font-semibold bg-amber-600 hover:bg-amber-500 text-white cursor-pointer flex items-center justify-between press-feedback"
            >
              <span className="inline-flex items-center gap-2">
                <PhoneCall className="w-4 h-4" aria-hidden="true" />
                <span>{t('nav.callNow')}</span>
              </span>
              <span className="text-xs text-amber-100 tabular-nums">{phoneNumber}</span>
            </a>

            <button
              onClick={() => handleNavClick('contact')}
              className="w-full text-left px-4 min-h-[48px] rounded-xl text-sm font-semibold border border-amber-500/70 text-amber-400 hover:bg-amber-500/10 cursor-pointer flex items-center justify-between press-feedback"
            >
              <span>{t('nav.contact')}</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </button>

            <PWAInstallButton variant="drawer" />
          </div>

          <div className="pt-3 mt-2 border-t border-stone-800 flex items-center gap-2">
            <span className="text-xs text-stone-400 font-medium">Dil:</span>
            {(['tr', 'en', 'ar'] as const).map((lang) => (
              <button
                key={lang}
                onClick={() => setLanguage(lang)}
                className={`px-3 min-h-[36px] rounded-lg text-xs font-semibold cursor-pointer press-feedback ${
                  language === lang
                    ? 'bg-amber-600 text-white'
                    : 'bg-stone-800 text-stone-300 hover:bg-stone-700'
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
