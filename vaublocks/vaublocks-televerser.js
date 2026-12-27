// VAUBLOCKS — téléversement transparent : compilation par le serveur VAUBLOCKS, puis envoi du .hex à la carte
// par le câble USB (Web Serial, Chrome ou Edge) avec le protocole du chargeur d'amorçage de l'Arduino (STK500 v1).
// Aucune bibliothèque externe. Serveur : vaublocks/serveur-compilation/.
(function(){
'use strict';
const BAUDS={uno:115200,nano:115200,nano_old:57600};
const PAGE=128;   // ATmega328P : pages de 128 octets
const sleep=ms=>new Promise(r=>setTimeout(r,ms));

// fichier Intel HEX → image mémoire (octets 0 à fin)
function lireHex(txt){const mem=new Uint8Array(32768);mem.fill(0xff);let fin=0,base=0;
 for(const l0 of txt.split(/\r?\n/)){const l=l0.trim();if(!l)continue;if(l[0]!==':')throw new Error('fichier .hex illisible');
  const o=[];for(let i=1;i<l.length;i+=2)o.push(parseInt(l.substr(i,2),16));const n=o[0],adr=(o[1]<<8)|o[2],type=o[3];
  if((o.reduce((a,b)=>a+b,0)&0xff)!==0)throw new Error('fichier .hex abîmé (somme de contrôle)');
  if(type===0){for(let i=0;i<n;i++){const a=base+adr+i;if(a>=mem.length)throw new Error('programme trop gros pour la carte');mem[a]=o[4+i];fin=Math.max(fin,a+1);}}
  else if(type===2)base=((o[4]<<8)|o[5])<<4;else if(type===4)base=((o[4]<<8)|o[5])<<16;else if(type===1)break;}
 return mem.subarray(0,fin);}

// lecture des réponses de la carte octet par octet
function lecteur(port){const buf=[];let fini=false,att=null;const rd=port.readable.getReader();
 (async()=>{try{for(;;){const {value,done}=await rd.read();if(done)break;for(const b of value)buf.push(b);if(att)att();}}catch(e){}fini=true;if(att)att();})();
 return {async lire(n,ms){const t0=performance.now();while(buf.length<n){if(fini)throw new Error('liaison coupée');const reste=ms-(performance.now()-t0);if(reste<=0)throw new Error('pas de réponse de la carte');
   await new Promise(r=>{att=r;setTimeout(r,Math.min(reste,50));});att=null;}return buf.splice(0,n);},
  vider(){buf.length=0;},async fermer(){try{await rd.cancel();}catch(e){}try{rd.releaseLock();}catch(e){}}};}

async function cmd(w,r,octets,nRep,ms){await w.write(new Uint8Array(octets));const rep=await r.lire(2+(nRep||0),ms||600);
 if(rep[0]!==0x14||rep[rep.length-1]!==0x10)throw new Error('réponse inattendue de la carte');return rep.slice(1,1+(nRep||0));}

// envoi d'une image mémoire à la carte (chargeur optiboot / ATmegaBOOT)
// Une tentative = ouverture, redémarrage, synchronisation, écriture, relecture. En cas de raté (réponse perdue,
// programme précédent qui écrit sur la liaison série…), on recommence depuis le redémarrage, jusqu'à 3 fois.
async function tentative(port,image,carte,progres){const baud=BAUDS[carte]||115200;await port.open({baudRate:baud});
 const w=port.writable.getWriter(),r=lecteur(port);let etape='redémarrage';
 try{
  // redémarrage de la carte (DTR) : le chargeur d'amorçage écoute pendant environ une seconde
  await port.setSignals({dataTerminalReady:false,requestToSend:false});await sleep(250);await port.setSignals({dataTerminalReady:true,requestToSend:true});await sleep(50);
  etape='synchronisation';let ok=false;
  for(let k=0;k<15&&!ok;k++){r.vider();try{await cmd(w,r,[0x30,0x20],0,200);ok=true;}catch(e){await sleep(20);}}
  if(!ok){const err=new Error('la carte ne répond pas');err.sync=true;throw err;}
  // deux synchronisations de plus, après avoir vidé les réponses en retard : les échanges restent bien alignés
  await sleep(40);r.vider();await cmd(w,r,[0x30,0x20],0,300);await cmd(w,r,[0x30,0x20],0,300);
  etape='lecture de la signature';const sig=await cmd(w,r,[0x75,0x20],3);if(sig[0]!==0x1e)throw new Error('carte non reconnue');
  etape='écriture';await cmd(w,r,[0x50,0x20]);
  for(let a=0;a<image.length;a+=PAGE){const page=image.subarray(a,Math.min(a+PAGE,image.length)),mot=a>>1;
   await cmd(w,r,[0x55,mot&0xff,(mot>>8)&0xff,0x20]);await cmd(w,r,[0x64,(page.length>>8)&0xff,page.length&0xff,0x46,...page,0x20],0,2000);
   if(progres)progres(Math.min(1,(a+page.length)/image.length)*0.9);}
  etape='vérification';
  for(let a=0;a<image.length;a+=PAGE){const n=Math.min(PAGE,image.length-a),mot=a>>1;await cmd(w,r,[0x55,mot&0xff,(mot>>8)&0xff,0x20]);
   const lu=await cmd(w,r,[0x74,(n>>8)&0xff,n&0xff,0x46,0x20],n,2000);for(let i=0;i<n;i++)if(lu[i]!==image[a+i])throw new Error('mémoire différente à l’adresse '+(a+i));
   if(progres)progres(0.9+0.1*Math.min(1,(a+n)/image.length));}
  etape='fin';await cmd(w,r,[0x51,0x20]);
 }catch(e){e.etape=etape;throw e;}
 finally{await r.fermer();try{w.releaseLock();}catch(e){}try{await port.close();}catch(e){}}}
// Nano : deux chargeurs existent (115 200 ou 57 600 bauds) et rien ne les distingue à l'œil. Sans réponse, on essaie l'autre ;
// celui qui répond est retenu sur ce poste (« vb-nano-old », la case du réglage professeur).
const AUTRE={nano:'nano_old',nano_old:'nano'};
function retenirNano(carte){if(!AUTRE[carte])return;try{localStorage.setItem('vb-nano-old',carte==='nano_old'?'1':'');}catch(e){}const c=document.getElementById('nanoOld');if(c)c.checked=carte==='nano_old';}
async function flasher(port,image,carte,progres,essai){let derniere=null;const max=AUTRE[carte]?4:3;
 for(let k=1;k<=max;k++){try{if(k>1&&essai)essai(k);await tentative(port,image,carte,progres);retenirNano(carte);return k;}
  catch(e){derniere=e;if(e.sync&&AUTRE[carte])carte=AUTRE[carte];if(/open|déjà|already|in use|Failed to open/i.test(e.message||''))break;await sleep(400);}}
 const e=derniere||new Error('échec');
 if(e.sync)throw new Error('la carte ne répond pas. Vérifie : câble USB branché, bonne carte choisie (Uno / Nano), moniteur série de l’IDE Arduino et pupitre du mode Scène fermés.');
 if(/open|already|in use|Failed to open/i.test(e.message||''))throw new Error('la carte est déjà utilisée par un autre logiciel : ferme le moniteur série de l’IDE Arduino (ou l’IDE) puis réessaie.');
 throw new Error('échange interrompu pendant l’étape « '+(e.etape||'?')+' » ('+e.message+') après plusieurs essais. Débranche puis rebranche le câble USB et réessaie.');}

// port de la carte : réutilise celui déjà autorisé (aucune fenêtre après la première fois).
// À appeler directement dans le clic : le navigateur n'ouvre la fenêtre de choix que pendant un geste de l'élève.
async function choisirPort(){if(!navigator.serial)throw new Error('téléversement possible seulement dans Chrome ou Edge sur ordinateur');
 const ports=await navigator.serial.getPorts();if(ports.length===1)return ports[0];return navigator.serial.requestPort();}

async function compiler(serveur,code,carte){const url=serveur.replace(/\/+$/,'')+'/compiler';let rep;
 try{rep=await fetch(url,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({code,carte})});}catch(e){throw new Error('serveur de compilation injoignable ('+serveur+')');}
 let d;try{d=await rep.json();}catch(e){throw new Error('réponse illisible du serveur de compilation');}
 if(!d.ok){const err=new Error(d.erreurs||'erreur de compilation');err.compilation=true;throw err;}return d;}

window.VBTeleverser={lireHex,flasher,choisirPort,compiler,
 // enchaîne tout : compilation → port → envoi ; etapes(texte, fraction) pour l'affichage
 async televerser({serveur,code,carte,etapes,port}){const e=etapes||(()=>{});
  e('Compilation du programme…',0.05);const d=await compiler(serveur,code,carte);
  const image=lireHex(d.hex);e('Programme compilé ('+image.length+' octets). Recherche de la carte…',0.25);
  if(window.VBPont&&VBPont.connected())await VBPont.disconnect();
  if(!port)port=await choisirPort();e('Envoi du programme à la carte…',0.3);
  let essai=1;await flasher(port,image,carte,f=>e('Envoi du programme à la carte… '+Math.round(f*100)+' %'+(essai>1?' (essai '+essai+')':''),0.3+0.7*f),k=>{essai=k;});
  e('✓ Programme téléversé : la carte l’exécute.',1);return {octets:image.length,max:d.max};}};
})();
