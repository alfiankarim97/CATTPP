import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  XCircle,
  MinusCircle,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Grid3X3,
  BookOpen,
} from 'lucide-react';
import { CategoryId, ExamResult, Question } from '../types/cat';
import { CATEGORIES } from '../data/categories';

interface ReviewAnswersViewProps {
  result: ExamResult;
  questions: Question[];
  onBack: () => void;
}

type FilterMode = 'wrong' | 'all' | 'correct' | 'unanswered';

export const ReviewAnswersView: React.FC<ReviewAnswersViewProps> = ({
  result,
  questions,
  onBack,
}) => {
  const initialFilter: FilterMode =
    result.wrongAnswers + result.unanswered > 0 ? 'wrong' : 'all';

  const [filterMode, setFilterMode] = useState<FilterMode>(initialFilter);
  const [categoryFilter, setCategoryFilter] = useState<'all' | CategoryId>('all');
  const [selectedPosition, setSelectedPosition] = useState<number>(0);
  const [expandGrid, setExpandGrid] = useState<boolean>(false);

  const enriched = useMemo(() => {
    return questions.map((q, index) => {
      const userAns = result.answers[q.id]?.selectedOption;
      const status: 'correct' | 'wrong' | 'unanswered' = !userAns
        ? 'unanswered'
        : userAns === q.correctAnswer
        ? 'correct'
        : 'wrong';
      return { q, index, userAns, status };
    });
  }, [questions, result.answers]);

  const counts = useMemo(() => {
    let correct = 0;
    let wrong = 0;
    let unanswered = 0;
    for (const item of enriched) {
      if (item.status === 'correct') correct += 1;
      else if (item.status === 'wrong') wrong += 1;
      else unanswered += 1;
    }
    return { correct, wrong, unanswered, wrongOrEmpty: wrong + unanswered };
  }, [enriched]);

  const filtered = useMemo(() => {
    return enriched.filter((item) => {
      if (categoryFilter !== 'all' && item.q.category !== categoryFilter) return false;
      if (filterMode === 'wrong') return item.status === 'wrong' || item.status === 'unanswered';
      if (filterMode === 'correct') return item.status === 'correct';
      if (filterMode === 'unanswered') return item.status === 'unanswered';
      return true;
    });
  }, [categoryFilter, enriched, filterMode]);

  useEffect(() => {
    setSelectedPosition(0);
  }, [filterMode, categoryFilter]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') {
        setSelectedPosition((p) => Math.min(filtered.length - 1, p + 1));
      } else if (e.key === 'ArrowLeft') {
        setSelectedPosition((p) => Math.max(0, p - 1));
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [filtered.length]);

  const activeItem = filtered[selectedPosition];

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-slate-50 py-6 px-4">
      <div className="max-w-4xl mx-auto space-y-4 animate-in fade-in">
        {/* Top Header */}
        <div className="bg-white rounded-2xl border border-slate-200/80 shadow-2xs p-4 sm:p-5 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <button
              onClick={onBack}
              className="p-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <div>
              <h1 className="text-base sm:text-lg font-extrabold text-slate-900">
                Pembahasan Soal Ujian
              </h1>
              <p className="text-xs text-slate-500">{result.packageTitle}</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <span className="px-3 py-1 rounded-xl bg-emerald-100 text-emerald-800 border border-emerald-200 text-xs font-extrabold">
              Nilai: {result.scaledScore.toFixed(1)}
            </span>
            <span className="px-3 py-1 rounded-xl bg-rose-100 text-rose-800 border border-rose-200 text-xs font-extrabold">
              Salah/Kosong: {counts.wrongOrEmpty}
            </span>
          </div>
        </div>

        {/* Filter Toolbar */}
        <div className="bg-white rounded-2xl border border-slate-200/80 shadow-2xs p-3.5 flex flex-wrap items-center justify-between gap-2.5">
          <div className="flex flex-wrap items-center gap-1.5">
            <button
              onClick={() => setFilterMode('wrong')}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition-colors cursor-pointer ${
                filterMode === 'wrong'
                  ? 'bg-rose-600 text-white border-rose-600'
                  : 'bg-rose-50 text-rose-700 border-rose-200 hover:bg-rose-100'
              }`}
            >
              Hanya Jawaban Salah ({counts.wrongOrEmpty})
            </button>
            <button
              onClick={() => setFilterMode('all')}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition-colors cursor-pointer ${
                filterMode === 'all'
                  ? 'bg-slate-900 text-white border-slate-900'
                  : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
              }`}
            >
              Semua ({enriched.length})
            </button>
            <button
              onClick={() => setFilterMode('correct')}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition-colors cursor-pointer ${
                filterMode === 'correct'
                  ? 'bg-emerald-600 text-white border-emerald-600'
                  : 'bg-emerald-50 text-emerald-700 border-emerald-200 hover:bg-emerald-100'
              }`}
            >
              Benar ({counts.correct})
            </button>
            <button
              onClick={() => setFilterMode('unanswered')}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition-colors cursor-pointer ${
                filterMode === 'unanswered'
                  ? 'bg-slate-700 text-white border-slate-700'
                  : 'bg-slate-100 text-slate-700 border-slate-200 hover:bg-slate-200'
              }`}
            >
              Kosong ({counts.unanswered})
            </button>
          </div>

          <div className="flex items-center gap-2">
            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value as 'all' | CategoryId)}
              className="text-xs font-semibold bg-slate-50 border border-slate-200 rounded-xl px-2.5 py-1.5 text-slate-700"
            >
              <option value="all">Semua Klaster</option>
              {CATEGORIES.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.shortName}
                </option>
              ))}
            </select>

            <button
              onClick={() => setExpandGrid((v) => !v)}
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold cursor-pointer"
            >
              <Grid3X3 className="w-3.5 h-3.5" />
              Pilih No
            </button>
          </div>
        </div>

        {/* Question Number Bar */}
        {filtered.length > 0 && (
          <div className="bg-white rounded-2xl border border-slate-200/80 shadow-2xs p-3">
            <div
              className={
                expandGrid
                  ? 'grid grid-cols-6 sm:grid-cols-10 md:grid-cols-12 gap-2'
                  : 'flex items-center gap-1.5 overflow-x-auto pb-1'
              }
            >
              {filtered.map((item, pos) => {
                const isActive = pos === selectedPosition;
                const chipColor = isActive
                  ? 'bg-slate-900 text-white ring-2 ring-emerald-500 border-slate-900'
                  : item.status === 'correct'
                  ? 'bg-emerald-100 text-emerald-800 border-emerald-200 hover:bg-emerald-200'
                  : item.status === 'wrong'
                  ? 'bg-rose-100 text-rose-800 border-rose-200 hover:bg-rose-200'
                  : 'bg-slate-100 text-slate-600 border-slate-200 hover:bg-slate-200';

                return (
                  <button
                    key={item.q.id}
                    onClick={() => setSelectedPosition(pos)}
                    className={`min-w-9 h-9 px-2 rounded-xl border text-xs font-extrabold transition-all shrink-0 cursor-pointer ${chipColor}`}
                  >
                    {item.index + 1}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Detail Card */}
        {!activeItem ? (
          <div className="bg-white rounded-2xl border border-slate-200 p-10 text-center space-y-2">
            <CheckCircle2 className="w-10 h-10 text-emerald-500 mx-auto" />
            <h3 className="font-bold text-slate-900">Tidak ada soal pada filter ini</h3>
            <p className="text-sm text-slate-500">
              Ubah filter di atas untuk melihat seluruh soal dan pembahasannya.
            </p>
          </div>
        ) : (
          <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs overflow-hidden">
            {/* Meta Header */}
            <div className="px-5 py-3.5 bg-slate-50 border-b border-slate-200 flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-2">
                <span className="px-3 py-1 rounded-lg bg-slate-900 text-white text-xs font-extrabold">
                  No. {activeItem.index + 1}
                </span>
                <span className="text-xs sm:text-sm font-bold text-slate-800">
                  {activeItem.q.categoryName}
                </span>
                <span className="px-2.5 py-0.5 rounded-md bg-sky-100 text-sky-800 border border-sky-200 text-[11px] font-bold">
                  Sub: {activeItem.q.subtopic}
                </span>
              </div>

              {activeItem.status === 'correct' ? (
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-emerald-100 text-emerald-800 border border-emerald-300 text-xs font-extrabold">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  Jawaban Anda Benar
                </span>
              ) : activeItem.status === 'wrong' ? (
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-rose-100 text-rose-800 border border-rose-300 text-xs font-extrabold">
                  <XCircle className="w-3.5 h-3.5" />
                  Jawaban Anda Salah • Kunci: {activeItem.q.correctAnswer}
                </span>
              ) : (
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-slate-200 text-slate-700 border border-slate-300 text-xs font-extrabold">
                  <MinusCircle className="w-3.5 h-3.5" />
                  Tidak Dijawab • Kunci: {activeItem.q.correctAnswer}
                </span>
              )}
            </div>

            <div className="p-5 sm:p-6 space-y-5">
              {/* Question Text */}
              <div className="text-[15px] sm:text-base font-semibold text-slate-900 leading-relaxed whitespace-pre-line">
                {activeItem.q.question}
              </div>

              {/* Options Highlight */}
              <div className="space-y-2.5">
                {activeItem.q.options.map((opt) => {
                  const isCorrect = opt.key === activeItem.q.correctAnswer;
                  const isUserWrongPick =
                    activeItem.userAns === opt.key && activeItem.userAns !== activeItem.q.correctAnswer;

                  let boxStyle = 'bg-white border-slate-200 text-slate-700';
                  let badgeStyle = 'bg-slate-100 text-slate-700 border-slate-200';

                  if (isCorrect) {
                    boxStyle = 'bg-emerald-50 border-emerald-500 ring-1 ring-emerald-500/30 text-emerald-950';
                    badgeStyle = 'bg-emerald-600 text-white border-emerald-600';
                  } else if (isUserWrongPick) {
                    boxStyle = 'bg-rose-50 border-rose-400 ring-1 ring-rose-400/30 text-rose-950';
                    badgeStyle = 'bg-rose-600 text-white border-rose-600';
                  }

                  return (
                    <div
                      key={opt.key}
                      className={`p-3.5 rounded-xl border flex items-start justify-between gap-3 ${boxStyle}`}
                    >
                      <div className="flex items-start gap-3">
                        <span
                          className={`w-7 h-7 rounded-lg border flex items-center justify-center font-extrabold text-xs shrink-0 ${badgeStyle}`}
                        >
                          {opt.key}
                        </span>
                        <span className="text-sm font-medium leading-relaxed pt-0.5">
                          {opt.text}
                        </span>
                      </div>
                      {isCorrect && (
                        <span className="text-[11px] font-extrabold text-emerald-700 shrink-0 pt-1">
                          Kunci Benar
                        </span>
                      )}
                      {isUserWrongPick && (
                        <span className="text-[11px] font-extrabold text-rose-700 shrink-0 pt-1">
                          Pilihan Anda
                        </span>
                      )}
                    </div>
                  );
                })}
              </div>

              {/* Pembahasan Box */}
              <div className="p-4 sm:p-5 rounded-xl bg-emerald-50/40 border border-emerald-200/80 space-y-2">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-extrabold text-emerald-900">
                    <BookOpen className="w-4 h-4 text-emerald-600" />
                    Pembahasan Singkat (Kunci: Opsi {activeItem.q.correctAnswer})
                  </div>
                  <a
                    href={`https://www.google.com/search?q=${encodeURIComponent(
                      `${activeItem.q.subtopic} Pendamping Desa TPP Kemendesa`
                    )}`}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-bold text-sky-700 hover:text-sky-900"
                  >
                    Cari di Google
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
                <div className="pl-3.5 border-l-2 border-emerald-500 text-sm text-slate-700 leading-relaxed">
                  {activeItem.q.explanation}
                </div>
              </div>

              {/* Prev / Next Controls */}
              <div className="flex items-center justify-between pt-2 border-t border-slate-100">
                <button
                  onClick={() => setSelectedPosition((p) => Math.max(0, p - 1))}
                  disabled={selectedPosition === 0}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-slate-300 bg-white text-slate-700 text-xs sm:text-sm font-bold hover:bg-slate-50 disabled:opacity-40 cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                  Soal Sebelumnya
                </button>
                <span className="text-xs font-semibold text-slate-400">
                  {selectedPosition + 1} / {filtered.length}
                </span>
                <button
                  onClick={() =>
                    setSelectedPosition((p) => Math.min(filtered.length - 1, p + 1))
                  }
                  disabled={selectedPosition >= filtered.length - 1}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-slate-900 text-white text-xs sm:text-sm font-bold hover:bg-slate-800 disabled:opacity-40 cursor-pointer"
                >
                  Soal Berikutnya
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
