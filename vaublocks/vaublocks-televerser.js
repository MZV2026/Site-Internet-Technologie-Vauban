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
async function flasher(port,image,carte,progres){const baud=BAUDS[carte]||115200;await port.open({baudRate:baud});
 const w=port.writable.getWriter(),r=lecteur(port);
 try{
  // redémarrage de la carte (DTR) : le chargeur d'amorçage écoute pendant environ une seconde
  await port.setSignals({dataTerminalReady:false,requestToSend:false});await sleep(250);await port.setSignals({dataTerminalReady:true,requestToSend:true});await sleep(60);
  let ok=false;for(let k=0;k<12&&!ok;k++){r.vider();try{await cmd(w,r,[0x30,0x20],0,250);ok=true;}catch(e){await sleep(30);}}
  if(!ok)throw new Error('la carte ne répond pas : vérifie le câble, le choix de la carte (Uno / Nano) et ferme le moniteur série de l’IDE');
  const sig=await cmd(w,r,[0x75,0x20],3);if(sig[0]!==0x1e)throw new Error('carte non reconnue');
  await cmd(w,r,[0x50,0x20]);
  for(let a=0;a<image.length;a+=PAGE){const page=image.subarray(a,Math.min(a+PAGE,image.length)),mot=a>>1;
   await cmd(w,r,[0x55,mot&0xff,(mot>>8)&0xff,0x20]);await cmd(w,r,[0x64,(page.length>>8)&0xff,page.length&0xff,0x46,...page,0x20],0,2000);
   if(progres)progres(Math.min(1,(a+page.length)/image.length)*0.9);}
  // vérification : on relit la mémoire et on compare
  for(let a=0;a<image.length;a+=PAGE){const n=Math.min(PAGE,image.length-a),mot=a>>1;await cmd(w,r,[0x55,mot&0xff,(mot>>8)&0xff,0x20]);
   const lu=await cmd(w,r,[0x74,(n>>8)&0xff,n&0xff,0x46,0x20],n,2000);for(let i=0;i<n;i++)if(lu[i]!==image[a+i])throw new Error('vérification ratée à l’adresse '+(a+i));
   if(progres)progres(0.9+0.1*Math.min(1,(a+n)/image.length));}
  await cmd(w,r,[0x51,0x20]);
 }finally{await r.fermer();try{w.releaseLock();}catch(e){}try{await port.close();}catch(e){}}}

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
  await flasher(port,image,carte,f=>e('Envoi du programme à la carte… '+Math.round(f*100)+' %',0.3+0.7*f));
  e('✓ Programme téléversé : la carte l’exécute.',1);return {octets:image.length,max:d.max};}};
})();
