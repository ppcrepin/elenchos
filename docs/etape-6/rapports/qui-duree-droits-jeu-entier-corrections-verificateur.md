# « Qui, durée, droits » : les corrections du Vérificateur faites

*Recopié par l'orchestrateur, d'après le rapport de l'auteur du 24 décembre 2026 (texte de son compte rendu, repris à la main). Travaux en cours, non relus.*

J'ai fait les corrections 1, 4, 5 et 6 du Vérificateur (`rapports/qui-duree-droits-jeu-entier-verificateur-2.md`), mot pour mot. Seuls deux fichiers ont changé : `docs/etape-6/mots-jeu-entier.md` et `docs/etape-6/sortie/echeances.md`. Je n'ai rien touché dans `docs/decisions.md` ni dans la copie de l'intégration 3.

**Correction 1 : l'écran « Tout effacer ? »**
- Partie 6.3 : le texte est celui de D-139 point 3 (« Dans chaque cercle, tes titres passés restent, sous « un ancien membre », tant que quelqu’un y est encore. »). Il part dans la même version que « Quitter » et reste à mesurer en 375 × 667, sur iPhone et dans Chrome. La phrase « mêmes mots » est remplacée par celle du Vérificateur.
- Partie 12 : `effacer.texte` prend la forme de D-139 point 3, et `effacer.pasDeCote` ne s'affiche plus.
- Partie 13 : « , dans la forme de D-139 point 3 » est ajouté à la ligne de cet écran.
- Mode d'emploi de la partie 10 : il dit maintenant que « Tout effacer ? » part dans la même version que « Quitter ».

**Correction 4 : les 12 mois**
- Dans 10.6, la case dit maintenant « Ne bloque pas la pose », avec le texte proposé. Vérifié au commit `78be31b` : l'effacement après 12 mois n'est pas construit (`menage.ts`, l. 42-43, « Ce qu'il ne fait pas » ; `carte.ts`, l. 85, « pas encore déclenché »).
- Dans 10.7, la question devient une condition de construction de cet effacement.
- Dans `echeances.md`, une ligne est ajoutée au tableau « Promesses datées », juste après celle de l'effacement après 12 mois, dans la même forme. D-139 point 5 n'est cité que dans la colonne des sources.

**Correction 5**
- Dans 10.6, la ligne des deux « Si ton entrée s’arrête… » dit : à vérifier avant de mettre « Quitter » en ligne ; revenir à la forme « Avant » ne suffit pas.

**Correction 6**
- Parties 0, 6.2 et 17.1 : « mesuré 495 sur 531 » devient « À remesurer… dépasse de 112 px (D-117 point 1 f) ».
- Partie 6.2 : l'avis après « Quitter » est « Tu as quitté le cercle. » (D-117 point 2 a), la phrase en place dans le code (`reglages.js`, l. 103).
- Partie 17.8 : le tableau de l'ancienne mesure est retiré ; une ligne renvoie à 10.7, qui en garde les chiffres.

**En-têtes** : l'en-tête de la partie 10, l'état du fichier (l. 3) et 10.7 disent « relu par le Vérificateur, seconde passe, corrections faites », avec le renvoi au rapport.

**Ce qui restait, aligné ensuite par l'orchestrateur** : la partie 17.9 (« 495 points sur 531 », dit maintenant à remesurer) et les parties 6.1 et 14 (l'avis « Tu as quitté {nom}. », remplacé par « Tu as quitté le cercle. », la mesure gardée comme borne haute).
