import React, { useState } from 'react';
import {
  ShieldCheck,
  Download,
  Users,
  Flame,
  CheckCircle2,
  Sparkles,
  ExternalLink,
  X,
  AlertCircle,
} from 'lucide-react';
import { isSupabaseConfigured, startGoogleOAuth } from '../lib/supabase';

function GoogleIcon() {
  return (
    <svg viewBox="0 0 24 24" className="w-5 h-5 shrink-0" aria-hidden="true">
      <path
        fill="#4285F4"
        d="M23.49 12.27c0-.8-.07-1.6-.22-2.37H12v4.49h6.45a5.52 5.52 0 0 1-2.39 3.62v3h3.87c2.26-2.08 3.56-5.15 3.56-8.74Z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.24 0 5.95-1.07 7.93-2.9l-3.87-3a7.17 7.17 0 0 1-10.67-3.77H1.4v3.09A12 12 0 0 0 12 24Z"
      />
      <path
        fill="#FBBC05"
        d="M5.39 14.33a7.2 7.2 0 0 1 0-4.66V6.58H1.4a12 12 0 0 0 0 10.84l3.99-3.09Z"
      />
      <path
        fill="#EA4335"
        d="M12 4.75c1.76 0 3.34.61 4.58 1.8l3.44-3.44C17.94 1.19 15.23 0 12 0A12 12 0 0 0 1.4 6.58l3.99 3.09A7.16 7.16 0 0 1 12 4.75Z"
      />
    </svg>
  );
}

