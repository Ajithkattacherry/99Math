# Project Status

**Last updated:** 2026-11-29

**Current branch:** `main`
**Current handoff:** Easy, Medium, and Hard tiers are complete for all eight playable Web Warehouse missions. The Progress screen shows solved challenge counts for each tier, alongside the current cloud sync status. Generic product naming and learner-name personalization are complete. Single-learner sync is configured; phone sync and second-device email access are being verified. Multi-child profiles remain planned before a multi-kid rollout.

## Status at a glance

| Status | Feature | Notes |
|---|---|---|
| **Complete** | Phase 1: Web Warehouse | Eight playable missions with strategies, visual models, hints, explanations, effort rewards, and browser-local progress. |
| **Complete** | District-based suit collection | Seven suits; district completion unlocks suits. The weekly challenge suit awaits the future challenge feature. |
| **Complete** | Generic title and learner-name personalization | Product and browser titles say “Spider-Man Math Quest”; the saved hero nickname personalizes greetings, district copy, and challenge stories. Eythen remains the default. Build and lint pass. |
| **Complete** | Easy, Medium, and Hard mission tiers | All eight playable Web Warehouse missions offer Easy (6), Medium (8), and Hard (10) challenges with tier-specific number ranges. The Progress screen shows solved counts per tier; the cloud badge shows when the latest changes have synced. Build and lint pass. Future districts will get tiers as their missions are built. |
| **Setup pending** | Cross-device progress sync | App code, database migration, and first-sign-in import of existing local progress are implemented for one learner profile per parent account. |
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

**Before it can be used across devices:** create/configure the Supabase project,
set allowed app redirect URLs and email delivery, apply the database security
migration, add the public project configuration to the deployment environment,
and verify sync on two devices. Until then, progress remains local to each
browser. Follow [the setup checklist](./docs/cross-device-sync-setup.md).

## Verification and handoff

- `npm run build` and `npm run lint` passed after the sync integration.
- The local preview showed the Progress screen's local-only status and parent sync panel.
- The suit changes are committed as `d704275`.
- Live cloud sync and phone/tablet device checks remain pending project setup.

For scope and acceptance criteria, see [plan.md](./plan.md) and
[requirements.md](./requirements.md). Update this file and the plan's status
table whenever a feature changes state.
