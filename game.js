// The Assembly of the Coast: screens and the live link. Content lives in data.js, scoring in sim.js.
import {initializeApp} from 'https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js';
import {getDatabase,ref,set,update,onValue,push,remove,get,serverTimestamp} from 'https://www.gstatic.com/firebasejs/10.12.2/firebase-database.js';
import {NATIONS,STATS,SHORT,BASE,ROUNDS,CARRY,MOVES,DILEMMA,TECHNIQUES,OBSERVE,GOODS,NEEDS,MARKET,POLLS,WEEK,SESSION,JOKES} from './data.js';
import * as S from './sim.js';

const firebaseConfig={
  apiKey:"AIzaSyDuT9i-W6-0iT1QNfmWsDhpQau_beaQTDk",
  authDomain:"aurelia-assembly.firebaseapp.com",
  databaseURL:"https://aurelia-assembly-default-rtdb.europe-west1.firebasedatabase.app",
  projectId:"aurelia-assembly",
  storageBucket:"aurelia-assembly.firebasestorage.app",
  messagingSenderId:"865688064877",
  appId:"1:865688064877:web:7e16dd26a28539abc80064"
};
const db=getDatabase(initializeApp(firebaseConfig));
let offset=0;
onValue(ref(db,'.info/serverTimeOffset'),s=>{offset=Number(s.val())||0});
const now=()=>Date.now()+offset;

const $=s=>document.querySelector(s);
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const LS={get(k,d){try{const v=localStorage.getItem('assembly-'+k);return v==null?d:JSON.parse(v)}catch(e){return d}},
          set(k,v){try{localStorage.setItem('assembly-'+k,JSON.stringify(v))}catch(e){}},
          del(k){try{localStorage.removeItem('assembly-'+k)}catch(e){}}};
const nm=S.nameOf;
const KEYS=S.KEYS;
const JOIN_URL=location.origin+location.pathname.replace(/index\.html$/,'');

const G={role:null,code:null,nation:null,pin:null,pins:{},config:null,base:BASE,manual:{},answers:{},joined:{}};
let zenSeen=null,jokeSeen=null,manualSeen=null,refNation='',refWhy='',pollPick='0',pollQ='',pollOpts='';
let unsubs=[],lastKey='',formKey='',lastBeep=-1,sound=false,panelOpen=false,showPins=false,openAdjust=null;

function toast(msg){const t=$('#toast');t.textContent=msg;t.classList.remove('hide');clearTimeout(toast.t);toast.t=setTimeout(()=>t.classList.add('hide'),3500)}

// ---------- sound
let ac=null;
function beep(f,d,force){if(!sound&&!force)return;try{ac=ac||new (window.AudioContext||window.webkitAudioContext)();const o=ac.createOscillator(),g=ac.createGain();o.type='sine';o.frequency.value=f;o.connect(g);g.connect(ac.destination);g.gain.setValueAtTime(.25,ac.currentTime);g.gain.exponentialRampToValueAtTime(.001,ac.currentTime+d);o.start();o.stop(ac.currentTime+d)}catch(e){}}
function fanfare(){beep(523,.18);setTimeout(()=>beep(659,.18),160);setTimeout(()=>beep(784,.35),320)}

// ---------- time
function elapsed(){const c=G.config;if(!c||!c.start)return -1;return (now()-c.start)*(c.speed||1)/60000}
const fmt=s=>String(Math.floor(s/60)).padStart(2,'0')+':'+String(s%60).padStart(2,'0');

// ---------- live link
function subscribe(){
  unsubs.forEach(u=>u());unsubs=[];
  const b=`games/${G.code}`;
  const on=(p,f)=>unsubs.push(onValue(ref(db,`${b}/${p}`),s=>{f(s.val());refresh(true)},e=>toast('Connection problem: '+e.message)));
  on('config',v=>{G.config=v});
  on('base',v=>{G.base=v||BASE});
  manualSeen=null;
  on('manual',v=>{announceManual(v||{});G.manual=v||{}});
  on('answers',v=>{G.answers=v||{}});
  on('joined',v=>{G.joined=v||{}});
}

// ---------- routing
function leave(){unsubs.forEach(u=>u());unsubs=[];Object.assign(G,{role:null,code:null,nation:null,pin:null,config:null});LS.del('team');location.hash='';landing()}
function route(){
  const h=location.hash.replace('#','');
  if(h==='host')return hostSetup();
  if(h==='join')return joinScreen();
  const team=LS.get('team',null);
  if(team&&team.code){return enterTeam(team.code,team.nation,team.pin,true)}
  landing();
}
window.addEventListener('hashchange',()=>{if(!G.role)route()});

function masthead(){
  const r=$('#mastright');
  if(!G.role){r.innerHTML='';$('#mastsub').textContent='By order of the High Council of Aurelia';return}
  $('#mastsub').textContent=G.role==='host'?'Main screen · High Council':`${nm(G.nation)} · Cabinet laptop`;
  r.innerHTML=`<span class="pill gold">Game ${esc(G.code)}</span><button class="ghost small" id="leave">Leave</button>`;
}

const NUMW=['None','One','Two','Three','Four','Five'];
const numw=n=>NUMW[n].toLowerCase();

// ---------- landing
function landing(){
  G.role=null;masthead();
  $('#app').innerHTML=`<section class="hero">
    <h1>The Assembly of the Coast.</h1>
    <p>${NUMW[ROUNDS.length]} crises. Eight nations. One clock nobody can stop. Now with 40% more scandal.</p>
    <div class="choices">
      <button class="choice" id="go-host"><h2>Main screen</h2><span>For the High Council. Start a game and put it on the projector.</span></button>
      <button class="choice" id="go-join"><h2>Join as a Cabinet</h2><span>One laptop per nation. You need the game code and your nation's PIN.</span></button>
    </div></section>`;
}

// ---------- host
function hostSetup(){
  masthead();
  const saved=LS.get('host',null);
  $('#app').innerHTML=`<div class="wrap" style="max-width:760px"><div class="paper">
    <h2 style="font-size:40px">The main screen</h2>
    <p class="muted">Start a fresh game for today's class, or pick up the game this computer started earlier.</p>
    <div class="btnrow" style="margin-top:18px"><button id="newgame">Start a new game</button>
    ${saved?`<button class="ghost" style="color:var(--ink);border-color:var(--ink)" id="continue">Continue game ${esc(saved.code)}</button>`:''}</div>
    <p id="hostmsg" class="err"></p></div></div>`;
}
const LETTERS='ABCDEFGHJKLMNPQRSTUVWXYZ';
async function newGame(){
  $('#hostmsg').textContent='';
  try{
    let code='';
    for(let t=0;t<6;t++){code=Array.from({length:4},()=>LETTERS[Math.floor(Math.random()*LETTERS.length)]).join('');const ex=await get(ref(db,`games/${code}/config`));if(!ex.exists())break}
    const pins={};KEYS.forEach(k=>{pins[k]=String(1000+Math.floor(Math.random()*9000))});
    const u={config:{created:serverTimestamp(),start:0,speed:1},base:BASE};
    KEYS.forEach(k=>{u['pins/'+k]=pins[k]});
    await update(ref(db,`games/${code}`),u);
    LS.set('host',{code,pins});
    startHost(code,pins);
  }catch(e){$('#hostmsg').textContent='Could not create the game: '+e.message}
}
function startHost(code,pins){
  Object.assign(G,{role:'host',code,pins,nation:null});sound=true;
  location.hash='host';masthead();liveSkeleton();subscribe();ensurePanelButton();
}

// ---------- team
function joinScreen(){
  masthead();
  const last=LS.get('lastjoin',{});
  $('#app').innerHTML=`<div class="wrap" style="max-width:760px"><form class="paper" id="joinform">
    <h2 style="font-size:40px">Join the Assembly</h2>
    <p class="muted">One laptop per Cabinet. The code is on the main screen; your PIN is on your nation's card.</p>
    <label for="jcode">Game code</label><input id="jcode" maxlength="4" autocomplete="off" style="text-transform:uppercase;font-size:24px;letter-spacing:.2em" value="${esc(last.code||'')}">
    <label for="jnation">Your nation</label><select id="jnation"><option value="">Choose your nation</option>${NATIONS.map(n=>`<option value="${n.k}"${last.nation===n.k?' selected':''}>${n.n}, ${n.t}</option>`).join('')}</select>
    <label for="jpin">Your PIN</label><input id="jpin" inputmode="numeric" maxlength="4" autocomplete="off" style="font-size:24px;letter-spacing:.2em">
    <div class="btnrow" style="margin-top:18px"><button type="submit">Take our seat</button></div>
    <p id="joinmsg" class="err"></p></form></div>`;
}
async function enterTeam(code,nation,pin,silent){
  code=String(code||'').toUpperCase().trim();pin=String(pin||'').trim();
  const msg=t=>{const m=$('#joinmsg');if(m)m.textContent=t};
  if(!/^[A-Z]{4}$/.test(code))return silent?joinScreen():msg('The game code is four letters, shown on the main screen.');
  if(!KEYS.includes(nation))return silent?joinScreen():msg('Choose your nation.');
  if(!/^\d{4}$/.test(pin))return silent?joinScreen():msg('The PIN is four numbers.');
  try{
    const cfg=await get(ref(db,`games/${code}/config`));
    if(!cfg.exists()){if(silent){LS.del('team');return joinScreen()}return msg('No game with that code. Check the main screen.')}
    try{const p=await get(ref(db,`games/${code}/pins/${nation}`));if(p.exists()&&String(p.val())!==pin){if(silent){LS.del('team');return joinScreen()}return msg('That PIN is not right for '+nm(nation)+'.')}}catch(e){/* PINs are hidden once the security rules are on; the write below checks it */}
    await update(ref(db,`games/${code}/joined/${nation}`),{pin,at:serverTimestamp()});
  }catch(e){if(silent){LS.del('team');return joinScreen()}return msg('That PIN is not right for '+nm(nation)+', or the game is closed.')}
  LS.set('team',{code,nation,pin});LS.set('lastjoin',{code,nation});
  Object.assign(G,{role:'team',code,nation,pin});sound=false;
  location.hash='';masthead();liveSkeleton();subscribe();
}

// ---------- live screen
function liveSkeleton(){
  formKey='';lastKey='';
  $('#app').innerHTML=`<div class="wrap live">
    <section>
      <div class="phase"><div class="name" id="pname"></div><div class="steps" id="steps"></div></div>
      <div class="clock" id="clock">--:--</div>
      <div class="bar" id="bar"><i style="width:0"></i></div>
      <div id="content"></div>
      <div id="formbox"></div>
    </section>
    <aside><div class="paper board"><h2 style="font-size:30px">The standings</h2><p class="muted" id="boardnote" style="font-size:14px;margin:4px 0 12px"></p><div class="rows" id="rows"></div><div class="subs" id="subs"></div></div></aside>
  </div>`;
}

function stepsHTML(p){
  if(p.r<0||!['news','cabinet','answer','reveal'].includes(p.k))return '';
  const order=['news','cabinet','answer','reveal'],lab={news:'News',cabinet:'Cabinet',answer:'Answers',reveal:'Reveal'};
  const i=order.indexOf(p.k);
  return `<span>Crisis ${p.r+1} of ${ROUNDS.length}</span>`+order.map((k,j)=>`<span class="${j===i?'now':j<i?'done':''}">${lab[k]}</span>`).join('');
}

