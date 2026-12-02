import { ActiveExamSession, ExamResult } from '../types/cat';

const HISTORY_KEY = 'cat_tpp_2026_history';
const ACTIVE_SESSION_KEY = 'cat_tpp_2026_active_session';

export function getExamHistory(): ExamResult[] {
  try {
    const raw = localStorage.getItem(HISTORY_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveExamResult(result: ExamResult): ExamResult[] {
  // Drilling sessions do NOT pollute main history
  if (result.isDrilling) {
    return getExamHistory();
  }
  const history = getExamHistory();
  const updated = [result, ...history];
  localStorage.setItem(HISTORY_KEY, JSON.stringify(updated));
  return updated;
}

export function deleteExamResult(resultId: string): ExamResult[] {
  const history = getExamHistory().filter((item) => item.id !== resultId);
  localStorage.setItem(HISTORY_KEY, JSON.stringify(history));
  return history;
}

export function deletePackageHistory(packageId: string): ExamResult[] {
  const history = getExamHistory().filter((item) => item.packageId !== packageId);
  localStorage.setItem(HISTORY_KEY, JSON.stringify(history));
  return history;
}

export function getActiveSession(): ActiveExamSession | null {
  try {
    const raw = localStorage.getItem(ACTIVE_SESSION_KEY);
    if (!raw) return null;
    return JSON.parse(raw) as ActiveExamSession;
  } catch {
    return null;
  }
}

export function saveActiveSession(session: ActiveExamSession): void {
  try {
    localStorage.setItem(ACTIVE_SESSION_KEY, JSON.stringify(session));
  } catch {
    // ignore storage quota issues
  }
}

export function clearActiveSession(): void {
  localStorage.removeItem(ACTIVE_SESSION_KEY);
}
