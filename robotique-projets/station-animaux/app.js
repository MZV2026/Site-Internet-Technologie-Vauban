// Station animaux — espace de programmation, envoi à la carte, enregistrement et journal.
(function(){'use strict';
const $=i=>document.getElementById(i);
Object.assign(Blockly.Msg,{DUPLICATE_BLOCK:'Dupliquer',VARIABLES_SET:'mettre %1 à %2',MATH_CHANGE_TITLE:'ajouter %2 à %1'});
// ---- blocs communs et couleurs : les mêmes que dans VAUBLOCKS
const COL={start:['#008e96','#33a5ac','#006a70'],logic:['#e53157','#ec6683','#b8203f'],math:['#e53157','#ec6683','#b8203f'],loop:['#c99a2a','#ddb859','#9f7816'],variable:['#982a58','#b05a7c','#741d42']},sb={},sc={};
Object.keys(COL).forEach(k=>{const [a,b,c]=COL[k];sb[k+'_blocks']={colourPrimary:a,colourSecondary:b,colourTertiary:c};sc[k+'_category']={colour:a};});
const theme=Blockly.Theme.defineTheme('stationTheme',{base:Blockly.Themes.Zelos,blockStyles:sb,categoryStyles:sc,componentStyles:{workspaceBackgroundColour:'#fffdfa',toolboxBackgroundColour:'#ffffff',toolboxForegroundColour:'#3b2a24',flyoutBackgroundColour:'#f6f1eb',flyoutForegroundColour:'#3b2a24',flyoutOpacity:1,scrollbarColour:'#d9cfc5',insertionMarkerColour:'#008e96',insertionMarkerOpacity:.35},fontStyle:{family:"'Fira Sans', Arial, sans-serif",weight:'600',size:12}});
const OPC=[['<','LT'],['≤','LTE'],['>','GT'],['≥','GTE']];
Blockly.defineBlocksWithJsonArray([
{type:'vb_setup',message0:'Au démarrage de la carte',message1:'faire %1',args1:[{type:'input_statement',name:'DO'}],style:'start_blocks',tooltip:'Instructions exécutées une seule fois au démarrage.',hat:'cap'},
{type:'vb_loop',message0:'Répéter indéfiniment %1',args0:[{type:'input_statement',name:'DO'}],style:'start_blocks',tooltip:'Instructions répétées en continu.',hat:'cap'},
{type:'vb_delay',message0:'attendre %1 %2',args0:[{type:'field_number',name:'MS',value:1,min:0,max:60000,precision:0.01},{type:'field_dropdown',name:'UNIT',options:[['secondes','s'],['millisecondes','ms']]}],previousStatement:null,nextStatement:null,style:'loop_blocks'},
{type:'vb_repeat',message0:'répéter %1 fois %2 %3',args0:[{type:'input_value',name:'TIMES',check:'Number'},{type:'input_dummy'},{type:'input_statement',name:'DO'}],previousStatement:null,nextStatement:null,style:'loop_blocks',tooltip:'Répète les blocs placés à l’intérieur le nombre de fois choisi, puis continue le programme.'},
{type:'vb_wait_until',message0:'attendre jusqu’à ce que %1',args0:[{type:'input_value',name:'COND',check:'Boolean'}],previousStatement:null,nextStatement:null,style:'loop_blocks',tooltip:'Le programme s’arrête ici tant que la condition n’est pas vraie.'},
{type:'vb_timer',message0:'chronomètre (en secondes)',output:'Number',style:'loop_blocks',tooltip:'Temps écoulé depuis le démarrage de la carte ou la dernière remise à zéro.'},
{type:'vb_timer_reset',message0:'remettre le chronomètre à zéro',previousStatement:null,nextStatement:null,style:'loop_blocks'},
{type:'vb_between',message0:'%1 %2 %3 %4 %5',args0:[{type:'input_value',name:'A',check:'Number'},{type:'field_dropdown',name:'OP1',options:OPC},{type:'input_value',name:'B',check:'Number'},{type:'field_dropdown',name:'OP2',options:OPC},{type:'input_value',name:'C',check:'Number'}],inputsInline:true,output:'Boolean',style:'logic_blocks',tooltip:'Vrai quand les deux comparaisons sont vraies. Exemple : 5 < distance < 20.'}
]);
VBMicrobit.definirBlocs(Blockly);
const ws=Blockly.inject('blocs',{media:'blockly/media/',toolbox:{kind:'categoryToolbox',contents:[]},renderer:'zelos',theme,trashcan:true,grid:{spacing:40,length:4,colour:'#e3d8cc',snap:true},zoom:{controls:true,wheel:false,startScale:.8,maxScale:1.6,minScale:.45},move:{scrollbars:true,drag:true,wheel:true}});
ws.registerToolboxCategoryCallback('VARIABLE',w=>Blockly.Variables.flyoutCategory(w,false).map(b=>b.type==='variables_set'?{...b,inputs:{VALUE:{shadow:{type:'math_number',fields:{NUM:0}}}}}:b));

// ---- bibliothèque : seulement les blocs utiles au projet
const GARDE=new Set('leds icone nombre texte efface ev_bouton ev_logo bouton temp lum bruit camera ev_animal animal presence distance tempair journal_a journal_t groupe ev_radio envtxt envnb recutxt recunb recumtr note melodie son silence rvb rvb2'.split(' '));
const N=n=>({shadow:{type:'math_number',fields:{NUM:n}}}),bl=(type,inputs,fields)=>({kind:'block',type,...(inputs?{inputs}:{}),...(fields?{fields}:{})});
function bibliotheque(){const r=VBMicrobit.rubriques(carte).map(c=>({...c,contents:c.contents.filter(b=>!/^vb_mb_/.test(b.type)||GARDE.has(b.type.slice(6)))})).filter(c=>c.contents.length);
 ws.updateToolbox({kind:'categoryToolbox',contents:[{kind:'category',name:'Démarrage',categorystyle:'start_category',contents:[bl('vb_setup'),bl('vb_loop')]},...r,
  {kind:'category',name:'Logique',categorystyle:'logic_category',contents:[bl('controls_if'),{kind:'block',type:'controls_if',extraState:{hasElse:true}},bl('logic_compare',{B:N(10)}),bl('vb_between',{A:N(5),C:N(20)}),bl('logic_operation'),bl('logic_negate')]},
  {kind:'category',name:'Calculs',categorystyle:'math_category',contents:[bl('math_number'),bl('math_arithmetic',{A:N(1),B:N(1)})]},
  {kind:'category',name:'Contrôle',categorystyle:'loop_category',contents:[bl('vb_delay'),bl('vb_repeat',{TIMES:N(5)}),bl('vb_wait_until'),bl('vb_timer'),bl('vb_timer_reset')]},
  {kind:'category',name:'Variables',categorystyle:'variable_category',custom:'VARIABLE'}]});}

// ---- blocs → Python (par moteur.js)
const stmt=(b,n)=>b&&b.getInputTargetBlock(n),isNum=v=>/^-?\d+(\.\d+)?$/.test(v),BOOL=new Set([...VBMicrobit.BOOLEENS,'vb_between','logic_compare','logic_boolean','logic_operation','logic_negate']);
const INTERDITS=new Set('False None True and as assert async await break class continue def del elif else except finally for from global if import in is lambda nonlocal not or pass raise return try while with yield'.split(' '));
let avis=[],vars={};
const warn=m=>{if(!avis.includes(m))avis.push(m);};
function varOf(b){const id=b.getFieldValue('VAR'),v=ws.getVariableMap().getVariableById(id),name=v?v.getName():String(id);
 if(!vars[id]){let c=name.normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^A-Za-z0-9_]+/g,'_').replace(/^_+|_+$/g,'')||'variable';if(/^\d/.test(c))c='v_'+c;if(INTERDITS.has(c))c+='_var';const pris=Object.values(vars).map(x=>x.c);let u=c,n=2;while(pris.includes(u))u=c+'_'+n++;vars[id]={name,c:u,kinds:new Set(),set:false,used:true};}
 return vars[id];}
