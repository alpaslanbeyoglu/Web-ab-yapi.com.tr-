import React, { useState } from 'react';
import { CompanyInfo, CustomerInquiry } from '../types';
import { Logo } from '../components/Logo';
import { useLanguage } from '../context/LanguageContext';
import { MapPin, Phone, Mail, Clock, MessageSquare, Send, CheckCircle2 } from 'lucide-react';
import { trackPhoneClick, trackWhatsAppClick } from '../utils/analytics';

interface ContactProps {
  companyInfo: CompanyInfo;
  onAddInquiry: (inquiry: Omit<CustomerInquiry, 'id' | 'createdAt' | 'status'>) => void;
}

export const Contact: React.FC<ContactProps> = ({ companyInfo, onAddInquiry }) => {
  const { language } = useLanguage();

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

  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.phone) return;

    onAddInquiry(formData);
    setSubmitted(true);
  };

  const formattedWhatsapp = companyInfo.whatsapp.replace(/[^0-9]/g, '');

  const translations = {
    tr: {
      badge: 'Merkez Ofis ve İletişim',
      title: 'Bizimle İletişime Geçin',
      desc: 'İstanbul’daki binanızın kentsel dönüşüm süreçleri, mimari kat planı ve yerinde teknik inceleme talepleriniz için uzman ekibimiz hizmetinizdedir.',
      infoTitle: 'Ofis Bilgilerimiz',
      addressLabel: 'Ofis Adresi',
      phoneLabel: 'Telefon Hattı',
      whatsappLabel: 'Hızlı WhatsApp Danışma',
      emailLabel: 'E-Posta Adresi',
      hoursLabel: 'Çalışma Saatleri',
      btnWhatsapp: 'Doğrudan WhatsApp Görüşmesi Başlat',
      formTitle: 'Bina İnceleme ve Teklif Formu',
      formDesc: 'Formu doldurun, teknik ve mimari analiz uzmanlarımız binanızı yerinde incelesin.',
      successTitle: 'Talebiniz Başarıyla Alındı',
      successDesc: 'Müşteri danışmanlarımız 24 saat içerisinde tarafınızla iletişime geçerek kentsel dönüşüm ön değerlendirme raporunuzu sunacaktır.',
      newForm: 'Yeni Bir Form Doldur',
      labelName: 'Adınız Soyadınız *',
      labelPhone: 'Telefon Numarası *',
      labelEmail: 'E-Posta',
      labelDistrict: 'Bulunduğu İlçe (Avrupa Yakası)',
      labelCount: 'Daire Sayısı',
      labelMessage: 'Mesajınız / Sorunuz',
      placeholderMessage: 'Binanızın durumu veya kentsel dönüşüm hakkında belirtmek istediğiniz detaylar...',
      btnSubmit: 'Formu Gönder ve Ücretsiz İnceleme Talep Et',
      mapLabel: 'AB Yapı Merkez Ofis Konumu',
    },
    en: {
      badge: 'Head Office & Contact',
      title: 'Get in Touch With Us',
      desc: 'Our engineering and architectural team is at your service for urban transformation processes, floor plan proposals, and on-site technical inspections in Istanbul.',
      infoTitle: 'Office Information',
      addressLabel: 'Office Address',
      phoneLabel: 'Phone Hotline',
      whatsappLabel: 'Direct WhatsApp Advisory',
      emailLabel: 'Email Address',
      hoursLabel: 'Working Hours',
      btnWhatsapp: 'Start Direct WhatsApp Conversation',
      formTitle: 'Building Inspection & Proposal Form',
      formDesc: 'Complete the form and our technical analysis experts will inspect your building on-site.',
      successTitle: 'Your Request Has Been Received',
      successDesc: 'Our client advisors will contact you within 24 hours to present your preliminary urban transformation assessment.',
      newForm: 'Submit Another Request',
      labelName: 'Full Name *',
      labelPhone: 'Phone Number *',
      labelEmail: 'Email Address',
      labelDistrict: 'District (European Side)',
      labelCount: 'Number of Apartments',
      labelMessage: 'Your Message / Question',
      placeholderMessage: 'Details regarding your building condition or urban transformation goals...',
      btnSubmit: 'Submit Form & Request Free Inspection',
      mapLabel: 'AB Yapı Head Office Location',
    },
    ar: {
      badge: 'المكتب الرئيسي والتواصل',
      title: 'تواصل معنا',
      desc: 'فريقنا الهندسي والمعماري في خدمتكم لإجراءات التحول الحضري والمخططات المعمارية وطلبات الفحص الفني الميداني لمبناكم في إسطنبول.',
      infoTitle: 'بيانات المكتب',
      addressLabel: 'عنوان المكتب',
      phoneLabel: 'خط الهاتف',
      whatsappLabel: 'استشارة واتساب مباشرة',
      emailLabel: 'البريد الإلكتروني',
      hoursLabel: 'ساعات العمل',
      btnWhatsapp: 'بدء محادثة واتساب مباشرة',
      formTitle: 'نموذج فحص المبنى وطلب العرض',
      formDesc: 'أكمل النموذج ليقوم خبراؤنا في التحليل الفني والمعماري بفحص مبناك في الموقع.',
      successTitle: 'تم استلام طلبك بنجاح',
      successDesc: 'سيتواصل معك مستشارو العملاء لدينا خلال 24 ساعة لتقديم التقييم الأولي للتحول الحضري.',
      newForm: 'إرسال طلب جديد',
      labelName: 'الاسم الكامل *',
      labelPhone: 'رقم الهاتف *',
      labelEmail: 'البريد الإلكتروني',
      labelDistrict: 'المنطقة (الجانب الأوروبي)',
      labelCount: 'عدد الشقق',
      labelMessage: 'رسالتك / استفسارك',
      placeholderMessage: 'التفاصيل التي تود ذكرها حول حالة المبنى أو التحول الحضري...',
      btnSubmit: 'إرسال النموذج وطلب فحص مجاني',
      mapLabel: 'موقع المكتب الرئيسي لشركة AB Yapı',
    },
  };

  const activeTrans = translations[language] || translations['tr'];

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-8 py-10 space-y-10">
      {/* Header Banner */}
      <div className="bg-[#1A1C1E] text-stone-100 p-8 md:p-12 rounded-2xl flex flex-col md:flex-row items-center justify-between gap-6 border border-stone-800">
        <div className="space-y-3 max-w-2xl">
          <div className="text-xs font-medium text-amber-500">
            {activeTrans.badge}
          </div>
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
                <div className="w-10 h-10 rounded-xl bg-stone-100 text-teal-800 flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5" aria-hidden="true" />
                </div>
                <div>
                  <div className="font-semibold text-stone-900">{activeTrans.addressLabel}</div>
                  <div className="text-stone-600 mt-0.5">{companyInfo.address}</div>
                  <div className="text-stone-500 font-medium">{companyInfo.district} / {companyInfo.city}</div>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-xl bg-stone-100 text-teal-800 flex items-center justify-center shrink-0">
                  <Phone className="w-5 h-5" aria-hidden="true" />
                </div>
                <div>
                  <div className="font-semibold text-stone-900">{activeTrans.phoneLabel}</div>
                  <div className="flex flex-col gap-0.5 mt-0.5">
                    <a
                      href={`tel:${companyInfo.phone.replace(/[^+\d]/g, '')}`}
                      onClick={() => trackPhoneClick('contact_page_phone')}
                      className="text-teal-800 font-bold text-base hover:underline tabular-nums"
                    >
                      {companyInfo.phone}
                    </a>
                    {companyInfo.secondaryPhone && (
                      <a
                        href={`tel:${companyInfo.secondaryPhone.replace(/[^+\d]/g, '')}`}
                        onClick={() => trackPhoneClick('contact_page_secondary_phone')}
                        className="text-teal-800 font-bold text-base hover:underline tabular-nums"
                      >
                        {companyInfo.secondaryPhone}
                      </a>
                    )}
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-xl bg-stone-100 text-emerald-700 flex items-center justify-center shrink-0">
                  <MessageSquare className="w-5 h-5" aria-hidden="true" />
                </div>
                <div>
                  <div className="font-semibold text-stone-900">{activeTrans.whatsappLabel}</div>
                  <a
                    href={`https://wa.me/${formattedWhatsapp}?text=Merhaba%2C%20AB%20Yap%C4%B1%20ile%20g%C3%B6r%C3%BC%C5%9Fmek%20istiyorum.`}
                    onClick={() => trackWhatsAppClick('contact_page_link')}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-emerald-700 font-bold text-base hover:underline tabular-nums"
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
                  <a href={`mailto:${companyInfo.email}`} className="text-stone-700 hover:text-teal-800 hover:underline">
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

            {/* Direct WhatsApp Action */}
            <a
              href={`https://wa.me/${formattedWhatsapp}?text=Merhaba%2C%20AB%20Yap%C4%B1%20kentsel%20d%C3%B6n%C3%BC%C5%9F%C3%BCm%20hakk%C4%B1nda%20bilgi%20almak%20istiyorum.`}
              onClick={() => trackWhatsAppClick('contact_page_cta_box')}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full min-h-[48px] bg-teal-800 hover:bg-teal-700 text-white font-semibold p-3.5 rounded-xl flex items-center justify-center gap-2 text-sm transition-colors cursor-pointer press-feedback"
            >
              <MessageSquare className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{activeTrans.btnWhatsapp}</span>
            </a>
          </div>
        </div>

        {/* Contact Form & Location Map */}
        <div className="lg:col-span-7 space-y-6">
          <div className="bg-white p-6 md:p-8 rounded-2xl border border-stone-200 space-y-5">
            <div className="border-b border-stone-200 pb-3 space-y-1">
              <h2 className="font-bold text-stone-950 text-xl font-outfit tracking-tight">
                {activeTrans.formTitle}
              </h2>
              <p className="text-xs text-stone-500">
                {activeTrans.formDesc}
              </p>
            </div>

            {submitted ? (
              <div className="p-6 bg-[#F7F5F0] rounded-xl border border-stone-200 text-center space-y-3">
                <CheckCircle2 className="w-10 h-10 text-teal-800 mx-auto" aria-hidden="true" />
                <h3 className="font-bold text-stone-950 text-lg font-outfit">{activeTrans.successTitle}</h3>
                <p className="text-xs text-stone-600 max-w-md mx-auto leading-relaxed">
                  {activeTrans.successDesc}
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="text-xs font-semibold text-teal-800 hover:underline pt-2 cursor-pointer"
                >
                  {activeTrans.newForm}
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4 text-xs">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block font-semibold text-stone-700 mb-1.5">{activeTrans.labelName}</label>
                    <input
                      type="text"
                      required
                      placeholder="Ahmet Yılmaz"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full bg-[#F7F5F0] border border-stone-300 rounded-lg p-3 text-stone-900 font-medium focus:outline-hidden focus:border-teal-800"
                    />
                  </div>
                  <div>
                    <label className="block font-semibold text-stone-700 mb-1.5">{activeTrans.labelPhone}</label>
                    <input
                      type="tel"
                      required
                      placeholder="0532 123 45 67"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full bg-[#F7F5F0] border border-stone-300 rounded-lg p-3 text-stone-900 font-medium tabular-nums focus:outline-hidden focus:border-teal-800"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="block font-semibold text-stone-700 mb-1.5">{activeTrans.labelEmail}</label>
                    <input
                      type="email"
                      placeholder="ornek@domain.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full bg-[#F7F5F0] border border-stone-300 rounded-lg p-3 text-stone-900 font-medium focus:outline-hidden focus:border-teal-800"
                    />
                  </div>
                  <div>
                    <label className="block font-semibold text-stone-700 mb-1.5">{activeTrans.labelDistrict}</label>
                    <select
                      value={formData.district}
                      onChange={(e) => setFormData({ ...formData, district: e.target.value })}
                      className="w-full bg-[#F7F5F0] border border-stone-300 rounded-lg p-3 text-stone-900 font-medium focus:outline-hidden focus:border-teal-800"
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
                    <label className="block font-semibold text-stone-700 mb-1.5">{activeTrans.labelCount}</label>
                    <input
                      type="number"
                      value={formData.apartmentCount}
                      onChange={(e) => setFormData({ ...formData, apartmentCount: Number(e.target.value) })}
                      className="w-full bg-[#F7F5F0] border border-stone-300 rounded-lg p-3 text-stone-900 font-medium tabular-nums focus:outline-hidden focus:border-teal-800"
                    />
                  </div>
                </div>

                <div>
                  <label className="block font-semibold text-stone-700 mb-1.5">{activeTrans.labelMessage}</label>
                  <textarea
                    rows={3}
                    placeholder={activeTrans.placeholderMessage}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full bg-[#F7F5F0] border border-stone-300 rounded-lg p-3 text-stone-900 font-medium focus:outline-hidden focus:border-teal-800"
                  />
                </div>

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
            <div className="text-xs font-semibold text-stone-800 flex items-center gap-1.5">
              <MapPin className="w-4 h-4 text-amber-600 shrink-0" aria-hidden="true" />
              <span>{activeTrans.mapLabel} · {companyInfo.district}</span>
            </div>
            <iframe
              title="AB Yapı Merkez Konum"
              src={companyInfo.mapEmbedUrl}
              className="w-full h-56 rounded-xl border border-stone-200"
              loading="lazy"
            />
          </div>
        </div>
      </div>
    </div>
  );
};
