# The Letter i · The Night Register

**[Play the competition build](https://9m-xxb.github.io/word_puzzle/)** · [Berkeley × Waterloo Gameathon gallery](https://gameathon-gallery.meganleung.chatgpt.site/)

On flood night, the town counted one boat. A chipped cup has six scratches underneath it. Nell recognizes the marks her father made for suppers sent out after the clerk closed his register. Across the lane, someone is bolting the door of a house the register calls empty.

You play as the lowercase letter **i**. Fixed words form the walls. Push a loose word out of one sentence and into a blank in another to change what happens. In the village, Nell’s aunt has one dry bed. Place BED in the family’s sentence or the hall’s, then seal your choice. Her brother will come home to his quilt, or a stranger will have somewhere to sleep that night.

## Competition credits

*The Letter i* was made for the **Berkeley × Waterloo Gameathon**. The original game idea was recorded using **ZCode** and **GLM-5.3-Flash**. The game was developed using **Qoder** and **OpenAI Codex**.

## Start playing

Choose **New game** to play the built-in campaign with a keyboard. It needs no account or API key. In the first room, walk beneath the word CHEST and push it up with the arrow keys. Then hold **X** and step down to draw it after you. Later, the wooden sword lets you cut individual letters and change a word’s meaning.

As you follow Nell to the shore, *wind* forms the ferry’s sail and *tide*, *ebb* and *wake* move beneath it. A gentle score accompanies the journey.

There are **53 puzzle rooms across 11 chapters (0–10)**. Eighteen rooms have a playable reverse side. Eleven decisions shape **six playable endings**. The design target is about three hours for a first journey. Actual first-time playtime has yet to be measured. [Chapter walkthrough](#the-route) · [Ending guide (spoilers)](#how-the-book-chooses-an-ending)

## Controls and saves

| Input | In the campaign |
|---|---|
| Arrows or WASD | Step one cell. Walk into a loose word to push it. A line of touching words moves together when there is room ahead. |
| Hold X and move | Pull the word directly behind you into the cell you leave. |
| F | Interact. Before crafting the wooden sword, gather a whole source word. With the sword, cut from the end nearest you. Marked sources yield their required letters. |
| E | Open Materials to craft items or combine them. |
| Shift | Change the case of a nearby story word. |
| R | Reset the current board. If you have turned a page over, reset that side. |
| Ctrl+S or Cmd+S | Choose one of four slots on your first save. Subsequent saves update that slot and show “Progress saved.” |
| Enter or Esc | Confirm an answer or dismiss a panel when prompted. |

Leave a solved room through the opening halfway down its right edge. In Chapters 1–10, the right panel offers a clue after 30 seconds of active play and a more explicit hint after 60. Saves belong to the browser and site where you made them. Use **Load game** on the title screen to continue.

## Create your own story

Choose **Create your own story**, select a protocol, enter the endpoint and model ID, then give the model a place, a person or a missing word to start from. The game checks the generated board for a legal solution. After you solve it, you can tell the model what happens on the next page.

The connector supports OpenAI-compatible Chat Completions, OpenAI Responses, Anthropic Messages and Google Gemini. Requests go from the browser to your chosen endpoint, which must allow browser requests or be reached through a compatible proxy. If the endpoint requires a key, you can keep it in memory or choose **Remember** to store it on this device. Ctrl+S in this mode saves to a separate story checkpoint. To continue, reopen **Create your own story** and choose **Resume saved story**.

## Run locally

From the repository root, run `python3 game/serve.py` to open the game on a local server, or open `game/index.html` directly. The built-in campaign needs no API key. [Implementation, testing and publishing](game/README.md)

## The route

Each chapter below contains its story and puzzle solutions. Words separated by · go into the blanks from left to right. At **RECORD**, press F and enter your answer. At **SEAL**, press F to confirm your chosen sentence. You can move the word and seal the other reading until you leave the room. For a reverse-side puzzle, walk through the east opening to turn the page.

<details>
<summary>Chapter 0 · The Little Room</summary>

Rain has washed a line from the book. Guide the chest out of its sentence and back into place, make a wooden sword, and learn why the first reader left a note in the binding.

| Room | Solution |
|---|---|
| The Little Room | Stand below CHEST and push it up once. Hold X and step down until it follows you into the lower blank. Press F at the broken chest to gather CHEST, then F at the placed chest to open its word lock. Enter CHEST, collect the key, and use Shift beside the door. |
| The Clearing | Place WOOD in the lower line. Gather the two wood sources with F and walk over the loose S and R. At the bench, craft SWORD and WOOD, then combine them into a wooden sword. |
| The Ruined Smithy | Place IRON. Harvest letters from ANVIL and IRON, then solve the door crossword with ANVIL across and IRON down. |
| The Sentence Gate | Turn DOOR OPENS KEY into KEY OPENS DOOR. Use the middle lane to exchange the two end words. |
| The Binding Room | Complete “The book remembers its reader.” Gather W, O, R and D from WORLD and S from SUN. Enter WORDS at the margin note. |
| The Cinder Room | Collect F and I from FLINT and R and E from EMBER. Craft FIRE, place WHEAT in the blank, then press F beside it to burn away W and reveal HEAT. |

</details>

<details>
<summary>Chapter 1 · The Village</summary>

Nell and the baker count six missing suppers. A quilt and the nail holes on a doorpost lead to the first resident the official register overlooked.

| Room | Solution |
|---|---|
| The Bread Line | BOWLS · LOAVES. At RECORD, answer **SIX**. |
| Wet Laundry | SHEET · LINE. Draw SHEET at least once with X. |
| The Spare Bed | Place BED in the upper line for the family or the lower line for the common hall. Confirm at SEAL. |
| The Locked Address | CLERK · KEY. At RECORD, answer **FOUR**. |
| ↳ The Brass Plate (reverse) | BRASS · WOOD · NAILS. Draw BRASS at least once with X. |
| The Village of i | Push KEY to the cell immediately left of the small o. Stand beside the o, press Shift to enlarge it, then guide KEY through the opening into its blank. |

</details>

<details>
<summary>Chapter 2 · The Dark Forest</summary>

Mooring pegs and two sets of footprints lead Nell to a cub huddled in a coat. A brass ferry button sends her farther down the path to the wolf and the caged lion.

| Room | Solution |
|---|---|
| Peg Orchard | OAK · ELM · ASH. At RECORD, answer **ASH**. |
| The Quiet Snare | Place SCARE in the CARE blank. Press F beside it to cut S. Complete CARE · YOUNG. |
| The Track Book | TOE · HEEL. At RECORD, answer **UPHILL**. |
| ↳ Under the Tracing (reverse) | ADULT · CHILD · BANK. Draw CHILD at least once with X. |
| The Warm Coat | COAT · CUB. Draw COAT at least once with X. |
| The Dark Forest | Place SPARE or SLAY in the wolf sentence. Stand beside the caged lion and press Shift to free it and clear the path. |

</details>

<details>
<summary>Chapter 3 · The Dragon’s Tower</summary>

The keeper signed the count before her pencil snapped. The bell rope and the tower key give the town two different ways to share the watch.

| Room | Solution |
|---|---|
| The Bell Cord | Place BELL in the upper line for the keeper or the lower line for the village. Confirm at SEAL. |
| The Split Stair | OAK · TREADS. Push a touching pair in one move. Draw TREADS at least once with X. |
| The Night Watch | DUSK · DAWN · NOON. At RECORD, answer **MILK**. |
| ↳ The Three Strikes (reverse) | LAMP · CART · PIN. At RECORD, answer **PIN**. |
| The Carbon Copy | SHEET · COPY. Draw COPY at least once with X. |
| ↳ The Pencil Groove (reverse) | PAPER · MARKS · PENCIL. Push a touching pair in one move. |
| The Dragon's Tower | Place KEY in the keeper’s line or the town’s line. Answer GOLD at the chest and pick up the golden key. |

</details>

<details>
<summary>Chapter 4 · The Dragon’s Page</summary>

The dragon held wet paper up to the sun. Beneath its wrapper is the muddy outline of a second boat. Its date can belong to a named ledger or travel on a loose slip.

| Room | Solution |
|---|---|
| The Solarium | LIGHT · SHADE. At RECORD, answer **MUD**. |
| ↳ The Drying Rack (reverse) | GLASS · PAGE · CLOTH. Draw CLOTH at least once with X. |
| The Scorched Edge | Place SHEATH and press F beside it. The coal from the Cinder Room burns the wrapper down to HEAT. |
| The Date Stamp | Place DATE in the upper line for the ledger or the lower line for a loose slip. Confirm at SEAL. |
| The Folded Sky | SUN · PAGE. At RECORD, answer **DRAGON**. |
| ↳ A View from Below (reverse) | SUN · HIDES · WING. Push a touching pair in one move. |
| The Dragon's Page | Place the loose i in “A humble letter ___ can shrink the dragon.” Stand beside DRAGON and press Shift. |

</details>

<details>
<summary>Chapter 5 · The Shore of Erasure</summary>

The cook reconstructs the ferry seats from a single wet blanket. A carpenter has wood for one roof. A corrected chart and a baby’s cry place the second departure after the bell.

| Room | Solution |
|---|---|
| The Ferry Seats | SCRIBE · COOK · CHILD. At RECORD, answer **COOK**. |
| ↳ The Blanket Hem (reverse) | CHILD · COOK · SCRIBE. Draw CHILD at least once with X. |
| The Dry Shed | Place ROOF in the upper line for the seed stores or the lower line for the guests. Confirm at SEAL. |
| The False Sounding | Place SHOAL and cut S with F. Arrange the four loose letters as H A L O. |
| The Second Boat | BOAT · BELL. At RECORD, answer **MOTHER**. |
| ↳ After the Bell (reverse) | BELL · CRY · OARS. At RECORD, answer **CRY**. |
| The Shore of Erasure | Use LIGHT to chart the channel or fade the false arrow. Gather L from LAMP and the remaining letters from SIGHT. Enter LIGHT at the tide lock. |

</details>

<details>
<summary>Chapter 6 · The Echo Cave</summary>

A washing song leads Nell to a shelf where the six slept. The first reader left room for each passenger to say whether their name could be printed.

| Room | Solution |
|---|---|
| The Breathing Stone | Place STONE in the TONE blank. Press F beside it to cut S. Complete TONE · NOTE. |
| The Half Refrain | LA · LO. Draw LA at least once with X. |
| The Children's Verse | WAKE · RAIN · SLEEP. At RECORD, answer **W**. |
| ↳ The Answering Line (reverse) | CHILD · SINGS · WALL · HOME. Push a touching pair in one move. |
| The Listening Seat | READER · BOOK. At RECORD, answer **NAMES**. |
| ↳ The Thumbprint (reverse) | ASKING · STAMP · NAMES. Draw ASKING at least once with X. |
| The Echo Cave | Arrange THE CAVE SINGS or SINGS CAVE THE. Collect letters from the STONE source and enter STONE at the echo lock. |

</details>

<details>
<summary>Chapter 7 · The Paper Bridge</summary>

Kit carries his mother’s signed account inside his coat. The ferryman, a telegraph operator and a needle crossing a paper gorge help him reach the library.

| Room | Solution |
|---|---|
| The Needle Ferry | EYE · ROPE. Draw ROPE at least once with X. |
| ↳ The Return Crossing (reverse) | NEEDLE · DRAWS · THREAD · BACK. Push a touching pair in one move. Draw NEEDLE at least once with X. |
| The Public Wire | Place WIRE in the upper line for one post or the lower line for both posts. Confirm at SEAL. |
| The Return Ticket | READER · BOAT. At RECORD, answer **EMPTY**. |
| The Splice | Place SPEAR in the PEAR blank. Press F beside it to cut S. Complete CORD · THREAD · PEAR. |
| ↳ The Load Test (reverse) | LIFT · LASH · TEST · LOWER. At RECORD, answer **TEST**. |
| The Paper Bridge | Place PLANK. Press F beside it, then K to reveal PLAN. Gather letters from PAPER and PEN and solve the crossword with PAPER across and PEN down. |

</details>

<details>
<summary>Chapter 8 · The Glass Library</summary>

The clerk separates the original list from a later copy. A passenger speaks, Kit opens his mother’s envelope, and the book binds the ending as you enter the Name Margin.

| Room | Solution |
|---|---|
| The Coat Pocket | QUAY · LANE · HILL. At RECORD, answer **LIBRARY**. |
| ↳ The Journey Home (reverse) | HILL · LANE · QUAY. Draw QUAY at least once with X. |
| The Unnamed Voice | Place VOICE in the upper line for the signed account or the lower line for the anonymous account. Confirm at SEAL. |
| The Duplicate Shelf | LIST · SLIP · COPY. At RECORD, answer **COPY**. |
| ↳ The Carbon Sandwich (reverse) | LIST · SLIP · SHEET · COPY. At RECORD, answer **COPY**. |
| The Errata Desk | VOICE · NAME. At RECORD, answer **SMALL**. |
| ↳ The First Reader's Rule (reverse) | ASK · LATER · PRINT · NAMES. Push a touching pair in one move. |
| The Glass Library | Place TRUTH on the public shelf or in the family’s line. Gather the letters from RUST and HAT and enter TRUTH at the shelf lock. |
| The Name Margin | Complete “Let another voice write the name.” Gather the letters from VOICE and enter VOICE at the margin lock. |

</details>

<details>
<summary>Chapter 9 · The Blot Field</summary>

From the reverse of the page Nell can see the journey from the boat. Her mother’s handwriting confirms that all six reached shelter. Stitch the corrected account into the book.

| Room | Solution |
|---|---|
| The Unstitched Leaf | BOTH · EDGES. Push a touching pair in one move. |
| ↳ The Seam Allowance (reverse) | THREAD · TAKES · NEEDLE · THROUGH. Push a touching pair in one move. Draw THREAD at least once with X. |
| The Downstroke | Place SCAR in the CAR blank. Press F beside it to cut S. Complete CAR · WOOD. |
| The Reverse Side | BOAT · SHORE. At RECORD, answer **BUTTON**. |
| ↳ Lights Astern (reverse) | BELL · LAMP · MOON · SUN. At RECORD, answer **LAMP**. |
| The Binder’s Thumb | INK · THREAD · WAX. Draw WAX at least once with X. |
| ↳ The Last Erratum (reverse) | Place KEEPS in the KEEP blank. Press F beside it to cut S. Complete PEOPLE · KEEP · BOOK · SAFE. |
| The Blot Field | Place BLOT, stand beside it and use Shift to make it lowercase. Press F to split it, then push the four letters into B O L T. |

</details>

<details>
<summary>Chapter 10 · The Last Page</summary>

The corrected book returns to the little room. One word completes the last line.

| Room | Solution |
|---|---|
| The Last Page | From the starting cell, push HOME down once. This opens the epilogue earned in Chapter 8. |

</details>

## How the book chooses an ending

<details>
<summary>All eleven decisions and the six epilogue rooms (spoilers)</summary>

Five decisions give one vote each. The most votes win. In a tie, the earliest vote for one of the tied outcomes decides.

| Chapter and room | First reading | Other reading |
|---|---|---|
| 2 · The Dark Forest | Spare the wolf → Mend | Slay the wolf → Erase |
| 3 · The Dragon's Tower | Leave KEY with the keeper → Mend | Share KEY with the town → Rewrite |
| 5 · The Shore of Erasure | Chart a channel → Rewrite | Fade the false arrow → Erase |
| 6 · The Echo Cave | THE CAVE SINGS → Mend | SINGS CAVE THE → Rewrite |
| 8 · The Glass Library | File TRUTH on the public shelf → Mend | Return TRUTH to the family → Erase |

The other six decisions form three pairs. If both decisions in a row were sealed as shown, the winning vote opens the paired ending. Otherwise it opens its usual room. Entering **The Name Margin** in Chapter 8 binds the result.

| Winning vote | First seal | Second seal | Paired ending |
|---|---|---|---|
| Mend | Ch. 1, The Spare Bed — BED in the common hall | Ch. 5, The Dry Shed — ROOF over the guests | Shelter |
| Rewrite | Ch. 3, The Bell Cord — BELL for the village | Ch. 7, The Public Wire — WIRE shared by both posts | Relay |
| Erase | Ch. 4, The Date Stamp — DATE on a loose slip | Ch. 8, The Unnamed Voice — VOICE given anonymously | Witness |

| Ending | Room | Optional final gesture |
|---|---|---|
| Mend | The Sunlit Room | Push CUP down onto the second saucer. Someone draws up a chair. |
| Shelter | The Night Kitchen | Pull TABLE down to make room by the door. Six wet coats hang by the stove. |
| Rewrite | The Door in the Margin | Push PENCIL up through the doorway. The child writes the first line. |
| Relay | The Upriver Station | Push CALL up. Nell’s answering taps come back from upriver. |
| Erase | The Tidal Desk | Pull PENCIL down into its groove and listen to the tide turn. |
| Witness | The Listening Room | Push HEARD down. The passenger’s words are recorded and her signature line stays open. |

The campaign is complete when you enter your epilogue. **Choices from the road** lets you reread the decisions that brought you there.

</details>
