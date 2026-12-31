const fs=require('node:fs');
const scenes=[
['The price of entry','Phuck slides a studio invoice across the desk. “A good idea doesn’t pay rent. Before you buy another tool, tell me what keeps the lights on.”',[
['Protect the pantry','Keep essentials intact and hold the remaining cash.','You leave with a smaller production plan and a full pantry.',0,0,0],
['Buy the prototype','Spend $900 on a small speculative prototype. No revenue is assumed.','The prototype looks impressive, but the invoice is real and the audience is untested.',900,0,0],
['Pay down the card','Direct up to $1,200 of available cash to debt after essentials.','You skip the flashy launch and reduce what the lender can charge next year.',0,0,1200]]],
['The offer','A producer offers a shiny package. Across the hall, a library offers a room for a free trial. “Ask what proof you’ll have when the doors close.”',[
['Run a small test','Spend $150 on a workshop; assume $0 revenue.','You learn what participants understand before expanding.',150,0,0],
['Book the big package','Spend $2,000; assume no bookings or new income.','You have beautiful materials, but no signed orders.',2000,0,0],
['Take paid contract work','Illustration: $800 net after costs and taxes, assuming benefits and reporting are confirmed.','You take a defined job only after checking the applicable rules; the prototype waits.',0,800,0]]],
['The unexpected bill','The envelope arrives: an illustrative $600 essential repair, already added to this year. “Where does the money come from when life happens?”',[
['Keep a reserve','Hold the remaining cash after the repair.','You have room to absorb another problem, if the year leaves cash.',0,0,0],
['Spend on expansion','Add a $700 development expense after the mandatory repair.','The expansion competes with your buffer.',700,0,0],
['Reduce the balance','Repay up to $900 after essentials and the repair.','Your cash buffer may be thinner, but future interest is lower.',0,0,900]]],
['The terms','A venue asks for a pilot. There is no signed deal yet. “No guarantees. What are you willing to spend before somebody pays?”',[
['Request a signed pilot','Illustration: $1,500 net if a reviewed agreement is actually completed.','You negotiate a bounded paid assignment; the example assumes it closes.',0,1500,0],
['Build before the contract','Spend $1,600; assume the prospective deal never closes.','The venue is interested, not committed. You carry the cost.',1600,0,0],
['Decline for now','No new income or project spending. Preserve time and cash.','You keep the door open without accepting an unfunded obligation.',0,0,0]]],
['The handoff','Phuck turns toward the exit. “What can you leave the next person that you actually own?”',[
['Prepare the workbook','Spend $250 on a low-cost proof. Assume no sales yet.','You have a reviewable product and documented costs, not a promised income stream.',250,0,0],
['Clear more debt','Direct up to $1,500 of available cash to debt after essentials.','The interest obligation shrinks; your next project starts with fewer claims on its cash.',0,0,1500],
['Keep cash and pause','No new project spend; preserve the remaining reserve.','You choose the next step when your real circumstances allow it.',0,0,0]]]
];
const containers={}; let ink='// Original Mayhem educational prototype. Each knot is a separate yearly dispatch.\n-> END\n';
scenes.forEach(([title,narrative,choices],i)=>{
 let key='year'+(i+1); ink+='\n=== '+key+' ===\n'+narrative+'\n';
 let arr=['^'+narrative,'\n'],branches={};
 choices.forEach(([label,detail,outcome],j)=>{
  arr.push('ev','str','^'+label,'/str','/ev',{'*':'.^.c-'+j,flg:4});
  branches['c-'+j]=['\n','^'+outcome,'\n','end',null];
  ink+='+ ['+label+']\n    '+outcome+'\n    -> END\n';
 });
 arr.push(branches);containers[key]=[arr,null];
});
fs.writeFileSync('paycheck.ink',ink);
fs.writeFileSync('paycheck.json',JSON.stringify({inkVersion:21,root:[['end',['done',{'#n':'g-0'}],null],'done',containers],listDefs:{}},null,2)+'\n');
fs.writeFileSync('scenes.js','const SCENES = '+JSON.stringify(scenes,null,2)+';\n');
