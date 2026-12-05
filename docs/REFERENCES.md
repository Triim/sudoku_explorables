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

## Phase 01 research register

Consulted 2026-12-05. Bibliographic dates below are source dates, not a claim
that a page was updated this year. Technique pages are their authors' own
explanations; no reader comments are used as mathematical authority. Statements
about educational sequencing are our proposals, not findings of these sources.

### Historical claims and their limits

<a id="h1"></a>
**H1 — Nikoli Co., Ltd., “Sudoku,” undated official page, Rules and History.**
[Source](https://www.nikoli.co.jp/en/puzzles/sudoku/).
Nikoli reports introducing Number Place to Japanese readers in 1984, shortening
its Japanese name, and adopting symmetrical clue arrangements in 1986.
This supports an editorial convention, not a Sudoku validity rule. The page
also gives the ordinary rules and notes that calculation is unnecessary.
Do not infer a garden origin, symmetric solution digits, or current circulation
figures from this historical account.

<a id="h2"></a>
**H2 — Will Shortz, introduction to *Will Shortz Presents Sudoku and a Snack*,
“How It All Began,” excerpt copyright 2006, Macmillan/St. Martin's Griffin.**
[Publisher's excerpt](https://us.macmillan.com/books/9781250062192/willshortzpresentssudokuandasnack/).
Shortz identifies the May 1979 Dell *Pencil Puzzles and Word Games* appearance
of Number Place and explains his attribution to Howard Garns from contributor
lists. The puzzle was unsigned: describe Garns as the credited or generally
accepted creator, rather than inventing a surviving signed original.
We read the published account, not original Dell issues. The excerpt also
connects a retired New Zealand judge's interest to the November 2004 Times
publication; it is not evidence that the Times invented Sudoku.

<a id="h3"></a>
**H3 — News UK, “History The Times,” entry dated 12 November 2004.**
[Publisher's timeline](https://www.news.co.uk/our-history/history-the-times/).
Records the first Su Doku in that newspaper. This is a specific publication
milestone, not a claim to the world's first newspaper Sudoku.

<a id="h4"></a>
**H4 — TIME, “Wayne Gould,” The 2006 TIME 100.**
[Profile](https://time.com/collections/the-2006-time-100/7376371/wayne-gould/).
Identifies Gould's role in supplying puzzles and persuading the London Times
to publish them in November 2004. Use this contemporary report for the named
international-popularization link, without presenting one person or one country
as the entire history.

**Historical treatment:** a concise US → Japanese editorial development →
international circulation thread is recommended. Avoid ancient-origin claims,
unverified exact dates for the name's abbreviation, and any inference that
symmetrical clue placement is mathematically required. A new historical claim
or reproduced magazine image needs its own source and permissions check.

### Mathematical and educational sources

<a id="m2"></a>
**M2 — Bertram Felgenhauer and Frazer Jarvis, “Enumerating possible Sudoku grids,”
20 June 2005.** [Paper](https://www.afjarvis.org.uk/sudoku/sudoku.pdf);
[authors' enumeration page, 27 June 2005](https://www.afjarvis.org.uk/sudoku/bertram.html).
The total is **6,670,903,752,021,072,936,960** completed standard 9×9 grids.
It counts fully labeled grids in fixed positions, not equivalence classes under
symmetries and not the number of clue puzzles. Their page supplies programs,
data, and an independent computation. We checked the result and convention,
not reran the enumeration. Its size is an optional moment of wonder, not a
required combinatorics lesson.

**M1 — Minimum clues:** retain the primary paper and scope in the
[Phase 00B record](#mathematical-source-checked-in-phase-00b). Rechecked for
Phase 01. The supplied specimen was separately checked; its data and methods
are in [EX-P04 verification](examples/EX-P04_VERIFICATION.md).
A universal minimum theorem and a verified individual example are different
evidence. Clue count is not adopted as a difficulty scale.

<a id="e1"></a>
**E1 — Jay McTighe and Grant Wiggins, *Understanding by Design Framework*,
ASCD white paper, 2012.**
[Official PDF](https://files.ascd.org/staticfiles/ascd/pdf/siteASCD/publications/UbD_WhitePaper0312.pdf).
Supports planning from desired understanding through evidence to experiences,
with independent application and transfer as indicators. Our outcomes,
chapter order, and proposed evidence tasks are original project design, not
a validated intervention or a prescribed UbD course template.

### Solving-technique sources

Bernhard Hobiger's HoDoKu documentation carries copyright 2008–2012. Andrew
Stuart's SudokuWiki articles are live author-maintained references; no original
publication date is asserted where the page does not clearly supply one.
We use definitions and reasoning, not copied puzzle images or examples.

| ID | Bibliographic entry and checked subject |
| --- | --- |
| <a id="s0"></a>S0 | Bernhard Hobiger, HoDoKu, [Introduction](https://hodoku.sourceforge.net/en/tech_intro.php): units/houses, coordinates, candidates, and peers. |
| <a id="s1"></a>S1 | Hobiger, [Singles](https://hodoku.sourceforge.net/en/tech_singles.php): cell-based and digit-location-based placement. |
| <a id="s2"></a>S2 | Hobiger, [Intersections](https://hodoku.sourceforge.net/en/tech_intersections.php): pointing versus claiming direction. |
| <a id="s3"></a>S3 | Hobiger, [Naked Subsets](https://hodoku.sourceforge.net/en/tech_naked.php): pair/triple/quad conditions; triples need not have identical lists. |
| <a id="s4"></a>S4 | Hobiger, [Hidden Subsets](https://hodoku.sourceforge.net/en/tech_hidden.php): digit-to-cell confinement and removal of other candidates. |
| <a id="s5"></a>S5 | Hobiger, [Fish: General Explanation](https://hodoku.sourceforge.net/en/tech_fishg.php): base/cover logic and sizes, including Jellyfish. The separate basic-fish page was unavailable during research; it is not relied on. |
| <a id="s6"></a>S6 | Andrew Stuart, SudokuWiki, [X-Wing](https://www.sudokuwiki.org/X_Wing_Strategy) and [Swordfish](https://www.sudokuwiki.org/Sword_Fish_Strategy): standard orientations and sparse fish. |
| <a id="s7"></a>S7 | Hobiger, [Wings](https://hodoku.sourceforge.net/en/tech_wings.php): XY-Wing, XYZ-Wing, and the relationship of W-Wing to chains. |
| <a id="s8"></a>S8 | Stuart, [XYZ-Wing](https://www.sudokuwiki.org/XYZ_Wing): additional pivot possibility and restricted eliminations. |
| <a id="s9"></a>S9 | Hobiger, [Chains and Loops](https://hodoku.sourceforge.net/en/tech_chains.php): implication direction, elementary strong/weak links, alternating chains, and more advanced variants. |
| <a id="s10"></a>S10 | Hobiger, [Coloring](https://hodoku.sourceforge.net/en/tech_col.php): conjugate pairs, simple trap/wrap, and separate components. |
| <a id="s11"></a>S11 | Stuart, [Alternating Inference Chains](https://www.sudokuwiki.org/Alternating_Inference_Chains): composing between-cell and within-cell inferences. Its broader loop discussion is not all included in our scope. |

**Terminology discipline:** “unit” and “house” are synonyms here. A strong
inference means at least one endpoint is true; the elementary conjugate/bivalue
pairs also exclude both being true. Do not extrapolate the shorthand “a strong
link can be used weakly” beyond pairs with that mutual-exclusion property.
Difficulty labels and technique taxonomies in software are not universal
pedagogical prerequisites. These qualifications are reflected in TECHNIQUE_MAP.

## Research still required

- Select and validate concrete teaching/practice states beyond EX-P04; confirm
  every candidate omission and claimed stall. Source diagrams are not automatically
  licensed, valid project fixtures, or pedagogically suitable.
- Obtain author review of scope, title/subtitle wording, publication language,
  access requirements, and depth of the final links chapter.
- If extended history is retained, inspect primary publication artifacts rather
  than expanding the brief history from unsourced retellings.
- For optional Latin-square, graph, complexity, or automated-solving material,
  obtain appropriate original mathematical sources before making new claims.
- Verify any visual representation against the exact mathematical state during
  later production; the present checks do not validate an unbuilt interaction.
