import { createClient } from "@supabase/supabase-js";

// Vite exposes VITE_ prefixed env vars to the frontend
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  console.error("[v0] Supabase credentials missing!");
  console.error("[v0] Check VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY in .env.development.local");
}

console.log("[v0] Supabase connected to:", supabaseUrl?.slice(0, 30) + "...");

export const supabase = createClient(supabaseUrl || "", supabaseAnonKey || "");
