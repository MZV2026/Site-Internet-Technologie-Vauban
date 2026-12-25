// VauPilot (appli Bluetooth) — écran composé par l'élève et table d'équivalence, reliés à la carte par un module HC-05.
// Le dialogue avec la carte est décrit au début de programme/vauban_bluetooth.ino.
'use strict';
const $=id=>document.getElementById(id);
const attendre=ms=>new Promise(r=>setTimeout(r,ms));
const VERSION=3,PERIODE=200,DUREE_COURBE=30000,MAXI=12;

// ---------- ce que l'on peut poser sur l'écran, et ce que l'on peut brancher ----------
const D=['D2','D3','D4','D5','D6','D7','D8'],A=['A0','A1','A2','A3'];
const ico=c=>'<svg class="ico" viewBox="0 0 40 40" aria-hidden="true" fill="none" stroke="#00767d" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">'+c+'</svg>';
const TYPES={
 bouton:{n:'Bouton',d:'actif tant qu’on appuie',s:'tor',i:ico('<circle cx="20" cy="20" r="15"/><circle cx="20" cy="20" r="8" fill="#00767d"/>')},
 inter:{n:'Interrupteur',d:'un appui allume, un autre éteint',s:'tor',i:ico('<rect x="4" y="11" width="32" height="18" rx="9"/><circle cx="27" cy="20" r="5" fill="#00767d"/>')},
 curseur:{n:'Curseur',d:'règle une luminosité ou un angle',s:'var',i:ico('<path d="M4 20H36"/><circle cx="24" cy="20" r="7" fill="#fff"/>')},
 joystick:{n:'Joystick',d:'pilote les deux moteurs d’un robot',s:'robot',i:ico('<circle cx="20" cy="20" r="16"/><circle cx="24" cy="15" r="6" fill="#00767d"/>')},
 voyant:{n:'Voyant',d:'s’allume quand le capteur détecte',e:'tout',i:ico('<circle cx="20" cy="20" r="9" fill="#ffd23e"/><path d="M20 4V6M20 34V36M4 20H6M34 20H36M9 9L10 10M30 30L31 31M31 9L30 10M10 30L9 31"/>')},
 jauge:{n:'Jauge',d:'une aiguille pour une mesure',e:'num',i:ico('<path d="M6 29A15 15 0 0 1 34 29M20 29L27 19"/>')},
 valeur:{n:'Valeur',d:'la mesure en chiffres',e:'tout',i:ico('<rect x="4" y="9" width="32" height="22" rx="4"/><path d="M12 16V24M18 16H23V20H18V24H23M29 24V24"/>')},
 courbe:{n:'Courbe',d:'l’évolution sur 30 secondes',e:'num',i:ico('<path d="M5 5V35H35M10 28L17 18L23 24L33 10"/>')}
};
const temp=a=>{a=Math.max(1,Math.min(1022,a));return Math.round((1/(Math.log(1023/a-1)/4275+1/298.15)-273.15)*10)/10;};
const sharp=a=>{const v=a*5/1023;return v<.35?30:Math.max(4,Math.min(30,Math.trunc(12.08*Math.pow(v,-1.058))));};
const MODULES={
 // actionneurs : o = lettre de l'ordre envoyé à la carte
 led:{n:'DEL',g:'tor',o:'W',p:D},relais:{n:'Relais',g:'tor',o:'W',p:D},pompe:{n:'Pompe (par un relais)',k:'Pompe',g:'tor',o:'W',p:D},ventilo:{n:'Moteur ou ventilateur (par un relais)',k:'Moteur',g:'tor',o:'W',p:D},buzzer:{n:'Buzzer',g:'tor',o:'W',p:D},
 ledv:{n:'DEL à luminosité variable',k:'DEL variable',g:'var',o:'P',p:['D3','D5','D6'],max:100,u:'%',f:v=>Math.round(v*2.55),dep:0,crans:[1,5,10,20,25,50],pas:10},
 servo:{n:'Servomoteur 180°',k:'Servomoteur',g:'var',o:'S',p:D,max:180,u:'°',f:v=>v,dep:90,crans:[1,5,10,15,30,45,90],pas:15},
 // robot : le joystick donne x (droite) et y (avant), la carte reçoit la vitesse de chaque moteur en %
 moteurs:{n:'Robot à 2 moteurs (contrôleur Grove)',k:'Robot',g:'robot',o:'M',p:['I2C']},
 // capteurs qui mesurent : r = lettre de la lecture, c = conversion, seuil proposé pour le voyant
 lumiere:{n:'Luminosité',g:'num',r:'R',p:A,min:0,max:1023,u:'',seuil:400},temperature:{n:'Température',g:'num',r:'R',p:A,c:temp,min:-10,max:50,u:'°C',seuil:25},
 potentiometre:{n:'Potentiomètre',g:'num',r:'R',p:A,min:0,max:1023,u:'',seuil:512},sol:{n:'Humidité du sol (brute)',k:'Humidité du sol',g:'num',r:'R',p:A,min:0,max:1023,u:'',seuil:650},
 sharp:{n:'Distance Sharp',g:'num',r:'R',p:A,c:sharp,min:4,max:30,u:'cm',seuil:10},
 ultrasons:{n:'Distance ultrasons',g:'num',r:'U',p:D,min:0,max:350,u:'cm',seuil:20},
 // capteurs « oui / non »
 poussoir:{n:'Bouton-poussoir',g:'det',r:'I',p:D,m:['relâché','appuyé']},pir:{n:'Détecteur de mouvement (PIR)',k:'Mouvement',g:'det',r:'I',p:D,m:['rien','mouvement']},
 microrupteur:{n:'Microrupteur',g:'det',r:'I',p:D,m:['libre','enfoncé']},commutateur:{n:'Interrupteur Grove',g:'det',r:'I',p:D,m:['bas','haut']},
 tactile:{n:'Touche tactile',g:'det',r:'I',p:D,m:['rien','touchée']},ligne:{n:'Suiveur de ligne',g:'det',r:'I',p:D,m:['blanc','noir']},
 eau:{n:'Présence d’eau',g:'det',r:'I',p:D,c:v=>1-v,m:['sec','eau']}
};
const ICONE={moteurs:'robot',led:'lampe',relais:'eclair',pompe:'pompe',ventilo:'moteur',buzzer:'son',ledv:'lampe',servo:'angle',lumiere:'luminosite',temperature:'temperature',potentiometre:'angle',sol:'humidite',sharp:'distance',ultrasons:'distance',poussoir:'appui',pir:'presence',microrupteur:'appui',commutateur:'appui',tactile:'appui',ligne:'ligne',eau:'humidite'};
const iconeDe=e=>e.icone==='aucune'?'':e.icone||ICONE[e.module];   // sans choix de l'élève : l'icône suit le module
const sortie=t=>!!TYPES[t].s;
const modulesDe=t=>Object.keys(MODULES).filter(m=>{const g=MODULES[m].g,T=TYPES[t];return T.s?g===T.s:g==='num'||(T.e==='tout'&&g==='det');});

