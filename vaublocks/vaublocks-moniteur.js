// VAUBLOCKS — moniteur série et traceur de courbes intégrés (Web Serial, Chrome / Edge).
// Remplace le moniteur et le traceur série de l'IDE Arduino : les élèves n'ont plus besoin de l'IDE.
// Il se ferme tout seul pendant un téléversement puis se rouvre (voir index.html).
(function(){'use strict';
const $=id=>document.getElementById(id);
const COULEURS=['#008e96','#e8743b','#6a4c93','#2e9e4f','#c62828','#1f6fb4','#b8860b','#d63384'];
const MAX_LIGNES=400,MAX_POINTS=6000;
const M={port:null,lecteur:null,ouvert:false,pause:false,vue:'texte',fenetre:30,t0:0,lignes:[],series:new Map(),reste:'',ecoute:[]};

// --- lecture d'une ligne : « Luminosité : 350 », « a=1, b=2 », ou « 350 » / « 12 34 » (comme le traceur de l'IDE)
function analyser(ligne){const out=[];const re=/([A-Za-zÀ-ÿ_][^:=;,\t]*?)\s*[:=]\s*(-?\d+(?:[.,]\d+)?)/g;let m;
 while((m=re.exec(ligne)))out.push([m[1].trim(),parseFloat(m[2].replace(',','.'))]);
 if(!out.length){const nb=ligne.match(/-?\d+(?:\.\d+)?/g);if(nb&&/^[\s\d.,;\t-]+$/.test(ligne))nb.forEach((v,i)=>out.push([nb.length>1?'valeur '+(i+1):'valeur',parseFloat(v)]));}
 return out;}
function serie(nom){let s=M.series.get(nom);if(!s){s={nom,pts:[],coul:COULEURS[M.series.size%COULEURS.length]};M.series.set(nom,s);}return s;}
function recevoir(ligne){ligne=ligne.replace(/\r$/,'');if(M.premiere){M.premiere=false;if(performance.now()-M.t0<2500)return;}if(M.pause)return;const t=(performance.now()-M.t0)/1000;
 M.lignes.push(ligne);if(M.lignes.length>MAX_LIGNES)M.lignes.splice(0,M.lignes.length-MAX_LIGNES);
 for(const [nom,v] of analyser(ligne)){if(!isFinite(v))continue;const s=serie(nom);s.pts.push([t,v]);if(s.pts.length>MAX_POINTS)s.pts.splice(0,s.pts.length-MAX_POINTS);}
 M.ecoute.forEach(f=>{try{f(ligne);}catch(e){}});aDessiner();}

// --- liaison série
async function ouvrir(port,baud){if(M.ouvert)await fermer();
 if(window.VBPont&&VBPont.connected&&VBPont.connected())await VBPont.disconnect();
 baud=baud||+($('monBaud')&&$('monBaud').value)||9600;
 await port.open({baudRate:baud});M.port=port;M.ouvert=true;M.reste='';M.t0=performance.now();M.premiere=true;
 M.series.clear();M.lignes=[];etat();aDessiner();boucle();}
async function boucle(){const dec=new TextDecoder();
 while(M.ouvert&&M.port&&M.port.readable){M.lecteur=M.port.readable.getReader();
  try{for(;;){const {value,done}=await M.lecteur.read();if(done)break;
    const txt=M.reste+dec.decode(value,{stream:true});const parts=txt.split('\n');M.reste=parts.pop();parts.forEach(recevoir);
    if(M.reste.length>2000){recevoir(M.reste);M.reste='';}}}
  catch(e){if(M.ouvert&&!/Break|Framing|Parity|BufferOverrun/.test(e&&e.name||'')){M.ouvert=false;try{await M.port.close();}catch(x){}M.port=null;etat('Liaison coupée : carte débranchée ? Clique sur « Lire la carte » pour reprendre.');}}
  finally{try{M.lecteur&&M.lecteur.releaseLock();}catch(e){}M.lecteur=null;}}
}
async function fermer(){if(!M.port){M.ouvert=false;etat();return;}M.ouvert=false;
 try{if(M.lecteur)await M.lecteur.cancel();}catch(e){}
 for(let i=0;i<20&&M.lecteur;i++)await new Promise(r=>setTimeout(r,20));
 try{await M.port.close();}catch(e){}M.port=null;etat();}

// envoi d'un court message à la carte (ex. page des missions : réponse de la webcam)
async function ecrire(txt){if(!M.ouvert||!M.port||!M.port.writable||M.port.writable.locked)return false;const w=M.port.writable.getWriter();try{await w.write(new TextEncoder().encode(txt));return true;}catch(e){return false;}finally{w.releaseLock();}}

// --- affichage
let rafPrevu=false;function aDessiner(){if(rafPrevu)return;rafPrevu=true;requestAnimationFrame(()=>{rafPrevu=false;dessiner();});}
function etat(msg){const b=$('monOuvrir');if(!b)return;b.textContent=M.ouvert?'■ Arrêter la lecture':'▶ Lire la carte';b.classList.toggle('on',M.ouvert);
 $('monEtat').textContent=msg||(M.ouvert?'Lecture en cours ('+($('monBaud').value)+' bauds)':'Lecture arrêtée');$('moniteur').classList.toggle('actif',M.ouvert);}
function dessiner(){const box=$('moniteur');if(!box)return;
 if(M.vue==='texte'){const pre=$('monTexte');const bas=pre.scrollHeight-pre.scrollTop-pre.clientHeight<30;pre.textContent=M.lignes.join('\n')||(M.ouvert?'(en attente de données…)':'Clique sur « Lire la carte » pour voir ce que la carte envoie.');if(bas)pre.scrollTop=pre.scrollHeight;return;}
 const cv=$('monCourbe'),dpr=window.devicePixelRatio||1,W=cv.clientWidth,H=cv.clientHeight;if(!W||!H)return;
 if(cv.width!==Math.round(W*dpr)||cv.height!==Math.round(H*dpr)){cv.width=Math.round(W*dpr);cv.height=Math.round(H*dpr);}
 const g=cv.getContext('2d');g.setTransform(dpr,0,0,dpr,0,0);g.clearRect(0,0,W,H);g.font='11px system-ui,sans-serif';
 const ser=[...M.series.values()].filter(s=>s.pts.length&&!s.cache);
 let tMax=0;M.series.forEach(s=>{if(s.pts.length)tMax=Math.max(tMax,s.pts[s.pts.length-1][0]);});
 const fen=M.fenetre,tMin=fen?Math.max(0,tMax-fen):0,tHaut=fen?Math.max(tMin+fen,tMax):Math.max(tMax,1);
 let yMin=Infinity,yMax=-Infinity;
 const logique=ser.length&&ser.every(s=>s.pts.every(p=>p[1]===0||p[1]===1));
 if($('mon1023').checked){yMin=0;yMax=1023;}else if(logique){yMin=0;yMax=1;}else ser.forEach(s=>s.pts.forEach(([t,v])=>{if(t>=tMin){if(v<yMin)yMin=v;if(v>yMax)yMax=v;}}));
 const leg=$('monLegende');leg.innerHTML='';
 M.series.forEach(s=>{const d=s.pts[s.pts.length-1],b=document.createElement('button');b.type='button';b.className='monleg'+(s.cache?' off':'');b.title='Afficher / masquer cette courbe';
  b.innerHTML='<i style="background:'+s.coul+'"></i>'+s.nom.replace(/[<&]/g,c=>c==='<'?'&lt;':'&amp;')+' : <b>'+(d?fmt(d[1]):'–')+'</b>';b.onclick=()=>{s.cache=!s.cache;aDessiner();};leg.appendChild(b);});
 const L=logiqueAxe(ser)?54:46,R=18,T=10,B=24,pw=W-L-R,ph=H-T-B;
 g.fillStyle='#fff';g.fillRect(L,T,pw,ph);
 if(!ser.length||!isFinite(yMin)){g.fillStyle='#8a7b72';g.textAlign='center';g.fillText(M.ouvert?'En attente de valeurs… (bloc « afficher sur le moniteur série »)':'Clique sur « Lire la carte » pour tracer les valeurs envoyées par la carte.',L+pw/2,T+ph/2);return;}
 if(!logique&&!$('mon1023').checked){const entiers=ser.every(s=>s.pts.every(p=>Number.isInteger(p[1]))),mini=Math.max(0.1*Math.max(Math.abs(yMin),Math.abs(yMax)),entiers?10:0.5);
  if(yMax-yMin<mini){const c=(yMax+yMin)/2;yMin=c-mini/2;yMax=c+mini/2;if(yMin<0&&Math.min(...ser.map(s=>Math.min(...s.pts.map(p=>p[1]))))>=0){yMax-=yMin;yMin=0;}}}let pas;if(logique){pas=1;yMin=-0.15;yMax=1.15;}else{pas=joli((yMax-yMin)/5);yMin=Math.floor(yMin/pas)*pas;yMax=Math.ceil(yMax/pas)*pas;}
 const X=t=>L+(t-tMin)/(tHaut-tMin)*pw,Y=v=>T+ph-(v-yMin)/(yMax-yMin)*ph;
 g.strokeStyle='#eee6dd';g.fillStyle='#8a7b72';g.lineWidth=1;g.textAlign='right';g.textBaseline='middle';
 for(let v=logique?0:yMin;v<=(logique?1:yMax)+pas/2;v+=pas){const y=Math.round(Y(v))+.5;g.beginPath();g.moveTo(L,y);g.lineTo(L+pw,y);g.stroke();g.fillText(logique?(v?'1 vrai':'0 faux'):fmt(v),L-5,y);}
 const pt=joli((tHaut-tMin)/6);g.textAlign='center';g.textBaseline='top';
 for(let t=Math.ceil(tMin/pt)*pt;t<=tHaut+1e-9;t+=pt){const x=Math.round(X(t))+.5;g.beginPath();g.moveTo(x,T);g.lineTo(x,T+ph);g.stroke();g.fillText(fmt(t)+' s',x,T+ph+5);}
 g.save();g.beginPath();g.rect(L,T,pw,ph);g.clip();g.lineWidth=2;g.lineJoin='round';
 ser.forEach(s=>{g.strokeStyle=s.coul;g.beginPath();let first=true,py=0;for(const [t,v] of s.pts){if(t<tMin)continue;const x=X(t),y=Y(v);if(first){g.moveTo(x,y);first=false;}else{if(logique)g.lineTo(x,py);g.lineTo(x,y);}py=y;}g.stroke();});
 g.restore();g.strokeStyle='#d8ccc1';g.strokeRect(L+.5,T+.5,pw-1,ph-1);}
function logiqueAxe(ser){return ser.length&&!$('mon1023').checked&&ser.every(s=>s.pts.every(p=>p[1]===0||p[1]===1));}
function joli(x){if(!(x>0))return 1;const p=Math.pow(10,Math.floor(Math.log10(x))),f=x/p;return (f<=1?1:f<=2?2:f<=5?5:10)*p;}
function fmt(v){return Math.abs(v)>=100||Number.isInteger(v)?String(Math.round(v*100)/100):String(+v.toFixed(2));}

function exporterCSV(){const noms=[...M.series.keys()];if(!noms.length)return;const lignes=['temps (s);'+noms.join(';')];
 const tous=[];M.series.forEach((s,nom)=>s.pts.forEach(([t,v])=>tous.push([t,nom,v])));tous.sort((a,b)=>a[0]-b[0]);
 tous.forEach(([t,nom,v])=>{const c=noms.map(n=>n===nom?String(v).replace('.',','):'');lignes.push(t.toFixed(2).replace('.',',')+';'+c.join(';'));});
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob(['\ufeff'+lignes.join('\r\n')],{type:'text/csv'}));a.download='mesures-vaublocks.csv';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2000);}

