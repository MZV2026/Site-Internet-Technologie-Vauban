// Station animaux — mode « Missions » (à partir du CM1) : une consigne à la fois, peu de blocs, un seul programme qui grandit.
(function(){'use strict';
const $=i=>document.getElementById(i),{ouvrirEspace,donner,N,B,M,V,S,at,prog}=Station;
const ws=ouvrirEspace('blocs',{toolbox:{kind:'flyoutToolbox',contents:[]},trashcan:true,grid:{spacing:40,length:4,colour:'#e3d8cc',snap:true},zoom:{controls:true,wheel:false,startScale:.78,maxScale:1.6,minScale:.45},move:{scrollbars:true,drag:true,wheel:true}});

// ---- vérifier les blocs : un événement contient-il ce qu'il faut ?
const evs=(l,t,f)=>l.filter(b=>b.type==='vb_mb_'+t&&(!f||f(b)));
const contient=(b,types)=>b.getDescendants(false).some(x=>x!==b&&(!types||types.includes(x.type)));
const val=(b,n)=>b.getFieldValue(n),AFFICHE=['vb_mb_icone','vb_mb_leds','vb_mb_texte'];
const demarre=(l,types)=>l.some(b=>b.type==='vb_setup'&&contient(b,types));

// ---- les missions. « carte » : 'station' ou 'panneau' ; un but sans « ok » se valide à l'envoi du programme
const bl=(t,fields)=>({kind:'block',type:t,...(fields?{fields}:{})}),m=(t,f)=>bl('vb_mb_'+t,f),IMG=[m('icone'),m('leds')],SON=m('air',{M:'POWER_UP'}),ATT=bl('vb_delay');
const MISSIONS=[
{nom:'Réveille la carte',texte:'Quand on l’allume, ta station doit montrer son visage. Choisis une image ou dessine la tienne.',
 blocs:[...IMG,m('texte',{TXT:'Bonjour'}),ATT],
 buts:[{t:'Mets une image dans « Au démarrage de la carte ».',ok:l=>demarre(l,AFFICHE)},{t:'Envoie le programme à la carte.',envoi:'station'}],
 indices:['Attrape le bloc « montrer l’icône » et accroche-le sous « Au démarrage de la carte ».','Clique sur la petite image du bloc pour en choisir une autre.','Tes blocs doivent ressembler à ceci :'],
 modele:()=>B('vb_setup',null,{DO:S(M('icone',{ICONE:'HAPPY'}))}),
 defi:'Défi : fais aussi défiler le nom de ton équipe.'},
{nom:'Le bouton magique',texte:'La carte a deux boutons, A et B. Chacun doit faire quelque chose de différent. À toi d’inventer !',
 blocs:[m('ev_bouton',{B:'a'}),...IMG,SON,ATT],
 buts:[{t:'Quand on appuie sur A, il se passe quelque chose.',ok:l=>evs(l,'ev_bouton',b=>val(b,'B')==='a'&&contient(b)).length>0},{t:'Quand on appuie sur B, il se passe autre chose.',ok:l=>evs(l,'ev_bouton',b=>val(b,'B')==='b'&&contient(b)).length>0},{t:'Envoie le programme, puis appuie sur les boutons.',envoi:'station'}],
 indices:['Pose le bloc « lorsque le bouton A est pressé » dans un endroit vide. Il ne s’accroche pas aux autres.','Prends-en un deuxième et clique sur A pour le changer en B.','Mets une image ou une mélodie à l’intérieur de chacun, comme ceci :'],
 modele:()=>M('ev_bouton',{B:'b'},{DO:S(M('icone',{ICONE:'HEART'}))}),
 defi:'Défi : ajoute une petite animation avec deux images et le bloc « attendre ».'},
{nom:'L’œil de la station',camera:true,texte:'La station a maintenant un œil : la caméra ! Quand elle voit un animal, la carte doit montrer une image.',
 blocs:[m('ev_animal',{A:'x'}),...IMG,SON,ATT],
 buts:[{t:'Mets une image dans « lorsque la caméra voit un animal ».',ok:l=>evs(l,'ev_animal',b=>contient(b,AFFICHE)).length>0},{t:'Envoie le programme à la carte.',envoi:'station'},{t:'Montre une photo d’animal à la webcam et regarde ta carte.',vu:true}],
 indices:['Pose le bloc vert « lorsque la caméra voit un animal » dans un endroit vide.','Mets une image à l’intérieur, comme ceci :','Montre la photo bien à plat, pas trop près, et attends une seconde.'],
 modele:()=>M('ev_animal',{A:'x'},{DO:S(M('icone',{ICONE:'SURPRISED'}))}),
 defi:'Défi : montre 10 photos et compte combien de fois la caméra a raison.'},
{nom:'Chacun son signal',camera:true,texte:'Un oiseau n’est pas un chat ! Choisis au moins deux animaux et donne à chacun son image ou sa musique.',
 blocs:[m('ev_animal',{A:'1'}),m('ev_animal',{A:'2'}),...IMG,SON,ATT],
 buts:[{t:'Un premier animal a son signal.',ok:l=>especes(l)>0},{t:'Un deuxième animal a un autre signal.',ok:l=>especes(l)>1},{t:'Envoie le programme, puis montre les deux animaux.',envoi:'station'}],
 indices:['Dans ton bloc vert de la mission 3, clique sur « un animal » et choisis « un oiseau ».','Pose un autre bloc vert pour le deuxième animal.','Mets un signal différent dans chaque bloc, comme ceci :'],
 modele:()=>M('ev_animal',{A:'2'},{DO:S(M('icone',{ICONE:'HEART'}),M('air',{M:'JUMP_UP'}))}),
 defi:'Défi : ajoute un troisième animal. Et si la caméra voit une personne ?'},
{nom:'Le compteur',camera:true,dessin:true,texte:'Les scientifiques comptent les animaux. Ta carte aussi peut retenir un nombre ! Chaque animal vu compte pour une visite.',
 blocs:[m('ev_animal',{A:'x'}),m('ajoute'),m('ev_logo'),m('visites')],
 buts:[{t:'Quand la caméra voit un animal, ajoute une visite.',ok:l=>evs(l,'ev_animal',b=>contient(b,['vb_mb_ajoute'])).length>0},{t:'Quand on touche le logo doré, montre le nombre de visites.',ok:l=>evs(l,'ev_logo',b=>contient(b,['vb_mb_visites'])).length>0},{t:'Envoie le programme, montre des animaux, puis touche le logo.',envoi:'station'}],
 indices:['Pose un nouveau bloc « lorsque la caméra voit un animal » et mets « ajouter une visite » dedans. Garde tes autres blocs verts !','Pose « lorsque le logo est touché » et mets « montrer le nombre de visites » dedans.','Le compteur ressemble à ceci :'],
 modele:()=>M('ev_animal',{A:'x'},{DO:S(M('ajoute'))}),
 defi:'Défi : note le nombre de visites sur une feuille, puis fais un graphique.'},
{nom:'L’alerte',camera:true,deux:true,texte:'Un animal traverse, vite ! Ta station doit prévenir une deuxième carte, sans fil. Cette carte sera le panneau d’alerte.',
 blocs:[m('ev_animal',{A:'x'}),m('previent')],blocs2:[m('ev_alerte'),...IMG,m('efface'),SON,ATT,{...bl('vb_repeat'),inputs:{TIMES:N(5)}}],
 buts:[{t:'Carte 1 : quand la caméra voit un animal, préviens l’autre carte.',carte:'station',ok:l=>evs(l,'ev_animal',b=>contient(b,['vb_mb_previent'])).length>0},{t:'Envoie le programme à la carte 1.',envoi:'station'},{t:'Carte 2 : quand l’autre carte prévient, montre une alerte.',carte:'panneau',ok:l=>evs(l,'ev_alerte',b=>contient(b)).length>0},{t:'Branche la carte 2 et envoie-lui son programme.',envoi:'panneau'}],
 indices:['Carte 1 : ajoute « prévenir l’autre carte » sous « ajouter une visite ».','Clique sur « Carte 2 : le panneau », au-dessus des blocs. Cette carte a son propre programme.','Le panneau ressemble à ceci :'],
 modele:()=>M('ev_alerte',null,{DO:S(M('icone',{ICONE:'NO'}),M('air',{M:'BADDY'}))}),
 // deux élèves, deux ordinateurs : chacun ne voit que sa carte
 seul:{
  station:{texte:'Un animal traverse, vite ! Ta station doit prévenir la carte de ton équipier, sans fil.',envoi:'Envoie le programme à ta carte.',
   indices:['Garde tes blocs verts. Il faut en compléter un.','Dans « lorsque la caméra voit un animal », ajoute « prévenir l’autre carte », comme ceci :'],modele:()=>M('ev_animal',{A:'x'},{DO:S(M('ajoute'),M('previent'))}),
   defi:'Montre un animal à la webcam : la carte de ton équipier doit réagir. Rien ? Comparez vos numéros d’équipe.'},
  panneau:{texte:'Un animal traverse, vite ! La station de ton équipier va prévenir ta carte, sans fil. Ta carte est le panneau d’alerte.',envoi:'Envoie le programme à ta carte.',
   indices:['Pose le bloc rose « lorsque l’autre carte prévient » dans un endroit vide.','Mets une image ou une musique à l’intérieur, comme ceci :'],modele:()=>M('ev_alerte',null,{DO:S(M('icone',{ICONE:'NO'}),M('air',{M:'BADDY'}))}),
   defi:'Demande à ton équipier de montrer un animal : ta carte doit réagir. Rien ? Comparez vos numéros d’équipe. Défi : fais clignoter ton alerte.'}},
 defi:'Rebranche la carte 1, clique sur « Relier la carte » et montre un animal : le panneau doit réagir. Défi : fais clignoter ton alerte.'},
{nom:'Le panneau lumineux',role:'panneau',zoom:.66,texte:'Fabrique un vrai panneau avec le ruban de lumières ! Quand la station prévient, il doit s’allumer. Quelle couleur pour dire « attention » ?',
 note:()=>e.carte==='mbseule'?'Demande à l’adulte de choisir la carte dans les réglages, en bas de la page.':'Branche le ruban sur la prise P'+e.prise+' de la carte 2.',
 blocs2:[m('ev_alerte'),{...m('ruban_cligne'),inputs:{V:N(5)}},m('ruban_defile'),m('ruban_tout'),ATT,m('ruban_eteint'),SON],
 buts:[{t:'Quand l’autre carte prévient, allume le ruban.',carte:'panneau',ok:l=>e.carte!=='mbseule'&&evs(l,'ev_alerte',b=>contient(b,['vb_mb_ruban_tout','vb_mb_ruban_cligne','vb_mb_ruban_defile'])).length>0},{t:'Envoie le programme à la carte 2.',envoi:'panneau'}],
 indices:['Garde ton bloc rose « lorsque l’autre carte prévient » de la mission 6.','Ajoute « ruban : clignoter » à l’intérieur, comme ceci :','« ruban : tout allumer » reste allumé : il faut attendre, puis éteindre.'],
 modele:()=>M('ev_alerte',null,{DO:S(M('ruban_cligne',{C:'255, 80, 0'},{V:N(3)}))}),
 defi:'Montre un animal à la station : ton panneau doit s’allumer. Défi : décore ton panneau et invente ton propre signal.'}];
function especes(l){return new Set(evs(l,'ev_animal',b=>val(b,'A')!=='x'&&contient(b)).map(b=>val(b,'A'))).size;}

// ---- travail de l'équipe, gardé dans le navigateur
const CLE='station-missions',ROLES=['station','panneau'],CARTES=['mbseule','microbit','mbreka'];
const depart=()=>({...B('vb_setup'),deletable:false}),neuf=()=>({mission:0,faites:[],envois:{},vus:{},equipe:1+Math.floor(Math.random()*99),poste:'deux',prise:'1',lum:'8',source:'webcam',carte:'mbseule',station:null,panneau:null});
let rappeler=()=>{},e=neuf(),role='station',pret=false,rang=0,apercu=null;
function reprendre(d){const n=neuf();e={...n,...d};e.mission=Math.min(Math.max(0,e.mission|0),MISSIONS.length-1);if(!Array.isArray(e.faites))e.faites=[];if(!(e.equipe>=1&&e.equipe<=99))e.equipe=n.equipe;if(!CARTES.includes(e.carte))e.carte='mbseule';if(e.source!=='husky')e.source='webcam';if(!['0','1','2'].includes(e.prise))e.prise='1';if(e.lum!=='40')e.lum='8';if(!ROLES.includes(e.poste))e.poste='deux';e.envois=e.envois||{};e.vus=e.vus||{};}
try{const d=JSON.parse(localStorage.getItem(CLE));if(d)reprendre(d);}catch(x){}
const garder=()=>{e[role]=Blockly.serialization.workspaces.save(ws);sauver();},sauver=()=>{try{localStorage.setItem(CLE,JSON.stringify(e));}catch(x){}};
// espaces insécables : pas de guillemet ni de « ! » seul au bout d'une ligne
const fr=t=>t.replace(/« /g,'«\u00a0').replace(/ ([»:!?;])/g,'\u00a0$1').replace(/(carte|mission) (\d)/gi,'$1\u00a0$2');
// sur un poste réservé à une carte, la mission 6 ne garde que les buts, les indices et les textes de cette carte
function mission(){const k=MISSIONS[e.mission];if(!k.deux||e.poste==='deux')return k;const v=k.seul[e.poste];
 return {...k,...v,deux:false,numero:true,role:e.poste,camera:e.poste==='station',buts:k.buts.filter(b=>(b.carte||b.envoi)===e.poste).map(b=>({...b,t:b.envoi?v.envoi:b.t.replace(/^Carte \d : q/,'Q')}))};}

function poser(r){role=r;pret=false;Blockly.Events.disable();
 const debut=()=>prog([at(depart(),40,40)]);
 try{Blockly.serialization.workspaces.load(e[r]||debut(),ws);}catch(x){console.error(x);Blockly.serialization.workspaces.load(debut(),ws);}finally{Blockly.Events.enable();ws.clearUndo();pret=true;}
 document.querySelectorAll('#onglets button').forEach(b=>b.setAttribute('aria-selected',b.dataset.role===r));
 bibliotheque();mettreAJour();ws.scroll(20,20);}
const bibliotheque=()=>{const k=mission();ws.updateToolbox({kind:'flyoutToolbox',contents:role==='panneau'?k.blocs2:k.blocs});};
function generer(){const {code,avis}=Station.generer(ws,{carte:e.carte,source:e.source,equipe:e.equipe,ruban:{prise:e.prise,lum:e.lum},titre:role==='station'?'carte 1, la station':'carte 2, le panneau'});
 $('avis').replaceChildren(...avis.map(a=>{const li=document.createElement('li');li.textContent=a.replace(/en haut de la page/g,'dans les réglages, en bas de la page');return li;}));return code;}

// ---- buts : cochés tout seuls
// les blocs de l'autre carte ne sont pas à l'écran : on les relit dans un espace invisible
const cache=new Blockly.Workspace();
function blocsDe(r){const w=cache;if(r===role)return ws.getTopBlocks(true);w.clear();try{Blockly.Events.disable();if(e[r])Blockly.serialization.workspaces.load(e[r],w);}catch(x){}finally{Blockly.Events.enable();}return w.getTopBlocks(true);}
function etatButs(){const k=mission();let avant=true;return k.buts.filter(b=>!(b.vu&&e.source==='husky')).map(b=>{let ok;
  if(b.ok){ok=b.ok(blocsDe(b.carte||'station'));avant=avant&&ok;}else if(b.envoi)ok=!!e.envois[e.mission+b.envoi];else ok=!!e.vus[e.mission];return {t:b.t,ok};});}
function mettreAJour(){generer();const l=etatButs(),tout=l.every(b=>b.ok);
 $('buts').replaceChildren(...l.map(b=>{const li=document.createElement('li'),i=document.createElement('i'),s=document.createElement('span');i.textContent=b.ok?'✓':'';i.setAttribute('aria-hidden','true');s.textContent=fr(b.t);li.className=b.ok?'ok':'';li.setAttribute('aria-label',b.t+(b.ok?' Fait.':' À faire.'));li.append(i,s);return li;}));
 if(tout&&!e.faites.includes(e.mission)){e.faites.push(e.mission);sauver();}
 $('bravo').hidden=!tout;montrerPas();}
function montrerPas(){const n=e.mission;[...$('pas').querySelectorAll('button')].forEach((b,i)=>{const f=e.faites.includes(i);b.classList.toggle('fait',f);b.firstChild.textContent=f?'✓':i+1;b.setAttribute('aria-label','Mission '+(i+1)+' : '+MISSIONS[i].nom+(f?', réussie':''));if(i===n)b.setAttribute('aria-current','step');else b.removeAttribute('aria-current');});}
$('pas').append(...MISSIONS.map((k,i)=>{const li=document.createElement('li'),b=document.createElement('button'),n=document.createElement('b'),s=document.createElement('span');b.type='button';s.textContent=k.nom;b.append(n,s);b.onclick=()=>aller(i);li.append(b);return li;}));

function cacherIndices(){rang=0;$('indices').replaceChildren();$('modele').hidden=true;if(apercu){apercu.dispose();apercu=null;}$('indice').disabled=false;$('indice').textContent='Un indice';}
function aller(i){if(pret)garder();taire();e.mission=i;sauver();const k=mission();
 $('titre').textContent=(i+1)+'. '+k.nom;$('consigne').textContent=fr(k.texte);$('defi').textContent=fr(k.defi);$('suite').textContent=i<MISSIONS.length-1?'Mission suivante':'Ouvrir le mode complet';
 $('dessin').hidden=!k.dessin;rappeler=()=>{const n=k.note?k.note():k.numero?'Équipe numéro '+e.equipe+' : ton équipier doit avoir le même numéro.':'';$('numero').hidden=!n;$('numero').textContent=fr(n);};rappeler();cacherIndices();$('onglets').hidden=!k.deux;poser(k.role||'station');camera();dire(k.role==='panneau'&&e.poste==='deux'?'Débranche la carte 1 et branche la carte 2.':'Branche ta micro:bit avec le câble USB.');}
function camera(){const voir=!!mission().camera&&e.source!=='husky';$('colCam').hidden=!voir;$('page').classList.toggle('sansCam',!voir);Webcam.choisir(e.source==='husky');if(!voir)Webcam.arreter();Blockly.svgResize(ws);}
$('indice').onclick=()=>{const k=mission(),li=document.createElement('li');const t=k.indices[rang++];li.textContent=fr(t);$('indices').append(li);
 if(/ceci :$/.test(t)){$('modele').hidden=false;apercu=ouvrirEspace('modele',{readOnly:true,zoom:{startScale:k.zoom||.75},move:{scrollbars:false,drag:false,wheel:false}});Blockly.serialization.workspaces.load(prog([at(k.modele(),0,0)]),apercu);apercu.scroll(12,12);}
 if(rang>=k.indices.length)$('indice').disabled=true;else $('indice').textContent='Un autre indice';};
$('suite').onclick=()=>{if(e.mission<MISSIONS.length-1){aller(e.mission+1);$('titre').focus();}else location.href='complet.html';};

// ---- lecture à voix haute, pour ceux que la lecture ralentit
const voix=window.speechSynthesis;$('ecouter').hidden=!voix;
function taire(){if(voix)voix.cancel();$('ecouter').textContent='Écouter';}
$('ecouter').onclick=()=>{if(voix.speaking){taire();return;}const u=new SpeechSynthesisUtterance([mission().texte,...etatButs().map(b=>b.t)].join(' ').replace(/[«»]/g,''));u.lang='fr-FR';u.rate=.95;const v=voix.getVoices().find(x=>/^fr/i.test(x.lang));if(v)u.voice=v;u.onend=u.onerror=()=>{$('ecouter').textContent='Écouter';};$('ecouter').textContent='Arrêter';voix.speak(u);};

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
const reglages=()=>{$('equipe').value=e.equipe;$('poste').value=e.poste;$('prise').value=e.prise;$('lum').value=e.lum;$('source').value=e.source;$('carte').value=e.carte;VBMicrobit.choisirCarte(e.carte,ws);};
$('equipe').onchange=x=>{e.equipe=+x.target.value;sauver();aller(e.mission);};
$('poste').onchange=x=>{garder();e.poste=x.target.value;aller(e.mission);};
$('source').onchange=x=>{e.source=x.target.value;camera();mettreAJour();sauver();};
$('carte').onchange=x=>{e.carte=x.target.value;reglages();rappeler();mettreAJour();sauver();};
for(const i of ['prise','lum'])$(i).onchange=x=>{e[i]=x.target.value;rappeler();mettreAJour();sauver();};
const charger=d=>{pret=false;reprendre(d);reglages();aller(e.mission);};
$('enregistrer').onclick=()=>{garder();donner(JSON.stringify({app:'STATION-MISSIONS',format:1,...e},null,1),'equipe-'+e.equipe+'.missions','application/json');};
$('ouvrir').onchange=async x=>{const f=x.target.files[0];x.target.value='';if(!f)return;let d;try{d=JSON.parse(await f.text());if(d.app!=='STATION-MISSIONS')throw 0;}catch(_){dire('Ce fichier n’est pas un travail du mode « Missions ».',0,'err');return;}
 if(confirm('Ouvrir ce travail remplacera celui qui est à l’écran. Continuer ?')){const {app,format,...reste}=d;charger(reste);}};
$('zero').onclick=()=>{if(confirm('Effacer tout le travail de cette équipe ? Enregistre-le d’abord si tu veux le garder.'))charger({source:e.source,carte:e.carte,poste:e.poste,prise:e.prise,lum:e.lum});};
reglages();aller(e.mission);VBMicrobit.precharger();
window.MISSIONS_TEST={ws,generer,poser,aller,prog,B,M,S,V,N,at,etatButs,etat:()=>e};
if(window.ResizeObserver)new ResizeObserver(()=>Blockly.svgResize(ws)).observe($('blocs'));
})();
