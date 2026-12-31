// Barrière de parking — missions progressives (cycle 4), d'après les défis de l'enseignant.
// La programmation se fait dans VAUBLOCKS, affiché dans la page (?missions) ; chaque programme est vérifié en l'exécutant dans simulateur.js.
(function(){'use strict';
const $=i=>document.getElementById(i),{derouler,etat,creerMonde,programme}=Barriere;

// ---- outils de vérification : on déroule le programme et on regarde ce que font les DEL et la barrière
const appuis=(...l)=>t=>l.some(a=>t>=a&&t<a+.3);
function morceaux(m,f){const r=[];m.trace.forEach((e,i)=>{const v=f(e),fin=i+1<m.trace.length?m.trace[i+1].t:m.t,d=r[r.length-1];if(fin-e.t<.03&&fin<m.t)return;if(d&&d.v===v)d.fin=fin;else r.push({v,debut:d?d.fin:0,fin});});return r;}
const OUVERTE=e=>e.angle!==null&&e.angle>=80&&e.angle<=100,FERMEE=e=>e.angle!==null&&e.angle<=10,BAISSEE=e=>e.angle===null||e.angle<=10;
const premier=(m,f,t0=0)=>{for(const p of morceaux(m,f))if(p.v&&p.fin>t0+.05)return {debut:Math.max(p.debut,t0),fin:p.fin};return null;};
const env=(x,a,b)=>x>=a&&x<=b;
const leve=m=>{const e=m.trace.find(e=>e.angle!==null&&e.angle>=70);return e?e.t:Infinity;};
// une voiture entre : elle passe devant le capteur « delai » secondes après l'ouverture, pendant 1,5 s
const entree=delai=>({bouton:appuis(1),passage:(t,m)=>{const o=leve(m);return t>=o+delai&&t<o+delai+1.5;}});
// une voiture sort : elle s'arrête devant le capteur à t = 1 s et repart 1,5 s après l'ouverture
const sortie={passage:(t,m)=>t>=1&&t<leve(m)+1.5};
const branche=(nom,port)=>({t:nom+' sur '+port,ok:c=>c.montage.some(i=>i.nom===nom&&i.port===port)});
const essai=(c,cle,duree,e)=>c.memo[cle]||(c.memo[cle]=derouler(c.blocs,c.noms,duree,e));

const parking=c=>essai(c,'parking',26,{bouton:appuis(1,14)});
function suiteParking(c){const m=parking(c),o=premier(m,OUVERTE,1),v=premier(m,e=>e.verte,1);return {m,o,v};}
const entrees=c=>[2,8].map(d=>({m:essai(c,'entree'+d,30,entree(d)),d}));
const entreOk=c=>entrees(c).every(({m,d})=>{const o=premier(m,OUVERTE,1);return !!o&&o.debut<3&&o.fin>=o.debut+d+1.4;});
const refermeOk=c=>entrees(c).every(({m,d})=>{const o=premier(m,OUVERTE,1);return !!o&&env(o.fin,o.debut+d+1.4,o.debut+d+7)&&BAISSEE(etat(m,29.9));});

// ---- les missions ; « blocs » : blocs utiles ; « algo » : algorithme montré avec le dernier indice (les espaces font les retraits)
const MISSIONS=[
{nom:'Câble la maquette',vue:'cablage',texte:'Avant de programmer, il faut relier chaque élément à la carte. Clique sur un élément du schéma, puis sur le connecteur où tu le branches. Fais ensuite les mêmes branchements sur la vraie maquette.',
 buts:[branche('Bouton-poussoir','D2'),branche('Servomoteur','D3'),branche('DEL rouge','D6'),branche('DEL verte','D7')],
 indices:['Le tableau d’affectation est écrit au-dessus du schéma.','Tu peux aussi choisir le connecteur dans les listes, à droite du schéma.'],
 defi:'Quels éléments sont des capteurs ? Lesquels sont des actionneurs ?'},
{nom:'Le feu bicolore',texte:'Fais basculer les deux DEL régulièrement, sans fin : 2 secondes au rouge, puis 2 secondes au vert.',
 blocs:['Répéter indéfiniment','allumer / éteindre une DEL','attendre'],
 buts:[{t:'Quand une DEL est allumée, l’autre est éteinte.',ok:c=>{const m=essai(c,'feu',13);return morceaux(m,e=>e.rouge!==e.verte).every(p=>p.v||p.fin-p.debut<.1);}},
  {t:'Le feu change toutes les 2 secondes.',ok:c=>{const p=morceaux(essai(c,'feu',13),e=>e.rouge).slice(0,-1);return p.length>1&&p.every(x=>env(x.fin-x.debut,1.9,2.2));}},
  {t:'Il continue sans s’arrêter.',ok:c=>morceaux(essai(c,'feu',13),e=>e.rouge).length>=6}],
 indices:['Une DEL allumée reste allumée tant que tu ne l’éteins pas.','Il faut deux blocs « attendre » : un pour le rouge, un pour le vert.','Voici l’algorithme :'],
 algo:'Répéter indéfiniment\n  Allumer la DEL rouge\n  Éteindre la DEL verte\n  Attendre 2 secondes\n  Éteindre la DEL rouge\n  Allumer la DEL verte\n  Attendre 2 secondes',
 defi:'Transforme-le en vrai feu : 5 secondes au rouge et 3 secondes au vert.'},
{nom:'La minuterie',texte:'Comme dans un couloir : un appui sur le bouton allume une DEL pendant 3 secondes. Le reste du temps, elle est éteinte.',
 blocs:['Répéter indéfiniment','si … faire … sinon','Bouton-poussoir est appuyé','allumer / éteindre une DEL','attendre'],
 buts:[{t:'Sans appui, la DEL reste éteinte.',ok:c=>{const m=essai(c,'rien',6);return c.blocs&&minuterie(c).some(x=>x)&&m.trace.every(e=>!e.rouge&&!e.verte);}},
  {t:'Un appui l’allume pendant 3 secondes.',ok:c=>minuterie(c).some(p=>p&&env(p[0].fin-p[0].debut,2.8,3.4))},
  {t:'Elle marche encore au deuxième appui.',ok:c=>minuterie(c).some(p=>p&&p.length>1&&env(p[1].fin-p[1].debut,2.8,3.4))}],
 indices:['Clique sur la roue dentée du bloc « si » pour ajouter « sinon ».','Dans « sinon », éteins la DEL.','Voici l’algorithme :'],
 algo:'Répéter indéfiniment\n  Si le bouton-poussoir est appuyé\n    Allumer la DEL rouge\n    Attendre 3 secondes\n  Sinon\n    Éteindre la DEL rouge',
 defi:'Fais clignoter la DEL pendant la dernière seconde, pour prévenir qu’elle va s’éteindre.'},
{nom:'Les deux angles',texte:'Cherche les deux valeurs d’angle du servomoteur : celle qui ferme la barrière (à l’horizontale) et celle qui l’ouvre (à la verticale). Essaie des valeurs entre 0 et 180.',
 blocs:['orienter Servomoteur à … °','attendre'],
 buts:[{t:'La barrière se met à l’horizontale.',ok:c=>morceaux(essai(c,'angles',12),FERMEE).some(p=>p.v&&p.fin-p.debut>=.5)},
  {t:'La barrière se met à la verticale.',ok:c=>morceaux(essai(c,'angles',12),OUVERTE).some(p=>p.v&&p.fin-p.debut>=.5)}],
 indices:['Commence par un seul angle et regarde où va la barrière.','Entre deux mouvements, laisse à la barrière le temps de bouger : attends au moins 1 seconde.','Voici l’algorithme, avec les valeurs à trouver :'],
 algo:'Répéter indéfiniment\n  Orienter le servomoteur à … ° (barrière fermée)\n  Attendre 2 secondes\n  Orienter le servomoteur à … ° (barrière ouverte)\n  Attendre 2 secondes',
 defi:'Note tes deux angles : ils servent dans toutes les missions suivantes. Sur la vraie maquette, ils peuvent être un peu différents.'},
{nom:'Ouvre avec le bouton',texte:'Une personne arrive devant la barrière et appuie sur le bouton. La barrière se lève pendant 5 secondes, puis s’abaisse.',
 blocs:['Répéter indéfiniment','si … faire … sinon','Bouton-poussoir est appuyé','orienter Servomoteur à … °','attendre'],
 buts:[{t:'Sans appui, la barrière est fermée.',ok:c=>{const m=essai(c,'rienB',4);return FERMEE(etat(m,3.9))&&!premier(m,OUVERTE);}},
  {t:'Un appui la lève pendant 5 secondes.',ok:c=>{const o=premier(essai(c,'bp',20,{bouton:appuis(1,10)}),OUVERTE,1);return !!o&&env(o.fin-o.debut,4.7,5.8);}},
  {t:'Elle se rouvre pour la personne suivante.',ok:c=>{const m=essai(c,'bp',20,{bouton:appuis(1,10)}),o=premier(m,OUVERTE,9.9);return !BAISSEE(etat(m,11.5))&&!!o&&BAISSEE(etat(m,9))&&BAISSEE(etat(m,19.5));}}],
 indices:['C’est presque la minuterie de la mission 3, avec la barrière à la place de la DEL.','Utilise tes deux angles de la mission 4.','Voici l’algorithme :'],
 algo:'Répéter indéfiniment\n  Si le bouton-poussoir est appuyé\n    Ouvrir la barrière\n    Attendre 5 secondes\n  Sinon\n    Fermer la barrière',
 defi:'Essaie le bloc « orienter … à la vitesse … % » pour un mouvement plus doux.'},
{nom:'La barrière de parking',texte:'Au départ : feu rouge allumé, feu vert éteint, barrière fermée. Une personne appuie sur le bouton : 1 seconde après, la barrière se lève. Encore 1 seconde après, le feu passe au vert pendant 5 secondes. Puis il repasse au rouge et, 1 seconde après, la barrière redescend.',
 blocs:['Au démarrage de la carte','Répéter indéfiniment','si … faire','Bouton-poussoir est appuyé','allumer / éteindre une DEL','orienter Servomoteur à … °','attendre'],
 buts:[{t:'Au départ : rouge allumé, vert éteint, barrière fermée.',ok:c=>{const e=etat(parking(c),.9);return e.rouge&&!e.verte&&FERMEE(e);}},
  {t:'1 seconde après l’appui, la barrière se lève.',ok:c=>{const {o}=suiteParking(c);return !!o&&env(o.debut,1.8,2.7);}},
  {t:'1 seconde après, le feu passe du rouge au vert.',ok:c=>{const {m,o,v}=suiteParking(c);return !!o&&!!v&&env(v.debut-o.debut,.8,1.4)&&etat(m,v.debut-.3).rouge&&!etat(m,v.debut+.3).rouge;}},
  {t:'Le vert dure 5 secondes, puis le rouge revient.',ok:c=>{const {m,v}=suiteParking(c);return !!v&&env(v.fin-v.debut,4.8,5.4)&&etat(m,v.fin+.3).rouge;}},
  {t:'1 seconde après, la barrière redescend.',ok:c=>{const {o,v}=suiteParking(c);return !!o&&!!v&&env(o.fin-v.fin,.8,1.4);}},
  {t:'Une autre personne peut se présenter.',ok:c=>{const m=parking(c),o=premier(m,OUVERTE,13.5);return !!o&&o.debut>14&&BAISSEE(etat(m,13.5));}}],
 indices:['Mets l’état de départ dans « Au démarrage de la carte ».','Change une seule chose à la fois, puis attends.','Voici l’algorithme :'],
 algo:'Au démarrage\n  Allumer la DEL rouge\n  Éteindre la DEL verte\n  Fermer la barrière\nRépéter indéfiniment\n  Si le bouton-poussoir est appuyé\n    Attendre 1 seconde\n    Ouvrir la barrière\n    Attendre 1 seconde\n    Éteindre la DEL rouge\n    Allumer la DEL verte\n    Attendre 5 secondes\n    Éteindre la DEL verte\n    Allumer la DEL rouge\n    Attendre 1 seconde\n    Fermer la barrière',
 defi:'Que se passe-t-il si une voiture très lente met plus de 5 secondes à passer ? Essaie de trouver une solution avant la mission suivante.'},
{nom:'Le capteur de passage',capteur:true,vue:'cablage',texte:'Attendre 5 secondes ne suffit pas : une voiture lente peut recevoir la barrière sur le toit ! Un capteur infrarouge va prévenir la carte. Branche-le, puis crée une variable « passage » qui garde son état : 0 (rien) ou 1 (voiture).',
 blocs:['Répéter indéfiniment','Créer une variable','mettre passage à …','Capteur de passage détecte un passage'],
 buts:[branche('Capteur de passage','D5'),
  {t:'Une variable suit l’état du capteur : 1 si une voiture passe, 0 sinon.',ok:c=>{const vu={},m=derouler(c.blocs,c.noms,7,{passage:t=>env(t,2,3)||env(t,5,6),surPas:m=>[1.5,2.5,4,5.5].forEach(x=>{if(!vu[x]&&m.t>=x){vu[x]={...m.vars};}})});return Object.keys(m.vars).some(k=>!((vu[1.5]||{})[k])&&(vu[2.5]||{})[k]===1&&!((vu[4]||{})[k])&&(vu[5.5]||{})[k]===1);}}],
 indices:['Le bouton « Créer une variable » est dans la catégorie « Variables ».','Glisse le bloc du capteur dans la case blanche de « mettre passage à … ».','Voici l’algorithme :'],
 algo:'Répéter indéfiniment\n  Mettre passage à « Capteur de passage détecte un passage »',
 defi:'Allume la DEL verte quand passage = 1. Sur la vraie maquette, règle la petite vis du capteur pour bien détecter ta voiture.'},
{nom:'Ferme après la voiture',capteur:true,texte:'Le bouton ouvre toujours la barrière. Mais maintenant, elle attend que la voiture soit passée pour se refermer, même si la voiture est très lente.',
 blocs:['si … faire','Bouton-poussoir est appuyé','Capteur de passage détecte un passage','attendre jusqu’à ce que …','non','orienter Servomoteur à … °'],
 buts:[{t:'Un appui ouvre la barrière.',ok:c=>entrees(c).every(({m})=>{const o=premier(m,OUVERTE,1);return !!o&&o.debut<3;})},
  {t:'Elle reste ouverte tant que la voiture n’est pas passée.',ok:entreOk},
  {t:'Elle se referme une fois la voiture passée.',ok:refermeOk}],
 indices:['La voiture passe en deux temps : elle arrive devant le capteur, puis elle le quitte.','Utilise deux blocs « attendre jusqu’à ce que » : d’abord « passage détecté », ensuite « non » passage détecté.','Voici l’algorithme :'],
 algo:'Au démarrage\n  Fermer la barrière\nRépéter indéfiniment\n  Si le bouton-poussoir est appuyé\n    Ouvrir la barrière\n    Attendre jusqu’à ce que le capteur détecte la voiture\n    Attendre jusqu’à ce que le capteur ne détecte plus rien\n    Attendre 1 seconde\n    Fermer la barrière',
 defi:'Ajoute le feu de la mission 6 : vert quand la voiture peut passer, rouge le reste du temps.'},
{nom:'Laisse sortir les voitures',capteur:true,texte:'Une voiture veut sortir du parking. Il n’y a pas de bouton de ce côté : c’est le capteur qui la voit arriver. La barrière doit s’ouvrir, laisser passer la voiture, puis se refermer. L’entrée avec le bouton doit toujours marcher !',
 blocs:['si … faire','Capteur de passage détecte un passage','attendre jusqu’à ce que …','attendre','orienter Servomoteur à … °'],
 buts:[{t:'Sortie : la barrière s’ouvre quand la voiture est devant le capteur.',ok:c=>{const o=premier(essai(c,'sortie',25,sortie),OUVERTE,1);return !!o&&o.debut<3;}},
  {t:'Sortie : elle laisse à la voiture au moins 2 secondes pour passer dessous.',ok:c=>{const o=premier(essai(c,'sortie',25,sortie),OUVERTE,1);return !!o&&o.fin-o.debut>=3.4;}},
  {t:'Sortie : elle se referme ensuite.',ok:c=>{const m=essai(c,'sortie',25,sortie);return !!premier(m,OUVERTE,1)&&BAISSEE(etat(m,15));}},
  {t:'L’entrée avec le bouton marche toujours.',ok:c=>refermeOk(c)}],
 indices:['Garde ton programme de la mission 8 et ajoute un deuxième « si » en dessous.','Attention : en sortant, la voiture quitte le capteur avant de passer sous la barrière. Il faut attendre encore un peu.','Voici ce qu’il faut ajouter :'],
 algo:'Dans « Répéter indéfiniment », sous le premier « si »\n  Si le capteur détecte une voiture\n    Ouvrir la barrière\n    Attendre jusqu’à ce que le capteur ne détecte plus rien\n    Attendre 3 secondes\n    Fermer la barrière',
 defi:'Compte les places libres du parking avec une variable : une entrée enlève 1, une sortie ajoute 1.'},
{nom:'Entraîne l’IA',capteur:true,webcam:true,sansProgramme:true,vue:'ia',texte:'Une IA peut remplacer le bouton : elle reconnaît la plaque avec la webcam. Mais au départ, elle ne sait rien ! Ajoute au moins 2 plaques. Pour chacune, prends des images en la bougeant et en la penchant un peu. Clique ensuite sur « Entraîner l’IA » et vérifie qu’elle reconnaît tes plaques.',
 buts:[{t:'Au moins 2 plaques, avec 10 images chacune.',ok:()=>e.ia.cat.length>1&&e.ia.cat.every(c=>c.ex.length>=AtelierIA.MINI)},
  {t:'L’IA est entraînée.',ok:()=>!!e.ia.modele},
  {t:'Elle réussit au moins 9 images de contrôle sur 10.',ok:()=>!!e.ia.modele&&e.ia.modele.test[1]>0&&e.ia.modele.test[0]/e.ia.modele.test[1]>=.9}],
 indices:['La plaque doit occuper au moins un quart de la largeur de l’image, sans reflet de lampe.','Regarde « Ce que voit l’IA » : si tu n’arrives pas à lire la plaque sur cette petite image, l’IA non plus.','Si l’IA se trompe, ajoute des images variées : plus près, plus loin, un peu penchées, avec plus ou moins de lumière. Puis entraîne-la de nouveau.'],
 defi:'Montre à l’IA une plaque qu’elle n’a jamais vue. Que répond-elle ? Pourquoi serait-ce dangereux pour un parking ?'},
{nom:'L’accès sécurisé',capteur:true,webcam:true,secu:true,texte:'Décide maintenant qui peut entrer. Dans l’onglet « IA », coche les plaques autorisées. Une IA choisit toujours parmi ce qu’elle connaît : apprends-lui aussi à reconnaître les « Autres plaques » pour les refuser. Programme ensuite la barrière, puis teste ton accès.',
 blocs:['l’IA voit une plaque autorisée','si … faire','Capteur de passage détecte un passage','attendre jusqu’à ce que …','orienter Servomoteur à … °'],
 buts:[{t:'L’IA connaît les « Autres plaques » et une plaque est autorisée.',ok:()=>!!e.ia.modele&&e.ia.cat.some(c=>c.autre)&&e.ia.cat.some(c=>c.ok)},
  {t:'Programme : une plaque autorisée ouvre la barrière.',ok:c=>{const o=premier(plaqueOk(c),OUVERTE,1);return !!o&&o.debut>=1&&o.debut<3;}},
  {t:'Programme : une plaque refusée, ou pas de plaque, la laisse fermée.',ok:c=>!!premier(plaqueOk(c),OUVERTE,1)&&['R','0'].every(q=>!essai(c,'non'+q,15,{plaque:t=>env(t,1,11)?q:'0'}).trace.some(e=>e.angle!==null&&e.angle>10))},
  {t:'Programme : elle se referme une fois la voiture passée.',ok:c=>{const m=plaqueOk(c),o=premier(m,OUVERTE,1);return !!o&&env(o.fin,o.debut+5.4,o.debut+11)&&BAISSEE(etat(m,29.9));}},
  {t:'Essai : l’IA a accepté une plaque et en a refusé une autre.',ok:()=>!!e.ia.modele&&!!e.ia.vues.A&&!!e.ia.vues.R}],
 indices:['Dans « Autres plaques », mets des images de plusieurs plaques différentes, puis entraîne l’IA de nouveau.','C’est le programme de la mission 8 ou 9 : seule la condition du premier « si » change.','Voici l’algorithme :'],
 algo:'Au démarrage\n  Fermer la barrière\nRépéter indéfiniment\n  Si l’IA voit une plaque autorisée\n    Ouvrir la barrière\n    Attendre jusqu’à ce que le capteur détecte la voiture\n    Attendre jusqu’à ce que le capteur ne détecte plus rien\n    Attendre 1 seconde\n    Fermer la barrière',
 defi:'Essaie de tromper ton système : une plaque dessinée à la main, une photo sur un téléphone, une plaque à moitié cachée… Que faudrait-il ajouter pour un vrai parking ?'}];
// une voiture autorisée est devant la webcam dès t = 1 s ; elle avance après l'ouverture et passe devant le capteur 4 s plus tard
const plaqueOk=c=>essai(c,'plaque',30,{plaque:(t,m)=>t>=1&&t<leve(m)+1.5?'A':'0',passage:(t,m)=>{const o=leve(m);return t>=o+4&&t<o+5.5;}});
const PROCHAINES=['Le badge (option)'];
function minuterie(c){const m=essai(c,'min',14,{bouton:appuis(1,8)});return ['rouge','verte'].map(k=>{const p=morceaux(m,e=>e[k]).filter(x=>x.v);return p.length&&p[0].debut>=1&&p[p.length-1].fin<m.t?p:null;});}

// ---- travail de l'élève, gardé dans le navigateur : un programme par mission
const CLE='barriere-missions',neuf=()=>({mission:0,faites:[],envois:[],projets:{},ia:AtelierIA.neuve()});
let e=neuf(),vb=null,dernier='',pret=false,rang=0,ctx=null;
const reprendre=d=>{e={...neuf(),...d};e.mission=Math.min(Math.max(0,e.mission|0),MISSIONS.length-1);['faites','envois'].forEach(k=>{if(!Array.isArray(e[k]))e[k]=[];});if(!e.projets||typeof e.projets!=='object')e.projets={};e.ia=AtelierIA.verifiee(e.ia);delete e.plaques;};
try{const d=JSON.parse(localStorage.getItem(CLE));if(d)reprendre(d);}catch(x){}
const sauver=()=>{try{localStorage.setItem(CLE,JSON.stringify(e));}catch(x){}};
const mission=()=>MISSIONS[e.mission],fr=t=>t.replace(/« /g,'«\u00a0').replace(/ ([»:!?;°])/g,'\u00a0$1').replace(/(mission|sur) (D?\d)/gi,'$1\u00a0$2');

// programme de départ d'une mission : câblage de la maquette et blocs de démarrage
const MODULES=[['m1','button','D2'],['m2','servocote','D3'],['m3','led','D6'],['m4','led','D7']];
const avantM=i=>i===10?8:i-1;  // l'accès sécurisé repart du programme de la mission 9, pas de l'entraînement de l'IA
function depart(i,blocs){const k=MISSIONS[i],prec=e.projets[avantM(i)],anc=u=>prec&&(prec.modules||[]).find(x=>x.uid===u);
 const modules=MODULES.map(([uid,type,port])=>({uid,type,port:i===0?null:(anc(uid)||{}).port||port}));
 if(k.capteur)modules.push({uid:'m5',type:'irdistd',port:i===6?null:(anc('m5')||{}).port||'D5'});
 const l=[];if(i>=5&&i!==6)l.push({type:'vb_setup',x:40,y:30});if(i)l.push({type:'vb_loop',x:40,y:i>=5&&i!==6?300:30});
 return {app:'VAUBLOCKS',format:1,carte:'uno',mode:'maquette',maquette:k.webcam?'barriere-plaque':k.capteur?'barriere-passage':'barriere',modules,blocs:blocs||{blocks:{languageVersion:0,blocks:l}}};}
const nbBlocs=d=>JSON.stringify(d&&d.blocs||'').split('"type":"').length-1;

// ---- buts
function lire(){const montage=vb.montage(),d=vb.donnees();return {montage,noms:Object.fromEntries(montage.filter(i=>i.port).map(i=>[i.uid,i.nom])),blocs:d.blocs,donnees:d,memo:{}};}
function verifier(){ctx=lire();const l=mission().buts.map(b=>{let ok=false;try{ok=!!b.ok(ctx);}catch(x){console.error(x);}return {t:b.t,ok};}),tout=l.every(b=>b.ok);
 $('buts').replaceChildren(...l.map(b=>{const li=document.createElement('li'),i=document.createElement('i'),s=document.createElement('span');i.textContent=b.ok?'✓':'';i.setAttribute('aria-hidden','true');s.textContent=fr(b.t);li.className=b.ok?'ok':'';li.setAttribute('aria-label',b.t+(b.ok?' Fait.':' À faire.'));li.append(i,s);return li;}));
 if(tout&&!e.faites.includes(e.mission)){e.faites.push(e.mission);sauver();}
 $('bravo').hidden=!tout;pas();}
function surveiller(){if(!pret)return;const d=vb.donnees();delete d.date;const t=JSON.stringify(d);if(t===dernier)return;dernier=t;e.projets[e.mission]=d;sauver();if(jeu)arreter();verifier();majReprendre();}
setInterval(surveiller,400);window.addEventListener('pagehide',surveiller);

// ---- navigation
$('pas').append(...MISSIONS.map((k,i)=>{const li=document.createElement('li'),b=document.createElement('button'),n=document.createElement('b'),s=document.createElement('span');b.type='button';s.textContent=k.nom;b.append(n,s);b.onclick=()=>aller(i);li.append(b);return li;}),
 ...PROCHAINES.map((t,i)=>{const li=document.createElement('li'),b=document.createElement('button'),n=document.createElement('b'),s=document.createElement('span');b.type='button';b.disabled=true;n.textContent=MISSIONS.length+1+i;s.textContent=t+' · bientôt';b.append(n,s);li.append(b);return li;}));
function pas(){[...$('pas').querySelectorAll('button:not(:disabled)')].forEach((b,i)=>{const f=e.faites.includes(i);b.classList.toggle('fait',f);b.firstChild.textContent=f?'✓':i+1;b.setAttribute('aria-label','Mission '+(i+1)+' : '+MISSIONS[i].nom+(f?', réussie':''));if(i===e.mission)b.setAttribute('aria-current','step');else b.removeAttribute('aria-current');});}
// onglet Câblage : le cadre prend la hauteur du schéma, sans vide en dessous
function hauteur(){const p=cadre.contentDocument.querySelector('.config-wide'),h=p?Math.ceil(p.getBoundingClientRect().height):0;cadre.style.height=h?Math.max(420,h+2)+'px':'';}
function vue(v){const w=v==='ia';$('webcam').hidden=!w;$('vaublocks').style.display=w?'none':'';if(!w){vb.vue(v);hauteur();}document.querySelectorAll('#onglets button').forEach(b=>b.setAttribute('aria-selected',b.dataset.vue===v));}
$('onglets').onclick=x=>{const b=x.target.closest('[data-vue]');if(b&&vb)vue(b.dataset.vue);};
function aller(i){if(pret)surveiller();taire();arreter();pret=false;e.mission=i;sauver();const k=mission();
 $('titre').textContent=(i+1)+'. '+k.nom;$('consigne').textContent=fr(k.texte);$('defi').textContent=fr(k.defi);$('suite').textContent=i<MISSIONS.length-1?'Mission suivante':'Retour aux maquettes';
 $('utiles').hidden=!k.blocs;$('utilesListe').replaceChildren(...(k.blocs||[]).map(t=>{const li=document.createElement('li');li.textContent=fr(t);return li;}));
 rang=0;$('indices').replaceChildren();$('algo').hidden=true;$('indice').disabled=false;$('indice').textContent='Un indice';
 $('essai').hidden=i===0||!!k.sansProgramme;$('capteurDessin').style.display=k.capteur?'':'none';$('sortir').hidden=!k.capteur;$('voirCam').hidden=$('choixPlaque').hidden=!k.webcam;$('bp').hidden=!!k.webcam;$('voirCablage').hidden=!!k.sansProgramme;if(k.webcam){AtelierIA.ouvrir(e.ia);choix();}else AtelierIA.arreter();
 (((e.projets[i]||{}).modules)||[]).forEach(m=>{if(m.type==='irdist')m.type='irdistd';});  // travaux du 31 décembre
 $('voirProg').hidden=i===0||!!k.sansProgramme;vb.charger(e.projets[i]||depart(i));dernier='';vue(k.vue||'programme');pret=true;surveiller();}
function majReprendre(){const i=e.mission,p=e.projets[avantM(i)];$('reprendre').hidden=!(i>1&&!mission().sansProgramme&&p&&nbBlocs(p)>2&&nbBlocs(e.projets[i])<=2);$('reprendre').textContent='Partir des blocs de la mission '+(avantM(i)+1);}
$('reprendre').onclick=()=>{const p=e.projets[avantM(e.mission)],d=depart(e.mission,p.blocs);const a=e.projets[e.mission];if(a)d.modules=a.modules;pret=false;vb.charger(d);dernier='';pret=true;surveiller();};
$('indice').onclick=()=>{const k=mission(),li=document.createElement('li');li.textContent=fr(k.indices[rang++]);$('indices').append(li);
 if(k.algo&&rang>=k.indices.length){$('algo').replaceChildren(...k.algo.split('\n').map(l=>{const x=document.createElement('div');x.textContent=fr(l.trim());x.style.paddingLeft=(l.length-l.trimStart().length)*9+14+'px';return x;}));$('algo').hidden=false;}
 if(rang>=k.indices.length)$('indice').disabled=true;else $('indice').textContent='Un autre indice';};
$('suite').onclick=()=>{if(e.mission<MISSIONS.length-1){aller(e.mission+1);$('titre').focus();}else location.href='../';};
const voix=window.speechSynthesis;$('ecouter').hidden=!voix;
function taire(){if(voix)voix.cancel();$('ecouter').textContent='Écouter';}
$('ecouter').onclick=()=>{if(voix.speaking){taire();return;}const u=new SpeechSynthesisUtterance([mission().texte,...mission().buts.map(b=>b.t)].join(' ').replace(/[«»]/g,''));u.lang='fr-FR';u.rate=.95;u.onend=u.onerror=()=>{$('ecouter').textContent='Écouter';};$('ecouter').textContent='Arrêter';voix.speak(u);};

// ---- essai à l'écran, sans la carte. La voiture va de z = 0 (devant la barrière) à z = 1 (dans le parking) ; la barrière est à 0,35, le capteur de 0,5 à 0,72
let jeu=null,appui=false,relache=0,voiture=null,angleVu=0,avant=0;
const devantCapteur=()=>!!voiture&&voiture.z>.5&&voiture.z<.72;
// réponse de l'IA si la webcam (ou une photo) marche ; sinon, droit de la voiture dessinée quand elle est devant la barrière
const droit=p=>!p?'0':e.ia.cat.some(c=>c.ok&&c.nom===p)?'A':'R';
const plaqueVue=()=>!mission().webcam?'0':AtelierIA.active()?AtelierIA.reponse():droit(voiture&&voiture.sens>0&&voiture.z>.08&&voiture.z<.3&&voiture.plaque);
// plaques proposées pour la voiture dessinée
function choix(){const s=$('maPlaque'),v=s.value;s.replaceChildren(...[...e.ia.cat.filter(c=>!c.autre).map(c=>[c.nom,c.nom+(c.ok?' (autorisée)':' (refusée)')]),['XX 9999','Plaque inconnue']].map(([a,t])=>{const x=document.createElement('option');x.value=a;x.textContent=t;return x;}));if([...s.options].some(x=>x.value===v))s.value=v;}
function demarrer(){arreter();ctx=lire();const m=creerMonde({bouton:()=>appui||performance.now()<relache,passage:devantCapteur,plaque:plaqueVue});jeu={m,g:programme(ctx.blocs,m,ctx.noms),reveil:0,fini:false};voiture=null;message('');$('jouer').textContent='■ Arrêter';$('entrer').disabled=$('sortir').disabled=false;avant=performance.now();requestAnimationFrame(image);}
function arreter(){jeu=null;voiture=null;angleVu=0;$('jouer').textContent='▶ Essayer mon programme';$('entrer').disabled=$('sortir').disabled=true;message('');dessiner();}
const message=t=>{$('incident').textContent=t;$('incident').hidden=!t;};
function image(t){if(!jeu)return;const dt=Math.min(.1,(t-avant)/1000);avant=t;const {m,g}=jeu,fin=m.t+Math.max(0,dt);let n=0;
 while(!jeu.fini&&jeu.reveil<=fin&&n++<500){m.t=Math.max(m.t,jeu.reveil);const r=g.next();if(r.done)jeu.fini=true;else jeu.reveil=m.t+(r.value||.001);}m.t=fin;
 const but=m.angle===null?angleVu:m.angle,pasA=300*dt;angleVu+=Math.max(-pasA,Math.min(pasA,but-angleVu));
 if(mission().webcam&&!voiture&&AtelierIA.active()&&AtelierIA.nom())venir(AtelierIA.nom());  // la plaque montrée à la webcam fait arriver une voiture
 if(voiture){const v=voiture,libre=angleVu>=70,s=v.sens,arret=s>0?(v.z<=.16&&v.z+.35*dt>.14&&!libre):(v.z>=.58&&v.z-.35*dt<.6&&!libre);
  if(!arret&&!v.choc)v.z+=s*.35*dt;
  if(v.z>.27&&v.z<.43&&angleVu<55&&!v.choc){v.choc=true;message('La barrière est retombée sur la voiture ! Corrige ton programme, puis recommence.');}
  if(v.z>1.05||v.z<-.12)voiture=null;}
 dessiner();requestAnimationFrame(image);}
function dessiner(){const m=jeu&&jeu.m,z=voiture?voiture.z:0,k=1-.55*z,y=262-122*z;
 $('bras').setAttribute('transform','rotate('+(-angleVu).toFixed(1)+' 66 205)');$('feuR').setAttribute('class',m&&m.rouge?'r on':'r');$('feuV').setAttribute('class',m&&m.verte?'v on':'v');
 const a=$('auto');a.style.display=voiture?'':'none';a.setAttribute('transform','translate('+(170+3*z)+' '+y.toFixed(1)+') scale('+k.toFixed(3)+')');$('autoAr').style.display=voiture&&voiture.sens<0?'none':'';$('autoAv').style.display=voiture&&voiture.sens<0?'':'none';
 const cible=z>.35?$('derriere'):$('devant');if(a.parentNode!==cible)cible.append(a);
 $('rayon').setAttribute('class',m&&devantCapteur()?'coupe':'');$('bpDessin').setAttribute('class',appui?'enfonce':'');
 const t=!m?'Clique sur « Essayer mon programme ».':'Feu : '+(m.rouge&&m.verte?'rouge et vert':m.rouge?'rouge':m.verte?'vert':'éteint')+'. Barrière : '+(angleVu<=10?'fermée':env(angleVu,80,100)?'ouverte':'entre les deux')+'.'+(mission().webcam&&plaqueVue()!=='0'?' Plaque '+(plaqueVue()==='A'?'autorisée':'refusée')+'.':'');if($('lecture').textContent!==t)$('lecture').textContent=t;}
$('jouer').onclick=()=>jeu?arreter():demarrer();
const presser=v=>{if(v&&!jeu)demarrer();if(!v&&appui)relache=performance.now()+150;appui=v;dessiner();};
['bp','bpDessin'].forEach(i=>{const b=$(i);b.addEventListener('pointerdown',x=>{x.preventDefault();presser(true);});});
$('bp').addEventListener('keydown',x=>{if((x.key===' '||x.key==='Enter')&&!x.repeat){x.preventDefault();presser(true);}});$('bp').addEventListener('keyup',()=>presser(false));$('bp').addEventListener('blur',()=>presser(false));
['pointerup','pointercancel'].forEach(n=>window.addEventListener(n,()=>presser(false)));
const venir=(p,sortie)=>{message('');voiture=sortie?{z:1,sens:-1,plaque:p}:{z:-.1,sens:1,plaque:p};$('txtPlaque').textContent=p==='Inconnue'||p==='XX 9999'?'? ? ?':p;$('fondPlaque').setAttribute('fill',/-/.test(p)||p==='VB 2027'?'#fff':'#ffd91a');};
const maPlaque=()=>mission().webcam?$('maPlaque').value:'VB 2027';
$('entrer').onclick=()=>venir(maPlaque());$('sortir').onclick=()=>venir(maPlaque(),true);

// ---- travail : enregistrer, ouvrir, recommencer
$('enregistrer').onclick=()=>{surveiller();const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify({app:'BARRIERE',format:1,...e},null,1)],{type:'application/json'}));a.download='barriere.missions';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),3000);};
$('ouvrir').onchange=async x=>{const f=x.target.files[0];x.target.value='';if(!f)return;let d;try{d=JSON.parse(await f.text());if(d.app!=='BARRIERE')throw 0;}catch(_){alert('Ce fichier n’est pas un travail du projet « Barrière de parking ».');return;}
 if(confirm('Ouvrir ce travail remplacera celui qui est à l’écran. Continuer ?')){const {app,format,...r}=d;pret=false;reprendre(r);aller(e.mission);}};
