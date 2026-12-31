// Station animaux — partie commune au mode « Missions » et au mode complet : aspect des blocs, traduction en Python, petits outils.
(function(){'use strict';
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
const ouvrirEspace=(div,options)=>Blockly.inject(div,{media:'blockly/media/',renderer:'zelos',theme,...options});

// ---- blocs → Python (par moteur.js)
const stmt=(b,n)=>b&&b.getInputTargetBlock(n),isNum=v=>/^-?\d+(\.\d+)?$/.test(v),BOOL=new Set([...VBMicrobit.BOOLEENS,'vb_between','logic_compare','logic_boolean','logic_operation','logic_negate']);
const INTERDITS=new Set('False None True and as assert async await break class continue def del elif else except finally for from global if import in is lambda nonlocal not or pass raise return try while with yield'.split(' '));
let avis=[],vars={};
const warn=m=>{if(!avis.includes(m))avis.push(m);};
function varOf(b){const ws=b.workspace,id=b.getFieldValue('VAR'),v=ws.getVariableMap().getVariableById(id),name=v?v.getName():String(id);
 if(!vars[id]){let c=name.normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^A-Za-z0-9_]+/g,'_').replace(/^_+|_+$/g,'')||'variable';if(/^\d/.test(c))c='v_'+c;if(INTERDITS.has(c))c+='_var';const pris=Object.values(vars).map(x=>x.c);let u=c,n=2;while(pris.includes(u))u=c+'_'+n++;vars[id]={name,c:u,kinds:new Set(),set:false,used:true};}
 return vars[id];}
const kindOf=b=>!b?'int':BOOL.has(b.type)?'bool':'int';
// options : carte, titre, et pour les missions source (caméra), equipe (groupe radio) et telemetre (hcsr04p : deux fils de signal ; sinon Grove)
function generer(ws,options){avis=[];vars={};const tops=ws.getTopBlocks(true),nb=t=>tops.filter(b=>b.type===t).length,ev=tops.filter(b=>/^vb_mb_ev_/.test(b.type)).length,perdus=tops.length-nb('vb_setup')-nb('vb_loop')-ev;
 if(nb('vb_setup')>1)warn('Il y a plusieurs blocs « Au démarrage de la carte » : seul le premier est utilisé.');
 if(nb('vb_loop')>1)warn('Il y a plusieurs blocs « Répéter indéfiniment » : seul le premier est utilisé.');
 if(perdus)warn(perdus>1?perdus+' groupes de blocs sont posés en dehors du programme : ils sont ignorés.':'Un bloc est posé en dehors du programme : il est ignoré.');
 const corps=VBMicrobit.generer({ws,stmt,valeurMon:b=>stmt(b,'V'),instOf:()=>null,TYPES:{},warn,isNum,varOf,kindOf,varInfo:()=>vars,INSTS:[],pinsOf:()=>[],...options});
 return {code:'# '+(options.projet||'Station animaux')+' : '+options.titre+'\n\n'+corps,avis};}

// raccourcis pour décrire un programme en blocs
const N=n=>({shadow:{type:'math_number',fields:{NUM:n}}});
const B=(type,fields,inputs)=>({type,...(fields?{fields}:{}),...(inputs?{inputs}:{})}),M=(t,f,i)=>B('vb_mb_'+t,f,i),V=b=>({block:b}),S=(...l)=>{for(let k=0;k<l.length-1;k++)l[k].next={block:l[k+1]};return {block:l[0]};},at=(b,x,y)=>({...b,x,y});
const prog=(blocks,variables)=>({blocks:{languageVersion:0,blocks},...(variables?{variables}:{})});
const donner=(contenu,nom,type)=>{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([contenu],{type}));a.download=nom;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),3000);};
window.Station={ouvrirEspace,generer,donner,N,B,M,V,S,at,prog};
})();
