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
