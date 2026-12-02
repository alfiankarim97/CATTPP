import React, { useMemo, useState } from 'react';
import { Navbar, TopView } from './components/Navbar';
import { HomeDashboard, DashboardSubpage } from './components/HomeDashboard';
import { ExamInterface } from './components/ExamInterface';
import { ResultView } from './components/ResultView';
import { ReviewAnswersView } from './components/ReviewAnswersView';
import { RealtimeAnalyticsView } from './components/RealtimeAnalyticsView';
import { GuideView } from './components/GuideView';
import { TRYOUT_PACKAGES, getPackageById } from './data/packages';
import {
  ActiveExamSession,
  ExamResult,
  Question,
  TryoutPackage,
  UserAnswer,
} from './types/cat';
import { calculateExamResult } from './utils/scoring';
import {
  clearActiveSession,
  deleteExamResult,
  deletePackageHistory,
  getActiveSession,
  getExamHistory,
  saveExamResult,
} from './utils/storage';
import {
  buildDrillingOverview,
  createDrillingPackage,
  DrillingState,
  getDrillingState,
  makeQuestionKey,
  resetDrillingState,
  saveDrillingState,
} from './utils/drilling';

export function App() {
  const [view, setView] = useState<TopView>('home');
  const [dashboardSubpage, setDashboardSubpage] = useState<DashboardSubpage>('home');

  const [history, setHistory] = useState<ExamResult[]>(() => getExamHistory());
  const [activeSession, setActiveSession] = useState<ActiveExamSession | null>(() =>
    getActiveSession()
  );
  const [drillingState, setDrillingState] = useState<DrillingState>(() =>
    getDrillingState()
  );

  const [activePackage, setActivePackage] = useState<TryoutPackage | null>(null);
  const [activeResult, setActiveResult] = useState<ExamResult | null>(null);
  const [reviewQuestions, setReviewQuestions] = useState<Question[]>([]);

  const regularHistory = useMemo(
    () => history.filter((h) => !h.isDrilling),
    [history]
  );

  const handleNavigate = (target: 'home' | 'analytics' | 'guide') => {
    if (target === 'home') {
      setDashboardSubpage('home');
    }
    setView(target);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleStartPackage = (pkg: TryoutPackage) => {
    clearActiveSession();
    setActiveSession(null);
    setActivePackage(pkg);
    setView('exam');
  };

  const handleResumeSession = () => {
    if (!activeSession) return;
    if (activeSession.isDrilling && activeSession.drillingQuestions) {
      const drillPkg = createDrillingPackage(
        activeSession.drillingQuestions,
        activeSession.drillingRound || drillingState.round
      );
      setActivePackage(drillPkg);
      setView('exam');
      return;
    }
    const pkg = getPackageById(activeSession.packageId);
    if (pkg) {
      setActivePackage(pkg);
      setView('exam');
    }
  };

  const handleDiscardSession = () => {
    clearActiveSession();
    setActiveSession(null);
  };

  const handleStartDrilling = () => {
    const overview = buildDrillingOverview(
      TRYOUT_PACKAGES,
      regularHistory,
      drillingState
    );
    if (overview.allRemainingQuestions.length === 0) return;

    const drillPkg = createDrillingPackage(
      overview.allRemainingQuestions,
      drillingState.round
    );
    clearActiveSession();
    setActiveSession(null);
    setActivePackage(drillPkg);
    setView('exam');
  };

  const handleResetDrilling = () => {
    const fresh = resetDrillingState();
    setDrillingState(fresh);
  };

  const handleFinishExam = (
    answers: Record<number, UserAnswer>,
    timeSpentSeconds: number
  ) => {
    if (!activePackage) return;

    const result = calculateExamResult(activePackage, answers, timeSpentSeconds);
    clearActiveSession();
    setActiveSession(null);

    if (activePackage.isDrilling) {
      // Mark correctly answered drilling questions as mastered in current round
      const newlyMastered = new Set(drillingState.masteredKeys);
      for (const q of activePackage.questions) {
        if (
          answers[q.id]?.selectedOption === q.correctAnswer &&
          q.originalPackageId &&
          q.originalQuestionId
        ) {
          newlyMastered.add(makeQuestionKey(q.originalPackageId, q.originalQuestionId));
        }
      }
      const nextState: DrillingState = {
        round:
          result.wrongAnswers + result.unanswered === 0
            ? drillingState.round + 1
            : drillingState.round,
        masteredKeys: Array.from(newlyMastered),
      };
      saveDrillingState(nextState);
      setDrillingState(nextState);
    } else {
      const updatedHistory = saveExamResult(result);
      setHistory(updatedHistory);
    }

    setActiveResult(result);
    setReviewQuestions(activePackage.questions);
    setView('result');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleExitExam = () => {
    setActiveSession(getActiveSession());
    setView('home');
  };

  const handleReviewResult = (res: ExamResult) => {
    setActiveResult(res);
    if (res.isDrilling && activePackage?.isDrilling) {
      setReviewQuestions(activePackage.questions);
    } else {
      const pkg = getPackageById(res.packageId);
      setReviewQuestions(pkg ? pkg.questions : []);
    }
    setView('review');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDeleteResult = (resultId: string) => {
    const updated = deleteExamResult(resultId);
    setHistory(updated);
  };

  const handleDeletePackageHistory = (packageId: string) => {
    const updated = deletePackageHistory(packageId);
    setHistory(updated);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <Navbar currentView={view} onNavigate={handleNavigate} />

      {view === 'home' && (
        <HomeDashboard
          key={dashboardSubpage}
          packages={TRYOUT_PACKAGES}
          history={history}
          activeSession={activeSession}
          drillingState={drillingState}
          initialSubpage={dashboardSubpage}
          onStartPackage={handleStartPackage}
          onResumeSession={handleResumeSession}
          onDiscardSession={handleDiscardSession}
          onStartDrilling={handleStartDrilling}
          onResetDrilling={handleResetDrilling}
          onReviewResult={handleReviewResult}
          onDeleteResult={handleDeleteResult}
          onDeletePackageHistory={handleDeletePackageHistory}
        />
      )}

      {view === 'exam' && activePackage && (
        <ExamInterface
          tryoutPackage={activePackage}
          initialSession={activeSession}
          onFinish={handleFinishExam}
          onExit={handleExitExam}
        />
      )}

      {view === 'result' && activeResult && (
        <ResultView
          result={activeResult}
          onGoHome={() => {
            setDashboardSubpage('home');
            setView('home');
          }}
          onRetry={() => {
            if (activePackage) handleStartPackage(activePackage);
          }}
          onReview={() => setView('review')}
          onViewAnalytics={() => setView('analytics')}
          onStartDrilling={() => {
            setDashboardSubpage('drilling');
            setView('home');
          }}
        />
      )}

      {view === 'review' && activeResult && (
        <ReviewAnswersView
          result={activeResult}
          questions={reviewQuestions}
          onBack={() => {
            if (activePackage) {
              setView('result');
            } else {
              setView('home');
            }
          }}
        />
      )}

      {view === 'analytics' && (
        <RealtimeAnalyticsView
          history={history}
          onReviewResult={handleReviewResult}
          onDeleteResult={handleDeleteResult}
        />
      )}

      {view === 'guide' && (
        <GuideView
          onStartSimulation={() => {
            setDashboardSubpage('packages');
            setView('home');
          }}
        />
      )}
    </div>
  );
}

export default App;