const kindOf=b=>!b?'int':BOOL.has(b.type)?'bool':'int';
function generer(){avis=[];vars={};const tops=ws.getTopBlocks(true),nb=t=>tops.filter(b=>b.type===t).length,ev=tops.filter(b=>/^vb_mb_ev_/.test(b.type)).length,perdus=tops.length-nb('vb_setup')-nb('vb_loop')-ev;
 if(nb('vb_setup')>1)warn('Il y a plusieurs blocs « Au démarrage de la carte » : seul le premier est utilisé.');
 if(nb('vb_loop')>1)warn('Il y a plusieurs blocs « Répéter indéfiniment » : seul le premier est utilisé.');
 if(perdus)warn(perdus>1?perdus+' groupes de blocs sont posés en dehors du programme : ils sont ignorés.':'Un bloc est posé en dehors du programme : il est ignoré.');
 const corps=VBMicrobit.generer({ws,stmt,valeurMon:b=>stmt(b,'V'),instOf:()=>null,TYPES:{},warn,isNum,varOf,kindOf,varInfo:()=>vars,INSTS:[],pinsOf:()=>[],carte});
 const code='# Station animaux : '+(role==='station'?'carte 1, la station':'carte 2, le panneau')+'\n\n'+corps;
 $('code').innerHTML=VBMicrobit.colorer(code);$('avis').replaceChildren(...avis.map(a=>{const li=document.createElement('li');li.textContent=a;return li;}));
 Webcam.choisir(/^def trame/m.test(code));$('webcam').hidden=role==='panneau';return code;}

