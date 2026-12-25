// Dessin des boutons sur un canvas : style lisse ou pixel art, trois états (normal, survol, appuye).
const BOUTONS=(()=>{
const rgb=c=>[1,3,5].map(i=>parseInt(c.substr(i,2),16));
const hex=a=>'#'+a.map(v=>Math.max(0,Math.min(255,Math.round(v))).toString(16).padStart(2,'0')).join('');
const nuance=(c,k)=>hex(rgb(c).map(v=>k<0?v*(1+k):v+(255-v)*k));
const alea=n=>{let s=n*7919+13;return ()=>(s=(s*16807)%2147483647)/2147483647};
const FORMES={arrondi:'Coins arrondis',pilule:'Pilule',rect:'Rectangle',biseau:'Coins coupés',planche:'Planche',parchemin:'Parchemin',fleche:'Panneau flèche'};
const TEXTURES={aucune:'Aucune',brillant:'Brillant',bois:'Bois',pierre:'Pierres',rayures:'Rayures',points:'Points BD',rivets:'Rivets',cadre:'Double cadre',coulures:'Coulures',vagues:'Vagues',ecailles:'Écailles',craie:'Craie',terrain:'Terrain de sport'};
const RELIEFS={aucun:'À plat',bloc:'En relief',ombre:'Ombre',neon:'Néon'};
const POLICES={ronde:['Moderne','800 1px "Segoe UI",system-ui,sans-serif'],bd:['Bande dessinée','700 1px "Comic Sans MS","Comic Neue","Chalkboard SE",cursive'],livre:['Livre ancien','700 1px Georgia,"Times New Roman",serif'],machine:['Ordinateur','700 1px Consolas,"Courier New",monospace'],affiche:['Affiche','400 1px Impact,"Arial Black",sans-serif']};
// icônes dans un carré de 24
const ICONES={
 jouer:['Jouer','M6 3L21 12L6 21Z'],pause:['Pause','M5 3H10V21H5ZM14 3H19V21H14Z'],recommencer:['Recommencer','M12 4A8.500 8.500 0 1 0 20.500 12.500H17A5 5 0 1 1 12 7.500V11L19 5.700L12 .5Z'],
 maison:['Menu, accueil','M12 2L23 12H19.500V21.500H14V15H10V21.500H4.500V12H1Z'],retour:['Retour','M10 3V8.500H21V15.500H10V21L1 12Z'],suivant:['Suivant','M14 3V8.500H3V15.500H14V21L23 12Z'],haut:['Haut','M3 14H8.500V22H15.500V14H21L12 2Z'],bas:['Bas','M3 10H8.500V2H15.500V10H21L12 22Z'],
 livre:['Règles','M2 4Q7 2.500 11 5V21Q7 18.500 2 20ZM22 4Q17 2.500 13 5V21Q17 18.500 22 20Z'],aide:['Aide','M6.500 8.500Q6.500 2.500 12 2.500T17.500 8Q17.500 11 14 12.700V15.500H10V11Q13.500 9.800 13.500 8Q13.500 6 12 6T10.300 8.500ZM10 17.500H14V21.500H10Z'],
 etoile:['Crédits, étoile','M12 1.500L15.200 8.600L23 9.500L17.200 14.700L18.800 22.300L12 18.500L5.200 22.300L6.800 14.700L1 9.500L8.800 8.600Z'],coeur:['Cœur','M12 21.500L2.500 12Q-.5 7.500 3.500 4Q8 1.500 12 6Q16 1.500 20.500 4Q24.500 7.500 21.500 12Z'],coupe:['Coupe','M6 2H18V4H22V8Q21.500 12.500 17 12.500Q15.500 15 13.500 15.500V18.500H17V22H7V18.500H10.500V15.500Q8.500 15 7 12.500Q2.500 12.500 2 8V4H6ZM4 6V8Q4.200 10 6 10.300V6ZM18 6V10.300Q19.800 10 20 8V6Z'],
 son:['Son','M2 8.500H7L13 3V21L7 15.500H2ZM16 8Q19 12 16 16L18 17.500Q22.500 12 18 6.500Z'],muet:['Son coupé','M2 8.500H7L13 3V21L7 15.500H2ZM15 9.500L16.500 8L18.700 10.300L21 8L22.500 9.500L20.200 11.800L22.500 14L21 15.500L18.700 13.300L16.500 15.500L15 14L17.200 11.800Z'],
 croix:['Quitter','M5 2.500L12 9.500L19 2.500L21.500 5L14.500 12L21.500 19L19 21.500L12 14.500L5 21.500L2.500 19L9.500 12L2.500 5Z'],ok:['Valider','M9 21L1.500 13L5 9.500L9 14L19.500 3L23 6.500Z'],cle:['Clé','M7 5A7 7 0 1 0 13.500 14.500H16V18H20V14.500H23V10H13.500A7 7 0 0 0 7 5ZM7 9.500A2.500 2.500 0 1 1 7 14.500A2.500 2.500 0 1 1 7 9.500Z']};
// icônes redessinées à la main pour le pixel art
const PETITES={jouer:['.##......','.####....','.#####...','.#######.','.########','.#######.','.#####...','.####....','.##......'],
 muet:['...#.....','..##.....','####.#..#','####..##.','####..##.','####.#..#','..##.....','...#.....','.........'],
 son:['...#..#..','..##...#.','####.#..#','####..#.#','####..#.#','####.#..#','..##...#.','...#..#..','.........'],
 croix:['##.....##','###...###','.###.###.','..#####..','...###...','..#####..','.###.###.','###...###','##.....##']};
const AUTO=[[/jou|lancer|start|commenc|partie/,'jouer'],[/re(jou|commen|ssay)|encore/,'recommencer'],[/pause/,'pause'],[/menu|accueil/,'maison'],[/retour|pr[ée]c/,'retour'],[/suiv|continu|niveau/,'suivant'],[/r[èe]gle|histoire/,'livre'],[/aide|comment|\?/,'aide'],[/cr[ée]dit/,'etoile'],[/score|gagn|victoire/,'coupe'],[/son|musique/,'son'],[/muet|silence/,'muet'],[/quit|sort|non/,'croix'],[/ok|valid|oui/,'ok'],[/vie/,'coeur'],[/cl[ée]/,'cle']];
const iconeDe=(o,texte=o.texte)=>{if(o.icone==='aucune')return '';if(o.icone!=='auto')return o.icone;const t=texte.toLowerCase();if(/^re(jou|commen)/.test(t))return 'recommencer';return (AUTO.find(([r])=>r.test(t))||[])[1]||''};
const MODELES={
 simple:['Simple',{forme:'arrondi',texture:'aucune',relief:'aucun',police:'ronde',fond:'#2f86d6',encre:'#ffffff',bord:'#1b2136'}],
 arcade:['Arcade',{forme:'pilule',texture:'brillant',relief:'bloc',police:'affiche',fond:'#e23b4e',encre:'#ffffff',bord:'#4a1020'}],
 jungle:['Bois',{forme:'planche',texture:'bois',relief:'bloc',police:'bd',fond:'#b9793f',encre:'#fff3d6',bord:'#4a2a14',contourTexte:true}],
 chateau:['Château',{forme:'rect',texture:'pierre',relief:'bloc',police:'livre',fond:'#a3aebc',encre:'#ffffff',bord:'#2c3345',contourTexte:true}],
 parchemin:['Parchemin',{forme:'parchemin',texture:'aucune',relief:'ombre',police:'livre',fond:'#ecd3a0',encre:'#5a3418',bord:'#7a5228'}],
 espace:['Néon',{forme:'arrondi',texture:'aucune',relief:'neon',police:'machine',fond:'#0d1433',encre:'#5ff2ff',bord:'#5ff2ff'}],
 egypte:['Or',{forme:'biseau',texture:'cadre',relief:'bloc',police:'livre',fond:'#e8b93c',encre:'#4a2c05',bord:'#6b4408'}],
 manoir:['Hanté',{forme:'arrondi',texture:'coulures',relief:'aucun',police:'bd',fond:'#4b3a78',encre:'#b9ff8a',bord:'#17112b',contourTexte:true}],
 glace:['Glace',{forme:'biseau',texture:'brillant',relief:'ombre',police:'ronde',fond:'#7fd0f5',encre:'#0f3b66',bord:'#2a78a8'}],
 robot:['Métal',{forme:'biseau',texture:'rivets',relief:'bloc',police:'machine',fond:'#6f8050',encre:'#ffffff',bord:'#2b3320'}],
 bonbon:['Bonbon',{forme:'pilule',texture:'rayures',relief:'bloc',police:'bd',fond:'#ff6fb0',encre:'#ffffff',bord:'#8a1f55'}],
 bd:['Bande dessinée',{forme:'arrondi',texture:'points',relief:'ombre',police:'bd',fond:'#ffd23f',encre:'#1b2136',bord:'#1b2136'}],
 ocean:['Océan',{forme:'pilule',texture:'vagues',relief:'bloc',police:'bd',fond:'#35b6d9',encre:'#ffffff',bord:'#0f4263',contourTexte:true}],
 japon:['Japon',{forme:'rect',texture:'ecailles',relief:'bloc',police:'livre',fond:'#b8322f',encre:'#fff1d0',bord:'#2c1810',contourTexte:true}],
 ecole:['Ardoise',{forme:'arrondi',texture:'craie',relief:'ombre',police:'bd',fond:'#2f5d4a',encre:'#ffffff',bord:'#a5713f'}],
 sport:['Sport',{forme:'biseau',texture:'terrain',relief:'bloc',police:'affiche',fond:'#3a9d4a',encre:'#ffffff',bord:'#123f22',contourTexte:true}]};

function chemin(f,x,y,w,h){const p=new Path2D(),P=l=>{l.forEach(([a,b],i)=>i?p.lineTo(a,b):p.moveTo(a,b));p.closePath()},X=x+w,Y=y+h,r=alea(5);
  if(f==='pilule'||f==='arrondi'||f==='rect')p.roundRect(x,y,w,h,h*(f==='pilule'?.5:f==='arrondi'?.26:.06));
  else if(f==='biseau'){const c=h*.26;P([[x+c,y],[X-c,y],[X,y+c],[X,Y-c],[X-c,Y],[x+c,Y],[x,Y-c],[x,y+c]])}
  else if(f==='planche'){const d=h*.09;P([[x+d,y+d*.4],[x+w*.3,y],[x+w*.7,y+d*.5],[X-d*.3,y],[X-d*1.500,y+h*.28],[X,y+h*.45],[X-d*1.200,y+h*.72],[X-d*.4,Y],[x+w*.62,Y-d*.5],[x+w*.25,Y],[x+d*.4,Y-d*.3],[x+d*1.500,y+h*.7],[x,y+h*.52],[x+d*1.200,y+h*.3]])}
  else if(f==='parchemin'){const n=10,d=h*.035,l=[];for(let i=0;i<=n;i++)l.push([x+w*i/n,y+d+(r()-.5)*2*d]);for(let i=1;i<5;i++)l.push([X-d+(r()-.5)*2*d,y+h*i/5]);for(let i=n;i>=0;i--)l.push([x+w*i/n,Y-d+(r()-.5)*2*d]);for(let i=4;i>0;i--)l.push([x+d+(r()-.5)*2*d,y+h*i/5]);P(l)}
  else {const c=h*.45;P([[x,y],[X-c,y],[X,y+h/2],[X-c,Y],[x,Y]])}
  return p}

const mesureur=()=>mesureur.c||(mesureur.c=document.createElement('canvas').getContext('2d'));
/* ---- lisse ---- */
const police=(o,t)=>POLICES[o.police][1].replace('1px',t+'px');
function largeurLisse(o,texte){const c=mesureur(),h=100,t=h*.46;c.font=police(o,t);const l=texte?c.measureText(texte).width:0,ic=iconeDe(o,texte)?h*.46:0;return Math.max(h*(o.forme==='fleche'?1.250:1),l+ic+(l&&ic?h*.16:0)+h*(l?.62:.5)+(o.forme==='fleche'?h*.3:0))/h}
function lisse(o,etat,H,z,ratio){
  // H : hauteur du bouton dans Scratch ; z : points par unité ; ratio : largeur / hauteur
  const m=H*.2,W=H*ratio,cv=document.createElement('canvas');cv.width=Math.ceil((W+2*m)*z);cv.height=Math.ceil((H+2*m)*z);
  const c=cv.getContext('2d');c.scale(cv.width/(W+2*m),cv.height/(H+2*m));
  let fond=o.fond,encre=o.encre,bord=o.bord;if(etat==='survol'){fond=nuance(fond,o.relief==='neon'?.08:.2);if(o.relief==='neon'){encre=nuance(encre,.4);bord=nuance(bord,.4)}}if(etat==='appuye')fond=nuance(fond,-.16);
  const e=etat==='survol'?1.050:1,prof=o.relief==='bloc'?H*.11:0,bas=etat==='appuye'?(prof?prof*.75:H*.03):0;
  c.translate(m+W/2,m+H/2);c.scale(e,e);c.translate(-W/2,-H/2);
  const hb=H-prof,ep=Math.max(H*.055,.8),p=chemin(o.forme,0,bas,W,hb);
  c.lineJoin='round';
  if(prof){const q=chemin(o.forme,0,prof,W,hb);c.fillStyle=nuance(o.fond,-.45);c.fill(q);c.fillRect;c.strokeStyle=bord;c.lineWidth=ep;c.stroke(q)}
  c.save();if(o.relief==='ombre'){c.shadowColor='rgba(0,0,0,.45)';c.shadowBlur=H*.08*z;c.shadowOffsetY=H*(etat==='appuye'?.02:.06)*z}if(o.relief==='neon'){c.shadowColor=bord;c.shadowBlur=H*(etat==='survol'?.28:.18)*z}
  c.fillStyle=fond;c.fill(p);c.restore();
  c.save();c.clip(p);texture(c,o,fond,encre,W,hb,bas);c.restore();
  c.save();if(o.relief==='neon'){c.shadowColor=bord;c.shadowBlur=H*.16*z}c.strokeStyle=bord;c.lineWidth=ep;c.stroke(p);c.restore();
  // texte et icône
  const t=hb*.46*(prof?1.080:1),ic=iconeDe(o),ti=t*1.020;c.font=police(o,t);c.textBaseline='alphabetic';
  const mt=c.measureText('HE'),l=o.texte?c.measureText(o.texte).width:0,ec=ic&&l?t*.35:0,dispo=W-H*.36-(o.forme==='fleche'?H*.3:0),k=Math.min(1,dispo/Math.max(1,l+(ic?ti:0)+ec));
  const cy=bas+hb/2,cx=W/2-(o.forme==='fleche'?H*.13:0);
  c.translate(cx,cy);c.scale(k,k);let x=-(l+(ic?ti:0)+ec)/2;const contour=o.contourTexte;
  const trace=(rempli)=>{c.lineWidth=t*.2;c.strokeStyle=bord;c.fillStyle=encre;let u=x;
    if(ic){c.save();c.translate(u,-ti/2);c.scale(ti/24,ti/24);const i=new Path2D(ICONES[ic][1]);if(rempli)c.fill(i,'evenodd');else{c.lineWidth=t*.2*24/ti;c.stroke(i)}c.restore();u+=ti+ec}
    const by=(mt.actualBoundingBoxAscent-0)/2;if(rempli)c.fillText(o.texte,u,by);else c.strokeText(o.texte,u,by)};
  if(contour)trace(false);if(o.relief==='neon'){c.shadowColor=encre;c.shadowBlur=H*.12*z}trace(true);
  return cv}
function texture(c,o,fond,encre,W,H,y){const r=alea(9),T=o.texture;
  if(T==='brillant'){const g=c.createLinearGradient(0,y,0,y+H*.55);g.addColorStop(0,'rgba(255,255,255,.6)');g.addColorStop(1,'rgba(255,255,255,.08)');c.fillStyle=g;c.beginPath();c.roundRect(H*.12,y+H*.09,W-H*.24,H*.38,H*.19);c.fill()}
  if(T==='bois'){c.strokeStyle=nuance(fond,-.25);c.lineWidth=H*.03;for(let i=1;i<6;i++){const v=y+H*i/6;c.beginPath();c.moveTo(0,v);for(let x=0;x<=W;x+=H*.5)c.quadraticCurveTo(x+H*.25,v+(r()-.5)*H*.14,x+H*.5,v+(r()-.5)*H*.04);c.stroke()}c.fillStyle=nuance(fond,-.5);for(const x of [H*.24,W-H*.24])for(const v of [.22,.78]){c.beginPath();c.arc(x,y+H*v,H*.045,0,7);c.fill()}}
  if(T==='pierre'){c.strokeStyle=nuance(fond,-.32);c.lineWidth=H*.035;for(let j=0;j<3;j++){const a=y+H*j/3;c.beginPath();c.moveTo(0,a);c.lineTo(W,a);c.stroke();for(let x=(j%2?.35:.7)*H;x<W;x+=H*.8){c.fillStyle=nuance(fond,r()<.5?.12:-.08);c.fillRect(x,a,H*.8,H/3);c.beginPath();c.moveTo(x,a);c.lineTo(x,a+H/3);c.stroke()}}}
  if(T==='rayures'){c.fillStyle='rgba(255,255,255,.24)';for(let x=-H;x<W+H;x+=H*.5){c.beginPath();c.moveTo(x,y+H);c.lineTo(x+H*.25,y+H);c.lineTo(x+H*.85,y);c.lineTo(x+H*.6,y);c.fill()}}
  if(T==='points'){c.fillStyle=nuance(fond,-.2);const p=H*.13;for(let j=0;j*p<H*1.100;j++)for(let i=0;i*p<W+p;i++){const d=(j*p/H)*.8+(i*p/W)*.35-.25;if(d>0){c.beginPath();c.arc(i*p+(j%2)*p/2,y+j*p,p*.42*Math.min(1,d*1.300),0,7);c.fill()}}}
  if(T==='rivets'){c.strokeStyle=nuance(fond,-.25);c.lineWidth=H*.03;c.strokeRect(H*.13,y+H*.13,W-H*.26,H*.74);for(const x of [H*.3,W-H*.3])for(const v of [.26,.74]){c.fillStyle=nuance(fond,-.45);c.beginPath();c.arc(x,y+H*v,H*.06,0,7);c.fill();c.fillStyle=nuance(fond,.5);c.beginPath();c.arc(x-H*.015,y+H*(v-.018),H*.028,0,7);c.fill()}}
  if(T==='cadre'){c.strokeStyle=o.bord;c.lineWidth=H*.03;c.stroke(chemin(o.forme,H*.11,y+H*.11,W-H*.22,H*.78));c.fillStyle='rgba(255,255,255,.35)';c.fillRect(0,y,W,H*.16)}
  if(T==='vagues'){for(const [a,k,d] of [[.5,-.18,0],[.72,-.36,.9]]){c.beginPath();c.moveTo(0,y+H);for(let x=0;x<=W+1;x+=H*.05)c.lineTo(x,y+H*(a+.07*Math.sin(x/H*7+d)));c.lineTo(W,y+H);c.closePath();c.fillStyle=nuance(fond,k);c.fill();c.strokeStyle='rgba(255,255,255,.55)';c.lineWidth=H*.03;c.beginPath();for(let x=0;x<=W+1;x+=H*.05)c.lineTo(x,y+H*(a+.07*Math.sin(x/H*7+d)));c.stroke()}}
  if(T==='ecailles'){c.strokeStyle=nuance(fond,-.28);c.lineWidth=H*.028;const p=H*.36;for(let j=0;j<8;j++)for(let i=-1;i*p<W+p;i++)for(const q of [.5,.32,.14]){c.beginPath();c.arc(i*p+(j%2)*p/2,y+j*p*.5+p*.2,p*q,Math.PI,0);c.stroke()}}
  if(T==='craie'){c.strokeStyle='rgba(255,255,255,.55)';c.lineWidth=H*.03;c.setLineDash([H*.14,H*.08]);c.stroke(chemin(o.forme,H*.13,y+H*.13,W-H*.26,H*.74));c.setLineDash([]);c.fillStyle='rgba(255,255,255,.07)';for(let i=0;i<5;i++){c.beginPath();c.ellipse(r()*W,y+r()*H,H*.5,H*.12,-.3,0,7);c.fill()}}
  if(T==='terrain'){c.fillStyle=nuance(fond,.16);for(let x=0;x<W;x+=H*.6)c.fillRect(x,y,H*.3,H);c.strokeStyle='rgba(255,255,255,.75)';c.lineWidth=H*.03;c.stroke(chemin(o.forme,H*.1,y+H*.1,W-H*.2,H*.8))}
  if(T==='coulures'){c.fillStyle=nuance(encre,-.35);c.beginPath();c.moveTo(0,y);let x=0;while(x<W){const l=H*(.16+r()*.12),d=H*(.1+r()*.22);c.lineTo(x,y+H*.08);c.bezierCurveTo(x,y+d*1.300,x+l,y+d*1.300,x+l,y+H*.08);x+=l}c.lineTo(W,y);c.fill()}}

/* ---- pixel art : hauteur fixe de 19 cases ---- */
const L5={A:'ehhvhhh',B:'uhhuhhu',C:'ehgggh e',D:'uhhhhhu',E:'vgguggv',F:'vgguggg',G:'ehgnhhf',H:'hhhvhhh',I:'e44444e',J:'72222ic',K:'hikokih',L:'ggggggv',M:'hrllhhh',N:'hhpljhh',O:'ehhhhhe',P:'uhhuggg',Q:'ehhhlid',R:'uhhukih',S:'fgge11u',T:'v444444',U:'hhhhhhe',V:'hhhhha4',W:'hhhllla',X:'hha4ahh',Y:'hhha444',Z:'v1248gv',0:'ehjlphe',1:'4c4444e',2:'eh1248v',3:'v2421he',4:'26aiv22',5:'vgu11he',6:'68guhhe',7:'v124888',8:'ehhehhe',9:'ehhf12c','!':'4444404','?':'eh12404','.':'00000cc',',':'0000448',':':'0cc0cc0','-':'000e000',"'":'4480000','+':'044v440','/':'01248g0','&':'cici lid',' ':'0000000'};
L5.C='ehggghe';L5['&']='cik8lid';L5['"']='aa00000';L5['(']='2488842';L5[')']='8422248';
const ACC={'\u0301':['2','4'],'\u0300':['8','4'],'\u0302':['4','a'],'\u0308':['0','a']};
function lettres(t){const r=[];for(const ch of t.replace(/[’‘]/g,"'").replace(/«\s*|\s*»|[“”]/g,'"').replace(/…/g,'...').replace(/œ/gi,'OE').normalize('NFD').toUpperCase()){if(ch==='\u0327'){if(r.length)r[r.length-1].ced=1}else if(ACC[ch]){if(r.length)r[r.length-1].acc=ACC[ch]}else if(L5[ch])r.push({g:L5[ch]})}return r}
const bits=s=>parseInt(s,32);
const HP=17;
function largeurPixel(o,texte){const n=lettres(texte).length,ic=iconeDe(o,texte)?9:0;return Math.max(o.forme==='fleche'?22:17,(n?n*6-1:0)+ic+(n&&ic?4:0)+(n?12:8)+(o.forme==='fleche'?6:0))}
function pixel(o,etat,largeur){
  const W=largeur,mg=3,gw=W+2*mg,gh=HP+2*mg+2,g=Array.from({length:gh},()=>Array(gw).fill(null)),c=mesureur();
  let fond=o.fond,encre=o.encre;if(etat==='survol'){fond=nuance(fond,o.relief==='neon'?.08:.25)}if(etat==='appuye')fond=nuance(fond,-.16);
  const bl=o.relief==='bloc',prof=bl?3:0,dy=etat==='appuye'?(bl?2:1):etat==='survol'&&!bl?-1:0,h=HP-prof+(bl?2:0);
  c.setTransform(1,0,0,1,0,0);const p=chemin(o.forme,0,0,W,h),dans=(x,y)=>x>=0&&y>=0&&x<W&&y<h&&c.isPointInPath(p,x+.5,y+.5);
  const pose=(x,y,q)=>{if(g[y+mg]&&x+mg>=0&&x+mg<gw)g[y+mg][x+mg]=q};
  if(o.relief==='ombre'&&etat!=='appuye')for(let y=0;y<h;y++)for(let x=0;x<W;x++)if(dans(x,y))pose(x+1,y+2,'#00000066');
  if(bl)for(let d=prof;d>dy;d--)for(let y=0;y<h;y++)for(let x=0;x<W;x++)if(dans(x,y))pose(x,y+d,dans(x-1,y)&&dans(x+1,y)&&dans(x,y+1)?nuance(o.fond,-.45):o.bord);
  const r=alea(9),bruit=Array.from({length:W*h},()=>r()),coul=Array.from({length:W},(_,x)=>1+Math.floor(2.500*Math.abs(Math.sin(x*1.300)+Math.sin(x*.7)*.6)));
  for(let y=0;y<h;y++)for(let x=0;x<W;x++){if(!dans(x,y))continue;
    const b=!dans(x-1,y)||!dans(x+1,y)||!dans(x,y-1)||!dans(x,y+1);let q=fond;
    if(b)q=o.bord;else{
      const haut=!dans(x,y-2),bas=!dans(x,y+2),T=o.texture;
      if(T==='bois'&&(y%4===2)&&bruit[(x>>2)*3+y*7]>.25)q=nuance(fond,-.2);
      if(T==='pierre'){const j=Math.floor(y/5);if(y%5===4||(x+(j%2?4:0))%9===8)q=nuance(fond,-.28);else if(bruit[j*17+Math.floor((x+(j%2?4:0))/9)]>.6)q=nuance(fond,.14)}
      if(T==='rayures'&&(x+y)%8<4)q=nuance(fond,.25);
      if(T==='points'&&(x+y)%2===0&&y>h*.45&&bruit[1]>=0&&(x%2===0))q=nuance(fond,-.2);
      if(T==='brillant'&&y>=2&&y<=Math.floor(h*.36))q=nuance(fond,.32);
      if(T==='rivets'&&(y===3||y===h-4)&&(x===4||x===W-5))q=nuance(fond,.55);
      if(T==='cadre'&&(!dans(x-2,y)||!dans(x+2,y)||!dans(x,y-2)||!dans(x,y+2)))q=nuance(fond,.4);
      if(T==='vagues'){const v=y-h*.5-Math.round(1.200*Math.sin(x*.75)),u=y-h*.75-Math.round(1.200*Math.sin(x*.75+2));q=u>=0?nuance(fond,u<1?.4:-.36):v>=0?nuance(fond,v<1?.4:-.18):fond}
      if(T==='ecailles'){const j=y>>2,a=(x+(j%2?4:0))%8,m=y%4;if((m===0&&a>1&&a<6)||(m===1&&(a===1||a===6))||(m>1&&(a===0||a===7)))q=nuance(fond,-.26)}
      if(T==='craie'&&((!dans(x-3,y)||!dans(x+3,y)||!dans(x,y-3)||!dans(x,y+3))&&dans(x-2,y)&&dans(x+2,y)&&dans(x,y-2)&&dans(x,y+2))&&(x+y)%4<3)q=nuance(fond,.5);
      if(T==='terrain'){if(x%10<5)q=nuance(fond,.16);if(!dans(x-2,y)||!dans(x+2,y)||!dans(x,y-2)||!dans(x,y+2))q='#e9f7ea'}
      if(T==='coulures'&&y<=coul[x])q=nuance(encre,-.42);
      if(!['coulures','cadre','craie','terrain'].includes(T)){if(haut)q=nuance(q,.28);else if(bas)q=nuance(q,-.18)}
    }
    pose(x,y+dy,q)}
  if(o.relief==='neon'){const s=g.map(l=>[...l]);for(let y=0;y<gh;y++)for(let x=0;x<gw;x++)if(!s[y][x]){let d=9;for(let j=-2;j<=2;j++)for(let i=-2;i<=2;i++)if(s[y+j]?.[x+i])d=Math.min(d,Math.abs(i)+Math.abs(j));if(d<=(etat==='survol'?3:2))g[y][x]=o.bord+(d===1?'88':d===2?'44':'22')}}
  // texte et icône
  const l=lettres(o.texte),ic=iconeDe(o),tot=(l.length?l.length*6-1:0)+(ic?9:0)+(ic&&l.length?4:0),hy=Math.floor((h-7)/2)+dy;let x=Math.floor((W-tot)/2)-(o.forme==='fleche'?2:0);
  const pts=[];
  if(ic&&PETITES[ic]){PETITES[ic].forEach((l,b)=>[...l].forEach((q,a)=>q==='#'&&pts.push([x+a,hy-1+b])));x+=9+(l.length?4:0)}
  else if(ic){const i=new Path2D(ICONES[ic][1]);for(let b=0;b<9;b++)for(let a=0;a<9;a++)if(c.isPointInPath(i,(a+.5)*24/9,(b+.5)*24/9,'evenodd'))pts.push([x+a,hy-1+b]);x+=9+(l.length?4:0)}
  for(const {g:k,acc,ced} of l){for(let b=0;b<7;b++)for(let a=0;a<5;a++)if(bits(k[b])>>(4-a)&1)pts.push([x+a,hy+b]);if(acc)acc.forEach((s,b)=>{for(let a=0;a<5;a++)if(bits(s)>>(4-a)&1)pts.push([x+a,hy-3+b])});if(ced)pts.push([x+2,hy+7],[x+1,hy+8]);x+=6}
  if(o.contourTexte)for(const [a,b] of pts)for(const [i,j] of [[1,0],[-1,0],[0,1],[0,-1]])pose(a+i,b+j,o.bord);
  for(const [a,b] of pts)pose(a,b,etat==='survol'&&o.relief==='neon'?nuance(encre,.4):encre);
  return g}
function pixelCanvas(g,z){const v=document.createElement('canvas');v.width=g[0].length*z;v.height=g.length*z;const c=v.getContext('2d');g.forEach((l,y)=>l.forEach((q,x)=>{if(q){c.fillStyle=q;c.fillRect(x*z,y*z,z,z)}}));return v}

const largeur=(o,t=o.texte)=>o.style==='pixel'?largeurPixel(o,t):largeurLisse(o,t);
// rend un canvas ; H hauteur du bouton en unités Scratch, z points par unité, l largeur imposée (sinon ajustée au texte)
function rendu(o,etat,H,z,l){const w=Math.max(l||0,largeur(o));if(o.style==='pixel')return pixelCanvas(pixel(o,etat,w),Math.max(1,Math.round(H*z/HP)));return lisse(o,etat,H,z,w)}
// taille du bouton seul dans Scratch
const taille=(o,H,l)=>{const w=Math.max(l||0,largeur(o));return [Math.round(o.style==='pixel'?w*H/HP:w*H),H]};
// texte en pixels : liste de cases allumées, largeur et présence d'accents (hauteur 7, accents 3 au-dessus)
const pixelsTexte=t=>{const p=[];let x=0;for(const {g:k,acc,ced} of lettres(t)){for(let b=0;b<7;b++)for(let a=0;a<5;a++)if(bits(k[b])>>(4-a)&1)p.push([x+a,b]);if(acc)acc.forEach((s,b)=>{for(let a=0;a<5;a++)if(bits(s)>>(4-a)&1)p.push([x+a,b-3])});if(ced)p.push([x+2,7],[x+1,8]);x+=6}return {pts:p,l:Math.max(0,x-1)}};
return {pixelsTexte,rendu,taille,largeur,iconeDe,FORMES,TEXTURES,RELIEFS,POLICES,ICONES,MODELES,HP,pixel,pixelCanvas,lisse};
})();