function newsHTML(p,noStakes){
  const R=ROUNDS[p.r],el=elapsed();
  const twist=(p.k==='cabinet'&&el-p.s>=S.twistAt(p.r))||p.k==='answer';
  let h='';
  if(p.r>0){const prev=S.roundResult(p.r-1,G.answers['r'+(p.r-1)]);h+=`<div class="carry">${esc(prev.passed?CARRY[p.r-1].pass:CARRY[p.r-1].fail)}</div>`}
  if(S.stakes(p.r)>1&&!noStakes)h+=`<div class="stakes">Double stakes: every point in this crisis counts ×${S.stakes(p.r)}</div>`;
  h+=`<div class="card news"><span class="kick">Crisis ${p.r+1} of ${ROUNDS.length} · ${esc(R.kind)}</span><h2>${esc(R.name)}</h2><p>${esc(R.news)}</p></div>`;
  if(twist)h+=`<div class="twist">Breaking: ${esc(R.twist)}</div>`;
  h+=`<div class="motion"><b>The joint motion before the Assembly</b><p style="margin:6px 0 0">${esc(R.motion)}</p><p class="rules" style="margin:8px 0 0">It passes if five or more nations back it.</p></div>`;
  return h;
}

function resultCard(k,R,i){
  const a=(G.answers['r'+R.r]||{})[k],per=R.per[k],r=R.r;
  const move=a&&MOVES[r][a.move]?MOVES[r][a.move][0]:null;
  const dl=a&&DILEMMA[r][k]&&DILEMMA[r][k][1][a.dilemma]?DILEMMA[r][k][1][a.dilemma][0]:null;
  return `<div class="res" style="animation-delay:${i*0.12}s"><div class="top"><h3>${nm(k)}</h3><span class="net ${per.net>0?'up':per.net<0?'dn':''}">${per.net>0?'+':''}${per.net}</span></div>
    ${a?`<div class="sol">“${esc(a.solution||'')}”</div><div class="muted" style="font-size:14px;margin-bottom:6px">${a.motion===0?'Backed':'Opposed'} the motion · ${esc(move||'')} · ${esc(dl||'')}${a.partner?' · turned to '+nm(a.partner):''}</div>`:'<div class="sol">An empty chair.</div>'}
    <div class="chips">${per.changes.map(c=>`<span class="${c.v>0?'up':'dn'}">${SHORT[c.i]} ${c.v>0?'+':''}${c.v}: ${esc(c.why)}</span>`).join('')}</div></div>`;
}
function verdictHTML(R){
  return `<div class="verdict ${R.passed?'pass':'fail'}"><span class="kick">Crisis ${R.r+1} · the verdict</span>
    <h2>${esc(ROUNDS[R.r].motion.split(':')[0])} ${R.passed?'passes':'fails'}, ${R.back.length} to ${R.opp.length}</h2>
    <p style="margin:8px 0 0">Backed by ${R.back.map(nm).join(', ')||'nobody'}.${R.got.length<8?` ${8-R.got.length} empty chair${8-R.got.length>1?'s':''}.`:''}${R.mutual.length?` Pacts: ${R.mutual.map(m=>nm(m[0])+' and '+nm(m[1])).join('; ')}.`:''}</p></div>`;
}

// ---------- the Grand Bazaar
const goodN=g=>GOODS[g]?GOODS[g].n:g;
function marketBoardHTML(){
  const M=S.marketResult(G.answers);
  return `<div class="card"><span class="kick">The Grand Bazaar · every nation has one crate and needs two goods</span>
  <div class="mtable">${KEYS.map(k=>{const c=S.crateOf(k),sold=M.sold[k],got=M.got[k]||[];
    return `<div class="mrow${G.role==='team'&&k===G.nation?' me':''}"><b>${nm(k)}</b><span class="crate${sold?' gone':''}">${esc(goodN(c))}${sold?` → ${nm(sold.buyer)}${sold.price?' for '+sold.price:' free'}`:''}</span><span>${(NEEDS[k]||[]).map(n=>`<i class="${got.includes(n)?'met':''}">${esc(goodN(n))}</i>`).join('')}</span></div>`}).join('')}</div>
  <p class="rules" style="margin:10px 0 0">A good you get: its stat +${MARKET.gain}. A good you still lack when the Bazaar closes: −${-MARKET.shortage}. A crate nobody buys: Prosperity ${MARKET.unsold}. The price, 0 to ${MARKET.maxPrice}, moves from the buyer’s Prosperity to the seller’s, and every sale earns the seller Alliances +1.</p></div>`;
}
function marketTeamHTML(){
  const k=G.nation,M=S.marketResult(G.answers),c=S.crateOf(k),sold=M.sold[k],got=M.got[k]||[];
  const buyers=KEYS.filter(b=>(NEEDS[b]||[]).includes(c));
  return `<div class="card news"><span class="kick">The Grand Bazaar · 15 minutes</span><h2>Send two envoys. Haggle in person.</h2>
  <p>${nm(k)} has <b>one crate of ${esc(goodN(c))}</b> to sell, and only ${buyers.map(nm).join(' and ')} need it. ${nm(k)} needs <b>${(NEEDS[k]||[]).map(goodN).join('</b> and <b>')}</b>.</p>
  <ol class="rulelist" style="font-size:16px">
    <li><b>Selling:</b> a buyer’s envoy comes to your table. Agree a price. Your laptop makes a <b>deal code</b>. Tell it to their envoy, and only to them.</li>
    <li><b>Buying:</b> your envoy haggles at the seller’s table, memorises the code, runs back and types it in here. That seals the deal.</li>
    <li>Each crate can be sold <b>once</b>. Two nations want every crate. Whoever seals first gets it.</li>
  </ol>
  <p class="rules" style="margin:8px 0 0">Our crate: ${sold?`<b>sold to ${nm(sold.buyer)}${sold.price?' for '+sold.price:', free'}</b>`:'not sold yet'}. Our needs: ${(NEEDS[k]||[]).map(n=>`${esc(goodN(n))} ${got.includes(n)?'bought':'still needed'}`).join(' · ')}.</p></div>`+marketBoardHTML();
}
function marketFormHTML(){
  const k=G.nation,c=S.crateOf(k),buyers=KEYS.filter(b=>(NEEDS[b]||[]).includes(c));
  const mine=KEYS.map(b=>{const d=(G.answers[`d-${k}-${b}`]||{})[k];return d?{b,...d}:null}).filter(Boolean);
  const sellers=KEYS.filter(s=>s!==k&&(NEEDS[k]||[]).includes(S.crateOf(s)));
  return `<div class="paper" style="margin-top:6px"><h2 style="font-size:30px">Sell our crate: ${esc(goodN(c))}</h2>
    <form id="deal" class="dealrow"><label>Buyer<select name="buyer">${buyers.map(b=>`<option value="${b}">${nm(b)}</option>`).join('')}</select></label>
      <label>Agreed price<select name="price">${Array.from({length:MARKET.maxPrice+1},(_,i)=>`<option value="${i}">${i===0?'0 (a gift)':i}</option>`).join('')}</select></label>
      <button type="submit">Make the deal code</button></form>
    ${mine.length?`<div class="codes">${mine.map(d=>`<div><span>${nm(d.b)} · price ${d.price}</span><b>${esc(d.code)}</b></div>`).join('')}</div><p class="muted" style="margin:6px 0 0">Show the code only to that nation’s envoy. A new code for the same buyer replaces the old one.</p>`:''}
    <h2 style="font-size:30px;margin-top:22px">Seal a purchase</h2>
    <form id="accept" class="dealrow"><label>Bought from<select name="seller">${sellers.map(s=>`<option value="${s}">${nm(s)} (${esc(goodN(S.crateOf(s)))})</option>`).join('')}</select></label>
      <label>Deal code<input name="code" inputmode="numeric" maxlength="3" autocomplete="off" placeholder="3 digits"></label>
      <button type="submit">Seal the deal</button></form></div>`;
}
async function makeDeal(f){
  if(S.phaseAt(elapsed()).k!=='market'){toast('The Bazaar is closed.');return}
  const k=G.nation,fd=new FormData(f),b=fd.get('buyer'),price=Number(fd.get('price'))||0;
  if(S.marketResult(G.answers).sold[k]){toast('Your crate is already sold.');return}
  const code=String(100+Math.floor(Math.random()*900));
  try{await set(ref(db,`games/${G.code}/answers/d-${k}-${b}/${k}`),{price,code,pin:G.pin,at:serverTimestamp()});beep(880,.15,true);toast(`Deal code for ${nm(b)}: ${code}`);
    const id=`d-${k}-${b}`;G.answers=Object.assign({},G.answers,{[id]:Object.assign({},G.answers[id],{[k]:{price,code,at:Date.now()}})});
    const c=$('#formbox .codes'),f2=document.createElement('div');f2.innerHTML=marketFormHTML();const nc=f2.querySelector('.codes');if(nc){if(c)c.replaceWith(nc);else $('#deal').after(nc)}}catch(e){toast('Not sent: '+e.message)}
}
async function sealDeal(f){
  if(S.phaseAt(elapsed()).k!=='market'){toast('The Bazaar is closed.');return}
  const k=G.nation,fd=new FormData(f),s=fd.get('seller'),code=String(fd.get('code')||'').trim();
  const offer=(G.answers[`d-${s}-${k}`]||{})[s];
  if(!offer||String(offer.code)!==code){toast('That code does not match. Go back and check it with '+nm(s)+'.');return}
  const M=S.marketResult(G.answers);
  if(M.sold[s]){toast(nm(s)+'’s crate has already been sold to '+nm(M.sold[s].buyer)+'.');return}
  try{await set(ref(db,`games/${G.code}/answers/d-${s}-${k}/${k}`),{code,pin:G.pin,at:serverTimestamp()});beep(880,.2,true);toast('Sealed. The '+goodN(S.crateOf(s)).toLowerCase()+' are yours.');f.reset()}catch(e){toast('Not sent: '+e.message)}
}
function marketRevealHTML(){
  const M=S.marketResult(G.answers),rows=G.role==='team'?[G.nation]:KEYS;
  return `<div class="verdict pass"><span class="kick">The Grand Bazaar closes</span><h2>${M.done.length} of 8 crates changed hands</h2>
    <p style="margin:8px 0 0">${M.done.map(d=>`${nm(d.seller)} sold ${goodN(d.good).toLowerCase()} to ${nm(d.buyer)}${d.price?' for '+d.price:', free'}`).join('. ')||'Nobody sealed a deal.'}.</p></div>
    <div class="results"${G.role==='team'?' style="grid-template-columns:minmax(0,1fr)"':''}>${rows.map((k,i)=>{const c=M.fx.filter(f=>f.k===k),net=c.reduce((a,f)=>a+f.v,0);
      return `<div class="res" style="animation-delay:${i*0.1}s"><div class="top"><h3>${nm(k)}</h3><span class="net ${net>0?'up':net<0?'dn':''}">${net>0?'+':''}${net}</span></div><div class="chips">${c.map(f=>`<span class="${f.v>0?'up':'dn'}">${SHORT[f.i]} ${f.v>0?'+':''}${f.v}: ${esc(f.why)}</span>`).join('')}</div></div>`}).join('')}</div>`;
}

// ---------- the Council Referendum (silly votes, no effect on the game)
function pollHTML(){
  const P=G.config&&G.config.poll;if(!P)return '';
  const V=G.answers['p'+P.id]||{},counts=P.opts.map((_,i)=>KEYS.filter(k=>V[k]&&V[k].c===i).length),n=Object.keys(V).length;
  if(G.role==='team'){
    const mine=V[G.nation];
    return `<div class="card poll"><span class="kick">The Council Referendum · just for fun</span><h2>${esc(P.q)}</h2>
      ${P.open?`<div class="pollopts">${P.opts.map((o,i)=>`<button class="${mine&&mine.c===i?'picked':''}" data-vote="${i}">${esc(o)}</button>`).join('')}</div><p class="muted" style="margin:8px 0 0">${mine?'Vote cast. You can change it until the Council closes the vote.':'One vote per Cabinet.'}</p>`
      :`<p><b>The coast has spoken:</b> ${esc(P.opts[counts.indexOf(Math.max(...counts))])}.</p>`}</div>`;
  }
  const mx=Math.max(1,...counts),win=counts.indexOf(Math.max(...counts));
  return `<div class="card poll"><span class="kick">The Council Referendum · ${n} of 8 Cabinets have voted${P.open?'':' · the vote is closed'}</span><h2>${esc(P.q)}</h2>
    <div class="pollbars">${P.opts.map((o,i)=>`<div class="${!P.open&&i===win&&n?'win':''}"><span>${esc(o)}</span><i style="width:${Math.round(counts[i]/mx*100)}%"></i><b>${counts[i]}</b></div>`).join('')}</div>
    ${!P.open&&n?`<p style="margin:10px 0 0;font-size:22px"><b>The coast has spoken:</b> ${esc(P.opts[win])}.</p>`:''}</div>`;
}
async function castVote(i){
  const P=G.config&&G.config.poll;if(!P||!P.open)return;
  try{await set(ref(db,`games/${G.code}/answers/p${P.id}/${G.nation}`),{c:i,pin:G.pin,at:serverTimestamp()})}catch(e){toast('Not sent: '+e.message)}
}

