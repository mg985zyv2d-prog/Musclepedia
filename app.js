{
/* ---------- drobiazgi ---------- */
const $=(q,e=document)=>e.querySelector(q),$$=(q,e=document)=>[...e.querySelectorAll(q)];
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const nf=(x,d=1)=>(+x||0).toLocaleString('pl-PL',{maximumFractionDigits:d});
const num=v=>{const x=parseFloat(String(v??'').replace(/\s/g,'').replace(',','.'));return isFinite(x)?x:0};
const inp=x=>String(+(+x).toFixed(2)).replace('.',',');
const pl=(n,a,b,c)=>n===1?a:n%10>=2&&n%10<=4&&(n%100<12||n%100>14)?b:c;
const serie=n=>`${n} ${pl(n,'seria','serie','serii')}`;
const norm=s=>s.toLowerCase().replace(/ł/g,'l').normalize('NFD').replace(/[\u0300-\u036f]/g,'');
const rat=x=>(+x||0).toFixed(2).replace('.',',')+'×';
const mmss=s=>`${Math.floor(s/60)}:${String(Math.floor(s%60)).padStart(2,'0')}`;
const dur=ms=>{const m=Math.max(0,Math.round(ms/6e4));return m<60?`${m} min`:`${Math.floor(m/60)} h ${m%60} min`};
const day=t=>{const d=new Date(t);return d.getFullYear()*1e4+(d.getMonth()+1)*100+d.getDate()};
const dfmt=(t,o={day:'numeric',month:'short'})=>new Date(t).toLocaleDateString('pl-PL',o);
const H=36e5,DAY=24*H,now=()=>Date.now();
const copy=o=>JSON.parse(JSON.stringify(o));

/* ---------- słowniki ---------- */
// partia: [nazwa, ile punktów to pełna sesja, godziny na spadek zmęczenia o połowę]
const M={chest:['Klatka',8,30],chestU:['Góra klatki',7,30],fdelt:['Bark przód',8,20],sdelt:['Bark bok',7,20],rdelt:['Bark tył',6,20],cuff:['Rotatory barku',4,20],traps:['Kaptury',7,20],mid:['Środek pleców',8,30],lats:['Najszerszy',9,30],low:['Dół pleców',6,36],bi:['Biceps',7,20],tri:['Triceps',8,20],fore:['Przedramiona',7,20],abs:['Brzuch',7,20],obl:['Skośne brzucha',6,20],serr:['Zębaty przedni',5,20],hipf:['Zginacze bioder',5,20],quads:['Przód uda',10,30],hams:['Tył uda',8,36],glutes:['Pośladki',10,30],abd:['Odwodziciele',5,20],add:['Przywodziciele',6,24],calves:['Łydki',8,20],tib:['Piszczelowy przedni',4,20],neck:['Szyja',5,20]};
const EQ={bb:'Sztanga',db:'Hantle',kb:'Kettlebell',cb:'Wyciąg',mc:'Maszyna',bw:'Masa ciała',rg:'Poręcze, kółka, TRX',sm:'Suwnica Smitha',ez:'Gryf łamany',ss:'Gryfy specjalne',lm:'Landmine',bd:'Guma oporowa',sb:'Sprzęt strongman',sl:'Sanie',gr:'Trening chwytu',md:'Piłka lekarska',pl:'Talerz',mb:'Buława i maczugi',bx:'Piłka gimnastyczna',ch:'Łańcuchy',bg:'Worek bułgarski',co:'Maszyny cardio',ot:'Inne'};
const GR=[['all','Wszystkie'],['fav','Ulubione'],['chest','Klatka',['chest','chestU']],['back','Plecy',['lats','mid','low','traps']],['sh','Barki',['fdelt','sdelt','rdelt','cuff']],['bi','Biceps',['bi']],['tri','Triceps',['tri']],['fore','Przedramiona',['fore']],['core','Brzuch',['abs','obl','serr']],['quads','Przód uda',['quads','hipf']],['hams','Tył uda',['hams']],['glutes','Pośladki',['glutes','abd','add']],['calves','Łydki',['calves','tib']],['neck','Szyja',['neck']],['str','Strongman'],['oly','Dwubój i dynamika'],['cal','Kalistenika'],['car','Cardio'],['own','Własne']];
const POP='barbell-squat barbell-bench-press barbell-deadlift standing-military-press pullups wide-grip-lat-pulldown bent-over-barbell-row barbell-incline-bench-press incline-dumbbell-press dumbbell-bench-press leg-press romanian-deadlift seated-cable-rows side-lateral-raise dumbbell-shoulder-press barbell-curl dumbbell-bicep-curl hammer-curls triceps-pushdown triceps-pushdown-rope-attachment ez-bar-skullcrusher dips-chest-version dips-triceps-version chin-up one-arm-dumbbell-row leg-extensions lying-leg-curls seated-leg-curl standing-calf-raises seated-calf-raise barbell-hip-thrust dumbbell-bulgarian-split-squat front-barbell-squat hack-squat butterfly cable-crossover face-pull reverse-machine-flyes barbell-shrug dumbbell-flyes close-grip-barbell-bench-press sumo-deadlift weighted-pull-ups pushups plank hanging-leg-raise cable-crunch hyperextensions-back-extensions preacher-curl t-bar-row-with-handle barbell-lunge dumbbell-lunges standing-low-pulley-deltoid-raise farmer-s-walk crunches ab-roller thigh-adductor thigh-abductor ez-bar-curl concentration-curls straight-arm-pulldown good-morning trap-bar-deadlift power-clean push-press running-treadmill bicycling-stationary rope-jumping'.split(' ');
const ODD='human-flag dinnie-stone-lift truck-pull fingal-s-fingers jefferson-curl kettlebell-pirate-ships conan-s-wheel barbarian-squat crucifix zercher-deadlift neck-bridge maltese-cross bamboo-bar-bench-press car-deadlift medley-tombstone-load anti-gravity-press circus-bell keg-toss skin-the-cat arm-wrestling-cupping stir-the-pot jefferson-squats blob-lift hub-lift rice-bucket gada-swing iron-neck-rotation dragon-squat manna headbanger-pull-up pelican-curl spell-caster bent-press lizard-crawl wagon-wheel-deadlift silver-dollar-deadlift car-drivers devil-s-press man-maker dante-row panda-pull seal-row waiter-curl tate-press katana-triceps-extension jacob-s-ladder sledgehammer-levering atlas-stones husafell-stone-carry bulgarian-bag-spin duck-walk crab-walk gironda-dip frankenstein-squat sphinx-push-up tiger-bend-push-up london-bridges pegboard-climb spider-crawl gorilla-chin-crunch rolling-thunder-lift truck-push backward-drag nordic-hamstring-curl shrimp-squat t-bar-swing fingertip-pull-up'.split(' ');
const PL0=[
{id:'fa',n:'FBW A',it:[['barbell-squat',4,6],['barbell-bench-press',4,6],['bent-over-barbell-row',3,8],['side-lateral-raise',3,12],['triceps-pushdown-rope-attachment',3,12],['cable-crunch',3,12]]},
{id:'fb',n:'FBW B',it:[['barbell-deadlift',3,5],['standing-military-press',4,6],['wide-grip-lat-pulldown',4,8],['incline-dumbbell-press',3,10],['lying-leg-curls',3,12],['hammer-curls',3,10]]},
{id:'fc',n:'FBW C',it:[['front-barbell-squat',4,6],['weighted-chest-dip',3,8],['weighted-pull-ups',4,6],['romanian-deadlift',3,8],['face-pull',3,15],['barbell-curl',3,10]]},
{id:'ps',n:'Push',it:[['barbell-bench-press',4,6],['incline-dumbbell-press',3,10],['standing-military-press',3,8],['side-lateral-raise',4,12],['cable-crossover',3,12],['triceps-pushdown',3,12]]},
{id:'pu',n:'Pull',it:[['pullups',4,8],['bent-over-barbell-row',4,8],['seated-cable-rows',3,10],['face-pull',3,15],['barbell-shrug',3,12],['barbell-curl',3,10],['hammer-curls',3,12]]},
{id:'lg',n:'Nogi',it:[['barbell-squat',4,6],['romanian-deadlift',4,8],['leg-press',3,12],['leg-extensions',3,12],['seated-leg-curl',3,12],['standing-calf-raises',4,12]]},
{id:'s5',n:'Siła 5 × 5',it:[['barbell-squat',5,5],['barbell-bench-press',5,5],['bent-over-barbell-row',5,5]]}];
const DEF={bw:0,lvl:1,rest:120,auto:true,snd:true,step:2.5,fav:[],rr:{},sex:'m',theme:'stal',th:[],mix:null};

/* ---------- pamięć: telefon od razu, konto w tle ---------- */
let D={},dirty={},X={},LX=[],col=null,ready=false,busy=false,sync='loc',ver=0;
let ui={tab:'tr',ex:null,cur:null,w:0,r:8,rir:0,ty:'',mode:null,tm:null,grp:'all',eq:'',so:'p',hs:'t',sw:0,pd:null,mus:'',pr:'30'};
const ls=(k,v)=>{try{if(v===undefined)return JSON.parse(localStorage.getItem(k));localStorage.setItem(k,JSON.stringify(v));return true}catch{return null}};
const SOLO=!!window.SOLO; // samodzielna wersja na ekran początkowy: bez konta, dane tylko w telefonie
const saveUi=()=>ls('mm1ui',ui),saveD=()=>{ver++;if(!ls('mm1',{D,dirty})&&SOLO)toast('Telefon nie zapisał danych. Zwolnij miejsce i zrób kopię zapasową.')};
const cfg=()=>({...DEF,...D.set}),bw=()=>+cfg().bw||80;
// pomiary wagi: [początek dnia w ms, kg], rosnąco; sprzed pierwszego pomiaru obowiązuje pierwszy
const bwLog=()=>Array.isArray(cfg().bwl)?cfg().bwl:[];
const bwAt=t=>{const l=bwLog();if(!t||!l.length)return bw();let k=l[0][1];for(const x of l){if(x[0]>t)break;k=x[1]}return +k||bw()};
const mid=()=>new Date().setHours(0,0,0,0);
function setBw(v){const c=cfg(),l=copy(bwLog()).filter(x=>x[0]!==mid());if(!l.length&&!bwLog().length&&+c.bw&&+c.bw!==v)l.push([0,+c.bw]);l.push([mid(),v]);l.sort((a,b)=>a[0]-b[0]);setCfg({bw:l.at(-1)[1],bwl:l})}
function put(id,data,keys){D[id]=data;const o=dirty[id]||{v:0,keys:[]};dirty[id]={v:o.v+1,keys:[...new Set([...(o.keys||[]),...(keys||[])])]};saveD();flush()}
function del(id){delete D[id];dirty[id]={v:(dirty[id]?.v||0)+1,del:1};saveD();flush()}
const setCfg=o=>put('set',{T:'s',...D.set,...o},Object.keys(o));
async function flush(){
  if(!col||!ready||busy)return showSync();busy=true;let retry=0;
  for(const id of Object.keys(dirty)){const d=dirty[id];if(!d)continue;
    try{if(d.del)await col.doc(id).delete();else await col.doc(id).set(copy(D[id]));if(dirty[id]?.v===d.v)delete dirty[id];sync='ok'}
    catch(e){if(['unavailable','resource_exhausted'].includes(e?.code)){retry=8000;sync='slow'}else{sync='err';retry=60000}break}}
  busy=false;ls('mm1',{D,dirty});showSync();
  if(retry)setTimeout(flush,retry);else if(Object.keys(dirty).length)flush();
}
function merge(snap){
  const cache=snap.metadata.fromCache,seen=new Set();let ch=false;
  for(const s of snap.docs){seen.add(s.id);const v=s.data(),d=dirty[s.id];if(!v)continue;
    if(d){if(s.id==='set'&&!d.del&&!ready){const k={};for(const x of d.keys||[])k[x]=D.set[x];if(k.th&&Array.isArray(v.th))k.th=[...new Set([...v.th,...k.th])];if(k.bwl&&Array.isArray(v.bwl)){const m=new Map([...v.bwl,...k.bwl].map(x=>[x[0],x[1]]));k.bwl=[...m].sort((a,b)=>a[0]-b[0])}D.set={...copy(v),...k};ch=true}continue}
    if(cache&&D[s.id])continue;
    if(JSON.stringify(D[s.id])!==JSON.stringify(v)){D[s.id]=copy(v);ch=true}}
  if(!cache){for(const id of Object.keys(D))if(!seen.has(id)&&!dirty[id]){delete D[id];ch=true}ready=true;sync='ok'}
  if(ch){saveD();mix();render()}
  if(!cache)flush();showSync();
}
async function connect(){
  const c=window.claude;if(!c?.use)return showSync();sync='wait';showSync();
  try{const [db,user]=await Promise.all([c.use('db'),c.use('user')]),id=user&&await user.id();
    if(!db||!id){sync='loc';return showSync()}
    col=db.collection('data/users/'+id);
    const t=setTimeout(()=>{if(!ready){sync='slow';showSync()}},10000);
    col.onSnapshot(s=>{if(!s.metadata.fromCache)clearTimeout(t);merge(s)},()=>{clearTimeout(t);col=null;sync='err';showSync()});
  }catch{sync='loc';showSync()}
}
function showSync(){const n=Object.keys(dirty).length;
  $('#sync').textContent={ok:n?'Zapisuję na Twoim koncie…':'Treningi są zapisane na Twoim koncie i widzisz je tylko Ty.',wait:'Łączę z Twoim kontem…',slow:'Brak połączenia z kontem. Serie zapisują się na telefonie i dojdą, gdy wróci sieć.',err:'Konto nie przyjmuje zapisu. Dane są na razie tylko w tej przeglądarce, zrób kopię zapasową.',loc:SOLO?`Dane są tylko w tym telefonie. Usunięcie ikony aplikacji usuwa też treningi. ${ui.bk?`Ostatnia kopia zapasowa: ${dfmt(ui.bk,{day:'numeric',month:'long',year:'numeric'})}.`:'Nie masz jeszcze kopii zapasowej.'}`:'Dane są zapisane tylko w tej przeglądarce.'}[sync]}

/* ---------- ćwiczenia i obliczenia ---------- */
const own=d=>({id:d.id,en:'',pl:d.pl,c:'own',eq:d.eq,k:d.kk,r:+d.r||.4,b:d.b?+d.b:undefined,x:1,m:d.m||{}});
function mix(){for(const k of Object.keys(X))if(X[k].c==='own')delete X[k];for(const d of Object.values(D))if(d.T==='x')X[d.id]=own(d);
  LX=Object.values(X);for(const e of LX)e.q??=norm(e.pl+' '+e.en+' '+(EQ[e.eq]||''))}
const works=()=>Object.values(D).filter(d=>d.T==='w').sort((a,b)=>b.s-a.s);
const act=()=>{const w=D[ui.cur];if(w&&w.T==='w'&&!w.e)return w;const o=works().find(x=>!x.e&&x.s>now()-10*H);ui.cur=o?.id||null;return o||null};
const exOf=i=>X[i.x]||{id:i.x,pl:i.nm||i.x,en:'',eq:'ot',k:'w',r:.5,m:{}};
const load=(e,s)=>e.k==='c'?0:Math.max(0,(e.b?bwAt(s.at)*e.b:0)+(e.a?-1:1)*(+s.w||0)*(e.p?2:1));
const vol=(e,s)=>e.k==='w'||e.k==='b'?load(e,s)*(+s.r||0)*(e.u?2:1):0;
const LOW=new Set(['quads','hams','glutes','abd','add','calves','tib','hipf','low']);
const sxK=e=>cfg().sex!=='f'?1:e.k==='b'||e.k==='t'?.8:LOW.has(Object.keys(e.m)[0])?.78:.62; // przybliżony stosunek typowych ciężarów kobiet i mężczyzn przy tej samej masie
function stim(e,s){
  const L=cfg().lvl,f=s.y==='w'?.3:({0:1.1,1:1.05,2:1,3:.9})[s.f]??1;
  if(e.k==='c')return (e.x||1)*(+s.r||0)/25;
  const q=load(e,s)/((e.r||.5)*sxK(e)*bwAt(s.at)*L);
  return q*(e.k==='t'?(+s.r||0)/(e.s||(e.b?45:40)):(+s.r||0)/10)*f;
}
const rm=(e,s)=>{const l=e.k==='b'?load(e,s):+s.w||0,r=+s.r||0;return e.k==='w'||e.k==='b'?(r<1?0:r===1?l:l*(1+Math.min(r,15)/30)):0};
function each(fn){for(const w of works())for(const i of w.it||[]){const e=exOf(i);for(const s of i.sets||[])fn(w,i,e,s)}}
const cache={};
function levels(mode){
  const t=now(),key=cfg().sex+mode+ver+'|'+Math.floor(t/6e5)+LX.length;if(cache[mode]?.key===key)return cache[mode].v;
  const o={};for(const m in M)o[m]={p:0,sets:0,kg:0,last:0};const td=day(t);
  each((w,i,e,s)=>{const at=s.at||w.s,h=(t-at)/H;
    if(mode==='d'?day(at)!==td:mode==='w'?h>168:h>400)return;
    const q=stim(e,s),v=vol(e,s);
    for(const m in e.m){const a=o[m];if(!a)continue;const k=e.m[m]/10;a.p+=q*k*(mode==='f'?2**(-h/M[m][2]):1);a.last=Math.max(a.last,at);if(s.y!=='w'&&k>=.3)a.sets+=k;a.kg+=v*k}});
  for(const m in o)o[m].l=o[m].p/(M[m][1]*(mode==='w'?2:1));
  cache[mode]={key,v:o};return o;
}
const lvW=w=>{const o={};for(const m in M)o[m]=0;for(const i of w.it){const e=exOf(i);for(const s of i.sets){const q=stim(e,s);for(const m in e.m)if(m in o)o[m]+=q*e.m[m]/10/M[m][1]}}return o};
const tot=w=>{let kg=0,n=0;for(const i of w.it)for(const s of i.sets){kg+=vol(exOf(i),s);if(s.y!=='w')n++}return{kg,n}};
function best(id,skip){let b={rm:0,w:0,r:0,at:0,n:0,mw:0};each((w,i,e,s)=>{if(i.x!==id||s===skip||s.y==='w')return;b.n++;const q=e.k==='t'||e.k==='c'?+s.r:rm(e,s);if(q>b.rm)b={...b,rm:q,w:s.w,r:s.r,at:s.at};b.mw=Math.max(b.mw,+s.w||0)});return b}
function lastOf(id){const c=act();for(const w of works()){if(w===c)continue;const i=w.it.find(i=>i.x===id&&i.sets.length);if(i)return{w,sets:i.sets}}return null}
const word=l=>l<.05?'wypoczęte':l<.3?'rozgrzane':l<.6?'przepracowane':l<.9?'mocno zmęczone':l<1.15?'na granicy':'przetrenowane';
const setTxt=(e,s)=>e.k==='c'?`${nf(s.r)} min`:e.k==='t'?`${+s.w?nf(s.w,2)+' kg × ':''}${nf(s.r)} s`:e.k==='b'?`${+s.w?(e.a?'−':'+')+nf(s.w,2)+' kg × ':''}${nf(s.r)}${+s.w?'':' powt.'}`:`${nf(s.w,2)} kg × ${nf(s.r)}`;

/* ---------- mapa ciała ---------- */
let ST=THEMES.RAMP.stal[1],BD=BODY.m;
const heat=(l,R=ST)=>{l=Math.max(0,Math.min(1.35,l||0));let i=1;while(i<R.length-1&&l>R[i][0])i++;const a=R[i-1],b=R[i],t=(l-a[0])/(b[0]-a[0]);return`rgb(${[1,2,3].map(k=>Math.round(a[k]+(b[k]-a[k])*t)).join()})`};
const rampCss=R=>`linear-gradient(90deg,${R.slice(0,6).map(c=>`rgb(${c.slice(1).join()}) ${c[0]*100}%`).join()})`;
const shape=(v,live)=>`<path d="${v.out}" fill="var(--body)" stroke="var(--body)" stroke-width="10" stroke-linejoin="round"/>${v.skin.map(d=>`<path d="${d}" fill="var(--skin)"/>`).join('')}${v.m.map(([m,d,c])=>`<path d="${d}"${c?` clip-path="url(#c-${c})"`:''} ${live?`data-m="${m}" data-a="mus" data-v="${m}"`:`style="fill:var(--m-${m},var(--h0))"`}/>`).join('')}`;
const vb=v=>v.vb.join(' ');
let mapSx='';
function initMap(){
  const x=cfg().sex==='f'?'f':'m';if(mapSx===x)return;mapSx=x;BD=BODY[x];
  $('#defs').innerHTML=Object.entries(BD.clips).map(([k,d])=>`<clipPath id="c-${k}"><path d="${d}"/></clipPath>`).join('')+`<symbol id="bf" viewBox="${vb(BD.front)}">${shape(BD.front)}</symbol><symbol id="bk" viewBox="${vb(BD.back)}">${shape(BD.back)}</symbol>`;
  $('#map').innerHTML=`<svg viewBox="${vb(BD.front)}" role="img" aria-label="Mięśnie od przodu">${shape(BD.front,1)}</svg><svg viewBox="${vb(BD.back)}" role="img" aria-label="Mięśnie od tyłu">${shape(BD.back,1)}</svg><span>Przód</span><span>Tył</span>`;
}
const mini=(l,R)=>{const st=Object.keys(l).map(m=>`--m-${m}:${heat(l[m],R)}`).join(';'),[,,w,h]=BD.front.vb;return['bf','bk'].map(b=>`<svg viewBox="0 0 ${w} ${h}" style="${st}" aria-hidden="true"><use href="#${b}" width="${w}" height="${h}"/></svg>`).join('')};
const cmp=()=>!!X[ui.ex]&&!ui.bm&&innerWidth<900;
const mode=()=>cmp()?'d':ui.mode||(act()?'d':'f');
function paint(hit){
  const md=mode(),L=levels(md);$('#v-tr').classList.toggle('cmp',cmp());$('#zoom').hidden=!X[ui.ex];$('#zoom').textContent=ui.bm?'Mniejsza mapa':'Większa mapa';$$('#mode button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.v===md));
  for(const p of $$('#map [data-m]')){p.style.fill=heat(L[p.dataset.m].l);if(hit?.[p.dataset.m]>=5){p.classList.remove('hit');void p.getBoundingClientRect();p.classList.add('hit')}}
  $('#scm').textContent={d:'100% to pełna sesja',f:'100% to pełna sesja',w:'100% to dwie sesje'}[md];
  const t=Object.entries(L).filter(x=>x[1].l>.03).sort((a,b)=>b[1].l-a[1].l).slice(0,4);
  $('#topm').innerHTML=t.length?t.map(([m,a])=>`<button data-a="mus" data-v="${m}"><i style="background:${heat(a.l)}"></i><b>${Math.round(a.l*100)}%</b><span>${M[m][0]}</span></button>`).join(''):`<span>${{d:'Zapisz serię, a mięśnie zaczną się rozgrzewać.',f:'Wszystkie partie są wypoczęte.',w:'W ostatnich 7 dniach nie ma żadnej serii.'}[md]}</span>`;
}

/* ---------- ekran treningu ---------- */
const plates=(w,b)=>{let x=(w-b)/2,o=[];for(const p of [25,20,15,10,5,2.5,1.25,.5])while(x>=p-1e-9){o.push(p);x-=p}return{o,rest:x*2}};
const PC={25:['#d7261e','#fff'],20:['#1b57c2','#fff'],15:['#ffd21f','#11151c'],10:['#1f8a4c','#fff'],5:['#fff','#11151c'],2.5:['#2b2f36','#fff'],1.25:['#9aa1ab','#11151c'],.5:['#c9ced6','#11151c']};
const disc=p=>`<span class="disc" style="background:${PC[p][0]};color:${PC[p][1]};box-shadow:inset 0 0 0 1px #0004">${nf(p,2)}</span>`;
function setEx(id,keep){ui.ex=id;const e=X[id];if(!keep&&e){const w=act(),it=w?.it.find(i=>i.x===id),p=lastOf(id)?.sets.filter(s=>s.y!=='w'),s=it?.sets.at(-1)||p?.[0];
  if(s){ui.w=+s.w||0;ui.r=+s.r||0}else{ui.w=e.k==='w'?guess(e):0;ui.r=e.k==='t'?(e.b?45:40):e.k==='c'?20:it?.p?.r||8}if(it?.p?.r&&!it.sets.length&&e.k!=='t')ui.r=+it.p.r;ui.ty=''}
  $('#inW').value=inp(ui.w);$('#inR').value=inp(ui.r);saveUi()}
const guess=e=>{const x=e.r*sxK(e)*bw()*.7/(e.p?2:1),q=e.eq==='bb'?20:0,s=['db','kb'].includes(e.eq)?2:2.5;return Math.max(q,Math.round(x/s)*s)||s};
function render(){look();tr();({ex:rEx,hi:rHi,to:rTo})[ui.tab]?.()}
function tab(t){ui.tab=t;for(const v of ['tr','ex','hi','to']){$('#v-'+v).hidden=v!==t}$$('nav button').forEach(b=>b.dataset.v===t?b.setAttribute('aria-current','page'):b.removeAttribute('aria-current'));saveUi();render();scrollTo(0,0)}
function head(){const w=act();$('#finish').hidden=!w;$('#ttl').textContent=w?(w.n||'Trening'):'Gotowy?';
  if(w){const t=tot(w);$('#sub').textContent=`${mmss((now()-w.s)/1e3)} · ${nf(t.kg,0)} kg · ${serie(t.n)}`}
  else{const l=works()[0];$('#sub').textContent=l?`Ostatni trening ${dfmt(l.s,{weekday:'long',day:'numeric',month:'long'})}`:'Wybierz ćwiczenie i zapisz serię'}}
function tr(){
  if(!X[ui.ex]&&LX.length){const w=act(),i=w&&([...w.it].reverse().find(i=>i.sets.length)||w.it[0]);if(i&&X[i.x])setEx(i.x)}
  head();paint();prize();$('#bwask').hidden=!!cfg().bw;$$('.sx button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.v===(cfg().sex==='f'?'f':'m')));const e=X[ui.ex],on=!!e;$('#noex').hidden=on;$('#log').hidden=!on;
  if(!on){const r=recent(8);$('#recs').innerHTML=r.length?`<h2>Ostatnio robione</h2><div class="chips">${r.map(e=>`<button class="chip" data-a="use" data-v="${esc(e.id)}">${esc(e.pl)}</button>`).join('')}</div>`:'';$('#plansT').innerHTML=planList();return}
  const w=act(),it=w?.it.find(i=>i.x===e.id),n=it?.sets.length||0;
  $('#exn').textContent=e.pl;$('#exs').textContent=[e.en,EQ[e.eq]].filter(Boolean).join(' · ');
  const L=lastOf(e.id),b=best(e.id),c=[];
  if(it?.p)c.push(`Plan ${it.p.s} × ${it.p.r}, zrobione ${done(it)}`);
  if(L)c.push(`Ostatnio (${dfmt(L.w.s)}): ${L.sets.filter(s=>s.y!=='w').slice(0,5).map(s=>setTxt(e,s)).join(', ')}`);
  if(b.rm&&(e.k==='w'||e.k==='b'))c.push(`Rekord 1RM ok. ${nf(b.rm)} kg`);
  $('#ctx').innerHTML=c.length?c.map(esc).join('<br>'):'Pierwszy raz w dzienniku.';
  $('#stW').hidden=e.k==='c';$('#duo').className='duo'+(e.k==='c'?' one':'');
  $('#lbW').textContent=e.a?'Odciążenie (kg)':e.b?'Dociążenie (kg)':e.p?'Jeden ciężarek (kg)':e.u?'Na stronę (kg)':'Ciężar (kg)';
  $('#lbR').textContent=e.k==='t'?'Czas (sekundy)':e.k==='c'?'Czas (minuty)':e.u?'Powtórzenia na stronę':'Powtórzenia';
  $('#stopw').hidden=e.k!=='t';
  $('#sets').innerHTML=(it?.sets||[]).map((s,k)=>`<button class="set" data-a="edit" data-v="${k}"><span>${k+1}</span><b>${setTxt(e,s)}</b><span>${s.pr?'<span class="pr">Rekord</span>':s.y==='w'?'rozgrzewka':s.y==='d'?'drop set':rm(e,s)?`1RM ${nf(rm(e,s),0)}`:''}</span><span aria-hidden="true">›</span></button>`).join('')+(it&&!n?`<button class="btn w" data-a="rmit">Usuń ćwiczenie z treningu</button>`:'');
  const o=(w?.it||[]).filter(i=>i.x!==e.id);
  $('#sess').innerHTML=o.length?`<h2>W tym treningu</h2>${o.map(i=>{const q=exOf(i);return`<div class="blk"><button data-a="use" data-v="${esc(i.x)}"><h3>${esc(q.pl)}</h3><span class="mut" style="white-space:nowrap">${i.p?`${done(i)} z ${i.p.s}`:serie(i.sets.length)}</span></button><p class="mut">${i.sets.map(s=>setTxt(q,s)).join(', ')||'Jeszcze nie zaczęte'}</p></div>`}).join('')}`:'';
  if(document.activeElement!==$('#note'))$('#note').value=w?.note||'';
  live();
}
function live(){
  const e=X[ui.ex];if(!e)return;ui.w=num($('#inW').value);ui.r=num($('#inR').value);
  $$('#rir [data-a=rir]').forEach(b=>b.setAttribute('aria-pressed',ui.ty!=='w'&&+b.dataset.v===ui.rir));
  $('#rir [data-a=warm]').setAttribute('aria-pressed',ui.ty==='w');$('#rir [data-a=drop]').setAttribute('aria-pressed',ui.ty==='d');
  $('#plates').innerHTML=e.eq==='bb'&&!e.b&&ui.w>=20?(p=>p.o.length?`Na stronę ${p.o.map(disc).join('')}${p.rest>.01?` brakuje ${nf(p.rest,2)} kg`:''}`:'Sam gryf 20 kg')(plates(ui.w,20)):e.p&&ui.w?`Razem ${nf(ui.w*2,2)} kg`:e.b&&e.k==='b'?`Z masą ciała ok. ${nf(load(e,{w:ui.w}),0)} kg`:'';
  const s={w:ui.w,r:ui.r,f:ui.rir,y:ui.ty},q=stim(e,s),g=Object.keys(e.m).slice(0,3).map(m=>[m,q*e.m[m]/10/M[m][1]*100]).filter(x=>x[1]>=.5);
  $('#prev').textContent=ui.r?[vol(e,s)?nf(vol(e,s),0)+' kg':'',g.map(([m,x])=>`${M[m][0]} +${nf(x,0)}%`).join(', ')].filter(Boolean).join(' · '):'Wpisz liczbę powtórzeń.';
  saveUi();
}
const NEED=10,trn=id=>works().filter(w=>w.it.some(i=>i.x===id&&done(i))).length;
const done=i=>i.sets.filter(s=>s.y!=='w').length;
const uid=p=>p+now().toString(36)+Math.random().toString(36).slice(2,6);
function begin(it=[],n=''){const id=uid('w_');put(id,{T:'w',id,s:now(),e:0,n,note:'',it});ui.cur=id;ui.mode=null;return D[id]}
function save(){
  const e=X[ui.ex];live();if(!e)return;if(!(ui.r>0)){$('#inR').focus();return toast('Wpisz liczbę powtórzeń')}
  const w=act()||begin();let it=w.it.find(i=>i.x===e.id);if(!it){it={x:e.id,nm:e.pl,sets:[]};w.it.push(it)}
  const old=best(e.id),s={w:e.k==='c'?0:ui.w,r:ui.r,f:ui.rir,at:now()};if(ui.ty)s.y=ui.ty;
  const q=e.k==='t'||e.k==='c'?s.r:rm(e,s);if(s.y!=='w'&&old.n&&q>old.rm+.01)s.pr=1;
  it.sets.push(s);put(w.id,w);if(ui.ty==='w')ui.ty='';if(ui.mode==='f')ui.mode='d';
  tr();paint(e.m);
  if(s.pr)toast(e.k==='t'||e.k==='c'?`Nowy rekord: ${setTxt(e,s)}`:`Nowy rekord: 1RM ok. ${nf(q)} kg`);
  if(s.y!=='w'&&done(it)===1&&trn(e.id)===NEED)toast(`${NEED}. trening z tym ćwiczeniem. Wykresy progresu odblokowane!`,()=>info(e.id,1),'Zobacz');
  if(cfg().auto&&s.y!=='d')rest(cfg().rr[e.id]||cfg().rest);
}
function next(){const w=act(),n=w?.it.find(i=>i.p&&done(i)<i.p.s&&i.x!==ui.ex);if(n){setEx(n.x);tr();scrollTo({top:0,behavior:'smooth'})}else pick('log')}
const recent=n=>{const s=[];for(const w of works())for(const i of w.it)if(X[i.x]&&!s.includes(X[i.x])){s.push(X[i.x]);if(s.length>=n)return s}return s};

/* ---------- timer ---------- */
let ac=null,wl=null;
const audio=()=>{try{ac??=new (window.AudioContext||window.webkitAudioContext)();if(ac.state==='suspended')ac.resume()}catch{}};
const beep=(f,at,d=.18)=>{if(!ac||!cfg().snd)return;try{const o=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime+at;o.frequency.value=f;o.type='square';g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.35,t+.01);g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(g).connect(ac.destination);o.start(t);o.stop(t+d+.02)}catch{}};
async function awake(on){try{if(on&&!wl)wl=await navigator.wakeLock?.request('screen');else if(!on&&wl){await wl.release();wl=null}}catch{wl=null}}
function rest(s){audio();ui.tm={end:now()+s*1e3,dur:s};saveUi();awake(1);tick()}
const plate=(f,s,txt)=>{const c=s<=60?'#1f8a4c':s<=120?'#ffd21f':s<=180?'#2f74ea':'#d7261e',k=2*Math.PI*46;return`<svg viewBox="0 0 100 100" class="${txt?'plate':''}" ${txt?'':'width="50" height="50" style="display:block"'} aria-hidden="true"><circle cx="50" cy="50" r="49" fill="#0b1730"/><circle cx="50" cy="50" r="46" fill="none" stroke="#fff" stroke-width="5" stroke-dasharray="${k*Math.max(0,Math.min(1,f))} ${k}" transform="rotate(-90 50 50)"/><circle cx="50" cy="50" r="42" fill="${c}"/><circle cx="50" cy="50" r="33" fill="none" stroke="#0003" stroke-width="2.5"/><circle cx="50" cy="50" r="${txt?25:13}" fill="#e9ebee"/><circle cx="50" cy="50" r="${txt?25:13}" fill="none" stroke="#0004" stroke-width="1.5"/>${txt?`<text x="50" y="57" text-anchor="middle" font-size="21" font-weight="800" style="font-family:var(--num)" fill="#11151c">${txt}</text>`:'<circle cx="50" cy="50" r="5" fill="#0b1730"/>'}</svg>`};
let lastS=null,big=false;
function tick(){
  const t=ui.tm,bar=$('#rest');if(act()&&ui.tab==='tr')head();
  if(ui.sw)$('#stopw').textContent=`Zatrzymaj: ${mmss((now()-ui.sw)/1e3)}`;
  if(!t){bar.hidden=true;return}
  const left=Math.ceil((t.end-now())/1e3);if(left<-600){ui.tm=null;saveUi();awake(0);return tick()}
  bar.hidden=false;bar.classList.toggle('end',left<=0);
  const txt=left>0?mmss(left):'+'+mmss(-left);$('#tt').textContent=left>0?txt:`Seria! ${txt}`;for(const b of $$('#rest [data-a=tadd]'))b.hidden=left<=0;
  if(lastS!==left){$('#tpl').innerHTML=plate(left/t.dur,t.dur);if(big&&$('#sh').open)$('#bigp').innerHTML=plate(left/t.dur,t.dur,txt);
    if(left>0&&left<=3&&lastS!==null)beep(660,0,.09);
    if(left<=0&&!t.rung){t.rung=1;saveUi();if(left>-3){beep(880,0);beep(880,.25);beep(1175,.5,.45);try{navigator.vibrate?.([300,120,300,120,500])}catch{}}}
    lastS=left}
}
function bigTimer(){const t=ui.tm,e=X[ui.ex];open(`<h2>Przerwa</h2>`,`<div id="bigp">${t?plate((t.end-now())/1e3/t.dur,t.dur,mmss(Math.max(0,(t.end-now())/1e3))):plate(1,cfg().rest,mmss(cfg().rest))}</div><div class="row" style="justify-content:center"><button class="btn" data-a="tadd" data-v="-15">−15 s</button><button class="btn" data-a="tadd" data-v="15">+15 s</button><button class="btn" data-a="tstop">Koniec</button></div><p class="lab">Ustaw nową przerwę${e?`, zapamiętam ją dla: ${esc(e.pl)}`:''}</p><div class="chips" style="flex-wrap:wrap">${[45,60,90,120,150,180,240,300].map(s=>`<button class="chip" data-a="tset" data-v="${s}">${mmss(s)}</button>`).join('')}</div>`);big=true}

/* ---------- okna i komunikaty ---------- */
let undo=null,tto=0;
function open(h,b,id='#sh'){const d=$(id);big=false;d.innerHTML=`<div class="dl"><div class="dh"><div class="grow">${h}</div><button class="x" data-a="close" aria-label="Zamknij">✕</button></div>${b}</div>`;if(!d.open)d.showModal();d.scrollTop=0}
const shut=()=>{$('#sh2').open?$('#sh2').close():$('#sh').close()};
const shutAll=()=>{$('#sh2').close();$('#sh').close()};
function toast(t,u,l='Cofnij'){undo=u;const e=$('#toast');e.innerHTML=`<span>${esc(t)}</span>${u?`<button data-a="undo">${l}</button>`:''}`;e.hidden=false;clearTimeout(tto);tto=setTimeout(()=>{e.hidden=true},u?7000:3500)}
for(const d of $$('dialog'))d.addEventListener('click',e=>{if(e.target===d)d.close()});
$('#sh').addEventListener('close',()=>{big=false});

function editSet(wid,x,k){const w=D[wid],i=w.it.find(i=>i.x===x),e=exOf(i),s=i.sets[k];
  open(`<h2>Seria ${k+1}</h2><p class="mut">${esc(e.pl)}</p>`,`<div class="frm">${e.k==='c'?'':`<label>Ciężar (kg)<input id="edW" inputmode="decimal" value="${inp(s.w||0)}"></label>`}<label>${e.k==='t'?'Sekundy':e.k==='c'?'Minuty':'Powtórzenia'}<input id="edR" inputmode="decimal" value="${inp(s.r||0)}"></label><label>Zapas<select id="edF">${['Do upadku','1 powt.','2 powt.','3 i więcej'].map((t,n)=>`<option value="${n}" ${+s.f===n?'selected':''}>${t}</option>`).join('')}</select></label><label>Rodzaj<select id="edY">${[['','Robocza'],['w','Rozgrzewka'],['d','Drop set']].map(([v,t])=>`<option value="${v}" ${(s.y||'')===v?'selected':''}>${t}</option>`).join('')}</select></label></div><div class="row" style="margin-top:14px"><button class="btn bad" data-a="edel" data-w="${esc(wid)}" data-x="${esc(x)}" data-v="${k}">Usuń</button><button class="btn go grow" data-a="esave" data-w="${esc(wid)}" data-x="${esc(x)}" data-v="${k}">Zapisz zmiany</button></div>`,$('#sh').open?'#sh2':'#sh')}

function finish(){
  const w=act();if(!w)return;const t=tot(w);
  if(!t.n&&!w.it.some(i=>i.sets.length)){open('<h2>Zakończyć bez serii?</h2>','<p>W tym treningu nie ma żadnej serii, więc nie trafi do historii.</p><div class="row" style="margin-top:14px"><button class="btn grow" data-a="close">Wróć</button><button class="btn go grow" data-a="drop0">Zakończ</button></div>');return}
  const pr=w.it.flatMap(i=>i.sets.filter(s=>s.pr).map(s=>exOf(i).pl+' '+setTxt(exOf(i),s)));
  open('<h2>Koniec treningu</h2>',`<div class="stats"><div><b>${dur(now()-w.s)}</b><span class="mut">czas</span></div><div><b>${nf(t.kg,0)}</b><span class="mut">kg łącznie</span></div><div><b>${t.n}</b><span class="mut">${pl(t.n,'seria','serie','serii')}</span></div></div><div class="bigm">${mini(lvW(w))}</div>${pr.length?`<h3>Rekordy</h3><p>${pr.map(esc).join('<br>')}</p>`:''}<label class="fl" style="margin-top:12px">Nazwa<input id="fiN" value="${esc(w.n||auto(w))}" style="margin-top:4px;color:var(--ink)"></label><label class="fl" style="margin-top:12px">Waga ciała dziś (kg)<input id="fiB" inputmode="decimal" value="${cfg().bw?inp(cfg().bw):''}" placeholder="np. 82" style="margin-top:4px;color:var(--ink)"></label><p style="margin-top:14px">${(o=>o.ok?ptDays().has(day(w.s))?'Dzisiejszy trening ma już swoje punkty.':`Za ten trening dostaniesz ${PT} punktów.`:`Do ${PT} punktów ${pl(5-o.n,'brakuje','brakują','brakuje')} jeszcze ${5-o.n} ${pl(5-o.n,'serii roboczej','serie robocze','serii roboczych')}.`)(okTr(w))}</p><button class="btn go w" data-a="fin" style="margin-top:14px;min-height:56px">Zapisz trening</button>`);
}
const auto=w=>{const l=lvW(w),g=GR.filter(g=>g[2]).map(g=>[g[1],Math.max(...g[2].map(m=>l[m]))]).sort((a,b)=>b[1]-a[1]);return g[0][1]<=0?'Trening':g[2][1]>g[0][1]*.75&&g[3][1]>g[0][1]*.6?'Całe ciało':g[1][1]>g[0][1]*.5?`${g[0][0]} i ${g[1][0].toLowerCase()}`:g[0][0]};
function fin(){const w=act();if(!w)return;const b=num($('#fiB')?.value);if(b&&b!==+cfg().bw){if(b<25||b>300)return toast('Podaj wagę w kilogramach');setBw(b)}w.n=($('#fiN')?.value||'').trim()||auto(w);w.it=w.it.filter(i=>i.sets.length);const p0=ptDays().size;w.e=now();put(w.id,w);const p1=ptDays().size;ui.cur=null;ui.ex=null;ui.mode=null;ui.tm=null;ui.sw=0;awake(0);saveUi();shutAll();tab('tr');tick();toast(p1>p0?`Trening zapisany. +${PT} punktów`:'Trening zapisany w historii')}

/* ---------- baza ćwiczeń ---------- */
let picking=null,lim=50;
function pick(m){picking=m;lim=50;tab('ex');$('#q').value='';rEx()}
function found(){
  const q=norm($('#q').value).split(/\s+/).filter(Boolean),g=GR.find(x=>x[0]===ui.grp)||GR[0],fav=new Set(cfg().fav),cnt={};
  if(ui.so==='u')each((w,i)=>{cnt[i.x]=(cnt[i.x]||0)+1});
  const main=e=>{let t=0;for(const m of g[2]||[])t=Math.max(t,e.m[m]||0);return t};
  let r=LX.filter(e=>(!ui.eq||e.eq===ui.eq)&&(g[0]==='all'||(g[0]==='fav'?fav.has(e.id):g[2]?main(e)>=8&&e.k!=='c':e.c===g[0]))&&(!ui.mus||(e.m[ui.mus]||0)>=5)&&q.every(t=>e.q.includes(t.length>4?t.slice(0,-1):t)));
  const P=e=>{const i=POP.indexOf(e.id);return i<0?999:i},O=e=>{const i=ODD.indexOf(e.id);return i<0?999:i},q0=q.join(' ');
  const S=e=>(q.length?(norm(e.pl).startsWith(q0)||norm(e.en).startsWith(q0)?0:200)+(e.pl.length):0)+P(e)*(q.length?.15:1)-(ui.mus?e.m[ui.mus]*40:0)-(g[2]&&!q.length?main(e)*3:0);
  r.sort(ui.so==='a'?(a,b)=>a.pl.localeCompare(b.pl,'pl'):ui.so==='u'?(a,b)=>(cnt[b.id]||0)-(cnt[a.id]||0)||S(a)-S(b):ui.so==='x'?(a,b)=>O(a)-O(b)||a.pl.localeCompare(b.pl,'pl'):(a,b)=>S(a)-S(b));
  return r}
const mtxt=e=>Object.keys(e.m).filter(m=>e.m[m]>=7).slice(0,3).map(m=>M[m]?.[0]).join(', ');
function rEx(){
  $('#exh').textContent=picking?'Wybierz ćwiczenie':'Ćwiczenia';
  $('#grp').innerHTML=(ui.mus?`<button class="chip" data-a="musx" aria-pressed="true">${M[ui.mus][0]} ✕</button>`:'')+GR.map(g=>`<button class="chip" data-a="grp" data-v="${g[0]}" aria-pressed="${ui.grp===g[0]&&!ui.mus}">${g[1]}</button>`).join('');
  $('#so').value=ui.so;$('#eq').value=ui.eq;list()}
function list(){
  const r=found();$('#exc').textContent=LX.length?`${nf(r.length,0)} ${pl(r.length,'ćwiczenie','ćwiczenia','ćwiczeń')}`:'Wczytuję bazę ćwiczeń…';
  $('#exl').innerHTML=r.slice(0,lim).map(e=>`<div class="ex"><button data-a="${picking?'use':'info'}" data-v="${esc(e.id)}"><h3>${esc(e.pl)}</h3><p>${esc([e.en,EQ[e.eq]].filter(Boolean).join(' · '))}</p><p>${esc(mtxt(e))}</p></button><button class="add" data-a="${picking?'info':'use'}" data-v="${esc(e.id)}" aria-label="${picking?'Szczegóły':'Dodaj do treningu'}: ${esc(e.pl)}">${picking?'<span style="font:800 20px serif">i</span>':'+'}</button></div>`).join('')+(r.length>lim?`<button class="btn w" data-a="more" style="margin-top:12px">Pokaż kolejne</button>`:'')+(LX.length&&!r.length?`<p style="padding:20px 0">Nic nie pasuje. Zmień filtry albo dodaj własne ćwiczenie.</p>`:'')}
function use(id){
  if(!X[id])return;if(picking==='plan'&&ui.pd){ui.pd.it.push({x:id,s:3,r:X[id].k==='t'?45:X[id].k==='c'?20:8});picking=null;shutAll();tab('to');planEd();return}
  picking=null;shutAll();setEx(id);tab('tr')}
let pgE=null,pgH=[];
function info(id,go){
  const e=X[id];if(!e)return;const b=best(id),hist=[];
  for(const w of works()){const i=w.it.find(i=>i.x===id&&i.sets.length);if(i)hist.push([w,i])}
  const T=e.k==='t'||e.k==='c',pts=hist.map(([w,i])=>[w.s,Math.max(...i.sets.filter(s=>s.y!=='w').map(s=>T?+s.r:rm(e,s)),0)]).filter(p=>p[1]>0).reverse(),fav=cfg().fav.includes(id),lv={};for(const m in e.m)lv[m]=e.m[m]/10;
  open(`<h2>${esc(e.pl)}</h2><p class="mut">${esc([e.en,EQ[e.eq]].filter(Boolean).join(' · '))}</p>`,
  `<div class="bigm">${mini(lv)}</div><p>${Object.entries(e.m).map(([m,v])=>`${M[m]?.[0]} ${v*10}%`).join(', ')}</p>
  <div class="row" style="margin:14px 0"><button class="btn go grow" data-a="use" data-v="${esc(id)}">Dodaj do treningu</button><button class="btn" data-a="fav" data-v="${esc(id)}">${fav?'Usuń z ulubionych':'Do ulubionych'}</button></div>
  ${b.n?`<div class="stats"><div><b>${T?nf(b.rm)+(e.k==='t'?' s':' min'):nf(b.rm)}</b><span class="mut">${T?'najdłużej':'1RM w kg (szac.)'}</span></div><div><b>${nf(b.mw,2)}</b><span class="mut">największy ciężar</span></div><div><b>${b.n}</b><span class="mut">${pl(b.n,'seria','serie','serii')}</span></div></div>
  <div id="pg" style="margin-top:22px"></div>
  ${pts.length>1&&!T?`<h3 style="margin-top:22px">Szacowany 1RM w kolejnych treningach</h3><div class="ch" id="chE"></div>`:''}
  <h3 style="margin-top:18px">Ostatnie treningi</h3>${hist.slice(0,6).map(([w,i])=>`<p style="padding:8px 0;border-bottom:1px solid var(--soft2)"><span class="mut">${dfmt(w.s,{day:'numeric',month:'long',year:'numeric'})}</span><br>${i.sets.map(s=>setTxt(e,s)).join(', ')}</p>`).join('')}`:'<p class="mut">Rekordy i wykres pojawią się po pierwszych seriach.</p>'}
  ${e.c==='own'?`<button class="btn bad w" data-a="xdel" data-v="${esc(id)}" style="margin-top:14px">Usuń własne ćwiczenie</button>`:''}`);
  pgE=e;pgH=hist;if($('#pg'))rPg();if($('#chE'))line($('#chE'),pts,'kg');
  if(go&&$('#pg'))$('#sh').scrollTop=$('#pg').offsetTop-12;
}

/* ---------- progres: ciężar i ciężar ÷ waga ciała ---------- */
// jeden punkt to jeden trening: jego najcięższa seria robocza
function progPts(){
  const e=pgE,all=pgH.flatMap(([w,i])=>i.sets.filter(s=>s.y!=='w').map(s=>[w,s])),kg=e.k!=='c'&&all.some(([,s])=>+s.w),own=e.k==='b';
  const v=s=>!kg?+s.r||0:own?load(e,s):+s.w||0,o=[];
  for(const [w,i] of pgH){const s=i.sets.filter(s=>s.y!=='w').sort((a,b)=>v(b)-v(a)||b.r-a.r)[0];if(!s)continue;const b=bwAt(s.at||w.s),m=own?load(e,s):(+s.w||0)*(e.p?2:1);o.unshift({t:w.s,v:v(s),q:m/b,m,b,s})}
  return{kg,own,o};
}
function rPg(){
  const e=pgE,el=$('#pg'),{kg,own,o}=progPts(),n=o.length;
  if(n<NEED){el.innerHTML=`<h2>Progres</h2><p style="margin-top:6px">${kg||e.k==='w'?'Wykres ciężaru i wykres ciężaru względem Twojej wagi odblokują':'Wykres progresu odblokuje'} się po ${NEED} treningach z tym ćwiczeniem.</p><div class="pips" role="img" aria-label="${n} z ${NEED} treningów">${Array.from({length:NEED},(_,i)=>`<i class="${i<n?'on':''}"></i>`).join('')}</div><p class="mut">Masz ${n} z ${NEED}, ${pl(NEED-n,'został','zostały','zostało')} ${NEED-n}.</p>`;return}
  const T=now(),r=ui.pr==='all'?o:o.filter(p=>p.t>=T-30*DAY),A=ui.pr==='all'?o[0].t:T-30*DAY,B=ui.pr==='all'?o.at(-1).t:T;
  const u=kg?'kg':e.k==='t'?'s':e.k==='c'?'min':'powt.',t1=!kg?(e.k==='t'?'Najdłuższa seria':e.k==='c'?'Czas':'Powtórzenia w najlepszej serii'):own?'Ciężar razem z masą ciała':e.p?(e.eq==='db'?'Ciężar jednego hantla':'Ciężar jednego odważnika'):e.u?'Ciężar na stronę':'Ciężar';
  const box=(id,t,sub,f,k)=>{const a=k(r[0]),z=k(r.at(-1)),d=z-a;return`<h3 style="margin-top:18px">${t}</h3>${sub?`<p class="mut">${sub}</p>`:''}<div class="big"><b>${f(z)}</b><span class="mut">${Math.abs(d)<.005?'bez zmian':(d>0?'+':'−')+f(Math.abs(d))} od ${dfmt(r[0].t,T-r[0].t>300*DAY?{day:'numeric',month:'short',year:'numeric'}:undefined)}</span></div><div class="ch" id="${id}"></div>`};
  el.innerHTML=`<h2>Progres</h2><div class="seg" role="group" aria-label="Zakres wykresów"><button data-a="pr" data-v="30" aria-pressed="${ui.pr!=='all'}">30 dni</button><button data-a="pr" data-v="all" aria-pressed="${ui.pr==='all'}">Cały czas</button></div>`+
    (r.length<2?`<p style="margin-top:14px">${r.length?'W ostatnich 30 dniach jest tylko jeden trening':'W ostatnich 30 dniach nie ma treningu'} z tym ćwiczeniem, więc nie ma z czego narysować linii. Przełącz na „Cały czas”.</p>`
    :box('pg1',t1,kg?'Najcięższa seria robocza z każdego treningu':'',x=>nf(x,own?1:2)+' '+u,p=>p.v)+
     (!kg?'':cfg().bw?box('pg2','Ciężar ÷ waga ciała',e.p?'Oba ciężarki razem podzielone przez Twoją wagę z tego dnia':'Podzielony przez Twoją wagę z tego dnia',rat,p=>p.q):'<h3 style="margin-top:18px">Ciężar ÷ waga ciała</h3><p>Podaj wagę ciała w Narzędziach, a pojawi się tu drugi wykres.</p>'));
  if($('#pg1'))curve($('#pg1'),r,A,B,p=>p.v,x=>nf(x,2),p=>`${dfmt(p.t)}: ${setTxt(e,p.s)}${own&&kg?`, razem ${nf(p.v)} kg`:''}`);
  if($('#pg2'))curve($('#pg2'),r,A,B,p=>p.q,rat,p=>`${dfmt(p.t)}: ${rat(p.q)} (${nf(p.m,1)} kg przy ${nf(p.b,1)} kg)`);
}
function curve(el,r,A,B,k,f,tip){
  const W=el.clientWidth||320,h=180,R=12,vs=r.map(k),lo=Math.min(...vs),hi=Math.max(...vs),sp=hi-lo||hi*.1||1,st=[.01,.02,.05,.1,.2,.25,.5,1,2,2.5,5,10,20,25,50,100,200,500,1000].find(s=>sp/s<=3.2)||2000;
  let a=Math.floor((lo+1e-9)/st)*st,b=Math.ceil((hi-1e-9)/st)*st;if(b<=a)b=a+st;const tk=[];for(let v=a;v<=b+st/1e3;v+=st)tk.push(v);
  const L=Math.max(...tk.map(v=>f(v).length))*7.6+8,x=t=>L+(W-L-R)*(B>A?(t-A)/(B-A):.5),y=v=>10+(h-38)*(1-(v-a)/(b-a)),far=B-A>300*DAY,o=far?{month:'short',year:'numeric'}:undefined,P=r.map(p=>[x(p.t),y(k(p))]);
  el.innerHTML=`<svg viewBox="0 0 ${W} ${h}" height="${h}" role="img" aria-label="Od ${f(vs[0])} do ${f(vs.at(-1))}, ${r.length} treningów">${tk.map(v=>`<line x1="${L}" x2="${W-R}" y1="${y(v)}" y2="${y(v)}" stroke="var(--soft2)"/><text x="0" y="${y(v)+5}" font-size="14" fill="var(--mut)">${f(v)}</text>`).join('')}<line class="cx" y1="10" y2="${h-28}" stroke="var(--mut)" stroke-width="1" visibility="hidden"/><polyline points="${P.map(p=>p.map(n=>n.toFixed(1)).join()).join(' ')}" fill="none" stroke="var(--bar)" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>${P.map((p,i)=>r.length<=24||i===P.length-1?`<circle cx="${p[0]}" cy="${p[1]}" r="${i===P.length-1?5.5:4}" fill="var(--bar)" stroke="var(--bg)" stroke-width="2"/>`:'').join('')}<text x="${L}" y="${h-4}" font-size="13" fill="var(--mut)">${dfmt(A,o)}</text><text x="${W-R}" y="${h-4}" font-size="13" text-anchor="end" fill="var(--mut)">${B>now()-DAY/2?'dziś':dfmt(B,o)}</text></svg><div class="tip" hidden></div>`;
  const cx=$('.cx',el);tips(el,q=>{let i=0;P.forEach((p,j)=>{if(Math.abs(p[0]-q)<Math.abs(P[i][0]-q))i=j});cx.setAttribute('x1',P[i][0]);cx.setAttribute('x2',P[i][0]);cx.setAttribute('visibility','visible');return[P[i][0],tip(r[i]),P[i][1]<h/2-6?h-66:4]},()=>cx.setAttribute('visibility','hidden'));
}
function line(el,p,u){
  const W=el.clientWidth||320,h=150,L=36,R=14,mx=Math.max(...p.map(x=>x[1])),mn=Math.min(...p.map(x=>x[1])),pd=(mx-mn)*.15||mx*.1,a=mn-pd,b=mx+pd,x=i=>L+(W-L-R)*(p.length<2?.5:i/(p.length-1)),y=v=>10+(h-34)*(1-(v-a)/(b-a));
  el.innerHTML=`<svg viewBox="0 0 ${W} ${h}" height="${h}" role="img" aria-label="Od ${nf(p[0][1])} do ${nf(p.at(-1)[1])} ${u}">${[mx,mn].map(v=>`<line x1="${L}" x2="${W-R}" y1="${y(v)}" y2="${y(v)}" stroke="var(--soft2)"/><text x="0" y="${y(v)+5}" font-size="14" fill="var(--mut)">${nf(v,0)}</text>`).join('')}<polyline points="${p.map((q,i)=>x(i)+','+y(q[1])).join(' ')}" fill="none" stroke="var(--bar)" stroke-width="2" stroke-linejoin="round"/>${p.map((q,i)=>`<circle cx="${x(i)}" cy="${y(q[1])}" r="4.5" fill="var(--bar)" stroke="var(--bg)" stroke-width="2"/>`).join('')}<text x="${L}" y="${h-3}" font-size="13" fill="var(--mut)">${dfmt(p[0][0])}</text><text x="${W-R}" y="${h-3}" font-size="13" text-anchor="end" fill="var(--mut)">${dfmt(p.at(-1)[0])}</text></svg><div class="tip" hidden></div>`;
  tips(el,e=>{const i=Math.max(0,Math.min(p.length-1,Math.round((e-L)/(W-L-R)*(p.length-1))));return[x(i),`${dfmt(p[i][0])}: ${nf(p[i][1])} ${u}`]});
}
function tips(el,f,off){const t=$('.tip',el),mv=e=>{const r=el.getBoundingClientRect(),[x,s,y]=f(e.clientX-r.left);t.style.top=(y??0)+'px';t.textContent=s;t.hidden=false;t.style.left=Math.max(0,Math.min(r.width-t.offsetWidth,x-t.offsetWidth/2))+'px'};el.onpointermove=el.onpointerdown=mv;el.onpointerleave=()=>{t.hidden=true;off?.()}}
let cf=null;
function custom(){cf={m:{}};open('<h2>Własne ćwiczenie</h2>',`<label class="fl">Nazwa<input id="cuN" maxlength="80" value="${esc($('#q').value)}" style="margin-top:4px;color:var(--ink)"></label><div class="frm" style="margin-top:10px"><label>Sprzęt<select id="cuE">${Object.entries(EQ).map(([k,v])=>`<option value="${k}">${v}</option>`).join('')}</select></label><label>Co zapisujesz<select id="cuK"><option value="w">Ciężar i powtórzenia</option><option value="b">Masa ciała i powtórzenia</option><option value="t">Czas i ciężar</option><option value="c">Minuty (cardio)</option></select></label></div><p class="lab">Mięśnie: jedno stuknięcie to główny, drugie pomocniczy, trzecie wyłącza</p><div id="cuM" class="chips" style="flex-wrap:wrap"></div><button class="btn go w" data-a="cusave" style="margin-top:14px">Dodaj ćwiczenie</button>`);cuM()}
const cuM=()=>{$('#cuM').innerHTML=Object.keys(M).map(m=>`<button class="chip" data-a="cum" data-v="${m}" aria-pressed="${!!cf.m[m]}">${M[m][0]}${cf.m[m]===10?' (główny)':cf.m[m]?' (pomocniczy)':''}</button>`).join('')};
function cuSave(){const n=$('#cuN').value.trim(),k=$('#cuK').value,eq=$('#cuE').value,m=Object.fromEntries(Object.entries(cf.m).filter(x=>x[1]).sort((a,b)=>b[1]-a[1])),top=Object.keys(m)[0];
  if(!n)return toast('Wpisz nazwę ćwiczenia');if(!top)return toast('Zaznacz przynajmniej jeden mięsień');
  const sim=q=>LX.filter(e=>e.k==='w'&&e.m[top]>=9&&q(e)).map(e=>e.r*(e.p?.5:1)).sort((a,b)=>a-b),z=sim(e=>e.eq===eq),y=z.length?z:sim(()=>1),id=uid('x_'),d={T:'x',id,pl:n,eq,kk:k,m,r:k==='b'?.6:k==='t'?.8:y[y.length>>1]||.4};if(k==='b')d.b=.6;
  put(id,d);mix();shutAll();if(picking)use(id);else{ui.grp='own';ui.mus='';rEx();toast('Dodane do bazy')}}

/* ---------- partia mięśni ---------- */
function mus(m){
  const f=levels('f')[m],d=levels('d')[m],w=levels('w')[m],h=f.l>.2?Math.ceil(M[m][2]*Math.log2(f.l/.2)):0,c={};
  each((q,i,e,s)=>{if((s.at||q.s)>now()-7*DAY&&e.m[m])c[e.id]=(c[e.id]||0)+stim(e,s)*e.m[m]/10});
  const t=Object.entries(c).sort((a,b)=>b[1]-a[1]).slice(0,5),mx=t[0]?.[1]||1;
  open(`<h2>${M[m][0]}</h2><p class="mut">Teraz: ${word(f.l)}</p>`,`<div class="stats"><div><b>${Math.round(d.l*100)}%</b><span class="mut">dziś</span></div><div><b>${Math.round(f.l*100)}%</b><span class="mut">zmęczenie</span></div><div><b>${nf(w.sets)}</b><span class="mut">serii w 7 dni</span></div></div><p style="margin:14px 0">${h?`Wypoczęte za ok. ${h<36?h+' h':nf(h/24)+' dnia'}, jeśli do tego czasu odpuścisz.`:'Gotowe do pracy.'}</p>${t.length?`<h3>Co je męczyło w ostatnich 7 dniach</h3>${t.map(([id,v])=>`<div class="mb" style="grid-template-columns:1fr 90px"><span>${esc(X[id]?.pl||id)}</span><i style="width:${v/mx*100}%"></i></div>`).join('')}`:''}<button class="btn go w" data-a="musf" data-v="${m}" style="margin-top:14px">Ćwiczenia na tę partię</button>`)}

/* ---------- historia ---------- */
let mon=0,hl=20;
function rHi(){
  $$('#hseg button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.v===ui.hs));const el=$('#hi'),W=works().filter(w=>w.e||w.id!==act()?.id);
  if(ui.hs==='t'){
    const d=new Date();d.setDate(1);d.setMonth(d.getMonth()+mon);const y=d.getFullYear(),m=d.getMonth(),n=new Date(y,m+1,0).getDate(),off=(d.getDay()+6)%7,by={},mw=W.filter(w=>{const q=new Date(w.s);return q.getFullYear()===y&&q.getMonth()===m}),td=day(now());let kg=0,ns=0;
    for(const w of mw){by[new Date(w.s).getDate()]??=w.id;const t=tot(w);kg+=t.kg;ns+=t.n}
    el.innerHTML=`<div class="row" style="justify-content:space-between"><button class="x" data-a="mon" data-v="-1" aria-label="Poprzedni miesiąc">‹</button><h2>${dfmt(d,{month:'long',year:'numeric'})}</h2><button class="x" data-a="mon" data-v="1" aria-label="Następny miesiąc" ${mon>=0?'disabled style="opacity:.3"':''}>›</button></div>
    <div class="cal">${['pn','wt','śr','cz','pt','sb','nd'].map(x=>`<span>${x}</span>`).join('')}${'<u></u>'.repeat(off)}${Array.from({length:n},(_,i)=>{const c=y*1e4+(m+1)*100+i+1===td?'now':'';return by[i+1]?`<button class="${c}" data-a="wk" data-v="${esc(by[i+1])}" aria-label="Trening ${i+1}">${i+1}</button>`:`<u class="${c}">${i+1}</u>`}).join('')}</div>
    <div class="stats" style="margin-top:16px"><div><b>${mw.length}</b><span class="mut">${pl(mw.length,'trening','treningi','treningów')}</span></div><div><b>${nf(kg/1e3)}</b><span class="mut">ton łącznie</span></div><div><b>${ns}</b><span class="mut">${pl(ns,'seria','serie','serii')}</span></div></div>
    <div class="sec"><h2>Treningi</h2>${W.length?W.slice(0,hl).map(w=>{const t=tot(w);return`<button class="wk" data-a="wk" data-v="${esc(w.id)}"><div class="mini">${mini(lvW(w))}</div><div><h3>${esc(w.n||auto(w))}</h3><p class="mut">${dfmt(w.s,{weekday:'short',day:'numeric',month:'long'})} · ${dur((w.e||w.s)-w.s)}</p><p class="mut">${nf(t.kg,0)} kg · ${serie(t.n)} · ${w.it.length} ${pl(w.it.length,'ćwiczenie','ćwiczenia','ćwiczeń')}</p></div></button>`}).join('')+(W.length>hl?'<button class="btn w" data-a="hmore" style="margin-top:12px">Pokaż starsze</button>':''):'<p>Tu pojawią się zakończone treningi, każdy z własną mapą mięśni.</p>'}</div>`;
  }else if(ui.hs==='m'){
    const L=levels('w'),g=Object.keys(M).sort((a,b)=>L[b].sets-L[a].sets),mx=Math.max(20,...g.map(m=>L[m].sets)),mo=new Date();mo.setHours(0,0,0,0);mo.setDate(mo.getDate()-(mo.getDay()+6)%7);
    const wk=Array.from({length:8},(_,i)=>{const a=new Date(mo);a.setDate(a.getDate()-7*(7-i));const b=new Date(a);b.setDate(b.getDate()+7);return{a:+a,kg:works().filter(w=>w.s>=a&&w.s<b).reduce((t,w)=>t+tot(w).kg,0)}});
    el.innerHTML=`<h2>Kilogramy tydzień po tygodniu</h2><div class="ch" id="chW"></div><div class="sec"><h2>Serie na partię, ostatnie 7 dni</h2><p class="mut" style="margin-bottom:8px">Częsty cel to 10–20 serii na partię w tygodniu. Mięsień pomocniczy dostaje ułamek serii.</p>${g.map(m=>`<button class="mb" data-a="mus" data-v="${m}"><span>${M[m][0]}</span><i style="width:${L[m].sets/mx*100}%"></i><b>${nf(L[m].sets)}</b></button>`).join('')}</div>`;
    const c=$('#chW'),cw=c.clientWidth||320,h=170,k=Math.max(1,...wk.map(x=>x.kg)),bw=(cw)/8;
    c.innerHTML=`<svg viewBox="0 0 ${cw} ${h}" height="${h}" role="img" aria-label="Kilogramy w ostatnich 8 tygodniach">${wk.map((x,i)=>{const t=(h-52)*x.kg/k,w=Math.min(34,bw-8),X0=i*bw+(bw-w)/2,y=h-24-t,r=Math.min(4,t);return`<path d="M${X0} ${h-24}V${y+r}q0 ${-r} ${r} ${-r}h${w-2*r}q${r} 0 ${r} ${r}V${h-24}Z" fill="var(--bar)"/>${x.kg===k||i===7?`<text x="${i*bw+bw/2}" y="${y-6}" text-anchor="middle" font-size="14" font-weight="700" fill="var(--ink)">${x.kg>=1e4?nf(x.kg/1e3)+' t':nf(x.kg,0)}</text>`:''}<text x="${i*bw+bw/2}" y="${h-6}" text-anchor="middle" font-size="13" fill="var(--mut)">${new Date(x.a).getDate()}.${new Date(x.a).getMonth()+1}</text>`}).join('')}<line x1="0" x2="${cw}" y1="${h-24}" y2="${h-24}" stroke="var(--soft2)"/></svg><div class="tip" hidden></div>`;
    tips(c,x=>{const i=Math.max(0,Math.min(7,Math.floor(x/bw)));return[i*bw+bw/2,`Tydzień od ${dfmt(wk[i].a)}: ${nf(wk[i].kg,0)} kg`]});
  }else{
    const s={};for(const w of works())for(const i of w.it)s[i.x]=(s[i.x]||0)+(done(i)?1:0);const r=Object.keys(s).sort((a,b)=>s[b]-s[a]);
    el.innerHTML=r.length?`<h2>Rekordy</h2><p class="mut">Najlepsza seria i szacowany 1RM</p>${r.map(id=>{const e=X[id]||{pl:id,k:'w'},b=best(id);return b.n?`<button class="rec" data-a="info" data-v="${esc(id)}"><span><h3>${esc(e.pl)}</h3><p class="mut">${setTxt(e,b)}, ${dfmt(b.at)}</p><p class="mut">${s[id]>=NEED?'Wykresy progresu gotowe':`Wykresy za ${NEED-s[id]} ${pl(NEED-s[id],'trening','treningi','treningów')}`}</p></span><b>${e.k==='t'?nf(b.rm)+' s':e.k==='c'?nf(b.rm)+' min':nf(b.rm)+' kg'}</b></button>`:''}).join('')}`:'<h2>Rekordy</h2><p style="margin-top:8px">Po pierwszych seriach zobaczysz tu najlepsze wyniki w każdym ćwiczeniu.</p>';
  }
}
const dloc=t=>{const d=new Date(t);return new Date(t-d.getTimezoneOffset()*6e4).toISOString().slice(0,16)};
function wk(id){const w=D[id];if(!w)return;const t=tot(w);
  open(`<h2>${esc(w.n||auto(w))}</h2><p class="mut">${dfmt(w.s,{weekday:'long',day:'numeric',month:'long',year:'numeric'})}</p>`,`<div class="stats"><div><b>${dur((w.e||now())-w.s)}</b><span class="mut">czas</span></div><div><b>${nf(t.kg,0)}</b><span class="mut">kg łącznie</span></div><div><b>${t.n}</b><span class="mut">${pl(t.n,'seria','serie','serii')}</span></div></div><div class="bigm">${mini(lvW(w))}</div>${w.note?`<p>${esc(w.note)}</p>`:''}
  ${w.it.map(i=>{const e=exOf(i);return`<h3 style="margin-top:14px">${esc(e.pl)}</h3>${i.sets.map((s,k)=>`<button class="set" data-a="hed" data-w="${esc(id)}" data-x="${esc(i.x)}" data-v="${k}"><span>${k+1}</span><b>${setTxt(e,s)}</b><span>${s.pr?'<span class="pr">Rekord</span>':s.y==='w'?'rozgrzewka':s.y==='d'?'drop set':''}</span><span aria-hidden="true">›</span></button>`).join('')}`}).join('')}
  <div class="frm" style="margin-top:16px"><label>Nazwa<input id="wkN" value="${esc(w.n)}"></label><label>Początek<input id="wkD" type="datetime-local" value="${dloc(w.s)}"></label></div><button class="btn w" data-a="wksave" data-v="${esc(id)}" style="margin-top:10px">Zapisz nazwę i datę</button>
  <div class="row" style="margin-top:10px"><button class="btn go grow" data-a="again" data-v="${esc(id)}">Powtórz trening</button><button class="btn grow" data-a="toplan" data-v="${esc(id)}">Zrób z tego plan</button></div><button class="btn bad w" data-a="wkdel" data-v="${esc(id)}" style="margin-top:10px">Usuń trening</button>`)}

function bwSheet(){const l=bwLog();open('<h2>Historia wagi ciała</h2>',l.length?`<p class="mut">Każdy ciężar dzielę przez Twoją wagę z dnia treningu.</p>${l.map((x,i)=>`<div class="row" style="min-height:52px;border-bottom:1px solid var(--soft2)"><span class="grow">${x[0]?dfmt(x[0],{day:'numeric',month:'long',year:'numeric'}):'Wcześniej'}</span><b class="n" style="font-size:24px">${nf(x[1])} kg</b><button class="x" data-a="bwdel" data-v="${i}" aria-label="Usuń pomiar">✕</button></div>`).reverse().join('')}`:'<p>Nie ma jeszcze pomiarów. Wpisz wagę w ustawieniach albo przy kończeniu treningu.</p>')}

/* ---------- punkty i motywy ---------- */
const PT=100,okTr=w=>{let n=0,c=0;for(const i of w.it){const e=exOf(i);for(const s of i.sets)if(s.y!=='w'){if(e.k==='c')c+=+s.r||0;else n++}}return{n,c,ok:n>=5||c>=20}};
// najwyżej jeden punktowany trening dziennie; punkty zawsze wynikają z historii
const ptDays=()=>new Set(works().filter(w=>w.e&&w.s<=now()&&okTr(w).ok).map(w=>day(w.s)));
const TH=id=>THEMES.LIST.find(t=>t.id===id)||THEMES.LIST[0],owned=id=>id==='stal'||(cfg().th||[]).includes(id);
const themeOf=id=>{const t=TH(id),m=cfg().mix;return t.id==='miks'&&m?{...t,h:m.h,a:m.a,p:m.p,r:m.r}:t};
function points(){const d=ptDays(),all=d.size*PT,free=all-(cfg().th||[]).reduce((a,id)=>a+TH(id).c,0);
  const wk=new Set(works().filter(w=>w.e&&d.has(day(w.s))).map(w=>{const x=new Date(w.s);x.setHours(0,0,0,0);x.setDate(x.getDate()-(x.getDay()+6)%7);return day(x)})),x=new Date();x.setHours(0,0,0,0);x.setDate(x.getDate()-(x.getDay()+6)%7);
  if(!wk.has(day(x)))x.setDate(x.getDate()-7);let run=0;while(wk.has(day(x))){run++;x.setDate(x.getDate()-7)}
  return{n:d.size,all,free:Math.max(0,free),run}}
let lookK='';
function look(){
  const t=themeOf(owned(cfg().theme)?cfg().theme:'stal'),k=JSON.stringify([t.id,t.h,t.a,t.p,t.r]);initMap();if(k===lookK)return;lookK=k;
  const v=THEMES.vars(t);for(const p in v)document.documentElement.style.setProperty(p,v[p]);
  ST=THEMES.RAMP[t.r][1];$('.scale i').style.background=rampCss(ST);$('meta[name=theme-color]')?.setAttribute('content',t.h);
}
function prize(){const p=points(),nx=THEMES.LIST.filter(t=>!owned(t.id)).sort((a,b)=>a.c-b.c)[0],s=nx?p.free>=nx.c?`Możesz odblokować motyw „${nx.n}”`:`Do motywu „${nx.n}” brakuje ${nf(nx.c-p.free,0)}`:'Wszystkie motywy odblokowane';
  const h=`<b>${nf(p.free,0)}</b><span><span class="mut">punktów${p.run>1?`, passa ${p.run} ${pl(p.run,'tydzień','tygodnie','tygodni')}`:''}</span><br>${esc(s)}${nx?`<i style="--w:${Math.min(100,p.free/nx.c*100)}%"></i>`:''}</span><span aria-hidden="true">›</span>`;
  $('#prT').innerHTML=h;$('#prP').innerHTML=h;$('#seTh').textContent=TH(cfg().theme).n}
const DEMO={chest:1,chestU:.85,fdelt:.6,sdelt:.35,bi:.5,tri:.35,traps:.35,abs:.45,obl:.2,serr:.3,fore:.25,neck:.12};
const thCss=t=>esc(Object.entries(THEMES.vars(t)).map(([k,v])=>`${k}:${v}`).join(';'));
const thPic=t=>{const R=THEMES.RAMP[t.r][1],f=BD===BODY.f,[,,w,h]=BD.front.vb;return`<svg viewBox="${f?'74 60 500 500':'60 40 520 520'}" style="${Object.keys(DEMO).map(m=>`--m-${m}:${heat(DEMO[m],R)}`).join(';')}" aria-hidden="true"><use href="#bf" width="${w}" height="${h}"/></svg><u></u>`};
function themes(){
  const p=points(),c=cfg().theme;
  open('<h2>Motywy</h2>',`<p><b class="n" style="font-size:30px">${nf(p.free,0)}</b> ${pl(p.free,'punkt','punkty','punktów')} do wydania. Każdy trening to ${PT}.</p><p class="mut">Liczy się trening z co najmniej 5 seriami roboczymi albo 20 minutami cardio, najwyżej jeden dziennie.${p.run?` Passa: ${p.run} ${pl(p.run,'tydzień','tygodnie','tygodni')} z rzędu.`:''}</p><div class="ths">${THEMES.LIST.map(t0=>{const t=themeOf(t0.id),o=owned(t.id),on=c===t.id;return`<div class="th" id="th-${t.id}"><div class="tc" style="${thCss(t)}">${thPic(t)}</div><h3>${esc(t.n)}</h3>${on?`<button class="btn w on" ${t.id==='miks'?'data-a="mixer"':'disabled'}>${t.id==='miks'?'Zmień kolory':'W użyciu'}</button>`:o?`<button class="btn w" data-a="thuse" data-v="${t.id}">Użyj</button>`:p.free>=t.c?`<button class="btn go w" data-a="thbuy" data-v="${t.id}">Odblokuj za ${nf(t.c,0)}</button>`:`<button class="btn w" disabled>${nf(t.c,0)} pkt</button>`}</div>`}).join('')}</div>`)}
function thSet(id,o={}){setCfg({theme:id,...o});render();if($('#sh').open){const y=$('#sh').scrollTop;themes();$('#sh').scrollTop=y}}
function mixer(){const t=themeOf('miks');open('<h2>Własny miks</h2>',`<div class="tc" id="mxP" style="height:180px;${thCss(t)}">${thPic(t)}</div><div class="frm" style="margin-top:14px"><label>Kolor tła<input type="color" id="mxH" value="${esc(t.h)}"></label><label>Kolor przycisków<input type="color" id="mxA" value="${esc(t.a)}"></label></div><p class="lab">Wzór</p><div class="chips" style="flex-wrap:wrap">${Object.entries(THEMES.PAT).map(([k,v])=>`<button class="chip" data-a="mxp" data-v="${k}" aria-pressed="${t.p===k}">${v[0]}</button>`).join('')}</div><p class="lab">Kolory rozgrzanych mięśni</p><div class="chips" style="flex-wrap:wrap">${Object.entries(THEMES.RAMP).map(([k,v])=>`<button class="chip" style="border-radius:14px" data-a="mxr" data-v="${k}" aria-pressed="${t.r===k}">${v[0]}<i class="rmp" style="background:${rampCss(v[1])}"></i></button>`).join('')}</div><button class="btn go w" data-a="themes" style="margin-top:16px">Gotowe</button>`)}
function mixSet(o,keep){const t=themeOf('miks');setCfg({theme:'miks',mix:{h:t.h,a:t.a,p:t.p,r:t.r,...o}});render();const q=themeOf('miks'),y=$('#sh').scrollTop;if(keep){const c=$('#mxP');for(const [k,v] of Object.entries(THEMES.vars(q)))c.style.setProperty(k,v)}else{mixer();$('#sh').scrollTop=y}}

/* ---------- plany i narzędzia ---------- */
const plans=()=>[...Object.values(D).filter(d=>d.T==='p'),...PL0.map(p=>({...p,b:1,it:p.it.map(([x,s,r])=>({x,s,r}))}))];
const planList=()=>plans().map(p=>`<button class="plan" data-a="plan" data-v="${esc(p.id)}"><h3>${esc(p.n)}</h3><p class="mut">${p.it.map(i=>esc(X[i.x]?.pl||'')).filter(Boolean).join(', ')}</p></button>`).join('');
function plan(id){const p=plans().find(p=>p.id===id);if(!p)return;open(`<h2>${esc(p.n)}</h2>`,`${p.it.map(i=>`<div class="row" style="justify-content:space-between;min-height:44px;border-bottom:1px solid var(--soft2)"><span>${esc(X[i.x]?.pl||i.x)}</span><b class="n" style="font-size:22px;white-space:nowrap">${+i.s} × ${+i.r}</b></div>`).join('')}<button class="btn go w" data-a="pstart" data-v="${esc(id)}" style="margin-top:14px;min-height:56px">Zacznij trening</button><div class="row" style="margin-top:10px"><button class="btn grow" data-a="pedit" data-v="${esc(id)}">${p.b?'Skopiuj i zmień':'Edytuj'}</button>${p.b?'':`<button class="btn bad grow" data-a="pdel" data-v="${esc(id)}">Usuń</button>`}</div>`)}
function pstart(it,n){if(act()?.it.some(i=>i.sets.length)){shutAll();return toast('Najpierw zakończ trwający trening')}if(act())del(ui.cur);begin(it.map(i=>({x:i.x,nm:X[i.x]?.pl||i.nm||'',sets:[],p:{s:i.s,r:i.r}})),n);shutAll();setEx(it[0].x);tab('tr')}
function planEd(){const p=ui.pd;saveUi();open('<h2>Plan treningu</h2>',`<label class="fl">Nazwa<input id="pdN" value="${esc(p.n)}" style="margin-top:4px;color:var(--ink)"></label>${p.it.map((i,k)=>`<div style="padding:10px 0;border-bottom:1px solid var(--soft2)"><h3>${esc(X[i.x]?.pl||i.x)}</h3><div class="row" style="margin-top:6px"><input data-pd="${k}" data-f="s" inputmode="numeric" value="${+i.s}" aria-label="Serie" style="width:64px"><span class="mut">×</span><input data-pd="${k}" data-f="r" inputmode="numeric" value="${+i.r}" aria-label="Powtórzenia" style="width:64px"><span class="grow"></span><button class="x" data-a="pdup" data-v="${k}" aria-label="Wyżej">↑</button><button class="x" data-a="pdrm" data-v="${k}" aria-label="Usuń z planu">✕</button></div></div>`).join('')}<div class="row" style="margin-top:14px"><button class="btn grow" data-a="pdadd">Dodaj ćwiczenie</button><button class="btn go grow" data-a="pdsave">Zapisz plan</button></div>`)}
const barSvg=(o,b)=>{let x=150;const hs={25:104,20:104,15:92,10:78,5:56,2.5:46,1.25:38,.5:30};const dr=o.map(p=>{const w=p>=15?17:p>=5?13:10,s=`<rect x="${x}" y="${60-hs[p]/2}" width="${w}" height="${hs[p]}" rx="3" fill="${PC[p][0]}" stroke="#0006"/>`;x+=w+2;return s}).join('');return`<svg class="bb" viewBox="0 0 360 120" preserveAspectRatio="xMinYMid meet" role="img" aria-label="Talerze na jednej stronie"><rect x="0" y="56" width="142" height="8" fill="#8b929c"/><rect x="140" y="44" width="8" height="32" rx="2" fill="#6b727c"/><rect x="148" y="52" width="${Math.max(120,x-138)}" height="16" rx="2" fill="#a9b0ba"/>${dr}</svg>`};
function calc(){
  const w=num($('#pcW').value),b=+$('#pcB').value,p=plates(w,b);
  $('#pcO').innerHTML=w<b?'<p style="margin-top:10px">To mniej niż sam gryf.</p>':`${barSvg(p.o,b)}<div class="pl">Na stronę ${p.o.map(disc).join('')||'nic, sam gryf'}</div>${p.rest>.01?`<p class="mut">Talerzami wyjdzie ${nf(w-p.rest,2)} kg, brakuje ${nf(p.rest,2)} kg.</p>`:''}`;
  const a=num($('#rmW').value),r=num($('#rmR').value),x=r<=0?0:r===1?a:a*(1+Math.min(r,15)/30),rd=v=>Math.round(v/2.5)*2.5;
  $('#rmO').innerHTML=x?`<p>Szacowany maks: <b class="n" style="font-size:32px">${nf(x)} kg</b></p><table><tr><th>Powtórzenia</th><th>% maksa</th><th>Ciężar</th></tr>${[1,2,3,5,8,10,12].map(k=>{const q=k===1?1:1/(1+k/30);return`<tr><td>${k}</td><td>${nf(q*100,0)}%</td><td>${nf(rd(x*q))} kg</td></tr>`}).join('')}</table><h3 style="margin-top:16px">Rozgrzewka do ${nf(a,2)} kg</h3><table>${[[0,10],[.4,8],[.6,5],[.75,3],[.88,1]].map(([q,k])=>[Math.max(20,rd(a*q)),k]).filter(([v],i)=>!i||v>20&&v<a).map(([v,k])=>`<tr><td>${nf(v)} kg</td><td>× ${k}</td></tr>`).join('')}</table>`:'';
}
function rTo(){$('#plansP').innerHTML=planList();const c=cfg(),f=document.activeElement;for(const [i,k] of [['seBw','bw'],['seRe','rest']])if(f!==$('#'+i))$('#'+i).value=c[k]?inp(c[k]):'';$('#seLv').value=c.lvl;$('#seSx').value=c.sex==='f'?'f':'m';$('#seSt').value=c.step;$('#seAu').checked=c.auto;$('#seSn').checked=c.snd;calc();showSync()}
async function out(name,data){
  if(SOLO){const f=new File([data],name,{type:name.endsWith('.csv')?'text/csv':'application/json'}),ok=()=>{if(name.endsWith('.json')){ui.bk=now();saveUi();showSync()}};
    try{if(navigator.canShare?.({files:[f]})){await navigator.share({files:[f]});return ok()}}catch(e){if(e.name==='AbortError')return}
    const a=document.createElement('a');a.href=URL.createObjectURL(f);a.download=name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),6e4);return ok()}
  try{const d=await window.claude?.use?.('downloads');if(d){await d.save({filename:name,data});return}}catch(e){if(/declin|cancel|abort/i.test(e?.code||e?.message||''))return}
  open('<h2>Skopiuj dane</h2>',`<p class="mut">Pobieranie pliku jest tu niedostępne, więc skopiuj treść i wklej ją do notatek.</p><textarea id="cp" rows="10" readonly style="margin:10px 0"></textarea><button class="btn go w" data-a="cp">Kopiuj</button>`);$('#cp').value=data}
const csv=()=>{const r=[['Data','Trening','Ćwiczenie','Exercise','Seria','kg','Powtórzenia','Sekundy','Minuty','Zapas','Rodzaj','1RM']],q=v=>`"${String(v??'').replace(/^([=+@-])/,"'$1").replace(/"/g,'""')}"`;for(const w of works().reverse())for(const i of w.it){const e=exOf(i);i.sets.forEach((s,k)=>r.push([dloc(s.at||w.s).replace('T',' '),q(w.n),q(e.pl),q(e.en),k+1,inp(s.w||0),e.k==='w'||e.k==='b'?s.r:'',e.k==='t'?s.r:'',e.k==='c'?s.r:'',s.f??'',{w:'rozgrzewka',d:'drop set'}[s.y]||'robocza',rm(e,s)?inp(rm(e,s)):'']))}return'\ufeff'+r.map(x=>x.join(';')).join('\r\n')};

/* ---------- stuknięcia ---------- */
const A={next,themes,mixer,sex:b=>{setCfg({sex:b.dataset.v});render()},thuse:b=>{thSet(b.dataset.v);if(b.dataset.v==='miks')mixer()},
thbuy:b=>{const t=TH(b.dataset.v),was=cfg().theme;if(owned(t.id)||points().free<t.c)return;thSet(t.id,{th:[...(cfg().th||[]),t.id]});toast(`Odblokowany motyw: ${t.n}`,()=>thSet(was,{th:(cfg().th||[]).filter(x=>x!==t.id)}));if(t.id==='miks')mixer()},
mxp:b=>mixSet({p:b.dataset.v}),mxr:b=>mixSet({r:b.dataset.v}),
tab:b=>{picking=null;tab(b.dataset.v)},zoom:()=>{ui.bm=!ui.bm;saveUi();paint()},mode:b=>{ui.mode=b.dataset.v;saveUi();paint()},pick:()=>pick('log'),info:b=>info(b.dataset.v||ui.ex,!b.dataset.v||b.className==='rec'),pr:b=>{ui.pr=b.dataset.v;saveUi();rPg()},use:b=>use(b.dataset.v),mus:b=>mus(b.dataset.v),
musf:b=>{shutAll();ui.mus=b.dataset.v;ui.grp='all';ui.so='p';pick('log')},musx:()=>{ui.mus='';rEx()},grp:b=>{ui.grp=b.dataset.v;ui.mus='';lim=50;const x=$('#grp').scrollLeft;rEx();$('#grp').scrollLeft=x;saveUi()},more:()=>{lim+=100;list()},
st:b=>{const e=X[ui.ex],W=b.dataset.f==='W',i=$(W?'#inW':'#inR'),d=W?(e.eq==='kb'?4:e.eq==='db'?2:+cfg().step):e.k==='t'?5:1;i.value=inp(Math.max(0,num(i.value)+d*b.dataset.d));live()},
rir:b=>{ui.rir=+b.dataset.v;if(ui.ty==='w')ui.ty='';live()},warm:()=>{ui.ty=ui.ty==='w'?'':'w';live()},drop:()=>{ui.ty=ui.ty==='d'?'':'d';live()},
save,edit:b=>editSet(act().id,ui.ex,+b.dataset.v),hed:b=>editSet(b.dataset.w,b.dataset.x,+b.dataset.v),
esave:b=>{const w=D[b.dataset.w],s=w.it.find(i=>i.x===b.dataset.x).sets[b.dataset.v];if($('#edW'))s.w=num($('#edW').value);s.r=num($('#edR').value);s.f=+$('#edF').value;const y=$('#edY').value;if(y)s.y=y;else delete s.y;delete s.pr;put(w.id,w);back(w)},
edel:b=>{const w=D[b.dataset.w],i=w.it.find(i=>i.x===b.dataset.x),k=+b.dataset.v,s=i.sets.splice(k,1)[0];put(w.id,w);back(w);toast('Seria usunięta',()=>{const w2=D[w.id],j=w2?.it.find(q=>q.x===i.x);if(j){j.sets.splice(k,0,s);put(w2.id,w2);render()}})},
rmit:()=>{const w=act();w.it=w.it.filter(i=>i.x!==ui.ex);put(w.id,w);ui.ex=w.it[0]?.x||null;if(ui.ex)setEx(ui.ex);tr()},
finish,fin,drop0:()=>{del(ui.cur);ui.cur=null;ui.ex=null;ui.tm=null;shutAll();tab('tr')},close:shut,undo:()=>{undo?.();undo=null;$('#toast').hidden=true},
bwsave:()=>{const v=num($('#bwIn').value);if(v<25||v>300)return toast('Podaj wagę w kilogramach');setBw(v);render()},
tbig:bigTimer,tadd:b=>{if(!ui.tm)return rest(cfg().rest);const t=ui.tm;t.end=Math.max(now(),t.end)+b.dataset.v*1e3;t.dur=Math.max(t.dur,(t.end-now())/1e3);t.rung=0;lastS=null;saveUi();tick()},tstop:()=>{ui.tm=null;saveUi();awake(0);tick();if(big)$('#sh').close()},tset:b=>{const s=+b.dataset.v;if(ui.ex)setCfg({rr:{...cfg().rr,[ui.ex]:s}});rest(s)},
stopw:()=>{audio();if(ui.sw){$('#inR').value=Math.round((now()-ui.sw)/1e3);ui.sw=0;$('#stopw').textContent='Włącz stoper';live()}else{ui.sw=now();saveUi();tick()}},
fav:b=>{const f=cfg().fav,i=b.dataset.v;setCfg({fav:f.includes(i)?f.filter(x=>x!==i):[...f,i]});b.textContent=f.includes(i)?'Do ulubionych':'Usuń z ulubionych'},
custom,cum:b=>{const m=b.dataset.v;cf.m[m]=cf.m[m]===10?5:cf.m[m]===5?0:10;cuM()},cusave:cuSave,xdel:b=>{const i=b.dataset.v,d=D[i];del(i);mix();shutAll();render();toast('Ćwiczenie usunięte z bazy',()=>{put(i,d);mix();render()})},
bwl:()=>bwSheet(),bwdel:b=>{const l=copy(bwLog()),x=l.splice(+b.dataset.v,1);if(!l.length)return toast('Zostaw przynajmniej jeden pomiar');setCfg({bw:l.at(-1)[1],bwl:l});bwSheet();render();toast('Pomiar usunięty',()=>{const n=[...copy(bwLog()),...x].sort((a,b)=>a[0]-b[0]);setCfg({bw:n.at(-1)[1],bwl:n});if($('#sh').open)bwSheet();render()})},
hs:b=>{ui.hs=b.dataset.v;saveUi();rHi()},mon:b=>{mon=Math.min(0,mon+ +b.dataset.v);rHi()},hmore:()=>{hl+=30;rHi()},wk:b=>wk(b.dataset.v),
wksave:b=>{const w=D[b.dataset.v],t=+new Date($('#wkD').value);w.n=$('#wkN').value.trim();if(t){const d=t-w.s;if(Math.abs(d)>=6e4){w.s+=d;if(w.e)w.e+=d;for(const i of w.it)for(const s of i.sets)if(s.at)s.at+=d}}put(w.id,w);shutAll();render();toast('Zapisane')},
wkdel:b=>{const i=b.dataset.v,d=D[i];del(i);shutAll();render();toast('Trening usunięty',()=>{put(i,d);render()})},again:b=>{const w=D[b.dataset.v];pstart(w.it.map(i=>({x:i.x,nm:i.nm,s:i.sets.filter(s=>s.y!=='w').length||1,r:+i.sets.at(-1)?.r||8})),w.n)},
toplan:b=>{const w=D[b.dataset.v];ui.pd={n:w.n||auto(w),it:w.it.map(i=>({x:i.x,s:i.sets.filter(s=>s.y!=='w').length||1,r:+i.sets.at(-1)?.r||8}))};shutAll();tab('to');planEd()},
plan:b=>plan(b.dataset.v),pstart:b=>{const p=plans().find(p=>p.id===b.dataset.v);pstart(p.it,p.n)},pnew:()=>{ui.pd={n:'Mój plan',it:[]};planEd()},pedit:b=>{const p=plans().find(p=>p.id===b.dataset.v);ui.pd=copy({id:p.b?undefined:p.id,n:p.n,it:p.it});planEd()},
pdel:b=>{const i=b.dataset.v,d=D[i];del(i);shutAll();render();toast('Plan usunięty',()=>{put(i,d);render()})},pdadd:()=>{ui.pd.n=$('#pdN').value;shutAll();pick('plan')},pdrm:b=>{ui.pd.n=$('#pdN').value;ui.pd.it.splice(b.dataset.v,1);planEd()},pdup:b=>{const k=+b.dataset.v,a=ui.pd.it;ui.pd.n=$('#pdN').value;if(k){[a[k-1],a[k]]=[a[k],a[k-1]];planEd()}},
pdsave:()=>{const p=ui.pd;p.n=$('#pdN').value.trim()||'Mój plan';if(!p.it.length)return toast('Dodaj przynajmniej jedno ćwiczenie');const id=p.id||uid('p_');put(id,{T:'p',id,n:p.n,it:p.it});ui.pd=null;saveUi();shutAll();render();toast('Plan zapisany')},
csv:()=>out('musclepedia-treningi.csv',csv()),json:()=>out('musclepedia-kopia.json',JSON.stringify({app:'mapa-miesni',v:1,D})),imp:()=>$('#file').click(),cp:()=>navigator.clipboard.writeText($('#cp').value).then(()=>toast('Skopiowane'),()=>{$('#cp').select();toast('Zaznaczone, skopiuj ręcznie')})
};
function back(w){if($('#sh2').open){$('#sh2').close();const y=$('#sh').scrollTop;wk(w.id);$('#sh').scrollTop=y}else $('#sh').close();render()}
document.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(b)A[b.dataset.a]?.(b)});
document.addEventListener('focusin',e=>{if(e.target.matches?.('input[inputmode]'))setTimeout(()=>e.target.select?.(),0)});
$('#inW').oninput=$('#inR').oninput=live;
$('#inW').onkeydown=e=>{if(e.key==='Enter')$('#inR').focus()};$('#inR').onkeydown=e=>{if(e.key==='Enter'){e.target.blur();save()}};
$('#q').oninput=()=>{lim=50;list();scrollTo(0,0)};
$('#eq').innerHTML='<option value="">Każdy sprzęt</option>'+Object.entries(EQ).map(([k,v])=>`<option value="${k}">${v}</option>`).join('');
$('#eq').onchange=e=>{ui.eq=e.target.value;lim=50;saveUi();list()};$('#so').onchange=e=>{ui.so=e.target.value;lim=50;saveUi();list()};
$('#note').onchange=e=>{const w=act()||(e.target.value?begin():null);if(w){w.note=e.target.value;put(w.id,w)}};
for(const i of ['pcW','pcB','rmW','rmR'])$('#'+i).addEventListener('input',calc);
$('#seBw').onchange=e=>{const v=num(e.target.value);if(v>=25&&v<=300)setBw(v);else toast('Podaj wagę w kilogramach');render()};
$('#seRe').onchange=e=>{const v=Math.round(num(e.target.value));if(v>=5&&v<=1800)setCfg({rest:v});render()};
$('#seSx').onchange=e=>{setCfg({sex:e.target.value});render()};
document.addEventListener('input',e=>{if(e.target.id==='mxH')mixSet({h:e.target.value},1);if(e.target.id==='mxA')mixSet({a:e.target.value},1)});
$('#seLv').onchange=e=>{setCfg({lvl:+e.target.value});paint()};$('#seSt').onchange=e=>setCfg({step:+e.target.value});$('#seAu').onchange=e=>setCfg({auto:e.target.checked});$('#seSn').onchange=e=>{audio();setCfg({snd:e.target.checked});beep(880,0)};
document.addEventListener('input',e=>{const k=e.target.dataset?.pd;if(k!=null)ui.pd.it[k][e.target.dataset.f]=Math.max(1,Math.round(num(e.target.value)))});
$('#file').onchange=async e=>{const f=e.target.files[0];e.target.value='';if(!f)return;try{const j=JSON.parse(await f.text());if(j.app!=='mapa-miesni'||typeof j.D!=='object')throw 0;let n=0;for(const [id,d] of Object.entries(j.D)){if(!/^(set|[wpx]_[a-z0-9]+)$/.test(id)||!d||!'spwx'.includes(d.T)||(d.T==='w'||d.T==='p')&&!Array.isArray(d.it))continue;put(id,d,d.T==='s'?Object.keys(d):[]);n++}mix();render();toast(`Wczytane wpisy: ${n}`)}catch{toast('To nie wygląda na kopię z tej aplikacji')}};
document.addEventListener('visibilitychange',()=>{if(!document.hidden){lastS=null;tick();render();if(ui.tm)awake(1)}});
addEventListener('online',()=>flush());
addEventListener('resize',()=>{paint();if(ui.tab==='hi'&&ui.hs==='m')rHi()});
addEventListener('claude:export',e=>e.detail.setRows('#exl',LX.map(x=>({Nazwa:x.pl,Name:x.en,Sprzęt:EQ[x.eq],Mięśnie:mtxt(x)}))));

