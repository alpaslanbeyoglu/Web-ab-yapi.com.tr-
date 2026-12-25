import React, { useState, useEffect } from 'react';
import {
  Calculator,
  Gift,
  Building2,
  Phone,
  MessageSquare,
  CheckCircle2,
  ChevronRight,
  ArrowRight,
  Handshake,
} from 'lucide-react';
import { CompanyInfo, Project } from '../types';
import { trackPhoneClick, trackWhatsAppClick } from '../utils/analytics';

interface MobileQuickGuideProps {
  companyInfo: CompanyInfo;
  projects: Project[];
  rentAssistanceTL: number;
  setActiveTab: (tab: string) => void;
  onSelectProject: (project: Project) => void;
}

export const MobileQuickGuide: React.FC<MobileQuickGuideProps> = ({
  companyInfo,
  setActiveTab,
}) => {
  const [activeTab, setActiveTabTab] = useState<'maliyet' | 'devlet' | 'muteahhit' | 'iletisim'>('maliyet');

  const [usdRate, setUsdRate] = useState<number>(42.5);
  const [isLiveRate, setIsLiveRate] = useState<boolean>(false);

  useEffect(() => {
    fetch('https://open.er-api.com/v6/latest/USD')
      .then((res) => res.json())
      .then((data) => {
        if (data && data.rates && data.rates.TRY) {
          setUsdRate(data.rates.TRY);
          setIsLiveRate(true);
        }
      })
      .catch(() => {});
  }, []);

  const [grossSqM, setGrossSqM] = useState<number>(65);
  const [unitCost, setUnitCost] = useState<number>(Math.round(800 * usdRate));

  useEffect(() => {
    setUnitCost(Math.round(800 * usdRate));
  }, [usdRate]);

  const totalCost = grossSqM * unitCost;
  const totalGovtIncentive = 1750000; // 875.000 TL hibe + 875.000 TL kredi
  const netOutOfPocket = Math.max(0, totalCost - totalGovtIncentive);

  const formattedWhatsapp = companyInfo.whatsapp.replace(/[^0-9]/g, '');

  const inquiryText = `Merhaba AB Yapı,\n\nMobil siteden ${grossSqM} m² dairem için hesaplama yaptım.\nTahmini ödeme farkı: ₺${netOutOfPocket.toLocaleString('tr-TR')}.\nÜcretsiz yerinde inceleme ve detaylı bilgi rica ediyorum.`;

  return (
    <div className="block md:hidden bg-[#1A1C1E] text-white rounded-2xl p-5 border border-stone-800 space-y-5">
      {/* Mobile Header */}
      <div className="text-center space-y-1.5 border-b border-stone-800 pb-4">
        <p className="text-xs font-semibold text-amber-400">
          Mobil Hızlı Dönüşüm Rehberi
        </p>
        <h2 className="text-xl font-bold font-outfit text-white">
          Sıkça Sorulan 4 Temel Başlık
        </h2>
        <p className="text-xs text-stone-300">
          İlgili başlığı seçerek merak ettiğiniz teknik ve mali bilgilere doğrudan ulaşın.
        </p>
      </div>

      {/* 4 Quick Tab Buttons */}
      <div className="grid grid-cols-2 gap-2 text-xs font-semibold">
        <button
          onClick={() => setActiveTabTab('maliyet')}
          className={`p-3 rounded-xl border flex items-center justify-center gap-2 transition-colors cursor-pointer ${
            activeTab === 'maliyet'
              ? 'bg-teal-700 border-teal-500 text-white'
              : 'bg-stone-900 border-stone-800 text-stone-300'
          }`}
        >
          <Calculator className="w-4 h-4 text-teal-300 shrink-0" />
          <span>1. Maliyet Hesabı</span>
        </button>

        <button
          onClick={() => setActiveTabTab('devlet')}
          className={`p-3 rounded-xl border flex items-center justify-center gap-2 transition-colors cursor-pointer ${
            activeTab === 'devlet'
              ? 'bg-amber-600 border-amber-500 text-white'
              : 'bg-stone-900 border-stone-800 text-stone-300'
          }`}
        >
          <Gift className="w-4 h-4 text-amber-300 shrink-0" />
          <span>2. Devlet Destekleri</span>
        </button>

        <button
          onClick={() => setActiveTabTab('muteahhit')}
          className={`p-3 rounded-xl border flex items-center justify-center gap-2 transition-colors cursor-pointer ${
            activeTab === 'muteahhit'
              ? 'bg-stone-700 border-stone-500 text-white'
              : 'bg-stone-900 border-stone-800 text-stone-300'
          }`}
        >
          <Building2 className="w-4 h-4 text-amber-300 shrink-0" />
          <span>3. Firma Özeti</span>
        </button>

        <button
          onClick={() => setActiveTabTab('iletisim')}
          className={`p-3 rounded-xl border flex items-center justify-center gap-2 transition-colors cursor-pointer ${
            activeTab === 'iletisim'
              ? 'bg-teal-800 border-teal-600 text-white'
              : 'bg-stone-900 border-stone-800 text-stone-300'
          }`}
        >
          <Phone className="w-4 h-4 text-teal-300 shrink-0" />
          <span>4. Bize Danışın</span>
        </button>
      </div>

      {/* TAB 1: MALIYET HESAPLAYICI */}
      {activeTab === 'maliyet' && (
        <div className="bg-stone-900/70 p-4 rounded-xl border border-stone-800 space-y-4">
          <div className="flex items-center justify-between gap-2 border-b border-stone-800 pb-2.5">
            <span className="text-xs font-bold text-teal-400 font-outfit">
              Maliyet ve Net Özkaynak İhtiyacı
            </span>
            <span className="text-[11px] text-stone-400 font-medium">
              Yarısı Bizden Dahil
            </span>
          </div>

          <div className="space-y-3 text-xs">
            <div>
              <div className="flex justify-between font-semibold text-stone-300 mb-1">
                <span>Daire Brüt Alanı:</span>
                <span className="text-teal-400 tabular-nums">{grossSqM} m²</span>
              </div>
              <input
                type="range"
                min="50"
                max="200"
                step="5"
                value={grossSqM}
                onChange={(e) => setGrossSqM(Number(e.target.value))}
                className="w-full accent-teal-500 h-2 bg-stone-800 rounded-lg cursor-pointer"
              />
            </div>

            <div>
              <div className="flex justify-between items-center mb-1">
                <label className="font-semibold text-stone-300">
                  Birim m² İnşaat Maliyeti (₺)
                </label>
                <span className="text-[11px] font-semibold text-amber-400 tabular-nums">
                  ~ ${(unitCost / usdRate).toFixed(0)} USD / m²
                </span>
              </div>
              <input
                type="number"
                step="1000"
                value={unitCost}
                onChange={(e) => setUnitCost(Number(e.target.value))}
                className="w-full bg-[#1A1C1E] border border-stone-700 rounded-xl p-2.5 text-xs font-semibold text-amber-300 tabular-nums"
              />
              <p className="text-[11px] text-stone-400 mt-1.5 leading-relaxed">
                Öntanımlı birim maliyet <strong className="text-stone-200">$800 USD / m²</strong> karşılığı{' '}
                <strong className="text-stone-200 tabular-nums">
                  ₺{unitCost.toLocaleString('tr-TR')} / m²
                </strong>{' '}
                olarak hesaplanmıştır ({isLiveRate ? 'Canlı Kur' : 'Referans Kur'}: 1 USD = ₺{usdRate.toFixed(2)}).
              </p>
            </div>

            <div className="p-3 bg-[#1A1C1E] rounded-xl space-y-1.5 border border-stone-800">
              <div className="flex justify-between text-stone-400">
                <span>Toplam Maliyet:</span>
                <span className="font-semibold text-white tabular-nums">
                  ₺{totalCost.toLocaleString('tr-TR')}
                </span>
              </div>
              <div className="flex justify-between text-stone-400">
                <span>Devlet Desteği (Hibe + Kredi):</span>
                <span className="font-semibold text-teal-400 tabular-nums">- ₺1.750.000</span>
              </div>
              <div className="pt-2 border-t border-stone-800 flex justify-between items-center">
                <span className="font-semibold text-amber-400 text-xs">
                  Tahmini Net Özkaynak Tutarı:
                </span>
                <span className="font-bold text-amber-400 text-base font-outfit tabular-nums">
                  ₺{netOutOfPocket.toLocaleString('tr-TR')}
                </span>
              </div>
            </div>

            <a
              href={`https://wa.me/${formattedWhatsapp}?text=${encodeURIComponent(inquiryText)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full bg-teal-700 hover:bg-teal-600 text-white font-semibold py-3 px-4 rounded-xl flex items-center justify-center gap-2 text-xs transition-colors"
            >
              <MessageSquare className="w-4 h-4" />
              <span>Bu Maliyet İçin Bize Danışın</span>
            </a>
          </div>
        </div>
      )}

      {/* TAB 2: DEVLET DESTEKLERI */}
      {activeTab === 'devlet' && (
        <div className="bg-stone-900/70 p-4 rounded-xl border border-stone-800 space-y-3 text-xs">
          <div className="flex items-center gap-2 text-amber-400 font-bold font-outfit border-b border-stone-800 pb-2">
            <Gift className="w-4 h-4" />
            <span>Resmi Yarısı Bizden ve Devlet Teşvikleri</span>
          </div>

          <div className="space-y-2">
            <div className="p-3 bg-[#1A1C1E] rounded-xl border border-stone-800 flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-teal-400 shrink-0 mt-0.5" />
              <div>
                <strong className="text-teal-300 block tabular-nums">
                  875.000 ₺ Karşılıksız Hibe
                </strong>
                <span className="text-[11px] text-stone-300">
                  Geri ödemesiz devlet tarafından sağlanan yapım desteği.
                </span>
              </div>
            </div>

            <div className="p-3 bg-[#1A1C1E] rounded-xl border border-stone-800 flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-teal-400 shrink-0 mt-0.5" />
              <div>
                <strong className="text-white block tabular-nums">
                  875.000 ₺ Uzun Vadeli Kredi (10 Yıl Vadeli)
                </strong>
                <span className="text-[11px] text-stone-300">
                  Hak sahibi tarafından geri ödenen, uzun vadeli resmi konut yapım kredisi.
                </span>
              </div>
            </div>

            <div className="p-3 bg-[#1A1C1E] rounded-xl border border-stone-800 flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
              <div>
                <strong className="text-amber-300 block">Taşınma ve Kira Destekleri</strong>
                <span className="text-[11px] text-stone-300">
                  Çevre, Şehircilik ve İklim Değişikliği Bakanlığı güncel uygulama esaslarına göre belirlenen tahliye ve kira destekleri.
                </span>
              </div>
            </div>

            <div className="p-3 bg-[#1A1C1E] rounded-xl border border-stone-800 flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-stone-300 shrink-0 mt-0.5" />
              <div>
                <strong className="text-white block">%1 KDV ve Harç / Damga Vergisi Muafiyeti</strong>
                <span className="text-[11px] text-stone-300">
                  6306 Sayılı Kanun kapsamında tapu, noter ve belediye harç muafiyetleri.
                </span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: FIRMA OZETI */}
      {activeTab === 'muteahhit' && (
        <div className="bg-stone-900/70 p-4 rounded-xl border border-stone-800 space-y-3 text-xs">
          <div className="flex items-center gap-2 text-amber-400 font-bold font-outfit border-b border-stone-800 pb-2">
            <Building2 className="w-4 h-4" />
            <span>Firma Özeti ve AB Yapı Güvencesi</span>
          </div>

          <p className="text-stone-300 leading-relaxed text-[11px]">
            1965&apos;ten bu yana 60 yılı aşan köklü tecrübesiyle AB Yapı, İstanbul Fatih ve tarihi yarımada çevresinde kentsel dönüşüm ve mühendislik uygulamalarında güvenilir çözüm ortağınızdır.
          </p>

          <div className="grid grid-cols-2 gap-2 text-center">
            <div className="bg-[#1A1C1E] p-3 rounded-xl border border-stone-800">
              <div className="text-lg font-bold text-amber-400 font-outfit tabular-nums">
                60+ Yıl
              </div>
              <div className="text-[11px] text-stone-400">Köklü Tecrübe</div>
            </div>
            <div className="bg-[#1A1C1E] p-3 rounded-xl border border-stone-800">
              <div className="text-lg font-bold text-teal-400 font-outfit tabular-nums">
                120+
              </div>
              <div className="text-[11px] text-stone-400">Konut ve İş Yeri</div>
            </div>
          </div>

          <div className="p-3 bg-amber-500/10 rounded-xl border border-amber-500/20 text-[11px] text-stone-200 space-y-1">
            <strong className="flex items-center gap-1.5 text-white font-semibold">
              <Handshake className="w-3.5 h-3.5 text-amber-400" />
              Ödeme Kolaylığı
            </strong>
            <p className="text-stone-300">
              Özkaynak ve fark ödemelerinde sözleşme kapsamında planlı vade seçenekleri sunuyoruz.
            </p>
          </div>

          <button
            onClick={() => setActiveTab('projects')}
            className="w-full bg-stone-800 hover:bg-stone-700 text-white font-semibold py-2.5 rounded-xl flex items-center justify-center gap-2 text-xs border border-stone-700 transition-colors cursor-pointer"
          >
            <span>Tamamlanan Projeleri İncele</span>
            <ChevronRight className="w-4 h-4 text-teal-400" />
          </button>
        </div>
      )}

      {/* TAB 4: ILETISIM */}
      {activeTab === 'iletisim' && (
        <div className="bg-stone-900/70 p-4 rounded-xl border border-stone-800 space-y-3 text-xs">
          <div className="flex items-center gap-2 text-teal-400 font-bold font-outfit border-b border-stone-800 pb-2">
            <Phone className="w-4 h-4" />
            <span>Doğrudan İletişime Geçin</span>
          </div>

          <p className="text-stone-300 text-[11px] leading-relaxed">
            Binanızın durumu veya kentsel dönüşüm şartları hakkında teknik ekibimiz ve danışmanlarımızla doğrudan görüşün:
          </p>

          <div className="space-y-2 pt-1">
            <a
              href={`https://wa.me/${formattedWhatsapp}?text=Merhaba%2C%20AB%20Yap%C4%B1%27dan%20binam%C4%B1z%20i%C3%A7in%20dan%C4%B1%C5%9Fmanl%C4%B1k%20ve%20bilgi%20almak%20istiyorum.`}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackWhatsAppClick('mobile_quick_guide_whatsapp')}
              className="w-full bg-teal-700 hover:bg-teal-600 text-white font-semibold p-3 rounded-xl flex items-center justify-center gap-2 text-xs transition-colors"
            >
              <MessageSquare className="w-4 h-4" />
              <span>WhatsApp ile Bize Danışın</span>
            </a>

            <a
              href={`tel:${companyInfo.phone.replace(/[^+\d]/g, '')}`}
              onClick={() => trackPhoneClick('mobile_quick_guide_primary_call')}
              className="w-full bg-stone-800 hover:bg-stone-700 text-white font-semibold p-3 rounded-xl flex items-center justify-center gap-2 text-xs border border-stone-700 transition-colors tabular-nums"
            >
              <Phone className="w-4 h-4 text-teal-400" />
              <span>Telefon: {companyInfo.phone}</span>
            </a>

            {companyInfo.secondaryPhone && (
              <a
                href={`tel:${companyInfo.secondaryPhone.replace(/[^+\d]/g, '')}`}
                onClick={() => trackPhoneClick('mobile_quick_guide_secondary_call')}
                className="w-full bg-stone-800 hover:bg-stone-700 text-white font-semibold p-3 rounded-xl flex items-center justify-center gap-2 text-xs border border-stone-700 transition-colors tabular-nums"
              >
                <Phone className="w-4 h-4 text-teal-400" />
                <span>Telefon 2 (Arama): {companyInfo.secondaryPhone}</span>
              </a>
            )}

            <button
              onClick={() => setActiveTab('contact')}
              className="w-full bg-[#1A1C1E] hover:bg-stone-800 text-teal-300 font-semibold p-3 rounded-xl flex items-center justify-center gap-2 text-xs border border-teal-700/40 transition-colors cursor-pointer"
            >
              <span>Ücretsiz Yerinde Teknik İnceleme İste</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
