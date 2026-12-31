// Barrière de parking — onglet « IA » : l'élève photographie ses plaques, entraîne l'IA, choisit les plaques autorisées, puis teste.
// La réponse envoyée à la carte est A (autorisée), R (refusée) ou 0 (pas de plaque).
(function(){'use strict';
const $=i=>document.getElementById(i),MAX_CAT=8,MAX_IMG=40,MINI=10;
let o=null,ia=null,flux=null,source=null,suivi=[],vu=null,numero=0,prise=null,entraine=false,dernier='',envoyeLe=0,derniereBande=null;
const toile=document.createElement('canvas'),err=t=>{$('camErr').textContent=t||'';},el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e;};
const coder=b=>{let t='';for(let i=0;i<b.length;i+=8192)t+=String.fromCharCode(...b.subarray(i,i+8192));return btoa(t);},decoder=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0)),coderF=f=>coder(new Uint8Array(f.buffer.slice(0))),decoderF=s=>new Float32Array(decoder(s).buffer);
const neuve=()=>({cat:[],seuil:90,modele:null,vues:{}});
// remet en ordre un travail enregistré ou ouvert depuis un fichier
function verifiee(d){const r=neuve();if(!d||!Array.isArray(d.cat))return r;r.cat=d.cat.slice(0,MAX_CAT).filter(c=>c&&typeof c.nom==='string').map(c=>({nom:c.nom.slice(0,14),autre:!!c.autre,ok:!!c.ok&&!c.autre,ex:(Array.isArray(c.ex)?c.ex:[]).filter(s=>typeof s==='string'&&Math.ceil(IA.L*IA.H/3)*4===s.length&&/^[A-Za-z0-9+/=]+$/.test(s)).slice(0,MAX_IMG)}));
 r.seuil=Math.max(50,Math.min(99,Number(d.seuil)||90));if(d.vues&&typeof d.vues==='object')r.vues={A:!!d.vues.A,R:!!d.vues.R};const m=d.modele;try{if(m&&m.K===r.cat.length&&Array.isArray(m.test)&&decoderF(m.a).length===IA.L*IA.H*24&&decoderF(m.b).length===24*m.K)r.modele={K:m.K,a:m.a,ab:m.ab,b:m.b,bb:m.bb,test:m.test.map(Number)};}catch(e){}return r;}
let pret=null,pretDe=null;function modele(){const m=ia&&ia.modele;if(!m)return null;if(pretDe!==m){pret={K:m.K,a:decoderF(m.a),ab:decoderF(m.ab),b:decoderF(m.b),bb:decoderF(m.bb)};pretDe=m;}return pret;}
const maj=()=>{o.changer();dessiner();};
const oublier=()=>{ia.modele=null;ia.vues={};vu=null;suivi=[];};  // les images ont changé : il faut réentraîner

// ---- image : webcam ou photo
function lireImage(s){const W0=s.videoWidth||s.width,H0=s.videoHeight||s.height,k=Math.min(1,800/Math.max(W0,H0)),W=toile.width=Math.round(W0*k),H=toile.height=Math.round(H0*k),g=toile.getContext('2d',{willReadFrequently:true});g.drawImage(s,0,0,W,H);return {r:IA.trouver(g.getImageData(0,0,W,H)),W,H};}
function cadrer(r,W,H){const c=$('cadres'),g=c.getContext('2d');c.width=W||1;c.height=H||1;if(!r)return;const z=r.zone,m=(z.y1-z.y0)*.35;g.lineWidth=Math.max(3,W/200);g.strokeStyle='#00c2cc';g.strokeRect(z.x0-m,z.y0-m,z.x1-z.x0+2*m,z.y1-z.y0+2*m);}
function bande(c,b){c.width=IA.L;c.height=IA.H;const g=c.getContext('2d'),d=g.createImageData(IA.L,IA.H);for(let i=0;i<IA.L*IA.H;i++){const v=b?b[i]:235;d.data[4*i]=d.data[4*i+1]=d.data[4*i+2]=v;d.data[4*i+3]=255;}g.putImageData(d,0,0);}
// décision sur les 5 dernières images : il faut 3 réponses identiques et sûres pour reconnaître une plaque ; sinon la plaque est « inconnue »
function decider(p){suivi.push(p);if(suivi.length>5)suivi.shift();const l=suivi.filter(Boolean);if(l.length<3){if(!suivi.slice(-3).some(Boolean))vu=null;return;}if(suivi.length<5)return;
 const n={};l.forEach(q=>{if(q.p>=ia.seuil/100)n[q.y]=(n[q.y]||0)+1;});const y=Object.keys(n).find(k=>n[k]>=3);vu={y:y==null?-1:+y};const q=reponse();if(o.verifie()&&ia.modele&&!ia.vues[q]&&q!=='0'){ia.vues[q]=true;maj();}}
