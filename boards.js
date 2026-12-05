import {getChoices} from './shared/interactions.js';
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const repeat=(icon,n)=>Array.from({length:Math.min(12,Math.max(0,n))},()=>'<span>'+icon+'</span>').join('');
export function arena(mode,p,index,total){let m=mode.mechanic,body='',theme=m;
 switch(m){case 'defense':case 'defense2':body='<div class="path"><b>🏰</b>'+repeat('👾',index+2)+'</div><div class="slots">'+repeat('🏹',p.towers)+repeat('❄️',p.slow)+'</div>';break;
 case 'race':body='<div class="track"><span style="left:'+Math.min(88,p.score/Math.max(1,total*10)*88)+'%">🏎️</span><b>🏁</b></div>';break;
 case 'production':body='<div class="slots">'+repeat('⚙️',Math.max(1,p.upgrade))+'</div><div class="belt">📦　📦　📦</div>';break;
 case 'cafe':body='<div class="slots">🍔　🥤　🍟　🧁</div><div class="counter">'+repeat('🧑‍🍳',Math.max(1,p.upgrade))+'</div>';break;
 case 'monster':body='<div class="slots">🟩　'+repeat('👾',index+1)+'</div><div class="counter">'+repeat('⚔️',p.monsters)+'</div>';break;
 case 'gold':body='<div class="slots">🧰　💰　🧰</div>';break;
 case 'steal':body='<div class="terminal">ACCESS NODE<br>▣ ▣ ▣ ▣<br>CREDITS: '+p.score+'</div>';break;
 case 'fish':body='<div class="slots water">🐟　🐠　🐡　🎣</div>';break;
 case 'trap':body='<div class="slots">🦴　🦕　🦴　❔</div>';break;
 case 'plush':body='<div class="slots">🧸　🐰　🦄</div>';break;
 case 'pirate':body='<div class="slots water">🏝️　⛵　🪙</div>';break;
 case 'kingdom':body='<div class="slots">🌾　🏰　🏘️</div>';break;
 case 'mine':body='<div class="slots">🪨　⛏️　💎</div>';break;
 case 'star':case 'levels':body='<div class="slots">'+repeat('⭐',Math.max(1,p.level))+'</div>';break;
 case 'team':body='<div class="slots">🌻　🐝　🍯　🌼</div>';break;
 case 'battle':case 'laser':case 'tag':case 'combo':body='<div class="slots">🛡️　⚔️　🎯</div>';break;
 default:body='<div class="slots">⚡　✦　⚡</div>'}
 return '<div class="arena '+theme+'">'+body+'<div class="arena-info">❤️ '+p.health+'% · 🛡️ '+(p.shield||0)+' · '+esc(mode.resource)+': '+p.score+'</div></div>';
}
export function interactionPanel(mode,p,attribute){const options=getChoices(mode,p);return options.length?'<section class="action-panel"><h2>Choose your reward or action</h2><div class="action-options">'+options.map((s,i)=>'<button '+attribute+'="'+i+'">'+esc(s)+'</button>').join('')+'</div></section>':p?.result?'<div class="action-result">'+esc(p.result)+'</div>':'';}
