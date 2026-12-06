# Roadmap

Purpose: define the working phase sequence, dependencies, deliverables, and
exit criteria. This is a planning structure, not a calendar or permission to
begin later phases. Scope changes and major decisions require recorded
rationale under [DECISIONS.md](DECISIONS.md).

## Phase 00A — Workspace & Repository Setup

**Status:** completed.

- **Objective:** establish independent repositories and a shared local workspace.
- **Deliverables:** independent Sudoku repository (now public by the author’s later correction), minimal README and project rules,
  Yahtzee reference notes, and the multi-root VS Code workspace.
- **Dependencies:** existing local Yahtzee work and authenticated GitHub access.
- **Exit criteria:** independent Git roots and correct remotes; preserved Yahtzee
  history and working changes; valid relative workspace paths; initial Sudoku
  documentation committed and pushed. Verified in Phase 00A (`2fc329d`).

## Phase 00B — Creative Direction & Project Vision

**Status:** completed with the Phase 00B documentation commit and push.
Completion did not approve the provisional curriculum. Phase 01 was subsequently
authorized by its own brief; the criteria below describe the 00B verification.

- **Objective:** establish the author's conceptual, educational, and artistic
  direction while preserving room for exploration.
- **Deliverables:** PROJECT_VISION, ART_DIRECTION, DESIGN_PRINCIPLES, ROADMAP,
  CREATIVE_IDEAS, and DECISIONS; focused updates to README, references, and the
  current-phase note in AGENTS.
- **Dependencies:** completed 00A, the author's brief, and reliable cultural
  terminology sources.
- **Exit criteria:** all requested documents have distinct purposes; seven
  cultural terms have sources; decision levels are explicit; contradictions,
  redundancy, and premature commitments have been reviewed; documentation is
  committed and pushed without Yahtzee changes or application implementation.

## Phase 01 — Learning Architecture & Narrative Design

**Status:** completed as a documented proposal with the Phase 01 commit and push.
Author review of scope and execution choices remains open; completion is not
approval of P01–P06 or permission to begin Phase 02.

- **Objective:** turn the perceptual theme into a coherent learning journey.
- **Deliverables:** LEARNING_ARCHITECTURE, NARRATIVE_ARCHITECTURE, TECHNIQUE_MAP,
  EXAMPLE_REQUIREMENTS, eight chapter storyboards and index, the EX-P04 verification
  record, and updated research/decision documentation.
- **Dependencies:** completed 00B and authorization to start this phase.
- **Exit criteria:** every included technique has an educational purpose;
  outcomes connect to independent actions; the reader journey and detailed beats
  are coherent; claims are sourced and concrete grids verified; scope tiers and
  artistic opportunities are explicit; unresolved author choices are documented.
  The Phase 01 brief defines delivery as a reviewable proposal, not final author
  approval of the curriculum. No final scripts or visual specifications are required.

## Phase 02A — Frontend Bootstrap & Preview Deployment

**Status:** completed, including public GitHub Pages and actual desktop/mobile
browser verification. Evidence is in [the review record](reviews/PHASE_02A.md).

- **Objective:** establish a small frontend and a public review environment.
- **Deliverables:** React/TypeScript/Vite lab, one interactive smoke grid,
  strict checks, Vitest, desktop/mobile browser checks, and GitHub Actions →
  GitHub Pages publication with `/sudoku_explorables/` as the base path.
- **Dependencies:** Phase 01 delivery (not curriculum approval), explicit 02A
  authorization, and the author's GitHub Pages deployment correction.
- **Exit criteria:** local app and production build work; checks pass; the public
  repository (author’s final visibility correction) publishes a public review; the actual live page has desktop/mobile
  interaction and screenshot evidence tied to a Git commit. Deployment blockers
  must be stated rather than replaced with another provider.
- **Boundary:** neutral technical shell only; no chapters, full engine, final
  identity, elaborate motion, or generic narrative infrastructure.

## Phase 02B — Visual Laboratory

**Status:** completed as working experiments for author review. See
[VISUAL_EXPERIMENTS](VISUAL_EXPERIMENTS.md) and [the review record](reviews/PHASE_02B.md).
No final design direction is approved; Phase 03 remains not started.

- **Objective:** discover visual and interaction approaches that serve the
  learning requirements.
- **Deliverables:** bounded comparative experiments in typography, texture,
  composition, candidate encoding, explanatory motion, and relevant creative
  ideas; evaluation notes and a proposed direction for the slice.
