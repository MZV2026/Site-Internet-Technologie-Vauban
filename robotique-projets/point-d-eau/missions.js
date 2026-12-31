// Point d'eau — huit missions et un bonus avec la caméra (à partir du CM1) : une consigne à la fois, peu de blocs, un seul programme qui grandit.
// Le moteur, l'aspect et la webcam viennent de ../station-animaux/ ; cette page a ses propres missions et son propre travail enregistré.
(function(){'use strict';
const $=i=>document.getElementById(i),{ouvrirEspace,donner,N,B,M,V,S,at,prog}=Station;
const MEDIA='../station-animaux/blockly/media/';
const ws=ouvrirEspace('blocs',{media:MEDIA,toolbox:{kind:'flyoutToolbox',contents:[]},trashcan:true,grid:{spacing:40,length:4,colour:'#e3d8cc',snap:true},zoom:{controls:true,wheel:false,startScale:.78,maxScale:1.6,minScale:.45},move:{scrollbars:true,drag:true,wheel:true}});

// ---- vérifier les blocs : un événement contient-il ce qu'il faut ?
const evs=(l,t,f)=>l.filter(b=>b.type==='vb_mb_'+t&&(!f||f(b)));
const contient=(b,types)=>b.getDescendants(false).some(x=>x!==b&&(!types||types.includes(x.type)));
const val=(b,n)=>b.getFieldValue(n),AFFICHE=['vb_mb_icone','vb_mb_leds','vb_mb_texte'];
const demarre=(l,types)=>l.some(b=>b.type==='vb_setup'&&contient(b,types));

// ---- les missions. « carte » : 'station' ou 'panneau' ; un but sans « ok » se valide à l'envoi du programme
const bl=(t,fields)=>({kind:'block',type:t,...(fields?{fields}:{})}),m=(t,f)=>bl('vb_mb_'+t,f),IMG=[m('icone'),m('leds')],SON=m('air',{M:'POWER_UP'}),ATT=bl('vb_delay');
// « brancher » : ce qu'on ajoute au montage avant de programmer
const MISSIONS=[
{nom:'Réveille la carte',brancher:'Pose la micro:bit dans la carte REKA:BIT, puis allume la REKA:BIT.',texte:'Quand on l’allume, ton point d’eau doit montrer son visage. Choisis une image ou dessine la tienne.',
 blocs:[...IMG,m('texte',{TXT:'Bonjour'}),ATT],
 buts:[{t:'Mets une image dans « Au démarrage de la carte ».',ok:l=>demarre(l,AFFICHE)},{t:'Envoie le programme à la carte.',envoi:'station'}],
 indices:['Attrape le bloc « montrer l’icône » et accroche-le sous « Au démarrage de la carte ».','Si une croix reste à l’écran, la REKA:BIT est éteinte : allume-la.','Tes blocs doivent ressembler à ceci :'],
 modele:()=>B('vb_setup',null,{DO:S(M('icone',{ICONE:'HAPPY'}))}),
 defi:'Défi : fais aussi défiler le nom de ton équipe.'},
{nom:'Mesure l’eau',brancher:'Le télémètre sur la prise P13. Fixe-le au-dessus du bac, tourné vers l’eau.',texte:'Le télémètre envoie un son que tu n’entends pas. Le son rebondit sur l’eau et revient : la carte calcule la distance !',
 blocs:[m('ev_bouton',{B:'a'}),m('montre_eau')],
 buts:[{t:'Quand on appuie sur A, montre la distance de l’eau.',ok:l=>evs(l,'ev_bouton',b=>val(b,'B')==='a'&&contient(b,['vb_mb_montre_eau'])).length>0},{t:'Envoie le programme, puis mesure avec le bac plein et le bac presque vide.',envoi:'station'}],
 indices:['Pose « lorsque le bouton A est pressé » dans un endroit vide. Il ne s’accroche pas aux autres.','Si la carte montre « ? », vérifie le câble du télémètre et sa position.','Tes blocs doivent ressembler à ceci :'],
 modele:()=>M('ev_bouton',{B:'a'},{DO:S(M('montre_eau'))}),
 defi:'Note tes deux mesures sur une feuille : tu en auras besoin tout de suite !'},
{nom:'L’eau est basse !',texte:'Ton point d’eau doit donner l’alerte quand le bac se vide. À partir de quelle distance ? Choisis un nombre entre tes deux mesures.',
 blocs:[m('ev_basse'),...IMG,SON,ATT],
 buts:[{t:'Mets une image dans « lorsque l’eau est à plus de … cm ».',ok:l=>evs(l,'ev_basse',b=>contient(b,AFFICHE)).length>0},{t:'Envoie le programme, puis enlève de l’eau pour tester.',envoi:'station'}],
 indices:['Bac plein : petit nombre. Bac vide : grand nombre. Choisis un nombre entre les deux.','Clique sur le nombre 12 pour le changer.','L’alerte ressemble à ceci :'],
 modele:()=>M('ev_basse',{CM:12},{DO:S(M('icone',{ICONE:'SAD'}))}),
 defi:'Défi : ajoute une petite musique à ton alerte.'},
{nom:'La pompe',brancher:'Avec un adulte : la pompe sur les bornes MOTOR 1. La pompe va dans la réserve, sous l’eau. Le tuyau va dans le bac. Rallume le boîtier de piles.',texte:'Une petite pompe va remplir le bac. D’abord, c’est toi qui la commandes, avec le bouton B.',
 blocs:[m('ev_bouton',{B:'b'}),m('pompe'),...IMG],
 buts:[{t:'Quand on appuie sur B, donne de l’eau.',ok:l=>evs(l,'ev_bouton',b=>val(b,'B')==='b'&&contient(b,['vb_mb_pompe'])).length>0},{t:'Envoie le programme, puis appuie sur B.',envoi:'station'}],
 indices:['Commence par 2 secondes, puis regarde combien d’eau est arrivée.','La carte écrit « plein », « ? » ou « reserve ? » : elle refuse de pomper pour éviter un problème. Cherche lequel !','Tes blocs doivent ressembler à ceci :'],
 modele:()=>M('ev_bouton',{B:'b'},{DO:S(M('pompe',{S:2}))}),
 defi:'Défi : mesure avec un verre gradué combien d’eau la pompe donne en 5 secondes.'},
{nom:'Il se remplit tout seul',texte:'Le capteur sait quand l’eau est basse. La pompe sait remplir. Fais-les travailler ensemble !',
 blocs:[m('ev_basse'),m('pompe'),...IMG],
 buts:[{t:'Quand l’eau est basse, donne de l’eau.',ok:l=>evs(l,'ev_basse',b=>contient(b,['vb_mb_pompe'])).length>0},{t:'Envoie le programme, enlève de l’eau et regarde.',envoi:'station'}],
 indices:['Garde ton bloc de la mission 3 et ajoute « donner de l’eau » dedans.','La carte vérifie de nouveau toutes les 10 secondes, jusqu’à ce qu’il y ait assez d’eau.','L’ensemble ressemble à ceci :'],
 modele:()=>M('ev_basse',{CM:12},{DO:S(M('icone',{ICONE:'SAD'}),M('pompe',{S:2}))}),
 defi:'Défi : combien de temps faut-il pour remplir le bac ? Chronomètre !'},
{nom:'Il fait chaud',brancher:'Le capteur de température sur la prise P1, à l’ombre et au sec. Laisse la prise P0 vide.',texte:'Quand il fait très chaud, les animaux ont plus soif et l’eau disparaît plus vite. Ton point d’eau va se remplir plus tôt, pour garder de l’eau d’avance.',
 blocs:[m('ev_logo'),m('montre_temp'),m('ev_chaud_basse'),m('pompe'),...IMG],
 buts:[{t:'Quand on touche le logo doré, montre la température.',ok:l=>evs(l,'ev_logo',b=>contient(b,['vb_mb_montre_temp'])).length>0},{t:'Quand il fait chaud, donne de l’eau plus tôt.',ok:l=>evs(l,'ev_chaud_basse',b=>contient(b,['vb_mb_pompe'])).length>0},{t:'Envoie le programme, puis réchauffe le capteur entre tes doigts.',envoi:'station'}],
 indices:['Pose « lorsque le logo est touché » et mets « montrer la température » dedans.','Garde ton bloc « lorsque l’eau est à plus de … cm ». Dans le nouveau bloc, choisis un nombre de cm plus petit : la pompe démarre plus tôt.','Pour tester sans attendre l’été : choisis 1 degré de plus que la classe, et un niveau d’eau entre tes deux nombres.','Le remplissage d’été ressemble à ceci :'],
 modele:()=>M('ev_chaud_basse',{C:28,CM:10},{DO:S(M('icone',{ICONE:'ANGRY'}),M('pompe',{S:2}))}),
 defi:'Défi : cherche à partir de quelle température les oiseaux souffrent de la chaleur.'},
{nom:'Compte les visites',brancher:'Le détecteur de mouvement sur la prise P15. Il se règle tout seul pendant une minute.',texte:'Combien d’animaux viennent au point d’eau ? Le détecteur sent la chaleur de ceux qui bougent, même la nuit.',
 blocs:[m('ev_visite'),m('ajoute'),m('ev_bouton',{B:'ab'}),m('visites'),...IMG],
 buts:[{t:'Quand un animal s’approche, ajoute une visite.',ok:l=>evs(l,'ev_visite',b=>contient(b,['vb_mb_ajoute'])).length>0},{t:'Quand on appuie sur A et B ensemble, montre le nombre de visites.',ok:l=>evs(l,'ev_bouton',b=>val(b,'B')==='ab'&&contient(b,['vb_mb_visites'])).length>0},{t:'Envoie le programme, attends une minute, puis passe ta main devant.',envoi:'station'}],
 indices:['Entre deux visites, ne bouge plus pendant 5 secondes : sinon la carte croit que c’est le même animal.','Garde tes blocs des boutons A et B, et ajoute celui de A+B.','Le compteur ressemble à ceci :'],
 modele:()=>M('ev_visite',null,{DO:S(M('ajoute'))}),
 defi:'Défi : note les visites chaque jour, puis fais un graphique.'},
{nom:'L’alerte à distance',deux:true,brancher:'Une deuxième micro:bit, avec son câble ou ses piles.',texte:'Personne ne reste toute la journée près du bac. Une deuxième carte, dans la classe, doit prévenir quand l’eau est basse.',
 blocs:[m('ev_basse'),m('previent')],blocs2:[m('ev_alerte'),...IMG,m('efface'),SON,ATT,{...bl('vb_repeat'),inputs:{TIMES:N(5)}}],
 buts:[{t:'Carte 1 : quand l’eau est basse, préviens l’autre carte.',carte:'station',ok:l=>evs(l,'ev_basse',b=>contient(b,['vb_mb_previent'])).length>0},{t:'Envoie le programme à la carte 1.',envoi:'station'},{t:'Carte 2 : quand l’autre carte prévient, montre une alerte.',carte:'panneau',ok:l=>evs(l,'ev_alerte',b=>contient(b)).length>0},{t:'Envoie le programme à la carte 2.',envoi:'panneau'}],
 indices:['Carte 1 : ajoute « prévenir l’autre carte » dans ton bloc « lorsque l’eau est à plus de … cm ».','Avec un seul ordinateur, clique sur « Carte 2 : dans la classe », au-dessus des blocs. Cette carte a son propre programme.','La carte 2 ressemble à ceci :'],
 modele:()=>M('ev_alerte',null,{DO:S(M('icone',{ICONE:'NO'}),M('air',{M:'BADDY'}))}),
 defi:'Enlève de l’eau : la carte 2 doit réagir. Défi : jusqu’à quelle distance les deux cartes se parlent-elles ?'},
{nom:'Qui vient boire ?',bonus:true,camera:true,texte:'Le détecteur sent un animal, mais lequel ? La caméra le reconnaît. Choisis au moins deux animaux et donne à chacun son image.',
 blocs:[m('ev_animal',{A:'1'}),m('ev_animal',{A:'2'}),...IMG,SON,ATT],
 buts:[{t:'Un premier animal a son signal.',ok:l=>especes(l)>0},{t:'Un deuxième animal a un autre signal.',ok:l=>especes(l)>1},{t:'Envoie le programme à la carte.',envoi:'station'},{t:'Montre une photo d’animal à la webcam et regarde ta carte.',vu:true}],
 indices:['Pose un bloc vert par animal, dans un endroit vide.','Montre la photo bien à plat, pas trop près, et attends une seconde.','Un des deux blocs ressemble à ceci :'],
 modele:()=>M('ev_animal',{A:'1'},{DO:S(M('icone',{ICONE:'DUCK'}))}),
 defi:'Défi : montre 10 photos et compte combien de fois la caméra a raison.'}];
function especes(l){return new Set(evs(l,'ev_animal',b=>val(b,'A')!=='x'&&contient(b)).map(b=>val(b,'A'))).size;}

// ---- travail de l'équipe, gardé dans le navigateur
const CLE='point-d-eau-missions',CARTE={station:'mbreka',panneau:'mbseule'},POSTES=['deux','station','panneau'];
const depart=()=>({...B('vb_setup'),deletable:false}),neuf=()=>({mission:0,faites:[],envois:{},vus:{},equipe:1+Math.floor(Math.random()*99),source:'webcam',telemetre:'hcsr04p',poste:'deux',ordre:2,station:null,panneau:null});
// avant le 31 décembre 2026, la caméra était la mission 8 et l'alerte à distance la mission 9 : un travail ancien est remis dans le nouvel ordre
const DISTANCE=MISSIONS.findIndex(k=>k.deux);
function ranger(d){if(!d||d.ordre===2)return d;const n=i=>+i===7?8:+i===8?7:+i,cles=o=>Object.fromEntries(Object.entries(o||{}).map(([c,v])=>[c.replace(/^\d+/,n),v]));return {...d,ordre:2,mission:n(d.mission|0),faites:Array.isArray(d.faites)?d.faites.map(n):[],envois:cles(d.envois),vus:cles(d.vus)};}
let e=neuf(),role='station',pret=false,rang=0,apercu=null;
function reprendre(d){d=ranger(d);const n=neuf();e={...n,...d};e.mission=Math.min(Math.max(0,e.mission|0),MISSIONS.length-1);if(!Array.isArray(e.faites))e.faites=[];if(!(e.equipe>=1&&e.equipe<=99))e.equipe=n.equipe;if(!POSTES.includes(e.poste))e.poste='deux';if(e.source!=='husky')e.source='webcam';if(e.telemetre!=='grove')e.telemetre='hcsr04p';e.envois=e.envois||{};e.vus=e.vus||{};}
try{const d=JSON.parse(localStorage.getItem(CLE));if(d)reprendre(d);}catch(x){}
const garder=()=>{e[role]=Blockly.serialization.workspaces.save(ws);sauver();},sauver=()=>{try{localStorage.setItem(CLE,JSON.stringify(e));}catch(x){}};
// espaces insécables : pas de guillemet ni de « ! » seul au bout d'une ligne
const fr=t=>t.replace(/« /g,'«\u00a0').replace(/ ([»:!?;])/g,'\u00a0$1').replace(/(carte|mission) (\d)/gi,'$1\u00a0$2');
const mission=()=>MISSIONS[e.mission];

function poser(r){role=r;pret=false;Blockly.Events.disable();
 const debut=()=>prog([at(depart(),40,40)]);
 try{Blockly.serialization.workspaces.load(e[r]||debut(),ws);}catch(x){console.error(x);Blockly.serialization.workspaces.load(debut(),ws);}finally{Blockly.Events.enable();ws.clearUndo();pret=true;}
 document.querySelectorAll('#onglets button').forEach(b=>b.setAttribute('aria-selected',b.dataset.role===r));
 bibliotheque();mettreAJour();ws.scroll(20,20);}
const bibliotheque=()=>{const k=mission();ws.updateToolbox({kind:'flyoutToolbox',contents:role==='panneau'?k.blocs2:k.blocs});};
function generer(){const {code,avis}=Station.generer(ws,{projet:'Point d’eau',carte:CARTE[role],source:e.source,telemetre:e.telemetre,equipe:100+e.equipe,titre:role==='station'?'carte 1, le bac':'carte 2, dans la classe'});
 $('avis').replaceChildren(...avis.map(a=>{const li=document.createElement('li');li.textContent=a;return li;}));return code;}

// ---- buts : cochés tout seuls
// les blocs de l'autre carte ne sont pas à l'écran : on les relit dans un espace invisible
const cache=new Blockly.Workspace();
function blocsDe(r){const w=cache;if(r===role)return ws.getTopBlocks(true);w.clear();try{Blockly.Events.disable();if(e[r])Blockly.serialization.workspaces.load(e[r],w);}catch(x){}finally{Blockly.Events.enable();}return w.getTopBlocks(true);}
function etatButs(){const k=mission();let avant=true;return k.buts.filter(b=>!(b.vu&&e.source==='husky')&&(!k.deux||e.poste==='deux'||(b.carte||b.envoi)===e.poste)).map(b=>{let ok;
  if(b.ok){ok=b.ok(blocsDe(b.carte||'station'));avant=avant&&ok;}else if(b.envoi)ok=!!e.envois[e.mission+b.envoi];else ok=!!e.vus[e.mission];return {t:b.t,ok};});}
function mettreAJour(){generer();const l=etatButs(),tout=l.every(b=>b.ok);
 $('buts').replaceChildren(...l.map(b=>{const li=document.createElement('li'),i=document.createElement('i'),s=document.createElement('span');i.textContent=b.ok?'✓':'';i.setAttribute('aria-hidden','true');s.textContent=fr(b.t);li.className=b.ok?'ok':'';li.setAttribute('aria-label',b.t+(b.ok?' Fait.':' À faire.'));li.append(i,s);return li;}));
 if(tout&&!e.faites.includes(e.mission)){e.faites.push(e.mission);sauver();}
 $('bravo').hidden=!tout;montrerPas();}
function montrerPas(){const n=e.mission;[...$('pas').querySelectorAll('button')].forEach((b,i)=>{const f=e.faites.includes(i);b.classList.toggle('fait',f);b.firstChild.textContent=f?'✓':MISSIONS[i].bonus?'★':i+1;b.setAttribute('aria-label',(MISSIONS[i].bonus?'Bonus':'Mission '+(i+1))+' : '+MISSIONS[i].nom+(f?', réussie':''));if(i===n)b.setAttribute('aria-current','step');else b.removeAttribute('aria-current');});}
$('pas').append(...MISSIONS.map((k,i)=>{const li=document.createElement('li'),b=document.createElement('button'),n=document.createElement('b'),s=document.createElement('span');b.type='button';s.textContent=(k.bonus?'Bonus : ':'')+k.nom;b.append(n,s);b.onclick=()=>aller(i);li.append(b);return li;}));

function cacherIndices(){rang=0;$('indices').replaceChildren();$('modele').hidden=true;if(apercu){apercu.dispose();apercu=null;}$('indice').disabled=false;$('indice').textContent='Un indice';}
function aller(i){if(pret)garder();taire();e.mission=i;sauver();const k=mission();
 $('titre').textContent=(k.bonus?'Bonus : ':(i+1)+'. ')+k.nom;$('consigne').textContent=fr(k.texte);$('defi').textContent=fr(k.defi);$('suite').textContent=i<MISSIONS.length-1?(MISSIONS[i+1].bonus?'Aller au bonus':'Mission suivante'):'Retour aux projets';
 cacherIndices();$('brancher').hidden=!k.brancher;$('brancher').lastChild.textContent=fr(k.brancher||'');$('onglets').hidden=!k.deux||e.poste!=='deux';$('memeEquipe').hidden=!k.deux;poser(k.deux&&e.poste==='panneau'?'panneau':'station');camera();dire('Relie la carte à l’ordinateur avec le câble USB.');}
function camera(){const voir=!!mission().camera&&e.source!=='husky';$('colCam').hidden=!voir;$('page').classList.toggle('sansCam',!voir);Webcam.choisir(e.source==='husky');if(!voir)Webcam.arreter();Blockly.svgResize(ws);}
$('indice').onclick=()=>{const k=mission(),li=document.createElement('li');const t=k.indices[rang++];li.textContent=fr(t);$('indices').append(li);
 if(/ceci :$/.test(t)){$('modele').hidden=false;apercu=ouvrirEspace('modele',{media:MEDIA,readOnly:true,zoom:{startScale:.64},move:{scrollbars:false,drag:false,wheel:false}});Blockly.serialization.workspaces.load(prog([at(k.modele(),0,0)]),apercu);apercu.scroll(12,12);}
 if(rang>=k.indices.length)$('indice').disabled=true;else $('indice').textContent='Un autre indice';};
$('suite').onclick=()=>{if(e.mission<MISSIONS.length-1){aller(e.mission+1);$('titre').focus();}else location.href='../';};

// ---- lecture à voix haute, pour ceux que la lecture ralentit
const voix=window.speechSynthesis;$('ecouter').hidden=!voix;
function taire(){if(voix)voix.cancel();$('ecouter').textContent='Écouter';}
$('ecouter').onclick=()=>{if(voix.speaking){taire();return;}const u=new SpeechSynthesisUtterance([mission().brancher?'À brancher. '+mission().brancher:'',mission().texte,...etatButs().map(b=>b.t)].join(' ').replace(/[«»]/g,''));u.lang='fr-FR';u.rate=.95;const v=voix.getVoices().find(x=>/^fr/i.test(x.lang));if(v)u.voice=v;u.onend=u.onerror=()=>{$('ecouter').textContent='Écouter';};$('ecouter').textContent='Arrêter';voix.speak(u);};

// ---- actions
ws.addChangeListener(x=>{if(!pret||x.isUiEvent)return;mettreAJour();garder();});
$('annuler').onclick=()=>ws.undo(false);
const dire=(t,f,c)=>{$('etat').textContent=t;$('etat').className='info '+(c||'');$('avance').style.width=Math.round((f||0)*100)+'%';};
const expliquer=x=>VBMicrobit.expliquer(x).replace(/« Téléverser »/g,'« Envoyer à la carte »').replace(/ Sinon : « Télécharger .hex ».*/,'');
$('onglets').onclick=x=>{const b=x.target.closest('[data-role]');if(!b||b.dataset.role===role)return;garder();poser(b.dataset.role);dire(role==='panneau'?'Débranche la carte 1 et branche la carte 2.':'Débranche la carte 2 et branche la carte 1.');};
$('televerser').onclick=async()=>{if(!navigator.usb){dire(expliquer({code:'unsupported'}),0,'err');return;}
 const b=$('televerser'),i=e.mission,r=role,code=generer(),pretes=MISSIONS[i].buts.filter(x=>x.ok&&(x.carte||'station')===r).every(x=>x.ok(ws.getTopBlocks(true)));b.disabled=$('relier').disabled=true;
 try{await VBMicrobit.televerser(code,(t,f)=>dire(t,f,f>=1?'ok':''));if(pretes)e.envois[i+r]=true;else dire('Programme envoyé, mais la mission n’est pas finie : regarde les cases à cocher.',1);sauver();mettreAJour();}
 catch(x){dire(expliquer(x),0,'err');}b.disabled=$('relier').disabled=false;Webcam.lien();};
$('relier').onclick=async()=>{if(!navigator.usb){dire('Possible seulement dans Chrome ou Edge sur ordinateur.',0,'err');return;}try{await VBMicrobit.connecter();dire('Carte reliée. Elle garde son programme.',0,'ok');}catch(x){dire(expliquer(x),0,'err');}Webcam.lien();};
// la photo compte seulement si la carte est reliée et a déjà reçu le programme de la mission
Webcam.vu=()=>{const i=e.mission;if(!e.vus[i]&&e.envois[i+'station']&&VBMicrobit.relie()){e.vus[i]=true;sauver();mettreAJour();}};

// ---- réglages de l'adulte
$('equipe').append(...Array.from({length:99},(_,i)=>new Option(i+1,i+1)));
const reglages=()=>{$('equipe').value=e.equipe;$('numero').textContent=e.equipe;$('source').value=e.source;$('telemetre').value=e.telemetre;$('poste').value=e.poste;};
$('equipe').onchange=x=>{e.equipe=+x.target.value;reglages();mettreAJour();sauver();};
$('telemetre').onchange=x=>{e.telemetre=x.target.value;mettreAJour();sauver();};
$('source').onchange=x=>{e.source=x.target.value;camera();mettreAJour();sauver();};
$('poste').onchange=x=>{e.poste=x.target.value;aller(e.poste==='panneau'?DISTANCE:e.mission);};
const charger=d=>{pret=false;reprendre(d);reglages();aller(e.mission);};
$('enregistrer').onclick=()=>{garder();donner(JSON.stringify({app:'POINT-D-EAU',format:1,...e},null,1),'point-d-eau-equipe-'+e.equipe+'.missions','application/json');};
$('ouvrir').onchange=async x=>{const f=x.target.files[0];x.target.value='';if(!f)return;let d;try{d=JSON.parse(await f.text());if(d.app!=='POINT-D-EAU')throw 0;}catch(_){dire('Ce fichier n’est pas un travail du projet « Point d’eau ».',0,'err');return;}
 if(confirm('Ouvrir ce travail remplacera celui qui est à l’écran. Continuer ?')){const {app,format,...reste}=d;charger(reste);}};
$('zero').onclick=()=>{if(confirm('Effacer tout le travail de cette équipe ? Enregistre-le d’abord si tu veux le garder.'))charger({ordre:2,source:e.source,telemetre:e.telemetre,poste:e.poste});};
VBMicrobit.choisirCarte('mbreka',ws);reglages();aller(e.mission);VBMicrobit.precharger();
window.MISSIONS_TEST={ws,generer,poser,aller,prog,B,M,S,V,N,at,etatButs,etat:()=>e};
if(window.ResizeObserver)new ResizeObserver(()=>Blockly.svgResize(ws)).observe($('blocs'));
})();
