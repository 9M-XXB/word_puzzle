# The Letter i implementation

The game runs in a browser with Canvas 2D and Web Audio. Open `index.html` from this folder or run `python3 serve.py`. GitHub Pages publishes the HTML and everything under `assets/` using the workflow on the main branch.

## Campaign

The route has 53 rooms across Chapters 0–10. Eighteen rooms have a second board printed on the reverse. The original tutorial, adventure mechanics and simple final HOME push remain part of every journey. Each of the six epilogues has its own playable room. The player guide includes a spoiler-folded solution for every room and reverse side. [Campaign and solutions](../README.md)

- `index.html` owns the grid, controls, classic rooms, inventory, word locks, saves, ending votes and custom-story adapters.
- `assets/night-register.js` contains the original Night Register story, puzzle lines, clues, decisions, reverse sides and additional epilogue boards. Each line specifies its starting column and row. An `@` introduces a movable token and an underscore is a target cell. Other tokens are fixed words.
- `assets/register-play.js` connects the chapter route, board arrangement, mandatory push/pull gestures, sword edits, FIRE coal, testimony and witnessed decisions. Separate state for each side preserves unfinished layouts.
- `assets/register-art.js` draws the chapter palettes, type-built illustrations, printed grid, movable word frames, blank underlines and epilogue vignettes. Atkinson Hyperlegible is bundled for playable words and controls. System serif type distinguishes the surrounding text. Its placement uses the same 12 × 5 cell coordinates as collision and pushes. The bundled font license is in `assets/AtkinsonHyperlegible-OFL.txt`.

## Interaction and continuity

A move can push an entire line of unblocked words. Holding X pulls the word immediately behind the player. The wooden sword unlocks end-letter harvesting and puzzle-specific cuts. The cinder room teaches how to craft FIRE. Later, the coal from that fire uncovers HEAT on the drying rack. Movement, pushes, sword cuts and letter breaks have synthesized sounds. Reduced-motion preferences quiet the artwork and transitions.

Ctrl+S opens four manual save slots on a new run and quick-saves after the player chooses a slot. Snapshots preserve both sides of a page, the player, individual word locations, released hints and the bound ending. Historical saves resume in their original rooms and retain any ending already earned. The chapter timer counts active play. At 30 seconds it releases a clue. At 60 seconds it reveals the word order or the requested action.

The five main choices establish a plurality among Mend, Rewrite and Erase, with the first relevant vote breaking ties. Six additional physical decisions are witnessed by placing a word and pressing F beside SEAL. The three pairs can turn those outcomes into Shelter, Relay and Witness respectively. Entry to the Name Margin binds the result.

## Custom stories

Create your own story accepts OpenAI-compatible Chat Completions, OpenAI Responses, Anthropic Messages and Google Gemini. A provider or proxy must accept browser CORS requests. The prompt includes the seed, recent scene history, rules, JSON layout schema and validation limits. Before showing a generated page, the game validates bounds and overlaps and searches legal movement for a solution. This mode keeps its own browser checkpoint.

## Verification

In the browser console, `await game.testPlaythrough()` exercises 48 checks for the tutorial, classic adventure mechanics, final push and original ending rooms. It changes the current in-memory run.

With Playwright and Chromium installed, serve the game locally and run the campaign regression from the repository root. A different game URL can be supplied as the first argument.

```sh
node tests/night-register.cjs http://127.0.0.1:8765/
```

The regression searches for legal pushes and pulls and replays them through the live grid. It covers 82 board routes across all 53 campaign rooms, including both choices at each new seal, the reverse sides, required interactions, all 2,048 complete choice histories, the six epilogue gestures, saved boards and hint restoration. It runs in a fresh browser profile.
