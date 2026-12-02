export type OptionKey = 'A' | 'B' | 'C' | 'D';

export type CategoryId =
  | 'twk'
  | 'tka_verbal'
  | 'tka_numerik'
  | 'regulasi_keuangan'
  | 'pemberdayaan_bumdes'
  | 'tupoksi_etika';

export interface QuestionOption {
  key: OptionKey;
  text: string;
}

export interface Question {
  id: number;
  category: CategoryId;
  categoryName: string;
  subtopic: string;
  question: string;
  options: QuestionOption[];
  correctAnswer: OptionKey;
  explanation: string;
  originalPackageId?: string;
  originalQuestionId?: number;
  originalPackageTitle?: string;
}

export interface TryoutPackage {
  id: string;
  shortCode: string;
  title: string;
  badge: string;
  description: string;
  durationMinutes: number;
  questions: Question[];
  isDrilling?: boolean;
  theme?: 'standard' | 'drilling';
  drillingRound?: number;
}

export interface UserAnswer {
  questionId: number;
  selectedOption?: OptionKey;
  isFlagged?: boolean;
  answeredAt?: number;
}

export interface CategoryScore {
  categoryId: CategoryId;
  categoryName: string;
  totalQuestions: number;
  correctCount: number;
  wrongCount: number;
  unansweredCount: number;
  accuracy: number;
  passingGradePercent: number;
  isPassed: boolean;
  weakestSubtopic?: {
    name: string;
    wrongCount: number;
  };
}

export interface ExamResult {
  id: string;
  packageId: string;
  packageTitle: string;
  shortCode: string;
  date: string;
  totalQuestions: number;
  correctAnswers: number;
  wrongAnswers: number;
  unanswered: number;
  scorePercentage: number;
  scaledScore: number;
  pointsPerQuestion: number;
  passingGrade: number;
  isPassed: boolean;
  isDrilling?: boolean;
  drillingRound?: number;
  timeSpentSeconds: number;
  categoryScores: CategoryScore[];
  answers: Record<number, UserAnswer>;
}

export interface ActiveExamSession {
  packageId: string;
  packageTitle: string;
  isDrilling: boolean;
  drillingRound?: number;
  drillingQuestions?: Question[];
  startedAt: number;
  remainingSeconds: number;
  currentIndex: number;
  answers: Record<number, UserAnswer>;
}

export interface RegulationItem {
  id: string;
  category: CategoryId;
  title: string;
  regulationNumber: string;
  summary: string;
  keyPoints: string[];
  examTips: string;
}
