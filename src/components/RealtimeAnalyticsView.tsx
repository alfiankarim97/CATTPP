import React, { useMemo } from 'react';
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ReferenceLine,
  BarChart,
  Bar,
} from 'recharts';
import {
  Trophy,
  CheckCircle2,
  Target,
  Activity,
  BookOpenCheck,
  Trash2,
} from 'lucide-react';
import { ExamResult } from '../types/cat';
import { CATEGORIES, PASSING_GRADE_TOTAL } from '../data/categories';
import { formatDurationReadable } from '../utils/scoring';

interface RealtimeAnalyticsViewProps {
  history: ExamResult[];
  onReviewResult: (res: ExamResult) => void;
  onDeleteResult: (id: string) => void;
}

export const RealtimeAnalyticsView: React.FC<RealtimeAnalyticsViewProps> = ({
  history,
  onReviewResult,
  onDeleteResult,
}) => {
  const regularHistory = useMemo(
    () => history.filter((h) => !h.isDrilling),
    [history]
  );

  const kpis = useMemo(() => {
    const total = regularHistory.length;
    if (total === 0) {
      return { total: 0, best: 0, avg: 0, passRate: 0 };
    }
    const best = Math.max(...regularHistory.map((h) => h.scaledScore));
    const avg =
      regularHistory.reduce((acc, h) => acc + h.scaledScore, 0) / total;
    const passed = regularHistory.filter((h) => h.isPassed).length;
    const passRate = (passed / total) * 100;
    return {
      total,
      best: Number(best.toFixed(1)),
      avg: Number(avg.toFixed(1)),
      passRate: Number(passRate.toFixed(0)),
    };
  }, [regularHistory]);

  const trendData = useMemo(() => {
    return [...regularHistory]
      .reverse()
      .slice(-12)
      .map((item, idx) => ({
        name: `#${idx + 1} ${item.shortCode}`,
        nilai: item.scaledScore,
        pg: PASSING_GRADE_TOTAL,
      }));
  }, [regularHistory]);

  const categoryData = useMemo(() => {
    return CATEGORIES.map((cat) => {
      let totalQ = 0;
      let totalCorrect = 0;
      for (const h of regularHistory) {
        const cs = h.categoryScores.find((c) => c.categoryId === cat.id);
        if (cs) {
          totalQ += cs.totalQuestions;
          totalCorrect += cs.correctCount;
        }
      }
      const accuracy = totalQ > 0 ? Number(((totalCorrect / totalQ) * 100).toFixed(1)) : 0;
      return {
        name: cat.shortName,
        akurasi: accuracy,
        pg: cat.passingGradePercent,
      };
    });
  }, [regularHistory]);

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-slate-100 py-6 sm:py-8 px-4">
      <div className="max-w-6xl mx-auto space-y-6 animate-in fade-in">
        <div>
          <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900">
            Analisis Perkembangan CAT TPP
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
            Pantau tren nilai, tingkat kelulusan passing grade, dan penguasaan per klaster materi.
          </p>
        </div>

        {/* 4 KPI Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-4">
          <div className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-2xs flex items-center gap-3.5">
            <div className="w-11 h-11 rounded-xl bg-sky-100 text-sky-600 flex items-center justify-center shrink-0">
              <Activity className="w-5 h-5" />
            </div>
            <div>
              <div className="text-2xl font-extrabold text-slate-900">{kpis.total}</div>
              <div className="text-xs font-semibold text-slate-500">Total Tryout Selesai</div>
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-2xs flex items-center gap-3.5">
            <div className="w-11 h-11 rounded-xl bg-amber-100 text-amber-600 flex items-center justify-center shrink-0">
              <Trophy className="w-5 h-5" />
            </div>
            <div>
              <div className="text-2xl font-extrabold text-slate-900">{kpis.best}</div>
              <div className="text-xs font-semibold text-slate-500">Skor Tertinggi</div>
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-2xs flex items-center gap-3.5">
            <div className="w-11 h-11 rounded-xl bg-indigo-100 text-indigo-600 flex items-center justify-center shrink-0">
              <Target className="w-5 h-5" />
            </div>
            <div>
              <div className="text-2xl font-extrabold text-slate-900">{kpis.avg}</div>
              <div className="text-xs font-semibold text-slate-500">Rata-rata Akurasi</div>
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-2xs flex items-center gap-3.5">
            <div className="w-11 h-11 rounded-xl bg-emerald-100 text-emerald-600 flex items-center justify-center shrink-0">
              <CheckCircle2 className="w-5 h-5" />
            </div>
            <div>
              <div className="text-2xl font-extrabold text-slate-900">{kpis.passRate}%</div>
              <div className="text-xs font-semibold text-slate-500">Tingkat Kelulusan PG</div>
            </div>
          </div>
        </div>

        {/* Charts Row */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          {/* LineChart: Trend */}
          <div className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-2xs space-y-3">
            <div>
              <h2 className="font-extrabold text-sm sm:text-base text-slate-900">
                Tren Nilai CAT (vs Passing Grade {PASSING_GRADE_TOTAL})
              </h2>
              <p className="text-xs text-slate-500">
                12 sesi pengerjaan reguler terakhir
              </p>
            </div>
            {trendData.length === 0 ? (
              <div className="h-60 flex items-center justify-center text-sm text-slate-400">
                Belum ada data tryout. Kerjakan minimal 1 paket untuk melihat grafik.
              </div>
            ) : (
              <div className="h-64 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={trendData} margin={{ top: 10, right: 16, left: -12, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                    <XAxis dataKey="name" tick={{ fontSize: 11, fill: '#64748b' }} />
                    <YAxis domain={[0, 100]} tick={{ fontSize: 11, fill: '#64748b' }} />
                    <Tooltip />
                    <ReferenceLine
                      y={PASSING_GRADE_TOTAL}
                      stroke="#e11d48"
                      strokeDasharray="5 5"
                      label={{
                        value: `PG ${PASSING_GRADE_TOTAL}`,
                        position: 'insideTopRight',
                        fill: '#e11d48',
                        fontSize: 11,
                      }}
                    />
                    <Line
                      type="monotone"
                      dataKey="nilai"
                      name="Nilai CAT"
                      stroke="#0284c7"
                      strokeWidth={3}
                      dot={{ r: 4, fill: '#0284c7' }}
                      activeDot={{ r: 6 }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            )}
          </div>

          {/* BarChart: Category Mastery */}
          <div className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-2xs space-y-3">
            <div>
              <h2 className="font-extrabold text-sm sm:text-base text-slate-900">
                Penguasaan per Klaster Materi (%)
              </h2>
              <p className="text-xs text-slate-500">
                Akurasi kumulatif dibanding target PG kategori (60%)
              </p>
            </div>
            {regularHistory.length === 0 ? (
              <div className="h-60 flex items-center justify-center text-sm text-slate-400">
                Belum ada data kategori.
              </div>
            ) : (
              <div className="h-64 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart
                    data={categoryData}
                    margin={{ top: 10, right: 16, left: -12, bottom: 0 }}
                  >
                    <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                    <XAxis dataKey="name" tick={{ fontSize: 10, fill: '#64748b' }} />
                    <YAxis domain={[0, 100]} tick={{ fontSize: 11, fill: '#64748b' }} />
                    <Tooltip />
                    <ReferenceLine y={60} stroke="#e11d48" strokeDasharray="4 4" />
                    <Bar
                      dataKey="akurasi"
                      name="Akurasi (%)"
                      fill="#059669"
                      radius={[8, 8, 0, 0]}
                    />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            )}
          </div>
        </div>

        {/* Full History Table */}
        <div className="bg-white rounded-2xl border border-slate-200/80 shadow-2xs overflow-hidden">
          <div className="px-5 py-4 border-b border-slate-200">
            <h2 className="font-extrabold text-sm sm:text-base text-slate-900">
              Tabel Lengkap Riwayat Sesi Tryout
            </h2>
          </div>
          {regularHistory.length === 0 ? (
            <div className="p-8 text-center text-sm text-slate-400">
              Belum ada riwayat ujian yang tersimpan.
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs sm:text-sm">
                <thead className="bg-slate-50 text-slate-500 border-b border-slate-200">
                  <tr>
                    <th className="px-4 py-3 font-bold">Paket</th>
                    <th className="px-4 py-3 font-bold">Tanggal</th>
                    <th className="px-4 py-3 font-bold">Durasi</th>
                    <th className="px-4 py-3 font-bold">Benar/Salah</th>
                    <th className="px-4 py-3 font-bold">Nilai</th>
                    <th className="px-4 py-3 font-bold">Status</th>
                    <th className="px-4 py-3 font-bold text-right">Aksi</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {regularHistory.map((item) => (
                    <tr key={item.id} className="hover:bg-slate-50/70">
                      <td className="px-4 py-3 font-bold text-slate-900">
                        {item.packageTitle}
                      </td>
                      <td className="px-4 py-3 text-slate-500 whitespace-nowrap">
                        {new Date(item.date).toLocaleString('id-ID', {
                          day: '2-digit',
                          month: 'short',
                          year: 'numeric',
                          hour: '2-digit',
                          minute: '2-digit',
                        })}
                      </td>
                      <td className="px-4 py-3 text-slate-600 whitespace-nowrap">
                        {formatDurationReadable(item.timeSpentSeconds)}
                      </td>
                      <td className="px-4 py-3 whitespace-nowrap">
                        <span className="text-emerald-700 font-bold">{item.correctAnswers}B</span>
                        {' / '}
                        <span className="text-rose-600 font-bold">
                          {item.wrongAnswers + item.unanswered}S
                        </span>
                      </td>
                      <td className="px-4 py-3 font-extrabold text-slate-900">
                        {item.scaledScore.toFixed(1)}
                      </td>
                      <td className="px-4 py-3">
                        <span
                          className={`px-2.5 py-0.5 rounded-md text-[11px] font-extrabold border ${
                            item.isPassed
                              ? 'bg-emerald-100 text-emerald-800 border-emerald-200'
                              : 'bg-rose-100 text-rose-800 border-rose-200'
                          }`}
                        >
                          {item.isPassed ? 'Lulus PG' : 'Belum PG'}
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
                          className="inline-flex items-center p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 cursor-pointer"
                          title="Hapus riwayat"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