// ---------- Council banners: fines and bonuses appear on every screen
// ---------- The High Council soundboard: plays on every laptop
const SFX={
  cat:{l:'Cat',e:'🐱',c:'Meow.'},horn:{l:'Air horn',e:'📯',c:'Honk.'},trombone:{l:'Sad trombone',e:'🎺',c:'Wah wah wah waaah.'},
  rimshot:{l:'Ba-dum-tss',e:'🥁',c:'Ba-dum-tss.'},crickets:{l:'Crickets',e:'🦗',c:'…'},bells:{l:'Sleigh bells',e:'🔔',c:'Jingle.'},
  hoho:{l:'Santa',e:'🎅',c:'Ho ho ho!'},mariah:{l:'Mariah mode',e:'❄️',c:''}};
const MARIAH_URL='https://www.youtube.com/results?search_query=Mariah+Carey+All+I+Want+for+Christmas+Is+You+official+video';
let sfxSeen=null;
function nz(c,D){const b=c.createBuffer(1,Math.ceil(c.sampleRate*D),c.sampleRate),d=b.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;const n=c.createBufferSource();n.buffer=b;return n}
function sfxOut(c,v=.9){const comp=c.createDynamicsCompressor();const g=c.createGain();g.gain.value=v;g.connect(comp);comp.connect(c.destination);return g}
function tone(c,out,{type='sine',f,f2,t,d,v=.5,a=.01,filt}){const o=c.createOscillator();o.type=type;o.frequency.setValueAtTime(f,t);if(f2)o.frequency.exponentialRampToValueAtTime(f2,t+d);const g=c.createGain();g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+a);g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(g);if(filt){filt.connect(out);g.connect(filt)}else g.connect(out);o.start(t);o.stop(t+d+.05);return o}
const PLAY={
  cat(c,out,t){[[0,620,1],[0.95,700,1.15]].forEach(([s,p,len])=>{const o=c.createOscillator();o.type='sawtooth';const bp=c.createBiquadFilter();bp.type='bandpass';bp.Q.value=6;const g=c.createGain();const T=t+s;
    o.frequency.setValueAtTime(p*.8,T);o.frequency.linearRampToValueAtTime(p*1.25,T+len*.35);o.frequency.linearRampToValueAtTime(p*.7,T+len);
    bp.frequency.setValueAtTime(700,T);bp.frequency.linearRampToValueAtTime(1800,T+len*.35);bp.frequency.linearRampToValueAtTime(900,T+len);
    g.gain.setValueAtTime(0,T);g.gain.linearRampToValueAtTime(.9,T+.08);g.gain.setValueAtTime(.9,T+len*.6);g.gain.linearRampToValueAtTime(0,T+len);
    o.connect(bp);bp.connect(g);g.connect(out);o.start(T);o.stop(T+len+.05)})},
  horn(c,out,t){[[0,.22],[.3,.22],[.6,1.1]].forEach(([s,d])=>[415,420,622].forEach(f=>{const o=c.createOscillator();o.type='sawtooth';o.frequency.value=f;const g=c.createGain();g.gain.setValueAtTime(0,t+s);g.gain.linearRampToValueAtTime(.22,t+s+.02);g.gain.setValueAtTime(.22,t+s+d-.03);g.gain.linearRampToValueAtTime(0,t+s+d);o.connect(g);g.connect(out);o.start(t+s);o.stop(t+s+d+.02)}))},
  trombone(c,out,t){const lp=c.createBiquadFilter();lp.type='lowpass';lp.frequency.value=1100;lp.connect(out);
    [[293.7,0,.5],[277.2,.55,.5],[261.6,1.1,.5],[246.9,1.65,1.6]].forEach(([f,s,d],i)=>{const o=c.createOscillator();o.type='sawtooth';o.frequency.value=f;if(i===3){const l=c.createOscillator();l.frequency.value=6;const lg=c.createGain();lg.gain.value=6;l.connect(lg);lg.connect(o.frequency);l.start(t+s);l.stop(t+s+d)}
      const g=c.createGain();g.gain.setValueAtTime(0,t+s);g.gain.linearRampToValueAtTime(.45,t+s+.06);g.gain.setValueAtTime(.45,t+s+d-.15);g.gain.linearRampToValueAtTime(0,t+s+d);o.connect(g);g.connect(lp);o.start(t+s);o.stop(t+s+d+.02)})},
  rimshot(c,out,t){tone(c,out,{f:220,f2:90,t,d:.25,v:.9});tone(c,out,{f:160,f2:70,t:t+.22,d:.35,v:.9});
    const n=nz(c,1.2),hp=c.createBiquadFilter();hp.type='highpass';hp.frequency.value=6500;const g=c.createGain();g.gain.setValueAtTime(.7,t+.6);g.gain.exponentialRampToValueAtTime(.001,t+1.8);n.connect(hp);hp.connect(g);g.connect(out);n.start(t+.6);n.stop(t+1.8)},
  crickets(c,out,t){for(let k=0;k<6;k++){const T=t+k*.75+Math.random()*.1;for(let j=0;j<3;j++)tone(c,out,{f:4400,t:T+j*.07,d:.05,v:.25,a:.005})}},
  bells(c,out,t){for(let s=0;s<2.8;s+=.11){const T=t+s+Math.random()*.03;const n=nz(c,.12),hp=c.createBiquadFilter();hp.type='highpass';hp.frequency.value=7000;const g=c.createGain();g.gain.setValueAtTime(.35,T);g.gain.exponentialRampToValueAtTime(.001,T+.12);n.connect(hp);hp.connect(g);g.connect(out);n.start(T);n.stop(T+.13);
    tone(c,out,{f:2500+Math.random()*2500,t:T,d:.25,v:.08,a:.002})}},
  hoho(c,out,t){if(!window.speechSynthesis)return;try{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance('Ho! Ho! Ho! Merry Christmas, ministers!');const v=zenVoice();if(v)u.voice=v;u.pitch=.1;u.rate=.75;speechSynthesis.speak(u)}catch(e){}},
  mariah(c,out,t){PLAY.bells(c,out,t)}
};
function playSfx(k){const c=actx();const S_=SFX[k];if(!S_)return;
  if(c&&c.state==='running'&&PLAY[k]){try{PLAY[k](c,sfxOut(c),c.currentTime+.03)}catch(e){}}
  document.querySelectorAll('.sfxpop,.defrost').forEach(x=>x.remove());
  if(k==='mariah'){document.body.insertAdjacentHTML('beforeend',`<div class="defrost">${Array.from({length:60},()=>`<i style="left:${Math.random()*100}%;animation-delay:${-Math.random()*6}s;animation-duration:${4+Math.random()*4}s;font-size:${12+Math.random()*22}px">❄</i>`).join('')}<div class="defrostcard"><span class="kick">Breaking news</span><b>Mariah Carey has defrosted.</b><small>It is officially Christmas in Aurelia.</small></div></div>`);setTimeout(()=>$('.defrost')?.remove(),14000);return}
  document.body.insertAdjacentHTML('beforeend',`<div class="sfxpop"><span>${S_.e}</span><b>${esc(S_.c)}</b></div>`);setTimeout(()=>$('.sfxpop')?.remove(),2600);
}
function announceSfx(){const X=G.config&&G.config.sfx;if(!X){if(sfxSeen===null)sfxSeen=0;return}
  if(X.id===sfxSeen)return;const first=sfxSeen===null;sfxSeen=X.id;if(first)return;if(now()-X.id<10000)playSfx(X.k)}

