<!-- Rapport de la revue de code (relecture sur un autre modèle), recopié mot pour mot par l'orchestrateur (24 décembre 2026). -->

# Lot A, quatrième tour : la revue de code

Branche du lot A, de `485aa61` (exclu) à `3e43aef`, quinze commits.

## Verdict : OK avec corrections

Rien de bloquant. Les sept corrections demandées sont faites, et chaque test mord. Les mesures de l'auteur sont exactes, au pixel près. Trois points sont à corriger avant l'intégration :
1. La bande des états du système s'applique à toutes les lignes d'avis du jeu, pas seulement à celles d'Aujourd'hui. Elle se dessine mal dans la carte du soir de l'attente et dans les feuilles.
2. Après « Tes cercles », la main ne revient à aucun bouton.
3. VoiceOver n'a pas de sortie sur quatre feuilles. La proposition de l'auteur est la bonne piste, mais rien ne la prouve ici, faute de WebKit.

## Les vérifications

| Vérification | Résultat |
|---|---|
| `tsc`, les deux configurations | 0 erreur |
| `npm run -s controle` | code 0, « Contrôle : OK » |
| `npm run -s build` | code 0, 179 sur 179 |
| Suite du navigateur entière, en trois passes | 440 sur 440 (141 + 136 + 163), aucun échec |
| `npm run passe-webkit` | ne tourne pas ici : l'exécutable de WebKit manque |

- Le test instable connu de l'entrée a passé.
- D'autres navigateurs tournaient sur la machine pendant mes passes.
- La base jetable (port 55025) est arrêtée, et son dossier est effacé.
- La copie est propre sur `3e43aef`. Rien n'est commité ni poussé. Mes fichiers de sonde sont retirés.

## Les contre-épreuves

Dix-neuf, toutes attrapées. Chaque fichier a été remis à l'identique par `git checkout`.

| Ce que j'ai cassé | Tests qui tombent |
|---|---|
| L'ouverture ratée ne sort plus de la mémoire | 1 |
| La clé de l'ouverture redevient le jour de la semaine | 1 |
| La fenêtre du dernier recours des noms retirée | 2 |
| « et {n} autres » permis dès deux noms | 3 (aucun au tour précédent) |
| La phrase de retour prise avant le refus de 18h | 1 |
| « Passer » raté garde sa carte notée | 1 |
| La garde après la feuille retirée | 2 |
| La main ne revient plus au bouton qui a ouvert | 3 |
| La carte passée de nouveau estompée à 0,6 | 1 |
| La marge de 4 px des noms retirée | 3 |
| L'ancienne phrase du serveur muet | 2 |
| « Rien à deviner… » passe devant la phrase de retour | 1 |
| La phrase d'arrivée notée vue alors que le réseau tient la ligne | 1 |
| « Pas encore envoyé… » sans la bande | 1 |
| La phrase de Chrome sans « te » | 5 |
| La phrase d'arrivée au poids 400 | 4 |
| « Rien à deviner… » en romain | 3 |
| « Rien à deviner… » reste après un geste | 1 |
| La phrase d'arrivée remise sous la frise (le plafond retiré mord) | 2 |

## Les mesures

Je les ai refaites avec ma propre sonde. Elle défile réellement la zone et lit le résultat. Pour la place qui reste, elle grossit la marge du bas jusqu'au premier défilement. Le chiffre est la place qui reste, en px.

| Écran | 375 × 667 | 360 × 640 | 360 × 780 | Rapport de l'auteur |
|---|---|---|---|---|
| Deviner, pire cas, réponses 1 / 2 / 3 | 5,1 / 50,5 / 15,7 | 2,8 / 48,2 / 13,4 | 126,1 / 173,5 / 138,7 | 5 / 50 / 15, 2 / 48 / 13, 126 / 173 / 138 |
| Le même, avec un cercle vide, puis deux cercles vides de 40 signes, « Revoir » et un défi | identique | identique | identique | identique |
| Deviner, réponse 1, serveur muet, puis sans réseau | 5,1 | 2,8 | 126,1 | 5 / 2 / 126 |
| Attente la plus chargée, « Tu as rejoint Famille. », puis un nom de 40 signes avec « Finir » ou « Revoir » | 28,4 | 6,5 | 123,8 | 28 / 6 / 123 |
| La raison du défi, pire cas | 7,6 | 0,6 | 106,6 | 7 / 0 / 106 |

- Aucun écran mesuré ne défile, ni dans sa zone ni dans la fenêtre. Le bouton principal se voit partout.
- La raison du défi en 360 × 640 garde 0,6 px. Elle ne défile pas, mais elle n'a aucune marge.
- La phrase du serveur muet tient sur une ligne aux trois formats.
- La ligne de l'en-tête garde 26 px, et 23 px en 360 × 640, avec ou sans phrase d'arrivée.
- La phrase de Chrome prend deux lignes à 360 de large. L'attente tient quand même.

## Les sept points