const reponse=()=>!source||!vu||!ia.modele?'0':vu.y>=0&&ia.cat[vu.y]&&ia.cat[vu.y].ok?'A':'R';
const nomVu=()=>!vu?'':vu.y>=0&&ia.cat[vu.y]&&!ia.cat[vu.y].autre?ia.cat[vu.y].nom:'Inconnue';
async function boucle(n){while(source&&n===numero){try{if(!entraine&&(source.tagName!=='VIDEO'||source.readyState>=2)){const {r,W,H}=lireImage(source),m=modele();derniereBande=r&&r.bande;cadrer(r,W,H);bande($('vueIA'),derniereBande);$('vueTxt').textContent=r?'':'Aucune plaque repérée.';
   if(prise&&r)photographier(r.bande);let p=null;if(r&&m){const l=IA.predire(m,r.bande),y=l.indexOf(Math.max(...l));p={y,p:l[y],l};}barres(p);decider(p);resultat();}}
  catch(e){console.error(e);err('La lecture s’est arrêtée : '+e.message);return;}await new Promise(f=>setTimeout(f,110));}}
function lancer(s){source=s;suivi=[];vu=null;$('video').hidden=s!==$('video');$('cliche').hidden=s!==$('cliche');$('attente').hidden=true;boucle(++numero);dessiner();}
async function demarrer(){err('');const b=$('camGo');b.disabled=true;try{if(!navigator.mediaDevices)throw new Error('ce navigateur ne le permet pas');flux=await navigator.mediaDevices.getUserMedia({video:{width:{ideal:1280},height:{ideal:720}}});const v=$('video');v.srcObject=flux;await v.play();b.textContent='Arrêter la webcam';lancer(v);}
 catch(e){flux=null;err(e.name==='NotAllowedError'?'Webcam refusée : clique sur l’icône à gauche de l’adresse du site et autorise la caméra.':e.name==='NotFoundError'?'Aucune webcam trouvée : vérifie qu’elle est branchée.':e.name==='NotReadableError'?'La webcam est utilisée par un autre logiciel : ferme-le, puis réessaie.':'Webcam indisponible : '+e.message);}b.disabled=false;}
function arreter(){if(flux)flux.getTracks().forEach(t=>t.stop());flux=null;source=null;numero++;prise=null;vu=null;suivi=[];$('video').srcObject=null;$('video').hidden=$('cliche').hidden=true;$('attente').hidden=false;$('camGo').textContent='Démarrer la webcam';cadrer(null);bande($('vueIA'));$('vueTxt').textContent='';if(ia){barres(null);resultat();dessiner();}}
const ouvrirPhoto=f=>new Promise((ok,ko)=>{const im=new Image(),u=URL.createObjectURL(f);im.onload=()=>{const k=Math.min(1,1280/Math.max(im.naturalWidth,im.naturalHeight)),c=document.createElement('canvas');c.width=Math.round(im.naturalWidth*k);c.height=Math.round(im.naturalHeight*k);c.getContext('2d').drawImage(im,0,0,c.width,c.height);URL.revokeObjectURL(u);ok(c);};im.onerror=()=>ko(new Error('photo illisible'));im.src=u;});

