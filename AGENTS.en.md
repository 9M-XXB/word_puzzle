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
- Automated check: open the browser console and run `await game.testPlaythrough()`. The current grid-focused
  playthrough reports 23 PASS/FAIL assertions.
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

- Cell geometry is gameplay: store player, box, wall and goal positions as integer [column,row] cells. Derive box fill, collision body and goal outline from cellRect(); do not hand-position targets.
- Word labels never size boxes: setBlockCell() assigns a fixed one-cell rectangle to the box and its collision body. Fit the label inside that rectangle without changing its size or location.
- Push checks are discrete: gridStep() checks the destination cell, then moves a box exactly one cell. A blocked push leaves both the box and player where they were.
- Exits match the board: the visible right-edge opening is at row 2. tryGridExit() transitions only after the objective flag is set.
- Deadlocks need recovery: R rebuilds the current board from PUSH_SCENES while preserving completed story flags. Keep R in the key legend and objective hint.
- Scene data drives the adventure: PUSH_SCENES owns chapter titles, starting cells, boxes, walls, pads and objective rules. Check that each intended result can be reached with legal pushes.
- Choices also open routes: the forest sets both its choice flag and wolfGone; the cave records the nonsense sentence; resolveEnding() maps those choices to the final page.
- Music stays gentle and local: Web Audio starts on a user gesture, pauses in hidden tabs and remains muteable from the side panel. Do not add sound files or network requests.
- Synchronous playthrough hook: game.testPlaythrough() uses step() so checks do not depend on requestAnimationFrame. Dismiss dialogs explicitly and reset the state between runs.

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
| 2026-12-05 | Rebuilt every scene around box pushing; box tiles, collision bodies and goals now share one fixed cell rectangle. Added R board recovery, fixed forest route flags and scene save labels, softened the procedural music, and checked all authored outcomes for legal push routes. The built-in playthrough reports 23/23 PASS. |
