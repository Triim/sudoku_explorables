# Phase 02A review

Date: 2026-12-06. Review scope: neutral preview index, direct-link interactive
grid, responsive layout, keyboard/touch controls, and publication infrastructure.
No chapter or proposed final visual identity is ready for review in this phase.

## Verification state

**Completed.** The implementation commit is
`a39052e10d74bdbed4e3ac35c451f875322d804b`. Its
[main Actions run](https://github.com/Triim/sudoku_explorables/actions/runs/47632836437)
passed checks, static site generation, Pages deployment, and live browser tests.
The completion commit adds review evidence and deployment-verification refinements;
it does not change the rendered application. The current deployed source commit
is recorded in [review.json](https://triim.github.io/sudoku_explorables/review.json).

| Verification | Result |
| --- | --- |
| Strict TypeScript, ESLint, production build | Passed locally and on GitHub Actions / Node 24. |
| Vitest | 7 passed: fixed clues, input bounds, 20 peers, row/column/box conflicts, clearing, and fixture compatibility. |
| Live Chromium at 1440×900 and 390×844 | 4 passed: two interaction/layout checks and two internal-file checks. |
| Interaction | Selection, keyboard movement, digit buttons, immutable clues, conflicts, clear, reset. |
| Navigation/assets | Index and direct experiment reload work; no console/page/request/asset errors. |
| Internal paths | Documentation, source, package, environment, and Git paths return 404. |
| Visual inspection | Actual index/grid screenshots opened at both widths; readable cells and labels, no horizontal overflow. Mobile controls flow below the grid and require vertical scrolling. |
| Visibility/isolation | GitHub public by the author’s final correction; public Pages needs no login; Yahtzee HEAD/status/diffs match the pre-phase baseline. No external hosting project changes. |

Permanent screenshots from the actual public main site, with viewport/commit
metadata beside them:

- [Desktop grid](phase02a/desktop-grid.png) and [desktop index](phase02a/desktop-index.png).
- [Mobile grid](phase02a/mobile-grid.png) and [mobile index](phase02a/mobile-index.png).
- [Desktop source/viewport record](phase02a/desktop-review.json) and
  [mobile source/viewport record](phase02a/mobile-review.json).

These full-page captures use browser viewports 1440×900 and 390×844; image height
can exceed viewport height. Exact viewport PNGs also exist in the Actions artifact
and local ignored `artifacts/phase02a/`. Local-server evidence is separately stored
under `artifacts/phase02a-local/` and is not substituted for deployed evidence.
The final completion commit is independently checked by its own Actions run;
its screenshot artifact is named `browser-review-<workflow-commit>`.

## Independent preview verification

A temporary `preview/bootstrap-smoke` branch with its own commit
`3ebb4f219898151ccb3e97c7c87904f815ff7648` passed its
[Pages workflow](https://github.com/Triim/sudoku_explorables/actions/runs/47633369436).
All four browser checks also passed against its separate public path, while
main remained at the stable root. Local branch evidence is in ignored
`artifacts/phase02a-branch/`. The temporary branch is retired with phase completion;
its URL is intentionally removed by the completion deployment.

The first same-SHA attempt reused the already-published main deployment despite
a different uploaded artifact. This was caught by actual branch-URL verification.
The deployment guide therefore requires a distinct preview commit and a new main
commit when retiring published previews. CI now checks the triggering preview URL
in addition to main, and allows its 60-second metadata wait within the test timeout.

## Known boundaries

- Chromium at 1440×900 and 390×844; mobile is emulation. No cross-browser,
  physical-device, screen-reader, or broad accessibility audit is claimed.
- Selection, digit entry, clue protection, local conflicts, clear, reset,
  keyboard movement, and direct URL loading are the smoke-test scope.
- No solver, candidate explanation, progress persistence, or learning outcome
  validation. Phase 01's curriculum proposals remain unapproved.
- GitHub Pages has a stable main URL and moving preview-branch subdirectories;
  no permanent per-deployment URLs. Use commit metadata and archived images
  for exact comparisons.
- The author’s final "публичный репо" instruction supersedes the original
  private-repository requirement. The repository is now intentionally public.
  No external Vercel projects or Yahtzee files were modified.

Stop after 02A. Phase 02B requires its own instruction.