- **Dependencies:** Phase 01 outcomes and representative learning situations;
  unresolved language and device needs must be made explicit in experiments.
- **Exit criteria:** comparisons explain what helps or obstructs understanding;
  legibility and continuity have been assessed; recommended approaches and preserved alternatives
  have recorded rationale; rejection is not required before author review. No optional metaphor is made compulsory by experimentation.

## Phase 03 — Vertical Slice

**Status:** not started.

- **Objective:** test one coherent passage where narrative, deduction,
  interaction, and artistic quality work together.
- **Deliverables:** a bounded working passage, verified examples, an opportunity
  for independent application where appropriate, reader observations, and a
  record of technical and editorial constraints discovered.
- **Dependencies:** an agreed passage from Phase 01 and promising visual
  approaches from Phase 02B; explicitly bounded prototype tooling and logic.
- **Exit criteria:** readers can engage with and explain the intended deduction;
  its mathematics is checkable; the passage exposes remaining usability,
  accessibility, and production risks. Evidence supports the next architectural
  decisions rather than merely showing that an animation can run.

**Boundary with Phase 04:** the working assumption is that a slice can use
limited verified example logic or disposable tooling. It does not require the
complete solver, a universal scene system, or the final stack. Record any
choices and whether they should survive the prototype.

## Phase 04 — Sudoku Engine & Technical Infrastructure

**Status:** not started.

- **Objective:** establish reliable mathematical and production foundations from
  the slice's demonstrated needs.
- **Deliverables:** justified stack and architecture decisions; the required
  Sudoku logic and example validation; mathematical tests; content and narrative
  infrastructure; a documented development workflow.
- **Dependencies:** Phase 03 evidence and the learning scope established in 01.
- **Exit criteria:** required rules and deductions have meaningful verification;
  content, logic, visualization, and narrative responsibilities are distinct;
  production can proceed without Yahtzee or an unnecessarily general framework.
  The engine's capabilities follow actual requirements, not a technique catalog.

## Phase 05 — Chapter Production

**Status:** not started.

- **Objective:** produce the agreed learning journey incrementally.
- **Deliverables:** chapter text, verified puzzles and deductions, interactive
  explanations, independent applications, source annotations, and recorded
  revisions to the working outline.
- **Dependencies:** Phase 04 foundations and the current approved learning scope.
- **Exit criteria:** each included chapter meets its learning purpose and
  mathematical checks; transitions and prerequisite relationships hold across
  chapters; omissions or scope changes have recorded rationale.

## Phase 06 — Editorial & Motion Pass

**Status:** not started.

- **Objective:** refine the work as a continuous, distinctive editorial experience.
- **Deliverables:** revised prose and terminology, reviewed Japanese/English
  chapter titles, typographic and compositional refinements, motion and pacing
  adjustments, and checks of continuity and access to explanations.
- **Dependencies:** a sufficiently complete chapter sequence from Phase 05.
- **Exit criteria:** voice, typography, visual encodings, and transitions are
  coherent; ornament has not displaced explanation; mathematical meaning is
  unchanged or reverified after edits; final publication choices are identified.

## Phase 07 — Validation & Publication

**Status:** not started.

- **Objective:** verify the complete experience and publish the approved result.
- **Deliverables:** mathematical and editorial review, reader evaluation,
  agreed device/accessibility/performance checks, resolved source attribution,
  release documentation, and the authorized deployment.
- **Dependencies:** Phase 06 result; explicit title, language, hosting, and
  publication-visibility decisions; any issues found feed back to earlier work.
- **Exit criteria:** critical defects are resolved; examples and claims are
  traceable; the intended audience can use the experience; publication has been
  explicitly authorized and the deployed result verified.

## Using the roadmap

Later evidence may reopen learning, visual, or technical decisions. Record the
reason and affected scope instead of treating these phases as irreversible.
There are no speculative calendar estimates. Phase 01 stops with its documented
proposal and author-review questions. Phase 02A established the technical
bootstrap; Phase 02B delivered comparative browser experiments. Phase 03 awaits
author review and explicit authorization. Before a later visual
experiment uses a concrete state, validate it under EXAMPLE_REQUIREMENTS;
explicit conditional schemas remain distinct from real-puzzle fixtures.


From Phase 02 onward, substantial visual changes require a deployed review URL,
corresponding Git commit, actual desktop/mobile screenshots, concise review
scope, and known limitations. GitHub Pages is the sole preview host; this does
not authorize release of the completed longread before Phase 07.