// ---- programmes de départ et exemples
const B=(type,fields,inputs)=>({type,...(fields?{fields}:{}),...(inputs?{inputs}:{})}),M=(t,f,i)=>B('vb_mb_'+t,f,i),V=b=>({block:b}),S=(...l)=>{for(let k=0;k<l.length-1;k++)l[k].next={block:l[k+1]};return {block:l[0]};},at=(b,x,y)=>({...b,x,y});
const prog=(blocks,variables)=>({blocks:{languageVersion:0,blocks},...(variables?{variables}:{})}),lireVar=()=>V({type:'variables_get',fields:{VAR:{id:'visites'}}}),VISITES=[{name:'visites',id:'visites'}];
const DEPART={
 station:()=>prog([at(B('vb_setup',null,{DO:S(M('camera',{S:'webcam'}),M('groupe',{N:7}))}),40,40),at(M('ev_animal',{A:'x'}),40,240)],VISITES),
 panneau:()=>prog([at(B('vb_setup',null,{DO:S(M('groupe',{N:7}))}),40,40),at(M('ev_radio'),40,200)])};
const EXEMPLE={
 station:()=>prog([at(B('vb_setup',null,{DO:S(M('camera',{S:'webcam'}),M('groupe',{N:7}),M('icone',{ICONE:'ASLEEP'}))}),40,40),
  at(M('ev_animal',{A:'x'},{DO:S({type:'math_change',fields:{VAR:{id:'visites'}},inputs:{DELTA:N(1)}},M('envtxt',{TXT:'animal'}),M('journal_a',null,{V:V(M('temp'))}),M('nombre',null,{V:lireVar()}))}),40,280),
  at(M('ev_bouton',{B:'a'},{DO:S(M('nombre',null,{V:lireVar()}))}),40,560)],VISITES),
 panneau:()=>prog([at(B('vb_setup',null,{DO:S(M('groupe',{N:7}),M('icone',{ICONE:'HAPPY'}))}),40,40),
  at(M('ev_radio',null,{DO:S(B('controls_if',null,{IF0:V(M('recutxt',{TXT:'animal'})),DO0:S(B('vb_repeat',null,{TIMES:N(10),DO:S(M('leds',{GRILLE:'0010000100001000000000100'}),B('vb_delay',{MS:500,UNIT:'ms'}),M('efface'),B('vb_delay',{MS:500,UNIT:'ms'}))}),M('icone',{ICONE:'HAPPY'}))}))}),40,240)])};

