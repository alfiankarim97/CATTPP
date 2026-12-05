import React, { useMemo, useState } from 'react';
import {
  AlertCircle,
  BookOpen,
  Scale,
  Flame,
  History,
  Sparkles,
  Award,
  ArrowLeft,
  Play,
  RotateCcw,
  Trash2,
  CheckCircle2,
  RefreshCw,
  BookOpenCheck,
  Clock,
} from 'lucide-react';
import {
  ActiveExamSession,
  ExamResult,
  TryoutPackage,
} from '../types/cat';
import { CATEGORIES, PASSING_GRADE_TOTAL } from '../data/categories';
import {
  buildDrillingOverview,
  DrillingState,
} from '../utils/drilling';
import { formatDurationReadable } from '../utils/scoring';
import { RegulationMasteryView } from './RegulationMasteryView';

export type DashboardSubpage =
  | 'home'
  | 'packages'
  | 'regulasi'
  | 'drilling'
  | 'history'
  | 'analysis'
  | 'performance';

interface HomeDashboardProps {
  packages: TryoutPackage[];
  history: ExamResult[];
  activeSession: ActiveExamSession | null;
  drillingState: DrillingState;
  subpage: DashboardSubpage;
  onChangeSubpage: (next: DashboardSubpage) => void;
  onStartPackage: (pkg: TryoutPackage) => void;
  onResumeSession: () => void;
  onDiscardSession: () => void;
  onStartDrilling: () => void;
  onResetDrilling: () => void;
  onReviewResult: (result: ExamResult) => void;
  onDeleteResult: (resultId: string) => void;
  onDeletePackageHistory: (packageId: string) => void;
}

