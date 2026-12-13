{
const $=s=>document.querySelector(s);
const KEY='revesz_save_v2', META='redemption_meta_v1';
const DAYN=['hétfő','kedd','szerda','csütörtök','péntek','szombat','vasárnap'];
const MON=['jan.','febr.','márc.','ápr.','máj.','jún.','júl.','aug.','szept.','okt.','nov.','dec.'];
const STAFF=['bence','kata','bodnar','halasz','keleti','feher'];
const CAT={I:'Indíték',A:'Alkalom',M:'Módszer'};
const PERSIST=['nora_help','koncert','koncert_reszeg','lili_missed','apa_revesz','apa_1994','berkes_beismeres','leak','lili_bday','lili_bday_reszeg','lili_bday_missed','kata_titok','apa_korhaz','varga_halott','halmos_vad','rajna_elfogva','merenylet','lili_ajandek','apa_latogatas','apa_racz','lili_alairas','apa_halal','apa_temetes','apa_bucsu','bodnar_vad','bodnar_kardos','bodnar_korr','somogyi_gyilkos','somogyi_bukik','denes_tisztazva','anna_met','anna_kave','anna_szam','anna_reszeg','anna_bocsanat','anna_vacsora','anna_vacsora_rossz','anna_kimaradt','anna_temetes','anna_egyutt','anna_erika','anna_koltozik','anna_varunk','anna_tanacs','aa1','aa_beszed','lili_elenged','lili_marad','kata_vad','erika_vad','bence_mentve','bence_halott','tudod_2006','denes_bevall','lili_becs','bokszos_vad','gergo_alku','gergo_bukik','foto1994','fodor_kikoto','anna_pecs','anna_pecs_igen','anna_pecs_nem','anna_pecs_rossz','lili_felvetel','lili_hivas6','lili_hivas_rossz','sanyi_szponzor','level_lead','level_titok','lajos_1994','lajos_olvasta','keleti_1994','laci_1994','megbizo_kikoto','gergo_elhallgattatva','pap_korhaz','pap_vedett','anna_pecs_latogat','anna_kave7','lili_koncert7','lili_hivas7','hajdu_futar','hajdu_lead','hajdu_titok','keleti_hajdu','laci_boritek','lili_betu','sanyi_benedek','anna_vissza','anna_vege','anna_kave8','lili_hivas8','sanyi_bevall','sanyi_kezes','sanyi_szabad','keleti_majus','laci_majd','lili_hivas9'];
let CASE,P,L,E,ORDER,VICT,SOL,S=null;
function resolveV(x,v){
  if(Array.isArray(x))return x.filter(i=>!(i&&typeof i==='object'&&!Array.isArray(i)&&i.var&&![].concat(i.var).includes(v))).map(i=>resolveV(i,v));
  if(x&&typeof x==='object'&&x.constructor===Object){
    if('$v' in x)return resolveV(x.$v[v]!==undefined?x.$v[v]:x.$v.def,v);
    const o={};for(const k in x){if(k==='var')continue;const val=x[k];if(val&&typeof val==='object'&&!Array.isArray(val)&&val.constructor===Object&&val.var&&![].concat(val.var).includes(v))continue;o[k]=resolveV(val,v)}return o;
  }
  return x;
}
const RCACHE={};
function pv(S,cid){const d=S&&S.prev&&S.prev[cid];return(d&&d.v)||'a'}
function setCase(id,variant){
  const raw=CASES[id];const v=raw.variants?(variant||raw.variants[0]):'_';
  CASE=RCACHE[id+'|'+v]||(RCACHE[id+'|'+v]=raw.variants?resolveV(raw,v):raw);P=CASE.people;L=CASE.locs;E=CASE.ev;ORDER=CASE.order||Object.keys(CASE.suspects);
  VICT=CASE.victims||[{id:'main',n:'Halmi Zsófia'}];SOL=CASE.solution||{main:CASE.culprit};
}
const CASE_IDS=Object.keys(CASES);

// ---------- állapot ----------
function meta(){try{return JSON.parse(localStorage.getItem(META))||{done:{},persist:null}}catch(e){return{done:{},persist:null}}}
function saveMeta(m){try{localStorage.setItem(META,JSON.stringify(m))}catch(e){}}
function fresh(cid,force){
  const raw=CASES[cid];const variant=raw.variants?(force&&raw.variants.includes(force)?force:raw.variants[Math.floor(Math.random()*raw.variants.length)]):null;
  setCase(cid,variant);const m=meta(),ps=m.persist;
  const s={case:cid,variant,t:CASE.start.t,loc:CASE.start.loc,fat:35,alc:18,crave:30,money:ps?Math.max(ps.money,50000):40000,bottle:3,pat:100,
    ev:{},seenEv:{},hints:[],f:{},docs:{},done:{},hs:{},tr:{},staff:{},loy:{},pending:[],board:{},verd:{},rejects:0,ended:null,log:[],fired:{},notes:[],
    view:'loc',tab:null,doc:null,sel:[],day:0,visited:{},prev:m.done||{}};
  STAFF.forEach(id=>{s.staff[id]={busy:0,load:0};s.loy[id]=ps&&ps.loy&&ps.loy[id]!=null?ps.loy[id]:60});
  if(ps&&ps.f){PERSIST.forEach(k=>{if(ps.f[k])s.f[k]=1});Object.keys(ps.f).forEach(k=>{if(k.startsWith('sms_'))s.f[k]=1})}
  s.rel=ps&&ps.rel?Object.assign({},ps.rel):{};smsInit(s);
  if(CASE.prep)CASE.prep(s);
  return s;
}
function save(){try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}}
function load(){try{const v=localStorage.getItem(KEY);return v?JSON.parse(v):null}catch(e){return null}}
function has(k){
  if(k.startsWith('doc:'))return!!S.docs[k.slice(4)];
  if(k.startsWith('loy:')){const[,id,v]=k.split(':');return S.loy[id]>=+v}
  if(k.startsWith('!'))return!has(k.slice(1));
  return!!(S.ev[k]||S.f[k]);
}
const reqOk=r=>!r||r.every(g=>g.split('|').some(has));
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));

// ---------- idő ----------
const hourOf=t=>Math.floor((t%1440)/60);
const clock=t=>String(hourOf(t)).padStart(2,'0')+':'+String(t%60).padStart(2,'0');
function dayLabel(t){const d=Math.floor(t/1440),c=CASE.date||[2026,10,23],dt=new Date(c[0],c[1],c[2]+d);return `${d+1}. nap · ${DAYN[(dt.getDay()+6)%7]}, ${MON[dt.getMonth()]} ${dt.getDate()}.`}
function wdOf(d){const c=CASE.date||[2026,10,23];return(new Date(c[0],c[1],c[2]+d).getDay()+6)%7}
const inWin=(h,w)=>!w||(w[0]<w[1]?h>=w[0]&&h<w[1]:h>=w[0]||h<w[1]);
const mult=()=>(S.fat>85?1.4:1)*(S.crave>70?1.25:1);
const clamp=v=>Math.max(0,Math.min(100,v));
const dayIdx=()=>Math.floor(S.t/1440);
function advance(m,sleepRate){
  m=Math.round(m);
  while(m>0&&!S.ended){
    const dt=Math.min(10,m);m-=dt;S.t+=dt;
    if(sleepRate)S.fat=clamp(S.fat-sleepRate*dt);else S.fat=clamp(S.fat+4.5/60*dt);
    S.alc=clamp(S.alc-7/60*dt);
    S.crave=clamp(S.crave+(S.alc<15?3.5:-5)/60*dt);
    const d=Math.floor((S.t-360)/1440);
    if(d>S.day){S.day=d;STAFF.forEach(id=>S.staff[id].load=0)}
    checkPending();checkTimed();checkSms();
  }
  if(S.skip&&!S.ended){const k=S.skip;S.skip=0;advance(k,.12)}
  if(!sleepRate&&!S.ended){
    if(S.fat>=100)collapse();
    else if(S.fat>=92&&!S.fw2){S.fw2=1;note('<b>Alig állsz a lábadon.</b> Ha most nem alszol, összeesel, és órákra kiesel.','bad')}
    else if(S.fat>=80&&!S.fw1){S.fw1=1;note('Leragad a szemed. Nemsokára aludnod kell.','bad')}
  }
  if(S.fat<70){S.fw1=0;S.fw2=0}
}
function act(m){advance(m*mult())}
function collapse(){
  advance(360,0.1);S.fat=45;
  queue('<h2>Összeesel a fáradtságtól</h2><p>Napok óta nem aludtál rendesen. A lábad egyszerűen nem visz tovább: egyszer csak a padlót látod, közelről. Valaki a nevedet mondja, aztán már nem.</p><p>Hat órával később térsz magadhoz, ugyanott, zsibbadt karral. A tested behajtotta, amivel tartoztál neki.</p><p class="mut">Ez csak akkor történik meg, ha a fáradtságod eléri a 100%-ot. Aludj időben: otthon, az irodai kanapén vagy a kocsiban.</p>');
}

// ---------- napló, értesítés ----------
function note(txt,kind){
  S.log.unshift({t:S.t,x:txt});
  const box=$('#toasts');while(box.children.length>3)box.firstChild.remove();
  const el=document.createElement('div');el.className='toast'+(kind?' '+kind:'');el.innerHTML=txt;
  box.appendChild(el);setTimeout(()=>el.classList.add('out'),4200);setTimeout(()=>el.remove(),4800);
}
function addEv(id){if(!E[id]||S.ev[id])return;S.ev[id]=S.t;note('Új bizonyíték: <b>'+E[id].n+'</b>','ev')}
function addDoc(id){if(S.docs[id])return;S.docs[id]={n:1};note('Új akta: <b>'+CASE.docs[id].t+'</b>','doc')}
function setF(k){if(!S.f[k])S.f[k]=S.t||1}
let Q=[];
function queue(html,btns){Q.push([html,btns]);if($('#modal').hidden)nextModal()}
function nextModal(){const x=Q.shift();if(x)modal(x[0],x[1]||[['Tovább','close']])}
function front(f){
  queue(`<div class="paperfront"><div class="mast">Hírlap<span>${dayLabel(S.t).split(' · ')[1]}</span></div><h2>${f.h}</h2>${f.s?`<p class="deck">${f.s}</p>`:''}<p>${f.b||''}</p></div>`,[['Leteszed az újságot','close']]);
}

// ---------- stáb ----------
function staffState(id){
  const st=S.staff[id],p=P[id];
  if(p.gone&&reqOk([p.gone]))return{k:'off',x:'Nincs többé a stábban'};
  if(st.busy>S.t)return{k:'busy',x:'Dolgozik · kész '+clock(st.busy)};
  if(!inWin(hourOf(S.t),p.h))return{k:'off',x:`Nincs bent (${p.h[0]}–${p.h[1]} óra)`};
  return{k:'free',x:'Szabad'};
}
function taskAvail(tk){
  if(S.done['task:'+tk.id]||S.pending.some(p=>p.task===tk.id))return false;
  if(!reqOk(tk.req))return false;
  if(tk.minEv&&Object.keys(S.ev).length<tk.minEv)return false;
  return true;
}
function chance(tk,sid){const st=S.staff[sid];return Math.max(.15,Math.min(.98,(tk.fit[sid]||0)+(S.loy[sid]-60)/250-Math.max(0,st.load-1)*.08))}
function dispatch(tid,sid){
  const tk=CASE.tasks.find(x=>x.id===tid);if(!tk||!taskAvail(tk))return;
  if(staffState(sid).k!=='free')return;
  const st=S.staff[sid];
  const sab=!!(tk.sab&&tk.sab[sid]);
  const ok=!sab&&Math.random()<chance(tk,sid);
  if(S.loc!=='kapitanysag')act(5);
  if(st.load>=2){S.loy[sid]=clamp(S.loy[sid]-6);note(`${P[sid].n} szó nélkül indul. Ma ez már a harmadik feladata.`,'bad')}
  st.load++;st.busy=S.t+tk.dur;
  S.pending.push({task:tid,staff:sid,at:S.t+tk.dur,ok,sab});
  note(`${P[sid].n} elindult: ${tk.l.toLowerCase()}. Kész kb. ${clock(S.t+tk.dur)}.`);
  if(tk.loy)for(const k in tk.loy)S.loy[k]=clamp(S.loy[k]+tk.loy[k]);
  if(tk.warn){S.pat-=5;queue(tk.warn)}
  checkPat();render();
}
function checkPending(){
  for(const p of S.pending.slice()){
    if(S.t<p.at)continue;
    S.pending.splice(S.pending.indexOf(p),1);
    const tk=CASE.tasks.find(x=>x.id===p.task),who=P[p.staff].n;
    if(p.ok){S.done['task:'+tk.id]=1;S.loy[p.staff]=clamp(S.loy[p.staff]+2);if(tk.doc)addDoc(tk.doc);if(tk.f)setF(tk.f);if(tk.ev)addEv(tk.ev);note(who+': '+tk.ok,'doc')}
    else if(p.sab){setF('sab_'+tk.id);note(who+': '+tk.sab[p.staff],'bad')}
    else{S.loy[p.staff]=clamp(S.loy[p.staff]-2);note(who+': '+(tk.fail||'Nem sikerült. Próbáld újra, vagy küldj mást.'),'bad')}
  }
}
function checkTimed(){
  if(!S.fired['tm:payday']&&S.t>=1440+480){S.fired['tm:payday']=1;S.money+=150000;note('Megjött a fizetés: <b>150 000 Ft</b>. A tartásdíj és a hitelrészlet után is marad elég.','msg')}
  for(const x of CASE.timed||[]){
    if(S.fired['tm:'+x.id]||S.t<x.at)continue;
    if(x.req&&!reqOk(x.req)){if(!x.wait)S.fired['tm:'+x.id]=1;continue}
    S.fired['tm:'+x.id]=1;
    if(x.unless&&reqOk([x.unless])){if(x.alt)fireT(x.alt);continue}
    fireT(x);
  }
}
function fireT(x){
  if(x.f)[].concat(x.f).forEach(setF);if(x.money)S.money+=x.money;if(x.pat)S.pat+=x.pat;
  if(x.ev)[].concat(x.ev).forEach(addEv);if(x.doc)addDoc(x.doc);
  if(x.x){const tx=typeof x.x==='function'?x.x(S):x.x;note(tx,'msg');smsMirror(tx)}
  if(x.front)front(typeof x.front==='function'?x.front(S):x.front);
  if(x.modal)queue(typeof x.modal==='function'?x.modal(S):x.modal);
  if(x.go){S.loc=x.go;S.view='loc';S.tab=null}
  if(x.skip)S.skip=(S.skip||0)+x.skip;
  checkPat();
}
function isClosed(l,h){return(l.open&&!inWin(h,l.open))||(l.day!==undefined&&dayIdx()!==l.day)}
const visible=o=>(!o.vis||reqOk([o.vis]))&&(!o.gone||!reqOk([o.gone]));

// ---------- utazás ----------
function travelMin(a,b){
  const A=L[a],B=L[b],d=Math.hypot(A.x-B.x,A.y-B.y);
  return Math.round(7+d/11+(A.side!==B.side?6:0));
}
function go(id,mode){
  if(id===S.loc||S.ended)return;
  if(S.alc>45&&!mode){
    modal(`<h2>Volán mögé ülsz?</h2><p>A szádban még ott az íze. A kezed nem egészen a tiéd.</p>`,[[`Taxi (2 500 Ft)`,'travel:'+id+':taxi',S.money<2500],['Vezetsz','travel:'+id+':drive'],['Maradsz','close']]);
    return;
  }
  if(mode==='taxi')S.money-=2500;
  act(travelMin(S.loc,id));
  if(mode==='drive'&&Math.random()<.22){
    setF('drunkdrive');S.pat-=15;
    queue('<h2>Kék villogó a visszapillantóban</h2><p>Egy fiatal járőr hajol az ablakhoz, aztán megismer. Hosszan néz, és elenged. Holnapra a főnököd tudni fogja.</p>');
  }
  if(!S.ended){S.loc=id;S.view='loc';S.visited[id]=1;locEvents()}
  checkPat();render();
}
const API={addEv:id=>addEv(id),addDoc:id=>addDoc(id),has:k=>has(k),hourOf,inWin,clamp,setF:k=>setF(k),leads:()=>leads(),n:()=>Object.keys(S.ev).length,P:()=>P};
function locEvents(){
  const h=hourOf(S.t);
  for(const x of CASE.locEvents||[]){
    if(S.fired['le:'+x.id]||(x.loc&&x.loc!==S.loc))continue;
    if(x.when&&!x.when(S,h,API))continue;
    S.fired['le:'+x.id]=1;if(x.pat)S.pat+=x.pat;if(x.f)setF(x.f);if(x.ev)addEv(x.ev);if(x.doc)addDoc(x.doc);
    queue(typeof x.html==='function'?x.html(S,API):x.html);
  }
}

