"use strict";
// Each line starts at the indicated column and row. @ marks a loose word and _ a receiving space.
const testimony = (prompt, answers) => ({ kind:"testimony", prompt, answers:answers.split("|") });
const gesture = (kind, word) => ({kind,word});
const editWord = (from,to,kind="cut") => ({kind,from,to});
const decision = (a,b) => ({kind:"choice",options:[a,b]});
const REGISTER_CHAPTERS = [
  { anchor:"village", rooms:[
    {id:"breadline", title:"The Bread Line", lines:[[3,1,"Send @bowls down beside @loaves ."],[3,3,"Give _ first then _ to guests."]], answer:"bowls loaves",
     story:"Nell turns your cup over. She knows those six scratches. On flood night her father scratched the foot of a bowl for each supper he sent out after the clerk had shut his book. The bread came later, when the oven was dry.",
     task:testimony("How many suppers went out after the clerk stopped counting?","six|6"), hint:"The baker served soup before the oven was ready. You can circle either end of his counter.",
     success:"The baker lays six bowls upside down on the counter. Across the lane, a clerk has just bolted the door of a house his register calls empty. A woman inside knocks twice."},
    {id:"wetlaundry",title:"Wet Laundry",lines:[[3,1,"The @line holds a @sheet ."],[3,3,"The _ hides the _ ."]],answer:"sheet line",
     story:"Between the houses a sheet hangs like a sail. A bit of blue chalk shows through it. Nell's mother used laundry chalk to mark houses she had already visited. Draw the sheet back by a corner so the chalk won't rub off.",
     task:gesture("pull","sheet"),hint:"Get one step from SHEET, hold X and walk away to lift its corner. The cloth belongs in the first blank.",
     success:"Under the hem is a blue line across the sill. Someone was here, wet enough to leave a handprint above it. The clerk rubs at the mark with his sleeve."},
    {id:"sparebed",title:"The Spare Bed",lines:[[2,1,"Our family keeps a _ here."],[3,2,"Nell carries a @bed downstairs."],[2,3,"Our hall keeps a _ ready."]],answer:"bed",
     story:"Nell's aunt Linn has one dry bed. Her brother will need it if he comes back. In the hall they can use it tonight for whoever knocks. The aunt strips the pillowcase and hands you both keys.",
     task:decision(["homeBed","The aunt leaves her brother's quilt folded at the foot of his bed."],["hallBed","Nell carries the quilt to the hall. At dusk the first stranger takes off her shoes."]),
     hint:"The upper line keeps BED for the family. The lower line puts it in the common hall.",success:"The aunt tucks the key into your cup so it won't slip through the boards."},
    {id:"lockedaddress",title:"The Locked Address",lines:[[2,1,"The @key keeps the @clerk waiting."],[2,3,"The _ keeps the _ safe."]],answer:"clerk key",
     story:"The woman behind the bolt tells you to look at the doorpost. Every house has a brass number. Her plate came loose in the flood, but the four nail holes spell IV. The clerk has written VACANT without trying the handle.",
     task:testimony("What number belongs on this address?","four|4|iv"),hint:"Give the clerk custody of the key. The old number uses Roman numerals.",
     success:"At number four, the woman opens her own door. She invites the clerk to lunch. He stands in the lane a long while before accepting."}
  ]},
  {anchor:"forest",rooms:[
    {id:"pegorchard",title:"Peg Orchard",lines:[[2,1,"Take @elm then @ash then @oak ."],[2,3,"Drive _ then _ then _ ."]],answer:"oak elm ash",
     story:"Three mooring pegs stand among the roots. Oak bears the oldest cut. The elm rope crossed the oak rope, and a pale ash peg pins both of them down. Put the boats back in the order they tied up.",
     task:testimony("Which peg pinned the other two ropes down?","ash"),hint:"Oak tied up first. Ash came last. The middle lane lets you move a peg sideways.",
     success:"The ash rope goes into the trees instead of the river. Nell finds wet children's socks drying on it."},
    {id:"quietsnare",title:"The Quiet Snare",lines:[[3,1,"They @scare the @young here."],[3,3,"Take _ of the _ ."]],answer:"care young",
     story:"Someone hung a coat on a snare to frighten children away from it. A smaller coat is tangled underneath. The wooden blade will take a single letter from SCARE. There is something kinder the warning could say.",
     task:editWord("scare","care"),hint:"Bring SCARE to the first blank. Stand beside it and use F to lift its first letter.",success:"The warning reads “Take care of the young.” Beneath the small coat is a set of tracks, a second set keeping pace beside it."},
    {id:"trackbook",title:"The Track Book",lines:[[2,3,"Mark @heel before @toe on paper."],[2,1,"Read _ before _ uphill."]],answer:"toe heel",
     story:"The tracker slips his damp tracing under the page. The footprints face uphill, but the mud is thrown toward their toes. Someone walked backwards, watching the person coming after them. Read the print from its uphill edge.",
     task:testimony("Was the walker facing uphill or downhill?","uphill|up"),hint:"Toe points uphill. The mud tells you how the walker moved, not which way the face pointed.",success:"The tracker closes his book. The two sets of tracks belonged to an adult teaching a child where to put her feet."},
    {id:"warmcoat",title:"The Warm Coat",lines:[[2,1,"A @cub noses a @coat ."],[2,3,"A _ covers a _ ."]],answer:"coat cub",
     story:"Nell finds her mother's coat under the brambles. Something inside it shivers. Its little teeth have caught the lining. Draw the coat toward you until the teeth come loose, then lay it over the cub.",
     task:gesture("pull","coat"),hint:"Use X to draw COAT free at least once. Exchange COAT and CUB between the lines.",success:"The cub noses a brass ferry button out of the lining. From farther along the path comes a low, frightened growl."}
  ]},
  {anchor:"tower",rooms:[
    {id:"bellcord",title:"The Bell Cord",lines:[[2,1,"The keeper rings the _ alone."],[3,2,"Nell tests the @bell cord."],[2,3,"The village rings the _ together."]],answer:"bell",
     story:"The tower keeper used to pull the flood bell herself. Her hands shake when she lifts the rope. Below, Nell's neighbors have brought their own lengths of cord. They could draw it from the square.",
     task:decision(["towerBell","The keeper winds her own bell rope and asks Nell to sit with her tonight."],["villageBell","Six hands splice their cords together. The square can ring the bell now."]),
     hint:"The upper line leaves BELL upstairs. The lower line lets the village sound it.",success:"The bronze gives back a low note. The keeper hears the pitch and remembers which bell rang on flood night."},
    {id:"splitstair",title:"The Split Stair",lines:[[2,1,"Carry @oak @treads upstairs."],[2,3,"Set _ _ here."]],answer:"oak treads",
     story:"Two stair treads have slid off their nails. Their edges still fit together. Lean into the pair from the side, then draw the named TREADS back by one edge. The landing must hold the keeper's weight.",
     task:gesture("chainPull","treads"),hint:"Slide OAK and TREADS into the open middle lane side by side, then push both from one end. Hold X beside TREADS to draw it back.",success:"The keeper climbs to the landing. Halfway up she slips a short pencil from the banister where she left it on the night of the flood."},
    {id:"nightwatch",title:"The Night Watch",lines:[[2,1,"Pair @dawn with @dusk and @noon ."],[2,3,"Keep _ then _ then _ ."]],answer:"dusk dawn noon",
     story:"The keeper began just as the lamps were lit. The milk cart woke the next watch. The third watched the sun pass directly over the tower pin. The register covers a night and the morning that followed.",
     task:testimony("Which delivery announced the change of watch?","milk|milk cart"),hint:"Begin in the evening. The last watch stood under the midday sun.",success:"The keeper signs beside DUSK. For the next two watches the ruled line is empty. A pencil stub is pressed into its groove."},
    {id:"carboncopy",title:"The Carbon Copy",lines:[[2,3,"The @copy marks the @sheet ."],[2,1,"The _ holds the _ ."]],answer:"sheet copy",
     story:"Nell peels the copy up. Its last number is only a dent. Her nail follows the dent into a jagged stroke where the pencil broke. Outside, the bell sounded midnight. Rain reached the window a moment later.",
     task:gesture("pull","copy"),hint:"Hold X to peel COPY away. Put SHEET before COPY in the upper line.",success:"“I signed the count,” says the keeper. “That part is true. I never signed anything that said we were finished.” She gives Nell the broken pencil."}
  ]},
  {anchor:"dragon",rooms:[
    {id:"solarium",title:"The Solarium",lines:[[2,1,"The @shade follows the @light ."],[2,3,"The _ crosses the _ ."]],answer:"light shade",
     story:"The dragon's drying rack has a hinge at either end. Where sunlight crosses the shadow of the frame, a thin brown stroke appears on the sheet. It is the edge of a second boat, drawn in river mud.",
     task:testimony("What made the brown outline?","mud|river mud"),hint:"Bring LIGHT across SHADE. The river supplied the brown pigment.",success:"The brown outline has a flat stern. Nell knows it from a hundred mornings carrying her mother a tin of tea."},
    {id:"scorchededge",title:"The Scorched Edge",lines:[[3,1,"The @sheath guards the blade."],[3,3,"The _ warms the sheet."]],answer:"heat",
     story:"A paper SHEATH wraps the wet sheet. The dragon offers a coal from the fire i made in the cinder room. The first S and the last H lie on the folded flaps. A careful flame will leave HEAT in the crease.",
     task:editWord("sheath","heat","fire"),hint:"Set SHEATH on the blank. Press F beside it to strike the old FIRE coal with the wooden sword.",success:"The paper curls back. In the middle of the sheet are six dry ovals where bowls once stood."},
    {id:"datestamp",title:"The Date Stamp",lines:[[2,1,"The ledger keeps the _ here."],[3,2,"Ink preserves the @date clearly."],[2,3,"This slip carries the _ away."]],answer:"date",
     story:"The dragon can read the day through the paper. The ledger has a space beside the passenger's name. A little tear-off slip has a space for the date alone. A passenger who fears being found could still use it as proof.",
     task:decision(["ledgerDate","The day is stamped on the named page. The family can find it in the ledger."],["looseDate","The date dries on a loose slip. Anyone who holds it can prove when the boat crossed."]),
     hint:"Place DATE in the ledger above or on the detachable slip below.",success:"The dragon breathes gently across the ink until it is dry enough to handle."},
    {id:"foldedsky",title:"The Folded Sky",lines:[[2,3,"The @page shelters the @sun ."],[2,1,"The _ dries the _ ."]],answer:"sun page",
     story:"From below, the villagers saw the dragon lift a bright sheet and thought it had stolen the day. From here the sun falls through the sheet onto the whole town. Nell folds the edges back to see both views.",
     task:testimony("Who held the sheet up to dry?","dragon|the dragon"),hint:"Put SUN above as the thing that dries the page. Answer with the creature who lifted it.",success:"Nell calls up to the dragon by name. It lowers its head far enough to hear her ask about her mother's boat."}
  ]},
  {anchor:"shore",rooms:[
    {id:"ferryseats",title:"The Ferry Seats",lines:[[2,1,"The @cook , @child and @scribe wait."],[2,3,"Seat _ beside _ then _ aft."]],answer:"scribe cook child",
     story:"“I sat between them,” the cook says. “I had the only dry blanket.” The scribe kept the fare box by the bow. The child trailed her fingers in the water behind the rudder. Rebuild the row from bow to stern.",
     task:testimony("Which passenger had the blanket?","cook|the cook"),hint:"The scribe sat forward. The passenger who could reach the rudder was farthest aft.",success:"The cook wraps the blanket around Nell. She remembers a crescent-shaped repair in it. Her mother sewed it after their cat found the wool."},
    {id:"dryshed",title:"The Dry Shed",lines:[[2,1,"Our stores need a _ tonight."],[3,2,"Timbers hold the @roof upright."],[2,3,"Our guests need a _ tonight."]],answer:"roof",
     story:"Six people wait on the landing and a fortnight of seed lies in sacks. The roofs of the shed and the hall both leak. There is enough sound timber to fix one before dark. The carpenter puts the hammer in your hand.",
     task:decision(["storeRoof","The seed stays dry for planting. The carpenter takes his own coat down to the landing."],["guestRoof","Rain beats on the new hall roof. Underneath, six people can take their coats off."]),
     hint:"The upper sentence covers the stores. The lower sentence covers the guests.",success:"The carpenter lets Nell drive the last nail. From the doorway she can see the lamp above the shoals."},
    {id:"sounding",title:"The False Sounding",lines:[[3,1,"A @shoal hides the beacon."],[3,3,"A _ rings the lamp."]],answer:"halo",
     story:"The worn chart puts a SHOAL where boats ought to look for a ring of light. The sword can lift the initial S. The four remaining letters come loose under the blade. Arrange them as the ring around the lamp.",
     task:editWord("shoal","halo","split"),hint:"Place SHOAL, then press F beside it. Move the four loose letters into H A L O.",success:"The halo appears on the water. Boats steering toward it pass the old reef with room to spare."},
    {id:"secondboat",title:"The Second Boat",lines:[[2,1,"The @bell follows the @boat ."],[2,3,"The _ follows the _ ."]],answer:"boat bell",
     story:"The keeper's last bell woke the cook's baby. Only after the baby cried did the ferryman hear Nell's mother cast off. The register had already shut. Restore which sound came first.",
     task:testimony("Who cast off after the bell?","mother|nell's mother|nell’s mother|her mother"),hint:"BELL came before BOAT in time. In the sentence it follows, BOAT must be the subject.",success:"The ferryman shows Nell the knot her mother tied. Its loose end points toward a cave above the high-water mark."}
  ]},
  {anchor:"cave",rooms:[
    {id:"breathingstone",title:"The Breathing Stone",lines:[[3,3,"A @stone holds a @note ."],[3,1,"A _ gives the _ shape."]],answer:"tone note",
     story:"Nell presses her ear to the rock and hums. One patch of stone hums back a little lower. The cave carries a voice inside its own name. Take the first S away and see what the rock gives back.",
     task:editWord("stone","tone"),hint:"Place STONE where the upper sentence needs TONE. Stand beside it with the wooden sword.",success:"The tone reaches the high shelf. From it comes the sound of laundry beating against a washboard."},
    {id:"halfrefrain",title:"The Half Refrain",lines:[[3,1,"Sing @lo after @la ."],[3,3,"Sing _ after _ ."]],answer:"la lo",
     story:"The washing song bounces back a beat late. Nell begins with LO, but the cave has already given away her next LA. Draw that syllable back once, as if catching up a trailing stitch.",
     task:gesture("pull","la"),hint:"LA must follow LO in time. In this sentence LA therefore comes first on the page. Draw LA with X at least once.",success:"Nell sings the tune again. This time something up on the high shelf sings the last note with her."},
    {id:"childverse",title:"The Children's Verse",lines:[[2,1,"Say @rain then @sleep then @wake ."],[2,3,"Sing _ then _ then _ ."]],answer:"wake rain sleep",
     story:"A child's rhyme was scratched into the shelf. The first word called the sleepers up. The middle word pattered on the roof. The last brought heavy heads back to their pillows. Nell recognizes her mother's crooked W.",
     task:testimony("Which letter gave away the handwriting?","w|double u"),hint:"Wake them, let the weather pass, then put them back to sleep.",success:"Nell traces the W. Six people spent the night here, and somebody made sure the youngest ones slept."},
    {id:"listeningseat",title:"The Listening Seat",lines:[[2,3,"The @book invites the @reader ."],[2,1,"The _ opens the _ ."]],answer:"reader book",
     story:"The first reader left a stool beside the shelf. On its underside is a request in small capitals. “Ask them whether to print their names.” A broad thumbprint covers the place where somebody could have written YES.",
     task:testimony("What did the first reader want permission to print?","names|name|their names"),hint:"The person opens the book. Read the instruction under the stool before answering the record.",success:"The blank was deliberate. The register had room for an answer. Its copyist took the empty space to mean that nobody had come."}
  ]},
  {anchor:"bridge",rooms:[
    {id:"needleferry",title:"The Needle Ferry",lines:[[3,1,"Thread @rope through the @eye ."],[3,3,"The _ guides the _ ."]],answer:"eye rope",
     story:"The ferry across the paper gorge is a great needle sliding on a rope. Its eye has caught under a flat loop. A hard shove tightens it. Pull the rope first to give the eye enough slack to turn.",
     task:gesture("pull","rope"),hint:"Draw ROPE with X. The EYE does the guiding when you lay the lower line.",success:"The needle crosses with a long singing sound. A boy on the far bank has been waiting with a letter inside his coat."},
    {id:"publicwire",title:"The Public Wire",lines:[[2,1,"My post keeps the _ here."],[3,2,"The operator coils @wire neatly."],[2,3,"Both posts share the _ now."]],answer:"wire",
     story:"The operator brings a coil wound around an old tea tin. He can hear every boat on this bank. Across the gorge another operator taps a message he cannot receive. Splicing the coil would let both stations answer.",
     task:decision(["singleWire","The operator keeps his line clear for the boats already on his bank."],["bothWire","A tap from upriver reaches the far station. Nell taps back with the end of her pencil."]),
     hint:"The upper line keeps WIRE at one post. The lower one joins both.",success:"The boy touches the coil. His mother once taught him to spell his name by tapping it on the kitchen table."},
    {id:"returnticket",title:"The Return Ticket",lines:[[3,1,"One @boat returns one @reader ."],[3,3,"One _ returns one _ ."]],answer:"reader boat",
     story:"The witness's son, Kit, holds out two halves of a return ticket. On the way in, a boat brought the reader. On the way home the reader hauled the empty boat up the slipway. The torn halves still fit in either order.",
     task:testimony("When the reader hauled it up, was the boat full or empty?","empty"),hint:"Make READER the subject. Keep BOAT for the thing the reader brought back.",success:"Kit puts the ticket halves inside the book. “She always came back for the boat, even if there was nobody in it.”"},
    {id:"splice",title:"The Splice",lines:[[2,1,"Carry @thread , @cord and @spear ."],[2,3,"Bind _ with _ through the _ ."]],answer:"cord thread pear",
     story:"A pear-shaped wooden toggle used to fasten the rope. A careless copy calls it a SPEAR. Kit holds the slack while you splice the cord with thread. Trim S to uncover the shape of the toggle.",
     task:editWord("spear","pear"),hint:"CORD is the thick line. THREAD binds it. Place SPEAR in the last blank and cut the S.",success:"The pear-shaped toggle seats against the knot. The bridge holds the weight of Kit, his coat, and the small hard thing his mother sewed inside it."}
  ]},
  {anchor:"library",rooms:[
    {id:"coatpocket",title:"The Coat Pocket",lines:[[2,3,"Read @lane then @quay then @hill ."],[2,1,"Walk _ then _ then _ ."]],answer:"quay lane hill",
     story:"Kit loosens the lining of his coat. The envelope gives directions from the boat. Begin where rope marks score the stone. Follow the lane past the baker. Finish on the rise where the library stays dry.",
     task:testimony("Which building waits on the rise?","library|the library"),hint:"Start at the QUAY and finish on the HILL.",success:"The hard thing in Kit's coat is a little block of sealing wax. His mother sent enough to close the envelope again if he wanted."},
    {id:"unnamedvoice",title:"The Unnamed Voice",lines:[[2,1,"My signature owns this _ here."],[2,2,"The wax carries a @voice inside."],[2,3,"These walls hear a _ anonymously."]],answer:"voice",
     story:"A passenger agrees to describe the second boat. She asks whether her name will be read out in the square. The librarian brings a signature sheet and a listening screen. The passenger waits for your answer.",
     task:decision(["signedVoice","Beneath her own signature the passenger writes the words she wants people to quote."],["freeVoice","The passenger speaks from behind the screen. Kit records her words and leaves the name line clean."]),
     hint:"The upper line attaches VOICE to a signature. The lower line lets the passenger speak anonymously.",success:"The account adds one detail nobody else remembered. The rower wore a coat with a button missing."},
    {id:"duplicateshelf",title:"The Duplicate Shelf",lines:[[2,1,"File @copy after @slip after @list ."],[2,3,"Read _ then _ then _ ."]],answer:"list slip copy",
     story:"The original list carries the snapped pencil's groove. A wet ferry slip stuck to its back. Ink from the slip printed backwards on the copy made the following morning. Read the three sheets oldest first.",
     task:testimony("Which sheet has the reversed ink?","copy|the copy"),hint:"The LIST was in the tower first. The COPY could only be made after the wet slip touched it.",success:"The clerk sees his own hand on the copy. He had written EMPTY in six places where the first reader had left room for a reply."},
    {id:"erratadesk",title:"The Errata Desk",lines:[[2,3,"The @name follows the @voice ."],[2,1,"The _ gives the _ permission."]],answer:"voice name",
     story:"The librarian sets out two stamps. One prints names in the catalogue. The other, smaller stamp asks the person who spoke. The first reader kept the small stamp on top so her hand would find it first.",
     task:testimony("Which stamp did the first reader reach first, large or small?","small|smaller|small stamp"),hint:"VOICE grants permission for a NAME. Think which stamp was on top.",success:"Kit breaks the wax on his mother's signed account. He has heard the other passengers speak. Now he can decide where her letter should live."}
  ]},
  {anchor:"blot",rooms:[
    {id:"unstitched",title:"The Unstitched Leaf",lines:[[2,1,"Keep @both @edges together."],[2,3,"Sew _ _ down."]],answer:"both edges",
     story:"The loose leaf has almost worked its way out of the book. If one edge slips under the other the thread will catch only one thickness. Nell holds her breath. Slide the two words together before laying the seam.",
     task:gesture("chain","edges"),hint:"Get behind the pair from an open side, then lean into them when they touch.",success:"The stitch goes through both edges. On the reverse you can feel a row of shallow dents left by a pencil."},
    {id:"downstroke",title:"The Downstroke",lines:[[3,3,"One @scar marks the @wood ."],[3,1,"One _ crosses the _ ."]],answer:"car wood",
     story:"Kit turns the drawing sideways. Someone sketched a little rail car on the timber jetty to mark how the bowls reached the boat. An extra S turns its name into a wound. Cut it away after placing the word.",
     task:editWord("scar","car"),hint:"The vehicle crosses the wood. Cut S from SCAR in the first blank.",success:"Beneath the drawing is a second departure stroke. The clerk had followed it with his finger and stopped one mark too soon."},
    {id:"reverseside",title:"The Reverse Side",lines:[[2,1,"The @shore watched the @boat ."],[2,3,"The _ watched the _ ."]],answer:"boat shore",
     story:"All the earlier testimony came from the bank. Nell takes the second boat's place. From there the dragon is a silhouette against white paper. The tower window looks as small and yellow as a button.",
     task:testimony("From the boat, what did the tower window resemble?","button|a button"),hint:"Put the observer on the water. Nell compared the window with something on a coat.",success:"Nell sews the button from the cub's coat onto her own sleeve. The boat has a place on both sides of the page now."},
    {id:"bindersthumb",title:"The Binder’s Thumb",lines:[[2,3,"Place @wax beside @thread and @ink ."],[2,1,"Use _ then _ then _ ."]],answer:"ink thread wax",
     story:"Write the correction while the leaf lies flat. Sew it before closing the cover. Seal the knot last. The binder draws the wax toward her thumb to warm it, the same small gesture the first reader left as a print.",
     task:gesture("pull","wax"),hint:"INK writes, THREAD sews, WAX seals. Draw WAX toward you once with X.",success:"The knot holds, but a black stain still strains against it. Four loose letters are all that stand between these pages and the little room where the cup was waiting."}
  ]}
];

