import React, { useState } from 'react';
import { Calendar } from 'lucide-react';

export const TransformationTimelineCalculator: React.FC = () => {
  const [floors, setFloors] = useState<number>(5);
  const [apartments, setApartments] = useState<number>(10);

  // Base: 14 months + 1 month per 3 floors + 1 month per 10 apartments
  const estimateMonths = 14 + Math.floor(floors / 3) + Math.floor(apartments / 10);

  return (
    <div className="bg-white p-6 md:p-8 rounded-2xl border border-stone-200 space-y-6">
      <div className="space-y-2">
        <h3 className="text-xl font-bold text-[#111315] font-outfit flex items-center gap-2">
          <Calendar className="w-5 h-5 text-teal-800" />
          Dönüşüm Takvimi Hesaplayıcı
        </h3>
        <p className="text-sm text-stone-600">
          Binanızın kat adedini ve daire sayısını girerek tahmini dönüşüm süresini hesaplayın.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-4">
          <div className="space-y-2">
            <label className="text-xs font-semibold text-stone-700">Kat Adedi</label>
            <input
              type="number"
              min={1}
              value={floors}
              onChange={(e) => setFloors(Math.max(1, parseInt(e.target.value, 10) || 1))}
              className="w-full bg-[#FAF9F6] border border-stone-200 rounded-xl px-4 py-3 text-sm font-medium text-[#111315] tabular-nums focus:outline-none focus:ring-2 focus:ring-teal-700/20 focus:border-teal-800 transition-colors"
            />
          </div>
          <div className="space-y-2">
            <label className="text-xs font-semibold text-stone-700">
              Daire Sayısı (Bina Büyüklüğü)
            </label>
            <input
              type="number"
              min={1}
              value={apartments}
              onChange={(e) => setApartments(Math.max(1, parseInt(e.target.value, 10) || 1))}
              className="w-full bg-[#FAF9F6] border border-stone-200 rounded-xl px-4 py-3 text-sm font-medium text-[#111315] tabular-nums focus:outline-none focus:ring-2 focus:ring-teal-700/20 focus:border-teal-800 transition-colors"
            />
          </div>
        </div>

        <div className="bg-[#111315] rounded-2xl p-6 flex flex-col justify-center items-center text-center space-y-2 border border-stone-800">
          <span className="text-stone-400 text-xs font-medium">Tahmini Süre</span>
          <div className="text-5xl font-bold text-white font-outfit tabular-nums">
            {estimateMonths}
            <span className="text-xl text-teal-400 font-semibold ml-1.5">Ay</span>
          </div>
          <p className="text-xs text-stone-400 mt-1 leading-relaxed">
            İzinler, yıkım ve inşaat dahil <br /> toplam anahtar teslim süresi.
          </p>
        </div>
      </div>
    </div>
  );
};
