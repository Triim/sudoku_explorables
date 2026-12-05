# References

## Yahtzee Explorable

- Repository: https://github.com/Triim/yahtzee_explorables
- Published website: https://triim.github.io/yahtzee_explorables/
- Optional local reference: `../yahtzee_explorables/` from the Sudoku root.

The observations below were checked against the actual local implementation
on 2026-12-05, on branch `main` with HEAD
`09624406b274d4f349ea7f3828b9a16f8fb5dc96`. The working tree includes existing
uncommitted changes, so these observations describe the inspected local files,
not a claim that the published website contains exactly that implementation.

## Architectural precedents

- **Mathematical logic — `src/engine/`:** modules such as `combinatorics.ts`,
  `outcomes.ts`, `scoring.ts`, `distributions.ts`, and `conditional.ts` expose
  mathematical calculations independently of scene rendering. This separation
  is useful precedent, though the directory also contains a React worker hook
  (`useMonteCarloWorker.ts`), exported by `index.ts`; it is not entirely UI-free.
- **Narrative infrastructure — `src/scaffolding/`:** coordinates narrative
  progression, active sections, model visibility, and shared presentation.
- **`Scene` and `Beat` — `src/scaffolding/types.ts`:** a scene groups a model
  component and beats. A beat has an identifier, scene, prompt, and optional
  payoff, interaction gate, and model state. `SceneModelProps` describes the
  information supplied to an interactive model.
- **`BeatContext` — `src/scaffolding/BeatContext.tsx`:** stores active beat and
  scene, satisfied gates, and revealed models. It computes the reachable
  narrative boundary from the first unsatisfied gate.
- **`BeatTrack` — `src/scaffolding/BeatTrack.tsx`:** renders prompts, conditional
  payoffs, interaction cues, and section introductions; later beats are marked
  locked beyond the current reachable boundary.
- **`useActiveBeat` — `src/scaffolding/useActiveBeat.ts`:** tracks the beat
  nearest the viewport center through scroll/resize handling and an
  `IntersectionObserver`; also coordinates model revelation with reader input
  and a timed fallback.
- **`ActiveSceneRenderer` — `src/scaffolding/ActiveSceneRenderer.tsx`:** selects
  the active scene model for the fixed right-hand stage, supplying the beat
  identifier, model state, gate callback, and reveal state. The model is keyed
  by scene, allowing state to persist across beats within that scene.
- **Interactive models and progressive disclosure — `src/scenes/` and the
  scaffolding above:** for example, `Scene4Reroll.tsx` lets readers hold and
  reroll dice, changes model state with the active beat, and reports completed
  interactions through `satisfyGate`. The narrative exposes later material
  as gates are satisfied. Some calculations also live inside scene code;
  the existing separation should be examined critically rather than assumed.
- **Mathematical tests — `src/engine/engine.test.ts`:** Vitest anchor tests
  check 252 five-dice multisets, 462 keeper sets, two-dice probabilities and
  normalization, and scoring cases. These illustrate checking known results
  and mathematical invariants independently of visual presentation.

## How to use these references

These are references, not mandatory architectural decisions. Sudoku is not
required to reproduce Yahtzee's fixed two-column layout, visual style,
interaction gates, or scene-rendering architecture. No framework or layout
choice is established by this document.

Inspect relevant implementation when a later phase needs it, record the
rationale for any adopted or rejected approach, and keep all Sudoku code and
assets independent. The neighboring repository is optional and read-only;
no files are imported, copied, or linked into a Sudoku runtime or build.

## Cultural terminology checked in Phase 00B

Consulted on 2026-12-05. These sources support the contextual glosses in
[ART_DIRECTION.md](ART_DIRECTION.md); they do not prescribe interface design or
establish a historical connection between Sudoku and Japanese gardens.
Paraphrases are deliberately brief. None of the following is presented as a
single universal canon of Japanese aesthetics.

| ID | Source and verification scope |
| --- | --- |
| C1 | North American Japanese Garden Association (NAJGA), [Japanese Gardening Terms](https://najga.org/japanese-gardening-terms-glossary/), entry `ma`: supports spatial and temporal intervals. |
| C2 | JAANUS, [shakkei 借景](https://www.aisf.or.jp/~jaanus/deta/s/shakkei.htm): specialist architectural/art-historical terminology for incorporating a wider vista into garden composition. |
| C3 | NAJGA, [The Stroll Garden](https://najga.org/stroll-garden/): uses `miegakure 見え隠れ` for the staged experience of seen and hidden elements. |
| C4 | NAJGA, [Aesthetics](https://najga.org/aesthetics/), sections on fukinsei and mitate: supports asymmetry and reinterpretation in garden aesthetics. |
| C5 | Sainsbury Institute for the Study of Japanese Arts and Cultures, [Alfred Haft, Aesthetic Strategies of the Floating World](https://www.sainsbury-institute.org/publications/aesthetic-strategies-of-the-floating-world-mitate-yatsushi-and-furyu-in-early-modern-japanese-popular-culture/): publication overview provides another artistic context for mitate. The book itself has not been reviewed in this phase. |
| C6 | NAJGA, [Nature: Essence and Quintessence](https://najga.org/nature-essence-and-quintessence/): discusses `shizen 自然` as refined or cultivated naturalness in the garden context. |
| C7 | [Japanese Aesthetics, Stanford Encyclopedia of Philosophy](https://plato.stanford.edu/entries/japanese-aesthetics/), §6: scholarly account of yūgen and its suggested depth, with poetic and Nō contexts. |

Japanese chapter labels and English subtitles remain editorial proposals.
Source verification of these seven concepts is not a substitute for linguistic
review of chapter titles, nor a claim that every chapter label is a traditional
aesthetic term. Further cultural claims will need their own evidence.

## Mathematical source checked in Phase 00B

**M1.** Gary McGuire, Bastian Tugemann, and Gilles Civario,
[There is no 16-Clue Sudoku: Solving the Sudoku Minimum Number of Clues Problem](https://arxiv.org/abs/1201.0749),
arXiv:1201.0749, revised 2013. Reports an exhaustive computational proof that
17 clues is the minimum for a uniquely solvable standard 9×9 Sudoku with
3×3 boxes.

This does not cover variants or guarantee uniqueness for every 17-clue
selection. Checked for planning; the computation was not reproduced.
Illustration and example-validation boundaries are recorded under
[I04](CREATIVE_IDEAS.md#i04--explore-the-17-clue-boundary).

## Research still required

| Topic | Evidence needed before reader-facing use |
| --- | --- |
| Modern Sudoku history and international development | Primary publication records and reliable histories distinguishing invention, naming, editorial conventions, and popularization. Japan's contribution to visual composition needs specific evidence, not inference from this project's art direction. |
| Rules, symbols, and transformations | Reliable rule definitions and verification that each proposed transformation preserves the stated constraints; do not conflate equivalent solutions with identical puzzles. |
| Number of completed grids | Original enumeration and clear counting conventions, especially whether symmetrically equivalent grids are distinguished. No numerical total is asserted here. |
| A concrete 17-clue example | Traceable puzzle provenance, reproducible uniqueness check, and validated comparison states if I04 is pursued. |
| Solving techniques and logical chains | Reliable definitions, explicit premises, independently checkable eliminations, and consistent terminology for the selected curriculum. |
| Constraint satisfaction, graph coloring, combinatorics, complexity | Primary mathematical sources and a clear distinction between fixed-size puzzles and generalized problem families. |

This queue identifies future research; it does not approve every topic for
inclusion or begin Phase 01.
