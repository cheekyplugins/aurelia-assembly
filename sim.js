// The simulation: pure functions, no screen and no database. Every screen runs the same maths on the same answers.
import {NATIONS,ROUNDS,MOTION_FX,MOVES,DILEMMA} from './data.js';

export const KEYS=NATIONS.map(n=>n.k);
const IDX={res:0,pres:1,all:2,infra:3,pros:4,well:5};
export const nameOf=k=>(NATIONS.find(n=>n.k===k)||{n:k}).n;

// Timeline in game minutes: 10 to open, four crises of 25, 10 to close.
export const PHASES=(()=>{
  const p=[{k:'open',r:-1,d:10,t:'The Assembly convenes'}];
  ROUNDS.forEach((_,r)=>p.push(
    {k:'news',r,d:2,t:'Breaking news'},
    {k:'cabinet',r,d:15,t:'Cabinet session'},
    {k:'answer',r,d:4,t:'Submit your answers'},
    {k:'reveal',r,d:4,t:'The reveal'}));
  p.push({k:'close',r:3,d:10,t:'The Assembly rises'});
  let s=0;p.forEach(x=>{x.s=s;s+=x.d});
  return p;
})();
export const TOTAL=PHASES.reduce((a,p)=>a+p.d,0);
export const TWIST_AT=8; // minutes into the Cabinet session
export const revealStart=r=>PHASES.find(p=>p.k==='reveal'&&p.r===r).s;

export function phaseAt(el){
  if(el<0)return {k:'wait',r:-1,s:0,d:0,t:'Waiting to begin'};
  if(el>=TOTAL)return {k:'end',r:3,s:TOTAL,d:0,t:'The Assembly has risen'};
  return PHASES.find(p=>el>=p.s&&el<p.s+p.d);
}
export const canAnswer=p=>['news','cabinet','answer'].includes(p.k);

export function parseFx(str){
  return String(str||'').trim().split(/\s+/).filter(Boolean).map(t=>{const[s,v]=t.split(':');return [IDX[s],+v]}).filter(([i,v])=>i!=null&&!isNaN(v));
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
    if(mv)parseFx(mv[1]).forEach(([i,v])=>add(k,i,v,mv[0]));
    const dl=DILEMMA[r][k]&&DILEMMA[r][k][1][a.dilemma];
    if(dl)parseFx(dl[1]).forEach(([i,v])=>add(k,i,v,dl[0]));
    if(a.partner&&a.partner!==k&&KEYS.includes(a.partner)){
      noms[a.partner]=(noms[a.partner]||0)+1;
      const b=answers[a.partner];
      if(b&&b.partner===k&&k<a.partner)mutual.push([k,a.partner]);
    }
  });
  Object.entries(noms).forEach(([k,n])=>add(k,IDX.pres,Math.min(2,n),`trusted by ${n} nation${n>1?'s':''}`));
  mutual.forEach(([a,b])=>{add(a,IDX.all,1,`pact with ${nameOf(b)}`);add(b,IDX.all,1,`pact with ${nameOf(a)}`)});
  KEYS.filter(k=>!answers[k]).forEach(k=>{add(k,IDX.pres,-1,'an empty chair');add(k,IDX.well,-1,'a government that said nothing')});
  const per={};
  KEYS.forEach(k=>{const c=fx.filter(f=>f.k===k);per[k]={changes:c,net:c.reduce((a,f)=>a+f.v,0)}});
  return {r,passed,back,opp,got,fx,per,mutual,noms};
}

// Roll call: every empty ministry costs its own stat, once, when crisis 1 breaks.
export const ROLL_AT=PHASES.find(p=>p.k==='news'&&p.r===0).s;
export const ROLL_PENALTY=2;
export const rollOf=(joined,k)=>{const r=joined&&joined[k]&&joined[k].roll;return [0,1,2,3,4,5].map(i=>!!(r&&r[i]))};
export function standings(base,allAnswers,manual,el,joined){
  const v={};KEYS.forEach(k=>v[k]=(base&&base[k]?base[k]:[60,60,60,60,60,60]).map(Number));
  if(el>=ROLL_AT)KEYS.forEach(k=>rollOf(joined,k).forEach((here,i)=>{if(!here)v[k][i]-=ROLL_PENALTY}));
  ROUNDS.forEach((_,r)=>{if(el>=revealStart(r))roundResult(r,(allAnswers||{})['r'+r]).fx.forEach(f=>v[f.k][f.i]+=f.v)});
  Object.values(manual||{}).forEach(m=>{if(v[m.k]&&m.i>=0&&m.i<6)v[m.k][m.i]+=Number(m.v)||0});
  return v;
}
export const total=a=>a.reduce((x,y)=>x+y,0);