// ---------- The Mindful Moment: three minutes of calm, then the Minister for Wellbeing (sound on every laptop)
const ZEN_LEN=185,ZEN_FADE=150,ZEN_FART=166;
const ZEN_SCRIPT=[[1,'Welcome to your mindful moment, by order of the High Council.'],[10,'Close your eyes. Sit comfortably.'],[19,'Breathe in, slowly… and breathe out.'],[30,'Let your shoulders drop.'],[40,'Let go of your action plan.'],[50,'Let go of the Round-Up.'],[60,'Let go of your scores. They are only numbers.'],[71,'Breathe in… and out.'],[82,'Let go of Larenne.'],[93,'Imagine the coast of Aurelia. The waves. The gentle sea breeze.'],[106,'Breathe in… and out.'],[117,'Feel the peace of the Assembly.'],[128,'Nothing can disturb you now.'],[139,'Now, let us sit together… in perfect silence.']];
let zen=null,AC_=null;
function actx(){const A=window.AudioContext||window.webkitAudioContext;if(!A)return null;if(!AC_||AC_.state==='closed')AC_=new A();if(AC_.state==='suspended')AC_.resume().catch(()=>{});return AC_}
function unlockAudio(){actx();try{if(window.speechSynthesis){const u=new SpeechSynthesisUtterance(' ');u.volume=0;speechSynthesis.speak(u)}}catch(e){}}
['pointerdown','keydown'].forEach(ev=>document.addEventListener(ev,unlockAudio,{once:true,passive:true}));
function zenVoice(){const v=(window.speechSynthesis&&speechSynthesis.getVoices())||[];const pick=n=>v.find(x=>n.test(x.name));return pick(/Google UK English Female|Serena|Kate|Martha|Stephanie|Sonia|Libby|Hazel/)||v.find(x=>/en-GB/i.test(x.lang))||v.find(x=>/^en/i.test(x.lang))||null}
function zenSay(t){if(!window.speechSynthesis)return;try{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(t.replace(/…/g,', '));const v=zenVoice();if(v){u.voice=v;u.lang=v.lang}else u.lang='en-GB';u.rate=.78;u.pitch=.9;u.volume=1;speechSynthesis.speak(u)}catch(e){}}
function zenOverlay(){
  return `<div class="zen" id="zen"><div class="zencircle"></div><p class="zentext" id="zentext">Close your eyes.</p><p class="zensub">${G.role==='host'?'A mindful moment, by order of the High Council':'Turn your volume up. Then close your eyes.'}</p><button class="zentap" id="zentap" hidden>Tap to switch the sound on</button>${G.role==='host'?'<button class="ghost small zenclose" data-act="zenclose">End</button>':''}</div>`;
}
function zenStart(at){
  zenStop();document.body.insertAdjacentHTML('beforeend',zenOverlay());
  zen={at,timers:[],nodes:[],fired:false};
  const el=()=>(now()-at)/1000,later=(s,fn)=>{const d=(s-el())*1000;if(d>=0)zen.timers.push(setTimeout(fn,d))};
  const past=ZEN_SCRIPT.filter(([s])=>s<=el()).pop();if(past)$('#zentext').textContent=past[1];
  ZEN_SCRIPT.forEach(([s,t])=>later(s,()=>{const e=$('#zentext');if(e)e.textContent=t;zenSay(t)}));
  later(ZEN_FADE+2,()=>{const e=$('#zentext');if(e)e.textContent='Stillness…'});
  later(ZEN_FART,zenFart);
  zen.timers.push(setTimeout(zenStop,Math.max(0,ZEN_LEN-el())*1000));
  zenMusic();
  setTimeout(()=>{const c=actx();const b=$('#zentap');if(b&&c&&c.state!=='running'){b.hidden=false;b.onclick=()=>{unlockAudio();c.resume().then(()=>{b.hidden=true;if(zen&&!zen.out)zenMusic()})}}},600);
}
function zenStop(){
  try{window.speechSynthesis&&speechSynthesis.cancel()}catch(e){}
  if(!zen){$('#zen')?.remove();return}
  zen.timers.forEach(t=>{clearInterval(t);clearTimeout(t)});
  try{zen.nodes.forEach(n=>{try{n.stop()}catch(e){}});zen.out&&zen.out.disconnect()}catch(e){}
  zen=null;$('#zen')?.remove();
}
function zenMusic(){
  const c=actx();if(!c||c.state!=='running'||!zen)return;
  const out=c.createGain();zen.out=out;out.gain.value=0;out.connect(c.destination);
  const t0=c.currentTime,e=(now()-zen.at)/1000,fadeIn=Math.max(0,ZEN_FADE-e);
  out.gain.linearRampToValueAtTime(.5,t0+4);if(fadeIn>0)out.gain.setValueAtTime(.5,t0+fadeIn);out.gain.linearRampToValueAtTime(0,t0+fadeIn+10);
  // warm pad
  [[110,0],[164.8,.3],[220,.6],[277.2,.9],[329.6,1.2]].forEach(([f,ph])=>{const o=c.createOscillator();o.type='sine';o.frequency.value=f;
    const g=c.createGain();g.gain.value=.12;const l=c.createOscillator();l.frequency.value=.06+ph*.04;const lg=c.createGain();lg.gain.value=.08;l.connect(lg);lg.connect(g.gain);
    o.connect(g);g.connect(out);o.start();l.start();zen.nodes.push(o,l)});
  // soft singing-bowl chimes on a pentatonic scale
  const notes=[440,493.9,554.4,659.3,740,880];
  for(let s=3;s<fadeIn;s+=5+Math.random()*4){const f=notes[Math.floor(Math.random()*notes.length)],ts=t0+s;
    [1,2.76].forEach((m,i)=>{const o=c.createOscillator();o.type='sine';o.frequency.value=f*m;const g=c.createGain();g.gain.setValueAtTime(0,ts);g.gain.linearRampToValueAtTime(i?.03:.12,ts+.02);g.gain.exponentialRampToValueAtTime(.0001,ts+6);o.connect(g);g.connect(out);o.start(ts);o.stop(ts+6.1);zen.nodes.push(o)})}
}
function zenFart(){
  if(!zen||zen.fired)return;zen.fired=true;zen.timers.forEach(t=>clearTimeout(t));zen.timers=[setTimeout(zenStop,20000)];
  try{window.speechSynthesis&&speechSynthesis.cancel()}catch(e){}
  const c=actx();if(zen.out&&c){zen.out.gain.cancelScheduledValues(c.currentTime);zen.out.gain.setTargetAtTime(0,c.currentTime,.05)}
  const e=$('#zentext');if(e)e.textContent='Stillness…';setTimeout(fart,900);
}
function fart(){
  const c=actx();if(!c)return;
  const t=c.currentTime+.05,D=2.6;
  const comp=c.createDynamicsCompressor();comp.threshold.value=-20;comp.ratio.value=6;const master=c.createGain();master.gain.value=1.8;master.connect(comp);comp.connect(c.destination);
  const lp=c.createBiquadFilter();lp.type='lowpass';lp.frequency.setValueAtTime(900,t);lp.frequency.linearRampToValueAtTime(380,t+D);lp.Q.value=4;lp.connect(master);
  const o=c.createOscillator();o.type='sawtooth';const amp=c.createGain();amp.gain.value=0;o.connect(amp);amp.connect(lp);
  let f=118;for(let s=0;s<D;s+=.035){f=Math.max(48,f*(.985+Math.random()*.02)-0.4);o.frequency.setValueAtTime(f+Math.random()*18,t+s)}
  for(let s=0,on=true;s<D;s+=.018+Math.random()*.03,on=!on){const env=s<.08?s/.08:s>D-.5?Math.max(0,(D-s)/.5):1;amp.gain.setValueAtTime(on?.9*env:.12*env,t+s)}
  amp.gain.setValueAtTime(0,t+D);
  const nb=c.createBuffer(1,c.sampleRate*D,c.sampleRate),d=nb.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=(Math.random()*2-1)*.5;
  const n=c.createBufferSource();n.buffer=nb;const bp=c.createBiquadFilter();bp.type='bandpass';bp.frequency.value=300;bp.Q.value=.8;const ng=c.createGain();ng.gain.setValueAtTime(.35,t);ng.gain.linearRampToValueAtTime(0,t+D);n.connect(bp);bp.connect(ng);ng.connect(lp);
  const sq=c.createOscillator();sq.type='square';const sg=c.createGain();sg.gain.value=0;sq.frequency.setValueAtTime(210,t+D);sq.frequency.linearRampToValueAtTime(320,t+D+.25);sg.gain.setValueAtTime(.25,t+D);sg.gain.linearRampToValueAtTime(0,t+D+.28);sq.connect(sg);sg.connect(lp);
  o.start(t);o.stop(t+D+.05);n.start(t);n.stop(t+D);sq.start(t+D);sq.stop(t+D+.3);
  setTimeout(()=>{const el=$('#zentext');if(el){el.innerHTML='The High Council apologises.<br><small>That was the Minister for Wellbeing.</small>';$('#zen')?.classList.add('after')}
    setTimeout(()=>zenSay('The High Council apologises. That was the Minister for Wellbeing.'),600)},(D+.6)*1000);
}
document.addEventListener('keydown',e=>{
  if(!zen||G.role!=='host')return;
  if(e.key==='f'||e.key==='F'){e.preventDefault();if(!zen.fired){const at=zen.at;zenFart();update(ref(db,`games/${G.code}/config/zen`),{fart:now(),at,id:at}).catch(()=>{})}}
  if(e.key==='Escape'){zenStop();remove(ref(db,`games/${G.code}/config/zen`)).catch(()=>{})}
});
function announceZen(){
  const Z=G.config&&G.config.zen;
  if(!Z){if(zenSeen===null)zenSeen=0;else if(zen){zenSeen=0;zenStop()}return}
  if(Z.id!==zenSeen){const first=zenSeen===null;zenSeen=Z.id;
    if((now()-Z.at)/1000<ZEN_LEN&&!(first&&G.role==='host'))zenStart(Z.at)}
  if(Z.fart&&zen&&!zen.fired&&zen.at===Z.at)zenFart();
}

function crackerHTML(i){const j=JOKES[i%JOKES.length];return `<span class="kick">Christmas cracker</span><b>${esc(j[0])}</b><span class="punch">${esc(j[1])}</span>`}
function announceJoke(){
  const J=G.config&&G.config.joke;if(!J){if(jokeSeen===null)jokeSeen=0;return}
  if(jokeSeen===null){jokeSeen=J.id;santaSays(J.i,true);return}
  if(J.id===jokeSeen)return;jokeSeen=J.id;
  document.querySelector('.banner.cracker')?.remove();
  const b=document.createElement('div');b.className='banner cracker';b.innerHTML=crackerHTML(J.i);document.body.appendChild(b);
  beep(1320,.12,true);setTimeout(()=>{b.classList.add('reveal');beep(660,.12,true);setTimeout(()=>beep(880,.2,true),140)},4500);setTimeout(()=>b.remove(),12000);
  santaSays(J.i);
}
let santaT=0;
function santaSays(i,quiet){const s=$('#santa-says');if(!s)return;const j=JOKES[i%JOKES.length];s.innerHTML=`<b>${esc(j[0])}</b><span>${esc(j[1])}</span>`;if(quiet)return;const sa=s.parentElement;sa.classList.add('talking');clearTimeout(santaT);santaT=setTimeout(()=>sa.classList.remove('talking'),14000)}
function announceManual(v){
  const ks=Object.keys(v);
  if(manualSeen===null){manualSeen=new Set(ks);return}
  ks.filter(x=>!manualSeen.has(x)).forEach(x=>{manualSeen.add(x);const m=v[x];if(!m||!m.why)return;
    const b=document.createElement('div');b.className='banner '+(m.v<0?'fine':'bonus');
    b.innerHTML=`<span class="kick">${m.v<0?'A fine from the High Council':'A commendation from the High Council'}</span><b>${nm(m.k)}</b><span>${esc(m.why)} · ${STATS[m.i]} ${m.v>0?'+':''}${m.v}</span>`;
    document.body.appendChild(b);if(m.v<0)beep(220,.4,true);else beep(990,.25,true);setTimeout(()=>b.remove(),6000)});
}

