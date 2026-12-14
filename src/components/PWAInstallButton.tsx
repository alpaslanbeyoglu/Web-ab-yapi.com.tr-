import React, { useState } from 'react';
import { Download, Smartphone, Share, PlusSquare, X } from 'lucide-react';
import { usePWAInstall } from '../hooks/usePWAInstall';
import { useLanguage } from '../context/LanguageContext';

interface PWAInstallButtonProps {
  variant?: 'footer' | 'drawer';
}

export const PWAInstallButton: React.FC<PWAInstallButtonProps> = ({ variant = 'footer' }) => {
  const { canNativeInstall, isInstalled, isIOS, promptInstall } = usePWAInstall();
  const [showInstructions, setShowInstructions] = useState(false);
  const { language } = useLanguage();

  if (isInstalled) return null;

  const copy = {
    tr: {
      button: 'Uygulamayı Yükle (PWA)',
      drawerButton: 'Telefonunuza Uygulama Olarak Ekleyin',
      title: 'AB Yapı Mobil Uygulama Kurulumu',
      subtitle: 'Hızlı erişim ve çevrimdışı inceleme için cihazınızın ana ekranına ekleyin.',
      iosStep1: '1. Tarayıcınızın alt veya üst çubuğundaki "Paylaş" simgesine dokunun.',
      iosStep2: '2. Menüden "Ana Ekrana Ekle" (Add to Home Screen) seçeneğini seçip onaylayın.',
      genericStep: 'Tarayıcı adres çubuğundaki kurulum simgesini veya menüden "Uygulamayı Yükle / Ana Ekrana Ekle" seçeneğini kullanabilirsiniz.',
      close: 'Kapat',
    },
    en: {
      button: 'Install App (PWA)',
      drawerButton: 'Add App to Home Screen',
      title: 'Install AB Yapı Mobile App',
      subtitle: 'Add to your home screen for quick launch and offline access.',
      iosStep1: '1. Tap the "Share" icon in your Safari toolbar.',
      iosStep2: '2. Scroll down and tap "Add to Home Screen", then confirm.',
      genericStep: 'Use the install icon in your browser address bar or choose "Install App / Add to Home Screen" from the browser menu.',
      close: 'Close',
    },
    ar: {
      button: 'تثبيت التطبيق (PWA)',
      drawerButton: 'أضف التطبيق إلى الشاشة الرئيسية',
      title: 'تثبيت تطبيق AB Yapı',
      subtitle: 'أضف التطبيق إلى شاشتك الرئيسية للوصول السريع والتصفح دون اتصال.',
      iosStep1: '1. اضغط على أيقونة "مشاركة" (Share) في شريط متصفح Safari.',
      iosStep2: '2. اختر "إضافة إلى الشاشة الرئيسية" (Add to Home Screen) ثم أكد.',
      genericStep: 'استخدم أيقونة التثبيت في شريط العناوين أو اختر "تثبيت التطبيق" من قائمة المتصفح.',
      close: 'إغلاق',
    },
  }[language] || {
    button: 'Uygulamayı Yükle (PWA)',
    drawerButton: 'Telefonunuza Uygulama Olarak Ekleyin',
    title: 'AB Yapı Mobil Uygulama Kurulumu',
    subtitle: 'Hızlı erişim ve çevrimdışı inceleme için cihazınızın ana ekranına ekleyin.',
    iosStep1: '1. Tarayıcınızın alt veya üst çubuğundaki "Paylaş" simgesine dokunun.',
    iosStep2: '2. Menüden "Ana Ekrana Ekle" (Add to Home Screen) seçeneğini seçip onaylayın.',
    genericStep: 'Tarayıcı adres çubuğundaki kurulum simgesini veya menüden "Uygulamayı Yükle / Ana Ekrana Ekle" seçeneğini kullanabilirsiniz.',
    close: 'Kapat',
  };

  const handleClick = async () => {
    if (canNativeInstall) {
      const outcome = await promptInstall();
      if (outcome === 'unavailable') {
        setShowInstructions(true);
      }
    } else {
      setShowInstructions(true);
    }
  };

  return (
    <>
      {variant === 'drawer' ? (
        <button
          onClick={handleClick}
          className="w-full text-left px-3.5 py-2.5 rounded-lg text-xs font-semibold bg-stone-900 text-stone-100 hover:bg-stone-800 transition-colors cursor-pointer flex items-center justify-between"
        >
          <span className="inline-flex items-center gap-2">
            <Smartphone className="w-4 h-4 text-amber-400" aria-hidden="true" />
            <span>{copy.drawerButton}</span>
          </span>
          <Download className="w-3.5 h-3.5 text-stone-400" aria-hidden="true" />
        </button>
      ) : (
        <button
          onClick={handleClick}
          className="inline-flex items-center gap-2 bg-stone-900 hover:bg-stone-800 text-stone-100 border border-stone-700 font-semibold text-xs px-4 py-2.5 rounded-lg transition-colors cursor-pointer"
        >
          <Download className="w-3.5 h-3.5 text-amber-400" aria-hidden="true" />
          <span>{copy.button}</span>
        </button>
      )}

      {showInstructions && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-950/80 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="pwa-install-modal-title"
        >
          <div className="bg-stone-900 border border-stone-800 text-stone-100 rounded-2xl shadow-2xl max-w-md w-full overflow-hidden">
            <div className="p-5 border-b border-stone-800 flex items-center justify-between bg-[#111315]">
              <div className="flex items-center gap-2.5">
                <Smartphone className="w-4 h-4 text-amber-500" aria-hidden="true" />
                <h3 id="pwa-install-modal-title" className="font-semibold text-sm text-white">
                  {copy.title}
                </h3>
              </div>
              <button
                onClick={() => setShowInstructions(false)}
                className="w-8 h-8 rounded-lg bg-stone-800 hover:bg-stone-700 text-stone-300 hover:text-white flex items-center justify-center transition-colors cursor-pointer"
                aria-label={copy.close}
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-5 space-y-4 text-xs text-stone-300 leading-relaxed">
              <p className="text-stone-400">{copy.subtitle}</p>
              {isIOS ? (
                <div className="space-y-3 bg-[#111315] border border-stone-800 rounded-xl p-4">
                  <div className="flex items-start gap-2.5">
                    <Share className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{copy.iosStep1}</span>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <PlusSquare className="w-4 h-4 text-teal-400 shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{copy.iosStep2}</span>
                  </div>
                </div>
              ) : (
                <div className="bg-[#111315] border border-stone-800 rounded-xl p-4 flex items-start gap-2.5">
                  <Download className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{copy.genericStep}</span>
                </div>
              )}
            </div>

            <div className="p-4 bg-[#111315] border-t border-stone-800 flex justify-end">
              <button
                onClick={() => setShowInstructions(false)}
                className="px-4 py-2 bg-amber-600 hover:bg-amber-500 text-white font-semibold text-xs rounded-lg transition-colors cursor-pointer"
              >
                {copy.close}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