// ---------- projet ----------
const VMAX=[30,40,50,60,70,80,90,100];
const EXEMPLE=()=>({nom:'Mon projet',fond:'sable',elements:[{id:1,type:'bouton',nom:'Bouton 1',module:'led',port:'D4'},{id:2,type:'jauge',nom:'Jauge 1',module:'lumiere',port:'A0',style:'arc'}]});
const X=(type,nom,module,port,plus)=>({type,nom,module,port,...plus});
const EXEMPLES={
 serre:{nom:'Serre connectée',fond:'menthe',elements:[X('inter','Pompe','pompe','D4'),X('bouton','Lampe','led','D2'),X('jauge','Lumière','lumiere','A0',{style:'cadran'}),X('jauge','Température','temperature','A1',{style:'colonne'}),X('jauge','Sol','sol','A2',{style:'barre'}),X('voyant','Visiteur','pir','D7'),X('curseur','Trappe','servo','D6'),X('courbe','Suivi','temperature','A1')]},
 robot:{nom:'Mon robot',fond:'ardoise',elements:[X('joystick','Pilotage','moteurs','I2C',{vmax:60}),X('jauge','Obstacle','ultrasons','D8',{style:'barre'}),X('bouton','Klaxon','buzzer','D2'),X('inter','Phare','led','D4')]}
};
let P=EXEMPLE();
const etatW={};            // valeur affichée de chaque élément (non enregistrée)
const mesures={};          // dernière valeur reçue par port
const suivi={};            // historique des courbes, par élément
function verifier(o){     // ne garde d'un fichier que ce que l'appli connaît
 if(!o||!Array.isArray(o.elements))throw new Error('format');
 const el=[];for(const e of o.elements.slice(0,MAXI)){if(!Object.hasOwn(TYPES,e.type)||!Object.hasOwn(MODULES,e.module)||!modulesDe(e.type).includes(e.module)||!MODULES[e.module].p.includes(e.port))continue;
  const x={id:el.length+1,type:e.type,nom:String(e.nom||TYPES[e.type].n).slice(0,24),module:e.module,port:e.port};if(e.type==='voyant'&&MODULES[e.module].g==='num'){x.seuil=Number.isFinite(+e.seuil)?+e.seuil:MODULES[e.module].seuil;x.sens=e.sens==='<'?'<':'>';}if(e.icone==='aucune'||Object.hasOwn(ICONES,e.icone))x.icone=e.icone;if(e.type==='jauge')x.style=Object.hasOwn(JAUGES,e.style)?e.style:'arc';if(e.type==='joystick')reglerRobot(x,e);if(e.type==='curseur')reglerPas(x,e.pas);el.push(x);}
 const image=typeof o.image==='string'&&o.image.length<=IMAGE_MAX&&/^data:image\/jpeg;base64,[A-Za-z0-9+/]+=*$/.test(o.image)?o.image:'';
 return{nom:String(o.nom||'Mon projet').slice(0,40),...(image?{image}:{}),fond:image&&o.fond==='perso'?'perso':Object.hasOwn(FONDS,o.fond)?o.fond:'sable',elements:el};}
const IMAGE_MAX=600000;
function reglerPas(x,pas){const M=MODULES[x.module];x.pas=M.crans.includes(+pas)?+pas:M.pas;}   // écart entre deux crans d'un curseur
function reglerRobot(x,e){x.vmax=VMAX.includes(+e.vmax)?+e.vmax:60;x.inverse=['g','d','gd'].includes(e.inverse)?e.inverse:'';}
function garder(){try{localStorage.setItem('appli-bt-projet',JSON.stringify(P));}catch(e){const z=$('msgFichier');if(z)z.textContent='Le téléphone n’a plus de place pour garder ce projet : enregistrez-le dans un fichier.';}}
try{const t=localStorage.getItem('appli-bt-projet');if(t)P=verifier(JSON.parse(t));}catch(e){}

function probleme(e){for(const x of P.elements){if(x===e||x.port!==e.port)continue;
  if(sortie(e.type)&&sortie(x.type))return e.port+' est déjà commandé par « '+x.nom+' ».';
  if(sortie(e.type)!==sortie(x.type)||x.module!==e.module)return e.port+' est déjà utilisé par « '+x.nom+' » ('+MODULES[x.module].n+').';}
 return '';}
function portLibre(module){const pris=P.elements.map(e=>e.port);const L=MODULES[module].p;return L.find(p=>!pris.includes(p))||L[0];}
const depart=e=>e.type==='joystick'?[0,0]:MODULES[e.module].dep||0;
// joystick → vitesses des moteurs gauche (A) et droit (B), en %, comme les blocs « avancer » et « tourner » de VAUBLOCKS
const inverse=(e,c)=>e.inverse===c||e.inverse==='gd';
function vitesses(e){let[x,y]=etatW[e.id]||[0,0];const r=Math.hypot(x,y);if(r<.12)return[0,0];let g=y+x,d=y-x;const m=Math.max(1,Math.abs(g),Math.abs(d)),f=v=>Math.round(v/m*e.vmax/5)*5||0;return[f(g),f(d)];}
const ordreRobot=e=>{const[g,d]=vitesses(e);return'M'+(inverse(e,'g')?-g||0:g)+','+(inverse(e,'d')?-d||0:d);};

// ---------- écran ----------
const tuiles={};
const arr=v=>String(v).replace('.',',');
let imagePosee='';
function fond(){const perso=P.fond==='perso',[,c,s]=perso?['','#d8d2cc']:FONDS[P.fond],im=perso?'url("'+P.image+'")':'none';document.body.style.setProperty('--fond',c);if(im!==imagePosee){imagePosee=im;document.body.style.setProperty('--image',im);}$('pEcran').classList.toggle('sombre',!!s);
 $('monFond').hidden=$('retirerFond').hidden=!P.image;$('monFond').firstChild.style.backgroundImage=P.image?'url("'+P.image+'")':'';$('choisirFond').textContent=P.image?'Changer mon image':'Mettre mon image';for(const b of $('fonds').children)b.setAttribute('aria-pressed',b.dataset.f===P.fond);}