// ---- 1. exemples et apprentissage
function photographier(b){const c=ia.cat[prise.i];if(!c){prise=null;return;}c.ex.push(coder(b));prise.n++;if(prise.n>=MINI||c.ex.length>=MAX_IMG)prise=null;oublier();maj();}
function prendre(i){err('');if(!flux){err('Démarre d’abord la webcam.');return;}if(prise){prise=null;dessiner();return;}const p=prise={i,n:0};dessiner();setTimeout(()=>{if(prise===p&&!p.n){prise=null;err('Aucune plaque repérée : approche-la, mets-la bien à plat et évite les reflets.');dessiner();}},6000);}
async function importer(i,fichiers){err('');let rate=0;for(const f of fichiers){const c=ia.cat[i];if(!c||c.ex.length>=MAX_IMG)break;try{const {r}=lireImage(await ouvrirPhoto(f));if(r)c.ex.push(coder(r.bande));else rate++;}catch(e){rate++;}}oublier();maj();if(rate)err(rate+(rate>1?' photos sans plaque repérée n’ont pas été gardées.':' photo sans plaque repérée n’a pas été gardée.'));}
async function apprendre(){if(entraine)return;err('');entraine=true;dessiner();const b=$('progres');b.hidden=false;const ex=ia.cat.flatMap((c,y)=>c.ex.map(s=>({b:decoder(s),y})));
 try{const m=await IA.entrainer(ex,ia.cat.length,async(f,j)=>{b.value=f;$('bilan').textContent='L’IA apprend… '+Math.round(j*100)+' % de bonnes réponses';});ia.modele={K:m.K,a:coderF(m.a),ab:coderF(m.ab),b:coderF(m.b),bb:coderF(m.bb),test:m.test};ia.vues={};suivi=[];vu=null;}catch(e){console.error(e);err('L’apprentissage a échoué : '+e.message);}
 entraine=false;b.hidden=true;maj();}
const assez=()=>ia.cat.length>1&&ia.cat.every(c=>c.ex.length>=MINI);

// ---- affichage
function dessiner(){if(!ia)return;const sec=o.verifie(),foc=document.activeElement&&document.activeElement.dataset?document.activeElement.dataset.f:'';
 $('categories').replaceChildren(...ia.cat.map((c,i)=>{const li=el('li',prise&&prise.i===i?'prend':''),t=el('div','tete');t.append(el('strong','',c.autre?'Autres plaques':c.nom),el('span','nb',c.ex.length+(c.ex.length>1?' images':' image')));
  const x=el('button','croix','×');x.type='button';x.dataset.f='x'+i;x.setAttribute('aria-label','Supprimer '+c.nom);x.onclick=()=>{if(c.ex.length&&!confirm('Supprimer « '+c.nom+' » et ses images ?'))return;prise=null;ia.cat.splice(i,1);oublier();maj();};t.append(x);
  const v=el('div','vignettes');c.ex.slice(-6).forEach(s=>{const q=el('canvas');bande(q,decoder(s));v.append(q);});
  const l=el('div','ligne'),p=el('button','',prise&&prise.i===i?'Stop ('+prise.n+' / '+MINI+')':'Prendre '+MINI+' images'),f=el('label','btn','Ajouter des photos'),q=el('input');p.type='button';p.dataset.f='p'+i;p.disabled=entraine||c.ex.length>=MAX_IMG||!!prise&&prise.i!==i;p.onclick=()=>prendre(i);q.type='file';q.multiple=true;q.accept='image/*';q.onchange=()=>importer(i,[...q.files]);f.append(q);l.append(p,f);li.append(t,v,l);
  if(sec&&!c.autre){const a=el('label','droit'),k=el('input');k.type='checkbox';k.checked=c.ok;k.dataset.f='d'+i;k.onchange=()=>{c.ok=k.checked;ia.vues={};suivi=[];maj();};a.append(k,' Autorisée à entrer');li.append(a);}else if(sec)li.append(el('p','droit','Toujours refusées : montre ici plusieurs plaques différentes.'));
  return li;}));
 if(foc){const f=$('categories').querySelector('[data-f="'+foc+'"]');if(f)f.focus();}
 $('ajoutAutres').hidden=!sec||ia.cat.some(c=>c.autre);$('ajout').hidden=ia.cat.length>=MAX_CAT;$('entrainer').disabled=!assez()||entraine;$('reglage').hidden=!sec;$('seuil').value=ia.seuil;$('seuilTxt').textContent=ia.seuil+' %';$('securite').hidden=!sec;
 if(!entraine)$('bilan').textContent=ia.modele?'✓ L’IA est entraînée. Contrôle : '+ia.modele.test[0]+' bonnes réponses sur '+ia.modele.test[1]+' images qu’elle n’avait jamais vues.':assez()?'L’IA n’a pas encore appris ces images.':'Il faut au moins 2 plaques, avec '+MINI+' images chacune.';
 resultat();}
