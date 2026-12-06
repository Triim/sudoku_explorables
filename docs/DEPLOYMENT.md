# Preview deployment

## Hosting authority and destination

The author's Phase 02A deployment correction selects **GitHub Pages only**,
via GitHub Actions. It supersedes the earlier hosting paragraph in the brief.
Do not configure another provider or alter external projects.

- Repository: public `Triim/sudoku_explorables`, per the author’s final visibility correction.
- Stable public review URL: <https://triim.github.io/sudoku_explorables/>.
- Grid: <https://triim.github.io/sudoku_explorables/experiments/grid-smoke/>.
- Vite base: `/sudoku_explorables/`.
- Pages source: GitHub Actions (`build_type: workflow`). HTTPS is enforced.

This is the development/review site. It is not publication of a completed
longread, nor approval of the learning architecture or final visual identity.
Both the site and source repository are public. The author’s later explicit
"публичный репо" instruction supersedes the original private-repository condition.
No ChatGPT GitHub repository access is requested or granted by this workflow.

## Automatic publication

`.github/workflows/checks.yml` runs type checking, lint, units, and a production
build on pushes and pull requests. A main or `preview/<name>` push then builds
the Pages site, uploads **only `dist/`**, and uses `actions/deploy-pages` with
the built-in short-lived Actions identity. No personal token or paid hosting
service is introduced. PR events cannot publish.

The publication job always checks out `main` for the stable root. The helper
`scripts/build-pages.mjs` also builds opt-in preview branches into independent
subdirectories. Publication is serialized to avoid concurrent site replacements.
After deployment, the browser job visits the actual public main URL and, for
preview-triggered runs, the branch URL as well. It saves PNGs
in a `browser-review-<workflow-commit>` Actions artifact. Check all jobs: a
successful deployment followed by a failed browser job is not verified work.

Run locally before pushing:

```sh
npm ci
npm run check
git push origin main
gh run list --workflow checks.yml --limit 5
```

Wait for the matching workflow to finish, inspect its deployment and browser
jobs, and check the URL in a fresh browser context. `review.json` at each site's
root records its actual source commit; on preview-triggered runs, the workflow
commit and stable main commit may differ. Use this file when recording screenshots.

## Independent branch previews

GitHub Pages provides one site per repository, not a separate hosting instance
for each branch. The workflow preserves main at the root and publishes all
current `preview/<lowercase-hyphenated-name>` branches below:

`https://triim.github.io/sudoku_explorables/previews/<name>/`

Create a preview branch from the current bootstrap, commit its changes, and push
it. Give the preview its own commit: Pages identifies deployments by the
triggering SHA. A different artifact uploaded with an already-deployed SHA
reused the previous site during 02A verification. The preview build uses its
corresponding nested Vite base, so experiments have
independent direct URLs. The branch must keep the bootstrap build commands and
pass its own checks. Verify that branch URL with `PREVIEW_URL` and save separate
desktop/mobile evidence. Main is not replaced by an experimental branch.

These are **moving branch URLs**, not immutable deployment URLs. Compare them
using each URL's `review.json` and archived screenshots. Old branch heads are
not retained as live sites. Delete a retired preview branch, then push a new main
commit recording its retirement to remove its published directory. A same-SHA
workflow rerun is not a reliable way to change the published set of branches.
Branch names and commit
hashes of opted-in previews are intentionally public review metadata.

## Privacy and operational checks

- Keep the repository public as explicitly requested by the author. Verify with
  `gh repo view Triim/sudoku_explorables --json isPrivate` (`false` is expected).
- Upload `dist/`, never the checkout, `docs/`, `.git/`, or environment files.
  Vite production source maps are disabled. The compiled browser application
  and repository documentation are publicly accessible on GitHub. Internal docs
  are not served by the Pages site. Credentials must never enter either surface.
- Keep secrets out of all frontend code and `VITE_*` variables. This app needs none.
- Browser checks require 404s for internal documentation, source, package,
  environment, and Git paths. The review site requests no indexing through
  HTML metadata; this is not access control.
- A publication failure leaves the previously deployed site in place. Check
  the Actions error before retrying; do not silently substitute another host.
- No paid hosting service or account upgrade was introduced. The source
  repository and Pages site use the visibility explicitly selected by the author.

Official references: [custom Actions workflows](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages),
[Pages visibility and availability](https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-github-pages-site).

## Phase 02A evidence

See [the review record](reviews/PHASE_02A.md) for status, commit association,
actual desktop/mobile screenshots, and verification limits.


## Phase 02B evidence

The same workflow publishes the catalog's five additional experiment families.
No hosting configuration changed. See [the review](reviews/PHASE_02B.md),
[direct alternatives](VISUAL_EXPERIMENTS.md), and the permanent
[screenshot/recording index](reviews/phase02b/README.md). CI archives both the
original smoke suite and the visual suite under the existing commit-keyed
`browser-review-<workflow-commit>` artifact. Source `review.json` remains the
authority for live commit identity.
