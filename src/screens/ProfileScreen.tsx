import React from 'react';
import { Download, Trash2, Sun, Moon, Monitor, ExternalLink } from 'lucide-react';
import type { Profile, Program, ThemeMode, WorkoutLog } from '../types';
import { exportAsCSV, exportAsJSON } from '../lib/export';

interface Props {
  profile: Profile;
  programs: Program[];
  logs: WorkoutLog[];
  onUpdateProfile: (p: Profile) => void;
  onResetAll: () => void;
}

export const ProfileScreen: React.FC<Props> = ({ profile, programs, logs, onUpdateProfile, onResetAll }) => {
  const initials = profile.displayName
    .split(' ')
    .map((n) => n[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div className="bg-navy-900 border border-navy-800 rounded-card p-6 shadow-card flex flex-wrap items-center gap-5">
        <div className="w-16 h-16 rounded-full bg-gradient-to-br from-emerald-brand to-indigo-brand flex items-center justify-center font-display font-bold text-2xl text-emerald-ink shrink-0">
          {initials || 'FF'}
        </div>
        <div className="flex-1 min-w-[200px]">
          <input
            type="text"
            value={profile.displayName}
            onChange={(e) => onUpdateProfile({ ...profile, displayName: e.target.value })}
            className="bg-transparent font-display font-bold text-2xl text-white border-b border-transparent focus:border-emerald-brand focus:outline-none w-full"
          />
          <div className="flex flex-wrap gap-2 mt-2">
            <span className="text-xs px-3 py-1 rounded-full bg-emerald-brand/15 text-emerald-brand font-semibold">
              {profile.goal}
            </span>
            {profile.equipment.map((eq) => (
              <span key={eq} className="text-xs px-3 py-1 rounded-full bg-navy-850 text-ink-body font-medium">
                {eq}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="grid sm:grid-cols-2 gap-5">
        {/* Data Export */}
        <div className="bg-navy-900 border border-navy-800 rounded-card p-5 shadow-card space-y-3">
          <h3 className="font-display font-semibold text-white">Your Data, Your Export</h3>
          <p className="text-xs text-ink-muted">Download every workout log, set, and routine in open formats anytime.</p>
          <div className="flex gap-2">
            <button
              onClick={() => exportAsJSON(profile, programs, logs)}
              className="flex-1 min-h-[44px] rounded-btn border border-navy-800 hover:border-emerald-brand text-white text-sm font-semibold inline-flex items-center justify-center gap-2 transition"
            >
              <Download className="w-4 h-4 text-emerald-brand" /> JSON
            </button>
            <button
              onClick={() => exportAsCSV(logs)}
              className="flex-1 min-h-[44px] rounded-btn border border-navy-800 hover:border-emerald-brand text-white text-sm font-semibold inline-flex items-center justify-center gap-2 transition"
            >
              <Download className="w-4 h-4 text-emerald-brand" /> CSV
            </button>
          </div>
        </div>

        {/* Theme Switcher */}
        <div className="bg-navy-900 border border-navy-800 rounded-card p-5 shadow-card space-y-3">
          <h3 className="font-display font-semibold text-white">Appearance</h3>
          <div className="grid grid-cols-3 gap-2">
            {(
              [
                { id: 'dark', label: 'Dark', Icon: Moon },
                { id: 'light', label: 'Light', Icon: Sun },
                { id: 'system', label: 'System', Icon: Monitor },
              ] as { id: ThemeMode; label: string; Icon: React.ComponentType<{ className?: string }> }[]
            ).map(({ id, label, Icon }) => (
              <button
                key={id}
                onClick={() => onUpdateProfile({ ...profile, theme: id })}
                className={`min-h-[44px] rounded-btn border text-xs font-semibold flex items-center justify-center gap-1.5 transition ${
                  profile.theme === id
                    ? 'bg-emerald-brand text-emerald-ink border-emerald-brand'
                    : 'bg-navy-950 border-navy-800 text-ink-body hover:text-white'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                {label}
              </button>
            ))}
          </div>
        </div>

        {/* Workout Reminder */}
        <div className="bg-navy-900 border border-navy-800 rounded-card p-5 shadow-card space-y-3">
          <h3 className="font-display font-semibold text-white">Workout Reminder</h3>
          <input
            type="time"
            value={profile.reminderTime}
            onChange={(e) => onUpdateProfile({ ...profile, reminderTime: e.target.value })}
            className="w-full min-h-[46px] px-4 rounded-btn bg-navy-950 border border-navy-800 text-white mono-num focus:outline-none focus:border-emerald-brand"
          />
        </div>

        {/* Danger Zone */}
        <div className="bg-navy-900 border border-danger/40 rounded-card p-5 shadow-card space-y-3">
          <h3 className="font-display font-semibold text-red-400">Danger Zone</h3>
          <p className="text-xs text-ink-muted">Clear all local IndexedDB workout logs and reset preferences.</p>
          <button
            onClick={() => {
              if (window.confirm('Delete all local FitForAll data? Export JSON/CSV first if needed.')) {
                onResetAll();
              }
            }}
            className="w-full min-h-[44px] rounded-btn border border-danger/60 text-red-400 hover:bg-danger/10 text-sm font-semibold inline-flex items-center justify-center gap-2 transition"
          >
            <Trash2 className="w-4 h-4" />
            Delete Account / Local Data
          </button>
        </div>
      </div>

      {/* Creator Credit Card */}
      <div className="card-pro rounded-card p-5 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3.5">
          <img src="/assets/svg/fitforall-logo.svg" alt="FitForAll" className="w-10 h-10 rounded-xl" />
          <div>
            <div className="font-display font-semibold text-white">FitForAll</div>
            <div className="text-xs text-ink-muted">100% free, open-source-friendly workout tracker · No ads</div>
          </div>
        </div>
        <a
          href="https://braincordsolutions.netlify.app/"
          target="_blank"
          rel="noopener noreferrer"
          className="min-h-[42px] px-4 rounded-btn border border-emerald-brand/40 bg-emerald-brand/10 hover:bg-emerald-brand/20 text-emerald-brand text-sm font-semibold inline-flex items-center gap-2 transition"
        >
          Created by Braincord Solutions
          <ExternalLink className="w-4 h-4" />
        </a>
      </div>
    </div>
  );
};
