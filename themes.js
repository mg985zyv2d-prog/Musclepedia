// Motywy: kolory, wzory i skale rozgrzania mapy. Koszt w punktach, jeden trening to 100.
const THEMES=(()=>{
const hx=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));
const mix=(a,b,t)=>{a=hx(a);b=hx(b);return'#'+a.map((v,i)=>Math.round(v+(b[i]-v)*t).toString(16).padStart(2,'0')).join('')};
const lum=h=>{const[r,g,b]=hx(h).map(v=>(v/=255)<=.03928?v/12.92:((v+.055)/1.055)**2.4);return .2126*r+.7152*g+.0722*b};
const con=(a,b)=>{const x=lum(a),y=lum(b);return(Math.max(x,y)+.05)/(Math.min(x,y)+.05)};
const fit=(h,bg,k)=>{const to=lum(bg)>.4?'#000000':'#ffffff';let c=h;for(let i=0;i<20&&con(c,bg)<k;i++)c=mix(c,to,.1);return c};
const LD=(a,b)=>`light-dark(${a},${b})`;
const svg=(w,h,s)=>`url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' width='${w}' height='${h}' viewBox='0 0 ${w} ${h}'>${s}</svg>`)}")`;
const rnd=s=>()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const wrap=(n,f)=>[-n,0,n].flatMap(x=>[-n,0,n].map(y=>`<g transform='translate(${x} ${y})'>${f}</g>`)).join('');
const blob=(r,x,y,s)=>{const n=9,p=Array.from({length:n},(_,i)=>{const a=i/n*6.283,q=s*(.55+r()*.75);return[x+Math.cos(a)*q*1.5,y+Math.sin(a)*q*.8]}),m=(a,b)=>[(a[0]+b[0])/2,(a[1]+b[1])/2],f=v=>v.map(n=>n.toFixed(1)).join(' ');let d='M'+f(m(p[n-1],p[0]));p.forEach((q,i)=>d+=`Q${f(q)} ${f(m(q,p[(i+1)%n]))}`);return d+'Z'};

