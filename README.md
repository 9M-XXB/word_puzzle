# The Letter i

A browser puzzle adventure where English words form the world. Move words from one sentence into a blank in another; fixed words shape the landscape. Letter locks, crafting, case changes, riddles, crosswords, and story choices deepen the journey.

## Play

Requires Python 3 for the optional local launcher. From the repository root:

```bash
cd game
python3 serve.py
```

The launcher opens the game in your browser. You can also open `game/index.html` directly.

## Create your own story

Choose **Create your own story** on the title screen, enter an API endpoint and model ID, add a key if the service requires one, then edit the suggested opening prompt. The connector supports OpenAI-compatible Chat Completions endpoints, OpenAI Responses, Anthropic Messages, and Google Gemini. OpenAI-compatible services can use their own endpoint URL; the selected service must allow browser CORS requests or be reached through a compatible proxy.

The model receives the game rules, 12×5 board limits, a JSON scene schema, the original story seed, recent scene history, the solved sentence, and the player's next direction. It returns one new scene at a time. The game checks the layout and confirms that the sentence can be solved with legal pushes before showing it. Generated scenes use word movement, chain pushes, pulling, fixed word walls, target blanks, and reset; the campaign's other mechanics remain in the original story. API settings stay in this browser. The key is remembered only when you opt in; generated story progress can be saved separately from the four campaign saves with Ctrl+S.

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

The opening chapter teaches the controls as part of i's story across five scenes. In the little room, push the chest-word out of its first sentence, then hold X and draw it down into the red blank. The clearing teaches whole-word gathering before the sword, loose letters, crafting, and combining materials. At the smithy, F cuts the nearest end-letter and opens the crossword; the sentence gate teaches word order, linked words, and R to restore a tangled line. In the Cinder Room, flint gives F then I, ember gives R then E, and crafted FIRE burns W from `wheat` to reveal `heat` in the waiting sentence. Ctrl+S keeps a copy of the journey.

Chapters 1–10 each center on moving words between sentences and combine that action with branching choices, riddles, word locks, crosswords, letter cutting, case changes, or word splitting. Scene complexity rises toward three endings shaped by earlier choices. Each post-tutorial chapter shows a timer and adds a right-panel hint at 30 and 60 seconds of active play. The game has 15 scenes across 11 chapters, including Chapter 0.

## Audio and checks

The score is a gentle Web Audio loop. Movement, word movement, sword cuts, and letter breaks have separate synthesized sound effects. Audio starts after the first user gesture; the music can be muted with the in-game button. The game bundles Atkinson Hyperlegible for word labels and story text; its license is in `game/assets/AtkinsonHyperlegible-OFL.txt`.

To run the built-in playthrough, open the browser developer console and run:

```js
await game.testPlaythrough()
```

The current playthrough checks 37 campaign behaviors. The game uses Canvas 2D and has no JavaScript library dependencies.
