"use strict";
const REGISTER_NEXT = {};
const REGISTER_MARKS = {};
for (const [i, chapter] of REGISTER_CHAPTERS.entries()) {
  const entrance = ["cinder","village","forest","tower","dragon","shore","cave","bridge","margin"][i];
  const sequence = [entrance,...chapter.rooms.map(r=>r.id),chapter.anchor];
  for(let n=0;n<sequence.length-1;n++) REGISTER_NEXT[sequence[n]]=sequence[n+1];
  for(const room of chapter.rooms) if(room.task.kind==="choice")
    for(const [id,memory] of room.task.options) REGISTER_MARKS[id]={memory};
}

function currentRegisterRoom(id=G.scene) {
  return G.flags.register?.[id]?.onReverse ? REGISTER_REVERSES[id] : REGISTER_ROOMS[id];
}
function registerState() {
  const entry=G.flags.register[G.scene] ??= {};
  return entry.onReverse ? (entry.reverseState ??= {}) : entry;
}
function activeRegisterBoard(room) {
  const base=room.reverseSide?room.board:PUSH_SCENES[room.id], state=registerState();
  if(state.split) return {...base,words:[["H",3,1],["O",4,1],["A",5,1],["L",6,1]],pads:[[3,3],[4,3],[5,3],[6,3]],
    fixed:[["Lift",1,1],["these",2,1],["letters.",7,1],["Spell",1,3],["the",2,3],["around",7,3],["the",8,3],["lamp.",9,3]]};
  if(!state.edited) return base;
  return {...base,words:base.words.map(([w,c,r])=>[w===room.task.from?room.task.to:w,c,r])};
}
function registerChoice(room) {
  const index=SLOTS.findIndex((_,i)=>blockAt(i)?.word.toLowerCase()===room.answer);
  return room.task.options[index]?.[0];
}
function registerAligned(room) {
  if(room.task.kind==="choice") return Boolean(registerChoice(room));
  return SLOTS.map((_,i)=>blockAt(i)?.word||"_").join(registerState().split?"":" ").toLowerCase()===room.answer;
}
function canLeaveRegister(room) {
  const state=registerState(), kind=room.task.kind;
  if(!registerAligned(room)) return false;
  if(kind==="choice") return G.flags.readings[room.id]===registerChoice(room);
  if(kind==="testimony") return Boolean(state.answered);
  if(kind==="chainPull") return state.chain&&state.pull;
  if(kind==="chain"||kind==="pull") return Boolean(state[kind]);
  return Boolean(state.edited);
}
function registerHint(room) {
  const kind=room.task.kind;
  if(canLeaveRegister(room)&&!room.reverseSide&&REGISTER_REVERSES[room.id]) return "Walk through the east passage to turn the leaf over.";
  if(canLeaveRegister(room)) return "The passage at the east edge is open.";
  if(kind==="choice") return registerAligned(room)?"The word is in place. Press F beside SEAL to record it. You can change your reading until you leave.":"Move "+room.answer.toUpperCase()+" into the sentence you want to keep. Press F at SEAL when it reads as you intend.";
  if(kind==="testimony") return registerAligned(room)?"Take your reading to RECORD on the right. Stand beside it and press F.":"Read the account to work out the missing words. Set them in the blanks, then press F beside RECORD.";
  if(kind==="split"&&registerState().split) return "Arrange the loose H, O, A and L to name the ring around the lamp.";
  if(kind==="cut"||kind==="fire"||kind==="split") return "Guide "+room.task.from.toUpperCase()+" to its blank, then press F beside it. Complete the other blanks too.";
  if(kind==="chainPull") return "Move the touching words together. Also draw "+room.task.word.toUpperCase()+" once with X before you leave.";
  if(kind==="chain") return "Push two touching words in one movement, then fit the loose words into the waiting line.";
  return "Hold X and draw "+room.task.word.toUpperCase()+" at least once as you restore the sentence.";
}
function checkRegister(room) {
  const state=registerState();
  if(room.task.kind==="choice" && G.flags.readings[room.id]!==registerChoice(room)) delete G.flags.readings[room.id];
  G.hint=registerHint(room);
  if(canLeaveRegister(room) && !state.told) {
    state.told=true;
    flash();
    logLine(room.success,"save");
    showDialog(room.success);
    persistSave(PLACE[G.scene]);
  }
}
function registerMove(room,chain,back) {
  const state=registerState();
  if(chain.length>1) state.chain=true;
  if(back && back.word.toLowerCase()===room.task.word) state.pull=true;
}
function interactRegister(room) {
  const kind=room.task.kind,state=registerState();
  if(kind==="testimony"||kind==="choice") {
    if(Math.abs(G.pc.c-10)+Math.abs(G.pc.r-2)>1) { G.hint=registerHint(room);return; }
    if(!registerAligned(room)) { G.hint="The sentence still has to be put in order before it can be entered.";return; }
    if(kind==="choice") {
      const mark=registerChoice(room);
      if(G.flags.readings[room.id]!==mark) {
        G.flags.readings[room.id]=mark;
        state.told=true;logLine(room.success,"save");
        showDialog(REGISTER_MARKS[mark].memory+"\n\n"+room.success);flash();persistSave(PLACE[G.scene]);
      }
      G.hint=registerHint(room);return;
    }
    if(!state.answered) {
      const input=document.getElementById("answer");G.ui="record";
      document.getElementById("riddlePrompt").textContent=room.task.prompt;
      document.getElementById("input").style.display="flex";input.value="";input.focus();
    }
    return;
  }
  if(!["cut","fire","split"].includes(kind)||state.edited) return;
  const index=kind==="split"?0:room.answer.split(" ").indexOf(room.task.to);
  const word=blockAt(index);
  if(!word||word.word.toLowerCase()!==room.task.from||Math.abs(G.pc.c-word.cell.c)+Math.abs(G.pc.r-word.cell.r)!==1) {
    G.hint="Put "+room.task.from.toUpperCase()+" in its destination and stand beside it.";return;
  }
  if(!G.flags.woodSword) { G.hint="Only the wooden sword can make this cut.";return; }
  if(kind==="fire"&&!G.flags.cinderBurned&&!INV.items.some(it=>it.kind==="fire")) { G.hint="The edge needs a coal from the crafted FIRE.";return; }
  const removeAt=[...word.word.toLowerCase()].findIndex((ch,i)=>ch!==room.task.to[i]);
  beginSwordSlash(word,Math.max(0,removeAt),word.word[Math.max(0,removeAt)],"register");
  if(kind==="fire") T.fireBurn=T.swordSlash;
}
function finishRegisterEdit(word) {
  const room=currentRegisterRoom(),state=registerState();
  state.edited=true;
  if(room.task.kind==="split") {
    state.split=true;setScene(room.id);
    showDialog("S comes away. H, O, A and L fall onto the chart. What rings a lamp in fog?");
  } else {
    word.word=room.task.to;setBlockCell(word,word.cell.c,word.cell.r);
    logLine(room.task.from.toUpperCase()+" becomes "+word.word.toUpperCase()+".","save");
  }
  T.fireBurn=null;checkRegister(room);persistSave(PLACE[G.scene]);render();
}
function answerRegister(e) {
  if(e.key!=="Enter"&&e.key!=="Escape") return;
  e.preventDefault();e.stopPropagation();
  const room=currentRegisterRoom(),input=document.getElementById("answer");
  if(e.key==="Enter"&&!room.task.answers.includes(input.value.trim().toLowerCase().replace(/[.!?]+$/,""))) {
    document.getElementById("riddlePrompt").textContent=room.task.prompt+" Read the account again, or press Esc to return to it.";
    input.select();return;
  }
  document.getElementById("input").style.display="none";G.ui="none";input.blur();
  if(e.key==="Enter") { registerState().answered=true;checkRegister(room); }
}
function turnRegisterLeaf() {
  if(!REGISTER_REVERSES[G.scene] || currentRegisterRoom().reverseSide) return false;
  G.flags.register[G.scene].onReverse=true;
  enterScene(G.scene);
  persistSave(PLACE[G.scene]); logLine(currentRegisterRoom().story);
  return true;
}
function enterRegisterPassage(next) {
  enterScene(next);persistSave(PLACE[next]);
  const room=currentRegisterRoom(next);
  if(room) logLine(room.story);
  else showDialog(PUSH_SCENES[next].intro);
}
function registerEcho(room) {
  const r=G.flags.readings;
  if(room.reverseSide)return "";
  if(room.id==="bellcord"&&G.flags.mercyChosen) return G.flags.mercy?"Nell leaves the tower door ajar. Far out among the trees the spared wolf calls once.":"The keeper can usually hear a wolf across the square. Tonight she hears her own key turn in the lock.";
  if(room.id==="solarium"&&r.tower) return r.tower==="town"?"A child from the new town watch has brought news upstairs. The dragon shifts the drying rack so she can see the page.":"The keeper unlocks the solarium herself. She asks Nell to put the drying rack back exactly where the rower drew it.";
  if(room.id==="breathingstone"&&r.shore) return r.shore==="channel"?"A boat follows the new channel below. Its wake sends a soft note up through the rock.":"Without the false arrow the ferryman steers by ear. He asks Nell how far a note can travel inside the hill.";
  if(room.id==="needleferry"&&G.flags.caveOpen) return G.flags.absurd?"Kit is whistling the tune Nell changed in the cave. The extra beat is just long enough to bring the ferry in.":"Across the gorge, Kit recognizes the old washing song before he can see who is singing.";
  if(room.id==="dryshed"&&r.sparebed) return r.sparebed==="hallBed"?"The quilt from the spare bed is already in the hall. Water drips on its corner.":"The aunt's brother is back home. He brings a tarpaulin from the room where his quilt stayed dry.";
  if(room.id==="publicwire"&&r.bellcord) return r.bellcord==="villageBell"?"The village bell rings while you handle the coil. Someone below is keeping watch.":"From the tower comes the keeper's careful solitary stroke.";
  if(room.id==="unnamedvoice"&&r.datestamp) return r.datestamp==="looseDate"?"The passenger unfolds a dated slip. She can establish the day without giving her name.":"The date is already beside a name in the ledger. The librarian sets a second, unsigned sheet on the desk.";
  return "";
}
