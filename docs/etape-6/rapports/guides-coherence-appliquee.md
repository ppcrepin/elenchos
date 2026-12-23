# Guides : relecture de Cohérence appliquée

*Recopié et resserré par l'orchestrateur depuis le rapport d'UX (23 décembre 2026, en fin d'après-midi). Source : `rapports/video-apple-sans-effacer-coherence.md`.*

**Commit `241fbee`**, poussé sur la branche de travail et sur `main`. `controle` rend 0. Le commit ne contient que les 7 fichiers de l'auteur.

## Corrections appliquées

1. **Fiche technique, l. 103** : « les trois vidéos (le parcours en deux parties, puis la révélation) ». Appliquée mot pour mot.
2. **Chemin, l. 338 (D-098)** : la phrase sur la vidéo est ajoutée mot pour mot. Une phrase s'y ajoute sur l'essai : il ne se fera pas à la main, sa condition est suspendue, pas levée, et la page est remise (D-101).
3. **« N'entre pas samedi 26 »** : retiré aux cinq endroits demandés, mot pour mot. Ce sont les lignes 23, 80, 293 et 310 du chemin, et la ligne 60 des prochaines étapes.
4. **Chemin, l'allumage.**
   - Le geste 12 (ancien 13) porte maintenant « Jeudi 24 après 18h30, ou vendredi 25 en commençant avant 16h45 ou après 18h30… ».
   - Les durées passent à « 10 min, puis environ 30 min ».
   - « (commencer avant 16h45 ou après 18h30) » est ajouté au risque du vendredi.
5. **Les en-têtes.**
   - Pas-à-pas App Store et prochaines étapes : la phrase sur D-098 point 1 et sur la précaution qui tombe, mot pour mot.
   - Fiche technique et `juridique.md` : « Modifie D-098 point 1 pour la vidéo. »
   - Dans les quatre, « Non relu » devient « relu par Cohérence ; pas encore par le Vérificateur ».
6. **Les deux lignes de Réglages**, réécrites :
   - pas-à-pas, l. 149 ;
   - prochaines étapes, l. 51 ;
   - chemin, geste 16 (ancien 17).
7. **`juridique.md`, risque 8** : la phrase est ajoutée mot pour mot.
8. **Pas-à-pas, l. 141** : « un compte de passage, créé avec Google (plus bas : « le compte de la vidéo ») ».
9. **Tranchée et appliquée.** En 3.5, geste 3 : « L'écran dit aussi que vous pouvez supprimer l'application. Ne le faites pas : vous en avez besoin en 3.7. » La phrase est vérifiée dans `ecrans/reglages.js`, l. 517-520.
10. **`etape3-relecture-apple.md`, l. 331, et sa limite 7** : la variante est « retenue par délégation le 23 décembre au soir (D-102 point 1), sans question à part ». Ni `allumer-le-serveur-23-decembre.md` ni `proches-avant-ou-a-la-sortie.md` ne sont réécrits.

## L'essai de coupure (D-101)

- **Pas-à-pas App Store.**
  - 1.7 : la condition est remplie pour la page. Il n'y aura pas d'essai à la main : la condition est suspendue, pas levée. Une coupure en un geste est en construction, et elle sera proposée en une question, avec son coût.
  - 5.3 et la liste « jamais » : l'exception est validée.
- **Chemin.**
  - Le calendrier est aligné, et l'essai est retiré du jeudi.
  - Le geste 6 est marqué fait. L'ancien geste 9 est retiré, et les gestes 10 à 19 deviennent 9 à 18.
  - Les renvois sont renumérotés.
  - Il reste environ 5 heures de gestes sur cinq jours.
- **Prochaines étapes.**
  - La réponse sur les fuites est ajoutée.
  - Jeudi passe à environ 35 minutes, et la ligne de l'essai est retirée.
- **`pas-a-pas-etape1.md`, l. 209 et 465** : alignées.
- **`etape3-relecture-apple.md`** : les passages historiques sont annotés « sans objet », pas réécrits.

## Les deux ajouts

- **Pas-à-pas, partie 3** : « S'il est déjà entré, sa première révélation de 18h tombe sans doute le samedi 26, pendant votre vidéo : vous la verrez en revenant dans votre compte (3.7). »
- **Chemin, l. 57** : la mise en ligne est « visée jeudi avant 17h30 (code éteint) ; sinon après 18h30, et l'entrée du père glisse d'autant ».

## Écarts de l'auteur

- **Correction 6, coupée en trois phrases** : « lisez deux lignes dans Réglages. La ligne « Connexion » doit dire Google. La rubrique « Cercles » doit dire Cercle de démonstration, rien d'autre. »
- **« Sans doute » dans le premier ajout** : si le père entre vendredi après 17h30, sa première révélation tombe dimanche.
- **Le chemin 4.3, point 2**, est aligné sur la l. 57.
- **D-094 point 3** est dit « lu comme décidé par délégation ; ratification proposée sous D-105 point 1, pas encore inscrite ».

## Ce qui reste

- **Les « à ratifier » de D-077 et D-079**, faux depuis D-083, restent dans plusieurs guides. Ils demandent une passe à part.
- **Laissés exprès :**
  - `si-les-donnees-fuient.md` ;
  - `porte-web-allumer.md`, dans l'intégration ;
  - `testflight-proches-gestes.md` ;
  - `allumer-le-serveur-23-decembre.md` ;
  - les documents historiques.
- **Message A.** Il est devenu une information sans question après D-102. Pourtant, les prochaines étapes et le geste 7 du chemin disent encore « répondre à ses questions ». À aligner après l'inscription de D-104.
- **Le geste 1 du chemin (Google)** semble fait, mais il reste compté.

## Limites

- Seul l'écran d'après l'effacement a été vérifié dans le code. Les gestes n'ont jamais été joués.
- Ces changements ne sont relus par personne.
