// Dessin des personnages : mêmes pièces, deux styles.
// Repère commun : 24 x 32 cases. Le dessin lisse utilise 4 unités par case (96 x 128).
// vue : 'bas' (de face), 'haut' (de dos), 'droite', 'gauche' (miroir de 'droite') ; pas : 0 repos, 1 et 2 marche.
if(typeof require!=='undefined'){globalThis.FORMES=require('./formes.js');globalThis.PIECES=require('./pieces.js');globalThis.OBJETS=require('./objets.js');globalThis.DECORS=require('./decors.js')}
const DESSIN=(()=>{
const O='#1b2136';
const nuance=(c,k)=>'#'+[1,3,5].map(i=>{const v=parseInt(c.substr(i,2),16);return Math.max(0,Math.min(255,Math.round(k<0?v*(1+k):v+(255-v)*k))).toString(16).padStart(2,'0')}).join('');
const melange=(a,b,k)=>'#'+[1,3,5].map(i=>Math.round(parseInt(a.substr(i,2),16)*(1-k)+parseInt(b.substr(i,2),16)*k).toString(16).padStart(2,'0')).join('');
const CACHE_CHEVEUX=['chevalier','capuche','pharaon','ninja','kabuto'];
const patron=p=>{const n=PIECES.tenue[p.tenue],a=PIECES.animal[p.espece];return {k:{...p,...(n?{tenue:n.base}:{}),...(a?{coupe:'aucun',visage:['moustache','barbe'].includes(p.visage)?'rien':p.visage}:{})},neuf:n,bete:a}};
const lettre=v=>v==='bas'?'F':v==='haut'?'B':'D';
const teintes={coiffe:p=>({A:p.cCoiffe,C:p.cAccessoire,P:p.peau}),tenue:p=>({A:p.haut,B:p.bas,C:p.cAccessoire,P:p.peau}),bete:p=>({A:p.peau,B:p.cheveux})};

const RANGS={elancee:3,mini:-3};
const cadre=p=>['fantome','monstre'].includes(p.espece)?32:32+Math.max(0,RANGS[p.silhouette]||0); // hauteur de la grille

/* ---------- Style lisse (SVG) ---------- */
function lisse(p,vue,pas){
  const v=vue==='gauche'?'droite':vue, F=v==='bas', B=v==='haut', D=v==='droite', h=[];
  const st=(f,w=3)=>`fill="${f}" stroke="${O}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`;
  const R=(x,y,w,H,r,f,s)=>h.push(`<rect x="${x}" y="${y}" width="${w}" height="${H}" rx="${r}" ${st(f,s)}/>`);
  const E=(x,y,a,b,f,s)=>h.push(`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" ${st(f,s)}/>`);
  const T=(d,f,s)=>h.push(`<path d="${d}" ${st(f,s)}/>`);
  const N=(d,f,o=1)=>h.push(`<path d="${d}" fill="${f}"${o<1?` fill-opacity="${o}"`:''}/>`);
  const L=(d,c,w)=>h.push(`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`);
  const G=(t,fn)=>{h.push(`<g transform="${t}">`);fn();h.push('</g>')};
  const pt=(x,y,r,c)=>h.push(`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`);
  const {k,neuf,bete}=patron(p), w=lettre(v), forme=(t,c,x=0,y=0)=>t&&h.push(FORMES.svg(t,c,4,x,y)), sk=k.peau, ha=k.haut, ba=k.bas, ch=k.cheveux, co=k.cCoiffe, ac=k.cAccessoire, bob=pas?-2:0;
  const blanc='#f4f7fb', gris='#b9c3d1';

  const SOURCILS=()=>{if(F){L('M33 45l8 4M63 45l-8 4',O,3)}if(D)L('M57 48.500l9-4',O,3)};
  function yeux(clair){
    const c=clair||O, xs=F?[38,58]:D?[62]:[], y=clair?'ronds':k.yeux;
    if(y==='points'){for(const x of xs)pt(x,56,2.700,O);return}
    if(y==='rieurs'){for(const x of xs)L(`M${x-4.500} 57q4.500-8 9 0`,O,3);return}
    if(y==='manga'){for(const x of xs){h.push(`<ellipse cx="${x}" cy="54" rx="5.600" ry="7.800" fill="${O}"/>`);h.push(`<ellipse cx="${x}" cy="56.500" rx="4" ry="4.600" fill="${k.cYeux}"/>`);pt(x+1.800,50.500,2.300,'#fff');pt(x-2,58,1.200,'#fff')}return}
    if(y==='determines')SOURCILS();
    if(F){for(const x of [38,58]){h.push(`<ellipse cx="${x}" cy="55" rx="3.8" ry="5.4" fill="${c}"/>`);if(!clair)pt(x+1.4,52.8,1.5,'#fff')}}
    if(D){h.push(`<ellipse cx="62" cy="55" rx="3.6" ry="5.4" fill="${c}"/>`);if(!clair)pt(63.4,52.8,1.5,'#fff')}
  }
  function visage(){
    if(bete){forme(bete['t'+w],teintes.bete(p));if(B)return;p.espece!=='panda'?yeux():F?(pt(38,53,2,'#fff'),pt(62,53,2,'#fff')):pt(63,53,2,'#fff')}
    if(B)return;if(!bete)yeux();
    const j=nuance(sk,-.18);
    if(bete);else if(F){pt(31.5,62,3,melange(sk,'#ff6b6b',.35));pt(64.5,62,3,melange(sk,'#ff6b6b',.35));L('M44 63.5q4 3.5 8 0',O,2.4)}
    else L('M62 64.5q3.5 1 6-1',O,2.4);
    const poil=ch;
    if(k.visage==='barbe')F?T('M26 58q4 5 11 2.500q11-4 22 0q7 2.500 11-2.500q-1 17-22 18q-21-1-22-18z',poil,2.4):T('M50 58q8 5 14 2q5-1.500 9 1q-2 12-14 14q-9-2-9-17z',poil,2.4);
    if(k.visage==='barbe'&&F)L('M44 66q4 3 8 0',O,2.2);
    if(k.visage==='moustache')F?T('M48 60q-7-3-12 3q7 3 12 0q5 3 12 0q-5-6-12-3z',poil,2):T('M60 61q7-3 12 2q-7 3-12-2z',poil,2);
    if(k.visage==='lunettes'){if(F){for(const x of [38,58])h.push(`<circle cx="${x}" cy="55" r="7.500" fill="#dff3ff" fill-opacity=".45" stroke="${O}" stroke-width="2.600"/>`);L('M45.500 54h5',O,2.6)}else{h.push(`<circle cx="62" cy="55" r="7.500" fill="#dff3ff" fill-opacity=".45" stroke="${O}" stroke-width="2.600"/>`);L('M54.500 54h-9',O,2.6)}}
    if(k.visage==='bandeau'){if(F){L('M25 44L71 57',O,2.8);E(58,55,7,6.500,O,1)}else{L('M26 46L72 54',O,2.8);E(62,55,6.500,6.500,O,1)}}
    if(k.visage==='masque'){if(F){N('M25 49q23-7 46 0v11q-10 5-17-2q-6-4-12 0q-7 7-17 2z',ac);yeux('#ffffff')}else{N('M26 49q26-6 47 0v10q-10 4-20 0q-14-5-27-2z',ac);yeux('#ffffff')}}
  }
  function cheveuxArriere(){
    if(CACHE_CHEVEUX.includes(k.coiffe))return;
    if(k.coupe==='longs'&&!B)F?T('M22 48q-4 24 0 36q8 4 14 0v-20h24v20q6 4 14 0q4-12 0-36z',ch):T('M24 40q-9 26-3 45q12 5 21-1l4-30z',ch);
    if(k.coupe==='couettes'){if(F||B){T('M24 50q-14-4-14 12q0 10 8 14q8-8 7-20z',ch);T('M72 50q14-4 14 12q0 10-8 14q-8-8-7-20z',ch)}else T('M26 46q-18-4-17 14q1 10 8 14q12-8 12-22z',ch)}
    if(k.coupe==='frises'){for(const [x,y] of [[24,40],[22,54],[72,40],[74,54],[34,29],[62,29],[48,26]])E(x,y,10,10,ch);}
  }
  function cheveux(){
    if(k.coupe==='aucun'||CACHE_CHEVEUX.includes(k.coiffe))return;
    if(PIECES.coupe[k.coupe])return forme(PIECES.coupe[k.coupe][w],{A:ch});
    if(B){
      if(k.coupe==='longs')T('M22 52q-3-26 26-26q29 0 26 26l3 32q-29 8-58 0z',ch);
      else if(k.coupe==='frises'){T('M22 54q-3-28 26-28q29 0 26 28q-2 18-26 18q-24 0-26-18z',ch);for(const [x,y] of [[36,42],[56,40],[46,56],[62,56]])L(`M${x-4} ${y}q4-6 8 0`,nuance(ch,-.3),2.4)}
      else{T('M23 56q-3-29 25-29q28 0 25 29q-3 15-25 15q-22 0-25-15z',ch);L('M48 29v14',nuance(ch,-.3),2.400)}
      return;
    }
    if(F){T('M23 53q-4-26 25-26q29 0 25 26q-3-8-9-11q-10 4-19-1q-10 5-16 3q-4 3-6 9z',ch);L('M36 33q6-3 12-3',nuance(ch,.35),3)}
    else {T('M33 69q-13-8-11-26q3-16 26-16q23 0 25 17q-10 2-18-3q-3 9-10 11q-1 11-12 17z',ch);L('M38 33q6-3 12-3',nuance(ch,.35),3)}
  }
  function coiffeArriere(){
    const c=k.coiffe;if(bete&&!CACHE_CHEVEUX.includes(c)&&c!=='astro')forme(bete['o'+w],teintes.bete(p));
    if(c==='astro')R(17,24,62,54,26,blanc);
    if(c==='capuche')R(17,24,62,56,27,co);
    if(c==='pharaon')F?T('M24 38q2-13 24-13q22 0 24 13l12 46q-8 5-17 2l-4-26h-30l-4 26q-9 3-17-2z',co):T('M24 38q2-13 24-13q14 0 22 8l-22 26l0 26q-20 7-34-1z',co);
  }
  function coiffe(){
    const c=k.coiffe, s=nuance(co,-.25);if(PIECES.coiffe[c])return forme(PIECES.coiffe[c][w],teintes.coiffe(p));
    if(c==='aventurier'){T('M29 38q-1-24 10-22q9 5 18 0q11-2 10 22z',co);N('M29.500 36v-6q18 5 37 0v6z',ac);E(48,38.500,33,6.500,co);}
    if(c==='casquette'){if(F){T('M23 42q-2-20 25-20q27 0 25 20q-25-8-50 0z',co);E(48,41,22,6,s);pt(48,29,4,ac)}else if(B){T('M23 46q-2-24 25-24q27 0 25 24q-25 6-50 0z',co);N('M38 46.500q10-9 20 0z',O)}else{T('M23 44q-2-22 25-22q25 0 25 19z',co);T('M50 41q24-5 36 2q-12 5-30 3z',s)}pt(48,21.500,2.500,O)}
    if(c==='sorcier'){T('M29 37q14-14 20-33q12 14 18 33z',co);N('M31 34q17 6 35 0l1.500 4h-38z',ac);E(48,38.500,35,6.500,co);if(!B)N('M48 16l2 4.500l5 .5l-4 3l1 5l-4-2.500l-4 2.500l1-5l-4-3l5-.5z',ac)}
    if(c==='couronne'){T('M27 38L24 18L37 27L48 13L59 27L72 18L69 38q-21 6-42 0z',co);for(const [x,y,q] of [[36,34,'#e5484d'],[48,35.500,'#3aa0ff'],[60,34,'#2fbf71']])pt(x,y,2.800,q)}
    if(c==='pirate'){if(B)T('M22 50q-4-25 26-25q30 0 26 25q-26 8-52 0z',co);else T('M22 45q-2-20 26-20q28 0 26 20q-26-10-52 0z',co);if(F)for(const [x,y] of [[34,34],[48,31],[62,34]])pt(x,y,2.500,'#fff');if(!F){const x=B?48:22;T(`M${x} 46l-10 14l8 2l3-7l4 8l6-4z`,co);}}
    if(c==='antennes'){for(const x of D?[44,56]:[36,60]){L(`M${x} 32q${x<48?-5:5}-8 ${x<48?-4:4}-16`,O,4);E(x+(x<48?-4:4),14,5,5,co)}}
    if(c==='astro'){
      if(F){h.push(`<rect x="24" y="33" width="48" height="37" rx="17" fill="#8fd6ff" fill-opacity=".16" stroke="${O}" stroke-width="3"/>`);L('M31 47q1-7 8-8','#ffffff',4)}
      else if(B){R(17,24,62,54,26,blanc);R(36,50,24,14,4,gris,2.600);pt(48,33,3.500,co)}
      else{T('M50 24.500q-33-2-33 26q0 27 31 27.500q3 0 6-1q-10-10-10-27q0-14 6-25.500z',blanc);N('M50 30q22 0 26 20q-1 20-22 26q-10-10-10-26q0-12 6-20z','#8fd6ff',.16);L('M58 34q9 3 12 11','#ffffff',4);E(28,54,6,6,co)}
    }
    if(c==='chevalier'){
      T('M48 26q-6-20 12-22q12 1 14 10q-14-3-16 13z',ac);R(21,26,54,48,20,co);
      if(F){N('M27 48h42v10h-42z',O);pt(38,53,2.600,'#fff');pt(58,53,2.600,'#fff');L('M48 28v17M48 61v10M39 64v4M57 64v4',s,3)}
      else if(B)L('M48 28v42',s,3);
      else{N('M50 48h24v10h-24z',O);pt(63,53,2.600,'#fff');L('M40 28q-4 22 0 44M58 64v4M66 64v3',s,3)}
    }
    if(c==='capuche'){if(B){R(17,24,62,56,27,co);L('M48 27v46',s,3)}else if(F)h.push(`<path d="M48 24c-22 0-31 12-31 29s10 27 31 27 31-10 31-27-9-29-31-29zM48 36c15 0 22 8 22 18s-8 17-22 17-22-7-22-17 7-18 22-18z" fill-rule="evenodd" ${st(co)}/>`);else T('M54 24q-37-3-37 28q0 28 34 28q-6-6-7-20q0-14 12-22q10-3 18 2q-5-13-20-16z',co)}
    if(c==='pharaon'){if(B){T('M24 38q2-13 24-13q22 0 24 13l12 46q-36 9-72 0z',co);for(const y of [46,58,70])L(`M${27-(y-40)/5} ${y}q21 6 ${42+(y-40)/2.5} 0`,ac,4)}else{F?T('M23 45q-1-20 25-20q26 0 25 20q-25-9-50 0z',co):T('M23 47q-1-22 25-22q26 0 25 19q-25-6-50 3z',co);for(const x of [34,62])L(`M${x} 30l${x<48?-3:3} 10`,ac,4);F?E(48,32,4,6,'#ffd166',2.400):E(70,34,4,6,'#ffd166',2.400);if(F){L('M17 74l13 1M66 75l13-1M20 62l12 2M64 64l12-2',ac,4)}else L('M18 74q14 4 28 1M21 60q10 3 22 1',ac,4)}}
  }
  function dosAccessoire(devant){
    if(k.dos==='sac'){if(B&&devant){R(31,70,34,31,9,ac);R(37,84,22,13,4,nuance(ac,.2),2.400);L('M40 70q8-9 16 0',O,3)}if(D&&!devant)R(18,72,22,28,9,ac);if(F&&devant)L('M37 74v22M59 74v22',nuance(ac,-.1),5)}
    if(k.dos==='cape'){if(F&&!devant)T('M32 72q-10 18-13 38q29 7 58 0q-3-20-13-38z',ac);if(B&&devant)T(`M31 71q-9 20-12 40q${pas===1?24:34} 8 58 0q-3-20-12-40z`,ac);if(D&&!devant)T(`M52 72q-22 0-${pas?36:30} ${pas?34:39}q16 5 34-1z`,ac);if(F&&devant)E(48,75,4,4,'#ffd166',2.400)}
  }
  function objet(x,y){
    const o=k.objet;if(o==='aucun')return;if(PIECES.objet[o])return forme(PIECES.objet[o],{C:ac},x,y);
    if(o==='torche'){L(`M${x} ${y+7}v-22`,O,8);L(`M${x} ${y+7}v-22`,'#8a5a33',4);T(`M${x} ${y-14}q-10-7 0-21q10 14 0 21z`,'#ff9f1c',2.600);N(`M${x} ${y-16}q-4-3 0-9q4 6 0 9z`,'#ffe066')}
    if(o==='epee'){T(`M${x-3.500} ${y-5}v-24l3.500-6l3.500 6v24z`,'#dfe7f0',2.600);L(`M${x-7} ${y-4}h14`,O,6);L(`M${x-7} ${y-4}h14`,'#ffd166',2.800);L(`M${x} ${y-1}v6`,O,5)}
    if(o==='baton'){L(`M${x} ${y+18}v-44`,O,7);L(`M${x} ${y+18}v-44`,'#8a5a33',3.500);E(x,y-30,6,6,ac,2.600);pt(x-2,y-32,1.600,'#fff')}
  }
  function bras(x,ang,manche,avecObjet){if(avecObjet&&k.objet!=='aucun'){const t=ang*Math.PI/180;tenu=[x-19*Math.sin(t),77+19*Math.cos(t),k.tenue==='combi'||k.tenue==='armure'?nuance(manche,-.25):sk]}G(`rotate(${ang} ${x} 77)`,()=>{R(x-5.500,73,11,k.tenue==='tshirt'?13:20,5.500,manche);if(k.tenue==='tshirt'){h.splice(-1,1);R(x-4.500,75,9,20,4.500,sk);R(x-5.500,73,11,12,5,manche)}E(x,96,5,5,k.tenue==='combi'||k.tenue==='armure'?nuance(manche,-.25):sk,2.600)})}
  let tenu=null;
  function objetDevant(){if(!tenu)return;const [x,y,m]=tenu;G(D?`translate(${x} ${y}) rotate(48) scale(.82) translate(${-x} ${-y})`:`rotate(${F?10:-10} ${x} ${y})`,()=>objet(x,y));E(x,y,5,5,m,2.600)}
  function corps(){
    const bandes=k.tenue==='bandes', arm=k.tenue==='armure', combi=k.tenue==='combi', robe=k.tenue==='robe', tun=k.tenue==='tunique';
    const haut=ha, jambe=neuf?.jambes?sk:combi||bandes?ha:arm?nuance(ha,-.12):tun?ba:ba, bottes=arm?nuance(ha,-.3):combi?ba:k.cChaussures;
    const a1=pas===1?22:pas===2?-22:0;
    dosAccessoire(false);if(bete&&!B)forme(bete['q'+w],teintes.bete(p));
    if(D){
      bras(48,-a1*1.1,nuance(haut,-.18),false);
      for(const [a,c] of [[-a1,nuance(jambe,-.18)],[a1,jambe]])G(`rotate(${a} 48 96)`,()=>{R(42,92,12,24,4,c);T('M41 112h14q7 1 7 8h-21z',bottes,2.600)});
      robe?T('M37 74q11-5 22 0l7 40q-18 5-36 0z',haut):T(tun?'M37 74q11-5 22 0l5 33q-16 5-32 0z':'M37 74q11-5 22 0l2 27q-13 4-26 0z',haut);
    }else{
      for(const [x,l] of [[33,pas===1?6:0],[51,pas===2?6:0]]){R(x,94,12,23-l,4,jambe);R(x-1.500,112-l,15,8,4,bottes,2.600)}
      robe?T('M34 74q14-6 28 0l8 41q-22 5-44 0z',haut):T(tun?'M34 74q14-6 28 0l6 33q-20 5-40 0z':'M34 74q14-6 28 0l3 27q-17 4-34 0z',haut);
    }
    if(combi){F&&!neuf&&R(39,79,18,11,3,'#e8eef5',2.400);if(F&&!neuf){pt(44,84.500,2,'#e5484d');pt(50,84.500,2,'#2fbf71')}L(D?'M36 97q12 3 24 0':'M33 97q15 3 30 0',ba,5)}
    if(bandes)for(const [y,q] of [[80,3],[88,-3],[96,3]])L(D?`M38 ${y}q10 ${q} 20 0`:`M35 ${y}q13 ${q} 26 0`,ba,2.600);
    if(arm){L(D?'M36 97q12 3 24 0':'M33 97q15 3 30 0',ac,5);if(F)N('M48 76l7 3v7q-1 5-7 8q-6-3-7-8v-7z',ac);L(D?'M52 78v14':'M40 90q8 4 16 0',nuance(ha,-.3),2.400)}
    if(tun||robe){L(D?'M36 95q12 3 24 0':'M32 95q16 4 32 0',ba,5);if(robe&&F)L('M48 99v14',nuance(ha,-.25),2.600)}
    if(k.tenue==='tshirt'&&F){L('M42 73.500q6 6 12 0',nuance(ha,-.3),2.600)}
    if(neuf)forme(neuf[w],teintes.tenue(p));if(bete&&B)forme(bete.qB,teintes.bete(p));
    dosAccessoire(true);
    if(D)bras(48,a1*1.100-(k.objet!=='aucun'?72:0),haut,true);
    else{const o=k.objet!=='aucun', g=pas===1?-6:pas===2?8:6, d=pas===1?-8:pas===2?6:-6;
      if(F){bras(29,g,haut,false);bras(67,o?-52:d,haut,true)}else{bras(67,d,haut,false);bras(29,o?52:g,haut,true)}}
  }
  function tete(){
    coiffeArriere();cheveuxArriere();
    if(k.espece==='robot'){
      if(k.coiffe==='aucun'){L('M48 32v-12',O,5);E(48,17,5,5,ac)}
      for(const x of D?[30]:[21,75])R(x-4,46,8,16,3,nuance(sk,-.25),2.600);
      R(24,31,48,41,9,sk);
      if(F){R(30,43,36,18,8,'#14213d',2.600);pt(40,52,4,ac);pt(56,52,4,ac);L('M41 66.500h14',nuance(sk,-.35),3)}
      if(D){R(48,43,24,18,7,'#14213d',2.600);pt(62,52,4,ac)}
      if(B){R(37,44,22,16,3,nuance(sk,-.12),2.600);L('M42 49h12M42 54.500h12',nuance(sk,-.4),2.400)}
    }else{
      if(F&&!bete){E(24,56,4.500,5.500,sk);E(72,56,4.500,5.500,sk)}
      R(24,31,48,41,19,sk);if(D&&!bete){N('M70 55q6 1 5 5q-2 2-5 1z',sk);L('M71.500 55q5 1 4 4.500q-1.500 2-4 1.500',O,2.600)}
      visage();cheveux();if(D&&!bete&&!CACHE_CHEVEUX.includes(k.coiffe))E(44,57,4,5,sk,2.600);
    }
    if(k.tenue==='bandes'&&k.espece==='humain')for(const [y,q] of [[38,4],[45,-4],[68,3]])L(`M${D?28:27} ${y}q21 ${q} 42 0`,ba,2.600);
    coiffe();
  }
  if(k.espece==='fantome'){
    const f=pas===1?4:pas===2?-4:0, g=nuance(sk,-.12);
    dosAccessoire(false);
    T(`M22 58q-1-28 26-28q27 0 26 28q0 24 6 ${54+f/2}q-7 7-12 ${-1-f/2}q-6 9-13 ${1+f/2}q-7 8-14 0q-6 7-12 0q-6 7-13 0q7-28 6-55z`,sk);
    if(!B){if(F){h.push(`<ellipse cx="38" cy="56" rx="5" ry="7" fill="${O}"/><ellipse cx="58" cy="56" rx="5" ry="7" fill="${O}"/><ellipse cx="48" cy="70" rx="4" ry="5" fill="${O}"/>`);pt(39.500,53,1.800,'#fff');pt(59.500,53,1.800,'#fff')}else{h.push(`<ellipse cx="62" cy="56" rx="4.600" ry="7" fill="${O}"/><ellipse cx="66" cy="70" rx="3" ry="4.500" fill="${O}"/>`);pt(63.500,53,1.800,'#fff')}}
    dosAccessoire(true);
    if(!D){E(20,82+f/2,7,5.500,sk);G(`translate(0 ${-f/2})`,()=>{objet(76,82);E(76,82,7,5.500,sk)})}
    if(D&&k.objet!=='aucun'){objet(54,82);E(54,84,6,5.500,sk)}
    if(!CACHE_CHEVEUX.includes(k.coiffe)&&k.coiffe!=='astro')G('translate(0 -2)',coiffe);
  }else if(k.espece==='monstre'){
    const a=pas===1?4:pas===2?-3:0, y0=52+a;
    T(`M48 ${y0}q30 0 ${34+a} 46q1 20-10 21h-48q-11-1-10-21q4-46 34-46z`.replace(/q30 0 .*?46/,`q28 0 34 ${46-a}`).replace('q4-46 34-46',`q4-${46-a} 34-${46-a}`),sk);
    if(k.coupe!=='aucun'){for(const x of D?[40,62]:[30,66]){T(`M${x-6} ${y0+10}q${x<48?-6:6}-12 ${x<48?-2:14}-20q8 6 ${x<48?14:-2} 16z`,ch)}}
    L(`M26 ${y0+34}q2-14 10-20`,nuance(sk,.45),5);
    if(F){for(const x of [36,60]){E(x,y0+28,8.500,9.500,'#fff',2.600);pt(x+1,y0+30,4,O)}T(`M34 ${y0+47}q14 12 28 0z`,'#7a1f2b',2.600);N(`M40 ${y0+48.500}l3 5l3-4zM50 ${y0+49.500}l3 4l3-5z`,'#fff')}
    if(D){E(64,y0+28,8,9.500,'#fff',2.600);pt(67,y0+30,4,O);T(`M58 ${y0+47}q10 9 20-1z`,'#7a1f2b',2.600);N(`M64 ${y0+49}l3 4l3-5z`,'#fff')}
    if(B)for(const [x,y] of [[36,34],[58,28],[50,48]])E(x,y0+y,5,4,nuance(sk,-.18),1);
    if(!['aucun','astro','capuche','pharaon','chevalier'].includes(k.coiffe))G(`translate(0 ${y0-31})`,coiffe);
  }else{
    const n=RANGS[k.silhouette]||0,f=(44+n*4)/44;
    if(n)G(`translate(0 ${+(116*(1-f)).toFixed(2)}) scale(1 ${+f.toFixed(3)})`,corps);else corps();
    G(`translate(0 ${bob-n*4})`,tete);if(tenu)tenu[1]=116-(116-tenu[1])*f;objetDevant();
  }
  const c=habilleSVG(h.join(''),p);
  const H=cadre(p);
  return `<svg xmlns="http://www.w3.org/2000/svg" width="48" height="${H*2}" viewBox="0 ${128-H*4} 96 ${H*4}">${vue==='gauche'?`<g transform="translate(96 0) scale(-1 1)">${c}</g>`:c}</svg>`;
}

/* ---------- Façons de dessiner : contour et rendu ---------- */
const lum=c=>{const [r,g,b]=[1,3,5].map(i=>parseInt(c.substr(i,2),16));return (r*.3+g*.59+b*.11)/255};
const vif=c=>{const v=[1,3,5].map(i=>parseInt(c.substr(i,2),16)),M=Math.max(...v),m=Math.min(...v);if(M-m<40)return '#d6efff';return '#'+v.map(x=>Math.round(70+(x-m)/(M-m)*185).toString(16).padStart(2,'0')).join('')};
const long=c=>c.length===4?'#'+[...c.slice(1)].map(x=>x+x).join(''):c;
const VERTS=['#0f380f','#306230','#6f9a2b','#b5cc4a'];
const RENDU={
 pastel:c=>c===O?'#5d6684':melange(c,'#ffffff',.42),
 croquis:c=>c===O?'#4a4742':melange(c,'#fffaf0',.55),
 noirblanc:c=>{const v=Math.round(lum(c)*255).toString(16).padStart(2,'0');return '#'+v+v+v},
 console:c=>VERTS[Math.min(3,Math.floor(lum(c)*4))],
 neon:c=>c===O?'#eafcff':melange('#0b1026',c,.3)};
const teindre=(c,r)=>RENDU[r]?RENDU[r](long(c)):long(c);
const bord=(c,p)=>{c=long(c);if(p.rendu==='neon')return vif(c);if(p.trait==='colore'&&c!==O)return teindre(nuance(c,-.5),p.rendu);return teindre(O,p.rendu)};
function habilleSVG(t,p){
  const tr=p.trait||'noir',re=p.rendu||'couleurs';if(tr==='noir'&&re==='couleurs')return t;
  const L=t.match(/<[^>]+>/g),lit=(x,a)=>(x.match(new RegExp(' '+a+'="([^"]*)"'))||[])[1],met=(x,a,v)=>x.replace(new RegExp(' '+a+'="[^"]*"'),v===null?'':` ${a}="${v}"`);
  const forme=x=>lit(x,'d')||[lit(x,'cx'),lit(x,'cy'),lit(x,'r')].join();
  return L.map((x,i)=>{
    const f=lit(x,'fill'),s=lit(x,'stroke');if(!f&&!s)return x;
    const w=+lit(x,'stroke-width'),noir=s&&long(s)===O;
    if(f==='none'){
      const y=L[i+1]||'',dessous=noir&&lit(y,'fill')==='none'&&forme(y)===forme(x)&&long(lit(y,'stroke'))!==O;
      if(dessous){if(tr==='sans'&&re!=='neon')return '';const v=+lit(y,'stroke-width');return met(met(x,'stroke',bord(lit(y,'stroke'),p)),'stroke-width',+(tr==='fin'||re==='croquis'?v+(w-v)*.55:w).toFixed(2))}
      return met(x,'stroke',teindre(s,re));
    }
    let o=met(x,'fill',teindre(f,re));
    if(noir){
      if(tr==='sans'&&re!=='neon'){o=met(met(o,'stroke',null),'stroke-width',null)}
      else{const q=+(tr==='fin'||re==='croquis'?w*.55:w).toFixed(2);o=met(met(o,'stroke',bord(f,p)),'stroke-width',q);
        if(re==='croquis')o+=met(met(met(o,'fill','none'),'fill-opacity',null),'stroke-width',+(q*.7).toFixed(2)).replace(/\/>$/,' transform="rotate(1.300 48 64) translate(1 -.800)"/>')}
    }
    return o}).join('');
}
// ajoute le contour d'un dessin en pixels et applique le rendu
function habille(g,p){
  const H=g.length,W=g[0].length,s=g.map((l,y)=>l.map((c,x)=>c?(p.rendu==='croquis'&&(x+y)%3===0&&long(c)!==O?nuance(teindre(c,'croquis'),-.08):teindre(c,p.rendu)):null));
  if(p.trait==='sans'&&p.rendu!=='neon')return s;
  for(let y=0;y<H;y++)for(let x=0;x<W;x++)if(!g[y][x]){const v=[[0,1],[0,-1],[1,0],[-1,0]].map(([a,b])=>g[y+b]&&g[y+b][x+a]).find(Boolean);if(v)s[y][x]=bord(v,p)}
  return s;
}

/* ---------- Style pixel art (grille 24 x 32) ---------- */
function pixel(p,vue,pas){
  const v=vue==='gauche'?'droite':vue, F=v==='bas', B=v==='haut', D=v==='droite', {k,neuf,bete}=patron(p), w=lettre(v);
  const g=Array.from({length:32},()=>Array(24).fill(null));
  let dy=0;
  const r=(x,y,w,h,c)=>{for(let j=y+dy;j<y+dy+h;j++)for(let i=x;i<x+w;i++)if(j>0&&j<31&&i>0&&i<23)g[j][i]=c};
  const forme=(t,c,x=0,y=0)=>t&&FORMES.pixels(t,c,(i,j,q)=>r(i,j,1,1,q),24,32,x,y);
  const pts=(c,...l)=>l.forEach(([x,y])=>r(x,y,1,1,c));
  const sk=k.peau,ha=k.haut,ba=k.bas,ch=k.cheveux,co=k.cCoiffe,ac=k.cAccessoire,S=c=>nuance(c,-.22),C=c=>nuance(c,.3);
  const boite=(x,y,w,h,c)=>{r(x+1,y,w-2,1,c);r(x,y+1,w,h-2,c);r(x+1,y+h-1,w-2,1,S(c));};
  const bob=pas?-1:0;
  function dos(devant){
    if(k.dos==='sac'){if(B&&devant){boite(8,18,8,8,ac);r(9,22,6,3,C(ac));r(9,21,6,1,S(ac))}if(D&&!devant){boite(5,18,5,7,ac)}if(F&&devant){r(9,18,1,5,ac);r(14,18,1,5,ac)}}
    if(k.dos==='cape'){if(F&&!devant){r(6,19,12,3,S(ac));r(5,22,14,6,S(ac))}if(B&&devant){r(8,18,8,2,ac);r(7,20,10,4,ac);r(6,24,12,4,ac);r(10,20,1,8,S(ac));r(14,21,1,7,S(ac));if(pas)r(pas===1?6:16,27,2,1,null)}if(D&&!devant){r(8,18,4,3,ac);r(6-(pas?1:0),21,5,4,ac);r(5-(pas?1:0),25,5,3,ac);r(7,21,1,6,S(ac))}if(F&&devant)r(11,18,2,1,'#ffd166')}
  }
  function objet(x,y){
    if(PIECES.objet[k.objet])return forme(PIECES.objet[k.objet],{C:ac},x+.5,y+.5);
    if(k.objet==='torche'){r(x,y-3,1,5,'#8a5a33');r(x-1,y-6,3,3,'#ff9f1c');r(x,y-7,1,1,'#ff9f1c');r(x,y-5,1,2,'#ffe066')}
    if(k.objet==='epee'){r(x,y-7,1,6,'#dfe7f0');r(x-1,y-1,3,1,'#ffd166');r(x,y+1,1,1,'#8a5a33')}
    if(k.objet==='baton'){r(x,y-5,1,9,'#8a5a33');r(x-1,y-7,3,2,ac);r(x-1,y-7,1,1,'#ffffff')}
  }
  let tenu=null;
  function corps(){
    const bandes=k.tenue==='bandes',arm=k.tenue==='armure',combi=k.tenue==='combi',robe=k.tenue==='robe',tun=k.tenue==='tunique',tee=k.tenue==='tshirt';
    const j=neuf?.jambes?sk:combi||bandes?ha:arm?S(ha):ba, bo=arm?nuance(ha,-.4):combi?ba:k.cChaussures, main=combi||arm?S(ha):sk, o=k.objet!=='aucun';
    dos(false);if(bete&&!B)forme(bete['q'+w],teintes.bete(p));
    if(D){
      const a=pas===1?1:pas===2?-1:0;
      r(11-a*2,19,2,3,S(ha));r(11-a*3,22,2,1,main);
      if(!a){r(10,25,4,3,j);r(10,28,5,2,bo)}
      else{r(8,25,3,2,a>0?S(j):j);r(7,27,3,1,a>0?S(j):j);r(7,28,3,2,bo);r(12,25,3,2,a>0?j:S(j));r(13,27,3,1,a>0?j:S(j));r(13,28,4,2,bo)}
      r(9,18,6,7,ha);r(9,24,6,1,S(ha));if(tun){r(8,24,8,2,ha);r(8,26,8,1,S(ha))}if(robe){r(8,24,8,2,ha);r(7,26,10,2,ha);r(7,28,10,1,S(ha))}
      if(!tee)r(9,23,6,1,arm?ac:ba);if(bandes){r(9,20,6,1,ba);r(10,26,3,1,ba)}
      if(neuf)forme(neuf.D,teintes.tenue(p));
      dos(true);
      const bx=11+a*2+(o?2:0);
      if(o)tenu=[19,21,main];
      r(11+(a>0||o?1:a<0?-1:0),19,2,2,tee?S(ha):C(ha));r(bx,21,2,1,tee?sk:C(ha));o?r(14,21,4,1,tee?sk:C(ha)):r(bx,22,2,1,main);
    }else{
      const l=pas===1?1:0,m=pas===2?1:0;
      r(8,25,3,3-l,j);r(8,28-l,3,2,bo);r(13,25,3,3-m,j);r(13,28-m,3,2,bo);
      r(8,18,8,7,ha);r(8,24,8,1,S(ha));r(8,19,1,4,S(ha));r(15,19,1,4,S(ha));
      if(tun){r(7,24,10,2,ha);r(7,26,10,1,S(ha))}if(robe){r(7,24,10,2,ha);r(6,26,12,2,ha);r(6,28,12,1,S(ha));if(F)r(11,25,1,3,S(ha))}
      if(!tee)r(8,23,8,1,arm?ac:ba);if(bandes){r(8,20,8,1,ba);r(8,26,3,1,ba);r(13,26,3,1,ba)}
      if(F&&combi&&!neuf){r(10,19,4,3,'#e8eef5');pts('#e5484d',[11,20]);pts('#2fbf71',[12,20])}
      if(F&&arm){r(10,19,4,2,ac);r(11,21,2,1,ac)}
      if(F&&tee)r(11,18,2,1,sk);
      if(neuf)forme(neuf[w],teintes.tenue(p));if(bete&&B)forme(bete.qB,teintes.bete(p));
      dos(true);
      const bras=(x,d,t)=>{r(x,18-d,2,t?2:4,ha);if(t)r(x,20-d,2,2,sk);r(x,22-d,2,1,main)};
      const gx=6,dx=16;
      if(!o||F)bras(gx,m,tee);if(!o||B)bras(dx,l,tee);
      if(o){F?(r(16,18,2,3,ha),r(17,20,2,2,tee?sk:ha)):(r(6,18,2,3,ha),r(5,20,2,2,tee?sk:ha));tenu=[F?20:3,21,main]}
    }
  }
  function cheveux(arriere){
    if(k.coupe==='aucun'||CACHE_CHEVEUX.includes(k.coiffe))return;
    if(PIECES.coupe[k.coupe])return arriere?0:forme(PIECES.coupe[k.coupe][w],{A:ch});
    const s=S(ch);
    if(arriere){
      if(k.coupe==='longs'&&!B)F?(r(5,10,3,11,s),r(16,10,3,11,s)):(r(5,10,7,11,s));
      if(k.coupe==='couettes'){if(D)r(3,12,3,6,ch),r(4,18,2,1,ch);else{r(1,12,3,6,ch);r(20,12,3,6,ch);r(4,12,2,1,s);r(18,12,2,1,s);r(2,18,1,1,ch);r(21,18,1,1,ch)}}
      if(k.coupe==='frises'){r(5,7,14,9,ch);r(4,9,1,6,ch);r(19,9,1,6,ch);r(7,6,10,1,ch)}
      return;
    }
    if(B){boite(6,7,12,11,ch);r(6,8,12,8,ch);r(8,9,3,1,C(ch));if(k.coupe==='longs'){r(5,10,14,10,ch);r(6,20,12,1,s);r(9,12,1,8,s);r(14,12,1,8,s)}if(k.coupe==='frises'){r(5,8,14,8,ch);pts(s,[8,10],[12,9],[15,12],[10,14],[7,13],[13,15])}else if(k.coupe!=='longs')r(11,8,1,3,s);return}
    if(F){r(7,7,10,1,ch);r(6,8,12,3,ch);r(6,11,2,2,ch);r(16,11,2,2,ch);pts(ch,[10,11],[11,11]);r(8,8,3,1,C(ch))}
    else{r(7,7,10,1,ch);r(6,8,12,3,ch);r(6,11,5,4,ch);r(6,15,3,2,ch);r(14,11,1,1,ch);r(9,8,3,1,C(ch))}
  }
  function visage(){
    if(bete)forme(bete['t'+w],teintes.bete(p));
    if(B)return;if(p.espece==='panda'){F?pts('#ffffff',[9,13],[15,13]):pts('#ffffff',[15,13])}
    const pan=p.espece==='panda',oe=k.visage==='masque'?'#ffffff':O;
    if(k.visage==='masque')r(6,12,12,3,ac);
    if(pan);else if(F){const y=oe!==O?'ronds':k.yeux;
      if(y==='points')pts(O,[9,14],[14,14],[9,13],[14,13]);
      else if(y==='rieurs')pts(O,[8,14],[9,13],[10,14],[13,14],[14,13],[15,14]);
      else if(y==='manga'){r(8,11,2,4,O);r(14,11,2,4,O);r(8,13,2,1,k.cYeux);r(14,13,2,1,k.cYeux);pts('#ffffff',[9,11],[15,11])}
      else{r(9,12,1,3,oe);r(14,12,1,3,oe);if(oe===O)pts('#ffffff',[9,12],[14,12]);if(y==='determines')pts(O,[7,10],[8,11],[9,11],[16,10],[15,11],[14,11])}
      if(!bete)pts(melange(sk,'#ff6b6b',.4),[7,15],[16,15]);if(!bete)r(11,16,2,1,nuance(sk,-.45))}
    else{const y=oe!==O?'ronds':k.yeux;
      if(y==='points')pts(O,[15,14],[15,13]);
      else if(y==='rieurs')pts(O,[14,14],[15,13],[16,14]);
      else if(y==='manga'){r(14,11,2,4,O);r(14,13,2,1,k.cYeux);pts('#ffffff',[15,11])}
      else{r(15,12,1,3,oe);if(oe===O)pts('#ffffff',[15,12]);if(y==='determines')pts(O,[14,11],[15,11],[16,10])}
      if(!bete){r(15,16,2,1,nuance(sk,-.45));r(18,14,1,1,sk)}}
    if(k.visage==='barbe')F?(r(6,15,12,2,ch),r(7,17,10,2,S(ch)),r(11,16,2,1,O)):(r(12,15,6,2,ch),r(12,17,6,2,S(ch)),r(16,16,2,1,O));
    if(k.visage==='moustache')F?(r(9,15,6,1,ch),pts(ch,[8,16],[15,16])):r(14,15,5,1,ch);
    if(k.visage==='lunettes'){if(F){for(const x of [8,13]){r(x,11,3,1,O);r(x,15,3,1,O);r(x-1,12,1,3,O);r(x+3,12,1,3,O);pts('#dff3ff',[x,12],[x+2,12],[x,13],[x+2,13],[x,14],[x+2,14])}r(11,12,2,1,O)}else{r(14,11,3,1,O);r(14,15,3,1,O);r(13,12,1,3,O);r(17,12,1,3,O);pts('#dff3ff',[14,12],[16,12],[14,13],[16,13]);r(10,12,3,1,O)}}
    if(k.visage==='bandeau'){if(F){r(13,12,3,3,O);pts(O,[12,11],[11,11],[10,10],[16,13],[17,13])}else{r(14,12,3,3,O);pts(O,[13,12],[12,11],[17,13])}}
  }
  function coiffe(){
    const c=k.coiffe,s=S(co);if(PIECES.coiffe[c])return forme(PIECES.coiffe[c][w],teintes.coiffe(p));
    if(c==='aventurier'){r(8,4,8,1,co);r(7,5,10,2,co);r(7,7,10,1,ac);r(11,4,2,1,s);r(3,8,18,1,co);r(4,9,16,1,s);r(8,5,3,1,C(co))}
    if(c==='casquette'){r(8,5,8,1,co);r(6,6,12,3,co);r(8,6,3,1,C(co));if(F){r(7,9,10,1,s);r(8,10,8,1,s);r(11,6,2,2,ac)}if(D){r(6,9,12,1,co);r(12,9,10,1,s)}if(B){r(6,9,12,2,co);r(10,9,4,2,O)}}
    if(c==='sorcier'){r(13,1,1,1,co);r(12,2,2,1,co);r(11,3,4,1,co);r(10,4,5,1,co);r(9,5,7,1,co);r(8,6,8,1,co);r(8,7,9,1,ac);r(3,8,18,1,co);r(4,9,16,1,s);r(12,4,1,2,ac)}
    if(c==='couronne'){r(7,6,10,3,co);pts(co,[7,4],[7,5],[11,3],[12,3],[11,4],[12,4],[11,5],[12,5],[16,4],[16,5]);r(7,8,10,1,s);pts('#e5484d',[9,7]);pts('#3aa0ff',[12,7]);pts('#2fbf71',[14,7])}
    if(c==='pirate'){r(7,6,10,1,co);r(6,7,12,3,co);r(6,10,12,1,s);if(!D)pts('#ffffff',[8,8],[12,7],[15,8]);if(B){r(6,8,12,4,co);r(10,12,2,3,s);r(13,12,2,2,s)}if(D){r(4,10,2,2,co);r(3,12,2,2,s)}}
    if(c==='antennes'){for(const x of D?[10,14]:[8,15]){r(x,4,1,4,S(sk));r(x+(x<12?-1:0),2,2,2,co)}}
    if(c==='astro'){
      const w='#f4f7fb',e='#c3cedb',gl='#8fd6ff';
      if(B){boite(4,6,16,13,w);r(4,7,16,10,w);r(9,12,6,4,e);r(11,8,2,1,co)}
      else{r(6,5,12,1,w);r(5,6,14,2,w);r(4,7,2,10,w);r(D?20:18,7,D?0:2,10,w);if(F){r(6,17,12,1,w);r(7,18,10,1,e);r(6,8,1,1,w);r(17,8,1,1,w);r(18,16,1,1,e)}else{r(4,7,6,11,w);r(6,17,12,1,w);r(7,18,10,1,e);r(6,12,2,3,co);r(18,7,1,10,gl)}
        for(let y=8;y<17;y++)for(let x=D?10:6;x<18;x++){const q=g[y+dy][x];if(q&&q!==O&&q!==w&&q!=='#ffffff')g[y+dy][x]=melange(q,gl,.12)}
        F?(r(7,9,2,1,'#ffffff'),r(7,10,1,1,'#ffffff')):(r(15,9,2,1,'#ffffff'),r(16,10,1,1,'#ffffff'))}
    }
    if(c==='chevalier'){r(12,2,5,2,ac);r(11,4,3,3,ac);r(16,4,2,1,ac);r(7,6,10,1,co);r(5,7,14,10,co);r(6,17,12,1,s);r(7,8,3,1,C(co));if(F){r(7,12,10,2,O);pts('#ffffff',[9,12],[14,12]);r(11,7,2,4,s);r(11,15,2,2,s);pts(O,[9,16],[14,16])}if(D){r(13,12,6,2,O);pts('#ffffff',[15,12]);r(10,8,1,9,s);pts(O,[14,16],[16,16])}if(B)r(11,7,2,10,s)}
    if(c==='capuche'){r(8,5,8,1,co);r(6,6,12,2,co);if(B){r(5,7,14,11,co);r(6,18,12,1,s);r(11,7,1,10,s)}else if(F){r(5,8,2,9,co);r(17,8,2,9,co);r(6,8,12,1,s);r(6,17,12,1,co);r(7,18,10,1,s)}else{r(5,8,6,9,co);r(11,8,6,1,s);r(10,9,1,8,s);r(6,17,9,2,s)}}
    if(c==='pharaon'){r(7,6,10,1,co);r(6,7,12,3,co);if(B){r(5,9,14,5,co);r(4,14,16,6,co);for(const y of [9,12,15,18])r(y<14?5:4,y,y<14?14:16,1,ac)}else{const z=F?[4,17]:[4];for(const x of z){r(x,9,3,12,co);for(const y of [11,14,17,20])r(x,y,3,1,ac)}if(D){r(6,9,4,12,co);for(const y of [11,14,17,20])r(4,y,6,1,ac)}r(6,9,12,1,ac);F?r(11,6,2,3,'#ffd166'):r(16,6,2,3,'#ffd166')}}
  }
  function tete(){
    cheveux(true);
    if(k.espece==='robot'){
      if(k.coiffe==='aucun'){r(11,5,2,3,S(sk));r(11,3,2,2,ac)}
      if(!D){r(4,12,2,3,S(sk));r(18,12,2,3,S(sk))}
      r(6,8,12,10,sk);r(6,17,12,1,S(sk));r(7,9,4,1,C(sk));
      if(F){r(7,11,10,4,'#14213d');r(9,12,2,2,ac);r(13,12,2,2,ac);r(10,16,4,1,S(sk))}
      if(D){r(12,11,6,4,'#14213d');r(14,12,2,2,ac);r(8,12,2,3,S(sk))}
      if(B){r(9,11,6,4,S(sk));r(10,12,4,1,O);r(10,14,4,1,O)}
    }else{
      if(bete){if(!CACHE_CHEVEUX.includes(k.coiffe)&&k.coiffe!=='astro')forme(bete['o'+w],teintes.bete(p))}else if(F){r(5,13,1,2,sk);r(18,13,1,2,sk)}
      r(7,8,10,1,sk);r(6,9,12,8,sk);r(7,17,10,1,S(sk));visage();cheveux(false);
      if(D&&!bete&&!CACHE_CHEVEUX.includes(k.coiffe))r(10,13,2,2,sk),r(10,14,1,1,S(sk));
    }
    if(k.tenue==='bandes'&&k.espece==='humain'){r(6,10,12,1,ba);if(!F)r(6,13,D?6:12,1,ba);r(7,17,10,1,ba)}
    coiffe();
  }
  if(k.espece==='fantome'){
    dos(false);r(8,7,8,1,sk);r(7,8,10,1,sk);r(6,9,12,11,sk);r(5,20,14,7,sk);
    for(let x=5;x<19;x++){const b=((x+(pas===1?1:pas===2?3:0))>>1)%2;r(x,27,1,b?2:1,S(sk));}
    r(17,10,1,16,S(sk));
    if(F){r(8,12,2,4,O);r(14,12,2,4,O);pts('#ffffff',[8,12],[14,12]);r(11,17,2,2,O)}
    if(D){r(14,12,2,4,O);pts('#ffffff',[14,12]);r(16,17,1,2,O)}
    dos(true);
    if(D){if(k.objet!=='aucun'){objet(20,21);r(18,20,3,3,sk)}}else{const q=pas===2?1:0;r(3,19+q,3,3,sk);r(18,20-q,3,3,sk);if(k.objet!=='aucun')objet(20,21-q)}
    if(!['astro','capuche','pharaon','chevalier'].includes(k.coiffe)){dy=-1;coiffe();dy=0}
  }else if(k.espece==='monstre'){
    const a=pas===1?1:pas===2?-1:0,y=14+a;
    r(9,y,6,1,sk);r(7,y+1,10,1,sk);r(5,y+2,14,3,sk);r(4,y+5,16,28-y-5,sk);r(3,24,18,5,sk);r(4,29,16,1,S(sk));r(18,y+5,1,24-y,S(sk));r(6,y+3,1,4,C(sk));r(7,y+2,2,1,C(sk));
    if(k.coupe!=='aucun')for(const x of D?[9,16]:[6,16]){r(x,y-1,2,2,ch);r(x+(x<12?-1:1),y-3,2,2,ch)}
    if(F){for(const x of [7,13]){r(x,y+5,4,4,'#ffffff');r(x+(x<12?2:0),y+6,2,3,O)}r(8,y+11,8,2,'#7a1f2b');pts('#ffffff',[9,y+11],[14,y+11])}
    if(D){r(14,y+5,4,4,'#ffffff');r(16,y+6,2,3,O);r(14,y+11,6,2,'#7a1f2b');pts('#ffffff',[16,y+11])}
    if(B)pts(S(sk),[8,y+6],[9,y+6],[14,y+5],[15,y+5],[11,y+10],[12,y+10]);
    if(!['aucun','astro','capuche','pharaon','chevalier'].includes(k.coiffe)){dy=y-8;coiffe();dy=0}
  }else{corps();if(bob)D?r(9,17,6,1,ha):r(8,17,8,1,ha);dy=bob;tete();dy=0;if(tenu){const [x,y,m]=tenu;objet(x,y);r(x-1,y,2,2,m)}}
  const n=['fantome','monstre'].includes(k.espece)?0:RANGS[k.silhouette]||0, vide=()=>Array(24).fill(null);
  const etire=n>0?g.flatMap((l,y)=>y===20?[l,[...l]]:y===26?[l,[...l],[...l]]:[l]):n<0?[vide(),vide(),vide(),...g.filter((l,y)=>![20,25,26].includes(y))]:g;
  const s=habille(etire,p);
  return vue==='gauche'?s.map(l=>l.reverse()):s;
}
// place réellement occupée sur l'ensemble des costumes, en cases
function mesure(p){let h=99,b=0,g=24,d=0;for(const v of ['bas','haut','gauche','droite'])for(const n of [0,1,2])pixel(p,v,n).forEach((l,y)=>l.forEach((c,x)=>{if(c){h=Math.min(h,y);b=Math.max(b,y+1);g=Math.min(g,x);d=Math.max(d,x+1)}}));return {haut:h,bas:b,hauteur:b-h,largeur:d-g}}
// éléments du décor : o = {cat:'objets'|'vehicules'|'batiments', univers, nom, A, B, style, trait, rendu}
const CAT={objets:[16,16],vehicules:[24,16],batiments:[24,24]};
const source=(cat,u)=>cat==='objets'?OBJETS[u]:DECORS[cat][u];
const miroir=(t,l,oui)=>oui?`<g transform="translate(${l} 0) scale(-1 1)">${t}</g>`:t;
function objetPixel(o,inverse){const [L,H]=CAT[o.cat],g=Array.from({length:H},()=>Array(L).fill(null));FORMES.pixels(source(o.cat,o.univers)[o.nom].dp,o,(x,y,c)=>{if(x>0&&x<L-1&&y>0&&y<H-1)g[y][x]=c},L,H);const s=habille(g,o);return inverse?s.map(l=>l.reverse()):s}
const grille=g=>{let t='';g.forEach((l,y)=>{for(let x=0;x<l.length;){if(!l[x]){x++;continue}let n=1;while(l[x+n]===l[x])n++;t+=`<path fill="${l[x]}" d="M${x} ${y}h${n}v1h-${n}z"/>`;x+=n}});return `<svg xmlns="http://www.w3.org/2000/svg" width="${g[0].length*2}" height="${g.length*2}" viewBox="0 0 ${g[0].length} ${g.length}" shape-rendering="crispEdges">${t}</svg>`};
const objetLisse=(o,inverse)=>{const [L,H]=CAT[o.cat];return `<svg xmlns="http://www.w3.org/2000/svg" width="${L*2}" height="${H*2}" viewBox="0 0 ${L*4} ${H*4}">${miroir(habilleSVG(FORMES.svg(source(o.cat,o.univers)[o.nom].d,o),o),L*4,inverse)}</svg>`};
const objet=(o,inverse)=>o.style==='pixel'?grille(objetPixel(o,inverse)):objetLisse(o,inverse);
const mesureObjet=o=>{let h=99,b=0,g=99,d=0;objetPixel(o).forEach((l,y)=>l.forEach((c,x)=>{if(c){h=Math.min(h,y);b=Math.max(b,y+1);g=Math.min(g,x);d=Math.max(d,x+1)}}));return {haut:h,bas:b,hauteur:b-h,largeur:d-g}};
return {lisse,pixel,cadre,mesure,mesureObjet,objet,objetPixel,objetLisse,source,CAT,nuance,svg:(p,v,n)=>p.style==='pixel'?grille(pixel(p,v,n)):lisse(p,v,n)};
})();
if(typeof module!=='undefined')module.exports=DESSIN;
