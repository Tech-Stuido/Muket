import fs from 'node:fs';import {randomInt} from 'node:crypto';
export const mukes=JSON.parse(fs.readFileSync(new URL('../../shared/mukes.json',import.meta.url)));export const packs=JSON.parse(fs.readFileSync(new URL('../../shared/packs.json',import.meta.url)));export const byId=new Map(mukes.map(x=>[x.id,x]));
export function available(p,u={},now=new Date()){const month=now.getUTCMonth()+1,date=now.toISOString().slice(5,10);return p.category==='market'||p.category==='seasonal'&&p.months.includes(month)||p.category==='one-day'&&p.date===date||p.category==='hidden'&&(u.bestStreak||0)>=p.streak;}
export function draw(p,rng=()=>randomInt(1_000_000_000)/1_000_000_000){let n=rng()*100;for(const x of p.items){n-=x.rate;if(n<0)return byId.get(x.mukeId);}return byId.get(p.items.at(-1).mukeId);}
