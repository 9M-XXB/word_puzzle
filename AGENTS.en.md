# Word World Puzzle — Engineering Guide

> This is **this repository's own agent guide**, sanitised for publication. It records how the project is
> organised, how to run and test the game, and the engineering lessons behind it.
> It deliberately contains **no other projects' names, paths, ledgers or private-archive references**;
> workspace-level settings live outside this repository.

## 1. Layout

```
README.md            idea record (scope, prior art, open questions, next steps)
research-notes.md    first research round: prior art, mechanics, routes, story drafts
AGENTS.en.md         this guide
game/index.html      the whole game: single file, Canvas 2D, zero dependencies
game/README.md       controls, story table, design notes, test record, known limits
game/serve.py        launcher: free port, printed address, opens the browser
```

## 2. Running and testing

```bash
cd game
python3 serve.py            # free port, prints "Open: http://localhost:<port>/index.html"
python3 -m http.server 0    # plain alternative; read the port from the printed line
```

- The game also runs by double-clicking `game/index.html` (`file://`).
- Automated check: open the browser console and run `await game.testPlaythrough()`. It replays the whole
  game with real key events and prints numbered PASS/FAIL lines (34 assertions).
- Debug hooks: `game.state`, `game.objects`, `game.inv`, `game.persisted`, `game.sentence`, `game.reset()`,
  `game.showTitle()`, `game.continueGame()`.

## 3. Content rules

- **English only** in this repository: documents, in-game text, UI labels, code comments and test labels.
- **Evidence first**: cite file paths and line numbers; never invent a source. If a claim cannot be
  supported from the repository, say so instead of guessing.
- Prefer explicit forms: definitions, formulas, algorithms in full, with the intermediate steps that make
  them checkable.

## 4. Engineering conventions

- One file, zero dependencies, zero asset files: CSS + Canvas 2D only. Keep it that way unless a feature
  genuinely needs more.
- No secrets, no local config, no saves, no logs in the repository. `localStorage` keys are namespaced
  (`wwp.save.v1`) and wrapped in try/catch so the game still runs where storage is unavailable.
- Tests that can assert, assert: `game.testPlaythrough()` must stay green before a change is called done.
  The Node DOM-stub harness and the in-app browser both run it.

## 5. Game-specific lessons

These are the pitfalls that cost the most time while building the game; keep them in mind when editing.

- **Geometry is gameplay**: `wordObj` positions are also collision boxes. When a word is stacked,
  stretched or embedded in a wall, give it a `body:{x,y,w,h}` override so what the player sees is what
  blocks them, and measure proximity to the nearest point of that rect (`nearRect`).
- **`setScene` rebuilds everything** from the static scene definition: never call it from a case switch
  (it would wipe the result); rebuild dependent letters from flags instead (door `o/O`, wall hole, lion).
- **Latches need their own branch**: doors/wolves/dragons must not be added to collision by the generic
  solid path; dispatch per door kind (`doorOpen(o)`).
- **Vertical walls** use a per-character cell width, never the whole word's width.
- **rAF stops in hidden tabs**; tests drive a synchronous `step()` instead. Anything that must follow the
  player every frame (e.g. the carried word) belongs in a helper called by both the loop and `step`.
- **Shapes are letters**: `door` is a vertical `d-o-o-r` column whose second `o` is the keyhole (only the
  uppercase `O` opens); `bed` stretches its middle `e` into a mattress; `camp`/`cage` stand vertically;
  `window` is two rows of letters. Frames belong to map boundaries only.
- **The door belongs to the wall**: the right wall opens at the doorway (lintel, threshold, jamb), the
  boundary collides, and only the doorway lets the hero leave.
- **Save points and death**: `bed`/`camp` write a snapshot (scene, position, flags, letters, items) to
  `localStorage`; the wolf is lethal on contact and rewinds to the last save. Restore flags **before**
  `setScene` or solved puzzles come back.
