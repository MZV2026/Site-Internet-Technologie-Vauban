// VAUBLOCKS — liaison USB avec la carte (programme « pont » : vaublocks/pont/vaublocks_pont.ino)
// Web Serial : Chrome et Edge sur ordinateur. La carte envoie « A,a0,…,a5;D,d2,…,d8 » environ 25 fois par seconde.
(function(){
'use strict';
const P={a:new Array(8).fill(0),d:new Array(14).fill(0),ok:false,port:null,writer:null,reader:null,listeners:new Set(),lastData:0,version:''};
const emit=()=>P.listeners.forEach(f=>{try{f();}catch(e){}});
function parse(l){l=l.trim();if(!l)return;if(l.startsWith('VAUBLOCKS-PONT')){P.version=l;emit();return;}
const parts=l.split(';');parts.forEach(p=>{const v=p.split(',');if(v[0]==='A')v.slice(1).forEach((x,i)=>{const n=+x;if(isFinite(n))P.a[i]=n;});if(v[0]==='D')v.slice(1).forEach((x,i)=>{P.d[i+2]=x.trim()==='1'?1:0;});});P.lastData=performance.now();}
async function readLoop(){const dec=new TextDecoderStream();const closed=P.port.readable.pipeTo(dec.writable).catch(()=>{});P.reader=dec.readable.getReader();let buf='';
try{for(;;){const {value,done}=await P.reader.read();if(done)break;buf+=value;let k;while((k=buf.indexOf('\n'))>=0){parse(buf.slice(0,k));buf=buf.slice(k+1);}if(buf.length>500)buf='';}}catch(e){}
finally{try{P.reader.releaseLock();}catch(e){}await closed;}}
async function send(s){if(!P.writer)return;try{await P.writer.write(new TextEncoder().encode(s+'\n'));}catch(e){}}
window.VBPont={
supported:()=>!!navigator.serial,
connected:()=>P.ok,
alive:()=>P.ok&&performance.now()-P.lastData<1000,
version:()=>P.version,
a:P.a,d:P.d,
onChange(f){P.listeners.add(f);},
async connect(){if(!navigator.serial)throw new Error('Web Serial indisponible : utilise Chrome ou Edge sur ordinateur.');
const port=await navigator.serial.requestPort();if(window.VBMoniteur&&VBMoniteur.ouvert())await VBMoniteur.fermer();await port.open({baudRate:115200});P.port=port;P.writer=port.writable.getWriter();P.ok=true;P.version='';emit();
port.addEventListener('disconnect',()=>{P.ok=false;P.writer=null;emit();});
readLoop().then(()=>{P.ok=false;emit();});setTimeout(()=>send('?'),1800);},
async disconnect(){P.ok=false;try{await send('R');}catch(e){}try{if(P.reader)await P.reader.cancel();}catch(e){}try{if(P.writer){P.writer.releaseLock();P.writer=null;}}catch(e){}try{if(P.port)await P.port.close();}catch(e){}P.port=null;emit();},
write(pin,on){return send((on?'H':'L')+pin);},
reset(){return send('R');},
_parse:parse};
})();
