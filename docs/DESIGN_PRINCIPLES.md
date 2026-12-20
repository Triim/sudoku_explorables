# Design principles

Purpose: turn the educational philosophy into practical review criteria.
The principles below express the brief; the review questions are proposed ways
to evaluate them, not a completed learning architecture.

## Educational principles

| Principle from the brief | Review question for later work |
| --- | --- |
| Introduce a problem before its solution. | Does the reader have a reason to want the idea before seeing its name or rule? |
| Let readers explore constraints and test hypotheses. | Can a meaningful choice change what the reader observes, and can its consequence be understood? |
| Name ideas when terminology becomes useful. | Does the term describe something the reader has had an opportunity to notice? |
| Connect new techniques to earlier discoveries. | Can the new reasoning be related to an already understood constraint or relationship? |
| Distinguish exploration from demonstration. | Is it clear whether the reader is investigating alternatives or following a deliberately selected argument? |
| Include independent application. | Can the reader use an insight without the same highlights or sequence of prompts supplying the answer? |
| Explain why a deduction is valid. | Are the premises, relevant constraints, and necessary conclusion inspectable? |
| Give every interaction pedagogical value. | What can the reader learn by acting that passive progression alone would not reveal? |
| Simplify the view when complexity increases. | Can irrelevant information recede while the context needed to justify the conclusion stays available? |
| Make all mathematics verifiable. | Is the example reproducible, and does each displayed deduction have a checkable justification? |

## Evidence, pacing, and reader agency

Exploration can have a bounded space of useful choices. It need not become an
unrestricted Sudoku game. A guided demonstration is valuable when identified
as such; advancing an animation does not by itself constitute discovery.
Avoid both a procession of Next-button animations and a uniform interaction
pattern imposed on every chapter.

Independent application should test the reasoning, not memory of a highlighted
cell. Later learning design must decide the form and level of support. No
scoring scheme, completion gate, hint system, or required solve is chosen here.

Visual simplification must distinguish information hidden for focus from a
candidate eliminated by logic. Aesthetic absence must not imply a deduction
that has not been justified. Similarly, an attractive pattern or a correct
answer is not evidence that the explanation leading to it is sound.

## Proposed verification practice

For each mathematical example, later phases should record its source or
construction, rules, initial state, relevant premises, conclusion, and a way
to reproduce the check. Claims of uniqueness need a uniqueness check;
technique explanations also need validation of their premises and inference,
not merely confirmation that an elimination agrees with a stored solution.
The exact data format and verification tools are deferred.

A visual example illustrating a theorem is not a proof of the theorem's full
scope. Historical claims and cultural terminology need traceable references
rather than thematic plausibility. [REFERENCES.md](REFERENCES.md) records the
current evidence and the remaining research.

## Proposed inclusive review criteria

The brief does not specify accessibility mechanisms or device targets. As a
working recommendation for Phases 01–03, evaluate whether meaning survives
without color alone, whether core reasoning remains available with reduced
motion, and whether relevant controls and explanations can be used without
precise pointer gestures. Test text and candidate legibility at smaller sizes.
These are proposed criteria, not evidence that the author has selected a
particular interface, device matrix, or compliance target.

## Review a candidate experience

Ask what changed in the reader's understanding, how the reader could explain
that change, and whether the same insight transfers to another situation.
Then assess visual coherence and precision with the same seriousness as the
logic. Resolve tensions through documented rationale, not by automatically
prioritizing either spectacle or comprehensiveness.

## Author requirements for the reader experience

Use approximately 18–22 px for ordinary reading, with comfortable sizes for controls,
captions, navigation, annotations and mobile reading. Keep all text at full contrast.
Use space, alignment, proximity and scale for hierarchy. Enlarge or isolate a
candidate set when the grid becomes dense.

Keep only prose that advances the subject and labels needed to act. Remove
implementation notes, editorial commentary, status labels, slogans, apologies,
redundant prompts and repeated rhetorical contrasts. Put verification outside the work.

Use one primary typeface and at most two ordinary weights, with a compatible Japanese
face and coherent mathematical glyphs. Audit rendered fonts and fallbacks in the browser.

Give each chapter a full viewport containing only a Japanese character or
principle name. Phase 03R opens with 間. Omit numbers, translations, subtitles,
captions and eyebrows. The prose can express the principle through the subject.

These are confirmed requirements for Phase 03 and later reader-facing work:

- No small, faded, low-contrast, or visually diminished text. Ordinary reading
  text should be approximately 18–22 px and comfortable on mobile. Mathematical
  candidates remain legible; simplify or enlarge a dense representation.
- Remove meta-commentary, technical/editorial annotations, experimental labels,
  apologies, redundant clarifications, slogans, unnecessary instructions, and
  repetition. Each visible phrase must teach, orient an essential interaction,
  or contribute necessary sourced context.
- Use one primary typeface, at most two ordinary weights, and a compatible
  Japanese face where needed. Check computed fonts and fallback behavior.
- Begin each chapter with a full-viewport composition containing only its
  Japanese character or character group. For this slice: 間, then 借景.
- Let the passage read as one continuous journey. Preserve native scrolling and
  reader agency; change layout when the material calls for a different view.
- Ground historical and mathematical claims in the project's verified
  references. Keep technical verification outside the reader-facing narrative.
