import { createClient } from "@supabase/supabase-js";

// These two values are public by design (they ship to every visitor's browser; Row Level Security
// protects the data), so they are built in as defaults. Set VITE_SUPABASE_URL and
// VITE_SUPABASE_PUBLISHABLE_KEY to point the site at a different Supabase project.
const url = (import.meta.env.VITE_SUPABASE_URL as string | undefined) || "https://ibvikjvicvbxgydynlir.supabase.co";
const key = (import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY as string | undefined) || "sb_publishable_Zo6aHM1_e5GP8ZC8Gt00Dg_DKjwdm4x";

export const isConfigured = Boolean(url && key);

// A placeholder keeps the app from crashing when the env vars are missing;
// App.tsx shows a setup message instead of the site in that case.
export const supabase = createClient(url ?? "https://placeholder.supabase.co", key ?? "placeholder-key");

/** Pull a readable message out of a failed Edge Function call. */
export async function functionError(error: unknown): Promise<string> {
  const ctx = (error as { context?: Response } | null)?.context;
  if (ctx && typeof ctx.json === "function") {
    try {
      const body = await ctx.json();
      if (body?.error) return String(body.error);
    } catch {
      /* fall through */
    }
  }
  return (error as Error | null)?.message ?? "Something went wrong. Try again.";
}