function vue(v){M.vue=v;$('monTexte').hidden=v!=='texte';$('monGraphe').hidden=v!=='courbe';
 document.querySelectorAll('#moniteur [data-vue]').forEach(b=>b.classList.toggle('sel',b.dataset.vue===v));aDessiner();}

let place=null;
function disposition(d){const box=$('moniteur');
 if(document.fullscreenElement&&d!=='plein'){try{document.exitFullscreen();}catch(e){}}
 if(d!=='dock'&&!place){place=document.createComment('moniteur');box.parentNode.insertBefore(place,box);document.body.appendChild(box);}
 if(d==='dock'&&place){place.parentNode.insertBefore(box,place);place.remove();place=null;}
 box.classList.toggle('fenetre',d==='fenetre');box.classList.toggle('plein',d==='plein');box.style.cssText='';
 if(d==='fenetre'){let pos=null;try{pos=JSON.parse(localStorage.getItem('vb-mon-pos')||'null');}catch(e){}
  const w=Math.min(760,innerWidth-40),h=Math.min(480,innerHeight-60);box.style.width=w+'px';box.style.height=h+'px';
  box.style.left=(pos?pos[0]:Math.max(10,innerWidth-w-30)+'px');box.style.top=(pos?pos[1]:'70px');}
 if(d==='plein'&&box.requestFullscreen){box.requestFullscreen().catch(()=>{});}
 $('monFenetre2').hidden=d==='fenetre';$('monPlein').hidden=d==='plein';$('monRanger').hidden=d==='dock';aDessiner();}
