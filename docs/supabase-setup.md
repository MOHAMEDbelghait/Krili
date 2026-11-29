# Supabase Setup — Krili

Minimal backend foundation for the Krili marketplace demo. Mock data in
`src/lib/data.ts` is still the active data source; nothing in the UI talks to
Supabase yet.

## 1. Create a Supabase project

1. Go to <https://supabase.com> and create a new project (free tier is fine).
2. Note the **project ref** (the subdomain of your project URL).

## 2. Environment variables

Copy `.env.example` to `.env.local` and fill in:

```env
NEXT_PUBLIC_SUPABASE_URL=https://<project-ref>.supabase.co
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=<publishable key>
```

Find both values in **Project Settings → API** in the Supabase dashboard. The
publishable key (`sb_publishable_...`) is the current key format; the legacy
`anon` JWT key also works via `NEXT_PUBLIC_SUPABASE_ANON_KEY` (used as a
fallback if the publishable key is unset).

- `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` is safe to expose — it is protected by RLS.
- `SUPABASE_SERVICE_ROLE_KEY` is optional and **server-only**. It bypasses RLS,
  so never prefix it with `NEXT_PUBLIC_` and never import it in client code.
- `NEXT_PUBLIC_SITE_URL` / `NEXT_PUBLIC_SUPABASE_REDIRECT_URI` are used later
  for auth redirects (see step 5).

## 3. Run the migration

The schema lives in `src/lib/supabase/migrations/0001_initial_schema.sql`.

**Option A — Supabase CLI (recommended):**

```bash
npm install -g supabase          # or: npx supabase
supabase login
supabase link --project-ref <project-ref>
supabase db push                 # applies migrations in supabase/migrations
```

Note: the CLI expects migrations under `supabase/migrations/` at the repo
root. Either move/symlink `src/lib/supabase/migrations/` there, or apply the
file directly:

```bash
psql "$DATABASE_URL" -f src/lib/supabase/migrations/0001_initial_schema.sql
# or paste the file into the Supabase SQL Editor (Dashboard → SQL Editor)
```

The migration creates `profiles`, `categories`, `listings`, `rental_requests`,
enables RLS with policies, adds the `handle_new_user` signup trigger, and seeds
the three categories. It is safe to re-run the seed (`ON CONFLICT DO NOTHING`).

## 4. Generate TypeScript types

Once the project is connected, generate types from the live schema:

```bash
supabase gen types typescript --project-id <project-ref> --schema public \
  > src/lib/supabase/database.types.ts
```

Then type the clients by adding the generic:

```ts
// client.ts / server.ts
import type { Database } from "./database.types";
return createBrowserClient<Database>(url, anonKey);
return createServerClient<Database>(url, anonKey, { ... });
```

Until then the clients are intentionally untyped (`any` schema) — no fake or
placeholder types are committed.

## 5. Auth redirect URL

Auth is implemented (`/login`, `/signup`, `/auth/callback`). In
**Authentication → URL Configuration** configure:

- **Site URL:** `http://localhost:3000` (production: your deployed URL)
- **Redirect URLs:** `http://localhost:3000/auth/callback` (and the production
  equivalent)

The signup form passes `emailRedirectTo = <origin>/auth/callback`, which
exchanges the PKCE `code` for a session. If **Confirm email** is enabled in
the dashboard, users see the "check your email" state after signup until they
confirm; with it disabled they are signed in immediately.

## What still needs manual configuration

- Creating the Supabase project and setting env vars.
- Running the migration against the real project (requires explicit approval).
- Generating `database.types.ts` after the schema exists.
- Enabling the auth providers you want (Email, etc.) in the dashboard.

## Generated types

`src/lib/supabase/database.types.ts` is generated from the live project and
both Supabase clients are typed with `Database`. Regenerate after schema
changes:

```sh
npx supabase gen types typescript --project-id iwzyqxhffrmyayjmoftl --schema public > src/lib/supabase/database.types.ts
```

`src/lib/supabase/queries.ts` derives its raw row shapes from these types;
app-level UI types (`Listing`, `RentalRequestItem`, …) remain the mapping
target.
