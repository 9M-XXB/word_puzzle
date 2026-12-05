# The Letter i

A browser puzzle adventure where English words form the world. Push movable words from one sentence into a blank in another; fixed words become walls. Letter locks, crafting, case changes, riddles, crosswords, and story choices support the box-pushing puzzles.

## Play

Requires Python 3 for the optional local launcher. From the repository root:

```bash
cd game
python3 serve.py
```

The launcher opens the game in your browser. You can also open `game/index.html` directly.

## Controls

| Key | Action |
|---|---|
| Arrows / WASD | Move one cell and push words |
| Hold X + Arrows / WASD | Pull a word behind you while moving away from it |
| F | Before crafting the wooden sword, collect the whole nearby word. Afterward, cut the nearest end letter; scene-critical sources yield only their required letters. |
| E | Open Materials and the crafting bench |
| Shift | Change the case of a nearby story word |
| R | Reset the current board |
| Ctrl+S | Save to one of four slots |
| Enter / Esc | Continue or close a panel |

The first Ctrl+S opens the save selector. After loading a slot, Ctrl+S quick-saves to it and shows a “Progress saved” notice. Saves are stored in this browser.

## Chapter 0 tutorial

The opening chapter teaches the core controls and existing mechanics through five box-pushing scenes: the room's word lock and case switch, the clearing's whole-word gathering and sword crafting, the smithy's crossword, the sentence gate, and the Cinder Room. After crafting the wooden sword, stand near either end of a harvestable word and F cuts the nearest end letter. In the Cinder Room, flint yields only the required F and I, ember yields only R and E, and the crafted FIRE burns W from `wheat` to reveal `heat` in the destination sentence.

Chapters 1–10 each center on a box-pushing puzzle and combine it with branching choices, riddles, word locks, crosswords, letter cutting, case changes, or word splitting. Scene complexity rises toward three endings shaped by earlier choices. Each post-tutorial chapter shows a timer and adds a right-panel hint at 30 and 60 seconds of active play. The game has 15 scenes across 11 chapters, including Chapter 0.

## Audio and checks

The score is a gentle Web Audio loop. Movement, box pushes, sword cuts, and letter breaks have separate synthesized sound effects. Audio starts after the first user gesture; the music can be muted with the in-game button.

To run the built-in playthrough, open the browser developer console and run:

```js
await game.testPlaythrough()
```

The current playthrough checks 37 game behaviors. The game uses Canvas 2D and has no external assets or library dependencies.