// ---- deux programmes (carte 1 et carte 2), gardés dans le navigateur
let role='station',carte='mbseule',pret=false;const CLE='station-animaux';
let etat={station:{carte:'mbseule',blocs:null},panneau:{carte:'mbseule',blocs:null}};
try{const e=JSON.parse(localStorage.getItem(CLE));if(e&&e.station&&e.panneau)etat=e;}catch(e){}
const garder=()=>{etat[role]={carte,blocs:Blockly.serialization.workspaces.save(ws)};try{localStorage.setItem(CLE,JSON.stringify(etat));}catch(e){}};
function mettreCarte(c){carte=['mbseule','microbit','mbreka'].includes(c)?c:'mbseule';$('carte').value=carte;VBMicrobit.choisirCarte(carte,ws);bibliotheque();}
function poser(blocs){pret=false;Blockly.Events.disable();try{Blockly.serialization.workspaces.load(blocs,ws);}catch(e){Blockly.serialization.workspaces.load(DEPART[role](),ws);throw e;}finally{Blockly.Events.enable();ws.clearUndo();pret=true;generer();if(ws.scroll)ws.scroll(0,0);}}
function afficher(r){role=r;document.querySelectorAll('.onglets button').forEach(b=>b.setAttribute('aria-selected',b.dataset.role===r));mettreCarte(etat[r].carte);if(r==='panneau')Webcam.arreter();try{poser(etat[r].blocs||DEPART[r]());}catch(e){console.error(e);}garder();}
ws.addChangeListener(e=>{if(!pret||e.isUiEvent)return;generer();garder();});
document.querySelector('.onglets').onclick=e=>{const b=e.target.closest('[data-role]');if(b&&b.dataset.role!==role){garder();afficher(b.dataset.role);rappel();}};
// une seule carte branchée à la fois : sinon le programme pourrait partir sur la mauvaise
const rappel=()=>dire(role==='panneau'?'Débranche la carte 1 et branche la carte 2 en USB, puis clique sur « Téléverser ».':'Débranche la carte 2 et branche la carte 1 en USB, puis clique sur « Téléverser ».');
document.querySelector('.onglets').onkeydown=e=>{if(!/^Arrow(Left|Right)$/.test(e.key))return;garder();afficher(role==='station'?'panneau':'station');rappel();document.querySelector('.onglets [aria-selected=true]').focus();};
$('carte').onchange=e=>{mettreCarte(e.target.value);generer();garder();};
$('annuler').onclick=()=>ws.undo(false);
const remplacer=(question,f)=>{if(confirm(question)){poser(f[role]());garder();}};
$('exemple').onclick=()=>remplacer('L’exemple va remplacer le programme de cette carte. Continuer ?',EXEMPLE);
$('vierge').onclick=()=>remplacer('Revenir au programme de départ de cette carte ? Tes blocs seront effacés.',DEPART);
const donner=(contenu,nom,type)=>{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([contenu],{type}));a.download=nom;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),3000);};
$('enregistrer').onclick=()=>{garder();donner(JSON.stringify({app:'STATION-ANIMAUX',format:1,...etat},null,1),'mon-projet.station','application/json');};
$('ouvrir').onchange=async e=>{const f=e.target.files[0];e.target.value='';if(!f)return;const avant=etat;
 try{const d=JSON.parse(await f.text());if(d.app!=='STATION-ANIMAUX'||!d.station||!d.panneau)throw 0;if(!confirm('Ouvrir ce fichier remplacera les programmes des deux cartes. Continuer ?'))return;etat={station:d.station,panneau:d.panneau};afficher(role);}
 catch(x){etat=avant;dire('Ce fichier n’est pas un projet « Station animaux ».',0,'err');}};

