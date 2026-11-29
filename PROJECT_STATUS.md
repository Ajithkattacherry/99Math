# Project Status

**Last updated:** 2026-11-28

**Current branch:** `main`
**Latest feature commit:** `d704275` — district-based hero suit unlocks

## Status at a glance

| Status | Feature | Notes |
|---|---|---|
| **Complete** | Phase 1: Web Warehouse | Eight playable missions with strategies, visual models, hints, explanations, effort rewards, and browser-local progress. |
| **Complete** | District-based suit collection | Seven suits; district completion unlocks suits. The weekly challenge suit awaits the future challenge feature. |
| **In progress** | Cross-device progress sync | Implementation underway. Progress is currently stored in this browser's `localStorage`; it does not yet sync between devices. |
| **Upcoming** | Phase 2: fractions and number sense | Pizza Plaza and Number Skyline have no playable missions yet. |
| **Upcoming** | Phase 3 districts and 3D suit viewer | Measurement, geometry, data, and 3D suit models remain planned. |

## Cross-device sync plan

The feature in progress is parent-controlled sign-in and cloud sync, planned with
Supabase Auth and a private progress record. The child should not need to enter
an email or password. The current Progress screen will show the same mission
history and rewards after sign-in on a phone, tablet, or computer.

**Before it can be used across devices:** create/configure the Supabase project,
set allowed app redirect URLs, apply the database security migration, add the
public project configuration to the deployment environment, and verify sync on
two devices. Until then, progress remains local to each browser.

## Verification and handoff

- `npm run build` passed after the suit changes were made.
- `npm run lint` passed after the suit changes were made.
- The suit changes are committed as `d704275`.
- Cross-device sync implementation and live-device verification are in progress.

For scope and acceptance criteria, see [plan.md](./plan.md) and
[requirements.md](./requirements.md). Update this file and the plan's status
table whenever a feature changes state.
