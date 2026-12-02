import React, { useEffect } from 'react';
import confetti from 'canvas-confetti';
import {
  CheckCircle2,
  XCircle,
  MinusCircle,
  Clock,
  Home,
  RotateCcw,
  BarChart3,
  BookOpenCheck,
  Flame,
  AlertTriangle,
  Award,
} from 'lucide-react';
import { ExamResult } from '../types/cat';
import { formatDurationReadable } from '../utils/scoring';

interface ResultViewProps {
  result: ExamResult;
  onGoHome: () => void;
  onRetry: () => void;
  onReview: () => void;
  onViewAnalytics: () => void;
  onStartDrilling?: () => void;
}

export const ResultView: React.FC<ResultViewProps> = ({
  result,
  onGoHome,
  onRetry,
  onReview,
  onViewAnalytics,
  onStartDrilling,
}) => {
  const isDrilling = Boolean(result.isDrilling);
  const wrongAndEmpty = result.wrongAnswers + result.unanswered;

  useEffect(() => {
    if (result.isPassed) {
      confetti({
        particleCount: 90,
        spread: 75,
        origin: { y: 0.6 },
      });
    }
  }, [result.id, result.isPassed]);

  const bannerGradient = isDrilling
    ? wrongAndEmpty === 0
      ? 'bg-gradient-to-r from-emerald-600 via-teal-600 to-amber-500'
      : 'bg-gradient-to-r from-orange-600 via-amber-600 to-orange-700'
    : result.isPassed
    ? 'bg-gradient-to-r from-emerald-800 to-teal-700'
    : 'bg-gradient-to-r from-slate-800 to-slate-900';

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-slate-100 py-6 sm:py-8 px-4">
      <div className="max-w-5xl mx-auto space-y-5 animate-in fade-in">
        {/* Banner Header */}
        <div
          className={`rounded-3xl ${bannerGradient} p-6 sm:p-8 text-white shadow-lg relative overflow-hidden`}
        >
          <div className="absolute -right-12 -top-12 w-52 h-52 rounded-full bg-white/10 blur-2xl pointer-events-none" />
          <div className="relative flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-2.5">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/15 border border-white/25 text-xs font-bold">
                {isDrilling ? (
                  <>
                    <Flame className="w-3.5 h-3.5" />
                    <span>
                      {wrongAndEmpty === 0
                        ? 'DRILLING TUNTAS (0 SALAH)!'
                        : `HASIL DRILLING RONDE ${result.drillingRound || 1}`}
                    </span>
                  </>
                ) : (
                  <>
                    <Award className="w-3.5 h-3.5" />
                    <span>
                      {result.isPassed
                        ? 'LULUS PASSING GRADE CAT TPP'
                        : 'BELUM MEMENUHI PASSING GRADE'}
                    </span>
                  </>
                )}
              </div>
              <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
                {result.packageTitle}
              </h1>
              <p className="text-sm text-white/85 max-w-xl">
                {isDrilling
                  ? wrongAndEmpty === 0
                    ? 'Luar biasa! Seluruh soal salah pada ronde ini berhasil Anda kuasai dengan sempurna.'
                    : `Masih tersisa ${wrongAndEmpty} soal yang belum tepat. Pelajari pembahasan dan lanjutkan ronde drilling berikutnya.`
                  : result.isPassed
                  ? 'Selamat! Nilai Anda telah melampaui ambang batas kelulusan. Pertahankan konsistensi dengan membahas soal yang masih keliru.'
                  : 'Terus tingkatkan pemahaman regulasi dan studi kasus TPP. Gunakan fitur Pembahasan dan Mode Drilling untuk memperbaiki titik lemah Anda.'}
              </p>
            </div>

            {/* Glassmorphic Score Badge */}
            <div className="shrink-0 bg-white/15 backdrop-blur-md border border-white/25 rounded-2xl p-5 text-center min-w-[190px]">
              <div className="text-xs font-semibold uppercase tracking-wider text-white/80">
                Total Nilai CAT
              </div>
              <div className="text-4xl sm:text-5xl font-extrabold mt-1">
                {result.scaledScore.toFixed(1)}
              </div>
              <div className="text-xs font-medium text-white/80 mt-1">
                dari 100.0 • PG: {result.passingGrade.toFixed(1)}
              </div>
            </div>
          </div>
        </div>

        {/* Scoring Composition Strip */}
        <div className="bg-white rounded-2xl border border-slate-200/80 shadow-2xs px-5 py-3.5 flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm text-slate-600">
          <span>
            Komposisi Penilaian:{' '}
            <strong className="text-slate-900">
              {result.totalQuestions} Soal Pilihan Ganda
            </strong>{' '}
            ({result.pointsPerQuestion} poin/soal benar, salah/kosong 0 poin)
          </span>
          <span className="font-semibold text-slate-500">
            {isDrilling
              ? 'Sesi Drilling tidak mencemari riwayat nilai utama'
              : 'Tersimpan otomatis di Riwayat Ujian'}
          </span>
        </div>

        {/* 4-Column Quick Metrics Strip */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4">
          <div className="bg-white rounded-2xl border border-slate-200/80 p-4 shadow-2xs flex items-center gap-3.5">
            <div className="w-11 h-11 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0">
              <CheckCircle2 className="w-5 h-5" />
            </div>
            <div>
              <div className="text-2xl font-extrabold text-slate-900">
                {result.correctAnswers}
              </div>
              <div className="text-xs font-semibold text-slate-500">Jawaban Benar</div>
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200/80 p-4 shadow-2xs flex items-center gap-3.5">
            <div className="w-11 h-11 rounded-xl bg-rose-100 text-rose-700 flex items-center justify-center shrink-0">
              <XCircle className="w-5 h-5" />
            </div>
            <div>
              <div className="text-2xl font-extrabold text-slate-900">
                {result.wrongAnswers}
              </div>
              <div className="text-xs font-semibold text-slate-500">Jawaban Salah</div>
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200/80 p-4 shadow-2xs flex items-center gap-3.5">
            <div className="w-11 h-11 rounded-xl bg-slate-100 text-slate-600 flex items-center justify-center shrink-0">
              <MinusCircle className="w-5 h-5" />
            </div>
            <div>
              <div className="text-2xl font-extrabold text-slate-900">{result.unanswered}</div>
              <div className="text-xs font-semibold text-slate-500">Tidak Dijawab</div>
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200/80 p-4 shadow-2xs flex items-center gap-3.5">
            <div className="w-11 h-11 rounded-xl bg-sky-100 text-sky-700 flex items-center justify-center shrink-0">
              <Clock className="w-5 h-5" />
            </div>
            <div>
              <div className="text-lg sm:text-xl font-extrabold text-slate-900">
                {formatDurationReadable(result.timeSpentSeconds)}
              </div>
              <div className="text-xs font-semibold text-slate-500">Durasi Waktu</div>
            </div>
          </div>
        </div>

        {/* 2-Column Category Breakdown Grid */}
        <div className="space-y-3">
          <h2 className="text-base font-extrabold text-slate-900 px-1">
            Rincian Penguasaan per Klaster Materi TPP
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {result.categoryScores.map((cs) => (
              <div
                key={cs.categoryId}
                className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-2xs space-y-3"
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h3 className="font-bold text-sm sm:text-base text-slate-900">
                      {cs.categoryName}
                    </h3>
                    <p className="text-xs text-slate-500 mt-0.5">
                      Benar <strong>{cs.correctCount}</strong> dari {cs.totalQuestions} soal (
                      {cs.accuracy}%)
                    </p>
                  </div>
                  <span
                    className={`px-2.5 py-1 rounded-lg text-[11px] font-extrabold border shrink-0 ${
                      cs.isPassed
                        ? 'bg-emerald-100 text-emerald-800 border-emerald-300'
                        : 'bg-rose-100 text-rose-800 border-rose-300'
                    }`}
                  >
                    {cs.isPassed ? 'LULUS PG' : 'TIDAK LULUS'}
                  </span>
                </div>

                {/* Progress Bar vs Target PG */}
                <div className="space-y-1">
                  <div className="h-2.5 w-full bg-slate-100 rounded-full overflow-hidden relative">
                    <div
                      className={`h-full rounded-full transition-all ${
                        cs.isPassed ? 'bg-emerald-500' : 'bg-rose-500'
                      }`}
                      style={{ width: `${Math.min(100, cs.accuracy)}%` }}
                    />
                  </div>
                  <div className="flex justify-between text-[11px] text-slate-400 font-medium">
                    <span>Akurasi: {cs.accuracy}%</span>
                    <span>Target PG: {cs.passingGradePercent}%</span>
                  </div>
                </div>

                {cs.weakestSubtopic && (
                  <div className="px-3 py-2 rounded-xl bg-rose-50/70 border border-rose-200/70 flex items-center gap-2 text-xs text-rose-800">
                    <AlertTriangle className="w-3.5 h-3.5 text-rose-600 shrink-0" />
                    <span>
                      Titik Lemah Terbanyak:{' '}
                      <strong>{cs.weakestSubtopic.name}</strong> ({cs.weakestSubtopic.wrongCount}{' '}
                      salah/kosong)
                    </span>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Drilling Callout Banner */}
        {wrongAndEmpty > 0 && onStartDrilling && (
          <div className="rounded-2xl bg-gradient-to-r from-orange-500 via-amber-500 to-orange-600 p-5 text-white shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center shrink-0">
                <Flame className="w-5 h-5 text-white" />
              </div>
              <div>
                <h3 className="font-extrabold text-base">
                  Tuntaskan {wrongAndEmpty} Soal Salah dengan Mode Drilling!
                </h3>
                <p className="text-xs sm:text-sm text-white/90 mt-0.5">
                  Latih ulang khusus soal yang keliru tanpa mengubah riwayat nilai utama Anda.
                </p>
              </div>
            </div>
            <button
              onClick={onStartDrilling}
              className="px-4 py-2.5 rounded-xl bg-white text-orange-700 font-extrabold text-xs sm:text-sm hover:bg-orange-50 transition-colors shrink-0 cursor-pointer"
            >
              Buka Mode Drilling
            </button>
          </div>
        )}

        {/* Footer Actions */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
          <div className="flex flex-wrap items-center gap-2.5">
            <button
              onClick={onGoHome}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white border border-slate-300 text-slate-700 text-sm font-bold hover:bg-slate-50 transition-colors cursor-pointer"
            >
              <Home className="w-4 h-4" />
              Beranda Tryout
            </button>
            <button
              onClick={onRetry}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white border border-slate-300 text-slate-700 text-sm font-bold hover:bg-slate-50 transition-colors cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
              Ulangi Tryout
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              onClick={onViewAnalytics}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-900 text-white text-sm font-bold transition-colors cursor-pointer"
            >
              <BarChart3 className="w-4 h-4" />
              Grafik Analisis Perkembangan
            </button>
            <button
              onClick={onReview}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-bold shadow-xs transition-colors cursor-pointer"
            >
              <BookOpenCheck className="w-4 h-4" />
              Bahas Semua Soal & Kunci
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