**1. Les constats 1 à 3 et les remarques 5 à 8.** Tous corrigés, tous gardés par un test qui tombe.
- Constat 1 : l'ouverture ratée repart après un nouveau chargement, jamais au redessin de l'échec. Je n'ai pas trouvé de boucle. La clé est la bascule du serveur.
- Constat 2 : la fenêtre autour de la lettre qui diffère marche.
- Constat 3 : le test existe, et il mord cette fois.
- Remarques 5, 6 et 8 : faites.
- Remarque 7 : voir le point 4.

**2. Les coupes et les retouches.** Les mots sont exacts.
- « Elenchos ne répond pas. Réessaie dans un moment. » : mot pour mot.
- « Pas de relance. Ton téléphone va te demander ton accord. » : mot pour mot.
- « Rien à deviner dans {nom} aujourd'hui. » : mots inchangés, gris et italique, dans la ligne d'avis.
- La phrase d'arrivée : caramel, gras, sans bande. La correction du gabarit de la Direction artistique est juste : `inherit` dans le raccourci `font` annule toute la règle.
- La carte passée et la marge de 4 px : conformes.
- **L'ordre des lignes partagées** est tenu dans les trois lignes. Mais « écrite une seule fois dans le code » est trop dit : la règle est un commentaire, et trois fonctions l'appliquent chacune de leur côté.
- **« Ligne de l'en-tête »** : plus aucune « rangée de l'en-tête » dans le code ni dans les tests.
- **La phrase du serveur muet** sert bien l'écran entier d'ouverture avec « Réessayer ». Elle y prend deux lignes, en titre, aux deux largeurs, et l'écran tient largement. Mais la clé sert bien plus loin : voir la remarque 6.
- Un écart au pixel : voir la remarque 7.

**3. Les mesures.** Exactes. Les deux plafonds sont retirés, et les tests exigent 0 px.

**4. La garde de 0,6 s.**
- Elle avale un toucher légitime, oui. Mesuré : un toucher sur « Passer » 250, 450 et 580 ms après la fermeture de « Relire » ne fait rien. À 650 ms, il marche.
- C'est le comportement voulu. Mais rien ne le montre : aucun grisé, aucun retour. Un joueur rapide perd un toucher sans le savoir.
- Elle vaut aussi pour le clavier et pour VoiceOver, puisqu'elle arrête les clics.
- La main revient au bon bouton pour Pourquoi, Relire, Emporter mes données et Signaler. Vérifié sur les quatre.
- Elle ne revient à rien après « Tes cercles » : voir le constat 2.
- Simulé comme sur iPhone, où toucher ne donne pas la main : après « Choisir », puis la rangée, la main va à la question. Rien d'anormal.

**5. VoiceOver et le voile.**
- La déduction est juste, selon ma connaissance de WebKit. Le voile est un frère de la zone modale, et WebKit cache à VoiceOver ce qui est hors de cette zone. Je n'ai pas pu l'essayer : WebKit ne tourne pas ici.
- Dans Chromium, je confirme sa mesure : le voile reste atteignable, et tout l'écran sous la feuille aussi, « Valider » et les onglets compris.
- La proposition est la bonne piste, à 0 px. Essayée dans Chromium : elle n'y change rien, ni en bien ni en mal.
- Elle ne suffit pas pour Chrome. Avec TalkBack, « Valider » reste atteignable sous une feuille ouverte. J'ai essayé l'attribut `inert` sur le reste de l'écran : dans l'arbre de Chromium, seul « Fermer » reste. Les deux ensemble couvriraient iPhone et Android.
- Aucune touche Échap n'est gérée dans le code.
- À vérifier sur un vrai iPhone avant de dire que c'est réglé.

**6. La planche.**
- Elle montre ce que disent ses légendes, sur les cinq écrans.
- Elle est conforme au code : mes captures donnent les mêmes écrans.
- Deux réserves, à dire au porteur ou à corriger :
  - L'écran 4, « l'attente du nouveau venu », montre Deviner coché et « Qui avait dit quoi ? ». Pour quelqu'un qui vient de rejoindre, cet état est peu vraisemblable. L'état est composé à la main.
  - L'écran 3 ne suit pas l'écran 2 : Hugo, posé à l'écran 2, n'y est plus. L'écran 3 ne montre donc pas le visage posé ailleurs, à 0,35.
- L'écran 1 n'a pas le cadre de carte : c'est le repli décidé sous 700 px de haut.

**7. Ce que l'auteur n'a pas vu.** Les constats 1 et 2, et les remarques 4 à 8.

## Les constats

### Bloquant

Aucun.

### À corriger

**1. La bande des états du système touche toutes les lignes d'avis du jeu.**
- **Lieu** : `jeu/public/composants.js`, `avis` et `PHRASES_DU_SYSTEME` ; `jeu/public/style.css`, `.reseau-sur-place`.
- **Ce qui arrive** : `avis` est le composant commun, appelé à une cinquantaine d'endroits (entrée, compte, Réglages, cercles, Moi, feuilles). Toute ligne qui porte une des cinq phrases prend la bande. Seules les lignes d'Aujourd'hui et du défi ont été mesurées.
- **Dans la carte du soir de l'attente** (reproduit, 375 × 667 et 360 × 640) : après « Recevoir le message de 18h », si le serveur ne répond pas, une bande sombre à filet déborde de 3 px de chaque côté de la carte arrondie.
- **Dans une feuille** (reproduit sur « Qui, durée, droits ») : la bande est rognée par la zone qui défile. Elle devient un rectangle blanc qui ressemble à un champ de saisie.
- **Correction proposée** : ne poser la bande que là où la Direction artistique l'a dessinée, par un paramètre de `avis` ou une règle limitée aux lignes d'Aujourd'hui et des écrans de passage. Ajouter un test pour la carte du soir et pour une feuille. Sinon, faire dessiner ces deux cas par la Direction artistique.