export const HomeDashboard: React.FC<HomeDashboardProps> = ({
  packages,
  history,
  activeSession,
  drillingState,
  subpage,
  onChangeSubpage,
  onStartPackage,
  onResumeSession,
  onDiscardSession,
  onStartDrilling,
  onResetDrilling,
  onReviewResult,
  onDeleteResult,
  onDeletePackageHistory,
}) => {
  const setSubpage = onChangeSubpage;
  const [historyFilterPkg, setHistoryFilterPkg] = useState<string>('all');
  const [pkgDifficultyFilter, setPkgDifficultyFilter] = useState<
    'all' | 'standard' | 'fr' | 'hard' | 'extreme'
  >('all');

  const regularHistory = useMemo(
    () => history.filter((h) => !h.isDrilling),
    [history]
  );

  const heroStats = useMemo(() => {
    const count = regularHistory.length;
    if (count === 0) {
      return { avgScore: 0, highestScore: 0, completedSessions: 0, passRate: 0 };
    }
    const avgScore =
      regularHistory.reduce((sum, item) => sum + item.scaledScore, 0) / count;
    const highestScore = Math.max(...regularHistory.map((item) => item.scaledScore));
    const passedCount = regularHistory.filter((item) => item.isPassed).length;
    const passRate = Math.round((passedCount / count) * 100);
    return {
      avgScore: Number(avgScore.toFixed(1)),
      highestScore: Number(highestScore.toFixed(1)),
      completedSessions: count,
      passRate,
    };
  }, [regularHistory]);

  const drillingOverview = useMemo(
    () => buildDrillingOverview(packages, regularHistory, drillingState),
    [packages, regularHistory, drillingState]
  );

  const completedPackagesCount = useMemo(() => {
    const set = new Set(regularHistory.map((h) => h.packageId));
    return packages.filter((p) => set.has(p.id)).length;
  }, [packages, regularHistory]);

  const latestByPackage = useMemo(() => {
    const map: Record<string, ExamResult> = {};
    for (const h of regularHistory) {
      if (!map[h.packageId]) {
        map[h.packageId] = h;
      }
    }
    return map;
  }, [regularHistory]);

  const recentFive = useMemo(() => {
    return [...regularHistory].slice(0, 5).reverse();
  }, [regularHistory]);

  const recentThree = useMemo(() => regularHistory.slice(0, 3), [regularHistory]);

  const subtopicStats = useMemo(() => {
    const map: Record<
      string,
      { subtopic: string; categoryName: string; total: number; correct: number }
    > = {};

    for (const pkg of packages) {
      const latest = latestByPackage[pkg.id];
      if (!latest) continue;
      for (const q of pkg.questions) {
        const key = `${q.category}::${q.subtopic}`;
        if (!map[key]) {
          map[key] = {
            subtopic: q.subtopic,
            categoryName: q.categoryName,
            total: 0,
            correct: 0,
          };
        }
        map[key].total += 1;
        if (latest.answers[q.id]?.selectedOption === q.correctAnswer) {
          map[key].correct += 1;
        }
      }
    }

    const list = Object.values(map).map((item) => ({
      ...item,
      accuracy: item.total > 0 ? Math.round((item.correct / item.total) * 100) : 0,
    }));

    return {
      weakest: [...list].sort((a, b) => a.accuracy - b.accuracy).slice(0, 8),
      strongest: [...list].sort((a, b) => b.accuracy - a.accuracy).slice(0, 5),
    };
  }, [latestByPackage, packages]);

  const categoryAccuracyList = useMemo(() => {
    return CATEGORIES.map((cat) => {
      let total = 0;
      let correct = 0;
      for (const h of Object.values(latestByPackage)) {
        const cs = h.categoryScores.find((c) => c.categoryId === cat.id);
        if (cs) {
          total += cs.totalQuestions;
          correct += cs.correctCount;
        }
      }
      const accuracy = total > 0 ? Number(((correct / total) * 100).toFixed(1)) : 0;
      return { ...cat, total, correct, accuracy };
    });
  }, [latestByPackage]);

  const filteredHistory = useMemo(() => {
    if (historyFilterPkg === 'all') return regularHistory;
    return regularHistory.filter((h) => h.packageId === historyFilterPkg);
  }, [historyFilterPkg, regularHistory]);

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-slate-50/70 py-6 sm:py-8 px-4">
      <div className="max-w-5xl mx-auto space-y-6 animate-in fade-in">
        {/* Resume Active Session Banner */}
        {activeSession && subpage === 'home' && (
          <div className="bg-amber-50/90 border border-amber-200 rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3.5 shadow-2xs">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-xl bg-amber-100 text-amber-700 flex items-center justify-center shrink-0">
                <AlertCircle className="w-5 h-5" />
              </div>
              <div>
                <div className="font-extrabold text-sm sm:text-base text-amber-950">
                  Sesi Ujian Belum Selesai Tersimpan
                </div>
                <p className="text-xs sm:text-sm text-amber-800 mt-0.5">
                  <strong>{activeSession.packageTitle}</strong> • Sisa waktu:{' '}
                  {formatDurationReadable(activeSession.remainingSeconds)}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <button
                onClick={onDiscardSession}
                className="px-3 py-2 rounded-xl border border-amber-300 text-amber-800 hover:bg-amber-100 text-xs font-bold transition-colors cursor-pointer"
              >
                Batalkan
              </button>
              <button
                onClick={onResumeSession}
                className="px-4 py-2 rounded-xl bg-amber-600 hover:bg-amber-700 text-white text-xs sm:text-sm font-bold shadow-xs transition-colors cursor-pointer"
              >
                Lanjutkan Ujian
              </button>
            </div>
          </div>
        )}

        {/* ==================== SUBPAGE: HOME ==================== */}
        {subpage === 'home' && (
          <>
            {/* Hero Performance Card */}
            <div className="rounded-3xl bg-gradient-to-r from-blue-600 via-blue-700 to-indigo-600 p-6 sm:p-7 text-white shadow-lg relative overflow-hidden">
              <div className="absolute -right-12 -top-12 w-56 h-56 rounded-full bg-white/10 blur-2xl pointer-events-none" />
              <div className="absolute -left-16 -bottom-16 w-48 h-48 rounded-full bg-sky-300/15 blur-2xl pointer-events-none" />

              <div className="relative space-y-5">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <div className="text-xs sm:text-sm font-semibold text-blue-100">
                      Rata-Rata Nilai CAT TPP
                    </div>
                    <div className="flex items-baseline gap-2 mt-1">
                      <span className="text-4xl sm:text-5xl font-extrabold tracking-tight">
                        {heroStats.avgScore.toFixed(1)}
                      </span>
                      <span className="text-sm sm:text-base font-semibold text-blue-200">
                        / 100 Poin
                      </span>
                    </div>
                  </div>

                  <span className="px-3.5 py-1.5 rounded-full bg-white/15 backdrop-blur-sm border border-white/25 text-xs font-bold text-white">
                    Standar Lulus: {PASSING_GRADE_TOTAL.toFixed(1)}
                  </span>
                </div>

                {/* 3-Column Footer */}
                <div className="grid grid-cols-3 gap-3 pt-4 border-t border-white/15">
                  <div>
                    <div className="text-[11px] sm:text-xs text-blue-100 font-medium">
                      Skor Tertinggi
                    </div>
                    <div className="text-lg sm:text-2xl font-extrabold mt-0.5">
                      {heroStats.highestScore.toFixed(1)}
                    </div>
                  </div>
                  <div>
                    <div className="text-[11px] sm:text-xs text-blue-100 font-medium">
                      Sesi Selesai
                    </div>
                    <div className="text-lg sm:text-2xl font-extrabold mt-0.5">
                      {heroStats.completedSessions}
                    </div>
                  </div>
                  <div>
                    <div className="text-[11px] sm:text-xs text-blue-100 font-medium">
                      Kelulusan %
                    </div>
                    <div className="text-lg sm:text-2xl font-extrabold mt-0.5">
                      {heroStats.passRate}%
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Menu Utama 6-Card Icon Grid (No Audio) */}
            <div className="space-y-3">
              <div className="flex items-center justify-between px-1">
                <h2 className="text-sm sm:text-base font-extrabold text-slate-900">
                  Menu Utama Simulasi
                </h2>
                <span className="text-xs font-semibold text-slate-400">
                  {packages.length} Paket Soal Resmi TPP
                </span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
                {/* 1. Kerjakan Paket */}
                <button
                  onClick={() => setSubpage('packages')}
                  className="group bg-white rounded-2xl border border-slate-200/80 p-4 shadow-2xs hover:shadow-md hover:border-sky-300 transition-all text-left flex flex-col items-start gap-3 cursor-pointer"
                >
                  <div className="w-12 h-12 rounded-2xl bg-sky-100 text-sky-600 group-hover:bg-sky-600 group-hover:text-white flex items-center justify-center transition-colors">
                    <BookOpen className="w-6 h-6" />
                  </div>
                  <div>
                    <div className="font-extrabold text-xs sm:text-sm text-slate-900">
                      Kerjakan Paket
                    </div>
                    <div className="text-[11px] font-semibold text-slate-500 mt-0.5">
                      {packages.length} Paket Soal
                    </div>
                  </div>
                </button>

                {/* 2. Materi Dasar */}
                <button
                  onClick={() => setSubpage('regulasi')}
                  className="group bg-white rounded-2xl border border-slate-200/80 p-4 shadow-2xs hover:shadow-md hover:border-purple-300 transition-all text-left flex flex-col items-start gap-3 cursor-pointer"
                >
                  <div className="w-12 h-12 rounded-2xl bg-purple-100 text-purple-600 group-hover:bg-purple-600 group-hover:text-white flex items-center justify-center transition-colors">
                    <Scale className="w-6 h-6" />
                  </div>
                  <div>
                    <div className="font-extrabold text-xs sm:text-sm text-slate-900">
                      Materi & Cheatsheet
                    </div>
                    <div className="text-[11px] font-semibold text-slate-500 mt-0.5">
                      Hafalan Cepat
                    </div>
                  </div>
                </button>

                {/* 3. Drilling Soal */}
                <button
                  onClick={() => setSubpage('drilling')}
                  className="group bg-white rounded-2xl border border-slate-200/80 p-4 shadow-2xs hover:shadow-md hover:border-orange-300 transition-all text-left flex flex-col items-start gap-3 cursor-pointer"
                >
                  <div className="w-12 h-12 rounded-2xl bg-orange-100 text-orange-600 group-hover:bg-orange-600 group-hover:text-white flex items-center justify-center transition-colors">
                    <Flame className="w-6 h-6" />
                  </div>
                  <div>
                    <div className="font-extrabold text-xs sm:text-sm text-slate-900">
                      Drilling Soal
                    </div>
                    <div className="text-[11px] font-semibold text-orange-600 mt-0.5">
                      {drillingOverview.allRemainingQuestions.length} Soal Salah
                    </div>
                  </div>
                </button>

                {/* 4. Riwayat Ujian */}
                <button
                  onClick={() => setSubpage('history')}
                  className="group bg-white rounded-2xl border border-slate-200/80 p-4 shadow-2xs hover:shadow-md hover:border-indigo-300 transition-all text-left flex flex-col items-start gap-3 cursor-pointer"
                >
                  <div className="w-12 h-12 rounded-2xl bg-indigo-100 text-indigo-600 group-hover:bg-indigo-600 group-hover:text-white flex items-center justify-center transition-colors">
                    <History className="w-6 h-6" />
                  </div>
                  <div>
                    <div className="font-extrabold text-xs sm:text-sm text-slate-900">
                      Riwayat Ujian
                    </div>
                    <div className="text-[11px] font-semibold text-slate-500 mt-0.5">
                      {regularHistory.length} Sesi Selesai
                    </div>
                  </div>
                </button>

                {/* 5. Kelemahan & Kelebihan */}
                <button
                  onClick={() => setSubpage('analysis')}
                  className="group bg-white rounded-2xl border border-slate-200/80 p-4 shadow-2xs hover:shadow-md hover:border-rose-300 transition-all text-left flex flex-col items-start gap-3 cursor-pointer"
                >
                  <div className="w-12 h-12 rounded-2xl bg-rose-100 text-rose-600 group-hover:bg-rose-600 group-hover:text-white flex items-center justify-center transition-colors">
                    <Sparkles className="w-6 h-6" />
                  </div>
                  <div>
                    <div className="font-extrabold text-xs sm:text-sm text-slate-900">
                      Kelemahan
                    </div>
                    <div className="text-[11px] font-semibold text-slate-500 mt-0.5">
                      Analisis Topik
                    </div>
                  </div>
                </button>

                {/* 6. Performa Paket */}
                <button
                  onClick={() => setSubpage('performance')}
                  className="group bg-white rounded-2xl border border-slate-200/80 p-4 shadow-2xs hover:shadow-md hover:border-teal-300 transition-all text-left flex flex-col items-start gap-3 cursor-pointer"
                >
                  <div className="w-12 h-12 rounded-2xl bg-teal-100 text-teal-600 group-hover:bg-teal-600 group-hover:text-white flex items-center justify-center transition-colors">
                    <Award className="w-6 h-6" />
                  </div>
                  <div>
                    <div className="font-extrabold text-xs sm:text-sm text-slate-900">
                      Performa Paket
                    </div>
                    <div className="text-[11px] font-semibold text-slate-500 mt-0.5">
                      {completedPackagesCount}/{packages.length} Paket
                    </div>
                  </div>
                </button>
              </div>
            </div>

            {/* 2-Column Bottom Overview */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              {/* Left: Grafik Performa Singkat */}
              <div className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-2xs flex flex-col justify-between">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h3 className="font-extrabold text-sm sm:text-base text-slate-900">
                      Grafik Performa Singkat
                    </h3>
                    <p className="text-xs text-slate-500">5 pengerjaan reguler terakhir</p>
                  </div>
                  <span className="text-[11px] font-bold text-rose-600 bg-rose-50 border border-rose-200 px-2 py-0.5 rounded-lg">
                    Ambang Batas: {PASSING_GRADE_TOTAL.toFixed(1)}
                  </span>
                </div>

                {recentFive.length === 0 ? (
                  <div className="h-44 flex flex-col items-center justify-center text-center gap-2 text-slate-400">
                    <p className="text-xs sm:text-sm">
                      Belum ada riwayat pengerjaan. Mulai paket pertama Anda sekarang!
                    </p>
                    <button
                      onClick={() => setSubpage('packages')}
                      className="px-3.5 py-1.5 rounded-xl bg-sky-600 hover:bg-sky-700 text-white text-xs font-bold cursor-pointer"
                    >
                      Pilih Paket Soal
                    </button>
                  </div>
                ) : (
                  <div className="relative h-44 pt-5 pb-1 flex items-end justify-around gap-3 border-b border-slate-200">
                    {/* Dashed Passing Grade Line */}
                    <div
                      className="absolute left-0 right-0 border-t-2 border-dashed border-rose-400/80 pointer-events-none z-10"
                      style={{ bottom: `${PASSING_GRADE_TOTAL}%` }}
                    />
                    {recentFive.map((item) => (
                      <div
                        key={item.id}
                        className="flex flex-col items-center justify-end h-full flex-1 max-w-[60px]"
                      >
                        <span className="text-[11px] font-extrabold text-slate-700 mb-1">
                          {item.scaledScore.toFixed(0)}
                        </span>
                        <div className="w-full h-32 bg-slate-100 rounded-t-xl flex items-end overflow-hidden">
                          <div
                            className={`w-full rounded-t-xl transition-all ${
                              item.isPassed ? 'bg-sky-500' : 'bg-slate-300'
                            }`}
                            style={{ height: `${Math.max(6, item.scaledScore)}%` }}
                          />
                        </div>
                        <span className="text-[10px] font-bold text-slate-500 mt-1.5">
                          {item.shortCode}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Right: Sesi Pengerjaan Terakhir */}
              <div className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-2xs space-y-3.5">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-extrabold text-sm sm:text-base text-slate-900">
                      Sesi Pengerjaan Terakhir
                    </h3>
                    <p className="text-xs text-slate-500">3 aktivitas tryout terbaru</p>
                  </div>
                  {regularHistory.length > 0 && (
                    <button
                      onClick={() => setSubpage('history')}
                      className="text-xs font-bold text-sky-600 hover:text-sky-800 cursor-pointer"
                    >
                      Lihat Semua →
                    </button>
                  )}
                </div>

                {recentThree.length === 0 ? (
                  <div className="h-44 flex items-center justify-center text-xs sm:text-sm text-slate-400 text-center">
                    Riwayat sesi terakhir akan muncul di sini setelah Anda menyelesaikan paket
                    tryout.
                  </div>
                ) : (
                  <div className="space-y-2.5">
                    {recentThree.map((item) => (
                      <button
                        key={item.id}
                        onClick={() => onReviewResult(item)}
                        className="w-full p-3 rounded-xl border border-slate-200/80 hover:border-sky-300 hover:bg-slate-50 transition-all flex items-center justify-between gap-3 text-left cursor-pointer"
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <div className="w-10 h-10 rounded-xl bg-sky-100 text-sky-700 font-extrabold text-xs flex items-center justify-center shrink-0">
                            {item.shortCode}
                          </div>
                          <div className="min-w-0">
                            <div className="font-bold text-xs sm:text-sm text-slate-900 truncate">
                              {item.packageTitle}
                            </div>
                            <div className="text-[11px] text-slate-500">
                              <span className="text-emerald-700 font-bold">
                                {item.correctAnswers} Benar
                              </span>{' '}
                              •{' '}
                              <span className="text-rose-600 font-bold">
                                {item.wrongAnswers + item.unanswered} Salah
                              </span>
                            </div>
                          </div>
                        </div>

                        <div className="text-right shrink-0">
                          <div className="font-extrabold text-sm text-slate-900">
                            {item.scaledScore.toFixed(1)}
                            <span className="text-[11px] text-slate-400 font-semibold">/100</span>
                          </div>
                          <span
                            className={`inline-block text-[10px] font-extrabold px-2 py-0.5 rounded-md ${
                              item.isPassed
                                ? 'bg-emerald-100 text-emerald-800'
                                : 'bg-rose-100 text-rose-700'
                            }`}
                          >
                            {item.isPassed ? 'Memenuhi' : 'Belum'}
                          </span>
                        </div>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </>
        )}

        {/* ==================== SUBPAGE: PACKAGES ==================== */}
        {subpage === 'packages' && (
          <div className="space-y-5 animate-in fade-in">
            <div className="flex items-center gap-3">
              <button
                onClick={() => setSubpage('home')}
                className="p-2.5 rounded-xl bg-white border border-slate-200 hover:bg-slate-100 text-slate-700 cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
              <div>
                <h2 className="text-lg sm:text-xl font-extrabold text-slate-900">
                  Pilih Paket Tryout CAT TPP
                </h2>
                <p className="text-xs sm:text-sm text-slate-500">
                  {packages.length} paket simulasi lengkap (Paket 1–5 Standar, 6–10 FR, 11–15 Hard &amp; 16–20 Ekstrem)
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              {(
                [
                  { id: 'all', label: `Semua (${packages.length})` },
                  { id: 'standard', label: 'Standar (5)' },
                  { id: 'fr', label: 'FR Peserta (5)' },
                  { id: 'hard', label: 'Hard (5)' },
                  { id: 'extreme', label: 'Ekstrem (5)' },
                ] as const
              ).map((tab) => {
                const active = pkgDifficultyFilter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setPkgDifficultyFilter(tab.id)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-extrabold transition-all border ${
                      active
                        ? tab.id === 'extreme'
                          ? 'bg-rose-600 text-white border-rose-600 shadow-xs'
                          : tab.id === 'hard'
                          ? 'bg-amber-600 text-white border-amber-600 shadow-xs'
                          : 'bg-slate-900 text-white border-slate-900 shadow-xs'
                        : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {packages
                .filter((pkg) => {
                  if (pkgDifficultyFilter === 'all') return true;
                  const diff =
                    pkg.difficulty ||
                    (pkg.badge.toUpperCase().includes('FR') ? 'fr' : 'standard');
                  return diff === pkgDifficultyFilter;
                })
                .map((pkg) => {
                  const last = latestByPackage[pkg.id];
                  const lastWrong = last ? last.wrongAnswers + last.unanswered : 0;
                  const diff =
                    pkg.difficulty ||
                    (pkg.badge.toUpperCase().includes('FR') ? 'fr' : 'standard');
                  const badgeClass =
                    diff === 'extreme'
                      ? 'bg-rose-50 text-rose-800 border-rose-200'
                      : diff === 'hard'
                      ? 'bg-amber-50 text-amber-800 border-amber-200'
                      : diff === 'fr'
                      ? 'bg-indigo-50 text-indigo-800 border-indigo-200'
                      : 'bg-sky-50 text-sky-800 border-sky-200';

                  return (
                    <div
                      key={pkg.id}
                      className="bg-white rounded-2xl border border-slate-200/80 shadow-2xs p-5 flex flex-col justify-between gap-4 hover:shadow-md transition-all"
                    >
                      <div className="space-y-3">
                        <div className="flex items-center justify-between gap-2">
                          <span
                            className={`px-2.5 py-1 rounded-lg border text-[11px] font-extrabold ${badgeClass}`}
                          >
                            {pkg.badge}
                          </span>
                        <span className="inline-flex items-center gap-1 text-xs font-semibold text-slate-500">
                          <Clock className="w-3.5 h-3.5" />
                          {pkg.durationMinutes} mnt • {pkg.questions.length} Soal
                        </span>
                      </div>

                      <div>
                        <h3 className="font-extrabold text-base text-slate-900 leading-snug">
                          {pkg.title}
                        </h3>
                        <p className="text-xs text-slate-500 mt-1.5 leading-relaxed">
                          {pkg.description}
                        </p>
                      </div>

                      {last ? (
                        <div className="p-3 rounded-xl bg-slate-50 border border-slate-200/80 flex items-center justify-between text-xs">
                          <div>
                            <div className="font-bold text-slate-800">
                              Terakhir: {last.scaledScore.toFixed(1)} / 100
                            </div>
                            <div className="text-[11px] text-slate-500">
                              {lastWrong} soal salah/kosong
                            </div>
                          </div>
                          <span
                            className={`px-2 py-0.5 rounded-md font-extrabold text-[11px] border ${
                              last.isPassed
                                ? 'bg-emerald-100 text-emerald-800 border-emerald-200'
                                : 'bg-rose-100 text-rose-800 border-rose-200'
                            }`}
                          >
                            {last.isPassed ? 'Lulus PG' : 'Belum PG'}
                          </span>
                        </div>
                      ) : (
                        <div className="p-3 rounded-xl bg-slate-50 border border-dashed border-slate-200 text-xs text-slate-400 font-medium">
                          Belum pernah dikerjakan
                        </div>
                      )}
                    </div>

                    <div className="flex items-center gap-2 pt-1">
                      <button
                        onClick={() => onStartPackage(pkg)}
                        className="flex-1 inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-sky-600 hover:bg-sky-700 text-white text-xs sm:text-sm font-bold shadow-xs transition-colors cursor-pointer"
                      >
                        {last ? (
                          <>
                            <RotateCcw className="w-4 h-4" />
                            Ulangi Ujian
                          </>
                        ) : (
                          <>
                            <Play className="w-4 h-4" />
                            Mulai Ujian
                          </>
                        )}
                      </button>

                      {last && (
                        <button
                          onClick={() => onDeletePackageHistory(pkg.id)}
                          title="Reset riwayat paket ini"
                          className="p-2.5 rounded-xl border border-slate-200 text-slate-400 hover:text-rose-600 hover:border-rose-200 hover:bg-rose-50 transition-colors cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* ==================== SUBPAGE: REGULASI ==================== */}
        {subpage === 'regulasi' && (
          <RegulationMasteryView onBack={() => setSubpage('home')} />
        )}

        {/* ==================== SUBPAGE: DRILLING ==================== */}
        {subpage === 'drilling' && (
          <div className="space-y-5 animate-in fade-in">
            <div className="flex items-center gap-3">
              <button
                onClick={() => setSubpage('home')}
                className="p-2.5 rounded-xl bg-white border border-slate-200 hover:bg-slate-100 text-slate-700 cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
              <div>
                <h2 className="text-lg sm:text-xl font-extrabold text-slate-900 flex items-center gap-2">
                  <Flame className="w-5 h-5 text-orange-600" />
                  Mode Drilling Soal Salah
                </h2>
                <p className="text-xs sm:text-sm text-slate-500">
                  Latih ulang khusus soal yang salah dari pengerjaan terakhir tiap paket (tidak
                  memengaruhi riwayat utama).
                </p>
              </div>
            </div>

            {/* Orange Hero Banner */}
            <div className="rounded-3xl bg-gradient-to-r from-orange-600 via-amber-600 to-orange-500 p-6 text-white shadow-md flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <span className="px-2.5 py-1 rounded-full bg-white/20 text-xs font-bold">
                  Ronde Drilling #{drillingState.round}
                </span>
                <h3 className="text-2xl font-extrabold mt-2">
                  {drillingOverview.allRemainingQuestions.length} Soal Menunggu Dituntaskan
                </h3>
                <p className="text-xs sm:text-sm text-white/90 mt-1">
                  Total salah terakhir di semua paket: {drillingOverview.totalLatestWrong} soal •
                  Sudah dikuasai di ronde ini: {drillingState.masteredKeys.length} soal
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2 shrink-0">
                <button
                  onClick={onStartDrilling}
                  disabled={drillingOverview.allRemainingQuestions.length === 0}
                  className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-white text-orange-700 hover:bg-orange-50 font-extrabold text-sm shadow-xs disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
                >
                  <Play className="w-4 h-4" />
                  Mulai Drilling
                </button>
                <button
                  onClick={onResetDrilling}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-white/15 hover:bg-white/25 text-white border border-white/25 text-xs font-bold cursor-pointer"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  Reset Ronde / Sinkronkan
                </button>
              </div>
            </div>

            {/* Per-Package Mastery Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
              {drillingOverview.perPackage.map((item) => (
                <div
                  key={item.packageId}
                  className="bg-white rounded-2xl border border-slate-200/80 p-4 shadow-2xs flex items-center justify-between gap-3"
                >
                  <div className="min-w-0">
                    <div className="font-extrabold text-sm text-slate-900 truncate">
                      {item.shortCode} • {item.title.split(':')[1] || item.title}
                    </div>
                    <div className="text-xs text-slate-500 mt-0.5">
                      {!item.hasAttempt
                        ? 'Belum dikerjakan'
                        : item.remainingWrongCount === 0
                        ? '0 Salah (Bersih)'
                        : `${item.remainingWrongCount} Soal Salah tersisa`}
                    </div>
                  </div>
                  {!item.hasAttempt ? (
                    <span className="px-2.5 py-1 rounded-lg bg-slate-100 text-slate-500 text-[11px] font-bold shrink-0">
                      Kosong
                    </span>
                  ) : item.remainingWrongCount === 0 ? (
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-emerald-100 text-emerald-800 border border-emerald-200 text-[11px] font-extrabold shrink-0">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      Bersih
                    </span>
                  ) : (
                    <span className="px-2.5 py-1 rounded-lg bg-orange-100 text-orange-800 border border-orange-200 text-[11px] font-extrabold shrink-0">
                      {item.remainingWrongCount} Salah
                    </span>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ==================== SUBPAGE: HISTORY ==================== */}
        {subpage === 'history' && (
          <div className="space-y-5 animate-in fade-in">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <button
                  onClick={() => setSubpage('home')}
                  className="p-2.5 rounded-xl bg-white border border-slate-200 hover:bg-slate-100 text-slate-700 cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4" />
                </button>
                <div>
                  <h2 className="text-lg sm:text-xl font-extrabold text-slate-900">
                    Riwayat Ujian CAT TPP
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-500">
                    Buka kembali pembahasan soal dari setiap sesi yang telah selesai
                  </p>
                </div>
              </div>

              <select
                value={historyFilterPkg}
                onChange={(e) => setHistoryFilterPkg(e.target.value)}
                className="text-xs font-bold bg-white border border-slate-200 rounded-xl px-3 py-2 text-slate-700"
              >
                <option value="all">Semua Paket ({regularHistory.length})</option>
                {packages.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.shortCode} - {p.title.split(':')[0]}
                  </option>
                ))}
              </select>
            </div>

            <div className="bg-white rounded-2xl border border-slate-200/80 shadow-2xs overflow-hidden">
              {filteredHistory.length === 0 ? (
                <div className="p-10 text-center text-sm text-slate-400">
                  Belum ada riwayat ujian pada filter ini.
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs sm:text-sm">
                    <thead className="bg-slate-50 border-b border-slate-200 text-slate-500">
                      <tr>
                        <th className="px-4 py-3 font-bold">Paket & Status Sesi</th>
                        <th className="px-4 py-3 font-bold">Durasi</th>
                        <th className="px-4 py-3 font-bold">Benar/Salah</th>
                        <th className="px-4 py-3 font-bold">Nilai</th>
                        <th className="px-4 py-3 font-bold">PG</th>
                        <th className="px-4 py-3 font-bold text-right">Aksi</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {filteredHistory.map((item) => {
                        const isLatest = latestByPackage[item.packageId]?.id === item.id;
                        return (
                          <tr key={item.id} className="hover:bg-slate-50/70">
                            <td className="px-4 py-3">
                              <div className="font-bold text-slate-900">{item.packageTitle}</div>
                              <div className="flex items-center gap-2 mt-1">
                                <span
                                  className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                                    isLatest
                                      ? 'bg-sky-100 text-sky-800'
                                      : 'bg-slate-100 text-slate-500'
                                  }`}
                                >
                                  {isLatest ? 'Pengerjaan Terakhir (Aktif)' : 'Sesi Terdahulu'}
                                </span>
                                <span className="text-[11px] text-slate-400">
                                  {new Date(item.date).toLocaleDateString('id-ID', {
                                    day: '2-digit',
                                    month: 'short',
                                    year: 'numeric',
                                  })}
                                </span>
                              </div>
                            </td>
                            <td className="px-4 py-3 text-slate-600 whitespace-nowrap">
                              {formatDurationReadable(item.timeSpentSeconds)}
                            </td>
                            <td className="px-4 py-3 whitespace-nowrap">
                              <span className="text-emerald-700 font-bold">
                                {item.correctAnswers}B
                              </span>{' '}
                              /{' '}
                              <span className="text-rose-600 font-bold">
                                {item.wrongAnswers + item.unanswered}S
                              </span>
                            </td>
                            <td className="px-4 py-3 font-extrabold text-slate-900">
                              {item.scaledScore.toFixed(1)}
                            </td>
                            <td className="px-4 py-3">
                              <span
                                className={`px-2 py-0.5 rounded-md text-[11px] font-extrabold border ${
                                  item.isPassed
                                    ? 'bg-emerald-100 text-emerald-800 border-emerald-200'
                                    : 'bg-rose-100 text-rose-800 border-rose-200'
                                }`}
                              >
                                {item.isPassed ? 'Lulus' : 'Belum'}
                              </span>
                            </td>
                            <td className="px-4 py-3 text-right whitespace-nowrap space-x-1.5">
                              <button
                                onClick={() => onReviewResult(item)}
                                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-sky-50 text-sky-700 hover:bg-sky-100 font-bold text-xs cursor-pointer"
                              >
                                <BookOpenCheck className="w-3.5 h-3.5" />
                                Review
                              </button>
                              <button
                                onClick={() => onDeleteResult(item.id)}
                                className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 cursor-pointer"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>
        )}

        {/* ==================== SUBPAGE: ANALYSIS ==================== */}
        {subpage === 'analysis' && (
          <div className="space-y-5 animate-in fade-in">
            <div className="flex items-center gap-3">
              <button
                onClick={() => setSubpage('home')}
                className="p-2.5 rounded-xl bg-white border border-slate-200 hover:bg-slate-100 text-slate-700 cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
              <div>
                <h2 className="text-lg sm:text-xl font-extrabold text-slate-900">
                  Kelemahan & Kelebihan Materi
                </h2>
                <p className="text-xs sm:text-sm text-slate-500">
                  Pemetaan akurasi berdasarkan pengerjaan terakhir di setiap paket
                </p>
              </div>
            </div>

            {regularHistory.length === 0 ? (
              <div className="bg-white rounded-2xl border border-slate-200 p-10 text-center text-sm text-slate-400">
                Kerjakan minimal 1 paket tryout agar sistem dapat memetakan kelemahan dan kelebihan
                Anda.
              </div>
            ) : (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                {/* Category Horizontal Progress Bars */}
                <div className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-2xs space-y-4">
                  <h3 className="font-extrabold text-sm sm:text-base text-slate-900">
                    Akurasi per Klaster Materi
                  </h3>
                  <div className="space-y-3.5">
                    {categoryAccuracyList.map((cat) => (
                      <div key={cat.id} className="space-y-1.5">
                        <div className="flex justify-between text-xs font-bold">
                          <span className="text-slate-800">{cat.name}</span>
                          <span className="text-slate-600">
                            {cat.accuracy}% ({cat.correct}/{cat.total})
                          </span>
                        </div>
                        <div className="h-2.5 rounded-full bg-slate-100 overflow-hidden">
                          <div
                            className={`h-full rounded-full ${
                              cat.accuracy >= 75
                                ? 'bg-sky-500'
                                : cat.accuracy >= 60
                                ? 'bg-sky-400'
                                : 'bg-slate-400'
                            }`}
                            style={{ width: `${cat.accuracy}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Subtopic Ranking */}
                <div className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-2xs space-y-4">
                  <h3 className="font-extrabold text-sm sm:text-base text-slate-900">
                    Prioritas Subtopik yang Perlu Diperkuat
                  </h3>
                  <div className="space-y-2.5">
                    {subtopicStats.weakest.map((st, idx) => (
                      <div
                        key={idx}
                        className="p-3 rounded-xl bg-slate-50 border border-slate-200/70 flex items-center justify-between gap-2 text-xs"
                      >
                        <div>
                          <div className="font-bold text-slate-900">{st.subtopic}</div>
                          <div className="text-[11px] text-slate-500">{st.categoryName}</div>
                        </div>
                        <span
                          className={`px-2.5 py-1 rounded-lg font-extrabold shrink-0 ${
                            st.accuracy < 60
                              ? 'bg-rose-100 text-rose-800'
                              : 'bg-emerald-100 text-emerald-800'
                          }`}
                        >
                          {st.accuracy}%
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* ==================== SUBPAGE: PERFORMANCE ==================== */}
        {subpage === 'performance' && (
          <div className="space-y-5 animate-in fade-in">
            <div className="flex items-center gap-3">
              <button
                onClick={() => setSubpage('home')}
                className="p-2.5 rounded-xl bg-white border border-slate-200 hover:bg-slate-100 text-slate-700 cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
              <div>
                <h2 className="text-lg sm:text-xl font-extrabold text-slate-900">
                  Performa {packages.length} Paket Soal
                </h2>
                <p className="text-xs sm:text-sm text-slate-500">
                  Ringkasan status kelulusan dan nilai terakhir pada seluruh paket
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3.5">
              {packages.map((pkg) => {
                const last = latestByPackage[pkg.id];
                return (
                  <button
                    key={pkg.id}
                    onClick={() => onStartPackage(pkg)}
                    className={`p-4 rounded-2xl border text-left transition-all cursor-pointer ${
                      !last
                        ? 'bg-white border-slate-200 hover:border-sky-300'
                        : last.isPassed
                        ? 'bg-emerald-50/70 border-emerald-300 hover:bg-emerald-50'
                        : 'bg-rose-50/70 border-rose-300 hover:bg-rose-50'
                    }`}
                  >
                    <div className="text-xs font-extrabold text-slate-500">{pkg.shortCode}</div>
                    <div className="text-2xl font-extrabold text-slate-900 mt-1">
                      {last ? last.scaledScore.toFixed(1) : '--'}
                    </div>
                    <div className="text-[11px] font-bold mt-1.5">
                      {!last ? (
                        <span className="text-slate-400">Belum Dikerjakan</span>
                      ) : last.isPassed ? (
                        <span className="text-emerald-700">Lulus PG</span>
                      ) : (
                        <span className="text-rose-700">Belum PG</span>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
