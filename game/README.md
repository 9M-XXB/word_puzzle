# *The Letter i* · Box-Pushing Build of Word World Puzzle

> Positioning: a single-file browser puzzle adventure built around **grid-aligned box pushing**. Every scene uses the same Sokoban movement and goal tiles; sentence ordering, case changes, and story choices support the pushing puzzles.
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
- The game opens on a **title screen** (New game / Continue); Continue is enabled when a saved run exists in this browser. The ambient score starts after the first key or click and can be muted with **♫ Music**.
- The background music is a soft, locally synthesized ambient loop. It starts after the first key or click and can be muted with **♫ Music** in the side panel.

| Key | Function |
|---|---|
| ← → ↑ ↓ / WASD | Move one grid cell; walk into a box to push it |
| **R** | Reset the current board and return boxes/player to their starting cells |
| **Shift** | Change the case of an adjacent box; this supports story beats and keeps the box puzzle intact |
| Enter | Confirm or close a story dialog |
| Esc | Leave an open panel |
| Mouse | Start/continue the game or mute/unmute the music |

**Layout**: the 960×540 canvas is the world only — no text is drawn on it any more. Prompts pop up as a **centered dialog over the stage** and disappear on **Enter** (or Esc). Story text, the running objective, the save log and the key legend all live in the **panel to the right of the stage**, outside the main view. Only the story log inside that panel scrolls (`overflow-y:auto` with `min-height:0`); `html,body{overflow:hidden}` keeps the page itself from ever scrolling, and the panel is pinned to the 542px stage height.

## Title screen and saving

- **Title screen**: `THE LETTER i` with two buttons — **New game** and **Continue**. Continue is disabled until a run has been saved; under it the game shows where and when the run was saved. `Enter` picks Continue when a save exists.
- **Saving**: the starting room, solved board goals, and scene transitions write the run to `localStorage` (`wwp.save.v1`: scene, position, flags, letters, items, deaths), so Continue resumes from saved progress.
- **Continue** restores the saved scene, player position, inventory and story flags before rebuilding the authored board. **New game** starts over and immediately saves at the opening room, replacing the old record.
- On `file://` some browsers restrict `localStorage`; if storage is unavailable the game still works but Continue stays disabled.

## Core play and supporting mechanics

Every scene is a 12×5 Sokoban board. Walk one cell per key press; walking into a word box pushes it one cell. Walls, boxes, and the board edge block movement. The main objective is always to place the right box or sentence on the outlined goal tile. There is no carry-to-pad shortcut. If a box gets stuck, **R** resets the board.

The goal list, box positions, collision bodies, and walls are authored as grid coordinates. Drawing and collision use the same inset cell rectangle, while word labels are centered and scaled inside it. The exit is a visible opening on the right edge, aligned to the hero’s exit row; it remains closed until the scene objective is solved.

Supporting mechanics include the branching story, dialogs, saved progress at scene transitions, case-switching story elements, and the ambient music toggle. The main path does not require solving a Wordle board or crossword.

## The adventure (11 push-focused chapters)

Every chapter is a 12×5 grid. The player, movable word boxes, walls, and outlined goal tiles all use the same cell coordinates. Walking into a box pushes it exactly one cell; a wall, another box, or the board edge blocks the move. Goals are stored as `[column, row]` and rendered from that same cell, preventing the prior pixel-versus-grid mismatch. The exit is in the middle of the right board edge and only opens after the chapter goal is met.

