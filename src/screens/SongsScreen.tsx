import React from 'react';
import { Music, ExternalLink, Play, Minimize2, Maximize2, Headphones } from 'lucide-react';
import type { RouteKey } from '../types';

export const SPOTIFY_PLAYLIST_URL =
  'https://open.spotify.com/playlist/2SM6rniZl84fEyMCB5KMQB?si=6Q5VMawhTJSjWtWpylwQng';
export const SPOTIFY_EMBED_URL =
  'https://open.spotify.com/embed/playlist/2SM6rniZl84fEyMCB5KMQB?utm_source=generator&theme=0';

interface Props {
  onNavigate: (r: RouteKey) => void;
  miniPlayerDocked: boolean;
  onToggleMiniPlayer: () => void;
}

const EQ_BARS = [42, 76, 58, 92, 64, 88, 46, 74, 96, 54, 80, 62];

export const SongsScreen: React.FC<Props> = ({
  onNavigate,
  miniPlayerDocked,
  onToggleMiniPlayer,
}) => {
  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Animated Music Hero Banner */}
      <div className="animate-fade-up relative overflow-hidden rounded-card border border-navy-800 bg-gradient-to-br from-[#0F2429] via-[#131B30] to-navy-950 p-6 sm:p-8 shadow-card">
        <div className="pointer-events-none absolute -right-12 -top-12 w-60 h-60 rounded-full bg-emerald-brand/15 blur-3xl animate-pulse-soft" />
        <div className="pointer-events-none absolute -left-12 -bottom-12 w-52 h-52 rounded-full bg-indigo-brand/15 blur-3xl animate-pulse-soft delay-2" />

        <div className="relative flex flex-wrap items-center justify-between gap-6">
          <div className="max-w-lg">
            <span className="inline-flex items-center gap-1.5 mono-num text-[11px] font-semibold text-emerald-brand bg-emerald-brand/15 border border-emerald-brand/30 px-2.5 py-1 rounded-full mb-3">
              <Headphones className="w-3.5 h-3.5" />
              WORKOUT PLAYLIST · PLAY IN-APP
            </span>
            <h1 className="font-display font-bold text-2xl sm:text-3xl text-white flex items-center gap-2.5">
              <Music className="w-7 h-7 text-emerald-brand" />
              Songs
            </h1>
            <p className="text-sm text-ink-body mt-1.5">
              Listen to your gym playlist directly inside FitForAll — no need to switch apps while lifting.
            </p>
            <div className="flex flex-wrap gap-2.5 mt-4">
              <button
                type="button"
                onClick={onToggleMiniPlayer}
                className="min-h-[42px] px-4 rounded-btn border border-emerald-brand/40 bg-emerald-brand/10 hover:bg-emerald-brand/20 text-emerald-brand text-xs font-semibold inline-flex items-center gap-2 transition"
              >
                {miniPlayerDocked ? (
                  <>
                    <Maximize2 className="w-3.5 h-3.5" />
                    Docked Mini Player Active
                  </>
                ) : (
                  <>
                    <Minimize2 className="w-3.5 h-3.5" />
                    Keep Playing in Mini Player
                  </>
                )}
              </button>
              <button
                type="button"
                onClick={() => onNavigate('workout')}
                className="btn-shimmer min-h-[42px] px-4 rounded-btn bg-emerald-brand hover:bg-emerald-hover text-emerald-ink text-xs font-bold inline-flex items-center gap-1.5 shadow-glow-emerald transition"
              >
                <Play className="w-3.5 h-3.5 fill-current" />
                Start Workout
              </button>
              <a
                href={SPOTIFY_PLAYLIST_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[42px] px-4 rounded-btn border border-navy-800 bg-navy-900/80 hover:border-slate-500 text-white text-xs font-semibold inline-flex items-center gap-1.5 transition"
              >
                Open in Spotify
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* Animated Equalizer Bars Visual */}
          <div className="hidden sm:flex items-end gap-1.5 h-20 px-4 py-3 rounded-2xl glass-card" aria-hidden="true">
            {EQ_BARS.map((h, i) => (
              <span
                key={i}
                style={{
                  height: `${h}%`,
                  animationDelay: `${i * 120}ms`,
                  animationDuration: `${1.1 + (i % 4) * 0.25}s`,
                }}
                className="w-2 rounded-full bg-gradient-to-t from-indigo-brand via-emerald-brand to-teal-300 animate-pulse"
              />
            ))}
          </div>
        </div>
      </div>

      {/* Embedded Spotify Playlist Player */}
      <div className="animate-fade-up delay-1 card-pro rounded-card p-3 sm:p-4">
        {miniPlayerDocked ? (
          <div className="py-12 px-4 text-center space-y-3">
            <div className="w-14 h-14 mx-auto rounded-full bg-emerald-brand/15 border border-emerald-brand/40 text-emerald-brand flex items-center justify-center">
              <Music className="w-6 h-6" />
            </div>
            <h2 className="font-display font-semibold text-white text-lg">Playing in the Docked Mini Player</h2>
            <p className="text-sm text-ink-muted max-w-md mx-auto">
              Switch to your Live Workout Logger, Dashboard, or Exercises — the Spotify player stays docked in the corner so your music never stops.
            </p>
            <button
              type="button"
              onClick={onToggleMiniPlayer}
              className="min-h-[42px] px-5 rounded-btn border border-navy-800 bg-navy-950 hover:border-emerald-brand text-white text-xs font-semibold inline-flex items-center gap-2 transition"
            >
              <Maximize2 className="w-3.5 h-3.5 text-emerald-brand" />
              Expand Full Playlist Player
            </button>
          </div>
        ) : (
          <iframe
            title="FitForAll Workout Songs — Spotify Playlist"
            src={SPOTIFY_EMBED_URL}
            width="100%"
            height="520"
            frameBorder="0"
            allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
            loading="lazy"
            className="rounded-xl w-full bg-[#121212]"
          />
        )}
        <p className="text-[11px] text-ink-muted mt-3 px-1">
          Playback runs directly inside this page via Spotify’s official embedded player. Sign in to Spotify in your browser for full tracks (otherwise Spotify plays 30-second previews).
        </p>
      </div>
    </div>
  );
};
