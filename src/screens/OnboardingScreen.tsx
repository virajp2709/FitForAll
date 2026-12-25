import React, { useState } from 'react';
import { Check, ArrowLeft, ArrowRight } from 'lucide-react';
import type { EquipmentType, GoalType, Profile } from '../types';

interface Props {
  profile: Profile;
  onComplete: (updated: Profile) => void;
}

const GOALS: { id: GoalType; desc: string }[] = [
  { id: 'Strength', desc: 'Build max force on compound barbell lifts.' },
  { id: 'Hypertrophy', desc: 'Maximize lean muscle growth and volume.' },
  { id: 'Fat Loss', desc: 'Maintain strength while boosting work capacity.' },
  { id: 'General Health', desc: 'Stay consistent, mobile, and energetic.' },
];

const EQUIPMENT: EquipmentType[] = ['Barbell', 'Dumbbells', 'Kettlebells', 'Bodyweight'];

export const OnboardingScreen: React.FC<Props> = ({ profile, onComplete }) => {
  const [step, setStep] = useState(1);
  const [goal, setGoal] = useState<GoalType>(profile.goal);
  const [equipment, setEquipment] = useState<EquipmentType[]>(profile.equipment);
  const [name, setName] = useState(profile.displayName);

  const toggleEquip = (item: EquipmentType) => {
    setEquipment((prev) =>
      prev.includes(item) ? prev.filter((e) => e !== item) : [...prev, item]
    );
  };

  const pct = step === 1 ? 33 : step === 2 ? 66 : 100;

  return (
    <div className="min-h-screen bg-navy-950 flex items-center justify-center p-5">
      <div className="w-full max-w-lg bg-navy-900 border border-navy-800 rounded-card p-6 sm:p-8 shadow-card">
        <div className="flex items-center justify-between text-xs text-ink-muted mb-2">
          <span className="font-medium">Step {step} of 3</span>
          <span className="mono-num text-emerald-brand font-semibold">{pct}%</span>
        </div>
        <div className="h-2 rounded-full bg-navy-800 overflow-hidden mb-7">
          <div className="h-full bg-emerald-brand rounded-full transition-all duration-300" style={{ width: `${pct}%` }} />
        </div>

        {step === 1 && (
          <div>
            <h2 className="font-display font-bold text-2xl text-white mb-1">What’s your main goal?</h2>
            <p className="text-sm text-ink-muted mb-5">We’ll tailor starter programs — change anytime for free.</p>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your display name"
              className="w-full min-h-[48px] px-4 mb-4 rounded-btn bg-navy-950 border border-navy-800 text-white focus:outline-none focus:border-emerald-brand"
            />
            <div className="flex flex-col gap-3">
              {GOALS.map((g) => {
                const selected = goal === g.id;
                return (
                  <button
                    key={g.id}
                    type="button"
                    onClick={() => setGoal(g.id)}
                    className={`w-full text-left p-4 rounded-btn border transition flex items-center justify-between ${
                      selected
                        ? 'border-emerald-brand bg-emerald-brand/10'
                        : 'border-navy-800 bg-navy-950 hover:border-slate-600'
                    }`}
                  >
                    <div>
                      <div className="font-semibold text-white">{g.id}</div>
                      <div className="text-xs text-ink-muted mt-0.5">{g.desc}</div>
                    </div>
                    <span
                      className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                        selected ? 'border-emerald-brand bg-emerald-brand text-emerald-ink' : 'border-navy-800'
                      }`}
                    >
                      {selected && <Check className="w-3 h-3 stroke-[3]" />}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {step === 2 && (
          <div>
            <img
              src="/assets/svg/onboarding-equipment.svg"
              alt="Equipment selection"
              className="w-36 h-36 mx-auto mb-4 rounded-xl"
            />
            <h2 className="font-display font-bold text-2xl text-white text-center mb-1">Available Equipment</h2>
            <p className="text-sm text-ink-muted text-center mb-5">Select everything you regularly have access to.</p>
            <div className="grid grid-cols-2 gap-3">
              {EQUIPMENT.map((item) => {
                const checked = equipment.includes(item);
                return (
                  <button
                    key={item}
                    type="button"
                    onClick={() => toggleEquip(item)}
                    className={`min-h-[56px] px-4 rounded-btn border font-semibold text-sm flex items-center justify-between transition ${
                      checked
                        ? 'border-emerald-brand bg-emerald-brand/10 text-white'
                        : 'border-navy-800 bg-navy-950 text-ink-body hover:border-slate-600'
                    }`}
                  >
                    <span>{item}</span>
                    <span
                      className={`w-5 h-5 rounded-md flex items-center justify-center border ${
                        checked ? 'bg-emerald-brand border-emerald-brand text-emerald-ink' : 'border-navy-800'
                      }`}
                    >
                      {checked && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="text-center py-6">
            <div className="w-20 h-20 mx-auto mb-5 rounded-full bg-emerald-brand/15 border-2 border-emerald-brand flex items-center justify-center shadow-glow-emerald">
              <Check className="w-10 h-10 text-emerald-brand stroke-[3]" />
            </div>
            <h2 className="font-display font-bold text-2xl text-white mb-2">You’re ready to lift, {name || 'Athlete'}!</h2>
            <p className="text-sm text-ink-body mb-5">
              Goal: <span className="text-emerald-brand font-semibold">{goal}</span> · Equipment:{' '}
              <span className="text-white">{equipment.join(', ') || 'Bodyweight'}</span>
            </p>
            <span className="inline-flex px-3 py-1 rounded-full text-xs font-semibold mono-num bg-indigo-brand/15 text-indigo-300 border border-indigo-brand/30">
              Saved offline in IndexedDB · No paywalls
            </span>
          </div>
        )}

        <div className="flex gap-3 mt-8">
          <button
            type="button"
            disabled={step === 1}
            onClick={() => setStep((s) => Math.max(1, s - 1))}
            className="min-h-[48px] px-5 rounded-btn border border-navy-800 text-white font-semibold disabled:opacity-40 hover:bg-navy-850 flex items-center gap-2 transition"
          >
            <ArrowLeft className="w-4 h-4" /> Back
          </button>
          <button
            type="button"
            onClick={() => {
              if (step < 3) setStep((s) => s + 1);
              else
                onComplete({
                  ...profile,
                  displayName: name.trim() || 'Athlete',
                  goal,
                  equipment: equipment.length ? equipment : ['Bodyweight'],
                  onboarded: true,
                });
            }}
            className="flex-1 min-h-[48px] px-5 rounded-btn bg-emerald-brand hover:bg-emerald-hover text-emerald-ink font-semibold flex items-center justify-center gap-2 transition"
          >
            {step === 3 ? 'Enter Dashboard' : 'Continue'}
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