// ---------- tevékenységek ----------
function doAction(a){
  const r={
    sleepHome:()=>{advance(420,.24);if(S.fat<5)S.fat=5;note('Hét óra alvás. Álmodban a folyó mellett állsz, és valaki a nevedet kiabálja a túlpartról.')},
    sleepSofa:()=>{advance(240,.2);note('Négy óra a kanapén. A neoncső zümmögését álmodban is hallod.')},
    sleepCar:()=>{advance(180,.19);note('Három óra a kocsiban. Bemerevedett nyakkal ébredsz.')},
    coffee:()=>{act(10);S.fat=clamp(S.fat-12);note('Automatás kávé. Rossz, de forró.')},
    bottle:()=>{if(S.bottle<1)return;S.bottle--;S.drinks=(S.drinks||0)+1;act(10);S.alc=clamp(S.alc+18);S.crave=clamp(S.crave-30);note('Egy kupica a hűtőből. Aztán még egy fél.')},
    bar:()=>{if(S.money<900)return;S.money-=900;S.drinks=(S.drinks||0)+1;act(40);S.alc=clamp(S.alc+20);S.crave=clamp(S.crave-35);note('Laci kérdés nélkül tölt.')},
    buy:()=>{if(S.money<3500)return;S.money-=3500;S.bottle+=3;act(5);note('Egy üveg körtét viszel haza.')}
  }[a]||(CASE.actions&&CASE.actions[a]&&(()=>{const x=CASE.actions[a];if(x.cost&&S.money<x.cost)return;if(x.cost)S.money-=x.cost;act(x.mins||20);if(x.drink){S.drinks=(S.drinks||0)+1;S.alc=clamp(S.alc+20);S.crave=clamp(S.crave-35)}if(x.f)setF(x.f);if(x.ev)addEv(x.ev);note(x.x)}));
  if(r){r();checkPat();render()}
}
function inspect(id){
  const h=L[S.loc].hs.find(x=>x.id===id);if(!h||S.hs[S.loc+':'+id]||!reqOk(h.req))return;
  act(12);S.hs[S.loc+':'+id]=1;
  [].concat(h.ev||[]).forEach(addEv);if(h.f)[].concat(h.f).forEach(setF);if(h.doc)addDoc(h.doc);
  S.notes.unshift({t:S.t,loc:L[S.loc].n,l:h.l,x:h.t});
  S.lastHs={id,t:h.t};render();
}
function talk(pid){S.view='talk:'+pid;setF('met_'+pid);render()}
function staffDrinkTopic(pid){
  if(!STAFF.includes(pid))return null;
  return{id:'ital',l:'Meghívod egy italra (1 800 Ft)',drinkStaff:1};
}
function topicsOf(pid){const p=P[pid],t=p.topics.slice();const d=staffDrinkTopic(pid);if(d&&hourOf(S.t)>=16&&!S.f['ital_'+pid+'_'+dayIdx()])t.push(d);return t}
function topic(pid,tid){
  const p=P[pid],tp=topicsOf(pid).find(x=>x.id===tid),key=pid+':'+tid;
  if(!tp||(S.done[key]&&!tp.rep))return;
  (S.tr[pid]=S.tr[pid]||[]);
  if(tp.drinkStaff){
    if(S.money<1800)return;S.money-=1800;S.drinks=(S.drinks||0)+1;advance(60*mult());S.alc=clamp(S.alc+15);S.crave=clamp(S.crave-20);
    S.loy[pid]=clamp(S.loy[pid]+12);S.f['ital_'+pid+'_'+dayIdx()]=1;
    S.tr[pid].push({q:tp.l,a:DYN.staffDrink(pid)});render();return;
  }
  const lucidOk=!tp.lucid||inWin(hourOf(S.t),tp.lucid);
  if(tp.drink){if(S.money<900)return;S.money-=900;S.drinks=(S.drinks||0)+1;advance(45*mult());S.alc=clamp(S.alc+20);S.crave=clamp(S.crave-35)}
  else if(tp.cost){if(S.money<tp.cost)return;S.money-=tp.cost;act(tp.mins||60)}
  else act(tp.mins||15);
  if(!lucidOk){S.tr[pid].push({q:tp.l,a:DYN.apaConfused()});render();return}
  if(tp.sober&&S.alc>55){
    S.tr[pid].push({q:tp.l,a:'<i>A kérdéseid összefolynak. Később már nem emlékszel, mit válaszolt. Józanon kellene visszajönni.</i>'});render();return;
  }
  const dy=tp.dyn&&((CASE.dyn&&CASE.dyn[tp.dyn])||DYN[tp.dyn]);
  const txt=dy?dy(S,API):tp.t;
  S.tr[pid].push({q:tp.l,a:txt});
  if(!tp.rep)S.done[key]=1;
  if(tp.excl)S.done[pid+':'+tp.excl]=1;
  if(tp.ev)[].concat(tp.ev).forEach(addEv);if(tp.doc)addDoc(tp.doc);if(tp.f)[].concat(tp.f).forEach(setF);
  if(tp.eff)for(const k in tp.eff)S[k]=clamp(S[k]+tp.eff[k]);
  if(tp.loy)for(const k in tp.loy)S.loy[k]=clamp(S.loy[k]+tp.loy[k]);
  if(tp.pat)S.pat+=tp.pat;
  if(tp.f==='leak')S.f.leak=S.t;
  checkPat();render();
}

// ---------- közös dinamikus szövegek ----------
const nEv=()=>Object.keys(S.ev).length;
const DYN={
  vargaStatus(){
    const boss=CASE.bossLine||'„Ne magyarázz. Hozz egy nevet és bizonyítékot, vagy holnaptól a rakparti forgalmat irányítod.”';
    if(S.pat<40)return boss;
    const h=nEv()>=5?takeHint():null;
    if(h)return'„Hol tartasz?” Elmondod. Bólint. „És ezzel mi van?” Rábök a jegyzeteidre: <i>'+h+'</i>';
    if(nEv()<5)return'„Ennyi? A sajtó okosabb nálunk, Dénes. Mozdulj.”';
    return'„Látom a táblát. Ha megvan, ne üldögélj rajta. Vádemelés, három pillér: indíték, alkalom, módszer. Az ügyész nem hisz a megérzésekben.”';
  },
  apaConfused(){
    const A=['Ránéz az ablakra. „Anyád mindjárt hazaér, Dénes. Tegyél fel teát.” Anyád tizenegy éve halott. Délelőtt kellene jönnöd, amikor még itt van.',
      '„Maga az új orvos?” Udvariasan kezet nyújt. Megrázod. Délelőtt jobb, mondta Keleti.',
      'A kérdésedre a régi rádiós műsorok szignálját dúdolja. Aztán elalszik a fotelben, a szája nyitva. Délután már nincs kitől kérdezni.'];
    S.f.ac=(S.f.ac||0)+1;return'<i>'+A[(S.f.ac-1)%A.length]+'</i>';
  },
  apaTalk(){
    const A=['Ülsz mellette. A tévében hangtalanul focimeccs megy. „A Fradi?” kérdezi. Nem tudod. „Régen tudtad volna.”',
      '„Ittál.” Nem kérdezi, megállapítja, ugyanúgy, mint harminc éve. „Az ivás nem segít, csak elhalasztja.” Aztán elfelejti, hogy mondta, és megismétli.',
      '„Hogy van a kicsi? Lili?” Most az egyszer tudja a nevét. Mesélsz neki. Hallgatja, és közben a kezedet simogatja, mintha te lennél a kicsi.',
      'Anyádról beszél, jelen időben. Nem javítod ki. Egy idő után már te is jelen időben beszélsz róla.'];
    S.f.at=(S.f.at||0)+1;S.crave=clamp(S.crave-8);return A[(S.f.at-1)%A.length];
  },
  noraTalk(){
    const A=['Lekapcsolja a nagy villanyt, csak az utcai lámpa fénye marad. Később ott fekszel mellette, és hallgatod, ahogy a villamos elzörög a ház alatt. Ez az egyetlen óra a héten, amikor senki nem kérdez tőled semmit.',
      'Ma nem fekszel le vele. Csak ülsz a konyhájában, ő teát főz, te iszol. Fél órán át egyikőtök sem szól, és ez is elég.',
      '„Megint halottszagod van.” Nem bántásból mondja. Leveszi rólad a kabátot, és a sötét elintézi a többit.',
      '„Ha kiszállok, Szegedre megyek, a nővéremhez.” Közben a hajadat nézi. „Te soha nem fogsz kiszállni, ugye?”'];
    S.f.nt=(S.f.nt||0)+1;return A[(S.f.nt-1)%A.length];
  },
  bokszosTalk(){
    const L2=['„Emlékszel, amikor apád elkapott minket a Népligetben? Azt mondta, belőled vagy rendőr lesz, vagy bűnöző.” Iszik. „Néha nem tudom, melyik lett.”',
      '„A lányod hívott? Nem? Akkor hívd fel te.” Nem nézel rá. Ő sem erőlteti.',
      '„Mindenki azt hiszi, hogy a gyilkosok szörnyek. A legtöbb csak egy fáradt ember, akinek egy éjszakára elfogyott a türelme.”',
      '„Apádnál voltál? Én múlt héten. Engem megismert.” Ez fáj, és ő tudja, hogy fáj.',
      'Nem beszéltek. A nyerőgép villog. Egy ideig ennyi elég.'];
    S.f.bk=(S.f.bk||0)+1;return L2[(S.f.bk-1)%L2.length];
  },
  staffDrink(pid){
    const T={
      bence:'Bence két sört iszik, és a harmadiknál bevallja, hogy rendőrnek lenni nem olyan, mint a filmekben. „Rosszabb?” kérdezed. „Lassabb.” Nevet. Te is, majdnem.',
      kata:'Kata ugyanazt issza, mint te, ugyanabban a tempóban. Sokáig hallgattok. „Apám is ezt itta” — mondja, aztán fizet, mielőtt megállíthatnád.',
      bodnar:'Bodnár mindenkit ismer a kocsmában, és mindenki őt. Három történetet mesél, kettő biztosan hazugság. A harmadikon még napok múlva is gondolkodsz.',
      halasz:'Halász egyetlen fröccsöt iszik egy órán át, és a régi Omega-lemezekről beszél. Kiderül, hogy ugyanazon a koncerten voltatok 1994-ben.',
      keleti:'Keleti doktornő whiskyt kér, jéggel, és elszív hozzá négy cigarettát. „Apád ennyit ivott egy este. Te többet” — mondja. Nem ítélkezik, csak méri.',
      feher:'Fehér doktornő meglepődik, aztán eljön. Ásványvizet iszik. „Ez most terápia, vagy kollegialitás?” kérdezi. „Ivás” — mondod. Felírja magának, de mosolyog.'};
    return(T[pid]||'Isztok egyet.')+' <i>(A lojalitása nőtt.)</i>';
  }
};

// ---------- tábla ----------
function revealed(s){return CASE.suspects[s].reveal.some(has)}
const vKnown=v=>!v.known||has(v.known);
const supOf=id=>(E[id].sup||[]);
const supMatch=(id,s,r,v)=>supOf(id).some(x=>x[0]===s&&x[1]===r&&(!x[2]||x[2]==='*'||x[2]===v));
function clearsOf(id,s,v){const c=E[id].clears;if(!c)return false;const L2=typeof c==='string'?[[c,'*']]:(Array.isArray(c[0])?c:[c]);return L2.some(x=>x[0]===s&&(x[1]==='*'||x[1]===v))}
function selCard(id){if(!S.ev[id])return;(S.seenEv=S.seenEv||{})[id]=1;
  const i=S.sel.indexOf(id);
  if(i>=0)S.sel.splice(i,1);else{S.sel.push(id);if(S.sel.length>2)S.sel.shift()}
  render();
}
function pin(s,r){if(S.sel.length!==1)return;S.board[S.sel[0]]={s,r};S.sel=[];render()}
function unpin(){S.sel.forEach(id=>delete S.board[id]);S.sel=[];render()}
function deduce(){
  if(S.sel.length!==2)return;
  const [a,b]=S.sel;act(15);
  const d=CASE.ded.find(x=>(x.a===a&&x.b===b)||(x.a===b&&x.b===a));
  S.sel=[];
  if(!d){
    const open=CASE.ded.filter(x=>!S.ev[x.g]&&S.ev[x.a]&&S.ev[x.b]);
    const near=[a,b].find(id=>open.some(x=>x.a===id||x.b===id));
    note(near?`Ez a két nyom közvetlenül nem függ össze. Ennek viszont van párja a táblán, csak nem ez: <b>${E[near].n}</b>.`:'Ez a két nyom közvetlenül nem függ össze. Próbálj más párt.','bad');render();return}
  if(S.ev[d.g]){note('Ezt már összeraktad.');render();return}
  addEv(d.g);(S.seenEv=S.seenEv||{})[d.g]=1;if(d.f)setF(d.f);
  modal(`<h2>${E[d.g].n}</h2><p>${d.t}</p>`,[['Felírod a táblára','close']]);
}
const openVict=()=>VICT.filter(v=>vKnown(v)&&!S.verd[v.id]);
function accuse(s){
  const pins=Object.entries(S.board).filter(([,v])=>v.s===s);
  const list=pins.map(([id,v])=>`<li><b>${CAT[v.r]}:</b> ${E[id].n}</li>`).join('')||'<li>Semmi.</li>';
  const ov=openVict();
  if(!ov.length){modal('<h2>Nincs nyitott gyilkosság</h2><p>Minden ismert áldozat ügyében emeltél már vádat.</p>',[['Rendben','close']]);return}
  const multi=VICT.length>1;
  const vsel=multi?`<p><b>Melyik gyilkosságért?</b></p><div class="vchk">${ov.map(v=>`<label><input type="checkbox" value="${v.id}"> ${v.n}</label>`).join('')}</div>`:'';
  modal(`<h2>Vádemelés: ${CASE.suspects[s].name}</h2>${vsel}<p>Az ügyész elé ezt viszed:</p><ul>${list}</ul><p class="mut">Minden kiválasztott gyilkossághoz kell indíték, alkalom és módszer, a megfelelő rovatban. Ha a vád nem áll meg, a főnököd türelme fogy. Ha elfogy, elveszik tőled az ügyet.</p>`,[['Beviszed','acc:'+s],['Még nem','close']]);
}
function judge(s){
  const vids=VICT.length>1?[...document.querySelectorAll('.vchk input:checked')].map(i=>i.value):['main'];
  if(!vids.length){note('Jelöld be, melyik gyilkosságért emelsz vádat.','bad');return}
  closeModal();
  const pins=Object.entries(S.board).filter(([,v])=>v.s===s);
  act(90);
  for(const v of vids){
    const clear=Object.keys(S.ev).find(id=>clearsOf(id,s,v));
    if(clear){S.rejects++;S.pat-=20;
      queue(`<h2>Az ügyész visszadobja</h2><p>Felolvas egy sort a saját anyagodból: <i>${E[clear].n}: ${E[clear].d}</i></p><p>„Ön ezt maga derítette ki, főhadnagy. Mit akar ezzel?”</p>`);checkPat();render();return}
  }
  const missing=[];
  for(const v of vids){
    const cov={};pins.forEach(([id,p])=>{if(supMatch(id,s,p.r,v))cov[p.r]=1});
    const m=['I','A','M'].filter(k=>!cov[k]);
    if(m.length)missing.push((VICT.length>1?VICT.find(x=>x.id===v).n+': ':'')+m.map(k=>CAT[k].toLowerCase()).join(', '));
  }
  if(missing.length){
    S.rejects++;S.pat-=20;
    const extra=CASE.rejectExtra&&CASE.rejectExtra[s]?CASE.rejectExtra[s]:'';
    if(extra)S.pat-=10;
    queue(`<h2>Az ügyész visszadobja</h2><p>„Ezzel nem megyek bíróság elé. Nincs meg, vagy nem jó helyen van:</p><ul>${missing.map(x=>`<li>${x}</li>`).join('')}</ul>${extra}<p class="mut">A főnököd türelme fogy.</p>`,[['Vissza a táblához','close']]);
    checkPat();render();return;
  }
  vids.forEach(v=>{S.verd[v]={s,ok:SOL[v]===s,t:S.t}});
  if(CASE.onVerdict)CASE.onVerdict(S,s,vids,API);
  if(VICT.length===1)return finish(S.verd.main.ok?'win':'wrong',s);
  queue(`<h2>Vádemelés</h2><p>Az ügyészség vádat emel ${CASE.suspects[s].name} ellen: ${vids.map(v=>VICT.find(x=>x.id===v).n).join(', ')} meggyilkolása miatt.</p><p class="mut">Hogy igazad volt-e, az csak a végén derül ki.</p>`);
  if(CASE.over?CASE.over(S,API):VICT.every(v=>S.verd[v.id]))finish('multi');else render();
}
function checkPat(){if(S.pat<=0&&!S.ended)finish('fired')}
function grade(){
  const days=(S.t-CASE.start.t)/1440,par=CASE.par||3;
  let sc=100;const lines=[];
  const wrong=Object.values(S.verd).filter(v=>!v.ok).length;
  if(S.ended==='fired'){sc=10;lines.push('Elvették tőled az ügyet')}
  if(wrong){sc-=25*wrong;lines.push(`${wrong} téves vád`)}
  if(S.rejects){sc-=8*S.rejects;lines.push(`${S.rejects} visszadobott vád`)}
  if(days>par){const d=Math.ceil(days-par);sc-=5*d;lines.push(`${d} nappal a vártnál lassabban`)}
  const extra=CASE.bonus?CASE.bonus(S,API):[];extra.forEach(([p,l])=>{sc+=p;lines.push(l)});
  sc=Math.max(0,Math.min(100,sc));
  const g=sc>=85?'A':sc>=70?'B':sc>=50?'C':'D';
  return{g,sc,lines};
}
function finish(k,s){
  S.ended=k;
  const h=Math.round((S.t-CASE.start.t)/60);
  let title,body;
  if(k==='fired'){title='Elveszik tőled az ügyet';body=CASE.end.fired||'<p>Reggel a főnököd az asztalodra teszi a jelvényedet, és nem néz rád. Az ügyet más viszi tovább. Te a Hordóban ülsz, és Laci kérdés nélkül tölt.</p>'}
  else if(k==='multi'){title=CASE.end.title?CASE.end.title(S,API):'Ügy lezárva';body=CASE.end.multi(S,API)}
  else{title=k==='win'?'Ügy lezárva':'Rossz ember';body=k==='win'?CASE.end.win(S,API):(CASE.end.wrong[s]||'')}
  const gr=grade();
  const m=meta();m.done[S.case]={res:k,g:gr.g,t:Date.now(),v:S.variant||null};
  const ekey=(S.variant?S.variant+'|':'')+k+'|'+Object.entries(S.verd).map(([v,x])=>v+':'+x.s).sort().join(',')+(CASE.endKey?'|'+CASE.endKey(S):'');
  m.endings=m.endings||{};const el=(m.endings[S.case]=m.endings[S.case]||[]);
  const elabel=title+(Object.keys(S.verd).length?' — vád: '+[...new Set(Object.values(S.verd).map(x=>CASE.suspects[x.s].short))].join(', '):'')+(CASE.endLabel?' · '+CASE.endLabel(S):'');
  if(!el.some(x=>x.k===ekey))el.push({k:ekey,l:elabel});
  m.drinks=m.drinks||{};m.drinks[S.case]=S.drinks||0;
  m.persist={money:S.money,loy:S.loy,rel:S.rel,f:Object.fromEntries(PERSIST.filter(x=>S.f[x]).concat(Object.keys(S.f).filter(x=>x.startsWith('sms_'))).map(x=>[x,1]))};
  const idx=CASE_IDS.indexOf(S.case),next=CASE_IDS[idx+1];
  if(!next)m.epilog=epilogue2(m);
  saveMeta(m);save();
  modal(`<h2>${title}</h2>${body}<div class="grade"><b>${gr.g}</b><div><p>Értékelés: ${gr.sc}/100</p><p class="mut">${Math.floor(h/24)} nap ${h%24} óra · ${nEv()} bizonyíték${gr.lines.length?' · '+gr.lines.join(' · '):''}</p></div></div>`,
    (next?[[`Következő ügy: ${CASES[next].title}`,'startcase:'+next]]:[['Két évvel később','epilog']]).concat([['Ügyek','title'],['Bezár','close']]));
  render();
}

