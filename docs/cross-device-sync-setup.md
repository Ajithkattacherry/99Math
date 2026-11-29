# Cross-device progress sync setup

Cross-device sync is implemented in the app but needs a Supabase project before
it can be used. This checkout currently has no project credentials, so the local
preview correctly reports “Saved on this device.” Local play remains available
when those settings are absent.

## 1. Create the Supabase project

Create a project and copy its project URL and **publishable key** from the
project's Connect dialog. The app uses the publishable key in the browser; never
put a Supabase secret key in this project or in a `VITE_` variable.

## 2. Create the private progress tables

Apply [`supabase/migrations/202611280001_progress_sync.sql`](../supabase/migrations/202611280001_progress_sync.sql)
in the Supabase SQL editor, or apply it through the Supabase CLI. The migration
creates per-device snapshots and a reset marker. Row-level security allows an
authenticated parent account to access only rows owned by that account.

## 3. Enable parent email links

In Supabase Authentication settings:

1. Enable the Email provider and magic-link sign-in.
2. Set the Site URL to the deployed GitHub Pages app URL.
3. Add the local development URL and the deployed app URL to the redirect allow
   list. For a GitHub Pages project site, include the repository subpath (for
   example, `https://OWNER.github.io/99Math/`).
4. Make sure the email template uses the redirect URL passed by the app, if the
   template has a hard-coded Site URL.

The app sends a link to the parent/guardian email. Open it on each device that
should sync. The child does not need an account.

## 4. Configure local development

Copy `.env.example` to `.env.local` and fill in:

```text
VITE_SUPABASE_URL=https://YOUR_PROJECT.supabase.co
VITE_SUPABASE_PUBLISHABLE_KEY=sb_publishable_...
```

Restart `npm run dev` after changing environment values. `.env.local` is ignored
by Git.

## 5. Configure GitHub Pages builds

In the GitHub repository, add these Actions secrets:

- `VITE_SUPABASE_URL`
- `VITE_SUPABASE_PUBLISHABLE_KEY`

The Pages workflow passes them to the static build. Without them, the deployed
site stays in clearly labeled local-only mode.

## 6. Verify two devices

After configuration and deployment, sign in with the same parent email on two
devices. Complete a mission on one, then return to the other device or refresh
the app. Confirm the mission history, points, and suit state match. Also check
that signing out leaves local progress available and that a parent reset is
carried to the other device on its next sync.
