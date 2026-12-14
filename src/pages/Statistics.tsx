import React, { useState, useMemo } from 'react';
import { IstanbulConstructionStats } from '../types';
import { useLanguage } from '../context/LanguageContext';
import {
  AlertTriangle,
  ShieldCheck,
  Search,
  Building,
  X,
  ArrowUpDown,
  Info,
} from 'lucide-react';

interface StatisticsProps {
  stats: IstanbulConstructionStats;
  setActiveTab: (tab: string) => void;
}

const EUROPEAN_DISTRICTS = new Set([
  'Fatih', 'Zeytinburnu', 'Avcılar', 'Küçükçekmece', 'Bakırköy', 'Bahçelievler',
  'Güngören', 'Bağcılar', 'Esenler', 'Bayrampaşa', 'Gaziosmanpaşa', 'Sultangazi',
  'Eyüpsultan', 'Beyoğlu', 'Şişli', 'Beşiktaş', 'Kağıthane', 'Sarıyer',
  'Başakşehir', 'Esenyurt', 'Beylikdüzü', 'Büyükçekmece', 'Silivri', 'Çatalca', 'Arnavutköy',
]);

const normalizeText = (text: string): string => {
  return text
    .toLocaleLowerCase('tr-TR')
    .replace(/ı/g, 'i')
    .replace(/ğ/g, 'g')
    .replace(/ü/g, 'u')
    .replace(/ş/g, 's')
    .replace(/ö/g, 'o')
    .replace(/ç/g, 'c');
};

