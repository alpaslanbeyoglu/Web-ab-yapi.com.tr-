import React from 'react';
import { WifiOff } from 'lucide-react';
import { useOnlineStatus } from '../hooks/usePWAInstall';
import { useLanguage } from '../context/LanguageContext';

export const OfflineIndicator: React.FC = () => {
  const isOnline = useOnlineStatus();
  const { language } = useLanguage();

  if (isOnline) return null;

  const message =
    language === 'ar'
      ? 'أنت غير متصل بالإنترنت — يتم عرض البيانات المحفوظة مؤقتاً.'
      : language === 'en'
      ? 'Offline mode — showing cached project and guide information.'
      : 'Çevrimdışı mod — önbellekteki proje ve mevzuat bilgileri görüntüleniyor.';

  return (
    <div
      role="status"
      aria-live="polite"
      className="bg-amber-600 text-white text-xs font-medium px-4 py-2 text-center flex items-center justify-center gap-2 border-b border-amber-700"
    >
      <WifiOff className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
      <span>{message}</span>
    </div>
  );
};