| Chapter | Main box-pushing objective | Supporting mechanic |
|---|---|---|
| 0 · Room | Push the key onto the lock tile | Case-switch story hint |
| 0 · Clearing | Push wood to the bench mark | A route with a turn through the open lane |
| 0 · Smithy | Push iron through the single-cell corridor | Word-themed story |
| 0 · Gate | Arrange `key / opens / door` on three aligned tiles | Sentence reading |
| 1 · Village | Route the key along the middle lane | Case switching |
| 2 · Forest | Push `spare` or `slay` to choose the wolf’s fate | Branching story |
| 3 · Tower | Push the key to the stair door | Story dialog |
| 4 · Dragon | Push `i` to the capital mark | Case and scale story |
| 5 · Shore | Push `light` down, across, then onto the shore mark | Paper-world story |
| 6 · Cave | Arrange words into a sentence | Sensible and nonsense branches |
| 7 · Bridge | Push the plank to the gap | Paper-world story |
| 8 · Library | Push `truth` to open the shelf | Word-themed story |
| 9 · Blot | Push four letter boxes to spell `BOLT` | Word surgery |
| 10 · Last Page | Push one ending word to the page | Three branch-dependent endings |

## Saving and recovery

- **Progress follows board goals**: the starting room, solved board objectives, and scene transitions write the run to `localStorage`.
- **Board recovery**: press **R** to restore the current board's starting box positions and player cell. Story choices and completed objectives remain recorded.
- Continue rebuilds the current scene from its authored board and restores saved story flags before play resumes.

## Story and supporting mechanics

The lowercase hero i crosses a manuscript world damaged by the DRAGON and the BLOT. Each scene’s progress depends on pushing its word boxes onto marked cells. The sentence gate and echo cave read the order of placed words; the forest remembers the `spare` / `slay` choice; the last page resolves the run into Reprint, Rewrite, or Erasure.

Case switching, the branching choices, saves, story dialogs, and music remain as supporting features. They add narrative context and recovery options while the main path in each scene is a box-pushing objective.

## Visual design

The art direction uses a light paper sheet, black type, one vermilion accent and printed grid lines — no
gradients, glows or external assets.

- **Paper and ink**: every scene has its own paper tone and a pale watermark behind the 12×5 board; the
  board uses faint ruled cells and a clear opening at the right edge.
- **Boxes and goals**: each word sits in a fixed one-cell tile. The target outline uses the same cell
  rectangle, so it remains aligned as boxes move or their case changes.
- **One accent**: vermilion `#b3392f` marks goal outlines and important story words. Everything else is
  ink or pale grey.
- **Motion is minimal**: a slow fade between scenes and a low-opacity ink flash on important events.
- Everything is still one file: CSS + Canvas 2D only, no images, no fonts, no libraries.

## Design notes

- **Box pushing is the main verb**: every scene uses the same one-cell push rules and goal tiles. Keep the label, collision box, and logical cell aligned when changing a box.
- **Chapter progression follows solved goals**: an exit stays closed until its scene flag is set by placing the required word(s) on their target cells.
- **Word labels stay legible inside boxes**: scale long labels down to fit while keeping every movable box exactly one grid cell.
- **Case switching is a supporting story mechanic**; it no longer replaces the chapter’s box-pushing objective.
- **Branching remains authored**: the forest, echo cave, and last page remember choices and resolve them into one of three endings.

## Grid and audio implementation notes

- Board geometry is defined by `GX0`, `GY0`, `GCELL`, `GCOLS`, and `GROWS`. Pads, boxes, and walls are cell-based; fill and outline rectangles use `cellRect()`.
- Grid boxes have one-cell collision bodies even when their labels are long. The label is centered and scaled to fit inside the tile.
- Background music is synthesized with Web Audio and a gentle sine-wave chord / melody pattern. It starts on a user gesture, pauses when the tab is hidden, and has a side-panel mute toggle. No audio files or network requests are used.

## Known limitations

1. This is still a compact single-file prototype, not a full commercial game; several scenes use simple box routes that can be expanded into authored Sokoban layouts.
2. Audio depends on browser Web Audio support and begins only after a user gesture, as required by browser autoplay policies.
3. The save is one localStorage slot with no cloud sync or save-slot manager.
4. The window is fixed at 960×540, with no mobile adaptation.
5. Browser autoplay rules require a key or click before music can start.
