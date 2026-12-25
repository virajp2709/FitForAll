import React from 'react';
import {
  Dumbbell,
  Flame,
  HeartPulse,
  Activity,
  Zap,
  Shield,
  SlidersHorizontal,
  Sparkles,
} from 'lucide-react';
import type { EquipmentType, MuscleGroup } from '../types';

interface Props {
  muscle: MuscleGroup;
  equipment: EquipmentType;
  label?: string;
  size?: 'card' | 'hero';
}

const MUSCLE_THEME: Record<MuscleGroup, { from: string; to: string; accent: string; ring: string }> = {
  Chest: { from: 'from-[#0C2F2C]', to: 'to-[#0D1424]', accent: '#00D9A5', ring: 'rgba(0,217,165,0.22)' },
  Shoulders: { from: 'from-[#1F1E4A]', to: 'to-[#0D1424]', accent: '#818CF8', ring: 'rgba(129,140,248,0.22)' },
  Biceps: { from: 'from-[#132945]', to: 'to-[#0D1424]', accent: '#38BDF8', ring: 'rgba(56,189,248,0.22)' },
  Triceps: { from: 'from-[#1D244B]', to: 'to-[#0D1424]', accent: '#6366F1', ring: 'rgba(99,102,241,0.22)' },
  Legs: { from: 'from-[#0B2D38]', to: 'to-[#0D1424]', accent: '#2DD4BF', ring: 'rgba(45,212,191,0.22)' },
  Back: { from: 'from-[#162145]', to: 'to-[#0D1424]', accent: '#00D9A5', ring: 'rgba(0,217,165,0.2)' },
  Glutes: { from: 'from-[#1B2246]', to: 'to-[#0D1424]', accent: '#34D399', ring: 'rgba(52,211,153,0.22)' },
  Abs: { from: 'from-[#2A2416]', to: 'to-[#0D1424]', accent: '#FBBF24', ring: 'rgba(251,191,36,0.2)' },
  Calves: { from: 'from-[#0F2C33]', to: 'to-[#0D1424]', accent: '#22D3EE', ring: 'rgba(34,211,238,0.2)' },
  Forearms: { from: 'from-[#1A263C]', to: 'to-[#0D1424]', accent: '#60A5FA', ring: 'rgba(96,165,250,0.2)' },
  Neck: { from: 'from-[#23203E]', to: 'to-[#0D1424]', accent: '#A78BFA', ring: 'rgba(167,139,250,0.2)' },
  Cardio: { from: 'from-[#2A1D35]', to: 'to-[#0D1424]', accent: '#00D9A5', ring: 'rgba(0,217,165,0.24)' },
};

function renderEquipmentIcon(equipment: EquipmentType, color: string, sizeClass: string) {
  const props = { className: sizeClass, style: { color } };
  if (equipment === 'Barbell' || equipment === 'Dumbbells' || equipment === 'Smith Machine') {
    return <Dumbbell {...props} />;
  }
  if (equipment === 'Kettlebells') return <Flame {...props} />;
  if (equipment === 'Cable' || equipment === 'Machine') return <SlidersHorizontal {...props} />;
  if (equipment === 'Band') return <Zap {...props} />;
  if (equipment === 'Bodyweight') return <Activity {...props} />;
  if (equipment === 'Other') return <Shield {...props} />;
  return <Sparkles {...props} />;
}

export const ExerciseVisual: React.FC<Props> = ({ muscle, equipment, label, size = 'card' }) => {
  const theme = MUSCLE_THEME[muscle];
  const isHero = size === 'hero';
  const Icon = muscle === 'Cardio'
    ? <HeartPulse className={isHero ? 'w-11 h-11' : 'w-8 h-8'} style={{ color: theme.accent }} />
    : renderEquipmentIcon(equipment, theme.accent, isHero ? 'w-11 h-11' : 'w-8 h-8');

  return (
    <div
      className={`relative overflow-hidden bg-gradient-to-br ${theme.from} ${theme.to} ${
        isHero ? 'h-48 sm:h-56 w-full' : 'aspect-video rounded-btn border border-navy-800'
      } flex items-center justify-center group`}
    >
      {/* Subtle diagonal grid lines */}
      <svg className="absolute inset-0 w-full h-full opacity-20" aria-hidden="true">
        <defs>
          <pattern id={`pat-${muscle}-${size}`} width="24" height="24" patternUnits="userSpaceOnUse">
            <path d="M 24 0 L 0 0 0 24" fill="none" stroke={theme.accent} strokeWidth="0.6" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#pat-${muscle}-${size})`} />
      </svg>

      {/* Ambient radial glow */}
      <div
        className="absolute w-32 h-32 rounded-full blur-2xl opacity-35 transition-transform duration-500 group-hover:scale-125"
        style={{ background: theme.accent }}
      />

      {/* Concentric geometric ring */}
      <div
        className={`relative z-10 rounded-full flex items-center justify-center border transition-all duration-300 group-hover:scale-110 ${
          isHero ? 'w-24 h-24' : 'w-16 h-16'
        }`}
        style={{
          background: 'rgba(11, 15, 25, 0.7)',
          borderColor: theme.accent,
          boxShadow: `0 0 28px ${theme.ring}`,
        }}
      >
        <div
          className="absolute inset-0 rounded-full opacity-0 group-hover:opacity-100 animate-pulse-ring border"
          style={{ borderColor: theme.accent }}
        />
        {Icon}
      </div>

      {/* Decorative wave arc bottom */}
      <svg
        viewBox="0 0 320 48"
        className="absolute bottom-0 inset-x-0 w-full h-10 opacity-30 pointer-events-none"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          d="M0,28 C60,8 120,44 190,22 C245,6 285,34 320,18 L320,48 L0,48 Z"
          fill={theme.accent}
        />
      </svg>

      {/* Top-left muscle pill */}
      <span
        className="absolute top-2.5 left-2.5 z-10 mono-num text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-full backdrop-blur-sm border"
        style={{
          color: theme.accent,
          background: 'rgba(11, 15, 25, 0.65)',
          borderColor: `${theme.accent}55`,
        }}
      >
        {muscle}
      </span>

      {/* Optional bottom-right label */}
      {label && (
        <span className="absolute bottom-2.5 right-2.5 z-10 mono-num text-[10px] px-2 py-0.5 rounded bg-navy-950/75 border border-white/10 text-ink-body backdrop-blur-sm">
          {label}
        </span>
      )}
    </div>
  );
};