// ---------- modál ----------
function modal(html,btns){
  $('#modal .mbody').innerHTML=html;
  $('#modal .mbtns').innerHTML=btns.map(([l,a,dis])=>`<button data-a="${a}" ${dis?'disabled':''}>${l}</button>`).join('');
  $('#modal').hidden=false;$('#modal .mbox').scrollTop=0;$('#modal button')?.focus();
}
function closeModal(){$('#modal').hidden=true;if(Q.length)nextModal();render()}

// ---------- telefon, SMS ----------
const REL0={lili:45,apa:55,nora:55,detti:50,laci:65};
const cIdx=()=>CASE_IDS.indexOf(S.case);
const pk=a=>a[Math.floor(Math.random()*a.length)];
const rv=k=>(S.rel&&S.rel[k]!=null?S.rel[k]:REL0[k]);
const goneP=id=>!!(P[id]&&P[id].gone&&reqOk([P[id].gone]));
function bossId(){const i=cIdx();if(P.szep&&i>=3)return'szep';if(P.varga&&!has('varga_halott')&&i<=3&&!/nyugalmazott/.test(P.varga.r||''))return'varga';return P.szep?'szep':null}
const CONTACTS=[
  {id:'lili',n:()=>'Lili',p:()=>P.lili,ok:()=>!!P.lili,sub:()=>'a lányod'},
  {id:'apa',n:()=>'Apa',p:()=>P.apa||P.apa2,ok:()=>!!(P.apa||P.apa2)&&!has('apa_halal'),sub:()=>'Platán Idősotthon'},
  {id:'detti',n:()=>cIdx()>=3?'Detti':'Dr. Kerekes Bernadett',p:()=>P.anna||P.anna_korhaz||P.anna_korhaz6||P.anna_korhaz7||P.anna_korhaz8,ok:()=>!!(P.anna||P.anna_korhaz)&&(cIdx()>=3||has('anna_szam')||has('anna_tanacs')||has('anna_egyutt')||has('met_anna')),sub:()=>'traumatológus'},
  {id:'nora',n:()=>'Nóra',p:()=>P.nora,ok:()=>!!P.nora,sub:()=>'régi ismerős'},
  {id:'laci',n:()=>'Laci',p:()=>P.laci,ok:()=>!!P.laci&&!goneP('laci'),sub:()=>'a Hordó'},
  {id:'boss',n:()=>{const b=bossId();return b?P[b].n:''},p:()=>P[bossId()],ok:()=>!!bossId()&&!goneP(bossId()),sub:()=>P[bossId()].r},
  ...['bence','kata','bodnar','halasz','keleti','feher'].map(id=>({id,staff:1,n:()=>P[id].n,p:()=>P[id],ok:()=>!!P[id]&&!goneP(id),sub:()=>P[id].r}))
];
const ct=id=>CONTACTS.find(c=>c.id===id);
const STV={
  bence:{off:'Most nem vagyok bent, főhadnagy úr, de holnap reggel első dolgom lesz!',cold:'Igen, főhadnagy úr. Nincs semmi.',tip:'Főhadnagy úr, gondolkodtam:',none:'Kétszer átnéztem mindent. Szerintem a következő nyomra várunk.',thanks:'Köszönöm! Ezt elmentem. Komolyan.',rest:'Megpróbálom. De ha hív, jövök.'},
  kata:{off:'Nem vagyok szolgálatban. Holnap.',cold:'Nincs.',tip:'Egy dolog:',none:'Semmi. Ha lesz, szólok.',thanks:'Ok.',rest:'Te is.'},
  bodnar:{off:'Főnök, horgászom. Holnap.',cold:'Ha lenne, szólnék. Talán.',tip:'Hallottam valamit a fiúktól:',none:'Csend van, főnök. Gyanúsan nagy.',thanks:'Na ne. Ebből sör lesz, főnök.',rest:'Időben? Én? Jó vicc.'},
  halasz:{off:'A labor zárva. Holnap hétkor.',cold:'Az eredményeket a rendszerben találja.',tip:'Egy apróság a nyomokból:',none:'Nincs új eredmény. A gép lassú, én nem.',thanks:'Köszönöm. Ritkán hallom.',rest:'Megyek. Omegát hallgatok, és nem gondolok hullákra.'},
  keleti:{off:'A halottak megvárnak, Dénes. Holnap.',cold:'Írásban kapod, ahogy kell.',tip:'Figyelj ide:',none:'A test elmondott mindent, amit tudott. A többi a te dolgod.',thanks:'Apád ezt sosem írta le. Jó, hogy te igen.',rest:'Én mindig időben megyek haza. Te vagy az, aki nem.'},
  feher:{off:'Most nem vagyok bent. Holnap.',cold:'Erről majd a heti megbeszélésen.',tip:'Egy gondolat a tettes fejéből:',none:'Még nem látom a mintát. Te látod?',thanks:'Köszönöm. És maga hogy van? Ez nem udvariassági kérdés.',rest:'Megyek. Maga is? Ez sem udvariassági kérdés.'}
};
const DRUNK={
  lili:['Apa, részeg vagy. Holnap beszélünk. Ha emlékszel.',{rel:{lili:-8}}],
  apa:['<i>A nővér:</i> Nem olvastam fel neki. Azt hiszem, jobb így.',{rel:{apa:-2}}],
  detti:['Igyál meg egy pohár vizet, és feküdj le. Ezt holnap elfelejtjük. Egyszer.',{rel:{detti:-7}}],
  nora:['Ne így gyere. Így ne.',{rel:{nora:-4}}],
  laci:['Ezt a pultnál mondd, ne telefonon. Vagy inkább sehol.',{rel:{laci:-1}}],
  boss:['Holnap reggel nyolckor az irodámban, Mátrai. Józanon.',{pat:-10}],
  _staff:['Főhadnagy úr… jól van? Hívjak valakit?',null]
};
const SMSD={
  lili:{
    out:[
      {id:'hogy',l:'Szia. Hogy vagy?',once:'day',eff:{rel:{lili:3},crave:-6},r:()=>rv('lili')>=65?pk(['Jól. Négy órát gyakoroltam, fáj a csuklóm. Te ettél ma?','Fáradt vagyok, de jó fáradt. Neked milyen napod volt? Igazat írj.','Megvagyok. Örülök, hogy írtál.']):rv('lili')>=40?pk(['Megvagyok.','Ok. Te?','Gyakorolok. Mi az?']):pk(['Most jut eszedbe?','Jól. Anya szerint nem kéne válaszolnom.','…'])},
      {id:'zene',l:'Mit gyakorolsz mostanában?',once:'case',eff:{rel:{lili:4},f:'sms_lili_zene'},r:()=>pk(['Bach, a Goldberg 25. variációját. Mindenki azt mondja, az a legszomorúbb. Szerintem csak lassú.','Liszt, Vallée d’Obermann. Ha egyszer eljössz, eljátszom. Nem fogod szeretni, túl hosszú.','Chopin-noktürn. A tanárom szerint túl sok benne az érzelem. Szerintem pont annyi.'])},
      {id:'vacsora',l:'Eljössz velem vacsorázni a héten?',once:'case',eff:{rel:{lili:4},f:'sms_lili_vacsora'},r:()=>rv('lili')>=55?'Csütörtökön. De józanon jössz, és nem a Hordóba megyünk.':'Majd meglátom. Anya szerint úgyis lemondod.'},
      {id:'bocs',l:'Ne haragudj, hogy megint nem hívtalak.',once:'case',cond:()=>rv('lili')<75,eff:{rel:{lili:6},f:'sms_lili_bocsanat'},r:()=>rv('lili')>=45?'Tudom, apa. Mindig tudom. Akkor hívj most.':'Nem haragszom. Már nem.'},
      {id:'buszke',l:'Büszke vagyok rád. Csak hogy tudd.',once:'case',cond:()=>cIdx()>=2,eff:{rel:{lili:5},f:'sms_lili_buszke'},r:()=>'Ezt még sosem írtad le. Elmentem.'},
      {id:'jo',l:'Jó éjszakát, kicsim.',once:'day',cond:()=>{const h=hourOf(S.t);return h>=21||h<2},eff:{rel:{lili:2},crave:-4},r:()=>rv('lili')>=60?'Jó éjt, apa. Ne igyál.':'Jó éjt.'}
    ],
    inc:[
      {id:'i1',day:0,at:20*60+10,dl:240,x:()=>pk(['Apa, ott vagy? Anya kérdezi, hogy hétvégén jössz-e.','Láttalak a hírekben. Fáradtnak tűntél. Jól vagy?','Holnap fontos órám van. Csak szólok.']),
        opts:[{l:'Ott leszek. Ígérem.',eff:{rel:{lili:5},f:'sms_lili_igeret'},r:()=>'Ne ígérd. Csak gyere.'},{l:'Most ügyem van, kicsim. Holnap hívlak.',eff:{rel:{lili:-2}},r:()=>'Mindig ügyed van. De oké.'},{l:'Ne aggódj miattam.',eff:{rel:{lili:1}},r:()=>'Késő. Már aggódom.'}],
        miss:{eff:{rel:{lili:-5},f:'sms_lili_nemvalasz'},x:'Látom, hogy olvastad.'}},
      {id:'i2',day:2,at:22*60+30,dl:180,x:()=>pk(['Nem tudok aludni. Te sem, ugye?','Ma eszembe jutott, ahogy a Szigeten biciklizni tanítottál. Mindig elengedtél, aztán futottál utánam.','Nagypapáról álmodtam. Nevetett.']),
        opts:[{l:'Nem. Mesélj valamit.',eff:{rel:{lili:6},crave:-12,f:'sms_lili_ejjel'},r:()=>'Hosszan ír: a tanáráról, egy fiúról, akit nem érdemes megemlíteni, egy darabról, amit egyszer el akar játszani neked. Fél egykor jön az utolsó: „Jó éjt, apa. Te is aludj.”'},{l:'Aludj, kicsim. Holnap beszélünk.',eff:{rel:{lili:2}},r:()=>'Oké. Holnap.'},{l:'Most dolgozom.',eff:{rel:{lili:-4}},r:()=>'Persze.'}],
        miss:{eff:{rel:{lili:-3}}}}
    ]
  },
  apa:{
    out:[
      {id:'hogy',l:'Szia, apa. Hogy vagy ma?',once:'day',eff:{rel:{apa:3},crave:-4},r:()=>hourOf(S.t)<12?pk(['Jól, fiam. Ki ez? Ja, Dénes. A kertben voltam. Itt nincs is kert.','Megvagyok. A nővérke szép. Anyádnak ne mondd meg.','Dénes. Esik nálatok is?']):'<i>Az otthon nővére válaszol:</i> Jó napot, főhadnagy úr. Az édesapja ma délután zavart, de evett. Ha jönni akar, délelőtt jobb.'},
      {id:'komp',l:'Emlékszel még a régi kompra? A Révészre?',once:'case',cond:()=>cIdx()===0,eff:{rel:{apa:2},f:'sms_apa_revesz'},r:()=>'Ne kérdezz a kompról. Rossz víz az. Mindig rossz víz volt.'},
      {id:'szeret',l:'Szeretlek, apa.',once:'case',eff:{rel:{apa:6},f:'sms_apa_szeret'},r:()=>'<i>Két órával később, a nővér telefonjáról:</i> Felolvastam neki. Sokáig nézte a kijelzőt. Azt mondta: „Tudom. Mondja meg neki, hogy tudom.”',d:120},
      {id:'megyek',l:'Holnap délelőtt bemegyek hozzád.',once:'case',eff:{rel:{apa:4},f:'sms_apa_igeret'},r:()=>'<i>A nővér:</i> Reggel szólok neki. Lehet, hogy elfelejti. De örülni fog.'}
    ],
    inc:[{id:'i1',day:1,at:15*60,dl:300,x:'<i>Platán Idősotthon, ügyeletes nővér:</i> Jó napot. Az édesapja ma háromszor kérdezte, hol van Dénes. Ma jó napja van.',
      opts:[{l:'Mondja meg neki, hogy holnap megyek.',eff:{rel:{apa:4},f:'sms_apa_igeret'},r:()=>'Megmondom. Mosolygott.'},{l:'Most nem tudok. Köszönöm, hogy szólt.',eff:{rel:{apa:-2}},r:()=>'Értem. Holnap már lehet, hogy nem kérdezi.'}],
      miss:{eff:{rel:{apa:-3}}}}]
  },
  detti:{
    out:[
      {id:'evett',l:'Ettél ma valamit?',once:'day',eff:{rel:{detti:3}},r:()=>pk(['Egy szendvicset, négy órája, állva. Te?','Kávét. Az is étel, nem?','Igen, anyu. Ma két műtét és egy kés a combban. Neked milyen napod volt?'])},
      {id:'nehez',l:'Nehéz napom volt.',once:'day',eff:{rel:{detti:4},crave:-10},r:()=>rv('detti')>=55?'Akkor ne a Hordóba menj. Gyere ide. Nem kell beszélni.':'Mindenkinek az. Igyál vizet, és aludj. Komolyan.'},
      {id:'hiany',l:'Hiányzol.',once:'case',cond:()=>rv('detti')>=50||has('anna_egyutt'),eff:{rel:{detti:6},f:'sms_detti_hianyzol'},r:()=>pk(['Tudom. Te is. Ez a baj, Mátrai.','Akkor gyere haza időben.','Ezt józanon írtad? Mert akkor elmentem.'])},
      {id:'bocs',l:'Ne haragudj a tegnapiért.',once:'case',eff:{rel:{detti:4},f:'sms_detti_bocsanat'},r:()=>'Nem haragszom. Fáradt vagyok. Az más.'},
      {id:'orvos',l:'Kérdezhetek valamit orvosként?',once:'day',eff:{rel:{detti:1}},r:()=>{const h=takeHint();return h?'Kérdezhetsz. De én csak a sebeket értem, a gyilkosokat nem. Szerintem ezt nézd meg: '+h:'Most nincs mit mondanom, ami segítene. Aludj egyet, holnap tisztábban látod.'}}
    ],
    inc:[{id:'i1',day:1,at:21*60+40,dl:240,x:()=>pk(['Ügyelet vége. Élsz?','Ma behoztak egy rendőrt. Nem te voltál. Azért kétszer megnéztem.','Hazaértél?']),
      opts:[{l:'Élek. Most indulok haza.',eff:{rel:{detti:5},crave:-8,f:'sms_detti_haza'},r:()=>'Hagyok égve egy villanyt.'},{l:'Még bent vagyok. Ne várj meg.',eff:{rel:{detti:-1}},r:()=>'Nem vártalak. Csak kérdeztem.'},{l:'A Hordóban vagyok.',eff:{rel:{detti:-5},crave:8},r:()=>'Értem.'}],
      miss:{eff:{rel:{detti:-4}},x:'Oké. Akkor nem.'}}]
  },
  nora:{
    out:[
      {id:'ebren',l:'Ébren vagy?',once:'day',cond:()=>{const h=hourOf(S.t);return h>=21||h<4},eff:{rel:{nora:3},crave:-8,f:'sms_nora_ejjel'},r:()=>pk(['Mindig. Gyere, ha akarsz. De ne részegen.','Igen. A villamost hallgatom. Gyere, vagy ne. Mindkettő jó.','Ébren. Hozz cigit.'])},
      {id:'koszi',l:'Köszönöm, hogy meghallgattál a múltkor.',once:'case',eff:{rel:{nora:4}},r:()=>'Nem hallgattalak meg. Te nem beszéltél, én meg hagytam. Az más.'},
      {id:'vigyazz',l:'Vigyázz magadra. Komolyan.',once:'case',eff:{rel:{nora:3},f:'sms_nora_vigyazz'},r:()=>'Ezt én szoktam mondani neked, Dénes.'},
      {id:'szeged',l:'Elmentél volna Szegedre, ha megkérlek, hogy maradj?',once:'case',cond:()=>cIdx()>=2,eff:{rel:{nora:2},f:'sms_nora_szeged'},r:()=>'Te sosem kérsz semmit. Ezért szeretnek a nők. És ezért mennek el.'}
    ]
  },
  laci:{
    out:[
      {id:'hallott',l:'Hallottál valamit?',once:'day',eff:{rel:{laci:1}},r:()=>{const h=takeHint();return h?'Itt mindenki beszél, csak nem nekem. De ezt hallottam: '+h:'Semmit, amit ne tudnál. Gyere be, akkor talán te is hallasz valamit.'}},
      {id:'hely',l:'Tarts nekem egy helyet.',once:'day',eff:{crave:12,rel:{laci:1}},r:()=>'A sarokasztal a tiéd. Mint mindig.'},
      {id:'nem',l:'Ma nem megyek be.',once:'day',eff:{crave:-6,rel:{laci:1},f:'sms_laci_nem'},r:()=>pk(['Jól teszed. Pista bácsi majd iszik helyetted.','Ezt szeretem hallani. Az üzletnek rossz, neked jó.','Rendben. A pohár megvár. Remélem, sokáig.'])},
      {id:'apa',l:'Milyen volt apám, amikor még ide járt?',once:'case',eff:{rel:{laci:3},f:'sms_laci_apa'},r:()=>'Csendes. Egy fröccs, egy újság. Ha valaki hangos lett, elég volt ránéznie. Te ugyanígy nézel. Csak te nem mész haza utána.'}
    ],
    inc:[{id:'i1',day:1,at:21*60+30,dl:180,x:'Pista bácsi kérdezi, merre vagy. Az asztalod üres.',
      opts:[{l:'Ma nem megyek.',eff:{crave:-6,f:'sms_laci_nem'},r:()=>'Megmondom neki. Örülni fog. Én is.'},{l:'Fél óra, és ott vagyok.',eff:{crave:15},r:()=>'Kitöltöm.'}],miss:{eff:{}}}]
  },
  boss:{
    out:[
      {id:'jel',l:()=>nEv()>=6?`Jelentés: ${nEv()} bizonyíték, megvan az irány.`:'Jelentés: haladunk.',once:'day',eff:()=>({pat:nEv()>=6?5:-3}),r:()=>nEv()>=6?'Rendben. Ne álljon meg.':'A „haladunk” nem bizonyíték, Mátrai.'},
      {id:'nap',l:'Kérek még egy napot.',once:'case',eff:{pat:-4,f:'sms_fonok_halasztas'},r:()=>'Egyet. Nem kettőt.'},
      {id:'koszi',l:'Köszönöm a bizalmat.',once:'case',cond:()=>S.pat>=60,eff:{pat:3},r:()=>'Ne köszönje. Hozzon eredményt.'}
    ],
    inc:[{id:'i1',day:1,at:9*60+20,dl:180,x:'Délre kérek egy összefoglalót. Rövidet.',
      opts:[{l:'Délre ott lesz.',eff:()=>({pat:nEv()>=4?4:-2}),r:()=>nEv()>=4?'Láttam. Ez már valami.':'Ez kevés volt, Mátrai. Ennél többet várok.'},{l:'Még nincs mit összefoglalni.',eff:{pat:-4},r:()=>'Akkor legyen. Holnap reggelre.'}],
      miss:{eff:{pat:-6},x:'Dél elmúlt. Nem kaptam semmit.'}}]
  },
  _staff:{
    out:[
      {id:'uj',l:'Van valami új?',once:'day',eff:{},r:cid=>{const st=staffState(cid),v=STV[cid];if(st.k==='off')return v.off;if((S.loy[cid]||60)<40)return v.cold;const h=takeHint();return h?v.tip+' '+h:v.none}},
      {id:'koszi',l:'Köszönöm a mai munkát.',once:'case',eff:cid=>({loy:{[cid]:5}}),r:cid=>STV[cid].thanks},
      {id:'pihen',l:'Menj haza időben ma. Megérdemled.',once:'case',eff:cid=>({loy:{[cid]:3}}),r:cid=>STV[cid].rest}
    ]
  },
  bence:{inc:[{id:'i1',day:0,at:22*60+10,dl:240,x:'Főhadnagy úr, holnap mivel kezdjek?',
    opts:[{l:'A szomszédokkal. Mindegyikkel.',eff:{loy:{bence:3}},r:()=>'Igenis! Hétkor kezdek.'},{l:'Aludj, Bence.',eff:{loy:{bence:1}},r:()=>'Igenis. Ön is, főhadnagy úr.'}],miss:{eff:{loy:{bence:-2}}}}]},
  feher:{inc:[{id:'i1',day:2,at:19*60,dl:300,x:'Hogy alszik mostanában, főhadnagy?',
    opts:[{l:'Sehogy.',eff:{loy:{feher:3},crave:-5,f:'sms_feher_oszinte'},r:()=>'Köszönöm, hogy őszinte. Ez az első lépés, tudja.'},{l:'Jól.',eff:{},r:()=>'Értem. Ha egyszer nem jól, írjon.'}],miss:{eff:{}}}]}
};
const defOf=id=>{const c=ct(id);return SMSD[id]||null};
function outOf(id){const c=ct(id);return(c.staff?SMSD._staff.out:(SMSD[id]&&SMSD[id].out))||[]}
function incOf(id){return(SMSD[id]&&SMSD[id].inc)||[]}
const callf=(v,id)=>typeof v==='function'?v(id):v;
function smsInit(s){s.sms=s.sms||{th:{},un:{},used:{},pend:[],ask:{}};s.rel=Object.assign({},REL0,s.rel||{})}
function smsPush(id,me,x){const s=S.sms;(s.th[id]=s.th[id]||[]).push({m:me?1:0,t:S.t,x});if(!me&&S.phone!==id)s.un[id]=(s.un[id]||0)+1}
function smsIn(id,x){const c=ct(id);smsPush(id,0,x);note(`<b>SMS, ${esc(c?c.n():id)}:</b> ${x}`,'msg')}
function smsMirror(txt){
  const m=/^<b>SMS, ([^:<]+):<\/b>\s*([\s\S]*)$/.exec(txt||'');if(!m||!S.sms)return;
  const nm=m[1].trim().toLowerCase();
  const c=CONTACTS.find(c=>c.ok()&&(c.n().toLowerCase()===nm||c.n().toLowerCase().split(/\s+/).includes(nm)||(c.id==='detti'&&/detti|bernadett/.test(nm))||(c.id==='apa'&&nm==='apa')));
  if(c)smsPush(c.id,0,m[2]);
}
function smsEff(e){
  if(!e)return;
  if(e.rel)for(const k in e.rel)S.rel[k]=clamp((S.rel[k]!=null?S.rel[k]:REL0[k])+e.rel[k]);
  if(e.loy)for(const k in e.loy)S.loy[k]=clamp((S.loy[k]||60)+e.loy[k]);
  if(e.pat)S.pat+=e.pat;if(e.crave)S.crave=clamp(S.crave+e.crave);
  if(e.f)[].concat(e.f).forEach(setF);
  checkPat();
}
function useKey(id,o){return id+':o:'+o.id+(o.once==='day'?':'+Math.floor(S.t/1440):'')}
function smsOpts(id){
  const s=S.sms,a=s.ask[id];
  if(a){const q=incOf(id).find(x=>x.id===a.q);if(q)return q.opts.map((o,i)=>Object.assign({},o,{k:'r'+i,rep:1}))}
  return outOf(id).filter(o=>!s.used[useKey(id,o)]&&(!o.cond||o.cond(id))).map(o=>Object.assign({},o,{k:o.id}));
}
function garble(t){
  const st={'á':'a','é':'e','í':'i','ó':'o','ö':'o','ő':'o','ú':'u','ü':'u','ű':'u'};let r='';
  for(const ch of t.toLowerCase().replace(/[„”.,!?:]/g,'')){r+=Math.random()<.45&&st[ch]?st[ch]:ch;if(/[a-z]/.test(ch)&&Math.random()<.06)r+=ch}
  const a=r.split('');for(let i=0;i<2&&a.length>4;i++){const j=1+Math.floor(Math.random()*(a.length-3));[a[j],a[j+1]]=[a[j+1],a[j]]}
  return a.join('')+'..';
}
function smsSend(id,k){
  const c=ct(id);if(!c||!c.ok()||S.ended)return;
  const s=S.sms,o=smsOpts(id).find(x=>x.k===k);if(!o)return;
  const drunk=S.alc>55,h=hourOf(S.t),late=h<6;
  const text=callf(o.l,id);
  smsPush(id,1,drunk?garble(text):text);
  if(o.rep)delete s.ask[id];else s.used[useKey(id,o)]=1;
  let reply,d=o.d||(5+Math.floor(Math.random()*30));
  if(drunk){const dr=DRUNK[c.staff?'_staff':id]||DRUNK._staff;reply=dr[0];smsEff(dr[1]||(c.staff?{loy:{[id]:-4}}:null));setF('sms_reszeg');setF('sms_reszeg_'+(c.staff?'stab':id));S.smsDrunk=(S.smsDrunk||0)+1}
  else{smsEff(callf(o.eff,id));reply=o.r?o.r(id):'';if(late&&(c.staff||id==='boss'))smsEff(c.staff?{loy:{[id]:-3}}:{pat:-3})}
  if(id==='detti'&&has('anna_vege')&&!has('anna_utolso'))reply='';
  if(reply)s.pend.push({id,at:S.t+3+d,x:reply});
  act(3);checkPat();render();
}
function checkSms(){
  const s=S.sms;if(!s)return;
  for(const p of s.pend.slice()){if(S.t<p.at)continue;s.pend.splice(s.pend.indexOf(p),1);smsIn(p.id,p.x)}
  for(const c of CONTACTS){
    if(!c.ok())continue;
    for(const q of incOf(c.id)){
      const key=c.id+':i:'+q.id;if(s.used[key])continue;
      const at=q.day*1440+q.at;if(S.t<at)continue;
      s.used[key]=1;if(S.t>at+600||s.ask[c.id])continue;
      smsIn(c.id,callf(q.x,c.id));s.ask[c.id]={q:q.id,dl:S.t+(q.dl||240)};
    }
  }
  for(const id in s.ask){const a=s.ask[id];if(S.t<=a.dl)continue;delete s.ask[id];const q=incOf(id).find(x=>x.id===a.q);if(q&&q.miss){smsEff(q.miss.eff);if(q.miss.x)smsIn(id,q.miss.x)}}
}
const PHONE_SVG='<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><rect x="6" y="2.5" width="12" height="19" rx="2.6" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M10 18.5h4" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>';
const smsUnread=()=>S&&S.sms?Object.entries(S.sms.un).reduce((a,[id,n])=>a+(ct(id)&&ct(id).ok()?n:0),0):0;
const stripT=x=>String(x).replace(/<[^>]+>/g,'');
function renderPhone(){
  const el=$('#phone');if(!el)return;
  if(!S||!S.phone){el.hidden=true;el.innerHTML='';return}
  el.hidden=false;
  const top=(inner)=>`<div class="phbg" data-a="phclose"></div><div class="ph" role="dialog" aria-label="Telefon"><div class="phst"><span>${clock(S.t)}</span><span>${S.alc>55?'részeg':S.fat>85?'kimerült':''}</span></div>${inner}</div>`;
  if(S.phone==='list'){
    const list=CONTACTS.filter(c=>c.ok());
    el.innerHTML=top(`<div class="phhd"><b>Üzenetek</b><button class="phx" data-a="phclose" aria-label="Bezár">×</button></div><div class="phl">${list.map(c=>{const th=S.sms.th[c.id]||[],last=th[th.length-1],u=S.sms.un[c.id]||0,ask=S.sms.ask[c.id],p=c.p();
      return`<button class="phc${u||ask?' new':''}" data-a="ph:${c.id}">${p?sil(p,'phav'):''}<div><b>${esc(c.n())}</b><span>${last?(last.m?'Te: ':'')+esc(stripT(last.x)):esc(c.sub()||'')}</span></div><i>${last?clock(last.t):''}${u?`<em>${u}</em>`:''}</i></button>`}).join('')}</div><p class="phn">Amit írsz, az számít: a kapcsolataidat, a stáb lojalitását és a főnököd türelmét is alakítja. Részegen írni kockázatos.</p>`);
    return;
  }
  const c=ct(S.phone);if(!c||!c.ok()){S.phone='list';return renderPhone()}
  S.sms.un[c.id]=0;
  const th=S.sms.th[c.id]||[],pend=S.sms.pend.filter(p=>p.id===c.id).sort((a,b)=>a.at-b.at)[0],opts=smsOpts(c.id),drunk=S.alc>55,p=c.p();
  el.innerHTML=top(`<div class="phhd th"><button class="phx" data-a="phback" aria-label="Vissza">‹</button>${p?sil(p,'phav'):''}<div><b>${esc(c.n())}</b><span>${pend?'gépel…':esc(c.sub()||'')}</span></div><button class="phx" data-a="phclose" aria-label="Bezár">×</button></div>
  <div class="phm">${th.map(m=>`<div class="bb ${m.m?'me':'they'}">${m.x}<time>${clock(m.t)}</time></div>`).join('')||'<p class="phe">Még nem írtatok egymásnak.</p>'}${pend?'<div class="bb they typing"><i></i><i></i><i></i></div>':''}</div>
  <div class="phin">${pend?`<button class="phw" data-a="phwait">Megvárod a választ · ${Math.max(1,pend.at-S.t)} perc</button>`:''}${drunk&&opts.length?'<p class="phwarn">Részeg vagy. Amit most írsz, azt holnap is elolvassák.</p>':''}${opts.length?`<div class="sugs">${opts.map(o=>`<button class="sug${o.rep?' rep':''}" data-a="sms:${c.id}:${o.k}">${esc(callf(o.l,c.id))}</button>`).join('')}</div>`:(pend?'':'<p class="phe">Most nincs mit írnod neki.</p>')}</div>`);
  const m=el.querySelector('.phm');if(m)m.scrollTop=m.scrollHeight;
}

