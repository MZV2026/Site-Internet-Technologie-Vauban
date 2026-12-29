// Station animaux — webcam qui reconnaît les animaux et envoie leur numéro à la micro:bit.
// Elle remplace la HuskyLens. Tout se passe dans le navigateur : aucune image n'est envoyée sur Internet.
(function(){'use strict';
const $=i=>document.getElementById(i),BASE=document.currentScript.src.replace(/[^/]*$/,'');
// même ordre que ANIMAUX dans moteur.js
const NOMS=['Rien','Oiseau','Chat','Chien','Cheval','Mouton','Vache','Personne'],COCO={bird:1,cat:2,dog:3,horse:4,sheep:5,cow:6,person:7},SEUIL=0.55;
const VIDE=$('attente').textContent;
let modele=null,charge=null,source=null,flux=null,tourne=false,husky=false;
const dire=t=>{$('wcErr').textContent=t||'';};
const script=u=>new Promise((ok,ko)=>{const s=document.createElement('script');s.src=u;s.onload=ok;s.onerror=()=>ko(new Error('fichier introuvable'));document.head.appendChild(s);});
const charger=()=>charge=charge||(async()=>{if(!window.tf)await script(BASE+'webcam/tf.min.js');if(!window.cocoSsd)await script(BASE+'webcam/coco-ssd.min.js');modele=await cocoSsd.load({modelUrl:BASE+'webcam/model.json'});})().catch(e=>{charge=null;throw e;});
function lien(){const ok=VBMicrobit.relie();$('relier').hidden=ok||husky;$('lien').textContent=husky?'Ton programme utilise la HuskyLens : la webcam ne commande pas la carte.':ok?'✓ Reliée à la micro:bit':'La webcam n’est pas encore reliée à la micro:bit : téléverse ton programme.';}
// photo ramenée à 640 points au plus, sans la déformer
function reduire(im){const k=Math.min(1,640/Math.max(im.naturalWidth,im.naturalHeight)),c=document.createElement('canvas');c.width=Math.round(im.naturalWidth*k);c.height=Math.round(im.naturalHeight*k);c.getContext('2d').drawImage(im,0,0,c.width,c.height);return c;}
async function montrer(el){dire('');$('video').hidden=el!==$('video');$('photo').hidden=el!==$('photo');const s=source=el===$('photo')?reduire(el):el;$('attente').hidden=true;
 if(!modele){$('nom').textContent='Chargement…';try{await charger();}catch(e){if(source===s)dire('La reconnaissance n’a pas pu être chargée : vérifie la connexion Internet, puis réessaie.');$('nom').textContent='Rien';return;}}
 if(!tourne){tourne=true;boucle();}}
async function demarrer(){dire('');const b=$('wcGo');b.disabled=true;
 try{if(!navigator.mediaDevices)throw new Error('ce navigateur ne le permet pas');flux=await navigator.mediaDevices.getUserMedia({video:{width:{ideal:640},height:{ideal:480}}});const v=$('video');v.srcObject=flux;await v.play();b.textContent='Arrêter la webcam';montrer(v);}
 catch(e){flux=null;dire(e.name==='NotAllowedError'?'Webcam refusée : clique sur l’icône à gauche de l’adresse du site et autorise la caméra.':e.name==='NotFoundError'?'Aucune webcam trouvée : vérifie qu’elle est branchée.':e.name==='NotReadableError'?'La webcam est utilisée par un autre logiciel : ferme-le, puis réessaie.':'Webcam indisponible : '+e.message);}
 b.disabled=false;}
function arreter(){if(flux)flux.getTracks().forEach(t=>t.stop());flux=null;source=null;$('video').srcObject=null;$('video').hidden=$('photo').hidden=true;$('attente').hidden=false;$('attente').textContent=VIDE;$('wcGo').textContent='Démarrer la webcam';$('nom').textContent='Rien';const c=$('cadres');c.getContext('2d').clearRect(0,0,c.width,c.height);envoyer(0);}
const envoyer=id=>{if(!husky)VBMicrobit.envoyer('ID:'+id+'\n');};
async function boucle(){while(source){const s=source;
  try{if(s.tagName!=='VIDEO'||s.readyState>=2){const r=await modele.detect(s,20,SEUIL);if(s===source)traiter(r.filter(d=>COCO[d.class]),s);}}catch(e){console.error(e);dire('La reconnaissance s’est arrêtée : '+e.message);break;}
  await new Promise(r=>setTimeout(r,200));}
 tourne=false;}
// un animal passe avant une personne, puis le plus grand l'emporte (comme dans le programme pour la HuskyLens)
const poids=d=>d.bbox[2]*d.bbox[3]+(d.class==='person'?0:1e9);
function traiter(vus,s){const c=$('cadres'),W=c.width=s.videoWidth||s.width,H=c.height=s.videoHeight||s.height,g=c.getContext('2d'),t=Math.max(18,W/20);
 g.lineWidth=Math.max(3,W/160);g.font='700 '+t+'px "Fira Sans",Arial,sans-serif';g.textBaseline='top';
 const d=vus.sort((a,b)=>poids(b)-poids(a))[0],id=d?COCO[d.class]:0;
 vus.forEach(v=>{const [x,y,w,h]=v.bbox,n=NOMS[COCO[v.class]]+' '+Math.round(v.score*100)+' %',px=Math.max(0,x),py=Math.max(0,y);g.strokeStyle=g.fillStyle='#fecc00';g.strokeRect(x,y,w,h);g.fillRect(px,py,g.measureText(n).width+12,t+10);g.fillStyle='#2b211d';g.fillText(n,px+6,py+5);});
 if($('nom').textContent!==NOMS[id])$('nom').textContent=NOMS[id];envoyer(id);lien();if(id&&id<7&&Webcam.vu)Webcam.vu(id);}
$('wcGo').onclick=()=>flux?arreter():demarrer();
$('wcPhoto').onchange=e=>{const f=e.target.files[0];e.target.value='';if(!f)return;arreter();const im=$('photo');im.onerror=()=>dire('Cette photo ne peut pas être lue : essaie un fichier JPG ou PNG.');im.onload=()=>montrer(im);im.src=URL.createObjectURL(f);};
window.Webcam={lien,arreter,choisir(h){husky=h;lien();}};
})();