for(const[k,[n,c]]of Object.entries(FONDS)){const b=document.createElement('button');b.dataset.f=k;b.innerHTML='<i></i>'+n;b.firstChild.style.background=c;b.onclick=()=>{P.fond=k;garder();fond();};$('fonds').append(b);}
{const b=document.createElement('button');b.id='monFond';b.dataset.f='perso';b.innerHTML='<i></i>Mon image';b.onclick=()=>{P.fond='perso';garder();fond();};$('fonds').append(b);}
function dessiner(){fond();const g=$('grille');g.textContent='';for(const k in tuiles)delete tuiles[k];$('nomHaut').textContent=P.nom||'VauPilot';
 if(!P.elements.length){const d=document.createElement('p');d.className='vide';d.textContent='L’écran est vide. Passez en mode Édition pour ajouter un actionneur ou un capteur.';g.append(d);return;}
 for(const e of P.elements){const M=MODULES[e.module],pb=probleme(e),t=document.createElement('div');t.className='t'+(['courbe','curseur','joystick'].includes(e.type)?' large':'')+(e.type==='curseur'?' curseur':e.type==='courbe'?' courbe-t':'')+(pb?' faux':'');
  const nom=document.createElement('strong');nom.textContent=e.nom;const pied=document.createElement('small');pied.textContent=pb||((sortie(e.type)?'→ ':'← ')+M.n+' sur '+e.port);
  const c=document.createElement('div');c.className='zone';const w={e,M,pb:!!pb,c};tuiles[e.id]=w;if(!(e.id in etatW))etatW[e.id]=sortie(e.type)?depart(e):null;
  const ni=iconeDe(e);if(ni){c.innerHTML=icone(ni);w.ic=c.firstChild;w.ic.style.setProperty('--n',0);if(e.type==='voyant')w.ic.classList.add('grande');}
  const etiquette=e.nom+', '+M.n+' sur '+e.port;
  if(e.type==='bouton'){const b=w.b=document.createElement('button');b.className='rond';b.setAttribute('aria-label',etiquette);appuiLong(b,v=>changer(e,v?1:0));c.append(b);}
  if(e.type==='inter'){const b=w.b=document.createElement('button');b.className='levier';b.setAttribute('role','switch');b.setAttribute('aria-label',etiquette);b.onclick=()=>changer(e,etatW[e.id]?0:1);const s=w.txt=document.createElement('span');s.style.marginTop='8px';c.append(b,s);}
  if(e.type==='curseur'){const s=w.txt=document.createElement('span');s.className='gros';const r=w.b=document.createElement('input');r.type='range';r.min=0;r.max=M.max;r.step=e.pas;r.setAttribute('aria-label',etiquette);r.oninput=()=>{const v=+r.value;if(v!==etatW[e.id]&&e.pas>1)try{navigator.vibrate?.(8);}catch(x){}changer(e,v);};
   const z=document.createElement('div');z.className='glisse';z.append(r);if(e.pas>1){const q=document.createElement('div');q.className='crans';for(let v=0;v<=M.max;v+=e.pas){const i=document.createElement('i');if(v%(M.max/2)===0)i.dataset.v=v;q.append(i);}z.append(q);}c.append(s,z);}
  if(e.type==='joystick'){const z=document.createElement('div');z.className='pilote';const b=w.m=document.createElement('div');b.className='manche';b.tabIndex=0;b.setAttribute('role','group');b.setAttribute('aria-label',etiquette+'. Flèches du clavier pour piloter.');b.innerHTML='<i></i>';w.k=b.firstChild;manche(b,v=>changer(e,v),()=>carteOk&&!w.pb);
   const q=document.createElement('div');q.className='infos';if(w.ic)q.append(w.ic);w.txt=document.createElement('span');w.al=document.createElement('span');w.al.className='alerte';q.append(w.txt,w.al);z.append(b,q);c.append(z);}
  if(e.type==='voyant'){if(w.ic){w.l=w.ic;w.l.removeAttribute('aria-hidden');}else{w.l=document.createElement('div');w.l.className='lampe';c.append(w.l);}w.l.setAttribute('role','img');}
  if(e.type==='valeur'){w.txt=document.createElement('span');w.txt.className='gros';c.append(w.txt);}
  if(e.type==='jauge'){c.insertAdjacentHTML('beforeend','<svg class="jauge" viewBox="0 0 150 110" role="img">'+JAUGES[e.style][1]('#e2a713')+'</svg>');w.j=c.lastChild;const u=w.j.querySelector('.u:not(.min):not(.max)');if(u)u.textContent=M.u;const a=w.j.querySelector('.min');if(a){a.textContent=arr(M.min);w.j.querySelector('.max').textContent=arr(M.max);}}
  if(e.type==='courbe'){w.svg=document.createElementNS('http://www.w3.org/2000/svg','svg');w.svg.setAttribute('class','courbe');w.svg.setAttribute('role','img');w.txt=document.createElement('strong');c.append(w.txt,w.svg);}
  const h=document.createElement('span');h.className='poignee';h.setAttribute('aria-hidden','true');h.innerHTML='<svg viewBox="0 0 18 18"><circle cx="6" cy="3" r="1.700"/><circle cx="12" cy="3" r="1.700"/><circle cx="6" cy="9" r="1.700"/><circle cx="12" cy="9" r="1.700"/><circle cx="6" cy="15" r="1.700"/><circle cx="12" cy="15" r="1.700"/></svg>';
  c.inert=document.body.classList.contains('edition');w.t=t;t.append(nom,c,pied,h);t.onpointerdown=x=>deplacer(x,e,t,h);g.append(t);rafraichir(e);}}
// glisser-déposer : par la poignée tout de suite, ou par un appui long n'importe où sur le module (à la souris : tout de suite)
// l'ordre à l'écran change pendant le geste (propriété CSS « order »), le projet seulement quand on lâche
let prise=null;
const enEdition=()=>document.body.classList.contains('edition');
$('grille').addEventListener('touchmove',x=>{if(prise&&x.cancelable)x.preventDefault();},{passive:false});
$('grille').addEventListener('touchstart',x=>{if(enEdition()&&x.target.closest('.poignee')&&x.cancelable)x.preventDefault();},{passive:false});
for(const n of ['contextmenu','selectstart','dragstart'])$('pEcran').addEventListener(n,x=>{if(enEdition())x.preventDefault();});
function deplacer(x,e,t,h){if(!enEdition()||x.button||prise||P.elements.length<2)return;
 if(x.pointerType==='mouse'||h.contains(x.target)){x.preventDefault();return prendre(x,e,t);}
 const stop=v=>{if(v&&v.type==='pointermove'&&Math.hypot(v.clientX-x.clientX,v.clientY-x.clientY)<9)return;clearTimeout(m);for(const n of ['pointermove','pointerup','pointercancel'])removeEventListener(n,stop);},m=setTimeout(()=>{stop();prendre(x,e,t);},280);
 for(const n of ['pointermove','pointerup','pointercancel'])addEventListener(n,stop);}
