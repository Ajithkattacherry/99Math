# Project Status

**Last updated:** 2026-11-28

**Current branch:** `main`
**Current handoff:** Sync app code is implemented; Supabase setup and two-device verification remain.

## Status at a glance

| Status | Feature | Notes |
|---|---|---|
| **Complete** | Phase 1: Web Warehouse | Eight playable missions with strategies, visual models, hints, explanations, effort rewards, and browser-local progress. |
| **Complete** | District-based suit collection | Seven suits; district completion unlocks suits. The weekly challenge suit awaits the future challenge feature. |
| **Setup pending** | Cross-device progress sync | App code, database migration, and first-sign-in import of existing local progress are implemented. Configure Supabase and verify on two devices. |
| **Upcoming** | Phase 2: fractions and number sense | Pizza Plaza and Number Skyline have no playable missions yet. |
| **Upcoming** | Phase 3 districts and 3D suit viewer | Measurement, geometry, data, and 3D suit models remain planned. |

## Cross-device sync plan

The app includes parent-controlled email-link sign-in, account-scoped local
caches, per-device cloud snapshots, conflict-safe merge rules, reset propagation,
and a private progress record. The child does not enter an email or password.
Once configured, the Progress screen shows the same mission history and rewards
after sign-in on a phone, tablet, or computer.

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
