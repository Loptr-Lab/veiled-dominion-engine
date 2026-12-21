(function(root){
const cards={
 survey:{name:'Read the Fault',suit:'Swords · information',cost:1,seats:[0],detail:'Reduce gate pressure by 2. In the second phase, reduce it by 3 instead.'},
 shelter:{name:'Hold a Place',suit:'Cups · support',cost:1,seats:[1],detail:'Your partner gains 2 Stability, up to 5. Reduce gate pressure by 1.'},
 wick:{name:'Share the Wick',suit:'Coins · preparation',cost:0,seats:[0,1],detail:'Your partner gains 1 Charge, up to 3. Reduce this round’s incoming harm by 1, to a minimum of 0. Does not lower gate pressure.'}
};
function initial(){return {pressure:9,seat:0,hp:[5,5],energy:[2,1],round:1,choice:null,mode:'play',history:['The Route Surveyor goes first.']};}
const phase=s=>s.choice?3:s.pressure<=6?2:1;
function choices(s){return s.mode==='carry'?['memory','promise']:s.mode==='play'?[...Object.entries(cards).filter(([,c])=>c.seats.includes(s.seat)&&c.cost<=s.energy[s.seat]).map(([id])=>id),'rest']:[];}
function step(s,id){
 if(!choices(s).includes(id)) return s;
 const n={...s,hp:[...s.hp],energy:[...s.energy],history:[...s.history]};
 const a=n.seat,b=1-a,p=phase(s);
 const log=(x)=>n.history.push(x);
 if(s.mode==='carry'){
   n.choice=id;n.mode='play';n.round++;n.hp[a]=Math.max(2,n.hp[a]);n.hp[b]=Math.max(2,n.hp[b]);
   if(id==='memory'){n.pressure=Math.max(1,n.pressure-1);log('Memory: gate pressure falls by 1. Both seats return with at least 2 Stability.');}
   else {n.hp[b]=Math.min(5,n.hp[b]+2);log('Promise: your partner gains 2 Stability. Both seats return with at least 2 Stability.');}
   return n;
 }
 let hit=p===1?0:p===2?1:2;
 if(id==='survey'){n.pressure-=p===2?3:2;log('Read the Fault reduced gate pressure.');}
 if(id==='shelter'){n.hp[b]=Math.min(5,n.hp[b]+2);n.pressure--;log('Hold a Place restored your partner and lowered gate pressure.');}
 if(id==='wick'){n.energy[b]=Math.min(3,n.energy[b]+1);hit=Math.max(0,hit-1);log('Share the Wick gave your partner Charge and softened the gate’s response.');}
 if(id==='rest'){n.hp[a]=Math.min(5,n.hp[a]+1);log('Pause restored 1 Stability.');}
 n.energy[a]-=cards[id]?.cost??0;
 if(n.pressure<=0){n.pressure=0;n.mode='won';log('The passage is open. Both players make it through.');return n;}
 if(p===1&&n.pressure<=6)log('Phase 2: the gate pulls back. After each action it takes 1 Stability from the acting player.');
 if(p===2&&n.pressure<=3&&n.round<12){n.mode='carry';log('Threshold reached. Choose what to carry before phase 3. The gate does not strike on this turn.');return n;}
 n.hp[a]=Math.max(0,n.hp[a]-hit);
 if(hit)log('The gate took '+hit+' Stability from the acting player.');
 if(!n.hp[a]||n.round>=12){n.mode='lost';log(!n.hp[a]?'A seat reached 0 Stability. Both stop together.':'The gate closed after 12 actions.');return n;}
 n.seat=b;n.round++;n.energy[b]=Math.min(3,n.energy[b]+1);
 return n;
}
const api={cards,initial,phase,choices,step};
if(typeof module==='object')module.exports=api;else root.Match=api;
})(globalThis);
