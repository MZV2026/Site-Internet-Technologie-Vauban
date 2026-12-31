// Barrière de parking — simulateur : exécute le programme en blocs de VAUBLOCKS sans la carte, avec une horloge simulée.
// Le même moteur sert à l'essai à l'écran et à la vérification des missions (sans affichage).
// Un « monde » : t (secondes), rouge, verte, angle (null tant que le programme n'a rien demandé), vars, trace (changements), bouton(t, monde) et passage(t, monde), plaque(t, monde) : « A » autorisée, « R » refusée, « 0 » aucune.
(function(){'use strict';
const PAS=.02;   // durée d'un tour de boucle, en secondes
function creerMonde(entrees){return {t:0,rouge:false,verte:false,angle:null,vars:{},trace:[{t:0,rouge:false,verte:false,angle:null}],zero:0,inconnus:new Set(),bouton:()=>false,passage:()=>false,plaque:()=>'0',...entrees};}
const noter=m=>{const d=m.trace[m.trace.length-1];if(d.rouge!==m.rouge||d.verte!==m.verte||d.angle!==m.angle)m.trace.push({t:m.t,rouge:m.rouge,verte:m.verte,angle:m.angle});};
const etat=(m,t)=>{let r=m.trace[0];for(const e of m.trace){if(e.t>t+1e-9)break;r=e;}return r;};

const num=x=>typeof x==='boolean'?+x:Number(x)||0;
// calcul d'un bloc valeur. noms : identifiant du module → nom (« DEL rouge », « Servomoteur »…)
function valeur(b,m,noms){if(!b)return 0;const f=b.fields||{},v=n=>{const i=(b.inputs||{})[n];return i?valeur(i.block||i.shadow,m,noms):0;},id=f.INST;
 switch(b.type){
 case 'math_number':return Number(f.NUM)||0;
 case 'vb_case':return Number(String(f.NUM||'0').replace(',','.'))||0;
 case 'logic_boolean':return f.BOOL==='TRUE';
 case 'logic_negate':return !v('BOOL');
 case 'logic_operation':return f.OP==='OR'?!!v('A')||!!v('B'):!!v('A')&&!!v('B');
 case 'logic_compare':return compare(f.OP,num(v('A')),num(v('B')));
 case 'vb_between':return compare(f.OP1,num(v('A')),num(v('B')))&&compare(f.OP2,num(v('B')),num(v('C')));
 case 'math_arithmetic':{const a=num(v('A')),c=num(v('B'));return f.OP==='ADD'?a+c:f.OP==='MINUS'?a-c:f.OP==='MULTIPLY'?a*c:f.OP==='POWER'?a**c:c?a/c:0;}
 case 'math_constrain':return Math.max(num(v('LOW')),Math.min(num(v('HIGH')),num(v('VALUE'))));
 case 'variables_get':return m.vars[f.VAR.id]||0;
 case 'vb_timer':return m.t-m.zero;
 case 'vb_button_pressed':return noms[id]==='Bouton-poussoir'&&!!m.bouton(m.t,m);
 case 'vb_passage':return noms[id]==='Capteur de passage'&&!!m.passage(m.t,m);
 case 'vb_plaque':return m.plaque(m.t,m)===f.ETAT;
 default:m.inconnus.add(b.type);return 0;}}
const compare=(o,a,b)=>o==='EQ'?a===b:o==='NEQ'?a!==b:o==='LT'?a<b:o==='LTE'?a<=b:o==='GT'?a>b:a>=b;

const STOP={};
// chaque « yield » donne une durée d'attente en secondes
function* suite(b,m,noms){for(;b;b=b.next&&b.next.block){const f=b.fields||{},ent=n=>{const i=(b.inputs||{})[n];return i&&(i.block||i.shadow);},v=n=>valeur(ent(n),m,noms),nom=noms[f.INST];
 switch(b.type){
 case 'vb_led':case 'vb_led_on':case 'vb_led_off':{const on=b.type==='vb_led'?f.ETAT!=='0':b.type==='vb_led_on';if(nom==='DEL rouge')m.rouge=on;else if(nom==='DEL verte')m.verte=on;noter(m);break;}
 case 'vb_servo_angle':if(nom==='Servomoteur'){m.angle=Math.max(0,Math.min(180,num(v('ANGLE'))));noter(m);}break;
 case 'vb_servo_speed':if(nom==='Servomoteur'){const but=Math.max(0,Math.min(180,num(v('ANGLE')))),vit=Math.max(1,Math.min(100,num(v('SPEED')))),dep=m.angle===null?0:m.angle;
   if(vit<100){const n=Math.ceil(Math.abs(but-dep)/180*50/vit/.05);for(let k=1;k<n;k++){m.angle=dep+(but-dep)*k/n;noter(m);yield .05;}}m.angle=but;noter(m);}break;
 case 'vb_delay':{const q=Math.max(0,Number(f.MS)||0);yield f.UNIT==='s'?q:q/1000;break;}
 case 'vb_repeat':for(let k=0,n=Math.round(num(v('TIMES')));k<n;k++){yield* suite(ent('DO'),m,noms);yield 0;}break;
 case 'vb_wait_until':while(!v('COND'))yield PAS;break;
 case 'vb_timer_reset':m.zero=m.t;break;
 case 'controls_if':{const x=b.extraState||{},n=1+(x.elseIfCount||0);let fait=false;for(let k=0;k<n&&!fait;k++)if(v('IF'+k)){fait=true;yield* suite(ent('DO'+k),m,noms);}if(!fait&&x.hasElse)yield* suite(ent('ELSE'),m,noms);break;}
 case 'variables_set':m.vars[f.VAR.id]=num(v('VALUE'));break;
 case 'math_change':m.vars[f.VAR.id]=(m.vars[f.VAR.id]||0)+num(v('DELTA'));break;
 case 'vb_serial':break;
 case 'vb_stop':throw STOP;
 default:m.inconnus.add(b.type);}}}
function* programme(blocs,m,noms){const l=(blocs&&blocs.blocks&&blocs.blocks.blocks)||[],de=t=>{const b=l.find(x=>x.type===t);return b&&b.inputs&&b.inputs.DO&&b.inputs.DO.block;};
 try{yield* suite(de('vb_setup'),m,noms);const corps=de('vb_loop');while(corps){yield* suite(corps,m,noms);yield PAS;}}catch(e){if(e!==STOP)throw e;}}

// déroule tout de suite un programme pendant « duree » secondes simulées
function derouler(blocs,noms,duree,entrees){const m=creerMonde(entrees),g=programme(blocs,m,noms);let tours=0;while(m.t<duree&&tours++<60000){const r=g.next();if(r.done)break;m.t+=r.value||.001;if(m.surPas)m.surPas(m);}m.t=duree;return m;}

window.Barriere={creerMonde,programme,derouler,etat};
})();