let nbB='';function barres(p){const z=$('barres'),c=ia.modele?ia.cat:[],k=c.map(x=>x.nom).join('|');if(nbB!==k){nbB=k;z.replaceChildren(...c.map(x=>{const d=el('div','jauge'),i=el('i'),b=el('b','','0 %'),f=el('span','fond');f.append(i);d.append(el('span','',x.autre?'Autres':x.nom),f,b);return d;}));}
 [...z.children].forEach((d,i)=>{const v=p?Math.round(p.l[i]*100):0;d.querySelector('i').style.width=v+'%';d.querySelector('b').textContent=v+' %';});}
function resultat(){const p=$('lue'),n=ia.modele?nomVu():'',q=reponse(),t=!ia.modele?'L’IA ne sait encore rien':n||'Aucune plaque';if(p.textContent!==t)p.textContent=t;p.className='plaque'+(!n?' vide':n==='Inconnue'?' inconnue':/-/.test(n)?' blanche':'');
 const b=$('reponse'),x=q==='A'?'Plaque autorisée : ouvre':q==='R'?'Plaque refusée':'Pas de plaque';if(b.textContent!==x){b.textContent=x;b.className=q==='0'?'vide':q;}}
// la réponse part à chaque changement, puis toutes les secondes
function transmettre(){if(!o||!ia)return;const ok=o.reliee();$('relier').hidden=ok;$('lienCarte').textContent=ok?'✓ La carte est reliée : elle reçoit la réponse.':'La carte n’est pas reliée : la réponse sert seulement à l’essai à l’écran.';
 if(!ok){dernier='';return;}if(!source&&dernier!=='A'&&dernier!=='R')return;const q=reponse(),t=performance.now();if(q!==dernier||t-envoyeLe>1000){dernier=q;envoyeLe=t;o.envoyer(q);}}
function init(options){o=options;$('camGo').onclick=()=>flux?arreter():demarrer();bande($('vueIA'));
 $('camPhoto').onchange=async e=>{const f=e.target.files[0];e.target.value='';if(!f)return;arreter();err('');try{const p=await ouvrirPhoto(f),c=$('cliche');c.width=p.width;c.height=p.height;c.getContext('2d').drawImage(p,0,0);lancer(c);}catch(x){err('Cette photo ne peut pas être lue : essaie un fichier JPG ou PNG.');}};
 $('ajout').onsubmit=e=>{e.preventDefault();const n=$('nouvelle').value.trim().toUpperCase().slice(0,14);$('listeErr').textContent='';if(!n||ia.cat.some(c=>c.nom===n)){$('listeErr').textContent=n?'Cette plaque est déjà dans la liste.':'Écris le numéro de la plaque.';return;}ia.cat.push({nom:n,autre:false,ok:false,ex:[]});$('nouvelle').value='';oublier();maj();};
 $('ajoutAutres').onclick=()=>{ia.cat.push({nom:'AUTRES',autre:true,ok:false,ex:[]});oublier();maj();};
 $('entrainer').onclick=apprendre;$('seuil').oninput=()=>{ia.seuil=+$('seuil').value;$('seuilTxt').textContent=ia.seuil+' %';suivi=[];o.changer();};
 $('relier').onclick=async()=>{err('');try{await o.relier();}catch(e){err(e.name==='NotFoundError'?'Aucun port choisi : clique de nouveau et choisis la carte.':/open|use/i.test(e.message)?'Le port est occupé : ferme l’IDE Arduino, puis réessaie.':'Liaison impossible : '+e.message);}};
 setInterval(transmettre,200);}
window.AtelierIA={init,verifiee,neuve,MINI,ouvrir:d=>{if(ia!==d){ia=d;pretDe=null;nbB='';}dessiner();barres(null);},arreter,active:()=>!!source&&!!ia&&!!ia.modele,nom:nomVu,reponse,assez};
})();
