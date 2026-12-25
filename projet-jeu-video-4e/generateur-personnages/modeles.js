// Personnages de départ, rangés par univers. Les propriétés absentes prennent la valeur de BASE.
const BASE={espece:'humain',peau:'#f2c29b',coupe:'courts',cheveux:'#5b3a24',visage:'rien',tenue:'tshirt',haut:'#2f86d6',bas:'#39466b',cChaussures:'#4a3428',coiffe:'aucun',cCoiffe:'#c58b4a',dos:'aucun',objet:'aucun',cAccessoire:'#d9483b',yeux:'ronds',cYeux:'#3b82d6',silhouette:'ronde',trait:'noir',rendu:'couleurs'};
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
 'Robot ménager':{espece:'robot',peau:'#ffd166',tenue:'tshirt',haut:'#e8eef5',bas:'#6b7a90',cAccessoire:'#7ef0ff'}}},
sport:{nom:'⚽ Sport',l:{
 'Footballeuse':{peau:'#d99a6c',coupe:'couettes',cheveux:'#3a2418',tenue:'sport',haut:'#e23b4e',bas:'#ffffff',cChaussures:'#22181c',objet:'ballon',cAccessoire:'#f4f7fb'},
 'Basketteur':{peau:'#6f432b',cheveux:'#17131a',tenue:'sport',haut:'#ffb52e',bas:'#5636b0',cChaussures:'#f4f7fb',coiffe:'serretete',cCoiffe:'#5636b0',objet:'ballon',cAccessoire:'#e8792b'},
 'Tenniswoman':{coupe:'longs',cheveux:'#d9a441',tenue:'sport',haut:'#f4f7fb',bas:'#2fae8f',cChaussures:'#f4f7fb',coiffe:'serretete',cCoiffe:'#2fae8f'},
 'Skateur':{cheveux:'#a4592a',haut:'#33b1d6',bas:'#39466b',cChaussures:'#e23b4e',coiffe:'casquette',cCoiffe:'#e23b4e',cAccessoire:'#ffd166'}}},
militaire:{nom:'🎖️ Militaire',l:{
 'Soldat':{cheveux:'#3a2418',tenue:'camouflage',haut:'#6f8050',bas:'#4a4a32',coiffe:'militaire',cCoiffe:'#66774a',dos:'sac',cAccessoire:'#57613c'},
 'Éclaireuse':{peau:'#8d5a3b',coupe:'longs',cheveux:'#22181c',tenue:'camouflage',haut:'#c2a771',bas:'#8a7043',coiffe:'militaire',cCoiffe:'#b89c66',objet:'jumelles',cAccessoire:'#4a4f3a'},
 'Pilote de chasse':{peau:'#d99a6c',coupe:'courts',visage:'lunettes',tenue:'combi',haut:'#5b6b52',bas:'#2c3345',coiffe:'audio',cCoiffe:'#2c3345',cAccessoire:'#d9483b'},
 'Officier':{visage:'moustache',cheveux:'#6b5b4d',tenue:'uniforme',haut:'#4f6085',bas:'#3a4766',cChaussures:'#1f232e',coiffe:'kepi',cCoiffe:'#4f6085',objet:'talkie',cAccessoire:'#3b4252'}}},
japon:{nom:'🥷 Japon',l:{
 'Samouraï':{tenue:'kimono',haut:'#a92f3a',bas:'#2c3345',cChaussures:'#8a5a33',coiffe:'kabuto',cCoiffe:'#8f2632',objet:'katana',cAccessoire:'#ffd166'},
 'Ninja':{tenue:'kimono',haut:'#39415a',bas:'#39415a',cChaussures:'#2c3345',coiffe:'ninja',cCoiffe:'#39415a',objet:'katana',cAccessoire:'#e23b4e'},
 'Guerrière':{coupe:'longs',cheveux:'#1d1518',tenue:'kimono',haut:'#4f8f8b',bas:'#e9e4d8',cChaussures:'#8a5a33',coiffe:'serretete',cCoiffe:'#f4f7fb',objet:'baton',cAccessoire:'#e59ab5'}}},
