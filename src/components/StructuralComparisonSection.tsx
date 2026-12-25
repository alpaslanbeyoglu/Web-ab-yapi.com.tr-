import React, { useRef, useState } from 'react';
import {
  StructuralComparison3D,
  StructuralTopicId,
} from './StructuralComparison3D';
import { Reveal } from './ScrollReveal';
import { Layers, ShieldCheck, Box, Columns3, ArrowUpRight } from 'lucide-react';

interface StructuralComparisonSectionProps {
  language: 'tr' | 'en' | 'ar';
}

interface ComparisonItem {
  id: StructuralTopicId;
  index: string;
  category: string;
  title: string;
  oldLabel: string;
  oldMetric: string;
  oldDesc: string;
  newLabel: string;
  newMetric: string;
  newDesc: string;
}

const SECTION_COPY: Record<
  'tr' | 'en' | 'ar',
  {
    kicker: string;
    heading: string;
    subheading: string;
    activeText: string;
    viewText: string;
    items: ComparisonItem[];
  }
> = {
  tr: {
    kicker: 'TBDY 2018 · Taşıyıcı Sistem Karşılaştırması',
    heading: 'Eski ve Yeni Yapı Sistemlerini 3 Boyutlu Kıyaslayın',
    subheading:
      'Önceki dönemlerde inşa edilen yapıların zayıf yönlerini, AB Yapı’nın güncel deprem yönetmeliğine uygun 4 temel taşıyıcı sistem standardıyla yan yana inceleyin.',
    activeText: '3B Sahnede Açık',
    viewText: '3B’de İncele',
    items: [
      {
        id: 'rebar',
        index: '01',
        category: 'Donatı Çeliği ve Etriye',
        title: 'Nervürlü B420C Çelik ve Sıklaştırılmış Etriye',
        oldLabel: 'Eski Uygulama',
        oldMetric: 'S220 Düz · 25–30 cm',
        oldDesc:
          'Nervürsüz düz demirlerde betonla kenetlenme düşüktür. Geniş etriye aralığı ve 90° açık kancalar sargılama etkisini zayıflatır.',
        newLabel: 'AB Yapı · Yeni Standart',
        newMetric: 'B420C Nervürlü · 8–10 cm',
        newDesc:
          'Yüksek süneklikli nervürlü çelik, sarılma bölgesinde sıklaştırılmış etriye ve 135° sismik kancalarla güvenli kenetlenme sağlar.',
      },
      {
        id: 'concrete',
        index: '02',
        category: 'Beton Sınıfı ve Yük Direnci',
        title: 'C30+ Hazır Beton ve Yüksek Basınç Dayanımı',
        oldLabel: 'Eski Uygulama',
        oldMetric: 'C14 – C16 · Boşluklu',
        oldDesc:
          'Elle dökülen düşük dozajlı betonun basınç ve çekme direnci yetersizdir; gözenekli yapı ayrışma ve korozyon riskini artırır.',
        newLabel: 'AB Yapı · Yeni Standart',
        newMetric: 'C30+ / C40 · Homojen',
        newDesc:
          'Vibratörlü döküm ve laboratuvar numune testleriyle doğrulanan yüksek dayanımlı hazır beton, uzun ömürlü yük direnci sunar.',
      },
      {
        id: 'foundation',
        index: '03',
        category: 'Temel Sistemi ve Zemin Güvenliği',
        title: 'Çift Hasırlı Radye Jeneral Temel ve Yalıtım',
        oldLabel: 'Eski Uygulama',
        oldMetric: 'Münferit · Yalıtımsız',
        oldDesc:
          'Birbirinden bağımsız sığ tekil temeller zemin hareketinde farklı oturma yapar; su yalıtımının eksikliği nem tahribatına yol açar.',
        newLabel: 'AB Yapı · Yeni Standart',
        newMetric: 'Radye Jeneral · Bohçalama',
        newDesc:
          'Grobeton üzerinde çok katmanlı bohçalama su yalıtımı ve çift hasır donatılı sürekli radye plak, deprem yüklerini dengeli aktarır.',
      },
      {
        id: 'shearwall',
        index: '04',
        category: 'Perde Duvar ve Düğüm Noktası',
        title: 'Sürekli Perde Duvar ve Sargılı Birleşim Bölgesi',
        oldLabel: 'Eski Uygulama',
        oldMetric: 'Zayıf Kolon · Perdesiz',
        oldDesc:
          'Narin kolonlu ve perde duvarsız çerçevelerde birleşim bölgesi etriyesiz kalır; yatay deprem yükünde kesme hasarı oluşur.',
        newLabel: 'AB Yapı · Yeni Standart',
        newMetric: 'Perde Duvar · Güçlü Kolon',
        newDesc:
          'Sürekli betonarme perde duvarlar, güçlü kolon–zayıf kiriş ilkesi ve sargılı düğüm noktaları yanal rijitliği üst düzeye taşır.',
      },
    ],
  },
  en: {
    kicker: 'TBDY 2018 · Structural System Comparison',
    heading: 'Compare Legacy and Modern Structural Systems in 3D',
    subheading:
      'Inspect the vulnerabilities of older building practices side by side with the four core seismic engineering standards applied by AB Yapı.',
    activeText: 'Active in 3D',
    viewText: 'Inspect in 3D',
    items: [
      {
        id: 'rebar',
        index: '01',
        category: 'Reinforcement Steel & Stirrups',
        title: 'Ribbed B420C Steel & Confined Stirrup Spacing',
        oldLabel: 'Legacy Practice',
        oldMetric: 'Smooth S220 · 25–30 cm',
        oldDesc:
          'Plain smooth bars provide weak concrete bond. Wide stirrup spacing and open 90° hooks reduce lateral confinement.',
        newLabel: 'AB Yapı · New Standard',
        newMetric: 'Ribbed B420C · 8–10 cm',
        newDesc:
          'High-ductility ribbed rebar paired with tightly spaced seismic stirrups and 135° inward hooks ensures secure bonding.',
      },
      {
        id: 'concrete',
        index: '02',
        category: 'Concrete Grade & Load Resistance',
        title: 'C30+ Ready-Mix Concrete & Compression Strength',
        oldLabel: 'Legacy Practice',
        oldMetric: 'C14 – C16 · Porous',
        oldDesc:
          'Hand-mixed low-grade concrete suffers from low compressive and tensile resistance, voids, segregation, and rebar corrosion.',
        newLabel: 'AB Yapı · New Standard',
        newMetric: 'C30+ / C40 · Dense',
        newDesc:
          'Vibrated, lab-tested ready-mix concrete delivers uniform aggregate density and verified structural load capacity.',
      },
      {
        id: 'foundation',
        index: '03',
        category: 'Foundation & Soil Integrity',
        title: 'Double-Mat Raft Foundation & Waterproofing',
        oldLabel: 'Legacy Practice',
        oldMetric: 'Isolated · Unsealed',
        oldDesc:
          'Shallow unconnected footings risk differential settlement and moisture damage due to missing waterproof membranes.',
        newLabel: 'AB Yapı · New Standard',
        newMetric: 'Raft Slab · Tanking',
        newDesc:
          'A continuous double-reinforced raft slab over lean concrete and full bituminous waterproofing balances seismic loads.',
      },
      {
        id: 'shearwall',
        index: '04',
        category: 'Shear Walls & Beam-Column Joints',
        title: 'Continuous Shear Walls & Confined Joints',
        oldLabel: 'Legacy Practice',
        oldMetric: 'Slender Column · Open',
        oldDesc:
          'Frames lacking shear walls with slender columns and unstirruped joints are vulnerable to brittle shear failure.',
        newLabel: 'AB Yapı · New Standard',
        newMetric: 'Shear Wall · Strong Column',
        newDesc:
          'Continuous shear walls, strong-column/weak-beam framing, and densely tied joints maximize lateral seismic stiffness.',
      },
    ],
  },
  ar: {
    kicker: 'TBDY 2018 · مقارنة الأنظمة الإنشائية',
    heading: 'قارن الأنظمة الإنشائية القديمة والحديثة ثلاثياً',
    subheading:
      'استعرض نقاط ضعف البناء التقليدي القديم جنباً إلى جنب مع المعايير الإنشائية الأربعة التي تطبقها AB Yapı وفق كود الزلازل الحديث.',
    activeText: 'مفعّل في العرض',
    viewText: 'فحص ثلاثي الأبعاد',
    items: [
      {
        id: 'rebar',
        index: '01',
        category: 'حديد التسليح والكانات',
        title: 'حديد B420C المشرشر وكانات متقاربة',
        oldLabel: 'النظام القديم',
        oldMetric: 'S220 أملس · 25–30 سم',
        oldDesc:
          'الحديد الأملس ضعيف التماسك مع الخرسانة، كما أن تباعد الكانات وخطافات 90° المفتوحة تضعف التطويق.',
        newLabel: 'AB Yapı · المعيار الحديث',
        newMetric: 'B420C مشرشر · 8–10 سم',
        newDesc:
          'حديد عالي المطيلية مع كانات متقاربة في مناطق الحصر وخطافات زلزالية بزاوية 135° لضمان تماسك آمن.',
      },
      {
        id: 'concrete',
        index: '02',
        category: 'جودة الخرسانة ومقاومة الأحمال',
        title: 'خرسانة C30+ الجاهزة ومقاومة الضغط',
        oldLabel: 'النظام القديم',
        oldMetric: 'C14 – C16 · مسامية',
        oldDesc:
          'الخرسانة المخلوطة يدوياً قليلة المقاومة للضغط والشد، وتؤدي الفراغات إلى التآكل والانفصال.',
        newLabel: 'AB Yapı · المعيار الحديث',
        newMetric: 'C30+ / C40 · متجانسة',
        newDesc:
          'خرسانة جاهزة مرجوجة ومختبرة مخبرياً تمنح تجانساً عالياً ومقاومة موثقة للأحمال الرأسية والزلزالية.',
      },
      {
        id: 'foundation',
        index: '03',
        category: 'نظام الأساسات وعزل التربة',
        title: 'أساس حصيري مزدوج التسليح وعزل كامل',
        oldLabel: 'النظام القديم',
        oldMetric: 'منفصل · غير معزول',
        oldDesc:
          'القواعد السطحية المنفصلة تعرض المبنى للهبوط المتفاوت وتضرر الرطوبة لغياب العزل المائي.',
        newLabel: 'AB Yapı · المعيار الحديث',
        newMetric: 'حصيرة متصلة · عزل مائي',
        newDesc:
          'صفيحة أساس حصيري مستمرة بطبقتي تسليح فوق خرسانة نظافة وعزل بيتوميني كامل لتوزيع الأحمال بتوازن.',
      },
      {
        id: 'shearwall',
        index: '04',
        category: 'جدران القص وعقد الاتصال',
        title: 'جدران قص مستمرة وعقد محصورة التسليح',
        oldLabel: 'النظام القديم',
        oldMetric: 'عمود نحيف · بلا قص',
        oldDesc:
          'الهياكل الخالية من جدران القص مع أعمدة نحيفة وعقد غير مطوقة تتأثر بشدة بقوى القص الزلزالية.',
        newLabel: 'AB Yapı · المعيار الحديث',
        newMetric: 'جدار قص · عمود قوي',
        newDesc:
          'جدران قص خرسانية مستمرة ومبدأ العمود القوي والجسر الضعيف مع تسليح عقد كثيف لزيادة الصلابة الجانبية.',
      },
    ],
  },
};