const REGISTER_ROOMS = Object.fromEntries(REGISTER_CHAPTERS.flatMap((chapter,index)=>
  chapter.rooms.map(room=>[room.id,{...room,chapter:index+1}])));

function registerBoard(room) {
  const words=[],pads=[],fixed=[];
  for (const [start,row,line] of room.lines) {
    line.split(" ").forEach((token,i)=>{
      const col=start+i;
      if (token==="_") pads.push([col,row]);
      else if (token.startsWith("@")) words.push([token.slice(1),col,row]);
      else fixed.push([token,col,row]);
    });
  }
  return {title:room.title,intro:room.story,success:room.success,words,pads,fixed,start:room.start||[1,2],correct:room.answer,
    timedHints:[room.hint,registerSolutionHint(room)]};
}

function registerSolutionHint(room) {
  const t=room.task;
  if(t.kind==="choice") return "Choose either blank, then press F at the seal on the right to witness that reading.";
  const order="Place "+room.answer.toUpperCase().split(" ").join(" · ")+" in the blanks, from left to right.";
  if(t.kind==="testimony") return order+" At the record, answer “"+t.answers[0]+"”.";
  if(t.kind==="split") return "Set SHOAL in the blank and press F beside it. Push the loose letters into H · A · L · O.";
  if(t.kind==="cut"||t.kind==="fire") return "Place "+t.from.toUpperCase()+" in the blank for "+t.to.toUpperCase()+", then press F beside it. "+order;
  if(t.kind==="chainPull") return "Push a touching pair and draw "+t.word.toUpperCase()+" once with X. "+order;
  if(t.kind==="chain") return "Push two touching words together at least once. "+order;
  return "Hold X and move away from "+t.word.toUpperCase()+" to draw it after you at least once. "+order;
}

