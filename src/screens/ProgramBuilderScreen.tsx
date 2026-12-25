import React, { useState } from 'react';
import { Save, Globe, Lock, Trash2, Link2, Plus } from 'lucide-react';
import { DAYS, EXERCISES } from '../data/seed';
import type { DayKey, Program } from '../types';

interface Props {
  program: Program;
  onSaveProgram: (p: Program) => void;
}

export const ProgramBuilderScreen: React.FC<Props> = ({ program, onSaveProgram }) => {
  const [draft, setDraft] = useState<Program>(program);
  const [search, setSearch] = useState('');
  const [targetDay, setTargetDay] = useState<DayKey>('Mon');

  const filtered = EXERCISES.filter(
    (e) =>
      e.name.toLowerCase().includes(search.toLowerCase()) ||
      e.primaryMuscle.toLowerCase().includes(search.toLowerCase()) ||
      e.equipment.toLowerCase().includes(search.toLowerCase())
  ).slice(0, 40);

  const addExercise = (exId: string, exName: string) => {
    setDraft((prev) => ({
      ...prev,
      days: {
        ...prev.days,
        [targetDay]: [
          ...prev.days[targetDay],
          { id: crypto.randomUUID(), exerciseId: exId, exerciseName: exName, sets: 3, reps: '8-10', weightKg: 40 },
        ],
      },
    }));
  };

  const toggleSuperset = (day: DayKey, slotId: string) => {
    setDraft((prev) => ({
      ...prev,
      days: {
        ...prev.days,
        [day]: prev.days[day].map((s) => (s.id === slotId ? { ...s, superset: !s.superset } : s)),
      },
    }));
  };

  const removeSlot = (day: DayKey, slotId: string) => {
    setDraft((prev) => ({
      ...prev,
      days: { ...prev.days, [day]: prev.days[day].filter((s) => s.id !== slotId) },
    }));
  };

  return (
    <div className="space-y-5">
      {/* Illustrated Header Banner */}
      <div className="animate-fade-up relative overflow-hidden rounded-card border border-navy-800 bg-[#0E1526] shadow-card">
        <img
          src="/assets/svg/builder-banner.svg"
          alt="Weekly program builder illustration"
          className="absolute inset-0 w-full h-full object-cover object-right opacity-85 pointer-events-none"
        />
        <div className="relative z-10 p-5 sm:p-6 flex flex-wrap items-center justify-between gap-4 bg-gradient-to-r from-[#0E1526] via-[#0E1526]/92 to-transparent">
          <div className="flex-1 min-w-[240px]">
            <input
              type="text"
              value={draft.title}
              onChange={(e) => setDraft({ ...draft, title: e.target.value })}
              className="w-full max-w-md bg-transparent font-display font-bold text-2xl text-white border-b border-transparent focus:border-emerald-brand focus:outline-none pb-1"
            />
            <p className="text-xs text-ink-body mt-1">Select a target day, add exercises, toggle supersets, and save locally to IndexedDB.</p>
          </div>
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => setDraft({ ...draft, isPublic: !draft.isPublic })}
              className="min-h-[44px] px-4 rounded-btn border border-navy-800 bg-navy-900/90 backdrop-blur-md text-sm font-semibold text-white inline-flex items-center gap-2"
            >
              {draft.isPublic ? <Globe className="w-4 h-4 text-emerald-brand" /> : <Lock className="w-4 h-4 text-ink-muted" />}
              {draft.isPublic ? 'Public' : 'Private'}
            </button>
            <button
              type="button"
              onClick={() => onSaveProgram(draft)}
              className="btn-shimmer min-h-[44px] px-5 rounded-btn bg-emerald-brand hover:bg-emerald-hover text-emerald-ink font-semibold inline-flex items-center gap-2 shadow-glow-emerald transition"
            >
              <Save className="w-4 h-4" />
              Save Program
            </button>
          </div>
        </div>
      </div>

      <div className="grid xl:grid-cols-[270px_1fr] gap-5 items-start">
        {/* Left Pane: Searchable Exercise List */}
        <div className="bg-navy-900 border border-navy-800 rounded-card p-4 space-y-3 shadow-card">
          <div className="text-xs uppercase tracking-wider text-ink-muted font-semibold">
            Add to <span className="text-emerald-brand">{targetDay}</span>
          </div>
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search lifts..."
            className="w-full min-h-[40px] px-3 rounded-btn bg-navy-950 border border-navy-800 text-sm text-white focus:outline-none focus:border-emerald-brand"
          />
          <div className="space-y-2 max-h-[420px] overflow-y-auto pr-1">
            {filtered.map((ex) => (
              <button
                key={ex.id}
                onClick={() => addExercise(ex.id, ex.name)}
                className="w-full text-left p-2.5 rounded-btn bg-navy-950 border border-navy-800 hover:border-emerald-brand/60 transition flex items-center justify-between gap-2"
              >
                <div>
                  <div className="text-sm font-medium text-white">{ex.name}</div>
                  <div className="text-[11px] text-ink-muted">{ex.primaryMuscle} · {ex.equipment}</div>
                </div>
                <Plus className="w-4 h-4 text-emerald-brand shrink-0" />
              </button>
            ))}
          </div>
        </div>

        {/* Right Pane: Weekly Calendar Mon-Sun */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-7 gap-3">
          {DAYS.map((day) => {
            const slots = draft.days[day];
            const selected = targetDay === day;
            return (
              <div
                key={day}
                onClick={() => setTargetDay(day)}
                className={`rounded-card p-3 min-h-[260px] border cursor-pointer transition flex flex-col gap-2.5 ${
                  selected ? 'bg-navy-900 border-emerald-brand/70' : 'bg-navy-900/70 border-navy-800 hover:border-slate-600'
                }`}
              >
                <div className="flex items-center justify-between border-b border-navy-800 pb-2">
                  <span className="mono-num text-xs font-bold text-emerald-brand uppercase">{day}</span>
                  <span className="mono-num text-[10px] text-ink-muted">{slots.length}</span>
                </div>
                {slots.length === 0 ? (
                  <p className="text-xs text-ink-muted text-center my-auto">Rest day</p>
                ) : (
                  slots.map((slot) => (
                    <div
                      key={slot.id}
                      className={`p-2.5 rounded-lg bg-navy-950 border text-xs ${
                        slot.superset ? 'border-l-4 border-l-indigo-brand border-navy-800' : 'border-navy-800'
                      }`}
                    >
                      <div className="font-semibold text-white leading-snug">{slot.exerciseName}</div>
                      <div className="mono-num text-[11px] text-ink-muted mt-1">
                        {slot.sets}×{slot.reps} · {slot.weightKg}kg
                      </div>
                      <div className="flex items-center gap-1.5 mt-2">
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            toggleSuperset(day, slot.id);
                          }}
                          title="Toggle superset"
                          className={`p-1 rounded border text-[10px] ${
                            slot.superset
                              ? 'border-indigo-brand text-indigo-300 bg-indigo-brand/15'
                              : 'border-navy-800 text-ink-muted hover:text-white'
                          }`}
                        >
                          <Link2 className="w-3 h-3" />
                        </button>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            removeSlot(day, slot.id);
                          }}
                          title="Remove"
                          className="p-1 rounded border border-navy-800 text-ink-muted hover:text-red-400"
                        >
                          <Trash2 className="w-3 h-3" />
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
