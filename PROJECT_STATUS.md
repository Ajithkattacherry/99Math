# Project Status

**Last updated:** 2026-11-29

**Current branch:** `main`
**Current handoff:** Reasoning-based Easy, Medium, and Hard tiers are complete for all eight playable Web Warehouse missions. Each level has six challenges; complexity progresses from direct one-step work to linked facts and multi-step problems. The Progress screen tracks each tier separately and preserves older challenge history as an earlier set. Build and lint pass. Generic product naming and learner-name personalization are complete. The parent sign-in flow now explains email-rate-limit errors and where to configure SMTP. Resend's free SMTP setup is documented. The deployed build includes the Supabase project configuration, so parent email sign-in is available; custom SMTP delivery and a two-device sync check remain to be confirmed. Multi-child profiles remain planned before a multi-kid rollout.

## Status at a glance

| Status | Feature | Notes |
|---|---|---|
| **Complete** | Phase 1: Web Warehouse | Eight playable missions with strategies, visual models, hints, explanations, effort rewards, and browser-local progress. |
| **Complete** | District-based suit collection | Seven suits; district completion unlocks suits. The weekly challenge suit awaits the future challenge feature. |
| **Complete** | Generic title and learner-name personalization | Product and browser titles say “Spider-Man Math Quest”; the saved hero nickname personalizes greetings, district copy, and challenge stories. Eythen remains the default. Build and lint pass. |
| **Complete** | Difficulty by reasoning complexity | All eight playable missions have six challenges in every tier. Easy is direct, Medium connects facts or requires an inference, and Hard uses linked multi-step calculations. Tier progress is separately tracked; the cloud badge continues to show sync state. Build and lint pass. Future districts receive these tiers as their missions are built. |
| **Setup pending** | Free sign-in email delivery | The app now explains rate-limit errors and how to configure SMTP. Resend's free SMTP option is documented; a verified sending domain and API key still need to be configured in Supabase. No SMTP secret belongs in the repository. |
| **Configured** | Cross-device progress sync | The deployed build includes the Supabase project URL and publishable key, so the Progress screen offers parent email sign-in. Database migration, first-sign-in import, and per-device merge logic are in place for one learner profile per parent account; a final two-device sync check remains. |
| **Upcoming** | Separate child profiles | Next before multi-kid cloud rollout: one parent login should manage each child's isolated progress profile. The current app has no child selector or per-child cloud partition yet. |
| **Upcoming** | Skill-adaptive challenges | Planned after child profiles; challenge recommendations should use each child's own practice history and skill signals. |
| **Upcoming** | Phase 2: fractions and number sense | Pizza Plaza and Number Skyline have no playable missions yet. |
| **Upcoming** | Phase 3 districts and 3D suit viewer | Measurement, geometry, data, and 3D suit models remain planned. |

## Cross-device sync plan

The app includes parent-controlled email-link sign-in, account-scoped local
caches, per-device cloud snapshots, conflict-safe merge rules, reset propagation,
and a private progress record. The child does not enter an email or password.
Once configured, the Progress screen shows the same mission history and rewards
after sign-in on a phone, tablet, or computer.

**Current scope:** One parent account currently stores one learner profile. It
does not yet separate multiple children's progress. The planned family design is
one parent sign-in with a selectable learner profile for each child; each profile
will have its own mission history, rewards, and skill signals. Children's
profiles will not need separate email addresses or passwords. Adding this will
require a data-model migration; existing progress must be assigned to one child
profile without loss.

For a household with multiple children, implement and verify the child profiles
before enabling live cloud sync; the current setup guide configures only one
learner profile per parent account.

On the browser that already has progress, first sign-in saves that local state
to the parent account and merges it with cloud progress. Refreshing later restores
the session and syncs again automatically. The first sign-in must use the same
browser profile and website origin that hold the saved progress; localhost and
the hosted site have separate browser storage. No manual export is needed.

**To finish the cross-device rollout:** confirm the allowed redirect URLs, apply
the database security migration, finish custom SMTP delivery, and verify sync on
two devices. The deployed build already includes the public Supabase project
configuration; local development stays local-only unless `.env.local` is added.
Follow [the setup checklist](./docs/cross-device-sync-setup.md).

Supabase's built-in email sender allows only two emails per hour. Custom SMTP
must be saved in the Supabase project before it takes effect. Deploying a new
frontend build will not change that project-level setting. The setup guide now
documents Resend's free SMTP option; its free plan currently includes 3,000
emails per month and 100 per day, and sending to arbitrary family addresses
requires a verified domain. Keep its API key in Supabase only.

## Verification and handoff

- `npm run build` and `npm run lint` passed after the sync integration.
- The deployed build contains the Supabase project URL and publishable key; the
  Progress screen reports “Not connected” and offers the parent email form
  instead of “Cloud sync is not configured.”
- The local preview without environment variables still reports local-only.
- The suit changes are committed as `d704275`.
- A signed-in two-device sync check remains to be confirmed.

For scope and acceptance criteria, see [plan.md](./plan.md) and
[requirements.md](./requirements.md). Update this file and the plan's status
table whenever a feature changes state.
