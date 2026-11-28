# Eythen's Math Quest — Development Plan

**Purpose:** Turn the product requirements into a staged, reviewable GitHub-hosted application.  
**Approach:** Build a small, complete learning loop first, then expand curriculum coverage through reusable activity templates and structured content.

## 1. Product decisions for kickoff

- **Hosting:** GitHub Pages, static client-side application.
- **Progress:** Browser local storage for the first release; no accounts or student data service.
- **Curriculum:** California Common Core Mathematics Grades 3–5, guided by the California Mathematics Framework. An optional enrichment section is separate from standards-aligned content.
- **Initial game loop:** Choose a topic → inspect a model → solve a challenge → get a hint/feedback → earn progress → choose a next topic.
- **Content design:** Keep lesson metadata, prompts, answer rules, and hints separate from the shared navigation and activity rendering code.

## 2. Proposed technical shape

Use a static web stack that the project can maintain easily. A reasonable starting choice is **TypeScript + React + Vite**, with CSS animations and SVG/CSS for crisp, lightweight math visuals. If the repository already has a working stack, preserve it unless there is a concrete reason to change.

### Main areas

- **App shell:** Home, curriculum browser, activity player, progress page, parent controls.
- **Curriculum data:** Grade → domain → topic → activity definition, including objective, standard tags, instructions, hint stages, and activity type.
- **Activity templates:** Reusable engines for arrays/equal groups, number lines, shape sorting, measurement/area, and numeric response.
- **Question generation:** Deterministic, bounded generators seeded where useful, with explicit validation and explanation logic.
- **Progress service:** Versioned local storage schema and migration/reset helpers.
- **Visual layer:** SVG/DOM-based models that work with keyboard and touch, with reduced-motion behavior.

Example content shape (illustrative):

```ts
type Activity = {
  id: string;
  grade: 3 | 4 | 5 | "enrichment";
  domain: string;
  title: string;
  objective: string;
  standards: string[];
  template: "array" | "number-line" | "shape-sort" | "measurement" | "numeric-entry";
  lesson: { intro: string; hints: string[]; workedExample?: string };
  difficulty: "review" | "on-level" | "stretch";
};
```

Do not encode full answer logic in this metadata; use typed template-specific settings and validators so content mistakes are easier to find.

## 3. Work phases and deliverables

### Phase 0 — Repository and design foundation

**Deliverables**

- Inspect repository state, choose or confirm the app stack, and write a concise README.
- Define visual direction: friendly exploration/adventure, legible math-first layouts, restrained color and motion, simple rewards.
- Create screen sketches for home, curriculum menu, activity, and progress.
- Create an initial standards/topic inventory with priority and example activities.

**Exit condition:** A reviewer can understand the first playable slice, the curriculum grouping, and the chosen stack before substantial implementation.

### Phase 1 — Playable vertical slice

Implement one complete topic, recommended **Grade 3 multiplication as arrays and equal groups**.

**Deliverables**

- Responsive app shell and curriculum navigation.
- Visual array model with accessible keyboard/touch interaction.
- 8–12 short challenges across model building, interpreting arrays, and related facts.
- Staged hint, retry, clear feedback, and round summary.
- Local progress save and resume.
- First pass on focus handling, reduced motion, and parent reset.

**Exit condition:** A child can finish a complete session from the landing screen and see progress after reload.

### Phase 2 — Shared activity foundation

**Deliverables**

- Typed activity/content schema and content validation rules.
- Reusable numeric-entry and multiple-choice patterns.
- Generators and explanation helpers for multiplication/division, place value, and simple fractions.
- Versioned progress model: activity status, attempts, hints, correct answers, completion and timestamps.
- Review/recommendation rules that are transparent and do not lock content.

**Exit condition:** At least three distinct topic activities can be added mainly by composing supported templates and data.

### Phase 3 — Core Grade 3 curriculum

**Deliverables**

- Grade 3 activities spanning 3.OA, 3.NBT, 3.NF, 3.MD, and 3.G.
- Activity coverage including multiplication, division, arrays, fractions, measurement/data, area/perimeter, and geometry classification.
- Topic summaries and links between prerequisites and next steps.

**Exit condition:** Every Grade 3 domain has at least one launchable activity, with the major launch focus (multiplication/division) more than one activity deep.

### Phase 4 — Grade 4 and Grade 5 expansion

**Deliverables**

- Grade 4 operations/place value, fractions/decimals, measurement/data, and geometry activities.
- Grade 5 expressions/patterns, decimals, fractions, volume/data, and coordinate-plane/shape activities.
- Difficulty labels, optional review, and stretch problems.
- Grade and domain navigation remains understandable on touch screens.

