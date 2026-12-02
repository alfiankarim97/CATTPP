import React, { useMemo, useState } from 'react';
import { X, LayoutGrid, Check, HelpCircle, Minus } from 'lucide-react';
import { CategoryId, Question, UserAnswer } from '../types/cat';
import { CATEGORIES } from '../data/categories';

interface QuestionPaletteModalProps {
  isOpen: boolean;
  onClose: () => void;
  questions: Question[];
  answers: Record<number, UserAnswer>;
  currentIndex: number;
  onSelectIndex: (index: number) => void;
  isDrilling?: boolean;
}

export const QuestionPaletteModal: React.FC<QuestionPaletteModalProps> = ({
  isOpen,
  onClose,
  questions,
  answers,
  currentIndex,
  onSelectIndex,
  isDrilling = false,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<'all' | CategoryId>('all');

  const stats = useMemo(() => {
    let answered = 0;
    let flagged = 0;
    let unanswered = 0;
    for (const q of questions) {
      const a = answers[q.id];
      if (a?.isFlagged) flagged += 1;
      if (a?.selectedOption) answered += 1;
      else unanswered += 1;
    }
    return { answered, flagged, unanswered };
  }, [questions, answers]);

  const filteredItems = useMemo(() => {
    return questions
      .map((q, idx) => ({ q, idx }))
      .filter(({ q }) => selectedCategory === 'all' || q.category === selectedCategory);
  }, [questions, selectedCategory]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-950/70 backdrop-blur-xs animate-in fade-in-quick">
      <div className="w-full max-w-4xl bg-white rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[88vh] border border-slate-200">
        {/* Dark Header */}
        <div className="bg-slate-900 text-white px-5 py-4 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div
              className={`w-9 h-9 rounded-xl flex items-center justify-center ${
                isDrilling ? 'bg-orange-600' : 'bg-emerald-600'
              }`}
            >
              <LayoutGrid className="w-5 h-5 text-white" />
            </div>
            <div>
              <h3 className="font-bold text-base">Daftar Navigasi Soal</h3>
              <p className="text-xs text-slate-400">
                Klik nomor soal untuk langsung berpindah
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
            aria-label="Tutup"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Status Legend & Filter */}
        <div className="px-5 py-3.5 bg-slate-50 border-b border-slate-200 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-emerald-100 text-emerald-800 border border-emerald-200">
              <Check className="w-3.5 h-3.5" /> Terjawab: {stats.answered}
            </span>
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-amber-100 text-amber-900 border border-amber-300">
              <HelpCircle className="w-3.5 h-3.5" /> Ragu-ragu: {stats.flagged}
            </span>
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-slate-200 text-slate-700 border border-slate-300">
              <Minus className="w-3.5 h-3.5" /> Belum: {stats.unanswered}
            </span>
          </div>

          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value as 'all' | CategoryId)}
            className="text-xs font-semibold bg-white border border-slate-300 rounded-xl px-3 py-2 text-slate-700 focus:outline-none focus:ring-2 focus:ring-sky-500"
          >
            <option value="all">Semua Klaster Materi ({questions.length})</option>
            {CATEGORIES.map((c) => {
              const count = questions.filter((q) => q.category === c.id).length;
              if (count === 0) return null;
              return (
                <option key={c.id} value={c.id}>
                  {c.shortName} ({count})
                </option>
              );
            })}
          </select>
        </div>

        {/* Grid of Number Tiles */}
        <div className="p-5 overflow-y-auto flex-1">
          <div className="grid grid-cols-5 sm:grid-cols-8 md:grid-cols-10 gap-2.5">
            {filteredItems.map(({ q, idx }) => {
              const ans = answers[q.id];
              const isActive = idx === currentIndex;
              const isFlagged = Boolean(ans?.isFlagged);
              const selected = ans?.selectedOption;

              let tileClass =
                'bg-slate-100 text-slate-700 border-slate-200 hover:bg-slate-200';
              if (isFlagged) {
                tileClass =
                  'bg-amber-500 text-white border-amber-600 hover:bg-amber-600';
              } else if (selected) {
                tileClass = isDrilling
                  ? 'bg-orange-600 text-white border-orange-700 hover:bg-orange-700'
                  : 'bg-emerald-600 text-white border-emerald-700 hover:bg-emerald-700';
              }

              return (
                <button
                  key={q.id}
                  onClick={() => {
                    onSelectIndex(idx);
                    onClose();
                  }}
                  className={`h-11 rounded-xl border font-bold text-xs flex flex-col items-center justify-center leading-none transition-all cursor-pointer ${tileClass} ${
                    isActive ? 'ring-3 ring-blue-600 ring-offset-1 scale-105 z-10' : ''
                  }`}
                >
                  <span className="text-[13px]">{idx + 1}</span>
                  <span className="text-[10px] opacity-90 mt-0.5">
                    {isFlagged ? (selected ? `${selected}?` : '?') : selected || '-'}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