export const LandingScreen: React.FC = () => {
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [authStatus, setAuthStatus] = useState<string | null>(null);

  const handleGoogleVerify = () => {
    setAuthStatus(null);
    const started = startGoogleOAuth();
    if (!started) {
      setAuthStatus(
        'Google verification requires Supabase OAuth keys (VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY) with the Google provider enabled in your Supabase dashboard.'
      );
    }
  };

  return (
    <div className="min-h-screen bg-navy-950 bg-grid text-ink-body relative overflow-hidden">
      {/* Animated Ambient Gradient Orbs */}
      <div className="pointer-events-none absolute -top-28 right-[-80px] w-[560px] h-[560px] rounded-full bg-emerald-brand/15 blur-[110px] animate-pulse-soft" />
      <div className="pointer-events-none absolute bottom-[-120px] -left-24 w-[520px] h-[520px] rounded-full bg-indigo-brand/15 blur-[110px] animate-pulse-soft delay-2" />

      <div className="relative max-w-6xl mx-auto px-5 sm:px-8 py-7">
        {/* Top Nav — Direct Open App option removed */}
        <header className="flex items-center justify-between mb-12 lg:mb-16 animate-fade-up">
          <div className="flex items-center gap-3">
            <div className="relative">
              <div className="absolute inset-0 bg-emerald-brand/30 blur-md rounded-xl" />
              <img src="/assets/svg/fitforall-logo.svg" alt="FitForAll logo" className="relative w-10 h-10 rounded-xl" />
            </div>
            <div>
              <span className="font-display font-bold text-xl text-white block leading-none">FitForAll</span>
              <span className="mono-num text-[10px] text-emerald-brand tracking-wider">OPEN FITNESS PWA</span>
            </div>
          </div>
        </header>

        {/* Hero Split */}
        <div className="grid lg:grid-cols-[1.02fr_0.98fr] gap-12 lg:gap-14 items-center">
          <div>
            <span className="animate-fade-up inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold mono-num bg-emerald-brand/12 text-emerald-brand border border-emerald-brand/35 mb-6">
              <Sparkles className="w-3.5 h-3.5" />
              100% Free · 397 Exercises · Offline-First
            </span>
            <h1 className="animate-fade-up delay-1 font-display font-bold text-white text-5xl sm:text-6xl lg:text-[4.25rem] tracking-tight leading-[1.02] mb-5">
              FitForAll
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-emerald-brand via-teal-300 to-indigo-400 text-2xl sm:text-3xl font-semibold mt-3 tracking-normal">
                Built for serious lifters &amp; everyday athletes.
              </span>
            </h1>
            <p className="animate-fade-up delay-2 text-lg text-ink-body max-w-lg leading-relaxed mb-8">
              Log lifts, build routines, track progress. No paywalls. No ads. Forever.
            </p>

            {/* Only Create Account with Google Verification */}
            <div className="animate-fade-up delay-3 flex flex-wrap gap-3 mb-9">
              <button
                type="button"
                onClick={() => {
                  setAuthStatus(null);
                  setAuthModalOpen(true);
                }}
                className="btn-shimmer inline-flex items-center justify-center gap-2.5 min-h-[54px] px-7 rounded-btn bg-emerald-brand hover:bg-emerald-hover text-emerald-ink font-bold shadow-glow-emerald active:scale-[0.98] transition"
              >
                <GoogleIcon />
                Create Account
              </button>
            </div>

            <div className="animate-fade-up delay-4 flex flex-wrap gap-2.5">
              <span className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full text-xs font-semibold bg-navy-900/80 border border-navy-800 text-white">
                <ShieldCheck className="w-4 h-4 text-emerald-brand" />
                Offline-first
              </span>
              <span className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full text-xs font-semibold bg-navy-900/80 border border-navy-800 text-white">
                <Download className="w-4 h-4 text-emerald-brand" />
                Your data, your export
              </span>
              <span className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full text-xs font-semibold bg-navy-900/80 border border-navy-800 text-white">
                <Users className="w-4 h-4 text-indigo-brand" />
                Community squads
              </span>
            </div>
          </div>

          {/* Floating Hero Visual Showcase */}
          <div className="relative animate-fade-up delay-2">
            <div className="glass-card p-3 rounded-2xl animate-float relative">
              <img
                src="/assets/svg/hero-isometric.svg"
                alt="Athletes checking workout stats on laptops and tablets in a modern gym"
                className="w-full h-auto rounded-xl border border-navy-800"
              />
            </div>

            <div className="hidden sm:flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl glass-card absolute -top-5 -left-6 animate-float-delay">
              <span className="w-9 h-9 rounded-lg bg-emerald-brand/15 text-emerald-brand flex items-center justify-center">
                <Flame className="w-4 h-4" />
              </span>
              <div>
                <div className="mono-num text-sm font-bold text-white leading-tight">14 Days</div>
                <div className="text-[10px] text-ink-muted">Active Streak</div>
              </div>
            </div>

            <div className="hidden sm:flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl glass-card absolute -bottom-5 -right-4 animate-float">
              <span className="w-9 h-9 rounded-lg bg-indigo-brand/15 text-indigo-300 flex items-center justify-center">
                <CheckCircle2 className="w-4 h-4" />
              </span>
              <div>
                <div className="mono-num text-sm font-bold text-white leading-tight">$0 Forever</div>
                <div className="text-[10px] text-ink-muted">No Ads · No Tiers</div>
              </div>
            </div>
          </div>
        </div>

        {/* Highlights Strip */}
        <div className="grid sm:grid-cols-3 gap-4 mt-16 lg:mt-24 animate-fade-up delay-4">
          {[
            { num: '397', label: 'Exercises Included', sub: 'Chest, Back, Legs, Arms, Core & more' },
            { num: '0ms', label: 'Offline Logging', sub: 'IndexedDB queue syncs when back online' },
            { num: '100%', label: 'Data Ownership', sub: 'One-click JSON & CSV export anytime' },
          ].map((stat) => (
            <div key={stat.label} className="card-pro rounded-card p-5">
              <div className="mono-num text-3xl font-bold text-emerald-brand">{stat.num}</div>
              <div className="font-display font-semibold text-white mt-1">{stat.label}</div>
              <div className="text-xs text-ink-muted mt-0.5">{stat.sub}</div>
            </div>
          ))}
        </div>

        {/* Static (non-clickable) Visual Feature Showcase */}
        <section className="mt-16 lg:mt-24 space-y-6 animate-fade-up delay-4">
          <div className="text-center max-w-2xl mx-auto">
            <span className="mono-num text-xs uppercase tracking-widest text-emerald-brand font-semibold">
              Designed for the Gym Floor
            </span>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-white mt-2">
              Everything you need. Zero clutter.
            </h2>
          </div>
          <div className="grid md:grid-cols-3 gap-5">
            {[
              {
                img: '/assets/svg/builder-banner.svg',
                title: 'Weekly Program Builder',
                desc: 'Plan Mon–Sun routines with supersets, custom weights, and Public/Private toggles.',
              },
              {
                img: '/assets/svg/progress-hero.svg',
                title: '90-Day Progress Trends',
                desc: 'Visualize volume, max weight, and reps with animated sparklines and open exports.',
              },
              {
                img: '/assets/svg/squads-banner.svg',
                title: 'Accountability Squads',
                desc: 'Train alongside clubs, track shared monthly challenges, and celebrate PRs.',
              },
            ].map((item) => (
              <div key={item.title} className="text-left card-pro rounded-card overflow-hidden">
                <div className="overflow-hidden border-b border-navy-800">
                  <img src={item.img} alt={item.title} className="w-full h-36 object-cover" />
                </div>
                <div className="p-5">
                  <h3 className="font-display font-semibold text-white text-lg">{item.title}</h3>
                  <p className="text-xs text-ink-muted mt-1.5 leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Footer Credit */}
        <footer className="mt-16 pt-8 border-t border-navy-800 flex flex-wrap items-center justify-between gap-4 text-xs text-ink-muted">
          <div className="flex items-center gap-2.5">
            <img src="/assets/svg/fitforall-logo.svg" alt="" className="w-6 h-6 rounded-md" />
            <span>FitForAll · 100% Free Forever · No Ads · No Paywalls</span>
          </div>
          <a
            href="https://braincordsolutions.netlify.app/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-ink-body hover:text-emerald-brand font-medium transition"
          >
            Created by{' '}
            <span className="text-white font-semibold underline decoration-emerald-brand/50 underline-offset-4">
              Braincord Solutions
            </span>
            <ExternalLink className="w-3.5 h-3.5 text-emerald-brand" />
          </a>
        </footer>
      </div>

      {/* Google Verification Modal */}
      {authModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="animate-scale-pop w-full max-w-md card-pro rounded-card p-6 space-y-5">
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <img src="/assets/svg/fitforall-logo.svg" alt="FitForAll" className="w-10 h-10 rounded-xl" />
                <div>
                  <h3 className="font-display font-bold text-white text-xl">Create Account</h3>
                  <p className="text-xs text-ink-muted">Verify your identity with Google to continue</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setAuthModalOpen(false)}
                aria-label="Close modal"
                className="p-2 rounded-btn hover:bg-navy-850 text-ink-muted hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <button
              type="button"
              onClick={handleGoogleVerify}
              className="w-full min-h-[52px] px-5 rounded-btn bg-white hover:bg-slate-100 text-slate-900 font-semibold text-sm flex items-center justify-center gap-3 shadow-lg active:scale-[0.98] transition"
            >
              <GoogleIcon />
              Continue with Google
            </button>

            <div className="text-[11px] text-ink-muted flex items-center gap-2 justify-center">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-brand shrink-0" />
              <span>Secured by Supabase Auth (Google OAuth 2.0)</span>
            </div>

            {authStatus && (
              <div className="p-3.5 rounded-btn bg-warning/10 border border-warning/40 text-xs text-amber-200 flex gap-2.5 leading-relaxed">
                <AlertCircle className="w-4 h-4 text-warning shrink-0 mt-0.5" />
                <div>
                  <p>{authStatus}</p>
                  {!isSupabaseConfigured && (
                    <p className="mt-2 mono-num text-[11px] text-ink-body">
                      Supabase Dashboard → Authentication → Providers → Google → Enable, then set{' '}
                      <span className="text-white">VITE_SUPABASE_URL</span> &amp;{' '}
                      <span className="text-white">VITE_SUPABASE_ANON_KEY</span> in <span className="text-white">.env</span>.
                    </p>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
