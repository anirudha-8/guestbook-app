// frontend/src/utils/supabase.js
import { createClient } from "@supabase/supabase-js";

// Vite uses import.meta.env and env variables must be prefixed with VITE_
// Make sure to add your real keys to .env.local (not committed)
const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL;
const SUPABASE_ANON_KEY = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!SUPABASE_URL || !SUPABASE_ANON_KEY) {
	/**
	 * Friendly runtime warning for development
	 * Do not crash — but you will see console messages telling you to set env vars.
	 * This helps beginners remember to create .env.local.
	 * Remove or change behavior for production if desired.
	 * eslint-disable-next-line no-console
	 */
	console.warn(
		"[supabase] Missing VITE_SUPABASE_URL or VITE_SUPABASE_ANON_KEY in environment. Please create .env.local with these values."
	);
}

export const supabase = createClient(
	SUPABASE_URL ?? "",
	SUPABASE_ANON_KEY ?? ""
);
