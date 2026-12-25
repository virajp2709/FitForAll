import React from 'react';
import {
  Home,
  Dumbbell,
  BookOpen,
  CalendarRange,
  TrendingUp,
  Users,
  User,
  Music,
  Wifi,
  WifiOff,
  Play,
  ExternalLink,
} from 'lucide-react';
import type { RouteKey } from '../types';

interface Props {
  route: RouteKey;
  onNavigate: (r: RouteKey) => void;
  isOnline: boolean;
  pendingCount: number;
  children: React.ReactNode;
}

const NAV_ITEMS: { key: RouteKey; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { key: 'dashboard', label: 'Home', icon: Home },
  { key: 'workout', label: 'Log', icon: Play },
  { key: 'exercises', label: 'Exercises', icon: BookOpen },
  { key: 'builder', label: 'Programs', icon: CalendarRange },
  { key: 'progress', label: 'Progress', icon: TrendingUp },
  { key: 'squads', label: 'Squads', icon: Users },
  { key: 'profile', label: 'Profile', icon: User },
  { key: 'songs', label: 'Songs', icon: Music },
];

export const AppShell: React.FC<Props> = ({ route, onNavigate, isOnline, pendingCount, children }) => {
  return (
    <div className="min-h-screen flex bg-navy-950 text-ink-body">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex flex-col w-60 shrink-0 border-r border-navy-800 bg-[#0D1220] p-4 sticky top-0 h-screen">
        <button
          onClick={() => onNavigate('landing')}
          className="flex items-center gap-3 px-2 py-2 mb-6 rounded-btn hover:bg-navy-900 transition text-left"
        >
          <img src="/assets/svg/fitforall-logo.svg" alt="FitForAll" className="w-9 h-9 rounded-lg" />
          <div>
            <div className="font-display font-bold text-white text-lg leading-tight">FitForAll</div>
            <div className="mono-num text-[10px] text-emerald-brand">FREE · NO ADS</div>
          </div>
        </button>

        <nav className="flex flex-col gap-1 flex-1">
          {NAV_ITEMS.map(({ key, label, icon: Icon }) => {
            const active = route === key || (key === 'exercises' && route === 'exercise-detail');
            return (
              <button
                key={key}
                onClick={() => onNavigate(key)}
                className={`flex items-center gap-3 px-3.5 min-h-[44px] rounded-btn text-sm font-medium transition ${
                  active
                    ? 'bg-emerald-brand/15 text-emerald-brand'
                    : 'text-ink-body hover:bg-navy-900 hover:text-white'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{label}</span>
              </button>
            );
          })}
        </nav>

        <div className="mt-4 p-3 rounded-card bg-navy-900 border border-navy-800 text-xs">
          <div className="flex items-center gap-2 font-medium text-white">
            {isOnline ? (
              <Wifi className="w-3.5 h-3.5 text-emerald-brand" />
            ) : (
              <WifiOff className="w-3.5 h-3.5 text-warning" />
            )}
            <span>{isOnline ? 'Online · Sync Ready' : 'Offline Mode'}</span>
          </div>
          <p className="text-ink-muted mt-1 mono-num">
            {pendingCount > 0 ? `${pendingCount} set(s) queued in IndexedDB` : 'IndexedDB cache up to date'}
          </p>
        </div>

        <a
          href="https://braincordsolutions.netlify.app/"
          target="_blank"
          rel="noopener noreferrer"
          className="mt-3 px-2 py-1.5 text-[11px] text-ink-muted hover:text-emerald-brand inline-flex items-center gap-1 transition"
        >
          <span>Created by <strong className="text-ink-body hover:text-emerald-brand">Braincord Solutions</strong></span>
          <ExternalLink className="w-3 h-3 shrink-0" />
        </a>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0 pb-20 lg:pb-8">
        <header className="lg:hidden sticky top-0 z-20 flex items-center justify-between px-4 h-14 bg-navy-950/90 backdrop-blur-md border-b border-navy-800">
          <button onClick={() => onNavigate('dashboard')} className="flex items-center gap-2">
            <img src="/assets/svg/fitforall-logo.svg" alt="" className="w-7 h-7 rounded-md" />
            <span className="font-display font-bold text-white">FitForAll</span>
          </button>
          <span
            className={`inline-flex items-center gap-1.5 text-xs px-2.5 py-1 rounded-full mono-num border ${
              isOnline
                ? 'border-emerald-brand/30 bg-emerald-brand/10 text-emerald-brand'
                : 'border-warning/30 bg-warning/10 text-warning'
            }`}
          >
            {isOnline ? <Wifi className="w-3 h-3" /> : <WifiOff className="w-3 h-3" />}
            {pendingCount > 0 ? `${pendingCount} queued` : isOnline ? 'Offline-first' : 'Offline'}
          </span>
        </header>

        <main className="flex-1 w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          {children}
          <footer className="mt-10 pt-5 border-t border-navy-800/80 flex justify-center lg:hidden text-xs text-ink-muted">
            <a
              href="https://braincordsolutions.netlify.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-emerald-brand transition"
            >
              Created by <strong className="text-white">Braincord Solutions</strong>
              <ExternalLink className="w-3 h-3 text-emerald-brand" />
            </a>
          </footer>
        </main>
      </div>

      {/* Mobile Bottom Nav */}
      <nav className="lg:hidden fixed bottom-0 inset-x-0 z-30 h-[70px] bg-[#0D1220]/95 backdrop-blur-md border-t border-navy-800 grid grid-cols-6 items-center px-1">
        {[NAV_ITEMS[0], NAV_ITEMS[2], NAV_ITEMS[1], NAV_ITEMS[4], NAV_ITEMS[6], NAV_ITEMS[7]].map(({ key, label, icon: Icon }) => {
          const active = route === key || (key === 'exercises' && route === 'exercise-detail');
          const isCenter = key === 'workout';
          return (
            <button
              key={key}
              onClick={() => onNavigate(key)}
              className={`flex flex-col items-center justify-center gap-0.5 text-[11px] font-medium h-full ${
                active ? 'text-emerald-brand' : 'text-ink-muted'
              }`}
            >
              {isCenter ? (
                <span className="w-11 h-11 -mt-4 rounded-full bg-emerald-brand text-emerald-ink flex items-center justify-center shadow-glow-emerald">
                  <Dumbbell className="w-5 h-5" />
                </span>
              ) : (
                <Icon className="w-5 h-5" />
              )}
              <span>{label}</span>
            </button>
          );
        })}
      </nav>
    </div>
  );
};
