import React, { useState } from 'react';
import { CompanyInfo, CustomerInquiry } from '../types';
import { Logo } from '../components/Logo';
import { useLanguage } from '../context/LanguageContext';
import { useConsent } from '../context/ConsentContext';
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  MessageSquare,
  Send,
  CheckCircle2,
  Navigation,
  PhoneCall,
} from 'lucide-react';
import { trackPhoneClick, trackWhatsAppClick } from '../utils/analytics';
import {
  getDefaultWhatsAppMessage,
  getLineRoleLabels,
  getOfficeDirectionsUrl,
  getTelHref,
  getWhatsAppUrl,
} from '../utils/contactLinks';

interface ContactProps {
  companyInfo: CompanyInfo;
  onAddInquiry: (inquiry: Omit<CustomerInquiry, 'id' | 'createdAt' | 'status'>) => void;
}

export const Contact: React.FC<ContactProps> = ({ companyInfo, onAddInquiry }) => {
  const { language } = useLanguage();
  const { openPolicyModal } = useConsent();

  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    district: 'Fatih',
    buildingAge: 35,
    apartmentCount: 10,
    subject: 'Bina Ön İnceleme ve Kentsel Dönüşüm Teklifi',
    message: '',
  });

  const [submittedData, setSubmittedData] = useState<typeof formData | null>(null);
  const [formError, setFormError] = useState<string>('');
  const [isMapLoaded, setIsMapLoaded] = useState<boolean>(false);

  const lineLabels = getLineRoleLabels(language);
  const directionsUrl = getOfficeDirectionsUrl(companyInfo);
  const primaryTelHref = getTelHref(companyInfo.phone);
  const directWhatsappUrl = getWhatsAppUrl(
    companyInfo.whatsapp,
    getDefaultWhatsAppMessage(language)
  );

  const translations = {
    tr: {
      badge: 'Merkez Ofis ve İletişim',
      title: 'Bizimle İletişime Geçin',
      desc: 'İstanbul’daki binanızın kentsel dönüşüm süreçleri, mimari kat planı ve yerinde teknik inceleme talepleriniz için uzman ekibimiz hizmetinizdedir.',
      infoTitle: 'Ofis Bilgilerimiz',
      addressLabel: 'Ofis Adresi',
      phoneLabel: 'Telefon Hatları',
      whatsappLabel: 'Hızlı WhatsApp Danışma',
      emailLabel: 'E-Posta Adresi',
      hoursLabel: 'Çalışma Saatleri',
      btnWhatsapp: 'WhatsApp Görüşmesi Başlat',
      btnCallPrimary: 'Hemen Ara',
      formTitle: 'Bina İnceleme ve Teklif Formu',
      formDesc:
        'Formu doldurun; bilgilerinizi tek tıkla WhatsApp veya e-posta üzerinden ekibimize anında iletebilirsiniz.',
      successTitle: 'Talep Özetiniz Hazır',
      successDesc:
        'Bilgileriniz bu tarayıcıda kaydedildi. Talebinizin ekibimize doğrudan ulaşması için aşağıdaki hızlı gönderim seçeneklerinden birini kullanabilirsiniz:',
      sendViaWhatsapp: 'WhatsApp’tan Gönder',
      sendViaEmail: 'E-Posta ile Gönder',
      newForm: 'Yeni Bir Form Doldur',
      errPhone: 'Lütfen geçerli bir telefon numarası girin (en az 10 rakam).',
      errEmail: 'Lütfen geçerli bir e-posta adresi girin veya alanı boş bırakın.',
      errRequired: 'Lütfen ad soyad ve telefon numarası alanlarını doldurun.',
      labelName: 'Adınız Soyadınız *',
      labelPhone: 'Telefon Numarası *',
      labelEmail: 'E-Posta',
      labelDistrict: 'Bulunduğu İlçe (Avrupa Yakası)',
      labelCount: 'Daire Sayısı',
      labelMessage: 'Mesajınız / Sorunuz',
      placeholderMessage:
        'Binanızın durumu veya kentsel dönüşüm hakkında belirtmek istediğiniz detaylar...',
      btnSubmit: 'Talebi Hazırla ve Gönderim Seçeneklerini Aç',
      mapLabel: 'AB Yapı Merkez Ofis Konumu',
      kvkkNoticePrefix: 'Bu formdaki bilgileriniz yalnızca talebinizi hazırlamak ve yanıtlamak amacıyla işlenir. Detaylar için ',
      kvkkLinkLabel: 'KVKK Aydınlatma Metni',
      kvkkNoticeSuffix: ' sayfamızı inceleyebilirsiniz.',
      handoffNote: 'WhatsApp veya E-Posta seçeneğini tıkladığınızda özetiniz ilgili üçüncü taraf platform üzerinden iletilir.',
      mapLoadTitle: 'Harita Gizlilik Bildirimi',
      mapLoadDesc: 'Haritayı yüklediğinizde Google Haritalar sunucularıyla bağlantı kurulur ve IP bilginiz işlenebilir.',
      mapLoadBtn: 'Haritayı Yükle (Google Haritalar)',
    },
    en: {
      badge: 'Head Office & Contact',
      title: 'Get in Touch With Us',
      desc: 'Our engineering and architectural team is at your service for urban transformation processes, floor plan proposals, and on-site technical inspections in Istanbul.',
      infoTitle: 'Office Information',
      addressLabel: 'Office Address',
      phoneLabel: 'Phone Lines',
      whatsappLabel: 'Direct WhatsApp Advisory',
      emailLabel: 'Email Address',
      hoursLabel: 'Working Hours',
      btnWhatsapp: 'Start WhatsApp Conversation',
      btnCallPrimary: 'Call Now',
      formTitle: 'Building Inspection & Proposal Form',
      formDesc:
        'Complete the form to send your building summary directly to our team via WhatsApp or email in one click.',
      successTitle: 'Your Inquiry Summary Is Ready',
      successDesc:
        'Your request has been saved in this session. To deliver it directly to our team right away, choose one of the options below:',
      sendViaWhatsapp: 'Send via WhatsApp',
      sendViaEmail: 'Send via Email',
      newForm: 'Submit Another Request',
      errPhone: 'Please enter a valid phone number (at least 10 digits).',
      errEmail: 'Please enter a valid email address or leave this field blank.',
      errRequired: 'Please fill in both your name and phone number.',
      labelName: 'Full Name *',
      labelPhone: 'Phone Number *',
      labelEmail: 'Email Address',
      labelDistrict: 'District (European Side)',
      labelCount: 'Number of Apartments',
      labelMessage: 'Your Message / Question',
      placeholderMessage:
        'Details regarding your building condition or urban transformation goals...',
      btnSubmit: 'Prepare Request & Send Options',
      mapLabel: 'AB Yapı Head Office Location',
      kvkkNoticePrefix: 'Information entered here is processed solely to prepare and answer your request. See our ',
      kvkkLinkLabel: 'KVKK Clarification Text',
      kvkkNoticeSuffix: ' for details.',
      handoffNote: 'Choosing WhatsApp or Email transfers your summary via the respective third-party platform.',
      mapLoadTitle: 'Map Privacy Notice',
      mapLoadDesc: 'Loading the embedded map connects to Google Maps servers, which may process your IP address.',
      mapLoadBtn: 'Load Map (Google Maps)',
    },
    ar: {
      badge: 'المكتب الرئيسي والتواصل',
      title: 'تواصل معنا',
      desc: 'فريقنا الهندسي والمعماري في خدمتكم لإجراءات التحول الحضري والمخططات المعمارية وطلبات الفحص الفني الميداني لمبناكم في إسطنبول.',
      infoTitle: 'بيانات المكتب',
      addressLabel: 'عنوان المكتب',
      phoneLabel: 'خطوط الهاتف',
      whatsappLabel: 'استشارة واتساب مباشرة',
      emailLabel: 'البريد الإلكتروني',
      hoursLabel: 'ساعات العمل',
      btnWhatsapp: 'بدء محادثة واتساب',
      btnCallPrimary: 'اتصل الآن',
      formTitle: 'نموذج فحص المبنى وطلب العرض',
      formDesc:
        'أكمل النموذج لإرسال ملخص مبناك مباشرة إلى فريقنا عبر واتساب أو البريد الإلكتروني بنقرة واحدة.',
      successTitle: 'ملخص طلبك جاهز',
      successDesc:
        'تم حفظ بياناتك في هذه الجلسة. لإيصال الطلب مباشرة إلى فريقنا الآن، استخدم أحد خيارات الإرسال أدناه:',
      sendViaWhatsapp: 'إرسال عبر واتساب',
      sendViaEmail: 'إرسال عبر البريد الإلكتروني',
      newForm: 'إرسال طلب جديد',
      errPhone: 'يرجى إدخال رقم هاتف صحيح (10 أرقام على الأقل).',
      errEmail: 'يرجى إدخال بريد إلكتروني صحيح أو ترك الحقل فارغاً.',
      errRequired: 'يرجى تعبئة الاسم الكامل ورقم الهاتف.',
      labelName: 'الاسم الكامل *',
      labelPhone: 'رقم الهاتف *',
      labelEmail: 'البريد الإلكتروني',
      labelDistrict: 'المنطقة (الجانب الأوروبي)',
      labelCount: 'عدد الشقق',
      labelMessage: 'رسالتك / استفسارك',
      placeholderMessage:
        'التفاصيل التي تود ذكرها حول حالة المبنى أو التحول الحضري...',
      btnSubmit: 'تجهيز الطلب وعرض خيارات الإرسال',
      mapLabel: 'موقع المكتب الرئيسي لشركة AB Yapı',
      kvkkNoticePrefix: 'تُعالج البيانات المدخلة هنا فقط لتجهيز طلبك والرد عليه. لمزيد من التفاصيل راجع ',
      kvkkLinkLabel: 'نص KVKK',
      kvkkNoticeSuffix: '.',
      handoffNote: 'عند اختيار واتساب أو البريد الإلكتروني يتم إرسال الملخص عبر تلك المنصة الخارجية.',
      mapLoadTitle: 'تنبيه خصوصية الخريطة',
      mapLoadDesc: 'عند تحميل الخريطة المضمنة يتم الاتصال بخوادم خرائط Google.',
      mapLoadBtn: 'تحميل الخريطة (Google Maps)',
    },
  };

  const activeTrans = translations[language] || translations['tr'];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = formData.name.trim();
    const phoneDigits = formData.phone.replace(/\D/g, '');
    const trimmedEmail = formData.email.trim();

    if (!trimmedName || !formData.phone.trim()) {
      setFormError(activeTrans.errRequired);
      return;
    }
    if (phoneDigits.length < 10) {
      setFormError(activeTrans.errPhone);
      return;
    }
    if (trimmedEmail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setFormError(activeTrans.errEmail);
      return;
    }

    setFormError('');
    const snapshot = {
      ...formData,
      name: trimmedName,
      email: trimmedEmail,
    };
    onAddInquiry(snapshot);
    setSubmittedData(snapshot);
  };

  const buildInquiryMessage = (data: typeof formData) => {
    const lines = [
      `AB Yapı - ${data.subject}`,
      `Ad Soyad: ${data.name}`,
      `Telefon: ${data.phone}`,
      data.email ? `E-Posta: ${data.email}` : '',
      `İlçe: ${data.district}`,
      `Daire Sayısı: ${data.apartmentCount}`,
      data.message ? `Not: ${data.message}` : '',
    ].filter(Boolean);
    return lines.join('\n');
  };

  const handoffWhatsappUrl = submittedData
    ? getWhatsAppUrl(companyInfo.whatsapp, buildInquiryMessage(submittedData))
    : directWhatsappUrl;

  const handoffMailtoUrl = submittedData
    ? `mailto:${companyInfo.email}?subject=${encodeURIComponent(
        `AB Yapı Teklif Talebi - ${submittedData.district} (${submittedData.apartmentCount} Daire)`
      )}&body=${encodeURIComponent(buildInquiryMessage(submittedData))}`
    : `mailto:${companyInfo.email}`;

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-8 py-10 space-y-10">
      {/* Header Banner */}
      <div className="bg-[#1A1C1E] text-stone-100 p-8 md:p-12 rounded-2xl flex flex-col md:flex-row items-center justify-between gap-6 border border-stone-800">
        <div className="space-y-3 max-w-2xl">
          <div className="text-xs font-medium text-amber-500">{activeTrans.badge}</div>
          <h1 className="text-3xl md:text-4xl font-bold font-outfit tracking-tight text-white">
            {activeTrans.title}
          </h1>
          <p className="text-stone-300 text-sm md:text-base leading-relaxed">
            {activeTrans.desc}
          </p>
        </div>

        <div className="bg-stone-900/90 p-5 rounded-xl border border-stone-800 text-center shrink-0 space-y-1.5">
          <Logo variant="light" size="lg" logoUrl={companyInfo.logoUrl} />
          <div className="text-[11px] text-stone-400 font-medium tracking-wide">
            {companyInfo.fullName}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Contact Info Card */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-white p-6 md:p-8 rounded-2xl border border-stone-200 space-y-6">
            <h2 className="font-bold text-stone-950 text-xl font-outfit tracking-tight border-b border-stone-200 pb-3">
              {activeTrans.infoTitle}
            </h2>

            <div className="space-y-4 text-xs md:text-sm">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-xl bg-stone-100 text-amber-700 flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5" aria-hidden="true" />
                </div>
                <div className="space-y-1">
                  <div className="font-semibold text-stone-900">{activeTrans.addressLabel}</div>
                  <div className="text-stone-600">{companyInfo.address}</div>
                  <div className="text-stone-500 font-medium">
                    {companyInfo.district} / {companyInfo.city}
                  </div>
                  <a
                    href={directionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-700 hover:text-amber-600 pt-0.5 transition-colors"
                  >
                    <Navigation className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>{lineLabels.directions}</span>
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-xl bg-stone-100 text-stone-800 flex items-center justify-center shrink-0">
                  <Phone className="w-5 h-5" aria-hidden="true" />
                </div>
                <div className="space-y-2">
                  <div className="font-semibold text-stone-900">{activeTrans.phoneLabel}</div>
                  <div className="space-y-1.5">
                    <div>
                      <a
                        href={primaryTelHref}
                        onClick={() => trackPhoneClick('contact_page_phone')}
                        className="text-stone-950 font-bold text-base hover:text-amber-700 hover:underline tabular-nums block"
                      >
                        {companyInfo.phone}
                      </a>
                      <div className="text-[11px] text-stone-500 font-medium">
                        {lineLabels.primary}
                      </div>
                    </div>
                    {companyInfo.secondaryPhone && (
                      <div>
                        <a
                          href={getTelHref(companyInfo.secondaryPhone)}
                          onClick={() => trackPhoneClick('contact_page_secondary_phone')}
                          className="text-stone-950 font-bold text-base hover:text-amber-700 hover:underline tabular-nums block"
                        >
                          {companyInfo.secondaryPhone}
                        </a>
                        <div className="text-[11px] text-stone-500 font-medium">
                          {lineLabels.callOnly}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-xl bg-stone-100 text-[#1EBE5D] flex items-center justify-center shrink-0">
                  <MessageSquare className="w-5 h-5" aria-hidden="true" />
                </div>
                <div>
                  <div className="font-semibold text-stone-900">{activeTrans.whatsappLabel}</div>
                  <a
                    href={directWhatsappUrl}
                    onClick={() => trackWhatsAppClick('contact_page_link')}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-stone-950 font-bold text-base hover:text-[#1EBE5D] hover:underline tabular-nums"
                  >
                    {companyInfo.whatsapp}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-xl bg-stone-100 text-amber-700 flex items-center justify-center shrink-0">
                  <Mail className="w-5 h-5" aria-hidden="true" />
                </div>
                <div>
                  <div className="font-semibold text-stone-900">{activeTrans.emailLabel}</div>
                  <a
                    href={`mailto:${companyInfo.email}`}
                    className="text-stone-700 hover:text-amber-700 hover:underline"
                  >
                    {companyInfo.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-xl bg-stone-100 text-stone-700 flex items-center justify-center shrink-0">
                  <Clock className="w-5 h-5" aria-hidden="true" />
                </div>
                <div>
                  <div className="font-semibold text-stone-900">{activeTrans.hoursLabel}</div>
                  <div className="text-stone-600 tabular-nums">
                    {language === 'ar'
                      ? 'الاثنين - السبت: 08:30 - 18:30'
                      : language === 'en'
                      ? 'Monday - Saturday: 08:30 - 18:30'
                      : companyInfo.workingHours}
                  </div>
                </div>
              </div>
            </div>

            {/* Direct WhatsApp + Call Actions */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
              <a
                href={directWhatsappUrl}
                onClick={() => trackWhatsAppClick('contact_page_cta_box')}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full min-h-[48px] bg-[#25D366] hover:bg-[#1EBE5D] text-white font-semibold px-4 py-3 rounded-xl flex items-center justify-center gap-2 text-xs transition-colors cursor-pointer whitespace-nowrap press-feedback"
              >
                <MessageSquare className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{activeTrans.btnWhatsapp}</span>
              </a>

              <a
                href={primaryTelHref}
                onClick={() => trackPhoneClick('contact_page_cta_call')}
                className="w-full min-h-[48px] bg-[#1A1C1E] hover:bg-stone-800 text-white font-semibold px-4 py-3 rounded-xl flex items-center justify-center gap-2 text-xs transition-colors cursor-pointer whitespace-nowrap press-feedback"
              >
                <PhoneCall className="w-4 h-4 shrink-0 text-amber-400" aria-hidden="true" />
                <span>{activeTrans.btnCallPrimary}</span>
              </a>
            </div>
          </div>
        </div>

        {/* Contact Form & Location Map */}
        <div className="lg:col-span-7 space-y-6">
          <div className="bg-white p-6 md:p-8 rounded-2xl border border-stone-200 space-y-5">
            <div className="border-b border-stone-200 pb-3 space-y-1">
              <h2 className="font-bold text-stone-950 text-xl font-outfit tracking-tight">
                {activeTrans.formTitle}
              </h2>
              <p className="text-xs text-stone-500">{activeTrans.formDesc}</p>
            </div>

            {submittedData ? (
              <div className="p-6 bg-[#F7F5F0] rounded-xl border border-stone-200 text-center space-y-4">
                <CheckCircle2 className="w-10 h-10 text-amber-700 mx-auto" aria-hidden="true" />
                <div className="space-y-1.5">
                  <h3 className="font-bold text-stone-950 text-lg font-outfit">
                    {activeTrans.successTitle}
                  </h3>
                  <p className="text-xs text-stone-600 max-w-md mx-auto leading-relaxed">
                    {activeTrans.successDesc}
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-2.5 pt-1">
                  <a
                    href={handoffWhatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => trackWhatsAppClick('contact_form_handoff', submittedData.district)}
                    className="min-h-[48px] bg-[#25D366] hover:bg-[#1EBE5D] text-white font-semibold px-5 py-3 rounded-xl inline-flex items-center justify-center gap-2 text-xs transition-colors whitespace-nowrap press-feedback"
                  >
                    <MessageSquare className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>{activeTrans.sendViaWhatsapp}</span>
                  </a>

                  <a
                    href={handoffMailtoUrl}
                    className="min-h-[48px] bg-[#1A1C1E] hover:bg-stone-800 text-white font-semibold px-5 py-3 rounded-xl inline-flex items-center justify-center gap-2 text-xs transition-colors whitespace-nowrap press-feedback"
                  >
                    <Mail className="w-4 h-4 shrink-0 text-amber-400" aria-hidden="true" />
                    <span>{activeTrans.sendViaEmail}</span>
                  </a>

                  <a
                    href={primaryTelHref}
                    onClick={() => trackPhoneClick('contact_form_success_call')}
                    className="min-h-[48px] border border-stone-300 hover:border-stone-500 text-stone-900 font-semibold px-5 py-3 rounded-xl inline-flex items-center justify-center gap-2 text-xs transition-colors whitespace-nowrap press-feedback"
                  >
                    <PhoneCall className="w-4 h-4 shrink-0 text-amber-700" aria-hidden="true" />
                    <span>{activeTrans.btnCallPrimary}</span>
                  </a>
                </div>

                <p className="text-[11px] text-stone-500 max-w-md mx-auto leading-relaxed">
                  {activeTrans.handoffNote}
                </p>

                <button
                  type="button"
                  onClick={() => {
                    setSubmittedData(null);
                    setFormData({
                      name: '',
                      phone: '',
                      email: '',
                      district: 'Fatih',
                      buildingAge: 35,
                      apartmentCount: 10,
                      subject: 'Bina Ön İnceleme ve Kentsel Dönüşüm Teklifi',
                      message: '',
                    });
                  }}
                  className="text-xs font-semibold text-stone-600 hover:text-stone-950 hover:underline pt-1 cursor-pointer"
                >
                  {activeTrans.newForm}
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4 text-xs" noValidate>
                {formError && (
                  <div
                    role="alert"
                    className="p-3 rounded-lg bg-[#8C5E52]/10 border border-[#8C5E52]/30 text-[#6e453b] font-medium"
                  >
                    {formError}
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block font-semibold text-stone-700 mb-1.5">
                      {activeTrans.labelName}
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Ahmet Yılmaz"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full bg-[#F7F5F0] border border-stone-300 rounded-lg p-3 text-stone-900 font-medium focus:outline-hidden focus:border-amber-700"
                    />
                  </div>
                  <div>
                    <label className="block font-semibold text-stone-700 mb-1.5">
                      {activeTrans.labelPhone}
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="0532 123 45 67"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full bg-[#F7F5F0] border border-stone-300 rounded-lg p-3 text-stone-900 font-medium tabular-nums focus:outline-hidden focus:border-amber-700"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="block font-semibold text-stone-700 mb-1.5">
                      {activeTrans.labelEmail}
                    </label>
                    <input
                      type="email"
                      placeholder="ornek@domain.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full bg-[#F7F5F0] border border-stone-300 rounded-lg p-3 text-stone-900 font-medium focus:outline-hidden focus:border-amber-700"
                    />
                  </div>
                  <div>
                    <label className="block font-semibold text-stone-700 mb-1.5">
                      {activeTrans.labelDistrict}
                    </label>
                    <select
                      value={formData.district}
                      onChange={(e) => setFormData({ ...formData, district: e.target.value })}
                      className="w-full bg-[#F7F5F0] border border-stone-300 rounded-lg p-3 text-stone-900 font-medium focus:outline-hidden focus:border-amber-700"
                    >
                      <option value="Fatih">Fatih</option>
                      <option value="Zeytinburnu">Zeytinburnu</option>
                      <option value="Eyüpsultan">Eyüpsultan</option>
                      <option value="Bayrampaşa">Bayrampaşa</option>
                      <option value="Beyoğlu">Beyoğlu</option>
                      <option value="Bakırköy">Bakırköy</option>
                      <option value="Güngören">Güngören</option>
                      <option value="Gaziosmanpaşa">Gaziosmanpaşa</option>
                      <option value="Esenler">Esenler</option>
                      <option value="Bahçelievler">Bahçelievler</option>
                      <option value="Şişli">Şişli</option>
                      <option value="Kağıthane">Kağıthane</option>
                      <option value="Beşiktaş">Beşiktaş</option>
                    </select>
                  </div>
                  <div>
                    <label className="block font-semibold text-stone-700 mb-1.5">
                      {activeTrans.labelCount}
                    </label>
                    <input
                      type="number"
                      min={1}
                      value={formData.apartmentCount}
                      onChange={(e) =>
                        setFormData({ ...formData, apartmentCount: Number(e.target.value) })
                      }
                      className="w-full bg-[#F7F5F0] border border-stone-300 rounded-lg p-3 text-stone-900 font-medium tabular-nums focus:outline-hidden focus:border-amber-700"
                    />
                  </div>
                </div>

                <div>
                  <label className="block font-semibold text-stone-700 mb-1.5">
                    {activeTrans.labelMessage}
                  </label>
                  <textarea
                    rows={3}
                    placeholder={activeTrans.placeholderMessage}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full bg-[#F7F5F0] border border-stone-300 rounded-lg p-3 text-stone-900 font-medium focus:outline-hidden focus:border-amber-700"
                  />
                </div>

                <p className="text-[11px] text-stone-600 leading-relaxed pt-1">
                  {activeTrans.kvkkNoticePrefix}
                  <button
                    type="button"
                    onClick={() => openPolicyModal('kvkk')}
                    className="font-semibold text-amber-700 hover:text-amber-600 underline underline-offset-2 cursor-pointer"
                  >
                    {activeTrans.kvkkLinkLabel}
                  </button>
                  {activeTrans.kvkkNoticeSuffix}
                </p>

                <button
                  type="submit"
                  className="w-full min-h-[48px] bg-amber-600 hover:bg-amber-500 text-white font-semibold py-3.5 px-6 rounded-xl flex items-center justify-center gap-2 text-sm transition-colors cursor-pointer press-feedback"
                >
                  <Send className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{activeTrans.btnSubmit}</span>
                </button>
              </form>
            )}
          </div>

          {/* Map Preview Box */}
          <div className="bg-white p-4 rounded-2xl border border-stone-200 overflow-hidden space-y-2.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="text-xs font-semibold text-stone-800 flex items-center gap-1.5">
                <MapPin className="w-4 h-4 text-amber-600 shrink-0" aria-hidden="true" />
                <span>
                  {activeTrans.mapLabel} · {companyInfo.district}
                </span>
              </div>
              <a
                href={directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs font-semibold text-amber-700 hover:text-amber-600 transition-colors whitespace-nowrap"
              >
                <Navigation className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>{lineLabels.directions}</span>
              </a>
            </div>
            {isMapLoaded ? (
              <iframe
                title="AB Yapı Merkez Konum"
                src={companyInfo.mapEmbedUrl}
                className="w-full h-56 rounded-xl border border-stone-200"
                loading="lazy"
              />
            ) : (
              <div className="w-full h-56 rounded-xl border border-stone-200 bg-[#F7F5F0] p-6 flex flex-col items-center justify-center text-center gap-3">
                <MapPin className="w-7 h-7 text-amber-700" aria-hidden="true" />
                <div className="space-y-1 max-w-sm">
                  <div className="text-xs font-semibold text-stone-900">
                    {activeTrans.mapLoadTitle}
                  </div>
                  <p className="text-[11px] text-stone-600 leading-relaxed">
                    {activeTrans.mapLoadDesc}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setIsMapLoaded(true)}
                  className="min-h-[40px] px-4 py-2 rounded-xl bg-[#1A1C1E] hover:bg-stone-800 text-white text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap"
                >
                  {activeTrans.mapLoadBtn}
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
