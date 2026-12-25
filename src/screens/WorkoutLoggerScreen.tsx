import React, { useState, useEffect, useMemo } from 'react';
import { Minus, Plus, Check, SkipForward, Square, Timer, Search, X } from 'lucide-react';
import { EXERCISES } from '../data/seed';
import type { WorkoutLog } from '../types';

interface Props {
  onLogSet: (log: Omit<WorkoutLog, 'id' | 'synced'>) => void;
  onEndWorkout: () => void;
}

const REST_TOTAL = 90;

export const WorkoutLoggerScreen: React.FC<Props> = ({ onLogSet, onEndWorkout }) => {
  const [exId, setExId] = useState(EXERCISES[0]?.id || 'ex-bench');
  const [pickerOpen, setPickerOpen] = useState(false);
  const [pickerQuery, setPickerQuery] = useState('');
  const exercise = EXERCISES.find((e) => e.id === exId) || EXERCISES[0];

  const [weightKg, setWeightKg] = useState(80);
  const [reps, setReps] = useState(8);
  const [rpe, setRpe] = useState(8.0);
  const [justLogged, setJustLogged] = useState(false);
  const [sessionSets, setSessionSets] = useState<
    { setNumber: number; exerciseName: string; weightKg: number; reps: number; rpe: number }[]
  >([]);
  const [restSec, setRestSec] = useState<number | null>(null);

  useEffect(() => {
    if (restSec === null || restSec <= 0) return;
    const id = window.setTimeout(() => setRestSec((s) => (s !== null ? s - 1 : null)), 1000);
    return () => window.clearTimeout(id);
  }, [restSec]);

  const pickerMatches = useMemo(() => {
    const q = pickerQuery.trim().toLowerCase();
    return EXERCISES.filter(
      (e) =>
        !q ||
        e.name.toLowerCase().includes(q) ||
        e.primaryMuscle.toLowerCase().includes(q) ||
        e.equipment.toLowerCase().includes(q)
    ).slice(0, 40);
  }, [pickerQuery]);

  const totalSetsPlanned = 12;
  const currentSetNum = sessionSets.length + 1;
  const progressPct = Math.min(100, Math.round((sessionSets.length / totalSetsPlanned) * 100));

  const restPct = restSec && restSec > 0 ? (restSec / REST_TOTAL) * 100 : 0;
  const ringC = 2 * Math.PI * 24;
  const ringOff = ringC * (1 - restPct / 100);

  const handleFinishSet = () => {
    onLogSet({
      exerciseId: exercise.id,
      exerciseName: exercise.name,
      setNumber: currentSetNum,
      weightKg,
      reps,
      rpe,
      loggedAt: new Date().toISOString(),
    });
    setSessionSets((prev) => [
      { setNumber: currentSetNum, exerciseName: exercise.name, weightKg, reps, rpe },
      ...prev,
    ]);
    setRestSec(REST_TOTAL);
    setJustLogged(true);
    window.setTimeout(() => setJustLogged(false), 650);
  };

  const handleNextExercise = () => {
    const idx = EXERCISES.findIndex((e) => e.id === exercise.id);
    const next = EXERCISES[(idx + 1) % EXERCISES.length];
    setExId(next.id);
    setRestSec(null);
  };

  const formatRest = (s: number) =>
    `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;

  return (
    <div className="max-w-xl mx-auto space-y-5">
      {/* Top Progress Bar + Animated Rest Ring */}
      <div className="animate-fade-up flex items-center justify-between gap-4">
        <div className="flex-1">
          <div className="flex items-center justify-between mb-1.5">
            <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold mono-num bg-emerald-brand/15 text-emerald-brand border border-emerald-brand/30">
              Set {Math.min(currentSetNum, totalSetsPlanned)} of {totalSetsPlanned}
            </span>
            <span className="mono-num text-xs text-ink-muted">{progressPct}%</span>
          </div>
          <div className="h-2 rounded-full bg-navy-800 overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-emerald-brand to-teal-300 rounded-full transition-all duration-500 ease-out"
              style={{ width: `${progressPct}%` }}
            />
          </div>
        </div>

        {/* Circular Rest Timer Ring */}
        <div className="relative w-14 h-14 shrink-0 flex items-center justify-center">
          <svg viewBox="0 0 56 56" className="w-14 h-14 -rotate-90">
            <circle cx="28" cy="28" r="24" fill="none" stroke="#1E293B" strokeWidth="4" />
            <circle
              cx="28"
              cy="28"
              r="24"
              fill="none"
              stroke={restSec && restSec > 0 ? '#00D9A5' : '#334155'}
              strokeWidth="4"
              strokeLinecap="round"
              strokeDasharray={ringC}
              strokeDashoffset={ringOff}
              className="transition-all duration-500"
            />
          </svg>
          <span className="absolute mono-num text-[10px] font-bold text-white flex items-center gap-0.5">
            {restSec && restSec > 0 ? formatRest(restSec) : <Timer className="w-4 h-4 text-ink-muted" />}
          </span>
        </div>
      </div>

      {/* Exercise Title Card */}
      <div className="animate-fade-up delay-1 card-pro rounded-card p-5 flex items-start justify-between gap-3">
        <div>
          <div className="text-xs uppercase tracking-wider text-emerald-brand font-semibold mb-1">
            {exercise.primaryMuscle} · {exercise.equipment}
          </div>
          <h1 className="font-display font-bold text-2xl sm:text-3xl text-white">{exercise.name}</h1>
          <p className="text-sm text-ink-muted mt-1">{exercise.description}</p>
        </div>
        <button
          type="button"
          onClick={() => setPickerOpen(true)}
          className="shrink-0 min-h-[40px] px-3.5 rounded-btn border border-navy-800 bg-navy-950 hover:border-emerald-brand text-xs font-semibold text-white transition"
        >
          Swap
        </button>
      </div>

      {/* Big Touch Input Row */}
      <div className="animate-fade-up delay-2 grid grid-cols-3 gap-3">
        {[
          {
            label: 'Weight (kg)',
            val: weightKg % 1 === 0 ? String(weightKg) : weightKg.toFixed(1),
            dec: () => setWeightKg((v) => Math.max(0, v - 2.5)),
            inc: () => setWeightKg((v) => v + 2.5),
          },
          {
            label: 'Reps',
            val: String(reps),
            dec: () => setReps((v) => Math.max(1, v - 1)),
            inc: () => setReps((v) => v + 1),
          },
          {
            label: 'RPE',
            val: rpe.toFixed(1),
            dec: () => setRpe((v) => Math.max(5, +(v - 0.5).toFixed(1))),
            inc: () => setRpe((v) => Math.min(10, +(v + 0.5).toFixed(1))),
          },
        ].map((box) => (
          <div key={box.label} className="card-pro rounded-card p-3.5 text-center">
            <div className="text-[11px] uppercase tracking-wider text-ink-muted font-medium">{box.label}</div>
            <div className="mono-num text-3xl font-bold text-white my-2">{box.val}</div>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={box.dec}
                aria-label={`Decrease ${box.label}`}
                className="min-h-[44px] rounded-btn bg-navy-850 hover:bg-navy-800 border border-navy-800 hover:border-emerald-brand/40 text-white flex items-center justify-center active:scale-90 transition"
              >
                <Minus className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={box.inc}
                aria-label={`Increase ${box.label}`}
                className="min-h-[44px] rounded-btn bg-navy-850 hover:bg-navy-800 border border-navy-800 hover:border-emerald-brand/40 text-white flex items-center justify-center active:scale-90 transition"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Massive Emerald Finish Set Button */}
      <div className="relative">
        {justLogged && (
          <div className="pointer-events-none absolute inset-0 rounded-btn border-2 border-emerald-brand animate-pulse-ring" />
        )}
        <button
          type="button"
          onClick={handleFinishSet}
          className={`btn-shimmer w-full min-h-[64px] rounded-btn bg-emerald-brand hover:bg-emerald-hover text-emerald-ink font-display font-bold text-xl shadow-glow-emerald flex items-center justify-center gap-2 active:scale-[0.97] transition ${
            justLogged ? 'scale-[1.01]' : ''
          }`}
        >
          <Check className="w-6 h-6 stroke-[3]" />
          {justLogged ? 'Set Logged!' : 'Finish Set'}
        </button>
      </div>

      {/* Set History */}
      <div className="card-pro rounded-card p-4 space-y-2.5">
        <div className="flex items-center justify-between text-xs uppercase tracking-wider text-ink-muted px-1">
          <span>Session History</span>
          <span className="mono-num">{sessionSets.length} logged offline</span>
        </div>
        {sessionSets.length === 0 ? (
          <p className="text-sm text-ink-muted text-center py-4">Tap Finish Set above to record your first set.</p>
        ) : (
          sessionSets.map((s) => (
            <div
              key={s.setNumber}
              className="animate-scale-pop flex items-center justify-between px-4 py-3 rounded-btn bg-navy-950 border border-emerald-brand/25"
            >
              <span className="mono-num text-sm text-ink-muted">Set {s.setNumber}</span>
              <span className="mono-num text-sm text-white font-semibold truncate px-2">
                {s.exerciseName} · {s.weightKg} kg × {s.reps} · RPE {s.rpe.toFixed(1)}
              </span>
              <Check className="w-4 h-4 text-emerald-brand shrink-0" />
            </div>
          ))
        )}
      </div>

      {/* Sticky Bottom Controls */}
      <div className="flex gap-3 pt-2">
        <button
          type="button"
          onClick={handleNextExercise}
          className="flex-1 min-h-[52px] rounded-btn border border-navy-800 bg-navy-900 hover:bg-navy-850 text-white font-semibold flex items-center justify-center gap-2 transition"
        >
          <SkipForward className="w-4 h-4" />
          Skip Exercise
        </button>
        <button
          type="button"
          onClick={onEndWorkout}
          className="flex-1 min-h-[52px] rounded-btn border border-danger/60 bg-transparent hover:bg-danger/10 text-red-400 font-semibold flex items-center justify-center gap-2 transition"
        >
          <Square className="w-4 h-4" />
          End Workout
        </button>
      </div>

      {/* Exercise Picker Modal */}
      {pickerOpen && (
        <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="animate-scale-pop w-full max-w-lg card-pro rounded-card p-5 space-y-3 max-h-[80vh] flex flex-col">
            <div className="flex items-center justify-between">
              <h3 className="font-display font-bold text-white text-lg">Choose Exercise ({EXERCISES.length})</h3>
              <button
                type="button"
                onClick={() => setPickerOpen(false)}
                className="p-2 rounded-btn hover:bg-navy-850 text-ink-muted hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="relative">
              <Search className="w-4 h-4 text-ink-muted absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="search"
                value={pickerQuery}
                onChange={(e) => setPickerQuery(e.target.value)}
                placeholder="Search by name, muscle, or equipment..."
                autoFocus
                className="w-full min-h-[44px] pl-10 pr-4 rounded-btn bg-navy-950 border border-navy-800 text-sm text-white focus:outline-none focus:border-emerald-brand"
              />
            </div>
            <div className="overflow-y-auto space-y-2 pr-1">
              {pickerMatches.map((ex) => (
                <button
                  key={ex.id}
                  type="button"
                  onClick={() => {
                    setExId(ex.id);
                    setPickerOpen(false);
                    setPickerQuery('');
                    setRestSec(null);
                  }}
                  className="w-full text-left p-3 rounded-btn bg-navy-950 border border-navy-800 hover:border-emerald-brand transition flex items-center justify-between"
                >
                  <div>
                    <div className="text-sm font-semibold text-white">{ex.name}</div>
                    <div className="text-xs text-ink-muted">{ex.primaryMuscle} · {ex.equipment}</div>
                  </div>
                  <span className="text-[11px] px-2.5 py-0.5 rounded-full bg-indigo-brand/15 text-indigo-300">{ex.difficulty}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
