import { createClient } from "@supabase/supabase-js";

// Cloud database connection (Supabase — hosted Postgres + realtime).
//
// Set these two values in a `.env` file at the project root before running
// the app (see `.env.example`). They are safe to expose in client code:
// the anon key only grants the permissions defined by the Row Level
// Security policies in `database/schema.sql`.
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  // Fails loudly during development instead of silently returning empty
  // leaderboards, which is a confusing failure mode for a cloud-first game.
  console.error(
    "Missing Supabase credentials. Copy .env.example to .env and fill in " +
      "VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY from your Supabase project settings."
  );
}

export const supabase = createClient(supabaseUrl ?? "", supabaseAnonKey ?? "");
