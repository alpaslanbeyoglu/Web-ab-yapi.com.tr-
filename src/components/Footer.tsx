import React, { useState } from 'react';
import { Logo } from './Logo';
import { PWAInstallButton } from './PWAInstallButton';
import { CompanyInfo } from '../types';
import { useLanguage } from '../context/LanguageContext';
import { MapPin, Phone, Mail, Clock, MessageSquare, ShieldCheck, X, FileText, Lock, Navigation } from 'lucide-react';
import { trackPhoneClick, trackWhatsAppClick } from '../utils/analytics';
import {
  getFooterWhatsAppMessage,
  getLineRoleLabels,
  getOfficeDirectionsUrl,
  getTelHref,
  getWhatsAppUrl,
} from '../utils/contactLinks';

interface FooterProps {
  companyInfo: CompanyInfo;
  setActiveTab: (tab: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ companyInfo, setActiveTab }) => {
  const [activeModal, setActiveModal] = useState<'privacy' | 'kvkk' | 'cookies' | null>(null);
  const { language, setLanguage } = useLanguage();
  const lineLabels = getLineRoleLabels(language);
  const directionsUrl = getOfficeDirectionsUrl(companyInfo);
  const whatsappUrl = getWhatsAppUrl(companyInfo.whatsapp, getFooterWhatsAppMessage(language));

  const footerTranslations = {
    tr: {
      desc: 'AB Yapı; Fatih ve İstanbul genelinde 6306 Sayılı Kanun kapsamında kentsel dönüşüm, kat karşılığı inşaat ve anahtar teslim müteahhitlik hizmetleri sunan kurumsal yapı firmasıdır.',
      lineage: 'AB Yapı, bir Beyoğlu İnşaat kuruluşudur.',
      badge: '6306 Sayılı Kanun & TBDY 2018 Uyumlu Müteahhitlik',
      titleQuick: 'Hızlı Erişim',
      titleService: 'Mevzuat & Hizmet',
      titleContact: 'İletişim & Merkez',
      linkHome: 'Anasayfa',
      linkTechniques: 'İnşaat Teknikleri & SSS',
      linkProjects: 'Projelerimiz',
      linkMap: 'Proje Haritası',
      linkStats: 'İstanbul İstatistikleri',
      linkGuide: 'Kentsel Dönüşüm Rehberi',
      leg1: '6306 Sayılı Kanun %50+1 Çoğunluk',
      leg2: 'Yarısı Bizden Hibe & Kredi Rehberi',
      leg3: 'Hakkımızda & Teknik Standartlar',
      leg4: 'Ücretsiz Bina Ön İnceleme Talebi',
      btnWhatsapp: 'WhatsApp İletişim Hattı',
      allRights: 'Tüm Hakları Saklıdır.',
      privacyTitle: 'Gizlilik Politikası',
      kvkkTitle: 'KVKK Aydınlatma Metni',
      cookiesTitle: 'Çerez Politikası',
      btnClose: 'Anladım & Kapat',
      adminPanel: 'Yönetici Paneli',
      adminPanelTitle: 'Yönetici Paneli Girişi',
      hours: companyInfo.workingHours,
    },
    en: {
      desc: 'AB Yapı is a corporate construction company offering urban transformation, land-share construction, and turnkey contracting under Law No. 6306 in Fatih and Istanbul.',
      lineage: 'AB Yapı is a Beyoğlu İnşaat company.',
      badge: 'Law No. 6306 & TBDY 2018 Compliant Contracting',
      titleQuick: 'Quick Access',
      titleService: 'Legislation & Service',
      titleContact: 'Contact & Location',
      linkHome: 'Home',
      linkTechniques: 'Construction Guide & FAQ',
      linkProjects: 'Our Projects',
      linkMap: 'Project Map',
      linkStats: 'Istanbul Statistics',
      linkGuide: 'Urban Transformation Guide',
      leg1: 'Law No. 6306 50%+1 Majority',
      leg2: 'Half Is From Us Grant & Loan Guide',
      leg3: 'About Us & Technical Standards',
      leg4: 'Free Building Inspection Request',
      btnWhatsapp: 'WhatsApp Support Line',
      allRights: 'All Rights Reserved.',
      privacyTitle: 'Privacy Policy',
      kvkkTitle: 'KVKK Clarification Text',
      cookiesTitle: 'Cookie Policy',
      btnClose: 'Understood & Close',
      adminPanel: 'Admin Panel',
      adminPanelTitle: 'Admin Panel Login',
      hours: 'Monday - Saturday: 08:30 - 18:30',
    },
    ar: {
      desc: 'شركة AB Yapı هي شركة إنشاءات مؤسسية تقدم خدمات التحول الحضري والبناء بنظام الشراكة والمقاولات تسليم المفتاح وفق القانون رقم 6306 في الفاتح وإسطنبول.',
      lineage: 'AB Yapı هي إحدى شركات Beyoğlu İnşaat.',
      badge: 'مقاولات متوافقة مع القانون رقم 6306 ومعايير الزلازل TBDY 2018',
      titleQuick: 'وصول سريع',
      titleService: 'التشريعات والخدمات',
      titleContact: 'الاتصال والموقع',
      linkHome: 'الصفحة الرئيسية',
      linkTechniques: 'تقنيات البناء والأسئلة الشائعة',
      linkProjects: 'مشاريعنا',
      linkMap: 'خريطة المشاريع',
      linkStats: 'إحصاءات إسطنبول',
      linkGuide: 'دليل التحول الحضري',
      leg1: 'أغلبية 50%+1 في القانون رقم 6306',
      leg2: 'دليل منحة وقرض النصف علينا',
      leg3: 'من نحن والمعايير الفنية',
      leg4: 'طلب فحص مبدئي مجاني للمبنى',
      btnWhatsapp: 'خط دعم واتساب',
      allRights: 'جميع الحقوق محفوظة.',
      privacyTitle: 'سياسة الخصوصية',
      kvkkTitle: 'نص قانون حماية البيانات الشخصية',
      cookiesTitle: 'سياسة ملفات الارتباط',
      btnClose: 'موافق وإغلاق',
      adminPanel: 'لوحة التحكم',
      adminPanelTitle: 'دخول لوحة التحكم',
      hours: 'الاثنين - السبت: 08:30 - 18:30',
    },
  };

  const activeTrans = footerTranslations[language] || footerTranslations['tr'];

  const policyContents = {
    privacy: {
      title: activeTrans.privacyTitle,
      content: language === 'ar' ? `نحن في شركة AB Yapı (${companyInfo.fullName || 'Alpaslan Beyoğlu Yapı Ltd. Şti.'} - ${companyInfo.domain}) نولي أهمية قصوى لخصوصية زوارنا وعملائنا.

1. البيانات التي يتم جمعها: يتم معالجة نماذج الاتصال، المكالمات الهاتفية، وطلبات الواتساب التي تشاركها عبر موقعنا الإلكتروني فقط لأغراض التحول الحضري والاستشارات الإنشائية.
2. أطراف ثالثة: لا يتم مشاركة معلوماتك أو بيعها لأي جهة خارجية أو منظمات إعلانية تحت أي ظرف من الظروف.
3. الأمان: موقعنا محمي ببروتوكولات تشفير SSL/TLS ومعايير أمان الويب الحديثة.` : language === 'en' ? `As AB Yapı (${companyInfo.fullName || 'Alpaslan Beyoğlu Yapı Ltd. Şti.'} - ${companyInfo.domain}), we attach great importance to the privacy of our visitors and customers.

1. Collected Data: Contact forms, telephone and WhatsApp requests shared on our website are only processed for urban transformation and construction consultancy.
2. Third Parties: Under no circumstances will your information be shared with or sold to third parties or advertising organizations.
3. Security: Our website is protected by SSL/TLS encryption protocols and up-to-date web security standards.` : `AB Yapı (${companyInfo.fullName || 'Alpaslan Beyoğlu Yapı Ltd. Şti.'} - ${companyInfo.domain}) olarak ziyaretçilerimizin ve müşterilerimizin gizliliğine azami önem vermekteyiz.

1. Toplanan Veriler: Web sitemiz üzerinden paylaştığınız iletişim formları, telefon ve WhatsApp talepleri yalnızca kentsel dönüşüm ve inşaat danışmanlığı amacıyla işlenir.
2. Üçüncü Taraflar: Bilgileriniz hiçbir koşulda üçüncü şahıs veya reklam kuruluşlarıyla paylaşılmaz ya da satılmaz.
3. Güvenlik: Web sitemiz SSL/TLS şifreleme protokolleri ve güncel web güvenlik standartları ile korunmaktadır.`,
    },
    kvkk: {
      title: activeTrans.kvkkTitle,
      content: language === 'ar' ? `الإفصاح بموجب قانون حماية البيانات الشخصية رقم 6698 (KVKK):

مسؤول البيانات: ${companyInfo.fullName || 'Alpaslan Beyoğlu Yapı Ltd. Şti.'} (الفاتح / إسطنبول)

يتم معالجة بياناتك الشخصية (الاسم، اللقب، الهاتف، العنوان، معلومات المبنى) من أجل الرد على طلبات الفحص المبدئي للمبنى بموجب قانون التحول الحضري رقم 6306، وتسيير عمليات تحديد الحقوق والاتصال المباشر معك.

حقوقك: بموجب المادة 11 من القانون، يمكنك التقدم بطلب لشركتنا في أي وقت لطلب حذف بياناتك أو تصحيحها أو معرفة الغرض من معالجتها.` : language === 'en' ? `Information under Personal Data Protection Law No. 6698 (KVKK):

Data Controller: ${companyInfo.fullName || 'Alpaslan Beyoğlu Yapı Ltd. Şti.'} (Fatih / Istanbul)

Your personal data (name, surname, telephone, address, building info) is processed to respond to your preliminary building inspection requests under Urban Transformation Law No. 6306, manage right ownership processes, and communicate directly with you.

Your Rights: In accordance with Article 11 of the Law, you can apply to our company at any time to request the deletion or correction of your data, or to learn the purpose of processing.` : `6698 Sayılı Kişisel Verilerin Korunması Kanunu (KVKK) Kapsamında Bilgilendirme:

Veri Sorumlusu: ${companyInfo.fullName || 'Alpaslan Beyoğlu Yapı Ltd. Şti.'} (Fatih / İstanbul)

Kişisel verileriniz (ad, soyad, telefon, adres, bina bilgisi); 6306 Sayılı Kentsel Dönüşüm Kanunu kapsamındaki bina ön inceleme taleplerinizi yanıtlamak, hak sahipliği tespit süreçlerini yürütmek ve sizinle doğrudan kurumsal iletişim kurmak amacıyla işlenmektedir.

Haklarınız: Kanun'un 11. maddesi uyarınca dilediğiniz zaman şirketimize başvurarak verilerinizin silinmesini, düzeltilmesini veya işlenme amacını öğrenmeyi talep edebilirsiniz.`,
    },
    cookies: {
      title: activeTrans.cookiesTitle,
      content: language === 'ar' ? `يتم استخدام ملفات الارتباط (Cookies) الأساسية على موقعنا الإلكتروني من أجل تحسين تجربة المستخدم وتحسين أداء الصفحة.

1. ملفات الارتباط الإلزامية: مطلوبة للتشغيل الآمن والصحيح للموقع.
2. ملفات الارتباط التحليلية: تُستخدم لقياس حركة الزوار بشكل مجهول وتحليل أكثر المشاريع تصفحًا.
3. ملفات الارتباط التفضيلية: تتيح لنا تذكر تفضيلات اللغة والمظهر الخاصة بك.

يمكنك تغيير تفضيلات ملفات الارتباط الخاصة بك أو حذفها في أي وقت من إعدادات المتصفح الخاص بك.` : language === 'en' ? `Basic cookies are used on our website to improve the user experience and optimize page performance.

1. Essential Cookies: Required for the safe and correct operation of the website.
2. Analytical Cookies: Used to anonymously measure visitor traffic and the most viewed projects.
3. Preference Cookies: Allow us to remember your language and theme preferences.

You can change or delete your cookie preferences at any time from your browser settings.` : `Web sitemizde kullanıcı deneyimini iyileştirmek ve sayfa performansını optimize etmek amacıyla temel düzeyde çerezler kullanılmaktadır.

1. Zorunlu Çerezler: Sayfanın güvenli ve doğru çalışması için gereklidir.
2. Analitik Çerezler: Ziyaretçi trafiğini ve en çok incelenen projeleri anonim olarak ölçümlemek amacıyla kullanılır.
3. Tercih Çerezleri: Dil ve tema tercihlerinizi hatırlamamızı sağlar.

Tarayıcı ayarlarınızdan çerez tercihlerinizi dilediğiniz zaman değiştirebilir veya silebilirsiniz.`,
    },
  };

  return (
    <>
      <footer className="bg-[#1A1C1E] text-stone-300 border-t border-stone-800 pt-14 pb-24 sm:pb-28 relative z-20">
        <div className="max-w-7xl mx-auto px-4 md:px-8 space-y-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-10">
            {/* Brand Column */}
            <div className="lg:col-span-4 space-y-4">
              <Logo variant="light" size="lg" logoUrl={companyInfo.logoUrl} />
              <p className="text-xs text-stone-400 leading-relaxed max-w-sm mt-3">
                {activeTrans.desc}
              </p>
              <p className="text-xs font-medium text-amber-400">
                {activeTrans.lineage}
              </p>
              <div className="pt-1 flex items-center gap-2 text-xs text-stone-200 font-medium">
                <ShieldCheck className="w-4 h-4 text-amber-500 shrink-0" aria-hidden="true" />
                <span>{activeTrans.badge}</span>
              </div>
            </div>

            {/* Navigation Links */}
            <div className="lg:col-span-2 space-y-3">
              <h3 className="font-semibold text-stone-100 text-xs tracking-wide border-b border-stone-800 pb-2">
                {activeTrans.titleQuick}
              </h3>
              <ul className="space-y-2 text-xs text-stone-400">
                <li>
                  <button
                    onClick={() => { setActiveTab('home'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                    className="hover:text-stone-100 transition-colors cursor-pointer text-left"
                  >
                    {activeTrans.linkHome}
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => { setActiveTab('projects'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                    className="hover:text-stone-100 transition-colors cursor-pointer text-left"
                  >
                    {activeTrans.linkProjects}
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => { setActiveTab('map'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                    className="hover:text-stone-100 transition-colors cursor-pointer text-left"
                  >
                    {activeTrans.linkMap}
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => { setActiveTab('stats'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                    className="hover:text-stone-100 transition-colors cursor-pointer text-left"
                  >
                    {activeTrans.linkStats}
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => { setActiveTab('techniques'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                    className="hover:text-stone-100 transition-colors cursor-pointer text-left"
                  >
                    {activeTrans.linkTechniques}
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => { setActiveTab('guide'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                    className="hover:text-stone-100 transition-colors cursor-pointer text-left"
                  >
                    {activeTrans.linkGuide}
                  </button>
                </li>
              </ul>
            </div>

            {/* Legal & Guide Links */}
            <div className="lg:col-span-3 space-y-3">
              <h3 className="font-semibold text-stone-100 text-xs tracking-wide border-b border-stone-800 pb-2">
                {activeTrans.titleService}
              </h3>
              <ul className="space-y-2 text-xs text-stone-400">
                <li>
                  <button
                    onClick={() => { setActiveTab('guide'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                    className="hover:text-stone-100 transition-colors cursor-pointer text-left"
                  >
                    {activeTrans.leg1}
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => { setActiveTab('guide'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                    className="hover:text-stone-100 transition-colors cursor-pointer text-left"
                  >
                    {activeTrans.leg2}
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => { setActiveTab('about'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                    className="hover:text-stone-100 transition-colors cursor-pointer text-left"
                  >
                    {activeTrans.leg3}
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => { setActiveTab('contact'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                    className="hover:text-stone-100 transition-colors cursor-pointer text-left"
                  >
                    {activeTrans.leg4}
                  </button>
                </li>
              </ul>
            </div>

            {/* Contact Info Column */}
            <div className="lg:col-span-3 space-y-3">
              <h3 className="font-semibold text-stone-100 text-xs tracking-wide border-b border-stone-800 pb-2">
                {activeTrans.titleContact}
              </h3>
              <div className="space-y-2.5 text-xs text-stone-400">
                <div className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" aria-hidden="true" />
                  <div className="space-y-1">
                    <div>{companyInfo.address}, {companyInfo.district} / {companyInfo.city}</div>
                    <a
                      href={directionsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-amber-400 hover:text-amber-300 font-medium transition-colors"
                    >
                      <Navigation className="w-3 h-3 shrink-0" aria-hidden="true" />
                      <span>{lineLabels.directions}</span>
                    </a>
                  </div>
                </div>
                <div className="flex items-start gap-2.5">
                  <Phone className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" aria-hidden="true" />
                  <div className="flex flex-col gap-1">
                    <a
                      href={getTelHref(companyInfo.phone)}
                      onClick={() => trackPhoneClick('footer_primary_call')}
                      className="hover:text-stone-100 font-medium tabular-nums"
                    >
                      {companyInfo.phone}
                    </a>
                    {companyInfo.secondaryPhone && (
                      <a
                        href={getTelHref(companyInfo.secondaryPhone)}
                        onClick={() => trackPhoneClick('footer_secondary_call')}
                        className="hover:text-stone-100 font-medium tabular-nums inline-flex flex-wrap items-center gap-x-1.5"
                      >
                        <span>{companyInfo.secondaryPhone}</span>
                        <span className="text-[11px] text-stone-500">({lineLabels.callOnly})</span>
                      </a>
                    )}
                  </div>
                </div>
                <div className="flex items-center gap-2.5">
                  <Mail className="w-4 h-4 text-amber-500 shrink-0" aria-hidden="true" />
                  <a href={`mailto:${companyInfo.email}`} className="hover:text-stone-100">
                    {companyInfo.email}
                  </a>
                </div>
                <div className="flex items-center gap-2.5">
                  <Clock className="w-4 h-4 text-amber-500 shrink-0" aria-hidden="true" />
                  <span>{activeTrans.hours}</span>
                </div>
              </div>

              <div className="pt-2 flex flex-wrap items-center gap-2.5">
                <a
                  href={whatsappUrl}
                  onClick={() => trackWhatsAppClick('footer_whatsapp')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-[#25D366] hover:bg-[#1EBE5D] text-white font-semibold text-xs px-4 py-2.5 rounded-lg transition-colors cursor-pointer"
                >
                  <MessageSquare className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{activeTrans.btnWhatsapp}</span>
                </a>

                <PWAInstallButton variant="footer" />
              </div>
            </div>
          </div>

          {/* Bottom Bar: Copyright, Language Selector, Legal Notices & Admin Entrance */}
          <div className="border-t border-stone-800 pt-6 flex flex-col md:flex-row items-center justify-between text-xs text-stone-400 gap-4">
            <div className="flex flex-wrap items-center justify-center md:justify-start gap-4">
              <span className="tabular-nums">
                © {new Date().getFullYear()} {companyInfo.name} · {companyInfo.fullName} ({companyInfo.domain}). {activeTrans.allRights}
              </span>
              <div className="flex items-center gap-1 border border-stone-800 rounded-md p-0.5">
                {(['tr', 'en', 'ar'] as const).map((lang) => (
                  <button
                    key={lang}
                    onClick={() => setLanguage(lang)}
                    className={`px-2 py-0.5 rounded text-[11px] font-medium transition-colors cursor-pointer ${
                      language === lang ? 'bg-stone-800 text-stone-100' : 'text-stone-400 hover:text-stone-200'
                    }`}
                  >
                    {lang === 'ar' ? 'العربية' : lang.toUpperCase()}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-5 text-xs font-medium">
              <button
                onClick={() => setActiveModal('privacy')}
                className="text-stone-400 hover:text-stone-100 transition-colors cursor-pointer py-1"
              >
                {activeTrans.privacyTitle}
              </button>
              <button
                onClick={() => setActiveModal('kvkk')}
                className="text-stone-400 hover:text-stone-100 transition-colors cursor-pointer py-1"
              >
                {activeTrans.kvkkTitle}
              </button>
              <button
                onClick={() => setActiveModal('cookies')}
                className="text-stone-400 hover:text-stone-100 transition-colors cursor-pointer py-1"
              >
                {activeTrans.cookiesTitle}
              </button>
              <button
                onClick={() => {
                  setActiveTab('admin');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="text-stone-300 hover:text-white transition-colors cursor-pointer py-1.5 px-2.5 rounded-md flex items-center gap-1.5 bg-stone-900 border border-stone-800 hover:border-stone-600"
                title={activeTrans.adminPanelTitle}
              >
                <Lock className="w-3 h-3 text-amber-500" aria-hidden="true" />
                <span>{activeTrans.adminPanel}</span>
              </button>
            </div>
          </div>
        </div>
      </footer>

      {/* Interactive Policy Modal */}
      {activeModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-950/80 backdrop-blur-sm animate-fadeIn">
          <div className="bg-stone-900 border border-stone-800 text-stone-100 rounded-2xl shadow-2xl max-w-lg w-full overflow-hidden flex flex-col max-h-[85vh]">
            <div className="p-5 border-b border-stone-800 flex items-center justify-between bg-[#1A1C1E]">
              <div className="flex items-center gap-2.5">
                <FileText className="w-4 h-4 text-amber-500" aria-hidden="true" />
                <h3 className="font-semibold text-base text-white">
                  {policyContents[activeModal].title}
                </h3>
              </div>
              <button
                onClick={() => setActiveModal(null)}
                className="w-8 h-8 rounded-lg bg-stone-800 hover:bg-stone-700 text-stone-300 hover:text-white flex items-center justify-center transition-colors cursor-pointer"
                aria-label="Kapat"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-6 overflow-y-auto space-y-4 text-xs text-stone-300 leading-relaxed whitespace-pre-line">
              {policyContents[activeModal].content}
            </div>

            <div className="p-4 bg-[#1A1C1E] border-t border-stone-800 flex justify-end">
              <button
                onClick={() => setActiveModal(null)}
                className="px-4 py-2 bg-amber-600 hover:bg-amber-500 text-white font-semibold text-xs rounded-lg transition-colors cursor-pointer"
              >
                {activeTrans.btnClose}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
