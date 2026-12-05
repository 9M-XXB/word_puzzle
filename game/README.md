# Game implementation

The game is a single-file Canvas 2D project in `index.html`. `serve.py` is an optional Python launcher that serves the game folder on a free local port.

## Main loop

Every scene is a 12×5 word board. Movable word boxes and their collision bodies use the same fixed cell rectangle; blank targets use the same grid coordinates. Pushes are discrete, one-cell moves. Fixed story words block movement. Press R to rebuild the current board after a bad push.

The playable route has 15 scenes. Chapter 0 is the tutorial: room, clearing, smithy, sentence gate, and Cinder Room. The remaining scenes retain the original word locks, crosswords, case switches, riddle, choices, and endings as supporting mechanics.

## Letter and item actions

- Press F beside a harvestable word to open its letter picker. Choose a character or its position; the sword animation cuts that letter into Materials.
- Press E to open word crafting. The clearing teaches `sword` and `wood` crafting, then material fusion creates the wooden sword.
- The bridge changes `plank` into `plan`. The Cinder Room requires letters F, I, R, E to craft `fire`; F beside the placed `wheat` triggers the wooden-sword spark animation and changes the sentence word into `heat`. `wheat` cannot be harvested.
- A short, higher-pitched break sound plays when a letter is removed. Movement, pushes, music, and letter breaks use separate synthesized sounds.

## Saving

Ctrl+S opens four save slots for a new run. Loading a slot links the current world to that slot, and Ctrl+S then quick-saves with a bottom-right notice. Existing saves require confirmation before replacement. The prior single-slot save migrates to Save 1. Bed and camp interactions set death-recovery points separately.

## Scene art and audio

Each scene has a distinct pastel background and a small Canvas illustration. The gentle BGM and sound effects use Web Audio after a user gesture; no audio assets or network requests are used. The Music button mutes the background score while movement and action sounds remain available.

## Built-in playthrough

Open the browser console and run `await game.testPlaythrough()`. It checks all 15 scenes and currently reports 37/37 PASS, including legal pushes, grid alignment, the original puzzle mechanics, and the FIRE letter-break scene.
