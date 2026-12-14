import React, { createContext, useState, useContext, ReactNode, useEffect } from 'react';

export type Language = 'tr' | 'en' | 'ar';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
  isRtl: boolean;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

const translations: Record<Language, Record<string, string>> = {
  tr: {
    // Nav Links
    'nav.home': 'Anasayfa',
    'nav.techniques': 'İnşaat Teknikleri',
    'nav.guide': 'Kentsel Dönüşüm',
    'nav.stats': 'İstatistikler',
    'nav.projects': 'Projelerimiz',
    'nav.map': 'Proje Haritası',
    'nav.about': 'Hakkımızda',
    'nav.contact': 'İletişim',
    'nav.admin': 'Yönetici Paneli',
    'nav.consult': 'Bize Danışın',
    'nav.whatsapp': 'WhatsApp Danışma',
    'nav.callNow': 'Hemen Ara',
    'nav.title': 'İstanbul Kentsel Dönüşüm Uzmanlığı',

    // Hero / Header
    'hero.badge': 'Fatih Kentsel Dönüşüm & İnşaat',
    'hero.title': 'AB Yapı - Fatih Kentsel Dönüşüm ve Güvenli Yapı Çözümleri',
    'hero.desc': '6306 Sayılı Kanun kapsamında Fatih’te kat karşılığı inşaat ve anahtar teslim müteahhitlik hizmeti veriyoruz.',
    'hero.highlight': 'Kendi mahallenizde tamamladığımız yapıları inceleyin.',
    'hero.btnProjects': 'Projelerimiz',
    'hero.btnMap': 'İnteraktif Proje Haritası',
    'hero.btnAI': 'AI Dönüşüm Danışmanı',

    // Stats Bar
    'stats.halfUs': 'Yarısı Bizden Hibe + Kredi + Taşınma',
    'stats.totalProjects': 'Fatih’te Anahtar Teslim Tamamlanan',
    'stats.rentAssistance': 'Bakanlık Güncel Uygulama Esasları',
    'stats.safety': 'C30+ Beton & Radye Temel',
    'stats.safetyTitle': '%100 Güven',

    // Home / Projects section
    'home.projectsTitle': 'Projelerimiz & Şantiyelerimiz',
    'home.projectsSubtitle': 'Fatih’te Tamamlanan Yapılarımız',
    'home.viewAll': 'Tüm Projeleri Gör',
    'home.completed': 'Teslim Edildi',
    'home.ongoing': 'Devam Ediyor',
    'home.direction': 'Yol Tarifi Al',
    'home.map': 'Harita',

    // Footer
    'footer.desc': 'AB Yapı; Fatih ve İstanbul genelinde kentsel dönüşüm, yüksek güvenlikli konut ve ticari projeler üreten kurumsal inşaat firmasıdır.',
    'footer.aboutTitle': 'Hakkımızda & Çalışma İlkelerimiz',
    'footer.quickAccess': 'Hızlı Erişim',
    'footer.serviceTitle': 'Mevzuat & Hizmet',
    'footer.contactTitle': 'İletişim & Merkez',
    'footer.preInquiry': 'Ücretsiz Bina Ön İnceleme Talebi',
    'footer.whatsappLine': 'WhatsApp İletişim Hattı',
    'footer.rights': 'Tüm Hakları Saklıdır.',
    'footer.privacy': 'Gizlilik Politikası',
    'footer.kvkk': 'KVKK Aydınlatma Metni',
    'footer.cookies': 'Çerez Politikası',

    // General Office Translation
    'office.name': 'AB Yapı Kocamustafapaşa Ofisi',
    'office.tag': 'OFİSİMİZ',
  },
  en: {
    // Nav Links
    'nav.home': 'Home',
    'nav.techniques': 'Construction Guide',
    'nav.guide': 'Urban Transformation',
    'nav.stats': 'Statistics',
    'nav.projects': 'Our Projects',
    'nav.map': 'Project Map',
    'nav.about': 'About Us',
    'nav.contact': 'Contact',
    'nav.admin': 'Admin Panel',
    'nav.consult': 'Consult Us',
    'nav.whatsapp': 'WhatsApp Consultant',
    'nav.callNow': 'Call Now',
    'nav.title': 'Istanbul Urban Transformation Expertise',

    // Hero / Header
    'hero.badge': 'Fatih Urban Transformation & Construction',
    'hero.title': 'AB Yapı - Fatih Urban Transformation & Safe Building Solutions',
    'hero.desc': 'Under Law No. 6306, we provide land-share construction and turnkey contracting across Fatih.',
    'hero.highlight': 'See the buildings we have completed in your neighborhood.',
    'hero.btnProjects': 'Our Projects',
    'hero.btnMap': 'Interactive Project Map',
    'hero.btnAI': 'AI Transformation Advisor',

    // Stats Bar
    'stats.halfUs': 'Half is from Us Grant + Credit + Moving',
    'stats.totalProjects': 'Delivered Turnkey in Fatih',
    'stats.rentAssistance': 'Official Ministry Guidelines',
    'stats.safety': 'C30+ Concrete & Raft Foundation',
    'stats.safetyTitle': '100% Secure',

    // Home / Projects section
    'home.projectsTitle': 'Our Projects & Construction Sites',
    'home.projectsSubtitle': 'Our Completed Works in Fatih',
    'home.viewAll': 'View All Projects',
    'home.completed': 'Delivered',
    'home.ongoing': 'Ongoing',
    'home.direction': 'Get Directions',
    'home.map': 'Map',

    // Footer
    'footer.desc': 'AB Yapı is a corporate construction company producing urban transformation, high-security residential and commercial projects in Fatih and across Istanbul.',
    'footer.aboutTitle': 'About Us & Work Principles',
    'footer.quickAccess': 'Quick Access',
    'footer.serviceTitle': 'Legislation & Service',
    'footer.contactTitle': 'Contact & Location',
    'footer.preInquiry': 'Free Building Inspection Request',
    'footer.whatsappLine': 'WhatsApp Support Line',
    'footer.rights': 'All Rights Reserved.',
    'footer.privacy': 'Privacy Policy',
    'footer.kvkk': 'KVKK Clarification Text',
    'footer.cookies': 'Cookie Policy',

    // General Office Translation
    'office.name': 'AB Yapı Kocamustafapaşa Office',
    'office.tag': 'OUR OFFICE',
  },
  ar: {
    // Nav Links
    'nav.home': 'الصفحة الرئيسية',
    'nav.techniques': 'تقنيات البناء',
    'nav.guide': 'التحول الحضري',
    'nav.stats': 'الإحصائيات',
    'nav.projects': 'مشاريعنا',
    'nav.map': 'خريطة المشاريع',
    'nav.about': 'من نحن',
    'nav.contact': 'اتصل بنا',
    'nav.admin': 'لوحة التحكم',
    'nav.consult': 'استشرنا',
    'nav.whatsapp': 'استشارة واتساب',
    'nav.callNow': 'اتصل الآن',
    'nav.title': 'خبرة التحول الحضري في إسطنبول',

    // Hero / Header
    'hero.badge': 'الفاتح للتحول الحضري والبناء',
    'hero.title': 'AB Yapı - التحول الحضري في الفاتح وحلول البناء الآمنة',
    'hero.desc': 'نقدم خدمات البناء بنظام الشراكة والمقاولات تسليم المفتاح في الفاتح وفق القانون رقم 6306.',
    'hero.highlight': 'شاهد المشاريع التي أنجزناها في حيّك.',
    'hero.btnProjects': 'مشاريعنا',
    'hero.btnMap': 'خريطة تفاعلية للمشاريع',
    'hero.btnAI': 'مستشار التحول بالذكاء الاصطناعي',

    // Stats Bar
    'stats.halfUs': 'منحة حكومية وقرض ودعم انتقال',
    'stats.totalProjects': 'تم تسليمها في الفاتح',
    'stats.rentAssistance': 'وفق لوائح الوزارة الرسمية',
    'stats.safety': 'خرسانة C30+ وأساس حصيري',
    'stats.safetyTitle': 'آمن 100%',

    // Home / Projects section
    'home.projectsTitle': 'مشاريعنا ومواقع البناء لدينا',
    'home.projectsSubtitle': 'أعمالنا المنجزة في الفاتح',
    'home.viewAll': 'عرض جميع المشاريع',
    'home.completed': 'تم التسليم',
    'home.ongoing': 'قيد التنفيذ',
    'home.direction': 'احصل على الاتجاهات',
    'home.map': 'الخريطة',

    // Footer
    'footer.desc': 'إيه بي يابي (AB Yapı) هي شركة إنشاءات مؤسسية تنتج مشاريع التحول الحضري والمشاريع السكنية والتجارية عالية الأمان في الفاتح وفي جميع أنحاء إسطنبول.',
    'footer.aboutTitle': 'معلومات عنا ومبادئ العمل',
    'footer.quickAccess': 'وصول سريع',
    'footer.serviceTitle': 'التشريعات والخدمات',
    'footer.contactTitle': 'الاتصال والموقع',
    'footer.preInquiry': 'طلب فحص مبدئي مجاني للمبنى',
    'footer.whatsappLine': 'خط دعم واتساب',
    'footer.rights': 'جميع الحقوق محفوظة.',
    'footer.privacy': 'سياسة الخصوصية',
    'footer.kvkk': 'نص قانون حماية البيانات الشخصية',
    'footer.cookies': 'سياسة ملفات الارتباط',

    // General Office Translation
    'office.name': 'إيه بي يابي مكتب كوجامصطفى باشا',
    'office.tag': 'مكتبنا',
  },
};

export const LanguageProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [language, setLanguage] = useState<Language>(() => {
    try {
      const saved = localStorage.getItem('abyapi_lang');
      if (saved === 'en' || saved === 'ar' || saved === 'tr') return saved;
    } catch {
      // ignore
    }
    return 'tr';
  });

  const isRtl = language === 'ar';

  useEffect(() => {
    try {
      localStorage.setItem('abyapi_lang', language);
    } catch {
      // ignore
    }
    // Update html dir and lang attributes
    document.documentElement.setAttribute('lang', language);
    document.documentElement.setAttribute('dir', isRtl ? 'rtl' : 'ltr');
  }, [language, isRtl]);

  const t = (key: string): string => {
    return translations[language][key] || translations['tr'][key] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t, isRtl }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
