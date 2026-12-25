// Supabase Auth (Google OAuth) & REST sync helper.

import type { WorkoutLog } from '../types';

const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL as string | undefined;
const SUPABASE_KEY = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined;

export const isSupabaseConfigured = Boolean(
  SUPABASE_URL && SUPABASE_KEY && !SUPABASE_URL.includes('your-project')
);

export interface VerifiedGoogleUser {
  id: string;
  email: string;
  displayName: string;
  avatarUrl?: string;
  accessToken: string;
}

/**
 * Starts real Supabase Google OAuth verification flow.
 * Requires Google provider enabled in Supabase Dashboard -> Authentication -> Providers -> Google.
 */
export function startGoogleOAuth(): boolean {
  if (!isSupabaseConfigured || !SUPABASE_URL) return false;
  const redirectTo = encodeURIComponent(window.location.origin);
  const authUrl = `${SUPABASE_URL.replace(/\/$/, '')}/auth/v1/authorize?provider=google&redirect_to=${redirectTo}`;
  window.location.href = authUrl;
  return true;
}

/**
 * Reads Supabase OAuth callback hash (#access_token=...) and verifies the user with GoTrue /auth/v1/user.
 */
export async function handleGoogleOAuthCallback(): Promise<VerifiedGoogleUser | null> {
  if (!isSupabaseConfigured || !SUPABASE_URL || !SUPABASE_KEY) return null;
  const hash = window.location.hash;
  if (!hash || !hash.includes('access_token=')) return null;

  const params = new URLSearchParams(hash.replace(/^#/, ''));
  const accessToken = params.get('access_token');
  if (!accessToken) return null;

  try {
    const res = await fetch(`${SUPABASE_URL.replace(/\/$/, '')}/auth/v1/user`, {
      headers: {
        apikey: SUPABASE_KEY,
        Authorization: `Bearer ${accessToken}`,
      },
    });
    if (!res.ok) return null;
    const data = await res.json();

    // Clear token hash from URL bar after verification
    window.history.replaceState(null, '', window.location.pathname + window.location.search);

    const meta = data.user_metadata || {};
    return {
      id: data.id,
      email: data.email || '',
      displayName: meta.full_name || meta.name || data.email?.split('@')[0] || 'Athlete',
      avatarUrl: meta.avatar_url || meta.picture,
      accessToken,
    };
  } catch {
    return null;
  }
}

/**
 * Attempts to flush pending offline logs to Supabase PostgREST using idempotent UUIDs.
 */
export async function syncPendingLogsToSupabase(pending: WorkoutLog[]): Promise<string[]> {
  if (!isSupabaseConfigured || pending.length === 0 || !navigator.onLine) {
    return [];
  }
  try {
    const res = await fetch(`${SUPABASE_URL!.replace(/\/$/, '')}/rest/v1/workout_logs`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        apikey: SUPABASE_KEY!,
        Authorization: `Bearer ${SUPABASE_KEY}`,
        Prefer: 'resolution=ignore-duplicates,return=minimal',
      },
      body: JSON.stringify(
        pending.map((l) => ({
          id: l.id,
          exercise_id: l.exerciseId,
          set_number: l.setNumber,
          weight_kg: l.weightKg,
          reps: l.reps,
          rpe: l.rpe,
          logged_at: l.loggedAt,
        }))
      ),
    });
    if (!res.ok) return [];
    return pending.map((p) => p.id);
  } catch {
    return [];
  }
}
