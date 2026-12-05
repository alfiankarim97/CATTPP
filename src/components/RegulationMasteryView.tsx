import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  Scale,
  CheckCircle2,
  Lightbulb,
  BookMarked,
  Zap,
  Search,
  BookOpen,
  Sparkles,
} from 'lucide-react';
import { REGULATION_MATERIALS } from '../data/regulations';
import { CHEATSHEET_SECTIONS } from '../data/cheatsheet';
import { CategoryId } from '../types/cat';
import { CATEGORIES } from '../data/categories';

interface RegulationMasteryViewProps {
  onBack: () => void;
}

const COLOR_STYLES = {
  sky: {
    header: 'bg-sky-600 text-white',
    badge: 'bg-white/20 text-white border-white/25',
    mnemonic: 'bg-sky-50 border-sky-200 text-sky-900',
    th: 'bg-sky-50 text-sky-900 border-sky-200',
    pill: 'text-sky-800',
  },
  purple: {
    header: 'bg-purple-600 text-white',
    badge: 'bg-white/20 text-white border-white/25',
    mnemonic: 'bg-purple-50 border-purple-200 text-purple-900',
    th: 'bg-purple-50 text-purple-900 border-purple-200',
    pill: 'text-purple-800',
  },
  emerald: {
    header: 'bg-emerald-700 text-white',
    badge: 'bg-white/20 text-white border-white/25',
    mnemonic: 'bg-emerald-50 border-emerald-200 text-emerald-900',
    th: 'bg-emerald-50 text-emerald-900 border-emerald-200',
    pill: 'text-emerald-800',
  },
  amber: {
    header: 'bg-amber-600 text-white',
    badge: 'bg-white/20 text-white border-white/25',
    mnemonic: 'bg-amber-50 border-amber-200 text-amber-950',
    th: 'bg-amber-50 text-amber-950 border-amber-200',
    pill: 'text-amber-900',
  },
  rose: {
    header: 'bg-rose-600 text-white',
    badge: 'bg-white/20 text-white border-white/25',
    mnemonic: 'bg-rose-50 border-rose-200 text-rose-900',
    th: 'bg-rose-50 text-rose-900 border-rose-200',
    pill: 'text-rose-800',
  },
};

