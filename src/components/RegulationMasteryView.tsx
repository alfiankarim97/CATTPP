import React, { useState } from 'react';
import { ArrowLeft, Scale, CheckCircle2, Lightbulb, BookMarked } from 'lucide-react';
import { REGULATION_MATERIALS } from '../data/regulations';
import { CategoryId } from '../types/cat';
import { CATEGORIES } from '../data/categories';

interface RegulationMasteryViewProps {
  onBack: () => void;
}

export const RegulationMasteryView: React.FC<RegulationMasteryViewProps> = ({ onBack }) => {
  const [filter, setFilter] = useState<'all' | CategoryId>('all');

  const items =
    filter === 'all'
      ? REGULATION_MATERIALS
      : REGULATION_MATERIALS.filter((r) => r.category === filter);

  return (
    <div className="space-y-5 animate-in fade-in">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <button
            onClick={onBack}
            className="p-2.5 rounded-xl bg-white border border-slate-200 hover:bg-slate-100 text-slate-700 transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <div>
            <h2 className="text-lg sm:text-xl font-extrabold text-slate-900 flex items-center gap-2">
              <Scale className="w-5 h-5 text-purple-600" />
              Materi Dasar TKA & Regulasi TPP
            </h2>
            <p className="text-xs sm:text-sm text-slate-500">
              Ringkasan 3 klaster resmi CAT TPP: TKA (5 opsi A–E), TWK (4 opsi A–D), dan Teknis Pendampingan (4 opsi A–D)
            </p>
          </div>
        </div>
      </div>

      {/* Category Filter Pills */}
      <div className="flex flex-wrap gap-2">
        <button
          onClick={() => setFilter('all')}
          className={`px-3.5 py-2 rounded-xl text-xs font-bold border transition-colors cursor-pointer ${
            filter === 'all'
              ? 'bg-purple-600 text-white border-purple-600'
              : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
          }`}
        >
          Semua Klaster ({REGULATION_MATERIALS.length})
        </button>
        {CATEGORIES.map((cat) => (
          <button
            key={cat.id}
            onClick={() => setFilter(cat.id)}
            className={`px-3.5 py-2 rounded-xl text-xs font-bold border transition-colors cursor-pointer ${
              filter === cat.id
                ? 'bg-purple-600 text-white border-purple-600'
                : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
            }`}
          >
            {cat.shortName}
          </button>
        ))}
      </div>

      {/* Cards */}
      <div className="space-y-4">
        {items.map((item) => (
          <div
            key={item.id}
            className="bg-white rounded-2xl border border-slate-200/80 shadow-2xs p-5 sm:p-6 space-y-4"
          >
            <div className="flex flex-wrap items-start justify-between gap-2">
              <div>
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-purple-50 text-purple-800 border border-purple-200 text-[11px] font-bold mb-2">
                  <BookMarked className="w-3.5 h-3.5" />
                  {item.regulationNumber}
                </span>
                <h3 className="text-base sm:text-lg font-extrabold text-slate-900">
                  {item.title}
                </h3>
              </div>
            </div>

            <p className="text-sm text-slate-600 leading-relaxed">{item.summary}</p>

            <div className="space-y-2">
              <div className="text-xs font-bold uppercase tracking-wider text-slate-400">
                Poin Kunci yang Wajib Dikuasai
              </div>
              <ul className="space-y-2">
                {item.keyPoints.map((pt, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-sm text-slate-700">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span className="leading-relaxed">{pt}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-3.5 rounded-xl bg-amber-50/80 border border-amber-200 flex items-start gap-2.5 text-xs sm:text-sm text-amber-900">
              <Lightbulb className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
              <div>
                <strong className="font-bold">Tips CAT: </strong>
                {item.examTips}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