function prendre(x,e,t){const L=[...P.elements],T=f=>tuiles[f.id].t,ranger=()=>L.forEach((f,k)=>{T(f).style.order=k;}),r0=t.getBoundingClientRect(),dx=x.clientX-r0.left,dy=x.clientY-r0.top;let survol=null,v=x,boucle=0;
 prise=t;try{getSelection().removeAllRanges();navigator.vibrate?.(20);}catch(q){}ranger();t.classList.add('prise');document.body.classList.add('deplace');
 const place=document.createElement('div');place.className='place';$('grille').append(place);
 const suivre=()=>{const y=v.clientY,haut=$('grille').getBoundingClientRect();if(y<95&&scrollY>0)scrollBy(0,-7);else if(y>innerHeight-95&&haut.bottom>innerHeight-70)scrollBy(0,7);
  const X=v.clientX-dx+r0.width/2,Y=y-dy+r0.height/2;   // le centre du module décide de sa place, pas le doigt qui le cache
  const f=L.find(q=>{if(q===e)return false;const r=T(q).getBoundingClientRect();return X>r.left&&X<r.right&&Y>r.top&&Y<r.bottom;})||null;
  if(f!==survol){survol=f;if(f){const vers=L.indexOf(f);L.splice(L.indexOf(e),1);L.splice(vers,0,e);ranger();}}
  t.style.transform='';const r=t.getBoundingClientRect(),g=$('grille').getBoundingClientRect();place.style.cssText='left:'+(r.left-g.left)+'px;top:'+(r.top-g.top)+'px;width:'+r.width+'px;height:'+r.height+'px';
  t.style.transform='translate('+(v.clientX-dx-r.left)+'px,'+(v.clientY-dy-r.top)+'px)';boucle=requestAnimationFrame(suivre);};
 const bouge=q=>{if(q.pointerId===x.pointerId)v=q;};
 const fin=q=>{if(q.pointerId!==x.pointerId)return;cancelAnimationFrame(boucle);for(const[n,g]of[['pointermove',bouge],['pointerup',fin],['pointercancel',fin]])removeEventListener(n,g);place.remove();prise=null;document.body.classList.remove('deplace');if(q.type==='pointerup'&&L.some((f,k)=>f!==P.elements[k])){P.elements=L;maj();}else dessiner();};
 addEventListener('pointermove',bouge);addEventListener('pointerup',fin);addEventListener('pointercancel',fin);suivre();}
function rafraichir(e){const w=tuiles[e.id];if(!w)return;const v=etatW[e.id],M=w.M,actif=carteOk&&!w.pb;
 if(w.b)w.b.disabled=!actif;
 if(e.type==='bouton'){w.b.classList.toggle('on',!!v);w.b.textContent=v?'Actif':'Appuyer';}
 if(e.type==='inter'){w.b.classList.toggle('on',!!v);w.b.setAttribute('aria-checked',!!v);w.txt.textContent=v?'Allumé':'Éteint';}
 if(e.type==='curseur'){w.b.value=v;w.b.style.setProperty('--p',v/M.max);w.txt.textContent=v+' '+M.u;}
 if(e.type==='joystick'){const[g,d]=actif?vitesses(e):[0,0];w.k.style.transform='translate('+v[0]*82+'%,'+-v[1]*82+'%)';w.m.setAttribute('aria-disabled',!actif);w.txt.innerHTML='gauche '+g+' %<br>droite '+d+' %';w.al.textContent=actif&&mesures.I2C===0?'Le contrôleur ne répond pas : vérifiez la prise I2C.':'';
  if(w.ic)for(const[k,x]of[['g',g],['d',d]]){w.ic.classList.toggle(k+'-av',x>0);w.ic.classList.toggle(k+'-ar',x<0);}return;}
 const m=!sortie(e.type)&&actif&&e.port in mesures?mesures[e.port]:null;
 if(w.ic&&e.type!=='voyant'){const n=sortie(e.type)?(actif?v/(M.max||1):0):m==null?0:M.g==='det'?m:Math.max(0,Math.min(1,(m-M.min)/(M.max-M.min)));w.ic.style.setProperty('--n',n);w.ic.classList.toggle('actif',n>0);}
 if(e.type==='voyant'){const on=m!=null&&(M.g==='det'?!!m:e.sens==='<'?m<e.seuil:m>e.seuil);w.l.classList.toggle('on',on);w.l.classList.toggle('actif',on);w.l.style.setProperty('--n',on?1:0);w.l.setAttribute('aria-label',e.nom+(m==null?' : pas de mesure':on?' : allumé':' : éteint'));}
 if(e.type==='valeur'){w.txt.textContent=m==null?'–':M.g==='det'?M.m[m]:arr(m);if(m!=null&&M.u){const u=document.createElement('small');u.textContent=' '+M.u;w.txt.append(u);}}
 if(e.type==='jauge'){const f=m==null?0:Math.max(0,Math.min(1,(m-M.min)/(M.max-M.min)));w.j.querySelector('.v').textContent=m==null?'–':arr(m)+(w.j.querySelector('.u:not(.min):not(.max)')||!M.u?'':' '+M.u);JAUGES[e.style][2](w.j,f);w.j.setAttribute('aria-label',e.nom+' : '+(m==null?'pas de mesure':arr(m)+' '+M.u));}
 if(e.type==='courbe'){w.txt.textContent=m==null?'–':arr(m)+' '+M.u;tracer(w,suivi[e.id]||[]);}}
function tracer(w,h){const L=Math.max(120,w.svg.clientWidth||300),H=120,g=38,n=Date.now(),esp=w.M.c?1:10;let a=Infinity,b=-Infinity;for(const p of h){a=Math.min(a,p[1]);b=Math.max(b,p[1]);}
 if(!h.length){a=w.M.min;b=w.M.max;}if(b-a<esp){const m=(a+b)/2;a=m-esp/2;b=m+esp/2;}const y=v=>H-10-(v-a)/(b-a)*(H-22),x=t=>g+(1-(n-t)/DUREE_COURBE)*(L-g-4),t=v=>arr(Math.round(v*(w.M.c?10:1))/(w.M.c?10:1));
 w.svg.setAttribute('viewBox','0 0 '+L+' '+H);w.svg.setAttribute('aria-label','Courbe des 30 dernières secondes, de '+t(a)+' à '+t(b));
 w.svg.innerHTML='<g stroke="currentColor" opacity=".25"><path d="M'+g+' '+y(b)+'H'+L+'M'+g+' '+y(a)+'H'+L+'"/></g><g font-size="13" fill="currentColor" text-anchor="end"><text x="'+(g-5)+'" y="'+(y(b)+4)+'">'+t(b)+'</text><text x="'+(g-5)+'" y="'+(y(a)+4)+'">'+t(a)+'</text></g>'+(h.length>1?'<polyline fill="none" style="stroke:var(--accent,#00767d)" stroke-width="2.5" stroke-linejoin="round" points="'+h.map(p=>x(p[0]).toFixed(1)+','+y(p[1]).toFixed(1)).join(' ')+'"/>':'');}
