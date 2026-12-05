# Learning architecture

Phase 01 proposal, 2026-12-05. Purpose: connect intended understanding to
independent evidence and then to experiences. This is a recommended design for
a longread, not an approved syllabus or a formal course. Author-review items
are recorded in [DECISIONS.md](DECISIONS.md).

## Reader and promise

The primary working reader is curious but may never have solved Sudoku. Assume
no candidate notation, set theory, probability, or formal logic. The reader can
compare symbols and follow a short explanation. Introduce the grid's rules and
notation when needed, with a small-grid scaffold as a proposal, not a prerequisite.

A second reader knows basic solving but may not have considered why the methods
work or how they relate. Offer that reader proofs, counterexamples, changes of
representation, and unfamiliar applications. Familiarity with a technique name
is not a reason to require repeated elementary drills.

The intended change is from looking for a number to identifying what information
would make a conclusion necessary. Finishing an entire difficult puzzle or
memorizing every technique name is not the promise.

## Backward design, lightly applied

Use the ordering of Understanding by Design: identify the desired understanding,
decide what would reveal it, then design the encounters. Independent explanation
and transfer matter more than activity completion. This adapts the planning
logic of McTighe and Wiggins; it does not import grades, classroom schedules, or
a compulsory assessment structure. [E1](REFERENCES.md#e1)

The outcome/action mapping below is this project's proposal. The evidence tasks
are opportunities to expose reasoning, not automatic claims that learning has
occurred. Actual reader testing belongs to later phases.

## Outcomes and evidence map

R = recognition; A = application; E = explanation; T = transfer. The last two
columns connect intended evidence to experiences, not to software components.

| ID | Desired understanding | Independent evidence to seek | Preparatory encounters → evidence beat |
| --- | --- | --- | --- |
| U01 | Constraints, not arithmetic, organize the grid. | A/E: preserve a puzzle under a symbol relabeling and explain which relations must stay unchanged. | PR-B01/B02 → PR-B03; WH-B02. |
| U02 | Local consistency, existence, uniqueness, and a particular deduction answer different questions. | E/T: explain what two valid completions prove and why one found completion does not prove uniqueness. | PR-B04/B05 → NS-B05; WH-B03. |
| U03 | Absence can be evidence when the relevant possibilities have been ruled out. | A/E: justify a placement from a cell's remaining digit or a digit's remaining location, naming the relevant peers/unit. | NS-B01/B02/B03 → NS-B04. |
| U04 | A local restriction can constrain a neighboring region without identifying the exact cell. | A/E/T: eliminate from the correct side of an intersection on an unfamiliar orientation and identify a near-miss. | BS-B01/B02 → BS-B03. |
| U05 | A group can reserve possibilities without assigning each member. | A/E/T: justify a pair/triple elimination and reject a group with an extra candidate or location. | GR-B01/B02/B03/B04 → GR-B05. |
| U06 | A geometric pattern is evidence only because it represents complete constraint coverage. | R/A/E: identify base and cover units, make an elimination, and explain why an extra base candidate defeats it. T: handle a transposed or sparse pattern. | GE-B01/B02 → GE-B03/B04. |
| U07 | Exhaustive local alternatives can imply a common conclusion without choosing the true branch. | E/T: cover both pivot cases in a fresh XY-Wing and justify which targets are affected. | PW-B01/B02 → PW-B03. |
| U08 | Logical relationships can be composed while preserving the direction of each inference. | E/A: explain a short supported chain and identify an invalid weak-to-strong inference. Independent chain discovery is optional depth. | LC-B01/B02/B03 → LC-B04. |
| U09 | Changing perspective is a deliberate strategy; justified progress need not mean a solved puzzle. | T/E: choose a useful view in an unlabeled state, make and defend a deduction, or correctly explain why a proposed move is unsupported. | Whole journey → WH-B01/B02/B03. |

## What counts as evidence

| Level | Credible evidence | Insufficient substitute |
| --- | --- | --- |
| Recognition | Select relevant objects and distinguish a matching pattern from a near-miss. | Repeat a label after an animation. |
| Application | Produce a valid placement/elimination with premises available but the answer unmarked. | Click the only enabled cell. |
| Explanation | Identify the constraint that rules out alternatives, including why the target is affected. | Say that the app accepted the move or that it matches a stored solution. |
| Transfer | Use the relationship on a different state, orientation, digit labeling, or representation without being told the technique. | Replay the teaching example with its answer remembered. |

Correctness without a rationale is evidence of application at most; a clear
rationale on a new state supports explanation and transfer. An unsuccessful
attempt followed by a sound revision is useful evidence of reasoning. No score,
pass mark, timing threshold, or mandatory gate is proposed.

## Progression and prerequisite repair

1. **Orient:** encounter a readable grid, vary its symbols, and learn what a
   completed state must satisfy. A short 4×4 encounter can reduce visual load;
   explicitly reset the scale to standard 9×9 before the 17-clue result.
2. **Read alternatives:** distinguish a blank cell from an absence of information;
   learn candidates, peers, and the two directions of a single.
3. **Widen the scope:** let region intersections and groups make progress when
   the displayed reasoning has not yet forced a placement.
4. **Change representation:** follow one digit across several rows/columns.
   Compare the logical basis of a fish with a merely suggestive shape.
5. **Follow alternatives:** investigate a small set of conditional cases, then
   recognize implications as objects that can be joined.
6. **Choose a perspective:** return to unfamiliar states without a technique
   label, and reflect on how the reader's attention has changed.

These are conceptual dependencies, not a universal difficulty ranking. Fish is
not a prerequisite for XY-Wing; groups and wings develop different branches
of reasoning. The proposed reading order joins them editorially.

Offer a brief reminder or an explained example when a prerequisite is missing.
Readers may inspect an explanation, revisit, continue, or skip optional material.
Reveal support without treating the resulting guided success as independent
evidence. Direct explanation is a legitimate route through a difficult passage.

## Misconceptions to make observable

- A surviving candidate is possible under current information, not necessarily
  extendible to a full solution or equally likely to be true.
- An elimination is progress even when no placement follows immediately.
- Two candidate cells do not automatically form a strong link; coverage matters.
- Changing the display does not change mathematical truth. A hidden mark may
  remain a candidate; a crossed-out candidate requires justification.
- A puzzle's unique solution does not justify a visually appealing deduction.
- Local proof by cases and exhaustive solution search are distinct activities;
  search is valid mathematics but may not explain the structure being taught.

## Reader-study questions for later phases

Ask a novice to explain a deduction in their own terms and then try a near-miss.
Ask a basic solver to interpret the same relation in a new representation.
Observe whether support helped reasoning or merely supplied the answer. Use
these observations to revise scope and pacing; no learner outcomes are claimed
as already validated. Access, language, and device needs remain author-review
questions, with early legibility and alternative-input checks recommended.
