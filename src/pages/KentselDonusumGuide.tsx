import React, { useState } from 'react';
import { GuideArticle } from '../types';
import { KentselDonusumCalculator } from '../components/KentselDonusumCalculator';
import { ComfortPackageOptions } from '../components/ComfortPackageOptions';
import { KentselDonusumFAQ } from '../components/KentselDonusumFAQ';
import { KentselDonusumTimeline } from '../components/KentselDonusumTimeline';
import { TransformationTimelineCalculator } from '../components/TransformationTimelineCalculator';
import { Scale, CheckCircle2, Bot, Banknote } from 'lucide-react';

interface GuideProps {
  guides: GuideArticle[];
  rentAssistanceTL: number;
  whatsappNumber: string;
  openAIConsultant: () => void;
}

export const KentselDonusumGuide: React.FC<GuideProps> = ({
  guides,
  rentAssistanceTL,
  whatsappNumber,
  openAIConsultant,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('Tümü');

  const categories = ['Tümü', 'Yasal Mevzuat', 'Finans & Destek', 'Teknik Standartlar'];

  const filteredGuides = guides.filter(
    (g) => selectedCategory === 'Tümü' || g.category === selectedCategory
  );

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-8 py-10 space-y-12">
      {/* Page Header */}
      <div className="bg-[#111315] text-stone-100 p-8 md:p-12 rounded-2xl border border-stone-800 space-y-4">
        <div className="text-xs font-medium text-amber-500">
          6306 Sayılı Kanun · Yasal Mevzuat ve Süreç Rehberi
        </div>
        <h1 className="text-3xl md:text-4xl font-bold font-outfit tracking-tight text-white">
          Kentsel Dönüşüm Süreçleri ve Haklarınız
        </h1>
        <p className="text-stone-300 text-sm md:text-base max-w-2xl leading-relaxed">
          Evini yenilemek isteyen kat maliklerinin bilmesi gereken yasal aşamalar, devlet destekleri, %50+1 salt çoğunluk kararları ve teknik standartlar rehberi.
        </p>

        <div className="pt-2 flex flex-wrap gap-3">
          <button
            onClick={openAIConsultant}
            className="bg-amber-600 hover:bg-amber-500 text-white font-semibold px-5 py-2.5 rounded-lg text-xs flex items-center gap-2 transition-colors cursor-pointer press-feedback"
          >
            <Bot className="w-4 h-4" aria-hidden="true" />
            <span>AI Mevzuat Asistanına Soru Sor</span>
          </button>
        </div>
      </div>

      {/* Visual Hukuki & Teknik Kentsel Dönüşüm Zaman Çizelgesi */}
      <KentselDonusumTimeline whatsappNumber={whatsappNumber} />

      {/* Transformation Timeline Calculator */}
      <TransformationTimelineCalculator />

      {/* Kentsel Dönüşüm Kredisi Bilgilendirme */}
      <div className="bg-white p-6 md:p-8 rounded-2xl border border-stone-200 space-y-6">
        <div className="flex items-center gap-4 border-b border-stone-200 pb-4">
          <div className="bg-stone-100 p-3 rounded-xl text-teal-800 shrink-0">
            <Banknote className="w-6 h-6" aria-hidden="true" />
          </div>
          <div>
            <h2 className="text-xl md:text-2xl font-bold text-stone-950 font-outfit tracking-tight">
              Kentsel Dönüşüm Kredisi Desteği
            </h2>
            <p className="text-stone-600 text-xs md:text-sm mt-0.5">
              Devlet destekli finansman imkanları ve geri ödeme koşulları hakkında temel bilgiler.
            </p>
          </div>
        </div>
        <div className="grid md:grid-cols-2 gap-6 text-xs md:text-sm text-stone-700">
          <div className="bg-[#FAF9F6] p-5 rounded-xl border border-stone-200 space-y-2">
            <h3 className="font-bold text-stone-950 font-outfit text-base">Ödeme Şartları</h3>
            <ul className="list-disc list-inside space-y-1.5 text-stone-600">
              <li>Faiz destekli ve mülk sahibi tarafından geri ödemeli finansman planı.</li>
              <li>Anlaşmalı bankalar ve Bakanlık esaslarına uygun avantajlı faiz oranları.</li>
              <li>Bağımsız bölüm başına güncel üst limitler Bakanlık tarafından belirlenir.</li>
            </ul>
          </div>
          <div className="bg-[#FAF9F6] p-5 rounded-xl border border-stone-200 space-y-2">
            <h3 className="font-bold text-stone-950 font-outfit text-base">Vade ve Esneklik</h3>
            <ul className="list-disc list-inside space-y-1.5 text-stone-600">
              <li>10 yıla kadar uzun vadeli geri ödeme seçeneği.</li>
              <li>İlk 12 ay ödemesiz dönem imkanı (güncel kampanya şartlarına göre).</li>
              <li>Sözleşme aşamasında resmi banka teyidi ile netleştirilen ödeme planı.</li>
            </ul>
          </div>
        </div>
      </div>

      {/* Guide Articles Grid */}
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-stone-200 pb-4">
          <h2 className="text-2xl font-bold text-stone-950 font-outfit tracking-tight">
            Mevzuat ve Uzman Makaleleri
          </h2>

          <div className="flex flex-wrap gap-1 bg-stone-100 p-1 rounded-xl text-xs font-semibold">
            {categories.map((cat, idx) => (
              <button
                key={idx}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1.5 rounded-lg transition-colors cursor-pointer whitespace-nowrap ${
                  selectedCategory === cat
                    ? 'bg-[#111315] text-white'
                    : 'text-stone-600 hover:text-stone-950'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {filteredGuides.map((guide) => (
            <article
              key={guide.id}
              className="bg-white p-6 rounded-2xl border border-stone-200 space-y-4 flex flex-col justify-between"
            >
              <div className="space-y-3">
                <div className="flex items-center gap-2 text-xs text-stone-500">
                  <span className="text-teal-800 font-semibold">{guide.category}</span>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums">{guide.date}</span>
                </div>

                <h3 className="font-bold text-stone-950 font-outfit text-base leading-snug">
                  {guide.title}
                </h3>

                {guide.lawReference && (
                  <div className="flex items-start gap-1.5 text-[11px] text-amber-800 font-medium bg-[#FAF9F6] p-2.5 rounded-lg border border-stone-200">
                    <Scale className="w-3.5 h-3.5 text-amber-600 shrink-0 mt-0.5" aria-hidden="true" />
                    <span>Referans: {guide.lawReference}</span>
                  </div>
                )}

                <p className="text-xs text-stone-600 leading-relaxed whitespace-pre-wrap">
                  {guide.summary}
                </p>
              </div>

              {guide.steps && (
                <div className="pt-3 border-t border-stone-100 space-y-1.5 text-xs">
                  <div className="font-semibold text-stone-900">Süreç Aşamaları</div>
                  {guide.steps.slice(0, 3).map((st, idx) => (
                    <div key={idx} className="flex items-start gap-1.5 text-stone-600">
                      <CheckCircle2 className="w-3.5 h-3.5 text-teal-800 shrink-0 mt-0.5" aria-hidden="true" />
                      <span><strong className="text-stone-800">{st.title}:</strong> {st.desc}</span>
                    </div>
                  ))}
                </div>
              )}
            </article>
          ))}
        </div>
      </div>

      {/* Calculator Component Embed */}
      <KentselDonusumCalculator
        rentAssistanceTL={rentAssistanceTL}
        whatsappNumber={whatsappNumber}
      />

      {/* Hak Sahiplerine Sunulan Opsiyonel Konfor Paketi */}
      <ComfortPackageOptions />

      {/* Dynamically Filterable FAQ Accordion Component */}
      <KentselDonusumFAQ whatsappNumber={whatsappNumber} />
    </div>
  );
};