musique:{nom:'🎸 Musique',l:{
 'Rockeuse':{coupe:'crete',cheveux:'#ff4f9a',tenue:'blouson',haut:'#343b52',bas:'#5c3f94',cChaussures:'#1f232e',objet:'guitare',cAccessoire:'#e23b4e'},
 'DJ':{peau:'#8d5a3b',cheveux:'#17131a',visage:'lunettes',haut:'#7b4fd0',bas:'#2f3a55',cChaussures:'#f4f7fb',coiffe:'audio',cCoiffe:'#f4f7fb',cAccessoire:'#33d6c5'},
 'Chanteur':{peau:'#d99a6c',coupe:'frises',cheveux:'#5b3a24',tenue:'blouson',haut:'#e0a92e',bas:'#343b52',cChaussures:'#e23b4e',objet:'micro',cAccessoire:'#9aa7b8'}}},
secours:{nom:'🚓 Police, secours',l:{
 'Policière':{peau:'#b9794a',coupe:'longs',cheveux:'#2a1a20',tenue:'uniforme',haut:'#3566c9',bas:'#263250',cChaussures:'#1f232e',coiffe:'kepi',cCoiffe:'#2b4f9e',objet:'lampe',cAccessoire:'#ffd166'},
 'Pompier':{visage:'moustache',cheveux:'#5a3018',tenue:'intervention',haut:'#c23a32',bas:'#2f3a55',cChaussures:'#1f232e',coiffe:'pompier',cCoiffe:'#e2433a',objet:'talkie',cAccessoire:'#ffd166'},
 'Voleur':{cheveux:'#2a1d1a',visage:'masque',tenue:'raye',haut:'#343b52',bas:'#343b52',cChaussures:'#1f232e',coiffe:'bonnet',cCoiffe:'#343b52',objet:'butin',cAccessoire:'#4a5168'},
 'Secouriste':{peau:'#6f432b',coupe:'frises',cheveux:'#1d1518',tenue:'intervention',haut:'#f07b2d',bas:'#39466b',cChaussures:'#1f232e',dos:'sac',cAccessoire:'#e23b4e'}}},
ecole:{nom:'🎒 École',l:{
 'Élève':{peau:'#d99a6c',coupe:'couettes',cheveux:'#22181c',haut:'#ffb52e',bas:'#3566a9',cChaussures:'#e23b4e',dos:'sac',cAccessoire:'#e2564e'},
 'Lycéen':{coupe:'frises',cheveux:'#a4592a',tenue:'blouson',haut:'#2f86d6',bas:'#39466b',cChaussures:'#f4f7fb',objet:'livre',cAccessoire:'#2fae6f'},
 'Professeure':{coupe:'courts',cheveux:'#8a93a3',visage:'lunettes',tenue:'blouse',haut:'#f4f7fb',bas:'#39466b',objet:'crayon',cAccessoire:'#ffb52e'},
 'Robot assistant':{espece:'robot',peau:'#8fd0ff',tenue:'blouse',haut:'#f4f7fb',bas:'#6b7a90',cAccessoire:'#5fe08a',objet:'livre'}}},
animaux:{nom:'🐱 Animaux',l:{
 'Chat':{espece:'chat',peau:'#f0a04b',cheveux:'#fff1dc',haut:'#3b82d6',bas:'#39466b'},
 'Renard':{espece:'renard',peau:'#e8702a',cheveux:'#fff4e6',tenue:'tunique',haut:'#3f8f5f',bas:'#ffd166',dos:'cape',cAccessoire:'#2c6b47'},
 'Panda':{espece:'panda',peau:'#f7f7f4',cheveux:'#2c3140',tenue:'kimono',haut:'#c8434a',bas:'#2c3140',cAccessoire:'#2c3140'},
 'Ours':{espece:'ours',peau:'#9a6238',cheveux:'#e8c79c',haut:'#e2433a',bas:'#39466b',coiffe:'casquette',cCoiffe:'#e2433a',cAccessoire:'#ffffff'},
 'Lapin':{espece:'lapin',peau:'#cfd4de',cheveux:'#ffffff',tenue:'blouson',haut:'#7b4fd0',bas:'#39466b',objet:'lampe',cAccessoire:'#ffd166'}}}
};
if(typeof module!=='undefined')module.exports={BASE,MODELES};
