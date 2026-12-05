import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  LayoutGrid,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Clock,
  Bookmark,
  Trash2,
  CheckCircle2,
  LogOut,
  Flame,
} from 'lucide-react';
import {
  ActiveExamSession,
  OptionKey,
  TryoutPackage,
  UserAnswer,
} from '../types/cat';
import { formatDuration } from '../utils/scoring';
import { saveActiveSession } from '../utils/storage';
import { QuestionPaletteModal } from './QuestionPaletteModal';
import { SubmitConfirmModal } from './SubmitConfirmModal';

interface ExamInterfaceProps {
  tryoutPackage: TryoutPackage;
  initialSession?: ActiveExamSession | null;
  onFinish: (answers: Record<number, UserAnswer>, timeSpentSeconds: number) => void;
  onExit: () => void;
}

export const ExamInterface: React.FC<ExamInterfaceProps> = ({
  tryoutPackage,
  initialSession,
  onFinish,
  onExit,
}) => {
  const isDrilling = Boolean(tryoutPackage.isDrilling);
  const totalDurationSeconds = tryoutPackage.durationMinutes * 60;

  const [currentIndex, setCurrentIndex] = useState<number>(
    initialSession && initialSession.packageId === tryoutPackage.id
      ? Math.min(initialSession.currentIndex, tryoutPackage.questions.length - 1)
      : 0
  );
  const [answers, setAnswers] = useState<Record<number, UserAnswer>>(
    initialSession && initialSession.packageId === tryoutPackage.id
      ? initialSession.answers
      : {}
  );
  const [remainingSeconds, setRemainingSeconds] = useState<number>(
    initialSession && initialSession.packageId === tryoutPackage.id
      ? initialSession.remainingSeconds
      : totalDurationSeconds
  );
  const [isPaletteOpen, setIsPaletteOpen] = useState(false);
  const [isSubmitOpen, setIsSubmitOpen] = useState(false);

  // Close exam modals on mobile hardware/browser back button
  useEffect(() => {
    if (!isPaletteOpen && !isSubmitOpen) return;
    window.history.pushState({ view: 'exam', modal: true }, '');
    const handleModalPop = () => {
      setIsPaletteOpen(false);
      setIsSubmitOpen(false);
    };
    window.addEventListener('popstate', handleModalPop);
    return () => {
      window.removeEventListener('popstate', handleModalPop);
    };
  }, [isPaletteOpen, isSubmitOpen]);

  const currentQuestion = tryoutPackage.questions[currentIndex];
  const currentAnswer = answers[currentQuestion.id];
  const pointsPerQuestion = Number((100 / tryoutPackage.questions.length).toFixed(2));

  const handleFinalSubmit = useCallback(() => {
    const spent = Math.max(1, totalDurationSeconds - remainingSeconds);
    onFinish(answers, spent);
  }, [answers, onFinish, remainingSeconds, totalDurationSeconds]);

  // Countdown timer
  useEffect(() => {
    const timer = window.setInterval(() => {
      setRemainingSeconds((prev) => {
        if (prev <= 1) {
          window.clearInterval(timer);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  // Auto submit when timer reaches 0
  useEffect(() => {
    if (remainingSeconds === 0) {
      handleFinalSubmit();
    }
  }, [remainingSeconds, handleFinalSubmit]);

  // Auto-save to localStorage
  useEffect(() => {
    const session: ActiveExamSession = {
      packageId: tryoutPackage.id,
      packageTitle: tryoutPackage.title,
      isDrilling,
      drillingRound: tryoutPackage.drillingRound,
      drillingQuestions: isDrilling ? tryoutPackage.questions : undefined,
      startedAt: initialSession?.startedAt || Date.now(),
      remainingSeconds,
      currentIndex,
      answers,
    };
    saveActiveSession(session);
  }, [
    answers,
    currentIndex,
    initialSession?.startedAt,
    isDrilling,
    remainingSeconds,
    tryoutPackage,
  ]);

  const selectOption = useCallback(
    (key: OptionKey) => {
      setAnswers((prev) => ({
        ...prev,
        [currentQuestion.id]: {
          ...prev[currentQuestion.id],
          questionId: currentQuestion.id,
          selectedOption: key,
          answeredAt: Date.now(),
        },
      }));
    },
    [currentQuestion.id]
  );

  const toggleFlag = useCallback(() => {
    setAnswers((prev) => {
      const existing = prev[currentQuestion.id];
      return {
        ...prev,
        [currentQuestion.id]: {
          ...existing,
          questionId: currentQuestion.id,
          isFlagged: !existing?.isFlagged,
        },
      };
    });
  }, [currentQuestion.id]);

  const clearAnswer = useCallback(() => {
    setAnswers((prev) => {
      const existing = prev[currentQuestion.id];
      if (!existing) return prev;
      return {
        ...prev,
        [currentQuestion.id]: {
          ...existing,
          selectedOption: undefined,
        },
      };
    });
  }, [currentQuestion.id]);

  // Keyboard shortcuts: A/B/C/D, ArrowLeft, ArrowRight, R
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (isPaletteOpen || isSubmitOpen) return;
      if (
        e.target instanceof HTMLInputElement ||
        e.target instanceof HTMLTextAreaElement ||
        e.target instanceof HTMLSelectElement
      ) {
        return;
      }
      const key = e.key.toUpperCase();
      const validKeys = currentQuestion.options.map((o) => o.key);
      if (validKeys.includes(key as OptionKey)) {
        selectOption(key as OptionKey);
      } else if (e.key === 'ArrowRight') {
        setCurrentIndex((i) => Math.min(tryoutPackage.questions.length - 1, i + 1));
      } else if (e.key === 'ArrowLeft') {
        setCurrentIndex((i) => Math.max(0, i - 1));
      } else if (key === 'R') {
        toggleFlag();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [
    isPaletteOpen,
    isSubmitOpen,
    currentQuestion.options,
    selectOption,
    toggleFlag,
    tryoutPackage.questions.length,
  ]);

  const summaryCounts = useMemo(() => {
    let answered = 0;
    let flagged = 0;
    for (const q of tryoutPackage.questions) {
      const a = answers[q.id];
      if (a?.selectedOption) answered += 1;
      if (a?.isFlagged) flagged += 1;
    }
    return {
      answered,
      flagged,
      unanswered: tryoutPackage.questions.length - answered,
    };
  }, [answers, tryoutPackage.questions]);

  const isCriticalTime = remainingSeconds < 600; // < 10 minutes
  const isLastQuestion = currentIndex === tryoutPackage.questions.length - 1;

  return (
    <div className="h-screen max-h-screen flex flex-col bg-slate-900 overflow-hidden">
      {/* Top Exam Header */}
      <header className="h-14 bg-slate-900 border-b border-slate-800 px-3 sm:px-6 flex items-center justify-between gap-2 shrink-0">
        <div className="flex items-center gap-2 sm:gap-3 min-w-0">
          <button
            onClick={() => setIsPaletteOpen(true)}
            className="inline-flex items-center gap-2 px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-white text-xs sm:text-sm font-bold transition-colors cursor-pointer"
          >
            <LayoutGrid className="w-4 h-4 text-sky-400" />
            <span>
              Soal {currentIndex + 1} / {tryoutPackage.questions.length}
            </span>
            <ChevronDown className="w-4 h-4 text-slate-400" />
          </button>

          {isDrilling && (
            <span className="hidden md:inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-orange-500/20 border border-orange-500/40 text-orange-300 text-xs font-bold">
              <Flame className="w-3.5 h-3.5" />
              Mode Drilling
            </span>
          )}
        </div>

        <div className="flex items-center gap-2 sm:gap-3">
          {/* Countdown Timer */}
          <div
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border font-mono text-xs sm:text-sm font-bold ${
              isCriticalTime
                ? 'bg-rose-950 text-rose-300 border-rose-600 animate-pulse'
                : isDrilling
                ? 'bg-slate-800 text-orange-400 border-slate-700'
                : 'bg-slate-800 text-emerald-400 border-slate-700'
            }`}
          >
            <Clock className="w-4 h-4" />
            <span>{formatDuration(remainingSeconds)}</span>
          </div>

          <button
            onClick={() => setIsSubmitOpen(true)}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-white text-xs sm:text-sm font-bold shadow-xs transition-colors cursor-pointer ${
              isDrilling
                ? 'bg-orange-600 hover:bg-orange-700'
                : 'bg-emerald-600 hover:bg-emerald-700'
            }`}
          >
            <CheckCircle2 className="w-4 h-4" />
            <span>Selesai</span>
          </button>

          <button
            onClick={onExit}
            title="Keluar sementara (progres tersimpan otomatis)"
            className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-300 hover:text-white transition-colors cursor-pointer"
          >
            <LogOut className="w-4 h-4" />
          </button>
        </div>
      </header>

      {/* Main Question Workspace */}
      <main className="flex-1 overflow-hidden p-2.5 sm:p-5 flex justify-center bg-slate-900">
        <div className="w-full max-w-4xl bg-white rounded-xl sm:rounded-2xl shadow-xl flex flex-col overflow-hidden border border-slate-200/80">
          {/* Meta Strip */}
          <div className="px-4 sm:px-6 py-3 bg-slate-50/90 border-b border-slate-200 flex flex-wrap items-center justify-between gap-2 shrink-0">
            <div className="flex flex-wrap items-center gap-2">
              <span
                className={`px-3 py-1 rounded-lg text-white text-xs font-extrabold tracking-wide ${
                  isDrilling ? 'bg-orange-600' : 'bg-emerald-700'
                }`}
              >
                No. {currentIndex + 1}
              </span>
              <span className="text-xs sm:text-sm font-bold text-slate-800">
                {currentQuestion.categoryName}
              </span>
              {currentQuestion.originalPackageTitle && (
                <span className="px-2 py-0.5 rounded-md bg-orange-100 text-orange-800 border border-orange-200 text-[11px] font-semibold">
                  Asal: {currentQuestion.originalPackageTitle.split(':')[0]} (Soal #
                  {currentQuestion.originalQuestionId})
                </span>
              )}
              <span className="px-2.5 py-0.5 rounded-md bg-sky-50 text-sky-800 border border-sky-200 text-[11px] font-semibold">
                Bobot: {pointsPerQuestion} Poin
              </span>
              {currentAnswer?.isFlagged && (
                <span className="px-2.5 py-0.5 rounded-md bg-amber-100 text-amber-900 border border-amber-300 text-[11px] font-bold">
                  Ragu-ragu
                </span>
              )}
            </div>
            <span className="hidden sm:inline text-[11px] font-medium text-slate-400">
              Pintasan: A–{currentQuestion.options[currentQuestion.options.length - 1]?.key || 'D'} • R (Ragu) • ← / →
            </span>
          </div>

          {/* Scrollable Question Body */}
          <div className="flex-1 overflow-y-auto px-4 sm:px-7 py-5 sm:py-6 space-y-5">
            <div className="text-[15px] sm:text-base md:text-[17px] font-semibold text-slate-900 leading-relaxed whitespace-pre-line">
              {currentQuestion.question}
            </div>

            {/* Answer Options */}
            <div className="space-y-2.5">
              {currentQuestion.options.map((opt) => {
                const isSelected = currentAnswer?.selectedOption === opt.key;
                const selectedClass = isDrilling
                  ? 'bg-orange-50/90 border-orange-500 ring-2 ring-orange-400/30 text-slate-900'
                  : 'bg-emerald-50/90 border-emerald-600 ring-2 ring-emerald-500/30 text-slate-900';

                const badgeSelectedClass = isDrilling
                  ? 'bg-orange-600 text-white border-orange-600'
                  : 'bg-emerald-600 text-white border-emerald-600';

                return (
                  <button
                    key={opt.key}
                    onClick={() => selectOption(opt.key)}
                    className={`w-full text-left p-3.5 sm:p-4 rounded-xl border transition-all flex items-start gap-3.5 cursor-pointer ${
                      isSelected
                        ? selectedClass
                        : 'bg-white border-slate-200 hover:border-slate-300 hover:bg-slate-50 text-slate-800'
                    }`}
                  >
                    <span
                      className={`w-7 h-7 sm:w-8 sm:h-8 rounded-lg border flex items-center justify-center font-extrabold text-xs sm:text-sm shrink-0 transition-colors ${
                        isSelected
                          ? badgeSelectedClass
                          : 'bg-slate-100 text-slate-700 border-slate-200'
                      }`}
                    >
                      {opt.key}
                    </span>
                    <span className="text-sm sm:text-[15px] font-medium leading-relaxed pt-0.5">
                      {opt.text}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Bottom Action Bar */}
          <div className="px-4 sm:px-6 py-3.5 bg-slate-50 border-t border-slate-200 flex items-center justify-between gap-2 shrink-0">
            <button
              onClick={() => setCurrentIndex((i) => Math.max(0, i - 1))}
              disabled={currentIndex === 0}
              className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white text-slate-700 text-xs sm:text-sm font-bold hover:bg-slate-100 disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
              <span className="hidden sm:inline">Sebelumnya</span>
            </button>

            <div className="flex items-center gap-2">
              <button
                onClick={toggleFlag}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl border text-xs sm:text-sm font-bold transition-colors cursor-pointer ${
                  currentAnswer?.isFlagged
                    ? 'bg-amber-500 text-white border-amber-600 hover:bg-amber-600'
                    : 'bg-white text-amber-700 border-amber-300 hover:bg-amber-50'
                }`}
              >
                <Bookmark className="w-4 h-4" />
                <span>{currentAnswer?.isFlagged ? 'Ragu-ragu' : 'Tandai Ragu'}</span>
              </button>

              {currentAnswer?.selectedOption && (
                <button
                  onClick={clearAnswer}
                  className="inline-flex items-center gap-1 px-3 py-2.5 rounded-xl border border-slate-300 bg-white text-slate-600 hover:text-rose-600 hover:border-rose-300 text-xs sm:text-sm font-semibold transition-colors cursor-pointer"
                  title="Hapus pilihan jawaban"
                >
                  <Trash2 className="w-4 h-4" />
                  <span className="hidden sm:inline">Hapus</span>
                </button>
              )}
            </div>

            {isLastQuestion ? (
              <button
                onClick={() => setIsSubmitOpen(true)}
                className={`inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-white text-xs sm:text-sm font-bold shadow-xs transition-colors cursor-pointer ${
                  isDrilling
                    ? 'bg-orange-600 hover:bg-orange-700'
                    : 'bg-emerald-600 hover:bg-emerald-700'
                }`}
              >
                <span>Kumpulkan</span>
                <CheckCircle2 className="w-4 h-4" />
              </button>
            ) : (
              <button
                onClick={() =>
                  setCurrentIndex((i) => Math.min(tryoutPackage.questions.length - 1, i + 1))
                }
                className={`inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-white text-xs sm:text-sm font-bold shadow-xs transition-colors cursor-pointer ${
                  isDrilling
                    ? 'bg-orange-600 hover:bg-orange-700'
                    : 'bg-emerald-600 hover:bg-emerald-700'
                }`}
              >
                <span className="hidden sm:inline">Berikutnya</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      </main>

      <QuestionPaletteModal
        isOpen={isPaletteOpen}
        onClose={() => setIsPaletteOpen(false)}
        questions={tryoutPackage.questions}
        answers={answers}
        currentIndex={currentIndex}
        onSelectIndex={setCurrentIndex}
        isDrilling={isDrilling}
      />

      <SubmitConfirmModal
        isOpen={isSubmitOpen}
        onClose={() => setIsSubmitOpen(false)}
        onConfirm={handleFinalSubmit}
        answeredCount={summaryCounts.answered}
        flaggedCount={summaryCounts.flagged}
        unansweredCount={summaryCounts.unanswered}
        remainingSeconds={remainingSeconds}
        isDrilling={isDrilling}
      />
    </div>
  );
};
