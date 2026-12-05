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

Phase 00A covers workspace organization, repository initialization, and minimal
project documentation only. Do not initialize an application, install
frameworks or dependencies, design the Sudoku engine, implement animations,
choose a final visual identity, or write educational content during this phase.
