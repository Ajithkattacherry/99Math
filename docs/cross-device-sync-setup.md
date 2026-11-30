# Set up cross-device progress sync

The app's sync code is ready for one learner profile per parent account. This
guide connects it to Supabase and imports progress already saved in the browser
where Eythen plays today. **If you plan to track multiple children, implement and
verify the separate child profiles first; this version cannot keep multiple
children's progress separate under one parent login.**

## Before you start

- Keep the original device, browser profile, and app address where the current
  progress is saved. Do not clear that browser's site data.
- Progress in browser storage belongs to one browser profile and one website
  origin. For the first import, sign in at the same app address in that same
  browser. A local address such as `http://localhost:5173` and the hosted
  GitHub Pages address have separate storage.
- Have the app's GitHub repository access and your parent email address ready.

## 1. Create a Supabase project

1. Sign in at the [Supabase Dashboard](https://supabase.com/dashboard) and
   create a project in your organization.
2. Save the database password somewhere private; it is not needed by the app.
3. Wait for the project to finish provisioning.

## 2. Create the progress tables

1. Open **SQL Editor** in the new project and choose a new query.
2. Open
   [`supabase/migrations/202611280001_progress_sync.sql`](../supabase/migrations/202611280001_progress_sync.sql)
   in this repository, copy the entire file, and paste it into the query.
3. Run the query. It creates the private per-device progress snapshots and
   reset marker, with row-level security for the signed-in parent account.

## 3. Allow the app's sign-in redirects

In **Authentication → URL Configuration**:

1. Set **Site URL** to the deployed app's exact root address, for example
   `https://OWNER.github.io/99Math/` (replace `OWNER` with the GitHub account or
   organization that owns the repository).
2. Add these to **Redirect URLs**:
   - `https://OWNER.github.io/99Math/**`
   - `http://localhost:5173/**` (if that is the local URL shown by Vite)
3. If your deployed app uses a different repository name or address, use that
   exact origin and repository path instead. If Vite shows a different local
   port, allow that exact `http://localhost:PORT/**` URL too.

Supabase only redirects to the Site URL or an allowed redirect URL. See its
[redirect URL guide](https://supabase.com/docs/guides/auth/redirect-urls).

## 4. Turn on sign-in and choose how its emails are sent

These are two separate settings:

1. **Turn on Email sign-in.** In **Authentication → Sign In / Providers →
   Email**, make sure Email is enabled. When a parent enters an email in the
   app, Supabase sends a one-time sign-in link. The child does not need an
   account or password.
2. **Choose email delivery.** Supabase's built-in sender is a limited test
   service. It only sends to email addresses on your Supabase organization's
   team and is currently limited to two messages per hour. If the app reports
   `email rate limit exceeded`, the built-in sender may still be active. If you
   already configured custom SMTP, check Supabase's **Authentication → Rate
   Limits** and the provider's sending quota. Waiting or redeploying the
   frontend does not configure a different sender.

For a quick test, the built-in sender may be enough if the parent sign-in email
is already on that Supabase team. If you want to sign in with a different family
email, configure a custom email sender (SMTP):

1. Choose an email service that provides SMTP credentials and follow its steps
   to verify a sender address or domain.
2. In Supabase, open **Authentication → Emails → SMTP Settings** and enter the
   SMTP host, port, username, password, and sender details from that service.

SMTP is just the delivery service for the sign-in link; Supabase still handles
the parent sign-in and account. See the [Supabase SMTP guide](https://supabase.com/docs/guides/auth/auth-smtp)
for setup details and current limits.

**Recommended free option: Resend SMTP.** Resend's free plan currently includes
3,000 emails per month, capped at 100 per day. Sending sign-in links to family
addresses requires a verified domain. If you do not already own a domain, domain
registration may have a separate cost. First add a domain you own in Resend, add
the DNS records Resend provides at your domain host, and wait for the domain to
show as verified. Then create a Resend API key and enter these values in
Supabase's SMTP settings:

| Supabase setting | Resend value |
|---|---|
| Host | `smtp.resend.com` |
| Port | `465` |
| Username | `resend` |
| Password | Your Resend API key |
| Sender email | An address at your verified domain, such as `no-reply@example.com` |

Keep the Resend API key in Supabase's SMTP settings only; do not put it in the
app's source code or GitHub's `VITE_` secrets. Resend's [pricing](https://resend.com/pricing)
and [SMTP connection details](https://resend.com/changelog/smtp-service) are
subject to change. Supabase's default email rate limit is replaced only after
the SMTP settings are saved and enabled. Supabase then applies its own default
custom-SMTP rate limit (currently 30 emails per hour); adjust that in
**Authentication → Rate Limits** only if needed. This setup is entirely in
Supabase and Resend, so no frontend redeployment is needed after it is saved.

## 5. Copy the browser-safe project settings

The **Connect** dialog may show both values. If it doesn't:

1. Open **Project Settings → API Keys** and copy the **Publishable key** (starts
   with `sb_publishable_`). If none exists yet, create a publishable key there.
2. Find **Project URL** under **Project Settings → API Settings** (sometimes
   labeled **Data API**). It looks like `https://<project-ref>.supabase.co`.

The browser app needs only these two values. Never use a secret key
(`sb_secret_...`) or legacy service-role key in the app or a `VITE_` setting.
Supabase explains the [key types and dashboard locations here](https://supabase.com/docs/guides/getting-started/api-keys).

## 6. Add the settings to GitHub Pages and deploy

In the GitHub repository:

1. Open **Settings → Secrets and variables → Actions**.
2. Add repository secrets named `VITE_SUPABASE_URL` and
   `VITE_SUPABASE_PUBLISHABLE_KEY`, using the values from Supabase.
3. Make sure the committed sync implementation is on GitHub's `main` branch. If
   it is only in your local checkout, push `main` after adding the secrets; that
   push starts the deployment. If the current code is already on GitHub, open
   **Actions → Deploy to GitHub Pages → Run workflow** to rebuild with the new
   secrets. The workflow publishes at the same Pages URL.

For local development only, copy `.env.example` to `.env.local`, enter the same
two values, and restart `npm run dev`. `.env.local` is ignored by Git.

## 7. Import the progress from today's browser

First identify whether the saved progress is on GitHub Pages or a local address.
Keep the same device, browser profile, and exact app address for the initial
sign-in.

**If the progress is already on GitHub Pages:**

1. Wait for the configured deployment, then open the same GitHub Pages address
   where the progress was saved.
2. Open **Progress**, enter the parent email, and request a sign-in link.
3. Open the email link in that same browser profile. If the email app opens a
   different browser, copy the link and paste it into the original browser.
4. Wait for **Progress synced**. The first sign-in sends the browser's saved
   progress to the parent account and merges it with any progress already there.

**If the progress is on a local development address:**

1. Use the `.env.local` settings from step 6 and run the app at the same local
   URL and port where the progress was saved. Add that exact URL to Supabase's
   Redirect URLs.
2. In that local app, request a sign-in link from **Progress**. Open it in the
   same browser profile and wait for **Progress synced**.
3. Then open the deployed GitHub Pages app and sign in with the same parent
   email. The local and hosted addresses have separate browser storage, so this
   second sign-in connects the hosted app to the cloud copy.

There is no manual export step. After that first sign-in, refreshing or reopening
the app restores the saved session and syncs again. Keep using the same parent
email on every device.

### How often will the parent need a sign-in link?

There is no separate signup page: when a new parent email requests its first
magic link, Supabase creates the account by default. This app saves the session
in the browser and refreshes it automatically, so the same browser normally
needs a link only once. Supabase's default session has no fixed expiration and
supports multiple devices.

A new link is normally needed only when signing in on a new device, browser
profile, or app address; after signing out; after clearing that browser's site
data; or if a session is revoked or a session timeout is configured in Supabase.
Private browsing may also discard the saved session when its window closes. See
the [Supabase session guide](https://supabase.com/docs/guides/auth/sessions).

## 8. Connect the phone or tablet

1. Open the same deployed app on the other device.
2. Open **Progress**, request a sign-in link using the same parent email, and
   open the link in that device's browser.
3. Confirm the mission history, points, and suit state appear there. Make a small
   progress change on one device, then refresh the other to confirm it syncs.

The app syncs after progress changes and when a signed-in app is reopened or
refreshed. Until Supabase is configured, the Progress screen correctly reports
that progress is saved on that device only.