/* ---------- wzory: h kolor tła, k krycie jasnych lub ciemnych linii ---------- */
const PAT={
brak:['Bez wzoru',()=>'none'],
kropki:['Kropki',(h,c)=>svg(26,26,`<g fill='${c}' fill-opacity='.17'><circle cx='6.5' cy='6.5' r='3.2'/><circle cx='19.5' cy='19.5' r='3.2'/></g>`)],
fleki:['Fleki',(h,c)=>{const r=rnd(7),q=['#e5453b','#3d86f0','#ffd21f','#f2f2ee','#f2f2ee'];return svg(180,180,wrap(180,Array.from({length:70},(_,i)=>{const x=r()*180,y=r()*180,s=1.3+r()*2.4,p=()=>`${(x+(r()-.5)*2*s).toFixed(1)} ${(y+(r()-.5)*2*s).toFixed(1)}`;return`<path d='M${x-s} ${y}L${p()}L${x+s} ${y+s*.4}L${p()}Z' fill='${q[i%5]}' fill-opacity='.62'/>`}).join('')))}],
blacha:['Blacha',(h,c)=>svg(44,44,`<g stroke='${c}' stroke-opacity='.2' stroke-width='5' stroke-linecap='round'><path d='M6 16L16 6M28 6L38 16M6 28L16 38M28 38L38 28'/></g><g stroke='#000' stroke-opacity='.22' stroke-width='1.6' stroke-linecap='round'><path d='M8 19L19 8M30 5L40 15M8 27L18 37M31 41L41 31'/></g>`)],
moro:['Moro',h=>{const r=rnd(21),L=lum(h)>.4;return svg(280,280,[mix(h,'#000000',.24),mix(h,L?'#000000':'#ffffff',.13),mix(h,'#000000',.44)].map((c,j)=>`<g fill='${c}'>${wrap(280,Array.from({length:7-j},()=>`<path d='${blob(r,r()*280,r()*280,34-j*5)}'/>`).join(''))}</g>`).join(''))}],
plastry:['Plastry',(h,c)=>svg(56,100,`<path d='M28 66L0 50V16L28 0L56 16V50L28 66V100' fill='none' stroke='${c}' stroke-opacity='.18' stroke-width='2'/>`)],
poziomice:['Poziomice',(h,c)=>svg(240,176,`<g fill='none' stroke='${c}' stroke-opacity='.2' stroke-width='1.6'>${Array.from({length:10},(_,q)=>{const k=q-1,f=k/8*6.283;return`<path d='M${Array.from({length:41},(_,i)=>{const x=i*6,a=x/240*6.283;return`${x} ${(k*22+11+11*Math.sin(a+f)+7*Math.sin(2*a+2*f+1)).toFixed(1)}`}).join('L')}'/>`}).join('')}</g>`)],
karbon:['Karbon',(h,c)=>svg(14,14,`<g fill='${c}'><path d='M0 0h7v7H0zM7 7h7v7H7z' fill-opacity='.08'/><path d='M0 0h7v2H0zM7 7h7v2H7z' fill-opacity='.1'/></g><path d='M7 0h7v7H7zM0 7h7v7H0z' fill='#000' fill-opacity='.3'/>`)],
siatka:['Siatka',(h,c)=>svg(34,34,`<path d='M34 0H0V34' fill='none' stroke='${lum(h)<.03?'#ff4fd8':c}' stroke-opacity='.26' stroke-width='1.6'/>`)],
sztangi:['Sztangi',(h,c)=>svg(120,96,`<defs><g id='b'><path d='M-22 0H22' stroke-width='3'/><path d='M-15 -9V9M15 -9V9' stroke-width='5'/><path d='M-9 -13V13M9 -13V13' stroke-width='6'/></g></defs><g stroke='${c}' stroke-opacity='.17' stroke-linecap='round'><use href='#b' transform='translate(30 24) rotate(-24)'/><use href='#b' transform='translate(90 72) rotate(-24)'/></g>`)],
talerze:['Talerze',(h,c)=>svg(68,68,`<g fill='none' stroke='${c}' stroke-opacity='.2' stroke-width='1.8'>${[[34,34],[0,0],[68,0],[0,68],[68,68]].map(([x,y])=>[22,16,10,3].map(r=>`<circle cx='${x}' cy='${y}' r='${r}'/>`).join('')).join('')}</g>`)],
zygzak:['Zygzak',(h,c)=>svg(44,26,`<path d='M-2 21L11 8L33 30M11 8M22 19L33 8L46 21' fill='none'/><path d='M0 20L11 9L22 20L33 9L44 20' fill='none' stroke='${c}' stroke-opacity='.18' stroke-width='4' stroke-linejoin='round'/>`)],
pasy:['Pasy retro',()=>'repeating-linear-gradient(-55deg,transparent 0 130px,#f2b13440 130px 152px,#12858755 152px 174px,#f6dca62e 174px 196px)'],
linie:['Linie',(h,c)=>`repeating-linear-gradient(0deg,${c}1c 0 2px,transparent 2px 15px)`]};

/* ---------- skale rozgrzania: od wypoczętego do przetrenowanego ---------- */
const RAMP={
stal:['Rozgrzana stal','#2f4274 #6d2c43 #b3231f #ee4a1b #ff9a1f #ffdc5a #fff6d6'],
lawa:['Lawa','#423a37 #66261c #a81c10 #ef3a0e #ff8412 #ffcf33 #fff2c4'],
lod:['Lód','#23455a #2b6590 #2f8ccc #45b8ea #92e2f8 #d8f8ff #ffffff'],
cukier:['Cukier','#573663 #84336f #bb2c79 #ec4582 #ff8f9c #ffd2ba #fff5ec'],
zachod:['Zachód','#44387a #6a338f #a83290 #e5486f #ff8a4f #ffd05c #fff1c9'],
las:['Jesień','#33503f #5a6a2e #85862a #bda322 #eebd2f #ffe27a #fff8da'],
zloto:['Złoto','#463c2c #66501f #94701f #c99720 #f0c044 #ffe58a #fffbe6'],
neon:['Neon','#352a63 #552f9c #8f33e6 #e22fc4 #ff6f8f #d8ff3e #f6ffd0'],
kreda:['Kreda','#45494f #5d6168 #80858c #a9adb2 #d0d3d6 #f3f3f1 #ffffff']};
for(const k in RAMP)RAMP[k][1]=RAMP[k][1].split(' ').map((c,i)=>[[0,.12,.35,.6,.85,1,1.35][i],...hx(c)]);

