import type { DayKey, Exercise, Profile, Program, Squad, WorkoutLog } from '../types';
import { EXERCISE_CATALOG } from './exercisesCatalog';

export const DAYS: DayKey[] = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

export const EXERCISES: Exercise[] = EXERCISE_CATALOG;

export const DEFAULT_PROFILE: Profile = {
  id: 'guest-local',
  displayName: 'Alex Patel',
  goal: 'Hypertrophy',
  equipment: ['Barbell', 'Dumbbells'],
  reminderTime: '07:00',
  theme: 'dark',
  onboarded: false,
};

export const DEFAULT_PROGRAM: Program = {
  id: 'prog-upper-lower',
  title: '4-Day Upper / Lower Hypertrophy',
  isPublic: true,
  updatedAt: new Date().toISOString(),
  days: {
    Mon: [
      { id: 's1', exerciseId: 'ex-bench', exerciseName: 'Bench Press', sets: 4, reps: '6-8', weightKg: 80 },
      { id: 's2', exerciseId: 'ex-incline-db', exerciseName: 'Incline Dumbbell Press', sets: 3, reps: '10', weightKg: 26, superset: true },
    ],
    Tue: [
      { id: 's3', exerciseId: 'ex-squat', exerciseName: 'Squat', sets: 4, reps: '5-6', weightKg: 110 },
      { id: 's4', exerciseId: 'ex-rdl', exerciseName: 'Romanian Deadlift', sets: 3, reps: '8', weightKg: 90 },
    ],
    Wed: [],
    Thu: [
      { id: 's5', exerciseId: 'ex-ohp', exerciseName: 'Overhead Press', sets: 3, reps: '8', weightKg: 50 },
      { id: 's6', exerciseId: 'ex-pullup', exerciseName: 'Weighted Pull-Up', sets: 3, reps: '8', weightKg: 10, superset: true },
    ],
    Fri: [
      { id: 's7', exerciseId: 'ex-split-squat', exerciseName: 'Bulgarian Split Squat', sets: 3, reps: '10', weightKg: 22 },
      { id: 's8', exerciseId: 'ex-kb-swing', exerciseName: 'Kettlebell Swing', sets: 4, reps: '15', weightKg: 24 },
    ],
    Sat: [],
    Sun: [],
  },
};

export const DEFAULT_SQUADS: Squad[] = [
  {
    id: 'sq-1',
    name: '5AM Barbell Club',
    members: 42,
    goalTag: 'Strength',
    description: 'Early risers sharing squat form checks, progressive overload logs, and honest PRs.',
    challengeTitle: 'Consistent 20 Sessions',
    challengeCurrent: 18,
    challengeTarget: 20,
    joined: false,
  },
  {
    id: 'sq-2',
    name: 'Home Gym Builders',
    members: 68,
    goalTag: 'Hypertrophy',
    description: 'Minimalist barbell, dumbbell, and kettlebell routines with zero fluff.',
    challengeTitle: '100,000 kg Monthly Club',
    challengeCurrent: 74500,
    challengeTarget: 100000,
    joined: true,
  },
  {
    id: 'sq-3',
    name: 'Run & Lift Collective',
    members: 29,
    goalTag: 'General Health',
    description: 'Balanced conditioning and strength training for lifelong athletic health.',
    challengeTitle: '12-Week Streak Goal',
    challengeCurrent: 9,
    challengeTarget: 12,
    joined: false,
  },
];

export const INITIAL_SAMPLE_LOGS: WorkoutLog[] = [
  { id: 'seed-1', exerciseId: 'ex-bench', exerciseName: 'Bench Press', setNumber: 1, weightKg: 75, reps: 8, rpe: 7.5, loggedAt: daysAgo(21), synced: true },
  { id: 'seed-2', exerciseId: 'ex-squat', exerciseName: 'Squat', setNumber: 1, weightKg: 105, reps: 6, rpe: 8, loggedAt: daysAgo(14), synced: true },
  { id: 'seed-3', exerciseId: 'ex-bench', exerciseName: 'Bench Press', setNumber: 1, weightKg: 77.5, reps: 8, rpe: 8, loggedAt: daysAgo(10), synced: true },
  { id: 'seed-4', exerciseId: 'ex-rdl', exerciseName: 'Romanian Deadlift', setNumber: 1, weightKg: 90, reps: 8, rpe: 8, loggedAt: daysAgo(5), synced: true },
  { id: 'seed-5', exerciseId: 'ex-squat', exerciseName: 'Squat', setNumber: 1, weightKg: 110, reps: 5, rpe: 8.5, loggedAt: daysAgo(2), synced: true },
  { id: 'seed-6', exerciseId: 'ex-bench', exerciseName: 'Bench Press', setNumber: 1, weightKg: 80, reps: 8, rpe: 7.5, loggedAt: daysAgo(1), synced: true },
];

function daysAgo(n: number): string {
  const d = new Date();
  d.setDate(d.getDate() - n);
  return d.toISOString();
}