- **Sokoban words**: blocks are pushed by walking into them (blocked blocks stop the player) or carried
  with F (pick up, put down at the hero's feet, snap to the nearest free pad). Pad index is the word
  order; every permutation of the three words is a legitimate narrative branch, only one opens the gate.
- **Sokoban is a real grid**: every sentence room is a 12×5 cell grid; the hero moves one cell per key press, a word block fills its cell (walking in pushes, a blocked push stops the hero), and the grid is drawn faintly. `F` lift/drop works on cells. Block bodies must carry real width/height, otherwise the hero can stand on a word and get stuck.
- **Branching uses the same sokoban verbs**: reorder words to change the sentence (an absurd order is
  a real route), dismantle a word into letters and spell a new one (`BLOT` → `bolt`), and record
  choices (spare/slay, sensible/nonsense) that `resolveEnding` turns into one of three endings at the
  last page. The gate gained `pick`, `spell` and `alt` modes.
- **Multi-chapter narrative reuses one toolkit**: word locks, the crossword and the sentence gate are
  parameterised (`openWordLock`, `openCrossLock`, `setGate`), so a new chapter is scene data plus
  transitions; chapter 10 turns "place a word" into an ending choice with `GATE.choice` and a single pad,
  and `doorOpen` gained a generic `lockFlag`.
- **Materials are the currency of every word game**: typing in the word lock or the crossword takes one
  copy, erasing returns it, a wrong guess or a rejected crossword refunds the whole attempt, and only a
  successful solve keeps the letters. Chapter 0 supplies letters on site (a broken `chest` in the hut
  yields c/h/e/s/t; `anvil` and `iron` in the smithy yield their letters) and each source is a one-time
  harvest. Re-typing the same letter into an already-paid crossing cell must keep that payment, not
  refund-and-skip (otherwise one letter is duplicated).
- **Inventory zones**: the E panel runs Materials (letter counts) → a work area with two views
  (word crafting / material fusion, switched by the pill button at its bottom-right, word crafting by
  default) → a dedicated item bar at the bottom. Crafted items always land in that bar and fusion takes
  items from it only. Keep the `#bag`/`#slots`/`#items`/`#btnCraft`/`#btnCombine` ids stable so the
  automated test keeps working.
- **Dialogs consume taps**: a dialog opened by an interaction swallows the next `E`/`F` key event, so
  automation must dismiss dialogs explicitly.
- **Browser automation trap**: when a host-side script times out the page keeps running the async test;
  starting it again interleaves two runs and produces false failures. Reload, start once, and poll a
  result variable.

## 6. Changelog

| Date | Change |
|---|---|
| 2026-12-03 | Idea record + first research round; playable four-act prototype (34 assertions grew from 7). |
| 2026-12-04 | The translated author statement now says "the earlier concept" instead of naming any outside project. |
| 2026-12-04 | Repository history rewritten to a single sanitised initial commit (the earlier settings copy is no longer reachable from `main`). |
| 2026-12-04 | Chapter 0 tutorial in four parts (word lock, harvest & craft, crossword lock, sentence gate); case key moved to Shift; F interact / E inventory; centred prompts plus side story panel; bed/camp saves, lethal wolf, rewind; title screen with Continue; per-scene art direction and letter-shaped props; quest markers; published as a standalone repository. |
| 2026-12-05 | Inventory rework: Materials → switchable work area (word crafting / material fusion) → dedicated item bar; fusion consumes the bar. Tests at 36. |
| 2026-12-05 | Visual direction moved to a paper-and-ink look after *Word Game* (《文字游戏》): paper-toned scenes, black Georgia letters, a single vermilion accent (keyhole, quest `!`, wolf/dragon, errors), printed-rule borders and offset card shadows, no gradients or glows; word-lock feedback is black/red/grey; the horizon rule is outdoors only. 41/41 tests pass in stub and browser. Also fixed a missing `brokenChestTaken` reset (a new game still counted the chest as taken) and duplicated README sections. |
| 2026-12-05 | word-world-puzzle expanded into an 11-chapter adventure (Chapter 0 + 10): Ch5 shore word lock `light`, Ch6 echo cave sentence `the cave sings`, Ch7 paper bridge crossword `paper`/`pen`, Ch8 glass library word lock `truth`, Ch9 blot field reverse case switch (`BLOT`→`blot`), Ch10 last page where one pad picks one of three endings (Reprint / Rewrite / Erasure). Word locks, the crossword and the gate are parameterised; the old dragon finale became chapter 4 and introduces the Blot. Tests at 58/58. |
| 2026-12-05 | Branching reworked: sokoban now offers choices and re-orderings, not one canonical answer — chapter 2 spare/slay the wolf, chapter 6 accepts the nonsense sentence (recorded as "a new sentence written"), chapter 9 dismantles BLOT into letters and spells BOLT; the last page resolves the run into Reprint (mend+mercy), Rewrite (rewrite+absurd) or Erasure (anything else). The gate gained `pick` / `spell` / `alt` modes. Tests at 60/60. |
| 2026-12-05 | Letters became the shared currency of every word game: typing spends from Materials, erasing returns, a miss refunds the attempt and only a solve consumes. Chapter 0 now supplies letters on site (broken chest → c/h/e/s/t; anvil and iron in the smithy) and both puzzle panels show a Materials line. Fixed a duplicate-refund bug when re-typing the same letter into a paid crossing cell. Tests at 41/41. |
