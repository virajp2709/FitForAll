import { useEffect, useState, useCallback } from 'react';
import { AppShell } from './components/AppShell';
import { LandingScreen } from './screens/LandingScreen';
import { OnboardingScreen } from './screens/OnboardingScreen';
import { DashboardScreen } from './screens/DashboardScreen';
import { WorkoutLoggerScreen } from './screens/WorkoutLoggerScreen';
import { ExerciseLibraryScreen } from './screens/ExerciseLibraryScreen';
import { ExerciseDetailScreen } from './screens/ExerciseDetailScreen';
import { ProgramBuilderScreen } from './screens/ProgramBuilderScreen';
import { ProgressScreen } from './screens/ProgressScreen';
import { SquadsScreen } from './screens/SquadsScreen';
import { ProfileScreen } from './screens/ProfileScreen';
import { SongsScreen, SPOTIFY_EMBED_URL } from './screens/SongsScreen';
import { X } from 'lucide-react';
import { DEFAULT_PROFILE, DEFAULT_PROGRAM, DEFAULT_SQUADS, EXERCISES } from './data/seed';
import {
  addWorkoutLog,
  clearAllLocalData,
  loadProfile,
  loadPrograms,
  loadSquads,
  loadWorkoutLogs,
  saveProfile,
  saveProgram,
  saveSquads,
} from './lib/db';
import { handleGoogleOAuthCallback, syncPendingLogsToSupabase } from './lib/supabase';
import type { Exercise, Profile, Program, RouteKey, Squad, WorkoutLog } from './types';

