"use strict";
const ARRIVALS = [8, 8, 18, 6, 5, 5];
const GATES = [5, 6, 8, 10, 14, Infinity];
const BRIEFS = [
  "Round 1: The library has put your web address on a flyer. Your receipt screen is still a placeholder.",
  "Round 2: A resident says the line dropped before the notice finished loading. The next eight households are already trying.",
  "Round 3: The local paper prints the address. Eighteen households arrive in one round. The crew can make only one repair.",
  "Round 4: Someone asks for proof that their request went through. They cannot afford to take another afternoon off.",
  "Round 5: Your front desk wants to know whether requests are waiting at the gate or already queued inside.",
  "Round 6: The staged gate comes fully open. There is one last repair before you report who was actually served."
];
const REPAIRS = {none:"Observe",capacity:"Add capacity",text:"Open the text path",receipt:"Finish receipts"};

function fresh(mode) {
  return {mode, round:0, population:0, gate:[], queue:[], completed:0, capacity:5, text:false, receipt:false,
    blocked:0, deferred:0, unreceipted:0, householdRounds:0};
}
function step(s, repair) {
  if (s.round >= ARRIVALS.length || !Object.hasOwn(REPAIRS, repair)) throw new Error("Invalid round");
  if (repair === "capacity") s.capacity += 4;
  if (repair === "text") s.text = true;
  if (repair === "receipt") s.receipt = true;
  for(let i=0;i<ARRIVALS[s.round];i++) {
    const id=s.population++;
    s.gate.push(id % 4 < 2 ? "fast" : id % 4 === 2 ? "slow" : "text");
  }
  s.queue.push(...s.gate.splice(0, s.mode === "push" ? s.gate.length : GATES[s.round]));
  const next=[];
  let used=0;
  for(const group of s.queue) {
    if (group !== "fast" && !s.text) {s.blocked++; next.push(group); continue;}
    if (used === s.capacity) {s.deferred++; next.push(group); continue;}
    used++;
    if (s.receipt) s.completed++;
    else {s.unreceipted++; next.push(group);}
  }
  s.queue=next;
  s.householdRounds+=s.gate.length+s.queue.length;
  s.round++;
  return {round:s.round,demand:s.population,completed:s.completed,pending:s.queue.length,gated:s.gate.length,
    blockedAttempts:s.blocked,loadDeferrals:s.deferred,unreceiptedAttempts:s.unreceipted,householdRoundsUnserved:s.householdRounds};
}
function describe(s) {
  return s.completed + " of " + s.demand + " complete; " + s.pending + " pending; " + s.gated +
    " waiting at the gate. " + s.blockedAttempts + " blocked attempts, " + s.loadDeferrals +
    " load deferrals and " + s.unreceiptedAttempts + " attempts without receipts so far. " +
    s.householdRoundsUnserved + " household-rounds waiting in total.";
}
function bind(doc) {
  const byId=(id)=>doc.getElementById(id);
  const form=byId("game"), advance=byId("advance"), repair=byId("repair");
  const status=byId("status"), output=byId("results"), ledger=byId("ledger");
  let push, staged, rounds;
  function start() {
    push=fresh("push"); staged=fresh("staged"); rounds=[];
    form.hidden=false; output.hidden=true; advance.disabled=false; repair.value="none"; repair.disabled=false;
    advance.textContent="Run round 1"; ledger.replaceChildren(); byId("brief").textContent=BRIEFS[0];
    status.textContent="Ready. Both launches start with the same prototype.";
  }
  form.addEventListener("submit", (e)=>{
    e.preventDefault();
    if (rounds.length===ARRIVALS.length) return;
    const choice=repair.value;
    const a=step(push,choice), b=step(staged,choice);
    rounds.push({repair:choice,launchNow:a,staged:b});
    byId("push").textContent=describe(a);
    byId("stage").textContent=describe(b);
    const li=doc.createElement("li");
    li.textContent="Round " + a.round + ", " + REPAIRS[choice] + ". Launch now: " + describe(a) + " Staged: " + describe(b);
    ledger.append(li);
    const done=a.round===ARRIVALS.length;
    output.hidden=false;
    advance.textContent=done?"Six rounds complete":"Run round " + (a.round+1);
    advance.disabled=done; repair.disabled=done;
    status.textContent=(done?"Run complete. ":"Round "+a.round+". ")+(a.round===3?"Demand jumps in both launches. ":"")+
      "Launch now: "+a.completed+" complete. Staged: "+b.completed+" complete.";
    byId("brief").textContent=done?"Both launches are complete. Compare the ledgers, or restart with another repair order.":BRIEFS[a.round];
    if (done) byId("reset").focus();
  });
  byId("reset").addEventListener("click",()=>{start();repair.focus();});
  byId("download").addEventListener("click",()=>{
    const blob=new Blob([JSON.stringify({scenario:"keeper-early-web-1",synthetic:true,rounds},null,2)+"\n"],{type:"application/json"});
    const url=URL.createObjectURL(blob), a=doc.createElement("a");
    a.href=url; a.download="keeper-rollout-run.json"; a.click();
    setTimeout(()=>URL.revokeObjectURL(url),500);
  });
  start();
}
if (typeof module === "object" && module.exports) module.exports={fresh,step};
if (typeof document !== "undefined") bind(document);
