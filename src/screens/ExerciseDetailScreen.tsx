import React, { useState } from 'react';
import { ArrowLeft, Plus, AlertTriangle, CheckCircle2 } from 'lucide-react';
import { ExerciseVisual } from '../components/ExerciseVisual';
import type { Exercise } from '../types';

interface Props {
  exercise: Exercise;
  onBack: () => void;
  onAddToProgram: (ex: Exercise) => void;
}

export const ExerciseDetailScreen: React.FC<Props> = ({ exercise, onBack, onAddToProgram }) => {
  const [view, setView] = useState<'front' | 'back'>(exercise.mapView);

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <button onClick={onBack} className="inline-flex items-center gap-2 text-sm text-ink-body hover:text-emerald-brand transition">
        <ArrowLeft className="w-4 h-4" /> Back to Library
      </button>

      {/* Media Header */}
      <div className="animate-fade-up card-pro rounded-card overflow-hidden">
        {exercise.videoUrl ? (
          <div className="aspect-video bg-navy-950">
            <iframe
              src={exercise.videoUrl}
              title={`${exercise.name} form guide`}
              className="w-full h-full"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>
        ) : (
          <ExerciseVisual
            muscle={exercise.primaryMuscle}
            equipment={exercise.equipment}
            label={`${exercise.difficulty} · ${exercise.equipment}`}
            size="hero"
          />
        )}
        <div className="p-6 flex flex-wrap items-start justify-between gap-4">
          <div>
            <h1 className="font-display font-bold text-2xl sm:text-3xl text-white">{exercise.name}</h1>
            <div className="flex flex-wrap gap-2 mt-2.5">
              <span className="text-xs px-3 py-1 rounded-full bg-emerald-brand/15 text-emerald-brand font-semibold">
                Primary: {exercise.primaryMuscle}
              </span>
              {exercise.secondaryMuscles.map((m) => (
                <span key={m} className="text-xs px-3 py-1 rounded-full bg-indigo-brand/15 text-indigo-300 font-semibold">
                  {m}
                </span>
              ))}
              <span className="text-xs px-3 py-1 rounded-full bg-navy-850 text-ink-body font-medium">
                {exercise.equipment} · {exercise.difficulty}
              </span>
            </div>
          </div>
          <button
            onClick={() => onAddToProgram(exercise)}
            className="btn-shimmer min-h-[48px] px-5 rounded-btn bg-emerald-brand hover:bg-emerald-hover text-emerald-ink font-semibold inline-flex items-center gap-2 shadow-glow-emerald transition"
          >
            <Plus className="w-4 h-4" />
            Add to My Program
          </button>
        </div>
      </div>

      <div className="grid md:grid-cols-[260px_1fr] gap-5">
        {/* Muscle Map Card */}
        <div className="animate-fade-up delay-1 card-pro rounded-card p-4 text-center">
          <div className="inline-flex rounded-full bg-navy-950 border border-navy-800 p-1 mb-3">
            {(['front', 'back'] as const).map((side) => (
              <button
                key={side}
                onClick={() => setView(side)}
                className={`px-3.5 py-1 rounded-full text-xs font-semibold capitalize transition ${
                  view === side ? 'bg-emerald-brand text-emerald-ink' : 'text-ink-muted hover:text-white'
                }`}
              >
                {side}
              </button>
            ))}
          </div>
          <img
            key={view}
            src={view === 'front' ? '/assets/svg/muscle-map-front.svg' : '/assets/svg/muscle-map-back.svg'}
            alt={`${view} muscle map`}
            className="w-full max-w-[200px] mx-auto animate-scale-pop"
          />
        </div>

        {/* Instructions Card */}
        <div className="animate-fade-up delay-2 card-pro rounded-card p-6 space-y-5">
          <div>
            <h2 className="font-display font-semibold text-white text-lg mb-1">Overview</h2>
            <p className="text-sm text-ink-body">{exercise.description}</p>
          </div>
          <div>
            <h3 className="font-display font-semibold text-white text-base mb-2 flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-brand" /> How To Execute
            </h3>
            <ol className="list-decimal list-inside space-y-1.5 text-sm text-ink-body">
              {exercise.howTo.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ol>
          </div>
          <div>
            <h3 className="font-display font-semibold text-red-400 text-base mb-2 flex items-center gap-2">
              <AlertTriangle className="w-4 h-4" /> Common Mistakes
            </h3>
            <ul className="list-disc list-inside space-y-1.5 text-sm text-ink-body">
              {exercise.commonMistakes.map((m) => (
                <li key={m}>{m}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};