export const RegulationMasteryView: React.FC<RegulationMasteryViewProps> = ({ onBack }) => {
  const [activeTab, setActiveTab] = useState<'cheatsheet' | 'deep'>('cheatsheet');
  const [filter, setFilter] = useState<'all' | CategoryId>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const qLower = searchQuery.trim().toLowerCase();

  const filteredCheatsheets = useMemo(() => {
    if (!qLower) return CHEATSHEET_SECTIONS;
    return CHEATSHEET_SECTIONS.map((sec) => {
      const titleMatch = sec.title.toLowerCase().includes(qLower);
      const matchingRows = sec.rows.filter(
        (r) =>
          r.label.toLowerCase().includes(qLower) ||
          r.value.toLowerCase().includes(qLower) ||
          (r.note && r.note.toLowerCase().includes(qLower))
      );
      if (titleMatch) return sec;
      if (matchingRows.length > 0) return { ...sec, rows: matchingRows };
      return null;
    }).filter(Boolean) as typeof CHEATSHEET_SECTIONS;
  }, [qLower]);

  const filteredMaterials = useMemo(() => {
    return REGULATION_MATERIALS.filter((item) => {
      if (filter !== 'all' && item.category !== filter) return false;
      if (!qLower) return true;
      return (
        item.title.toLowerCase().includes(qLower) ||
        item.summary.toLowerCase().includes(qLower) ||
        item.regulationNumber.toLowerCase().includes(qLower) ||
        item.keyPoints.some((k) => k.toLowerCase().includes(qLower)) ||
        item.examTips.toLowerCase().includes(qLower)
      );
    });
  }, [filter, qLower]);

  return (
    <div className="space-y-4 animate-in fade-in w-full overflow-x-hidden">
      {/* Header */}
      <div className="flex items-start gap-3">
        <button
          onClick={onBack}
          className="min-h-[40px] min-w-[40px] p-2.5 rounded-xl bg-white border border-slate-200 hover:bg-slate-100 text-slate-700 transition-colors cursor-pointer shrink-0 flex items-center justify-center"
          aria-label="Kembali"
        >
          <ArrowLeft className="w-4 h-4" />
        </button>
        <div className="min-w-0">
          <h2 className="text-base sm:text-xl font-extrabold text-slate-900 flex items-center gap-2 leading-snug">
            <Scale className="w-5 h-5 text-purple-600 shrink-0" />
            <span>Materi & Cheatsheet Lengkap CAT TPP</span>
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
            Tabel ringkas pas layar HP (tanpa geser kanan-kiri) mencakup TKA, TWK & Teknis
          </p>
        </div>
      </div>

      {/* Mode Switcher + Search Bar */}
      <div className="bg-white rounded-2xl border border-slate-200/80 p-3 shadow-2xs flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
        <div className="grid grid-cols-2 sm:flex items-center gap-2 w-full sm:w-auto">
          <button
            onClick={() => setActiveTab('cheatsheet')}
            className={`min-h-[40px] inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl text-xs sm:text-sm font-extrabold transition-colors cursor-pointer ${
              activeTab === 'cheatsheet'
                ? 'bg-purple-600 text-white shadow-xs'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            <Zap className="w-4 h-4 shrink-0" />
            <span>Tabel Cheatsheet</span>
          </button>
          <button
            onClick={() => setActiveTab('deep')}
            className={`min-h-[40px] inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl text-xs sm:text-sm font-extrabold transition-colors cursor-pointer ${
              activeTab === 'deep'
                ? 'bg-purple-600 text-white shadow-xs'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            <BookOpen className="w-4 h-4 shrink-0" />
            <span>8 Modul Materi</span>
          </button>
        </div>

        <div className="relative w-full sm:w-72">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Cari topik (stunting, 31 Des, Pasal 33)..."
            className="w-full min-h-[40px] pl-9 pr-3 py-2 rounded-xl border border-slate-200 bg-slate-50 text-xs sm:text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:bg-white"
          />
        </div>
      </div>

      {/* ==================== TAB 1: TABEL CHEATSHEET PAS 1 HALAMAN MOBILE ==================== */}
      {activeTab === 'cheatsheet' && (
        <div className="space-y-4">
          {filteredCheatsheets.length === 0 ? (
            <div className="bg-white rounded-2xl border border-slate-200 p-8 text-center text-sm text-slate-500">
              Tidak ditemukan item cheatsheet untuk kata kunci "{searchQuery}".
            </div>
          ) : (
            filteredCheatsheets.map((sec) => {
              const style = COLOR_STYLES[sec.color];
              return (
                <div
                  key={sec.id}
                  className="bg-white rounded-2xl border border-slate-200/80 shadow-2xs overflow-hidden"
                >
                  <div className={`px-3.5 sm:px-5 py-3 flex flex-wrap items-center justify-between gap-2 ${style.header}`}>
                    <h3 className="font-extrabold text-xs sm:text-base leading-snug">
                      {sec.title}
                    </h3>
                    <span className={`px-2 py-0.5 rounded-full border text-[10px] sm:text-[11px] font-bold shrink-0 ${style.badge}`}>
                      {sec.badge}
                    </span>
                  </div>

                  {sec.mnemonic && (
                    <div className={`mx-3 sm:mx-4 mt-3 p-2.5 sm:p-3 rounded-xl border flex items-start gap-2 text-[11px] sm:text-xs leading-relaxed ${style.mnemonic}`}>
                      <Sparkles className="w-4 h-4 shrink-0 mt-0.5" />
                      <div>
                        <strong className="font-extrabold">Trik Hafalan: </strong>
                        {sec.mnemonic}
                      </div>
                    </div>
                  )}

                  {/* Fixed-layout Table: 100% width, zero horizontal scroll on mobile */}
                  <div className="p-3 sm:p-4">
                    <table className="w-full table-fixed border-collapse border border-slate-200 rounded-xl overflow-hidden text-left">
                      <thead>
                        <tr className={`border-b ${style.th}`}>
                          <th className="w-[38%] px-2.5 py-2 text-[11px] sm:text-xs font-extrabold border-r border-slate-200">
                            Topik / Kata Kunci
                          </th>
                          <th className="w-[62%] px-2.5 py-2 text-[11px] sm:text-xs font-extrabold">
                            Inti Hafalan & Catatan
                          </th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-200">
                        {sec.rows.map((row, idx) => (
                          <tr key={idx} className="odd:bg-white even:bg-slate-50/70 align-top">
                            <td className="px-2.5 py-2 text-[11px] sm:text-xs font-bold text-slate-800 border-r border-slate-200 break-words leading-snug">
                              {row.label}
                            </td>
                            <td className="px-2.5 py-2 break-words leading-snug space-y-0.5">
                              <div className={`text-[11px] sm:text-xs font-extrabold ${style.pill}`}>
                                {row.value}
                              </div>
                              {row.note && (
                                <div className="text-[10px] sm:text-[11px] text-slate-500 leading-snug">
                                  {row.note}
                                </div>
                              )}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              );
            })
          )}
        </div>
      )}

      {/* ==================== TAB 2: MATERI MENDALAM ==================== */}
      {activeTab === 'deep' && (
        <div className="space-y-4">
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => setFilter('all')}
              className={`min-h-[36px] px-3 py-1.5 rounded-xl text-xs font-bold border transition-colors cursor-pointer ${
                filter === 'all'
                  ? 'bg-purple-600 text-white border-purple-600'
                  : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
              }`}
            >
              Semua Modul ({REGULATION_MATERIALS.length})
            </button>
            {CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setFilter(cat.id)}
                className={`min-h-[36px] px-3 py-1.5 rounded-xl text-xs font-bold border transition-colors cursor-pointer ${
                  filter === cat.id
                    ? 'bg-purple-600 text-white border-purple-600'
                    : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                }`}
              >
                {cat.shortName}
              </button>
            ))}
          </div>

          {filteredMaterials.length === 0 ? (
            <div className="bg-white rounded-2xl border border-slate-200 p-8 text-center text-sm text-slate-500">
              Tidak ditemukan modul materi untuk kata kunci "{searchQuery}".
            </div>
          ) : (
            <div className="space-y-4">
              {filteredMaterials.map((item) => (
                <div
                  key={item.id}
                  className="bg-white rounded-2xl border border-slate-200/80 shadow-2xs p-4 sm:p-6 space-y-3.5"
                >
                  <div>
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-purple-50 text-purple-800 border border-purple-200 text-[11px] font-bold mb-2">
                      <BookMarked className="w-3.5 h-3.5 shrink-0" />
                      <span>{item.regulationNumber}</span>
                    </span>
                    <h3 className="text-sm sm:text-lg font-extrabold text-slate-900">
                      {item.title}
                    </h3>
                  </div>

                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{item.summary}</p>

                  <div className="space-y-2">
                    <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                      Poin Kunci Lengkap (Wajib Dikuasai)
                    </div>
                    <ul className="space-y-2">
                      {item.keyPoints.map((pt, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-xs sm:text-sm text-slate-700">
                          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                          <span className="leading-relaxed">{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="p-3 rounded-xl bg-amber-50/80 border border-amber-200 flex items-start gap-2 text-xs sm:text-sm text-amber-900">
                    <Lightbulb className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                    <div>
                      <strong className="font-bold">Tips CAT: </strong>
                      {item.examTips}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
