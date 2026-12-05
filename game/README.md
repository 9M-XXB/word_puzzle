# *The Letter i* · Story-Validation Build of Word World Puzzle

> Positioning: the **lightweight web story-validation prototype** of the [Word World Puzzle](../README.md) idea — a complete, fixed-story mini game used to validate that "an English-word 2D world + case-switch interaction" works as gameplay.
> Implemented by: ZCode (coding agent, model GLM-5.3-Flash), 2026-12-03 · single-file HTML + Canvas, zero dependencies, zero asset files (`serve.py` is only a convenience launcher).

## How to run

```bash
cd word-world-puzzle/game
python3 serve.py                 # launcher: free port, prints the address, opens the browser
```

```
  Word World Puzzle · The Letter i

  Open:  http://localhost:60216/index.html
  Folder: /Users/…/word-world-puzzle/game
  Stop:  Ctrl-C
```

`serve.py` accepts `--port 8777` (fixed port), `--no-browser` (print only) and `--host`; it always serves its own folder, so `python3 word-world-puzzle/game/serve.py` works from anywhere.

Without the launcher:

```bash
python3 -u -m http.server 0
```

The `python3` helper in `~/.zshrc` (added 2026-12-04, backup `~/.zshrc.bak-2026-12-04`) makes this print
`Open: http://localhost:<port>/index.html` too; without it the port is on the `Serving HTTP on :: port …` line.

- Double-clicking `index.html` works too and needs no port at all: one file, no build step, no dependencies, no asset files, no network calls.
- Any modern desktop browser (Chrome / Edge / Safari / Firefox). The stage is a fixed 960×540 canvas; there is no mobile layout.
- The game opens on a **title screen** (New game / Continue); Continue is enabled when a saved run exists in this browser.
- To check a build yourself, open the browser console and run `await game.testPlaythrough()`: it replays the whole game with real key events and prints 25 PASS/FAIL lines.

| Key | Function |
|---|---|
| ← → ↑ ↓ / WASD | Move |
| **F** | Interact (talk, open the chest, harvest wood, pick the smithy lock, open the bench) |
| **E** | Open / close the **inventory and crafting bench** (available anywhere, not only at the bench) |
| **Shift** | **Case switch** — the core verb of this game (unlocked after getting the key in Chapter 0) |
| Enter | Confirm / close dialog / submit an answer / pick the lock |
| Backspace / Esc | Delete a letter in the word lock and the crossword / leave the word lock, the inventory, and the crossword |
| ← → ↑ ↓ (in the crossword) | Move cell by cell and switch direction |
| Mouse | In the inventory, click letters and items and use "Craft / Clear / Combine" — every letter placed opens the next empty slot automatically (the arrangement is not capped at five); in the crossword, click a cell or a clue to switch words |

**Layout**: the 960×540 canvas is the world only — no text is drawn on it any more. Prompts pop up as a **centered dialog over the stage** and disappear on **Enter** (or Esc). Story text, the running objective, the save log and the key legend all live in the **panel to the right of the stage**, outside the main view. Only the story log inside that panel scrolls (`overflow-y:auto` with `min-height:0`); `html,body{overflow:hidden}` keeps the page itself from ever scrolling, and the panel is pinned to the 542px stage height.

## Title screen and saving

- **Title screen**: `THE LETTER i` with two buttons — **New game** and **Continue**. Continue is disabled until a run has been saved; under it the game shows where and when the run was saved. `Enter` picks Continue when a save exists.
- **Saving**: resting at `bed`/`camp` writes the run to `localStorage` (`wwp.save.v1`: scene, position, flags, letters, items, deaths), and every scene transition auto-saves as well — so a refresh resumes where you last crossed a border.
- **Continue** restores that snapshot exactly (flags applied before the scene rebuilds) and also arms the death rewind at the same point. **New game** starts over and immediately saves at the bed, replacing the old record.
- On `file://` some browsers restrict `localStorage`; if storage is unavailable the game still works but Continue stays disabled.

## Materials pay for every word game

