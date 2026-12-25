import React from 'react';
import { Users, Trophy, Flame } from 'lucide-react';
import type { Squad } from '../types';

interface Props {
  squads: Squad[];
  onToggleJoin: (id: string) => void;
}

const AVATAR_STYLES = [
  'from-emerald-brand to-teal-500 text-emerald-ink',
  'from-indigo-brand to-violet-500 text-white',
  'from-cyan-400 to-emerald-brand text-emerald-ink',
];

export const SquadsScreen: React.FC<Props> = ({ squads, onToggleJoin }) => {
  return (
    <div className="space-y-6">
      {/* Illustrated Hero Banner */}
      <div className="animate-fade-up relative overflow-hidden rounded-card border border-navy-800 bg-[#0E1526] shadow-card">
        <img
          src="/assets/svg/squads-banner.svg"
          alt="Community squads banner"
          className="absolute inset-0 w-full h-full object-cover object-right opacity-90 pointer-events-none"
        />
        <div className="relative z-10 p-6 sm:p-8 max-w-lg bg-gradient-to-r from-[#0E1526] via-[#0E1526]/90 to-transparent">
          <span className="inline-flex items-center gap-1.5 mono-num text-[11px] font-semibold text-emerald-brand bg-emerald-brand/15 border border-emerald-brand/30 px-2.5 py-1 rounded-full mb-3">
            <Flame className="w-3.5 h-3.5" />
            COMMUNITY &amp; CHALLENGES
          </span>
          <h1 className="font-display font-bold text-2xl sm:text-3xl text-white">Squads &amp; Community</h1>
          <p className="text-sm text-ink-body mt-1.5">
            Accountability clubs and shared goals — zero paid tiers or leaderboards behind paywalls.
          </p>
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-5">
        {squads.map((sq, idx) => {
          const pct = Math.min(100, Math.round((sq.challengeCurrent / sq.challengeTarget) * 100));
          const initials = sq.name.split(' ').map((w) => w[0]).join('').slice(0, 2).toUpperCase();
          return (
            <div
              key={sq.id}
              style={{ animationDelay: `${idx * 70}ms` }}
              className="animate-fade-up card-pro card-lift rounded-card p-5 flex flex-col gap-4"
            >
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-3 min-w-0">
                  <div className={`w-11 h-11 rounded-xl bg-gradient-to-br ${AVATAR_STYLES[idx % AVATAR_STYLES.length]} font-display font-bold text-sm flex items-center justify-center shrink-0`}>
                    {initials}
                  </div>
                  <div className="min-w-0">
                    <h3 className="font-display font-semibold text-white text-base truncate">{sq.name}</h3>
                    <div className="flex items-center gap-1.5 text-xs text-ink-muted mt-0.5">
                      <Users className="w-3.5 h-3.5" />
                      <span className="mono-num">{sq.members + (sq.joined ? 1 : 0)}</span>
                      <span>·</span>
                      <span className="text-indigo-300">{sq.goalTag}</span>
                    </div>
                  </div>
                </div>
                <button
                  onClick={() => onToggleJoin(sq.id)}
                  className={`shrink-0 min-h-[36px] px-4 rounded-btn text-xs font-semibold transition ${
                    sq.joined
                      ? 'border border-navy-800 text-white hover:bg-navy-850'
                      : 'btn-shimmer bg-emerald-brand text-emerald-ink hover:bg-emerald-hover shadow-glow-emerald'
                  }`}
                >
                  {sq.joined ? 'Joined' : 'Join'}
                </button>
              </div>
              <p className="text-sm text-ink-body">{sq.description}</p>
              <div className="mt-auto p-3.5 rounded-btn bg-navy-950 border border-navy-800">
                <div className="flex items-center justify-between text-xs mb-1.5">
                  <span className="inline-flex items-center gap-1.5 text-white font-medium">
                    <Trophy className="w-3.5 h-3.5 text-emerald-brand" />
                    {sq.challengeTitle}
                  </span>
                  <span className="mono-num text-emerald-brand font-bold">{pct}%</span>
                </div>
                <div className="h-2 rounded-full bg-navy-800 overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-indigo-brand to-emerald-brand rounded-full transition-all duration-700"
                    style={{ width: `${pct}%` }}
                  />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="animate-fade-up delay-2 card-pro rounded-card p-5 space-y-3">
        <h2 className="font-display font-semibold text-white text-lg">Recent Squad Activity</h2>
        {[
          { user: 'Maya R.', init: 'MR', lift: 'Back Squat PR 95 kg × 5', squad: '5AM Barbell Club', time: '12m ago', col: 'from-emerald-brand to-cyan-400 text-emerald-ink' },
          { user: 'Dev K.', init: 'DK', lift: 'Pull Day B · 6,120 kg volume', squad: 'Home Gym Builders', time: '1h ago', col: 'from-indigo-brand to-purple-500 text-white' },
          { user: 'Sam T.', init: 'ST', lift: 'Kettlebell Swing 10×15 @ 24 kg', squad: 'Run & Lift Collective', time: '3h ago', col: 'from-teal-400 to-emerald-brand text-emerald-ink' },
        ].map((item) => (
          <div key={item.user} className="flex items-center gap-3 p-3.5 rounded-btn bg-navy-950 border border-navy-800 hover:border-emerald-brand/30 transition text-sm">
            <div className={`w-9 h-9 rounded-full bg-gradient-to-br ${item.col} font-display font-bold text-xs flex items-center justify-center shrink-0`}>
              {item.init}
            </div>
            <div className="min-w-0">
              <div>
                <strong className="text-white">{item.user}</strong>{' '}
                <span className="text-ink-body">logged</span>{' '}
                <span className="mono-num text-emerald-brand">{item.lift}</span>
              </div>
              <div className="text-xs text-ink-muted mt-0.5">{item.squad} · {item.time}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
