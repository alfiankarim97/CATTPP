import { ExamResult, Question, TryoutPackage } from '../types/cat';

const DRILLING_STATE_KEY = 'cat_tpp_2026_drilling_state';

export interface DrillingState {
  round: number;
  masteredKeys: string[]; // `${packageId}::${questionId}`
}

export function getDrillingState(): DrillingState {
  try {
    const raw = localStorage.getItem(DRILLING_STATE_KEY);
    if (!raw) return { round: 1, masteredKeys: [] };
    const parsed = JSON.parse(raw);
    return {
      round: typeof parsed.round === 'number' ? parsed.round : 1,
      masteredKeys: Array.isArray(parsed.masteredKeys) ? parsed.masteredKeys : [],
    };
  } catch {
    return { round: 1, masteredKeys: [] };
  }
}

export function saveDrillingState(state: DrillingState): void {
  localStorage.setItem(DRILLING_STATE_KEY, JSON.stringify(state));
}

export function resetDrillingState(): DrillingState {
  const fresh: DrillingState = { round: 1, masteredKeys: [] };
  saveDrillingState(fresh);
  return fresh;
}

export function makeQuestionKey(packageId: string, questionId: number): string {
  return `${packageId}::${questionId}`;
}

export interface PackageDrillingSummary {
  packageId: string;
  shortCode: string;
  title: string;
  hasAttempt: boolean;
  latestWrongCount: number;
  remainingWrongCount: number;
  latestWrongQuestions: Question[];
}

/**
 * Extracts wrong/unanswered questions ONLY from the latest attempt per package,
 * excluding ones already mastered in the current drilling round.
 */
export function buildDrillingOverview(
  packages: TryoutPackage[],
  history: ExamResult[],
  drillingState: DrillingState
): {
  perPackage: PackageDrillingSummary[];
  allRemainingQuestions: Question[];
  totalLatestWrong: number;
} {
  const masteredSet = new Set(drillingState.masteredKeys);
  const perPackage: PackageDrillingSummary[] = [];
  const allRemainingQuestions: Question[] = [];
  let totalLatestWrong = 0;

  let seqId = 1;

  for (const pkg of packages) {
    // history is newest-first
    const latest = history.find((h) => !h.isDrilling && h.packageId === pkg.id);
    if (!latest) {
      perPackage.push({
        packageId: pkg.id,
        shortCode: pkg.shortCode,
        title: pkg.title,
        hasAttempt: false,
        latestWrongCount: 0,
        remainingWrongCount: 0,
        latestWrongQuestions: [],
      });
      continue;
    }

    const wrongQuestions: Question[] = [];
    let remaining = 0;

    for (const q of pkg.questions) {
      const ans = latest.answers[q.id];
      const isCorrect = ans && ans.selectedOption === q.correctAnswer;
      if (!isCorrect) {
        totalLatestWrong += 1;
        wrongQuestions.push(q);
        const key = makeQuestionKey(pkg.id, q.id);
        if (!masteredSet.has(key)) {
          remaining += 1;
          allRemainingQuestions.push({
            ...q,
            id: seqId++,
            originalPackageId: pkg.id,
            originalQuestionId: q.id,
            originalPackageTitle: pkg.title,
          });
        }
      }
    }

    perPackage.push({
      packageId: pkg.id,
      shortCode: pkg.shortCode,
      title: pkg.title,
      hasAttempt: true,
      latestWrongCount: wrongQuestions.length,
      remainingWrongCount: remaining,
      latestWrongQuestions: wrongQuestions,
    });
  }

  return { perPackage, allRemainingQuestions, totalLatestWrong };
}

export function createDrillingPackage(
  questions: Question[],
  round: number
): TryoutPackage {
  const durationMinutes = Math.max(10, Math.ceil(questions.length * 1.2));
  return {
    id: `drilling-r${round}`,
    shortCode: `DRL${round}`,
    title: `Mode Drilling Soal Salah (Ronde ${round})`,
    badge: 'Drilling Khusus',
    description:
      'Kumpulan soal yang masih salah atau kosong dari pengerjaan terakhir setiap paket.',
    durationMinutes,
    questions,
    isDrilling: true,
    theme: 'drilling',
    drillingRound: round,
  };
}
