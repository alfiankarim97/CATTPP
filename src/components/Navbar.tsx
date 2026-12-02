import React, { useEffect, useState } from 'react';
import {
  ShieldCheck,
  Wifi,
  WifiOff,
  LayoutDashboard,
  BarChart3,
  BookOpenCheck,
} from 'lucide-react';

export type TopView = 'home' | 'analytics' | 'guide' | 'exam' | 'result' | 'review';

interface NavbarProps {
  currentView: TopView;
  onNavigate: (view: 'home' | 'analytics' | 'guide') => void;
}

export const Navbar: React.FC<NavbarProps> = ({ currentView, onNavigate }) => {
  const [isOnline, setIsOnline] = useState<boolean>(
    typeof navigator !== 'undefined' ? navigator.onLine : true
  );

  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);
    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);
    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  if (currentView === 'exam') return null;

  return (
    <header className="sticky top-0 z-40 h-16 bg-slate-900 text-white border-b border-slate-800 shadow-xs">
      <div className="max-w-7xl mx-auto h-full px-4 sm:px-6 flex items-center justify-between gap-3">
        <button
          onClick={() => onNavigate('home')}
          className="flex items-center gap-3 text-left group focus:outline-none"
        >
          <div className="w-10 h-10 rounded-xl bg-sky-600 border border-sky-400/40 flex items-center justify-center shadow-xs group-hover:bg-sky-500 transition-colors">
            <ShieldCheck className="w-5 h-5 text-white" />
          </div>
          <div className="leading-tight">
            <div className="font-extrabold text-sm sm:text-base tracking-tight text-white">
              CAT TPP 2026/2027
            </div>
            <div className="flex items-center gap-1.5 text-[11px] font-medium text-slate-400">
              {isOnline ? (
                <>
                  <Wifi className="w-3 h-3 text-sky-400" />
                  <span>Online • Simulasi Pendamping Desa</span>
                </>
              ) : (
                <>
                  <WifiOff className="w-3 h-3 text-amber-400 animate-pulse" />
                  <span className="text-amber-300">Offline • Mode Lokal</span>
                </>
              )}
            </div>
          </div>
        </button>

        <nav className="flex items-center gap-1 sm:gap-2 shrink-0">
          <button
            onClick={() => onNavigate('home')}
            className={`min-h-[38px] inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
              currentView === 'home' || currentView === 'result' || currentView === 'review'
                ? 'bg-sky-600 text-white shadow-xs'
                : 'text-slate-300 hover:bg-slate-800 hover:text-white'
            }`}
          >
            <LayoutDashboard className="w-4 h-4 shrink-0" />
            <span className="hidden xs:inline sm:inline">Home</span>
          </button>

          <button
            onClick={() => onNavigate('analytics')}
            className={`min-h-[38px] inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
              currentView === 'analytics'
                ? 'bg-sky-600 text-white shadow-xs'
                : 'text-slate-300 hover:bg-slate-800 hover:text-white'
            }`}
          >
            <BarChart3 className="w-4 h-4 shrink-0" />
            <span className="hidden sm:inline">Analisis</span>
          </button>

          <button
            onClick={() => onNavigate('guide')}
            className={`min-h-[38px] inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
              currentView === 'guide'
                ? 'bg-sky-600 text-white shadow-xs'
                : 'text-slate-300 hover:bg-slate-800 hover:text-white'
            }`}
          >
            <BookOpenCheck className="w-4 h-4 shrink-0" />
            <span className="hidden sm:inline">Panduan</span>
          </button>
        </nav>
      </div>
    </header>
  );
};
