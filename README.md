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

The opening chapter teaches the controls as part of i's story across six scenes. In the little room, push the chest-word out of its first sentence, then hold X and draw it down into the red blank. The clearing teaches whole-word gathering before the sword, loose letters, crafting, and combining materials. At the smithy, F cuts the nearest end-letter and opens the crossword; the sentence gate teaches word order, linked words, and R to restore a tangled line. In the Binding Room, reverse four words and cut WORDS from WORLD and SUN to read the first margin note. In the Cinder Room, gather F-I-R-E, craft FIRE, and burn W from `wheat` to reveal `heat`. Ctrl+S keeps a copy of the journey.

The campaign has 17 puzzle scenes across 11 chapters, including Chapter 0. Later chapters reveal hints after 30 and 60 seconds of active play. Five decisions made on the boards shape the ending. After the final puzzle, each run visits one of three playable epilogues.

## Story route

- **Chapter 0 · The book wakes:** Guide the chest-word by pushing and pulling, craft the wooden sword, repair the latch, order `key opens door`, change the four-word Binding sentence, read the WORDS note, then craft FIRE and reveal HEAT.
- **Chapter 1 · The Village of i:** The elder's dragon story is only a rumor. Place KEY, enlarge the stronghold's `o` to `O`, and carry the key through.
- **Chapter 2 · The Dark Forest:** Choose SPARE or SLAY, then change LION to Iion to free it and clear the wolf's path. The choice affects the ending.
- **Chapter 3 · The Dragon's Tower:** Give the tower KEY to the keeper or share it with the town. Answer GOLD at the chest and take the golden key to climb.
- **Chapter 4 · The Dragon's Page:** Place `i` and lower DRAGON to `dragon`; learn that it held the sun above the fading pages instead of causing the blot.
- **Chapter 5 · The Shore of Erasure:** Use LIGHT to chart a new channel or fade the false arrow pointing boats onto the reef. Cut LIGHT for the tide lock.
- **Chapter 6 · The Echo Cave:** Arrange THE CAVE SINGS (or choose SINGS CAVE THE), then answer the echo with STONE.
- **Chapter 7 · The Paper Bridge:** Push PLANK, cut K to make PLAN, and complete the paper/pen crossword.
- **Chapter 8 · The Glass Library and Name Margin:** Place TRUTH on the public shelf or return the witness’s signed letter to her family. Solve the TRUTH lock. Leaving the library binds the ending. In the margin, restore “Let another voice write the name” and open the VOICE lock.
- **Chapter 9 · The Blot Field:** Lowercase and split BLOT, then rearrange its letters into BOLT to pin the page back into the book.
- **Chapter 10 · The Last Page** — Push HOME down one space to complete “The book comes home.” You arrive in the epilogue chosen by your earlier actions.

### How the book remembers

Each decision counts once. The ending with the most marks wins. If two endings tie, the earliest decision for either of them breaks the tie.

| Scene | Mend | Rewrite | Erase |
|---|---|---|---|
| Forest | Spare the wolf | | Slay the wolf |
| Tower | Entrust the key to the keeper | Share the key with the town | |
| Shore | | Chart a channel | Fade the false arrow |
| Cave | Repeat “the cave sings” | Sing “sings cave the” | |
| Library | File the signed account | | Return it to the family |

| Ending | Room | What you can do there |
|---|---|---|
| Mend | The Sunlit Room | Push CUP down onto the empty saucer. Two cups steam on the sill, and someone draws up a chair. |
| Rewrite | The Door in the Margin | Push PENCIL up to the child on the other side of the door. She writes “We begin.” |
| Erase | The Tidal Desk | Hold X and step down to pull PENCIL off the leaf. It settles in its groove as the tide turns. |

The campaign is complete when you enter the room. You can linger, read **Choices from the road**, save with Ctrl+S, or return to the title.

## Audio and checks

The score is a gentle Web Audio loop. Movement, word movement, sword cuts, and letter breaks have separate synthesized sound effects. Audio starts after the first user gesture; the music can be muted with the in-game button. The game bundles Atkinson Hyperlegible for word labels and story text; its license is in `game/assets/AtkinsonHyperlegible-OFL.txt`.

To run the built-in playthrough, open the browser developer console and run:

```js
await game.testPlaythrough()
```

The built-in playthrough checks 48 behaviors across the 17 campaign puzzles and three epilogue rooms. The game uses Canvas 2D and has no JavaScript library dependencies.