// ---------- két évvel később ----------
function epilogue2(m){
  const f=Object.assign({},(m.persist&&m.persist.f)||{},S.f),R=Object.assign({},REL0,S.rel||{});
  const res=S.ended,v=S.variant,done=m.done||{};
  const vals=Object.values(done),nA=vals.filter(d=>d.g==='A').length,solved=vals.filter(d=>d.res==='win'||(d.res==='multi'&&(d.g==='A'||d.g==='B'))).length;
  const drinks=Object.values(m.drinks||{}).reduce((a,b)=>a+b,0);
  const loyAvg=STAFF.reduce((a,id)=>a+(S.loy[id]!=null?S.loy[id]:60),0)/STAFF.length;
  const sober=!!f.aa_beszed&&(S.drinks||0)===0,relapse=!!f.aa_beszed&&!sober;
  const together=(f.anna_utolso||((f.anna_egyutt||f.anna_vissza||f.anna_pecs_igen||f.anna_pecs_nem)&&!f.anna_vege))&&R.detti>=40;
  let sc=0;
  sc+=res==='win'||res==='multi'?2:res==='wrong'?-1:-2;
  sc+=sober?2:relapse?0:-2;
  sc+=R.lili>=65||f.lili_temeto?1:R.lili<35?-1:0;
  sc+=together?1:0;sc+=loyAvg>=65?1:loyAvg<40?-1:0;sc+=nA>=5?1:0;sc-=f.sms_reszeg?1:0;
  const E2=sc>=5?['Túlpart','A folyó túlsó partján állsz. Nem a régi életed, és nem is egy új. Csak a tiéd.']:sc>=2?['Híd','Félúton vagy. A híd tart, ha nem nézel le.']:sc>=0?['Sodrás','Nem süllyedtél el. De a víz visz, nem te mész.']:['Mélység','Vannak, akik a folyóba néznek, és vannak, akiket a folyó néz.'];
  let t=`<h2>Két évvel később</h2><p class="deck">Befejezés: ${E2[0]}</p>`;
  // munka
  if(res==='fired')t+='<p>Nem vagy többé rendőr. A jelvényt egy fiókba tetted, a fegyvert leadtad. A Józsefvárosban bérelsz egy irodát egy fodrászat fölött: eltűnt férjek, hűtlen üzlettársak, egy kutya, amit végül megtalálsz. Szép Viktória egyszer felhív egy régi ügy miatt. Udvarias, rövid. A végén azt mondja: „Kár magáért, Mátrai.” Nem tudod eldönteni, dicséret volt-e.</p>';
  else if(res==='wrong')t+='<p>A téves vád után áthelyeznek a betörésekhez. Lopott biciklik, feltört pincék, egy nyugdíjas, akinek a kitüntetéseit vitték el. Megtalálod a kitüntetéseket. Az asszony sír, és megsimogatja az arcod. Gyilkossági ügyet többé nem kapsz. Néha éjjel arra ébredsz, hogy valaki ül egy cellában helyetted is.</p>';
  else t+=`<p>A csoportvezetői irodában ülsz, az ablakból a Dunára látsz. ${loyAvg>=65?'A stábod követ, nem kell kérned. Bodnár reggelente kávét hoz, Halász a régi lemezeiről mesél, és Keleti helyét egy fiatal orvos vette át, aki fél tőled, aztán már nem.':loyAvg>=45?'A stáb tisztel, de nem szeret. Elvégzik, amit kérsz, és nem mondanak többet, mint amennyit muszáj.':'A stábod udvarias és hideg. Két év alatt hárman kérik az áthelyezésüket. Mindegyiket aláírod.'} ${nA>=5?'A rendőrtiszti akadémián a te ügyeidet tanítják, a neved nélkül. Egy hallgató egyszer megkérdezi, ki volt a nyomozó. Az oktató vállat von: „Valaki, aki nem adta fel.”':''}</p>`;
  if(f.bence_halott)t+='<p>Bence sárga cetlije még mindig ott van az asztalán. Minden novemberben virágot viszel a sírjára, egyedül, korán reggel, hogy senki ne lásson.</p>';
  else t+=`<p>Bence elvégzi a tiszti akadémiát. ${loyAvg>=55?'Az első saját ügyét megoldja, és este felhív, csak hogy elmondja. Nem tudsz mit mondani. Ő tudja, mit jelent a csend.':'Egy másik osztályra kéri magát. Az ajtóban kezet nyújt. Ennyi.'}</p>`;
  // józanság
  const sanyiEl=v==='c'&&(res==='win'||res==='multi');
  if(sober&&sanyiEl)t+='<p>Hétszázharminc napja nem iszol. Minden szerda este a Szent Vince alagsorában ülsz, Sanyi széke mellett, ami üres. A fiatal plébános minden héten kirakja. Egyszer levelet kapsz a börtönből, egyetlen mondattal: <i>„Hány napja, testvér?”</i> Visszaírod a számot. Többet nem ír.</p>';
  else if(sober&&f.sanyi_szponzor)t+='<p>Hétszázharminc napja nem iszol. Sanyival minden szerda este a Szent Vince alagsorában ülsz, és egy idő után már te vagy az, akinek az újak a kezét szorítják a gyűlés végén. Egyszer egy fiatal rendőr ül be hátulra. Felismered a remegő kezét. Melléülsz.</p>';
  else if(sober)t+='<p>Nem iszol. Nem könnyű, és nem is lesz az. A hűtőben ásványvíz áll a pálinka helyén. Néha kinyitod, és sokáig nézed a hideg fényt.</p>';
  else if(relapse)t+='<p>Kétszer csúszol vissza. Egyszer egy temetés után, egyszer minden ok nélkül, egy kedd este. Mindkétszer visszamész a gyűlésre. '+(sanyiEl?'Sanyi széke üres. Valaki más csinál helyet maga mellett.':'Sanyi nem kérdez semmit, csak helyet csinál maga mellett.')+'</p>';
  else if(drinks>=30)t+='<p>Iszol. Az orvos a májadról beszél, számokkal, amiket nem jegyzel meg. Laci egy este nem tölt többet. „Elég, Dénes.” Kimész az esőbe, és a sarkon a nonstopban veszel egy üveget. Reggel nem emlékszel, hogyan értél haza.</p>';
  else t+='<p>Iszol, de kevesebbet. Ezt mondod magadnak. Egy fröccs a Hordóban, egy kupica otthon. A remegés a kezedben néha már délelőtt jön. Senkinek nem mutatod meg.</p>';
  // Lili
  if(R.lili>=70||f.lili_temeto)t+=`<p>Lili ${f.lili_elenged?'Bécsben':'a Zeneakadémián'} adja az első önálló hangversenyét. Az első sorban ülsz${sober?', józanul,':''} egy kölcsönzött öltönyben. A ráadás a Goldberg-ária. A végén nem néz rád, csak meghajol, és a taps alatt kezével megérinti a zongora fedelét, ahogy a nagyapja szokta a kocsija tetejét, mielőtt beszállt. ${f.sms_lili_ejjel||f.sms_lili_buszke?'A telefonodban ott van minden éjszakai üzenete. Egyet sem törölsz.':''}</p>`;
  else if(R.lili>=40)t+=`<p>Lilivel havonta egyszer vacsoráztok. Ő beszél, te kérdezel. ${f.lili_elenged?'Bécsből jön fel, vonattal, és mindig ugyanabban a kabátban.':'Egy albérletben lakik két lánnyal, és a kulcsodat nem adja vissza.'} Egyszer megkérdezi, boldog vagy-e. Azt mondod, nem tudod. „Az jobb, mint a nem” — feleli.</p>`;
  else t+=`<p>Lili diplomaosztójára nem hívnak meg. Az anyjától tudod meg, utólag, egy rövid üzenetben. ${f.sms_reszeg_lili?'Valahol a telefonodban van egy üzenet, amit egy éjjel írtál neki. Ő nem törölte. Te nem mered elolvasni.':'Írsz neki egy hosszú levelet. Három hét múlva válaszol, két sorban. Megtartod.'}</p>`;
  // Detti, Nóra
  if(together)t+=`<p>Detti${f.anna_utolso?' a Szent János sürgősségi osztályát vezeti, és a te lakásodból jár be, reggel hatkor, futva':' a konyhaasztalnál ül, a lábát maga alá húzva, és egy szakcikket olvas'}. ${R.detti>=65?'Nyáron egy hétre elmentek a Balatonra. Az első este azt mondja, a kávéd még mindig borzalmas. Igaza van. Megiszod.':'Néha napokig alig beszéltek. Aztán egy éjjel ő ébreszt fel, mert rosszat álmodtál, és nem kérdezi, mit.'}</p>`;
  else if(f.anna_vege)t+=`<p>Detti Pécsen él. ${R.detti>=60?'Karácsonykor küld egy képeslapot, rajta egy kórházi folyosó, és egyetlen mondat: „Remélem, eszel.” Válaszolsz. Ennyi maradt, és ez is valami.':'Nem írtok egymásnak. Egyszer egy szakmai konferencia plakátján látod a nevét. Sokáig állsz előtte.'}</p>`;
  else if(R.nora>=65||f.sms_nora_ejjel)t+='<p>Nóra Szegedre költözött a nővéréhez. Születésnapodon küld egy fényképet a Tiszáról, szöveg nélkül. Tudod, mit jelent: ugyanaz a víz, csak máshol.</p>';
  else t+='<p>Egyedül élsz. A lakásban rend van, mert nincs, aki rendetlenséget csináljon. A villamos ugyanúgy zörög el a ház alatt.</p>';
  // apa, Hordó
  if(v==='b'&&(res==='win'||res==='multi'))t+=`<p>A Hordót eladták. ${R.laci>=65?'Havonta egyszer meglátogatod Lacit a börtönben. Nem beszéltek apádról. Sakkoztok. Mindig ő nyer.':'Lacit nem látogatod meg. Egyszer levelet kapsz tőle, egyetlen sor: „A sarokasztal a tiéd volt. Mindig.” Nem válaszolsz.'}</p>`;
  else t+=`<p>${sober?'A Hordóban Laci kérdés nélkül tesz eléd egy ásványvizet. Pista bácsi a sarokban ül. Te a pultnál.':'A Hordóban Laci kérdés nélkül tölt. A sarokasztal üres, apád helye. Nem ülsz oda.'}</p>`;
  t+=`<p>${f.apa_nyilvanos?'Apád neve bekerült a lapokba, és onnan kiesett, ahogy minden név. ':f.apa_titok?'Apád titka veled marad. ':''}${f.sms_apa_szeret?'A telefonodban még megvan a nővér üzenete: „Tudom. Mondja meg neki, hogy tudom.” Nem törlöd ki.':'Apád sírjánál néha megállsz. Nem beszélsz hozzá. Ő sem beszélt sokat.'}</p>`;
  t+=`<p><i>${E2[1]}</i></p><p class="mut">${solved}/10 lezárt ügy, ebből ${nA} kiváló · ${sober?'két éve józan':relapse?'kétszer visszaesett':'iszik'} · Lili: ${R.lili>=70?'közel':R.lili>=40?'kapcsolatban':'távol'}</p><p class="fin">Vége</p>`;
  return t;
}

