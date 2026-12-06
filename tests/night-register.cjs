// Run with Playwright installed and a local game server. The solver drives the game's grid controls.
const assert = require("node:assert/strict");
const { chromium } = require(process.env.PLAYWRIGHT_PATH || "playwright");
const url = process.argv[2] || "http://127.0.0.1:8765/";
async function playRoom({id,option,reverse,classic=false}) {
  const room=reverse?REGISTER_REVERSES[id]:REGISTER_ROOMS[id], task=room?.task||{};
  game.reset(); Object.assign(G.flags,{woodSword:id!=="home",hasSwitch:id!=="home",cinderBurned:!classic});
  if(reverse)G.flags.register[id]={onReverse:true};
  game.setScene(id); game.hideDialog();
  const dirs=[[0,-1],[1,0],[0,1],[-1,0]];
  const pack=(c,r)=>r*12+c, coord=o=>pack(o.cell.c,o.cell.r);
  const loc=()=>pack(G.pc.c,G.pc.r);
  function next(p,k) {
    const x=p%12+dirs[k][0],y=Math.floor(p/12)+dirs[k][1];
    return x<0||x>11||y<0||y>4?-1:pack(x,y);
  }
  function reachable(p,boxes,walls) {
    const walk=[p],paths=new Map([[p,[]]]);
    for(const cell of walk) for(let k=0;k<4;k++) {
      const dest=next(cell,k);
      if(dest<0||walls.has(dest)||boxes.includes(dest)||paths.has(dest)) continue;
      walk.push(dest);paths.set(dest,[...paths.get(cell),k]);
    }
    return paths;
  }
  const walls=()=>new Set(objects.filter(o=>o.gridWall || (o.gridHazard&&!G.flags.wolfGone) || (o.gridHole&&!G.flags.holeBig)).map(coord));
  const boxes=()=>objects.filter(o=>o.movable);
  const dist=(p,q)=>Math.abs(p%12-q%12)+Math.abs(Math.floor(p/12)-Math.floor(q/12));
  let steps=0;
  function follow(path) {
    for(const k of path) {
      if(G.ui==="dialog") game.hideDialog();
      const p=loc();gridStep(...dirs[k%4],k>=4);
      if(loc()===p) throw Error(id+" move blocked: "+k+" from "+p+" "+G.ui);
      steps++;
    }
    if(G.ui==="dialog") game.hideDialog();
  }
  const ports=(cell)=>dirs.map((_,k)=>next(cell,k)).filter(p=>p>=0);
  function visit(cells) {
    const paths=reachable(loc(),boxes().map(coord),walls());
    const route=cells.map(p=>paths.get(p)).filter(Boolean).sort((a,b)=>a.length-b.length)[0];
    if(!route)throw Error(id+" cannot reach "+cells);
    follow(route);
  }
  function arrange(words,ends,required=0,contact=[]) {
    const pieces=boxes(),wall=walls(),initial=pieces.map(coord),goals=pieces.map(o=>ends[words.indexOf(o.word.toLowerCase())]);
    if(goals.some(g=>g===undefined)) throw Error(id+" invalid target mapping "+words);
    const pullIndex=pieces.findIndex(o=>o.word===task.word), nodes=[],bins=new Map(),seen=new Set();
    function add(p,b,flags,parent,segment,depth) {
      const score=depth+6*b.reduce((sum,w,j)=>sum+dist(w,goals[j]),0)+((required&~flags)?12:0);
      if(!bins.has(score))bins.set(score,[]);
      bins.get(score).push(nodes.length);nodes.push({p,b,flags,parent,segment,depth});
    }
    add(loc(),initial,0,-1,[],0);
    for(let i=0;bins.size && i<160000;i++) {
      const score=Math.min(...bins.keys()),bin=bins.get(score),index=bin.pop();if(!bin.length)bins.delete(score);
      const {p,b,flags,depth}=nodes[index],paths=reachable(p,b,wall);
      const key=b.join(",")+"/"+Math.min(...paths.keys())+"/"+flags;
      if(seen.has(key))continue;seen.add(key);
      if(b.every((w,j)=>w===goals[j])&&(flags&required)===required&&(!contact.length||contact.some(pos=>paths.has(pos)))) {
        const path=[];for(let j=index;nodes[j].parent!==-1;j=nodes[j].parent)path.unshift(...nodes[j].segment);
        follow(path);return;
      }
      for(const [j,pos] of b.entries()) for(let k=0;k<4;k++) {
        const behind=next(pos,(k+2)%4),front=next(pos,k);
        if(paths.has(behind)) {
          let tip=pos;const chain=[];while(b.includes(tip)){chain.push(b.indexOf(tip));tip=next(tip,k);}
          if(tip>=0&&!wall.has(tip)){
            const moved=b.slice();for(const item of chain)moved[item]=next(b[item],k);
            add(pos,moved,flags|(chain.length>1?(required&1):0),index,[...paths.get(behind),k],depth+1);
          }
        }
        if(!paths.has(front))continue;
        const dest=next(front,k);if(dest<0||b.includes(dest)||wall.has(dest))continue;
        const moved=b.slice();moved[j]=front;
        add(dest,moved,flags|(j===pullIndex?(required&2):0),index,[...paths.get(front),k+4],depth+1);
      }
    }
    throw Error(id+" cannot arrange "+words+"; states "+seen.size);
  }
  const pads=()=>SLOTS.map(s=>pack(...slotCell(s)));
  if(classic){
    const board=PUSH_SCENES[id],target=pads();
    if(id==="lastpage"){gridStep(0,1,false);if(!G.flags.won)throw Error("HOME failed");return 1;}
    if(id==="home"){
      visit([pack(4,2)]);follow([0,6,6,6]);
      if(!G.flags.homeChestPlaced||!G.flags.homePullTutorialDone)throw Error("home push and pull");
      return steps;
    }
    if(id==="village"){
      const hole=pack(7,2);arrange(["key"],[pack(6,2)],0,ports(hole));
      visit(ports(hole));trySwitchCase();if(!G.flags.holeBig)throw Error("small o resisted case change");game.hideDialog();
    }
    let words=board.correct?.split(" "),ends=target;
    if(id==="forest"){
      const choice=option?"slay":"spare",other=option?"spare":"slay";
      words=[choice,other];ends=[target[0],coord(boxes().find(o=>o.word===other))];
    }else if(board.destinations)ends=[target[option]];
    else if(id==="cave"&&option)words=["sings","cave","the"];
    arrange(words,ends);
    if(!words.every((word,i)=>boxes().some(o=>coord(o)===ends[i]&&o.word.toLowerCase()===word)))throw Error(id+" incomplete arrangement");
    if(id==="blot"){
      visit(ports(target[0]));trySwitchCase();tryInteract();game.hideDialog();
      if(!G.flags.blotSplit)throw Error("BLOT did not split");arrange([..."bolt"],pads());
      if(!G.flags.blotOpen)throw Error("BOLT incomplete");
    }
    return steps;
  }
  if(canLeaveScene())throw Error(id+" initially open");
  const desk=pack(10,2),exit=pack(11,2);
  const needsDesk=["choice","testimony"].includes(task.kind);
  const needsCut=["split","cut","fire"].includes(task.kind);
  const ends=task.kind==="choice"?[pads()[option]]:pads();
  const goalWords=room.answer.split(" ");
  const words=needsCut?goalWords.map(w=>w===task.to?task.from:w):goalWords;
  const contact=needsCut?ports(ends[goalWords.indexOf(task.to)]):needsDesk?[desk,...ports(desk)]:[exit];
  arrange(words,ends,task.kind==="chainPull"?3:task.kind==="chain"?1:task.kind==="pull"?2:0,contact);
  if(needsCut){
    visit(contact);G.flags.woodSword=false;tryInteract();if(T.swordSlash)throw Error("cut without sword");G.flags.woodSword=true;
    tryInteract();if(G.ui!=="slash")throw Error(id+" cannot cut");await new Promise(r=>setTimeout(r,470));
    if(G.ui==="dialog")game.hideDialog();
    if(task.kind==="split")arrange([...room.answer],pads(),0,[exit]);
  }
  if(needsDesk){
    visit(contact);tryInteract();
    if(task.kind==="testimony"){
      if(G.ui!=="record")throw Error(id+" no testimony prompt");
      const input=document.querySelector("#answer");
      for(const answer of ["incorrect",task.answers[0]]){input.value=answer;input.dispatchEvent(new KeyboardEvent("keydown",{key:"Enter",bubbles:true}));}
    }else if(G.flags.readings[id]!==task.options[option][0])throw Error(id+" wrong seal");
  }
  if(G.ui==="dialog")game.hideDialog();
  if(!canLeaveScene())throw Error(id+" stayed closed "+JSON.stringify(registerState()));
  visit([exit]);gridStep(1,0,false);
  if(!reverse && REGISTER_REVERSES[id] && !currentRegisterRoom()?.reverseSide)throw Error(id+" skipped reverse");
  if(G.scene!==(!reverse && REGISTER_REVERSES[id]?id:REGISTER_NEXT[id]))throw Error(id+" led to "+G.scene);
  return steps;
}
function checkEndings(){
  const counts={},samples={};
  for(let mask=0;mask<2048;mask++){
    const bit=n=>(mask>>n)&1;
    const r={tower:["keeper","town"][bit(1)],shore:["warning","channel"][bit(2)],library:["family","shelf"][bit(4)]};
    const flags={mercyChosen:true,mercy:!!bit(0),caveOpen:true,absurd:!!bit(3),readings:r};
    const choices=Object.values(REGISTER_ROOMS).filter(room=>room.task.kind==="choice");
    choices.forEach((room,index)=>{r[room.id]=room.task.options[bit(index+5)][0];});
    const votes=[bit(0)?"mend":"erase",bit(1)?"rewrite":"mend",bit(2)?"rewrite":"erase",bit(3)?"rewrite":"mend",bit(4)?"mend":"erase"];
    const tally=id=>votes.filter(m=>m===id).length;
    let wanted=votes.reduce((winner,vote)=>tally(vote)>tally(winner)?vote:winner);
    if(wanted==="mend"&&bit(5)&&bit(8))wanted="shelter";
    if(wanted==="rewrite"&&bit(6)&&bit(9))wanted="relay";
    if(wanted==="erase"&&bit(7)&&bit(10))wanted="witness";
    const result=resolveEnding(flags);
    if(result!==wanted || journeyMarks(flags).length!==11)throw Error("wrong reading for "+mask);
    counts[result]=(counts[result]||0)+1;samples[result]=flags;
  }
  const gestures={mend:[1,false],rewrite:[-1,false],erase:[1,true],shelter:[1,true],relay:[-1,false],witness:[1,false]};
  for(const [ending,flags] of Object.entries(samples)){
    game.reset();Object.assign(G.flags,flags);setScene("margin");
    if(G.flags.ending!==ending)throw Error("unbound margin "+ending);
    setScene("unstitched");setScene("lastpage");
    if(G.flags.ending!==ending||G.flags.won)throw Error("early win");
    gridStep(0,1,false);
    if(G.scene!==ending||!G.flags.won||document.querySelectorAll("#endingMemories li").length!==11)throw Error("incorrect HOME result "+ending);
    const [dy,pull]=gestures[ending];gridStep(0,dy,pull);
    const mid=makeSnapshot();applySnapshot(mid);gridStep(0,dy,pull);
    if(!blockAt(0)||G.hint!==PUSH_SCENES[ending].success)throw Error("unplayable epilogue "+ending);
    restartGridScene();if(blockAt(0))throw Error("epilogue reset "+ending);
  }
  return counts;
}
async function checkSaves(page){
  await page.evaluate(()=>{
    localStorage.clear();game.reset();setScene("breadline");
    document.querySelector("#title").style.display="none";
    T.sceneElapsed=61000;T.hintLevel=2;
    for(const k of [[1,0],[0,-1],[0,-1],[1,0],[1,0],[0,1]])gridStep(...k,false);
    render();
  });
  assert.match(await page.locator("#objective").innerText(),/Hint 2/);
  const current=()=>page.evaluate(()=>[G.scene,G.pc,objects.filter(o=>o.movable).map(o=>[o.word,o.cell]),T.hintLevel]);
  const before=await current();
  await page.keyboard.press("Control+s");
  assert.equal(await page.locator("#saveSlots button").count(),4);await page.locator("#saveSlots button").first().click();
  async function reload(){await page.reload();await page.locator("#btnContinue").click();await page.locator("#saveSlots button").first().click();}
  await reload();assert.deepEqual(await current(),before);
  await page.evaluate(()=>{
    const saved=makeSnapshot();setScene("forest");die("test");game.hideDialog();
    if(JSON.stringify(makeSnapshot().gridBoxes)!==JSON.stringify(saved.gridBoxes) || G.deaths!==saved.deaths+1)throw Error("recovery misplaced word");
    G.flags.register.sounding={edited:true,split:true};setScene("sounding");
    for(const k of [[0,-1],[0,-1],[1,0],[1,0],[0,1]])gridStep(...k,false);
  });
  const split=await current();await page.keyboard.press("Control+s");await reload();assert.deepEqual(await current(),split);
  await page.evaluate(()=>{
    G.flags.register.bindersthumb={onReverse:true,reverseState:{pull:true}};setScene("bindersthumb");gridStep(1,0,false);
  });
  const reverse=await current();await page.keyboard.press("Control+s");await reload();assert.deepEqual(await current(),reverse);
  assert.equal(await page.evaluate(()=>currentRegisterRoom().title),"The Last Erratum");
  await page.keyboard.press("r");assert.equal(await page.evaluate(()=>currentRegisterRoom().title),"The Last Erratum");
  await page.evaluate(()=>{
    game.reset();activeSaveSlot=null;setScene("breadline");
    const pieces=objects.filter(o=>o.movable);pieces.forEach((word,i)=>setBlockCell(word,...SLOTS[i].cell));
    placePlayerCell(9,2);tryInteract();
  });
  await page.locator("#answer").fill("six");await page.keyboard.press("Control+s");
  await page.locator("#saveSlots button").nth(1).click();
  assert.equal(await page.evaluate(()=>G.ui),"record");await page.keyboard.press("Enter");
  assert.equal(await page.evaluate(()=>canLeaveScene()),true);
}