// ---- envoi à la carte
const dire=(t,f,c)=>{$('etat').textContent=t;$('etat').className='info '+(c||'');$('avance').style.width=Math.round((f||0)*100)+'%';};
$('televerser').onclick=async()=>{if(!navigator.usb){dire(VBMicrobit.expliquer({code:'unsupported'}).replace('« Télécharger .hex »','« Fichier .hex »'),0,'err');return;}
 const b=$('televerser');b.disabled=$('relier').disabled=true;try{await VBMicrobit.televerser(generer(),(t,f)=>dire(t,f,f>=1?'ok':''));}catch(e){dire(VBMicrobit.expliquer(e),0,'err');}b.disabled=$('relier').disabled=false;Webcam.lien();};
$('relier').onclick=async()=>{if(!navigator.usb){dire('Possible seulement dans Chrome ou Edge sur ordinateur.',0,'err');return;}try{await VBMicrobit.connecter();dire('Carte reliée. Elle garde son programme.',0,'ok');}catch(e){dire(VBMicrobit.expliquer(e),0,'err');}Webcam.lien();};
$('hex').onclick=async()=>{try{donner(await VBMicrobit.fichierHex(generer()),role+'.hex','application/octet-stream');dire('Fichier enregistré : glisse-le sur le lecteur MICROBIT.',0,'ok');}catch(e){dire(VBMicrobit.expliquer(e),0,'err');}};

// ---- journal : lignes « JOURNAL;oiseau;21 » reçues de la carte
let journal=[];try{const j=JSON.parse(localStorage.getItem(CLE+'-journal'));if(Array.isArray(j))journal=j;}catch(e){}
const maj=s=>s.charAt(0).toUpperCase()+s.slice(1),jour=t=>new Date(t).toLocaleDateString('fr-FR'),heure=t=>new Date(t).toLocaleTimeString('fr-FR');
function montrerJournal(){const n={};journal.forEach(l=>{n[l.q]=(n[l.q]||0)+1;});
 $('bilan').replaceChildren(...Object.entries(n).sort((a,b)=>b[1]-a[1]).map(([k,v])=>{const s=document.createElement('span'),b=document.createElement('b');b.textContent=v;s.append(maj(k)+' : ',b);return s;}));
 $('lignes').replaceChildren(...journal.slice(-300).reverse().map(l=>{const tr=document.createElement('tr');[jour(l.t),heure(l.t),maj(l.q),l.v.replace('.',',')].forEach(x=>{const td=document.createElement('td');td.textContent=x;tr.append(td);});return tr;}));
 $('vide').hidden=journal.length>0;$('defile').hidden=$('bilan').hidden=!journal.length;$('csv').disabled=$('vider').disabled=!journal.length;try{localStorage.setItem(CLE+'-journal',JSON.stringify(journal.slice(-5000)));}catch(e){}}
VBMicrobit.surLigne(l=>{const m=/^JOURNAL;([^;]*);(.*)$/.exec(l);if(m){journal.push({t:Date.now(),q:m[1]||'(sans nom)',v:m[2]});montrerJournal();}});
// une cellule qui commence par = + - @ serait lue comme une formule par le tableur
const cellule=s=>/^[=+@]|^-(?!\d)/.test(s)?"'"+s:s;
$('csv').onclick=()=>donner('\ufeff'+['Date;Heure;Quoi;Valeur',...journal.map(l=>[jour(l.t),heure(l.t),cellule(l.q),cellule(l.v.replace('.',','))].join(';'))].join('\r\n'),'journal-animaux.csv','text/csv');
$('vider').onclick=()=>{if(confirm('Effacer toutes les lignes du journal ? Enregistre-les d’abord si tu en as besoin.')){journal=[];montrerJournal();}};
montrerJournal();afficher('station');VBMicrobit.precharger();
window.STATION_TEST={ws,generer,poser,mettreCarte,prog,B,M,S,V,N,at};
if(window.ResizeObserver)new ResizeObserver(()=>Blockly.svgResize(ws)).observe($('blocs'));
})();
