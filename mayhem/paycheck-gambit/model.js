// Educational annual cash-flow model. Deliberately not a loan amortization or eligibility calculator.
(function(root){
'use strict';
const clamp=(n,min,max)=>Math.max(min,Math.min(max,n));
const round=n=>Math.round(n*100)/100;
const normalize=(raw)=>Object.fromEntries(Object.entries({income:[0,10000],essentials:[0,10000],cash:[0,100000],debt:[0,100000],apr:[0,40]}).map(([key,[lo,hi]])=>[key,round(clamp(Number(raw[key])||0,lo,hi))]));
function initial(raw){const a=normalize(raw);return {assumptions:a,year:0,cash:a.cash,debt:a.debt,log:[]};}
function step(s,choice){
 if(s.year>=5)throw new Error('The five-year session is complete.');
 const [, , ,cost,extra,requested]=choice;
 const essentialRepair=s.year===2?600:0;
 const interest=round(s.debt*s.assumptions.apr/100);
 let cash=round(s.cash+12*(s.assumptions.income-s.assumptions.essentials)+extra-essentialRepair-cost);
 let debt=round(s.debt+interest);
 // Shortfall is unmet funding need, modeled as additional debt for comparison; not advice to borrow.
 const shortfall=round(Math.max(0,-cash)); if(shortfall){debt=round(debt+shortfall);cash=0;}
 const repayment=round(Math.min(requested,cash,debt));cash=round(cash-repayment);debt=round(debt-repayment);
 const record={year:s.year+1,label:choice[0],cost,extra,essentialRepair,interest,repayment,shortfall,cash,debt};
 return {...s,year:s.year+1,cash,debt,log:[...s.log,record]};
}
const M={initial,step};
if(typeof module!=='undefined')module.exports=M;
else root.Paycheck=M;
})(typeof globalThis!=='undefined'?globalThis:this);