/* ---------- wersja samodzielna ---------- */
function solo(){
  navigator.storage?.persist?.().catch(()=>{});
  if(matchMedia('(display-mode: standalone)').matches||navigator.standalone)return;
  if(/iPhone|iPad|iPod/.test(navigator.userAgent))open('<h2>Dodaj aplikację do telefonu</h2>','<p>Zrób to, zanim zapiszesz pierwszy trening. Safari po pewnym czasie usuwa dane zwykłych stron, a aplikacja z ekranu początkowego trzyma je osobno.</p><ol style="padding-left:22px;line-height:1.6"><li>Stuknij <b>Udostępnij</b> (kwadrat ze strzałką). W nowszym iOS jest pod przyciskiem <b>•••</b>.</li><li>Wybierz <b>Do ekranu początkowego</b>.</li><li>Zostaw włączone <b>Otwórz jako aplikację internetową</b>, jeśli widzisz taki przełącznik, i stuknij <b>Dodaj</b>.</li><li>Zamknij Safari i otwieraj aplikację z ikony.</li></ol><button class="btn w" data-a="close">Na razie tylko oglądam</button>');
}

/* ---------- start ---------- */
async function start(hot){
  const s=ls('mm1');if(s?.D){D=s.D;dirty=s.dirty||{}}else if(hot?.D){D=copy(hot.D);dirty=copy(hot.dirty||{})}
  Object.assign(ui,ls('mm1ui')||hot?.ui||{});
  for(const w of works())if(!w.e){const l=Math.max(w.s,...w.it.flatMap(i=>i.sets.map(s=>s.at||0)));if(l<now()-6*H){if(w.it.some(i=>i.sets.length)){w.e=l;w.it=w.it.filter(i=>i.sets.length);put(w.id,w)}else del(w.id);if(ui.cur===w.id){ui.cur=null;ui.ex=null}}}
  look();tab(ui.tab);if(SOLO)solo();setInterval(tick,250);tick();connect();
  const get=async()=>{for(const e of await (await fetch('exercises.json')).json())X[e.id]=e;mix();if(ui.ex)setEx(ui.ex,1);render()};
  try{await get()}catch{try{await new Promise(r=>setTimeout(r,1500));await get()}catch{$('#exc').textContent='Baza ćwiczeń się nie wczytała. Sprawdź internet i otwórz aplikację ponownie.'}}
}
const h=window.claude?.hot;h?.snapshot?.(()=>({D:copy(D),dirty:copy(dirty),ui:copy(ui)}));
if(h?.ready)h.ready(d=>start(d||{}));else start(h?.data??{});
}
