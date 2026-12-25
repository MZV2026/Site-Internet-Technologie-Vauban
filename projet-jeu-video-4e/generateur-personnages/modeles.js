// Personnages de départ, rangés par univers. Les propriétés absentes prennent la valeur de BASE.
const BASE={espece:'humain',peau:'#f2c29b',coupe:'courts',cheveux:'#5b3a24',visage:'rien',tenue:'tshirt',haut:'#2f86d6',bas:'#39466b',cChaussures:'#4a3428',coiffe:'aucun',cCoiffe:'#c58b4a',dos:'aucun',objet:'aucun',cAccessoire:'#d9483b'};
const MODELES={
jungle:{nom:'🌴 Jungle',l:{
 'Exploratrice':{coupe:'longs',cheveux:'#7a3e1d',haut:'#d8b36a',bas:'#6b7a3a',coiffe:'aventurier',cCoiffe:'#b07a3f',dos:'sac',cAccessoire:'#8c3b2a'},
 'Explorateur':{peau:'#8d5a3b',cheveux:'#22181c',haut:'#e4d3a4',bas:'#7a5b35',coiffe:'aventurier',cCoiffe:'#6e5638',objet:'torche',cAccessoire:'#2f7d5b'},
 'Gardien du temple':{espece:'robot',peau:'#8d9a7c',haut:'#6f7d60',bas:'#c9a33a',tenue:'armure',cAccessoire:'#ffb52e'},
 'Monstre des plantes':{espece:'monstre',peau:'#4fae4a',cheveux:'#f0d9a0'}}},
espace:{nom:'🚀 Espace',l:{
 'Astronaute':{coupe:'courts',tenue:'combi',haut:'#eef2f7',bas:'#f07b2d',coiffe:'astro',cCoiffe:'#f07b2d',dos:'sac',cAccessoire:'#aab6c6'},
 'Pilote':{peau:'#6f432b',cheveux:'#17131a',coupe:'frises',tenue:'combi',haut:'#3566c9',bas:'#ffd166'},
 'Robot':{espece:'robot',peau:'#c9d3df',tenue:'combi',haut:'#7f91a8',bas:'#33d6c5',cAccessoire:'#33d6c5'},
 'Extraterrestre':{peau:'#7ddc6f',coupe:'aucun',tenue:'tunique',haut:'#7b4fd0',bas:'#ffd166',cChaussures:'#3b2a66',coiffe:'antennes',cCoiffe:'#ff5fa2'}}},
chateau:{nom:'🏰 Château',l:{
 'Chevalier':{tenue:'armure',haut:'#aeb9c8',bas:'#6d7788',coiffe:'chevalier',cCoiffe:'#aeb9c8',objet:'epee',cAccessoire:'#d9483b'},
 'Reine':{peau:'#a86d47',coupe:'longs',cheveux:'#2b1a17',tenue:'robe',haut:'#b0307a',bas:'#ffd166',coiffe:'couronne',cCoiffe:'#ffd166'},
 'Roi':{visage:'barbe',cheveux:'#8a4b22',tenue:'tunique',haut:'#7a2333',bas:'#e0b23c',coiffe:'couronne',cCoiffe:'#ffd166',dos:'cape',cAccessoire:'#c22f3d'},
 'Magicien':{visage:'barbe',cheveux:'#e6e9ef',tenue:'robe',haut:'#3f4fb8',bas:'#ffd166',coiffe:'sorcier',cCoiffe:'#3f4fb8',objet:'baton',cAccessoire:'#ffd166'}}},
egypte:{nom:'🏜️ Égypte',l:{
 'Pharaon':{peau:'#b9794a',tenue:'tunique',haut:'#f4ead2',bas:'#e0b23c',cChaussures:'#c99a3a',coiffe:'pharaon',cCoiffe:'#e0b23c',cAccessoire:'#2a5fa8'},
 'Archéologue':{coupe:'couettes',cheveux:'#c4682a',haut:'#5f9c8f',bas:'#a7814f',coiffe:'aventurier',cCoiffe:'#d8b985',visage:'lunettes',objet:'torche',cAccessoire:'#7a4a2a'},
 'Momie':{peau:'#e8dfc4',coupe:'aucun',haut:'#d9cda9',bas:'#a99968',tenue:'bandes',cChaussures:'#d9cda9'}}},
manoir:{nom:'👻 Manoir hanté',l:{
 'Fantôme':{espece:'fantome',peau:'#eef3ff'},
 'Enquêtrice':{coupe:'courts',cheveux:'#2a1d2e',visage:'lunettes',tenue:'tunique',haut:'#8a6f4d',bas:'#4b3a2a',objet:'torche'},
 'Ombre à capuche':{peau:'#cbd3c0',coupe:'aucun',tenue:'robe',haut:'#4b3a78',bas:'#a58be0',coiffe:'capuche',cCoiffe:'#4b3a78',objet:'baton',cAccessoire:'#7ef0c8'},
 'Monstre':{espece:'monstre',peau:'#8f5bd6',cheveux:'#ffd166'}}},
ocean:{nom:'🌊 Océan',l:{
 'Pirate':{peau:'#d99a6c',visage:'bandeau',cheveux:'#3a2418',tenue:'tshirt',haut:'#e9e4d8',bas:'#2b3a67',coiffe:'pirate',cCoiffe:'#d9483b',objet:'epee'},
 'Capitaine':{visage:'moustache',cheveux:'#5a3018',tenue:'tunique',haut:'#23407a',bas:'#ffd166',coiffe:'aventurier',cCoiffe:'#23305a',cAccessoire:'#ffd166'},
 'Créature marine':{espece:'monstre',peau:'#2fb5c4',cheveux:'#ff8f6b'}}},
ville:{nom:'🏙️ Ville',l:{
 'Joueuse':{peau:'#6f432b',coupe:'frises',cheveux:'#1d1518',haut:'#ff7a59',bas:'#2d4a7c',cChaussures:'#f4f7fb'},
 'Livreur':{cheveux:'#d9a441',haut:'#2fae6f',bas:'#3b4252',coiffe:'casquette',cCoiffe:'#2fae6f',dos:'sac',cAccessoire:'#ffd166'},
 'Justicière':{peau:'#c98d62',coupe:'longs',cheveux:'#2a1a20',visage:'masque',tenue:'tunique',haut:'#5636b0',bas:'#ffd166',dos:'cape',cAccessoire:'#e63f6d'},
 'Robot ménager':{espece:'robot',peau:'#ffd166',tenue:'tshirt',haut:'#e8eef5',bas:'#6b7a90',cAccessoire:'#7ef0ff'}}}
};
if(typeof module!=='undefined')module.exports={BASE,MODELES};
