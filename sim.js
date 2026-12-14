// The simulation: pure functions, no screen and no database. Every screen runs the same maths on the same answers.
import {NATIONS,ROUNDS,MOTION_FX,MOVES,DILEMMA,GOODS,NEEDS,MARKET,SESSION} from './data.js';

export const KEYS=NATIONS.map(n=>n.k);
const IDX={res:0,pres:1,all:2,infra:3,pros:4,well:5};
export const nameOf=k=>(NATIONS.find(n=>n.k===k)||{n:k}).n;

// Timeline in game minutes (Week 12): open, crisis 1, crisis 2, a break, the Grand Bazaar, crisis 3, close.
export const BREAK_AFTER=1; // the break and the Bazaar come after this crisis (0-based)
const CRISIS=[['news',3,'Breaking news'],['cabinet',20,'Cabinet session'],['answer',4,'Submit your answers'],['reveal',4,'The reveal']];
export const stakes=r=>((SESSION||[])[r]||{}).stakes||1;
export const twistAt=r=>((SESSION||[])[r]||{}).twistAt||10;
export const PHASES=(()=>{
  const p=[{k:'open',r:-1,d:10,t:'The Assembly convenes'}];
  ROUNDS.forEach((_,r)=>{
    CRISIS.forEach(([k,d,t])=>p.push({k,r,d:k==='cabinet'&&SESSION&&SESSION[r]?SESSION[r].cabinet:d,t}));
    if(r===BREAK_AFTER)p.push({k:'break',r,d:15,t:'Break'},{k:'market',r,d:15,t:'The Grand Bazaar'},{k:'marketreveal',r,d:3,t:'The Bazaar closes'});
  });
  p.push({k:'close',r:ROUNDS.length-1,d:10,t:'The Assembly rises'});
  let s=0;p.forEach(x=>{x.s=s;s+=x.d});
  return p;
})();
export const TOTAL=PHASES.reduce((a,p)=>a+p.d,0);
export const TWIST_AT=10; // minutes into the Cabinet session
export const revealStart=r=>PHASES.find(p=>p.k==='reveal'&&p.r===r).s;

export function phaseAt(el){
  if(el<0)return {k:'wait',r:-1,s:0,d:0,t:'Waiting to begin'};
  if(el>=TOTAL)return {k:'end',r:ROUNDS.length-1,s:TOTAL,d:0,t:'The Assembly has risen'};
  return PHASES.find(p=>el>=p.s&&el<p.s+p.d);
}
export const canAnswer=p=>['news','cabinet','answer'].includes(p.k);

export function parseFx(str){
  return String(str||'').trim().split(/\s+/).filter(Boolean).map(t=>{const[s,v]=t.split(':');const[a,b]=s.split('.');return b?[IDX[b],+v,a]:[IDX[a],+v,null]}).filter(([i,v])=>i!=null&&!isNaN(v));
}

// answers: {nation: {motion:0|1, move:0-3, partner:'nation'|'', dilemma:0-2, solution, fac}}
export function roundResult(r,answers){
  answers=answers||{};
  const got=KEYS.filter(k=>answers[k]);
  const back=got.filter(k=>answers[k].motion===0);
  const opp=got.filter(k=>answers[k].motion===1);
  const passed=back.length>=5;
  const fx=[];
  const add=(k,i,v,why)=>{if(i!=null&&v)fx.push({k,i,v,why})};
  (passed?MOTION_FX[r].pass(back):MOTION_FX[r].fail(back)).forEach(([k,s,v,why])=>add(k,IDX[s],v,why));
  const noms={};const mutual=[];
  got.forEach(k=>{
    const a=answers[k];
    const mv=MOVES[r][a.move];
    if(mv)parseFx(mv[1]).forEach(([i,v,t])=>t&&t!==k?add(t,i,v,`${nameOf(k)}: ${mv[0]}`):add(k,i,v,mv[0]));
    const dl=DILEMMA[r][k]&&DILEMMA[r][k][1][a.dilemma];
    if(dl)parseFx(dl[1]).forEach(([i,v,t])=>t&&t!==k?add(t,i,v,`${nameOf(k)}: ${dl[0]}`):add(k,i,v,dl[0]));
    if(a.partner&&a.partner!==k&&KEYS.includes(a.partner)){
      noms[a.partner]=(noms[a.partner]||0)+1;
      const b=answers[a.partner];
      if(b&&b.partner===k&&k<a.partner)mutual.push([k,a.partner]);
    }
  });
  Object.entries(noms).forEach(([k,n])=>add(k,IDX.pres,Math.min(2,n),`trusted by ${n} nation${n>1?'s':''}`));
  mutual.forEach(([a,b])=>{add(a,IDX.all,1,`pact with ${nameOf(b)}`);add(b,IDX.all,1,`pact with ${nameOf(a)}`)});
  KEYS.filter(k=>!answers[k]).forEach(k=>{add(k,IDX.pres,-1,'an empty chair');add(k,IDX.well,-1,'a government that said nothing')});
  const m=stakes(r);if(m!==1)fx.forEach(f=>{f.v=Math.round(f.v*m)});
  const per={};
  KEYS.forEach(k=>{const c=fx.filter(f=>f.k===k);per[k]={changes:c,net:c.reduce((a,f)=>a+f.v,0)}});
  return {r,passed,back,opp,got,fx,per,mutual,noms};
}

