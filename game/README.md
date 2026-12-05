# Game implementation

The game is a single-file Canvas 2D project in `index.html`. `serve.py` is an optional Python launcher that serves the game folder on a free local port.

## Main loop

Every scene is a 12×5 word board. Movable word boxes and their collision bodies use the same fixed cell rectangle; blank targets use the same grid coordinates. Pushes are discrete, one-cell moves, and a line of adjacent movable words can be pushed together when the destination cells are clear. Hold X and move away from a word directly behind the player to pull it one cell forward. Fixed story words block movement. Press R to rebuild the current board after a bad push.

The playable route has 15 scenes across 11 chapters. Chapter 0 is the five-scene tutorial: room, clearing, smithy, sentence gate, and Cinder Room. Chapters 1–10 each add a box-pushing puzzle and combine it with at least one of the original mechanics: case changes, word locks, letter cutting, a riddle, a crossword, word splitting, or a story choice. Puzzle complexity increases through the route, and the final choice depends on earlier decisions.

After Chapter 0, each chapter has its own active-play timer. The right-hand objective panel reveals a scene-specific hint after 30 seconds and a second hint after 60 seconds. Time pauses while a dialog or puzzle panel is open and restarts when the scene is reset.

## Letter and item actions

- Before the wooden sword is crafted, press F beside a harvestable word to gather the whole word into Materials.
- After crafting the wooden sword, stand near the word's left or right end and press F. The sword cuts the nearest end letter into Materials; no letter picker appears.
- Scene-critical sources collect only their required letters. In Cinder, flint gives F then I, and ember gives R then E. The bridge's plank surgery still requires its specific K cut.
- Press E to open word crafting. The clearing teaches `sword` and `wood` crafting, then material fusion creates the wooden sword.
- The bridge changes `plank` into `plan`. The Cinder Room requires letters F, I, R, E to craft `fire`; F beside the placed `wheat` triggers the wooden-sword spark animation and changes the sentence word into `heat`. `wheat` cannot be harvested.
- A short, higher-pitched break sound plays when a letter is removed. Movement, pushes, music, and letter breaks use separate synthesized sounds.

## Saving

Ctrl+S opens four save slots for a new run. Loading a slot links the current world to that slot, and Ctrl+S then quick-saves with a bottom-right notice. Existing saves require confirmation before replacement. The prior single-slot save migrates to Save 1. Bed and camp interactions set death-recovery points separately.

## Scene art and audio

Each scene has a distinct pastel background and a small Canvas illustration. Ambient leaves, chimney wisps, embers, window light, dragon breathing, shore reflections, cave ripples, library motes, and the moving ink on the last page add motion while puzzle cells stay fixed. The gentle BGM and sound effects use Web Audio after a user gesture; no audio assets or network requests are used. The Music button mutes the background score while movement and action sounds remain available.

## Built-in playthrough

Open the browser console and run `await game.testPlaythrough()`. It checks all 15 scenes, including legal pushes, grid alignment, the original puzzle mechanics, whole-word gathering before the wooden sword, and the FIRE letter-break scene.
