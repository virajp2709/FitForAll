import React from 'react';
import { Flame, Dumbbell, Clock, Play, ArrowUpRight, Sparkles } from 'lucide-react';
import type { Profile, Program, RouteKey, WorkoutLog } from '../types';

interface Props {
  profile: Profile;
  programs: Program[];
  logs: WorkoutLog[];
  onNavigate: (r: RouteKey) => void;
}

export const DashboardScreen: React.FC<Props> = ({ profile, programs, logs, onNavigate }) => {
  const totalVolume7d = logs
    .filter((l) => Date.now() - new Date(l.loggedAt).getTime() <= 7 * 86400 * 1000)
    .reduce((acc, l) => acc + l.weightKg * l.reps, 0);

  const uniqueDays = new Set(logs.map((l) => l.loggedAt.slice(0, 10))).size;
  const lastLog = logs[0];
  const primaryProgram = programs[0];

  // Weekly goal ring (target 4 days / week)
  const weeklyPct = Math.min(100, Math.round((Math.min(uniqueDays, 4) / 4) * 100));
  const ringCircumference = 2 * Math.PI * 36;
  const ringOffset = ringCircumference * (1 - weeklyPct / 100);

  return (
    <div className="space-y-6">
      {/* Greeting Header */}
      <div className="animate-fade-up flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="font-display font-bold text-2xl sm:text-3xl text-white">
            Welcome back, {profile.displayName.split(' ')[0]}
          </h1>
          <p className="text-sm text-ink-muted mt-0.5">
            Goal: <span className="text-emerald-brand font-medium">{profile.goal}</span> · Local-first &amp; always free
          </p>
        </div>
        <button
          onClick={() => onNavigate('builder')}
          className="min-h-[42px] px-4 rounded-btn border border-navy-800 bg-navy-900/70 text-sm font-medium text-white hover:border-emerald-brand/50 transition"
        >
          Edit Weekly Plan
        </button>
      </div>

      {/* Stat Chips */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="animate-fade-up delay-1 card-pro card-lift rounded-card p-4 flex items-center gap-3.5">
          <span className="w-12 h-12 rounded-btn bg-emerald-brand/15 text-emerald-brand flex items-center justify-center shrink-0">
            <Flame className="w-5 h-5" />
          </span>
          <div>
            <div className="text-xs uppercase tracking-wider text-ink-muted">Active Days</div>
            <div className="mono-num text-xl font-bold text-white">{uniqueDays} logged</div>
          </div>
        </div>
        <div className="animate-fade-up delay-2 card-pro card-lift rounded-card p-4 flex items-center gap-3.5">
          <span className="w-12 h-12 rounded-btn bg-indigo-brand/15 text-indigo-300 flex items-center justify-center shrink-0">
            <Dumbbell className="w-5 h-5" />
          </span>
          <div>
            <div className="text-xs uppercase tracking-wider text-ink-muted">7-Day Volume</div>
            <div className="mono-num text-xl font-bold text-white">{Math.round(totalVolume7d).toLocaleString()} kg</div>
          </div>
        </div>
        <div className="animate-fade-up delay-3 card-pro card-lift rounded-card p-4 flex items-center gap-3.5">
          <span className="w-12 h-12 rounded-btn bg-navy-850 text-ink-body flex items-center justify-center shrink-0">
            <Clock className="w-5 h-5" />
          </span>
          <div className="min-w-0">
            <div className="text-xs uppercase tracking-wider text-ink-muted">Last Lift</div>
            <div className="text-base font-bold text-white truncate">
              {lastLog ? lastLog.exerciseName : 'None yet'}
            </div>
          </div>
        </div>
      </div>

      {/* Hero Today's Routine Banner + Animated Weekly Ring */}
      <div className="animate-fade-up delay-2 relative overflow-hidden rounded-card p-6 border border-emerald-brand/40 bg-gradient-to-br from-[#122638] via-[#131C30] to-navy-950 shadow-card flex flex-wrap items-center justify-between gap-6">
        <div className="pointer-events-none absolute -right-12 -top-12 w-56 h-56 rounded-full bg-emerald-brand/15 blur-3xl" />

        <div className="relative flex items-center gap-5">
          {/* Animated Ring */}
          <div className="relative w-20 h-20 shrink-0 hidden sm:flex items-center justify-center">
            <svg viewBox="0 0 84 84" className="w-20 h-20 -rotate-90">
              <circle cx="42" cy="42" r="36" fill="none" stroke="#1E293B" strokeWidth="7" />
              <circle
                cx="42"
                cy="42"
                r="36"
                fill="none"
                stroke="#00D9A5"
                strokeWidth="7"
                strokeLinecap="round"
                strokeDasharray={ringCircumference}
                strokeDashoffset={ringOffset}
                className="transition-all duration-1000 ease-out"
              />
            </svg>
            <span className="absolute mono-num text-sm font-bold text-white">{weeklyPct}%</span>
          </div>
          <div>
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold mono-num bg-emerald-brand/15 text-emerald-brand mb-2">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-brand animate-pulse" />
              TODAY’S ROUTINE
            </span>
            <h2 className="font-display font-bold text-2xl text-white">
              {primaryProgram?.title || 'Quick Freestyle Session'}
            </h2>
            <p className="text-sm text-ink-body mt-1">
              Big gym-ready touch inputs, 90s rest ring, and instant offline logging.
            </p>
          </div>
        </div>

        <button
          onClick={() => onNavigate('workout')}
          className="relative btn-shimmer inline-flex items-center justify-center gap-2 min-h-[54px] px-7 rounded-btn bg-emerald-brand hover:bg-emerald-hover text-emerald-ink font-bold shadow-glow-emerald active:scale-[0.98] transition"
        >
          <Play className="w-5 h-5 fill-current" />
          Start Workout
        </button>
      </div>

      {/* Recent Activity & Recommended */}
      <div className="grid lg:grid-cols-2 gap-5">
        <div className="animate-fade-up delay-3 card-pro rounded-card p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-display font-semibold text-white">Recent Sets</h3>
            <button onClick={() => onNavigate('progress')} className="text-xs text-emerald-brand hover:underline inline-flex items-center gap-1">
              Full stats <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>
          {logs.length === 0 ? (
            <div className="text-center py-4">
              <img src="/assets/svg/empty-first-log.svg" alt="" className="w-28 mx-auto mb-2 animate-float" />
              <p className="text-sm text-ink-muted">Start your first log to see activity here.</p>
            </div>
          ) : (
            <div className="space-y-2.5">
              {logs.slice(0, 5).map((log) => (
                <div
                  key={log.id}
                  className="flex items-center justify-between px-3.5 py-2.5 rounded-btn bg-navy-950/90 border border-navy-800 hover:border-emerald-brand/35 transition text-sm"
                >
                  <div>
                    <div className="text-white font-medium">{log.exerciseName}</div>
                    <div className="text-xs text-ink-muted mono-num">
                      {new Date(log.loggedAt).toLocaleDateString()} · RPE {log.rpe}
                    </div>
                  </div>
                  <div className="mono-num text-emerald-brand font-semibold">
                    {log.weightKg} kg × {log.reps}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="animate-fade-up delay-4 card-pro rounded-card p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-display font-semibold text-white flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-indigo-400" />
              Recommended Programs
            </h3>
            <button onClick={() => onNavigate('builder')} className="text-xs text-indigo-300 hover:underline">
              Open Builder
            </button>
          </div>
          <div className="space-y-3">
            {[
              { name: '5×5 Foundational Strength', tag: 'Strength · 3d/wk', sub: 'Barbell focus with linear progression' },
              { name: 'Upper / Lower Hypertrophy', tag: 'Hypertrophy · 4d/wk', sub: 'Balanced volume for muscle growth' },
              { name: 'Minimalist Kettlebell Flow', tag: 'Conditioning · 3d/wk', sub: 'Fast full-body athletic sessions' },
            ].map((p) => (
              <button
                key={p.name}
                onClick={() => onNavigate('builder')}
                className="w-full text-left p-3.5 rounded-btn bg-navy-950/90 border border-navy-800 hover:border-indigo-brand/60 hover:translate-x-1 transition flex items-center justify-between gap-3"
              >
                <div>
                  <div className="font-semibold text-white text-sm">{p.name}</div>
                  <div className="text-xs text-ink-muted mt-0.5">{p.sub}</div>
                </div>
                <span className="shrink-0 text-[11px] px-2.5 py-1 rounded-full bg-indigo-brand/15 text-indigo-300 mono-num">
                  {p.tag}
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
