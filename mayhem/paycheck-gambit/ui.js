'use strict';
const $=id=>document.getElementById(id);
let compiled,ink,s;
const money=n=>new Intl.NumberFormat('en-US',{style:'currency',currency:'USD',maximumFractionDigits:2}).format(n);
const read=()=>{let t='';while(ink.canContinue)t+=ink.Continue();return t.trim();};
function element(tag,text){const e=document.createElement(tag);e.textContent=text;return e;}
function update(){
 $('state').replaceChildren();
 for(const [name,value] of [['Available cash',money(s.cash)],['Modeled debt',money(s.debt)],['Cash less debt',money(s.cash-s.debt)]]){const item=document.createElement('div');item.append(element('dt',name),element('dd',value));$('state').append(item);}
 const last=s.log.at(-1);
 $('warning').textContent=last?.shortfall?'Funding gap this year: '+money(last.shortfall)+'. The model tracks this as debt; it does not recommend borrowing.':'No new funding gap recorded in the last year.';
 $('log').replaceChildren();
 if(s.log.length){const details=document.createElement('details');details.open=true;details.append(element('summary','Review the year-by-year ledger'));const list=document.createElement('ol');
 for(const row of s.log){list.append(element('li','Year '+row.year+' · '+row.label+' | net project receipts '+money(row.extra)+'; project cost '+money(row.cost)+'; essential repair '+money(row.essentialRepair)+'; interest '+money(row.interest)+'; repayment '+money(row.repayment)+'; funding gap '+money(row.shortfall)+'; closing cash '+money(row.cash)+'; closing debt '+money(row.debt)+'.'));}details.append(list);$('log').append(details);}
}
function show(focus=true){
 $('choices').replaceChildren();update();
 if(s.year===5){$('beat').textContent='Five years later';$('story').textContent='Phuck closes the ledger. “What did you protect? What can you prove? What can you afford to repeat?” Compare the result with another route. This is one fictional scenario, not a promise.';}
 else{const scene=SCENES[s.year];ink.ChoosePathString('year'+(s.year+1));$('beat').textContent='Year '+(s.year+1)+' of 5 · '+scene[0];$('story').textContent=read();
 ink.currentChoices.forEach((c,j)=>{const choice=scene[2][j];const card=document.createElement('article');card.className='card';
 const b=element('button',c.text);b.type='button';b.addEventListener('click',()=>{ink.ChooseChoiceIndex(j);$('consequence').textContent=read();s=Paycheck.step(s,choice);show();});card.append(element('h3',choice[0]),element('p',choice[1]),b);$('choices').append(card);});
 }
 if(focus){$('beat').focus();$('status').textContent='Updated. '+$('beat').textContent+'. Available cash '+money(s.cash)+'. Modeled debt '+money(s.debt)+'.';}
}
$('assumptions').addEventListener('submit',e=>{e.preventDefault();s=Paycheck.initial(Object.fromEntries(new FormData(e.target)));ink=new inkjs.Story(compiled);$('setup').hidden=true;$('play').hidden=false;$('consequence').textContent='';show();});
$('restart').addEventListener('click',()=>{$('play').hidden=true;$('setup').hidden=false;$('status').textContent='Assumptions ready. You can play another path.';$('income').focus();});
fetch('paycheck.json').then(r=>{if(!r.ok)throw Error('Story unavailable');return r.json();}).then(j=>{compiled=j;$('setup').hidden=false;}).catch(()=>{$('status').textContent='The interactive dispatch could not load. Please try again or read the paper version below.';});
