# Project rules

- Sudoku is an independent project with its own Git repository.
- The neighboring `../yahtzee_explorables/` repository is available only as a
  read-only reference. Never modify Yahtzee while working on Sudoku.
- Sudoku must not depend on the presence of the neighboring repository,
  including at runtime or during builds, tests, or development.
- Preserve the distinction between educational content, mathematical logic,
  interactive visualization, and narrative infrastructure.
- Do not prematurely generalize this project into a universal explorable
  explanation framework.
- Do not make major architectural, pedagogical, or artistic decisions without
  recording their rationale in project documentation.
- Treat mathematical correctness and visual quality as equally important.
- Work incrementally through explicitly defined project phases. Complete and
  verify the authorized phase before starting another.

## Current phase

Phases 00A, 00B, and 01 are complete. Phase 01 delivered a learning and narrative
proposal, storyboards, research, and a verified mathematical specimen. Its
proposals are not a finalized curriculum. Phase 02 has not started; wait for its
explicit task before proceeding. Consult `docs/ROADMAP.md` for phase boundaries.

`docs/NARRATIVE_ARCHITECTURE.md` and `docs/chapters/` own the current narrative
proposal; the 00B outline in PROJECT_VISION.md is retained as context. Preserve
chapter/beat/example IDs across revisions. Validate any concrete puzzle state
before use according to EXAMPLE_REQUIREMENTS.md; do not treat a schematic
candidate pattern as a verified real puzzle.

Use `docs/DECISIONS.md` to distinguish confirmed decisions, working assumptions,
provisional curriculum proposals, creative ideas, open questions, and deferred
implementation decisions. Do not promote proposals to requirements without
author approval and recorded rationale. In particular, the rock-garden idea,
chapter sequence, publication language, and technology stack remain undecided.
