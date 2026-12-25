import type { Profile, Program, WorkoutLog } from '../types';

function triggerDownload(filename: string, content: string, mime: string) {
  const blob = new Blob([content], { type: mime });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}

export function exportAsJSON(profile: Profile, programs: Program[], logs: WorkoutLog[]) {
  const payload = {
    app: 'FitForAll',
    exportedAt: new Date().toISOString(),
    profile,
    programs,
    workout_logs: logs,
  };
  triggerDownload('fitforall-export.json', JSON.stringify(payload, null, 2), 'application/json');
}

export function exportAsCSV(logs: WorkoutLog[]) {
  const header = ['id', 'logged_at', 'exercise_name', 'set_number', 'weight_kg', 'reps', 'rpe', 'volume_kg', 'synced'];
  const rows = logs.map((l) => [
    l.id,
    l.loggedAt,
    `"${l.exerciseName.replace(/"/g, '""')}"`,
    l.setNumber,
    l.weightKg,
    l.reps,
    l.rpe,
    (l.weightKg * l.reps).toFixed(1),
    l.synced,
  ]);
  const csv = [header.join(','), ...rows.map((r) => r.join(','))].join('\n');
  triggerDownload('fitforall-workouts.csv', csv, 'text/csv;charset=utf-8;');
}
