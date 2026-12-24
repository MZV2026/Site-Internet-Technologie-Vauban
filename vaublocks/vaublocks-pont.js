// VAUBLOCKS — liaison USB avec la carte (programme « pont » : vaublocks/pont/vaublocks_pont.ino)
// Web Serial : Chrome et Edge sur ordinateur. La carte envoie « A,a0,…,a5;D,d2,…,d8 » environ 25 fois par seconde.
(function(){
'use strict';
const P={u:new Array(14).fill(350),us:new Map(),th:{},mesure:null,m:Array.from({length:8},()=>[]),num:0,h:Array.from({length:8},()=>[]),a:new Array(8).fill(0),d:new Array(14).fill(0),ok:false,port:null,writer:null,reader:null,listeners:new Set(),lastData:0,version:'',pont:false,t0:0,boucle:null};
// une ligne du programme pont, complète : 6 valeurs analogiques puis D2 à D8 (un autre programme n'envoie pas cela)
const LIGNE=/^A(,\d{1,4}){6};D(,[01]){7}(;M(,\d{1,4}){6}(;U(,\d{1,3}){7}(;T(,\d,-?\d{1,4},-?\d{1,4})*)?)?)?$/;
const reconnu=()=>{if(!P.pont){P.pont=true;emit();}};
const emit=()=>P.listeners.forEach(f=>{try{f();}catch(e){}});
function parse(l){l=l.trim();if(!l)return;if(l.startsWith('VAUBLOCKS-PONT')){P.version=l;P.pont=true;P.us.clear();emit();return;}
if(!LIGNE.test(l))return;
const num=l.includes(';T')?4:l.includes(';U')?3:l.includes(';M')?2:1;if(num!==P.num){P.num=num;setTimeout(emit,0);}const parts=l.split(';');parts.forEach(p=>{const v=p.split(',');if(v[0]==='A')v.slice(1).forEach((x,i)=>{const n=+x;if(isFinite(n)){P.a[i]=n;const h=P.h[i];h.push(n);if(h.length>8)h.shift();}});if(v[0]==='M')v.slice(1).forEach((x,i)=>{const h=P.m[i];h.push(+x);if(h.length>3)h.shift();});if(v[0]==='T')for(let i=1;i+2<v.length;i+=3)P.th[v[i]]=+v[i+1]===-9999?null:{t:v[i+1]/10,h:v[i+2]/10};if(v[0]==='U')v.slice(1).forEach((x,i)=>{P.u[i+2]=+x;});if(v[0]==='D')v.slice(1).forEach((x,i)=>{P.d[i+2]=x.trim()==='1'?1:0;});});P.lastData=performance.now();if(P.mesure)P.mesure();reconnu();}
async function readLoop(){const dec=new TextDecoderStream();const closed=P.port.readable.pipeTo(dec.writable).catch(()=>{});P.reader=dec.readable.getReader();let buf='';
try{for(;;){const {value,done}=await P.reader.read();if(done)break;buf+=value;let k;while((k=buf.indexOf('\n'))>=0){parse(buf.slice(0,k));buf=buf.slice(k+1);}if(buf.length>500)buf='';}}catch(e){}
finally{try{P.reader.releaseLock();}catch(e){}await closed;}}
async function send(s){if(!P.writer)return;try{await P.writer.write(new TextEncoder().encode(s+'\n'));}catch(e){}}
window.VBPont={
supported:()=>!!navigator.serial,
connected:()=>P.ok,
alive:()=>P.ok&&performance.now()-P.lastData<1000,
version:()=>P.version,
// état de la liaison : '' (pas de carte), 'attente' (la carte redémarre), 'ok' (le pont répond), 'absent' (un autre programme est sur la carte)
etat:()=>!P.ok?'':P.pont?'ok':performance.now()-P.t0<4500?'attente':'absent',
port:()=>P.port,
a:P.a,d:P.d,
// numéro du programme pont présent sur la carte ; amplitude du signal (plus grande des 3 dernières, soit 0,12 s : un bruit bref reste visible)
num:()=>P.num,ampl:n=>P.m[n].length?Math.max(...P.m[n]):0,
// moyenne des k dernières mesures d'une broche analogique (une mesure toutes les 40 ms, k = 8 au plus)
moy:(n,k)=>{const h=P.h[n].slice(-k);return h.length?Math.round(h.reduce((x,y)=>x+y,0)/h.length):P.a[n];},
// modules que la carte doit interroger elle-même : la page lui dit sur quelles broches ils sont.
// U = télémètre à ultrasons (programme pont n° 3), C = DHT22 (n° 4) ; l : liste de [lettre, broche]
cm:n=>P.u[n],
// {t:°C, h:%}, null si le capteur ne répond pas, undefined avant la première mesure
th:n=>P.th[n],
modules(l){if(!P.pont)return;l=l.filter(([k])=>P.num>=(k==='C'?4:3));const v=new Map(l.map(([k,n])=>[n,k]));
[...P.us].forEach(([n,k])=>{if(v.get(n)!==k){P.us.delete(n);send('I'+n);}});
v.forEach((k,n)=>{if(P.us.has(n))return;P.us.set(n,k);if(k==='U')P.u[n]=350;else delete P.th[n];send(k+n);});},
// appelée à chaque ligne de mesures reçue (25 fois par seconde)
surMesure(f){P.mesure=f;},
onChange(f){P.listeners.add(f);},
async connect(portConnu){if(!navigator.serial)throw new Error('Web Serial indisponible : utilise Chrome ou Edge sur ordinateur.');
let port=portConnu;if(!port){const deja=navigator.serial.getPorts?await navigator.serial.getPorts():[];port=deja.length===1?deja[0]:await navigator.serial.requestPort();}if(window.VBMoniteur&&VBMoniteur.ouvert())await VBMoniteur.fermer();await port.open({baudRate:115200});P.port=port;P.writer=port.writable.getWriter();P.ok=true;P.version='';P.pont=false;P.t0=performance.now();P.a.fill(0);P.d.fill(0);P.u.fill(350);P.us.clear();P.th={};P.num=0;[...P.h,...P.m].forEach(h=>{h.length=0;});emit();setTimeout(()=>{if(P.port===port)emit();},4600);
port.addEventListener('disconnect',()=>{P.ok=false;P.writer=null;emit();});
P.boucle=readLoop().then(()=>{if(P.port===port)P.ok=false;emit();});setTimeout(()=>send('?'),1800);},
async disconnect(){P.ok=false;try{await send('R');}catch(e){}try{if(P.reader)await P.reader.cancel();}catch(e){}try{if(P.writer){P.writer.releaseLock();P.writer=null;}}catch(e){}// la lecture doit être terminée avant de fermer, sinon le port reste occupé (téléversement impossible ensuite)
try{if(P.boucle)await Promise.race([P.boucle,new Promise(r=>setTimeout(r,1500))]);}catch(e){}
try{if(P.port)await P.port.close();}catch(e){}P.port=null;P.pont=false;P.version='';emit();},
write(pin,on){return send((on?'H':'L')+pin);},
reset(){return send('R');},
_parse:parse};
})();