$('refaire').onclick=()=>{if(confirm('Effacer les blocs de cette mission et recommencer ?')){pret=false;delete e.projets[e.mission];aller(e.mission);}};
$('zero').onclick=()=>{if(confirm('Effacer le travail de toutes les missions ? Enregistre-le d’abord si tu veux le garder.')){pret=false;e=neuf();aller(0);}};

// ---- VAUBLOCKS dans la page
const cadre=$('vaublocks');let essais=0;
(function attendre(){let w=null;try{w=cadre.contentWindow&&cadre.contentWindow.VBMissions;}catch(x){}
 if(w){vb=w;vb.surEnvoi=()=>{if(!e.envois.includes(e.mission))e.envois.push(e.mission);sauver();};new cadre.contentWindow.ResizeObserver(hauteur).observe(cadre.contentDocument.querySelector('.config-wide'));$('charge').hidden=true;aller(e.mission);return;}
 if(++essais>150){$('charge').textContent='VAUBLOCKS ne s’ouvre pas : vérifie la connexion Internet, puis recharge la page.';}
 setTimeout(attendre,100);})();
AtelierIA.init({changer:()=>{sauver();if(vb&&pret){choix();verifier();}},verifie:()=>!!mission().secu,envoyer:t=>vb?vb.envoyer(t):false,reliee:()=>!!vb&&vb.reliee(),relier:()=>vb.relier()});
window.MISSIONS_TEST={MISSIONS,aller,etat:()=>e,surveiller,charger:blocs=>{const d=vb.donnees();d.blocs=blocs;vb.charger(d);surveiller();},demarrer,jeu:()=>jeu,voiture:()=>voiture};
})();
