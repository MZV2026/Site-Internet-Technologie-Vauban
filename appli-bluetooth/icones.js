// Icônes animées de l'appli Bluetooth. Chaque dessin suit l'état réel : classe « actif » (allumé, détecté) et --n de 0 à 1 (niveau de la mesure ou du réglage).
'use strict';
const ICONES={
 lampe:['Lampe','<g class="rayons"><path d="M24 2V6M8 8L11 11M40 8L37 11M3 22H7M45 22H41"/></g><path class="corps" d="M17 32C17 27 12 26 12 19A12 12 0 0 1 36 19C36 26 31 27 31 32Z"/><path d="M18 38H30M21 43H27"/>'],
 luminosite:['Luminosité','<g class="soleil"><path d="M24 3V9M24 39V45M3 24H9M39 24H45M9 9L13 13M35 35L39 39M39 9L35 13M9 39L13 35"/></g><circle class="corps" cx="24" cy="24" r="9"/>'],
 temperature:['Température','<rect class="niv" x="21" y="8" width="6" height="26"/><circle class="bulle" cx="24" cy="37" r="5.5"/><path d="M18 10A6 6 0 0 1 30 10V29.500A9.500 9.500 0 1 1 18 29.500ZM35 12H40M35 19H38M35 26H40"/>'],
 humidite:['Humidité','<clipPath id="@"><path d="M24 4C24 4 9 21 9 30A15 14 0 0 0 39 30C39 21 24 4 24 4Z"/></clipPath><g clip-path="url(#@)"><path class="onde" d="M-24 4Q-18 0 -12 4T0 4T12 4T24 4T36 4T48 4T60 4T72 4V60H-24Z"/></g><path d="M24 4C24 4 9 21 9 30A15 14 0 0 0 39 30C39 21 24 4 24 4Z"/>'],
 pompe:['Pompe','<circle cx="19" cy="21" r="14"/><g class="tourne" style="transform-origin:19px 21px"><path d="M19 21V11M19 21L28 26M19 21L10 26"/></g><path d="M19 7H41V15"/><path class="goutte" d="M41 21V25"/><path class="goutte g2" d="M41 21V25"/><path d="M10 41H28M14 34L12 41M24 34L26 41"/>'],
 moteur:['Moteur','<g class="tourne" style="transform-origin:24px 24px"><path d="M24 4V10M24 38V44M4 24H10M38 24H44M10 10L14 14M34 34L38 38M38 10L34 14M10 38L14 34" stroke-width="6"/><circle cx="24" cy="24" r="13"/><circle cx="24" cy="24" r="4"/></g>'],
 presence:['Présence','<circle class="corps" cx="18" cy="12" r="6"/><path class="corps" d="M8 43V31A10 10 0 0 1 28 31V43Z"/><path class="w1" d="M33 17A10 10 0 0 1 33 31"/><path class="w2" d="M38 12A17 17 0 0 1 38 36"/>'],
 distance:['Distance','<rect x="3" y="14" width="9" height="20" rx="2"/><path class="w1" d="M16 19A8 8 0 0 1 16 29"/><rect class="objet corps" x="21" y="10" width="7" height="28" rx="2"/>'],
 son:['Son','<path class="corps" d="M5 18H13L24 8V40L13 30H5Z"/><path class="w1" d="M31 18A9 9 0 0 1 31 30"/><path class="w2" d="M37 12A17 17 0 0 1 37 36"/>'],
 eclair:['Électricité','<path class="corps" d="M27 3L9 27H22L19 45L39 19H26Z"/>'],
 angle:['Angle','<path d="M5 36A19 19 0 0 1 43 36Z"/><g class="bras"><path d="M24 36V21" stroke-width="4"/></g><circle cx="24" cy="36" r="3"/>'],
 ligne:['Ligne','<path d="M4 42H44"/><path class="corps" d="M19 42V34H29V42Z"/><rect x="10" y="8" width="28" height="13" rx="3"/><path class="w1" d="M20 25V30M28 25V30"/>'],
 robot:['Robot','<rect x="14" y="7" width="20" height="34" rx="6"/><path d="M20 14H28" class="oeil"/><path class="roue rg" d="M8 12V36"/><path class="roue rd" d="M40 12V36"/>'],
 appui:['Bouton','<path d="M6 40H42M11 40V33H37V40"/><path class="touche corps" d="M16 33V24H32V33Z"/>']
};
let nIcone=0;
function icone(nom){const id='ic'+(++nIcone);return '<svg class="anim i-'+nom+'" viewBox="0 0 48 48" aria-hidden="true">'+ICONES[nom][1].replaceAll('@',id)+'</svg>';}

