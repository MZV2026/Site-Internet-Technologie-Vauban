// VAUBLOCKS — mode Scène : scène 480 × 360, lutins, costumes, arrière-plans et interpréteur des blocs (inspiré de Scratch)
// Le programme de chaque lutin est un espace Blockly sérialisé (JSON) ; l'interpréteur lit ce JSON directement.
// Chaque script tourne dans un « fil » (générateur JavaScript) : les boucles et les attentes rendent la main à chaque image (30 images/s).
(function(){
'use strict';
const W=480,H=360,FPS=30;
const svgURL=s=>'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(s);
const now=()=>performance.now();
// couleurs reconnues par « touche la couleur » (les arrière-plans fournis utilisent exactement ces teintes)
const PALETTE=[['noir','#000000'],['blanc','#ffffff'],['rouge','#e53935'],['vert','#2e9e4f'],['bleu','#1e63d6'],['jaune','#f6c90e'],['orange','#f28c28'],['violet','#8e44ad'],['rose','#f06292'],['marron','#8d5a3b'],['gris','#9e9e9e'],['cyan','#20b9c7']];

// ---------- bibliothèque : dessins originaux VAUBLOCKS ----------
const S=(w,h,body)=>'<svg xmlns="http://www.w3.org/2000/svg" width="'+w+'" height="'+h+'" viewBox="0 0 '+w+' '+h+'">'+body+'</svg>';
const robot=up=>S(84,96,'<defs>'+RG('rb','#6fd6cc','#178a84')+RG('rc','#fffaf2','#e0d0bc')+'</defs><line x1="42" y1="5" x2="42" y2="16" stroke="#3b2a24" stroke-width="3"/><circle cx="42" cy="6" r="4.5" fill="#f28c28"/>'+
(up?'<path d="M22 62 L8 46 M62 62 L76 46" stroke="#8a7b72" stroke-width="5" stroke-linecap="round"/>':'<path d="M22 62 L10 80 M62 62 L74 80" stroke="#8a7b72" stroke-width="5" stroke-linecap="round"/>')+
'<rect x="28" y="82" width="9" height="12" rx="3" fill="#3b2a24"/><rect x="47" y="82" width="9" height="12" rx="3" fill="#3b2a24"/>'+
'<rect x="22" y="54" width="40" height="30" rx="9" fill="url(#rc)" stroke="#b9a48c" stroke-width="3"/><circle cx="42" cy="69" r="5" fill="#f6c90e"/>'+
'<rect x="14" y="14" width="56" height="42" rx="13" fill="url(#rb)" stroke="#167f79" stroke-width="3"/><ellipse cx="30" cy="22" rx="10" ry="3.5" fill="#fff" opacity=".35"/><circle cx="21" cy="44" r="3.5" fill="#f08a7a" opacity=".5"/><circle cx="63" cy="44" r="3.5" fill="#f08a7a" opacity=".5"/><circle cx="31" cy="33" r="7.5" fill="#fff"/><circle cx="53" cy="33" r="7.5" fill="#fff"/><circle cx="'+(up?32:33)+'" cy="'+(up?32:34)+'" r="3.6" fill="#3b2a24"/><circle cx="'+(up?54:55)+'" cy="'+(up?32:34)+'" r="3.6" fill="#3b2a24"/>'+
(up?'<ellipse cx="42" cy="47" rx="6" ry="4" fill="#fff"/>':'<path d="M33 45 Q42 51 51 45" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/>'));
// ---------- personnages humains : un même gabarit (proportions enfant, dégradés, reflets dans les yeux) ----------
const RG=(id,c1,c2,cx,cy)=>'<radialGradient id="'+id+'" cx="'+(cx||'40%')+'" cy="'+(cy||'35%')+'" r="70%"><stop offset="0" stop-color="'+c1+'"/><stop offset="1" stop-color="'+c2+'"/></radialGradient>';
const LG=(id,c1,c2)=>'<linearGradient id="'+id+'" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="'+c1+'"/><stop offset="1" stop-color="'+c2+'"/></linearGradient>';
function human(o,pose){let d='<defs>'+RG('sk',o.skin[0],o.skin[1])+LG('tp',o.top[0],o.top[1])+RG('hr',o.hair[0],o.hair[1],'45%','30%')+(o.defs||'')+'</defs>';
d+='<ellipse cx="45" cy="120" rx="22" ry="3.2" fill="#000" opacity=".12"/>';
const leg=(x1,y1,x2,y2)=>'<path d="M'+x1+' '+y1+' L'+x2+' '+y2+'" stroke="'+o.bottom+'" stroke-width="9" stroke-linecap="round"/>',shoe=(x,y)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="6.5" ry="3.8" fill="'+o.shoe+'"/>'+(o.coat?'<rect x="'+(x-2)+'" y="'+(y-3.2)+'" width="4" height="2.6" rx=".6" fill="#f2c230"/>':'');
d+=pose==='b'?leg(41,88,34,112)+leg(50,88,57,110)+shoe(32,115)+shoe(59,113):leg(40,88,40,113)+leg(50,88,50,113)+shoe(39,116)+shoe(51,116);
d+=o.hairBack||'';
const arm=(x1,y1,cx,cy,x2,y2)=>{let a='<path d="M'+x1+' '+y1+' Q'+cx+' '+cy+' '+x2+' '+y2+'" stroke="'+o.top[1]+'" stroke-width="'+(o.coat?9.5:8.5)+'" fill="none" stroke-linecap="round"/>';
if(o.coat){const mx=cx+(x2-cx)*0.62,my=cy+(y2-cy)*0.62;a+='<circle cx="'+mx+'" cy="'+my+'" r="6" fill="'+o.coat.cuff+'" stroke="#f2c230" stroke-width="1.3"/><circle cx="'+(mx+(x2-mx)*0.55)+'" cy="'+(my+(y2-my)*0.55)+'" r="3.6" fill="#fff"/>';}
return a+'<circle cx="'+x2+'" cy="'+y2+'" r="4.6" fill="url(#sk)"/>';};
d+=o.skirt?'<path d="M28 86 L22 108 Q45 113 68 108 L62 86 Z" fill="'+o.skirt[0]+'" stroke="'+o.skirt[1]+'" stroke-width="1.5"/>':'';
if(o.coat){const c=o.coat;d+='<path d="M27 61 Q45 54 63 61 L67 101 Q56 105 45 104 Q34 105 23 101 Z" fill="url(#tp)" stroke="'+o.top[2]+'" stroke-width="1.5"/><path d="M45 61 L45 104" stroke="'+o.top[2]+'" stroke-width="1.4"/>';
for(let y=67;y<=99;y+=5.3)d+='<circle cx="48.5" cy="'+y+'" r="1.5" fill="#f2c230" stroke="#b8860b" stroke-width=".4"/>';
d+='<path d="M27 88 L38 88 L37 92 L28 92 Z M52 88 L63 88 L62 92 L53 92 Z" fill="'+o.top[1]+'" stroke="#f2c230" stroke-width="1"/><path d="M59 62 L31 98" stroke="'+c.sash+'" stroke-width="5" stroke-linecap="round"/><path d="M59 62 L31 98" stroke="#f2c230" stroke-width="1" stroke-dasharray="2 2.5"/>';
d+='<path d="M38.5 57 Q45 61 51.5 57 L50 70 Q45 74 40 70 Z" fill="#fff" stroke="#d9d2c6" stroke-width=".9"/><path d="M41 63 Q45 65 49 63 M41.5 67 Q45 69 48.5 67" stroke="#d9d2c6" stroke-width=".8" fill="none"/>';}
else d+='<path d="M29 62 Q45 55 61 62 L64 92 Q45 97 26 92 Z" fill="url(#tp)" stroke="'+o.top[2]+'" stroke-width="1.5"/>';d+=(o.torso||'');
d+=(pose==='b'?arm(30,64,20,76,25,88):arm(30,64,20,76,22,88))+(pose==='c'?arm(60,64,72,56,72,40):pose==='b'?arm(60,64,70,76,63,88):arm(60,64,70,76,68,88))+(o.hands?o.hands(pose):'');
d+='<rect x="41" y="53" width="8" height="8" fill="'+o.skin[1]+'"/><circle cx="26.5" cy="40" r="4" fill="url(#sk)"/><circle cx="63.5" cy="40" r="4" fill="url(#sk)"/>'+(o.square?'<path d="M26.5 34 Q26.5 18 45 18 Q63.5 18 63.5 34 L63 46 Q61 54 52 57 Q45 59 38 57 Q29 54 27 46 Z" fill="url(#sk)"/>':'<circle cx="45" cy="38" r="19" fill="url(#sk)"/>');
const ey=pose==='c'?38.4:39.6,eye=x=>'<ellipse cx="'+x+'" cy="39" rx="'+(o.square?3.2:3.6)+'" ry="'+(o.square?3.6:4.2)+'" fill="#fff"/><circle cx="'+x+'" cy="'+ey+'" r="2.7" fill="'+(o.iris||'#6b4226')+'"/><circle cx="'+x+'" cy="'+ey+'" r="1.3" fill="#2a1a12"/><circle cx="'+(x+1)+'" cy="'+(ey-1)+'" r=".9" fill="#fff"/>';
d+=eye(38)+eye(52)+(o.brows==='thick'?'<path d="M33.5 32.2 L41.5 31.4 M48.5 31.4 L56.5 32.2" stroke="'+o.hair[1]+'" stroke-width="2.6" fill="none" stroke-linecap="round"/>':'<path d="M34 32.5 Q38 30.5 41.5 32.5 M48.5 32.5 Q52 30.5 56 32.5" stroke="'+o.hair[1]+'" stroke-width="1.6" fill="none" stroke-linecap="round"/>');
d+='<path d="M44 43 Q45 45.5 46.5 43.5" stroke="'+o.skin[2]+'" stroke-width="1.3" fill="none" stroke-linecap="round"/>'+(o.cheeks===false?'':'<circle cx="33" cy="46" r="3.4" fill="#f08a7a" opacity=".45"/><circle cx="57" cy="46" r="3.4" fill="#f08a7a" opacity=".45"/>')+(o.lashes?'<path d="M34 35.5 L33 34 M56 35.5 L57 34" stroke="#2a1a12" stroke-width="1.1" stroke-linecap="round"/>':'');
d+=pose==='c'?'<path d="M40 48.5 Q45 54 50 48.5 Z" fill="#a8463a"/>':'<path d="M40.5 48.5 Q45 52 49.5 48.5" stroke="#a8463a" stroke-width="1.8" fill="none" stroke-linecap="round"/>';
return S(90,124,d+(o.mustache?'<path d="M45 45.6 Q41 44 37.5 46.2 Q36 45.6 35.6 44.2 Q37 47.8 41 47.4 Q43.5 47.2 45 46.6 Q46.5 47.2 49 47.4 Q53 47.8 54.4 44.2 Q54 45.6 52.5 46.2 Q49 44 45 45.6 Z" fill="'+o.hair[1]+'"/><path d="M43.6 53.2 Q45 56.4 46.4 53.2 Z" fill="'+o.hair[1]+'"/><path d="M33 47 Q35 52 38.5 54.5" stroke="'+o.skin[2]+'" stroke-width=".9" fill="none" opacity=".6"/><path d="M57 47 Q55 52 51.5 54.5" stroke="'+o.skin[2]+'" stroke-width=".9" fill="none" opacity=".6"/>':'')+(o.hairFront||'')+(o.hat||''));}
// Vauby, petit ingénieur du XVIIe siècle (inspiré de l'époque et du métier de Vauban, sans portrait)
const vauby=pose=>human({skin:['#f6d3b6','#e3a882','#b77c5a'],hair:['#6e4a2c','#3a2414'],top:['#3f63b0','#223d7a','#16295a'],bottom:'#f4f1ea',shoe:'#1e140e',iris:'#4a3020',square:true,brows:'thick',cheeks:false,mustache:true,
coat:{cuff:'#b8323a',sash:'#b8323a'},defs:LG('hat','#4a3528','#1e140e'),
hairBack:'<g fill="url(#hr)"><circle cx="25" cy="38" r="7"/><circle cx="24" cy="47" r="7"/><circle cx="25" cy="56" r="6"/><circle cx="65" cy="38" r="7"/><circle cx="66" cy="47" r="7"/><circle cx="65" cy="56" r="6"/></g>',
hands:p=>p==='c'?'<path d="M72 36 L66 22 M72 36 L79 22" stroke="#8a7b72" stroke-width="2.2" stroke-linecap="round"/><circle cx="72" cy="35" r="2.2" fill="#f2c230"/>':'<rect x="9" y="83" width="26" height="9" rx="4.5" fill="#f2e6c9" stroke="#a07a4e" stroke-width="1.4" transform="rotate(-25 22 88)"/><circle cx="11" cy="92" r="3" fill="#e6d3a8" stroke="#a07a4e" stroke-width="1.2"/>',
hairFront:'<path d="M28 30 Q45 22 62 30 L62 32 Q45 28 28 32 Z" fill="url(#hr)"/>',
hat:'<path d="M28 20 Q45 3 62 20 Z" fill="#2a1d18"/><path d="M7 20 Q25 22 45 31 Q65 22 83 20 Q73 9 45 9 Q17 9 7 20 Z" fill="url(#hat)" stroke="#e8b923" stroke-width="2" stroke-linejoin="round"/><circle cx="45" cy="26" r="2.6" fill="#f4f1ea" stroke="#b8323a" stroke-width="1.2"/>'},pose);
const margot=pose=>human({skin:['#fde0ca','#f0b994','#c98d6c'],hair:['#5a3a26','#2e1c12'],top:['#b8495f','#82283e','#5e1a2b'],bottom:'#f4f1ea',shoe:'#1e140e',iris:'#3f6a8a',lashes:true,coat:{cuff:'#2f7d6d',sash:'#2f7d6d'},
hairBack:'<g fill="url(#hr)"><circle cx="45" cy="15" r="9"/><path d="M25 38 Q24 52 30 56 L33 40 Z M65 38 Q66 52 60 56 L57 40 Z"/></g><path d="M38 12 Q45 7 52 12" stroke="#2f7d6d" stroke-width="3" fill="none" stroke-linecap="round"/>',
hands:p=>p==='c'?'<path d="M72 36 L66 22 M72 36 L79 22" stroke="#8a7b72" stroke-width="2.2" stroke-linecap="round"/><circle cx="72" cy="35" r="2.2" fill="#f2c230"/>':'<rect x="9" y="83" width="26" height="9" rx="4.5" fill="#f2e6c9" stroke="#a07a4e" stroke-width="1.4" transform="rotate(-25 22 88)"/><circle cx="11" cy="92" r="3" fill="#e6d3a8" stroke="#a07a4e" stroke-width="1.2"/>',
hairFront:'<path d="M26 36 Q27 18 45 18 Q63 18 64 36 Q58 25 47 26 Q38 24 30 30 Q27 33 26 36 Z" fill="url(#hr)"/><circle cx="26.5" cy="44.5" r="1.6" fill="#f7f3ea" stroke="#d8cfc0" stroke-width=".6"/><circle cx="63.5" cy="44.5" r="1.6" fill="#f7f3ea" stroke="#d8cfc0" stroke-width=".6"/>'},pose);
const lea=pose=>human({skin:['#fde2cc','#f2bd9a','#cc916f'],hair:['#c4743a','#7a3d18'],top:['#f59a6e','#dd6a3e','#a84a29'],bottom:'#5079bd',shoe:'#f4f1ea',iris:'#3f7a4a',
hairBack:'<path d="M24 36 Q20 74 34 76 L56 76 Q70 74 66 36 Z" fill="url(#hr)"/>',torso:'<path d="M37 59 Q45 66 53 59" stroke="#fbe3d4" stroke-width="2" fill="none"/>',
hairFront:'<path d="M25 37 Q28 17 45 17 Q63 17 65 37 Q60 26 51 27 Q44 31 36 27 Q29 28 25 37 Z" fill="url(#hr)"/><rect x="55" y="22" width="9" height="4" rx="2" fill="#f6c90e" transform="rotate(20 59 24)"/>'},pose);
const tom=pose=>human({skin:['#e2b086','#bf8257','#8a5534'],hair:['#4a3426','#1f150f'],top:['#f8cd5e','#e3a72b','#a87a18'],bottom:'#4b6b4f',shoe:'#c0392b',iris:'#3b2a20',
torso:'<path d="M38 60 Q45 68 52 60" stroke="#c98d1e" stroke-width="2" fill="none"/><path d="M42 66 L41 76 M48 66 L49 76" stroke="#fff3cf" stroke-width="1.6" stroke-linecap="round"/><rect x="34" y="80" width="22" height="8" rx="3" fill="#e9b33c" stroke="#c98d1e" stroke-width="1"/>',
hairFront:'<g fill="url(#hr)"><circle cx="31" cy="27" r="7"/><circle cx="39" cy="21.5" r="7.5"/><circle cx="48" cy="20" r="7.5"/><circle cx="57" cy="24" r="7"/><circle cx="62" cy="31" r="5"/><circle cx="28" cy="32" r="5"/></g>'},pose);
const stella=pose=>human({skin:['#f9d6b8','#e6ae88','#b27b5b'],hair:['#3a302c','#151110'],top:['#ffffff','#d5dbe5','#9aa5b5'],bottom:'#d5dbe5',shoe:'#7e8aa0',iris:'#4a6fa5',
torso:'<rect x="36" y="70" width="18" height="11" rx="2" fill="#4a6fd0"/><circle cx="41" cy="75.5" r="2" fill="#f6c90e"/><circle cx="49" cy="75.5" r="2" fill="#e05050"/><path d="M27 88 L63 88" stroke="#f28c28" stroke-width="3"/>',
hairFront:'<path d="M27 36 Q28 19 45 19 Q62 19 63 36 Q57 27 45 28 Q33 27 27 36 Z" fill="url(#hr)"/>',
hat:'<ellipse cx="45" cy="60" rx="16" ry="4.5" fill="#c3cbd8"/><circle cx="45" cy="38" r="26" fill="#cfe9ff" fill-opacity=".22" stroke="#c3cbd8" stroke-width="4"/><path d="M27 27 Q33 17 43 15" stroke="#fff" stroke-width="3" opacity=".85" fill="none" stroke-linecap="round"/>'},pose);
const G=(x0,y0,w,h,body)=>S(w,h,'<g transform="translate('+(-x0)+' '+(-y0)+')">'+body+'</g>');
const drony=b=>G(56,72,128,124,'<defs>'+RG('gd','#6fd6cc','#13867f')+'</defs>'+(b?'<rect x="68" y="76" width="24" height="5" rx="2.5" fill="#3b2a24" transform="rotate(25 80 78)"/><rect x="148" y="76" width="24" height="5" rx="2.5" fill="#3b2a24" transform="rotate(-25 160 78)"/>':'<rect x="60" y="78" width="40" height="6" rx="3" fill="#3b2a24"/><rect x="140" y="78" width="40" height="6" rx="3" fill="#3b2a24"/>')+
'<line x1="80" y1="84" x2="80" y2="100" stroke="#3b2a24" stroke-width="4"/><line x1="160" y1="84" x2="160" y2="100" stroke="#3b2a24" stroke-width="4"/><rect x="66" y="96" width="108" height="54" rx="22" fill="url(#gd)" stroke="#11746e" stroke-width="3"/><ellipse cx="96" cy="103" rx="16" ry="4.5" fill="#fff" opacity=".35"/><rect x="86" y="108" width="68" height="28" rx="14" fill="#1f2a30"/><circle cx="106" cy="122" r="7" fill="#7ff5ea"/><circle cx="134" cy="122" r="7" fill="#7ff5ea"/><line x1="92" y1="150" x2="84" y2="170" stroke="#3b2a24" stroke-width="4" stroke-linecap="round"/><line x1="148" y1="150" x2="156" y2="170" stroke="#3b2a24" stroke-width="4" stroke-linecap="round"/><line x1="120" y1="150" x2="120" y2="177" stroke="#3b2a24" stroke-width="2"/><circle cx="120" cy="186" r="9" fill="'+(b?'#e53935':'#f28c28')+'"/>');
const rovi=b=>G(262,48,154,146,'<defs>'+RG('ry','#ffe58a','#eab20e')+RG('ro','#ffb36b','#e2741c')+'</defs><line x1="340" y1="70" x2="340" y2="96" stroke="#3b2a24" stroke-width="4"/><rect x="306" y="52" width="68" height="34" rx="10" fill="url(#ry)" stroke="#c9960a" stroke-width="3"/><circle cx="326" cy="69" r="9" fill="#fff"/><circle cx="354" cy="69" r="9" fill="#fff"/><circle cx="'+(b?331:328)+'" cy="70" r="4" fill="#3b2a24"/><circle cx="'+(b?359:356)+'" cy="70" r="4" fill="#3b2a24"/><rect x="280" y="96" width="120" height="58" rx="10" fill="url(#ro)" stroke="#c0601a" stroke-width="3"/><ellipse cx="316" cy="102" rx="22" ry="4" fill="#fff" opacity=".35"/><rect x="300" y="110" width="80" height="12" rx="4" fill="#fbd6b0"/><circle cx="310" cy="138" r="5" fill="'+(b?'#e53935':'#2e9e4f')+'"/><circle cx="326" cy="138" r="5" fill="'+(b?'#2e9e4f':'#e53935')+'"/><rect x="268" y="156" width="144" height="34" rx="17" fill="#3b2a24"/>'+[0,1,2,3,4].map(i=>'<circle cx="'+(288+i*26.5+(b?6:0))+'" cy="173" r="'+(i===4?7:10)+'" fill="#8a7b72"/>').join(''));
const gloup=b=>b?G(486,90,148,126,'<defs>'+RG('gp','#d3a3f2','#7b45b3')+'</defs><path d="M560 98 C610 120 630 150 630 172 C630 198 600 212 560 212 C520 212 490 198 490 172 C490 150 510 120 560 98 Z" fill="url(#gp)" stroke="#6e3fa3" stroke-width="3"/><circle cx="540" cy="160" r="13" fill="#fff"/><circle cx="580" cy="160" r="13" fill="#fff"/><circle cx="540" cy="160" r="5" fill="#3b2a24"/><circle cx="580" cy="160" r="5" fill="#3b2a24"/><ellipse cx="560" cy="188" rx="7" ry="8" fill="#fff"/>')
:G(496,48,128,168,'<defs>'+RG('gp','#d3a3f2','#7b45b3')+'</defs><path d="M560 52 C600 100 620 130 620 160 C620 196 594 212 560 212 C526 212 500 196 500 160 C500 130 520 100 560 52 Z" fill="url(#gp)" stroke="#6e3fa3" stroke-width="3"/><ellipse cx="538" cy="120" rx="8" ry="14" fill="#c9a8ec"/><circle cx="542" cy="152" r="12" fill="#fff"/><circle cx="580" cy="152" r="12" fill="#fff"/><circle cx="545" cy="155" r="6" fill="#3b2a24"/><circle cx="583" cy="155" r="6" fill="#3b2a24"/><path d="M548 180 Q561 192 574 180" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round"/>');
const roux=b=>G(276,326,140,160,'<defs>'+RG('rx','#ffb46e','#d8682a')+'</defs><path d="M310 440 C300 470 320 482 340 482 C360 482 380 470 370 440 Z" fill="url(#rx)" stroke="#b5561f" stroke-width="3"/>'+
(b?'<path d="M368 462 C396 452 404 426 394 410 C390 428 380 440 368 446 Z" fill="url(#rx)" stroke="#b5561f" stroke-width="3"/><path d="M394 410 C399 418 399 426 395 431 C391 424 391 416 394 410 Z" fill="#fff"/>':'<path d="M368 466 C400 470 412 446 404 430 C396 446 384 452 368 450 Z" fill="url(#rx)" stroke="#b5561f" stroke-width="3"/><path d="M404 430 C408 440 406 448 400 452 C398 444 400 436 404 430 Z" fill="#fff"/>')+
'<polygon points="296,330 312,376 280,370" fill="url(#rx)" stroke="#b5561f" stroke-width="3" stroke-linejoin="round"/><polygon points="384,330 400,370 368,376" fill="url(#rx)" stroke="#b5561f" stroke-width="3" stroke-linejoin="round"/><path d="M286 372 C286 352 310 344 340 344 C370 344 394 352 394 372 C394 406 366 434 340 440 C314 434 286 406 286 372 Z" fill="url(#rx)" stroke="#b5561f" stroke-width="3"/><path d="M312 404 C322 420 332 432 340 436 C348 432 358 420 368 404 C358 410 348 412 340 412 C332 412 322 410 312 404 Z" fill="#fff"/><rect x="306" y="366" width="68" height="20" rx="10" fill="#3b2a24"/><circle cx="322" cy="376" r="7" fill="#7ff5ea"/><circle cx="358" cy="376" r="7" fill="#7ff5ea"/><circle cx="340" cy="412" r="5" fill="#3b2a24"/>');
const pixel=b=>S(96,120,'<rect x="24" y="0" width="48" height="12" fill="#c4512b"/><rect x="12" y="12" width="72" height="12" fill="#c4512b"/><rect x="12" y="24" width="72" height="36" fill="#f7c9a0"/><rect x="24" y="36" width="12" height="12" fill="#3b2a24"/><rect x="60" y="36" width="12" height="12" fill="#3b2a24"/><rect x="12" y="60" width="72" height="36" fill="#2f7d6d"/><rect x="0" y="'+(b?48:60)+'" width="12" height="24" fill="#f7c9a0"/><rect x="84" y="60" width="12" height="24" fill="#f7c9a0"/><rect x="72" y="60" width="12" height="36" fill="#24615a"/><rect x="24" y="12" width="24" height="6" fill="#e07a4a"/><rect x="60" y="48" width="24" height="12" fill="#ecb68a"/><rect x="36" y="72" width="24" height="12" fill="#f6c90e"/>'+
(b?'<rect x="6" y="96" width="24" height="24" fill="#3b2a24"/><rect x="60" y="96" width="24" height="18" fill="#3b2a24"/>':'<rect x="12" y="96" width="24" height="24" fill="#3b2a24"/><rect x="60" y="96" width="24" height="24" fill="#3b2a24"/>'));
// robot éducatif à roues façon mBot (dessin original, sans logo) : vue de face, de profil (vers la droite), de dessus (vers la droite)
const mbotDefs='<defs>'+LG('mbc','#5aa2ec','#1f63b8')+LG('mbs','#f4f6f8','#a9b3bf')+RG('mbw','#4a4a4a','#141414')+'</defs>';
const mbot=v=>v==='face'?S(110,84,mbotDefs+'<ellipse cx="55" cy="80" rx="44" ry="3.5" fill="#000" opacity=".12"/>'+
'<rect x="4" y="40" width="16" height="38" rx="7" fill="url(#mbw)"/><rect x="90" y="40" width="16" height="38" rx="7" fill="url(#mbw)"/><rect x="8" y="50" width="8" height="18" rx="3" fill="#7d8792"/><rect x="94" y="50" width="8" height="18" rx="3" fill="#7d8792"/>'+
'<rect x="18" y="34" width="74" height="40" rx="7" fill="url(#mbc)" stroke="#174f94" stroke-width="2"/><rect x="26" y="40" width="58" height="22" rx="3" fill="#2a3f5c" stroke="#15253a" stroke-width="1.2"/>'+
'<circle cx="34" cy="51" r="3" fill="#ff5a4e"/><circle cx="76" cy="51" r="3" fill="#ff5a4e"/><rect x="44" y="45" width="22" height="12" rx="2" fill="#1d2b40"/><circle cx="50" cy="51" r="1.4" fill="#5cd6ff"/><circle cx="55" cy="51" r="1.4" fill="#f6c90e"/><circle cx="60" cy="51" r="1.4" fill="#7ee081"/>'+
[24,32,78,86].map(x=>'<circle cx="'+x+'" cy="68" r="1.6" fill="#174f94"/>').join('')+
'<rect x="30" y="8" width="50" height="22" rx="4" fill="#2f7fd8" stroke="#174f94" stroke-width="1.6"/><rect x="52" y="29" width="6" height="7" fill="#9aa5b1"/>'+
'<circle cx="41" cy="19" r="10" fill="url(#mbs)" stroke="#8892a0" stroke-width="1.2"/><circle cx="69" cy="19" r="10" fill="url(#mbs)" stroke="#8892a0" stroke-width="1.2"/><circle cx="41" cy="19" r="6.5" fill="#3a3f46"/><circle cx="69" cy="19" r="6.5" fill="#3a3f46"/><circle cx="39" cy="17" r="2" fill="#fff" opacity=".8"/><circle cx="67" cy="17" r="2" fill="#fff" opacity=".8"/>')
:v==='profil'?S(124,76,mbotDefs+'<ellipse cx="62" cy="72" rx="52" ry="3.5" fill="#000" opacity=".12"/>'+
'<rect x="14" y="30" width="86" height="22" rx="5" fill="url(#mbc)" stroke="#174f94" stroke-width="2"/><rect x="22" y="22" width="60" height="9" rx="2" fill="#2a3f5c"/><circle cx="34" cy="26" r="2" fill="#ff5a4e"/><circle cx="70" cy="26" r="2" fill="#ff5a4e"/>'+
'<rect x="98" y="24" width="8" height="26" rx="2" fill="#2f7fd8" stroke="#174f94" stroke-width="1.4"/><rect x="104" y="27" width="16" height="9" rx="3" fill="url(#mbs)" stroke="#8892a0"/><rect x="104" y="38" width="16" height="9" rx="3" fill="url(#mbs)" stroke="#8892a0"/>'+
'<circle cx="34" cy="52" r="18" fill="url(#mbw)"/><circle cx="34" cy="52" r="9" fill="#7d8792"/><circle cx="34" cy="52" r="3" fill="#2b2b2b"/>'+[0,60,120,180,240,300].map(a=>'<circle cx="'+(34+13.5*Math.cos(a*Math.PI/180)).toFixed(1)+'" cy="'+(52+13.5*Math.sin(a*Math.PI/180)).toFixed(1)+'" r="1.6" fill="#2b2b2b"/>').join('')+
'<rect x="84" y="52" width="6" height="8" fill="#9aa5b1"/><circle cx="87" cy="63" r="6" fill="url(#mbs)" stroke="#8892a0"/>')
:S(110,100,mbotDefs+'<rect x="8" y="2" width="38" height="16" rx="6" fill="url(#mbw)"/><rect x="8" y="82" width="38" height="16" rx="6" fill="url(#mbw)"/>'+
'<rect x="6" y="16" width="86" height="68" rx="9" fill="url(#mbc)" stroke="#174f94" stroke-width="2"/><rect x="16" y="26" width="58" height="48" rx="4" fill="#2a3f5c" stroke="#15253a" stroke-width="1.2"/>'+
'<circle cx="24" cy="34" r="3" fill="#ff5a4e"/><circle cx="24" cy="66" r="3" fill="#ff5a4e"/><rect x="34" y="38" width="26" height="24" rx="2" fill="#1d2b40"/><circle cx="42" cy="50" r="1.6" fill="#5cd6ff"/><circle cx="48" cy="50" r="1.6" fill="#f6c90e"/><circle cx="54" cy="50" r="1.6" fill="#7ee081"/>'+
'<rect x="88" y="26" width="8" height="48" rx="2" fill="#2f7fd8" stroke="#174f94" stroke-width="1.4"/><circle cx="101" cy="38" r="8" fill="url(#mbs)" stroke="#8892a0"/><circle cx="101" cy="62" r="8" fill="url(#mbs)" stroke="#8892a0"/><circle cx="101" cy="38" r="4.5" fill="#3a3f46"/><circle cx="101" cy="62" r="4.5" fill="#3a3f46"/>'+
[14,84].map(y=>[12,40].map(x=>'<circle cx="'+x+'" cy="'+y+'" r="0" />').join('')).join(''));
const LIB_SPRITES=[
{name:'Vauby',sounds:['pop','fanfare'],costumes:[['Vauby-plan',vauby('a')],['Vauby-marche',vauby('b')],['Vauby-compas',vauby('c')]]},
{name:'Margot',sounds:['pop','harpe'],costumes:[['Margot-plan',margot('a')],['Margot-marche',margot('b')],['Margot-compas',margot('c')]]},
{name:'Léa',costumes:[['Léa',lea('a')],['Léa-marche',lea('b')],['Léa-coucou',lea('c')]]},
{name:'Tom',costumes:[['Tom',tom('a')],['Tom-marche',tom('b')],['Tom-coucou',tom('c')]]},
{name:'Stella',costumes:[['Stella',stella('a')],['Stella-marche',stella('b')],['Stella-coucou',stella('c')]]},
{name:'mBot',sounds:['pop','moteur'],costumes:[['mBot-dessus',mbot('dessus')],['mBot-face',mbot('face')],['mBot-profil',mbot('profil')]]},
{name:'Robo',costumes:[['Robo-a',robot(false)],['Robo-b',robot(true)]]},
{name:'Drony',costumes:[['Drony-a',drony(false)],['Drony-b',drony(true)]]},
{name:'Rovi',costumes:[['Rovi-a',rovi(false)],['Rovi-b',rovi(true)]]},
{name:'Gloup',costumes:[['Gloup',gloup(false)],['Gloup-aplati',gloup(true)]]},
{name:'Roux',costumes:[['Roux-a',roux(false)],['Roux-b',roux(true)]]},
{name:'Pixel',costumes:[['Pixel',pixel(false)],['Pixel-marche',pixel(true)]]},
{name:'Balle',costumes:[['balle',S(44,44,'<circle cx="22" cy="22" r="19" fill="#f28c28" stroke="#b35d10" stroke-width="3"/><path d="M5 18 Q22 28 39 18 M8 31 Q22 38 36 31" stroke="#fff" stroke-width="2.5" fill="none"/>')]]},
{name:'Étoile',costumes:[['étoile',S(64,62,'<polygon points="32,3 40,23 61,24 45,38 50,59 32,47 14,59 19,38 3,24 24,23" fill="#f6c90e" stroke="#b8900a" stroke-width="3" stroke-linejoin="round"/>')]]},
{name:'Voiture',costumes:[['voiture',S(80,44,'<rect x="6" y="2" width="14" height="8" rx="3" fill="#222"/><rect x="56" y="2" width="14" height="8" rx="3" fill="#222"/><rect x="6" y="34" width="14" height="8" rx="3" fill="#222"/><rect x="56" y="34" width="14" height="8" rx="3" fill="#222"/><rect x="2" y="7" width="74" height="30" rx="10" fill="#e53935" stroke="#9e1f1c" stroke-width="3"/><rect x="44" y="11" width="16" height="22" rx="4" fill="#bfe6f5"/><rect x="14" y="12" width="20" height="20" rx="4" fill="#c62828"/><circle cx="74" cy="13" r="2.5" fill="#fff59d"/><circle cx="74" cy="31" r="2.5" fill="#fff59d"/>')]]},
{name:'Flèche',costumes:[['flèche',S(70,40,'<path d="M4 14 H42 V4 L66 20 L42 36 V26 H4 Z" fill="#1e63d6" stroke="#123f8c" stroke-width="3" stroke-linejoin="round"/>')]]},
{name:'Pomme',costumes:[['pomme',S(48,52,'<path d="M24 14 C10 6 2 18 4 30 C6 44 16 50 24 46 C32 50 42 44 44 30 C46 18 38 6 24 14 Z" fill="#e53935" stroke="#9e1f1c" stroke-width="3"/><path d="M24 14 C24 8 26 4 29 2" stroke="#6d4c2f" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M27 8 C33 2 40 4 41 8 C36 11 31 11 27 8 Z" fill="#43a047"/><ellipse cx="15" cy="24" rx="3" ry="6" fill="#ff8a80"/>')]]}];
const B=body=>S(W,H,body);
const gridBg=(()=>{let g='<rect width="480" height="360" fill="#ffffff"/>';for(let x=0;x<=480;x+=20)g+='<line x1="'+x+'" y1="0" x2="'+x+'" y2="360" stroke="'+((x-240)%100===0?'#c9d6e3':'#eaf0f6')+'" stroke-width="1"/>';
for(let y=0;y<=360;y+=20)g+='<line x1="0" y1="'+y+'" x2="480" y2="'+y+'" stroke="'+((y-180)%100===0?'#c9d6e3':'#eaf0f6')+'" stroke-width="1"/>';
g+='<line x1="0" y1="180" x2="480" y2="180" stroke="#7b8a99" stroke-width="1.5"/><line x1="240" y1="0" x2="240" y2="360" stroke="#7b8a99" stroke-width="1.5"/>';
[-200,-100,100,200].forEach(v=>{g+='<text x="'+(240+v)+'" y="193" font-family="Arial" font-size="10" fill="#5d6b78" text-anchor="middle">'+v+'</text>';});
[-100,100].forEach(v=>{g+='<text x="246" y="'+(184-v)+'" font-family="Arial" font-size="10" fill="#5d6b78">'+v+'</text>';});
return B(g+'<text x="470" y="174" font-family="Arial" font-size="12" font-weight="bold" fill="#5d6b78" text-anchor="end">x</text><text x="248" y="14" font-family="Arial" font-size="12" font-weight="bold" fill="#5d6b78">y</text>');})();
const spaceBg=(()=>{let g='<rect width="480" height="360" fill="#14123a"/>',s=7;for(let i=0;i<70;i++){s=(s*1103515245+12345)%2147483648;const x=s%480;s=(s*1103515245+12345)%2147483648;const y=s%360;g+='<circle cx="'+x+'" cy="'+y+'" r="'+(i%5?1:1.8)+'" fill="#fff" opacity="'+(i%3?0.7:1)+'"/>';}
return B(g+'<circle cx="400" cy="70" r="34" fill="#c9b6e8"/><circle cx="388" cy="60" r="7" fill="#b39ddb"/><circle cx="412" cy="84" r="5" fill="#b39ddb"/>');})();

const citadelBg=(()=>{const star=(n,R,r,rot)=>{let p=[];for(let i=0;i<2*n;i++){const a=rot+i*Math.PI/n,d=i%2?r:R;p.push((240+d*Math.sin(a)).toFixed(1)+','+(180-d*Math.cos(a)).toFixed(1));}return p.join(' ');};
let g='<rect width="480" height="360" fill="#9ccc65"/><polygon points="'+star(5,176,118,0)+'" fill="#6ec6e8" stroke="#3f9fc4" stroke-width="3" stroke-linejoin="round"/><polygon points="'+star(5,150,98,0)+'" fill="#d9c39a" stroke="#8d6e4a" stroke-width="5" stroke-linejoin="round"/><polygon points="'+star(5,128,84,0)+'" fill="#c9a97a"/><polygon points="'+star(5,78,78*Math.cos(Math.PI/5),Math.PI/5)+'" fill="#e6efc9" stroke="#8d6e4a" stroke-width="2"/>';
[[-30,-20],[18,-26],[-22,22],[24,18]].forEach(([x,y])=>{g+='<rect x="'+(232+x)+'" y="'+(172+y)+'" width="22" height="14" fill="#b5523b" stroke="#7a3424" stroke-width="1.5"/>';});
return B(g+'<rect x="232" y="196" width="16" height="10" fill="#8d5a3b"/><line x1="240" y1="150" x2="240" y2="132" stroke="#3b2a24" stroke-width="2"/><path d="M240 132 L254 137 L240 142 Z" fill="#1e63d6"/>');})();
const LIB_BACKDROPS=[
['Blanc',B('<rect width="480" height="360" fill="#ffffff"/>')],
['Quadrillage',gridBg],
['Prairie',B('<defs><linearGradient id="c" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8fd3f4"/><stop offset="1" stop-color="#d9f1fb"/></linearGradient></defs><rect width="480" height="360" fill="url(#c)"/><circle cx="410" cy="60" r="30" fill="#ffe082"/><ellipse cx="110" cy="70" rx="44" ry="16" fill="#fff"/><ellipse cx="140" cy="60" rx="30" ry="14" fill="#fff"/><path d="M0 250 Q120 215 240 245 T480 235 V360 H0 Z" fill="#8bc34a"/><path d="M0 290 Q140 265 280 290 T480 285 V360 H0 Z" fill="#689f38"/>')],
['Espace',spaceBg],
['Citadelle',citadelBg],
['Labyrinthe',B('<rect width="480" height="360" fill="#f6efe2"/><rect x="352" y="282" width="96" height="46" fill="#2e9e4f"/><text x="400" y="310" font-family="Arial" font-size="14" font-weight="bold" fill="#fff" text-anchor="middle">ARRIVÉE</text><text x="66" y="52" font-family="Arial" font-size="12" font-weight="bold" fill="#8a7b72" text-anchor="middle">DÉPART</text>'+
'<g fill="#000000"><rect x="20" y="20" width="440" height="12"/><rect x="20" y="328" width="440" height="12"/><rect x="20" y="20" width="12" height="320"/><rect x="448" y="20" width="12" height="320"/><rect x="100" y="20" width="12" height="230"/><rect x="180" y="110" width="12" height="230"/><rect x="260" y="20" width="12" height="230"/><rect x="340" y="110" width="12" height="230"/></g>')]];


// ---------- sons : synthèse « réaliste » calculée dans le navigateur (créations originales, aucun fichier, aucun droit) ----------
// Modèles : corde pincée (Karplus-Strong) pour la guitare et la harpe, partiels légèrement inharmoniques pour le piano,
// souffle filtré pour la flûte, bruit filtré pour les percussions, réverbération de Schroeder pour donner de l'espace.
const SR=44100,midiHz=m=>440*Math.pow(2,(m-69)/12);
const mk=d=>new Float32Array(Math.ceil(SR*d)),rnd=()=>Math.random()*2-1;
function lp(x,fc){const a=1-Math.exp(-2*Math.PI*fc/SR);let y=0;for(let i=0;i<x.length;i++){y+=a*(x[i]-y);x[i]=y;}return x;}
function hp(x,fc){const a=Math.exp(-2*Math.PI*fc/SR);let px=0,py=0;for(let i=0;i<x.length;i++){const y=a*(py+x[i]-px);px=x[i];py=y;x[i]=y;}return x;}
function bp(x,f,q){const w=2*Math.PI*f/SR,al=Math.sin(w)/(2*q),a0=1+al,a1=-2*Math.cos(w),a2=1-al;let x1=0,x2=0,y1=0,y2=0;for(let i=0;i<x.length;i++){const y=(al*x[i]-al*x2-a1*y1-a2*y2)/a0;x2=x1;x1=x[i];y2=y1;y1=y;x[i]=y;}return x;}
function mix(dst,src,at,g){const o=Math.floor((at||0)*SR),k=g===undefined?1:g;for(let i=0;i<src.length&&o+i<dst.length;i++)dst[o+i]+=src[i]*k;return dst;}
function noiseBurst(d,tau,att){const x=mk(d),A=(att||0.001)*SR;for(let i=0;i<x.length;i++){const t=i/SR;x[i]=rnd()*Math.exp(-t/tau)*Math.min(1,i/A);}return x;}
function sweep(d,f0,f1,tau,type){const x=mk(d);let ph=0;for(let i=0;i<x.length;i++){const t=i/SR,f=f0*Math.pow(f1/f0,Math.min(1,t/d));ph+=2*Math.PI*f/SR;const s=type==='tri'?2/Math.PI*Math.asin(Math.sin(ph)):Math.sin(ph);x[i]=s*Math.exp(-t/tau)*Math.min(1,i/(0.002*SR));}return x;}
function reverb(x,wet,size){wet=wet===undefined?0.22:wet;size=size||1;const tail=Math.floor(SR*0.9*size),out=new Float32Array(x.length+tail),cl=[1557,1617,1491,1422,1277,1356].map(l=>Math.floor(l*size)),w=new Float32Array(out.length);
cl.forEach(L=>{const buf=new Float32Array(L);let idx=0,f=0;for(let i=0;i<out.length;i++){const y=buf[idx];f=y*0.6+f*0.4;buf[idx]=(i<x.length?x[i]:0)+f*0.8;idx=(idx+1)%L;w[i]+=y/cl.length;}});
[225,556,441].forEach(L=>{const buf=new Float32Array(L);let idx=0;for(let i=0;i<out.length;i++){const b=buf[idx],y=-w[i]+b;buf[idx]=w[i]+b*0.5;idx=(idx+1)%L;w[i]=y;}});
for(let i=0;i<out.length;i++)out[i]=(i<x.length?x[i]:0)*(1-wet*0.5)+w[i]*wet;return out;}
function pluck(f,d,decay,bright){const x=mk(d),N=Math.max(2,Math.round(SR/f)),b=new Float32Array(N);for(let i=0;i<N;i++)b[i]=rnd();lp(b,bright||6000);let idx=0;
for(let i=0;i<x.length;i++){const nx=(idx+1)%N,v=(b[idx]+b[nx])*0.5*decay;x[i]=b[idx];b[idx]=v;idx=nx;}return x;}
// instruments : une note (midi) de durée d secondes
const INSTR={
piano(m,d){const f=midiHz(m),x=mk(d+1.2),n=x.length,B=0.0004,nd=Math.floor(d*SR),rel=Math.exp(-1/(0.12*SR)),att=Math.floor(0.002*SR);
for(let k=1;k<=10;k++){const fk=k*f*Math.sqrt(1+B*k*k);if(fk>SR/2.2)break;const amp=Math.pow(k,-1.3)*(k===1?1:0.8)*0.5,tau=Math.max(0.15,(2.6-k*0.18)*Math.sqrt(261/f)),e1m=Math.exp(-1/(tau*0.25*SR)),e2m=Math.exp(-1/(tau*SR));
for(const det of[-0.6,0.6]){const w=2*Math.PI*(fk+det*k*0.15)/SR,c=Math.cos(w),sn=Math.sin(w);let ph=Math.random()*6,re=Math.cos(ph),im=Math.sin(ph),e1=0.6,e2=0.4,r=1;
for(let i=0;i<n;i++){const t=re*c-im*sn;im=re*sn+im*c;re=t;if(i>nd)r*=rel;x[i]+=amp*im*(e1+e2)*r*(i<att?i/att:1);e1*=e1m;e2*=e2m;}}}
mix(x,lp(noiseBurst(0.03,0.006),3000),0,0.25);return lp(x,6000);},
guitare(m,d){const x=pluck(midiHz(m),d+1.5,0.996,4500);const t0=Math.floor((d+0.3)*SR);for(let i=t0;i<x.length;i++)x[i]*=Math.exp(-(i-t0)/(0.15*SR));return lp(x,5000);},
harpe(m,d){return lp(pluck(midiHz(m),Math.max(d,1)+1.8,0.9985,7000),7000);},
violon(m,d){const f=midiHz(m),x=mk(d+0.35);let ph=0;for(let i=0;i<x.length;i++){const t=i/SR,vib=1+0.006*Math.sin(2*Math.PI*5.6*t)*Math.min(1,t/0.35);ph+=f*vib/SR;const saw=2*(ph-Math.floor(ph+0.5));
const env=Math.min(1,t/0.12)*(t>d?Math.exp(-(t-d)/0.12):1);x[i]=saw*env*(1+0.05*rnd());}const a=bp(Float32Array.from(x),900,1.2),b=bp(Float32Array.from(x),2600,1.5);for(let i=0;i<x.length;i++)x[i]=a[i]+0.6*b[i]+0.15*x[i];return lp(x,4500);},
flute(m,d){const f=midiHz(m),x=mk(d+0.3),br=bp(mk(d+0.3).map(rnd),f*2,2);let ph=0;for(let i=0;i<x.length;i++){const t=i/SR,vib=1+0.004*Math.sin(2*Math.PI*5*t)*Math.min(1,t/0.4);ph+=2*Math.PI*f*vib/SR;
const env=Math.min(1,t/0.07)*(t>d?Math.exp(-(t-d)/0.08):1);x[i]=(Math.sin(ph)+0.12*Math.sin(2*ph)+0.05*Math.sin(3*ph)+0.35*br[i])*env;}return lp(x,5000);},
trompette(m,d){const f=midiHz(m),x=mk(d+0.25);let ph=0,y=0;for(let i=0;i<x.length;i++){const t=i/SR,env=Math.min(1,t/0.04)*(t>d?Math.exp(-(t-d)/0.07):1)*(1-0.15*Math.exp(-t/0.1)),vib=1+0.003*Math.sin(2*Math.PI*5.2*t)*Math.min(1,t/0.3);ph+=f*vib/SR;
const saw=2*(ph-Math.floor(ph+0.5)),fc=f*(1.5+7*env),a=1-Math.exp(-2*Math.PI*fc/SR);y+=a*(saw-y);x[i]=y*env;}return lp(bp(x,1200,0.7).map((v,i)=>v*1.5+x[i]*0.4),5000);},
xylophone(m,d){const f=midiHz(m),x=mk(0.9);for(let i=0;i<x.length;i++){const t=i/SR;x[i]=(Math.sin(2*Math.PI*f*t)*Math.exp(-t/0.28)+0.35*Math.sin(2*Math.PI*f*3.93*t)*Math.exp(-t/0.06)+0.12*Math.sin(2*Math.PI*f*9.5*t)*Math.exp(-t/0.02))*Math.min(1,i/(0.001*SR));}return mix(x,bp(noiseBurst(0.02,0.004),4000,1),0,0.3);},
orgue(m,d){const f=midiHz(m),x=mk(d+0.15),bars=[[0.5,0.4],[1,1],[2,0.6],[3,0.35],[4,0.3],[6,0.15],[8,0.12]];for(let i=0;i<x.length;i++){const t=i/SR,env=Math.min(1,t/0.03)*(t>d?Math.exp(-(t-d)/0.05):1);let v=0;bars.forEach(([k,a])=>{if(f*k<SR/2.2)v+=a*Math.sin(2*Math.PI*f*k*t);});x[i]=v*env*(1+0.003*Math.sin(2*Math.PI*6.5*t));}return x;}};
const DRUMS={
grosse(){const x=sweep(0.5,160,45,0.18);return mix(x,lp(noiseBurst(0.01,0.002),2500),0,0.4);},
claire(){const x=hp(bp(noiseBurst(0.3,0.07),2500,0.6),300);mix(x,sweep(0.15,200,170,0.05),0,0.5);return x;},
charley(){return hp(noiseBurst(0.12,0.025),7000);},
cymbale(){const x=hp(noiseBurst(1.8,0.5,0.002),4500);for(let k of[3150,4560,5980])mix(x,sweep(1.5,k,k,0.35),0,0.03);return x;},
clap(){const x=mk(0.3);[0,0.011,0.022].forEach((t,i)=>mix(x,bp(noiseBurst(i===2?0.25:0.02,i===2?0.06:0.006),1300,1.5),t,1));return x;}};
function notesOn(inst,notes,step,dur,gain){const x=mk(notes.length*step+2);notes.forEach((m,i)=>{if(m){(Array.isArray(m)?m:[m]).forEach(n=>mix(x,INSTR[inst](n,dur||step*0.95),i*step,gain||1));}});return x;}
const LIB_SOUNDS=[
// effets
['pop','Pop','Effets',()=>{const x=sweep(0.12,900,180,0.03);return mix(x,lp(noiseBurst(0.02,0.004),2000),0,0.2);}],
['goutte','Goutte','Effets',()=>reverb(sweep(0.12,500,1700,0.035),0.3,0.7)],
['bulle','Bulle','Effets',()=>{const x=mk(0.6);for(let k=0;k<4;k++)mix(x,sweep(0.08,300+Math.random()*300,900+Math.random()*700,0.025),k*0.11+Math.random()*0.03,0.8-k*0.12);return reverb(x,0.2,0.6);}],
['bip','Bip','Effets',()=>{const x=mk(0.25);for(let i=0;i<x.length;i++){const t=i/SR;x[i]=Math.sin(2*Math.PI*1000*t)*Math.min(1,t/0.005)*(t<0.15?1:Math.exp(-(t-0.15)/0.015));}return x;}],
['clic','Clic','Effets',()=>bp(noiseBurst(0.04,0.004),3500,1.2)],
['toc','Toc toc','Effets',()=>{const k=()=>{const x=bp(noiseBurst(0.12,0.02),800,2.5);return mix(x,sweep(0.12,190,170,0.03),0,0.7);};const x=mk(0.7);mix(x,k(),0);mix(x,k(),0.22,0.9);return reverb(x,0.18,0.6);}],
['pas','Pas','Effets',()=>{const x=mk(1.8);for(let s=0;s<4;s++){mix(x,lp(noiseBurst(0.12,0.03),300),s*0.42,1.2);mix(x,bp(noiseBurst(0.15,0.04),2200,0.8),s*0.42+0.01,0.35);}return x;}],
['applaudissements','Applaudissements','Effets',()=>{const d=2.6,x=mk(d);for(let c=0;c<170;c++){const t=Math.random()*(d-0.3),g=Math.sin(Math.PI*Math.min(1,t/(d-0.3)))*(0.5+Math.random()*0.5);mix(x,bp(noiseBurst(0.04,0.008),900+Math.random()*1600,1.2),t,g);}return reverb(x,0.3,0.9);}],
['tictac','Tic-tac','Effets',()=>{const x=mk(2.1);for(let k=0;k<4;k++)mix(x,bp(noiseBurst(0.03,0.004),k%2?2400:3200,4),k*0.5,1);return reverb(x,0.12,0.4);}],
['klaxon','Klaxon','Effets',()=>{const x=mk(0.7);[[415,1],[523,0.8]].forEach(([f,g])=>{let ph=0;for(let i=0;i<x.length;i++){const t=i/SR;ph+=f/SR;x[i]+=g*(2*(ph-Math.floor(ph+0.5)))*Math.min(1,t/0.02)*(t>0.55?Math.exp(-(t-0.55)/0.03):1);}});return bp(lp(x,2500),900,0.6);}],
['piece','Pièce','Effets',()=>{const x=mk(1);for(const[f,t0,g]of[[1976,0,0.7],[2637,0.07,1]])for(let i=Math.floor(t0*SR);i<x.length;i++){const t=i/SR-t0;x[i]+=g*(Math.sin(2*Math.PI*f*t)+0.3*Math.sin(2*Math.PI*f*2.76*t)*Math.exp(-t/0.05))*Math.exp(-t/0.25);}return reverb(x,0.2,0.6);}],
['saut','Saut (ressort)','Effets',()=>{const x=mk(0.6);let ph=0;for(let i=0;i<x.length;i++){const t=i/SR,f=180+260*Math.min(1,t/0.12)+40*Math.sin(2*Math.PI*14*t)*Math.exp(-t/0.2);ph+=2*Math.PI*f/SR;x[i]=Math.sin(ph)*Math.exp(-t/0.18)*Math.min(1,t/0.004);}return lp(x,3000);}],
['woosh','Woosh','Effets',()=>{const d=0.7,x=mk(d).map(rnd),y=new Float32Array(x.length);let s1=0,s2=0;for(let i=0;i<x.length;i++){const t=i/SR,f=300+1800*Math.sin(Math.PI*t/d),w=2*Math.sin(Math.PI*f/SR);const hi=x[i]-s1-0.7*s2;const band=w*hi+s2;s1+=w*band;s2=band;y[i]=band*Math.sin(Math.PI*t/d);}return y;}],
['laser','Laser','Effets',()=>reverb(sweep(0.35,1600,140,0.12,'tri'),0.2,0.5)],
['explosion','Explosion','Effets',()=>{const x=lp(lp(noiseBurst(2,0.45,0.005),900),600);mix(x,sweep(1.2,70,30,0.4),0,0.8);mix(x,bp(noiseBurst(0.25,0.06),1800,0.7),0,0.4);return reverb(x,0.35,1.3);}],
['moteur','Moteur','Effets',()=>{const d=1.8,x=mk(d);let ph=0;for(let i=0;i<x.length;i++){const t=i/SR,f=48+6*Math.sin(2*Math.PI*7*t)+10*Math.min(1,t/0.8);ph+=f/SR;const env=Math.min(1,t/0.2)*(t>d-0.25?Math.exp(-(t-d+0.25)/0.08):1);x[i]=((ph%1)<0.3?1:-0.4)*env+0.25*rnd()*env;}return lp(lp(x,500),700);}],
['alarme','Alarme','Effets',()=>{const d=1.6,x=mk(d);let ph=0;for(let i=0;i<x.length;i++){const t=i/SR,f=Math.floor(t/0.2)%2?650:860;ph+=2*Math.PI*f/SR;x[i]=(2/Math.PI*Math.asin(Math.sin(ph)))*0.8*Math.min(1,t/0.01)*(t>d-0.05?(d-t)/0.05:1);}return reverb(lp(x,3000),0.15,0.6);}],
['ding','Ding','Effets',()=>{const x=mk(1.6);for(let i=0;i<x.length;i++){const t=i/SR;x[i]=(Math.sin(2*Math.PI*1318*t)+0.4*Math.sin(2*Math.PI*1318*2.4*t)*Math.exp(-t/0.15))*Math.exp(-t/0.6)*Math.min(1,t/0.002);}return reverb(x,0.25,0.8);}],
['cloche','Cloche d’église','Effets',()=>{const x=mk(3.5),f=220;[[0.5,0.6,3],[1,1,2.6],[1.19,0.5,1.8],[1.5,0.4,1.5],[2,0.45,1.2],[2.51,0.25,0.8],[3,0.2,0.6],[4.2,0.1,0.4]].forEach(([k,a,tau])=>{for(let i=0;i<x.length;i++){const t=i/SR;x[i]+=a*Math.sin(2*Math.PI*f*k*t+k)*Math.exp(-t/tau)*Math.min(1,t/0.002);}});mix(x,bp(noiseBurst(0.05,0.01),2000,1),0,0.3);return reverb(x,0.35,1.4);}],
// instruments (une note : do)
['piano','Piano','Instruments',()=>reverb(INSTR.piano(60,0.9),0.2,0.8)],['guitare','Guitare','Instruments',()=>reverb(INSTR.guitare(52,1),0.15,0.7)],['harpe','Harpe','Instruments',()=>reverb(INSTR.harpe(67,1.2),0.25,0.9)],
['violon','Violon','Instruments',()=>reverb(INSTR.violon(69,1.2),0.25,0.9)],['flute','Flûte','Instruments',()=>reverb(INSTR.flute(72,1),0.25,0.9)],['trompette','Trompette','Instruments',()=>reverb(INSTR.trompette(67,0.9),0.2,0.8)],
['xylophone','Xylophone','Instruments',()=>reverb(INSTR.xylophone(72,0.5),0.15,0.6)],['orgue','Orgue','Instruments',()=>reverb(INSTR.orgue(60,1.2),0.35,1.3)],
['tambour','Grosse caisse','Instruments',()=>reverb(DRUMS.grosse(),0.1,0.5)],['claire','Caisse claire','Instruments',()=>reverb(DRUMS.claire(),0.15,0.6)],['charley','Charleston','Instruments',()=>DRUMS.charley()],
['cymbale','Cymbale','Instruments',()=>reverb(DRUMS.cymbale(),0.15,0.8)],['clap','Clap','Instruments',()=>reverb(DRUMS.clap(),0.2,0.6)],
// musiques
['victoire','Victoire','Musiques',()=>{const x=notesOn('piano',[60,64,67,[60,64,67,72]],0.13,0.12);mix(x,INSTR.piano(72,1.1),0.39,0.6);mix(x,INSTR.piano(48,1.1),0.39,0.5);return reverb(x,0.25,0.9);}],
['defaite','Défaite','Musiques',()=>{const x=notesOn('trompette',[67,66,65],0.36,0.32);mix(x,INSTR.trompette(64,1.1),1.08);return reverb(x,0.25,0.9);}],
['fanfare','Fanfare','Musiques',()=>{const x=notesOn('trompette',[67,67,67],0.17,0.13);mix(x,INSTR.trompette(72,0.9),0.51);mix(x,INSTR.trompette(64,0.9),0.51,0.6);mix(x,DRUMS.cymbale(),0.51,0.3);return reverb(x,0.3,1);}],
['roulement','Roulement de tambour','Musiques',()=>{const x=mk(2.6);for(let k=0;k<44;k++)mix(x,DRUMS.claire(),k*0.04,0.25+0.75*k/44);mix(x,DRUMS.cymbale(),1.8,0.8);mix(x,DRUMS.grosse(),1.8,0.8);return reverb(x,0.2,0.8);}],
['melodie','Mélodie joyeuse','Musiques',()=>{const x=notesOn('piano',[72,76,79,76,77,81,79,76,74,77,76,72,74,71,72,0],0.25,0.23,0.7);[48,53,55,48].forEach((m,i)=>mix(x,INSTR.guitare(m,0.9),i,0.8));for(let k=0;k<16;k++)mix(x,DRUMS.charley(),k*0.25,0.12);return reverb(x,0.2,0.8);}],
['berceuse','Berceuse (harpe)','Musiques',()=>{const x=notesOn('harpe',[60,64,67,72,67,64,62,65,69,74,69,65,60,64,67,72],0.3,0.6,0.7);return reverb(x,0.35,1.2);}]];
let grove=null;  // lecture / commande des modules Grove, fournie par index.html
let actx=null;const bufCache={},playing=new Set();
function ac(){if(!actx){const C=window.AudioContext||window.webkitAudioContext;if(!C)return null;actx=new C();}if(actx.state==='suspended')actx.resume();return actx;}
function toBuffer(x){const c=ac();if(!c)return null;let pk=0;for(let i=0;i<x.length;i++)pk=Math.max(pk,Math.abs(x[i]));const k=pk>0?0.7/pk:1,b=c.createBuffer(1,x.length,SR),d=b.getChannelData(0);for(let i=0;i<x.length;i++)d[i]=x[i]*k;return b;}
function bufferOf(snd){const key=snd.id?'s:'+snd.id:snd.src;if(bufCache[key])return bufCache[key];let pr;
if(snd.id){const L=LIB_SOUNDS.find(x=>x[0]===snd.id);pr=L?new Promise(ok=>setTimeout(()=>{try{ok(toBuffer(L[3]()));}catch(e){ok(null);}},0)):Promise.resolve(null);}
else{const c=ac();if(!c)return Promise.resolve(null);pr=fetch(snd.src).then(r=>r.arrayBuffer()).then(b=>new Promise((ok,ko)=>c.decodeAudioData(b,ok,ko)));}
bufCache[key]=pr.catch(()=>null);return bufCache[key];}
function startBuffer(sp,buf,vol){const c=ac();return new Promise(done=>{if(!c||!buf){done();return;}const src=c.createBufferSource(),g=c.createGain();src.buffer=buf;g.gain.value=(vol===undefined?1:vol)*(sp?sp.volume:100)/100;src.connect(g);g.connect(c.destination);
const item={src,done};playing.add(item);src.onended=()=>{playing.delete(item);done();};src.start();});}
function playSound(sp,snd){if(!snd||!ac())return Promise.resolve();return bufferOf(snd).then(buf=>startBuffer(sp,buf));}
// bloc « jouer la note » : notes calculées une fois puis gardées en mémoire
const OLD_INST={triangle:'piano',sine:'flute',square:'orgue',sawtooth:'violon'},noteCache={};
function playNote(sp,midi,secs,inst){if(!ac())return;inst=OLD_INST[inst]||inst||'piano';if(!INSTR[inst])inst='piano';const d=Math.max(0.05,Math.min(4,Math.round(secs*20)/20)),key=inst+':'+midi+':'+d;
if(!noteCache[key])noteCache[key]=toBuffer(reverb(INSTR[inst](midi,d),0.18,0.7));startBuffer(sp,noteCache[key],0.6);}
function stopSounds(){playing.forEach(it=>{try{it.src.stop();}catch(e){}it.done();});playing.clear();}
const libSound=id=>{const L=LIB_SOUNDS.find(x=>x[0]===id);return L?{name:L[1],id:L[0]}:null;};

// ---------- état du projet ----------
let ws=null,ui={},project=null,cur=null,threads=[],values={},keys=new Set(),mouse={x:0,y:0,down:false},timer0=now(),dirty=false,active=false,raf=0,lastStep=0,lastProps=0,statusFn=()=>{};
let uid=0;const newId=p=>p+Date.now().toString(36)+(++uid);
// les personnages de la bibliothèque sont dessinés grands : à la taille 100, ils sont affichés à 70 % du dessin (les objets ne changent pas)
const ECH_PERSO=0.7,PERSOS=new Set(['Vauby','Margot','Léa','Tom','Stella','mBot','Robo','Drony','Rovi','Gloup','Roux','Pixel']);
function libCostume(lib,name,svg){const c=mkCostume(name,svgURL(svg));if(PERSOS.has(lib.name))c.res=1/ECH_PERSO;return c;}
function mkCostume(name,src,w,h){return {name,src,w:w||0,h:h||0};}
function defaultProject(){return {sprites:[newSprite(LIB_SPRITES[0])],backdrops:[mkCostume('Blanc',svgURL(LIB_BACKDROPS[0][1]),W,H)],backdrop:0,vars:[],messages:['message1']};}
function uniqueName(base,list){let n=base,k=2;while(list.some(x=>x.name===n))n=base+k++;return n;}
function newSprite(lib,name){return {id:newId('s'),name:name||lib.name,x:0,y:0,dir:90,size:100,visible:true,rot:'all',costume:0,costumes:lib.costumes.map(([n,s])=>libCostume(lib,n,s)),sounds:(lib.sounds||['pop']).map(libSound),volume:100,blocks:null};}
const spr=id=>project.sprites.find(s=>s.id===id);
const curSprite=()=>spr(cur)||project.sprites[0];
function costumeOf(sp){return sp.costumes[sp.costume]||sp.costumes[0];}
// chargement des images (costumes et arrière-plans)
function loadImg(c){if(c.img)return;c.img=new Image();c.img.onload=()=>{c.ok=true;if(!c.w){c.w=(c.img.naturalWidth||100)/(c.res||1);c.h=(c.img.naturalHeight||100)/(c.res||1);}project&&project.sprites.forEach(s=>{s._mk=null;});render();};c.img.src=c.src;}
function loadAll(){project.sprites.forEach(s=>s.costumes.forEach(loadImg));project.backdrops.forEach(loadImg);}

// ---------- géométrie, dessin et collisions ----------
function geom(sp){const c=costumeOf(sp),k=sp.size/100,w=(c.w||40)*k,h=(c.h||40)*k;let rot=0,flip=false;if(sp.rot==='all')rot=(sp.dir-90)*Math.PI/180;else if(sp.rot==='lr')flip=sp.dir<0;
const rx=(c.hasCenter?c.rx:(c.w||40)/2)*k,ry=(c.hasCenter?c.ry:(c.h||40)/2)*k;let ox=w/2-rx,oy=h/2-ry;if(flip)ox=-ox;const dx=ox*Math.cos(rot)-oy*Math.sin(rot),dy=ox*Math.sin(rot)+oy*Math.cos(rot),cx=sp.x+dx,cy=sp.y-dy;
const cs=Math.abs(Math.cos(rot)),sn=Math.abs(Math.sin(rot)),bw=w*cs+h*sn,bh=w*sn+h*cs;return {c,w,h,rx,ry,rot,flip,bw,bh,left:cx-bw/2,right:cx+bw/2,top:cy+bh/2,bottom:cy-bh/2};}
function drawSprite(ctx,sp){const g=geom(sp);if(!g.c.ok)return;ctx.save();ctx.translate(W/2+sp.x,H/2-sp.y);if(g.rot)ctx.rotate(g.rot);if(g.flip)ctx.scale(-1,1);ctx.drawImage(g.c.img,-g.rx,-g.ry,g.w,g.h);ctx.restore();}
function canvas(w,h){const c=document.createElement('canvas');c.width=Math.max(1,w);c.height=Math.max(1,h);return c;}
function mask(sp){const g=geom(sp),key=[sp.x,sp.y,sp.dir,sp.size,sp.costume,sp.rot,g.c.ok,g.c.w].join();if(sp._mk===key)return sp._m;
const L=Math.floor(W/2+g.left)-1,T=Math.floor(H/2-g.top)-1,w=Math.ceil(g.bw)+3,h=Math.ceil(g.bh)+3,cv=canvas(w,h),cx=cv.getContext('2d',{willReadFrequently:true});cx.translate(-L,-T);drawSprite(cx,sp);
sp._m={L,T,w,h,d:cx.getImageData(0,0,w,h).data};sp._mk=key;return sp._m;}
function opaqueAt(sp,sx,sy){if(!sp.visible)return false;const m=mask(sp),px=Math.floor(W/2+sx)-m.L,py=Math.floor(H/2-sy)-m.T;return px>=0&&py>=0&&px<m.w&&py<m.h&&m.d[(py*m.w+px)*4+3]>40;}
function touchingSprite(a,b){if(!a.visible||!b.visible||a===b)return false;const A=mask(a),Bm=mask(b),x0=Math.max(A.L,Bm.L),x1=Math.min(A.L+A.w,Bm.L+Bm.w),y0=Math.max(A.T,Bm.T),y1=Math.min(A.T+A.h,Bm.T+Bm.h);
for(let y=y0;y<y1;y++)for(let x=x0;x<x1;x++)if(A.d[((y-A.T)*A.w+x-A.L)*4+3]>40&&Bm.d[((y-Bm.T)*Bm.w+x-Bm.L)*4+3]>40)return true;return false;}
function touchingColor(sp,hex){if(!sp.visible)return false;const m=mask(sp),cv=canvas(m.w,m.h),cx=cv.getContext('2d',{willReadFrequently:true});cx.translate(-m.L,-m.T);drawBackdrop(cx);project.sprites.forEach(o=>{if(o!==sp&&o.visible)drawSprite(cx,o);});
const d=cx.getImageData(0,0,m.w,m.h).data,r=parseInt(hex.slice(1,3),16),g=parseInt(hex.slice(3,5),16),b=parseInt(hex.slice(5,7),16);
for(let i=0;i<m.d.length;i+=4)if(m.d[i+3]>40&&d[i+3]>0&&Math.abs(d[i]-r)+Math.abs(d[i+1]-g)+Math.abs(d[i+2]-b)<90)return true;return false;}
function touchingEdge(sp){const g=geom(sp);return g.left<-W/2||g.right>W/2||g.top>H/2||g.bottom<-H/2;}
// un lutin ne peut pas sortir entièrement de la scène (il en reste toujours un morceau visible)
function moveTo(sp,x,y){const g=geom(sp),mx=W/2+g.bw/2-12+Math.abs(sp.x-(g.left+g.right)/2),my=H/2+g.bh/2-12+Math.abs(sp.y-(g.top+g.bottom)/2);sp.x=Math.max(-mx,Math.min(mx,x));sp.y=Math.max(-my,Math.min(my,y));}
function normDir(d){d=((d%360)+360)%360;return d>180?d-360:d;}
function drawBackdrop(ctx){ctx.fillStyle='#fff';ctx.fillRect(0,0,W,H);const b=project.backdrops[project.backdrop];if(b&&b.ok)ctx.drawImage(b.img,0,0,W,H);}
function roundRect(ctx,x,y,w,h,r){ctx.beginPath();ctx.moveTo(x+r,y);ctx.arcTo(x+w,y,x+w,y+h,r);ctx.arcTo(x+w,y+h,x,y+h,r);ctx.arcTo(x,y+h,x,y,r);ctx.arcTo(x,y,x+w,y,r);ctx.closePath();}
function fmt(v){if(typeof v==='number'){if(!isFinite(v))return String(v);return String(Math.round(v*100)/100).replace('.',',');}return String(v);}
function bubble(ctx,sp){const g=geom(sp);ctx.font="600 13px 'Fira Sans',Arial,sans-serif";const words=String(sp.say).split(/\s+/),lines=[];let l='';
words.forEach(w=>{const t=l?l+' '+w:w;if(ctx.measureText(t).width>150&&l){lines.push(l);l=w;}else l=t;});if(l)lines.push(l);
const tw=Math.max(30,...lines.map(x=>ctx.measureText(x).width)),bw=tw+20,bh=lines.length*17+12;let bx=W/2+g.right-8,by=H/2-g.top-bh-14;if(bx+bw>W-2)bx=Math.max(2,W/2+g.left-bw+8);bx=Math.max(2,bx);by=Math.max(2,by);
ctx.fillStyle='#fff';ctx.strokeStyle='#b9aca1';ctx.lineWidth=1.5;roundRect(ctx,bx,by,bw,bh,10);ctx.fill();ctx.stroke();ctx.fillStyle='#3b2a24';lines.forEach((x,i)=>ctx.fillText(x,bx+10,by+20+i*17));}
function render(){if(!ui.ctx||!project)return;const ctx=ui.ctx;ctx.setTransform(ui.scale,0,0,ui.scale,0,0);drawBackdrop(ctx);project.sprites.forEach(sp=>{if(sp.visible)drawSprite(ctx,sp);});
project.sprites.forEach(sp=>{if(sp.visible&&sp.say!==undefined&&sp.say!=='')bubble(ctx,sp);});
// moniteurs des variables (en haut à gauche, comme dans Scratch)
let y=6;ctx.font="600 12px 'Fira Sans',Arial,sans-serif";project.vars.forEach(v=>{const val=fmt(values[v.id]===undefined?0:values[v.id]),nw=ctx.measureText(v.name).width,vw=Math.max(24,ctx.measureText(val).width+12);
ctx.fillStyle='rgba(246,241,235,.95)';ctx.strokeStyle='#d9cfc5';roundRect(ctx,6,y,nw+vw+20,22,6);ctx.fill();ctx.stroke();ctx.fillStyle='#3b2a24';ctx.fillText(v.name,12,y+15);ctx.fillStyle='#b4537a';roundRect(ctx,nw+18,y+3,vw,16,5);ctx.fill();ctx.fillStyle='#fff';ctx.textAlign='center';ctx.fillText(val,nw+18+vw/2,y+15);ctx.textAlign='left';y+=26;});}

// ---------- interpréteur ----------
const STOP={};
const toNum=v=>{if(typeof v==='boolean')return v?1:0;const n=Number(String(v).replace(',','.'));return isFinite(n)?n:0;};
const toBool=v=>v===true||(typeof v==='number'&&v!==0)||(typeof v==='string'&&v!==''&&v!=='0'&&v.toLowerCase()!=='false');
function cmp(a,b){const na=Number(String(a).replace(',','.')),nb=Number(String(b).replace(',','.'));if(String(a).trim()!==''&&String(b).trim()!==''&&isFinite(na)&&isFinite(nb))return na-nb;const sa=String(a).toLowerCase(),sb=String(b).toLowerCase();return sa<sb?-1:sa>sb?1:0;}
function varId(f){return f&&(f.id||f);}
function getVar(f){const v=values[varId(f)];return v===undefined?0:v;}
function target(sp,t){if(t==='_mouse_')return {x:mouse.x,y:mouse.y};if(t==='_random_')return {x:Math.round(Math.random()*W-W/2),y:Math.round(Math.random()*H-H/2)};const o=spr(t);return o?{x:o.x,y:o.y}:null;}
function val(sp,inp){if(!inp)return 0;const b=inp.block||inp.shadow;return b?ev(sp,b):0;}
function ev(sp,b){const F=b.fields||{},I=b.inputs||{},v=k=>val(sp,I[k]),n=k=>toNum(v(k));
switch(b.type){
case 'math_number':return toNum(F.NUM);case 'text':return F.TEXT===undefined?'':F.TEXT;
case 'variables_get':return getVar(F.VAR);
case 'sc_xpos':return sp.x;case 'sc_ypos':return sp.y;case 'sc_dir':return sp.dir;
case 'sc_costume_num':return sp.costume+1;case 'sc_size':return sp.size;case 'sc_backdrop_num':return project.backdrop+1;
case 'sc_touching':{const t=F.TARGET;if(t==='_edge_')return touchingEdge(sp);if(t==='_mouse_')return opaqueAt(sp,mouse.x,mouse.y);const o=spr(t);return !!o&&touchingSprite(sp,o);}
case 'sc_touching_color':return touchingColor(sp,F.COLOR||'#000000');
case 'sc_key_pressed':return F.KEY==='any'?keys.size>0:keys.has(F.KEY);
case 'sc_mouse_down':return mouse.down;case 'sc_mouse_x':return Math.round(mouse.x);case 'sc_mouse_y':return Math.round(mouse.y);
case 'sc_distance':{const t=target(sp,F.TARGET);return t?Math.hypot(t.x-sp.x,t.y-sp.y):10000;}
case 'sc_timer':return Math.round((now()-timer0)/100)/10;
case 'sc_add':return n('A')+n('B');case 'sc_sub':return n('A')-n('B');case 'sc_mul':return n('A')*n('B');case 'sc_div':return n('A')/n('B');
case 'sc_mod':{const a=n('A'),m=n('B');return m?((a%m)+m)%m:NaN;}case 'sc_round':return Math.round(n('NUM'));
case 'sc_random':{const a=v('FROM'),c=v('TO'),lo=Math.min(toNum(a),toNum(c)),hi=Math.max(toNum(a),toNum(c));return Number.isInteger(lo)&&Number.isInteger(hi)&&!/[.,]/.test(String(a)+String(c))?lo+Math.floor(Math.random()*(hi-lo+1)):lo+Math.random()*(hi-lo);}
case 'sc_gt':return cmp(v('A'),v('B'))>0;case 'sc_lt':return cmp(v('A'),v('B'))<0;case 'sc_eq':return cmp(v('A'),v('B'))===0;
case 'vb_between':{const a=v('A'),m=v('B'),c=v('C'),ok=(x,o,y)=>{const d=cmp(x,y);return o==='LTE'?d<=0:o==='GT'?d>0:o==='GTE'?d>=0:d<0;};return ok(a===''?0:a,F.OP1,m===''?0:m)&&ok(m===''?0:m,F.OP2,c===''?0:c);}
case 'sc_and':return toBool(v('A'))&&toBool(v('B'));case 'sc_or':return toBool(v('A'))||toBool(v('B'));case 'sc_not':return !toBool(v('A'));
case 'sc_join':return String(v('A'))+String(v('B'));
case 'sc_volume':return sp.volume;
}
// blocs Grove (mode Scène « avec la carte ») : valeurs lues sur la carte ou sur le pupitre virtuel
if(grove&&b.type.startsWith('vb_'))return grove.read(b);
return 0;}
function* runStack(sp,b){while(b){yield* exec(sp,b);b=b.next&&b.next.block;}}
function* waitSecs(s){const end=now()+s*1000;do{yield;}while(now()<end);}
function* exec(sp,b){const F=b.fields||{},I=b.inputs||{},v=k=>val(sp,I[k]),n=k=>toNum(v(k)),sub=k=>I[k]&&I[k].block;
switch(b.type){
case 'sc_move':{const d=n('STEPS'),a=sp.dir*Math.PI/180;moveTo(sp,sp.x+d*Math.sin(a),sp.y+d*Math.cos(a));break;}
case 'sc_turn_right':sp.dir=normDir(sp.dir+n('DEG'));break;case 'sc_turn_left':sp.dir=normDir(sp.dir-n('DEG'));break;
case 'sc_goto_xy':moveTo(sp,n('X'),n('Y'));break;
case 'sc_goto':{const t=target(sp,F.TARGET);if(t)moveTo(sp,t.x,t.y);break;}
case 'sc_glide':{const t=n('SECS')*1000,x0=sp.x,y0=sp.y,x1=n('X'),y1=n('Y'),t0=now();for(;;){const k=t>0?Math.min(1,(now()-t0)/t):1;moveTo(sp,x0+(x1-x0)*k,y0+(y1-y0)*k);if(k>=1)break;yield;}break;}
case 'sc_point_dir':sp.dir=normDir(n('DIR'));break;
case 'sc_point_towards':{const t=target(sp,F.TARGET);if(t&&(t.x!==sp.x||t.y!==sp.y))sp.dir=normDir(Math.atan2(t.x-sp.x,t.y-sp.y)*180/Math.PI);break;}
case 'sc_change_x':moveTo(sp,sp.x+n('DX'),sp.y);break;case 'sc_set_x':moveTo(sp,n('X'),sp.y);break;
case 'sc_change_y':moveTo(sp,sp.x,sp.y+n('DY'));break;case 'sc_set_y':moveTo(sp,sp.x,n('Y'));break;
case 'sc_bounce':{const g=geom(sp);let x=sp.x,y=sp.y;
if(g.left<-W/2){sp.dir=normDir(-sp.dir);x+=-W/2-g.left;}else if(g.right>W/2){sp.dir=normDir(-sp.dir);x-=g.right-W/2;}
if(g.top>H/2){sp.dir=normDir(180-sp.dir);y-=g.top-H/2;}else if(g.bottom<-H/2){sp.dir=normDir(180-sp.dir);y+=-H/2-g.bottom;}moveTo(sp,x,y);break;}
case 'sc_rotstyle':sp.rot=F.STYLE||'all';break;
case 'sc_say_for':sp.say=fmt(v('MSG'));yield* waitSecs(n('SECS'));sp.say='';break;
case 'sc_say':sp.say=fmt(v('MSG'));break;
case 'sc_costume':{const i=sp.costumes.findIndex(c=>c.name===F.COSTUME);if(i>=0)sp.costume=i;break;}
case 'sc_next_costume':sp.costume=(sp.costume+1)%sp.costumes.length;break;
case 'sc_backdrop':{const i=project.backdrops.findIndex(c=>c.name===F.BACKDROP);if(i>=0)project.backdrop=i;break;}
case 'sc_next_backdrop':project.backdrop=(project.backdrop+1)%project.backdrops.length;break;
case 'sc_change_size':sp.size=Math.max(5,Math.min(500,sp.size+n('DS')));break;case 'sc_set_size':sp.size=Math.max(5,Math.min(500,n('SIZE')));break;
case 'sc_show':sp.visible=true;break;case 'sc_hide':sp.visible=false;break;
case 'sc_front':project.sprites.splice(project.sprites.indexOf(sp),1);project.sprites.push(sp);break;
case 'sc_broadcast':broadcast(F.MSG);break;
case 'sc_wait':yield* waitSecs(n('SECS'));break;
case 'sc_repeat':{const c=Math.round(n('TIMES'));for(let i=0;i<c;i++){yield* runStack(sp,sub('DO'));yield;}break;}
case 'sc_forever':for(;;){yield* runStack(sp,sub('DO'));yield;}
case 'sc_if':if(toBool(v('COND')))yield* runStack(sp,sub('DO'));break;
case 'sc_ifelse':if(toBool(v('COND')))yield* runStack(sp,sub('DO'));else yield* runStack(sp,sub('ELSE'));break;
case 'sc_wait_until':while(!toBool(v('COND')))yield;break;
case 'sc_repeat_until':while(!toBool(v('COND'))){yield* runStack(sp,sub('DO'));yield;}break;
case 'sc_stop':if(F.WHAT==='all')stopAll();throw STOP;
case 'sc_reset_timer':timer0=now();break;
case 'sc_play':{const snd=(sp.sounds||[]).find(x=>x.name===F.SOUND);if(snd)playSound(sp,snd);break;}
case 'sc_play_wait':{const snd=(sp.sounds||[]).find(x=>x.name===F.SOUND);if(snd){let fin=false;playSound(sp,snd).then(()=>{fin=true;});while(!fin)yield;}break;}
case 'sc_stop_sounds':stopSounds();break;
case 'sc_note':{const d=Math.max(0,n('SECS'));playNote(sp,toNum(F.NOTE),d,F.INST);yield* waitSecs(d);break;}
case 'sc_set_volume':sp.volume=Math.max(0,Math.min(100,n('VOL')));break;case 'sc_change_volume':sp.volume=Math.max(0,Math.min(100,sp.volume+n('VOL')));break;
case 'variables_set':values[varId(F.VAR)]=v('VALUE');break;
case 'math_change':values[varId(F.VAR)]=toNum(getVar(F.VAR))+n('DELTA');break;
default:if(grove&&b.type.startsWith('vb_'))grove.exec(b);
}}
const HATS=['sc_flag','sc_key','sc_click','sc_receive'];
function scriptsOf(sp){const st=sp===curSprite()&&ws&&active?liveBlocks():sp.blocks;return (st&&st.blocks&&st.blocks.blocks)||[];}
let liveCache=null;
function liveBlocks(){if(dirty||!liveCache){try{liveCache=Blockly.serialization.workspaces.save(ws);}catch(e){liveCache=null;}dirty=false;}return liveCache;}
function startThread(sp,key,first,restart,root){const old=threads.find(t=>t.key===key&&!t.done);if(old){if(!restart)return;old.done=true;}threads.push({key,sp,root,gen:runStack(sp,first)});}
function startHats(match,restart){project.sprites.forEach(sp=>scriptsOf(sp).forEach(b=>{if(HATS.includes(b.type)&&match(b,sp))startThread(sp,sp.id+':'+b.id,b.next&&b.next.block,restart,b.id);}));ensureLoop();}
function broadcast(m){startHats(b=>b.type==='sc_receive'&&b.fields&&b.fields.MSG===m,true);}
function stopAll(){stopSounds();if(grove)grove.reset();threads.forEach(t=>{t.done=true;});threads=[];project.sprites.forEach(s=>{s.say='';});render();updateRunning();}
function greenFlag(){ac();stopAll();if(ui.cv)ui.cv.focus();timer0=now();startHats(b=>b.type==='sc_flag',true);updateRunning();}
function step(){const list=threads.slice();for(const th of list){if(th.done)continue;try{if(th.gen.next().done)th.done=true;}catch(e){th.done=true;if(e!==STOP){console.error(e);statusFn('⚠ Erreur dans un script : '+e.message);}}}
threads=threads.filter(t=>!t.done);}
function frame(t){raf=0;if(!active)return;if(t-lastStep>=1000/FPS-2){lastStep=t;step();render();updateRunning();if(t-lastProps>150){lastProps=t;syncProps();}}raf=requestAnimationFrame(frame);}
function ensureLoop(){if(active&&!raf)raf=requestAnimationFrame(frame);}
function updateRunning(){if(ui.flag)ui.flag.classList.toggle('sc-running',threads.length>0);showRunning();}
// les scripts en cours du lutin affiché sont entourés de jaune, comme dans Scratch
let glowing=new Set();
function showRunning(){if(!ws||!ws.getBlockById)return;const els=new Set();if(active){const sp=curSprite();threads.forEach(t=>{if(t.done||t.sp!==sp||!t.root)return;const b=ws.getBlockById(t.root),el=b&&b.getSvgRoot&&b.getSvgRoot();if(el)els.add(el);});}
glowing.forEach(el=>{if(!els.has(el))el.classList.remove('sc-script-on');});els.forEach(el=>{if(!el.classList.contains('sc-script-on'))el.classList.add('sc-script-on');});glowing=els;}

// ---------- blocs ----------
const KEYS=[['espace',' '],['flèche haut','ArrowUp'],['flèche bas','ArrowDown'],['flèche droite','ArrowRight'],['flèche gauche','ArrowLeft'],['n’importe laquelle','any']].concat('abcdefghijklmnopqrstuvwxyz0123456789'.split('').map(c=>[c,c]));
const swatch=hex=>({src:svgURL(S(26,18,'<rect x="1" y="1" width="24" height="16" rx="4" fill="'+hex+'" stroke="#8a7b72" stroke-width="1.2"/>')),width:26,height:18,alt:hex});
const COLORS=PALETTE.map(([n,h])=>[swatch(h),h]);
function defineBlocks(){
const num=(name)=>({type:'input_value',name}),bool=name=>({type:'input_value',name,check:'Boolean'}),stmt=name=>({type:'input_statement',name});
const st=(type,message0,args0,style,tip,extra)=>Object.assign({type,message0,args0:args0||[],previousStatement:null,nextStatement:null,style,tooltip:tip||'',inputsInline:true},extra||{});
const rep=(type,message0,args0,style,out,tip)=>({type,message0,args0:args0||[],output:out||null,style,tooltip:tip||'',inputsInline:true});
Blockly.defineBlocksWithJsonArray([
{type:'sc_flag',message0:'quand 🚩 est cliqué',nextStatement:null,style:'events_blocks',hat:'cap',tooltip:'Le script démarre quand on clique sur le drapeau vert.'},
{type:'sc_key',message0:'quand la touche %1 est pressée',args0:[{type:'field_dropdown',name:'KEY',options:KEYS}],nextStatement:null,style:'events_blocks',hat:'cap'},
{type:'sc_click',message0:'quand ce lutin est cliqué',nextStatement:null,style:'events_blocks',hat:'cap'},
st('sc_move','avancer de %1 pas',[num('STEPS')],'motion_blocks','Avance dans la direction du lutin.'),
st('sc_turn_right','tourner ↻ de %1 degrés',[num('DEG')],'motion_blocks'),st('sc_turn_left','tourner ↺ de %1 degrés',[num('DEG')],'motion_blocks'),
st('sc_goto_xy','aller à x : %1 y : %2',[num('X'),num('Y')],'motion_blocks','Le centre de la scène est x = 0, y = 0. x va de -240 à 240, y de -180 à 180.'),
st('sc_glide','glisser en %1 secondes à x : %2 y : %3',[num('SECS'),num('X'),num('Y')],'motion_blocks'),
st('sc_point_dir','s’orienter à %1 degrés',[num('DIR')],'motion_blocks','90 = vers la droite, -90 = vers la gauche, 0 = vers le haut, 180 = vers le bas.'),
st('sc_change_x','ajouter %1 à x',[num('DX')],'motion_blocks'),st('sc_set_x','mettre x à %1',[num('X')],'motion_blocks'),
st('sc_change_y','ajouter %1 à y',[num('DY')],'motion_blocks'),st('sc_set_y','mettre y à %1',[num('Y')],'motion_blocks'),
st('sc_bounce','rebondir si le bord est atteint',[],'motion_blocks'),
st('sc_rotstyle','fixer le sens de rotation %1',[{type:'field_dropdown',name:'STYLE',options:[['à 360°','all'],['gauche-droite','lr'],['ne pas tourner','none']]}],'motion_blocks'),
rep('sc_xpos','abscisse x',[],'motion_blocks','Number'),rep('sc_ypos','ordonnée y',[],'motion_blocks','Number'),rep('sc_dir','direction',[],'motion_blocks','Number'),
st('sc_say_for','dire %1 pendant %2 secondes',[num('MSG'),num('SECS')],'looks_blocks'),st('sc_say','dire %1',[num('MSG')],'looks_blocks','Pour effacer la bulle : dire un texte vide.'),
st('sc_next_costume','costume suivant',[],'looks_blocks'),st('sc_next_backdrop','arrière-plan suivant',[],'looks_blocks'),
st('sc_change_size','ajouter %1 à la taille',[num('DS')],'looks_blocks'),st('sc_set_size','mettre la taille à %1 %',[num('SIZE')],'looks_blocks'),
st('sc_show','montrer',[],'looks_blocks'),st('sc_hide','cacher',[],'looks_blocks'),st('sc_front','aller au premier plan',[],'looks_blocks'),
rep('sc_costume_num','numéro du costume',[],'looks_blocks','Number'),rep('sc_backdrop_num','numéro de l’arrière-plan',[],'looks_blocks','Number'),rep('sc_size','taille',[],'looks_blocks','Number'),
st('sc_wait','attendre %1 secondes',[num('SECS')],'loop_blocks'),
st('sc_repeat','répéter %1 fois %2 %3',[num('TIMES'),{type:'input_dummy'},stmt('DO')],'loop_blocks'),
{type:'sc_forever',message0:'répéter indéfiniment %1 %2',args0:[{type:'input_dummy'},stmt('DO')],previousStatement:null,style:'loop_blocks'},
st('sc_if','si %1 alors %2 %3',[bool('COND'),{type:'input_dummy'},stmt('DO')],'loop_blocks'),
Object.assign(st('sc_ifelse','si %1 alors %2 %3',[bool('COND'),{type:'input_dummy'},stmt('DO')],'loop_blocks'),{message1:'sinon %1',args1:[stmt('ELSE')]}),
st('sc_wait_until','attendre jusqu’à ce que %1',[bool('COND')],'loop_blocks'),
st('sc_repeat_until','répéter jusqu’à ce que %1 %2 %3',[bool('COND'),{type:'input_dummy'},stmt('DO')],'loop_blocks'),
{type:'sc_stop',message0:'stop %1',args0:[{type:'field_dropdown',name:'WHAT',options:[['tout','all'],['ce script','this']]}],previousStatement:null,style:'loop_blocks'},
rep('sc_key_pressed','touche %1 pressée ?',[{type:'field_dropdown',name:'KEY',options:KEYS}],'sensing_blocks','Boolean'),
rep('sc_mouse_down','souris pressée ?',[],'sensing_blocks','Boolean'),rep('sc_mouse_x','souris x',[],'sensing_blocks','Number'),rep('sc_mouse_y','souris y',[],'sensing_blocks','Number'),
rep('sc_timer','chronomètre',[],'sensing_blocks','Number','Secondes écoulées depuis le drapeau vert (ou la dernière remise à zéro).'),st('sc_reset_timer','réinitialiser le chronomètre',[],'sensing_blocks'),
rep('sc_add','%1 + %2',[num('A'),num('B')],'logic_blocks','Number'),rep('sc_sub','%1 − %2',[num('A'),num('B')],'logic_blocks','Number'),
rep('sc_mul','%1 × %2',[num('A'),num('B')],'logic_blocks','Number'),rep('sc_div','%1 ÷ %2',[num('A'),num('B')],'logic_blocks','Number'),
rep('sc_random','nombre aléatoire entre %1 et %2',[num('FROM'),num('TO')],'logic_blocks','Number'),
rep('sc_gt','%1 > %2',[num('A'),num('B')],'logic_blocks','Boolean'),rep('sc_lt','%1 < %2',[num('A'),num('B')],'logic_blocks','Boolean'),rep('sc_eq','%1 = %2',[num('A'),num('B')],'logic_blocks','Boolean'),
rep('sc_and','%1 et %2',[bool('A'),bool('B')],'logic_blocks','Boolean'),rep('sc_or','%1 ou %2',[bool('A'),bool('B')],'logic_blocks','Boolean'),rep('sc_not','non %1',[bool('A')],'logic_blocks','Boolean'),
st('sc_stop_sounds','arrêter tous les sons',[],'sound_blocks'),
st('sc_note','jouer la note %1 pendant %2 secondes avec %3',[{type:'field_dropdown',name:'NOTE',options:[['do grave','48'],['sol grave','55'],['do','60'],['ré','62'],['mi','64'],['fa','65'],['sol','67'],['la','69'],['si','71'],['do aigu','72'],['ré aigu','74'],['mi aigu','76'],['sol aigu','79']]},num('SECS'),{type:'field_dropdown',name:'INST',options:[['piano','piano'],['guitare','guitare'],['harpe','harpe'],['violon','violon'],['flûte','flute'],['trompette','trompette'],['xylophone','xylophone'],['orgue','orgue']]}],'sound_blocks'),
st('sc_set_volume','mettre le volume à %1 %',[num('VOL')],'sound_blocks'),st('sc_change_volume','ajouter %1 au volume',[num('VOL')],'sound_blocks'),rep('sc_volume','volume',[],'sound_blocks','Number'),
rep('sc_join','regrouper %1 et %2',[num('A'),num('B')],'logic_blocks',null),
rep('sc_mod','%1 modulo %2',[num('A'),num('B')],'logic_blocks','Number'),rep('sc_round','arrondi de %1',[num('NUM')],'logic_blocks','Number')
]);
// blocs dont la liste dépend du projet (messages, costumes, arrière-plans, autres lutins)
const msgOpts=()=>project.messages.map(m=>[m,m]).concat([['Nouveau message…','__new__']]);
const msgVal=function(nv){if(nv!=='__new__')return nv;const name=(window.prompt('Nom du nouveau message :','message'+(project.messages.length+1))||'').trim();if(!name)return null;if(!project.messages.includes(name))project.messages.push(name);return name;};
const costOpts=()=>curSprite().costumes.map(c=>[c.name,c.name]);
const bdOpts=()=>project.backdrops.map(c=>[c.name,c.name]);
const others=()=>project.sprites.filter(s=>s.id!==cur).map(s=>[s.name,s.id]);
const dyn=(type,parts,o)=>{Blockly.Blocks[type]={init(){const inp=this.appendDummyInput();parts.forEach(p=>{if(typeof p==='string')inp.appendField(p);else inp.appendField(new Blockly.FieldDropdown(p.o,p.v),p.f);});
if(o.hat){this.setNextStatement(true);this.hat='cap';}else if(o.out!==undefined)this.setOutput(true,o.out);else{this.setPreviousStatement(true);this.setNextStatement(true);}this.setStyle(o.style);if(o.tip)this.setTooltip(o.tip);}};};
dyn('sc_receive',['quand je reçois',{f:'MSG',o:msgOpts,v:msgVal}],{hat:true,style:'events_blocks'});
dyn('sc_broadcast',['envoyer à tous',{f:'MSG',o:msgOpts,v:msgVal}],{style:'events_blocks',tip:'Démarre les scripts « quand je reçois » de tous les lutins.'});
dyn('sc_goto',['aller à',{f:'TARGET',o:()=>[['position aléatoire','_random_'],['pointeur de souris','_mouse_']].concat(others())}],{style:'motion_blocks'});
dyn('sc_point_towards',['s’orienter vers',{f:'TARGET',o:()=>[['pointeur de souris','_mouse_']].concat(others())}],{style:'motion_blocks'});
dyn('sc_costume',['basculer sur le costume',{f:'COSTUME',o:costOpts}],{style:'looks_blocks'});
const sndOpts=()=>{const l=(curSprite().sounds||[]).map(x=>[x.name,x.name]);return l.length?l:[['(aucun son)','']];};
dyn('sc_play',['jouer le son',{f:'SOUND',o:sndOpts}],{style:'sound_blocks',tip:'Lance le son et passe tout de suite au bloc suivant.'});
dyn('sc_play_wait',['jouer le son',{f:'SOUND',o:sndOpts},'jusqu’au bout'],{style:'sound_blocks',tip:'Attend la fin du son avant de passer au bloc suivant.'});
dyn('sc_backdrop',['basculer sur l’arrière-plan',{f:'BACKDROP',o:bdOpts}],{style:'looks_blocks'});
dyn('sc_touching',[{f:'TARGET',o:()=>[['bord','_edge_'],['pointeur de souris','_mouse_']].concat(others())},'touché ?'],{out:'Boolean',style:'sensing_blocks'});
dyn('sc_touching_color',['couleur',{f:'COLOR',o:()=>COLORS.concat((project.colors||[]).filter(h=>!PALETTE.some(p=>p[1]===h)).map(h=>[swatch(h),h]))},'touchée ?'],{out:'Boolean',style:'sensing_blocks',tip:'Vrai quand le lutin touche cette couleur (sur l’arrière-plan ou un autre lutin).'});
dyn('sc_distance',['distance de',{f:'TARGET',o:()=>[['pointeur de souris','_mouse_']].concat(others())}],{out:'Number',style:'sensing_blocks'});
}
function toolbox(){const num=v=>({shadow:{type:'math_number',fields:{NUM:v}}}),txt=v=>({shadow:{type:'text',fields:{TEXT:v}}});
const b=(type,inputs)=>inputs?{kind:'block',type,inputs}:{kind:'block',type},cat=(name,style,contents)=>({kind:'category',name,categorystyle:style,contents});
return {kind:'categoryToolbox',contents:[
cat('Événements','events_category',[b('sc_flag'),b('sc_key'),b('sc_click'),b('sc_receive'),b('sc_broadcast')]),
cat('Mouvement','motion_category',[b('sc_move',{STEPS:num(10)}),b('sc_turn_right',{DEG:num(15)}),b('sc_turn_left',{DEG:num(15)}),b('sc_goto'),b('sc_goto_xy',{X:num(0),Y:num(0)}),b('sc_glide',{SECS:num(1),X:num(0),Y:num(0)}),
b('sc_point_dir',{DIR:num(90)}),b('sc_point_towards'),b('sc_change_x',{DX:num(10)}),b('sc_set_x',{X:num(0)}),b('sc_change_y',{DY:num(10)}),b('sc_set_y',{Y:num(0)}),b('sc_bounce'),b('sc_rotstyle'),b('sc_xpos'),b('sc_ypos'),b('sc_dir')]),
cat('Apparence','looks_category',[b('sc_say_for',{MSG:txt('Bonjour !'),SECS:num(2)}),b('sc_say',{MSG:txt('Bonjour !')}),b('sc_costume'),b('sc_next_costume'),b('sc_backdrop'),b('sc_next_backdrop'),
b('sc_change_size',{DS:num(10)}),b('sc_set_size',{SIZE:num(100)}),b('sc_show'),b('sc_hide'),b('sc_front'),b('sc_costume_num'),b('sc_backdrop_num'),b('sc_size')]),
cat('Son','sound_category',[b('sc_play'),b('sc_play_wait'),b('sc_stop_sounds'),b('sc_note',{SECS:num(0.5)}),b('sc_set_volume',{VOL:num(100)}),b('sc_change_volume',{VOL:num(-10)}),b('sc_volume')]),
cat('Contrôle','loop_category',[b('sc_wait',{SECS:num(1)}),b('sc_repeat',{TIMES:num(10)}),b('sc_forever'),b('sc_if'),b('sc_ifelse'),b('sc_wait_until'),b('sc_repeat_until'),b('sc_stop')]),
cat('Capteurs','sensing_category',[b('sc_touching'),b('sc_touching_color'),b('sc_distance'),b('sc_key_pressed'),b('sc_mouse_down'),b('sc_mouse_x'),b('sc_mouse_y'),b('sc_timer'),b('sc_reset_timer')]),
cat('Opérateurs','logic_category',[b('sc_add',{A:num(''),B:num('')}),b('sc_sub',{A:num(''),B:num('')}),b('sc_mul',{A:num(''),B:num('')}),b('sc_div',{A:num(''),B:num('')}),b('sc_random',{FROM:num(1),TO:num(10)}),
b('sc_gt',{A:num(''),B:num(50)}),b('sc_lt',{A:num(''),B:num(50)}),b('sc_eq',{A:num(''),B:num(50)}),b('vb_between',{A:num(0),B:num(''),C:num(50)}),b('sc_and'),b('sc_or'),b('sc_not'),b('sc_join',{A:txt('pomme '),B:txt('banane')}),b('sc_mod',{A:num(''),B:num(2)}),b('sc_round',{NUM:num('')})]),
{kind:'category',name:'Variables',categorystyle:'variable_category',custom:'VARIABLE'}]};}

// ---------- espace de blocs : un programme par lutin ----------
function vmap(){return ws.getVariableMap?ws.getVariableMap():null;}
function saveCurrent(){const sp=curSprite();if(!sp||!ws||!Blockly.serialization)return;try{sp.blocks=Blockly.serialization.workspaces.save(ws);}catch(e){}
const m=vmap();if(m)m.getAllVariables().forEach(v=>{const id=v.getId(),name=v.getName(),p=project.vars.find(x=>x.id===id);if(p)p.name=name;else project.vars.push({id,name});});
project.vars=project.vars.filter(p=>!m||m.getVariableById(p.id)||project.sprites.some(s=>s!==sp&&JSON.stringify(s.blocks||{}).includes('"'+p.id+'"')));}
function loadCurrent(){const sp=curSprite();if(!ws)return;const ev=Blockly.Events.isEnabled();Blockly.Events.disable();try{ws.clear();if(sp.blocks&&Blockly.serialization)Blockly.serialization.workspaces.load(sp.blocks,ws);
const m=vmap();if(m)project.vars.forEach(v=>{if(!m.getVariableById(v.id))m.createVariable(v.name,'',v.id);});}catch(e){console.error(e);}finally{if(ev)Blockly.Events.enable();}dirty=true;}
function selectSprite(id){if(id===cur)return;saveCurrent();cur=id;loadCurrent();renderPanel();}

// ---------- panneau des lutins, costumes et arrière-plans ----------
const esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/"/g,'&quot;');
function thumb(c,attr,sel,label,del){return '<div class="sc-th'+(sel?' on':'')+'"><button type="button" '+attr+' title="'+esc(label)+'"><img src="'+esc(c.src)+'" alt=""><span>'+esc(label)+'</span></button>'+(del?'<button type="button" class="sc-del" '+del+' title="Supprimer « '+esc(label)+' »" aria-label="Supprimer « '+esc(label)+' »">✕</button>':'')+'</div>';}
let tab='sprites';
const TABS=[['sprites','🧍','Lutins'],['backdrops','🏞️','Arrière-plans'],['sounds','🔊','Sons']];
function renderPanel(){if(!ui.body)return;const sp=curSprite(),many=project.sprites.length>1;
let h='<div class="sc-tabs" role="tablist">'+TABS.map(([k,ic,l])=>'<button type="button" role="tab" class="sc-tab sc-tab-'+k+(tab===k?' on':'')+'" aria-selected="'+(tab===k)+'" data-tab="'+k+'"><span aria-hidden="true">'+ic+'</span> '+l+' <small>'+(k==='sprites'?project.sprites.length:k==='backdrops'?project.backdrops.length:(sp.sounds||[]).length)+'</small></button>').join('')+'</div>';
h+='<div class="sc-lib" hidden></div><div class="sc-pane sc-pane-'+tab+'">';
if(tab==='sprites'){
h+='<div class="sc-grid">'+project.sprites.map(s=>thumb(costumeOf(s),'data-sp="'+s.id+'"',s.id===sp.id,s.name,many?'data-del-sp="'+s.id+'"':'')).join('')+'<button type="button" class="sc-add" data-lib="sprite" title="Ajouter un lutin">＋<span>Lutin</span></button></div>';
h+='<div class="sc-sub">Lutin sélectionné</div><div class="sc-props"><label>nom <input data-prop="name" value="'+esc(sp.name)+'" maxlength="20"></label><label>x <input data-prop="x" type="number" step="1"></label><label>y <input data-prop="y" type="number" step="1"></label><label>direction <input data-prop="dir" type="number" step="15" title="Clique pour choisir la direction et le sens de rotation" aria-haspopup="dialog"></label><label>taille <input data-prop="size" type="number" step="10" min="5" max="500"></label><label class="sc-chk"><input data-prop="visible" type="checkbox"> visible</label></div>';
h+='<div class="sc-sub">Costumes de « '+esc(sp.name)+' »</div><div class="sc-grid">'+sp.costumes.map((c,i)=>thumb(c,'data-cos="'+i+'"',i===sp.costume,c.name,sp.costumes.length>1?'data-del-cos="'+i+'"':'')).join('')+'<button type="button" class="sc-add" data-lib="costume" title="Ajouter un costume">＋<span>Costume</span></button></div>';}
else if(tab==='backdrops'){
h+='<p class="sc-hint">L’arrière-plan est le décor de toute la scène. Clique pour le choisir ; les blocs « basculer sur l’arrière-plan » le changent pendant le jeu.</p><div class="sc-grid sc-grid-bd">'+project.backdrops.map((c,i)=>thumb(c,'data-bd="'+i+'"',i===project.backdrop,c.name,project.backdrops.length>1?'data-del-bd="'+i+'"':'')).join('')+'<button type="button" class="sc-add" data-lib="backdrop" title="Ajouter un arrière-plan">＋<span>Arrière-plan</span></button></div>';}
else{const snds=sp.sounds||[];
h+='<div class="sc-sub sc-sub-row">Sons du lutin <select data-pick-sp aria-label="Choisir le lutin">'+project.sprites.map(s=>'<option value="'+s.id+'"'+(s.id===sp.id?' selected':'')+'>'+esc(s.name)+'</option>').join('')+'</select></div>';
h+='<div class="sc-sounds">'+(snds.length?'':'<span class="sc-hint">Aucun son pour ce lutin.</span>')+snds.map((x,i)=>'<div class="sc-snd"><button type="button" class="sc-play" data-play-snd="'+i+'" title="Écouter" aria-label="Écouter « '+esc(x.name)+' »">▶</button><span>'+esc(x.name)+'</span><button type="button" class="sc-x" data-del-snd="'+i+'" title="Retirer « '+esc(x.name)+' »" aria-label="Retirer « '+esc(x.name)+' »">✕</button></div>').join('')+'<button type="button" class="sc-add sc-add-snd" data-lib="sound" title="Ajouter un son">＋ Son</button></div>';
h+='<p class="sc-hint">Chaque lutin a ses propres sons : les blocs « jouer le son » proposent ceux du lutin dont tu modifies les scripts.</p>';}
h+='</div>';ui.body.innerHTML=h;lastProps=0;syncProps(true);}
// direction du lutin : cadran à faire tourner et sens de rotation (à 360°, gauche-droite, ne pas tourner), comme dans Scratch
const ROTS=[['all','à 360°','<path d="M18.5 12a6.5 6.5 0 1 1-2-4.7"/><path d="M17.2 3.6v4.2H13"/>'],['lr','gauche-droite','<path d="M12 4v16M9 8.5 5 12l4 3.5zM15 8.5l4 3.5-4 3.5z"/>'],['none','ne pas tourner','<circle cx="12" cy="12" r="7.5"/><path d="m6.8 6.8 10.4 10.4"/>']];
let dirPop=null;
function openDir(champ){if(!dirPop){let traits='';for(let a=0;a<360;a+=15)traits+='<line x1="70" y1="'+(a%90?18:15)+'" x2="70" y2="24" transform="rotate('+a+' 70 70)"/>';
dirPop=document.createElement('div');dirPop.className='sc-dir';dirPop.setAttribute('role','dialog');dirPop.setAttribute('aria-label','Direction et sens de rotation du lutin');
dirPop.innerHTML='<svg class="sc-dial" viewBox="0 0 140 140" aria-hidden="true"><circle cx="70" cy="70" r="58" class="fond"/><path class="part"/><g class="traits">'+traits+'</g><g class="main"><line x1="70" y1="70" x2="70" y2="22"/><circle cx="70" cy="14" r="13"/><path d="M70 7.5l5.5 7h-3.5v6h-4v-6h-3.5z"/></g></svg><div class="sc-rots" role="radiogroup" aria-label="Sens de rotation">'+
ROTS.map(([k,t,d])=>'<button type="button" role="radio" data-rot="'+k+'" title="'+t+'" aria-label="'+t+'"><svg viewBox="0 0 24 24">'+d+'</svg></button>').join('')+'</div><p class="sc-rot-nom"></p>';document.body.appendChild(dirPop);
const dial=dirPop.querySelector('.sc-dial');let prise=false;const vise=e=>{const r=dial.getBoundingClientRect(),dx=e.clientX-r.left-r.width/2,dy=r.top+r.height/2-e.clientY;if(Math.hypot(dx,dy)<6)return;const sp=curSprite();sp.dir=normDir(Math.round(Math.atan2(dx,dy)*180/Math.PI/15)*15);render();syncProps(true);};
dial.addEventListener('pointerdown',e=>{prise=true;try{dial.setPointerCapture(e.pointerId);}catch(x){}vise(e);e.preventDefault();});dial.addEventListener('pointermove',e=>{if(prise)vise(e);});['pointerup','pointercancel'].forEach(n=>dial.addEventListener(n,()=>{prise=false;}));
dirPop.addEventListener('click',e=>{const b=e.target.closest('[data-rot]');if(!b)return;curSprite().rot=b.dataset.rot;render();syncDir();});
document.addEventListener('pointerdown',e=>{if(!dirPop.hidden&&!dirPop.contains(e.target)&&!(e.target.dataset&&e.target.dataset.prop==='dir'))closeDir();},true);
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeDir();});window.addEventListener('scroll',closeDir,true);window.addEventListener('resize',closeDir);}
dirPop.hidden=false;syncDir();const r=champ.getBoundingClientRect(),w=dirPop.offsetWidth,h=dirPop.offsetHeight;dirPop.style.left=Math.max(8,Math.min(window.innerWidth-w-8,r.left+r.width/2-w/2))+'px';dirPop.style.top=(r.top-h-8>=8?r.top-h-8:Math.min(window.innerHeight-h-8,r.bottom+8))+'px';}
function closeDir(){if(dirPop)dirPop.hidden=true;}
function syncDir(){if(!dirPop||dirPop.hidden)return;const sp=curSprite(),d=sp.dir,a=d*Math.PI/180;dirPop.querySelector('.main').setAttribute('transform','rotate('+d+' 70 70)');
dirPop.querySelector('.part').setAttribute('d',Math.abs(d)<0.5?'':Math.abs(d)>179.5?'M70 70V12A58 58 0 0 1 70 128Z':'M70 70V12A58 58 0 0 '+(d>0?1:0)+' '+(70+58*Math.sin(a)).toFixed(1)+' '+(70-58*Math.cos(a)).toFixed(1)+'Z');
dirPop.querySelectorAll('[data-rot]').forEach(b=>b.setAttribute('aria-checked',b.dataset.rot===sp.rot));dirPop.querySelector('.sc-rot-nom').textContent=(ROTS.find(x=>x[0]===sp.rot)||ROTS[0])[1];}
function syncProps(force){if(!ui.body)return;const sp=curSprite();syncDir();ui.body.querySelectorAll('[data-prop]').forEach(el=>{if(el===document.activeElement&&!force)return;const p=el.dataset.prop;if(p==='visible')el.checked=sp.visible;else if(p==='name'){if(force)el.value=sp.name;}else el.value=Math.round(sp[p]);});}
function openLib(kind){const box=ui.body.querySelector('.sc-lib');if(!box)return;if(!box.hidden&&box.dataset.kind===kind){box.hidden=true;return;}box.dataset.kind=kind;
if(kind==='sound'){box.innerHTML='<div class="sc-lib-head"><strong>Ajouter un son</strong><button type="button" data-close title="Fermer">✕</button></div><p class="sc-lib-note">Sons créés par VAUBLOCKS (synthèse), libres de droits. Les instruments jouent aussi avec le bloc « jouer la note ». ▶ pour écouter, clic sur le nom pour l’ajouter.</p><div class="sc-sounds">'+
['Effets','Instruments','Musiques'].map(cat=>'<div class="sc-lib-cat">'+cat+'</div>'+LIB_SOUNDS.filter(L=>L[2]===cat).map(L=>'<div class="sc-snd"><button type="button" class="sc-play" data-prev-snd="'+L[0]+'" title="Écouter" aria-label="Écouter « '+esc(L[1])+' »">▶</button><button type="button" class="sc-snd-add" data-add-snd="'+L[0]+'">'+esc(L[1])+' <b>＋</b></button></div>').join('')).join('')+
'<button type="button" class="sc-add sc-add-snd" data-import title="Importer un son (MP3, WAV, OGG) depuis l’ordinateur">📁 Importer…</button></div>';box.hidden=false;box.scrollIntoView({block:'nearest',behavior:'smooth'});return;}
const items=kind==='backdrop'?LIB_BACKDROPS.map(([n,s],i)=>({n,src:svgURL(s),i})):LIB_SPRITES.map((x,i)=>({n:x.name,src:svgURL(x.costumes[0][1]),i}));
box.innerHTML='<div class="sc-lib-head"><strong>'+(kind==='backdrop'?'Choisir un arrière-plan':kind==='costume'?'Ajouter un costume':'Choisir un lutin')+'</strong><button type="button" data-close title="Fermer">✕</button></div><div class="sc-grid">'+items.map(it=>'<div class="sc-th"><button type="button" data-item="'+it.i+'"><img src="'+esc(it.src)+'" alt=""><span>'+esc(it.n)+'</span></button></div>').join('')+
'<button type="button" class="sc-add sc-import" data-import title="Importer une image (PNG, JPG, SVG) depuis l’ordinateur">📁<span>Importer…</span></button></div>';box.hidden=false;box.scrollIntoView({block:'nearest',behavior:'smooth'});}
function addFromLib(kind,i){if(kind==='backdrop'){const [n,s]=LIB_BACKDROPS[i];const c=mkCostume(uniqueName(n,project.backdrops),svgURL(s),W,H);project.backdrops.push(c);project.backdrop=project.backdrops.length-1;loadImg(c);}
else if(kind==='costume'){const sp=curSprite();LIB_SPRITES[i].costumes.forEach(([n,s])=>{const c=libCostume(LIB_SPRITES[i],uniqueName(n,sp.costumes),s);sp.costumes.push(c);loadImg(c);});sp.costume=sp.costumes.length-1;sp._mk=null;}
else{const sp=newSprite(LIB_SPRITES[i],uniqueName(LIB_SPRITES[i].name,project.sprites));sp.x=Math.round(Math.random()*200-100);sp.y=Math.round(Math.random()*120-60);project.sprites.push(sp);sp.costumes.forEach(loadImg);selectSprite(sp.id);}
renderPanel();render();}
function importFile(kind,file){if(!file)return;
if(kind==='sound'){if(!/^audio\//.test(file.type)){statusFn('Format non pris en charge : choisis un son MP3, WAV ou OGG.');return;}if(file.size>2*1024*1024){statusFn('Son trop lourd (2 Mo au maximum) : raccourcis-le avant de l’importer.');return;}
const rd=new FileReader();rd.onload=()=>{const sp=curSprite();sp.sounds=sp.sounds||[];sp.sounds.push({name:uniqueName(file.name.replace(/\.[^.]+$/,'').slice(0,20)||'son',sp.sounds),src:rd.result});renderPanel();statusFn('Son ajouté à « '+sp.name+' ».');};rd.readAsDataURL(file);return;}if(!/^image\/(png|jpeg|gif|svg\+xml|webp)$/.test(file.type)){statusFn('Format non pris en charge : choisis une image PNG, JPG, GIF ou SVG.');return;}
const rd=new FileReader();rd.onload=()=>{const src=rd.result,img=new Image();img.onload=()=>{let w=img.naturalWidth||100,h=img.naturalHeight||100;const name=file.name.replace(/\.[^.]+$/,'').slice(0,20)||'image';
if(kind==='backdrop'){const c=mkCostume(uniqueName(name,project.backdrops),src,W,H);project.backdrops.push(c);project.backdrop=project.backdrops.length-1;loadImg(c);}
else{const k=Math.min(1,W/w,H/h);w=Math.round(w*k);h=Math.round(h*k);
if(kind==='costume'){const sp=curSprite(),c=mkCostume(uniqueName(name,sp.costumes),src,w,h);sp.costumes.push(c);sp.costume=sp.costumes.length-1;loadImg(c);}
else{const sp=newSprite({name,costumes:[]},uniqueName(name,project.sprites)),c=mkCostume(name,src,w,h);sp.costumes=[c];project.sprites.push(sp);loadImg(c);selectSprite(sp.id);}}
renderPanel();render();};img.onerror=()=>statusFn('Image illisible.');img.src=src;};rd.readAsDataURL(file);}
function panelClick(e){const t=e.target.closest('button');if(!t)return;const d=t.dataset;
if(d.tab){tab=d.tab;renderPanel();}
else if(d.sp)selectSprite(d.sp);
else if(d.delSp){const sp=spr(d.delSp);if(sp&&confirm('Supprimer le lutin « '+sp.name+' » et ses scripts ?')){threads.forEach(th=>{if(th.sp===sp)th.done=true;});if(cur===sp.id){project.sprites=project.sprites.filter(s=>s!==sp);cur=project.sprites[0].id;loadCurrent();}else project.sprites=project.sprites.filter(s=>s!==sp);renderPanel();render();}}
else if(d.bd!==undefined){project.backdrop=+d.bd;renderPanel();render();}
else if(d.delBd!==undefined){project.backdrops.splice(+d.delBd,1);project.backdrop=Math.min(project.backdrop,project.backdrops.length-1);renderPanel();render();}
else if(d.cos!==undefined){const sp=curSprite();sp.costume=+d.cos;sp._mk=null;renderPanel();render();}
else if(d.delCos!==undefined){const sp=curSprite();sp.costumes.splice(+d.delCos,1);sp.costume=Math.min(sp.costume,sp.costumes.length-1);sp._mk=null;renderPanel();render();}
else if(d.playSnd!==undefined){const sp=curSprite();playSound(sp,sp.sounds[+d.playSnd]);}
else if(d.delSnd!==undefined){const sp=curSprite();sp.sounds.splice(+d.delSnd,1);renderPanel();}
else if(d.prevSnd){playSound(null,libSound(d.prevSnd));}
else if(d.addSnd){const sp=curSprite(),L=libSound(d.addSnd);sp.sounds=sp.sounds||[];sp.sounds.push({name:uniqueName(L.name,sp.sounds),id:L.id});playSound(sp,L);renderPanel();statusFn('Son « '+L.name+' » ajouté à « '+sp.name+' ».');}
else if(d.lib)openLib(d.lib);
else if(d.close!==undefined){const b=ui.body.querySelector('.sc-lib');b.hidden=true;}
else if(d.item!==undefined)addFromLib(ui.body.querySelector('.sc-lib').dataset.kind,+d.item);
else if(d.import!==undefined){const k=ui.body.querySelector('.sc-lib').dataset.kind;ui.file.dataset.kind=k;ui.file.accept=k==='sound'?'audio/*':'image/png,image/jpeg,image/gif,image/svg+xml,image/webp';ui.file.value='';ui.file.click();}}
function propChange(e){const ps=e.target.closest('[data-pick-sp]');if(ps&&e.type==='change'){selectSprite(ps.value);return;}const el=e.target.closest('[data-prop]');if(!el)return;const sp=curSprite(),p=el.dataset.prop;
if(p==='visible')sp.visible=el.checked;else if(p==='name'){const n=el.value.trim();if(n&&!project.sprites.some(s=>s!==sp&&s.name===n)){sp.name=n;if(e.type==='change')renderPanel();}}
else{const v=toNum(el.value);if(p==='x')moveTo(sp,v,sp.y);else if(p==='y')moveTo(sp,sp.x,v);else if(p==='dir')sp.dir=normDir(v);else if(p==='size'){sp.size=Math.max(5,Math.min(500,v));}}render();syncDir();}

// ---------- scène : souris, clavier, glisser-déposer ----------
function stageXY(e){const r=ui.cv.getBoundingClientRect();return {x:(e.clientX-r.left)/r.width*W-W/2,y:H/2-(e.clientY-r.top)/r.height*H};}
function hit(x,y){for(let i=project.sprites.length-1;i>=0;i--){const s=project.sprites[i];if(s.visible&&opaqueAt(s,x,y))return s;}return null;}
let drag=null;
function bindStage(){const cv=ui.cv;
cv.addEventListener('mousemove',e=>{const p=stageXY(e);mouse.x=Math.max(-W/2,Math.min(W/2,p.x));mouse.y=Math.max(-H/2,Math.min(H/2,p.y));if(ui.xy)ui.xy.textContent='x : '+Math.round(mouse.x)+'  y : '+Math.round(mouse.y);
if(drag){if(!drag.moved&&Math.hypot(p.x-drag.x0,p.y-drag.y0)>3)drag.moved=true;if(drag.moved){moveTo(drag.sp,drag.sx+p.x-drag.x0,drag.sy+p.y-drag.y0);render();syncProps();}}});
cv.addEventListener('mousedown',e=>{e.preventDefault();cv.focus();mouse.down=true;const p=stageXY(e),s=hit(p.x,p.y);if(s){drag={sp:s,x0:p.x,y0:p.y,sx:s.x,sy:s.y,moved:false};if(s.id!==cur)selectSprite(s.id);}});
window.addEventListener('mouseup',()=>{mouse.down=false;if(drag){const d=drag;drag=null;if(!d.moved)startHats((b,sp)=>b.type==='sc_click'&&sp===d.sp,true);else renderPanel();}});
cv.addEventListener('mouseleave',()=>{if(ui.xy)ui.xy.textContent='480 × 360';});
const typing=t=>t&&(t.closest&&(t.closest('input,textarea,select,[contenteditable],.blocklyWidgetDiv,.blocklyDropDownDiv,#blocklyDiv')));
document.addEventListener('keydown',e=>{if(!active||typing(e.target))return;const k=e.key.length===1?e.key.toLowerCase():e.key;if([' ','ArrowUp','ArrowDown','ArrowLeft','ArrowRight'].includes(k))e.preventDefault();
if(!keys.has(k)){keys.add(k);startHats(b=>b.type==='sc_key'&&b.fields&&(b.fields.KEY===k||b.fields.KEY==='any'),false);}});
document.addEventListener('keyup',e=>{const k=e.key.length===1?e.key.toLowerCase():e.key;keys.delete(k);});
window.addEventListener('blur',()=>keys.clear());}

// ---------- ouverture des projets Scratch 3 (.sb3) ----------
// Un .sb3 est une archive zip : project.json (lutins, scripts, variables) + images et sons nommés par leur empreinte md5.
// Lecture du zip sans bibliothèque (DecompressionStream du navigateur), puis traduction des blocs Scratch en blocs VAUBLOCKS.
async function unzip(buf){const dv=new DataView(buf),u8=new Uint8Array(buf);let e=-1;for(let i=buf.byteLength-22;i>=Math.max(0,buf.byteLength-66000);i--)if(dv.getUint32(i,true)===0x06054b50){e=i;break;}
if(e<0)throw new Error('zip');const n=dv.getUint16(e+10,true);let p=dv.getUint32(e+16,true);const files={},dec=new TextDecoder();
for(let k=0;k<n;k++){const method=dv.getUint16(p+10,true),csize=dv.getUint32(p+20,true),nl=dv.getUint16(p+28,true),xl=dv.getUint16(p+30,true),cl=dv.getUint16(p+32,true),off=dv.getUint32(p+42,true),name=dec.decode(u8.subarray(p+46,p+46+nl));
const lnl=dv.getUint16(off+26,true),lxl=dv.getUint16(off+28,true),data=u8.subarray(off+30+lnl+lxl,off+30+lnl+lxl+csize);
files[name.split('/').pop()]={method,data};p+=46+nl+xl+cl;}
const get=async name=>{const f=files[name];if(!f)return null;if(f.method===0)return f.data;if(f.method!==8)throw new Error('méthode zip '+f.method);
const ds=new DecompressionStream('deflate-raw'),out=new Response(new Blob([f.data]).stream().pipeThrough(ds));return new Uint8Array(await out.arrayBuffer());};return {names:Object.keys(files),get};}
function toDataURL(bytes,mime){let s='';for(let i=0;i<bytes.length;i+=0x8000)s+=String.fromCharCode.apply(null,bytes.subarray(i,i+0x8000));return 'data:'+mime+';base64,'+btoa(s);}
// sons Scratch : beaucoup sont en WAV « IMA ADPCM », que les navigateurs ne savent pas lire : on les décode ici
function decodeAdpcm(bytes){const dv=new DataView(bytes.buffer,bytes.byteOffset,bytes.byteLength);if(dv.getUint32(0,false)!==0x52494646)return null;let p=12,fmt=null,data=null;
while(p+8<=bytes.length){const id=dv.getUint32(p,false),sz=dv.getUint32(p+4,true);if(id===0x666d7420)fmt={tag:dv.getUint16(p+8,true),ch:dv.getUint16(p+10,true),rate:dv.getUint32(p+12,true),align:dv.getUint16(p+20,true)};if(id===0x64617461)data=bytes.subarray(p+8,p+8+sz);p+=8+sz+(sz&1);}
if(!fmt||!data||fmt.tag!==0x11||fmt.ch!==1)return null;
const STEP=[7,8,9,10,11,12,13,14,16,17,19,21,23,25,28,31,34,37,41,45,50,55,60,66,73,80,88,97,107,118,130,143,157,173,190,209,230,253,279,307,337,371,408,449,494,544,598,658,724,796,876,963,1060,1166,1282,1411,1552,1707,1878,2066,2272,2499,2749,3024,3327,3660,4026,4428,4871,5358,5894,6484,7132,7845,8630,9493,10442,11487,12635,13899,15289,16818,18500,20350,22385,24623,27086,29794,32767],IDX=[-1,-1,-1,-1,2,4,6,8,-1,-1,-1,-1,2,4,6,8];
const blocks=Math.floor(data.length/fmt.align),per=(fmt.align-4)*2+1,out=new Float32Array(blocks*per);let o=0;
for(let b=0;b<blocks;b++){const q=b*fmt.align;let pred=(data[q]|(data[q+1]<<8))<<16>>16,idx=Math.min(88,data[q+2]);out[o++]=pred/32768;
for(let i=q+4;i<q+fmt.align;i++)for(const nib of[data[i]&15,data[i]>>4]){const st=STEP[idx];let d=st>>3;if(nib&4)d+=st;if(nib&2)d+=st>>1;if(nib&1)d+=st>>2;pred+=nib&8?-d:d;pred=Math.max(-32768,Math.min(32767,pred));idx=Math.max(0,Math.min(88,idx+IDX[nib]));out[o++]=pred/32768;}}
return {rate:fmt.rate,samples:out.subarray(0,o)};}
const SB_KEYS={'space':' ','up arrow':'ArrowUp','down arrow':'ArrowDown','left arrow':'ArrowLeft','right arrow':'ArrowRight','any':'any'};
const SB_ROT={'all around':'all','left-right':'lr',"don't rotate":'none'};
// table de traduction : opcode Scratch → [bloc VAUBLOCKS, entrées {Scratch: VAUBLOCKS}, champ particulier]
const SB_MAP={
event_whenflagclicked:['sc_flag'],event_whenthisspriteclicked:['sc_click'],event_whenkeypressed:['sc_key',{},'key'],event_whenbroadcastreceived:['sc_receive',{},'recv'],event_broadcast:['sc_broadcast',{},'bcast'],event_broadcastandwait:['sc_broadcast',{},'bcast'],
motion_movesteps:['sc_move',{STEPS:'STEPS'}],motion_turnright:['sc_turn_right',{DEGREES:'DEG'}],motion_turnleft:['sc_turn_left',{DEGREES:'DEG'}],motion_goto:['sc_goto',{},'menu:TO:TARGET'],motion_gotoxy:['sc_goto_xy',{X:'X',Y:'Y'}],
motion_glidesecstoxy:['sc_glide',{SECS:'SECS',X:'X',Y:'Y'}],motion_pointindirection:['sc_point_dir',{DIRECTION:'DIR'}],motion_pointtowards:['sc_point_towards',{},'menu:TOWARDS:TARGET'],
motion_changexby:['sc_change_x',{DX:'DX'}],motion_setx:['sc_set_x',{X:'X'}],motion_changeyby:['sc_change_y',{DY:'DY'}],motion_sety:['sc_set_y',{Y:'Y'}],motion_ifonedgebounce:['sc_bounce'],motion_setrotationstyle:['sc_rotstyle',{},'rot'],
motion_xposition:['sc_xpos'],motion_yposition:['sc_ypos'],motion_direction:['sc_dir'],
looks_sayforsecs:['sc_say_for',{MESSAGE:'MSG',SECS:'SECS'}],looks_thinkforsecs:['sc_say_for',{MESSAGE:'MSG',SECS:'SECS'}],looks_say:['sc_say',{MESSAGE:'MSG'}],looks_think:['sc_say',{MESSAGE:'MSG'}],
looks_switchcostumeto:['sc_costume',{},'menu:COSTUME:COSTUME'],looks_nextcostume:['sc_next_costume'],looks_switchbackdropto:['sc_backdrop',{},'menu:BACKDROP:BACKDROP'],looks_nextbackdrop:['sc_next_backdrop'],
looks_changesizeby:['sc_change_size',{CHANGE:'DS'}],looks_setsizeto:['sc_set_size',{SIZE:'SIZE'}],looks_show:['sc_show'],looks_hide:['sc_hide'],looks_gotofrontback:['sc_front'],
looks_costumenumbername:['sc_costume_num'],looks_backdropnumbername:['sc_backdrop_num'],looks_size:['sc_size'],
sound_play:['sc_play',{},'menu:SOUND_MENU:SOUND'],sound_playuntildone:['sc_play_wait',{},'menu:SOUND_MENU:SOUND'],sound_stopallsounds:['sc_stop_sounds'],sound_setvolumeto:['sc_set_volume',{VOLUME:'VOL'}],sound_changevolumeby:['sc_change_volume',{VOLUME:'VOL'}],sound_volume:['sc_volume'],
control_wait:['sc_wait',{DURATION:'SECS'}],control_repeat:['sc_repeat',{TIMES:'TIMES',SUBSTACK:'DO'}],control_forever:['sc_forever',{SUBSTACK:'DO'}],control_if:['sc_if',{CONDITION:'COND',SUBSTACK:'DO'}],
control_if_else:['sc_ifelse',{CONDITION:'COND',SUBSTACK:'DO',SUBSTACK2:'ELSE'}],control_wait_until:['sc_wait_until',{CONDITION:'COND'}],control_repeat_until:['sc_repeat_until',{CONDITION:'COND',SUBSTACK:'DO'}],control_stop:['sc_stop',{},'stop'],
sensing_touchingobject:['sc_touching',{},'menu:TOUCHINGOBJECTMENU:TARGET'],sensing_touchingcolor:['sc_touching_color',{},'color'],sensing_keypressed:['sc_key_pressed',{},'menukey'],sensing_mousedown:['sc_mouse_down'],
sensing_mousex:['sc_mouse_x'],sensing_mousey:['sc_mouse_y'],sensing_distanceto:['sc_distance',{},'menu:DISTANCETOMENU:TARGET'],sensing_timer:['sc_timer'],sensing_resettimer:['sc_reset_timer'],
operator_add:['sc_add',{NUM1:'A',NUM2:'B'}],operator_subtract:['sc_sub',{NUM1:'A',NUM2:'B'}],operator_multiply:['sc_mul',{NUM1:'A',NUM2:'B'}],operator_divide:['sc_div',{NUM1:'A',NUM2:'B'}],
operator_random:['sc_random',{FROM:'FROM',TO:'TO'}],operator_gt:['sc_gt',{OPERAND1:'A',OPERAND2:'B'}],operator_lt:['sc_lt',{OPERAND1:'A',OPERAND2:'B'}],operator_equals:['sc_eq',{OPERAND1:'A',OPERAND2:'B'}],
operator_and:['sc_and',{OPERAND1:'A',OPERAND2:'B'}],operator_or:['sc_or',{OPERAND1:'A',OPERAND2:'B'}],operator_not:['sc_not',{OPERAND:'A'}],operator_join:['sc_join',{STRING1:'A',STRING2:'B'}],
operator_mod:['sc_mod',{NUM1:'A',NUM2:'B'}],operator_round:['sc_round',{NUM:'NUM'}],
data_setvariableto:['variables_set',{VALUE:'VALUE'},'var'],data_changevariableby:['math_change',{VALUE:'DELTA'},'var'],data_variable:['variables_get',{},'var']};
const SB_SKIP=new Set(['data_showvariable','data_hidevariable']);
const SB_NAMES={control_start_as_clone:'clones',control_create_clone_of:'clones',control_delete_this_clone:'clones',event_whenbackdropswitchesto:'quand l’arrière-plan change',event_whengreaterthan:'quand … > …',
sensing_askandwait:'demander et attendre',sensing_answer:'réponse',looks_changeeffectby:'effets graphiques',looks_seteffectto:'effets graphiques',looks_cleargraphiceffects:'effets graphiques',
looks_goforwardbackwardlayers:'couches',motion_glideto:'glisser vers (lutin / position aléatoire)',sensing_current:'date et heure',sensing_dayssince2000:'jours depuis 2000',sensing_loudness:'volume du micro',sensing_username:'nom d’utilisateur',sensing_setdragmode:'mode glissable',sound_changeeffectby:'effets sonores',sound_seteffectto:'effets sonores',sound_cleareffects:'effets sonores',operator_letter_of:'lettre … de …',operator_length:'longueur de …',operator_contains:'… contient … ?',operator_mathop:'fonctions mathématiques (racine, abs, sin…)',control_stop_other:'stop autres scripts',procedures_definition:'blocs personnalisés',procedures_call:'blocs personnalisés',sensing_of:'… de (lutin)',sensing_coloristouchingcolor:'couleur touche couleur'};
function sbLabel(op){if(SB_NAMES[op])return SB_NAMES[op];if(op.startsWith('data_')&&op.includes('list'))return 'listes';if(op.startsWith('pen_'))return 'stylo';if(op.startsWith('music_'))return 'musique (extension)';if(op.startsWith('sound_')&&/effect|pitch|pan/.test(op))return 'effets sonores';return op;}
function hexNear(h){h=String(h||'#000000');return /^#[0-9a-f]{6}$/i.test(h)?h.toLowerCase():'#000000';}
function convertTarget(t,ctx){const B=t.blocks||{},miss=ctx.miss;
const prim=(arr,num)=>{if(!Array.isArray(arr))return null;const k=arr[0],v=arr[1];if(k>=4&&k<=8)return {shadow:{type:'math_number',fields:{NUM:toNum(v)}}};if(k===9)return null;if(k===10)return num&&String(v).trim()!==''&&isFinite(Number(v))?{shadow:{type:'math_number',fields:{NUM:Number(v)}}}:{shadow:{type:'text',fields:{TEXT:String(v)}}};
if(k===12)return {block:{type:'variables_get',id:newId('b'),fields:{VAR:{id:ctx.varId(v,arr[2])}}}};if(k===11)return {shadow:{type:'text',fields:{TEXT:String(v)}}};return null;};
const input=(b,name,boolean)=>{const inp=b.inputs&&b.inputs[name];if(!inp)return null;const main=inp[1],sh=inp.length>2?inp[2]:null;let res={};
const fromRef=ref=>{if(ref==null)return null;if(Array.isArray(ref))return prim(ref,true);const blk=B[ref];if(!blk)return null;if(blk.shadow&&blk.opcode==='math_number'||blk.shadow&&/^math_/.test(blk.opcode))return {shadow:{type:'math_number',fields:{NUM:toNum((blk.fields.NUM||[0])[0])}}};
if(blk.shadow&&blk.opcode==='text')return {shadow:{type:'text',fields:{TEXT:String((blk.fields.TEXT||[''])[0])}}};const c=conv(ref);return c?{block:c}:null;};
const m=fromRef(main);if(m){if(m.block)res.block=m.block;if(m.shadow)res.shadow=m.shadow;}if(sh!=null&&!res.shadow&&!boolean){const s2=fromRef(sh);if(s2&&s2.shadow)res.shadow=s2.shadow;}
if(!res.block&&!res.shadow&&!boolean)res.shadow={type:'math_number',fields:{NUM:0}};return res.block||res.shadow?res:null;};
const menuVal=(b,inName,field)=>{const inp=b.inputs&&b.inputs[inName];if(!inp)return '';const ref=inp[1],blk=typeof ref==='string'?B[ref]:null;if(blk&&blk.fields){const f=blk.fields[field]||Object.values(blk.fields)[0];return f?f[0]:'';}return '';};
const target=v=>v==='_mouse_'||v==='_random_'||v==='_edge_'?v:(ctx.spriteId[v]||'_mouse_');
function conv(id){const b=B[id];if(!b||Array.isArray(b))return null;const m=SB_MAP[b.opcode];if(!m){if(!SB_SKIP.has(b.opcode))miss[sbLabel(b.opcode)]=(miss[sbLabel(b.opcode)]||0)+1;return null;}
const [type,ins,special]=m,out={type,id:newId('b'),fields:{},inputs:{}};ctx.count++;
Object.keys(ins||{}).forEach(sn=>{const vn=ins[sn];if(sn.startsWith('SUBSTACK')){const first=b.inputs&&b.inputs[sn]&&b.inputs[sn][1];const st=first?chainFrom(first):null;if(st)out.inputs[vn]={block:st};return;}
const r=input(b,sn,vn==='COND'||(['sc_and','sc_or','sc_not'].includes(type)));if(r)out.inputs[vn]=r;});
if(special==='key')out.fields.KEY=SB_KEYS[(b.fields.KEY_OPTION||['space'])[0]]||String((b.fields.KEY_OPTION||['a'])[0]).toLowerCase();
else if(special==='menukey'){const v=menuVal(b,'KEY_OPTION','KEY_OPTION');out.fields.KEY=SB_KEYS[v]||String(v||'a').toLowerCase();}
else if(special==='recv'){const v=(b.fields.BROADCAST_OPTION||['message1'])[0];ctx.msg(v);out.fields.MSG=v;}
else if(special==='bcast'){const inp=b.inputs.BROADCAST_INPUT||[];let v='message1';if(Array.isArray(inp[1]))v=inp[1][1];else if(B[inp[1]]&&B[inp[1]].fields&&B[inp[1]].fields.BROADCAST_OPTION)v=B[inp[1]].fields.BROADCAST_OPTION[0];ctx.msg(v);out.fields.MSG=v;}
else if(special==='rot')out.fields.STYLE=SB_ROT[(b.fields.STYLE||['all around'])[0]]||'all';
else if(special==='stop')out.fields.WHAT=(b.fields.STOP_OPTION||['all'])[0]==='all'?'all':'this';
else if(special==='color'){const inp=b.inputs.COLOR||[];const h=hexNear(Array.isArray(inp[1])?inp[1][1]:'#000000');ctx.color(h);out.fields.COLOR=h;}
else if(special==='var'){const f=b.fields.VARIABLE||['variable',''];out.fields.VAR={id:ctx.varId(f[0],f[1])};}
else if(special&&special.startsWith('menu:')){const [,inName,field]=special.split(':'),v=menuVal(b,inName,inName==='SOUND_MENU'?'SOUND_MENU':inName);out.fields[field]=field==='TARGET'?target(v):v;}
if(!Object.keys(out.fields).length)delete out.fields;if(!Object.keys(out.inputs).length)delete out.inputs;return out;}
function chainFrom(id){let first=null,last=null,cur=id;while(cur){const b=B[cur];if(!b)break;const c=conv(cur);if(c){if(last)last.next={block:c};else first=c;last=c;}cur=b.next;}return first;}
const tops=[];Object.keys(B).forEach(id=>{const b=B[id];if(Array.isArray(b)||!b.topLevel)return;
if(/^event_|^control_start/.test(b.opcode)&&!SB_MAP[b.opcode]){miss[sbLabel(b.opcode)]=(miss[sbLabel(b.opcode)]||0)+1;return;}
const c=chainFrom(id);if(c){c.x=Math.round((b.x||0)*0.9);c.y=Math.round((b.y||0)*0.9);tops.push(c);ctx.scripts++;}});
return tops.length?{blocks:{languageVersion:0,blocks:tops}}:null;}
async function importSb3(buf,fileName){if(!window.DecompressionStream)throw new Error('Navigateur trop ancien pour lire les fichiers .sb3 (utilise Chrome, Edge ou Firefox récents).');
const z=await unzip(buf),raw=await z.get('project.json');if(!raw)throw new Error('project.json absent');const pj=JSON.parse(new TextDecoder().decode(raw));if(!pj.targets)throw new Error('format Scratch 2 non pris en charge');
const stage=pj.targets.find(t=>t.isStage)||{costumes:[],variables:{},broadcasts:{}},sprites=pj.targets.filter(t=>!t.isStage).sort((a,b)=>(a.layerOrder||0)-(b.layerOrder||0));
const asset=async(c,kind)=>{const f=c.md5ext||(c.assetId+'.'+c.dataFormat),bytes=await z.get(f);if(!bytes)return null;const fmt=(c.dataFormat||f.split('.').pop()).toLowerCase();
if(kind==='sound'){if(fmt==='wav'){const dec=decodeAdpcm(bytes);if(dec)return {pcm:dec};}return {src:toDataURL(bytes,fmt==='mp3'?'audio/mpeg':'audio/wav')};}
return {src:toDataURL(bytes,fmt==='svg'?'image/svg+xml':fmt==='png'?'image/png':fmt==='jpg'||fmt==='jpeg'?'image/jpeg':'image/'+fmt)};};
const ctx={miss:{},count:0,scripts:0,vars:[],vals:{},msgs:new Set(),colors:new Set(),spriteId:{},
varId(name,sid){let v=ctx.vars.find(x=>x.sid===sid&&sid)||ctx.vars.find(x=>x.name===name);if(!v){v={id:newId('v'),name,sid};ctx.vars.push(v);}return v.id;},msg(m){ctx.msgs.add(m);},color(h){ctx.colors.add(h);}};
Object.values(stage.broadcasts||{}).forEach(m=>ctx.msgs.add(m));
[stage].concat(sprites).forEach(t=>Object.keys(t.variables||{}).forEach(sid=>{const [name,val]=t.variables[sid];const id=ctx.varId(name,sid);ctx.vals[id]=val;}));
const out={sprites:[],backdrops:[],backdrop:stage.currentCostume||0};sprites.forEach(t=>{ctx.spriteId[t.name]=newId('s');});
for(const c of stage.costumes||[]){const a=await asset(c,'image');if(a)out.backdrops.push(mkCostume(c.name,a.src,W,H));}
if(!out.backdrops.length)out.backdrops.push(mkCostume('Blanc',svgURL(LIB_BACKDROPS[0][1]),W,H));
const mkSounds=async t=>{const l=[];for(const s of t.sounds||[]){const a=await asset(s,'sound');if(!a)continue;if(a.pcm){l.push({name:s.name,src:wavFromPcm(a.pcm)});}else l.push({name:s.name,src:a.src});}return l;};
for(const t of sprites){const sp={id:ctx.spriteId[t.name],name:t.name,x:t.x||0,y:t.y||0,dir:normDir(t.direction===undefined?90:t.direction),size:t.size||100,visible:t.visible!==false,rot:SB_ROT[t.rotationStyle]||'all',costume:t.currentCostume||0,costumes:[],sounds:await mkSounds(t),volume:t.volume===undefined?100:t.volume,blocks:null};
for(const c of t.costumes||[]){const a=await asset(c,'image');if(!a)continue;const res=c.bitmapResolution||1,co=mkCostume(c.name,a.src);co.res=res;co.rx=(c.rotationCenterX||0)/res;co.ry=(c.rotationCenterY||0)/res;co.hasCenter=c.rotationCenterX!==undefined;sp.costumes.push(co);}
if(!sp.costumes.length)sp.costumes.push(mkCostume('vide',svgURL(S(2,2,''))));sp.costume=Math.min(sp.costume,sp.costumes.length-1);sp.blocks=convertTarget(t,ctx);out.sprites.push(sp);}
// les scripts de la scène Scratch vont dans un lutin invisible « Scène (scripts) »
const stBlocks=convertTarget(stage,ctx);if(stBlocks){out.sprites.push({id:newId('s'),name:'Scène (scripts)',x:0,y:0,dir:90,size:100,visible:false,rot:'all',costume:0,costumes:[mkCostume('vide',svgURL(S(2,2,'')))],sounds:await mkSounds(stage),volume:100,blocks:stBlocks});}
if(!out.sprites.length)out.sprites.push(newSprite(LIB_SPRITES[0]));
const varsDecl=ctx.vars.map(v=>({id:v.id,name:v.name}));out.sprites.forEach(s=>{if(s.blocks)s.blocks.variables=varsDecl.map(v=>({name:v.name,id:v.id}));});
stopAll();project={sprites:out.sprites,backdrops:out.backdrops,backdrop:Math.min(out.backdrop,out.backdrops.length-1),vars:varsDecl,messages:ctx.msgs.size?[...ctx.msgs]:['message1'],colors:[...ctx.colors]};
values={};Object.keys(ctx.vals).forEach(id=>{values[id]=ctx.vals[id];});cur=project.sprites[0].id;loadAll();loadCurrent();tab='sprites';renderPanel();render();
const missList=Object.keys(ctx.miss);statusFn('Projet Scratch « '+fileName+' » ouvert : '+out.sprites.length+' lutin(s), '+ctx.scripts+' script(s), '+ctx.count+' blocs.'+(missList.length?' Non pris en charge (blocs ignorés) : '+missList.join(', ')+'.':' Tous les blocs ont été traduits.'));
return {miss:ctx.miss,count:ctx.count,scripts:ctx.scripts};}
function wavFromPcm(p){const x=p.samples,n=x.length,b=new ArrayBuffer(44+n*2),v=new DataView(b),w=(o,s)=>{for(let i=0;i<s.length;i++)v.setUint8(o+i,s.charCodeAt(i));};w(0,'RIFF');v.setUint32(4,36+n*2,true);w(8,'WAVEfmt ');v.setUint32(16,16,true);v.setUint16(20,1,true);v.setUint16(22,1,true);v.setUint32(24,p.rate,true);v.setUint32(28,p.rate*2,true);v.setUint16(32,2,true);v.setUint16(34,16,true);w(36,'data');v.setUint32(40,n*2,true);
for(let i=0;i<n;i++)v.setInt16(44+i*2,Math.max(-1,Math.min(1,x[i]))*32767,true);return toDataURL(new Uint8Array(b),'audio/wav');}

// ---------- enregistrer / ouvrir ----------
function projectData(){saveCurrent();return {format:'vaublocks-scene',version:1,current:cur,colors:project.colors||[],values,backdrop:project.backdrop,messages:project.messages,vars:project.vars,
backdrops:project.backdrops.map(c=>({name:c.name,src:c.src})),sprites:project.sprites.map(s=>({id:s.id,name:s.name,x:s.x,y:s.y,dir:s.dir,size:s.size,visible:s.visible,rot:s.rot,costume:s.costume,blocks:s.blocks,volume:s.volume,sounds:(s.sounds||[]).map(x=>x.id?{name:x.name,id:x.id}:{name:x.name,src:x.src}),costumes:s.costumes.map(c=>({name:c.name,src:c.src,w:c.w,h:c.h,res:c.res,rx:c.rx,ry:c.ry,hasCenter:c.hasCenter}))}))};}
function exportProject(){const data=projectData();
const blob=new Blob([JSON.stringify(data)],{type:'application/json'}),a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=(curSprite().name||'projet')+'-scene.vaub';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000);statusFn('Projet enregistré dans tes téléchargements (fichier .vaub).');}
function importProject(file){if(/\.sb3$/i.test(file.name)){statusFn('Ouverture du projet Scratch…');file.arrayBuffer().then(b=>importSb3(b,file.name)).catch(e=>{console.error(e);statusFn('Impossible d’ouvrir ce fichier Scratch : '+(e.message||e));});return;}const rd=new FileReader();rd.onload=()=>{try{loadData(JSON.parse(rd.result));statusFn('Projet « '+file.name+' » ouvert.');}catch(e){statusFn('Ce fichier n’est pas un projet de scène VAUBLOCKS (.vaub).');}};rd.readAsText(file);}
function loadData(d){if(!d||d.format!=='vaublocks-scene')throw new Error('format');stopAll();
project={sprites:d.sprites.map(s=>Object.assign({volume:100,sounds:[]},s,{costumes:s.costumes.map(c=>Object.assign(mkCostume(c.name,c.src,c.w,c.h),{res:c.res,rx:c.rx,ry:c.ry,hasCenter:c.hasCenter}))})),backdrops:d.backdrops.map(c=>mkCostume(c.name,c.src,W,H)),backdrop:d.backdrop||0,vars:d.vars||[],messages:d.messages&&d.messages.length?d.messages:['message1'],colors:d.colors||[]};
cur=spr(d.current)?d.current:project.sprites[0].id;values=d.values||{};loadAll();if(active)loadCurrent();renderPanel();render();}

// ---------- styles du mode Scène ----------
const CSS=`
#scenePanel.sc-full{position:fixed;inset:0;z-index:950;border-radius:0;margin:0;display:flex;flex-direction:column;background:#1f1a17}#scenePanel.sc-full>h2{border-radius:0}#scenePanel.sc-full>h2 .sc-xy{margin-right:4px}#scenePanel>h2 .sc-fullbtn{margin-left:12px;padding:5px 10px;font-size:16px;line-height:1;background:#fff;border:1px solid #e2d9cf}#scenePanel>h2 .sc-fullbtn:hover{border-color:#008e96;color:#006a70}
#scenePanel.sc-full .stage-bar{background:#fff}#scenePanel.sc-full .stage{margin:12px auto;aspect-ratio:auto;box-shadow:0 8px 30px rgba(0,0,0,.45)}.stage-bar .sc-fullbtn{padding:6px 10px;font-size:16px;line-height:1}
#stage canvas{display:block;width:100%;height:100%;cursor:default;outline:none;background:#fff}
.stage-bar{flex-wrap:wrap;row-gap:6px}.stage-bar button{white-space:nowrap}.stage-bar .sc-io{margin-left:auto}
.sc-script-on{filter:drop-shadow(0 0 2px #ffb300) drop-shadow(0 0 4px #ffc400)}
.stage-bar .sc-running{box-shadow:0 0 0 3px #b8ebe9}#scenePanel>h2 .sc-xy{font:12px 'Fira Sans',sans-serif;color:var(--muted);margin-left:auto;font-variant-numeric:tabular-nums;white-space:nowrap}
.stage-bar .sc-io{display:flex;gap:6px}.stage-bar .sc-io button{padding:7px 10px;font-size:12.5px}
.sc-dir{position:fixed;z-index:940;width:176px;padding:12px 12px 8px;background:#fff;border:1px solid #d9d2ca;border-radius:14px;box-shadow:0 10px 28px rgba(40,30,20,.22);display:flex;flex-direction:column;align-items:center;gap:8px}.sc-dir[hidden]{display:none}
.sc-dial{width:150px;height:150px;cursor:grab;touch-action:none}.sc-dial:active{cursor:grabbing}.sc-dial .fond{fill:#eaf7f6;stroke:#b8ebe9}.sc-dial .part{fill:#008e96;fill-opacity:.22}.sc-dial .traits line{stroke:#9cc9cb;stroke-width:1.5}.sc-dial .main line{stroke:#008e96;stroke-width:2}.sc-dial .main circle{fill:#008e96}.sc-dial .main path{fill:#fff}
.sc-rots{display:flex;gap:4px}.sc-rots button{width:44px;height:36px;padding:0;display:grid;place-items:center;background:#f6f1eb;border:1px solid transparent}.sc-rots svg{width:22px;height:22px;fill:none;stroke:#6b5d55;stroke-width:1.9;stroke-linejoin:round;stroke-linecap:round}.sc-rots button[aria-checked=true]{background:#d9f1f0;border-color:#008e96}.sc-rots button[aria-checked=true] svg{stroke:#006a70}.sc-rot-nom{margin:0;font-size:12px;color:var(--muted)}
#spritesBody{padding:10px 12px 12px;display:flex;flex-direction:column;gap:8px;position:relative}
.sc-props{display:flex;flex-wrap:wrap;gap:6px 10px;align-items:center;background:#faf6f1;border-radius:10px;padding:8px 10px}
.sc-props label{display:inline-flex;align-items:center;gap:5px;margin:0;font-size:12px;color:var(--muted)}
.sc-props input{width:58px;padding:4px 6px;border:1px solid #d8d1ca;border-radius:6px;font:13px 'Fira Sans',sans-serif;color:var(--ink)}.sc-props input[data-prop=name]{width:104px;font-weight:600}.sc-props input[type=checkbox]{width:auto}
.sc-tabs{display:flex;gap:4px;border-bottom:2px solid #eee6dd;margin:-2px -2px 2px}.sc-tab{flex:1;padding:8px 6px;border-radius:10px 10px 0 0;background:#f6f1eb;font:600 13px 'Fira Sans',sans-serif;color:#6b5d55;border:0;margin-bottom:-2px;border-bottom:3px solid transparent}
.sc-tab small{font-weight:600;color:#a0948c;font-size:11px}.sc-tab.on{background:#fff;color:var(--ink)}.sc-tab-sprites.on{border-bottom-color:#008e96}.sc-tab-backdrops.on{border-bottom-color:#7cb342}.sc-tab-sounds.on{border-bottom-color:#c2549f}
.sc-pane{display:flex;flex-direction:column;gap:8px;padding:10px;border-radius:0 0 12px 12px}.sc-pane-sprites{background:#f3fafa}.sc-pane-backdrops{background:#f5faef}.sc-pane-sounds{background:#fdf5fa}
.sc-sub{font:600 13px Asap,'Fira Sans',sans-serif;color:#2f2420;margin-top:2px}.sc-sub-row{display:flex;align-items:center;gap:8px}.sc-sub-row select{width:auto;padding:4px 8px;font-size:13px}.sc-hint{font-size:12px;color:var(--muted);margin:0}
.sc-grid-bd .sc-th>button:first-child,.sc-grid-bd .sc-add{width:96px;height:84px}.sc-grid-bd .sc-th img{max-width:84px;max-height:56px;border-radius:4px}.sc-lib-cat{flex:1 0 100%;font:600 12px 'Fira Sans',sans-serif;color:#9c3b7e;text-transform:uppercase;letter-spacing:.04em;margin-top:4px}
.sc-cols{display:grid;grid-template-columns:1fr 1fr;gap:10px}.sc-title{font:600 13px Asap,'Fira Sans',sans-serif;color:#2f2420;margin:2px 0 4px}
.sc-grid{display:flex;flex-wrap:wrap;gap:6px}.sc-th{position:relative}
.sc-th>button:first-child,.sc-add{width:70px;height:70px;padding:4px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;background:#fff;border:1.5px solid #e2d9cf;border-radius:10px;font-size:11px;font-weight:600;color:var(--ink)}
.sc-th img{max-width:56px;max-height:40px;object-fit:contain}.sc-th span,.sc-add span{max-width:62px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.sc-th.on>button:first-child{border-color:#008e96;background:#eaf7f6;box-shadow:0 0 0 2px #b8ebe9}
.sc-add{border-style:dashed;color:#006a70;font-size:20px;background:#f7fbfb}.sc-add span{font-size:11px}
.sc-del{position:absolute;top:-6px;right:-6px;width:20px;height:20px;padding:0;border-radius:50%;border:1px solid #d9d2ca;background:#fff;color:#8a7b72;font-size:10px;display:none}.sc-th:hover .sc-del,.sc-th.on .sc-del{display:block}.sc-del:hover{background:#fdecea;color:#c62828}
.sc-lib{position:relative;z-index:30;margin:6px 0;background:#fff;border:1px solid #d9d2ca;border-radius:12px;box-shadow:0 10px 28px rgba(40,30,20,.2);padding:10px}
.sc-lib-head{display:flex;justify-content:space-between;align-items:center;margin-bottom:8px}.sc-lib-head button{padding:4px 9px}
.sc-sounds{display:flex;flex-wrap:wrap;gap:6px}.sc-snd{display:inline-flex;align-items:center;gap:4px;background:#fdf0f7;border:1px solid #efc9df;border-radius:999px;padding:3px 4px;font-size:12.5px;font-weight:600}
.sc-snd span{padding:0 2px}.sc-play{width:26px;height:26px;padding:0;border-radius:50%;background:#c2549f;color:#fff;font-size:11px}.sc-x{width:22px;height:22px;padding:0;border-radius:50%;background:#fff;color:#8a7b72;font-size:10px;border:1px solid #e5d6de}
.sc-snd-add{padding:4px 8px;background:none;font-size:12.5px;color:var(--ink)}.sc-snd-add b{color:#9c3b7e}.sc-add-snd{width:auto;height:auto;flex-direction:row;padding:6px 12px;font-size:12.5px;border-radius:999px}.sc-lib-note{font-size:12px;color:var(--muted);margin:0 0 8px}
@media(max-width:560px){.sc-cols{grid-template-columns:1fr}}`;

// ---------- API utilisée par index.html ----------
window.VBScene={
init(o){ws=o.ws;statusFn=o.status||statusFn;try{defineBlocks();}catch(e){console.error(e);}project=defaultProject();cur=project.sprites[0].id;
const st=document.createElement('style');st.textContent=CSS;document.head.appendChild(st);
ui.stage=o.stage;ui.stage.innerHTML='';ui.cv=document.createElement('canvas');ui.scale=2;ui.cv.width=W*ui.scale;ui.cv.height=H*ui.scale;ui.cv.tabIndex=0;ui.cv.setAttribute('aria-label','Scène');ui.stage.appendChild(ui.cv);ui.ctx=ui.cv.getContext('2d');
ui.flag=o.flag;ui.xy=o.xy;
// grand écran : la scène occupe toute la fenêtre (bouton ⛶ ou touche Échap pour revenir)
if(o.full){const panel=ui.stage.closest('.panel');o.full.onclick=()=>toggleFull();document.addEventListener('keydown',e=>{if(e.key==='Escape'&&panel.classList.contains('sc-full'))toggleFull(false);});
window.addEventListener('resize',()=>{if(panel.classList.contains('sc-full'))sizeFull();});
function sizeFull(){ui.stage.style.width='10px';ui.stage.style.height='10px';const h=window.innerHeight-ui.stage.getBoundingClientRect().top-12,w=window.innerWidth-24,k=Math.min(w/W,h/H);ui.stage.style.width=Math.floor(W*k)+'px';ui.stage.style.height=Math.floor(H*k)+'px';}
function toggleFull(on){on=on===undefined?!panel.classList.contains('sc-full'):on;panel.classList.toggle('sc-full',on);document.body.classList.toggle('ws-lock',on);o.full.textContent=on?'🗗':'⛶';o.full.title=on?'Quitter le grand écran (Échap)':'Scène en grand écran';o.full.setAttribute('aria-pressed',on);
if(on)sizeFull();else{ui.stage.style.width='';ui.stage.style.height='';}ui.cv.focus();}}ui.body=o.panel;ui.file=document.createElement('input');ui.file.type='file';ui.file.accept='image/png,image/jpeg,image/gif,image/svg+xml,image/webp';ui.file.hidden=true;document.body.appendChild(ui.file);
ui.file.addEventListener('change',()=>importFile(ui.file.dataset.kind,ui.file.files[0]));
const pf=document.createElement('input');pf.type='file';pf.accept='.vaub,.sb3,application/json';pf.hidden=true;document.body.appendChild(pf);pf.addEventListener('change',()=>{if(pf.files[0])importProject(pf.files[0]);pf.value='';});
o.flag.disabled=false;o.stop.disabled=false;o.flag.onclick=greenFlag;o.stop.onclick=stopAll;if(o.save)o.save.onclick=exportProject;if(o.open)o.open.onclick=()=>pf.click();
ui.body.addEventListener('click',panelClick);ui.body.addEventListener('focusin',e=>{if(e.target.dataset&&e.target.dataset.prop==='dir')openDir(e.target);});ui.body.addEventListener('click',e=>{if(e.target.dataset&&e.target.dataset.prop==='dir')openDir(e.target);});ui.body.addEventListener('input',propChange);ui.body.addEventListener('change',propChange);
bindStage();loadAll();renderPanel();render();return this;},
toolbox,
setGrove(g){grove=g;},
enter(){active=true;loadCurrent();renderPanel();render();ensureLoop();setTimeout(()=>{if(ac())project.sprites.forEach(sp=>(sp.sounds||[]).forEach(bufferOf));},300);},
data(){return active?projectData():null;},
load(d){loadData(d);},
leave(){saveCurrent();stopAll();active=false;keys.clear();},
reset(){stopAll();project=defaultProject();cur=project.sprites[0].id;values={};loadAll();loadCurrent();renderPanel();render();},
// un clic sur un groupe de blocs l'exécute (un 2e clic l'arrête), comme dans Scratch
onWsEvent(e){if(!active)return;if(!e.isUiEvent){dirty=true;if(e.type===Blockly.Events.VAR_CREATE||e.type===Blockly.Events.VAR_RENAME||e.type===Blockly.Events.VAR_DELETE){saveCurrent();render();}return;}
if(e.type===Blockly.Events.CLICK&&e.targetType==='block'&&e.blockId){const blk=ws.getBlockById(e.blockId);if(!blk)return;const root=blk.getRootBlock(),key='clic:'+root.id,old=threads.find(t=>t.key===key&&!t.done);
if(old){old.done=true;threads=threads.filter(t=>!t.done);updateRunning();return;}
let json;try{json=Blockly.serialization.blocks.save(root,{addNextBlocks:true});}catch(err){return;}if(root.outputConnection){statusFn('Valeur : '+fmt(ev(curSprite(),json)));return;}
startThread(curSprite(),key,HATS.includes(json.type)?json.next&&json.next.block:json,true,root.id);ensureLoop();updateRunning();}},
// accès pour les tests automatiques
_test:{importSb3:(b,n)=>importSb3(b,n),dirty:()=>{dirty=true;},project:()=>project,greenFlag,stopAll,step,render,keys,mouse,touchingColor,touchingSprite,values:()=>values,select:selectSprite,cur:()=>cur,addFromLib}
};
})();