// ---------- RENDER ----------
function meter(l,v,cls){return`<div class="meter ${cls||''}"><span>${l}</span><i style="--v:${v}%"></i></div>`}
function renderHUD(){
  const warn=[S.fat>85?'alig látsz':'',S.crave>70?'remeg a kezed':'',S.alc>55?'részeg vagy':''].filter(Boolean).join(' · ');
  const nd=Object.values(S.docs).filter(d=>d.n).length,nl=autoLeads().length+shownHints().length;
  $('#hud').innerHTML=`<div class="when"><b>${clock(S.t)}</b><span>${dayLabel(S.t)}</span></div>
  <div class="meters">${meter('Fáradtság',S.fat,S.fat>85?'hot':'')}${meter('Alkohol',S.alc,S.alc>55?'hot':'')}${meter('Sóvárgás',S.crave,S.crave>70?'hot':'')}${meter('Főnöki türelem',Math.max(0,S.pat),S.pat<40?'hot':'')}</div>
  <div class="cash"><button class="phb" data-a="phone" aria-label="Telefon, üzenetek">${PHONE_SVG}${smsUnread()?`<em>${smsUnread()}</em>`:''}</button><div><b>${S.money.toLocaleString('hu-HU')} Ft</b><span>${warn||'&nbsp;'}</span></div></div>
  <nav>${[['map','Város'],['board','Tábla'],['docs','Akták'+(nd?` <em>${nd}</em>`:'')],['staff','Stáb'],['log','Napló'+(nl?` <em>${nl}</em>`:'')],['save','Mentés']].map(([k,l])=>`<button data-a="tab:${k}" class="${(S.tab||'map')===k?'on':''}">${l}</button>`).join('')}<button data-a="title" class="casebtn">${CASE.title}</button></nav>`;
}
const RIV=[[474,-320],[470,0],[456,80],[468,160],[492,240],[486,320],[478,400],[500,480],[530,560],[548,630],[560,700],[580,1020]];
function smooth(pts){let d='M'+pts[0].join(' ');for(let i=1;i<pts.length;i++){const a=pts[i-1],b=pts[i];d+=` Q${a[0]} ${a[1]} ${(a[0]+b[0])/2} ${(a[1]+b[1])/2}`}return d+' L'+pts[pts.length-1].join(' ')}
// ---- élő város: autók, villamos, hajók, ablakfények ----
function cityLife(nb,roads,river,bridges){
  const rm=matchMedia('(prefers-reduced-motion: reduce)').matches;
  let sd=7;const r=()=>(sd=(sd*9301+49297)%233280)/233280;
  const beam=nb?(nb===2?.55:.35):.12,win=nb?(nb===2?.85:.6):.25;
  const mv=(path,dur,beg,rev)=>rm?'':`<animateMotion dur="${dur}s" begin="-${beg}s" repeatCount="indefinite" rotate="auto" path="${path}"${rev?' keyPoints="1;0" keyTimes="0;1" calcMode="linear"':''}/>`;
  const car=(c)=>`<rect x="-5.5" y="-2.4" width="11" height="4.8" rx="1.6" fill="${c}" stroke="#0b0f12" stroke-width=".6"/><rect x="-1.5" y="-1.9" width="4" height="3.8" rx=".8" fill="#0b0f12" opacity=".55"/><path d="M5.5 -2.4 L28 -9 L28 9 L5.5 2.4Z" fill="url(#lbeam)" opacity="${beam}"/><circle cx="5.4" cy="-1.5" r=".9" fill="#fff3c4"/><circle cx="5.4" cy="1.5" r=".9" fill="#fff3c4"/><circle cx="-5.4" cy="-1.6" r=".8" fill="#ff4a3a"/><circle cx="-5.4" cy="1.6" r=".8" fill="#ff4a3a"/>`;
  const CC=['#2a3238','#3a2a2a','#2b3346','#40403c','#1f2428','#4a3c2a'];
  let o=`<defs><linearGradient id="lbeam" x1="0" x2="1"><stop offset="0" stop-color="#fff1c2" stop-opacity=".9"/><stop offset="1" stop-color="#fff1c2" stop-opacity="0"/></linearGradient><radialGradient id="lglow"><stop offset="0" stop-color="#ffd68a" stop-opacity=".9"/><stop offset="1" stop-color="#ffd68a" stop-opacity="0"/></radialGradient></defs>`;
  // ablakfények
  for(let i=0;i<46;i++){const x=Math.round(-40+r()*1080),y=Math.round(20+r()*680);if(Math.abs(x-480-(y/700)*60)<60)continue;
    o+=`<circle cx="${x}" cy="${y}" r="${(1.2+r()*1.4).toFixed(1)}" fill="#ffd68a" opacity="${(win*.6).toFixed(2)}">${rm?'':`<animate attributeName="opacity" values="${(win*.2).toFixed(2)};${win.toFixed(2)};${(win*.35).toFixed(2)}" dur="${(4+r()*9).toFixed(1)}s" begin="-${(r()*9).toFixed(1)}s" repeatCount="indefinite"/>`}</circle>`}
  // autók az utakon
  roads.forEach((d,i)=>{const n=i<2?3:2;for(let k=0;k<n;k++){const dur=(16+r()*18).toFixed(1);o+=`<g>${car(CC[(i+k)%CC.length])}${mv(d,dur,(r()*dur).toFixed(1),k%2)}</g>`}});
  // villamos a körúton
  [0,1].forEach(i=>{const dur=46+i*8;o+=`<g><rect x="-14" y="-3.2" width="28" height="6.4" rx="2.4" fill="#e6b21f" stroke="#5a4510" stroke-width=".7"/>${[-10,-5,0,5,10].map(x=>`<rect x="${x-1.6}" y="-2" width="3.2" height="4" rx=".6" fill="${nb?'#fff0b8':'#6b5a2c'}"/>`).join('')}${mv(roads[i],dur,(r()*dur).toFixed(1),i)}</g>`});
  // hidakon átkelő autók
  bridges.forEach(([x1,y,x2],i)=>{const p=`M${x1} ${y} L${x2} ${y}`;const dur=(5+r()*4).toFixed(1);o+=`<g>${car(CC[i%CC.length])}${mv(p,dur,(r()*dur).toFixed(1),i%2)}</g>`});
  // hajók a Dunán
  const boat=(w,c,l)=>`<path d="M${-w} -4 L${w} -4 L${w+5} 0 L${w} 4 L${-w} 4Z" fill="${c}" stroke="#0b0f12" stroke-width=".7"/><rect x="${-w*.5}" y="-2.6" width="${w*.6}" height="5.2" rx="1" fill="#2a3238"/><circle cx="${-w*.3}" cy="0" r="1.1" fill="${l}"/><circle cx="${w*.1}" cy="0" r="1.1" fill="${l}"/><circle cx="${w+4}" cy="0" r="6" fill="url(#lglow)" opacity="${nb?.8:.2}"/>`;
  o+=`<g>${boat(18,'#3c4650','#ffe2a0')}${mv(river,120,20,0)}</g><g>${boat(26,'#4a3a2c','#ffd27a')}${mv(river,170,90,1)}</g><g>${boat(9,'#d9d3c4','#ffffff')}${mv(river,75,40,0)}</g>`;
  // futók a budai parton
  const bank=`M${RIV.map(p=>`${p[0]-40} ${p[1]}`).join(' L')}`;
  for(let k=0;k<3;k++)o+=`<g><circle r="1.8" fill="#c9d3d6" opacity=".8"/>${mv(bank,(180+r()*80).toFixed(0),(r()*200).toFixed(0),k%2)}</g>`;
  return o;
}
function renderMap(){
  const h=hourOf(S.t),night=h<7||h>=17?(h>=21||h<5?.42:.26):0;
  const buda='M-700 -320 '+RIV.map(p=>`L${p[0]-22} ${p[1]}`).join(' ')+' L-700 1020 Z';
  const narrow=$('.mapwrap').clientWidth<600;
  $('#map').setAttribute('viewBox',narrow?'70 30 880 660':'0 0 1000 700');
  const hills=[[150,140,110],[260,330,90],[120,470,120],[300,560,80],[60,260,70]].map(([x,y,r])=>[0,1,2].map(k=>`<ellipse cx="${x}" cy="${y}" rx="${r-k*28}" ry="${(r-k*28)*.7}" class="ctr"/>`).join('')).join('');
  const bridgeL=[175,300,382,470,560].map(y=>{const p=RIV.reduce((a,b)=>Math.abs(b[1]-y)<Math.abs(a[1]-y)?b:a);return[p[0]-42,y,p[0]+42]});
  const bridges=bridgeL.map(([x1,y,x2])=>`<line x1="${x1}" y1="${y}" x2="${x2}" y2="${y}" class="bridge"/>`).join('');
  const roadD=['M488 170 Q705 245 690 360 Q665 485 522 548','M505 40 Q880 200 830 420 Q770 610 610 692','M492 300 L960 240','M488 384 L990 430','M512 472 L900 660','M700 0 L760 700','M430 170 Q300 200 160 120','M440 385 Q300 380 120 470','M465 520 Q380 600 260 690'];
  const roads=roadD.map(d=>`<path d="${d}" class="road"/>`).join('');
  const pins=Object.entries(L).filter(([id,l])=>visible(l)||id===S.loc).map(([id,l])=>{
    const cur=id===S.loc,closed=isClosed(l,h),tm=cur?'itt vagy':travelMin(S.loc,id)+' perc';
    const left=!!l.la,nm=narrow?l.m:l.n;
    return`<g class="pin${cur?' cur':''}${closed?' closed':''}${l.crime?' crime':''}" data-a="go:${id}" transform="translate(${l.x} ${l.y})" tabindex="0" role="button" aria-label="${esc(l.n)}, ${tm}">
      <circle r="24" class="hit"/>${cur?'<circle r="15" class="ring"/>':''}${l.crime||(l.hs&&l.hs.some(x=>/holttest|áldozat/i.test(x.l||"")))?'<g class="siren"><circle cx="-9" cy="-15" r="6" class="hb"/><circle cx="1" cy="-15" r="6" class="hr"/><circle cx="-9" cy="-15" r="3" class="sb"/><circle cx="1" cy="-15" r="3" class="sr"/></g>':''}<circle r="8" class="dot"/>
      <text x="${left?-16:16}" y="-2" text-anchor="${left?'end':'start'}" class="lbl">${esc(nm)}</text>
      ${narrow?'':`<text x="${left?-16:16}" y="15" text-anchor="${left?'end':'start'}" class="sub">${closed?'zárva · ':''}${tm}</text>`}</g>`}).join('');
  const svg=$('#map');
  if(!svg.querySelector('.gbase'))svg.innerHTML='<g class="gbase"></g><g class="gnight"></g><g class="glife"></g><g class="gpins"></g>';
  svg.querySelector('.gbase').innerHTML=`<rect x="-700" y="-320" width="2400" height="1340" class="pest"/><path d="${buda}" class="buda"/>${hills}${roads}
  <path d="${smooth(RIV)}" class="river"/><path d="${smooth(RIV.map(p=>[p[0]-8,p[1]]))}" class="glint"/>
  <ellipse cx="465" cy="118" rx="13" ry="50" class="island"/>${bridges}
  <text x="150" y="660" class="area">Buda</text><text x="860" y="580" class="area">Pest</text>`;
  svg.querySelector('.gnight').innerHTML=`<rect x="-700" y="-320" width="2400" height="1340" fill="#05080a" opacity="${night}" pointer-events="none"/>${CASE.snow?'<rect x="-700" y="-320" width="2400" height="1340" fill="#cfd8dc" opacity=".05" pointer-events="none"/>':''}`;
  const nb=night>.3?2:night>0?1:0,lk=S.case+'|'+nb;
  if(svg.dataset.life!==lk){svg.dataset.life=lk;svg.querySelector('.glife').innerHTML=cityLife(nb,roadD,smooth(RIV),bridgeL)}
  svg.querySelector('.gpins').innerHTML=pins;
}
function peopleHere(){return Object.entries(P).filter(([,p])=>p.loc===S.loc&&visible(p))}
function renderLoc(){
  const l=L[S.loc],h=hourOf(S.t),closed=isClosed(l,h);
  const here=peopleHere();
  const ppl=closed?'':here.map(([id,p])=>{
    const ok=inWin(h,p.h)&&!(p.staff&&S.staff[id]&&S.staff[id].busy>S.t);
    return`<button class="person${ok?'':' gone'}" data-a="talk:${id}" ${ok?'':'disabled'}>${sil(p)}<div><b>${p.n}</b><span>${p.r}${ok?'':` · ${S.staff[id]&&S.staff[id].busy>S.t?'kint dolgozik':`${p.h[0]}–${p.h[1]} óra`}`}</span></div></button>`}).join('');
  const hs=(l.hs||[]).filter(x=>reqOk(x.req));
  const hsHtml=hs.map(x=>{const d=S.hs[S.loc+':'+x.id];return`<button class="hs${d?' done':''}" data-a="hs:${x.id}" ${d?'disabled':''}>${d?'✓ ':''}${x.l}</button>`}).join('');
  const acts=[];
  if(S.loc==='otthon'){acts.push(['sleepHome','Alvás (7 óra)']);acts.push(['bottle',`Pálinka a hűtőből (${S.bottle} adag)`,S.bottle<1])}
  else if(S.loc==='kapitanysag'){acts.push(['sleepSofa','Kanapé az irodában (4 óra)']);acts.push(['coffee','Automatás kávé'])}
  else acts.push(['sleepCar','Alvás a kocsiban (3 óra)']);
  if(S.loc==='hordo'&&!closed){acts.push(['bar','Fröccs és fél deci (900 Ft)',S.money<900]);acts.push(['buy','Üveg körte haza (3 500 Ft)',S.money<3500])}
  Object.entries(CASE.actions||{}).forEach(([k,x])=>{if(x.loc===S.loc&&!closed&&reqOk(x.req)&&!(x.once&&S.f[x.f]))acts.push([k,x.l,x.cost&&S.money<x.cost])});
  const last=S.lastHs&&l.hs&&l.hs.some(x=>x.id===S.lastHs.id)?`<blockquote class="seen">${S.lastHs.t}</blockquote>`:'';
  const dayName=l.day!==undefined?'Csak '+['hétfőn','kedden','szerdán','csütörtökön','pénteken','szombaton','vasárnap'][wdOf(l.day)]+', ':'Nyitva ';
  return`<div class="pane"><h1>${l.n}</h1>${l.open?`<p class="mut">${dayName}${l.open[0]}–${l.open[1]} óra${closed?' · most zárva':''}</p>`:''}<p class="desc">${l.d}</p>${last}
  ${here.length&&!closed?`<h3>Itt van</h3><div class="list">${ppl}</div>`:''}
  ${hs.length?`<h3>Helyszín bejárása</h3><div class="list">${hsHtml}</div>`:''}
  <h3>Tevékenység</h3><div class="list">${acts.map(([a,t,d])=>`<button class="act" data-a="do:${a}" ${d?'disabled':''}>${t}</button>`).join('')}<button class="act" data-a="tab:staff">${S.loc==='kapitanysag'?'Stáb kiküldése':'Telefon: stáb kiküldése'}</button></div>
  <h3>Úti cél</h3><div class="dest">${Object.entries(L).filter(([id,x])=>id!==S.loc&&visible(x)).map(([id,x])=>`<button data-a="go:${id}">${x.n}<span>${travelMin(S.loc,id)}′</span></button>`).join('')}</div></div>`;
}
// ---- sziluettek ----
const FEM=new Set('zsófia ilona réka dóra detti bernadett viktória kata mária judit lili nóra erika anna szandra ildikó eszter ágnes éva katalin erzsébet zsuzsa zsuzsanna marika andrea krisztina edit klára margit irén piroska vera noémi orsolya petra tímea gabriella hajnalka melinda mónika rita szilvia teréz vilma rozália julianna magdolna anikó márta borbála kitti emese boglárka fanni dorina enikő beáta ibolya erzsi juci kati'.split(' '));
const SIL_FIX={'kerekes bernadett':{fem:1,blond:1,pony:1,thin:1,style:'long'},'detti':{fem:1,blond:1,pony:1,thin:1,coat:0,style:'long'},
 'szép viktória':{fem:1,glass:1,style:'bob'},'keleti mária':{fem:1,grey:1,bun:1,age:61},'fehér judit':{fem:1,glass:1,style:'short'},
 'rácz kata':{fem:1,style:'short'},'tóth bence':{style:'volume'},'halász tamás':{glass:1,style:'part'},'bodnár feri':{mous:1,wide:1,style:'receding'},
 'laci':{bald:1,wide:1},'sanyi':{grey:1,beard:1,age:68},'mátrai lili':{fem:1,style:'long',thin:1},'nóra':{fem:1,style:'wave'},
 'varga ottó':{grey:1,mous:1,style:'receding'},'vámos lajos':{grey:1,wide:1,beard:0,style:'receding'},'mátrai gyula':{grey:1,mous:1,style:'part'},
 'somogyi kristóf':{suit:1,style:'part'},'vámos gergő':{style:'short'},'szikszai imre':{wide:1,bald:1}};
