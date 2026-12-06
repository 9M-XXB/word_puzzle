"use strict";
const printMotion=window.matchMedia("(prefers-reduced-motion: reduce)");
const FOLIO_INKS=[
  ["The little room","#f6edda","#302b25","#5f5140","#9e382c","#bca98b","Ash settles on the sill."],
  ["The village","#f4ebd8","#332a23","#60513e","#983c2c","#bca483","The register calls a house empty."],
  ["The dark forest","#182822","#f1ead4","#bed0b8","#f0bb77","#668575","Two sets of prints go into the trees."],
  ["The dragon’s tower","#282633","#f3ead8","#c9c0d0","#efbb78","#8c7f97","The bell rang after the clerk shut his book."],
  ["The dragon’s page","#f6e9d9","#382822","#655045","#a43c30","#c6a18b","Hold the sheet up to the light."],
  ["Shore of erasure","#152125","#f4eddb","#c2d4d2","#f0b873","#67868a","A second boat went out after midnight."],
  ["The echo cave","#242731","#f1e9d6","#c6c7d5","#e6b984","#838797","Leave room for the answering voice."],
  ["The paper bridge","#f0e8d5","#342c24","#5c5143","#973e2c","#b8a587","The other bank is close enough to hear."],
  ["The glass library","#e6ece8","#203631","#465c55","#853d30","#a1b3a8","Ask the person whose name goes here."],
  ["The blot field","#2c2229","#f3e9d6","#d9c7ce","#f0bd81","#927b88","The back of the page holds a second account."],
  ["The last page","#f8f0db","#372b25","#625144","#983c2c","#bda785","There is one word left to bring home."]
].map(([chapter,paper,text,quiet,accent,rule,caption])=>({chapter,paper,text,quiet,accent,rule,caption}));
const FOLIO_NUMERALS=["0","I","II","III","IV","V","VI","VII","VIII","IX","X"];
const OPENING_CAPTIONS={home:"Six scratches run around the foot of a chipped cup.",yard:"The first piece of the sword is still a word.",smithy:"The old latch has forgotten how to open.",gate:"Three words stand between the hinges.",binding:"Two voices live in the same sentence.",cinder:"There is still a little warmth in this room."};
const EPILOGUE_INKS=Object.fromEntries(Object.entries({
  mend:["Sunlight","#f6efdb"],rewrite:["The margin","#efebf2"],erase:["Low tide","#e9f0ed"],
  shelter:["The kitchen","#f3e6cc"],relay:["Upriver","#e2eeea"],witness:["The listening room","#efe9df"]
}).map(([id,[label,paper]])=>[id,{...FOLIO_INKS[0],chapter:label,paper,quiet:"#675447",rule:"#b7a690"}]));
const TUTORIAL_INKS=Object.fromEntries(Object.entries({
  yard:"#ecf0dc",smithy:"#efe6db",gate:"#e6e9eb",binding:"#f3e9d6",cinder:"#f3e1cc"
}).map(([id,paper])=>[id,{...FOLIO_INKS[0],paper}]));
function currentInks() {
  if(!G.grid||G.scene==="custom")return null;
  return EPILOGUE_INKS[G.scene]||TUTORIAL_INKS[G.scene]||FOLIO_INKS[CHAPTER_NUMBER[G.scene]||0];
}
function printGrid(ink,exit=true) {
  const x=GX0,y=GY0,right=x+GCOLS*GCELL,bottom=y+GROWS*GCELL;
  ctx.lineWidth=.9;ctx.strokeStyle=ink.rule;ctx.globalAlpha=.61;ctx.beginPath();
  for(let c=0;c<=GCOLS;c++) for(let r=0;r<=GROWS;r++){
    const px=x+c*GCELL,py=y+r*GCELL;
    ctx.moveTo(px-2,py);ctx.lineTo(px+2,py);ctx.moveTo(px,py-2);ctx.lineTo(px,py+2);
  }
  ctx.stroke();ctx.globalAlpha=.43;ctx.lineWidth=.75;
  ctx.beginPath();ctx.moveTo(x,y+9);ctx.lineTo(x,y);ctx.lineTo(x+16,y);
  ctx.moveTo(right-16,y);ctx.lineTo(right,y);ctx.lineTo(right,y+9);
  ctx.moveTo(x,bottom-9);ctx.lineTo(x,bottom);ctx.lineTo(x+16,bottom);
  ctx.moveTo(right-16,bottom);ctx.lineTo(right,bottom);ctx.lineTo(right,bottom-9);ctx.stroke();
  if(!exit){ctx.globalAlpha=1;return;}
  ctx.globalAlpha=.9;ctx.strokeStyle=ink.accent;ctx.lineWidth=1.2;
  const cy=y+2.5*GCELL;line(right+5,cy,right+17,cy);line(right+17,cy,right+12,cy-4);line(right+17,cy,right+12,cy+4);
}
// These small engravings are built from the words for what the player sees.
function printEngraving(ch,t,ink) {
  ctx.save();ctx.translate(807,86);ctx.fillStyle=ink.quiet;ctx.strokeStyle=ink.rule;ctx.lineWidth=.95;
  ctx.textAlign="center";ctx.font="italic 10px Georgia,serif";
  const word=(s,x,y)=>ctx.fillText(s,x,y);
  if(!ch && G.scene==="yard"){
    for(let j=0;j<5;j++){word("wood",-46+j*18,19-3*(j%2));word("grain",-43+j*17,30);}
    for(let j=0;j<3;j++)word("leaf",12+j*10,-8-j*8+Math.sin(t*.5+j));
  }else if(!ch && G.scene==="smithy"){
    line(-52,14,39,14);line(37,15,24,29);line(24,29,-16,29);line(-16,29,-46,15);
    for(let j=0;j<4;j++)word("iron",-32+j*20,12);word("hammer",2,-9);line(12,-12,37,-31);
  }else if(!ch && G.scene==="gate"){
    for(let j=0;j<5;j++){word("hinge",-33,28-j*12);word("latch",34,28-j*12);}
    line(-45,-27,45,-27);word("lintel",0,-31);
  }else if(!ch && G.scene==="binding"){
    for(let j=0;j<6;j++){const x=-47+j*18;line(x-4,-10,x+5,18);word("sew",x,28);}
    line(-61,-13,60,-13);line(-61,21,60,21);
  }else if(!ch && G.scene==="cinder"){
    for(let j=0;j<5;j++){for(let h=0;h<2+Math.min(j,4-j);h++)word("fire",-38+j*19,24-h*11-2*Math.sin(t+j));}
    line(-53,29,56,29);
  }else if(ch===5){
    ctx.rotate(.012*Math.sin(t));line(12,-49,12,31);
    for(let col=0;col<4;col++)for(let row=0;row<2+col*2;row++)word("wind",-58+col*19,22-row*9);
    for(let col=0;col<4;col++)word("keel",-47+col*22,36+Math.sin(col)*3);
    line(-65,28,-51,38);line(-51,38,36,38);line(36,38,47,28);
  }else if(ch===1||ch===7){
    if(ch===1){
      for(const x of [-38,25]){
        for(let k=0;k<5;k++)word("slate",x-23+k*11,-3-Math.min(k,4-k)*8);
        line(x-23,1,x-23,27);line(x+22,1,x+22,27);word("sill",x,26);
      }
    }else{
      for(let n=0;n<6;n++){const x=-69+n*24,y=3+Math.sin(n*Math.PI/5)*13;word("thread",x,y);line(x,y+3,x,y+14);}
      line(-75,25,61,25);word("bank",-62,37);word("bank",56,37);
    }
  }else if(ch===2){
    for(const [x,h] of [[-38,4],[0,6],[37,3]]){
      for(let j=0;j<h;j++){const y=24-j*9;word(j===h-1?"bud":"bough",x+Math.sin(j*.8+t*.3)*1.8,y);if(j<h/2)word("fir",x-15,y);}
      line(x,24,x,36);
    }
  }else if(ch===3){
    for(let j=0;j<7;j++)word(j%2?"stair":"watch",-34+j*9,34-j*9);
    line(31,-28,31,31);line(17,-30,31,-43);line(31,-43,44,-30);
    word("bell",31,-18+Math.sin(t*.6));
  }else if(ch===4){
    ctx.beginPath();ctx.arc(6,-1,20,0,Math.PI*2);ctx.stroke();
    for(let j=0;j<10;j++){ctx.save();ctx.rotate(Math.PI*2*j/10);ctx.translate(42,0);ctx.rotate(Math.PI/2);word("light",0,0);ctx.restore();}
  }else if(ch===6){
    for(let q=0;q<3;q++){
      const rad=50-q*13;ctx.beginPath();ctx.ellipse(0,32,rad,rad*1.22,0,Math.PI,2*Math.PI);ctx.stroke();
      word("echo",0,21-q*13+Math.sin(t*.5+q)*2);
    }
  }else if(ch===8){
    for(let k=0;k<6;k++){
      ctx.save();ctx.translate(-47+k*17,24);ctx.rotate(-Math.PI/2+(k===5?.1:0));
      word(["slip","letter","index","list","copy","voice"][k],20,1);line(0,-7,41+k%2*9,-7);ctx.restore();
    }
    line(-57,28,59,28);
  }else if(ch===9){
    for(let row=0;row<5;row++)for(let col=0;col<6;col++){
      if((col+row)%5===0)continue;
      word((col+row)%3?"ink":"stitch",-50+col*18+2*Math.sin(t*.5+row),-19+row*11+2*Math.sin(col));
    }
  }else{
    ctx.beginPath();ctx.ellipse(0,28,45,5,0,0,2*Math.PI);ctx.stroke();
    ctx.beginPath();ctx.moveTo(-27,-3);ctx.quadraticCurveTo(-24,23,0,25);ctx.quadraticCurveTo(24,23,27,-3);ctx.stroke();
    ctx.beginPath();ctx.ellipse(0,-3,27,4,0,0,2*Math.PI);ctx.stroke();
    ctx.beginPath();ctx.ellipse(31,5,8,7,-.5,0,2*Math.PI);ctx.stroke();
    for(let j=0;j<3;j++)word("steam",-11+j*12+Math.sin(t*.5+j)*3,-13-j*9);
    for(let k=0;k<6;k++)line(-13+k*5,20,-11+k*5,16);
  }
  ctx.restore();
}
function drawFolio(ink) {
  if(ENDINGS[G.scene]){
    ctx.save();ctx.fillStyle=ink.paper;ctx.fillRect(0,0,W,H);
    ctx.strokeStyle=ink.rule;ctx.lineWidth=.7;line(40,23,W-40,23);line(40,512,W-40,512);
    drawEpilogueScene();printGrid(ink,false);
    ctx.fillStyle=ink.quiet;ctx.textAlign="left";ctx.font="10px ui-monospace,Menlo,monospace";ctx.fillText("THE LETTER i",GX0,529);
    ctx.restore();return;
  }
  const ch=CHAPTER_NUMBER[G.scene]||0,room=currentRegisterRoom(),board=PUSH_SCENES[G.scene],t=T.t/1000;
  ctx.save();ctx.fillStyle=ink.paper;ctx.fillRect(0,0,W,H);ctx.strokeStyle=ink.rule;ctx.lineWidth=.7;
  line(40,23,W-40,23);line(40,512,W-40,512);
  ctx.fillStyle=ink.accent;ctx.font="bold 11px ui-monospace,Menlo,monospace";ctx.textAlign="left";
  ctx.fillText(FOLIO_NUMERALS[ch]+"   /   "+ink.chapter.toUpperCase()+(room?.reverseSide?"   /   REVERSE":""),GX0,49);
  ctx.fillStyle=ink.text;ctx.font="42px Georgia,serif";ctx.fillText(room?.title||board.title,GX0,95,618);
  ctx.font="italic 17px Georgia,serif";ctx.fillStyle=ink.quiet;
  const first=room?.story.match(/^.*?[.!?](?:[”’"]|$|\s)/u)?.[0]?.trim();
  const caption=first&&ctx.measureText(first).width<=617?first:OPENING_CAPTIONS[G.scene]||ink.caption;
  ctx.fillText(caption,GX0,122);
  printEngraving(ch,t,ink);printGrid(ink);
  ctx.globalAlpha=.65;ctx.fillStyle=ink.rule;ctx.font="italic 11px Georgia,serif";
  const fringe=[["ash","dust","grain"],["roof","slate","sill"],["leaf","fern","root"],["chime","toll","ring"],["ray","light","sun"],["tide","ebb","wake"],["drip","echo","stone"],["strand","weft","warp"],["leaf","slip","folio"],["ink","stitch","ink"],["sill","steam","cup"]][ch];
  for(let row=0;row<2;row++)for(let j=0;j<32;j++){
    const x=-18+j*32+(row%2)*12;
    const y=488+row*11+3.6*Math.sin(j*.59+t*.44+row*1.7);
    ctx.fillText(fringe[(j+row)%3],x,y);
  }
  ctx.globalAlpha=1;ctx.fillStyle=ink.quiet;ctx.font="10px ui-monospace,Menlo,monospace";
  ctx.fillText("THE LETTER i",GX0,529);ctx.textAlign="right";
  const page=room?REGISTER_CHAPTERS[ch-1].rooms.findIndex(r=>r.id===room.id)+1:0;
  ctx.fillText(page?"LEAF "+String(page).padStart(2,"0")+(room.reverseSide?"b":REGISTER_REVERSES[room.id]?"a":""):ink.chapter.toUpperCase(),W-GX0,529);
  ctx.restore();
}
function printTile(o,ink) {
  const p=cellRect(o.cell.c,o.cell.r),cx=p.x+p.w/2,cy=p.y+p.h/2;
  ctx.save();ctx.globalAlpha=o.alpha??1;
  if(o.printMove && !printMotion.matches){
    const rem=Math.max(0,1-(performance.now()-o.printMove.at)/105);
    ctx.translate(-o.printMove.dx*GCELL*rem*rem,-o.printMove.dy*GCELL*rem*rem);
  }
  ctx.textAlign="center";ctx.textBaseline="middle";
  if(o.gridWall){
    ctx.fillStyle=ink.quiet;let fs=21;ctx.font=fs+"px Georgia,serif";
    while(fs>10 && ctx.measureText(o.word).width>GCELL-6)ctx.font=(--fs)+"px Georgia,serif";
    ctx.fillText(o.word,cx,cy);
  }else{
    const set=SLOTS.some((s,i)=>blockAt(i)===o),w=p.w-1,h=p.h-13;
    ctx.fillStyle=ink.paper;ctx.fillRect(cx-w/2,cy-h/2,w,h);
    ctx.strokeStyle=ink.accent;ctx.lineWidth=set?2.1:1.15;ctx.strokeRect(cx-w/2,cy-h/2,w,h);
    if(set){ctx.beginPath();ctx.moveTo(cx+w/2-10,cy+h/2);ctx.lineTo(cx+w/2,cy+h/2-10);ctx.lineTo(cx+w/2,cy+h/2);ctx.closePath();ctx.fillStyle=ink.accent;ctx.fill();}
    let fs=22;ctx.font="bold "+fs+"px "+FONT;
    while(fs>10&&ctx.measureText(o.word).width>w-6)ctx.font="bold "+(--fs)+"px "+FONT;
    ctx.fillStyle=ink.text;ctx.fillText(o.word,cx,cy+1);
  }
  ctx.restore();
}
function drawRegisterEnding(kind,settled,t) {
  ctx.save();ctx.translate(786,352);ctx.lineWidth=1.6;ctx.strokeStyle="#84725a";ctx.fillStyle="#655943";
  ctx.textAlign="center";ctx.font="italic 13px Georgia,serif";
  if(kind==="shelter"){
    line(-79,-61,77,-61);
    for(let j=0;j<6;j++){const x=-62+j*24;line(x,-61,x,-51);ctx.save();ctx.translate(x,-43);ctx.rotate(-Math.PI/2);
      ctx.fillText("coat",-8,4);ctx.restore();}
    line(-54,20,60,20);line(-47,20,-47,50);line(53,20,53,50);
    if(settled){drawTeaCup(0,17,true,t);ctx.fillText("welcome",2,49);}
    else ctx.fillText("a place for six",3,12);
  }else if(kind==="relay"){
    for(const px of [-70,68]){line(px,-45,px,51);line(px-13,-36,px+13,-36);}
    ctx.beginPath();ctx.moveTo(-70,-34);ctx.quadraticCurveTo(0,-8,68,-34);ctx.stroke();
    for(let j=0;j<(settled?8:3);j++){const f=(t*.15+j/8)%1;ctx.fillText(settled?"reply"[j%5]:"·",-69+137*f,-34+47*f*(1-f));}
    ctx.fillText(settled?"from upriver":"listening",0,41);
  }else{
    ctx.fillStyle="#e3dac7";ctx.fillRect(-79,-55,48,91);ctx.strokeRect(-79,-55,48,91);
    for(let k=0;k<5;k++)line(-73+k*9,-52,-73+k*9,33);
    ctx.fillStyle="#655943";ctx.font="italic 16px Georgia,serif";
    ctx.fillText(settled?"We heard you.":"a quiet voice",29,-7);line(-8,20,68,20);
    ctx.font="11px Georgia,serif";ctx.fillText("signature",30,37);
  }
  ctx.restore();
}