function rulesHTML(){
  return `<div class="card howto"><span class="kick">How the Assembly works · ${esc(WEEK)}</span><h2>${NUMW[ROUNDS.length]} crises, a break and a market. One clock nobody can stop.</h2>
  <div class="flow">
    <div><b>3 min</b><span>Breaking news</span><small>The crisis hits every screen at once.</small></div>
    <div><b>${SESSION.map(s=>s.cabinet).join(' / ')} min</b><span>Cabinet session</span><small>Your facilitator runs it, step by step, from the card on screen. A twist lands halfway.</small></div>
    <div><b>4 min</b><span>Answers</span><small>The choices appear on your laptop. Match them to what you decided.</small></div>
    <div><b>4 min</b><span>The reveal</span><small>The Council scores every nation and the standings move.</small></div>
  </div>
  <ol class="rulelist">
    <li><b>One laptop per Cabinet.</b> It shows the crisis, your secret briefing and, later, your questions.</li>
    <li><b>A different facilitator and a different observer for every crisis.</b> The facilitator must use the technique on the card. The observer stays silent, watches, and rates the facilitator.</li>
    <li><b>Crisis 1 is hands-on:</b> brainstorm at your flipchart with sticky notes, build a prototype of your solution, then improve it.</li>
    <li><b>${SESSION.filter(s=>s.stakes>1).length?`Crises ${SESSION.map((s,i)=>s.stakes>1?i+1:0).filter(Boolean).join(' and ')} are DOUBLE STAKES:`:''}</b> ${SESSION.some(s=>s.stakes>1)?'every point won or lost counts twice.':''}</li>
    <li><b>Five decisions each time:</b> back or oppose the joint motion, your first move, who you turn to, your own dilemma, and your solution in one sentence.</li>
    <li><b>The joint motion needs five nations.</b> Name a nation that names you back and it becomes a pact.</li>
    <li><b>After crisis ${S.BREAK_AFTER+1}: a 15-minute break, then the Grand Bazaar.</b> Every nation has one crate to sell and needs two goods. Envoys walk to other tables and haggle face to face.</li>
    ${S.ROLL_PENALTY?'<li><b>Empty seats cost points.</b> Tick who is here before crisis 1 breaks. Every missing minister costs their ministry’s stat −'+S.ROLL_PENALTY+'.</li>':'<li><b>Roll call, no penalty today.</b> Because of the strike, empty seats cost nothing this week. Ministers at home can log in with your PIN and play.</li>'}
    <li><b>Phones away.</b> The Council may fine any Cabinet it catches on a phone. It may also reward a Cabinet it sees facilitating brilliantly.</li>
  </ol></div>`;
}
const facSteps=r=>(SESSION[r]&&SESSION[r].steps)||[[0,3,'Diverge',''],[3,14,'Discuss',''],[14,20,'Decide','']];
function facStep(p,el){const m=el-p.s;return facSteps(p.r).findIndex(([a,b])=>m>=a&&m<b)}
function facCardHTML(p,el){
  const i=facStep(p,el);
  const T=TECHNIQUES[p.r]||{};
  return `<div class="card faccard"><h3 class="cardtitle">The facilitator’s card</h3><div class="flow three">${facSteps(p.r).map(([a,b,t,d],j)=>`<div class="${j===i?'nowstep':j<i?'donestep':''}"><b>${t}</b><span>Minutes ${a}–${b}</span><small>${esc(d)}</small></div>`).join('')}</div>
    <p class="rules" style="margin:12px 0 0"><b>The observer</b> stays silent for the whole session and watches the facilitator: ${OBSERVE.map(o=>o.toLowerCase()).join('; ')}. In the answer window the observer rates the facilitator and gives one tip.</p></div>`;
}
function awardsData(list){
  const z=()=>Object.fromEntries(KEYS.map(k=>[k,0]));
  const noms=z(),pacts=z(),firsts=z(),empty=z();
  ROUNDS.forEach((_,r)=>{
    const A=G.answers['r'+r]||{},R=S.roundResult(r,A);
    Object.entries(R.noms).forEach(([k,n])=>noms[k]+=n);
    R.mutual.forEach(([a,b])=>{pacts[a]++;pacts[b]++});
    KEYS.forEach(k=>{if(!A[k])empty[k]++});
    const ts=KEYS.filter(k=>A[k]&&typeof A[k].at==='number').sort((a,b)=>A[a].at-A[b].at);
    if(ts.length)firsts[ts[0]]++;
  });
  const top=o=>{const m=Math.max(...Object.values(o));return m>0?KEYS.filter(k=>o[k]===m):[]};
  const riser=list.slice().sort((a,b)=>b.c-a.c)[0];
  return [
    ['The Most Trusted Nation',top(noms),'Named most often by the others'],
    ['The Grand Alliance',top(pacts),'Most pacts sealed'],
    ['The Comeback of the Year',riser&&riser.c>0?[riser.k]:[],riser?`${riser.c>0?'+':''}${riser.c} since the Assembly opened`:''],
    ['The Quickest Cabinet',top(firsts),'First to submit, most often'],
    ['The Shrewdest Trader',(()=>{const M=S.marketResult(G.answers),pr=z();M.done.forEach(d=>pr[d.seller]+=d.price);return top(pr)})(),'The best price at the Grand Bazaar'],
    ['The Empty Chair',top(empty),'Missed the most crises']
  ].filter(a=>a[1].length&&a[1].length<=2);
}
const LEARNED=[
 ['LO4','Lead Innovation in Business','Every facilitator had to run a named technique (Round Robin, Devil’s Advocate, Fist to Five) for twenty minutes, under a clock, with a twist halfway through.'],
 ['LO6','Critical Thinking and Decision-Making','You decided before you saw the options, and an observer judged how well your Cabinet reached its decision, not just what it decided.'],
 ['LO5','Team Performance and Contribution','At the Grand Bazaar your envoys negotiated face to face for their Cabinet, and two nations wanted every crate.'],
 ['LO3','Manage Innovation Projects','Three crises, each built on the last, with a market in the middle. When the twist landed, the good Cabinets changed their plan fast.'],
 ['LO7','Personal and Professional Growth','Every facilitator left with a score and a tip from their own observer. Use them in your Facilitation Portfolio.']
];
function learnedHTML(){
  return `<div class="learned"><button class="closelearn" data-act="closelearn" aria-label="Close">×</button>
  <div class="kick">The Assembly of the Coast · what you learned today</div>
  <h1>Facilitation under pressure</h1>
  <div class="lotiles">${LEARNED.map(([lo,t,d])=>`<div><b>${lo}</b><span>${t}</span><small>${d}</small></div>`).join('')}</div>
  <div class="lessons"><div><span class="kick">Three things the coast taught us</span><ol>
    <li><b>Structure beats volume.</b> A Round Robin hears the quiet minister; a Devil’s Advocate finds the hole before Halvard does.</li>
    <li><b>Scarcity changes the room.</b> When two buyers want one crate, the first to make a fair offer wins, not the loudest.</li>
    <li><b>A deal is not done until it is sealed.</b> A handshake at the table counted for nothing until the code was typed in.</li></ol></div>
  <div><span class="kick">For your Observation Note tonight</span><ol>
    <li>Which technique worked best in your Cabinet, and why?</li>
    <li>What did your observer notice that you did not?</li>
    <li>At the Bazaar, what made the other side say yes?</li></ol></div></div></div>`;
}
function finaleHTML(animate){
  const st=S.standings(G.base,G.answers,G.manual,elapsed(),G.joined);
  const list=KEYS.map(k=>({k,t:S.total(st[k]),c:S.total(st[k])-S.total(G.base[k])})).sort((a,b)=>b.t-a.t||a.k.localeCompare(b.k));
  const STEP=1.6,d=i=>animate?i*STEP:0;
  const ladder=list.slice(1).reverse().map((x,i)=>{const pos=8-i;return `<div class="lad${G.role==='team'&&x.k===G.nation?' me':''}" style="animation-delay:${d(i)}s"><span class="pos">${pos}</span><b>${nm(x.k)}</b><span class="lc ${x.c>0?'up':x.c<0?'dn':''}">${x.c>0?'+':''}${x.c}</span><span class="lt">${x.t}</span></div>`}).join('');
  const w=list[0],wd=animate?7*STEP+2.4:0;
  const conf=animate?Array.from({length:28},(_,i)=>`<i style="left:${(i*37)%100}%;animation-delay:${wd+(i%7)*0.15}s;background:${['#0071E3','#34C759','#FF9F0A','#FF375F','#BF5AF2'][i%5]}"></i>`).join(''):'';
  const aw=awardsData(list);
  return `<div class="finale"><div class="kick">The final reveal</div><h2>The High Council’s final ruling</h2><p class="xmas">Merry Christmas from the High Council of Aurelia</p>
    <p class="muted" style="margin:6px 0 18px">${NUMW[ROUNDS.length]} crises, one Bazaar, eight nations. From eighth place to first.</p>
    <div class="ladder">${ladder}</div>
    <p class="onemore" style="animation-delay:${animate?Math.max(0,wd-1.6):0}s">And one more thing…</p>
    <div class="winner" style="animation-delay:${wd}s"><div class="confetti">${conf}</div><div class="kick">Leading the coast</div><h1>${nm(w.k)}</h1><div class="score">${w.t}</div><p>${w.c>0?'+':''}${w.c} since the Assembly opened</p></div>
    ${aw.length?`<div class="awards">${aw.map((a,i)=>`<div class="award" style="animation-delay:${animate?wd+2+i*0.6:0}s"><span class="kick">${esc(a[0])}</span><b>${a[1].map(nm).join(' and ')}</b><small>${esc(a[2])}</small></div>`).join('')}</div>`:''}
    ${G.role==='host'?`<div class="btnrow" style="justify-content:center;margin-top:22px"><button data-act="learned">What did we learn today? →</button></div>`:''}<div class="card" style="margin-top:18px;animation:none">${ROUNDS.map((_,r)=>{const R=S.roundResult(r,G.answers['r'+r]);return `<p style="margin:4px 0"><b>${esc(ROUNDS[r].name)}:</b> ${esc(ROUNDS[r].motion.split(':')[0])} ${R.passed?'passed':'failed'}, ${R.back.length} to ${R.opp.length}.</p>`}).join('')}<p style="margin:4px 0"><b>The Grand Bazaar:</b> ${S.marketResult(G.answers).done.length} of 8 crates changed hands.</p></div></div>`;
}

const MINISTRIES=['Discovery','Culture','Diplomacy','Operations','Enterprise','Society'];
function rollTeamHTML(){
  const r=S.rollOf(G.joined,G.nation),n=r.filter(Boolean).length;
  return `<div class="card rollcall"><span class="kick">Roll call: before crisis 1 breaks</span><h2>Who is here for ${nm(G.nation)}?</h2>
  ${S.ROLL_PENALTY?'':'<p><b>No penalty this week</b> (strike day). Tick who is here, in the room or logged in from home.</p>'}<p style="${S.ROLL_PENALTY?'':'display:none'}">Tick every minister who is in the room. <b>Each empty seat costs its ministry’s stat ${S.ROLL_PENALTY} points</b> when the first crisis breaks: no Diplomacy minister, Alliances −${S.ROLL_PENALTY}; no Society minister, Wellbeing −${S.ROLL_PENALTY}. The roll call is shown on the main screen.</p>
  <div class="rollgrid">${MINISTRIES.map((m,i)=>`<label class="${r[i]?'here':''}"><input type="checkbox" data-roll="${i}"${r[i]?' checked':''}><b>${m}</b><small>${STATS[i]}</small></label>`).join('')}</div>
  <p class="muted" style="margin:10px 0 0">${n} of 6 here. ${n===6?'A full Cabinet.':S.ROLL_PENALTY?`Penalty if nobody else arrives: −${(6-n)*S.ROLL_PENALTY}.`:'No penalty this week.'}</p></div>`;
}
function rollHostHTML(){
  return `<div class="card"><span class="kick">${S.ROLL_PENALTY?`Roll call: each empty seat costs its ministry’s stat −${S.ROLL_PENALTY} when crisis 1 breaks`:'Roll call: no penalty this week (strike day)'}</span>
  <div class="rolltable">${KEYS.map(k=>{const r=S.rollOf(G.joined,k),n=r.filter(Boolean).length;return `<b>${nm(k)}</b><span class="${n===6?'full':n<=1?'alone':''}">${n} of 6</span><small>${n===6?'Full Cabinet':r.map((h,i)=>h?'':SHORT[i]).filter(Boolean).map(s=>S.ROLL_PENALTY?s+' −'+S.ROLL_PENALTY:s+' away').join(' · ')}</small>`}).join('')}</div></div>`;
}

function contentHTML(p){return pollHTML()+contentMain(p)}
function contentMain(p){
  const host=G.role==='host';
  if(p.k==='wait'){
    if(host){
      const joined=KEYS.filter(k=>G.joined[k]);
      return `<div class="card joinbox"><div class="kick">Open on one laptop per Cabinet</div><div class="url">${esc(JOIN_URL)}#join</div><div class="muted" style="margin:14px 0 6px">then enter the game code</div><div class="code">${esc(G.code)}</div></div>
        <div class="tiles">${NATIONS.map(n=>`<div class="tile ${G.joined[n.k]?'on':''}"><b>${n.n}</b><span class="muted">${G.joined[n.k]?'Seated':'Waiting'}</span></div>`).join('')}</div>
        <p class="muted" style="margin-top:16px">${joined.length} of 8 Cabinets seated. Open the teacher controls (bottom right) to see the PINs and start the clock.</p>`+rollHostHTML()+rulesHTML();
    }
    return `<div class="card news"><span class="kick">You are seated</span><h2>${nm(G.nation)} has taken its seat</h2><p>Wait for the High Council to start the clock. Keep this page open: your briefings and questions will appear here.</p></div>`+rollTeamHTML()+rulesHTML();
  }
  if(p.k==='open'){
    return `<div class="card news"><span class="kick">The Assembly is in session</span><h2>Choose your facilitators and observers now</h2><p>The first crisis breaks in a few minutes. Before it does, every Cabinet decides who facilitates and who observes each of the ${numw(ROUNDS.length)} crises. Nobody does either job twice.</p></div>`+(host?rollHostHTML():rollTeamHTML())+rulesHTML()+(host?'':`<div class="brief"><h3>${nm(G.nation)}: decide now</h3><p style="margin:0">${ROUNDS.map((R,r)=>`Crisis ${r+1} (technique: ${esc(TECHNIQUES[r].name)}): who facilitates, and who observes?`).join('<br>')}</p></div>`);
  }
  if(p.k==='close'||p.k==='end')return finaleHTML(p.k==='close');
  if(p.k==='break')return `<div class="card news breakcard"><span class="kick">The Assembly is adjourned</span><h2>Break: back when the clock reaches zero</h2><p>When the Assembly returns, the <b>Grand Bazaar</b> opens. Every Cabinet will send two envoys to other tables to haggle in person. Use the break to plan who goes, and what you will pay.</p></div><div class="card crackercard">${crackerHTML(Math.floor((G.config&&G.config.start||0)/1000))}</div>`+(host?marketBoardHTML():'');
  if(p.k==='market')return host?`<div class="card news"><span class="kick">The Grand Bazaar is open</span><h2>Envoys: go and haggle</h2><p>Every crate can be sold once, and two nations want each one. A deal only counts when the buyer’s envoy has run home and typed in the seller’s code.</p></div>`+marketBoardHTML():marketTeamHTML();
  if(p.k==='marketreveal')return marketRevealHTML();
  if(p.k==='reveal'){
    const R=S.roundResult(p.r,G.answers['r'+p.r]);
    if(host){const order=KEYS.slice().sort((a,b)=>R.per[b].net-R.per[a].net);return verdictHTML(R)+`<div class="results">${order.map((k,i)=>resultCard(k,R,i)).join('')}</div>`}
    return verdictHTML(R)+`<div class="results" style="grid-template-columns:minmax(0,1fr)">${resultCard(G.nation,R,0)}</div><p class="muted">Everyone's results are on the main screen.</p>`;
  }
  // news, cabinet, answer
  let h=host&&p.k==='cabinet'?(S.stakes(p.r)>1?`<div class="stakes">Double stakes: every point in this crisis counts ×${S.stakes(p.r)}</div>`:'')+facCardHTML(p,elapsed())+newsHTML(p,true):newsHTML(p);
  if(!host)h+=`<div class="brief"><h3>For ${nm(G.nation)}'s eyes only</h3><p style="margin:0">${esc(ROUNDS[p.r].b[G.nation])}</p></div>`;
  if(p.k==='cabinet'&&!host)h+=facCardHTML(p,elapsed());
  if(host&&p.k==='answer')h+=`<div class="card"><span class="kick">The answer window is open</span><p style="margin:4px 0 0">The choices are now on every Cabinet’s laptop. Answers close when the reveal begins: the green names on the right are in.</p></div>`;
  return h;
}

