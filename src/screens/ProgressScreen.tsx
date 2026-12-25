import React, { useState, useMemo } from 'react';
import { Download, TrendingUp } from 'lucide-react';
import type { Profile, Program, WorkoutLog } from '../types';
import { exportAsCSV, exportAsJSON } from '../lib/export';

interface Props {
  profile: Profile;
  programs: Program[];
  logs: WorkoutLog[];
}

type Metric = 'volume' | 'weight' | 'reps';

export const ProgressScreen: React.FC<Props> = ({ profile, programs, logs }) => {
  const [metric, setMetric] = useState<Metric>('volume');

  const totalVolume = logs.reduce((acc, l) => acc + l.weightKg * l.reps, 0);
  const maxLift = logs.reduce(
    (max, l) => (l.weightKg > max.weightKg ? l : max),
    logs[0] || { weightKg: 0, exerciseName: '—' }
  );
  const uniqueDays = new Set(logs.map((l) => l.loggedAt.slice(0, 10))).size;

  const sorted = useMemo(() => [...logs].sort((a, b) => a.loggedAt.localeCompare(b.loggedAt)), [logs]);
  const points = sorted.map((l) =>
    metric === 'volume' ? l.weightKg * l.reps : metric === 'weight' ? l.weightKg : l.reps
  );
  const safePts = points.length >= 2 ? points : [0, ...points];
  const minV = Math.min(...safePts) * 0.9;
  const maxV = Math.max(...safePts, 10) * 1.08;
  const stepX = 660 / Math.max(1, safePts.length - 1);
  const coords = safePts.map((v, i) => [48 + i * stepX, 185 - ((v - minV) / Math.max(1, maxV - minV)) * 140]);
  const lineD = coords.map(([x, y], i) => `${i === 0 ? 'M' : 'L'}${x.toFixed(1)},${y.toFixed(1)}`).join(' ');
  const areaD = `${lineD} L${coords[coords.length - 1][0]},190 L${coords[0][0]},190 Z`;
  const lastCoord = coords[coords.length - 1];

  // Top tracked exercises with mini sparklines
  const topExercises = useMemo(() => {
    const map = new Map<string, WorkoutLog[]>();
    for (const l of sorted) {
      const arr = map.get(l.exerciseName) || [];
      arr.push(l);
      map.set(l.exerciseName, arr);
    }
    return Array.from(map.entries())
      .sort((a, b) => b[1].length - a[1].length)
      .slice(0, 3);
  }, [sorted]);

  return (
    <div className="space-y-6">
      {/* Illustrated Progress Header */}
      <div className="animate-fade-up relative overflow-hidden rounded-card border border-navy-800 bg-[#0E1526] shadow-card">
        <img
          src="/assets/svg/progress-hero.svg"
          alt="Progress analytics visual"
          className="absolute inset-0 w-full h-full object-cover object-right opacity-85 pointer-events-none"
        />
        <div className="relative z-10 p-5 sm:p-6 flex flex-wrap items-center justify-between gap-3 bg-gradient-to-r from-[#0E1526] via-[#0E1526]/92 to-transparent">
          <div>
            <h1 className="font-display font-bold text-2xl sm:text-3xl text-white">Progress Dashboard</h1>
            <p className="text-sm text-ink-body mt-0.5">Live metrics computed directly from your IndexedDB workout logs.</p>
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => exportAsJSON(profile, programs, logs)}
              className="min-h-[42px] px-4 rounded-btn border border-navy-800 bg-navy-900/90 backdrop-blur-md hover:border-emerald-brand text-sm font-semibold text-white inline-flex items-center gap-2 transition"
            >
              <Download className="w-4 h-4 text-emerald-brand" /> JSON
            </button>
            <button
              onClick={() => exportAsCSV(logs)}
              className="min-h-[42px] px-4 rounded-btn border border-navy-800 bg-navy-900/90 backdrop-blur-md hover:border-emerald-brand text-sm font-semibold text-white inline-flex items-center gap-2 transition"
            >
              <Download className="w-4 h-4 text-emerald-brand" /> CSV
            </button>
          </div>
        </div>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="animate-fade-up delay-1 card-pro card-lift rounded-card p-5">
          <div className="text-xs text-ink-muted">Total Sets Logged</div>
          <div className="mono-num text-3xl font-bold text-white mt-1">{logs.length}</div>
        </div>
        <div className="animate-fade-up delay-2 card-pro card-lift rounded-card p-5">
          <div className="text-xs text-ink-muted">Active Days</div>
          <div className="mono-num text-3xl font-bold text-emerald-brand mt-1">{uniqueDays}</div>
        </div>
        <div className="animate-fade-up delay-3 card-pro card-lift rounded-card p-5">
          <div className="text-xs text-ink-muted">All-Time Volume</div>
          <div className="mono-num text-3xl font-bold text-white mt-1">{Math.round(totalVolume).toLocaleString()} kg</div>
        </div>
        <div className="animate-fade-up delay-4 card-pro card-lift rounded-card p-5">
          <div className="text-xs text-ink-muted">Personal Best</div>
          <div className="mono-num text-3xl font-bold text-indigo-300 mt-1">{maxLift.weightKg} kg</div>
          <div className="text-[11px] text-ink-muted truncate">{maxLift.exerciseName}</div>
        </div>
      </div>

      {/* Animated Self-Drawing Chart */}
      <div className="animate-fade-up delay-2 card-pro rounded-card p-5">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <h2 className="font-display font-semibold text-white text-lg flex items-center gap-2">
            <TrendingUp className="w-4 h-4 text-emerald-brand" />
            90-Day Trend · {metric === 'volume' ? 'Set Volume (kg)' : metric === 'weight' ? 'Weight (kg)' : 'Reps'}
          </h2>
          <div className="inline-flex rounded-full bg-navy-950 border border-navy-800 p-1">
            {(['volume', 'weight', 'reps'] as Metric[]).map((m) => (
              <button
                key={m}
                onClick={() => setMetric(m)}
                className={`px-3.5 py-1 rounded-full text-xs font-semibold capitalize transition ${
                  metric === m ? 'bg-emerald-brand text-emerald-ink' : 'text-ink-muted hover:text-white'
                }`}
              >
                {m}
              </button>
            ))}
          </div>
        </div>
        <svg key={metric} viewBox="0 0 760 220" className="w-full h-auto">
          <defs>
            <linearGradient id="progFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#00D9A5" stopOpacity="0.32" />
              <stop offset="100%" stopColor="#00D9A5" stopOpacity="0" />
            </linearGradient>
          </defs>
          <g stroke="#1E293B" strokeWidth="1" strokeDasharray="4 4">
            <line x1="40" y1="45" x2="725" y2="45" />
            <line x1="40" y1="95" x2="725" y2="95" />
            <line x1="40" y1="145" x2="725" y2="145" />
            <line x1="40" y1="190" x2="725" y2="190" />
          </g>
          <path d={areaD} fill="url(#progFill)" />
          <path
            d={lineD}
            fill="none"
            stroke="#00D9A5"
            strokeWidth="3.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="animate-draw-line"
          />
          {coords.map(([x, y], i) => (
            <circle key={i} cx={x} cy={y} r="4.5" fill="#0B0F19" stroke="#00D9A5" strokeWidth="2.5" />
          ))}
          {lastCoord && (
            <circle
              cx={lastCoord[0]}
              cy={lastCoord[1]}
              r="11"
              fill="none"
              stroke="#00D9A5"
              strokeWidth="2"
              opacity="0.65"
            >
              <animate attributeName="r" values="6;16;6" dur="2.2s" repeatCount="indefinite" />
              <animate attributeName="opacity" values="0.8;0;0.8" dur="2.2s" repeatCount="indefinite" />
            </circle>
          )}
        </svg>
      </div>

      {/* Exercise Sparklines */}
      {topExercises.length > 0 && (
        <div className="grid md:grid-cols-3 gap-4">
          {topExercises.map(([name, entries], idx) => {
            const vals = entries.length >= 2 ? entries.map((e) => e.weightKg) : [entries[0].weightKg * 0.95, entries[0].weightKg];
            const mn = Math.min(...vals) * 0.94;
            const mx = Math.max(...vals) * 1.05;
            const sparkD = vals
              .map((v, i) => {
                const x = (i / Math.max(1, vals.length - 1)) * 180;
                const y = 34 - ((v - mn) / Math.max(1, mx - mn)) * 26;
                return `${i === 0 ? 'M' : 'L'}${x.toFixed(1)},${y.toFixed(1)}`;
              })
              .join(' ');
            const best = Math.max(...entries.map((e) => e.weightKg));
            return (
              <div key={name} style={{ animationDelay: `${idx * 80}ms` }} className="animate-fade-up card-pro card-lift rounded-card p-4">
                <div className="flex items-center justify-between mb-2">
                  <div className="font-semibold text-white text-sm truncate pr-2">{name}</div>
                  <span className="mono-num text-xs text-emerald-brand font-bold">{best} kg</span>
                </div>
                <svg viewBox="0 0 180 40" className="w-full h-10">
                  <path d={sparkD} fill="none" stroke="#00D9A5" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="animate-draw-line" />
                </svg>
                <div className="text-[11px] text-ink-muted mono-num mt-1">{entries.length} set(s) logged</div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