// Roll call: every empty ministry costs its own stat, once, when crisis 1 breaks.
export const ROLL_AT=PHASES.find(p=>p.k==='news'&&p.r===0).s;
export const ROLL_PENALTY=0; // Week 13: switched off (strike day). Set back to 2 next term.
export const rollOf=(joined,k)=>{const r=joined&&joined[k]&&joined[k].roll;return [0,1,2,3,4,5].map(i=>!!(r&&r[i]))};
export function standings(base,allAnswers,manual,el,joined){
  const v={};KEYS.forEach(k=>v[k]=(base&&base[k]?base[k]:[60,60,60,60,60,60]).map(Number));
  if(el>=ROLL_AT)KEYS.forEach(k=>rollOf(joined,k).forEach((here,i)=>{if(!here)v[k][i]-=ROLL_PENALTY}));
  ROUNDS.forEach((_,r)=>{if(el>=revealStart(r))roundResult(r,(allAnswers||{})['r'+r]).fx.forEach(f=>v[f.k][f.i]+=f.v)});
  if(el>=MARKET_END)marketResult(allAnswers).fx.forEach(f=>v[f.k][f.i]+=f.v);
  Object.values(manual||{}).forEach(m=>{if(v[m.k]&&m.i>=0&&m.i<6)v[m.k][m.i]+=Number(m.v)||0});
  return v;
}
export const total=a=>a.reduce((x,y)=>x+y,0);

// ---------- The Grand Bazaar
// A deal lives at answers/d-{seller}-{buyer}: the seller's laptop writes {seller:{price,code,pin,at}},
// the buyer's laptop writes {buyer:{code,pin,at}} with the code it was given at the seller's table.
export const MARKET_END=(PHASES.find(p=>p.k==='marketreveal')||{s:Infinity}).s;
export const crateOf=k=>Object.keys(GOODS).find(g=>GOODS[g].from===k);
export function marketResult(allAnswers){
  const A=allAnswers||{},deals=[];
  Object.keys(A).filter(x=>x.startsWith('d-')).forEach(id=>{
    const [,seller,buyer]=id.split('-'),o=A[id]||{},sv=o[seller],bv=o[buyer];
    if(!sv||!KEYS.includes(seller)||!KEYS.includes(buyer)||seller===buyer)return;
    const good=crateOf(seller),ok=!!(bv&&String(bv.code)===String(sv.code)&&(NEEDS[buyer]||[]).includes(good));
    deals.push({id,seller,buyer,good,price:Math.max(0,Math.min(MARKET.maxPrice,Number(sv.price)||0)),code:sv.code,sealed:ok,at:Math.max(sv.at||0,(bv&&bv.at)||0)});
  });
  const sealed=deals.filter(d=>d.sealed).sort((a,b)=>a.at-b.at),done=[],sold={},got={};
  sealed.forEach(d=>{if(sold[d.seller]||(got[d.buyer]||[]).includes(d.good))return;sold[d.seller]=d;(got[d.buyer]=got[d.buyer]||[]).push(d.good);done.push(d)});
  const fx=[],add=(k,s,v,why)=>{if(v)fx.push({k,i:IDX[s],v,why})};
  done.forEach(d=>{const g=GOODS[d.good];
    add(d.buyer,g.s,MARKET.gain,`bought ${g.n.toLowerCase()} from ${nameOf(d.seller)}`);
    if(d.price){add(d.buyer,'pros',-d.price,`paid ${nameOf(d.seller)} ${d.price}`);add(d.seller,'pros',d.price,`sold its crate to ${nameOf(d.buyer)}`)}
    add(d.seller,'all',1,`a deal with ${nameOf(d.buyer)}`)});
  KEYS.forEach(k=>{(NEEDS[k]||[]).forEach(g=>{if(!(got[k]||[]).includes(g))add(k,GOODS[g].s,MARKET.shortage,`no ${GOODS[g].n.toLowerCase()}`)});
    if(!sold[k])add(k,'pros',MARKET.unsold,'its crate went unsold')});
  return {deals,done,sold,got,fx};
}
