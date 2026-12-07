# The Letter i · Competition build notes

This directory contains the playable build of *The Letter i · The Night Register* for the **Berkeley × Waterloo Gameathon**. Choose **New game** to review the campaign or run it from a checkout using the commands below. [Play the submitted build](https://9m-xxb.github.io/word_puzzle/) · [Campaign walkthrough](../README.md#the-route)

## Development credits

| Stage | Tools used |
|---|---|
| Recording the original game idea | ZCode and GLM-5.3-Flash |
| Developing the playable game | Qoder and OpenAI Codex |

The submitted campaign ships with its room layouts, story, and ending rules in the repository. Canvas 2D draws the pages and Web Audio plays the score. Only the optional **Create your own story** mode calls a model endpoint supplied by the player.

## Run from a checkout

Run this command from the **repository root** with Python 3. It starts the server on a free port, prints the address and opens the game in the default browser.

```sh
python3 game/serve.py
```

For testing, use a fixed port and leave the server running in its terminal.

```sh
python3 game/serve.py --port 8765 --no-browser
```

## Where to edit

| File | What it controls |
|---|---|
| [index.html](index.html) | Grid movement, the 17 original campaign rooms, inventory and crafting, locks, save migration, ending selection, title screen and model adapters. |
| [night-register.js](assets/night-register.js) | The 36 additional rooms, their clues and testimony, 18 reverse-side puzzles, six SEAL decisions and three additional epilogue boards. |
| [register-play.js](assets/register-play.js) | Chapter order, required gestures and cuts, RECORD answers, SEAL confirmations, page turns and story text that recalls earlier decisions. |
| [register-art.js](assets/register-art.js) | Chapter palettes, illustrations made out of words, tile frames, blank underlines and the Shelter, Relay and Witness vignettes. |
| [night-register.cjs](../tests/night-register.cjs) | Browser regression for campaign boards, choices, ending rooms, hints and save restoration. |

Fixed words in the campaign use a system serif. Loose words and controls use the bundled Atkinson Hyperlegible font. Movement, pushes, letter breaks and the background score are synthesized after the first user gesture. The renderer respects the browser’s reduced-motion preference. [Font license](assets/AtkinsonHyperlegible-OFL.txt)

## Editing a puzzle

Each authored line in `night-register.js` has a starting column, row and string of space-separated tokens. Coordinates are zero-based on the 12 × 5 board. In The Bread Line, `[3, 1, "Send @bowls down beside @loaves ."]` puts the fixed word “Send” at column 3 and the loose word “bowls” at column 4. An underscore in the receiving sentence marks a blank. The room’s `answer` gives the target order. Its `task` specifies the additional action, such as drawing a word with X or answering a question at RECORD.

Keep room IDs stable when changing a title. The route, reverse sides, saved decisions and word positions use those IDs. `resolveEnding` in `index.html` counts the five main votes and checks the three pairs of sealed decisions. The result is stored on entry to the Name Margin. The HOME push opens that stored ending.

`makeSnapshot` records the current side, box and player positions, inventory, decisions and hint time. `applySnapshot` also handles layouts and completed games from earlier releases. The four campaign slots and the custom-story checkpoint use separate browser storage keys.

## Verification

For a quick mechanics check, use a fresh game tab and run this in its developer console. It exercises the tutorial, crafting, locks, case changes and the original epilogues, and replaces the in-memory run.

```js
await game.testPlaythrough()
```

The built-in check returns 48 results. For the campaign regression, serve the game on port 8765 as shown above. In a second terminal at the repository root, use Node.js, npm and Chromium through Playwright. These commands install the test tools in a temporary directory.

```sh
test_tools=$(mktemp -d)
npm install --prefix "$test_tools" --no-save --package-lock=false playwright@1.62.1
"$test_tools/node_modules/.bin/playwright" install chromium
PLAYWRIGHT_PATH="$test_tools/node_modules/playwright" node tests/night-register.cjs http://127.0.0.1:8765/
```

The regression drives pushes and pulls through the live game across **82 board routes**, evaluates **2,048 decision histories** and plays the final gesture in each of the **six ending rooms**. It also checks timed-hint restoration and saving on a reverse side. To test a published build, pass its URL as the final argument.

## Publishing

A push to `main` triggers the existing GitHub Pages workflow. It copies `game/index.html` to the site root and `game/assets/` to `/assets/`. The walkthrough, launcher and test runner stay in the repository. The Gameathon submission uses the same play URL across deployments. [Deployment workflow](../.github/workflows/deploy-pages.yml) · [Live game](https://9m-xxb.github.io/word_puzzle/)
