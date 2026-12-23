const $=id=>document.getElementById(id), seat=['Route Surveyor','Heat Steward'];
const storyJSON=JSON.parse($('ink-story').textContent);
let ink,s,opening=true,msg='';
function read(){let t='';while(ink.canContinue)t+=ink.Continue();return t.trim();}
function scene(name){ink.ChoosePathString(name);return read();}
function reset(focus=false){ink=new inkjs.Story(storyJSON);s=Match.initial();opening=true;msg=scene('opening');draw(focus);$('restart').hidden=true;}
function action(id){
 if(opening){
   opening=false;ink.ChooseChoiceIndex(id);msg=read();
 }else{
   const before=s;s=Match.step(s,id);if(before===s)return;
   if(s.mode==='carry') msg=scene('evidence');
   else if(s.mode==='won'||s.mode==='lost'){
     ink.variablesState.won=s.mode==='won';msg=scene('ending');
   }else{
     if(before.mode==='carry')ink.variablesState.carry=id==='memory'?1:2;
     msg=s.history.at(-1);
   }
 }
 draw(true);
}
function offer(title,detail,label,fn){
 const panel=document.createElement('div');panel.className='card';
 const heading=document.createElement('h3');heading.textContent=title;
 const text=document.createElement('p');text.textContent=detail;
 const b=document.createElement('button');b.type='button';b.textContent=label;b.onclick=fn;panel.append(heading,text,b);$('choices').append(panel);
}
function draw(focus){
 const {cards}=Match;
 const end=s.mode==='won'||s.mode==='lost';
 const head=opening?'What does the mark mean?':s.mode==='carry'?'Read the mark again':end?(s.mode==='won'?'The passage is open':'The gate closes'):`Action ${s.round} · ${seat[s.seat]}`;
 $('beat').textContent=head;$('story').textContent=msg;
 $('choices').replaceChildren();$('state').replaceChildren();$('log').replaceChildren();$('state').hidden=opening;$('restart').hidden=opening;
 if(opening){
   ink.currentChoices.forEach((c,i)=>offer(i===0?'A warning':'An invitation','This is a first reading, not a permanent answer.',c.text,()=>action(i)));
 } else {
   for(const [k,v] of [['Phase',Match.phase(s)+' of 3'],['Gate pressure',s.pressure+' remaining'],['Surveyor',s.hp[0]+' Stability · '+s.energy[0]+' Charge'],['Heat Steward',s.hp[1]+' Stability · '+s.energy[1]+' Charge']]){
     const g=document.createElement('div'),a=document.createElement('dt'),b=document.createElement('dd');a.textContent=k;b.textContent=v;g.append(a,b);$('state').append(g);
   }
   for(const id of Match.choices(s)){
     const c=cards[id];
     if(c) offer(c.name,`${c.suit}. ${c.cost} Charge. ${c.detail}`,'Play '+c.name,()=>action(id));
     else if(id==='rest')offer('Pause','Gain 1 Stability, up to 5. The gate still responds.','Pause this action',()=>action(id));
     else if(id==='memory')offer('Carry a memory','Lower gate pressure by 1 immediately, no lower than 1.','Carry a memory',()=>action(id));
     else offer('Keep a promise','Give your partner 2 extra Stability immediately.','Keep a promise',()=>action(id));
   }
   const log=document.createElement('details'),sum=document.createElement('summary'),l=document.createElement('ol');sum.textContent='Review what happened';log.append(sum,l);
   s.history.forEach(line=>{const li=document.createElement('li');li.textContent=line;l.append(li);});$('log').append(log);
 }
 if(focus){$('beat').focus();$('status').textContent=msg;}
}
$('restart').onclick=()=>reset(true);reset();
