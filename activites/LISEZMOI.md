# Mes séquences en cours — organisation des fichiers

La page **Mes séquences en cours** (`activites/index.html`) présente les séquences par niveau (5e, 4e, 3e).
Chaque séquence a sa propre page (`activites/sequence.html?s=<id>`) avec son identité graphique.

## Arborescence

```
activites/
  sequences.js              ← la liste des séquences (le seul fichier à modifier pour l'affichage)
  5e/ 4e/ 3e/
    <id-de-la-sequence>/
      activite-1-<nom>/     ← un dossier par activité
        fiche-activite-1.pdf
        ressource….pdf / .sb3 / .png …
      activite-2-<nom>/
```

## Ajouter une séquence

1. Créer le dossier `activites/<niveau>/<id>/` puis un dossier par activité.
2. Y déposer la fiche d'activité et les ressources.
3. Dans `sequences.js`, copier un bloc de séquence existant et adapter :
   - `id` (lettres, chiffres, tirets), `niveau` ('5e', '4e' ou '3e'), `titre`, `problematique`, `duree`, `modalite`, `notions` ;
   - l'identité graphique : `couleur` (foncée, texte blanc dessus), `couleur2` (accent vif), `fond` (teinte très claire),
     `motif` (pixels | orbite | bulles | musee | circuit) et `icone` (jeu | fusee | goutte | musee | engrenage | puce | robot) ;
   - les `activites` : pour chacune, `titre`, `resume`, `fiche` et `ressources`.
4. Lien `href` d'une ressource : relatif à la page `activites/` (ex. `'4e/mission-labyrinthe/activite-1-cahier-des-charges/fiche-activite-1.pdf'`)
   ou adresse complète `https://…`. Laisser `''` tant que le fichier n'est pas déposé : la ressource s'affiche « bientôt disponible ».

## Griser une séquence (non consultable)

Ajouter `disponible: false` dans son bloc de `sequences.js` : la carte s'affiche en gris, « Bientôt disponible », et sa page ne s'ouvre pas.
Supprimer la ligne pour l'ouvrir. **Le dépôt est public** : ne pas y déposer la fiche avant l'ouverture, et ne jamais y déposer un corrigé.

Types de ressource : `fiche`, `pdf`, `page`, `quiz`, `logiciel`, `video`, `image`, `doc` (l'icône change selon le type).

## Griser une fiche ou une ressource (déposée mais pas encore ouverte)

Ajouter `disponible: false` à la fiche ou à la ressource (ex. `fiche: { …, href: '…pdf', disponible: false }`) : elle s'affiche grisée « bientôt disponible », sans lien. Pour l'ouvrir aux élèves, supprimer `, disponible: false`. Le dépôt étant public, le PDF reste accessible à qui connaît son adresse exacte.

## Entrée hors activités numérotées (travail à la maison…)

Ajouter `etiquette: 'Travail à la maison', puce: '⌂'` à l'activité : le libellé remplace « Activité n », la puce remplace le numéro, et l'entrée n'est pas comptée dans le nombre d'activités.
