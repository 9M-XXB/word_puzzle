# Word World Puzzle · Idea Record

> Proposed by: the author (2026-12-03) · Record compiled by: ZCode (coding agent, model GLM-5.3-Flash)
> Status: **Idea record + first research round complete (2026-12-03) + lightweight web game prototype delivered — Chapter 0 tutorial finished (parts 1–4), four acts playable, 34/34 automated playthrough tests passing (2026-12-04)**. Everything in this folder is English; see §2 for how to open the game, §8 for the next steps, and [research-notes.md](research-notes.md) for the prior-art survey, the niche of the case-switch mechanic, the implementation routes and the story drafts.
> Scope: **a standalone idea** (rationale in §5).
> Citation policy: prior-art facts follow the retrieval sources in [research-notes.md](research-notes.md) §1 (retrieval date 2026-12-03); the implementation routes and story drafts are stated under a "design/inference" label.

## 1. One-line summary

A 2D puzzle game with a **fixed story**: the entire on-screen world is built from **English words** reshaped through animation effects and font/orientation adjustments; puzzles use classic English word games (Wordle, crosswords, etc.) as their level types, with **case switching** as the signature interaction.

## 2. How to open the game

### With the launcher (recommended)

```bash
cd word-world-puzzle/game
python3 serve.py
```

It picks a free port, prints a copy-ready address and opens it in your default browser:

```
  Word World Puzzle · The Letter i

  Open:  http://localhost:60216/index.html
  Folder: /Users/…/word-world-puzzle/game
  Stop:  Ctrl-C
```

Options: `--port 8777` (fixed port), `--no-browser` (print the address only), `--host` (bind address).
It always serves its own folder, so running it from anywhere works: `python3 word-world-puzzle/game/serve.py`.

### Without the launcher

```bash
cd word-world-puzzle/game
python3 -u -m http.server 0
```

The interactive-zsh helper added to `~/.zshrc` on 2026-12-04 (backup: `~/.zshrc.bak-2026-12-04`) wraps any
`python3 … http.server …` call, so this prints `Open: http://localhost:<port>/index.html` as well.
Without that helper the server prints `Serving HTTP on :: port <port> …` — read the port from that line.

- **No server, no port at all**: double-click [game/index.html](game/index.html) — it also runs from `file://`. Single file, zero dependencies, zero asset files, no network calls.
- **Any modern desktop browser** (Chrome / Edge / Safari / Firefox). The canvas is a fixed 960×540; there is no mobile layout.
- **Keys**: `← → ↑ ↓ / WASD` move · `F` interact (and rest at a save point) · `E` inventory and crafting · `Shift` switch case · `Enter` confirm · `Esc` leave a panel.
- **Screen layout**: the canvas is the world only — nothing textual is drawn on it. Prompts appear as a **centered dialog over the stage** and vanish on `Enter`; story text, the current objective, the save log and the key legend live in the **panel to the right of the stage**, outside the main view. Only the story log scrolls — the page itself never does.
- **Look**: paper-and-ink art direction after *Word Game* (《文字游戏》) — light paper per scene, black serif letters, one vermilion accent for keyholes, quest **!**, the wolf/dragon and errors, printed-rule borders and offset card shadows, no gradients or glows; props take the object's shape purely through letter arrangement (`door` is a vertical `d-o-o-r` column whose second `o` is the keyhole; `bed` stretches its middle `e` into a mattress; `camp`/`cage` stand vertically; `window` is two rows of letters) and **the only frames are map boundaries** — walls indoors, fence/tree posts outside, with the `door` set into the wall as a real opening (lintel, threshold, jamb) that is the only way out. All CSS + Canvas 2D, still no assets.
- **Save points and death**: `bed` (hut) and `camp` (clearing, forest) are save points — rest there with `F`. Walking into the `wolf` is fatal: a red death dialog appears and `Enter` puts you back at the last save point. The game auto-saves at the bed on start.
- **Where you start**: the game opens on a title screen (New game / Continue); Continue resumes the last saved run (bed/camp rest points and scene borders auto-save to `localStorage`). Chapter 0 ends when the smithy crossword lock is picked; the four acts then run to **THE END**. There is no save system — refreshing restarts from the hut.
- **Verify it yourself**: open the browser console and run `await game.testPlaythrough()`. It plays the whole game with real key events and prints 25 labelled PASS/FAIL lines (all PASS as of 2026-12-04). Other hooks: `game.state`, `game.inv`, `game.reset()`.

