const assert=require('node:assert/strict'), fs=require('node:fs'),vm=require('node:vm');
const ctx=vm.createContext({});vm.runInContext(fs.readFileSync(__dirname+'/scenes.js','utf8')+'; globalThis.data=SCENES;',ctx);const scenes=ctx.data;
const {Story}=require('../../play/the-way-back/ink-2.4.0.min.js');const model=require('./model.js');const json=require('./paycheck.json');
let routes=0,distinct=new Set();const scenarios=[{income:1800,essentials:1650,cash:500,debt:3000,apr:20},{income:0,essentials:1800,cash:0,debt:0,apr:0}];
for(const a of scenarios)for(let i=0;i<243;i++){
 let story=new Story(json),s=model.initial(a);
 for(let year=0;year<5;year++){
  story.ChoosePathString('year'+(year+1));assert(story.ContinueMaximally().includes(scenes[year][1]));assert.equal(story.currentChoices.length,3);
  const j=Math.floor(i/3**year)%3;assert.equal(story.currentChoices[j].text,scenes[year][2][j][0]);story.ChooseChoiceIndex(j);assert(story.ContinueMaximally().includes(scenes[year][2][j][2]));
  const prev=s;s=model.step(s,scenes[year][2][j]);assert.equal(s.year,year+1);assert(s.cash>=0&&s.debt>=0);assert.equal(s.log.at(-1).essentialRepair,year===2?600:0);assert(s.log.at(-1).repayment<=prev.debt+s.log.at(-1).interest+s.log.at(-1).shortfall);
 }
 distinct.add(s.cash+':'+s.debt); routes++;
}
assert(distinct.size>20);console.log(routes+' routes exercised; '+distinct.size+' distinct cash/debt endpoints across two assumption sets.');