function attacher(){const box=$('moniteur');if(!box)return;
 $('monOuvrir').onclick=async()=>{if(M.ouvert){await fermer();return;}
  if(document.body.dataset.carte==='microbit'&&window.VBMicrobit){try{await ouvrir(VBMicrobit.port,115200);}catch(e){etat(VBMicrobit.expliquer(e));}return;}
  if(!navigator.serial){etat('Moniteur possible seulement dans Chrome ou Edge sur ordinateur');return;}
  try{const port=window.VBTeleverser?await VBTeleverser.choisirPort():await navigator.serial.requestPort();await ouvrir(port);}
  catch(e){etat(e&&e.name==='NotFoundError'?'Aucun port choisi':/open|in use|already/i.test(e&&e.message||'')?'Port occupé : ferme l’IDE Arduino ou le pupitre du mode Scène':'Ouverture impossible : '+(e&&e.message||e));}};
 document.querySelectorAll('#moniteur [data-vue]').forEach(b=>b.onclick=()=>vue(b.dataset.vue));
 $('monEffacer').onclick=()=>{M.lignes=[];M.series.clear();M.t0=performance.now();aDessiner();};
 $('monPause').onclick=()=>{M.pause=!M.pause;$('monPause').textContent=M.pause?'▶ Reprendre':'⏸ Pause';$('monPause').classList.toggle('on',M.pause);};
 $('monFenetre').onchange=e=>{M.fenetre=+e.target.value;aDessiner();};$('mon1023').onchange=aDessiner;
 $('monCSV').onclick=exporterCSV;
 $('monFenetre2').onclick=()=>disposition('fenetre');$('monPlein').onclick=()=>disposition('plein');$('monRanger').onclick=()=>disposition('dock');
 document.addEventListener('fullscreenchange',()=>{if(!document.fullscreenElement&&box.classList.contains('plein'))disposition('dock');});
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&box.classList.contains('plein')&&!document.fullscreenElement)disposition('dock');});
 // déplacer la fenêtre par sa barre de titre
 $('monTitre').addEventListener('pointerdown',e=>{if(!box.classList.contains('fenetre'))return;const r=box.getBoundingClientRect(),dx=e.clientX-r.left,dy=e.clientY-r.top;$('monTitre').setPointerCapture(e.pointerId);
  const bouge=ev=>{box.style.left=Math.min(innerWidth-80,Math.max(0,ev.clientX-dx))+'px';box.style.top=Math.min(innerHeight-40,Math.max(0,ev.clientY-dy))+'px';};
  const fin=()=>{$('monTitre').removeEventListener('pointermove',bouge);$('monTitre').removeEventListener('pointerup',fin);try{localStorage.setItem('vb-mon-pos',JSON.stringify([box.style.left,box.style.top]));}catch(x){}};
  $('monTitre').addEventListener('pointermove',bouge);$('monTitre').addEventListener('pointerup',fin);e.preventDefault();});
 $('monBaud').onchange=async()=>{if(M.ouvert){const p=M.port;await fermer();try{await ouvrir(p);}catch(e){etat('Réouverture impossible');}}};
 if(window.ResizeObserver)new ResizeObserver(aDessiner).observe($('monGraphe'));
 vue('texte');etat();}

window.VBMoniteur={ouvrir,fermer,ecrire,ouvert:()=>M.ouvert,port:()=>M.port,analyser,attacher,vue,disposition,
 ecouter:f=>M.ecoute.push(f),series:()=>[...M.series.values()].map(s=>({nom:s.nom,n:s.pts.length,derniere:s.pts.length?s.pts[s.pts.length-1][1]:null}))};
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',attacher);else attacher();
})();
