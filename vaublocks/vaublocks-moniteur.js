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
function recevoir(ligne){ligne=ligne.replace(/\r$/,'');if(M.pause)return;const t=(performance.now()-M.t0)/1000;
 M.lignes.push(ligne);if(M.lignes.length>MAX_LIGNES)M.lignes.splice(0,M.lignes.length-MAX_LIGNES);
 for(const [nom,v] of analyser(ligne)){if(!isFinite(v))continue;const s=serie(nom);s.pts.push([t,v]);if(s.pts.length>MAX_POINTS)s.pts.splice(0,s.pts.length-MAX_POINTS);}
 M.ecoute.forEach(f=>{try{f(ligne);}catch(e){}});aDessiner();}

// --- liaison série
async function ouvrir(port,baud){if(M.ouvert)await fermer();
 if(window.VBPont&&VBPont.connected&&VBPont.connected())await VBPont.disconnect();
 baud=baud||+($('monBaud')&&$('monBaud').value)||9600;
 await port.open({baudRate:baud});M.port=port;M.ouvert=true;M.reste='';M.t0=performance.now();
 M.series.forEach(s=>s.pts=[]);etat();boucle();}
async function boucle(){const dec=new TextDecoder();
 while(M.ouvert&&M.port&&M.port.readable){M.lecteur=M.port.readable.getReader();
  try{for(;;){const {value,done}=await M.lecteur.read();if(done)break;
    const txt=M.reste+dec.decode(value,{stream:true});const parts=txt.split('\n');M.reste=parts.pop();parts.forEach(recevoir);
    if(M.reste.length>2000){recevoir(M.reste);M.reste='';}}}
  catch(e){if(M.ouvert){M.ouvert=false;etat('Liaison coupée (carte débranchée ?)');}}
  finally{try{M.lecteur.releaseLock();}catch(e){}M.lecteur=null;}}
}
async function fermer(){if(!M.port){M.ouvert=false;etat();return;}M.ouvert=false;
 try{if(M.lecteur)await M.lecteur.cancel();}catch(e){}
 for(let i=0;i<20&&M.lecteur;i++)await new Promise(r=>setTimeout(r,20));
 try{await M.port.close();}catch(e){}M.port=null;etat();}

// --- affichage
let rafPrevu=false;function aDessiner(){if(rafPrevu)return;rafPrevu=true;requestAnimationFrame(()=>{rafPrevu=false;dessiner();});}
function etat(msg){const b=$('monOuvrir');if(!b)return;b.textContent=M.ouvert?'■ Fermer le moniteur':'▶ Ouvrir le moniteur';b.classList.toggle('on',M.ouvert);
 $('monEtat').textContent=msg||(M.ouvert?'Connecté à la carte ('+($('monBaud').value)+' bauds)':'Moniteur fermé');$('moniteur').classList.toggle('actif',M.ouvert);}
function dessiner(){const box=$('moniteur');if(!box)return;
 if(M.vue==='texte'){const pre=$('monTexte');const bas=pre.scrollHeight-pre.scrollTop-pre.clientHeight<30;pre.textContent=M.lignes.join('\n')||(M.ouvert?'(en attente de données…)':'Ouvre le moniteur pour voir ce que la carte envoie.');if(bas)pre.scrollTop=pre.scrollHeight;return;}
 const cv=$('monCourbe'),dpr=window.devicePixelRatio||1,W=cv.clientWidth,H=cv.clientHeight;if(!W||!H)return;
 if(cv.width!==Math.round(W*dpr)||cv.height!==Math.round(H*dpr)){cv.width=Math.round(W*dpr);cv.height=Math.round(H*dpr);}
 const g=cv.getContext('2d');g.setTransform(dpr,0,0,dpr,0,0);g.clearRect(0,0,W,H);g.font='11px system-ui,sans-serif';
 const ser=[...M.series.values()].filter(s=>s.pts.length&&!s.cache);
 let tMax=0;M.series.forEach(s=>{if(s.pts.length)tMax=Math.max(tMax,s.pts[s.pts.length-1][0]);});
 const fen=M.fenetre,tMin=fen?Math.max(0,tMax-fen):0,tHaut=fen?Math.max(tMin+fen,tMax):Math.max(tMax,1);
 let yMin=Infinity,yMax=-Infinity;
 if($('mon1023').checked){yMin=0;yMax=1023;}else ser.forEach(s=>s.pts.forEach(([t,v])=>{if(t>=tMin){if(v<yMin)yMin=v;if(v>yMax)yMax=v;}}));
 const leg=$('monLegende');leg.innerHTML='';
 M.series.forEach(s=>{const d=s.pts[s.pts.length-1],b=document.createElement('button');b.type='button';b.className='monleg'+(s.cache?' off':'');b.title='Afficher / masquer cette courbe';
  b.innerHTML='<i style="background:'+s.coul+'"></i>'+s.nom.replace(/[<&]/g,c=>c==='<'?'&lt;':'&amp;')+' : <b>'+(d?fmt(d[1]):'–')+'</b>';b.onclick=()=>{s.cache=!s.cache;aDessiner();};leg.appendChild(b);});
 const L=46,R=18,T=10,B=24,pw=W-L-R,ph=H-T-B;
 g.fillStyle='#fff';g.fillRect(L,T,pw,ph);
 if(!ser.length||!isFinite(yMin)){g.fillStyle='#8a7b72';g.textAlign='center';g.fillText(M.ouvert?'En attente de valeurs… (bloc « afficher sur le moniteur série »)':'Ouvre le moniteur pour tracer les valeurs envoyées par la carte.',L+pw/2,T+ph/2);return;}
 if(yMax-yMin<1e-9){yMin-=1;yMax+=1;}const pas=joli((yMax-yMin)/5);yMin=Math.floor(yMin/pas)*pas;yMax=Math.ceil(yMax/pas)*pas;
 const X=t=>L+(t-tMin)/(tHaut-tMin)*pw,Y=v=>T+ph-(v-yMin)/(yMax-yMin)*ph;
 g.strokeStyle='#eee6dd';g.fillStyle='#8a7b72';g.lineWidth=1;g.textAlign='right';g.textBaseline='middle';
 for(let v=yMin;v<=yMax+pas/2;v+=pas){const y=Math.round(Y(v))+.5;g.beginPath();g.moveTo(L,y);g.lineTo(L+pw,y);g.stroke();g.fillText(fmt(v),L-5,y);}
 const pt=joli((tHaut-tMin)/6);g.textAlign='center';g.textBaseline='top';
 for(let t=Math.ceil(tMin/pt)*pt;t<=tHaut+1e-9;t+=pt){const x=Math.round(X(t))+.5;g.beginPath();g.moveTo(x,T);g.lineTo(x,T+ph);g.stroke();g.fillText(fmt(t)+' s',x,T+ph+5);}
 g.save();g.beginPath();g.rect(L,T,pw,ph);g.clip();g.lineWidth=2;g.lineJoin='round';
 ser.forEach(s=>{g.strokeStyle=s.coul;g.beginPath();let first=true;for(const [t,v] of s.pts){if(t<tMin)continue;const x=X(t),y=Y(v);if(first){g.moveTo(x,y);first=false;}else g.lineTo(x,y);}g.stroke();});
 g.restore();g.strokeStyle='#d8ccc1';g.strokeRect(L+.5,T+.5,pw-1,ph-1);}
