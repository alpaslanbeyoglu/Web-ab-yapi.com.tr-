import React, { useState, useEffect } from 'react';
import {
  Calculator,
  AlertTriangle,
  CheckCircle2,
  Info,
  MessageSquare,
  ArrowUpRight,
} from 'lucide-react';
import { trackWhatsAppClick, trackCalculatorUse } from '../utils/analytics';

interface CalculatorProps {
  rentAssistanceTL: number;
  whatsappNumber: string;
}

export const KentselDonusumCalculator: React.FC<CalculatorProps> = ({
  whatsappNumber,
}) => {
  const [usdRate, setUsdRate] = useState<number>(42.50);

  useEffect(() => {
    fetch('https://open.er-api.com/v6/latest/USD')
      .then((res) => res.json())
      .then((data) => {
        if (data && data.rates && data.rates.TRY) {
          setUsdRate(data.rates.TRY);
        }
      })
      .catch(() => {});
  }, []);

  const DEFAULT_USD_PER_SQM = 800;
  const DEFAULT_TL_PER_SQM = Math.round(DEFAULT_USD_PER_SQM * usdRate);

  const [district, setDistrict] = useState('Fatih');
  const [constructionYear, setConstructionYear] = useState<number>(1992);
  const [grossSqM, setGrossSqM] = useState<number>(65);
  const [unitCostPerSqM, setUnitCostPerSqM] = useState<number>(DEFAULT_TL_PER_SQM);
  const [apartmentCount, setApartmentCount] = useState<number>(10);

  useEffect(() => {
    setUnitCostPerSqM(Math.round(800 * usdRate));
  }, [usdRate]);

  // Official Yarısı Bizden Government Incentives Constants (Residential unit)
  const GRANT_TL = 875000; // 875 Bin TL Karşılıksız Hibe
  const LOAN_TL = 875000;  // 875 Bin TL Uygun Kredi (Mülk sahibi geri öder)
  const MOVING_ASSISTANCE_TL = 125000; // 125 Bin TL Taşınma Desteği
  const TOTAL_SUPPORT_PACKAGE = GRANT_TL + LOAN_TL + MOVING_ASSISTANCE_TL; // 1.875.000 TL

  // Calculations
  const totalConstructionCost = grossSqM * unitCostPerSqM;
  const netAfterGrantOnly = Math.max(0, totalConstructionCost - GRANT_TL);
  const netAfterGrantAndLoan = Math.max(0, totalConstructionCost - (GRANT_TL + LOAN_TL));

  const getEraTechnicalSummary = (year: number) => {
    if (year < 1999) {
      return {
        era: '1999 Öncesi Yapı',
        riskLevel: 'Yüksek Öncelikli İnceleme',
        textColor: 'text-red-700',
        bgBadge: 'bg-red-50 border-red-200',
        icon: AlertTriangle,
        summary:
          '1999 öncesi yapılarda hazır beton ve nervürlü donatı standartları yaygınlaşmadığından riskli yapı tespiti ve karot incelemesi önerilir.',
      };
    } else if (year >= 1999 && year <= 2007) {
      return {
        era: '1999 - 2007 Arası',
        riskLevel: 'Orta Düzey İnceleme',
        textColor: 'text-amber-700',
        bgBadge: 'bg-amber-50 border-amber-200',
        icon: Info,
        summary:
          '1998 yönetmeliğine göre inşa edilmiştir; güncel TBDY 2018 performans standartları için statik kontrol tavsiye edilir.',
      };
    } else if (year > 2007 && year <= 2018) {
      return {
        era: '2007 - 2018 Arası',
        riskLevel: 'Düşük Risk Grubu',
        textColor: 'text-teal-800',
        bgBadge: 'bg-teal-50 border-teal-200',
        icon: Info,
        summary:
          '2007 deprem yönetmeliği ve yapı denetim sürecine tabi olarak inşa edilmiş dönem yapısıdır.',
      };
    } else {
      return {
        era: '2018 Sonrası',
        riskLevel: 'TBDY 2018 Standartları',
        textColor: 'text-emerald-700',
        bgBadge: 'bg-emerald-50 border-emerald-200',
        icon: CheckCircle2,
        summary:
          'Güncel Türkiye Bina Deprem Yönetmeliği (TBDY 2018), onaylı zemin etüdü ve proje statik hesabına uygun yapıdır.',
      };
    }
  };

  const eraInfo = getEraTechnicalSummary(constructionYear);
  const EraIcon = eraInfo.icon;
  const formattedWhatsapp = whatsappNumber.replace(/[^0-9]/g, '');

  const inquiryText = `Merhaba AB Yapı,\n\nİstanbul ${district} bölgesinde ${constructionYear} yapımı, ${grossSqM} m² brüt alanlı dairemiz için kentsel dönüşüm maliyet simülasyonu yaptım.\n\nTahmini inşaat maliyeti: ₺${totalConstructionCost.toLocaleString('tr-TR')}\nHibe düşüldükten sonra kalan tutar: ₺${netAfterGrantOnly.toLocaleString('tr-TR')}\n\nDetaylı inceleme ve teklif almak istiyorum.`;

  return (
    <div className="bg-white rounded-2xl border border-stone-200 overflow-hidden">
      <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
        {/* Left: Interactive Inputs Workbench */}
        <div className="lg:col-span-7 p-6 md:p-8 lg:p-10 space-y-6">
          <div className="space-y-1.5 border-b border-stone-200 pb-4">
            <div className="flex items-center gap-2 text-xs font-medium text-teal-800">
              <Calculator className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Etkileşimli Finansman & Maliyet Aracı</span>
            </div>
            <h2 className="text-2xl md:text-3xl font-bold font-outfit text-stone-950 tracking-tight">
              Dönüşüm Maliyet Simülasyonu
            </h2>
            <p className="text-xs md:text-sm text-stone-600">
              Dairenizin brüt alanını ve yapım yılını girerek Yarısı Bizden hibe/kredi dengesini anında hesaplayın.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="sm:col-span-2">
              <label htmlFor="calc-district" className="block text-xs font-semibold text-stone-700 mb-1.5">
                İlçe Seçimi
              </label>
              <select
                id="calc-district"
                value={district}
                onChange={(e) => setDistrict(e.target.value)}
                className="w-full bg-[#F7F5F0] border border-stone-300 rounded-lg px-3.5 py-2.5 text-sm font-medium text-stone-900 focus:outline-hidden focus:border-teal-800 transition-colors"
              >
                <option value="Fatih">Fatih</option>
                <option value="Zeytinburnu">Zeytinburnu</option>
                <option value="Bakırköy">Bakırköy</option>
                <option value="Beşiktaş">Beşiktaş</option>
                <option value="Diğer">Diğer (Avrupa Yakası)</option>
              </select>
            </div>

            <div>
              <label htmlFor="calc-year" className="block text-xs font-semibold text-stone-700 mb-1.5">
                Bina Yapım Yılı
              </label>
              <input
                id="calc-year"
                type="number"
                value={constructionYear}
                onChange={(e) => setConstructionYear(Number(e.target.value))}
                className="w-full bg-[#F7F5F0] border border-stone-300 rounded-lg px-3.5 py-2.5 text-sm font-medium text-stone-900 tabular-nums focus:outline-hidden focus:border-teal-800"
              />
            </div>

            <div>
              <label htmlFor="calc-apts" className="block text-xs font-semibold text-stone-700 mb-1.5">
                Bağımsız Bölüm Sayısı
              </label>
              <input
                id="calc-apts"
                type="number"
                value={apartmentCount}
                onChange={(e) => setApartmentCount(Number(e.target.value))}
                className="w-full bg-[#F7F5F0] border border-stone-300 rounded-lg px-3.5 py-2.5 text-sm font-medium text-stone-900 tabular-nums focus:outline-hidden focus:border-teal-800"
              />
            </div>

            <div>
              <label htmlFor="calc-sqm" className="block text-xs font-semibold text-stone-700 mb-1.5">
                Daire Brüt Alanı (m²)
              </label>
              <input
                id="calc-sqm"
                type="number"
                value={grossSqM}
                onChange={(e) => setGrossSqM(Number(e.target.value))}
                className="w-full bg-[#F7F5F0] border border-stone-300 rounded-lg px-3.5 py-2.5 text-sm font-medium text-stone-900 tabular-nums focus:outline-hidden focus:border-teal-800"
              />
            </div>

            <div>
              <label htmlFor="calc-unit" className="block text-xs font-semibold text-stone-700 mb-1.5">
                Birim Yapım Maliyeti (₺/m²)
              </label>
              <input
                id="calc-unit"
                type="number"
                value={unitCostPerSqM}
                onChange={(e) => setUnitCostPerSqM(Number(e.target.value))}
                className="w-full bg-[#F7F5F0] border border-stone-300 rounded-lg px-3.5 py-2.5 text-sm font-semibold text-teal-900 tabular-nums focus:outline-hidden focus:border-teal-800"
              />
            </div>
          </div>

          {/* Technical Era Evaluation */}
          <div className={`p-4 rounded-xl border ${eraInfo.bgBadge} space-y-1.5`}>
            <div className={`flex items-center gap-2 text-xs font-semibold ${eraInfo.textColor}`}>
              <EraIcon className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{eraInfo.era} · {eraInfo.riskLevel}</span>
            </div>
            <p className="text-xs text-stone-700 leading-relaxed">
              {eraInfo.summary}
            </p>
          </div>
        </div>

        {/* Right: Obsidian Architectural Summary Sheet */}
        <div className="lg:col-span-5 bg-[#1A1C1E] text-stone-100 p-6 md:p-8 lg:p-10 flex flex-col justify-between space-y-6">
          <div className="space-y-5">
            <div className="border-b border-stone-800 pb-3">
              <span className="text-xs text-amber-500 font-medium">Bireysel Daire Özeti</span>
              <h3 className="text-lg font-bold font-outfit text-white mt-0.5">
                Maliyet ve Devlet Desteği Dökümü
              </h3>
            </div>

            <div className="space-y-3 text-xs">
              <div className="flex items-center justify-between py-2 border-b border-stone-800/80">
                <span className="text-stone-400">Tahmini İnşaat Maliyeti</span>
                <span className="font-semibold text-white text-sm tabular-nums">
                  ₺{totalConstructionCost.toLocaleString('tr-TR')}
                </span>
              </div>

              <div className="flex items-center justify-between py-2 border-b border-stone-800/80">
                <div>
                  <span className="text-emerald-400 font-medium block">Devlet Hibe Desteği</span>
                  <span className="text-[11px] text-stone-400">Karşılıksız, geri ödemesiz destek</span>
                </div>
                <span className="font-semibold text-emerald-400 text-sm tabular-nums">
                  - ₺{GRANT_TL.toLocaleString('tr-TR')}
                </span>
              </div>

              <div className="flex items-center justify-between py-2 border-b border-stone-800/80">
                <div className="pr-3">
                  <span className="text-stone-200 font-medium block">Devlet Kredi İmkanı (Geri Ödemeli)</span>
                  <span className="text-[11px] text-stone-400">
                    1 yıl ödemesiz, 10 yıl vadeyle mülk sahibi tarafından geri ödenir
                  </span>
                </div>
                <span className="font-semibold text-amber-400 text-sm tabular-nums shrink-0">
                  ₺{LOAN_TL.toLocaleString('tr-TR')}
                </span>
              </div>

              <div className="flex items-center justify-between py-2 border-b border-stone-800/80">
                <span className="text-stone-400">Tek Seferlik Taşınma Desteği</span>
                <span className="font-medium text-stone-200 tabular-nums">
                  ₺{MOVING_ASSISTANCE_TL.toLocaleString('tr-TR')}
                </span>
              </div>

              <div className="pt-2 space-y-2">
                <div className="flex items-baseline justify-between">
                  <div>
                    <span className="text-stone-200 font-semibold block">Kredi Dahil Net Özkaynak İhtiyacı</span>
                    <span className="text-[11px] text-stone-400">
                      Hibe + Kredi kullanıldığında peşin fark (Toplam destek paketi: ₺{TOTAL_SUPPORT_PACKAGE.toLocaleString('tr-TR')})
                    </span>
                  </div>
                  <span className="font-bold text-white text-xl font-outfit tabular-nums shrink-0 pl-2">
                    ₺{netAfterGrantAndLoan.toLocaleString('tr-TR')}
                  </span>
                </div>

                <div className="flex items-baseline justify-between pt-2 border-t border-stone-800">
                  <span className="text-stone-400 text-[11px]">
                    Kredi kullanılmadan (yalnızca hibe sonrası) toplam ödeme
                  </span>
                  <span className="font-semibold text-stone-300 text-xs tabular-nums shrink-0 pl-2">
                    ₺{netAfterGrantOnly.toLocaleString('tr-TR')}
                  </span>
                </div>
              </div>
            </div>
          </div>

          <a
            href={`https://wa.me/${formattedWhatsapp}?text=${encodeURIComponent(inquiryText)}`}
            onClick={() => {
              trackCalculatorUse(district, apartmentCount, grossSqM);
              trackWhatsAppClick('calculator_quote_request', `${district} - ${apartmentCount} Daire`);
            }}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full min-h-[48px] bg-amber-600 hover:bg-amber-500 text-white font-semibold py-3 px-4 rounded-lg text-xs flex items-center justify-center gap-2 transition-colors cursor-pointer press-feedback"
          >
            <MessageSquare className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>WhatsApp’tan Ön İnceleme &amp; Teklif İste</span>
            <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
          </a>
        </div>
      </div>
    </div>
  );
};