export default function App() {
  const [route, setRoute] = useState<RouteKey>('landing');
  const [profile, setProfile] = useState<Profile>(DEFAULT_PROFILE);
  const [programs, setPrograms] = useState<Program[]>([DEFAULT_PROGRAM]);
  const [logs, setLogs] = useState<WorkoutLog[]>([]);
  const [squads, setSquads] = useState<Squad[]>(DEFAULT_SQUADS);
  const [selectedExercise, setSelectedExercise] = useState<Exercise>(EXERCISES[0]);
  const [isOnline, setIsOnline] = useState(navigator.onLine);
  const [toast, setToast] = useState<string | null>(null);
  const [miniPlayerDocked, setMiniPlayerDocked] = useState(false);

  const notify = useCallback((msg: string) => {
    setToast(msg);
    window.setTimeout(() => setToast(null), 2600);
  }, []);

  useEffect(() => {
    (async () => {
      const [p, progs, l, sq, verifiedUser] = await Promise.all([
        loadProfile(),
        loadPrograms(),
        loadWorkoutLogs(),
        loadSquads(),
        handleGoogleOAuthCallback(),
      ]);
      if (verifiedUser) {
        const nextProfile: Profile = {
          ...p,
          id: verifiedUser.id,
          displayName: verifiedUser.displayName,
        };
        await saveProfile(nextProfile);
        setProfile(nextProfile);
        setRoute(p.onboarded ? 'dashboard' : 'onboarding');
        notify(`Verified as ${verifiedUser.email}`);
      } else {
        setProfile(p);
      }
      setPrograms(progs);
      setLogs(l);
      setSquads(sq);
    })();
  }, [notify]);

  // Theme class sync
  useEffect(() => {
    const html = document.documentElement;
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    const useLight = profile.theme === 'light' || (profile.theme === 'system' && !prefersDark);
    html.classList.toggle('light', useLight);
    html.classList.toggle('dark', !useLight);
  }, [profile.theme]);

  // Online/offline reconnect sync listener
  useEffect(() => {
    const onOnline = async () => {
      setIsOnline(true);
      const pending = logs.filter((l) => !l.synced);
      const syncedIds = await syncPendingLogsToSupabase(pending);
      if (syncedIds.length > 0) {
        const updated = logs.map((l) => (syncedIds.includes(l.id) ? { ...l, synced: true } : l));
        setLogs(updated);
        notify(`Synced ${syncedIds.length} offline set(s) to Supabase`);
      }
    };
    const onOffline = () => setIsOnline(false);
    window.addEventListener('online', onOnline);
    window.addEventListener('offline', onOffline);
    return () => {
      window.removeEventListener('online', onOnline);
      window.removeEventListener('offline', onOffline);
    };
  }, [logs, notify]);

  const handleUpdateProfile = async (next: Profile) => {
    setProfile(next);
    await saveProfile(next);
  };

  const handleLogSet = async (entry: Omit<WorkoutLog, 'id' | 'synced'>) => {
    const log: WorkoutLog = { ...entry, id: crypto.randomUUID(), synced: false };
    await addWorkoutLog(log);
    const nextLogs = [log, ...logs];
    setLogs(nextLogs);
    const syncedIds = await syncPendingLogsToSupabase([log]);
    if (syncedIds.includes(log.id)) {
      const syncedLog = { ...log, synced: true };
      await addWorkoutLog(syncedLog);
      setLogs((prev) => prev.map((x) => (x.id === log.id ? syncedLog : x)));
    }
    notify('Set saved to IndexedDB');
  };

  const handleSaveProgram = async (next: Program) => {
    await saveProgram(next);
    setPrograms((prev) => [next, ...prev.filter((p) => p.id !== next.id)]);
    notify('Program saved locally!');
  };

  const handleAddExerciseToProgram = async (ex: Exercise) => {
    const current = programs[0] || DEFAULT_PROGRAM;
    const updated: Program = {
      ...current,
      days: {
        ...current.days,
        Mon: [
          ...current.days.Mon,
          { id: crypto.randomUUID(), exerciseId: ex.id, exerciseName: ex.name, sets: 3, reps: '8-10', weightKg: 40 },
        ],
      },
    };
    await handleSaveProgram(updated);
    notify(`Added ${ex.name} to Monday`);
  };

  const handleToggleJoinSquad = async (id: string) => {
    const next = squads.map((s) => (s.id === id ? { ...s, joined: !s.joined } : s));
    setSquads(next);
    await saveSquads(next);
  };

  const handleResetAll = async () => {
    await clearAllLocalData();
    setProfile(DEFAULT_PROFILE);
    setPrograms([DEFAULT_PROGRAM]);
    setLogs([]);
    setSquads(DEFAULT_SQUADS);
    setRoute('landing');
    notify('All local data cleared');
  };

  const pendingCount = logs.filter((l) => !l.synced).length;

  let content = null;
  if (route === 'landing') {
    return (
      <>
        <LandingScreen />
        {toast && <Toast msg={toast} lifted={miniPlayerDocked} />}
      </>
    );
  }
  if (route === 'onboarding') {
    return (
      <>
        <OnboardingScreen
          profile={profile}
          onComplete={async (p) => {
            await handleUpdateProfile(p);
            setRoute('dashboard');
            notify('Welcome to FitForAll!');
          }}
        />
        {toast && <Toast msg={toast} lifted={miniPlayerDocked} />}
      </>
    );
  }

  if (route === 'dashboard') {
    content = <DashboardScreen profile={profile} programs={programs} logs={logs} onNavigate={setRoute} />;
  } else if (route === 'workout') {
    content = (
      <WorkoutLoggerScreen
        onLogSet={handleLogSet}
        onEndWorkout={() => {
          setRoute('progress');
          notify('Workout finished — nice work!');
        }}
      />
    );
  } else if (route === 'exercises') {
    content = (
      <ExerciseLibraryScreen
        onSelectExercise={(ex) => {
          setSelectedExercise(ex);
          setRoute('exercise-detail');
        }}
        onAddToProgram={handleAddExerciseToProgram}
      />
    );
  } else if (route === 'exercise-detail') {
    content = (
      <ExerciseDetailScreen
        exercise={selectedExercise}
        onBack={() => setRoute('exercises')}
        onAddToProgram={handleAddExerciseToProgram}
      />
    );
  } else if (route === 'builder') {
    content = <ProgramBuilderScreen program={programs[0] || DEFAULT_PROGRAM} onSaveProgram={handleSaveProgram} />;
  } else if (route === 'progress') {
    content = <ProgressScreen profile={profile} programs={programs} logs={logs} />;
  } else if (route === 'squads') {
    content = <SquadsScreen squads={squads} onToggleJoin={handleToggleJoinSquad} />;
  } else if (route === 'profile') {
    content = (
      <ProfileScreen
        profile={profile}
        programs={programs}
        logs={logs}
        onUpdateProfile={handleUpdateProfile}
        onResetAll={handleResetAll}
      />
    );
  } else if (route === 'songs') {
    content = (
      <SongsScreen
        onNavigate={setRoute}
        miniPlayerDocked={miniPlayerDocked}
        onToggleMiniPlayer={() => setMiniPlayerDocked((v) => !v)}
      />
    );
  }

  return (
    <>
      <AppShell route={route} onNavigate={setRoute} isOnline={isOnline} pendingCount={pendingCount}>
        <div key={route} className="animate-fade-up">
          {content}
        </div>
      </AppShell>
      {miniPlayerDocked && (
        <div className="animate-toast fixed bottom-[78px] lg:bottom-5 right-3 sm:right-5 z-40 w-[calc(100vw-24px)] max-w-[360px] rounded-2xl overflow-hidden border border-emerald-brand/40 bg-[#121212] shadow-2xl">
          <div className="flex items-center justify-between px-3 py-1.5 bg-navy-900 border-b border-navy-800 text-[11px] font-semibold text-white">
            <span className="text-emerald-brand mono-num">FITFORALL · MINI PLAYER</span>
            <button
              type="button"
              onClick={() => setMiniPlayerDocked(false)}
              aria-label="Close mini player"
              className="p-1 rounded hover:bg-navy-850 text-ink-muted hover:text-white"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
          <iframe
            title="FitForAll Docked Spotify Mini Player"
            src={SPOTIFY_EMBED_URL}
            width="100%"
            height="152"
            frameBorder="0"
            allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
            loading="lazy"
            className="block w-full bg-[#121212]"
          />
        </div>
      )}
      {toast && <Toast msg={toast} lifted={miniPlayerDocked} />}
    </>
  );
}

function Toast({ msg, lifted }: { msg: string; lifted?: boolean }) {
  return (
    <div
      className={`animate-toast fixed right-5 z-50 px-4 py-2.5 rounded-btn bg-navy-900 border border-emerald-brand text-white text-sm font-medium shadow-glow-emerald ${
        lifted ? 'bottom-[252px] lg:bottom-[212px]' : 'bottom-24 lg:bottom-6'
      }`}
    >
      {msg}
    </div>
  );
}