function joli(x){if(!(x>0))return 1;const p=Math.pow(10,Math.floor(Math.log10(x))),f=x/p;return (f<=1?1:f<=2?2:f<=5?5:10)*p;}
function fmt(v){return Math.abs(v)>=100||Number.isInteger(v)?String(Math.round(v*100)/100):String(+v.toFixed(2));}

function exporterCSV(){const noms=[...M.series.keys()];if(!noms.length)return;const lignes=['temps (s);'+noms.join(';')];
 const tous=[];M.series.forEach((s,nom)=>s.pts.forEach(([t,v])=>tous.push([t,nom,v])));tous.sort((a,b)=>a[0]-b[0]);
 tous.forEach(([t,nom,v])=>{const c=noms.map(n=>n===nom?String(v).replace('.',','):'');lignes.push(t.toFixed(2).replace('.',',')+';'+c.join(';'));});
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob(['\ufeff'+lignes.join('\r\n')],{type:'text/csv'}));a.download='mesures-vaublocks.csv';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2000);}

function vue(v){M.vue=v;$('monTexte').hidden=v!=='texte';$('monGraphe').hidden=v!=='courbe';
 document.querySelectorAll('#moniteur [data-vue]').forEach(b=>b.classList.toggle('sel',b.dataset.vue===v));aDessiner();}

function attacher(){const box=$('moniteur');if(!box)return;
 $('monOuvrir').onclick=async()=>{if(M.ouvert){await fermer();return;}
  if(!navigator.serial){etat('Moniteur possible seulement dans Chrome ou Edge sur ordinateur');return;}
  try{const port=window.VBTeleverser?await VBTeleverser.choisirPort():await navigator.serial.requestPort();await ouvrir(port);}
  catch(e){etat(e&&e.name==='NotFoundError'?'Aucun port choisi':/open|in use|already/i.test(e&&e.message||'')?'Port occupé : ferme l’IDE Arduino ou le pupitre du mode Scène':'Ouverture impossible : '+(e&&e.message||e));}};
 document.querySelectorAll('#moniteur [data-vue]').forEach(b=>b.onclick=()=>vue(b.dataset.vue));
 $('monEffacer').onclick=()=>{M.lignes=[];M.series.clear();M.t0=performance.now();aDessiner();};
 $('monPause').onclick=()=>{M.pause=!M.pause;$('monPause').textContent=M.pause?'▶ Reprendre':'⏸ Pause';$('monPause').classList.toggle('on',M.pause);};
 $('monFenetre').onchange=e=>{M.fenetre=+e.target.value;aDessiner();};$('mon1023').onchange=aDessiner;
 $('monCSV').onclick=exporterCSV;
 $('monAgrandir').onclick=()=>{const g=box.classList.toggle('grand');$('monAgrandir').textContent=g?'✕ Réduire':'⛶ Agrandir';aDessiner();};
 $('monBaud').onchange=async()=>{if(M.ouvert){const p=M.port;await fermer();try{await ouvrir(p);}catch(e){etat('Réouverture impossible');}}};
 if(window.ResizeObserver)new ResizeObserver(aDessiner).observe($('monGraphe'));
 vue('texte');etat();}

window.VBMoniteur={ouvrir,fermer,ouvert:()=>M.ouvert,port:()=>M.port,analyser,attacher,vue,
 ecouter:f=>M.ecoute.push(f),series:()=>[...M.series.values()].map(s=>({nom:s.nom,n:s.pts.length,derniere:s.pts.length?s.pts[s.pts.length-1][1]:null}))};
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',attacher);else attacher();
})();
