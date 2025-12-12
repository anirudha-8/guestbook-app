// frontend/src/utils/supabase.js
import { createClient } from "@supabase/supabase-js";

// Vite uses import.meta.env and env variables must be prefixed with VITE_
// Make sure to add your real keys to .env.local (not committed)
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseKey = import.meta.env.VITE_SUPABASE_PUBLISHABLE_DEFAULT_KEY;

if (!supabaseUrl || !supabaseKey) {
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

export const supabase = createClient(supabaseUrl ?? "", supabaseKey ?? "");