- **One currency**: the letters in Materials are the only way to fill any word game. Typing a letter in the word lock or the crossword takes one copy out of Materials; erasing it gives it back.
- **Misses are free**: a wrong guess (word lock) or a rejected crossword returns every letter that was spent. Only a **successful** solve keeps the letters — so a failure never costs materials.
- **Chapter 0 supplies the letters where they are needed**: a broken, useless `chest` sits in the hut and breaks down into c, h, e, s, t (exactly what the chest's word lock needs), and in the smithy the `anvil` and `iron` themselves can be taken apart into a, n, v, i, l and i, r, o, n (exactly what the crossword needs). Each source is a one-time harvest.
- Both panels show a "Materials: …" line so you can see what you still hold.

## Sokoban rooms are grids

Every sentence gate (the Chapter 0 gate, the echo cave, the blot's letter spell and the last page) is a
**12×5 grid of cells** drawn on the paper. The hero moves **one cell per key press** — she cannot stand
between cells, and a word block always fills the cell it occupies, so walking into a word pushes it instead
of overlapping it. A block that cannot move (cell behind it occupied or off the grid) stops the hero.
`F` still lifts a word; dropping it puts it on the hero's current cell, snapping to a pad if that is a pad.

## The inventory panel (E)

The panel is one bench with three zones:

- **Materials** (top) — the letters harvested so far, with counts; clicking one moves it into the word row.
- **Work area** (middle) — two views switched by the pill button at its bottom-right (the panel always opens on the first):
  - **Word crafting**: the arrangement row (one open slot after the last letter) plus Craft / Clear.
  - **Material fusion**: pick two items in the item bar, then Combine. The bar is shared, so fusion always takes real crafted items.
- **Items** (bottom) — a dedicated bar; everything crafted (the outlined sword, the wood material, the combined wooden sword) lives here and is what fusion consumes.

## The sentence gate (sokoban branching)

- **Words are boxes**: in the gate room `key`, `opens` and `door` are movable — walking into one pushes it (sokoban rules: a word that cannot move stops the player), and pressing **F** near one picks it up; **F** again sets it down at the hero's feet.
- **Pads carry order**: three pads in front of the gate take one word each; a word dropped within reach snaps onto the nearest free pad. The pad index is the word order.
- **Branches**: when all three pads are filled the sentence is read. Each of the six permutations has its own paragraph, shown as a centered dialog and written to the story log; only `key opens door` opens the gate (and ends Chapter 0). Every other order is a real branch of narration, not a failure state.

## Story v2 — the manuscript you edit (design)

**The fiction that justifies the verbs.** The world is a manuscript. Every place you visit is one *paragraph*
of it. The BLOT is deleting words; where a word is missing the world leaves a gap. Loose words can be pushed;
the meaning of the paragraph is the physics of the place — a gap filled with the right word opens a door, a
word cut short changes what the paragraph says. Capitals are not power in the main text any more: they are
*uppercase ink*, a margin art kept in **side pages** (optional rooms) that yield materials and branch choices.

**The main line is paragraph sokoban.** Each chapter shows a passage of several lines with generous leading.
Most words are printed and immovable; two or three words are *loose* (movable), and the paragraph has one or
more *gaps*. Push a loose word into a gap and the sentence re-reads; only the sentence the chapter needs will
open the way. Wrong sentences are still sentences — they are read, answered and remembered.

**Word surgery** (some chapters are cleared this way, the rest use it as a sub-step):
- **Cutting letters off**: a printed word can lose a letter (`light` → `night` is a cut of `l`? no — `night`
  is a cut of `g` in `nigght`; use honest examples: `stronghold` → `strong hold`? no). The rule: removing a
  letter *changes the word*, and the paragraph re-reads with the new meaning (`stone` → `tone`, `plank` →
  `plan`, `blot` → `bot`, `library` → `libary`? — only real words count).
  Concrete: **`plank` − `k` = `plan`** (a plan bridges better than a plank), **`stone` − `s` = `tone`** (the
  cave answers to a tone), **`DRAGON` − `drag`?** no — **`dragon` − `drag` = `on`** ("the dragon is on").
- **Adding letters back**: loose letters can be pushed into a cut word to restore or extend it (`blot` +
  `o` + `m` = `bloom`; `sun` + `e` = `sun e`? no — **`sun` + `g` = `sung`**).

### The 11 chapters (main line = paragraphs; margins = optional)

| Chapter | Paragraph you edit | Loose words / gap | Clear condition | Side margin (optional) |
|---|---|---|---|---|
| 0 · The Name Page | "i wakes on a bed. the chest says the key is inside. the door says no one leaves." | `key`, `opens`, `door`; 3 gaps | spell **the key opens the door** | bed page: the keyhole `o`→`O` (case switch) teaches the margin and gives c h e s t |
| 1 · The Village | "the elder says the sun is gone. the wall stands between i and the road." | `wall` loose; gap says "the ___ is only a word" | push `wall` into the gap: a wall that is only a word can be stepped through | elder's margin: `stronghold`'s hole o→O yields letters |
| 2 · The Forest | "a lion sits in a cage. a wolf sits on the road. the cage says only ___." | `lion` loose; gap | fill the gap with `lion` so the wolf believes the cage is open | lion's margin: l→I disguises the lion for a material cache; spare/slay choice |
| 3 · The Tower Gate | printed riddle paragraph with a gap | the answer word is assembled from loose letters `g o l d` | **spell `gold`** into the gap | tower margin: `gold`+? case line |
| 4 · The Tower Top | "the dragon sits on the sun. the sun cannot rise while the dragon is on it." | `dragon` loose + gap after "the" | **surgery**: cut `dragon` to `on` → "the dragon is on" re-reads as "the sun rises" | dragon's margin: DRAGON→dragon (case) collects the sun's letters |
| 5 · The Shore of Erasure | "the tide eats the ____. the sea keeps what the light forgets." | `light` loose; gap | **surgery**: cut `light` to `night` and push it into the gap — the sea sleeps | shore margin: `shore` word lock for letters |
| 6 · The Echo Cave | "the cave sings back whatever is ___." | `the`, `cave`, `sings` loose; gap | **the cave sings** (or the nonsense `sings cave the`, remembered as a new sentence) | cave margin: echo page for materials |
| 7 · The Paper Bridge | "a plank lies across the gorge. a plank is not a ___." | `plank` loose; gap | **surgery**: cut `plank` to `plan` and push it in — a plan crosses | bridge margin: `paper`/`pen` crossword |
| 8 · The Glass Library | "the library keeps every word. the one word that cannot burn is ___." | `truth` loose; gap | push `truth` into the gap | library margin: `shelf` word lock |
| 9 · The Blot Field | "the blot eats the last line. a blot can still ___." | letters `b l o t o m` loose; gap | **adding letters back**: spell **`bloom`** — the blot becomes a flower | blot margin: `BLOT` letters for the side page |
| 10 · The Last Page | "the page is blank. what is written here ends the book." | `mend`, `rewrite`, `erase` loose; one gap | place one word; endings resolved by the whole run | — |

**Endings** — unchanged in spirit, now earned by the road: `mend` with mercy → **The Reprint**;
`rewrite` after a nonsense sentence → **The Rewrite**; anything else → **The Erasure**.

### Implementation plan (staged)

1. **Paragraph renderer + loose words + gaps** — draw a multi-line passage with generous leading, mark gaps,
   allow word blocks to be pushed (gridded) into gaps, validate the resulting sentence.
2. **Surgery** — a printed word can be cut (its last letter drops as a loose letter) or extended by pushing a
   loose letter into it; the paragraph re-reads.
3. **Side margins** — optional rooms reusing the current case-switch, word-lock, crossword and pick mechanics;
   they grant letters/flags only.
4. **Convert the 11 chapters** to the tables above, keep the save/title/ending systems, and update the tests.

## The adventure (11 chapters)

Chapter 0 is the tutorial (hut → clearing → smithy → sentence gate); chapters 1–10 are the journey, each
built from the mechanics already on the table — case switching, word locks, harvesting letters, the
crossword, the sokoban sentence gate and the save points — with three endings chosen on the last page.

## Save points and death

- **Save points are words you can rest at**: `bed` in the hut, `camp` in the clearing, `camp` in the dark forest. Press **F** next to one and the run is recorded there (scene, position, flags, letters, items).
- **Mistakes are fatal where the world is sharp**: walking into the `wolf` kills you. The stage shows a red-bordered death dialog — "You died. … The world spells you back the way you were — at <last save point>" — and Enter puts you back exactly at that save point.
- The game auto-saves at the bed on start, so dying before the first camp still returns you to the hut. Deaths are counted (`game.deaths`).
- Nothing else is lethal yet: the dragon, the locked doors and the wall hole block or switch instead of killing.

## Story (Chapter 0 tutorial + four classic RPG acts, fixed ending)

> **DRAGON stole the sun**, and the world fell into darkness. The village elder tells the lowercase letter **i**: in this world, **case is power**.
> So i sets out — and by the end of the journey it will become **I**.

| Act | Scene | Puzzle | Validated mechanic |
|---|---|---|---|
| 0 · Part 1 | The hut | Wake up on the bed and walk around the hut with the arrow keys / WASD; the door is drawn as a vertical column of `d-o-o-r` and the keyhole is one of its own letters — the lowercase `o`, too small to turn a key in. Break the useless broken `chest` in the corner apart for c, h, e, s, t, then press **F** on the real chest to open the **word lock** (a Wordle-style guessing screen): guess the object's name — `chest` (green/yellow/gray feedback, 6 tries, retry on failure). The **key** inside unlocks **Shift** case switching; press **Shift** by the door to turn that letter into `O` — the keyhole grows, and the door opens | **Movement + interaction + word lock + case-switch unlock** |
| 0 · Part 2 | The clearing outside | Press **F** to **break the two `wood` objects into letters** — w, o, o, d; walk over the scattered `s` and `r` on the ground to pick them up automatically; press **E** anywhere to open the **inventory and crafting bench** (the `bench` also answers to **F**), arrange letters into `sword` → you get a letter-sword that is **outline only, transparent inside**; then arrange letters into `wood` to get a material; select both items and press "Combine" → the outline fills with the wood's color, and the **wooden sword** is done. You cannot enter the village empty-handed: take the wooden sword and head east | **Harvest / word-splitting / arrangement crafting / letter-shaped item sprite / material fill** |
| 0 · Part 3 | The ruined smithy | Cross the clearing to the `smithy`: the `forge`, the `anvil`, and the `iron` are all still where they were, and the eastern `door` is locked from the inside. Take the `anvil` and `iron` apart for their letters, then walk up and press **F** to pick the lock — beside the keyhole sits a **crossword**: 1 Across and 2 Down share one letter, and the answers are the two objects in plain sight inside (`anvil` / `iron`). A wrong entry flags the incorrect word red (a shared cell is not flagged when a correct word covers it); after three failures the "lock-pick manual" fills it in — the tutorial never hard-stops anyone. The lock opens → the road leads on to the **sentence gate** | **Crossword-as-lockpicking** (the pins turn only when both words align) |
| 0 · Part 4 | The sentence gate | A corridor where the exit is sealed by a sentence. Three words — `key`, `opens`, `door` — lie on the floor and three pads wait in front of the gate. **Push** a word by walking into it, or press **F** to carry one and **F** again to set it down on a pad. Different orders trigger different one-paragraph story branches (six permutations, each with its own text); only **`key opens door`** opens the gate → **Chapter 0 · End** | **Sokoban words → sentence branching** (order changes the story, the fixed ending stays fixed) |
| Act 1 | The village | The vertical word-wall `stronghold` has a hole made of a lowercase `o`; lowercase o is too narrow to squeeze through — press **Shift** to switch it to `O`, the hole grows, and you pass through the wall | **Case switch = object size change** (the author's o→O example) |
| Act 2 | The dark forest | The cage only recognizes the word `lion`. Switch its first letter l to uppercase **I** (`Iion`) — in most fonts I and l look almost identical, so nothing appears to change, yet the cage no longer recognizes it; the lion roars the `wolf` away. Then the cornered wolf waits: put **`spare`** or **`slay`** on the pad — a real choice, remembered until the last page. A `camp` is the save point, and the wolf is lethal on contact | **I/l swap** + **sokoban choice** + saves |
| Act 3 | The dragon's tower | The treasure chest poses a riddle (word-filling/riddle): "It glitters without fire, lies deep without earth; the dragon sleeps atop it." Answer `gold` to get the key and open the `door` into the tower | **Classic word-game level** (a riddle; the Wordle-style variant is already used in Chapter 0) |
| 4 | The tower top | **DRAGON** presents itself in all caps, unmovable. Press **Shift** to switch it to lowercase `dragon` — its menace shrinks along with its font size; i is promoted to **I** and the sun returns. The dragon then warns that the page itself is being erased by the **BLOT**. | **Case = identity/power** |
| 5 | The Shore of Erasure | A sea of erased letters; a tide wall of words. Harvest the beached `lamp`, `fig` and `hat` for letters, then open the **word lock** with `light`. | **Word lock + materials** in a new context |
| 6 | The Echo Cave | Three words — `the`, `cave`, `sings` — on the floor. The sensible sentence `the cave sings` opens the door; the nonsense `sings cave the` also opens it (the cave is delighted) and is remembered as **a new sentence written**; the other four orders each get their own refusal. | **Sokoban sentence** + **branch remembered** |
| 7 | The Paper Bridge | A gorge, one plank, and a word-lock carved as a **crossword** (`paper` across, `pen` down). Harvest both words for their letters first. | **Crossword #2 + materials** |
| 8 | The Glass Library | A catalogue lock opens only to the one word that cannot be burned: the **word lock** target is `truth`; harvest `rust` and `hat` for letters. | **Word lock + materials** |
| 9 | The Blot Field | The BLOT fills the field. Take it apart with **F** — it is only four letters — and spell them into **`bolt`** on four pads; a bolt is a small hard thing that rolls away. | **Sokoban letters: dismantle a word and spell a new one** |
| 10 | The Last Page | One pad, three words — `mend`, `rewrite`, `erase`. The page shows what you did on the road (`Mercy: … · New sentence: …`) and the word you place is resolved against it. | **Sokoban choice → endings** |

**Endings** — three, resolved from the whole run, not just the last click: **The Reprint** (`mend` after sparing the wolf), **The Rewrite** (`rewrite` after writing a new sentence — the nonsense one in the cave), **The Erasure** (`erase`, or `mend` with blood on your hands, or `rewrite` when you never wrote anything new). The choice points are: the wolf in chapter 2 and the sentence in chapter 6.

## Visual design

The art direction follows the paper-and-ink look of *Word Game* (《文字游戏》, Team9): a light paper sheet,
black type, one vermilion accent, printed rules — no gradients, no glows, no particles.

- **Paper and ink**: every scene is a paper tone (`#f2f1e6`–`#f8f5ed`) with a giant pale watermark of its
  key word behind everything; outdoors also gets one dashed horizon rule. The stage border is a hard 2px
  ink line with a printed offset shadow, not a glow.
- **Type does the drawing**: words are set in bold Georgia, so the stretched `e` of `bed`, the vertical
  `d-o-o-r` column and the two-row `window` read as typeset objects rather than graphics.
- **One accent**: vermilion `#b3392f` marks only the things that matter — the keyhole ring and its letter,
  quest `!` markers, the wolf and the dragon, the active crossword cell, errors and deaths. Everything else
  is ink or pale grey.
- **Printed affordances**: proximity shows a small paper key cap (`F`, `Shift`) with an ink border, and
  interactable words get a thin ink underline instead of a glow.
- **Panels are cards**: dialogs, word lock, inventory and crossword are white paper cards with 2px ink
  borders and an offset print shadow. Word-lock feedback is black (right place), vermilion (right letter),
  grey (absent); a wrong crossword word turns red on paper.
- **Motion is minimal**: a quick card pop, a short shake on death, a slow fade to paper between scenes, and
  a low-opacity ink flash on important events.
- Everything is still one file: CSS + Canvas 2D only, no images, no fonts, no libraries.

## Design notes

- **Chapter 0 is the tutorial level, in three parts**: part 1 (the hut) teaches movement, interaction, the word lock, and the Shift unlock; part 2 (the clearing) teaches harvesting, word-splitting, arrangement crafting, and material combination; part 3 (the ruined smithy) teaches **crossword lockpicking**, and opening that lock marks Chapter 0 complete — the `key` is not a door item but the switch for "the power of case", and its first use is on the keyhole `o` in the door.
- **Items are words**: `wood` breaks down into w, o, o, d into the inventory, and letters only become an item once re-arranged into a word on the crafting bench; this layer is the first step of "words make up the world" moving from **presentation** to **gameplay**.
- **The arrangement row grows**: it always shows one empty slot after the last letter, so any length can be spelled; only the recipes decide what works, and a failed attempt returns every letter to the bag.
- **The lock's answers are the objects in the room**: the chest's word lock is answered by `chest`, and the smithy crossword's two answers are the `anvil` and `iron` you can see inside — players can always "look up at the world" to solve the puzzle, which is the unifying principle of this game's word puzzles.
- **Lockpicking = aligning across and down**: the two crossword words share one letter, and the pins turn only when both the across and the down words are right; wrong words are flagged red, and shared cells are judged by "does this cell belong to some correct word"; after three failures the "lock-pick manual" fills the answers — **the tutorial blocks nobody**.
- **Item sprites are sword-shaped words**: `s` rotated as the hilt, `w` laid sideways as the guard, `o r d` running diagonally as the blade with decreasing font sizes, and the **ascender of the lowercase `d` as the blade tip**. The crafted sword is **outline only, unfilled** (transparent outline); combined with wood, the outline fills with the material color — the material is literally "what fills the outline".
- **Every object in the world is a word**: `bed`, `chest`, `door`, `bench`, `elder`, `cage`, `lion`, `wolf`, `stronghold`; the word-wall uses the **vertical orientation** (the word rotated 90°), exercising the "orientation adjustment" technique directly.
- **Case has two meanings**: it is both size (o→O enlarges the hole) and identity (l→I is a disguise, DRAGON→dragon is a demotion) — the whole game varies its puzzles around this single verb.
- **Fixed story, fixed ending**: the opposite design paradigm from open-ended LLM narration, validating that "deterministic narrative + word world" works just as well.

## Test record (2026-12-03 initial version; 2026-12-04 re-test after Chapter 0 parts 1–3 and the F / E key split)

The page has a built-in `game.testPlaythrough()` (real keyboard events + synchronous stepping); all 60 assertions PASS; run once under the Node DOM stub and once in the built-in browser:

| # | Assertion | Result |
|---|---|---|
| 01 | Chapter 0 starts in the hut | PASS |
| 02 | Arrow keys / WASD movement works | PASS |
| 03 | Bed saves the run | PASS |
| 04 | The title screen offers Continue from that save | PASS |
| 05 | Continue restores the saved run | PASS |
| 06 | New game restarts at the hut | PASS |
| 07 | The broken chest yields c h e s t | PASS |
| 08 | The chest opens the word lock | PASS |
| 09 | Typing spends materials | PASS |
| 10 | A wrong guess returns the letters | PASS |
| 11 | Guessing 'chest' opens the lock and spends it | PASS |
| 12 | Picking up the key unlocks Shift | PASS |
| 13 | Shift turns the o inside door into O and the door opens | PASS |
| 14 | Leaving the hut → the clearing | PASS |
| 15 | Taking wood apart yields w/o/o/d twice | PASS |
| 16 | The loose letters s and r are picked up | PASS |
| 17 | E opens the inventory and crafting bench | PASS |
| 18 | The inventory opens on the word-crafting view | PASS |
| 19 | The switch button reveals the material-fusion view | PASS |
| 20 | Crafting sword (outline only, transparent inside) | PASS |
| 21 | Crafting the material wood | PASS |
| 22 | Sword + wood combine into a wooden sword (material fills the outline) | PASS |
| 23 | Leaving the clearing with the wooden sword → the smithy | PASS |
| 24 | Anvil and iron yield their letters | PASS |
| 25 | The locked door opens the crossword | PASS |
| 26 | A wrong answer is tinted red and stays locked | PASS |
| 27 | Anvil / iron solved → the lock opens | PASS |
| 28 | The solved crossword spends its letters | PASS |
| 29 | Leaving the smithy → the sentence gate | PASS |
| 30 | A wrong sentence is a branch, not an exit | PASS |
| 31 | 'key opens door' opens the gate | PASS |
| 32 | Leaving the gate → the village (Chapter 0 complete) | PASS |
| 33 | The lowercase o blocks the hero | PASS |
| 34 | The uppercase O lets the hero through → the forest | PASS |
| 35 | Resting at the camp saves the run | PASS |
| 36 | Touching the wolf is fatal and rewinds to the camp | PASS |
| 37 | The l→I swap opens the cage and frees the lion | PASS |
| 38 | Sparing the wolf is remembered | PASS |
| 39 | After the wolf flees → the tower | PASS |
| 40 | The riddle gold → key | PASS |
| 41 | The door opens → the dragon | PASS |
| 42 | DRAGON shrinks and the sun returns | PASS |
| 43 | The tower leads to the shore | PASS |
| 44 | The tide wall opens its word lock | PASS |
| 45 | “light” opens the tide wall | PASS |
| 46 | The shore leads into the cave | PASS |
| 47 | The nonsense sentence opens the cave and is remembered | PASS |
| 48 | The cave opens onto the paper bridge | PASS |
| 49 | The plank asks for a crossword | PASS |
| 50 | Paper / pen solve the bridge | PASS |
| 51 | The bridge leads to the glass library | PASS |
| 52 | The shelf asks for a word lock | PASS |
| 53 | “truth” opens the shelf | PASS |
| 54 | The library leads to the blot field | PASS |
| 55 | The BLOT is taken apart and spelled into BOLT | PASS |
| 56 | The blot field leads to the last page | PASS |
| 57 | “mend” after mercy and a new sentence gives the Reprint ending | PASS |
| 58 | The road unlocks the other resolutions | PASS |
| 59 | A cruel, literal run cannot reprint | PASS |
| 60 | The Erasure ending exists | PASS |

Real defects found and fixed during testing: the vertical word-wall's collision box wrongly used the whole word's width; `setScene` rebuilt objects and wiped case-switch results; `solids()` unconditionally treated doors as solid, so opening a door did nothing; the door latch was out of sync after a switch; rAF stops in background tabs, which broke movement in tests (the test now drives the synchronous `step()`); plus fixes on 2026-12-04: Enter could not close the dialog (the key event returned early at the UI gate).

On the browser side, a separate visual acceptance check was done: the word-lock board (green/yellow/gray feedback for the CRANE trial guess), the inventory's letter counts and its growing arrangement row (9 letters placed → 10 slots, the last one open), the transparent-outline sword, the wooden sword (filled with wood), the crossword board (one word wrong flagged red + shared cells not falsely flagged), and the final **THE END** overlay — all English, all rendering as expected.

## Known limitations

1. Single-file prototype: Chapter 0 (parts 1–3) plus one chapter per act — 6 puzzle skeletons in total; it is not a full commercial game.
2. The word lock is a simplified Wordle (5 letters / 6 tries) used for the Chapter 0 tutorial; integrating it into the main story as a formal level type is still at the design stage of research notes §2.3.
3. The crossword is currently a fixed 5×5, two-word (`anvil` / `iron`) one-shot lock; a puzzle bank (multiple layouts, multi-word crossings, wrong-word penalties) is not implemented yet.
4. The save is a single slot in this browser's `localStorage`; there is no slot management, cloud sync, or mid-scene autosave (saves happen at rest points and scene borders).
5. Crafting has only two recipes so far, `sword` and `wood`, with items and materials each limited to one; the inventory is not saved across refreshes (there is no save system).
5. The window is fixed at 960×540, with no mobile adaptation.
6. When the tab is in the background, the browser pauses rAF (standard behavior); it resumes once the tab is in the foreground again.