> Source code: [github.com/9M-XXB/word_puzzle](https://github.com/9M-XXB/word_puzzle)

## 3. The author's original statement (2026-12-03)

> The author's original statement (2026-12-03, translated from Chinese):
> "A traditional RPG story, presented as a 2D scene, where every object is an English word that has been given animation effects and adjusted font and orientation (similar to the visual style of the existing English version). The main difference from the original idea is that this is no longer fully open: it is a game with a fixed story and a fixed ending. The interactions consist mainly of the following: puzzles are built around classic English word games (such as Wordle and word filling), with case switching as the unique interaction. Concrete examples of these interactions: the protagonist must squeeze through a hole in a wall (the hole is written as `o`) but cannot get through; only after switching it to uppercase `O` can the protagonist pass. Another example: exploiting the fact that uppercase I and lowercase l look very similar in some fonts, switching a word containing `l` (or `i`) to uppercase `I` (or lowercase `l`) to achieve some effect. The research should focus mainly on how to implement this kind of visual effect, whether there are past references, how to achieve such a visual style, what the story could be, and so on. If this idea ultimately turns out to be too large, it should no longer be an extension of the earlier concept but become a standalone idea."

Breakdown of the statement as given (adding nothing beyond it):

| Element | From the statement | Explanation |
|---|---|---|
| World presentation | "every object is an English word with animation effects and adjusted font and orientation" | All 2D scene objects are rendered from English words (animation + font + orientation adjustment) |
| Story structure | "no longer fully open, but a fixed story and fixed ending" | The design principle: deterministic plot, not an LLM sandbox |
| Puzzle types | "classic English word games (such as Wordle, word filling) as the main types" | Level types fuse classic word games |
| Signature interaction | "case switching as the unique interaction" | o→O (the hole grows large enough to pass), the I/l look-alike swap (using font similarity to achieve an effect) |
| Research focus | "how to implement this visual effect, whether there are past references, how to implement it, what the story could be" | The research questions of this round (see [research-notes.md](research-notes.md)) |
| Placement rule | "if it turns out too large, no longer an extension of the earlier concept but a standalone idea" | Verdict: **standalone** (see §5) |

## 4. Core interaction examples (author-given; the seeds of the mechanic design)

| Example | Mechanic | Design implication |
|---|---|---|
| Lowercase `o` is a hole the protagonist cannot squeeze through; switching it to uppercase `O` enlarges the hole so they can pass | **Case switch = change in an object's size/opening** | The rendered glyph box (height/width) changes with case → collision-box interpolation animation |
| Exploiting that uppercase `I` and lowercase `l` are nearly identical in most fonts: switching the case of a word containing `l` (or `i`) achieves some effect | **Case switch = visual identity swap/disguise** | A typography-driven puzzle: the I/l swap does not change the word's meaning, only "who it is mistaken for" — disguised-mechanism and mistaken-identity puzzle types |

## 5. Scope decision

This idea is a **standalone project**: its story is fixed, its levels are hand-authored puzzles, and it
needs a small engine of its own (player controller, glyph collision boxes, case-switch mechanisms, level
scripting). A full work therefore means 10–20 puzzle levels plus script writing and typographic tuning —
several months for one developer.

What the project does carry over is a *technique*, not a codebase: drawing words as the things they name
(a vertical `door`, a stretched `e` as a mattress, a sword built from `s`/`w`/`o`/`r`/`d`). The visual
language is described and implemented here directly, in [game/index.html](game/index.html).

## 6. Prior art and references (first research round conclusions; details in [research-notes.md](research-notes.md) §1)

| Prior art | Similarity | Difference |
|---|---|---|
| **Typoman** (Brainseed Factory, 2016 Wii U / multi-platform Revised) | Letters form characters and objects (the HERO creature); moving/rewriting words changes the world (spell RISE and a platform rises) | No case-switch mechanic; changing a word changes its meaning (here the case swap keeps the meaning and changes only the glyph identity) |
| **Lost Words: Beyond the Page** (Modus Games, 2021) | 2D narrative platformer, **you advance by standing on the words of a diary**; words are platforms/objects | Words are static platforms (here words are deformable mechanisms); the fixed-story narrative structure matches ✓ |
| **Type:Rider** (Arte & Ex Nihilo, 2013) | The world consists entirely of letters and the history of typography (ten chapters, Gutenberg→Helvetica) | The player is the two dots of a colon; no word-meaning mechanisms, no word-game levels |
| **Baba Is You** (Hempuli, 2019) | "Push words to rewrite rules" — words as logic (BABA IS YOU) | Words are logic blocks, not glyph renderings; no typographic dimension |
| **Uppercase** (indie daily word game) | **Case conversion itself is the gameplay** (whole words to uppercase) | A pure word game with no 2D world (case switching + scene gameplay is this idea's niche) |
| **Letters: A Written Adventure** | Letter-manipulation narrative adventure | Clue-level only (this round confirmed existence; details to be filled in) |

**Niche conclusion**: words make up the world (proven feasible by Typoman/Lost Words/Type:Rider) + rewriting words changes effects (proven by Typoman) + **case switching as scene interaction** (no precedent found within 2D scene games; among word games only the single case of Uppercase) + fusion with classic word-game levels — the combined niche holds, and case switching is the most original pillar of this idea.

## 7. Open questions (to be answered, drafted by ZCode)

1. Precision of glyph collision boxes: can Canvas `measureText`/`actualBoundingBox` yield stable per-character bounding boxes (kerning/ligatures affect per-character splitting)?
2. Deformation expression of the case-switch animation: is `o`→`O` a pure size interpolation or a glyph cross-fade? Can variable fonts take part?
3. The I/l look-alike depends on font choice: which open-source fonts (Inter/Helvetica family) guarantee I and l are visually identical? How do you give the player a "look-alike hint" in high-contrast scenes?
4. Level structure of the fixed story: chapterized (one word-game type per chapter) or free exploration of a single scene?
5. How the Wordle/crossword levels fuse with the narrative (is the answer the door key? is the answer a story branch? how does a fixed ending stay consistent with multi-step answers)?
6. Engine choice: extend an existing glyph-rendering base vs a standalone web game vs Godot/Unity?

## 8. Next steps (suggested)

- [x] Pick the font and rendering-route prototype (o/O switching that changes the collision box) — ✔ merged into act 1 of [game/](game/)
- [x] White-box design of one complete puzzle level — ✔ the four-act prototype (o/O hole, l→I opening the cage, riddle-for-the-key, dragon demotion)
- [x] Chapter 0 tutorial, part 1 — ✔ 2026-12-04 (the hut: movement → word lock guessing `chest` → the key unlocks Shift → the `o` inside `door` grows to `O` → out the door)
- [x] Chapter 0 tutorial, part 2 — ✔ 2026-12-04 (the clearing: split `wood` into letters → pick up the scattered `s`/`r` → arrange them into `sword` (transparent outline) in the inventory → craft the `wood` material → combine into the wooden sword (material fills the outline))
- [x] Chapter 0 tutorial, part 3 — ✔ 2026-12-04 (the ruined smithy: picking the `door` lock = a crossword (1 Across `anvil` / 2 Down `iron`, sharing one letter; wrong words flagged red, auto-filled after three failures) → the lock opens and you walk out = **Chapter 0 complete**)
- [x] Key layout — ✔ 2026-12-04: `F` interacts, `E` toggles the inventory and crafting bench from anywhere, `Shift` switches case, dialogs close with Enter / F / Esc; 25 automated assertions
- [x] Uncapped arrangement row — ✔ 2026-12-04: every letter placed reveals the next empty slot; a failed craft returns all letters to the bag
- [x] English-only folder — ✔ 2026-12-04: folder renamed to `word-world-puzzle`, all docs and in-game text in English (see §2)
- [x] UI rework + save points — ✔ 2026-12-04: prompts moved to a centered dialog (Enter dismisses), story text and objective moved to a side panel outside the stage, `bed`/`camp` rest points record the run (scene, position, flags, letters, items), the wolf is lethal and death rewinds to the last save point; tests expanded to 28
- [x] Sentence gate (sokoban branching) — ✔ 2026-12-04: a Chapter 0 corridor where `key` / `opens` / `door` can be pushed or carried with F onto three pads; the pad order reads as a sentence, six permutations give six short story branches, and only `key opens door` opens the gate (Chapter 0 ends there)
- [x] Materials as the word-game currency — ✔ 2026-12-05: every letter typed in the word lock or the crossword is taken from Materials (erasing returns it, a miss refunds the whole attempt, only success keeps it); Chapter 0 supplies the letters on the spot (broken `chest` in the hut; `anvil` and `iron` in the smithy)
- [x] Inventory rework — ✔ 2026-12-05: the E panel now has a **Materials** section, a work area with two views (word crafting / material fusion, switched by the pill button at its bottom-right, default word crafting), and a dedicated **item bar** at the bottom that holds crafted items and supplies fusion
- [ ] Story v2 (designed 2026-12-05, awaiting approval): the main line becomes **paragraph sokoban** — each chapter is a passage with loose words and gaps, cleared by re-reading the sentence or by **word surgery** (cut letters like `plank`→`plan`, add them back like `blot`+`o`+`m`=`bloom`); case switching moves to optional **margin pages** that yield materials and branch choices; the in-fiction rule is that the world is a manuscript whose paragraphs are its physics. Full table and staged plan in [game/README.md](game/README.md) §"Story v2"
- [x] Choice-driven branches — ✔ 2026-12-05: sokoban words reorder sentences and can even be dismantled into letters to spell a new word (chapter 9: `BLOT` → `bolt`); choices made along the way (spare/slay the wolf in chapter 2, the sensible or nonsense sentence in chapter 6) decide which endings are reachable at the last page
- [x] Full adventure — ✔ 2026-12-05: eleven chapters (the tutorial plus ten chapters), each using the mechanics already built (case switch, word lock, harvesting, the crossword, the sokoban sentence gate, save points), with three endings chosen on the last page (`mend` / `rewrite` / `erase`); tests at 58
- [x] Title screen + persistent save — ✔ 2026-12-04: New game / Continue on a title page, saves at `bed`/`camp` and on every scene transition (localStorage), Continue restores the snapshot and re-arms the death rewind; tests at 31
- [x] Launcher script — ✔ 2026-12-04 ([game/serve.py](game/serve.py)): picks a free port, prints a copy-ready `Open:` address, opens the browser; `--port` / `--no-browser` / `--host`
- [ ] More recipes and items (so far only the sword and wood recipes, one of each)
- [ ] Crossword puzzle bank (multi-word crossings, layout generation, wrong-word penalties)
- [ ] Integrate the Wordle-style board level into the main line (Chapter 0 already has the word-lock UI; the formal main-line level is still to be designed)
- [ ] Save / continue (the inventory and progress are lost on refresh)
- [ ] Story finalization and level expansion (the three drafts in research notes §4, to be decided by the author)

## 9. Deliverables

| Deliverable | Status |
|---|---|
| Idea record (this file) | ✔ 2026-12-03, refreshed 2026-12-04 |
| First research round: prior-art survey, niche of the case-switch mechanic, implementation routes, story drafts | ✔ 2026-12-03 ([research-notes.md](research-notes.md)) |
| **Lightweight web game *The Letter i*** ([game/](game/): single-file HTML + Canvas; Chapter 0 tutorial + the four-act fixed plot of a classic RPG; three case-switch puzzles + a Wordle-style word lock + harvest-and-craft + crossword lockpicking; built-in automated playthrough test passing 25/25) | ✔ 2026-12-03 (Chapter 0 and key layout: 2026-12-04) |
| Chapter 0, part 1: the hut scene, word lock guessing `chest`, the key unlocks Shift, the `o` inside `door` grows to `O` to leave | ✔ 2026-12-04 |
| Chapter 0, part 2: splitting `wood` to harvest letters, picking up scattered letters, the inventory and crafting bench, the `sword` transparent-outline constructed sprite, filling it with the `wood` material into a wooden sword | ✔ 2026-12-04 |
| Chapter 0, part 3: the ruined smithy (`forge`/`anvil`/`iron`), crossword lockpicking (shared across/down letter, wrong words flagged red, auto-filled after three failures), the lock opening ends Chapter 0 | ✔ 2026-12-04 |
| Key layout (F interact / E inventory / Shift case) and the uncapped arrangement row, with the test suite at 25 assertions | ✔ 2026-12-04 |
| English-only conversion of the whole folder (docs, game text, test labels) plus a sanitised project engineering guide | ✔ 2026-12-04 ([AGENTS.en.md](AGENTS.en.md)) |
| Launcher [game/serve.py](game/serve.py): free port, printed address, auto-open browser (`--port` / `--no-browser` / `--host`) | ✔ 2026-12-04 |
| Centered prompt dialog, side story panel, save points (`bed` / `camp`) and fatal-wolf rewind | ✔ 2026-12-04 (28/28 tests) |
| Visual pass: scene palettes, lit words, danger auras, key-cap hints, flash and fade effects, glass UI panels | ✔ 2026-12-04 |
| Title screen (New game / Continue) and persistent saving via `localStorage` | ✔ 2026-12-04 |
| Two-view inventory: Materials, word crafting / material fusion switch, dedicated item bar | ✔ 2026-12-05 |
| Materials as the currency of every word game (spend on typing, refund on a miss) with on-site sources | ✔ 2026-12-05 |
| Eleven-chapter adventure (Chapter 0 + 10) with choice-driven, three-ending resolution | ✔ 2026-12-05 (60/60 tests) |
| Sentence gate: pushable/carryable words, ordered pads, six narrative branches, `key opens door` opens the gate | ✔ 2026-12-04 (34/34 tests) |
| Minimal o/O switch rendering demo | ✔ merged into the game above (act 1) |
| Wordle-style board level integrated into the main line, level white-box expansion | Not started |

## 10. Related documents

| File | Contents |
|---|---|
| [game/serve.py](game/serve.py) | Launcher: `python3 serve.py` — free port, printed address, opens the browser (see §2) |
| [game/index.html](game/index.html) | The game itself — open it directly or through a static server (see §2) |
| [game/README.md](game/README.md) | Controls, the Chapter 0 + four-act story table, design notes, the 25-row test record, known limitations |
| [research-notes.md](research-notes.md) | Prior-art survey (Typoman/Lost Words/Type:Rider/Baba Is You/Uppercase, etc.), niche of the case-switch mechanic, three implementation routes, typography essentials, story drafts |
| [AGENTS.en.md](AGENTS.en.md) | This repository's engineering guide, sanitised for publication (no other projects' data) |