const toutRafraichir=()=>P.elements.forEach(rafraichir);
function changer(e,v){if(String(etatW[e.id])===String(v))return;etatW[e.id]=v;rafraichir(e);parlerVite();}
function appuiLong(b,f){b.onpointerdown=e=>{if(b.disabled)return;try{b.setPointerCapture(e.pointerId);}catch(x){}f(true);};
 for(const n of ['pointerup','pointercancel','lostpointercapture','blur'])b.addEventListener(n,()=>f(false));
 b.onkeydown=e=>{if(e.key===' '||e.key==='Enter'){e.preventDefault();if(!e.repeat)f(true);}};b.onkeyup=e=>{if(e.key===' '||e.key==='Enter')f(false);};b.oncontextmenu=e=>e.preventDefault();}
// joystick : le manche suit le doigt et revient au centre dès qu'on lâche
function manche(b,f,ok){let id=null;const place=e=>{const r=b.getBoundingClientRect(),R=r.width*.31;let x=(e.clientX-r.left-r.width/2)/R,y=-(e.clientY-r.top-r.height/2)/R;const n=Math.hypot(x,y);if(n>1){x/=n;y/=n;}f([x,y]);},fin=()=>{id=null;f([0,0]);};
 b.onpointerdown=e=>{if(!ok()||id!==null)return;id=e.pointerId;try{b.setPointerCapture(id);}catch(x){}place(e);};b.onpointermove=e=>{if(e.pointerId===id&&ok())place(e);};
 for(const n of ['pointerup','pointercancel','lostpointercapture'])b.addEventListener(n,e=>{if(e.pointerId===id)fin();});b.addEventListener('blur',()=>{touches.clear();fin();});b.oncontextmenu=e=>e.preventDefault();
 const touches=new Set(),T={ArrowUp:[0,1],ArrowDown:[0,-1],ArrowLeft:[-1,0],ArrowRight:[1,0]},clavier=()=>{let x=0,y=0;for(const k of touches){x+=T[k][0];y+=T[k][1];}f([x*(y?.5:1),y]);};
 b.onkeydown=e=>{if(!T[e.key])return;e.preventDefault();if(ok()&&!e.repeat){touches.add(e.key);clavier();}};b.onkeyup=e=>{if(touches.delete(e.key))clavier();};}
function relacher(){for(const e of P.elements)if((e.type==='bouton'&&etatW[e.id])||e.type==='joystick')changer(e,depart(e));}
function remettre(){for(const e of P.elements)etatW[e.id]=sortie(e.type)?depart(e):null;for(const k in mesures)delete mesures[k];for(const k in suivi)delete suivi[k];toutRafraichir();}

// ---------- table d'équivalence ----------
function options(sel,L,v){for(const[k,n]of L)sel.add(new Option(n,k));sel.value=v;}
function table(){const z=$('lignes');z.textContent='';$('nomProjet').value=P.nom;
 P.elements.forEach((e,k)=>{const M=MODULES[e.module],l=document.createElement('div');l.className='ligne';l.innerHTML=iconeDe(e)?fixe(iconeDe(e)):TYPES[e.type].i;l.firstChild.classList.add('ico');
  const nom=document.createElement('input');nom.value=e.nom;nom.maxLength=24;nom.setAttribute('aria-label','Nom ('+TYPES[e.type].n+')');nom.oninput=()=>{e.nom=nom.value;garder();dessiner();};
  const o=document.createElement('div');o.className='outils';const bt=(s,a,f,off)=>{const b=document.createElement('button');b.textContent=s;b.setAttribute('aria-label',a+' '+e.nom);b.disabled=!!off;b.onclick=f;o.append(b);};
  const bouge=d=>()=>{P.elements.splice(k,1);P.elements.splice(k+d,0,e);maj();};bt('↑','Monter',bouge(-1),!k);bt('↓','Descendre',bouge(1),k===P.elements.length-1);bt('✕','Supprimer',()=>{P.elements.splice(k,1);delete etatW[e.id];delete suivi[e.id];maj();});
  const li=document.createElement('div');li.className='lien';const s=document.createElement('span');s.className='sens';s.textContent=sortie(e.type)?'→':'←';s.title=sortie(e.type)?'L’appli commande la carte':'La carte renseigne l’appli';
  const m=document.createElement('select');m.setAttribute('aria-label','Module de '+e.nom);options(m,modulesDe(e.type).map(x=>[x,MODULES[x].n]),e.module);
  m.onchange=()=>{e.module=m.value;const N=MODULES[e.module];if(!N.p.includes(e.port)||probleme(e))e.port=portLibre(e.module);delete e.seuil;delete e.sens;reglerType(e);maj();};
  const p=document.createElement('select');p.setAttribute('aria-label','Port de '+e.nom);options(p,M.p.map(x=>[x,x]),e.port);p.onchange=()=>{e.port=p.value;delete suivi[e.id];maj();};
  li.append(s,m,p);l.append(nom,o,li);
  if(e.type==='voyant'&&M.g==='num'){const q=document.createElement('div');q.className='seuil';const c=document.createElement('select');c.setAttribute('aria-label','Condition de '+e.nom);options(c,[['>','allumé au-dessus de'],['<','allumé en dessous de']],e.sens);c.onchange=()=>{e.sens=c.value;garder();rafraichir(e);};
   const n=document.createElement('input');n.type='number';n.value=e.seuil;n.setAttribute('aria-label','Seuil de '+e.nom);n.oninput=()=>{if(n.value!==''&&Number.isFinite(+n.value)){e.seuil=+n.value;garder();rafraichir(e);}};q.append(c,n);l.append(q);}
  const as=document.createElement('div');as.className='aspect';const champ=(txt,L,v,f)=>{const q=document.createElement('label'),c=document.createElement('select');options(c,L,v);c.onchange=()=>{f(c.value);garder();dessiner();if(txt==='Icône')table();};q.append(txt,c);c.setAttribute('aria-label',txt+' de '+e.nom);as.append(q);};
  if(typesDe(e.module).length>1)champ(sortie(e.type)?'Commande':'Affichage',typesDe(e.module).map(t=>[t,TYPES[t].n]),e.type,v=>{e.type=v;reglerType(e);maj();});
  champ('Icône',[['','Automatique'],['aucune','Aucune'],...Object.entries(ICONES).map(([k,x])=>[k,x[0]])],e.icone||'',v=>{if(v)e.icone=v;else delete e.icone;});
  if(e.type==='joystick'){champ('Vitesse maximale',VMAX.map(v=>[v,v+' %']),e.vmax,v=>{e.vmax=+v;});champ('Sens',[['','Normal'],['g','Inverser le moteur gauche'],['d','Inverser le moteur droit'],['gd','Inverser les deux']],e.inverse,v=>{e.inverse=v;});}
  if(e.type==='curseur')champ('Crans',M.crans.map(v=>[v,v===1?'Sans cran':'Tous les '+v+' '+M.u]),e.pas,v=>{e.pas=+v;etatW[e.id]=Math.round(etatW[e.id]/e.pas)*e.pas;parlerVite();});
  if(e.type==='jauge')champ('Style',Object.entries(JAUGES).map(([k,x])=>[k,x[0]]),e.style,v=>{e.style=v;});l.append(as);
  const pb=probleme(e);if(pb){const t=document.createElement('p');t.className='pb';t.textContent=pb+' Choisissez un autre port.';l.append(t);}
  z.append(l);});
 $('ajouter').disabled=P.elements.length>=MAXI;$('ajouter').textContent=P.elements.length>=MAXI?MAXI+' éléments au maximum':'+ Ajouter un élément';}
