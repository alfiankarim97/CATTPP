import React from 'react';
import {
  BookOpenCheck,
  Clock,
  Target,
  Keyboard,
  Flame,
  Play,
  CheckCircle2,
  Laptop,
  Calendar,
} from 'lucide-react';
import { CATEGORIES, PASSING_GRADE_TOTAL } from '../data/categories';

interface GuideViewProps {
  onStartSimulation: () => void;
}

export const GuideView: React.FC<GuideViewProps> = ({ onStartSimulation }) => {
  return (
    <div className="min-h-[calc(100vh-4rem)] bg-slate-100 py-6 sm:py-8 px-4">
      <div className="max-w-4xl mx-auto space-y-5 animate-in fade-in">
        {/* Hero */}
        <div className="rounded-3xl bg-gradient-to-r from-slate-900 via-slate-800 to-sky-900 p-6 sm:p-8 text-white shadow-lg">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 border border-white/20 text-xs font-bold mb-3">
            <BookOpenCheck className="w-3.5 h-3.5 text-sky-300" />
            Acuan Resmi: Pengumuman No. 1131/SDM.00.03/XI/2026 & Kepmen Desa PDT No. 294/2025
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold">
            Tata Cara & Format Resmi CAT TPP Tahun Anggaran 2027
          </h1>
          <p className="text-sm text-slate-300 mt-2 max-w-2xl leading-relaxed">
            Simulasi ini disusun mengikuti standar resmi Kemendesa PDT: <strong>100 soal</strong>{' '}
            pilihan ganda dalam <strong>90 menit</strong> yang terbagi dalam{' '}
            <strong>3 klaster resmi</strong> (TKA 5 opsi A–E, TWK 4 opsi A–D, dan Teknis
            Pendampingan 4 opsi A–D).
          </p>
        </div>

        {/* 3 Highlights */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-2xs space-y-2">
            <div className="w-10 h-10 rounded-xl bg-sky-100 text-sky-600 flex items-center justify-center">
              <Clock className="w-5 h-5" />
            </div>
            <h3 className="font-extrabold text-sm text-slate-900">10 Paket • 100 Soal/Paket</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Tersedia 10 paket simulasi (Paket 1–5 Standar Resmi & Paket 6–10 FR Peserta, total
              1.000 soal). Durasi 90 menit/paket.
            </p>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-2xs space-y-2">
            <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-600 flex items-center justify-center">
              <Target className="w-5 h-5" />
            </div>
            <h3 className="font-extrabold text-sm text-slate-900">
              Sistem Ranking 300% (3× Kuota)
            </h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Resmi Kemendesa memakai pemeringkatan 3× kuota menuju Wawancara Online (10 menit).
              Target latihan di aplikasi ini: <strong>{PASSING_GRADE_TOTAL}</strong>.
            </p>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-2xs space-y-2">
            <div className="w-10 h-10 rounded-xl bg-orange-100 text-orange-600 flex items-center justify-center">
              <Flame className="w-5 h-5" />
            </div>
            <h3 className="font-extrabold text-sm text-slate-900">Mode Drilling Khusus</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Soal TKA, TWK, maupun Teknis yang keliru otomatis masuk ke Mode Drilling untuk
              dilatih ulang sampai 0 salah.
            </p>
          </div>
        </div>

        {/* 3 Klaster Resmi Kemendesa */}
        <div className="bg-white rounded-2xl border border-slate-200/80 p-5 sm:p-6 shadow-2xs space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="font-extrabold text-base text-slate-900">
              3 Klaster Materi Resmi CAT TPP (100 Soal / Paket)
            </h2>
            <span className="text-xs font-semibold text-slate-500">
              Sumber: Tata Cara Peserta Seleksi TPP & Portal Regional Kemendesa
            </span>
          </div>
          <div className="space-y-3">
            {CATEGORIES.map((cat, idx) => (
              <div
                key={cat.id}
                className="flex items-start gap-3.5 p-4 rounded-xl bg-slate-50 border border-slate-200/80"
              >
                <span className="w-8 h-8 rounded-lg bg-slate-900 text-white text-xs font-extrabold flex items-center justify-center shrink-0">
                  {idx + 1}
                </span>
                <div className="flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-extrabold text-sm text-slate-900">{cat.name}</span>
                    <span className="px-2 py-0.5 rounded-md bg-sky-100 text-sky-800 text-[11px] font-bold">
                      {cat.optionFormat}
                    </span>
                    <span className="px-2 py-0.5 rounded-md bg-emerald-100 text-emerald-800 text-[11px] font-bold">
                      {cat.questionCountPerPackage} Soal / Paket
                    </span>
                  </div>
                  <div className="text-xs text-slate-600 mt-1 leading-relaxed">
                    {cat.description}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Ketentuan Teknis & Jadwal Resmi */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-2xs space-y-3">
            <h2 className="font-extrabold text-sm sm:text-base text-slate-900 flex items-center gap-2">
              <Laptop className="w-5 h-5 text-indigo-600" />
              Ketentuan Perangkat CAT Resmi
            </h2>
            <ul className="space-y-2 text-xs text-slate-600 leading-relaxed">
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <span>
                  Wajib menyiapkan <strong>2 perangkat</strong>: Laptop/PC untuk mengerjakan CAT
                  dan HP untuk pengawasan/proctoring (dilarang mengerjakan CAT lewat HP).
                </span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <span>
                  Tombol ujian muncul <strong>1 jam sebelum jadwal</strong> dan ruang virtual dibuka{' '}
                  <strong>10 menit sebelum mulai</strong>.
                </span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <span>
                  Tahap kelulusan: Administrasi (FIFO 6× kuota) → CAT Online (3× kuota) →
                  Wawancara Online Zoom 10 menit (1× kuota).
                </span>
              </li>
            </ul>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-2xs space-y-3">
            <h2 className="font-extrabold text-sm sm:text-base text-slate-900 flex items-center gap-2">
              <Calendar className="w-5 h-5 text-sky-600" />
              Jadwal Resmi Seleksi TPP 2026/2027
            </h2>
            <ul className="space-y-2 text-xs text-slate-600 leading-relaxed">
              <li className="flex justify-between gap-2 border-b border-slate-100 pb-1.5">
                <span>Hasil Administrasi & Jadwal CAT</span>
                <strong className="text-slate-900">7 Des 2026</strong>
              </li>
              <li className="flex justify-between gap-2 border-b border-slate-100 pb-1.5">
                <span>Tryout CAT Online Resmi</span>
                <strong className="text-sky-700">8 – 9 Des 2026</strong>
              </li>
              <li className="flex justify-between gap-2 border-b border-slate-100 pb-1.5">
                <span>Pelaksanaan Ujian CAT Online</span>
                <strong className="text-emerald-700">10 – 15 Des 2026</strong>
              </li>
              <li className="flex justify-between gap-2 border-b border-slate-100 pb-1.5">
                <span>Pengumuman Hasil CAT</span>
                <strong className="text-slate-900">16 Des 2026</strong>
              </li>
              <li className="flex justify-between gap-2">
                <span>Wawancara & Pengumuman Akhir</span>
                <strong className="text-slate-900">17–28 & 30 Des 2026</strong>
              </li>
            </ul>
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
                Tombol <kbd className="px-1.5 py-0.5 rounded bg-slate-100 border font-mono text-xs">A</kbd>–
                <kbd className="px-1.5 py-0.5 rounded bg-slate-100 border font-mono text-xs">E</kbd> (TKA) atau{' '}
                <kbd className="px-1.5 py-0.5 rounded bg-slate-100 border font-mono text-xs">A</kbd>–
                <kbd className="px-1.5 py-0.5 rounded bg-slate-100 border font-mono text-xs">D</kbd> (TWK/Teknis)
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
              <span>Jawaban & timer tersimpan otomatis di browser Anda</span>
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
            Mulai Simulasi 100 Soal Sekarang
          </button>
        </div>
      </div>
    </div>
  );
};