**2. Après « Tes cercles », la main tombe sur la page.**
- **Lieu** : `jeu/public/app.js`, `retrouverOuvreur` ; `jeu/public/ecrans/cercles.js`, le bouton qui ouvre la feuille.
- **Ce qui arrive** : le bouton s'appelle « Famille ▾ ». Après le choix d'« Amis », il s'appelle « Amis ▾ ». Le code le cherche par son nom, ne le trouve pas, et ne rend la main à rien. Mesuré : l'élément actif est la page.
- Le rapport dit « la main revient sur le bouton qui a ouvert la feuille » : c'est faux pour cette feuille.
- **Correction proposée** : poser la marque `data-ouvre` sur ce bouton, comme pour « Devine aussi pourquoi ». Ajouter un test.

**3. VoiceOver sans sortie sur quatre feuilles.**
- **Lieu** : `jeu/public/composants.js`, `feuille`.
- **Ce qui arrive** : voir le point 5. Le défaut est hérité, et l'auteur l'a trouvé.
- **Correction proposée** : la marque « modale » et le nom sur le fond, plus `inert` sur le reste de l'écran tant que la feuille est ouverte. Un test dans l'arbre d'accessibilité de Chromium pour `inert`. Un essai sur un vrai iPhone avec VoiceOver avant la sortie.

### Remarques

**4. La garde de 0,6 s est invisible.** Un toucher légitime est perdu sans aucun signe. La garde de « Valider » et celle de la carte d'accord grisent leur bouton, pas celle-ci. À donner à UX : 0,6 s est-il le bon délai pour un écran entier ? Après « + Créer un cercle », la garde court aussi sur l'écran suivant, où le joueur veut toucher le champ du nom.

**5. La phrase « Ton cercle {nom} est créé. » se perd plus facilement que dit.** Si le réseau tient la ligne, elle attend. L'auteur le dit. Rien ne la garde ailleurs, et le serveur ne la redonne pas. À dire à UX comme une limite de la coupe, pas seulement de la fermeture de l'application.

**6. La nouvelle phrase du serveur muet change une cinquantaine d'endroits, pas deux.** La clé sert aussi l'écran de la révélation injoignable, l'écran du lien, et les lignes d'avis de l'entrée, du compte, des Réglages, des cercles et de Moi. La décision ne nomme que l'en-tête, la ligne d'avis et l'écran d'ouverture. À dire à Cohérence.

**7. « Au moins 8 px entre deux noms » est tenu à 7,5 px.** Le test et le code tolèrent un demi-pixel de chaque côté. L'auteur le dit dans son rapport. La décision dit 8. À faire accepter par la Direction artistique, ou à serrer.

**8. Trois détails de code.**
- `jeu/public/ecrans/deviner.js` : une annotation `@type` est restée au-dessus de la fonction `fenetre`, à laquelle elle ne s'applique pas.
- `repereEtVides` ne rend plus que la frise : son nom est faux.
- Sur un écran large, les côtés du filet de la bande se verraient, puisqu'ils ne sortent plus de l'écran. Lu dans la feuille de style, non essayé.

**9. « Ça n'a pas marché » ne porte pas la bande.** L'auteur le signale. C'est à la Direction artistique de trancher, avec le constat 1.

## Ce qui n'a pas été vérifié

- Aucun vrai iPhone, aucun vrai Android, aucune passe WebKit. Tout est mesuré dans Chromium.
- VoiceOver et TalkBack : lus dans l'arbre d'accessibilité de Chromium et par l'élément qui a la main, jamais entendus.
- Le thème sombre et 393 × 852 dans mes sondes. Je m'en remets à leurs tests, qui passent.
- Le texte agrandi.
- Les écrans de passage sous le serveur muet, sauf Deviner. Ma tentative sur la raison du défi n'a rien produit : « Valider » y passe au pari sans appeler le serveur.
- La bande dans les autres lignes d'avis du jeu, hors la carte du soir et une feuille.
- Le filet contre le halo du rond 1 : vu sur une capture, pas mesuré.
- Le socle avec base : non relancé, aucun code du serveur n'a changé.
- La fusion avec les autres lots.
- Les documents qui citent l'ancienne phrase du serveur muet.

Un écart à la consigne : le lancement de la base a dépassé deux minutes, bloqué sur un tube de sortie. L'outil l'a basculé seul en tâche de fond. La base tournait normalement, et la tâche s'est terminée à son arrêt.

## Migration : non

Aucun code du serveur ni aucun fichier de base n'est touché.