// ---------- styles de jauge : chacun dessine son fond, puis suit f (0 à 1) ----------
const JAUGES={
 arc:['Arc',c=>'<path d="M17 80A58 58 0 0 1 133 80" class="fond" stroke-width="15" stroke-linecap="round"/><path class="plein" d="M17 80A58 58 0 0 1 133 80" stroke="'+c+'" stroke-width="15" stroke-linecap="round" pathLength="100"/><text class="v" x="75" y="78" text-anchor="middle"></text><text class="u" x="75" y="100" text-anchor="middle"></text>',
  (s,f)=>{const p=s.querySelector('.plein');p.style.strokeDasharray=f*100+' 200';p.style.visibility=f?'visible':'hidden';}],
 cadran:['Cadran à aiguille',c=>{let t='';for(let i=0;i<=10;i++){const a=Math.PI*(1-i/10),r=i%5?52:47,q=v=>v.toFixed(1);t+='M'+q(75+59*Math.cos(a))+' '+q(76-59*Math.sin(a))+'L'+q(75+r*Math.cos(a))+' '+q(76-r*Math.sin(a));}
   return '<path d="M12 76A63 63 0 0 1 138 76" class="fond" stroke-width="4"/><path d="'+t+'" class="grad" stroke-width="2.5"/><g class="aiguille"><path d="M75 80L72 76L75 24L78 76Z" fill="'+c+'" stroke="'+c+'" stroke-width="2" stroke-linejoin="round"/></g><circle cx="75" cy="76" r="6" class="axe"/><text class="v" x="75" y="104" text-anchor="middle"></text>';},
  (s,f)=>{s.querySelector('.aiguille').style.transform='rotate('+(f*180-90)+'deg)';}],
 barre:['Barre',c=>'<text class="v" x="75" y="44" text-anchor="middle"></text><rect x="8" y="58" width="134" height="22" rx="6" class="creux"/><rect x="8" y="58" width="134" height="22" rx="6" fill="'+c+'" class="largeur"/><text class="u min" x="8" y="98"></text><text class="u max" x="142" y="98" text-anchor="end"></text>',
  (s,f)=>{s.querySelector('.largeur').style.transform='scaleX('+f+')';}],
 colonne:['Réservoir',c=>'<rect x="20" y="8" width="42" height="92" rx="8" class="creux"/><rect x="20" y="8" width="42" height="92" rx="8" fill="'+c+'" class="hauteur"/><path d="M66 9H72M66 31.500H70M66 54H72M66 76.500H70M66 99H72" class="grad" stroke-width="2.5"/><text class="v" x="110" y="60" text-anchor="middle"></text><text class="u" x="110" y="80" text-anchor="middle"></text>',
  (s,f)=>{s.querySelector('.hauteur').style.transform='scaleY('+f+')';}]
};
// fonds : nom, couleur, sombre
const FONDS={sable:['Sable','#f2ebe5'],blanc:['Blanc','#ffffff'],ciel:['Ciel','#cfe5f3'],menthe:['Menthe','#cfeadb'],soleil:['Soleil','#fbe7a1'],corail:['Corail','#f6cfc6'],lavande:['Lavande','#ddd6f0'],ardoise:['Ardoise','#2f3a40',1],nuit:['Nuit','#101c2c',1],foret:['Forêt','#17372d',1]};