function charger(projet){P=projet;for(const k in tuiles)delete tuiles[k];remettre();maj();}   // les anciennes tuiles ne correspondent plus
function maj(){for(const k in mesures)delete mesures[k];garder();table();dessiner();parlerVite();}
// fenêtre d'ajout : d'abord le module (actionneur ou capteur), puis la façon de le commander ou de l'afficher
const typesDe=m=>Object.keys(TYPES).filter(t=>modulesDe(t).includes(m));
const court=m=>MODULES[m].k||MODULES[m].n;
const fixe=n=>icone(n).replace('class="anim','style="--n:.65" class="anim fixe actif g-av d-av');
for(const[titre,f]of[['Actionneurs',m=>'WPSM'.includes(MODULES[m].o||'?')],['Capteurs',m=>!!MODULES[m].r]]){const h=document.createElement('h3');h.textContent=titre;$('listeModules').append(h);
 for(const m of Object.keys(MODULES).filter(f)){const b=document.createElement('button');b.dataset.module=m;b.innerHTML=fixe(ICONE[m]);b.append(MODULES[m].n);b.onclick=()=>choisirType(m);$('listeModules').append(b);}}
function etapeAjout(n){$('listeModules').hidden=n===2;$('listeTypes').hidden=n!==2;$('retourAjout').hidden=n!==2;$('dAjout').scrollTop=0;}
function choisirType(m){const L=typesDe(m);if(L.length===1){ajouterElement(L[0],m);$('dAjout').close();return;}
 $('hAjout').textContent=MODULES[m].n+(MODULES[m].r?' : sous quelle forme ?':' : avec quelle commande ?');const z=$('listeTypes');z.textContent='';
 for(const t of L){const b=document.createElement('button');b.innerHTML=TYPES[t].i+'<strong>'+TYPES[t].n+'</strong><small>'+TYPES[t].d+'</small>';b.dataset.type=t;b.onclick=()=>{ajouterElement(t,m);$('dAjout').close();};z.append(b);}etapeAjout(2);}
function reglerType(e){const M=MODULES[e.module];for(const k of ['seuil','sens','style','vmax','inverse','pas'])if(!(e.type==='voyant'&&M.g==='num'&&(k==='seuil'||k==='sens'))&&!(e.type==='jauge'&&k==='style'))delete e[k];
 if(e.type==='voyant'&&M.g==='num'&&e.seuil===undefined){e.seuil=M.seuil;e.sens='>';}if(e.type==='jauge'&&!e.style)e.style='arc';if(e.type==='joystick')reglerRobot(e,{});if(e.type==='curseur')reglerPas(e);etatW[e.id]=sortie(e.type)?depart(e):null;delete suivi[e.id];}
function ajouterElement(t,m){let n=1;while(P.elements.some(e=>e.nom===court(m)+' '+n))n++;const e={id:Math.max(0,...P.elements.map(x=>x.id))+1,type:t,nom:court(m)+' '+n,module:m,port:portLibre(m)};reglerType(e);P.elements.push(e);maj();}
$('ajouter').onclick=()=>{$('hAjout').textContent='Que voulez-vous ajouter ?';etapeAjout(1);$('dAjout').showModal();};
$('retourAjout').onclick=()=>{$('hAjout').textContent='Que voulez-vous ajouter ?';etapeAjout(1);};
for(const b of document.querySelectorAll('[data-ferme]'))b.onclick=()=>b.closest('dialog').close();
$('nomProjet').oninput=()=>{P.nom=$('nomProjet').value;garder();$('nomHaut').textContent=P.nom||'VauPilot';};
let suivant=null;function remplacer(p){suivant=p;if(P.elements.length)$('dConfirme').showModal();else $('ouiNouveau').onclick();}
$('nouveau').onclick=()=>remplacer({nom:'Mon projet',fond:'sable',elements:[]});
$('exemples').onchange=()=>{const k=$('exemples').value;$('exemples').value='';if(k)remplacer(verifier(EXEMPLES[k]));};
$('ouiNouveau').onclick=()=>{$('dConfirme').close();charger(suivant);$('msgFichier').textContent='';};
$('enregistrer').onclick=()=>{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify({appli:'vauban-bluetooth',version:3,...P},null,1)],{type:'application/json'}));a.download=(P.nom.replace(/[^\p{L}\p{N} _-]/gu,'').trim()||'projet')+'.vaupilot.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000);$('msgFichier').textContent='« '+a.download+' » est dans les téléchargements.';};
$('ouvrir').onclick=()=>$('fichier').click();
$('fichier').onchange=async()=>{const f=$('fichier').files[0];$('fichier').value='';if(!f)return;try{charger(verifier(JSON.parse(await f.text())));$('msgFichier').textContent='« '+P.nom+' » ouvert.';}catch(e){$('msgFichier').textContent='Ce fichier n’est pas un projet VauPilot.';}};

