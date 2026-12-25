import React, { useState, useMemo } from 'react';
import { Search, Plus } from 'lucide-react';
import { EXERCISES } from '../data/seed';
import { ExerciseVisual } from '../components/ExerciseVisual';
import type { EquipmentType, Exercise, MuscleGroup } from '../types';

interface Props {
  onSelectExercise: (ex: Exercise) => void;
  onAddToProgram: (ex: Exercise) => void;
}

const MUSCLE_FILTERS: ('All' | MuscleGroup)[] = [
  'All',
  'Chest',
  'Shoulders',
  'Biceps',
  'Triceps',
  'Legs',
  'Back',
  'Glutes',
  'Abs',
  'Calves',
  'Forearms',
  'Neck',
  'Cardio',
];

const EQUIPMENT_FILTERS: ('All' | EquipmentType)[] = [
  'All',
  'Barbell',
  'Dumbbells',
  'Kettlebells',
  'Cable',
  'Machine',
  'Band',
  'Smith Machine',
  'Bodyweight',
  'Other',
];

const DIFFICULTY_FILTERS = ['All', 'Beginner', 'Intermediate', 'Advanced'] as const;
const PAGE_SIZE = 24;

export const ExerciseLibraryScreen: React.FC<Props> = ({ onSelectExercise, onAddToProgram }) => {
  const [query, setQuery] = useState('');
  const [muscle, setMuscle] = useState<'All' | MuscleGroup>('All');
  const [equipment, setEquipment] = useState<'All' | EquipmentType>('All');
  const [difficulty, setDifficulty] = useState<(typeof DIFFICULTY_FILTERS)[number]>('All');
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return EXERCISES.filter((ex) => {
      if (muscle !== 'All' && ex.primaryMuscle !== muscle) return false;
      if (equipment !== 'All' && ex.equipment !== equipment) return false;
      if (difficulty !== 'All' && ex.difficulty !== difficulty) return false;
      if (
        q &&
        !ex.name.toLowerCase().includes(q) &&
        !ex.primaryMuscle.toLowerCase().includes(q) &&
        !ex.equipment.toLowerCase().includes(q)
      ) {
        return false;
      }
      return true;
    });
  }, [query, muscle, equipment, difficulty]);

  const shown = filtered.slice(0, visibleCount);
  const resetPage = () => setVisibleCount(PAGE_SIZE);

  return (
    <div className="space-y-5">
      <div className="animate-fade-up flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="font-display font-bold text-2xl sm:text-3xl text-white">Exercise Library</h1>
          <p className="text-sm text-ink-muted mt-1">
            Browse <span className="mono-num text-emerald-brand font-semibold">{EXERCISES.length}</span> curated exercises with coaching cues and muscle maps.
          </p>
        </div>
        <span className="mono-num text-xs px-3 py-1.5 rounded-full bg-navy-900 border border-navy-800 text-ink-body">
          Showing {shown.length} of {filtered.length}
        </span>
      </div>

      <div className="animate-fade-up delay-1 flex flex-wrap gap-3">
        <div className="relative flex-1 min-w-[240px]">
          <Search className="w-4 h-4 text-ink-muted absolute left-4 top-1/2 -translate-y-1/2" />
          <input
            type="search"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              resetPage();
            }}
            placeholder="Search 390+ exercises (e.g., Arnold, Hip Thrust, Pallof)..."
            className="w-full min-h-[48px] pl-11 pr-4 rounded-btn bg-navy-900 border border-navy-800 text-white placeholder:text-ink-muted focus:outline-none focus:border-emerald-brand transition"
          />
        </div>
        <select
          value={equipment}
          onChange={(e) => {
            setEquipment(e.target.value as 'All' | EquipmentType);
            resetPage();
          }}
          className="min-h-[48px] px-4 rounded-btn bg-navy-900 border border-navy-800 text-sm text-white focus:outline-none focus:border-emerald-brand"
        >
          {EQUIPMENT_FILTERS.map((eq) => (
            <option key={eq} value={eq}>
              {eq === 'All' ? 'All Equipment' : eq}
            </option>
          ))}
        </select>
        <select
          value={difficulty}
          onChange={(e) => {
            setDifficulty(e.target.value as (typeof DIFFICULTY_FILTERS)[number]);
            resetPage();
          }}
          className="min-h-[48px] px-4 rounded-btn bg-navy-900 border border-navy-800 text-sm text-white focus:outline-none focus:border-emerald-brand"
        >
          {DIFFICULTY_FILTERS.map((d) => (
            <option key={d} value={d}>
              {d === 'All' ? 'All Levels' : d}
            </option>
          ))}
        </select>
      </div>

      <div className="animate-fade-up delay-2 flex flex-wrap gap-2">
        {MUSCLE_FILTERS.map((m) => (
          <button
            key={m}
            onClick={() => {
              setMuscle(m);
              resetPage();
            }}
            className={`px-3.5 py-1.5 rounded-full text-xs font-semibold border transition ${
              muscle === m
                ? 'bg-emerald-brand text-emerald-ink border-emerald-brand shadow-glow-emerald'
                : 'bg-navy-900 border-navy-800 text-ink-body hover:border-slate-500 hover:text-white'
            }`}
          >
            {m}
          </button>
        ))}
      </div>

      {shown.length === 0 ? (
        <div className="card-pro rounded-card p-10 text-center animate-scale-pop">
          <img src="/assets/svg/empty-no-programs.svg" alt="" className="w-36 mx-auto mb-3 animate-float" />
          <h3 className="font-display font-semibold text-white">No exercises found</h3>
          <p className="text-sm text-ink-muted mt-1">Try clearing your search or resetting filters.</p>
          <button
            onClick={() => {
              setQuery('');
              setMuscle('All');
              setEquipment('All');
              setDifficulty('All');
              resetPage();
            }}
            className="mt-4 min-h-[42px] px-5 rounded-btn bg-emerald-brand text-emerald-ink text-sm font-semibold"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {shown.map((ex, idx) => (
              <div
                key={ex.id}
                style={{ animationDelay: `${Math.min(idx * 25, 220)}ms` }}
                className="animate-fade-up card-pro card-lift rounded-card p-4 flex flex-col"
              >
                <button onClick={() => onSelectExercise(ex)} className="mb-3 block text-left">
                  <ExerciseVisual
                    muscle={ex.primaryMuscle}
                    equipment={ex.equipment}
                    label={ex.videoUrl ? 'Video Demo' : ex.equipment}
                  />
                </button>
                <button onClick={() => onSelectExercise(ex)} className="text-left">
                  <h3 className="font-display font-semibold text-white text-base leading-snug hover:text-emerald-brand transition">
                    {ex.name}
                  </h3>
                </button>
                <div className="flex flex-wrap gap-1.5 mt-2 mb-4">
                  <span className="text-[11px] px-2.5 py-0.5 rounded-full bg-emerald-brand/15 text-emerald-brand font-medium">
                    {ex.primaryMuscle}
                  </span>
                  <span className="text-[11px] px-2.5 py-0.5 rounded-full bg-navy-850 text-ink-body font-medium">
                    {ex.equipment}
                  </span>
                  <span className="text-[11px] px-2.5 py-0.5 rounded-full bg-indigo-brand/15 text-indigo-300 font-medium">
                    {ex.difficulty}
                  </span>
                </div>
                <button
                  onClick={() => onAddToProgram(ex)}
                  className="mt-auto w-full min-h-[42px] rounded-btn border border-navy-800 hover:border-emerald-brand hover:bg-emerald-brand/10 text-white text-xs font-semibold flex items-center justify-center gap-1.5 transition"
                >
                  <Plus className="w-3.5 h-3.5" />
                  Add to Program
                </button>
              </div>
            ))}
          </div>

          {visibleCount < filtered.length && (
            <div className="text-center pt-2">
              <button
                onClick={() => setVisibleCount((c) => c + PAGE_SIZE)}
                className="min-h-[48px] px-8 rounded-btn border border-navy-800 bg-navy-900 hover:border-emerald-brand hover:bg-navy-850 text-white text-sm font-semibold transition"
              >
                Load More ({filtered.length - visibleCount} remaining)
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
};
