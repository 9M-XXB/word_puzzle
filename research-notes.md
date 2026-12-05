# Word World Puzzle · Research Notes (2026-12-03)

> **Researched and written by ZCode (coding agent, model GLM-5.3-Flash)**, answering the four research questions set by the author: (1) how to achieve the visual effect of "English words constituting the 2D scene objects"; (2) whether there are prior references; (3) how to implement it (the engineering route); (4) what the story could be.
> **Evidence standard**: prior-game facts rest on web retrieval dated 2026-12-03 (sources in §6); the implementation routes and story drafts are stated on a design/(inference) basis — derived, not measured.

---

## 1. Prior-art inventory (ordered by similarity)

### 1.1 Typoman (the most direct precedent)

- **Fact**: a 2D puzzle-platformer from the German studio Brainseed Factory, first released on the Wii U eShop in 2016 and later landing on Steam/Xbox/PS4/Switch/mobile as *Typoman: Revised*. The player controls a small creature built from the letters "HERO"; the core mechanic is **collecting and rearranging scattered letters to spell words that have real effects** — spell "RISE" and a platform rises, while misspelled words become obstacles/enemies; the art is gloomy surrealism. Sources: [typoman.net](http://www.typoman.net), [Wikipedia](https://en.wikipedia.org/wiki/Typoman) (retrieved 2026-12-03).
- **Significance for this idea**: **"letters-as-objects + editing a word edits the world" is already commercially validated** — there is no feasibility risk in the visual approach.
- **Difference from this idea**: Typoman has no case dimension (its letters are all in uppercase form), no word-game levels (wordle/crossword), and its story is mood-driven rather than a structured syntactic "one-sentence world".

### 1.2 Lost Words: Beyond the Page

- **Fact**: a 2D narrative adventure platformer published by Modus Games (PC/PS4/Xbox/Switch) whose world sits **on the diary pages** of a girl named Izzy — the player **advances by walking on written text**, the text being both platform and puzzle tool; the diary page and the fantasy world Estara alternate as two layers; the narrative is fixed (a coming-of-age story). Sources: [Steam](https://store.steampowered.com/app/599610), [official site](https://lostwordsgame.com) (retrieved 2026-12-03).
- **Significance**: the commercial viability of **"text-as-scene + fixed plot, fixed ending" is validated** — the story structure of this idea (fixed story, fixed ending) is shown to work by this precedent.
- **Difference**: in Lost Words the words are static platforms (word meaning does not affect behaviour); here the words are **deformable mechanisms** (case/spelling changes alter how they behave).

### 1.3 Type:Rider

- **Fact**: a 2D puzzle platformer by Arte and Ex Nihilo: the player is the two dots of a colon travelling through 10 chapters built from letters and famous typefaces (cave paintings → Gutenberg → Garamond → Didot → Helvetica), collecting ampersands (&) and unlocking encyclopaedia entries on the history of type. Source: retrieval roundup (Fast Company calls it "the ultimate video game about typography") (retrieved 2026-12-03).
- **Significance**: the art direction of **"a world built from typefaces" is validated**, and it shows that typography itself can carry a game theme with a real audience.
- **Difference**: no word-meaning mechanisms, no word-game levels, no fixed narrative (it is a tour through type history).

### 1.4 Baba Is You

- **Fact**: Hempuli's (Arvi Teikari) rule-editing block-pushing puzzle game: rules exist inside the scene as pushable word blocks ("BABA IS YOU" / "WATER IS SINK"), and pushing a word block rewrites the rule; word blocks fall into noun/verb/property classes, and any change of position is re-parsed immediately. Source: retrieval roundup (retrieved 2026-12-03).
- **Significance**: **the most popular precedent for the interaction paradigm "rearranging words changes the world's rules"** — this idea's "change one letter, change the effect" is paradigmatically of the same family (its non-glyphic version).
- **Difference**: Baba's word blocks are logic blocks with no typographic rendering dimension; this idea changes the **glyph** (case / typeface similarity), not the **word-meaning logic**.

### 1.5 Uppercase (the closest precedent for the case mechanic)

- **Fact**: an indie daily word game (gardinerbryant.com) whose mechanic is exactly case conversion — "Uppercase would convert all letters in the puzzle to its uppercase equivalent", with letter values and multipliers. Sources: [gardinerbryant.com/uppercase](https://gardinerbryant.com/uppercase), the developer's refinement blog post (retrieved 2026-12-03).
- **Significance**: **case conversion as gameplay already has a precedent inside "pure word games"** — the case mechanic as such is not a world first; but **"case switching driving changes in 2D scene objects" (the `o`→`O` hole growing, the I/l visual swap changing a mechanism) turned up no precedent among 2D scene/platform/puzzle games in the search** — that is exactly where this idea's niche lies (search basis: English keyword-combination search, 2026-12-03; it does not rule out obscure jam games that were never indexed).

### 1.6 Letters: A Written Adventure

- **Fact**: an indie letter-manipulation narrative adventure (lead-level evidence: this round only confirms its existence and the direction of its mechanic, details unverified). Source: YouTube demo video (retrieved 2026-12-03).
- To be filled in: mechanic details and platforms.

### 1.7 Summary: the niche

| Already validated (no need to re-prove) | New pillars this idea adds |
|---|---|
| Letters constitute characters/objects/the world (Typoman/Lost Words/Type:Rider) | **Case switching drives scene-object change** (the o→O hole, the I/l same-shape swap) — no precedent seen inside scene games |
| Editing a word changes the world's effect (Typoman) | **Classic word-game levels (wordle/crossword) fused into narrative puzzling** (no precedent seen for this fused form) |
| Fixed plot + a world of text (Lost Words) | Typography-driven puzzles (I/l sameness depends on typeface selection — typeface choice becomes a puzzle-design resource) |

---

## 2. Interaction mechanics in detail (the design space expanded from the author's two examples — (inference))

### 2.1 Case switching (the o→O hole)

- **Physical expression**: the glyph's collision box interpolates with the actually rendered size of each case — `o`→`O` increases the height/opening so the hero can pass through. Technically take the glyph's real bounding box (Canvas `measureText` + `actualBoundingBoxAscent/Descent`) rather than inferring it from the font size, so it stays correct per typeface.
- **Expanding the design space** (many puzzle fronts for one verb): `o`→`O` turns a hole into a doorway; `p`→`P` has its hole sealed off by the "stem" (an inverted puzzle); `c`/`C` as a crack versus a gaping mouth; a lowercase letter is "one notch shorter" and can duck under a high rail. Case is at once a **size word** and an **identity word** (see 2.2).
- **Inverted puzzles**: switching uppercase back to lowercase shrinks an obstacle or "demotes" an enemy (uppercase = strong/large/formal, lowercase = weak/small/humble — the feel of case is itself level language).

### 2.2 The I/l visual swap (a typographic puzzle)

- **Typographic fact**: in most sans-serif typefaces (the Helvetica/Inter/Roboto families) `I` and `l` are almost identical (a bare vertical stroke), distinguishable only in serif faces or faces with tails — **typeface selection therefore becomes a puzzle-design resource**: the same level plays at different difficulty under different fonts, and "changing the font" can itself be a puzzle tool.
- **Puzzle fronts**: `lives`→`Iives` (l swapped for I — visually indistinguishable, but the semantics/mechanic check changes); the sentence "I lie" ↔ "l lie" (the first person versus the lying l); a door plate "LI" ↔ "l1" (the triple sameness with the digit 1 — a classic typography joke); a mechanism where serif tails appear or vanish with the angle of the light (if serif-face switching is introduced).
- **Caveat**: the check for such puzzles must **separate "visually identical" from "machine-resolved"** — the player sees the same shape, the system tests the real character; that gap is the core of the puzzle (visual deception), but the player must be given consistency and learnability (the sameness rules stay stable within a level).

### 2.3 Classic word-game levels (wordle/crossword)

- **Wordle levels**: the answer is the key to the door — only by guessing the chapter's keyword does the door built from that word unlock; under a fixed plot each chapter has exactly one answer, with a cap on attempts (or unlimited attempts that count into the ending rating).
- **Crossword levels**: a broken sentence-bridge in the scene / a plaque with missing letters — fill in words from the across clues, and a correctly filled word turns into a traversable solid (the word is "written alive").
- **Fusion principle** (self-consistency with a fixed ending): every answer word is a **plot keyword** — the solving process is step by step "spelling out" the final ending sentence, so the fixed ending and the puzzles mesh naturally (the last chapter's answer = the ending sentence itself).

---

## 3. Routes to the visuals (three options compared — (inference))

| Route | Approach | Advantages | Cost/risk |
|---|---|---|---|
| **A. Extend an existing glyph-rendering base** | Evolve an existing glyph engine (already has x/y/font-size/rotation rendering plus normalisation): add per-glyph collision boxes, a player controller, a mechanism state machine, a case-switch animation | Reuses field-tested glyph rendering and glyph-composition experience | The engine was designed for "slide presentation" and has no game loop or collision — the retrofit may cost more than a rewrite |
| **B. Standalone lightweight web game (recommended starting point)** | Native Canvas/DOM: `measureText` for bounding boxes, CSS/canvas transforms for animation, a fixed-script state machine | Designed entirely around the puzzle needs; distribution is just a web page | The engine is written from scratch (character control/collision/level loading) |
| **C. Game-engine version** | Godot (Label / per-character shaders) or Unity (TextMeshPro per-character deformation) | Physics collision, animation and scene management come ready-made | Desktop distribution, heavy stack; overweight for the prototype stage |

**Typography technical notes** (inference):
- Per-character bounding boxes: `actualBoundingBoxLeft/Right/Ascent/Descent` from `ctx.measureText` give the glyph's real ink bounds (kerning affects how the string splits per character, so accumulate render offsets or draw each character separately);
- The case-switch animation = **cross-fade plus bounding-box interpolation** between the old and new glyph (the collision box size follows the interpolation, so "the hole grows" can actually be animated); a variable font can grade weight and shape within a single font file, which suits the transition;
- Choosing a face for the I/l sameness: the Inter/Helvetica/Roboto sans-serif families deliver the "nearly identical" effect; the font switch can also be exposed in settings as an accessibility option for the puzzles;
- Composition vocabulary already proven in practice: the sword method (s = hilt / w = crossguard / o r d = blade / the ascender of the lowercase d = tip) — this project's item sprites use it directly.

---

## 4. Story directions (three drafts, all fixed plot / fixed ending — (inference))

| Draft | Setting | How case/word games carry the narrative | Tone |
|---|---|---|---|
| **"i"** | The protagonist is a lowercase `i` living in a sentence where every important character is uppercase; it wants to earn the standing to "become an uppercase I". The i/l sameness is a narrative device: it was once mistaken for someone else (or someone impersonated it). Final chapter: it discovers lowercase is not a defect but another shape — the ending freezes there | Case = identity/standing; I/l = an identity-confusion puzzle running through three chapters; the wordle chapter answers are the "letter evidence about itself" it gathers on the way | Introverted, self-identity, bittersweet |
| **"From Capital to Full Stop"** | The whole game is one sentence unfolding: the hero starts at the opening capital letter, passes through rooms each made of a word, and finally reaches the full stop. Each room's answer is a word; once they are all placed the sentence is complete — and a complete sentence is the end of the game (the fixed ending holds by construction) | The crossword bridge and the wordle door are exactly isomorphic with the narrative goal of "reading this sentence to the end"; case switching expresses the layering between rooms (uppercase = where a world begins) | Structural, a "grammar fantasy" outside the Cthulhu register |
| **"The CAPS Kingdom"** | Uppercase letters rule the kingdom and lowercase letters are commoners; the player is a lowercase insurgent who switches case to slip into the uppercase district (disguise) or shrink down to squeeze through gaps (the o-hole family) | Case = class plus stealth mechanics; word-game levels = the insurgents' intelligence decoding (cracking the uppercase authority's notices wordle-style) | Dystopian, the same temperament as Typoman but with original mechanics |

All three drafts share one engine and one set of interaction verbs; they differ in script and art mood. Once the author decides, they can be merged and advanced together.

---

## 5. Scale judgement and placement conclusion

- **Scale**: a complete work = dedicated engine features (character control / glyph collision boxes / switch animation / mechanism state machine) + the script and teaching design of 10–20 puzzle levels + story writing + typographic tuning — for an amateur engineer that is on the order of **several months**, and the genre (deterministic puzzling) is the design opposite of an open-ended LLM sandbox.
- **Reusable**: the English glyph-composition visual language (the sword method and friends) and the glyph-rendering experience — the kinship is **technical**, not an extension of the same product.
- **Conclusion**: per the author's rule, **split off into a standalone idea** (this folder). Nothing else is shared with other projects.

---

## 6. Sources (retrieved 2026-12-03)

| Precedent | Source |
|---|---|
| Typoman | [typoman.net](http://www.typoman.net), [Wikipedia: Typoman](https://en.wikipedia.org/wiki/Typoman) |
| Lost Words: Beyond the Page | [Steam page](https://store.steampowered.com/app/599610), [official site](https://lostwordsgame.com) |
| Type:Rider | Retrieval roundup (Arte & Ex Nihilo; Fast Company quote cited second-hand) |
| Baba Is You | Retrieval roundup (Hempuli/Arvi Teikari) |
| Uppercase | [gardinerbryant.com/uppercase](https://gardinerbryant.com/uppercase) and its [refinement blog post](https://gardinerbryant.com/uppercase-gets-some-refinements) |
| Letters: A Written Adventure | [YouTube demo](https://www.youtube.com/watch?v=SvgToc2uhls) (lead-level evidence) |