// fond personnel : l'image reste sur l'appareil (et dans le fichier du projet) ; elle est réduite, et ses informations cachées (lieu, date) disparaissent
$('choisirFond').onclick=()=>$('image').click();
$('retirerFond').onclick=()=>{delete P.image;if(P.fond==='perso')P.fond='sable';garder();fond();$('msgFond').textContent='';};
$('image').onchange=async()=>{const f=$('image').files[0],z=$('msgFond');$('image').value='';if(!f)return;z.textContent='Préparation de l’image…';
 try{const b=await createImageBitmap(f);let cote=1400,q=.8,u;do{const k=Math.min(1,cote/Math.max(b.width,b.height)),c=document.createElement('canvas');c.width=Math.max(1,Math.round(b.width*k));c.height=Math.max(1,Math.round(b.height*k));const x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,c.width,c.height);x.drawImage(b,0,0,c.width,c.height);u=c.toDataURL('image/jpeg',q);cote*=.82;q=Math.max(.6,q-.05);}while(u.length>IMAGE_MAX);
  P.image=u;P.fond='perso';garder();fond();z.textContent='';}catch(e){z.textContent='Cette image n’a pas pu être ouverte. Essayez une photo JPEG ou PNG.';}};

// ---------- dialogue : une ligne donne l'état complet voulu, avec deux chiffres de contrôle ----------
let lien=null,carteOk=false,dernierRecu=0,minuteur=null,occupe=false,attente=null,ancien=false,veille=null;
function etat(genre,titre,aide){$('etat').className='etat '+genre;$('titre').textContent=titre;$('etatHaut').className=genre;$('etatHaut').textContent=genre==='ok'?titre:genre==='att'?'Connexion…':'Pas connecté';$('aide').textContent=aide||'';}
const lignesJ=[];function noter(s,t){lignesJ.push(s+' '+t);if(lignesJ.length>60)lignesJ.shift();const j=$('journal');if(j.closest('details').open){j.textContent=lignesJ.join('\n');j.scrollTop=j.scrollHeight;}}
$('journal').closest('details').ontoggle=()=>{$('journal').textContent=lignesJ.join('\n');};
function controle(t){let c=0;for(const x of t)c^=x.charCodeAt(0);return c.toString(16).toUpperCase().padStart(2,'0');}
function ordres(){const L=new Set();for(const e of P.elements){if(probleme(e))continue;const M=MODULES[e.module],n=e.port.slice(1);L.add(e.type==='joystick'?ordreRobot(e):sortie(e.type)?M.o+n+','+(M.f?M.f(etatW[e.id]):etatW[e.id]):M.r+n);}return[...L].join(';')||'N0';}
async function envoyer(t){if(!lien)return;const l=lien;noter('→',t);try{await l.ecrire(t+'*'+controle(t)+'\n');}catch(e){if(lien===l)perdu();}}
let libre=0;                // heure à laquelle la liaison (environ 1 ms par caractère) aura fini de passer la ligne et sa réponse
function parler(){clearTimeout(attente);attente=null;if(!lien)return;const t=carteOk?ordres():'?';libre=Date.now()+30+1.2*Math.max(t.length+4,9*(t.match(/[RIUM]/g)||[]).length);envoyer(t);}
function parlerVite(){if(carteOk&&!attente)attente=setTimeout(parler,Math.max(15,libre-Date.now()));}   // regroupe les mouvements rapides d'un curseur
function recu(brut){const m=/^(.*)\*([0-9A-F]{2})$/.exec(brut.trim());if(!m||controle(m[1])!==m[2]){if(brut.trim())noter('✗','ligne abîmée ignorée');return;}
 noter('←',m[1]);dernierRecu=Date.now();const v=/^VAUBAN-BT (\d+)$/.exec(m[1]);
 if(v){if(+v[1]<VERSION){ancien=true;etat('err','Le programme de la carte est trop ancien','Réinstallez-le depuis un ordinateur : Mise en route, étape 1.');return;}
  if(!carteOk){carteOk=true;ancien=false;remettre();etat('ok',lien.simule?'Carte simulée':'Carte connectée',lien.simule?'Aucune vraie carte : c’est une démonstration.':'');parler();}return;}
 if(!carteOk)return;const t=Date.now();
 for(const r of m[1].split(';')){const a=/^([ADU])(\d)=(\d+)$/.exec(r),port=a?(a[1]==='A'?'A':'D')+a[2]:'';
  for(const e of P.elements){const M=MODULES[e.module];if(e.type==='joystick'&&r[0]==='M'){mesures.I2C=+r.slice(3);rafraichir(e);continue;}if(!a||sortie(e.type)||e.port!==port||probleme(e))continue;const x=M.c?M.c(+a[3]):+a[3];mesures[port]=x;
   if(e.type==='courbe'){const h=suivi[e.id]=(suivi[e.id]||[]).filter(p=>t-p[0]<DUREE_COURBE);h.push([t,x]);}rafraichir(e);}}}
function battre(){if(!lien)return;const muet=Date.now()-dernierRecu;
 if(carteOk&&muet>2000){carteOk=false;remettre();etat('att','La carte ne répond plus','Je réessaie. La carte éteint ses sorties toute seule.');}
 else if(!carteOk&&!ancien&&muet>5000){if(lien.usb)etat('err','Vous avez choisi le câble USB, pas le module Bluetooth','Déconnectez, puis choisissez « HC-05 ». Pour utiliser le câble USB, débranchez le module de la prise UART.');
  else etat('err','La liaison est ouverte, mais la carte ne répond pas','Voir « Mise en route » : programme installé, module rebranché, carte alimentée. Sur ordinateur, essayez l’autre port Bluetooth de la liste.');}
 if(!attente&&Date.now()>=libre)parler();}
function boutons(on){$('connecter').textContent=on?'Déconnecter':'Connecter';$('connecter').classList.toggle('on',on);$('simuler').hidden=on;}
async function eveil(){try{if(lien&&navigator.wakeLock&&!document.hidden)veille=await navigator.wakeLock.request('screen');}catch(e){}}
function demarrer(l){lien=l;carteOk=false;ancien=false;dernierRecu=Date.now();boutons(true);etat('att','Liaison ouverte, j’attends la carte…');clearInterval(minuteur);minuteur=setInterval(battre,PERIODE);parler();eveil();}
function lacher(){const l=lien;lien=null;carteOk=false;clearInterval(minuteur);clearTimeout(attente);attente=null;boutons(false);remettre();try{if(veille)veille.release();}catch(e){}veille=null;return l;}
async function arreter(){if(carteOk)await Promise.race([envoyer('N0'),attendre(400)]);const l=lacher();accueil();if(l)await l.fermer();}   // N0 : plus aucune sortie demandée, la carte éteint tout
async function perdu(){if(!lien)return;const l=lacher();etat('err','Liaison coupée','La carte éteint ses sorties toute seule. Rapprochez-vous, puis reconnectez.');try{await l.fermer();}catch(e){}}

