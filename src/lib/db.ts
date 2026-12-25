// FitForAll IndexedDB Offline-First Store
// Matches Step 14 & 16 architecture: writes locally first, queues unsynced logs for reconnect sync.

import { DEFAULT_PROFILE, DEFAULT_PROGRAM, DEFAULT_SQUADS, INITIAL_SAMPLE_LOGS } from '../data/seed';
import type { Profile, Program, Squad, WorkoutLog } from '../types';

const DB_NAME = 'fitforall-offline-db';
const DB_VERSION = 1;

function openDB(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const req = indexedDB.open(DB_NAME, DB_VERSION);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains('kv')) db.createObjectStore('kv');
      if (!db.objectStoreNames.contains('workout_logs')) {
        db.createObjectStore('workout_logs', { keyPath: 'id' });
      }
      if (!db.objectStoreNames.contains('programs')) {
        db.createObjectStore('programs', { keyPath: 'id' });
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

async function kvGet<T>(key: string, fallback: T): Promise<T> {
  try {
    const db = await openDB();
    return new Promise((resolve) => {
      const tx = db.transaction('kv', 'readonly');
      const req = tx.objectStore('kv').get(key);
      req.onsuccess = () => resolve(req.result !== undefined ? (req.result as T) : fallback);
      req.onerror = () => resolve(fallback);
    });
  } catch {
    return fallback;
  }
}

async function kvSet<T>(key: string, value: T): Promise<void> {
  const db = await openDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction('kv', 'readwrite');
    tx.objectStore('kv').put(value, key);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
}

export async function loadProfile(): Promise<Profile> {
  return kvGet<Profile>('profile', DEFAULT_PROFILE);
}

export async function saveProfile(profile: Profile): Promise<void> {
  await kvSet('profile', profile);
}

export async function loadSquads(): Promise<Squad[]> {
  return kvGet<Squad[]>('squads', DEFAULT_SQUADS);
}

export async function saveSquads(squads: Squad[]): Promise<void> {
  await kvSet('squads', squads);
}

export async function loadPrograms(): Promise<Program[]> {
  try {
    const db = await openDB();
    const list = await new Promise<Program[]>((resolve) => {
      const tx = db.transaction('programs', 'readonly');
      const req = tx.objectStore('programs').getAll();
      req.onsuccess = () => resolve((req.result as Program[]) || []);
      req.onerror = () => resolve([]);
    });
    if (list.length === 0) {
      await saveProgram(DEFAULT_PROGRAM);
      return [DEFAULT_PROGRAM];
    }
    return list;
  } catch {
    return [DEFAULT_PROGRAM];
  }
}

export async function saveProgram(program: Program): Promise<void> {
  const db = await openDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction('programs', 'readwrite');
    tx.objectStore('programs').put({ ...program, updatedAt: new Date().toISOString() });
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
}

export async function loadWorkoutLogs(): Promise<WorkoutLog[]> {
  try {
    const db = await openDB();
    const initialized = await kvGet<boolean>('logs_seeded', false);
    const list = await new Promise<WorkoutLog[]>((resolve) => {
      const tx = db.transaction('workout_logs', 'readonly');
      const req = tx.objectStore('workout_logs').getAll();
      req.onsuccess = () => resolve((req.result as WorkoutLog[]) || []);
      req.onerror = () => resolve([]);
    });
    if (!initialized && list.length === 0) {
      for (const seedLog of INITIAL_SAMPLE_LOGS) {
        await addWorkoutLog(seedLog);
      }
      await kvSet('logs_seeded', true);
      return [...INITIAL_SAMPLE_LOGS].sort((a, b) => b.loggedAt.localeCompare(a.loggedAt));
    }
    return list.sort((a, b) => b.loggedAt.localeCompare(a.loggedAt));
  } catch {
    return INITIAL_SAMPLE_LOGS;
  }
}

export async function addWorkoutLog(log: WorkoutLog): Promise<void> {
  const db = await openDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction('workout_logs', 'readwrite');
    tx.objectStore('workout_logs').put(log);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
}

export async function clearAllLocalData(): Promise<void> {
  await new Promise<void>((resolve) => {
    const req = indexedDB.deleteDatabase(DB_NAME);
    req.onsuccess = () => resolve();
    req.onerror = () => resolve();
    req.onblocked = () => resolve();
  });
}