async function verify() {
  const browser=await chromium.launch();
  try {
    const page=await browser.newPage();const errors=[];
    page.on("pageerror",e=>errors.push(e.message));await page.goto(url);await page.waitForFunction(()=>window.game && document.querySelector("#title").style.display==="flex");
    const rooms=await page.evaluate(()=>Object.values(REGISTER_ROOMS).flatMap(r=>Array.from({length:r.task.kind==="choice"?2:1},(_,option)=>({id:r.id,option}))).concat(Object.keys(REGISTER_REVERSES).map(id=>({id,option:0,reverse:true}))));
    const anchors=await page.evaluate(()=>Object.keys(PUSH_SCENES).filter(id=>!REGISTER_ROOMS[id]&&!ENDINGS[id]).flatMap(id=>
      Array.from({length:(PUSH_SCENES[id].destinations||["forest","cave"].includes(id))?2:1},(_,option)=>({id,option,classic:true}))));
    rooms.push(...anchors);
    let total=0;const failed=[];
    for(const args of rooms){
      try{const steps=await page.evaluate(playRoom,args);console.log(args.id,args.reverse?"reverse":args.option,steps);total+=steps;}
      catch(e){failed.push(args.id+": "+e.message.split("\n")[0]);console.error(failed.at(-1));}
    }
    console.log(rooms.length+" room routes, "+total+" legal steps");
    assert.deepEqual(failed,[]);
    const counts=await page.evaluate(checkEndings);
    assert.deepEqual(counts,{mend:768,shelter:256,rewrite:288,relay:96,erase:480,witness:160});
    await checkSaves(page);assert.deepEqual(errors,[]);
    console.log("2,048 branching histories, six epilogue gestures, hints and save round trips passed.");
  }finally{await browser.close();}
}
verify().catch(e=>{console.error(e);process.exitCode=1;});
