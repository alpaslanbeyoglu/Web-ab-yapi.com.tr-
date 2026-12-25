import React, { useState, useEffect } from 'react';
import { Cookie, ShieldCheck, X, FileText, ExternalLink } from 'lucide-react';
import { CompanyInfo } from '../types';
import { useLanguage } from '../context/LanguageContext';
import { useConsent } from '../context/ConsentContext';
import { getLegalDocuments, LegalDocKey } from '../data/legalContent';

interface CookieConsentProps {
  companyInfo: CompanyInfo;
  onNavigateLegal: (doc: LegalDocKey) => void;
}

export const CookieConsent: React.FC<CookieConsentProps> = ({ companyInfo, onNavigateLegal }) => {
  const { language } = useLanguage();
  const {
    consent,
    hasDecided,
    isPreferencesOpen,
    activePolicyModal,
    openPreferences,
    closePreferences,
    openPolicyModal,
    closePolicyModal,
    acceptAll,
    rejectOptional,
    savePreferences,
  } = useConsent();

  const [analyticsDraft, setAnalyticsDraft] = useState(consent?.analytics ?? false);
  const [marketingDraft, setMarketingDraft] = useState(consent?.marketing ?? false);

  useEffect(() => {
    if (isPreferencesOpen) {
      setAnalyticsDraft(consent?.analytics ?? false);
      setMarketingDraft(consent?.marketing ?? false);
    }
  }, [isPreferencesOpen, consent]);

  const docs = getLegalDocuments(language, companyInfo);

  const ui =
    language === 'en'
      ? {
          bannerTitle: 'Cookie & Privacy Preferences',
          bannerDesc:
            'We use strictly necessary storage for core site functions. Analytics (Google Analytics 4) and advertising (Google AdSense) cookies remain disabled unless you explicitly accept them.',
          acceptAll: 'Accept All',
          rejectOptional: 'Necessary Only',
          manage: 'Manage Preferences',
          kvkkLink: 'KVKK Text',
          cookiesLink: 'Cookie Policy',
          modalTitle: 'Manage Cookie Preferences',
          modalDesc:
            'You can enable or disable optional cookie categories below. Changes apply immediately and can be updated anytime from the footer.',
          necessaryTitle: 'Strictly Necessary',
          necessaryDesc: 'Language preference, cookie choice record, and core site functionality.',
          alwaysOn: 'Always Active',
          analyticsTitle: 'Analytics Cookies (Google Analytics 4)',
          analyticsDesc:
            'Helps us measure page visits and contact clicks with IP anonymization. Data may be processed abroad by Google LLC.',
          marketingTitle: 'Advertising & Marketing (Google AdSense)',
          marketingDesc:
            'Allows loading Google AdSense ads and related measurement cookies. Disabled and not loaded unless accepted.',
          save: 'Save Preferences',
          close: 'Close',
          openFullPage: 'Open Full Page',
          lastUpdated: 'Last updated',
        }
      : language === 'ar'
      ? {
          bannerTitle: 'تفضيلات ملفات الارتباط والخصوصية',
          bannerDesc:
            'نستخدم التخزين الضروري لتشغيل الموقع. تظل ملفات التحليلات (Google Analytics 4) والإعلانات (Google AdSense) معطلة ما لم توافق عليها صراحةً.',
          acceptAll: 'قبول الكل',
          rejectOptional: 'الضرورية فقط',
          manage: 'إدارة التفضيلات',
          kvkkLink: 'نص KVKK',
          cookiesLink: 'سياسة ملفات الارتباط',
          modalTitle: 'إدارة تفضيلات ملفات الارتباط',
          modalDesc:
            'يمكنك تفعيل أو تعطيل الفئات الاختيارية أدناه. تُطبق التغييرات فوراً ويمكن تعديلها في أي وقت من تذييل الصفحة.',
          necessaryTitle: 'الضرورية للتشغيل',
          necessaryDesc: 'اللغة وسجل الموافقة والوظائف الأساسية للموقع.',
          alwaysOn: 'نشطة دائماً',
          analyticsTitle: 'ملفات التحليلات (Google Analytics 4)',
          analyticsDesc: 'تساعد على قياس الزيارات بشكل مجهول مع إخفاء IP.',
          marketingTitle: 'ملفات الإعلان والتسويق (Google AdSense)',
          marketingDesc: 'لا يتم تحميل السكربت الإعلاني إلا عند موافقتك.',
          save: 'حفظ التفضيلات',
          close: 'إغلاق',
          openFullPage: 'فتح الصفحة الكاملة',
          lastUpdated: 'آخر تحديث',
        }
      : {
          bannerTitle: 'Çerez ve KVKK Tercihleriniz',
          bannerDesc:
            'Sitemizin temel işlevleri için zorunlu depolama kullanıyoruz. Analitik (Google Analytics 4) ve reklam (Google AdSense) çerezleri siz açık rıza vermeden çalıştırılmaz.',
          acceptAll: 'Tümünü Kabul Et',
          rejectOptional: 'Yalnızca Zorunlu',
          manage: 'Tercihleri Yönet',
          kvkkLink: 'KVKK Aydınlatma Metni',
          cookiesLink: 'Çerez Politikası',
          modalTitle: 'Çerez Tercihlerini Yönet',
          modalDesc:
            'İsteğe bağlı çerez kategorilerini aşağıdan açıp kapatabilirsiniz. Tercihinizi dilediğiniz zaman sayfa altındaki bağlantıdan değiştirebilirsiniz.',
          necessaryTitle: 'Zorunlu Çerezler ve Depolama',
          necessaryDesc: 'Dil tercihi, çerez karar kaydınız ve sitenin güvenli çalışması için gereklidir.',
          alwaysOn: 'Her Zaman Aktif',
          analyticsTitle: 'Analitik Çerezler (Google Analytics 4)',
          analyticsDesc:
            'Ziyaretçi sayılarını ve iletişim tıklamalarını IP anonimleştirmesiyle ölçer. Onay verirseniz veriler yurt dışında (Google LLC) işlenebilir.',
          marketingTitle: 'Reklam ve Pazarlama (Google AdSense)',
          marketingDesc:
            'Google AdSense reklam betiği ve ölçüm çerezleri yalnızca bu izni verdiğinizde yüklenir; varsayılan olarak tamamen kapalıdır.',
          save: 'Tercihlerimi Kaydet',
          close: 'Kapat',
          openFullPage: 'Tam Sayfada Aç',
          lastUpdated: 'Son güncelleme',
        };

  return (
    <>
      {/* Bottom Cookie Consent Banner (shown until user makes an explicit choice) */}
      {!hasDecided && !isPreferencesOpen && (
        <aside
          role="dialog"
          aria-live="polite"
          aria-label={ui.bannerTitle}
          className="fixed bottom-4 inset-x-4 z-[60] max-w-5xl mx-auto"
        >
          <div className="bg-[#1A1C1E] text-stone-100 border border-stone-700/90 rounded-2xl shadow-2xl p-4 sm:p-5 flex flex-col lg:flex-row lg:items-center gap-4">
            <div className="flex items-start gap-3 flex-1 min-w-0">
              <div className="w-9 h-9 rounded-xl bg-amber-500/15 border border-amber-500/30 flex items-center justify-center text-amber-400 shrink-0 mt-0.5">
                <Cookie className="w-4 h-4" aria-hidden="true" />
              </div>
              <div className="space-y-1 text-xs leading-relaxed">
                <div className="font-semibold text-white text-sm">{ui.bannerTitle}</div>
                <p className="text-stone-300">{ui.bannerDesc}</p>
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 pt-0.5 text-[11px] font-medium">
                  <button
                    type="button"
                    onClick={() => openPolicyModal('kvkk')}
                    className="text-amber-400 hover:text-amber-300 underline underline-offset-2 cursor-pointer"
                  >
                    {ui.kvkkLink}
                  </button>
                  <span className="text-stone-600" aria-hidden="true">·</span>
                  <button
                    type="button"
                    onClick={() => openPolicyModal('cookies')}
                    className="text-amber-400 hover:text-amber-300 underline underline-offset-2 cursor-pointer"
                  >
                    {ui.cookiesLink}
                  </button>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={openPreferences}
                className="min-h-[44px] px-4 py-2 rounded-xl border border-stone-700 hover:border-stone-500 text-stone-200 hover:text-white text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap"
              >
                {ui.manage}
              </button>
              <button
                type="button"
                onClick={rejectOptional}
                className="min-h-[44px] px-4 py-2 rounded-xl bg-stone-800 hover:bg-stone-700 border border-stone-600 text-white text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap"
              >
                {ui.rejectOptional}
              </button>
              <button
                type="button"
                onClick={acceptAll}
                className="min-h-[44px] px-4 py-2 rounded-xl bg-amber-600 hover:bg-amber-500 text-white text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap"
              >
                {ui.acceptAll}
              </button>
            </div>
          </div>
        </aside>
      )}

      {/* Cookie Preferences Modal */}
      {isPreferencesOpen && (
        <div
          className="fixed inset-0 z-[70] flex items-center justify-center p-4 bg-stone-950/80 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label={ui.modalTitle}
        >
          <div className="bg-stone-900 border border-stone-700 text-stone-100 rounded-2xl shadow-2xl max-w-lg w-full overflow-hidden flex flex-col max-h-[90vh]">
            <div className="p-5 border-b border-stone-800 flex items-center justify-between bg-[#1A1C1E]">
              <div className="flex items-center gap-2.5">
                <ShieldCheck className="w-5 h-5 text-amber-500 shrink-0" aria-hidden="true" />
                <h2 className="font-semibold text-base text-white">{ui.modalTitle}</h2>
              </div>
              <button
                type="button"
                onClick={closePreferences}
                className="w-8 h-8 rounded-lg bg-stone-800 hover:bg-stone-700 text-stone-300 hover:text-white flex items-center justify-center transition-colors cursor-pointer"
                aria-label={ui.close}
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-5 overflow-y-auto space-y-4 text-xs">
              <p className="text-stone-300 leading-relaxed">{ui.modalDesc}</p>

              {/* Necessary */}
              <div className="p-4 rounded-xl bg-[#1A1C1E] border border-stone-800 flex items-start justify-between gap-4">
                <div className="space-y-1">
                  <div className="font-semibold text-white text-sm">{ui.necessaryTitle}</div>
                  <p className="text-stone-400 leading-relaxed">{ui.necessaryDesc}</p>
                </div>
                <span className="text-[11px] font-semibold text-amber-400 whitespace-nowrap pt-0.5">
                  {ui.alwaysOn}
                </span>
              </div>

              {/* Analytics */}
              <label className="p-4 rounded-xl bg-[#1A1C1E] border border-stone-800 flex items-start justify-between gap-4 cursor-pointer hover:border-stone-600 transition-colors">
                <div className="space-y-1">
                  <div className="font-semibold text-white text-sm">{ui.analyticsTitle}</div>
                  <p className="text-stone-400 leading-relaxed">{ui.analyticsDesc}</p>
                </div>
                <input
                  type="checkbox"
                  checked={analyticsDraft}
                  onChange={(e) => setAnalyticsDraft(e.target.checked)}
                  className="mt-1 w-5 h-5 accent-amber-600 cursor-pointer shrink-0"
                />
              </label>

              {/* Marketing / AdSense */}
              <label className="p-4 rounded-xl bg-[#1A1C1E] border border-stone-800 flex items-start justify-between gap-4 cursor-pointer hover:border-stone-600 transition-colors">
                <div className="space-y-1">
                  <div className="font-semibold text-white text-sm">{ui.marketingTitle}</div>
                  <p className="text-stone-400 leading-relaxed">{ui.marketingDesc}</p>
                </div>
                <input
                  type="checkbox"
                  checked={marketingDraft}
                  onChange={(e) => setMarketingDraft(e.target.checked)}
                  className="mt-1 w-5 h-5 accent-amber-600 cursor-pointer shrink-0"
                />
              </label>
            </div>

            <div className="p-4 bg-[#1A1C1E] border-t border-stone-800 flex flex-col sm:flex-row items-stretch sm:items-center justify-end gap-2">
              <button
                type="button"
                onClick={rejectOptional}
                className="min-h-[44px] px-4 py-2 rounded-xl bg-stone-800 hover:bg-stone-700 border border-stone-600 text-white text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap"
              >
                {ui.rejectOptional}
              </button>
              <button
                type="button"
                onClick={() =>
                  savePreferences({ analytics: analyticsDraft, marketing: marketingDraft })
                }
                className="min-h-[44px] px-4 py-2 rounded-xl bg-stone-700 hover:bg-stone-600 text-white text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap"
              >
                {ui.save}
              </button>
              <button
                type="button"
                onClick={acceptAll}
                className="min-h-[44px] px-4 py-2 rounded-xl bg-amber-600 hover:bg-amber-500 text-white text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap"
              >
                {ui.acceptAll}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Quick In-Place Legal Policy Modal (preserves form state when reading KVKK notice) */}
      {activePolicyModal && (
        <div
          className="fixed inset-0 z-[75] flex items-center justify-center p-4 bg-stone-950/80 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label={docs[activePolicyModal].title}
        >
          <div className="bg-stone-900 border border-stone-700 text-stone-100 rounded-2xl shadow-2xl max-w-2xl w-full overflow-hidden flex flex-col max-h-[88vh]">
            <div className="p-5 border-b border-stone-800 flex items-center justify-between gap-3 bg-[#1A1C1E]">
              <div className="flex items-center gap-2.5 min-w-0">
                <FileText className="w-4 h-4 text-amber-500 shrink-0" aria-hidden="true" />
                <div className="min-w-0">
                  <h2 className="font-semibold text-base text-white truncate">
                    {docs[activePolicyModal].title}
                  </h2>
                  <p className="text-[11px] text-stone-400">
                    {ui.lastUpdated}: {docs[activePolicyModal].lastUpdated}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={closePolicyModal}
                className="w-8 h-8 rounded-lg bg-stone-800 hover:bg-stone-700 text-stone-300 hover:text-white flex items-center justify-center transition-colors cursor-pointer shrink-0"
                aria-label={ui.close}
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-6 overflow-y-auto space-y-5 text-xs text-stone-300 leading-relaxed">
              <p className="text-stone-400">{docs[activePolicyModal].subtitle}</p>
              {docs[activePolicyModal].sections.map((section) => (
                <section key={section.heading} className="space-y-2">
                  <h3 className="font-semibold text-stone-100 text-sm">{section.heading}</h3>
                  {section.paragraphs?.map((p, i) => (
                    <p key={i}>{p}</p>
                  ))}
                  {section.bullets && (
                    <ul className="list-disc ps-5 space-y-1.5 text-stone-300">
                      {section.bullets.map((item, i) => (
                        <li key={i}>{item}</li>
                      ))}
                    </ul>
                  )}
                </section>
              ))}
            </div>

            <div className="p-4 bg-[#1A1C1E] border-t border-stone-800 flex flex-wrap items-center justify-between gap-2">
              <button
                type="button"
                onClick={() => {
                  const doc = activePolicyModal;
                  closePolicyModal();
                  onNavigateLegal(doc);
                }}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-amber-400 hover:text-amber-300 cursor-pointer"
              >
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{ui.openFullPage}</span>
              </button>
              <div className="flex items-center gap-2">
                {activePolicyModal === 'cookies' && (
                  <button
                    type="button"
                    onClick={() => {
                      closePolicyModal();
                      openPreferences();
                    }}
                    className="px-4 py-2 bg-stone-800 hover:bg-stone-700 border border-stone-600 text-white font-semibold text-xs rounded-lg transition-colors cursor-pointer"
                  >
                    {ui.manage}
                  </button>
                )}
                <button
                  type="button"
                  onClick={closePolicyModal}
                  className="px-4 py-2 bg-amber-600 hover:bg-amber-500 text-white font-semibold text-xs rounded-lg transition-colors cursor-pointer"
                >
                  {ui.close}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
