# Project Status

**Last updated:** 2026-11-30

**Current branch:** `main`
**Current handoff:** Phases 1 and 2 are complete, and Phase 3 is underway. Builder's Block has four `3.SGMR.3` missions, and Clock Tower has four `3.SGMR.2` missions covering clock reading, elapsed time, length, and capacity/weight. Every playable mission has six Beginner, Champion, and Legend challenges. Beginner is always open, Champion unlocks at Beginner 6/6, Legend unlocks at Champion 6/6, and a mission is marked complete only after all three tiers are solved. New profiles have no preset hero name; the untouched legacy Eythen default migrates to blank, and explicitly saved names are retained and used throughout the app. The mission activity is lazy-loaded. Build and lint pass. The deployed build includes Supabase configuration; custom SMTP delivery and a two-device sync check remain to be confirmed. Multi-child profiles remain planned before a multi-kid rollout.

## Status at a glance

| Status | Feature | Notes |
|---|---|---|
| **Complete** | Phase 1: Web Warehouse | Eight playable missions with strategies, visual models, hints, explanations, effort rewards, and browser-local progress. |
| **Complete** | Phase 2: Pizza Plaza and Number Skyline | Pizza Plaza has four `3.ANR.7` missions for equal parts, number-line fractions, equivalent fractions, and comparing fractions. Number Skyline has four missions for place value to 10,000, expanded form, addition/subtraction within 1,000, and rounding/estimation. Every mission has six Beginner, Champion, and Legend challenges. |
| **Complete** | Legacy challenge migration | Saved and synced challenges from pre-tier IDs now map onto the current tier IDs, so Crate Packing and the other missions keep their solved counts after the reasoning-tier update. |
| **Complete** | District-based suit collection | Seven suits; district completion unlocks suits. The weekly challenge suit awaits the future challenge feature. |
| **Complete** | Generic title and optional hero-name personalization | Product and browser titles say “Spider-Man Math Quest”; entered names personalize greetings, district copy, and challenge stories. New profiles are blank, untouched legacy defaults migrate to blank, and explicitly saved names are preserved. |
| **Complete** | Difficulty by reasoning complexity | All playable missions have six challenges in every tier. Beginner is always open, Champion unlocks after Beginner is 6/6, and Legend unlocks after Champion is 6/6. Beginner is direct, Champion connects facts or requires an inference, and Legend uses linked multi-step calculations. Tier progress is separately tracked; the cloud badge continues to show sync state. Future districts receive these tiers as their missions are built. |
| **Complete** | Pizza Plaza reasoning tiers | Beginner reads a fraction, Champion finds a complement/unshaded fraction, and Legend combines linked fraction steps. Six challenges per tier; revised IDs prevent old changed-prompt completions from being counted as solved. |
| **Complete** | Builder's Block | Four `3.SGMR.3` missions cover area by equal groups, area with arrays, perimeter, and finding a missing side. |
| **Complete** | Clock Tower | Four `3.SGMR.2` missions cover reading an analog clock, elapsed time, measuring length on a ruler, and capacity/weight problems. Analog clocks, rulers, and measurement cards are new visual models. |
| **Complete** | Initial load performance | Mission activity loads on demand. Current production build: 488.39 KB initial JavaScript and 81.92 KB mission JavaScript, with no Vite chunk-size warning. |
| **Setup pending** | Free sign-in email delivery | The app now explains rate-limit errors and how to configure SMTP. Resend's free SMTP option is documented; a verified sending domain and API key still need to be configured in Supabase. No SMTP secret belongs in the repository. |
| **Configured** | Cross-device progress sync | The deployed build includes the Supabase project URL and publishable key, so the Progress screen offers parent email sign-in. Database migration, first-sign-in import, and per-device merge logic are in place for one learner profile per parent account; a final two-device sync check remains. |
| **Upcoming** | Separate child profiles | Next before multi-kid cloud rollout: one parent login should manage each child's isolated progress profile. The current app has no child selector or per-child cloud partition yet. |
| **Upcoming** | Skill-adaptive challenges | Planned after child profiles; challenge recommendations should use each child's own practice history and skill signals. |
| **Upcoming** | Phase 3 remaining districts and 3D suit viewer | Shape Hideout (`3.SGMR.1`), Daily Bugle Data Desk (`3.RD.1`), and 3D suit models remain planned. |

## Cross-device sync plan

The app includes parent-controlled email-link sign-in, account-scoped local
caches, per-device cloud snapshots, conflict-safe merge rules, reset propagation,
and a private progress record. The child does not enter an email or password.
After the parent signs in, the Progress screen shows the same mission history
and rewards on a phone, tablet, or computer.

**Current scope:** One parent account currently stores one learner profile. It
does not yet separate multiple children's progress. The planned family design is
one parent sign-in with a selectable learner profile for each child; each profile
will have its own mission history, rewards, and skill signals. Children's
profiles will not need separate email addresses or passwords. Adding this will
require a data-model migration; existing progress must be assigned to one child
profile without loss.

The current sync setup stores one learner profile per parent account. Use it for
one child's progress; add and verify separate learner profiles before using one
parent account for multiple children.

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

- Feature update `9b0c8c6` is pushed to `main`; the [GitHub Pages deployment run](https://github.com/Ajithkattacherry/99Math/actions/runs/46484604561) completed successfully, and the public site returned HTTP 200.
- `npm run build`, `npm run lint`, and `git diff --check` passed after the current hero-name, fraction-tier, and lazy-loading changes.
- Production build output: `index` JavaScript 488.39 KB (138.99 KB gzip); `ActivityScreen` JavaScript 81.92 KB (20.97 KB gzip). The initial bundle is below Vite's 500 KB warning threshold.
- Local verification on `http://localhost:5173`: all 16 Phase 1 and Phase 2
  missions reached Easy 6/6, the Progress screen showed 4/4 Pizza Plaza and 4/4
  Number Skyline missions complete with Iron Spider and Future Foundation White
  Suit unlocked, and the counts survived a page reload.
- Representative Medium and Hard challenges were solved in the browser for every
  Number Skyline mission: base-ten blocks, expanded-form blanks, two-step split
  calculations, rounding lines, and estimate tables all returned the expected
  answers.
- The latest Pizza Plaza generators were checked across 40 seeds per mission and
  difficulty (480 rounds and 2,880 challenges): each round has six unique
  challenges, correct answers are accepted, incorrect answers are rejected, and
  revised prompt IDs keep old Medium/Hard completions in earlier history.
- Tablet-width layout was checked at a 768 px viewport: place-value charts,
  base-ten blocks, expanded-form cards, split calculations, rounding lines,
  estimate tables, and fraction bars fit without horizontal scrolling.
- Cloud snapshots use the same load/merge normalisation, so the legacy-ID and
  new fraction/number IDs travel through sync without a schema change.
- The deployed build contains the Supabase project URL and publishable key; the
  Progress screen reports “Not connected” and offers the parent email form
  instead of “Cloud sync is not configured.”
- The local preview without environment variables still reports local-only.
- The suit changes are committed as `d704275`.
- A signed-in two-device sync check remains to be confirmed.

For scope and acceptance criteria, see [plan.md](./plan.md) and
[requirements.md](./requirements.md). Update this file and the plan's status
table whenever a feature changes state.
