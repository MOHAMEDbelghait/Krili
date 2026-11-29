/**
 * Supabase Browser Client
 * Used on the client side (in components, hooks, etc.).
 * Never expose the service-role key to browser code.
 *
 * Uses @supabase/ssr with cookie-based session persistence.
 * Sessions persist across page loads and browser refreshes automatically.
 */
import { createBrowserClient } from "@supabase/ssr";
import type { Database } from "./database.types";

export function createClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key =
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ??
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!url || !key) {
    throw new Error(
      "Missing Supabase environment variables. See .env.example for required variables."
    );
  }

  return createBrowserClient<Database>(url, key);
}
