export type GoalType = 'Strength' | 'Hypertrophy' | 'Fat Loss' | 'General Health';
export type EquipmentType =
  | 'Barbell'
  | 'Dumbbells'
  | 'Kettlebells'
  | 'Cable'
  | 'Machine'
  | 'Band'
  | 'Smith Machine'
  | 'Bodyweight'
  | 'Other';

export type MuscleGroup =
  | 'Chest'
  | 'Shoulders'
  | 'Biceps'
  | 'Triceps'
  | 'Legs'
  | 'Back'
  | 'Glutes'
  | 'Abs'
  | 'Calves'
  | 'Forearms'
  | 'Neck'
  | 'Cardio';

export type ThemeMode = 'dark' | 'light' | 'system';

export type RouteKey =
  | 'landing'
  | 'onboarding'
  | 'dashboard'
  | 'workout'
  | 'exercises'
  | 'exercise-detail'
  | 'builder'
  | 'progress'
  | 'squads'
  | 'profile'
  | 'songs';

export interface Profile {
  id: string;
  displayName: string;
  goal: GoalType;
  equipment: EquipmentType[];
  reminderTime: string;
  theme: ThemeMode;
  onboarded: boolean;
}

export interface Exercise {
  id: string;
  slug: string;
  name: string;
  primaryMuscle: MuscleGroup;
  secondaryMuscles: string[];
  equipment: EquipmentType;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  description: string;
  videoUrl: string | null;
  howTo: string[];
  commonMistakes: string[];
  mapView: 'front' | 'back';
}

export interface WorkoutLog {
  id: string; // Client-generated UUID for conflict-free sync
  exerciseId: string;
  exerciseName: string;
  setNumber: number;
  weightKg: number;
  reps: number;
  rpe: number;
  loggedAt: string; // ISO string
  synced: boolean;
}

export type DayKey = 'Mon' | 'Tue' | 'Wed' | 'Thu' | 'Fri' | 'Sat' | 'Sun';

export interface ProgramSlot {
  id: string;
  exerciseId: string;
  exerciseName: string;
  sets: number;
  reps: string;
  weightKg: number;
  superset?: boolean;
}

export interface Program {
  id: string;
  title: string;
  isPublic: boolean;
  days: Record<DayKey, ProgramSlot[]>;
  updatedAt: string;
}

export interface Squad {
  id: string;
  name: string;
  members: number;
  goalTag: GoalType;
  description: string;
  challengeTitle: string;
  challengeCurrent: number;
  challengeTarget: number;
  joined: boolean;
}
