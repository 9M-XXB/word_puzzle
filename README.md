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
| F | Interact; choose a letter to cut from a nearby word |
| E | Open Materials and the crafting bench |
| Shift | Change the case of a nearby story word |
| R | Reset the current board |
| Ctrl+S | Save to one of four slots |
| Enter / Esc | Continue or close a panel |

The first Ctrl+S opens the save selector. After loading a slot, Ctrl+S quick-saves to it and shows a “Progress saved” notice. Saves are stored in this browser.

## Chapter 0 tutorial

The opening chapter teaches the core controls and existing mechanics through five box-pushing scenes: the room's word lock and case switch, the clearing's sword crafting and fusion, the smithy's crossword, the sentence gate, and the Cinder Room. In the Cinder Room, gather chosen letters to craft FIRE, then use the wooden sword to burn W from `wheat` and reveal `heat` in the destination sentence.

Later chapters use the same pushing rules alongside branching choices, riddles, more word locks, crosswords, and three possible endings. The game has 15 scenes in total.

## Audio and checks

The score is a gentle Web Audio loop. Movement, box pushes, sword cuts, and letter breaks have separate synthesized sound effects. Audio starts after the first user gesture; the music can be muted with the in-game button.

To run the built-in playthrough, open the browser developer console and run:

```js
await game.testPlaythrough()
```

The current playthrough checks 37 game behaviors. The game uses Canvas 2D and has no external assets or library dependencies.
