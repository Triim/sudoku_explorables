# Art direction

Purpose: express the artistic grammar and its cultural grounding. This is a
direction document, not a final visual system. Status and unresolved choices
are recorded in [DECISIONS.md](DECISIONS.md).

## Composition before decoration

The confirmed direction is contemporary minimalist editorial design informed
by Japanese compositional principles. The influence should be felt in attention,
spacing, relationships, and discovery. Avoid stereotypical imagery, excessive
symbolism, superficial Japanese-themed decoration, and ornamental animation.

The seven inspirations below are not a single historical system, an account of
Sudoku's origins, or a scheme assigning one Japanese concept to every technique.
Their meanings have specific contexts. The right-hand column is this project's
proposed artistic interpretation, not a claim made by the cited sources.

## Cultural terms and possible applications

Source details and verification boundaries are in
[REFERENCES.md](REFERENCES.md#cultural-terminology-checked-in-phase-00b).

| Term | Source-grounded meaning in the relevant context | Possible project interpretation — not a scene requirement |
| --- | --- | --- |
| **Ma (間)** | Spatial and temporal intervals, including the space between objects and experiences. [NAJGA glossary](https://najga.org/japanese-gardening-terms-glossary/) | Give relationships room to register; allow a pause after an insight. An empty cell can become something to attend to, rather than visual waste. |
| **Shakkei (借景)** | Garden composition incorporating scenery beyond its immediate bounds. [JAANUS](https://www.aisf.or.jp/~jaanus/deta/s/shakkei.htm) | Make a local deduction intelligible through the wider grid; preserve a visible relationship between detail and context. |
| **Miegakure (見え隠れ)** | Orchestrated partial visibility and successive encounters in a stroll garden. [NAJGA, The Stroll Garden](https://najga.org/stroll-garden/) | Reveal a useful relationship when the reader has a reason to seek it. This does not prescribe scroll gates or forced waiting. |
| **Mitate (見立て)** | Seeing one thing as another; in other artistic contexts it also involves allusive juxtaposition. [NAJGA, Aesthetics](https://najga.org/aesthetics/); [Sainsbury Institute](https://www.sainsbury-institute.org/publications/aesthetic-strategies-of-the-floating-world-mitate-yatsushi-and-furyu-in-early-modern-japanese-popular-culture/) | Reinterpret a familiar grid as a different representation while keeping the mathematical correspondence legible. |
| **Shizen (自然)** | In garden design, apparent naturalness can be deliberately cultivated and refined. [NAJGA, Nature: Essence and Quintessence](https://najga.org/nature-essence-and-quintessence/) | Let controls and transitions feel motivated by the subject; remove unnecessary artifice without treating polished design as effortless or undesigned. |
| **Fukinsei (不均斉)** | Asymmetry in aesthetic composition. [NAJGA, Aesthetics](https://najga.org/aesthetics/) | Explore asymmetry in the page and its distribution of attention. Keep mathematical grids and alignment precise. |
| **Yūgen (幽玄)** | Suggested depth or profundity, discussed in poetry and Nō as well as other arts. [Stanford Encyclopedia of Philosophy, §6](https://plato.stanford.edu/entries/japanese-aesthetics/) | Allow the reader to sense further connections without presenting everything at once. Suggestion must not obscure the justification of a deduction. |

These are compact contextual glosses, not exhaustive definitions. The chapter
labels in [PROJECT_VISION.md](PROJECT_VISION.md) are separate editorial
proposals; resemblance to this table does not make their sequence binding.

## Visual qualities to pursue

- **Surface:** subtle paper or washi-inspired texture, subordinate to text and
  candidate legibility. “Rice-paper” describes the author's visual reference,
  not a claim about the material composition of washi. The actual texture,
  strength, and use remain to be tested.
- **Typography:** considered relationships between prose, Japanese characters,
  English subtitles, numerals, and small candidate marks. No typeface, font
  pairing, size system, or lettering treatment is selected.
- **Space and composition:** generous negative space and asymmetry where useful
  in the overall page. The reading order should remain clear. A fixed
  two-column arrangement is not a default.
- **Color and geometry:** restrained color with an explanatory function;
  geometric precision in mathematical diagrams. Palette and candidate encoding
  are unresolved.
- **Motion:** carefully choreographed changes with visual continuity between
  states. A reader should be able to follow what changed and why; exact
  transitions, durations, and navigation mechanisms remain open.
- **Rhythm:** distinguish exploration, explanation, and contemplation in pace
  and density. These are expressive modes, not a mandatory three-part chapter
  template or a requirement for constant slowness.

## Titles and experiments

The Phase 03 title treatment below supersedes the earlier proposals for paired titles.

Phase 02 should compare visual possibilities against actual learning needs,
not produce a decorative theme in isolation. Its questions include whether
texture competes with small numerals, whether removing visual information
clarifies an argument, and whether a transition preserves orientation.

Specific metaphors and transformations live in
[CREATIVE_IDEAS.md](CREATIVE_IDEAS.md). In particular, a grid-to-rock-garden
transformation is optional: no placement, recurrence, or inclusion is decided.

## Phase 03R composition

The cover shows an empty square at the meeting of two lines. Their geometry
returns at working scale when a column crosses the row. The open space above
and below the row leaves room for the column and the rest of the board. The
long line appears first, and the cells open out from their intersection.
A repeated digit pulses at its location, so the reader can see which neighbour
rules it out. The title field and 間 use opposite alignments. The first exercise
ends at the right margin, then the intersection settles lower and farther left.

Use the locally served Literata for Cyrillic, prose and digits. 間 uses the
existing Noto Sans JP subset. The opening uses a single ordinary weight.

## Phase 03S continuation

Carry the opening's palette and face through the prologue and 間. The pale field
at the first intersection returns through a gradient into paper. Later scenes
use a shared paper ground, with alternating axes of alignment and variable gaps.
The print scene holds one grid in view while the three passages scroll past.
Its typography, scale, placement and clue symmetry change with the publication.
It is an original diagram of shifting print layouts.

The known 17-clue grid returns in 間 with the reader's attention on one row.
The initial candidate list sits outside the board at reading scale. Each check
of a unit marks exclusions there, and an inspected digit points back to the
concrete neighbour that rules it out. A placed digit changes the nearby cells
whose candidate set has genuinely shrunk.

## Author requirements for the reader experience

Small, faded, or low-contrast text is prohibited across the entire reader
experience, including captions, controls, candidates, and mobile.
Use approximately 18–22 px for ordinary reading, with comfortable sizes for controls,
captions, navigation, annotations and mobile reading. Keep all text at full contrast.
Use space, alignment, proximity and scale for hierarchy. Enlarge or isolate a
candidate set when the grid becomes dense.

Keep only prose that advances the subject and labels needed to act. Remove
implementation notes, editorial commentary, status labels, slogans, apologies,
redundant prompts and repeated rhetorical contrasts. Put verification outside the work.

Use one primary typeface and at most two ordinary weights, with a compatible Japanese
face and coherent mathematical glyphs. Audit rendered fonts and fallbacks in the browser.

Give each chapter a full viewport containing only a Japanese character or principle name. The first chapter uses 間 and the closing threshold uses 借景. Omit numbers, translations, subtitles, captions and eyebrows.
Introduce the underlying principle in the prose that follows.

These are confirmed author requirements, superseding experimental treatments:
all text stays fully legible, with ordinary reading text around 18–22 px and
comfortable mobile sizing. Do not make captions, controls, navigation, candidate
annotations, or secondary information small or faded. If candidates crowd a
diagram, change the representation or isolate the set. Use one primary
typeface and no more than two ordinary weights, with a compatible Japanese face;
inspect the actual computed fonts and fallbacks. Do not use prose as decoration:
remove meta-comments, implementation or editorial notes, status labels,
apologies, redundant prompts, slogans, and repeated ideas. A chapter threshold
contains only its Japanese character group; meaning belongs in the prose that
follows. Typography, spacing, asymmetry, geometry, subtle surface, and continuity
carry the composition without ornamental Japanese imagery or a universal layout.