/* ---------- motywy: h tło, d tło nocą, a akcent, p wzór, r skala, c koszt ---------- */
const LIST=[
{id:'stal',n:'Stal',c:0,h:'#1b57c2',d:'#17428f',a:'#ffd21f',p:'brak',r:'stal',o:{'--blue2':LD('#164aa8','#123672'),'--body':'#0b1730','--skin':'#1d2d54','--bar':LD('#1b57c2','#5b8df0'),'--link':LD('#1b57c2','#8db4ff'),'--soft':LD('#f0f0ee','#1c2127'),'--soft2':LD('#e3e3df','#2a3038')}},
{id:'guma',n:'Czarna guma',c:300,h:'#2a2d31',d:'#212428',a:'#ffd21f',p:'fleki',r:'lawa'},
{id:'magnezja',n:'Magnezja',c:300,h:'#dcd9d0',d:'#c4c1b8',a:'#cf241c',p:'zygzak',r:'lawa',b:'#6d6a62'},
{id:'blacha',n:'Blacha',c:400,h:'#56606b',d:'#3b434c',a:'#ff8a1f',p:'blacha',r:'stal'},
{id:'moro',n:'Moro',c:500,h:'#4a5a32',d:'#364325',a:'#ecd096',p:'moro',r:'lawa'},
{id:'guma2',n:'Guma balonowa',c:500,h:'#c9306e',d:'#8f2350',a:'#ffe45c',p:'kropki',r:'cukier'},
{id:'lodowiec',n:'Lodowiec',c:600,h:'#0b7285',d:'#0a5060',a:'#b9f3ff',p:'plastry',r:'lod'},
{id:'szlak',n:'Szlak',c:600,h:'#1f5b43',d:'#17432f',a:'#ffb52e',p:'poziomice',r:'las'},
{id:'klub',n:'Klub ciężarowca',c:700,h:'#a3181f',d:'#7c1217',a:'#ffd21f',p:'sztangi',r:'zloto'},
{id:'karbon',n:'Karbon',c:800,h:'#1c1d20',d:'#17181a',a:'#e5261f',p:'karbon',r:'lawa'},
{id:'zachod',n:'Zachód słońca',c:800,h:'#4b2480',d:'#371a60',a:'#ffd76a',p:'linie',r:'zachod',g:`linear-gradient(180deg,${LD('#4b2480','#371a60')},${LD('#a5346e','#7c2752')} 62%,${LD('#bf4a3c','#8f372d')})`,b:'#a5346e'},
{id:'retro',n:'Retro siłownia',c:800,h:'#8c3a1c',d:'#6b2b14',a:'#f6dca6',p:'pasy',r:'zloto'},
{id:'neon',n:'Neon',c:1000,h:'#160b33',d:'#160b33',a:'#d8ff3e',p:'siatka',r:'neon',b:'#8a2be0'},
{id:'miks',n:'Własny miks',c:1200,h:'#5b3fb8',a:'#7dffb2',p:'talerze',r:'zachod'},
{id:'zloto',n:'Złoty gryf',c:1500,h:'#1f1a10',d:'#1a160d',a:'#e9bf4f',p:'talerze',r:'zloto',b:'#8f6a1d'}];

function vars(t){
  const l=t.h,d=t.d||mix(l,'#000000',.25),b=t.b||l,B=PAT[t.p]||PAT.brak,lt=lum(l)>.36,c=lt?'#000000':t.id==='zloto'?'#e9bf4f':'#ffffff';
  return{'--blue':LD(l,d),'--blue2':LD(mix(l,'#000000',lt?.1:.24),mix(d,'#000000',lt?.12:.3)),'--hero':t.g||LD(l,d),
  '--ht':lt?'#17191c':'#ffffff','--yel':t.a,'--yt':lum(t.a)>.3?'#14171b':'#ffffff','--body':lt?'#1d2126':mix(l,'#04060a',.84),'--skin':lt?'#3a4047':mix(l,'#04060a',.62),
  '--bar':LD(fit(b,'#ffffff',4),fit(b,'#111418',4.6)),'--link':LD(fit(b,'#ffffff',5),fit(b,'#111418',6)),'--soft':LD(mix(b,'#ffffff',.925),mix(b,'#171b20',.9)),'--soft2':LD(mix(b,'#ffffff',.85),mix(b,'#252b32',.86)),
  '--pat':B[1](l,c),'--h0':`rgb(${RAMP[t.r][1][0].slice(1).join()})`,...t.o};
}
return{LIST,PAT,RAMP,vars,con,lum};
})();
