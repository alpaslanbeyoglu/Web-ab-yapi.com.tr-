import React from 'react';
import { ArrowLeft, Cookie, FileText, Mail, MapPin, Phone, ShieldCheck } from 'lucide-react';
import { CompanyInfo } from '../types';
import { useLanguage } from '../context/LanguageContext';
import { useConsent } from '../context/ConsentContext';
import { getLegalDocuments, LegalDocKey } from '../data/legalContent';
import { getTelHref } from '../utils/contactLinks';

interface LegalPageProps {
  docKey: LegalDocKey;
  companyInfo: CompanyInfo;
  onSelectDoc: (doc: LegalDocKey) => void;
  onBackHome: () => void;
}

export const LegalPage: React.FC<LegalPageProps> = ({
  docKey,
  companyInfo,
  onSelectDoc,
  onBackHome,
}) => {
  const { language } = useLanguage();
  const { openPreferences } = useConsent();
  const docs = getLegalDocuments(language, companyInfo);
  const activeDoc = docs[docKey];

  const ui =
    language === 'en'
      ? {
          back: 'Back to Home',
          kicker: 'Corporate Legal Notices',
          updated: 'Last Updated',
          manageCookies: 'Manage Cookie Preferences',
          controllerTitle: 'Data Controller Contact',
        }
      : language === 'ar'
      ? {
          back: 'العودة إلى الرئيسية',
          kicker: 'الوثائق القانونية وحماية البيانات',
          updated: 'آخر تحديث',
          manageCookies: 'إدارة تفضيلات ملفات الارتباط',
          controllerTitle: 'تواصل مسؤول البيانات',
        }
      : {
          back: 'Anasayfaya Dön',
          kicker: 'Kurumsal Hukuki Metinler ve Veri Güvenliği',
          updated: 'Son Güncelleme',
          manageCookies: 'Çerez Tercihlerini Yönet',
          controllerTitle: 'Veri Sorumlusu İletişim',
        };

  return (
    <div className="max-w-5xl mx-auto px-4 md:px-8 py-10 space-y-8">
      <div className="space-y-4">
        <button
          type="button"
          onClick={onBackHome}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-stone-600 hover:text-stone-950 transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>{ui.back}</span>
        </button>

        <div className="bg-[#1A1C1E] text-stone-100 rounded-2xl border border-stone-800 p-7 md:p-10 space-y-3">
          <div className="text-xs font-medium text-amber-500">{ui.kicker}</div>
          <h1 className="text-2xl md:text-4xl font-bold font-outfit tracking-tight text-white">
            {activeDoc.title}
          </h1>
          <p className="text-sm text-stone-300 max-w-2xl leading-relaxed">{activeDoc.subtitle}</p>
          <div className="text-xs text-stone-400 pt-1 tabular-nums">
            {ui.updated}: {activeDoc.lastUpdated}
          </div>
        </div>

        {/* Document Switcher */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="inline-flex flex-wrap items-center gap-1 p-1 bg-stone-200/70 rounded-xl">
            {(['kvkk', 'privacy', 'cookies'] as LegalDocKey[]).map((key) => (
              <button
                key={key}
                type="button"
                onClick={() => onSelectDoc(key)}
                className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                  docKey === key
                    ? 'bg-white text-stone-950 shadow-xs'
                    : 'text-stone-600 hover:text-stone-950'
                }`}
              >
                {docs[key].title}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={openPreferences}
            className="inline-flex items-center gap-2 min-h-[40px] px-4 py-2 rounded-xl bg-amber-600 hover:bg-amber-500 text-white text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap"
          >
            <Cookie className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>{ui.manageCookies}</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <article className="lg:col-span-8 bg-white rounded-2xl border border-stone-200 p-6 md:p-8 space-y-6">
          {activeDoc.sections.map((section) => (
            <section key={section.heading} className="space-y-2.5 border-b border-stone-100 last:border-b-0 pb-5 last:pb-0">
              <h2 className="text-base md:text-lg font-bold text-stone-950 font-outfit flex items-center gap-2">
                <FileText className="w-4 h-4 text-amber-700 shrink-0" aria-hidden="true" />
                <span>{section.heading}</span>
              </h2>
              {section.paragraphs?.map((paragraph, idx) => (
                <p key={idx} className="text-sm text-stone-700 leading-relaxed">
                  {paragraph}
                </p>
              ))}
              {section.bullets && (
                <ul className="list-disc ps-5 space-y-1.5 text-sm text-stone-700 leading-relaxed">
                  {section.bullets.map((bullet, idx) => (
                    <li key={idx}>{bullet}</li>
                  ))}
                </ul>
              )}
            </section>
          ))}
        </article>

        <aside className="lg:col-span-4 bg-white rounded-2xl border border-stone-200 p-6 space-y-4">
          <div className="flex items-center gap-2 text-stone-950 font-bold text-sm font-outfit border-b border-stone-200 pb-3">
            <ShieldCheck className="w-4 h-4 text-amber-700 shrink-0" aria-hidden="true" />
            <span>{ui.controllerTitle}</span>
          </div>
          <div className="space-y-3 text-xs text-stone-700">
            <div className="font-semibold text-stone-950">{companyInfo.fullName}</div>
            <div className="flex items-start gap-2">
              <MapPin className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" aria-hidden="true" />
              <span>
                {companyInfo.address}, 34098 {companyInfo.district} / {companyInfo.city}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <Phone className="w-4 h-4 text-amber-700 shrink-0" aria-hidden="true" />
              <a href={getTelHref(companyInfo.phone)} className="hover:text-amber-700 font-medium tabular-nums">
                {companyInfo.phone}
              </a>
            </div>
            <div className="flex items-center gap-2">
              <Mail className="w-4 h-4 text-amber-700 shrink-0" aria-hidden="true" />
              <a href={`mailto:${companyInfo.email}`} className="hover:text-amber-700 font-medium">
                {companyInfo.email}
              </a>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
};