**Exit condition:** Each Grade 4 and Grade 5 domain has launchable content, and all entries identify their standards alignment and learning objective.

### Phase 5 — Curiosity Lab and polish

**Deliverables**

- Carefully scaffolded variables/patterns enrichment, separate from Grade 3–5 curriculum.
- Content and accessibility review with parent/child feedback.
- Sound and reduced-motion settings, empty/loading/error states, and performance cleanup.
- Deployment guide and a stable release tag.

**Exit condition:** Enrichment is plainly labeled, the core curriculum is still the main menu focus, and the parent can deploy a new release by following the README.

## 4. First release scope

To keep the first hosted version meaningful without waiting for all three grades, target one polished playable slice plus a breadth sample:

1. Grade 3 multiplication: array/equal-group adventure (complete vertical slice).
2. Grade 3 division: sharing/grouping activity.
3. Grade 3 fractions: visual number-line or area model.
4. Geometry: shape classification with movable examples.
5. Measurement: area/perimeter or time challenge.
6. Place value/operations: base-ten visual challenge.

The curriculum browser can show the full standards map from the beginning, but mark unbuilt topics **Coming soon** rather than presenting empty screens as finished lessons.

## 5. Content production workflow

For each activity:

1. Select an exact grade/domain standard anchor from the California standards.
2. State one measurable learning objective in child-friendly language.
3. Choose the concrete representation that best expresses the concept.
4. Write a worked example, misconception-aware hints, and feedback for likely errors.
5. Define problem generation bounds and a clear answer validator.
6. Review language, number range, accessibility, and whether a child can act without adult explanation.
7. Add a small set of examples and inspect the activity manually before release.

Keep “practice fluency” distinct from a timed speed test. Use accuracy, strategy, and persistence as the progress signals.

## 6. Design and interaction guidelines

- Use a consistent layout: goal, model/work area, answer/action area, hint/help, and progress indicator.
- Put the math model at the center of the screen; avoid decorative animation that competes with it.
- Reveal concepts in steps. Example for division: equal sharing objects first, then groups, then a related multiplication fact.
- Keep reward animations brief. Provide a reduced-motion alternative.
- Avoid failure states, lives, and public rankings. Celebrate a useful strategy and recovery after a mistake.
- Use touch-sized targets and keyboard alternatives for all essential actions.
- Make it possible to leave an activity and return to the curriculum without losing saved progress.

## 7. GitHub Pages deployment plan

1. Ensure all routes/assets work under a repository subpath, not only at `/`.
2. Add a production build command and repository documentation for local preview.
3. Configure GitHub Actions to build the static site on pushes to the chosen deployment branch and publish the build artifact to GitHub Pages.
4. Set the Pages source to GitHub Actions in repository settings.
5. Verify the deployed URL, asset paths, mobile layout, and local progress behavior on the hosted version.
6. Document how to change the repository name/base path and how to roll back to a prior release.

Deployment should contain no API keys, analytics IDs, or secrets because the first release uses no backend service.

## 8. Risks and mitigations

| Risk | Mitigation |
|---|---|
| Curriculum scope becomes too large before anything is playable | Ship the multiplication vertical slice and a small breadth sample; show clear coming-soon states |
| Rewards turn into speed pressure | Reward practice and strategies; keep timers optional and outside mastery estimates |
| Abstract or incorrect content progression | Map lessons to California standards; use visual models and prerequisite links; review each activity against its stated objective |
| Local progress disappears across browsers/devices | State storage behavior in parent view; defer import/export or sync until after the core release |
| Touch or keyboard users cannot complete interactions | Provide non-drag input methods, visible focus, semantic controls, and manual accessibility review |
| Broad standards mapping gives a false impression of complete coverage | Distinguish planned topics from implemented lessons and provide an explicit coverage status |
| Polynomial content confuses grade expectations | Keep advanced algebra in an optional, separate enrichment area and label it beyond Grades 3–5 |

## 9. Definition of done for a topic

A topic is ready to publish when it has:

- Grade/domain/standard tags and a clear learning objective.
- A short introduction and an accurate visual model.
- A meaningful sequence of varied questions with working validation.
- At least two useful hint levels and an explanatory response to common errors.
- Retry and exit behavior, completion summary, and local progress updates.
- Keyboard and touch paths for every core interaction.
- Reduced-motion behavior and a manual pass at phone and desktop widths.

## 10. Immediate next steps

1. Create or inspect the GitHub repository and confirm its existing stack and repository name.
2. Translate these documents into initial issues: app shell, curriculum data model, multiplication slice, progress storage, and Pages deployment.
3. Sketch the four primary screens and agree on a visual direction.
4. Implement and review the Grade 3 multiplication slice before scaling content production.
