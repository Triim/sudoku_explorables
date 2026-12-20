# sudoku_explorables

An authorial educational interactive longread about Sudoku, exploring its
history, mathematical foundations, and solving techniques through visual
explanations and interactive experiments.

The central thread is the development of perception: learning to see structures,
relationships, and constraints in a grid that initially appears to contain only
numbers. The artistic direction combines contemporary minimalist editorial
design with inspiration from Japanese compositional principles.

Phase 03S publishes the Russian prologue and 間 chapter for first-time
players. The prologue grows from one empty cell to a playable 4×4, print history
and an investigation of the 17-clue minimum. 間 follows candidate elimination
through both types of single, then lets the reader finish a fresh puzzle.
The Phase 03R opening is preserved at `2bac541`. Further chapters await review.

Public review: **https://triim.github.io/sudoku_explorables/**

The repository is public by the author’s explicit instruction. The public root
is the continuous longread; no experiment selector appears in the reader journey.
The lab's alternatives and evidence remain documented in
[visual experiments](docs/VISUAL_EXPERIMENTS.md) and its
[Phase 02B review](docs/reviews/PHASE_02B.md).

## Development

Node 24 (`nvm use`), then:

```sh
npm ci
npm run dev
npm run check
```

Open the printed local URL with `/sudoku_explorables/`. After `npm run build`,
`npm run preview` serves the production output. See the [technical foundation](docs/TECHNICAL_FOUNDATION.md)
for browser checks, and [deployment](docs/DEPLOYMENT.md)
for main/branch review URLs and privacy requirements.

## Documentation

| Document | Purpose |
| --- | --- |
| [Technical foundation](docs/TECHNICAL_FOUNDATION.md) | Stack, local commands, and verification boundaries. |
| [Deployment](docs/DEPLOYMENT.md) | GitHub Pages publication and branch previews. |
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