// ---------- team form
function draftKey(r){return `draft-${G.code}-${G.nation}-${r}`}
function prepHTML(p){
  const r=p.r,k=G.nation,d=LS.get(draftKey(r),{}),dl=DILEMMA[r][k];
  return `<form class="paper" id="answers" style="margin-top:6px">
    <h2 style="font-size:32px">${nm(k)}’s agenda for crisis ${r+1}</h2>
    <p class="muted">Decide these four things in your Cabinet session. The choices only appear when the answer window opens, so decide what you actually want, not what sounds good on a list.</p>
    <ol class="agenda">
      <li><b>The joint motion:</b> does ${nm(k)} back ${esc(ROUNDS[r].motion.split(':')[0])}?</li>
      <li><b>Our first move:</b> what does ${nm(k)} do in the first 72 hours?</li>
      <li><b>Who do we turn to first,</b> and why would they help us?</li>
      <li><b>Our own dilemma:</b> ${esc(dl[0])} What do we do?</li>
    </ol>
    <div class="q"><label for="fac" class="qt" style="margin:0">Who is facilitating this crisis?</label><div class="qs">Technique: <b>${esc(TECHNIQUES[r].name)}</b>. ${esc(TECHNIQUES[r].how)}</div><input id="fac" name="fac" maxlength="60" value="${esc(d.fac||'')}"></div>
    <div class="q"><label for="obs" class="qt" style="margin:0">Who is observing?</label><div class="qs">The observer stays silent and watches the facilitator, then rates them in the answer window.</div><input id="obs" name="obs" maxlength="60" value="${esc(d.obs||'')}"></div>
    <div class="q"><label for="sol" class="qt" style="margin:0">Your solution in one sentence</label><div class="qs">Draft it as you go. It is read out on the main screen at the reveal.</div><textarea id="sol" name="solution" rows="3" maxlength="220">${esc(d.solution||'')}</textarea></div>
    <p class="muted" style="margin:14px 0 0"><b>The answer window opens when the Cabinet session ends.</b> Your answers above are saved on this laptop.</p>
  </form>`;
}
function formHTML(p){
  if(G.role!=='team'||!S.canAnswer(p))return '';
  if(p.k!=='answer')return prepHTML(p);
  const r=p.r,k=G.nation,d=LS.get(draftKey(r),{}),sub=(G.answers['r'+r]||{})[k];
  const v=sub||d;
  const radio=(name,opts)=>`<div class="opts">${opts.map((o,i)=>`<label class="opt"><input type="radio" name="${name}" value="${i}"${String(v[name])===String(i)?' checked':''}> <span>${esc(o)}</span></label>`).join('')}</div>`;
  const dl=DILEMMA[r][k];
  return `<form class="paper" id="answers" style="margin-top:6px">
    <h2 style="font-size:32px">${nm(k)}'s answers to crisis ${r+1}</h2>
    <p class="muted">Match the choices to what your Cabinet decided. You can change and resubmit until the reveal; the last one counts.</p>
    <div class="q"><div class="qt">1. Does ${nm(k)} back the joint motion?</div><div class="qs">${esc(ROUNDS[r].motion)}</div>${radio('motion',['We back it','We oppose it'])}</div>
    <div class="q"><div class="qt">2. Your first move</div><div class="qs">What does ${nm(k)} do in the first 72 hours?</div>${radio('move',MOVES[r].map(m=>m[0]))}</div>
    <div class="q"><div class="qt">3. Who do you turn to first?</div><div class="qs">If they also name you, it becomes a pact.</div>
      <select name="partner"><option value="">Nobody: we go it alone</option>${NATIONS.filter(n=>n.k!==k).map(n=>`<option value="${n.k}"${v.partner===n.k?' selected':''}>${n.n}</option>`).join('')}</select></div>
    <div class="q"><div class="qt">4. Your own dilemma</div><div class="qs">${esc(dl[0])}</div>${radio('dilemma',dl[1].map(o=>o[0]))}</div>
    <div class="q"><label for="fac" class="qt" style="margin:0">5. Who facilitated this crisis?</label><input id="fac" name="fac" maxlength="60" value="${esc(v.fac||'')}"></div>
    <div class="q"><label for="sol" class="qt" style="margin:0">6. Your solution in one sentence</label><div class="qs">This is read out on the main screen at the reveal.</div><textarea id="sol" name="solution" rows="3" maxlength="220">${esc(v.solution||'')}</textarea></div>
    <div class="q obsbox"><div class="qt">7. The observer’s verdict</div><div class="qs">Observer: hand-over time. Rate the facilitator from 1 (not at all) to 5 (brilliantly), then give one tip.</div>
      <label class="obsname">Observer <input id="obs" name="obs" maxlength="60" value="${esc(v.obs||'')}"></label>
      ${OBSERVE.map((o,i)=>`<div class="rate"><span>${esc(o)}</span>${[1,2,3,4,5].map(n=>`<label><input type="radio" name="rate${i}" value="${n}"${v.rate&&v.rate[i]===n?' checked':''}><b>${n}</b></label>`).join('')}</div>`).join('')}
      <label class="obsname" style="margin-top:8px">One tip for the facilitator <input name="tip" maxlength="160" value="${esc(v.tip||'')}"></label></div>
    <div class="submitbar"><button type="submit">Submit to the Council</button><span class="status ${sub?'ok':''}" id="substatus">${sub?'Received by the Council. You can still change it.':'Not yet submitted.'}</span></div>
  </form>`;
}
function readForm(){
  const f=$('#answers');if(!f)return null;const fd=new FormData(f);
  const num=x=>fd.get(x)==null?null:Number(fd.get(x));
  return {motion:num('motion'),move:num('move'),dilemma:num('dilemma'),partner:fd.get('partner')||'',fac:String(fd.get('fac')||'').slice(0,60),obs:String(fd.get('obs')||'').slice(0,60),rate:OBSERVE.map((_,i)=>num('rate'+i)),tip:String(fd.get('tip')||'').slice(0,160),solution:String(fd.get('solution')||'').slice(0,220)};
}
async function submitAnswers(){
  const p=S.phaseAt(elapsed());
  if(p.k!=='answer'){toast(p.k==='reveal'?'Answers are closed for this crisis.':'The answer window is not open yet.');return}
  const a=readForm();
  if(a.motion==null||a.move==null||a.dilemma==null){toast('Answer questions 1, 2 and 4 first.');return}
  if(!a.solution.trim()){toast('Write your solution in one sentence (question 6).');return}
  try{
    await set(ref(db,`games/${G.code}/answers/r${p.r}/${G.nation}`),{...a,pin:G.pin,at:serverTimestamp()});
    const s=$('#substatus');if(s){s.textContent='Received by the Council. You can still change it.';s.className='status ok'}
    beep(880,.2,true);toast('Received by the Council.');
  }catch(e){toast('Not sent: '+e.message)}
}

// ---------- standings board (rows move smoothly when the order changes)
function updateBoard(p){
  const rowsEl=$('#rows');if(!rowsEl)return;
  const el=elapsed(),st=S.standings(G.base,G.answers,G.manual,el,G.joined);
  const list=KEYS.map(k=>({k,t:S.total(st[k]),c:S.total(st[k])-S.total(G.base[k])})).sort((a,b)=>b.t-a.t||a.k.localeCompare(b.k));
  const mx=Math.max(...list.map(x=>x.t)),mn=Math.min(...list.map(x=>x.t))-12;
  list.forEach((x,i)=>{
    let row=rowsEl.querySelector(`[data-k="${x.k}"]`);
    if(!row){row=document.createElement('div');row.className='row';row.dataset.k=x.k;row.innerHTML=`<span class="rank"></span><div><div class="nm">${nm(x.k)}</div><div class="tb"><i></i></div></div><span class="chg"></span><span class="tot"></span>`;rowsEl.appendChild(row)}
    row.style.transform=`translateY(${i*62}px)`;
    row.querySelector('.rank').textContent=i+1;
    row.querySelector('.tot').textContent=x.t;
    row.querySelector('.tb i').style.width=Math.round((x.t-mn)/Math.max(1,mx-mn)*100)+'%';
    const c=row.querySelector('.chg');c.textContent=x.c>0?'+'+x.c:x.c===0?'·':String(x.c);c.className='chg '+(x.c>0?'up':x.c<0?'dn':'zero');
    if(G.role==='team')row.querySelector('.nm').style.textDecoration=x.k===G.nation?'underline':'none';
  });
  const hidden=p.k==='reveal'&&p.r===ROUNDS.length-1;
  rowsEl.style.visibility=hidden?'hidden':'visible';
  $('#boardnote').textContent=hidden?'The final standings are revealed at the closing ceremony.':p.k==='wait'?'Starting positions: the results of the last Assembly (1 Dec).':'Change since the Assembly opened beside each total.';
  const r=p.r;
  $('#subs').innerHTML=(r>=0&&['news','cabinet','answer','reveal'].includes(p.k))?KEYS.map(k=>`<span class="${(G.answers['r'+r]||{})[k]?'in':''}">${nm(k)}</span>`).join(''):'';
}

