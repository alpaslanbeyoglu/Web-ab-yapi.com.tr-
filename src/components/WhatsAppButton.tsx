import React from 'react';
import { trackWhatsAppClick } from '../utils/analytics';
import { useLanguage } from '../context/LanguageContext';
import { getDefaultWhatsAppMessage, getWhatsAppUrl } from '../utils/contactLinks';

// WhatsApp telefon numarasını değiştirmek için yalnızca bu değişkeni güncelleyin (ülke kodu ile, boşluksuz):
const WHATSAPP_PHONE_NUMBER = '905510102200';

interface WhatsAppButtonProps {
  whatsappNumber?: string;
}

export const WhatsAppButton: React.FC<WhatsAppButtonProps> = ({ whatsappNumber }) => {
  const { language } = useLanguage();
  const message = getDefaultWhatsAppMessage(language);
  const whatsappUrl = getWhatsAppUrl(whatsappNumber || WHATSAPP_PHONE_NUMBER, message);

  const label =
    language === 'ar'
      ? 'راسل AB Yapı عبر واتساب'
      : language === 'en'
      ? 'Message AB Yapı on WhatsApp'
      : "WhatsApp ile AB Yapı'ya Yazın";

  const title =
    language === 'ar'
      ? 'محادثة عبر واتساب'
      : language === 'en'
      ? 'Chat on WhatsApp'
      : 'WhatsApp ile Yazışın';

  return (
    <div className="fixed bottom-5 right-4 sm:right-6 z-50 select-none">
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => trackWhatsAppClick('floating_whatsapp_direct', 'direct_chat')}
        aria-label={label}
        title={title}
        className="inline-flex items-center justify-center gap-2.5 bg-[#25D366] hover:bg-[#1EBE5D] active:scale-95 text-white min-w-[56px] min-h-[56px] sm:px-5 rounded-full shadow-[0_10px_28px_rgba(37,211,102,0.42)] border border-white/20 transition-all duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-400"
      >
        {/* Official WhatsApp SVG Icon */}
        <svg
          viewBox="0 0 32 32"
          className="w-7 h-7 fill-current shrink-0"
          aria-hidden="true"
        >
          <path d="M16.002 3.2C8.94 3.2 3.2 8.94 3.2 16c0 2.26.59 4.46 1.71 6.4L3.1 28.9l6.67-1.75a12.74 12.74 0 0 0 6.23 1.62h.01c7.06 0 12.8-5.74 12.8-12.78 0-3.42-1.33-6.63-3.75-9.04A12.7 12.7 0 0 0 16.002 3.2Zm0 23.4h-.01a10.6 10.6 0 0 1-5.41-1.48l-.39-.23-3.96 1.04 1.06-3.86-.25-.4a10.56 10.56 0 0 1-1.63-5.67c0-5.85 4.76-10.61 10.6-10.61 2.83 0 5.49 1.1 7.49 3.11a10.54 10.54 0 0 1 3.1 7.5c0 5.85-4.76 10.6-10.6 10.6Zm5.81-7.94c-.32-.16-1.88-.93-2.17-1.03-.29-.11-.5-.16-.72.16-.21.32-.82 1.03-1.01 1.24-.19.21-.37.24-.69.08-.32-.16-1.34-.49-2.56-1.58-.95-.84-1.59-1.88-1.77-2.2-.19-.32-.02-.49.14-.65.14-.14.32-.37.48-.56.16-.19.21-.32.32-.53.11-.21.05-.4-.03-.56-.08-.16-.72-1.73-.98-2.37-.26-.62-.52-.54-.72-.55h-.61c-.21 0-.56.08-.85.4-.29.32-1.11 1.09-1.11 2.65 0 1.56 1.14 3.07 1.3 3.29.16.21 2.24 3.42 5.43 4.8.76.33 1.35.52 1.81.67.76.24 1.46.21 2.01.13.61-.09 1.88-.77 2.15-1.51.26-.74.26-1.38.18-1.51-.08-.13-.29-.21-.61-.37Z" />
        </svg>
        <span className="hidden sm:inline font-bold text-sm tracking-tight whitespace-nowrap">
          WhatsApp
        </span>
      </a>
    </div>
  );
};
