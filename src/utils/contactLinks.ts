import { CompanyInfo } from '../types';
import { Language } from '../context/LanguageContext';

export const getTelHref = (phone: string): string =>
  `tel:${phone.replace(/[^+\d]/g, '')}`;

export const getWhatsAppDigits = (whatsapp: string): string =>
  whatsapp.replace(/[^0-9]/g, '');

export const getWhatsAppUrl = (whatsapp: string, message: string): string => {
  const digits = getWhatsAppDigits(whatsapp) || '905510102200';
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
};

export const getDefaultWhatsAppMessage = (language: Language): string => {
  if (language === 'ar') {
    return 'مرحباً AB Yapı، أرغب في الحصول على معلومات حول التحول الحضري وفحص المبنى المجاني.';
  }
  if (language === 'en') {
    return 'Hello AB Yapı, I would like information regarding urban transformation and a free building inspection.';
  }
  return 'Merhaba AB Yapı, kentsel dönüşüm ve ücretsiz bina ön inceleme hakkında bilgi almak istiyorum.';
};

export const getFooterWhatsAppMessage = (language: Language): string => {
  if (language === 'ar') {
    return 'مرحباً، أرغب في الحصول على معلومات حول AB Yapı.';
  }
  if (language === 'en') {
    return 'Hello, I would like to get information about AB Yapı.';
  }
  return 'Merhaba, AB Yapı hakkında bilgi almak istiyorum.';
};

export const getOfficeDirectionsUrl = (companyInfo: CompanyInfo): string => {
  const coordMatch = companyInfo.mapEmbedUrl?.match(/q=([-\d.]+,[-\d.]+)/);
  if (coordMatch && coordMatch[1]) {
    return `https://www.google.com/maps/dir/?api=1&destination=${coordMatch[1]}`;
  }
  const addressQuery = `${companyInfo.address}, ${companyInfo.district}, ${companyInfo.city}`;
  return `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(addressQuery)}`;
};

export const getLineRoleLabels = (language: Language) => {
  if (language === 'ar') {
    return {
      primary: 'هاتف وواتساب',
      callOnly: 'للاتصال فقط',
      directions: 'احصل على الاتجاهات',
    };
  }
  if (language === 'en') {
    return {
      primary: 'Phone & WhatsApp',
      callOnly: 'Call Only',
      directions: 'Get Directions',
    };
  }
  return {
    primary: 'Telefon & WhatsApp',
    callOnly: 'Yalnızca Arama',
    directions: 'Yol Tarifi Al',
  };
};
