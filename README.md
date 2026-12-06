# sudoku_explorables

An authorial educational interactive longread about Sudoku, exploring its
history, mathematical foundations, and solving techniques through visual
explanations and interactive experiments.

The central thread is the development of perception: learning to see structures,
relationships, and constraints in a grid that initially appears to contain only
numbers. The artistic direction combines contemporary minimalist editorial
design with inspiration from Japanese compositional principles.

Phases 00A, 00B, 01, 02A, and 02B are complete. The React/TypeScript/Vite
Visual Laboratory contains five families of working experiments, deployed
through GitHub Actions → GitHub Pages and verified in desktop/mobile browsers.
The learning architecture remains a proposal. Final language, typography,
palette, and chapter scope remain open. Phase 03 awaits author review and
explicit authorization.

Public review: **https://triim.github.io/sudoku_explorables/**

The repository is public by the author’s explicit instruction. This is a visual review environment, not the
finished longread. Start with the [experiment index](docs/VISUAL_EXPERIMENTS.md)
and [screenshots and recordings](docs/reviews/phase02b/README.md). The original
bootstrap remains available as the [interactive grid](https://triim.github.io/sudoku_explorables/experiments/grid-smoke/).

## Development

Node 24 (`nvm use`), then:

```sh
npm ci
npm run dev
npm run check
```

Open the printed local URL with `/sudoku_explorables/`. After `npm run build`,
`npm run preview` serves the production output. See the [technical foundation](docs/TECHNICAL_FOUNDATION.md)
for browser checks and adding experiments, and [deployment](docs/DEPLOYMENT.md)
for main/branch review URLs and privacy requirements.

## Documentation

| Document | Purpose |
| --- | --- |
| [Technical foundation](docs/TECHNICAL_FOUNDATION.md) | Stack, local commands, experiments, and verification. |
| [Deployment](docs/DEPLOYMENT.md) | GitHub Pages, branch previews, and privacy. |
| [Visual experiments](docs/VISUAL_EXPERIMENTS.md) | Every direct alternative, observations, recommendations and open decisions. |
| [Phase 02B review](docs/reviews/PHASE_02B.md) | Mathematical/browser verification and permanent visual evidence. |
| [Phase 02A review](docs/reviews/PHASE_02A.md) | Verification results and review evidence. |
| [AGENTS.md](AGENTS.md) | Repository rules and phase boundaries. |
| [Project vision](docs/PROJECT_VISION.md) | Central promise and the original Phase 00B outline. |
| [Art direction](docs/ART_DIRECTION.md) | Visual grammar and sourced cultural inspirations. |
| [Design principles](docs/DESIGN_PRINCIPLES.md) | Educational philosophy and review criteria. |
| [Learning architecture](docs/LEARNING_ARCHITECTURE.md) | Readers, outcomes, independent evidence, and progression. |
| [Narrative architecture](docs/NARRATIVE_ARCHITECTURE.md) | Current chapter proposal and continuity tradeoffs. |
| [Technique map](docs/TECHNIQUE_MAP.md) | Mathematical definitions, dependencies, and scope. |
| [Chapter storyboards](docs/chapters/README.md) | Eight chapter proposals and 41 stable narrative beats. |
| [Example requirements](docs/EXAMPLE_REQUIREMENTS.md) | Fixture contracts, validation strategy, and verified specimen. |
| [Roadmap](docs/ROADMAP.md) | Objectives, dependencies, deliverables, and exit criteria. |
| [Creative ideas](docs/CREATIVE_IDEAS.md) | Optional possibilities to investigate. |
| [Decisions](docs/DECISIONS.md) | Confirmed direction, assumptions, and unresolved choices. |
| [References](docs/REFERENCES.md) | Implementation precedents, evidence, and research queue. |

Use the decision record to distinguish commitments from proposals. Yahtzee is
an optional, read-only reference; Sudoku has no dependency on its neighboring
repository.