// ---------- the render loop
function refresh(dataChanged){
  document.body.dataset.role=G.role||'';
  if(dataChanged&&G.config){announceJoke();announceZen();announceSfx()}
  if(!G.role||!$('#clock'))return;
  const el=elapsed(),p=S.phaseAt(el);
  const twist=p.k==='cabinet'&&el-p.s>=S.twistAt(p.r);
  const key=`${p.k}-${p.r}-${twist}-${p.k==='cabinet'?facStep(p,el):''}`;
  if(key!==lastKey||dataChanged){
    if(key!==lastKey&&lastKey&&p.k==='close'&&!lastKey.startsWith('close'))setTimeout(fanfare,(7*1.6+2.4)*1000);
    if(key!==lastKey&&lastKey){if(p.k==='reveal')fanfare();else{beep(660,.25);setTimeout(()=>beep(880,.35),260)}}
    lastKey=key;document.body.dataset.phase=p.k;
    $('#pname').textContent=(p.r>=0&&['news','cabinet','answer','reveal'].includes(p.k)?ROUNDS[p.r].name+' · ':'')+p.t;
    $('#steps').innerHTML=stepsHTML(p);
    $('#content').innerHTML=contentHTML(p);
    const fk=G.role==='team'&&p.k==='market'?'market':G.role==='team'&&S.canAnswer(p)?(p.k==='answer'?'ans':'prep')+p.r:'none';
    if(fk!==formKey){formKey=fk;$('#formbox').innerHTML=fk==='market'?marketFormHTML():formHTML(p)}
    else if(fk==='market'){const c=$('#formbox .codes'),fresh=document.createElement('div');fresh.innerHTML=marketFormHTML();const nc=fresh.querySelector('.codes');if(nc&&c)c.replaceWith(nc);else if(nc&&!c)$('#deal').after(nc)}
    else if(G.role==='team'&&fk!=='none'){const sub=(G.answers['r'+p.r]||{})[G.nation];const s=$('#substatus');if(s&&sub){s.textContent='Received by the Council. You can still change it.';s.className='status ok'}}
    updateBoard(p);
    const ae=document.activeElement;
    if(panelOpen&&!(ae&&$('#panel')&&$('#panel').contains(ae)&&/INPUT|TEXTAREA|SELECT/.test(ae.tagName)))renderPanel();
  }
}
function tick(){
  if(!G.role||!$('#clock'))return;
  const el=elapsed(),p=S.phaseAt(el);
  let left,len;
  if(p.k==='wait'){left=0;len=1}else if(p.k==='end'){left=0;len=1}else{left=p.s+p.d-el;len=p.d}
  const secs=Math.max(0,Math.ceil(left*60));
  const c=$('#clock');
  c.textContent=p.k==='wait'?'--:--':fmt(secs);
  const hot=!['wait','end','open','close'].includes(p.k);
  c.className='clock'+(hot&&secs<=30?' panic':hot&&secs<=120?' warn':'');
  const bar=$('#bar');bar.className='bar'+(hot&&secs<=120?' warn':'');bar.firstElementChild.style.width=(p.k==='wait'?0:Math.min(100,(1-left/len)*100))+'%';
  if(hot&&secs<=10&&secs>0&&secs!==lastBeep){lastBeep=secs;beep(1000,.07)}
  refresh(false);
}
setInterval(tick,200);

// ---------- teacher controls
function ensurePanelButton(){
  if($('#drawer'))return;
  const b=document.createElement('div');b.className='drawer';b.id='drawer';
  b.innerHTML='<button id="togglepanel">Teacher controls</button>';document.body.appendChild(b);
  const p=document.createElement('div');p.className='panel paper hide';p.id='panel';document.body.appendChild(p);
}
// ---------- results report (teacher download)
function reportHTML(){
  const el=elapsed(),st=S.standings(G.base,G.answers,G.manual,el,G.joined);
  const T=k=>S.total(st[k]),B=k=>S.total(G.base[k]);
  const rank=KEYS.slice().sort((a,b)=>T(b)-T(a)||a.localeCompare(b));
  const sg=v=>(v>0?'+':'')+v;
  const MIN=['Discovery','Culture','Diplomacy','Operations','Enterprise','Society'];
  const R=ROUNDS.map((_,r)=>S.roundResult(r,G.answers['r'+r]));
  const css=`body{font:15px/1.5 'EB Garamond',Georgia,serif;color:#16213A;max-width:900px;margin:30px auto;padding:0 20px}h1{font-size:34px;margin:0}h2{margin-top:34px;border-bottom:2px solid #C9A13B;padding-bottom:4px}h3{margin:22px 0 4px}table{border-collapse:collapse;width:100%;margin:8px 0;font-family:'Public Sans',sans-serif;font-size:13px}td,th{border:1px solid #ccc;padding:5px 7px;text-align:left;vertical-align:top}th{background:#16213A;color:#fff}.up{color:#1F6B3A;font-weight:bold}.dn{color:#9C2B22;font-weight:bold}.nation{page-break-before:always}.muted{color:#666}blockquote{margin:6px 0;padding:6px 12px;border-left:3px solid #C9A13B;background:#F7F2E6}`;
  let h=`<!DOCTYPE html><html lang="en-GB"><head><meta charset="utf-8"><title>Assembly of the Coast — results, game ${esc(G.code)}</title><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=EB+Garamond:wght@400;700&family=Public+Sans:wght@400;700&display=swap"><style>${css}</style></head><body>
  <p class="muted">By order of the High Council of Aurelia · game ${esc(G.code)} · exported ${new Date().toLocaleString('en-GB')}</p>
  <h1>The Assembly of the Coast: results</h1>
  <h2>Final standings</h2><table><tr><th>#</th><th>Nation</th><th>Start</th><th>Change</th><th>Final</th>${SHORT.map(s=>`<th>${s}</th>`).join('')}</tr>
  ${rank.map((k,i)=>`<tr><td>${i+1}</td><td><b>${nm(k)}</b></td><td>${B(k)}</td><td class="${T(k)>B(k)?'up':'dn'}">${sg(T(k)-B(k))}</td><td><b>${T(k)}</b></td>${st[k].map(v=>`<td>${v}</td>`).join('')}</tr>`).join('')}</table>
  <h2>The joint motions</h2><table><tr><th>Crisis</th><th>Motion</th><th>Result</th><th>Backed by</th><th>Opposed by</th></tr>
  ${R.filter((_,r)=>el>=S.revealStart(r)).map((x,r)=>`<tr><td>${esc(ROUNDS[r].name)}</td><td>${esc(ROUNDS[r].motion.split(':')[0])}</td><td><b>${x.passed?'Passed':'Failed'}</b> (${x.back.length}–${x.opp.length})</td><td>${x.back.map(nm).join(', ')||'—'}</td><td>${x.opp.map(nm).join(', ')||'—'}</td></tr>`).join('')}</table>`;
  rank.forEach(k=>{
    const roll=S.rollOf(G.joined,k),here=roll.filter(Boolean).length;
    h+=`<div class="nation"><h2>${nm(k)}: ${B(k)} → ${T(k)} (${sg(T(k)-B(k))})</h2>
    <h3>Roll call</h3><p>${here} of 6 ministers present. ${here===6?'A full Cabinet: no penalty.':!S.ROLL_PENALTY?'No roll-call penalty this week (strike day).':'Empty seats: '+roll.map((x,i)=>x?'':`${MIN[i]} (${STATS[i]} −${S.ROLL_PENALTY})`).filter(Boolean).join(', ')+'.'}</p>`;
    ROUNDS.forEach((rd,r)=>{
      if(el<S.revealStart(r))return;
      const a=(G.answers['r'+r]||{})[k],x=R[r],per=x.per[k];
      h+=`<h3>Crisis ${r+1}: ${esc(rd.name)} <span class="${per.net>0?'up':per.net<0?'dn':''}">${sg(per.net)}</span></h3>`;
      if(!a){h+=`<p><b>No answer submitted: an empty chair.</b></p>`}
      else{
        const mv=MOVES[r][a.move],dl=DILEMMA[r][k],dc=dl&&dl[1][a.dilemma];
        h+=`<table><tr><th style="width:30%">Decision</th><th>What ${nm(k)} chose</th></tr>
        <tr><td>Facilitator (technique: ${esc((TECHNIQUES[r]||{}).name||'')})</td><td>${esc(a.fac||'not named')}</td></tr>
        <tr><td>Observer’s verdict</td><td>${esc(a.obs||'observer not named')}${a.rate&&a.rate.some(x=>x)?': '+OBSERVE.map((o,i)=>`${esc(o)} ${a.rate[i]||'–'}/5`).join(' · '):''}${a.tip?`<br>Tip: “${esc(a.tip)}”`:''}</td></tr>
        <tr><td>Joint motion</td><td>${a.motion===0?'Backed':'Opposed'} (${x.passed?'it passed':'it failed'})</td></tr>
        <tr><td>First move</td><td>${mv?esc(mv[0]):'—'}</td></tr>
        <tr><td>Turned to</td><td>${a.partner?nm(a.partner)+(x.mutual.some(p=>p.includes(k)&&p.includes(a.partner))?' (named you back: a pact)':''):'nobody'}</td></tr>
        <tr><td>Dilemma: ${esc(dl?dl[0]:'')}</td><td>${dc?esc(dc[0]):'—'}</td></tr></table>
        ${a.solution?`<blockquote>“${esc(a.solution)}”</blockquote>`:''}`;
      }
      h+=per.changes.length?`<table><tr><th style="width:18%">Stat</th><th style="width:10%">Change</th><th>Why</th></tr>${per.changes.map(c=>`<tr><td>${STATS[c.i]}</td><td class="${c.v>0?'up':'dn'}">${sg(c.v)}</td><td>${esc(c.why)}</td></tr>`).join('')}</table>`:'<p class="muted">No change to the stats.</p>';
    });
    const man=Object.values(G.manual||{}).filter(m=>m.k===k);
    if(el>=S.MARKET_END){const M=S.marketResult(G.answers),c=M.fx.filter(f=>f.k===k),s=M.sold[k];
      h+=`<h3>The Grand Bazaar <span class="${c.reduce((a,f)=>a+f.v,0)>=0?'up':'dn'}">${sg(c.reduce((a,f)=>a+f.v,0))}</span></h3><p>Crate: ${esc(goodN(S.crateOf(k)))}, ${s?`sold to ${nm(s.buyer)} for ${s.price}`:'unsold'}. Needed: ${(NEEDS[k]||[]).map(n=>`${esc(goodN(n))} (${(M.got[k]||[]).includes(n)?'bought':'not bought'})`).join(', ')}.</p>
      <table><tr><th style="width:18%">Stat</th><th style="width:10%">Change</th><th>Why</th></tr>${c.map(f=>`<tr><td>${STATS[f.i]}</td><td class="${f.v>0?'up':'dn'}">${sg(f.v)}</td><td>${esc(f.why)}</td></tr>`).join('')}</table>`}
    if(man.length)h+=`<h3>Changes by the High Council</h3><p>${man.map(m=>`${STATS[m.i]} ${sg(m.v)}${m.why?` (${esc(m.why)})`:''}`).join(', ')}</p>`;
    h+=`</div>`;
  });
  return h+`</body></html>`;
}
function download(name,text,type){const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([text],{type}));a.download=name;document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},500)}