// ---------- liaison HC-05 (Bluetooth classique, vu par Chrome comme un port série) ----------
async function ouvrirHC05(){const port=await navigator.serial.requestPort();etat('att','Connexion au module…','Cela peut prendre quelques secondes.');
 await port.open({baudRate:9600});const w=port.writable.getWriter(),r=port.readable.getReader(),dec=new TextDecoder(),enc=new TextEncoder();let ferme=false,file=Promise.resolve();
 const l={usb:!!port.getInfo?.().usbVendorId,ecrire:t=>file=file.catch(()=>{}).then(()=>w.write(enc.encode(t))),
  async fermer(){if(ferme)return;ferme=true;await Promise.race([file.catch(()=>{}),attendre(500)]);try{await r.cancel();}catch(e){}try{r.releaseLock();}catch(e){}try{w.releaseLock();}catch(e){}try{await port.close();}catch(e){}}};
 (async()=>{let buf='';try{for(;;){const{value,done}=await r.read();if(done)break;buf+=dec.decode(value,{stream:true});let k;while((k=buf.indexOf('\n'))>=0){if(lien===l)recu(buf.slice(0,k));buf=buf.slice(k+1);}if(buf.length>300)buf='';}}catch(e){}if(!ferme&&lien===l)perdu();})();
 return l;}
// ---------- carte simulée : les capteurs varient doucement ----------
function carteSimulee(){const l={simule:true,async ecrire(t){t=t.split('*')[0];const s=Date.now()/1000,R=[];
  if(t==='?')R.push('VAUBAN-BT '+VERSION);else for(const o of t.split(';')){const n=+o[1];if(o[0]==='M')R.push('M0=1');if(o[0]==='R')R.push('A'+n+'='+Math.round(480+230*Math.sin(s/1.6+n)));if(o[0]==='I')R.push('D'+n+'='+(Math.sin(s*.8+n)>0?1:0));if(o[0]==='U')R.push('U'+n+'='+Math.round(60+45*Math.sin(s/2+n)));}
  const x=R.join(';')||'OK';setTimeout(()=>{if(lien===l)recu(x+'*'+controle(x));},40);},async fermer(){}};return l;}

const possible=()=>'serial' in navigator;
const iPhone=/iPhone|iPad|iPod/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
const android=/Android/.test(navigator.userAgent);
function accueil(){if(possible())etat('','Pas connecté','Le HC-05 doit déjà être associé dans les réglages Bluetooth.');
 else if(iPhone)etat('err','Pas possible sur iPhone ou iPad','Vous pouvez préparer votre écran et l’essayer sans carte.');
 else etat('err','Ce navigateur ne convient pas','Ouvrez cette page dans Chrome, à jour, sur un téléphone Android.');
 $('connecter').disabled=!possible();}
$('connecter').onclick=async()=>{if(occupe)return;occupe=true;$('connecter').disabled=false;try{if(lien)return await arreter();demarrer(await ouvrirHC05());}
 catch(e){if(e.name==='NotFoundError')etat('','Aucun module choisi','S’il n’était pas dans la liste, associez-le d’abord dans les réglages Bluetooth (code 1234).');
  else etat('err','Le module n’a pas répondu','Est-il allumé (sa DEL clignote) ? Est-il déjà connecté à un autre téléphone ? ('+(e.message||e.name)+')');}
 finally{occupe=false;}};
$('simuler').onclick=()=>{$('connecter').disabled=false;demarrer(carteSimulee());};
document.addEventListener('visibilitychange',()=>{if(document.hidden)relacher();else eveil();});

// ---------- plusieurs doigts : pendant qu'un doigt tient le joystick, Chrome ne fabrique pas de « clic » pour les autres ----------
{const appuis=new Map();
 addEventListener('pointerdown',e=>{if(e.pointerType==='touch'&&!e.isPrimary){const b=e.target.closest?.('button:not(.rond)');if(b)appuis.set(e.pointerId,b);}},true);
 addEventListener('pointercancel',e=>appuis.delete(e.pointerId),true);
 addEventListener('pointerup',e=>{const b=appuis.get(e.pointerId);appuis.delete(e.pointerId);if(b&&!b.disabled&&b.contains(document.elementFromPoint(e.clientX,e.clientY)))b.click();},true);}

// ---------- trois modes : pilotage (l'écran seul), édition (table et apparence), mise en route ----------
const onglets=[...document.querySelectorAll('nav button')],PANNEAUX={pilotage:['pEcran'],edition:['pFichier','pEcran','pTable','pApparence'],aide:['pAide']};
function mode(m){document.body.className=m;for(const b of onglets)b.setAttribute('aria-selected',b.dataset.m===m);for(const p of ['pFichier','pEcran','pTable','pApparence','pAide'])$(p).style.display=PANNEAUX[m].includes(p)?'':'none';for(const k in tuiles)tuiles[k].c.inert=m==='edition';scrollTo(0,0);toutRafraichir();}
for(const b of onglets)b.onclick=()=>{relacher();mode(b.dataset.m);};

// ---------- installation du programme (ordinateur, câble USB) ----------
if(android||iPhone||!possible()){$('installer').disabled=true;$('instMsg').textContent='À faire depuis un ordinateur, avec Chrome ou Edge.';}
// seules les cartes en USB sont proposées (Arduino, CH340, FTDI, CP210x) : pas les ports Bluetooth ou COM1 de l'ordinateur
const USB=[0x2341,0x2A03,0x1A86,0x0403,0x10C4].map(usbVendorId=>({usbVendorId}));
$('installer').onclick=async()=>{const m=$('instMsg'),p=$('instBar');let port;try{port=await navigator.serial.requestPort({filters:USB});}catch(e){m.textContent='Aucune carte choisie. Si la liste était vide, vérifiez le câble USB.';return;}
 $('installer').disabled=true;p.hidden=false;p.value=0;m.textContent='Envoi à la carte…';
 try{await VBTeleverser.flasher(port,VBTeleverser.lireHex(window.BT_HEX),'uno',f=>{p.value=f;m.textContent='Envoi à la carte… '+Math.round(f*100)+' %';});m.textContent='✓ Programme installé. Débranchez le câble USB et passez à l’étape 2.';}
 catch(e){m.textContent=/déjà utilisée/.test(e.message)?'Un autre logiciel tient la carte. Fermez l’IDE Arduino en entier et tous les onglets VAUBLOCKS, débranchez puis rebranchez le câble USB, et réessayez.':'Échec : '+e.message+' Le module est-il bien débranché de la prise UART ?';}$('installer').disabled=false;p.hidden=true;};

table();dessiner();accueil();mode('pilotage');
addEventListener('resize',toutRafraichir);
if('serviceWorker' in navigator&&location.protocol==='https:')navigator.serviceWorker.register('sw.js').catch(()=>{});
