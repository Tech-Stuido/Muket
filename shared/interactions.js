import {applyAnswer} from './modes.js';
// One host-validated interaction per correct answer. No hidden reward is sent to clients.
const choices={
gold:['🧰 Chest 1','🧰 Chest 2','🧰 Chest 3'],
steal:['💻 Generate credits','🔐 Hack a rival','🛡️ Secure account'],
fish:['🎣 Shallow water','🎣 Deep water','🎣 Cast far'],
trap:['🦴 Fossil site A','🦴 Fossil site B','🦴 Fossil site C'],
combo:['⚔️ Take a Muke','🛡️ Add defense'],
race:['🏎️ Accelerate','🚀 Risk a boost','🛡️ Steady pace'],
battle:['⚔️ Strike','🛡️ Shield'],
laser:['🎯 Fire','🛡️ Recharge'],
tag:['🎃 Tag rival','🍬 Collect candy'],
defense:['🏹 Build archer','🛠️ Upgrade defense','❤️ Repair base'],
defense2:['🏹 Build archer','❄️ Build frost tower','❤️ Repair base'],
production:['⚙️ Buy machine','📈 Upgrade machines','💵 Collect output'],
cafe:['🍔 Serve meals','🧑‍🍳 Hire staff','🥤 Restock supplies'],
monster:['⚔️ Upgrade attack','🛡️ Upgrade armor','❤️ Heal'],
kingdom:['🌾 Fund farms','🏰 Build walls','🪙 Raise taxes'],
plush:['🧸 Grab bear','🐰 Grab bunny','🦄 Grab unicorn'],
pirate:['🗺️ Explore island','⛵ Upgrade ship','💰 Dive for treasure'],
levels:['⚡ Power boost','🛡️ Shield','💎 Collect crystals'],
team:['🐝 Gather nectar','🍯 Make honey','🌻 Help teammate'],
mine:['🪨 Dig left','⛏️ Dig center','💎 Dig right'],
star:['⭐ Gather stars','🌌 Expand field','☄️ Chase comet']};
export function beginInteraction(mode,p,right,elapsed,seconds,players,rng=Math.random){
  p.pending=false;p.result='';const before=p.score;applyAnswer(mode,p,right,elapsed,seconds,choices[mode.mechanic]?[p]:players,rng);
  if(right&&choices[mode.mechanic]){p.score=before;p.pending=true;}
}
export function getChoices(mode,p){return p?.pending?choices[mode.mechanic]||[]:[];}
export function choose(mode,p,index,players,rng=Math.random){
 const opts=getChoices(mode,p);if(!Number.isInteger(index)||index<0||index>=opts.length||p.health<=0)return false;
 p.pending=false;let m=mode.mechanic,gain=0,message=opts[index],other=players.filter(x=>x!==p&&x.health>0),target=other[Math.floor(rng()*other.length)];
 const heal=n=>p.health=Math.min(100,p.health+n);
 const steal=n=>{if(target){let amount=Math.min(target.score,n);target.score-=amount;return amount}return 3};
 const attack=n=>{if(target){let hit=Math.max(0,n-(target.shield||0));target.shield=Math.max(0,(target.shield||0)-n);target.health=Math.max(m==='battle'?0:1,target.health-hit);}return 5};
 switch(m){
 case 'gold':{let r=Math.floor(rng()*7);if(r===0){gain=10;message='Found 10 gold!'}else if(r===1){gain=25;message='Found 25 gold!'}else if(r===2){gain=p.score;message='Double gold!'}else if(r===3){gain=-Math.ceil(p.score/2);message='Lost half your gold!'}else if(r===4){gain=steal(Math.ceil((target?.score||0)*.25));message='Gold taken from a rival!'}else if(r===5&&target){let old=p.score;p.score=target.score;target.score=old;message='Swapped gold with a rival!'}else{gain=50;message='Found 50 gold!'}break;}
 case 'steal':if(index===0)gain=10;else if(index===1)gain=steal(20);else{gain=5;p.shield=(p.shield||0)+10;}break;
 case 'fish':{let fish=[['Minnow',5],['Bass',10],['Tuna',25],['Rare shark',75]];let roll=rng(),n=roll<.5?0:roll<.8?1:roll<.97?2:3;if(index===2&&n===0)n=1;gain=fish[n][1];message='Caught '+fish[n][0]+'!';break;}
 case 'trap':gain=rng()<.22?-Math.min(15,p.score):[8,15,25][index];message=gain<0?'Trap! Lost fossils.':'Fossil discovered!';break;
 case 'combo':if(index===0){gain=3+steal(3)}else{gain=2;p.shield=(p.shield||0)+3;}break;
 case 'race':gain=index===0?10:index===1?(rng()<.25?0:18):7;break;
 case 'battle':case 'laser':if(index===0)gain=attack(20);else{p.shield=(p.shield||0)+15;heal(5);gain=2;}break;
 case 'tag':gain=index===0?attack(15):8;break;
 case 'defense':case 'defense2':if(index===0)p.towers++;else if(index===1){if(m==='defense2')p.slow++;else p.towers++;}else heal(12);gain=2;break;
 case 'production':if(index===0)p.upgrade++;else if(index===1){p.upgrade++;gain=2;}else gain=5+p.upgrade*3;break;
 case 'cafe':if(index===0)gain=6+p.upgrade*2;else if(index===1)p.upgrade++;else{p.supplies=(p.supplies||0)+3;gain=3;}break;
 case 'monster':if(index===0){p.monsters++;gain=4;}else if(index===1){p.shield=(p.shield||0)+10;gain=2;}else heal(20);break;
 case 'kingdom':if(index===0){p.upgrade++;gain=6;}else if(index===1){heal(15);gain=3;}else{gain=12;p.health=Math.max(1,p.health-5);}break;
 case 'plush':gain=rng()<.2?0:index===2?3:1;message=gain?'Plushie collected!':'The claw slipped!';break;
 case 'pirate':if(index===1){p.upgrade++;gain=2;}else gain=4+Math.floor(rng()*12)+p.upgrade;break;
 case 'levels':gain=p.level*(index===0?3:2);if(index===1)heal(10);break;
 case 'team':gain=index===0?6:index===1?8:4;if(index===2){let mate=other.find(x=>x.team===p.team);if(mate)mate.score+=4;}break;
 case 'mine':gain=2+Math.floor(rng()*[8,15,25][index]);break;
 case 'star':if(index===1){p.upgrade++;gain=3;}else gain=5+p.upgrade*2+(index===2?Math.floor(rng()*10):0);break;
 }p.score=Math.max(0,p.score+gain);p.result=message+(gain?' ('+(gain>0?'+':'')+gain+')':'');return true;
}
export function expireInteraction(p){p.pending=false;}