const REGISTER_EPILOGUES = {
  shelter:{title:"The Night Kitchen",intro:"Hold X and draw TABLE down, away from the door.",correct:"table",start:[5,2],words:[["table",5,1]],pads:[[5,3]],
    fixed:[["The",4,1],["blocks",6,1],["entry.",7,1],["Set",3,3],["the",4,3],["for",6,3],["six.",7,3]],success:"Six wet coats hang by the stove. Nell's aunt sets out the chipped cup. The last guest comes in under her own name."},
  relay:{title:"The Upriver Station",intro:"Push CALL up into the upriver line.",correct:"call",start:[6,4],words:[["call",6,3]],pads:[[6,1]],
    fixed:[["We",4,3],["can",5,3],["home.",7,3],["Upriver,",4,1],["we",5,1],["back.",7,1]],success:"From upstream comes an answer in Nell's tapping hand. The next boat hears the bell from both banks."},
  witness:{title:"The Listening Room",intro:"Push HEARD down to complete the account. The next line belongs to the speaker.",correct:"heard",start:[4,0],words:[["heard",4,1]],pads:[[4,3]],
    fixed:[["Kit",3,1],["everything.",5,1],["We",3,3],["you.",5,3]],success:"The woman tells them about the second boat. Kit puts a period after her last word. Below it there is still a clean line for her name."}
};

