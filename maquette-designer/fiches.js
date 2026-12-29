// VAUBAN · VauMaker — images et liens des composants, montrés au survol de la bibliothèque et dans « Élément sélectionné ».
// choix de l'enseignant (23/12/2026) : pas de photos ; un lien vers la page du vendeur pour les éléments achetés, la vue 3D pour nos pièces imprimées.
window.VM_FICHES = {
  photos: {},
  // rendus 3D de nos pièces imprimées (galerie des modèles)
  rendus: { supfit: 'support-fit0564', supg16: 'support-g16', supwt: 'support-wt751', supwtar: 'support-wt751-arriere', supgmar: 'support-wt751-arriere', supfitar: 'support-arriere-petits', supg16ar: 'support-arriere-petits', tt: 'patte-tt', supservo: 'support-servo', supcservo: 'support-servo', supcservostd: 'support-servo-standard', ligne3: 'support-ligne-3', supmline: 'support-maker-line', supmkdrive: 'support-maker-drive', train9: 'train-avant-df9gms', trainmg: 'train-avant-mg946r', unosup: 'support-arduino-uno', unomdrvsup: 'support-arduino-uno', unomdrv: 'entretoise-driver', unomddg: 'plaque-isolante', unomddsup: 'support-arduino-uno', unomddgsup: 'plaque-isolante', lame100: 'lame-100', lame150: 'lame-150' },
  // pages vérifiées ; les modules Grove prennent leur lien dans vaublocks/grove-modules.js
  liens: {
    uno: 'https://www.gotronic.fr/art-module-grove-base-shield-sld12148p-19068.htm', unomdrv: 'https://www.gotronic.fr/art-commande-i2c-de-2-moteurs-cc-grove-108020103-29016.htm',
    fit0564: 'https://www.gotronic.fr/art-motoreducteur-fit0564-36483.htm', wt751: 'https://www.gotronic.fr/art-motoreducteur-wt751-17751.htm', g16: 'https://www.cytron.io/p-6v-680rpm-g16-dc-micro-metal-gearmotor-enclosed-gear?r=1', gm25nu: 'https://www.cytron.io/p-12v-580rpm-3.5kgfcm-high-power-brushed-dc-geared-motor',
    supfit: 'https://www.gotronic.fr/art-motoreducteur-fit0564-36483.htm', supfitar: 'https://www.gotronic.fr/art-motoreducteur-fit0564-36483.htm', supwt: 'https://www.gotronic.fr/art-motoreducteur-wt751-17751.htm', supwtar: 'https://www.gotronic.fr/art-motoreducteur-wt751-17751.htm',
    g_servo: 'https://www.gotronic.fr/art-servomoteur-180-df9gms-19377.htm', supservo: 'https://www.gotronic.fr/art-servomoteur-180-df9gms-19377.htm', train9: 'https://www.gotronic.fr/art-servomoteur-180-df9gms-19377.htm', g_cservo: 'https://www.gotronic.fr/art-servomoteur-fs90r-25838.htm', supcservo: 'https://www.gotronic.fr/art-servomoteur-fs90r-25838.htm', cservostd: 'https://www.pololu.com/product/3430/pictures', supcservostd: 'https://www.pololu.com/product/3430/pictures',
    wheel28: 'https://pololu.com/product/642/pictures', wheel42: 'https://www.dfrobot.com/product-353.html', wheel43: 'https://core-electronics.com.au/n20-abs-rubber-wheel-43x9mm-pair.html', wheel70: 'https://www.gotronic.fr/art-roue-pour-servomoteur-fs5103r-25857.htm', wheelwt: 'https://www.makerph.com/product/g25t1-silicone-wheel-set-43mm-x-30mm',
    folle950: 'https://www.pololu.com/product/950/pictures', folle952: 'https://www.pololu.com/product/952/pictures', follew420: 'https://opencircuit.shop/product/w420-steel-ball-universal-wheel-castor', follen20: 'https://opencircuit.shop/product/mbot-n20-vacuum-steel-ball-universal-wheel',
    lipo25: 'https://breizh-modelisme.com/products/batterie-lipo-2s-7-4v-1000mah-25c-jst-vplp009f', ultrad: 'https://www.gotronic.fr/art-telemetre-a-ultrasons-grove-101020010-18976.htm', sharpmet: 'https://www.gotronic.fr/art-support-pour-capteurs-sharp-mpsh02-19347.htm', sharpimp: 'https://www.gotronic.fr/art-capteur-de-mesure-sharp-gp2y0a41sk0f-18338.htm',
    // liens donnés par l'enseignant le 23/12/2026
    tt: 'https://www.gotronic.fr/art-kit-eco-roue-motoreducteur-mt01-30608.htm',
    gm25: 'https://www.cytron.io/p-12v-580rpm-3.5kgfcm-high-power-brushed-dc-geared-motor',
    supgmar: 'https://www.cytron.io/p-12v-580rpm-3.5kgfcm-high-power-brushed-dc-geared-motor',
    supg16: 'https://www.cytron.io/p-6v-680rpm-g16-dc-micro-metal-gearmotor-enclosed-gear?r=1',
    supg16ar: 'https://www.cytron.io/p-6v-680rpm-g16-dc-micro-metal-gearmotor-enclosed-gear?r=1',
    servostd: 'https://www.cytron.io/p-mg946r-metal-gear-servo?r=1',
    trainmg: 'https://www.cytron.io/p-mg946r-metal-gear-servo?r=1',
    wheel32: 'https://www.gotronic.fr/art-paire-de-roues-blanches-32-x-7-mm-1088-21794.htm',
    wheel3222: 'https://www.cytron.io/high-grade-silicon-wheels-for-sumo-robot-3222',
    wheel3320: 'https://www.cytron.io/c-robotics-electronics/p-jsumo-silicone-wheel-set-33mm-x-20mm',
    wheel64: 'https://www.gotronic.fr/art-paire-de-roues-bleues-tam6427b-19360.htm',
    wheel60: 'https://www.gotronic.fr/art-roue-pour-servomoteur-fs90r-25856.htm',
    wheel69: 'https://www.gotronic.fr/art-roue-pour-servo-srvt01n-28029.htm',
    wheel80: 'https://www.gotronic.fr/art-roue-en-silicone-80-mm-wh80-27412.htm',
    wheel: 'https://www.gotronic.fr/art-paire-de-roues-jaunes-eco-dgr002-18762.htm',
    secours: 'https://www.wordans.fr/batterie-de-secours-volt-2-200-mah-egotierpro-123492-537192/c2777-rouge/s1199551-unique', pile9: 'https://fr.rs-online.com/web/p/piles-9-v/0325783',
    lipo45: 'https://technologieservices.fr/ts_fr/pr-215876.html',
    aa4: 'https://www.cytron.io/c-connectors/p-4xaa-battery-holder',
    ligne5: 'https://fr.aliexpress.com/item/1005006579229157.html',
    supmkdrive: 'https://www.cytron.io/p-maker-drive-simplifying-h-bridge-motor-driver-for-beginner',
    supmline: 'https://www.cytron.io/p-maker-line-simplifying-line-sensor-for-beginner',
    supligne5: 'https://fr.aliexpress.com/item/1005006579229157.html',
    ligne3: 'https://forum.fritzing.org/t/need-tcrt5000-3-channel-tracking-module/33427',
    unomdd: 'https://www.cytron.io/p-10amp-7v-30v-dc-motor-driver-shield-for-arduino-2-channels', unomddg: 'https://www.cytron.io/p-10amp-7v-30v-dc-motor-driver-shield-for-arduino-2-channels', unomddsup: 'https://www.cytron.io/p-10amp-7v-30v-dc-motor-driver-shield-for-arduino-2-channels', unomddgsup: 'https://www.cytron.io/p-10amp-7v-30v-dc-motor-driver-shield-for-arduino-2-channels',
    unosup: 'https://technologieservices.fr/ts_fr/275979.html',
    unomdrvsup: 'https://technologieservices.fr/ts_fr/275979.html'
  }
};
