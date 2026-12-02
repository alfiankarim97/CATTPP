import React from 'react';
import {
  BookOpenCheck,
  Clock,
  Target,
  Keyboard,
  Flame,
  Play,
  CheckCircle2,
} from 'lucide-react';
import { CATEGORIES, PASSING_GRADE_TOTAL } from '../data/categories';

interface GuideViewProps {
  onStartSimulation: () => void;
}

export const GuideView: React.FC<GuideViewProps> = ({ onStartSimulation }) => {
  const tkaCategories = CATEGORIES.filter((c) => c.group === 'TKA');
  const teknisCategories = CATEGORIES.filter((c) => c.group === 'Teknis Desa');

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-slate-100 py-6 sm:py-8 px-4">
      <div className="max-w-4xl mx-auto space-y-5 animate-in fade-in">
        {/* Hero */}
        <div className="rounded-3xl bg-gradient-to-r from-slate-900 via-slate-800 to-sky-900 p-6 sm:p-8 text-white shadow-lg">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 border border-white/20 text-xs font-bold mb-3">
            <BookOpenCheck className="w-3.5 h-3.5 text-sky-300" />
            Panduan Simulasi CAT TPP 2026/2027
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold">
            Tata Cara & Kisi-Kisi Lengkap CAT Pendamping Desa
          </h1>
          <p className="text-sm text-slate-300 mt-2 max-w-2xl leading-relaxed">
            Menggabungkan 50% Tes Kemampuan Akademik (TWK, Verbal/Silogisme, Numerik/Deret) dan
            50% Kompetensi Teknis Desa & TPP sesuai standar ujian CAT Kemendesa PDT.
          </p>
        </div>

        {/* 3 Highlights */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-2xs space-y-2">
            <div className="w-10 h-10 rounded-xl bg-sky-100 text-sky-600 flex items-center justify-center">
              <Clock className="w-5 h-5" />
            </div>
            <h3 className="font-extrabold text-sm text-slate-900">5 Paket • 30 Soal/Paket</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Setiap paket berisi 30 soal (15 soal TKA + 15 soal Teknis Desa) dengan durasi 35
              menit. Total 150 soal unik.
            </p>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-2xs space-y-2">
            <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-600 flex items-center justify-center">
              <Target className="w-5 h-5" />
            </div>
            <h3 className="font-extrabold text-sm text-slate-900">
              Passing Grade {PASSING_GRADE_TOTAL}
            </h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Skala nilai 0–100 (bobot ~3.33 poin/soal benar). Jawaban salah atau kosong bernilai
              0 poin tanpa penalti minus.
            </p>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-2xs space-y-2">
            <div className="w-10 h-10 rounded-xl bg-orange-100 text-orange-600 flex items-center justify-center">
              <Flame className="w-5 h-5" />
            </div>
            <h3 className="font-extrabold text-sm text-slate-900">Mode Drilling Khusus</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Soal TKA maupun Teknis yang keliru otomatis masuk ke Mode Drilling agar bisa dilatih
              ulang hingga 0 salah.
            </p>
          </div>
        </div>

        {/* 6 Klaster Materi (2 Pilar) */}
        <div className="bg-white rounded-2xl border border-slate-200/80 p-5 sm:p-6 shadow-2xs space-y-5">
          <div>
            <h2 className="font-extrabold text-base text-slate-900">
              Pilar 1: Tes Kemampuan Akademik / Dasar (50% • 15 Soal/Paket)
            </h2>
            <div className="space-y-2.5 mt-3">
              {tkaCategories.map((cat, idx) => (
                <div
                  key={cat.id}
                  className="flex items-start gap-3 p-3.5 rounded-xl bg-blue-50/50 border border-blue-200/70"
                >
                  <span className="w-7 h-7 rounded-lg bg-blue-600 text-white text-xs font-extrabold flex items-center justify-center shrink-0">
                    {idx + 1}
                  </span>
                  <div>
                    <div className="font-bold text-sm text-slate-900">{cat.name}</div>
                    <div className="text-xs text-slate-600 mt-0.5 leading-relaxed">
                      {cat.description}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h2 className="font-extrabold text-base text-slate-900">
              Pilar 2: Kompetensi Teknis Desa & TPP (50% • 15 Soal/Paket)
            </h2>
            <div className="space-y-2.5 mt-3">
              {teknisCategories.map((cat, idx) => (
                <div
                  key={cat.id}
                  className="flex items-start gap-3 p-3.5 rounded-xl bg-emerald-50/50 border border-emerald-200/70"
                >
                  <span className="w-7 h-7 rounded-lg bg-emerald-700 text-white text-xs font-extrabold flex items-center justify-center shrink-0">
                    {idx + 4}
                  </span>
                  <div>
                    <div className="font-bold text-sm text-slate-900">{cat.name}</div>
                    <div className="text-xs text-slate-600 mt-0.5 leading-relaxed">
                      {cat.description}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Keyboard Shortcuts */}
        <div className="bg-white rounded-2xl border border-slate-200/80 p-5 sm:p-6 shadow-2xs space-y-3">
          <h2 className="font-extrabold text-base text-slate-900 flex items-center gap-2">
            <Keyboard className="w-5 h-5 text-sky-600" />
            Pintasan Keyboard Saat Ujian
          </h2>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs sm:text-sm text-slate-700">
            <li className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>
                Tombol <kbd className="px-1.5 py-0.5 rounded bg-slate-100 border font-mono text-xs">A</kbd>{' '}
                <kbd className="px-1.5 py-0.5 rounded bg-slate-100 border font-mono text-xs">B</kbd>{' '}
                <kbd className="px-1.5 py-0.5 rounded bg-slate-100 border font-mono text-xs">C</kbd>{' '}
                <kbd className="px-1.5 py-0.5 rounded bg-slate-100 border font-mono text-xs">D</kbd> untuk memilih jawaban
              </span>
            </li>
            <li className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>
                Tombol <kbd className="px-1.5 py-0.5 rounded bg-slate-100 border font-mono text-xs">R</kbd> untuk menandai Ragu-ragu
              </span>
            </li>
            <li className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>
                Tombol <kbd className="px-1.5 py-0.5 rounded bg-slate-100 border font-mono text-xs">←</kbd> /{' '}
                <kbd className="px-1.5 py-0.5 rounded bg-slate-100 border font-mono text-xs">→</kbd> untuk berpindah soal
              </span>
            </li>
            <li className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>Jawaban & waktu tersimpan otomatis jika keluar sementara</span>
            </li>
          </ul>
        </div>

        {/* CTA */}
        <div className="flex justify-end">
          <button
            onClick={onStartSimulation}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-sky-600 hover:bg-sky-700 text-white font-extrabold text-sm shadow-sm transition-colors cursor-pointer"
          >
            <Play className="w-4 h-4" />
            Mulai Simulasi Sekarang
          </button>
        </div>
      </div>
    </div>
  );
};
