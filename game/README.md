# Game implementation

The game is a single-file Canvas 2D project in `index.html`. `serve.py` is an optional Python launcher that serves the game folder on a free local port.

## Main loop

Every scene is a 12×5 word board. Each movable word and its collision area use the same fixed cell; blank targets use those same coordinates. Words move one cell at a time, and adjacent movable words can travel together when the spaces ahead are clear. Hold X and move away from a word directly behind i to draw it one cell forward. Fixed story words block movement. Press R to restore the current scene's starting arrangement.

The campaign has 17 puzzle scenes across 11 chapters, followed by one playable epilogue per run. Chapter 0 is the six-scene story tutorial: push and pull the chest-word, learn whole-word gathering and crafting, cut letters with the wooden sword, solve the smithy crossword, order `key opens door`, reverse the Binding Room's four-word sentence, read its WORDS lock, and craft FIRE to reveal HEAT. Chapters 1–9 combine word movement with case changes, word locks, letter cutting, a riddle, a crossword, word splitting, or a story choice. Chapter 8 includes the Glass Library and a new Name Margin scene; the latter requires a five-word reorder and a VOICE letter lock. The forest, tower, shore, cave, and library each contribute one choice. The outcome is bound upon entry to the Name Margin in Chapter 8. Pushing HOME into the last line completes the campaign and opens the room for Mend, Rewrite, or Erase. Each room uses the grid controls for one optional gesture. Setting the second cup, lending the pencil, or clearing the leaf changes the room’s illustration. R replays the gesture.

For the complete chapter-by-chapter story and solution outline, see the [project README](../README.md#story-route).

After Chapter 0, each chapter has its own active-play timer. The right-hand objective panel reveals a scene-specific hint after 30 seconds and a second hint after 60 seconds. Time pauses while a dialog or puzzle panel is open and restarts when the scene is reset.

## Letter and item actions

- Before the wooden sword is crafted, press F beside a harvestable word to gather the whole word into Materials.
- After crafting the wooden sword, stand near the word's left or right end and press F. The sword cuts the nearest end letter into Materials; no letter picker appears.
- Scene-critical sources collect only their required letters. In Cinder, flint gives F then I, and ember gives R then E. The bridge's plank surgery still requires its specific K cut.
- Press E to open word crafting. The clearing teaches `sword` and `wood` crafting, then material fusion creates the wooden sword.
- The bridge changes `plank` into `plan`. The Cinder Room requires letters F, I, R, E to craft `fire`; F beside the placed `wheat` triggers the wooden-sword spark animation and changes the sentence word into `heat`. `wheat` cannot be harvested.
- A short, higher-pitched break sound plays when a letter is removed. Movement, pushes, music, and letter breaks use separate synthesized sounds.

## Saving

Ctrl+S opens four save slots for a new run. Loading a slot links the current world to that slot, and Ctrl+S then quick-saves with a bottom-right notice. Existing saves require confirmation before replacement. The prior single-slot save migrates to Save 1. Bed and camp interactions set death-recovery points separately. Epilogue saves remember the player and word positions. Completed saves from the older last page open in their earned epilogue room.

## Scene art and audio

Each scene has a distinct pastel background and a small Canvas illustration. Ambient leaves, chimney wisps, embers, window light, dragon breathing, shore reflections, cave ripples, library motes, and the moving ink on the last page add motion while puzzle cells stay fixed. The gentle BGM and sound effects use Web Audio after a user gesture, with no audio downloads or network requests. The Music button mutes the background score while movement and action sounds remain available.

## Font and grid alignment

Atkinson Hyperlegible is bundled locally in `assets/` under the SIL Open Font License. It gives easily distinguished letter shapes for story text and word tiles, including commonly confused forms such as lowercase `i`, uppercase `I`, and numeral `1`. The canvas waits for the font to load before measuring or placing the first scene's words, so visible word widths and their interaction areas use the same font metrics.

## Create your own story

The title screen's **Create your own story** mode accepts an API endpoint, model ID, an optional key, and a short story seed. It includes adapters for OpenAI-compatible Chat Completions, OpenAI Responses, Anthropic Messages, and Google Gemini. Other providers can use the OpenAI-compatible adapter when their endpoint exposes that request format. The endpoint must allow browser CORS requests, or the player can enter a compatible proxy URL.

The prompt in `index.html` gives the model the movement rules, controls, 12×5 board dimensions, JSON schema, validation limits, and the current story seed and recent history. Each response supplies one scene. The game rejects overlapping or out-of-bounds layouts and searches legal player moves and pushes to ensure every movable word can reach its assigned blank before play begins. Custom story saves use a separate browser checkpoint, leaving the four campaign save slots available for the original game.

## Built-in playthrough

Open the browser console and run `await game.testPlaythrough()`. The built-in playthrough checks 48 behaviors across 17 campaign puzzles and three epilogue rooms, including legal pushes, grid alignment, whole-word gathering before the wooden sword, the Binding Room's four-word sentence and letter lock, the FIRE letter-break scene, the Name Margin’s five-word sentence and VOICE lock, and the arrival, optional gesture, and reset in all three endings.