export const Statistics: React.FC<StatisticsProps> = ({ stats, setActiveTab }) => {
  const [searchDistrict, setSearchDistrict] = useState('');
  const [sideFilter, setSideFilter] = useState<'all' | 'europe' | 'asia' | 'high-risk'>('all');
  const [sortBy, setSortBy] = useState<'risky' | 'renewed' | 'age' | 'name'>('risky');
  const [sortAsc, setSortAsc] = useState<boolean>(false);
  const { language } = useLanguage();

  const totalTargetProgressPercent = Math.round(
    (stats.totalRenewedUnits / stats.totalRiskyUnitsTarget) * 100
  );

  const filteredAndSortedDistricts = useMemo(() => {
    const normalizedSearch = normalizeText(searchDistrict.trim());

    return stats.districtBreakdown
      .filter((d) => {
        if (normalizedSearch) {
          const normName = normalizeText(d.district);
          if (!normName.includes(normalizedSearch)) return false;
        }

        const isEurope = EUROPEAN_DISTRICTS.has(d.district);
        if (sideFilter === 'europe' && !isEurope) return false;
        if (sideFilter === 'asia' && isEurope) return false;
        if (sideFilter === 'high-risk' && d.riskFactor !== 'Yüksek') return false;

        return true;
      })
      .sort((a, b) => {
        let diff = 0;
        if (sortBy === 'risky') diff = b.riskyBuildingCount - a.riskyBuildingCount;
        else if (sortBy === 'renewed') diff = b.renewedBuildingCount - a.renewedBuildingCount;
        else if (sortBy === 'age') diff = b.avgBuildingAge - a.avgBuildingAge;
        else if (sortBy === 'name') diff = a.district.localeCompare(b.district, 'tr-TR');

        return sortAsc ? -diff : diff;
      });
  }, [stats.districtBreakdown, searchDistrict, sideFilter, sortBy, sortAsc]);

  const toggleSort = (column: 'risky' | 'renewed' | 'age' | 'name') => {
    if (sortBy === column) {
      setSortAsc(!sortAsc);
    } else {
      setSortBy(column);
      setSortAsc(false);
    }
  };

  const translations = {
    tr: {
      badge: 'Resmi Veri ve Sektörel Analiz',
      title: 'İstanbul İnşaat ve Kentsel Dönüşüm İstatistikleri',
      desc: 'İstanbul geneli 39 ilçenin İBB Deprem Zemin İnceleme Müdürlüğü ve Çevre, Şehircilik ve İklim Değişikliği Bakanlığı resmi verilerine dayalı bina envanteri, risk faktörleri ve kentsel dönüşüm ilerleme tablosu.',
      lastUpdated: 'Son Güncelleme:',
      officialSource: 'Kaynak: İBB Deprem Kayıp Tahminleri & TÜİK Yapı Envanteri',
      targetTitle: 'İstanbul Toplam Riskli Yapı Dönüşüm Hedefi',
      targetDesc: 'Çevre, Şehircilik ve İklim Değişikliği Bakanlığı ve İBB kentsel dönüşüm projeksiyonu',
      completedUnits: 'Konut',
      progressLabel: 'Dönüşüm Tamamlanma Oranı',
      ageTitle: 'İstanbul Bina Yaşı Dağılımı',
      ageDesc: '1999 Deprem Yönetmeliği öncesi ve sonrası yapı stoğu görünümü',
      criticalBadge: 'Kritik Risk Alanı',
      agePre1999: '1999 Öncesi Binalar (Kritik Risk)',
      ageMid: '1999 - 2018 Arası Binalar (Orta Seviye)',
      agePost2018: '2018 Sonrası (Deprem Güvenlikli)',
      noteTitle: 'Önemli Resmi Veri Özeti',
      noteText: '1999 öncesi inşa edilen binaların büyük kısmında hazır beton ve nervürlü donatı teknolojisi bulunmamaktadır. 6306 Sayılı Kanun kapsamında salt çoğunlukla (%50+1) hızlı inceleme ve yenileme başlatılabilmektedir.',
      tableTitle: '39 İlçe Bazlı Kentsel Dönüşüm ve Risk Tablosu',
      tableDesc: 'İstanbul’un tüm ilçelerindeki tespit edilmiş riskli binalar, yenilenen yapılar ve ortalama bina yaşları',
      searchPlaceholder: 'İlçe ara (Örn: Fatih, Kadıköy, Bakırköy, Avcılar)...',
      filterAll: 'Tüm İlçeler (39)',
      filterEurope: 'Avrupa Yakası (25)',
      filterAsia: 'Anadolu Yakası (14)',
      filterHighRisk: 'Yüksek Riskli İlçeler',
      showingCount: 'ilçe listeleniyor',
      clearSearch: 'Temizle',
      noResults: 'Arama kriterinize uygun ilçe bulunamadı.',
      thDistrict: 'İlçe Adı',
      thRisky: 'Riskli / Öncelikli Bina',
      thRenewed: 'Yenilenen / Ruhsatlı',
      thAge: 'Ort. Bina Yaşı',
      thRiskFactor: 'Risk Faktörü',
      thAction: 'Aksiyon',
      btnAction: 'İnceleme İsteyin',
      years: 'Yıl',
      highRisk: 'Yüksek',
      medHighRisk: 'Orta-Yüksek',
      medRisk: 'Orta',
    },
    en: {
      badge: 'Official Data & Sectoral Analysis',
      title: 'Istanbul Construction & Urban Transformation Statistics',
      desc: 'Building stock inventory, seismic risk factors, and urban transformation progress table for all 39 districts of Istanbul based on official IMM and Ministry data.',
      lastUpdated: 'Last Updated:',
      officialSource: 'Source: IMM Seismic Risk Reports & TURKSTAT Building Inventory',
      targetTitle: 'Istanbul Total Risky Building Transformation Target',
      targetDesc: 'Ministry of Environment, Urbanization and Climate Change & IMM urban transformation projection',
      completedUnits: 'Units',
      progressLabel: 'Transformation Completion Rate',
      ageTitle: 'Istanbul Building Age Distribution',
      ageDesc: 'Building stock profile before and after the 1999 Earthquake Regulations',
      criticalBadge: 'Critical Risk Zone',
      agePre1999: 'Pre-1999 Buildings (Critical Risk)',
      ageMid: '1999 - 2018 Buildings (Medium Risk)',
      agePost2018: 'Post-2018 Buildings (Earthquake Safe)',
      noteTitle: 'Official Data Summary',
      noteText: 'Most buildings constructed before 1999 lack ready-mixed concrete and ribbed rebar. Under Law No. 6306, renewal can be initiated with a simple majority (50%+1).',
      tableTitle: '39 Districts Urban Transformation & Risk Table',
      tableDesc: 'Detected risky buildings, renewed structures, and average building ages across all Istanbul districts',
      searchPlaceholder: 'Search district (e.g. Fatih, Kadıköy, Bakırköy)...',
      filterAll: 'All Districts (39)',
      filterEurope: 'European Side (25)',
      filterAsia: 'Asian Side (14)',
      filterHighRisk: 'High Risk Districts',
      showingCount: 'districts shown',
      clearSearch: 'Clear',
      noResults: 'No district matching your search criteria was found.',
      thDistrict: 'District Name',
      thRisky: 'Risky / Priority Buildings',
      thRenewed: 'Renewed / Licensed',
      thAge: 'Avg. Building Age',
      thRiskFactor: 'Risk Factor',
      thAction: 'Action',
      btnAction: 'Request Inspection',
      years: 'Years',
      highRisk: 'High',
      medHighRisk: 'Med-High',
      medRisk: 'Medium',
    },
    ar: {
      badge: 'البيانات الرسمية والتحليل القطاعي',
      title: 'إحصاءات البناء والتحول الحضري في إسطنبول',
      desc: 'جدول جرد المباني وعوامل المخاطر الزلزالية وتقدم التحول الحضري لجميع مناطق إسطنبول البالغ عددها 39 منطقة بناءً على البيانات الرسمية.',
      lastUpdated: 'آخر تحديث:',
      officialSource: 'المصدر: تقارير مخاطر بلدية إسطنبول وهيئة الإحصاء التركية',
      targetTitle: 'الهدف الإجمالي لتحول المباني الخطرة في إسطنبول',
      targetDesc: 'توقعات التحول الحضري لوزارة البيئة والتطوير العمراني وبلدية إسطنبول الكبرى',
      completedUnits: 'وحدة سكنية',
      progressLabel: 'معدل إنجاز التحول',
      ageTitle: 'توزيع أعمار المباني في إسطنبول',
      ageDesc: 'وضع الرصيد العقاري قبل وبعد لوائح الزلازل لعام 1999',
      criticalBadge: 'منطقة خطر حرج',
      agePre1999: 'مبانٍ قبل عام 1999 (خطر حرج)',
      ageMid: 'مبانٍ بين عامي 1999 و 2018 (خطر متوسط)',
      agePost2018: 'مبانٍ بعد عام 2018 (آمنة ضد الزلازل)',
      noteTitle: 'ملخص البيانات الرسمية',
      noteText: 'تفتقر معظم المباني المشيدة قبل عام 1999 إلى الخرسانة الجاهزة وحديد التسليح الحديث. بموجب القانون رقم 6306، يمكن بدء التجديد بالأغلبية البسيطة (50%+1).',
      tableTitle: 'جدول التحول الحضري والمخاطر لـ 39 منطقة',
      tableDesc: 'المباني الخطرة المكتشفة، والهياكل المجددة، ومتوسط أعمار المباني في جميع مناطق إسطنبول',
      searchPlaceholder: 'البحث عن منطقة (مثال: الفاتح، كاديكوي، باكركوي)...',
      filterAll: 'جميع المناطق (39)',
      filterEurope: 'الجانب الأوروبي (25)',
      filterAsia: 'الجانب الآسيوي (14)',
      filterHighRisk: 'المناطق عالية المخاطر',
      showingCount: 'منطقة معروضة',
      clearSearch: 'مسح',
      noResults: 'لم يتم العثور على أي منطقة تطابق معايير البحث.',
      thDistrict: 'اسم المنطقة',
      thRisky: 'مبانٍ خطرة / أولوية',
      thRenewed: 'مبانٍ مجددة / مرخصة',
      thAge: 'متوسط عمر المبنى',
      thRiskFactor: 'عامل الخطر',
      thAction: 'الإجراء',
      btnAction: 'طلب فحص',
      years: 'عام',
      highRisk: 'مرتفع',
      medHighRisk: 'متوسط-مرتفع',
      medRisk: 'متوسط',
    },
  };

  const activeTrans = translations[language] || translations['tr'];

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-8 py-10 space-y-10">
      {/* Header Banner */}
      <div className="bg-[#111315] text-stone-100 p-8 md:p-12 rounded-2xl border border-stone-800">
        <div className="max-w-3xl space-y-3">
          <div className="text-xs font-medium text-amber-500">
            {activeTrans.badge}
          </div>
          <h1 className="text-3xl md:text-4xl font-bold font-outfit tracking-tight text-white">
            {activeTrans.title}
          </h1>
          <p className="text-stone-300 text-sm md:text-base leading-relaxed">
            {activeTrans.desc}
          </p>
          <div className="pt-2 flex flex-wrap items-center gap-3 text-xs text-stone-400 font-medium">
            <span className="tabular-nums">{activeTrans.lastUpdated} {stats.lastUpdated}</span>
            <span aria-hidden="true">·</span>
            <span>{activeTrans.officialSource}</span>
          </div>
        </div>
      </div>

      {/* Main Target Progress Gauge */}
      <div className="bg-white rounded-2xl border border-stone-200 p-6 md:p-8 space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-2">
          <div>
            <h2 className="font-bold text-stone-950 text-xl font-outfit tracking-tight">
              {activeTrans.targetTitle}
            </h2>
            <p className="text-xs text-stone-500 mt-0.5">
              {activeTrans.targetDesc}
            </p>
          </div>
          <div className="md:text-right tabular-nums">
            <span className="text-2xl font-bold text-teal-800 font-outfit">
              {stats.totalRenewedUnits.toLocaleString('tr-TR')}
            </span>
            <span className="text-stone-500 text-xs font-medium">
              {' '}/ {stats.totalRiskyUnitsTarget.toLocaleString('tr-TR')} {activeTrans.completedUnits}
            </span>
          </div>
        </div>

        <div className="space-y-1.5">
          <div className="flex justify-between text-xs font-semibold text-stone-700">
            <span>{activeTrans.progressLabel}</span>
            <span className="text-teal-800 tabular-nums">%{totalTargetProgressPercent}</span>
          </div>
          <div className="w-full bg-stone-100 h-3.5 rounded-full overflow-hidden p-0.5 border border-stone-200">
            <div
              className="bg-teal-800 h-full rounded-full transition-all duration-700"
              style={{ width: `${totalTargetProgressPercent}%` }}
            />
          </div>
        </div>
      </div>

      {/* Building Age Distribution Section */}
      <div className="bg-white p-6 md:p-8 rounded-2xl border border-stone-200 space-y-6">
        <div className="flex flex-wrap justify-between items-center gap-2 border-b border-stone-200 pb-4">
          <div>
            <h2 className="font-bold text-stone-950 text-xl font-outfit tracking-tight">
              {activeTrans.ageTitle}
            </h2>
            <p className="text-xs text-stone-500 mt-0.5">{activeTrans.ageDesc}</p>
          </div>
          <span className="text-xs font-semibold text-amber-700">
            {activeTrans.criticalBadge}
          </span>
        </div>

        <div className="space-y-4">
          <div>
            <div className="flex justify-between text-xs font-semibold text-stone-800 mb-1.5">
              <span className="flex items-center gap-1.5 text-amber-700">
                <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0" aria-hidden="true" />
                <span>{activeTrans.agePre1999}</span>
              </span>
              <span className="tabular-nums">%{stats.buildingAgeBreakdown.pre1999}</span>
            </div>
            <div className="w-full bg-stone-100 h-3 rounded-full overflow-hidden">
              <div
                className="bg-amber-600 h-full rounded-full"
                style={{ width: `${stats.buildingAgeBreakdown.pre1999}%` }}
              />
            </div>
          </div>

          <div>
            <div className="flex justify-between text-xs font-semibold text-stone-800 mb-1.5">
              <span>{activeTrans.ageMid}</span>
              <span className="tabular-nums">%{stats.buildingAgeBreakdown.between1999and2018}</span>
            </div>
            <div className="w-full bg-stone-100 h-3 rounded-full overflow-hidden">
              <div
                className="bg-stone-500 h-full rounded-full"
                style={{ width: `${stats.buildingAgeBreakdown.between1999and2018}%` }}
              />
            </div>
          </div>

          <div>
            <div className="flex justify-between text-xs font-semibold text-stone-800 mb-1.5">
              <span className="flex items-center gap-1.5 text-teal-800">
                <ShieldCheck className="w-4 h-4 text-teal-700 shrink-0" aria-hidden="true" />
                <span>{activeTrans.agePost2018}</span>
              </span>
              <span className="tabular-nums">%{stats.buildingAgeBreakdown.post2018}</span>
            </div>
            <div className="w-full bg-stone-100 h-3 rounded-full overflow-hidden">
              <div
                className="bg-teal-800 h-full rounded-full"
                style={{ width: `${stats.buildingAgeBreakdown.post2018}%` }}
              />
            </div>
          </div>
        </div>

        <div className="p-4 bg-[#FAF9F6] rounded-xl border border-stone-200 text-xs text-stone-700 space-y-1">
          <div className="font-semibold text-stone-900 flex items-center gap-1.5">
            <Info className="w-4 h-4 text-amber-600 shrink-0" aria-hidden="true" />
            <span>{activeTrans.noteTitle}</span>
          </div>
          <p className="leading-relaxed">{activeTrans.noteText}</p>
        </div>
      </div>

      {/* 39 Districts Breakdown Table */}
      <div className="bg-white rounded-2xl border border-stone-200 p-6 md:p-8 space-y-6">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-stone-200 pb-4">
          <div>
            <div className="flex items-center gap-2">
              <Building className="w-5 h-5 text-teal-800 shrink-0" aria-hidden="true" />
              <h2 className="font-bold text-stone-950 text-xl font-outfit tracking-tight">
                {activeTrans.tableTitle}
              </h2>
            </div>
            <p className="text-xs text-stone-500 mt-1">
              {activeTrans.tableDesc}
            </p>
          </div>

          {/* Search Box */}
          <div className="relative w-full lg:w-80">
            <Search
              className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="text"
              placeholder={activeTrans.searchPlaceholder}
              value={searchDistrict}
              onChange={(e) => setSearchDistrict(e.target.value)}
              className="w-full bg-[#FAF9F6] border border-stone-300 rounded-lg pl-10 pr-9 py-2.5 text-xs font-medium text-stone-900 focus:outline-hidden focus:border-teal-800 transition-colors"
            />
            {searchDistrict && (
              <button
                onClick={() => setSearchDistrict('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-stone-400 hover:text-stone-700 cursor-pointer"
                title={activeTrans.clearSearch}
                aria-label={activeTrans.clearSearch}
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        {/* Filter Controls & Result Counter */}
        <div className="flex flex-wrap items-center justify-between gap-3 text-xs">
          <div className="flex flex-wrap items-center gap-1.5 bg-stone-100 p-1 rounded-xl font-semibold">
            <button
              onClick={() => setSideFilter('all')}
              className={`px-3 py-1.5 rounded-lg transition-colors cursor-pointer whitespace-nowrap ${
                sideFilter === 'all'
                  ? 'bg-[#111315] text-white'
                  : 'text-stone-600 hover:text-stone-950'
              }`}
            >
              {activeTrans.filterAll}
            </button>
            <button
              onClick={() => setSideFilter('europe')}
              className={`px-3 py-1.5 rounded-lg transition-colors cursor-pointer whitespace-nowrap ${
                sideFilter === 'europe'
                  ? 'bg-[#111315] text-white'
                  : 'text-stone-600 hover:text-stone-950'
              }`}
            >
              {activeTrans.filterEurope}
            </button>
            <button
              onClick={() => setSideFilter('asia')}
              className={`px-3 py-1.5 rounded-lg transition-colors cursor-pointer whitespace-nowrap ${
                sideFilter === 'asia'
                  ? 'bg-[#111315] text-white'
                  : 'text-stone-600 hover:text-stone-950'
              }`}
            >
              {activeTrans.filterAsia}
            </button>
            <button
              onClick={() => setSideFilter('high-risk')}
              className={`px-3 py-1.5 rounded-lg transition-colors cursor-pointer whitespace-nowrap ${
                sideFilter === 'high-risk'
                  ? 'bg-amber-600 text-white'
                  : 'text-amber-800 hover:text-amber-950'
              }`}
            >
              {activeTrans.filterHighRisk}
            </button>
          </div>

          <div className="text-xs font-medium text-stone-500 tabular-nums">
            <span className="font-bold text-stone-950">{filteredAndSortedDistricts.length}</span> {activeTrans.showingCount}
          </div>
        </div>

        {/* Data Table */}
        <div className="overflow-x-auto rounded-xl border border-stone-200">
          <table className="w-full text-left text-xs">
            <thead className="bg-[#FAF9F6] text-stone-700 font-semibold border-b border-stone-200 select-none">
              <tr>
                <th
                  onClick={() => toggleSort('name')}
                  className="p-3.5 cursor-pointer hover:bg-stone-100 transition-colors"
                >
                  <div className="flex items-center gap-1.5">
                    <span>{activeTrans.thDistrict}</span>
                    <ArrowUpDown className="w-3.5 h-3.5 text-stone-400" aria-hidden="true" />
                  </div>
                </th>
                <th
                  onClick={() => toggleSort('risky')}
                  className="p-3.5 text-right cursor-pointer hover:bg-stone-100 transition-colors"
                >
                  <div className="flex items-center justify-end gap-1.5">
                    <span>{activeTrans.thRisky}</span>
                    <ArrowUpDown className="w-3.5 h-3.5 text-stone-400" aria-hidden="true" />
                  </div>
                </th>
                <th
                  onClick={() => toggleSort('renewed')}
                  className="p-3.5 text-right cursor-pointer hover:bg-stone-100 transition-colors"
                >
                  <div className="flex items-center justify-end gap-1.5">
                    <span>{activeTrans.thRenewed}</span>
                    <ArrowUpDown className="w-3.5 h-3.5 text-stone-400" aria-hidden="true" />
                  </div>
                </th>
                <th
                  onClick={() => toggleSort('age')}
                  className="p-3.5 text-center cursor-pointer hover:bg-stone-100 transition-colors"
                >
                  <div className="flex items-center justify-center gap-1.5">
                    <span>{activeTrans.thAge}</span>
                    <ArrowUpDown className="w-3.5 h-3.5 text-stone-400" aria-hidden="true" />
                  </div>
                </th>
                <th className="p-3.5 text-center">{activeTrans.thRiskFactor}</th>
                <th className="p-3.5 text-right">{activeTrans.thAction}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-100 font-medium text-stone-800 bg-white">
              {filteredAndSortedDistricts.map((d, idx) => {
                const isEurope = EUROPEAN_DISTRICTS.has(d.district);

                return (
                  <tr key={idx} className="hover:bg-[#FAF9F6] transition-colors">
                    <td className="p-3.5 font-semibold text-stone-950 text-sm">
                      <div className="flex items-center gap-2">
                        <span>{language === 'ar' && d.district === 'Fatih' ? 'الفاتح' : d.district}</span>
                        <span className="text-[11px] font-medium text-stone-400">
                          · {isEurope ? (language === 'tr' ? 'Avrupa' : language === 'ar' ? 'أوروبي' : 'Europe') : (language === 'tr' ? 'Anadolu' : language === 'ar' ? 'آسيوي' : 'Asia')}
                        </span>
                      </div>
                    </td>
                    <td className="p-3.5 text-right tabular-nums text-stone-700 font-semibold">
                      {d.riskyBuildingCount.toLocaleString('tr-TR')}
                    </td>
                    <td className="p-3.5 text-right tabular-nums text-teal-800 font-bold">
                      {d.renewedBuildingCount.toLocaleString('tr-TR')}
                    </td>
                    <td className="p-3.5 text-center tabular-nums font-semibold text-stone-800">
                      {d.avgBuildingAge} {activeTrans.years}
                    </td>
                    <td className="p-3.5 text-center">
                      <span
                        className={`text-xs font-semibold ${
                          d.riskFactor === 'Yüksek'
                            ? 'text-red-700'
                            : d.riskFactor === 'Orta-Yüksek'
                            ? 'text-amber-700'
                            : 'text-stone-600'
                        }`}
                      >
                        {d.riskFactor === 'Yüksek'
                          ? activeTrans.highRisk
                          : d.riskFactor === 'Orta-Yüksek'
                          ? activeTrans.medHighRisk
                          : activeTrans.medRisk}
                      </span>
                    </td>
                    <td className="p-3.5 text-right">
                      <button
                        onClick={() => setActiveTab('contact')}
                        className="bg-stone-100 hover:bg-[#111315] hover:text-white text-stone-800 font-semibold px-3 py-1.5 rounded-lg transition-colors text-[11px] cursor-pointer whitespace-nowrap"
                      >
                        {activeTrans.btnAction}
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>

          {filteredAndSortedDistricts.length === 0 && (
            <div className="text-center py-12 bg-[#FAF9F6] text-stone-500 space-y-3">
              <Search className="w-8 h-8 text-stone-300 mx-auto" aria-hidden="true" />
              <p className="text-xs font-semibold">{activeTrans.noResults}</p>
              <button
                onClick={() => {
                  setSearchDistrict('');
                  setSideFilter('all');
                }}
                className="text-xs font-semibold text-teal-800 hover:underline cursor-pointer"
              >
                {activeTrans.filterAll}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
