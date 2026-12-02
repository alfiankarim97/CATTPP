import {
  CategoryId,
  CategoryScore,
  ExamResult,
  TryoutPackage,
  UserAnswer,
} from '../types/cat';
import { CATEGORIES, PASSING_GRADE_TOTAL } from '../data/categories';

export function calculateExamResult(
  pkg: TryoutPackage,
  answers: Record<number, UserAnswer>,
  timeSpentSeconds: number
): ExamResult {
  const totalQuestions = pkg.questions.length;
  const pointsPerQuestion =
    totalQuestions > 0 ? Number((100 / totalQuestions).toFixed(2)) : 0;

  let correctAnswers = 0;
  let wrongAnswers = 0;
  let unanswered = 0;

  const catBuckets: Record<
    CategoryId,
    {
      total: number;
      correct: number;
      wrong: number;
      unanswered: number;
      subtopicWrongs: Record<string, number>;
    }
  > = {
    twk: { total: 0, correct: 0, wrong: 0, unanswered: 0, subtopicWrongs: {} },
    tka_verbal: { total: 0, correct: 0, wrong: 0, unanswered: 0, subtopicWrongs: {} },
    tka_numerik: { total: 0, correct: 0, wrong: 0, unanswered: 0, subtopicWrongs: {} },
    regulasi_keuangan: { total: 0, correct: 0, wrong: 0, unanswered: 0, subtopicWrongs: {} },
    pemberdayaan_bumdes: { total: 0, correct: 0, wrong: 0, unanswered: 0, subtopicWrongs: {} },
    tupoksi_etika: { total: 0, correct: 0, wrong: 0, unanswered: 0, subtopicWrongs: {} },
  };

  for (const q of pkg.questions) {
    const bucket = catBuckets[q.category];
    bucket.total += 1;

    const userAns = answers[q.id];
    if (!userAns || !userAns.selectedOption) {
      unanswered += 1;
      bucket.unanswered += 1;
      bucket.subtopicWrongs[q.subtopic] = (bucket.subtopicWrongs[q.subtopic] || 0) + 1;
    } else if (userAns.selectedOption === q.correctAnswer) {
      correctAnswers += 1;
      bucket.correct += 1;
    } else {
      wrongAnswers += 1;
      bucket.wrong += 1;
      bucket.subtopicWrongs[q.subtopic] = (bucket.subtopicWrongs[q.subtopic] || 0) + 1;
    }
  }

  const scorePercentage =
    totalQuestions > 0 ? Number(((correctAnswers / totalQuestions) * 100).toFixed(1)) : 0;
  const scaledScore = scorePercentage;

  const categoryScores: CategoryScore[] = CATEGORIES.filter(
    (cat) => catBuckets[cat.id].total > 0
  ).map((cat) => {
    const b = catBuckets[cat.id];
    const accuracy = b.total > 0 ? Number(((b.correct / b.total) * 100).toFixed(1)) : 0;

    let weakestSubtopic: { name: string; wrongCount: number } | undefined;
    const entries = Object.entries(b.subtopicWrongs).sort((a, bEntry) => bEntry[1] - a[1]);
    if (entries.length > 0 && entries[0][1] > 0) {
      weakestSubtopic = { name: entries[0][0], wrongCount: entries[0][1] };
    }

    return {
      categoryId: cat.id,
      categoryName: cat.name,
      totalQuestions: b.total,
      correctCount: b.correct,
      wrongCount: b.wrong,
      unansweredCount: b.unanswered,
      accuracy,
      passingGradePercent: cat.passingGradePercent,
      isPassed: accuracy >= cat.passingGradePercent,
      weakestSubtopic,
    };
  });

  const isPassed = pkg.isDrilling
    ? wrongAnswers === 0 && unanswered === 0
    : scaledScore >= PASSING_GRADE_TOTAL;

  return {
    id: `res-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    packageId: pkg.id,
    packageTitle: pkg.title,
    shortCode: pkg.shortCode,
    date: new Date().toISOString(),
    totalQuestions,
    correctAnswers,
    wrongAnswers,
    unanswered,
    scorePercentage,
    scaledScore,
    pointsPerQuestion,
    passingGrade: PASSING_GRADE_TOTAL,
    isPassed,
    isDrilling: pkg.isDrilling,
    drillingRound: pkg.drillingRound,
    timeSpentSeconds,
    categoryScores,
    answers,
  };
}

export function formatDuration(seconds: number): string {
  const s = Math.max(0, Math.floor(seconds));
  const hrs = Math.floor(s / 3600);
  const mins = Math.floor((s % 3600) / 60);
  const secs = s % 60;
  return [hrs, mins, secs].map((v) => String(v).padStart(2, '0')).join(':');
}

export function formatDurationReadable(seconds: number): string {
  const s = Math.max(0, Math.floor(seconds));
  const mins = Math.floor(s / 60);
  const secs = s % 60;
  if (mins === 0) return `${secs} dtk`;
  return `${mins} mnt ${secs} dtk`;
}