// A newly legible back of a leaf is a second layout in the same room. Its own position is saved.
const REGISTER_REVERSES = {
  lockedaddress: {
    title:"The Brass Plate",lines:[[2,3,"Pack @brass , @wood and @nails ."],[2,1,"Fit _ to _ with _ ."]],answer:"brass wood nails",task:gesture("pull","brass"),
    story:"Number four's plate lies face down in the mud. The woman fetched the little tin of nails herself. Pull the brass clear of the boards, then fix it to the timber with what she brought.",
    hint:"BRASS is the piece you must draw free. WOOD receives it, and NAILS hold it there.",success:"The clerk crosses out VACANT. Above the handle, four old holes carry the same number again."},
  trackbook:{
    title:"Under the Tracing",lines:[[1,3,"Mark @adult then @child beside @bank ."],[1,1,"The _ leads the _ past _ ."]],answer:"adult child bank",task:gesture("pull","child"),
    story:"On the back, the child's heels stop halfway across a runnel. A broad bootprint is deep on one side. Someone leaned backwards and drew a smaller person up. Rebuild the crossing and give the child that pull.",
    hint:"Start with ADULT. Draw CHILD once with X and put BANK last.",success:"The far print shows two people on dry ground. The tracker blots the tracing with a corner of his sleeve."},
  nightwatch:{
    title:"The Three Strikes",lines:[[1,1,"List @cart , @pin and @lamp ."],[2,3,"From _ to _ to _ ."]],answer:"lamp cart pin",task:testimony("What cast the shortest shadow at noon?","pin|the pin|tower pin"),
    story:"On the back of the watch bill a child drew each change. One picture glows, one has wheels, and one casts a short thin shadow where the floor meets the tower pin. Read the pictures from dusk to noon.",
    hint:"The LAMP came on first. The CART rolled in next. The tower PIN was last.",success:"Three watchkeepers can now find their own shifts. The third draws a tiny upright line where the shadow shortened."},
  carboncopy:{
    title:"The Pencil Groove",lines:[[2,1,"The @pencil @marks the @paper ."],[2,3,"The _ _ the _ ."]],answer:"paper marks pencil",task:gesture("chain","pencil"),
    story:"Nell folds the wet paper round the broken pencil. Brown ink stains the wood where the pencil used to stain the paper. Try the sentence the other way round. Move two of its words together as the paper folds.",
    hint:"Push a touching pair. This time PAPER does the marking and PENCIL takes the stain.",success:"One side of the stub is brown. Kit will be able to match it to the original list."},
  solarium:{
    title:"The Drying Rack",lines:[[1,3,"Stack @glass , @page and @cloth ."],[2,1,"Lay _ over _ over _ ."]],answer:"glass page cloth",task:gesture("pull","cloth"),
    story:"You have seen the outline. Now lift the rack without smearing it. The felt cloth takes water from underneath. A clear pane keeps the sheet flat and lets the light through. Draw the cloth out by one dry corner.",
    hint:"Read the stack from the top. GLASS covers PAGE, which rests on CLOTH.",success:"On the dry cloth the second boat leaves a mirror image. Even the nail in its stern has come through."},
  foldedsky:{
    title:"A View from Below",lines:[[1,1,"The @wing @hides the @sun ."],[2,3,"The _ _ the _ ."]],answer:"sun hides wing",task:gesture("chain","wing"),
    story:"A little drawing on the reverse is all white except for a thin black edge. From the boat, the bright sun swallowed the outline of the dragon's wing. Move the touching words in one stroke, then print what the rower saw.",
    hint:"Push two words together. SUN is the subject and WING disappears.",success:"Nell titles one side “From the bank” and the other “From the boat.” Both drawings go into the register."},
  ferryseats:{
    title:"The Blanket Hem",lines:[[1,3,"Wrap @child , @cook and @scribe ."],[1,1,"From _ past _ to _ ."]],answer:"child cook scribe",task:gesture("pull","child"),
    story:"The child caught the trailing corner in the water. The cook wrung it out over her knee and passed it forward. A splash on the fare book marks where it stopped. Trace the wet corner in the opposite direction from the seating list.",
    hint:"Draw CHILD once. Trace the blanket from the stern through the middle to the bow.",success:"Under the fare book the scribe finds an old pencil rubbing of the seats. It matches Nell's account."},
  secondboat:{
    title:"After the Bell",lines:[[1,1,"We heard @oars , @bell and @cry ."],[1,3,"First came _ then _ then _ ."]],answer:"bell cry oars",task:testimony("Which sound came from the baby?","cry|a cry|the cry"),
    story:"The ferryman closes his eyes and gives you just the sounds. Bronze from up the hill. A child from the blanket. Then two blades knocking the outside of a hull. His boat had already gone when he heard the third.",
    hint:"Set the sounds in order from the tower to the water.",success:"In the space after OARS he puts his own small mark. “I heard her,” he tells Nell."},
  childverse:{
    title:"The Answering Line",lines:[[1,3,"The @wall @sings the @child @home ."],[1,1,"The _ _ the _ _ ."]],answer:"child sings wall home",task:gesture("chain","child"),
    story:"The first reader once sang these children to sleep. On the stone below, a child answered with the very same words. The answer gives the wall someone to sing it home. Push a pair in a single breath before you finish the verse.",
    hint:"CHILD sings to the WALL this time. Keep HOME at the end and push a pair together.",success:"From beyond the shelf comes a tuneless little hum. The last note holds until Nell takes a breath."},
  listeningseat:{
    title:"The Thumbprint",lines:[[2,1,"They @stamp @names before @asking ."],[2,3,"Try _ before you _ _ ."]],answer:"asking stamp names",task:gesture("pull","asking"),
    story:"The stool leaves a print when you lift it. Beneath it the carved instruction has worn smooth under a thumb. There used to be time to ask permission before a stamp came down. Draw the question back into the sentence.",
    hint:"Draw ASKING. Its blank comes before both the action and what receives it.",success:"The print on the stool and the one on the shelf point the same way. Somebody returned here to ask more than once."},
  needleferry:{
    title:"The Return Crossing",lines:[[1,3,"The @thread @draws the @needle @back ."],[1,1,"The _ _ the _ _ ."]],answer:"needle draws thread back",task:gesture("chainPull","needle"),
    story:"The boy on the far side needs the needle for the return trip. The thread hauled it here. On the way back the needle takes the thread through a fresh hole. Move a touching pair and draw the needle free at least once.",
    hint:"NEEDLE now does the drawing. Put BACK last, push a pair, and draw NEEDLE with X.",success:"A new stitch runs straight across the gorge. The next person can cross without waiting for the ferry."},
  splice:{
    title:"The Load Test",lines:[[1,1,"We @lift , @lash , @lower and @test ."],[1,3,"First _ then _ then _ then _ ."]],answer:"lift lash test lower",task:testimony("Which step comes immediately before lowering the load?","test|testing"),
    story:"Kit reads the rigger's directions. Lift the sack to the knot. Lash it there. Test the splice while it is still within reach. Only a sound splice may go over the edge. Four words carry the load together.",
    hint:"LIFT the sack, LASH it, TEST the splice, then LOWER it.",success:"The sack comes back dry. The boy goes next, holding the letter against his ribs."},
  coatpocket:{
    title:"The Journey Home",lines:[[1,1,"Leave @hill , @lane and @quay ."],[2,3,"Pass _ before _ before _ ."]],answer:"hill lane quay",task:gesture("pull","quay"),
    story:"In the corner of the envelope Kit finds directions for going home. His mother was careful about the dark. Go downhill from the library, keep to the baker's lane and draw up at the quay. Carry the last word back by hand.",
    hint:"Take the outward journey backwards. Draw QUAY to finish the return address.",success:"The boy refolds the envelope with the return address on top. It can find him now."},
  duplicateshelf:{
    title:"The Carbon Sandwich",lines:[[1,3,"Stack @sheet , @list , @copy and @slip ."],[1,1,"Lay _ over _ over _ over _ ."]],answer:"list slip sheet copy",task:testimony("Which layer received the transferred ink at the bottom?","copy|the copy"),
    story:"The clerk remembers the pile. The list was face up. Its ferry slip was stuck directly underneath. A single thin transfer sheet separated the slip from the new copy. Build the stack from top to bottom.",
    hint:"LIST touches SLIP. The transfer SHEET lies just above COPY.",success:"The clerk lifts the layers apart. On the bottom copy, where he once saw empty space, the first faint strokes show through."},
  erratadesk:{
    title:"The First Reader's Rule",lines:[[1,1,"They @print @names and @ask @later ."],[1,3,"We _ _ and _ _ ."]],answer:"ask later print names",task:gesture("chain","names"),
    story:"The first reader never took silence for consent. When the person needed more time, she waited to ask again. She printed names only after an answer. Slide two touching words together and give the library her rule for another visit.",
    hint:"Set ASK LATER together first. Put PRINT NAMES after AND. Push one pair as a unit.",success:"Kit tests the two stamps on scrap paper. The permission mark comes out small and very clear."},
  unstitched:{
    title:"The Seam Allowance",lines:[[1,3,"The @needle @takes the @thread @through ."],[1,1,"The _ _ the _ _ ."]],answer:"thread takes needle through",task:gesture("chainPull","thread"),
    story:"Nell's stitch stops with the eye caught halfway. The loop on the far side can pull the needle the rest of the way through. Move the eye and its follower together and draw THREAD to tighten the loop.",
    hint:"THREAD now takes NEEDLE through. Push a touching pair and draw THREAD with X.",success:"The eye slips through the page. Nell flattens the seam with the side of her cup."},
  reverseside:{
    title:"Lights Astern",lines:[[1,3,"Mark @lamp , @moon , @bell and @sun ."],[1,1,"Read _ then _ then _ then _ ."]],answer:"bell lamp moon sun",task:testimony("Which light did someone carry by hand?","lamp|the lamp"),
    story:"From the boat, the keeper's bell began the count. The cook raised a hand lamp as they cast off. The moon cleared the clouds over the cave. In the morning the sun found them dry. Fit the four sightings into a single crossing.",
    hint:"BELL and LAMP belong to the departure. MOON and SUN belong to the shelter.",success:"Under the last sighting Nell makes out her mother’s crooked W. “We are six. Gone back for the oars.” Her mother had reached the high shelf with every passenger aboard. Nell puts the brass button in her pocket."},
  bindersthumb:{
    title:"The Last Erratum",lines:[[1,1,"The @book @keeps the @people @safe ."],[1,3,"The _ _ the _ _ ."]],answer:"people keep book safe",task:editWord("keeps","keep"),
    story:"The binder has one correction left. So far everyone has trusted the book to keep people safe. Tonight the people have carried, dried, sewn and read the book. Give them the verb. Its old ending is one letter too long.",
    hint:"Put PEOPLE first. Set KEEPS beneath it in the verb's blank, cut the final S, and finish BOOK SAFE.",success:"“The people keep the book safe.” The clerk writes SIX ARRIVALS in his own hand and leaves each name to its owner. Nell reads the correction aloud. The binder takes her thumb off the seam. It holds."}
};
for(const [id,leaf] of Object.entries(REGISTER_REVERSES)) {
  Object.assign(leaf,{id,chapter:REGISTER_ROOMS[id].chapter,reverseSide:true});
}