function silKey(p){return(p.n||'').replace(/„[^”]*”\s*/g,'').replace(/^dr\.\s*/i,'').replace(/\s+(bv\.|alezredes|ezredes).*$/i,'').replace(/,.*$/,'').trim().toLowerCase()}
function silHash(s){let h=7;for(const c of s)h=(h*31+c.charCodeAt(0))>>>0;return h}
function silTraits(p){
  if(p._sil)return p._sil;
  const key=silKey(p),nm=key.split(/\s+/);
  const bio=((p.bio||'')+' '+(p.r||'')).toLowerCase();
  const last=nm[nm.length-1]||'';
  let fem=FEM.has(last)||nm.some(w=>/né$/.test(w))||/\b(anyja|felesége|özvegy|lánya|barátnője|nővér|ápolónő|házvezetőnő|menyasszony|asszony|nagymama|tanárnő|doktornő)\b/.test((p.r||'').toLowerCase());
  const m=bio.match(/(\d{2}) éves/);const age=m?+m[1]:(/\b(öreg|idős|nyugalmazott)\b/.test(bio)?70:45);
  const has=re=>re.test(bio);
  const h=silHash(key);
  const t={fem,age,grave:/sírja$/.test(key),
    bald:has(/kopasz/),blond:has(/szőke/),grey:has(/\bősz|fehér haj|ezüst haj/)||age>=66,
    pony:has(/lófarok/),bun:has(/konty/),
    beard:has(/szakáll/),mous:has(/bajusz/),glass:has(/szemüveg/),
    hat:has(/kalap/),cap:has(/sapk|kapucni|baseball/),
    wide:has(/széles|termetes|kövér|nagy, lassú|vállas|tagbaszakadt|nagydarab/),
    thin:has(/szikár|sovány|vékony|lefogyott|alacsony|kis, /),
    suit:has(/öltöny|zakó|nyakkendő|kosztüm/),uni:has(/egyenruh/),coat:has(/köpeny/)};
  t.style=has(/hosszú haj|kibontva/)?'long':fem?['long','bob','short','wave','bob'][h%5]:(age>=58?['receding','short','part'][h%3]:['short','part','volume','short','receding'][h%5]);
  t.dw=((h>>>4)%7)-3; t.dh=((h>>>8)%5)-2;
  const fx=SIL_FIX[key]||SIL_FIX[nm.slice(-2).join(' ')];if(fx)Object.assign(t,fx);
  if(p.sil)Object.assign(t,p.sil);
  return p._sil=t;
}
let SIDN=0;
const SKIN=['#eccbad','#e4bf9d','#dcb08c','#d3a47f','#c79373','#f0d4bb'];
const HAIRC=['#1c1612','#2e2219','#43311f','#5a3a24','#3a2618','#6b4a2e'];
const EYEC=['#4f6b7e','#5a4532','#3b2c20','#5d6a47','#7690a6','#6b5236'];
const CLOTH=['#2b2e33','#232c3a','#3a2f27','#33392c','#3b2227','#46484d','#2f3437'];
const BGS=[['#5f666d','#202427'],['#53606a','#1c2328'],['#6a6056','#24201c'],['#625a5b','#221d1f'],['#58646e','#1b2126']];
function shade(hex,k){
  const n=parseInt(hex.slice(1),16);let r=n>>16,g=n>>8&255,b=n&255;
  if(k<0){r*=1+k;g*=1+k;b*=1+k}else{r+=(255-r)*k;g+=(255-g)*k;b+=(255-b)*k}
  return'#'+[r,g,b].map(x=>Math.round(Math.max(0,Math.min(255,x))).toString(16).padStart(2,'0')).join('');
}
const f1=n=>Math.round(n*10)/10;
function sil(p,cls){
  const t=silTraits(p),h=silHash(silKey(p)||'x'),u='s'+(++SIDN);
  const bg=BGS[h%BGS.length];
  let s=`<svg class="sil ${cls||''}" viewBox="${t.grave?'0 0 120 140':'14 14 92 107'}" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><radialGradient id="${u}b" cx=".4" cy=".3" r=".85"><stop offset="0" stop-color="${bg[0]}"/><stop offset="1" stop-color="${bg[1]}"/></radialGradient><radialGradient id="${u}v" cx=".5" cy=".45" r=".72"><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".55"/></radialGradient>`;
  if(t.grave){
    return s+`<linearGradient id="${u}g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#a7a49d"/><stop offset="1" stop-color="#55534f"/></linearGradient></defs><rect width="120" height="140" fill="url(#${u}b)"/><path d="M0 112 Q60 104 120 112 V140 H0Z" fill="#26301f"/><path d="M34 128 V58 Q34 30 60 30 Q86 30 86 58 V128Z" fill="url(#${u}g)"/><path d="M34 128 V58 Q34 30 60 30" fill="none" stroke="#c9c5bc" stroke-width="1.5" opacity=".5"/><path d="M60 46 V80 M49 57 H71" stroke="#3d3b37" stroke-width="3" stroke-linecap="round"/><path d="M44 92 H76 M47 99 H73" stroke="#3d3b37" stroke-width="1.6" opacity=".6"/><rect x="84" y="116" width="7" height="12" rx="1" fill="#c94b33"/><ellipse cx="87.5" cy="112" rx="2" ry="4" fill="#ffd28a"/><circle cx="87.5" cy="112" r="9" fill="#ffd28a" opacity=".18"/><rect width="120" height="140" fill="url(#${u}v)"/></svg>`;
  }
  const age=t.age,fem=t.fem;
  const skin=SKIN[(h>>>3)%SKIN.length],sd=shade(skin,-.3),sl=shade(skin,.25);
  const hb=t.blond?['#b8935a','#9f7b46'][h%2]:t.grey?(age>=74?'#cfcbc4':'#8f8b85'):HAIRC[(h>>>5)%HAIRC.length];
  const hh=shade(hb,.38),hl=shade(hb,-.4);
  const eye=EYEC[(h>>>7)%EYEC.length];
  const cloth=t.uni?'#1e2a3c':t.coat?'#e3e0d8':CLOTH[(h>>>9)%CLOTH.length];
  const W=(t.wide?118:t.thin?86:fem?92:102)+t.dw*2;
  const rx=(fem?19.2:21)+(t.wide?2.6:t.thin?-1.8:0)+t.dw*.4,ry=(fem?24.5:26)+t.dh*.45;
  const hx=60,hy=age>=68?60:57,chin=hy+ry,jw=rx*(fem?.42:t.wide?.68:.56);
  const ey=hy+1.5,ex=rx*.43,ew=fem?4.9:4.6,eh=fem?2.7:2.3,ny=hy+ry*.4,my=hy+ry*.66,mw=rx*(fem?.36:.38);
  const ht=hy-ry*.86,fy=hy-ry*.42,sy=113,nw=fem?7:t.wide?11:9;
  s+=`<radialGradient id="${u}s" cx=".36" cy=".34" r=".78"><stop offset="0" stop-color="${sl}"/><stop offset=".55" stop-color="${skin}"/><stop offset="1" stop-color="${sd}"/></radialGradient>`+
    `<linearGradient id="${u}h" x1="0" y1="0" x2=".6" y2="1"><stop offset="0" stop-color="${hh}"/><stop offset=".45" stop-color="${hb}"/><stop offset="1" stop-color="${hl}"/></linearGradient>`+
    `<linearGradient id="${u}c" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${shade(cloth,.22)}"/><stop offset=".5" stop-color="${cloth}"/><stop offset="1" stop-color="${shade(cloth,-.4)}"/></linearGradient>`;
  const head=`M${f1(hx-rx)} ${hy} C${f1(hx-rx)} ${f1(hy-ry*1.12)} ${f1(hx+rx)} ${f1(hy-ry*1.12)} ${f1(hx+rx)} ${hy} C${f1(hx+rx)} ${f1(hy+ry*.5)} ${f1(hx+jw+3)} ${f1(chin-3)} ${hx} ${f1(chin)} C${f1(hx-jw-3)} ${f1(chin-3)} ${f1(hx-rx)} ${f1(hy+ry*.5)} ${f1(hx-rx)} ${hy}Z`;
  s+=`<clipPath id="${u}k"><path d="${head}"/></clipPath></defs><rect width="120" height="140" fill="url(#${u}b)"/>`;
  // haj hátul
  if(fem&&!t.bald){
    if(t.pony)s+=`<path d="M${f1(hx+rx-4)} ${f1(ht+6)} C${f1(hx+rx+16)} ${f1(ht+10)} ${f1(hx+rx+14)} ${f1(chin+6)} ${f1(hx+rx+6)} ${f1(chin+16)} C${f1(hx+rx+6)} ${f1(hy+10)} ${f1(hx+rx+2)} ${f1(hy-4)} ${f1(hx+rx-6)} ${f1(ht+10)}Z" fill="url(#${u}h)"/>`;
    else if(!t.bun&&t.style==='long')s+=`<path d="M${f1(hx-rx-3)} ${hy-4} C${f1(hx-rx-8)} ${hy+18} ${f1(hx-rx-7)} ${f1(chin+20)} ${f1(hx-rx+1)} ${sy+10} L${f1(hx+rx-1)} ${sy+10} C${f1(hx+rx+7)} ${f1(chin+20)} ${f1(hx+rx+8)} ${hy+18} ${f1(hx+rx+3)} ${hy-4}Z" fill="url(#${u}h)"/>`;
    else if(!t.bun&&t.style==='wave')s+=`<path d="M${f1(hx-rx-3)} ${hy-4} C${f1(hx-rx-10)} ${hy+8} ${f1(hx-rx-4)} ${hy+14} ${f1(hx-rx-8)} ${hy+22} C${f1(hx-rx-10)} ${f1(chin+6)} ${f1(hx-rx-2)} ${f1(chin+12)} ${f1(hx-rx+2)} ${f1(chin+14)} L${f1(hx+rx-2)} ${f1(chin+14)} C${f1(hx+rx+2)} ${f1(chin+12)} ${f1(hx+rx+10)} ${f1(chin+6)} ${f1(hx+rx+8)} ${hy+22} C${f1(hx+rx+4)} ${hy+14} ${f1(hx+rx+10)} ${hy+8} ${f1(hx+rx+3)} ${hy-4}Z" fill="url(#${u}h)"/>`;
    else if(!t.bun&&t.style==='bob')s+=`<path d="M${f1(hx-rx-3.5)} ${hy-5} C${f1(hx-rx-6)} ${hy+10} ${f1(hx-rx-5)} ${f1(chin-2)} ${f1(hx-rx+1)} ${f1(chin+1)} L${f1(hx+rx-1)} ${f1(chin+1)} C${f1(hx+rx+5)} ${f1(chin-2)} ${f1(hx+rx+6)} ${hy+10} ${f1(hx+rx+3.5)} ${hy-5}Z" fill="url(#${u}h)"/>`;
  }
  // ruha
  s+=`<path d="M${f1(hx-W/2)} 140 C${f1(hx-W/2)} ${sy+4} ${f1(hx-W/4-6)} ${sy-8} ${hx-13} ${sy-10} L${hx+13} ${sy-10} C${f1(hx+W/4+6)} ${sy-8} ${f1(hx+W/2)} ${sy+4} ${f1(hx+W/2)} 140Z" fill="url(#${u}c)"/>`;
  // nyak
  s+=`<path d="M${hx-nw} ${f1(chin-14)} C${hx-nw} ${sy-14} ${hx-nw-2} ${sy-8} ${hx-nw-5} ${sy-6} L${hx+nw+5} ${sy-6} C${hx+nw+2} ${sy-8} ${hx+nw} ${sy-14} ${hx+nw} ${f1(chin-14)}Z" fill="${skin}"/><path d="M${hx-nw} ${f1(chin-6)} Q${hx} ${f1(chin+6)} ${hx+nw} ${f1(chin-6)} L${hx+nw} ${f1(chin+3)} Q${hx} ${f1(chin+10)} ${hx-nw} ${f1(chin+3)}Z" fill="${sd}" opacity=".55"/>`;
  // gallér
  if(t.coat)s+=`<path d="M${hx-nw-5} ${sy-6} L${hx} ${sy+16} L${hx+nw+5} ${sy-6} L${hx+nw+2} ${sy-6} L${hx} ${sy+8} L${hx-nw-2} ${sy-6}Z" fill="#3e6f70"/><path d="M${hx-13} ${sy-10} L${hx-2} ${sy+26} L${hx-22} ${sy+10}Z M${hx+13} ${sy-10} L${hx+2} ${sy+26} L${hx+22} ${sy+10}Z" fill="#cfccc4"/>`;
  else if(t.suit||t.uni)s+=`<path d="M${hx-nw-4} ${sy-7} L${hx} ${sy+12} L${hx+nw+4} ${sy-7}Z" fill="${t.uni?'#c9c4b6':'#e0ddd5'}"/>`+(t.uni?`<path d="M${hx-14} ${sy-9} L${hx-4} ${sy+6} L${hx-16} ${sy+4}Z M${hx+14} ${sy-9} L${hx+4} ${sy+6} L${hx+16} ${sy+4}Z" fill="#16202e"/><rect x="${hx-15}" y="${sy+1}" width="5" height="2.4" fill="#c9a24a"/>`:fem?'':`<path d="M${hx} ${sy-4} l-2.6 3.4 2.6 16 2.6-16Z" fill="${['#6b1f1f','#23324a','#3a3a3a'][h%3]}"/><path d="M${hx-14} ${sy-9} L${hx-3} ${sy+18} L${hx-18} ${sy+6}Z M${hx+14} ${sy-9} L${hx+3} ${sy+18} L${hx+18} ${sy+6}Z" fill="${shade(cloth,-.25)}"/>`);
  else if(fem)s+=`<path d="M${hx-nw-6} ${sy-7} Q${hx} ${sy+8} ${hx+nw+6} ${sy-7}" fill="none" stroke="${shade(cloth,-.35)}" stroke-width="2"/>`;
  else s+=`<path d="M${hx-14} ${sy-10} L${hx-3} ${sy+8} L${hx-17} ${sy+2}Z M${hx+14} ${sy-10} L${hx+3} ${sy+8} L${hx+17} ${sy+2}Z" fill="${shade(cloth,-.3)}"/><path d="M${hx-nw-2} ${sy-7} L${hx} ${sy+2} L${hx+nw+2} ${sy-7}" fill="${shade(cloth,.1)}"/>`;
  // fül
  if(!fem||t.style==='short'||t.pony||t.bun||t.bald)[-1,1].forEach(k=>{s+=`<ellipse cx="${f1(hx+k*(rx-.5))}" cy="${f1(ey+3)}" rx="3.6" ry="6.5" fill="${skin}"/><ellipse cx="${f1(hx+k*(rx+.3))}" cy="${f1(ey+3)}" rx="1.5" ry="3.6" fill="${sd}" opacity=".6"/>`});
  // fej
  s+=`<path d="${head}" fill="url(#${u}s)"/><g clip-path="url(#${u}k)">`;
  s+=`<ellipse cx="${f1(hx+rx*.75)}" cy="${hy+4}" rx="${f1(rx*.6)}" ry="${f1(ry*1.1)}" fill="${sd}" opacity=".28"/><ellipse cx="${f1(hx-rx*.62)}" cy="${f1(ny-1)}" rx="${f1(rx*.28)}" ry="${f1(ry*.42)}" fill="${sl}" opacity=".22"/><path d="M${f1(hx-rx*.8)} ${f1(ny+1)} Q${f1(hx-rx*.55)} ${f1(ny+5)} ${f1(hx-rx*.3)} ${f1(my+1)} M${f1(hx+rx*.8)} ${f1(ny+1)} Q${f1(hx+rx*.55)} ${f1(ny+5)} ${f1(hx+rx*.3)} ${f1(my+1)}" fill="none" stroke="${sd}" stroke-width="3" opacity=".14"/><ellipse cx="${hx}" cy="${f1(chin-1)}" rx="${f1(jw*.9)}" ry="3" fill="${sd}" opacity=".22"/><ellipse cx="${hx}" cy="${f1(my+5.5)}" rx="3.2" ry="1.4" fill="${sl}" opacity=".25"/>`;
  if(fem)s+=`<ellipse cx="${f1(hx-ex-2)}" cy="${f1(ny+3)}" rx="5" ry="3.2" fill="#d98c7a" opacity=".22"/><ellipse cx="${f1(hx+ex+2)}" cy="${f1(ny+3)}" rx="5" ry="3.2" fill="#d98c7a" opacity=".16"/>`;
  if(!fem&&!t.beard&&h%3===0)s+=`<path d="M${f1(hx-rx)} ${f1(ny)} C${f1(hx-rx+2)} ${f1(chin)} ${f1(hx+rx-2)} ${f1(chin)} ${f1(hx+rx)} ${f1(ny)} L${f1(hx+rx)} ${f1(chin+4)} L${f1(hx-rx)} ${f1(chin+4)}Z" fill="${hl}" opacity=".16"/>`;
  if(age>=50)s+=`<path d="M${f1(hx-rx*.55)} ${f1(hy-ry*.52)} Q${hx} ${f1(hy-ry*.58)} ${f1(hx+rx*.55)} ${f1(hy-ry*.52)} M${f1(hx-rx*.45)} ${f1(hy-ry*.42)} Q${hx} ${f1(hy-ry*.47)} ${f1(hx+rx*.45)} ${f1(hy-ry*.42)}" fill="none" stroke="${sd}" stroke-width=".8" opacity="${f1(Math.min(.6,(age-40)/60))}"/>`;
  s+=`</g>`;
  // szakáll
  if(t.beard)s+=`<path d="M${f1(hx-rx+1)} ${hy+3} C${f1(hx-rx+1)} ${f1(hy+ry*.72)} ${f1(hx-jw-2)} ${f1(chin+3)} ${hx} ${f1(chin+4)} C${f1(hx+jw+2)} ${f1(chin+3)} ${f1(hx+rx-1)} ${f1(hy+ry*.72)} ${f1(hx+rx-1)} ${hy+3} C${f1(hx+rx-5)} ${f1(ny+6)} ${f1(hx+mw+3)} ${f1(my-5)} ${hx} ${f1(my-4)} C${f1(hx-mw-3)} ${f1(my-5)} ${f1(hx-rx+5)} ${f1(ny+6)} ${f1(hx-rx+1)} ${hy+3}Z" fill="url(#${u}h)" opacity=".96"/>`;
  // szem, szemöldök
  const brow=t.grey?'#9a958d':t.blond?shade(hb,-.25):hl;
  [-1,1].forEach(k=>{const cx=hx+k*ex;
    s+=`<ellipse cx="${f1(cx)}" cy="${f1(ey)}" rx="${f1(ew+2)}" ry="${f1(eh+2.2)}" fill="${sd}" opacity=".28"/>`;
    s+=`<path d="M${f1(cx-ew)} ${f1(ey)} Q${f1(cx)} ${f1(ey-eh*1.6)} ${f1(cx+ew)} ${f1(ey)} Q${f1(cx)} ${f1(ey+eh*1.3)} ${f1(cx-ew)} ${f1(ey)}Z" fill="#e2dbcf"/>`;
    s+=`<circle cx="${f1(cx)}" cy="${f1(ey-.2)}" r="2.2" fill="${eye}"/><circle cx="${f1(cx)}" cy="${f1(ey-.2)}" r="1" fill="#111"/><circle cx="${f1(cx+.7)}" cy="${f1(ey-.9)}" r=".55" fill="#fff"/>`;
    s+=`<path d="M${f1(cx-ew-.6)} ${f1(ey+.2)} Q${f1(cx)} ${f1(ey-eh*1.8)} ${f1(cx+ew+.6)} ${f1(ey+.2)}" fill="none" stroke="#2a1d16" stroke-width="${fem?1.5:1.1}" stroke-linecap="round"/>`;
    if(age>=52)s+=`<path d="M${f1(cx-ew+.5)} ${f1(ey+eh+1.2)} Q${f1(cx)} ${f1(ey+eh+3.4)} ${f1(cx+ew-.5)} ${f1(ey+eh+1.2)}" fill="none" stroke="${sd}" stroke-width=".8" opacity=".55"/><path d="M${f1(cx+k*(ew+1.5))} ${f1(ey-.5)} l${k*2.6} -1.4 M${f1(cx+k*(ew+1.5))} ${f1(ey+1)} l${k*2.8} .6" stroke="${sd}" stroke-width=".6" opacity=".55"/>`;
    const by=ey-6.6-(fem?.8:0);
    s+=`<path d="M${f1(cx-k*(ew+1.6))} ${f1(by+1.2)} Q${f1(cx)} ${f1(by-1.9)} ${f1(cx+k*(ew+1.8))} ${f1(by+.6)}" fill="none" stroke="${brow}" stroke-width="${fem?1.4:2.3}" stroke-linecap="round"/>`;
  });
  // orr
  s+=`<path d="M${hx+1.4} ${f1(ey+3)} Q${hx+3.2} ${f1(ny-3)} ${hx+3.8} ${f1(ny)}" fill="none" stroke="${sd}" stroke-width="1.3" opacity=".55"/><path d="M${hx-1.2} ${f1(ey+3)} Q${hx-1.6} ${f1(ny-4)} ${hx-1} ${f1(ny-2)}" fill="none" stroke="${sl}" stroke-width="1.2" opacity=".6"/><path d="M${hx-4.6} ${f1(ny)} Q${hx} ${f1(ny+3.4)} ${hx+4.6} ${f1(ny)}" fill="none" stroke="${sd}" stroke-width="1.2"/><ellipse cx="${hx-2.3}" cy="${f1(ny+.7)}" rx="1.1" ry=".7" fill="${shade(sd,-.3)}" opacity=".7"/><ellipse cx="${hx+2.3}" cy="${f1(ny+.7)}" rx="1.1" ry=".7" fill="${shade(sd,-.3)}" opacity=".7"/>`;
  if(age>=42)s+=`<path d="M${hx-5.5} ${f1(ny+1.5)} Q${hx-8} ${f1(my-1)} ${hx-7} ${f1(my+3)} M${hx+5.5} ${f1(ny+1.5)} Q${hx+8} ${f1(my-1)} ${hx+7} ${f1(my+3)}" fill="none" stroke="${sd}" stroke-width=".9" opacity="${f1(Math.min(.65,(age-35)/50))}"/>`;
  // bajusz
  if(t.mous||t.beard)s+=`<path d="M${f1(hx-mw-2.2)} ${f1(my-.6)} Q${f1(hx-mw)} ${f1(my-5)} ${hx} ${f1(my-3.7)} Q${f1(hx+mw)} ${f1(my-5)} ${f1(hx+mw+2.2)} ${f1(my-.6)} Q${hx} ${f1(my-2.6)} ${f1(hx-mw-2.2)} ${f1(my-.6)}Z" fill="${t.grey?'#a29d95':hb}"/>`;
  // száj
  const lc=fem?'#b0645c':'#a8705f';
  s+=`<path d="M${f1(hx-mw)} ${f1(my+.4)} Q${f1(hx-mw*.4)} ${f1(my-2.2)} ${hx} ${f1(my-1)} Q${f1(hx+mw*.4)} ${f1(my-2.2)} ${f1(hx+mw)} ${f1(my+.4)} Q${hx} ${f1(my+.5)} ${f1(hx-mw)} ${f1(my+.4)}Z" fill="${lc}"/><path d="M${f1(hx-mw*.88)} ${f1(my+.5)} Q${hx} ${f1(my+(fem?4.2:3.2))} ${f1(hx+mw*.88)} ${f1(my+.5)}Z" fill="${shade(lc,.14)}"/><path d="M${f1(hx-mw)} ${f1(my+.6)} Q${hx} ${f1(my+.9)} ${f1(hx+mw)} ${f1(my+.6)}" fill="none" stroke="${shade(lc,-.5)}" stroke-width=".9"/>`;
  // haj elöl
  if(!t.bald){
    if(fem&&!t.bun&&!t.pony&&t.style!=='short')s+=`<path d="M${f1(hx-rx-3)} ${hy+9} C${f1(hx-rx-4)} ${f1(ht-4)} ${f1(hx+rx*.2)} ${f1(ht-7)} ${f1(hx+rx+3)} ${hy-2} C${f1(hx+rx+3.5)} ${hy+6} ${f1(hx+rx+2)} ${hy+15} ${f1(hx+rx+1)} ${hy+17} C${f1(hx+rx-1.5)} ${hy+4} ${f1(hx+rx-3)} ${f1(fy+2)} ${hx+4} ${f1(fy-3)} C${hx-4} ${f1(fy+3)} ${f1(hx-rx+2)} ${f1(fy+8)} ${f1(hx-rx+.6)} ${hy+17} C${f1(hx-rx-2)} ${hy+15} ${f1(hx-rx-3)} ${hy+12} ${f1(hx-rx-3)} ${hy+9}Z" fill="url(#${u}h)"/>`;
    else if(fem)s+=`<path d="M${f1(hx-rx-1.5)} ${f1(ey-2)} C${f1(hx-rx-2.5)} ${f1(ht-3)} ${f1(hx+rx+2.5)} ${f1(ht-4)} ${f1(hx+rx+1.5)} ${f1(ey-2)} C${f1(hx+rx-2)} ${f1(fy+1)} ${hx+6} ${f1(fy-1)} ${hx-2} ${f1(fy+4)} C${hx-8} ${f1(fy+1)} ${f1(hx-rx+2)} ${f1(fy+3)} ${f1(hx-rx+1)} ${f1(ey-3)}Z" fill="url(#${u}h)"/>`+(t.bun?`<circle cx="${hx+3}" cy="${f1(ht-3)}" r="7" fill="url(#${u}h)"/>`:'');
    else if(t.style==='receding')s+=`<path d="M${f1(hx-rx-1)} ${f1(ey-3)} C${f1(hx-rx-1.5)} ${f1(fy-6)} ${f1(hx-rx+2)} ${f1(ht+2)} ${f1(hx-rx*.45)} ${f1(ht)} L${f1(hx-rx*.5)} ${f1(fy-5)} C${f1(hx-rx+3)} ${f1(fy-2)} ${f1(hx-rx+1.5)} ${f1(fy+3)} ${f1(hx-rx+1)} ${f1(ey-4)}Z M${f1(hx+rx+1)} ${f1(ey-3)} C${f1(hx+rx+1.5)} ${f1(fy-6)} ${f1(hx+rx-2)} ${f1(ht+2)} ${f1(hx+rx*.45)} ${f1(ht)} L${f1(hx+rx*.5)} ${f1(fy-5)} C${f1(hx+rx-3)} ${f1(fy-2)} ${f1(hx+rx-1.5)} ${f1(fy+3)} ${f1(hx+rx-1)} ${f1(ey-4)}Z" fill="url(#${u}h)"/><path d="M${f1(hx-rx*.5)} ${f1(ht+1)} Q${hx} ${f1(ht-3)} ${f1(hx+rx*.5)} ${f1(ht+1)} L${f1(hx+rx*.4)} ${f1(fy-6)} Q${hx} ${f1(fy-9)} ${f1(hx-rx*.4)} ${f1(fy-6)}Z" fill="${hb}" opacity=".35"/>`;
    else{const lift=t.style==='volume'?9:t.style==='part'?6:4.5,dip=t.style==='part'?5:1;
      s+=`<path d="M${f1(hx-rx-1)} ${f1(ey-4)} C${f1(hx-rx-2.5)} ${f1(ht-2)} ${f1(hx-rx*.4)} ${f1(ht-lift)} ${hx} ${f1(ht-lift)} C${f1(hx+rx*.4)} ${f1(ht-lift)} ${f1(hx+rx+2.5)} ${f1(ht-2)} ${f1(hx+rx+1)} ${f1(ey-4)} L${f1(hx+rx-1.4)} ${f1(ey-5)} C${f1(hx+rx-2)} ${f1(fy)} ${f1(hx+rx*.4)} ${f1(fy-2-dip)} ${hx-4} ${f1(fy-1)} C${f1(hx-rx*.4)} ${f1(fy+dip-2)} ${f1(hx-rx+2)} ${f1(fy)} ${f1(hx-rx+1.4)} ${f1(ey-5)}Z" fill="url(#${u}h)"/>`;
      if(t.style==='part')s+=`<path d="M${hx-6} ${f1(ht-lift+1)} Q${hx-5} ${f1(fy-6)} ${hx-4} ${f1(fy-2)}" fill="none" stroke="${hl}" stroke-width=".8" opacity=".7"/>`;}
  }else s+=`<ellipse cx="${hx-5}" cy="${f1(ht+5)}" rx="9" ry="4" fill="#fff" opacity=".16"/>`+(age>=55?`<path d="M${f1(hx-rx-.8)} ${f1(ey-1)} Q${f1(hx-rx-1)} ${f1(fy)} ${f1(hx-rx+2)} ${f1(fy-3)} L${f1(hx-rx+2)} ${f1(ey-2)}Z M${f1(hx+rx+.8)} ${f1(ey-1)} Q${f1(hx+rx+1)} ${f1(fy)} ${f1(hx+rx-2)} ${f1(fy-3)} L${f1(hx+rx-2)} ${f1(ey-2)}Z" fill="${t.grey?'#a29d95':hb}"/>`:'');
  if(t.pony&&!t.bald)s+=`<path d="M${f1(hx-rx-1.5)} ${f1(ey-2)} C${f1(hx-rx-2.5)} ${f1(ht-3)} ${f1(hx+rx+2.5)} ${f1(ht-4)} ${f1(hx+rx+1.5)} ${f1(ey-2)} C${f1(hx+rx-3)} ${f1(fy-1)} ${hx+4} ${f1(fy-3)} ${hx-3} ${f1(fy)} C${hx-9} ${f1(fy-1)} ${f1(hx-rx+2)} ${f1(fy+2)} ${f1(hx-rx+1)} ${f1(ey-3)}Z" fill="url(#${u}h)"/>`;
  // kalap, sapka
  if(t.hat)s+=`<ellipse cx="${hx}" cy="${f1(fy-1)}" rx="${f1(rx+12)}" ry="4.2" fill="#1b1a19"/><path d="M${f1(hx-rx+1)} ${f1(fy-1)} C${f1(hx-rx+2)} ${f1(ht-12)} ${f1(hx+rx-2)} ${f1(ht-12)} ${f1(hx+rx-1)} ${f1(fy-1)}Z" fill="#232120"/><path d="M${f1(hx-rx+1.2)} ${f1(fy-4)} L${f1(hx+rx-1.2)} ${f1(fy-4)}" stroke="#4a3b2c" stroke-width="2.6"/>`;
  else if(t.cap)s+=`<path d="M${f1(hx-rx-1)} ${f1(fy+1)} C${f1(hx-rx)} ${f1(ht-8)} ${f1(hx+rx)} ${f1(ht-8)} ${f1(hx+rx+1)} ${f1(fy+1)}Z" fill="${shade(cloth,.15)}"/><path d="M${hx-4} ${f1(fy)} Q${f1(hx+rx+8)} ${f1(fy-2)} ${f1(hx+rx+12)} ${f1(fy+3)} Q${f1(hx+rx)} ${f1(fy+4)} ${hx-4} ${f1(fy+2)}Z" fill="${shade(cloth,-.2)}"/>`;
  // szemüveg
  if(t.glass){const fc=h%2?'#1a1a1a':'#9a8f7a';[-1,1].forEach(k=>{const cx=hx+k*ex;s+=`<rect x="${f1(cx-ew-2.2)}" y="${f1(ey-eh-2.8)}" width="${f1(ew*2+4.4)}" height="${f1(eh*2+5.2)}" rx="2.6" fill="#fff" fill-opacity=".07" stroke="${fc}" stroke-width="1.25"/>`});
    s+=`<path d="M${f1(hx-ex+ew+2.2)} ${f1(ey-.8)} Q${hx} ${f1(ey-2.4)} ${f1(hx+ex-ew-2.2)} ${f1(ey-.8)} M${f1(hx-ex-ew-2.2)} ${f1(ey-.8)} L${f1(hx-rx)} ${f1(ey-2)} M${f1(hx+ex+ew+2.2)} ${f1(ey-.8)} L${f1(hx+rx)} ${f1(ey-2)}" fill="none" stroke="${fc}" stroke-width="1.1"/>`}
  return s+`<rect width="120" height="140" fill="url(#${u}v)"/></svg>`;
}

