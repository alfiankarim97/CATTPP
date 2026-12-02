import React, { useCallback, useEffect, useMemo, useState } from 'react';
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

interface AppHistoryState {
  catApp: true;
  view: TopView;
  subpage: DashboardSubpage;
}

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

  // Push browser history state so mobile hardware/gesture Back button returns to previous view
  const pushNavState = useCallback(
    (nextView: TopView, nextSubpage: DashboardSubpage = 'home', replace = false) => {
      const state: AppHistoryState = {
        catApp: true,
        view: nextView,
        subpage: nextSubpage,
      };
      if (replace) {
        window.history.replaceState(state, '');
      } else {
        window.history.pushState(state, '');
      }
    },
    []
  );

  useEffect(() => {
    // Initialize root history entry on mount
    if (!window.history.state?.catApp) {
      pushNavState('home', 'home', true);
    }

    const handlePopState = (event: PopStateEvent) => {
      const st = event.state as Partial<AppHistoryState> | null;
      // Ignore modal-close popstate handled inside ExamInterface
      if (st && (st as { modal?: boolean }).modal) {
        return;
      }
      if (st?.catApp && st.view) {
        if (st.view !== 'exam') {
          setActiveSession(getActiveSession());
        }
        setView(st.view);
        setDashboardSubpage(st.subpage || 'home');
      } else {
        // Fallback: return cleanly to main dashboard instead of exiting app unexpectedly
        setActiveSession(getActiveSession());
        setView('home');
        setDashboardSubpage('home');
      }
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, [pushNavState]);

  const handleNavigate = (target: 'home' | 'analytics' | 'guide') => {
    if (target === 'home') {
      if (view !== 'home' || dashboardSubpage !== 'home') {
        pushNavState('home', 'home');
      }
      setDashboardSubpage('home');
    } else if (view !== target) {
      pushNavState(target, 'home');
    }
    setView(target);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleChangeSubpage = (nextSub: DashboardSubpage) => {
    if (nextSub === 'home' && dashboardSubpage !== 'home') {
      // If user clicked the in-app Back arrow, pop history if possible so stack stays clean
      if (window.history.state?.subpage === dashboardSubpage) {
        window.history.back();
        return;
      }
    }
    if (nextSub !== dashboardSubpage) {
      pushNavState('home', nextSub);
    }
    setDashboardSubpage(nextSub);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleStartPackage = (pkg: TryoutPackage) => {
    clearActiveSession();
    setActiveSession(null);
    setActivePackage(pkg);
    pushNavState('exam', dashboardSubpage);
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
      pushNavState('exam', dashboardSubpage);
      setView('exam');
      return;
    }
    const pkg = getPackageById(activeSession.packageId);
    if (pkg) {
      setActivePackage(pkg);
      pushNavState('exam', dashboardSubpage);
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
    pushNavState('exam', 'drilling');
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
    // Replace exam state with result so hardware Back from result goes to Dashboard, not back into finished exam
    pushNavState('result', 'home', true);
    setView('result');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleExitExam = () => {
    setActiveSession(getActiveSession());
    if (window.history.state?.view === 'exam') {
      window.history.back();
    } else {
      setView('home');
    }
  };

  const handleReviewResult = (res: ExamResult) => {
    setActiveResult(res);
    if (res.isDrilling && activePackage?.isDrilling) {
      setReviewQuestions(activePackage.questions);
    } else {
      const pkg = getPackageById(res.packageId);
      setReviewQuestions(pkg ? pkg.questions : []);
    }
    pushNavState('review', dashboardSubpage);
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
    <div className="min-h-screen bg-slate-50 text-slate-900 overflow-x-hidden">
      <Navbar currentView={view} onNavigate={handleNavigate} />

      {view === 'home' && (
        <HomeDashboard
          packages={TRYOUT_PACKAGES}
          history={history}
          activeSession={activeSession}
          drillingState={drillingState}
          subpage={dashboardSubpage}
          onChangeSubpage={handleChangeSubpage}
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
            pushNavState('home', 'home');
            setDashboardSubpage('home');
            setView('home');
          }}
          onRetry={() => {
            if (activePackage) handleStartPackage(activePackage);
          }}
          onReview={() => {
            pushNavState('review', 'home');
            setView('review');
          }}
          onViewAnalytics={() => {
            pushNavState('analytics', 'home');
            setView('analytics');
          }}
          onStartDrilling={() => {
            pushNavState('home', 'drilling');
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
            if (window.history.state?.view === 'review') {
              window.history.back();
            } else if (activePackage) {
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
            pushNavState('home', 'packages');
            setDashboardSubpage('packages');
            setView('home');
          }}
        />
      )}
    </div>
  );
}

export default App;
