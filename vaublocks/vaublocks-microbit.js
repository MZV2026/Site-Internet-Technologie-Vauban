// VAUBLOCKS — micro:bit V2 sur BitMaker V2 : traduction des blocs en Python (MicroPython) et envoi à la carte par USB (WebUSB, Chrome ou Edge).
// Aucun serveur : le programme est ajouté au fichier MicroPython (microbit/micropython-v2.hex) dans le navigateur, puis envoyé à la carte.
(function(){'use strict';
const BASE=(typeof document!=='undefined'&&document.currentScript)?document.currentScript.src.replace(/[^/]*$/,''):'';
// broche du 2e fil (blanc) de chaque connecteur du BitMaker
const VOISINE={P0:'P1',P1:'P2',P2:'P12',P8:'P14',P15:'P16'};
// modules traduits en Python ; en ajouter un ici quand ses blocs sont écrits plus bas
const MODULES=['led','button','light','pot','temp','switch','microsw','touch','buzzer'];
const RESERVES=new Set('False None True and as assert async await break class continue def del elif else except finally for from global if import in is lambda nonlocal not or pass raise return try while with yield print min max round range abs sleep running_time display Image button_a button_b math lire_temperature chrono_debut'.split(' '));

// ---- blocs → Python
function generer(C){const {ws,stmt,instOf,TYPES,warn,isNum}=C,besoin={};let niv=0;
 const nomV=b=>{const v=C.varOf(b);return RESERVES.has(v.c)||/^pin\d/.test(v.c)?v.c+'_var':v.c;};
 const broche=p=>'pin'+p.slice(1);
 function mod(b){const i=instOf(b.getFieldValue('INST'));
  if(!i){warn('Un bloc utilise un module qui n\'est pas (ou plus) dans le montage.');return null;}
  if(!MODULES.includes(i.type)){warn('« '+i.label+' » n\'est pas encore disponible avec la micro:bit : son bloc est ignoré.');return null;}
  if(!i.port){warn('Le module « '+i.label+' » est utilisé dans le programme mais n\'est branché sur aucun connecteur.');return null;}
  return broche(i.port);}
 const num=b=>{if(!b){warn('Un calcul est incomplet : une case vide a été remplacée par 0.');return '0';}return val(b);};
 const OP={ADD:'+',MINUS:'-',MULTIPLY:'*',DIVIDE:'/',POWER:'**'},CMP={EQ:'==',NEQ:'!=',LT:'<',LTE:'<=',GT:'>',GTE:'>='};
 const nu=c=>{if(c[0]!=='('||c[c.length-1]!==')')return c;let n=0;for(let k=0;k<c.length;k++){if(c[k]==='(')n++;else if(c[k]===')'&&!--n&&k<c.length-1)return c;}return c.slice(1,-1);};
 const LIRE={vb_light_read:p=>p+'.read_analog()',vb_pot_read:p=>p+'.read_analog()',vb_temp_read:p=>{besoin.temp=true;return 'lire_temperature('+p+')';}};
 const VRAI=p=>'('+p+'.read_digital() == 1)';
 const TEST={vb_button_pressed:VRAI,vb_micro_pressed:VRAI,vb_touch:VRAI,vb_switch_on:(p,b)=>'('+p+'.read_digital() == '+(b.getFieldValue('LEVEL')==='LOW'?0:1)+')'};
 function val(b){const t=b&&b.type;
  if(!b){warn('Une comparaison est incomplète : une case vide a été remplacée par 0.');return '0';}
  if(t==='math_number')return String(Number(b.getFieldValue('NUM'))||0);
  if(t==='vb_case'){const x=String(b.getFieldValue('NUM')||'').trim().replace(',','.');if(x===''||x==='-'||x==='.'){warn('Une case est restée vide : elle compte pour 0.');return '0';}return String(Number(x)||0);}
  if(t==='variables_get')return nomV(b);
  if(t==='logic_boolean')return b.getFieldValue('BOOL')==='TRUE'?'True':'False';
  if(t==='math_arithmetic'){const o=b.getFieldValue('OP'),a=num(stmt(b,'A')),c=num(stmt(b,'B'));if(o==='DIVIDE'&&isNum(c)&&+c===0){warn('Un calcul divise par 0 : il est remplacé par 0.');return '0';}return '('+a+' '+OP[o]+' '+c+')';}
  if(t==='math_constrain')return 'max('+nu(num(stmt(b,'LOW')))+', min('+nu(num(stmt(b,'HIGH')))+', '+nu(num(stmt(b,'VALUE')))+'))';
  if(t==='logic_operation'){const A=stmt(b,'A'),B=stmt(b,'B');if(!A||!B)warn('Un bloc « et / ou » est incomplet : une case vide compte comme « faux ».');return '('+(A?val(A):'False')+(b.getFieldValue('OP')==='OR'?' or ':' and ')+(B?val(B):'False')+')';}
  if(t==='logic_negate'){const A=stmt(b,'BOOL');if(!A)warn('Un bloc « pas » est vide : il compte comme « vrai ».');return '(not '+(A?val(A):'False')+')';}
  if(t==='vb_timer'){besoin.chrono=true;return '((running_time() - chrono_debut) / 1000)';}
  if(t==='vb_between')return '('+val(stmt(b,'A'))+' '+(CMP[b.getFieldValue('OP1')]||'<')+' '+val(stmt(b,'B'))+' '+(CMP[b.getFieldValue('OP2')]||'<')+' '+val(stmt(b,'C'))+')';
  if(t==='logic_compare')return '('+val(stmt(b,'A'))+' '+CMP[b.getFieldValue('OP')]+' '+val(stmt(b,'B'))+')';
  if(LIRE[t]){const p=mod(b);return p?LIRE[t](p,b):'0';}
  if(TEST[t]){const p=mod(b);return p?TEST[t](p,b):'False';}
  if(b.getFieldValue('INST')){mod(b);return C.kindOf(b)==='bool'?'False':'0';}
  warn('Le bloc « '+t+' » n\'est pas encore traduit pour la micro:bit.');return '0';}
 const cond=b=>{if(!b){warn('Un bloc « si » n\'a pas de condition : sa partie « faire » ne s\'exécutera jamais.');return 'False';}return nu(val(b));};
 function suite(b,ind){let s='';while(b){s+=bloc(b,ind);b=b.getNextBlock();}return s;}
 const corps=(b,ind)=>{const s=suite(b,ind);return /^\s*[^\s#]/m.test(s)?s:s+ind+'pass\n';};
 const ECRIRE={vb_led_on:1,vb_led_off:0,vb_buzzer_on:1,vb_buzzer_off:0};
 function bloc(b,ind){const t=b.type,I=ind+'    ';
  if(t in ECRIRE){const p=mod(b);return p?ind+p+'.write_digital('+ECRIRE[t]+')\n':ind+'# module non branché\n';}
  if(t==='variables_set'){const v=C.varOf(b),e=stmt(b,'VALUE');if(!e)warn('Le bloc « mettre "'+v.name+'" à » n\'a pas de valeur : 0 est utilisé.');v.set=true;v.kinds.add(C.kindOf(e));return ind+nomV(b)+' = '+(e?nu(val(e)):'0')+'\n';}
  if(t==='math_change'){const v=C.varOf(b),d=stmt(b,'DELTA');v.set=true;v.kinds.add('int');return ind+nomV(b)+' += '+(d?nu(val(d)):'1')+'\n';}
  if(t==='vb_wait_until'){const c=stmt(b,'COND');if(!c){warn('Un bloc « attendre jusqu’à ce que » n\'a pas de condition : il est ignoré.');return ind+'# attente sans condition : ignorée\n';}return ind+'while not '+(/^\(.*\)$/.test(val(c))?val(c):'('+val(c)+')')+':\n'+I+'sleep(5)\n';}
  if(t==='vb_timer_reset'){besoin.chrono=true;return ind+'chrono_debut = running_time()  # chronomètre à zéro\n';}
  if(t==='vb_stop')return ind+'while True:  # fin du programme\n'+I+'sleep(1000)\n';
  if(t==='vb_serial'){const x=String(b.getFieldValue('TXT')||'').replace(/\\/g,'\\\\').replace(/"/g,'\\"'),v=C.valeurMon(b);return ind+'print('+(v?(x?'"'+x+'", ':'')+nu(val(v)):'"'+x+'"')+')\n';}
  if(t==='vb_delay'){const v=Math.max(0,Number(b.getFieldValue('MS'))||0),s=(b.getFieldValue('UNIT')||'ms')==='s';return ind+'sleep('+Math.round(s?v*1000:v)+')'+(s?'  # '+String(v).replace('.',',')+' s':'')+'\n';}
  if(t==='vb_repeat'){const c=stmt(b,'TIMES');let n='0';if(c)n=nu(val(c));else warn('Un bloc « répéter … fois » n\'a pas de nombre : il est ignoré.');const x='tour'+(++niv>1?niv:''),d=corps(stmt(b,'DO'),I);niv--;return ind+'for '+x+' in range('+(isNum(n)?Math.max(0,Math.round(+n)):'round('+n+')')+'):\n'+d;}
  if(t==='controls_if'){let s='',n=0;while(b.getInput('IF'+n)){s+=ind+(n?'elif ':'if ')+cond(stmt(b,'IF'+n))+':\n'+corps(stmt(b,'DO'+n),I);n++;}if(b.getInput('ELSE'))s+=ind+'else:\n'+corps(stmt(b,'ELSE'),I);return s;}
  if(b.getFieldValue('INST')){mod(b);return ind+'# bloc ignoré : module pas encore disponible avec la micro:bit\n';}
  warn('Le bloc « '+t+' » n\'est pas encore traduit pour la micro:bit.');return ind+'# bloc non traduit : '+t+'\n';}
 const tops=ws.getTopBlocks(true),d=tops.find(b=>b.type==='vb_setup'),l=tops.find(b=>b.type==='vb_loop');
 const deb=d?suite(stmt(d,'DO'),''):'',bcl=corps(l?stmt(l,'DO'):null,'    ');
 let tete='from microbit import *\n',g='';
 if(besoin.temp){tete+='import math\n';g+='\n# température en °C à partir de la thermistance (formule du fabricant, Grove Temperature Sensor V1.2)\ndef lire_temperature(broche):\n    a = min(max(broche.read_analog(), 1), 1022)\n    r = 1023 / a - 1\n    return 1 / (math.log(r) / 4275 + 1 / 298.15) - 273.15\n';}
 const vars=Object.values(C.varInfo()).filter(v=>v.used);
 if(vars.length){g+='\n# variables\n';vars.forEach(v=>{const c=RESERVES.has(v.c)||/^pin\d/.test(v.c)?v.c+'_var':v.c;g+=c+' = '+(v.kinds.size===1&&v.kinds.has('bool')?'False':'0')+(c!==v.name?'  # « '+v.name+' »':'')+'\n';if(!v.set)warn('La variable « '+v.name+' » est utilisée mais ne reçoit jamais de valeur : elle vaut 0.');});}
 if(besoin.chrono)g+=(vars.length?'':'\n')+'chrono_debut = running_time()  # départ du chronomètre\n';
 return tete+g+(deb?'\n# au démarrage\n'+deb:'')+'\n# en boucle\nwhile True:\n'+bcl;}

// coloration simple du Python
function colorer(t){const esc=x=>x.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
 return t.split('\n').map(l=>{let q=false,i=-1;for(let k=0;k<l.length;k++){if(l[k]==='"'&&l[k-1]!=='\\')q=!q;else if(l[k]==='#'&&!q){i=k;break;}}
  const code=i>=0?l.slice(0,i):l,com=i>=0?l.slice(i):'';
  return code.split(/("(?:[^"\\]|\\.)*")/).map((m,k)=>k%2?esc(m):esc(m).replace(/\b(from|import|def|return|while|for|in|if|elif|else|not|and|or|pass|True|False)\b|\b(\d+(?:\.\d+)?)\b/g,(x,a)=>'<span class="'+(a?'k':'n')+'">'+x+'</span>')).join('')+(com?'<span class="'+(/ATTENTION/.test(com)?'w':'c')+'">'+esc(com)+'</span>':'');}).join('\n');}

// ---- envoi à la carte
let lib=null,base=null,usb=null;
const script=u=>new Promise((ok,ko)=>{const s=document.createElement('script');s.src=u;s.onload=ok;s.onerror=()=>ko(new Error('fichier introuvable : '+u));document.head.appendChild(s);});
async function charger(){if(!window.VBMicrobitLib)await(lib=lib||script(BASE+'microbit/microbit-usb.js'));}
async function fichierHex(code){await charger();if(!base){const r=await fetch(BASE+'microbit/micropython-v2.hex');if(!r.ok)throw new Error('MicroPython introuvable sur le site');base=await r.text();}
 const fs=new VBMicrobitLib.MicropythonFsHex(base);fs.write('main.py',code);return fs.getIntelHex();}
const MSG={'no-device-selected':'Aucune carte choisie : clique de nouveau sur « Téléverser » et choisis « BBC micro:bit ».',unsupported:'Envoi possible seulement dans Chrome ou Edge sur ordinateur. Sinon : « Télécharger .hex », puis glisse le fichier sur le lecteur MICROBIT.',
 'device-in-use':'La micro:bit est déjà utilisée par une autre page (MakeCode, éditeur Python…) : ferme-la, puis réessaie.','device-disconnected':'La micro:bit a été débranchée : vérifie le câble USB, puis réessaie.',
 timeout:'La micro:bit ne répond pas : débranche-la, rebranche-la, puis réessaie.','connection-error':'La micro:bit ne répond pas : débranche-la, rebranche-la, puis réessaie.','firmware-update-required':'Cette micro:bit a besoin d’une mise à jour (microbit.org, rubrique « firmware »).'};
const expliquer=e=>MSG[e&&e.code]||'Envoi impossible : '+(e&&e.message||e);
async function connecter(){await charger();
 if(!usb){usb=VBMicrobitLib.createUSBConnection({deviceSelectionMode:VBMicrobitLib.DeviceSelectionMode.UseAnyAllowed,logging:{event(){},error(){},log(){}}});await usb.initialize();}
 if(usb.status!=='Connected')await usb.connect();return usb;}
async function televerser(code,etape){etape('Recherche de la micro:bit…',0.05);await connecter();etape('Préparation du programme…',0.1);const hex=await fichierHex(code);
 await usb.flash(async v=>{if(v!=='V2')throw new Error('cette carte est une micro:bit V1 ; VAUBLOCKS a besoin d’une micro:bit V2');return hex;},{partial:true,progress:(s,f)=>etape(f===undefined?'Envoi à la micro:bit…':'Envoi à la micro:bit… '+Math.round(f*100)+' %',0.1+0.9*(f||0))});
 etape('✓ Programme envoyé : la micro:bit l’exécute.',1);}
// « port série » de la micro:bit pour le moniteur de VAUBLOCKS : ce que la carte écrit avec print()
let flux=null;
const port={async open(){await connecter();const enc=new TextEncoder();let suivi=null;flux=new ReadableStream({start(c){suivi=d=>{try{c.enqueue(enc.encode(d.data));}catch(e){}};usb.addEventListener('serialdata',suivi);},cancel(){usb.removeEventListener('serialdata',suivi);flux=null;}});},
 async close(){flux=null;},get readable(){return flux;},async setSignals(){}};
const api={generer,colorer,televerser,fichierHex,expliquer,port,MODULES,VOISINE,precharger:()=>charger().catch(()=>{})};
if(typeof window!=='undefined')window.VBMicrobit=api;if(typeof module!=='undefined')module.exports=api;
})();