function renderPanel(){
  const pn=$('#panel');if(!pn)return;
  const el=elapsed(),p=S.phaseAt(el),started=G.config&&G.config.start;
  const st=S.standings(G.base,G.answers,G.manual,el,G.joined);
  pn.innerHTML=`<h3 style="margin-top:0">The clock</h3>
    ${started?`<div class="btnrow"><button class="small" data-act="plus">+1 minute</button><button class="small" data-act="minus">−1 minute</button><button class="small" data-act="next">Skip to next stage</button></div>
      <p class="muted" style="font-size:14px">Now: ${esc(p.t)}${p.r>=0&&p.k!=='close'?', crisis '+(p.r+1):''}. ${G.config.speed>1?'Preview speed: 20×.':''}</p>`
      :`<div class="btnrow"><button data-act="start">Start the Assembly now</button><button class="small ghost" style="color:var(--ink);border-color:var(--ink)" data-act="preview">Preview at 20× speed</button></div>`}
    <div class="btnrow" style="margin-top:8px"><button class="small ghost" style="color:var(--ink);border-color:var(--ink)" data-act="sound">${sound?'Sound on':'Sound off'}</button></div>
    <h3>PINs for the Cabinets</h3>
    ${showPins?`<div class="pins">${KEYS.map(k=>`<span>${nm(k)}</span><b>${esc((G.pins||{})[k]||'?')}</b>`).join('')}</div><button class="small" data-act="hidepins" style="margin-top:6px">Hide PINs</button>`:`<button class="small" data-act="showpins">Show PINs (not on the projector!)</button>`}
    <h3>The referee</h3>
    <p class="muted" style="font-size:13px;margin:0 0 6px">A banner appears on every screen.</p>
    <select id="refnation"><option value="">Choose a nation</option>${KEYS.map(k=>`<option value="${k}"${refNation===k?' selected':''}>${nm(k)}</option>`).join('')}</select>
    <input id="refwhy" placeholder="Reason (optional)" maxlength="80" style="margin-top:6px;width:100%" value="${esc(refWhy)}">
    <div class="btnrow" style="margin-top:6px"><button class="small" data-ref="phone">Phone spotted: −1</button><button class="small" data-ref="b1">Bonus +1</button><button class="small" data-ref="b2">Bonus +2</button></div>
    <h3>Christmas</h3>
    <div class="btnrow"><button class="small" data-act="cracker">Pull a Christmas cracker</button><button class="small" data-act="zen">A mindful moment (3 min)</button></div>
    <h3 style="margin:14px 0 6px">The High Council soundboard <small class="muted">(plays on every laptop)</small></h3><div class="btnrow sfxrow">${Object.entries(SFX).map(([k,x])=>`<button class="small ghost" data-act="sfx:${k}">${x.e} ${x.l}</button>`).join('')}</div>
    <p class="muted" style="font-size:13px;margin:6px 0 0">The music, voice and grand finale play on the team laptops: tell everyone to turn their volume up. Press F on this laptop to fire the finale early, Esc to end.</p>
    <h3>The Council Referendum</h3>
    ${G.config&&G.config.poll?`<p class="muted" style="font-size:13px;margin:0 0 6px">${esc(G.config.poll.q)} (${G.config.poll.open?'open':'closed'})</p><div class="btnrow">${G.config.poll.open?'<button class="small" data-act="pollclose">Close the vote</button>':''}<button class="small ghost" style="color:var(--ink);border-color:var(--ink)" data-act="pollhide">Take it off the screens</button></div>`:''}
    <select id="pollpick" style="margin-top:6px;width:100%">${POLLS.map((p,i)=>`<option value="${i}"${pollPick===String(i)?' selected':''}>${esc(p[0])}</option>`).join('')}<option value="custom"${pollPick==='custom'?' selected':''}>Write my own…</option></select>
    <div id="pollcustom" class="${pollPick==='custom'?'':'hide'}" style="margin-top:6px"><input id="pollq" placeholder="Question" maxlength="120" style="width:100%" value="${esc(pollQ)}"><textarea id="pollopts" rows="4" placeholder="One answer per line (2 to 6)" style="width:100%;margin-top:4px">${esc(pollOpts)}</textarea></div>
    <div class="btnrow" style="margin-top:6px"><button class="small" data-act="pollopen">Open this vote on every screen</button></div>
    <h3>Adjust a nation by hand</h3>
    <select id="adjnation"><option value="">Choose a nation</option>${KEYS.map(k=>`<option value="${k}"${openAdjust===k?' selected':''}>${nm(k)}</option>`).join('')}</select>
    ${openAdjust?`<div class="adjust" style="margin-top:8px">${STATS.map((s,i)=>`<div><span>${SHORT[i]} ${st[openAdjust][i]}</span><span><button class="small" data-adj="${i},-1" aria-label="${s} down">−</button><button class="small" data-adj="${i},1" aria-label="${s} up">+</button></span></div>`).join('')}</div>`:''}
    <div class="btnrow" style="margin-top:8px"><button class="small" data-act="undo"${Object.keys(G.manual||{}).length?'':' disabled'}>Undo last hand change</button></div>
    <details style="margin-top:12px"><summary style="cursor:pointer;font-weight:700">Starting stats</summary><p class="muted" style="font-size:13px">Loaded with the results of the last Assembly (1 Dec). Change any number before you start.</p>
      <div class="statgrid"><span></span>${SHORT.map(s=>`<b>${s}</b>`).join('')}${KEYS.map(k=>`<span>${nm(k)}</span>${(G.base[k]||[]).map((v,i)=>`<input aria-label="${nm(k)} ${STATS[i]}" data-base="${k},${i}" value="${v}" inputmode="numeric">`).join('')}`).join('')}</div></details>
    <h3>Results</h3><p class="muted" style="font-size:13px">Every nation’s answers, each stat change and the reason for it. Open it and print to PDF.</p>
    <div class="btnrow"><button class="small" data-act="export">Download results report</button><button class="small ghost" style="color:var(--ink);border-color:var(--ink)" data-act="exportjson">Raw data</button></div>
    <details style="margin-top:12px"><summary style="cursor:pointer;font-weight:700">Finish</summary>
      <p class="muted" style="font-size:13px">Leaving does not delete anything. This computer remembers the game, so you can continue it later.</p>
      <button class="small" data-act="leave">Leave this game</button></details>`;
}
async function setStart(start,speed){G.config=Object.assign({},G.config,speed?{start,speed}:{start});refresh(true);await update(ref(db,`games/${G.code}/config`),speed?{start,speed}:{start})}
async function referee(kind){
  refNation=$('#refnation')?.value||refNation;refWhy=$('#refwhy')?.value||'';
  if(!refNation){toast('Choose a nation first.');return}
  const why=refWhy.trim()||(kind==='phone'?'a phone in the Cabinet':'the Council liked what it saw');
  const [i,v]=kind==='phone'?[1,-1]:kind==='b1'?[1,1]:[1,2];
  await push(ref(db,`games/${G.code}/manual`),{k:refNation,i,v,why,at:serverTimestamp()}).catch(err=>toast(err.message));
  refWhy='';if($('#refwhy'))$('#refwhy').value='';
}
async function panelAction(a){
  const c=G.config||{},sp=c.speed||1,el=elapsed();
  if(a==='start'){sound=true;beep(660,.2);await setStart(now(),1)}
  if(a==='preview'){sound=true;await setStart(now(),20)}
  if(a==='plus')await setStart(c.start+60000/sp);
  if(a==='minus')await setStart(c.start-60000/sp);
  if(a==='next'){const p=S.phaseAt(el);const target=p.k==='wait'?0:p.s+p.d;await setStart(now()-target*60000/sp)}
  if(a==='sound')sound=!sound;
  if(a==='showpins')showPins=true;
  if(a==='hidepins')showPins=false;
  if(a==='undo'){const ks=Object.keys(G.manual||{}).sort();if(ks.length)await remove(ref(db,`games/${G.code}/manual/${ks[ks.length-1]}`))}
  if(a==='pollopen'){
    const pick=$('#pollpick').value;let q,opts;
    if(pick==='custom'){q=$('#pollq').value.trim();opts=$('#pollopts').value.split('\n').map(s=>s.trim()).filter(Boolean).slice(0,6)}else[q,opts]=POLLS[+pick];
    if(!q||opts.length<2){toast('Write a question and at least two answers.');return}
    await update(ref(db,`games/${G.code}/config`),{poll:{id:Date.now(),q,opts,open:true}});return}
  if(a.startsWith('sfx:')){const k=a.slice(4);if(k==='mariah')window.open(MARIAH_URL,'_blank','noopener');const id=now();sfxSeen=id;playSfx(k);await update(ref(db,`games/${G.code}/config`),{sfx:{id,k}});return}
  if(a==='zen'){const at=now();panelOpen=false;$('#panel')?.remove();zenSeen=at;zenStart(at);await update(ref(db,`games/${G.code}/config`),{zen:{id:at,at}});return}
  if(a==='zenclose'){zenStop();await remove(ref(db,`games/${G.code}/config/zen`));return}
  if(a==='cracker'){let i;do{i=Math.floor(Math.random()*JOKES.length)}while(G.config&&G.config.joke&&JOKES.length>1&&i===G.config.joke.i);await update(ref(db,`games/${G.code}/config`),{joke:{id:Date.now(),i}});return}
  if(a==='pollclose'){await update(ref(db,`games/${G.code}/config/poll`),{open:false});return}
  if(a==='pollhide'){await remove(ref(db,`games/${G.code}/config/poll`));return}
  if(a==='learned'){document.body.insertAdjacentHTML('beforeend',learnedHTML());return}
  if(a==='closelearn'){document.querySelector('.learned')?.remove();return}
  if(a==='export'){download(`assembly-results-${G.code}.html`,reportHTML(),'text/html');return}
  if(a==='exportjson'){download(`assembly-data-${G.code}.json`,JSON.stringify({code:G.code,config:G.config,base:G.base,joined:Object.fromEntries(Object.entries(G.joined||{}).map(([k,v])=>[k,{roll:v.roll||null,at:v.at}])),answers:Object.fromEntries(Object.entries(G.answers||{}).map(([r,o])=>[r,Object.fromEntries(Object.entries(o||{}).map(([k,v])=>{const {pin,...rest}=v;return [k,rest]}))])),manual:G.manual},null,2),'application/json');return}
  if(a==='leave'){panelOpen=false;$('#panel')?.remove();$('#drawer')?.remove();leave();return}
  renderPanel();
}

// ---------- events
document.addEventListener('click',e=>{
  const t=e.target.closest('button');if(!t)return;
  if(t.id==='go-host'){location.hash='host';hostSetup();return}
  if(t.id==='go-join'){location.hash='join';joinScreen();return}
  if(t.id==='newgame'){newGame();return}
  if(t.id==='continue'){const s=LS.get('host',null);if(s)startHost(s.code,s.pins);return}
  if(t.id==='leave'){$('#panel')?.remove();$('#drawer')?.remove();panelOpen=false;leave();return}
  if(t.id==='togglepanel'){panelOpen=!panelOpen;$('#panel').classList.toggle('hide',!panelOpen);if(panelOpen)renderPanel();return}
  if(t.dataset.vote!==undefined&&G.role==='team'){castVote(Number(t.dataset.vote));return}
  if(t.dataset.ref&&G.role==='host'){referee(t.dataset.ref);return}
  if(t.dataset.act){panelAction(t.dataset.act).catch(err=>toast(err.message));return}
  if(t.dataset.adj&&openAdjust){const[i,v]=t.dataset.adj.split(',').map(Number);push(ref(db,`games/${G.code}/manual`),{k:openAdjust,i,v,at:serverTimestamp()}).catch(err=>toast(err.message));return}
});
document.addEventListener('submit',e=>{
  e.preventDefault();
  if(e.target.id==='joinform')enterTeam($('#jcode').value,$('#jnation').value,$('#jpin').value,false);
  if(e.target.id==='answers')submitAnswers();
  if(e.target.id==='deal')makeDeal(e.target);
  if(e.target.id==='accept')sealDeal(e.target);
});
document.addEventListener('change',e=>{
  if(e.target.id==='adjnation'){openAdjust=e.target.value||null;renderPanel();return}
  if(e.target.id==='refnation'){refNation=e.target.value;return}
  if(e.target.id==='pollpick'){pollPick=e.target.value;$('#pollcustom').classList.toggle('hide',e.target.value!=='custom');return}
  if(e.target.dataset.roll!==undefined&&G.role==='team'){
    if(elapsed()>=S.ROLL_AT){toast('The roll call closed when crisis 1 broke. Ask the High Council.');refresh(true);return}
    const r=S.rollOf(G.joined,G.nation);r[+e.target.dataset.roll]=e.target.checked;
    G.joined=Object.assign({},G.joined,{[G.nation]:Object.assign({},G.joined[G.nation],{roll:r})});refresh(true);
    update(ref(db,`games/${G.code}/joined/${G.nation}`),{pin:G.pin,roll:r}).catch(err=>toast(err.message));return}
  const b=e.target.dataset.base;
  if(b){const[k,i]=b.split(',');const v=parseInt(e.target.value,10);if(!isNaN(v))set(ref(db,`games/${G.code}/base/${k}/${i}`),v).catch(err=>toast(err.message))}
});
document.addEventListener('input',e=>{
  if(e.target.id==='refwhy'){refWhy=e.target.value;return}
  if(e.target.id==='pollq'){pollQ=e.target.value;return}
  if(e.target.id==='pollopts'){pollOpts=e.target.value;return}
  const f=e.target.closest('#answers');if(!f||G.role!=='team')return;
  const p=S.phaseAt(elapsed());if(p.r>=0)LS.set(draftKey(p.r),readForm());
});

route();