function silOfSuspect(sid){const sp=CASE.suspects[sid];const p=(sp.reveal||[]).map(f=>P[f.replace(/^met_/,'')]).find(Boolean)||Object.values(P).find(x=>x.n===sp.name)||{n:sp.name};return sil(p,'mugsil')}
function renderTalk(pid){
  const p=P[pid],tr=S.tr[pid]||[];
  const tps=topicsOf(pid).filter(t=>reqOk(t.req)&&(t.rep||!S.done[pid+':'+t.id]));
  const loy=STAFF.includes(pid)?`<p class="mut">Lojalitás: ${loyBar(pid)}</p>`:'';
  return`<div class="pane talk"><button class="back" data-a="back">← ${L[S.loc].n}</button>
  <div class="thead">${sil(p,'big')}<div><h1>${p.n}</h1><p class="mut">${p.r}</p>${loy}</div></div><p class="bio">${p.bio}</p>
  <div class="tr">${tr.map(x=>`<div class="q">${x.q}</div><div class="a">${x.a}</div>`).join('')}</div>
  <h3>${p.suspect?'Kihallgatás':p.staff?'Beszélgetés':'Meghallgatás'}</h3>
  <div class="list">${tps.map(t=>`<button class="topic${t.req?' conf':''}" data-a="tp:${pid}:${t.id}" ${(t.drink&&S.money<900)||(t.cost&&S.money<t.cost)||(t.drinkStaff&&S.money<1800)?'disabled':''}>${t.l}</button>`).join('')||'<p class="mut">Most nincs több kérdésed.</p>'}</div></div>`;
}
function loyBar(id){const v=S.loy[id];return`<span class="loy"><i style="--v:${v}%"></i></span> ${v>=75?'kitart melletted':v>=50?'megbízható':v>=30?'fogy a türelme':'már csak kötelességből'}`}
function card(id,extra){
  const e=E[id],sel=S.sel.includes(id);
  const vt=e.v&&VICT.length>1?`<small class="vt">${(VICT.find(x=>x.id===e.v)||{}).s||''}</small>`:'';
  const seen=S.seenEv&&S.seenEv[id];
  return`<button class="card${sel?' sel':''}${e.ded?' ded':''}${e.clears?' clr':''}${seen?'':' unseen'}${extra||''}" data-a="card:${id}">${vt}<b>${e.n}</b>${seen?`<span>${e.d}</span>`:'<span class="nw">Új nyom – kattints rá, hogy elolvasd</span>'}</button>`;
}
function renderBoard(){
  const pool=Object.keys(S.ev).filter(id=>!S.board[id]);
  const one=S.sel.length===1,two=S.sel.length===2,selPinned=S.sel.some(id=>S.board[id]);
  const vstrip=VICT.length>1?`<div class="victims">${VICT.filter(vKnown).map(v=>`<div class="vic${S.verd[v.id]?' done':''}"><b>${v.n}</b><span>${v.d||''}</span><em>${S.verd[v.id]?'Vád: '+CASE.suspects[S.verd[v.id].s].short:'nyitott'}</em></div>`).join('')}</div>`:'';
  const cols=ORDER.map(s=>{
    const rv=revealed(s),sp=CASE.suspects[s];
    if(!rv)return`<div class="col locked"><div class="mug">?</div><h4>Ismeretlen</h4><p class="mut">Még nem tudod, ki ez.</p></div>`;
    const rows=['I','A','M'].map(r=>{const c=Object.entries(S.board).filter(([,v])=>v.s===s&&v.r===r).map(([id])=>card(id,' pinned')).join('');
      return`<div class="row${one?' drop':''}" ${one?`data-a="pin:${s}:${r}"`:''}><em>${CAT[r]}</em>${c||(one?'<i>ide tűzöd</i>':'')}</div>`}).join('');
    return`<div class="col"><div class="mug">${silOfSuspect(s)}</div><h4>${sp.name}</h4>${rows}<button class="accuse" data-a="acc?:${s}">Vádemelés</button></div>`;
  }).join('');
  let bar;
  if(two)bar=`<div class="bd two">${S.sel.map(id=>`<div><b>${E[id].n}</b><p>${E[id].d}</p></div>`).join('')}</div><div class="pb"><button data-a="deduce">Összefüggést keresel (15′)</button><button class="ghost" data-a="clearsel">Mégse</button></div>`;
  else if(one){
    const id=S.sel[0],rv=ORDER.filter(revealed);
    const pv=S.board[id];
    bar=`<div class="bd"><b>${E[id].n}</b>${pv?` <small>· kitűzve: ${CASE.suspects[pv.s].short}, ${CAT[pv.r].toLowerCase()}</small>`:''}<p>${E[id].d}</p></div><span>Hová tűzöd?</span><div class="pins">${rv.map(s=>`<div class="pg"><em>${CASE.suspects[s].short}</em>${['I','A','M'].map(r=>`<button data-a="pin:${s}:${r}">${CAT[r]}</button>`).join('')}</div>`).join('')||'<i>Még nincs ismert gyanúsított.</i>'}</div><div class="pb">${selPinned?'<button class="ghost" data-a="unpin">Leveszed</button>':''}<button class="ghost" data-a="clearsel">Mégse</button></div><span class="mut2">Vagy jelölj ki még egy nyomot, és keress összefüggést.</span>`;
  }
  else bar='<span>Kattints egy nyomra, és itt választhatod ki, melyik gyanúsítotthoz és rovatba tűzöd. Két nyomot kijelölve összefüggést kereshetsz.</span>';
  return`<div class="pane wide board"><h1>Bizonyítéktábla</h1>${vstrip}<div class="cols n${ORDER.length}">${cols}</div>
  <h3>Nyomok (${pool.length})</h3><div class="pool">${pool.map(id=>card(id)).join('')||'<p class="mut">Minden nyom kint van a táblán.</p>'}</div><div class="bar">${bar}</div></div>`;
}
function docBody(id){
  return esc(CASE.docs[id].b).replace(/\[\[(\w+)\|([^\]]+)\]\]/g,(m,ev,tx)=>`<button class="mark${S.ev[ev]?' found':''}" data-a="mark:${ev}">${tx}</button>`).replace(/\n/g,'<br>');
}
function renderDocs(){
  const ids=Object.keys(S.docs);
  const cur=S.doc&&S.docs[S.doc]?S.doc:null;
  return`<div class="pane wide docs"><h1>Akták</h1><div class="dl"><div class="dlist">${ids.map(id=>`<button class="${id===cur?'on':''}" data-a="doc:${id}">${S.docs[id].n?'<em>új</em> ':''}${CASE.docs[id].t}${openMarks(id)?`<small>${openMarks(id)} kiemelés vár</small>`:''}</button>`).join('')||'<p class="mut">Még nincs aktád.</p>'}</div>
  <article class="paper">${cur?`<h2>${CASE.docs[cur].t}</h2><p class="hint">A kiemelt sorokra kattintva felírod őket a táblára.</p><div class="mono">${docBody(cur)}</div>`:'<p class="hint">Válassz egy aktát.</p>'}</article></div></div>`;
}
function renderStaff(){
  const tasks=CASE.tasks.filter(taskAvail);
  const pend=S.pending.map(p=>`<li>${P[p.staff].n}: ${CASE.tasks.find(x=>x.id===p.task).l} · kész ${clock(p.at)}</li>`).join('');
  const mood=S.pat>70?'A főnököd még bízik benned.':S.pat>40?'A főnököd türelme fogy.':'A főnököd a felfüggesztéseden gondolkodik.';
  const fitW=(tk,sid)=>{const f=chance(tk,sid);return f>=.85?'erőssége':f>=.6?'elmegy':'nem az ő műfaja'};
  return`<div class="pane wide staff"><h1>Stáb</h1><p class="mut">${mood}${S.loc!=='kapitanysag'?' · Telefonon intézed: +5 perc.':''} A lojalitás növeli a sikeresélyt. Este meghívhatod őket egy italra, de ha egy nap háromnál többször küldöd ki őket, fogy.</p>
  <div class="scards">${STAFF.map(id=>{const st=staffState(id);return`<div class="sc ${st.k}"><div class="sch">${sil(P[id])}<div><b>${P[id].n}</b><span>${P[id].r}</span></div></div><p>${P[id].bio}</p><p class="ly">${loyBar(id)}</p><em>${st.x}</em></div>`}).join('')}</div>
  ${pend?`<h3>Folyamatban</h3><ul class="pend">${pend}</ul>`:''}
  <h3>Kiadható feladatok</h3>${tasks.length?tasks.map(tk=>`<div class="task"><b>${tk.l}</b><span>${Math.round(tk.dur/60)} óra</span><div>${Object.keys(tk.fit).map(sid=>`<button data-a="disp:${tk.id}:${sid}" ${staffState(sid).k!=='free'?'disabled':''}>${P[sid].n.split(' ').slice(-1)[0]} · ${fitW(tk,sid)}</button>`).join('')}</div></div>`).join(''):'<p class="mut">Most nincs kiadható feladat. Nyomozz tovább.</p>'}</div>`;
}
function openMarks(id){return[...CASE.docs[id].b.matchAll(/\[\[(\w+)\|/g)].filter(m=>!S.ev[m[1]]).length}
function autoLeads(){
  const out=[];
  const mk=Object.keys(S.docs).reduce((a,id)=>a+openMarks(id),0);
  if(mk)out.push(`Az aktákban ${mk} kiemelt sor vár. Nyisd meg az Akták fület, és kattints rájuk.`);
  const un=Object.keys(S.ev).filter(id=>!(S.seenEv&&S.seenEv[id])).length;
  if(un)out.push(`A táblán ${un} új nyom vár, amit még nem olvastál el.`);
  const tk=CASE.tasks.filter(taskAvail).length;
  if(tk)out.push(`A Stáb fülön ${tk} kiadható feladat vár.`);
  return out;
}
function hintPool(){return leads().filter(x=>!/^Az aktákban|^A Stáb fülön/.test(x))}
function takeHint(){const pool=hintPool();S.hints=S.hints||[];const h=pool.find(x=>!S.hints.includes(x));if(h)S.hints.push(h);return h}
function shownHints(){const pool=hintPool();return(S.hints||[]).filter(x=>pool.includes(x))}
function leads(){
  const out=[];
  const mk=Object.keys(S.docs).reduce((a,id)=>a+openMarks(id),0);
  if(mk)out.push(`Az aktákban ${mk} fontos sor vár még kiemelésre. Nyisd meg az Akták fület, és kattints a kiemelt sorokra.`);
  const dd=new Set(CASE.ded.filter(d=>S.ev[d.a]&&S.ev[d.b]&&!S.ev[d.g]).map(d=>d.g)).size;
  if(dd){const seen=new Set(),names=[];CASE.ded.forEach(d=>{if(S.ev[d.a]&&S.ev[d.b]&&!S.ev[d.g]&&!seen.has(d.g)){seen.add(d.g);names.push(E[d.a].n)}});
    out.push(`A táblán ${dd} olyan nyompár van, amely összefügg. Ezeknek a kártyáknak keresd meg a párját: ${names.map(x=>'<b>'+x+'</b>').join(', ')}.`)}
  (CASE.leads||[]).forEach(l=>{if(reqOk(l.need)&&!(l.not||[]).some(k=>k.split('|').some(has)))out.push(l.x)});
  const tk=CASE.tasks.filter(taskAvail).length;
  if(tk)out.push(`A Stáb fülön ${tk} kiadható feladat vár.`);
  return out;
}
function renderLog(){const U=S.ui||{};const ld=autoLeads().concat(shownHints().map(x=>'<span class="hintmark">Súgó:</span> '+x));
  const evs=Object.keys(S.ev).filter(id=>S.seenEv&&S.seenEv[id]).sort((a,b)=>S.ev[a]-S.ev[b]);
  const morehint=hintPool().some(x=>!(S.hints||[]).includes(x));
  const tm=t=>`<time>${dayLabel(t).split(' · ')[0]} ${clock(t)}</time>`;
  return`<div class="pane wide"><h1>Napló</h1>
  <details data-ui="leads" ${U.leads===false?'':'open'}><summary>Nyitott szálak <span>${ld.length}</span></summary>${ld.length?`<ul class="leads">${ld.map(x=>`<li>${x}</li>`).join('')}</ul>`:'<p class="mut">Nincs nyitott szál, amiről tudsz.</p>'}<div class="list"><button class="act" data-a="hint" ${morehint?'':'disabled'}>${morehint?'Elakadtam: kérek egy tippet (30 perc töprengés)':'Nincs több tipp'}</button></div></details>
  <details data-ui="evid" ${U.evid?'open':''}><summary>Bizonyítékok <span>${evs.length}</span></summary><dl class="evl">${evs.map(id=>`<dt>${E[id].n}${tm(S.ev[id])}</dt><dd>${E[id].d}</dd>`).join('')}</dl></details>
  <details data-ui="notes" ${U.notes?'open':''}><summary>Helyszíni jegyzetek <span>${S.notes.length}</span></summary><dl class="evl">${S.notes.map(x=>`<dt>${x.loc}: ${x.l}${tm(x.t)}</dt><dd>${x.x}</dd>`).join('')}</dl></details>
  <details data-ui="events" ${U.events?'open':''}><summary>Események <span>${S.log.length}</span></summary><ul class="log">${S.log.map(x=>`<li>${tm(x.t)}${x.x}</li>`).join('')}</ul></details></div>`}
function renderSave(){
  return`<div class="pane wide"><h1>Mentés</h1><p>A játék minden lépés után ebbe a böngészőbe ment. Ha másik gépen folytatnád, másold ki a mentéskódot.</p>
  <div class="list"><button data-a="copysave">Mentéskód másolása</button></div>
  <textarea id="imp" rows="4" placeholder="Ide illeszd be a mentéskódot"></textarea>
  <div class="list"><button data-a="import">Betöltés kódból</button><button data-a="title">Ügyek, új játék</button></div></div>`;
}
function render(){
  if(!S)return;
  if(!S.ended&&CASE.over&&Object.keys(S.verd||{}).length&&CASE.over(S,API)){finish('multi');return}
  if(!S.seenLoc){S.seenLoc={};Object.entries(L).forEach(([id,l])=>{if(visible(l))S.seenLoc[id]=1})}
  Object.entries(L).forEach(([id,l])=>{if(visible(l)&&!S.seenLoc[id]){S.seenLoc[id]=1;note('Új helyszín a térképen: <b>'+l.n+'</b>','loc')}});
  const t=S.tab;
  $('#game').classList.toggle('full',!!t&&t!=='map');
  renderHUD();renderMap();
  $('#panel').innerHTML=t==='board'?renderBoard():t==='docs'?renderDocs():t==='staff'?renderStaff():t==='log'?renderLog():t==='save'?renderSave():S.view.startsWith('talk:')?renderTalk(S.view.slice(5)):renderLoc();
  renderPhone();
  save();
}

// ---------- kezdőképernyő ----------
function titleScreen(){
  const m=meta(),cur=load();
  const rows=CASE_IDS.map((id,i)=>{const c=CASES[id],d=m.done[id];
    const st=d?`Lezárva · ${d.g}`:(cur&&cur.case===id&&!cur.ended?'Folyamatban':'');
    const en=(m.endings&&m.endings[id])||[];
    return`<li><div><b>${i+1}. ${c.title}</b><span>${c.tagline||''}</span>${st?`<em>${st}</em>`:''}${en.length?`<details class="ends"><summary>Felfedezett befejezések: ${en.length}</summary><ul>${en.map(x=>`<li>${x.l}</li>`).join('')}</ul></details>`:''}</div><button data-a="startcase:${id}">${cur&&cur.case===id&&!cur.ended?'Újrakezdés':'Indítás'}</button></li>`}).join('');
  const cont=cur&&!cur.ended&&CASES[cur.case]?[[`Folytatás: ${CASES[cur.case].title}`,'continue']]:[];
  const epi=m.epilog?[['Két évvel később','epilog']]:[];
  modal(`<div class="title"><h2>Redemption</h2><p class="deck">Mátrai Dénes ügyei</p><ul class="cases">${rows}</ul><p class="mut">Az ügyek egymásra épülnek: a személyes döntéseid (lányod, apád, Nóra, a stáb) átkerülnek a következő ügybe.</p></div>`,cont.concat(epi,S&&!S.ended?[['Vissza','close']]:[]));
}
function startCase(id,force){
  Q=[];S=fresh(id,force);S.visited[S.loc]=1;
  modal(`<h2>${CASES[id].num||''} ${CASE.title}</h2>${typeof CASE.intro==='function'?CASE.intro(S,API):'<p>'+CASE.intro+'</p>'}`,[['Elindulsz','start']]);
  render();
}

// ---------- események ----------
function handle(a){
  const [k,x,y]=a.split(':');
  switch(k){
    case'go':if(S.tab&&S.tab!=='map')S.tab=null;go(x);break;
    case'travel':closeModal();go(x,y);break;
    case'tab':S.tab=x==='map'?null:(S.tab===x?null:x);if(x==='docs'&&S.doc&&S.docs[S.doc])S.docs[S.doc].n=0;S.sel=[];render();$('#panel').scrollTop=0;break;
    case'talk':talk(x);break;
    case'back':S.view='loc';render();break;
    case'tp':topic(x,y);break;
    case'hs':inspect(x);break;
    case'do':doAction(x);break;
    case'card':selCard(x);break;
    case'pin':pin(x,y);break;
    case'unpin':unpin();break;
    case'clearsel':S.sel=[];render();break;
    case'deduce':deduce();break;
    case'acc?':accuse(x);break;
    case'acc':judge(x);break;
    case'doc':{if(!S.docs[x])break;const first=S.docs[x].n;S.doc=x;S.docs[x].n=0;if(first)act(10);render();$('.paper')?.scrollIntoView({block:'nearest'});break}
    case'hint':{act(30);const h=takeHint();note(h?'<b>Tipp:</b> '+h:'Nincs több tipp.','msg');render();break}
    case'mark':addEv(x);(S.seenEv=S.seenEv||{})[x]=1;render();break;
    case'disp':dispatch(x,y);break;
    case'close':closeModal();break;
    case'phone':S.phone=S.phone?null:'list';render();break;
    case'ph':S.phone=x;render();break;
    case'phback':S.phone='list';render();break;
    case'phclose':S.phone=null;render();break;
    case'sms':smsSend(x,y);break;
    case'phwait':{const p=S.sms.pend.filter(p=>p.id===S.phone).sort((a,b)=>a.at-b.at)[0];if(p){advance(Math.max(1,p.at-S.t));checkPat();render()}break}
    case'epilog':{const m=meta();if(m.epilog)modal(m.epilog,[['Ügyek','title'],['Bezár','close']]);break}
    case'title':titleScreen();break;
    case'startcase':startCase(x,y);break;
    case'new':startCase(S?S.case:CASE_IDS[0]);break;
    case'start':closeModal();if(CASE.onStart){CASE.onStart(S,API)}checkTimed();render();break;
    case'continue':{const v=load();if(v&&CASES[v.case||'c1']){S=v;S.case=S.case||'c1';setCase(S.case,S.variant);upgrade();S.tab=null}closeModal();break}
    case'copysave':{const code=btoa(unescape(encodeURIComponent(JSON.stringify(S))));try{navigator.clipboard.writeText(code).then(()=>note('Mentéskód a vágólapon.'),()=>{$('#imp').value=code;note('Másold ki a mezőből.')})}catch(e){$('#imp').value=code}break}
    case'import':{try{const v=JSON.parse(decodeURIComponent(escape(atob($('#imp').value.trim()))));if(v&&v.t){S=v;S.case=S.case||'c1';setCase(S.case,S.variant);upgrade();S.tab=null;render();note('Mentés betöltve.')}}catch(e){note('Ez nem érvényes mentéskód.','bad')}break}
  }
}
function upgrade(){if(!S.seenEv){S.seenEv={};Object.keys(S.ev||{}).forEach(k=>S.seenEv[k]=1)}S.loy=S.loy||{};STAFF.forEach(id=>{if(S.loy[id]==null)S.loy[id]=60});S.notes=S.notes||[];S.verd=S.verd||{};S.view=S.view||'loc';S.prev=S.prev||meta().done;smsInit(S);S.phone=null;if(CASE.prep)CASE.prep(S)}
document.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(!b||b.disabled)return;e.preventDefault();handle(b.dataset.a)});
document.addEventListener('toggle',e=>{const d=e.target;if(d.dataset&&d.dataset.ui&&S){(S.ui=S.ui||{})[d.dataset.ui]=d.open;save()}},true);
document.addEventListener('keydown',e=>{
  if((e.key==='Enter'||e.key===' ')&&e.target.matches('g[data-a]')){e.preventDefault();handle(e.target.dataset.a)}
  if(e.key==='Escape'&&!$('#modal').hidden&&$('#modal .mbtns [data-a="close"]'))closeModal();
  else if(e.key==='Escape'&&S&&S.phone){S.phone=null;render()}
});

const saved=load();
if(saved&&saved.t&&CASES[saved.case||'c1']){S=saved;S.case=S.case||'c1';setCase(S.case,S.variant);upgrade();S.tab=null;render()}
else{setCase(CASE_IDS[0]);S=fresh(CASE_IDS[0]);render()}
titleScreen();
const mapRO=new ResizeObserver(()=>{if(S)renderMap()});mapRO.observe($('.mapwrap'));
window.__noir={get S(){return S},get CASE(){return CASE},handle,advance,setCase,visible,reqOk};
}
