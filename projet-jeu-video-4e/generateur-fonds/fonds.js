// Décors de fond pour Scratch (scène 480 x 360), décrits sur une grille de 240 x 180 cases.
// Même écriture que ../generateur-personnages/formes.js ; un seul dessin sert au style lisse et au pixel art.
const FONDS=(()=>{
const L=240,H=180;
const rgb=c=>[1,3,5].map(i=>parseInt(c.substr(i,2),16));
const hex=a=>'#'+a.map(v=>Math.max(0,Math.min(255,Math.round(v))).toString(16).padStart(2,'0')).join('');
const mel=(a,b,k)=>hex(rgb(a).map((v,i)=>v*(1-k)+rgb(b)[i]*k));
const alea=n=>{let s=(n*7919+101)%2147483647;return (a=1,b=0)=>{s=(s*16807)%2147483647;return b+(a-b)*(s/2147483647)}};
const f1=v=>+v.toFixed(1);
const MOMENTS={jour:'Jour',soir:'Coucher de soleil',nuit:'Nuit'}, METEOS={aucune:'Rien',nuages:'Nuages',pluie:'Pluie',neige:'Neige',petales:'Pétales'};
const RENDUS={couleurs:'Couleurs',pastel:'Pastel',noirblanc:'Noir et blanc',console:'Vieille console'};
const CIELS={jour:['#4aa8e0','#cdeefb'],soir:['#4a3f86','#ffb267'],nuit:['#0b1236','#2f3f7d']};
// ambiance de lumière appliquée au décor
const lumiere=(c,m)=>m==='nuit'?mel(c,'#101a4a',.55):m==='soir'?mel(c,'#a8482f',.24):c;

/* ---- éléments de paysage : chaque fonction rend une liste de formes ---- */
const E=(c,x,y,a,b=a)=>`e! ${c} ${f1(x)} ${f1(y)} ${f1(a)} ${f1(b)};`, R=(c,x,y,w,h)=>`r! ${c} ${f1(x)} ${f1(y)} ${f1(w)} ${f1(h)} 0;`;
const P=(c,...p)=>`p! ${c} ${p.map(q=>f1(q[0])+','+f1(q[1])).join(' ')};`, T=(c,w,...p)=>`l! ${c} ${w} ${p.map(q=>f1(q[0])+','+f1(q[1])).join(' ')};`;
const relief=(c,y,a,r,n=2)=>{const f=[r(6),r(6),r(6)],p=[[-2,H+2]];for(let x=-2;x<=L+2;x+=3)p.push([x,y+a*(Math.sin(x/L*n*3+f[0])*.6+Math.sin(x/L*n*7+f[1])*.3+Math.sin(x/L*n*13+f[2])*.1)]);p.push([L+2,H+2]);return P(c,...p)};
const montagnes=(c,y,h,r,n=5,neige='')=>{let s=R(c,-2,y+1,L+4,30);for(let i=0;i<n;i++){const x=(i+.5)*L/n+r(12,-12),k=h*r(1.150,.7),w=L/n*r(1.300,.9);s+=P(c,[x-w,y+2],[x,y-k],[x+w,y+2],[x+w,y+30],[x-w,y+30])+P(mel(c,'#101a4a',.16),[x,y-k],[x+w,y+2],[x+w*.15,y+2],[x+w*.12,y-k*.45]);if(neige)s+=P(neige,[x,y-k],[x-w*.27,y-k*.73],[x-w*.1,y-k*.78],[x+w*.03,y-k*.68],[x+w*.14,y-k*.78],[x+w*.27,y-k*.73])}return s};
const nuage=(c,x,y,k)=>E(c,x,y,11*k,4.500*k)+E(c,x-7*k,y+1.500*k,7*k,3.500*k)+E(c,x+8*k,y+1.500*k,8*k,3.500*k)+E(c,x+2*k,y-3*k,6*k,4.500*k);
const rond=(c,x,y,k,t='#6b4a2f')=>R(t,x-1.700*k,y-14*k,3.400*k,14*k)+E(mel(c,'#101a4a',.18),x,y-20*k,11*k,9*k)+E(c,x-4*k,y-22*k,8*k,7*k)+E(c,x+5*k,y-24*k,7*k,6.500*k)+E(mel(c,'#ffffff',.16),x-3*k,y-26*k,5*k,4*k);
const sapin=(c,x,y,k)=>R('#6b4a2f',x-1.300*k,y-5*k,2.600*k,5*k)+[0,1,2].map(i=>P(i%2?mel(c,'#101a4a',.14):c,[x-(9-i*2.300)*k,y-(4+i*7)*k],[x,y-(17+i*6.500)*k],[x+(9-i*2.300)*k,y-(4+i*7)*k])).join('');
const palmier=(c,x,y,k)=>T('#8a6238',2.600*k,[x,y],[x+2*k,y-12*k],[x+6*k,y-26*k])+[[-15,3],[-13,-7],[-3,-12],[9,-10],[15,-2],[12,6]].map(([a,b],i)=>P(i%2?mel(c,'#101a4a',.18):c,[x+6*k,y-27*k],[x+(6+a*.55)*k,y+(-29+b*.75-2.500)*k],[x+(6+a)*k,y+(-26+b)*k],[x+(6+a*.5)*k,y+(-26+b*.35)*k])).join('')+E('#7a4a24',x+5*k,y-25*k,1.500*k)+E('#7a4a24',x+8*k,y-25*k,1.500*k);
const cerisier=(x,y,k)=>rond('#f2a3c0',x,y,k,'#5b3a30');
const mort=(c,x,y,k)=>T(c,2.600*k,[x,y],[x-1*k,y-14*k],[x+1*k,y-26*k])+T(c,1.300*k,[x-1*k,y-13*k],[x-9*k,y-22*k],[x-11*k,y-29*k])+T(c,1.300*k,[x,y-18*k],[x+9*k,y-25*k],[x+10*k,y-33*k])+T(c,.9*k,[x-8*k,y-21*k],[x-14*k,y-22*k])+T(c,.9*k,[x+6*k,y-23*k],[x+13*k,y-24*k])+T(c,1*k,[x+1*k,y-25*k],[x-4*k,y-34*k]);
const buisson=(c,x,y,k)=>E(mel(c,'#101a4a',.14),x,y-2*k,8*k,5*k)+E(c,x-4*k,y-3*k,5*k,4.500*k)+E(c,x+4*k,y-4*k,5*k,4.500*k);
const herbes=(c,y,n,r)=>{let s='';for(let i=0;i<n;i++){const x=r(L),b=y+r(H-y-4);s+=P(c,[x-2.500,b],[x-2,b-4],[x-.7,b],[x,b-5.500],[x+.9,b],[x+2.300,b-4],[x+2.700,b])}return s};
const cailloux=(c,y,n,r)=>{let s='';for(let i=0;i<n;i++){const x=r(L),b=y+r(H-y-3),k=r(1.800,.7);s+=E(mel(c,'#101a4a',.2),x,b+.5*k,3*k,1.700*k)+E(c,x-.4*k,b-.1*k,2.300*k,1.200*k)}return s};
const barriere=(c,y,a,b)=>{let s=R(c,a,y-9,b-a,1.800)+R(c,a,y-5,b-a,1.800);for(let x=a;x<b;x+=9)s+=R(mel(c,'#101a4a',.12),x,y-12,2.600,13);return s};
const ville=(c,y,h,r,feu,k=1)=>{let s='';for(let x=-4;x<L;){const w=r(24,13)*k,g=h*r(1,.45),t=mel(c,'#101a4a',r(.14));s+=R(t,x,y-g,w,g+2);if(r()>.6)s+=R(t,x+w/2-.7,y-g-6,1.400,6);for(let j=y-g+4;j<y-4;j+=6*k)for(let i=x+3;i<x+w-3.500;i+=5*k)if(r()>.42)s+=R(feu,i,j,2.200*k,3*k);x+=w+r(2)}return s};
const vagues=(c,y,r)=>{let s='';for(let j=0;j<(H-y)/9;j++)for(let i=0;i<7;i++){const x=r(L),b=y+4+j*9+r(4),w=5+j*1.300;s+=T(c,1.100,[x-w,b],[x-w/2,b-1.200],[x,b],[x+w/2,b-1.200],[x+w,b])}return s};
const route=y=>{let s=R('#59616f',0,y,L,24)+R('#79828f',0,y-3,L,3);for(let x=4;x<L;x+=26)s+=R('#f1e9c6',x,y+11,14,2);return s+R('#a7afb9',0,y+24,L,H-y-24)};

/* ---- les univers : ciel, plans successifs, sol ; y est la ligne où posent les décors ---- */
const U={
jungle:{nom:'🌴 Jungle',ciel:{jour:['#52b7c9','#d9f3c8']},sol:140,bat:'Temple',obj:'',plans:(r)=>montagnes('#6fae9b',104,42,r,4)+relief('#4d9a72',104,9,r,3)+Array.from({length:13},(_,i)=>rond(i%2?'#2f8157':'#38905f',i*20+r(6),124+r(5),r(1.250,.9))).join('')+relief('#58a94a',130,5,r)+[14,214,r(190,60)].map(x=>palmier('#3b9b4c',x,142+r(6),r(1.300,1))).join('')+relief('#7ec455',146,3,r)+herbes('#4f9a3c',152,16,r),
 devant:r=>[[-6,60,1],[246,60,-1]].map(([x,y,s])=>[0,1,2,3].map(i=>P(i%2?'#1f5f3c':'#277447',[x,y-60+i*14],[x+s*(26-i*3),y-52+i*20],[x+s*(38-i*4),y-34+i*22],[x+s*(18-i*2),y-38+i*20])).join('')).join('')+[30,62,150,196].map(x=>T('#2c7a48',1.500,[x,0],[x+r(5,-5),14],[x+r(4,-4),r(34,20)])).join('')},
espace:{nom:'🚀 Espace',nuit:1,sol:146,bat:'Base lunaire',obj:'',plans:r=>E('#1c1f55',70,60,80,26)+E('#2a2064',150,44,70,20)+E('#38246f',110,52,38,11)+etoiles(r,90)+E('#8a4fc4',52,44,21)+E('#a56ddb',47,39,14,13)+E('#7440ab',60,52,7,4)+T('#e8c4ff',2,[20,54],[42,53],[64,41],[84,30])+E('#e88a4a',196,28,8)+E('#c96b33',199,31,4,3)+montagnes('#5d6385',140,24,r,6)+relief('#8d94b3',142,4,r)+[0,1,2,3,4,5,6].map(i=>{const x=i*36+r(16),y=152+r(20),k=r(1.500,.7);return E('#6c7394',x,y,9*k,3*k)+E('#7f86a6',x,y+.9*k,7.500*k,2*k)}).join('')},
chateau:{nom:'🏰 Château',sol:142,bat:'Château fort',obj:'',plans:r=>montagnes('#8fb4d6',108,46,r,4,'#f4f9ff')+relief('#86c27a',112,10,r)+Array.from({length:9},(_,i)=>sapin('#3f8a5a',i*28+r(12),126+r(5),r(.95,.65))).join('')+relief('#6fb558',130,6,r)+P('#e2cf9a',[96,H],[112,150],[124,136],[130,136],[130,150],[150,H])+herbes('#4d9440',150,14,r),devant:()=>rond('#58a84a',226,172,1.300)+buisson('#4c9a45',8,178,1.600)},
egypte:{nom:'🏜️ Égypte',ciel:{jour:['#4fb4e8','#ffe9b8']},sol:142,bat:'Temple égyptien',obj:'',plans:r=>[[70,46],[112,30],[30,24]].map(([x,h])=>P('#e6b866',[x-h*1.250,120],[x,120-h],[x+h*1.250,120])+P('#c9964a',[x,120-h],[x+h*1.250,120],[x+h*.35,120])).join('')+relief('#f0c878',114,7,r)+relief('#e6b660',128,7,r)+relief('#f3d08a',144,5,r)+cailloux('#c9a05a',150,9,r),devant:()=>palmier('#4f9f4c',222,174,1.450)},
manoir:{nom:'👻 Manoir hanté',nuit:1,sol:142,bat:'Manoir hanté',obj:'',ciel:{nuit:['#17113a','#5b4a8f']},plans:r=>etoiles(r,35)+E('#f6efc4',58,38,17)+E('#e2d8a0',52,34,4,3)+E('#e2d8a0',64,45,3,2)+[[30,58],[92,30],[112,62],[140,24]].map(([x,y])=>P('#1b1436',[x-7,y-2],[x-3,y],[x-1,y-2.500],[x+1,y-2.500],[x+3,y],[x+7,y-2],[x+4,y+3.500],[x,y+2],[x-4,y+3.500])).join('')+relief('#4d4380',110,12,r)+relief('#3a3266',126,8,r)+mort('#1d1736',22,146,1.500)+mort('#1d1736',216,148,1.200)+relief('#2b2550',142,4,r)+[34,60,88].map((x,i)=>R('#6b6894',x,146+i*3,9,11)+E('#6b6894',x+4.500,146+i*3,4.500,4)).join('')+E('#4b447a',70,172,70,4)+E('#4b447a',190,166,60,4)+herbes('#1d1736',152,12,r)},
ocean:{nom:'🌊 Océan',sol:150,bat:'Phare',obj:'Bateau pirate',objSol:126,plans:r=>R('#2f8fc4',0,92,L,60)+R('#3ba3d4',0,92,L,10)+E('#57b0a0',46,93,24,6)+vagues('#8fd6f0',98,r)+P('#f0d79a',[-2,H],[-2,150],[60,146],[120,152],[180,144],[L+2,140],[L+2,H])+T('#ffffff',1.800,[-2,150],[60,146],[120,152],[180,144],[L+2,140])+cailloux('#d9b978',158,10,r)+E('#ff9db0',96,168,4,3)+E('#ff9db0',150,172,3,2.200),devant:()=>palmier('#3f9e4e',224,174,1.500)},
ville:{nom:'🏙️ Ville',sol:144,bat:'Immeuble',obj:'Bus',objSol:166,plans:(r,m)=>ville(m==='nuit'?'#3f4f86':'#a3bfda',146,84,r,m==='nuit'?'@ffe08a':'#c9dcec')+ville(m==='nuit'?'#33406f':'#7f9cbf',146,48,r,m==='nuit'?'@ffd166':'#b5cbe0',1.200)+R('#9fb0a0',0,143,L,6)+route(150)+[26,104,214].map(x=>rond('#5aa857',x,147,.75)).join('')},
sport:{nom:'⚽ Sport',sol:122,bat:'',obj:'',plans:(r,m)=>{let s=[22,218].map(x=>R('#7d8ca3',x-1.200,18,2.400,70)+R('#5d6a80',x-12,10,24,12)+[-8,0,8].map(i=>E('@fff3c0',x+i,16,2.800)).join('')).join('')+P('#6d7f9c',[0,60],[L/2,48],[L,60],[L,112],[0,112]);const C=['#e23b4e','#ffd166','#f4f7fb','#3b82f6','#f0a36b','#33b98a'];for(let j=0;j<8;j++)for(let i=0;i<48;i++){const y=66+j*5.400-Math.sin(i/47*Math.PI)*8;s+=E(C[Math.floor(r(6))],i*5.100+(j%2)*2.500,y,1.700,2.100)}s+=R('#2c4f8f',0,106,L,9)+[30,90,150,210].map((x,i)=>R(['#ffd166','#f4f7fb','#ffd166','#f4f7fb'][i],x-20,108,34,5)).join('');for(let i=0;i<8;i++){const a=i*30,b=(i+1)*30,k=x=>(x-120)*1.700+120;s+=P(i%2?'#4fae52':'#45a049',[a,115],[b,115],[k(b),H],[k(a),H])}return s+R('#f4f7fb',0,119,L,1.200)+T('#f4f7fb',1.500,[120,119],[120,H])+T('#f4f7fb',1.500,...Array.from({length:25},(_,i)=>[120+40*Math.cos(i/24*6.283),150+13*Math.sin(i/24*6.283)]))+E('#f4f7fb',120,150,2,1.300)}},
militaire:{nom:'🎖️ Militaire',sol:142,bat:'Tente',obj:'Camion bâché',objSol:160,ciel:{jour:['#7fb0cc','#e6ecd2']},plans:r=>montagnes('#8fa08c',110,40,r,5)+relief('#7d9063',112,9,r)+Array.from({length:12},(_,i)=>sapin('#4f6b43',i*21+r(8),128+r(5),r(.95,.7))).join('')+relief('#8f9a5c',132,5,r)+relief('#a89a68',148,4,r)+[0,1,2,3,4].map(i=>E('#c2b07c',8+i*10,165,6,3.300)).join('')+[0,1,2,3].map(i=>E('#d1c08c',13+i*10,160,6,3.300)).join('')+cailloux('#8a7f58',152,9,r)+herbes('#6f7f45',150,9,r)},
japon:{nom:'🥷 Japon',sol:142,bat:'Pagode',obj:'',ciel:{jour:['#7cc0e6','#ffe3ea']},plans:r=>P('#7f98c4',[14,136],[96,44],[106,44],[188,136])+P('#ffffff',[96,44],[106,44],[122,62],[114,60],[108,68],[101,61],[94,68],[89,60],[80,62])+relief('#8fbf8c',114,6,r)+relief('#79b06f',126,5,r)+P('#6cc0dc',[60,H],[86,150],[104,136],[116,136],[110,150],[118,H])+[14,48,226].map((x,i)=>cerisier(x,144+i*3,[1.250,.85,1.100][i])).join('')+relief('#8cc46c',152,3,r)+E('#6cc0dc',96,172,34,6)+herbes('#6aa552',158,9,r)+cailloux('#b9b9b4',160,5,r)},
musique:{nom:'🎸 Musique',interieur:1,sol:140,bat:'',obj:'',plans:r=>R('#2a1f4f',0,0,L,H)+[[40,'#7b4fd0'],[84,'#d94f8f'],[156,'#3f8fe0'],[200,'#e0a03f']].map(([x,c])=>P(mel('#2a1f4f',c,.38),[x-2,12],[x+2,12],[x+(120-x)*.5+26,140],[x+(120-x)*.5-26,140])).join('')+[40,84,156,200].map(x=>R('#151029',x-5,4,10,8)+E('@fff3c0',x,13,4,2)).join('')+R('#151029',0,2,L,3)+[[-2,1],[242,-1]].map(([x,s])=>[0,1,2,3].map(i=>P(i%2?'#a3243f':'#c43350',[x+s*i*8,0],[x+s*(i*8+9),0],[x+s*(i*6+8),142],[x+s*i*6,142])).join('')).join('')+R('#6b4326',0,140,L,H-140)+[0,1,2,3,4,5,6,7].map(i=>R('#7d5130',i*31,140,29,H-140)).join('')+R('#3d2515',0,140,L,2.500)+[[42,100],[180,100]].map(([x,y])=>R('#1a1730',x,y,20,40)+E('#4a4470',x+10,y+11,5.500)+E('#77709e',x+10,y+11,2)+E('#4a4470',x+10,y+28,8)+E('#77709e',x+10,y+28,3)).join('')},
secours:{nom:'🚓 Police, secours',sol:144,bat:'Commissariat',obj:'Voiture de police',objSol:166,plans:(r,m)=>ville(m==='nuit'?'#3f4f86':'#b3c4d6',146,60,r,m==='nuit'?'@ffe08a':'#d3e0ec')+R('#b9c3b0',0,140,L,10)+route(150)+[60,208].map(x=>rond('#5aa857',x,146,.8)).join('')+[96,126].map(x=>R('#e23b4e',x,135,3.500,10)+R('#ffffff',x,138,3.500,2.500)).join('')},
ecole:{nom:'🎒 École',sol:142,bat:'École',obj:'',plans:r=>relief('#9ad08a',112,8,r)+[10,36,64,190,226].map(x=>rond('#62b154',x,128+r(4),r(1.150,.85))).join('')+barriere('#f4f7fb',136,-2,L+2)+R('#b9c0cc',0,136,L,H-136)+R('#a9b1bf',0,136,L,3)+[0,1,2,3,4,5].map(i=>i===2||i===4?P('#f4f7fb',[60+i*13,160],[72+i*13,160],[70+i*13,166],[56+i*13,166])+P('#ffd166',[56+i*13,167],[70+i*13,167],[67+i*13,174],[52+i*13,174]):P(['#ff8fa3','#8fd3ff','','#9be08f','','#ffd166'][i],[58+i*13,163.500],[70+i*13,163.500],[67+i*13,170.500],[54+i*13,170.500])).join('')+E('#e8792b',196,168,4.500)+T('#8a3f10',.8,[191.500,168],[200.500,168])},
animaux:{nom:'🐱 Animaux',sol:142,bat:'Ferme',obj:'',plans:r=>relief('#a9d987',108,10,r)+relief('#8fcb6c',122,7,r)+[18,42,222].map(x=>rond('#5fb050',x,134+r(3),r(1,.8))).join('')+P('#c99a5a',[70,H],[96,134],[116,134],[124,H])+[0,1,2,3].map(i=>T('#a97c42',1.200,[78+i*13,H],[99+i*5,136])).join('')+barriere('#c08a52',146,-2,66)+barriere('#c08a52',146,128,L+2)+relief('#7ec455',156,2.500,r)+[24,60,150,200,232].map((x,i)=>E(['#ffffff','#ffd166','#ff8fa3','#ffffff','#ffd166'][i],x,168+r(5),1.800)).join('')+herbes('#58a240',160,12,r)}
};
function etoiles(r,n){let s='';for(let i=0;i<n;i++){const k=r(1,.4);s+=E('@'+(r()>.8?'ffe9a8':'ffffff'),r(L),r(108),k>.85?1.200:.7)}return s}
// paysages de chaque univers : celui d'origine, puis ceux de paysages.js
const PREMIERS={jungle:'Temple dans la jungle',espace:'Lune',chateau:'Château',egypte:'Pyramides',manoir:'Manoir',ocean:'Plage',ville:'Centre-ville',sport:'Stade',militaire:'Campement',japon:'Mont enneigé',musique:'Scène',secours:'Quartier',ecole:'Cour',animaux:'Ferme'};
const plus=PAYSAGES({E,R,P,T,relief,montagnes,nuage,rond,sapin,palmier,cerisier,mort,buisson,herbes,cailloux,barriere,ville,vagues,route,etoiles,mel,L,H});
for(const u in U)U[u].paysages=[{nom:PREMIERS[u],sol:U[u].sol,objSol:U[u].objSol,plans:U[u].plans,ciel:U[u].ciel,nuit:U[u].nuit,interieur:U[u].interieur,devant:U[u].devant,bat:U[u].bat,obj:U[u].obj},...plus[u].map(p=>({bat:'',obj:'',...p}))];
const lieu=o=>U[o.univers].paysages[o.paysage||0]||U[o.univers].paysages[0];
const momentDe=o=>{const p=lieu(o);return p.interieur?'jour':p.nuit?'nuit':o.moment};

/* ---- composition ---- */
// rend {ciel:[haut,bas], formes:'…', devant:'…', decors:[…]} ; une couleur écrite @rrggbb garde son éclat la nuit
function composer(o){
  const u=lieu(o),m=momentDe(o),r=alea(o.numero*13+Object.keys(U).indexOf(o.univers)+(o.paysage||0)*101),inverse=o.numero%2===0;
  const ciel=(u.ciel&&u.ciel[m])||CIELS[m];let haut='';
  if(!u.interieur){
    if(!u.nuit&&m==='nuit')haut+=etoiles(r,60)+E('@f6efc4',40+r(150),26+r(10),11)+E('@e2d8a0',37+r(1),24,2.500);
    if(m==='jour')haut+=E('@fff3b8',198,30,17)+E('@ffe27a',198,30,13);
    if(m==='soir')haut+=E('@ffcf8a',150,98,30)+E('@ffe2a8',150,98,22);
    const nb=o.meteo==='nuages'||o.meteo==='pluie'?8:u.nuit?0:3,cn=o.meteo==='pluie'?mel(ciel[1],'#5b6478',.55):mel(ciel[1],'#ffffff',m==='nuit'?.12:m==='soir'?.25:.75);
    for(let i=0;i<nb;i++)haut+=nuage('@'+cn.slice(1),r(L),14+r(46),r(1.500,.7));
  }
  const corps=u.plans(r,m),dev=u.devant?u.devant(r):'';
  const teinte=t=>t.replace(/([#@])([0-9a-f]{6})/g,(x,k,c)=>k==='@'||u.nuit||u.interieur?'#'+c:lumiere('#'+c,m));
  const decors=[];const place=(nom,cat,x,sol,k)=>{if(nom)decors.push({nom,cat,x,sol,k})};
  if(!u.sansDecor)place(o.batiment,'batiments',inverse?36:168,u.sol+4,3);
  if(o.objet){const cat=DECORS.vehicules[o.univers][o.objet]?'vehicules':'objets';place(o.objet,cat,inverse?170:34,cat==='vehicules'&&u.objSol?u.objSol+6:u.sol+(cat==='vehicules'?22:20),2)}
  let pluie='';
  if(o.meteo==='pluie')for(let i=0;i<90;i++){const x=r(L+20),y=r(H);pluie+=T('#d3ecff',.6,[x,y],[x-2.500,y+8])}
  if(o.meteo==='neige'){for(let i=0;i<110;i++)pluie+=E('#ffffff',r(L),r(H),r(1.600,.7))}
  if(o.meteo==='petales')for(let i=0;i<48;i++){const x=r(L),y=r(H);pluie+=P(r()>.5?'#ffb3cd':'#ff8fb5',[x,y],[x+2.200,y-1.300],[x+3.600,y+.4],[x+1.500,y+1.800])}
  return {ciel,formes:haut.replace(/@/g,'#')+teinte(corps),devant:teinte(dev)+pluie,decors,m,garde:u.nuit||u.interieur};
}
/* ---- fonds unis et textures : deux couleurs, un motif ---- */
const MOTIFS={uni:'Uni',degrade:'Dégradé',halo:'Halo au centre',rayures:'Rayures obliques',bandes:'Bandes verticales',damier:'Damier',points:'Points',briques:'Briques',vagues:'Vagues',triangles:'Triangles',losanges:'Losanges',rayons:'Rayons',papier:'Papier',bois:'Planches',etoiles:'Étoiles',confettis:'Confettis'};
// force : 0 à 100, de très discret à bien visible
function motif(o){const a=o.couleur1,b=o.couleur2,k=(o.force??40)/100,r=alea(o.numero*17+3),c=mel(a,b,k),d=mel(a,b,k*.5);let s=R(a,0,0,L,H);const M=o.motif;
  if(M==='degrade')for(let i=0;i<30;i++)s+=R(mel(a,b,k*i/29),0,i*6,L,6.2);
  if(M==='halo')for(let i=16;i>0;i--)s+=E(mel(a,b,k*(1-i/16)),120,90,i*10.5,i*8);
  if(M==='rayures')for(let x=-H;x<L;x+=28)s+=P(c,[x,H],[x+14,H],[x+14+H,0],[x+H,0]);
  if(M==='bandes')for(let x=0;x<L;x+=24)s+=R(c,x,0,12,H);
  if(M==='damier')for(let j=0;j<9;j++)for(let i=0;i<12;i++)if((i+j)%2)s+=R(c,i*20,j*20,20,20);
  if(M==='points')for(let j=0;j<11;j++)for(let i=0;i<13;i++)s+=E(c,i*20+(j%2)*10,j*18,4.5);
  if(M==='briques'){s=R(c,0,0,L,H);for(let j=0;j<13;j++)for(let i=-1;i<9;i++)s+=R(mel(a,b,k*r(.25)),i*30+(j%2)*15+.9,j*14+.9,28.2,12.2)}
  if(M==='vagues')for(let j=0;j<10;j++){const y=j*20-6,p=[];for(let x=-4;x<=L+4;x+=4)p.push([x,y+5*Math.sin(x/L*18.85+j*1.6)]);s+=P(j%2?a:c,...p,[L+4,H+4],[-4,H+4])}
  if(M==='triangles')for(let j=0;j<6;j++)for(let i=-1;i<13;i++){const x=i*20,y=j*30;s+=P(mel(a,b,k*r()),[x,y],[x+20,y],[x+10,y+30])+P(mel(a,b,k*r()),[x+10,y+30],[x+20,y],[x+30,y+30])}
  if(M==='losanges')for(let j=0;j<8;j++)for(let i=0;i<9;i++){const x=i*30+(j%2)*15,y=j*26;s+=P(c,[x,y-13],[x+8,y],[x,y+13],[x-8,y])}
  if(M==='rayons')for(let i=0;i<16;i++){const u=i/16*6.283,v=u+.196;s+=P(c,[120,90],[120+190*Math.cos(u),90+190*Math.sin(u)],[120+190*Math.cos(v),90+190*Math.sin(v)])}
  if(M==='papier'){for(let i=0;i<150;i++)s+=E(mel(a,b,k*r(.45)),r(L),r(H),r(9,1),r(2.5,.6));for(let i=0;i<60;i++){const x=r(L),y=r(H);s+=T(d,.6,[x,y],[x+r(8,-8),y+r(4,-4)])}s+=R(d,0,0,L,3)+R(d,0,H-3,L,3)+R(d,0,0,3,H)+R(d,L-3,0,3,H)}
  if(M==='bois')for(let j=0;j<8;j++){const y=j*22.5;s+=R(mel(a,b,k*r(.35)),0,y,L,21.5)+R(c,0,y+21.5,L,1.2);for(let i=0;i<3;i++){const p=[],v=y+4+i*6+r(2),f=r(6);for(let x=0;x<=L;x+=12)p.push([x,v+1.2*Math.sin(x/30+f)]);s+=T(d,.7,...p)}const x=r(L);s+=R(c,x,y,1.2,21.5)}
  if(M==='etoiles')for(let i=0;i<34;i++){const x=(i%7)*36+r(26),y=Math.floor(i/7)*36+r(26),q=r(6,2.5);s+=P(c,...Array.from({length:10},(_,n)=>{const w=n/10*6.283-1.571,e=n%2?q*.42:q;return [x+e*Math.cos(w),y+e*Math.sin(w)]}))}
  if(M==='confettis')for(let i=0;i<90;i++){const x=r(L),y=r(H),w=r(6.283),q=r(5,2.5),u=q*Math.cos(w),v=q*Math.sin(w);s+=i%3?P(mel(a,b,k*r(1,.4)),[x,y],[x+u,y+v],[x+u-v*.45,y+v+u*.45],[x-v*.45,y+u*.45]):E(mel(a,b,k*r(1,.4)),x,y,q*.45)}
  return s}
/* ---- rendus ---- */
const lum=c=>{const [r,g,b]=rgb(c);return (r*.3+g*.59+b*.11)/255},VERTS=['#0f380f','#306230','#6f9a2b','#b5cc4a'];
const RENDU={couleurs:c=>c,pastel:c=>mel(c,'#ffffff',.42),noirblanc:c=>{const v=lum(c)*255;return hex([v,v,v])},console:c=>VERTS[Math.min(3,Math.floor(lum(c)*4))]};
const source=(c,o)=>c.cat==='objets'?OBJETS[o.univers][c.nom]:DECORS[c.cat][o.univers][c.nom];
const element=(c,o,style)=>({cat:c.cat,univers:o.univers,nom:c.nom,A:source(c,o).A,B:source(c,o).B,style,trait:style==='lisse'?'fin':'noir',rendu:'couleurs'});
const GARDE=new Set(['#ffd166','#fff0a8']); // fenêtres et lampes restent allumées la nuit
const eclaire=(c,x)=>x.garde||GARDE.has(c)?(x.garde&&!GARDE.has(c)&&x.m==='nuit'?mel(c,'#101a4a',.22):c):lumiere(c,x.m);
function svg(o){
  if(o.genre==='uni')return `<svg xmlns="http://www.w3.org/2000/svg" width="960" height="720" viewBox="0 0 960 720">${o.motif==='degrade'?`<defs><linearGradient id="c" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${o.couleur1}"/><stop offset="1" stop-color="${mel(o.couleur1,o.couleur2,(o.force??40)/100)}"/></linearGradient></defs><rect width="960" height="720" fill="url(#c)"/>`:FORMES.svg(motif(o),{},4)}</svg>`;
  const x=composer(o),f=t=>FORMES.svg(t,{},4),q=RENDU[o.rendu]||RENDU.couleurs;
  const d=x.decors.map(c=>{const [a,b]=DESSIN.CAT[c.cat],s=DESSIN.objet(element(c,o,'lisse'),c.cat==='vehicules'&&c.x>120).replace(/width="\d+" height="\d+"/,`x="${(c.x-a*c.k/2)*4}" y="${(c.sol-b*c.k)*4}" width="${a*c.k*4}" height="${b*c.k*4}"`);
    return s.replace(/#[0-9a-f]{6}/g,h=>eclaire(h,x))}).join('');
  let t=f(x.formes)+d+f(x.devant);t=t.replace(/#[0-9a-f]{6}\b/g,h=>q(h)).replace(/fill="#fff"/g,`fill="${q('#ffffff')}"`);
  return `<svg xmlns="http://www.w3.org/2000/svg" width="960" height="720" viewBox="0 0 960 720"><defs><linearGradient id="c" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${q(x.ciel[0])}"/><stop offset=".68" stop-color="${q(x.ciel[1])}"/></linearGradient></defs><rect width="960" height="720" fill="url(#c)"/>${t}</svg>`;
}
function pixels(o){
  if(o.genre==='uni'){const g=Array.from({length:H},()=>Array(L).fill(o.couleur1));FORMES.pixels(motif(o),{},(a,b,c)=>{g[b][a]=c},L,H);return g}
  const x=composer(o),g=Array.from({length:H},()=>Array(L)),q=RENDU[o.rendu]||RENDU.couleurs,N=9;
  for(let y=0;y<H;y++)for(let i=0;i<L;i++){const v=Math.min(1,y/(H*.68))*(N-1),b=Math.floor(v),t=v-b,haut=((i+y)%2?.75:.35);g[y][i]=mel(x.ciel[0],x.ciel[1],Math.min(N-1,b+(t>haut?1:0))/(N-1))}
  const pose=(a,b,c)=>{g[b][a]=c};
  FORMES.pixels(x.formes,{},pose,L,H);
  for(const c of x.decors){const p=DESSIN.objetPixel(element(c,o,'pixel'),c.cat==='vehicules'&&c.x>120),k=c.k,x0=Math.round(c.x-p[0].length*k/2),y0=c.sol-p.length*k;
    p.forEach((l,y)=>l.forEach((h,i)=>{if(h)for(let b=0;b<k;b++)for(let a=0;a<k;a++){const X=x0+i*k+a,Y=y0+y*k+b;if(g[Y]&&X>=0&&X<L)g[Y][X]=eclaire(h,x)}}))}
  FORMES.pixels(x.devant,{},pose,L,H);
  const memo={};return g.map(l=>l.map(c=>memo[c]||(memo[c]=q(c))));
}
return {MOTIFS,svg,pixels,lieu,U,MOMENTS,METEOS,RENDUS,L,H,momentDe,mel};
})();