const TOPIC_ICON: Record<StructuralTopicId, React.ComponentType<{ className?: string }>> = {
  rebar: Layers,
  concrete: Box,
  foundation: ShieldCheck,
  shearwall: Columns3,
};

export const StructuralComparisonSection: React.FC<StructuralComparisonSectionProps> = ({
  language,
}) => {
  const [activeTopic, setActiveTopic] = useState<StructuralTopicId>('rebar');
  const stageWrapperRef = useRef<HTMLDivElement>(null);
  const copy = SECTION_COPY[language] || SECTION_COPY.tr;

  const handleSelectCard = (id: StructuralTopicId) => {
    setActiveTopic(id);
    const el = stageWrapperRef.current;
    if (el) {
      const rect = el.getBoundingClientRect();
      if (rect.top < 0 || rect.top > window.innerHeight * 0.55) {
        el.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }
    }
  };

  return (
    <section
      className="max-w-7xl mx-auto px-4 md:px-8 space-y-6"
      aria-labelledby="home-3d-heading"
    >
      <Reveal duration={600} yOffset={26}>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-stone-200 pb-4">
          <div className="space-y-1 max-w-2xl">
            <span className="text-xs font-medium text-teal-800">{copy.kicker}</span>
            <h2
              id="home-3d-heading"
              className="text-2xl md:text-3xl font-bold text-stone-950 font-outfit tracking-tight"
            >
              {copy.heading}
            </h2>
          </div>

          <p className="text-xs text-stone-600 max-w-md leading-relaxed">
            {copy.subheading}
          </p>
        </div>
      </Reveal>

      {/* Primary Interactive 3D Comparison Stage */}
      <div ref={stageWrapperRef}>
        <Reveal delay={40} duration={620} yOffset={24}>
          <StructuralComparison3D
            activeTopic={activeTopic}
            onSelectTopic={setActiveTopic}
            language={language}
          />
        </Reveal>
      </div>

      {/* 4 Corporate Eski vs Yeni Comparison Cards (2x2 Architectural Grid) */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 items-stretch">
        {copy.items.map((item, idx) => {
          const isActive = activeTopic === item.id;
          const Icon = TOPIC_ICON[item.id];

          return (
            <Reveal
              key={item.id}
              delay={idx * 70}
              duration={560}
              yOffset={20}
              className="h-full"
            >
              <button
                type="button"
                onClick={() => handleSelectCard(item.id)}
                className={`w-full h-full text-left p-6 md:p-7 rounded-2xl border transition-colors cursor-pointer flex flex-col justify-between gap-5 press-feedback focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600 ${
                  isActive
                    ? 'bg-[#1A1C1E] text-stone-100 border-stone-800'
                    : 'bg-white text-stone-900 border-stone-200 hover:border-stone-400'
                }`}
              >
                {/* Header */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-3">
                    <span
                      className={`text-xs font-mono tabular-nums ${
                        isActive ? 'text-amber-400' : 'text-teal-800'
                      }`}
                    >
                      {item.index} · {item.category}
                    </span>

                    <span
                      className={`inline-flex items-center gap-1 text-[11px] font-medium whitespace-nowrap shrink-0 ${
                        isActive ? 'text-amber-400' : 'text-stone-500'
                      }`}
                    >
                      <Icon className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>{isActive ? copy.activeText : copy.viewText}</span>
                      {!isActive && (
                        <ArrowUpRight className="w-3 h-3 shrink-0" aria-hidden="true" />
                      )}
                    </span>
                  </div>

                  <h3
                    className={`text-lg font-bold font-outfit leading-snug ${
                      isActive ? 'text-white' : 'text-stone-950'
                    }`}
                  >
                    {item.title}
                  </h3>
                </div>

                {/* Hairline-divided Side-by-Side Comparison */}
                <div
                  className={`grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t ${
                    isActive ? 'border-stone-800' : 'border-stone-200'
                  }`}
                >
                  {/* Eski Uygulama */}
                  <div className="space-y-1">
                    <div
                      className={`text-[11px] font-semibold ${
                        isActive ? 'text-[#c99384]' : 'text-[#8C5E52]'
                      }`}
                    >
                      {item.oldLabel}
                    </div>
                    <div
                      className={`text-xs font-mono font-semibold tabular-nums ${
                        isActive ? 'text-stone-200' : 'text-stone-800'
                      }`}
                    >
                      {item.oldMetric}
                    </div>
                    <p
                      className={`text-xs leading-relaxed ${
                        isActive ? 'text-stone-400' : 'text-stone-600'
                      }`}
                    >
                      {item.oldDesc}
                    </p>
                  </div>

                  {/* Yeni Uygulama · AB Yapı */}
                  <div
                    className={`space-y-1 sm:pl-4 sm:border-l ${
                      isActive ? 'sm:border-stone-800' : 'sm:border-stone-200'
                    }`}
                  >
                    <div
                      className={`text-[11px] font-semibold ${
                        isActive ? 'text-amber-400' : 'text-amber-700'
                      }`}
                    >
                      {item.newLabel}
                    </div>
                    <div
                      className={`text-xs font-mono font-semibold tabular-nums ${
                        isActive ? 'text-white' : 'text-stone-950'
                      }`}
                    >
                      {item.newMetric}
                    </div>
                    <p
                      className={`text-xs leading-relaxed ${
                        isActive ? 'text-stone-300' : 'text-stone-600'
                      }`}
                    >
                      {item.newDesc}
                    </p>
                  </div>
                </div>
              </button>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
};
