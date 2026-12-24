# La barre en cinq nuances, deuxième tour : ce qui est construit

*Recopié par l'orchestrateur, d'après le rapport du lot de la barre du 24 décembre 2026. Travaux en cours, non relus.*

Branche `lot-barre`, dossier `(copie du lot de la barre)`. Quatre commits après `ea8cf9b`. Aucune poussée, aucune fusion.

Migration : non.

| Commit | Sujet |
|---|---|
| `d1dbc16` | (10) Le mot sous le trait : toujours un seul des cinq niveaux |
| `7149673` | (11) La phrase « Ton cercle… » suit le mot sous le trait |
| `3bb5c33` | (12) VoiceOver dit le seul mot, sans « entre » (marqué provisoire) |
| `f8d4430` | (13) VoiceOver : la forme finale d'UX et de Game design, avec les tests de leur partie 4 |

## 1. Le tableau du mot, complet (commit 10)

- `MOT_DU_MILIEU` (`jeu/public/ecrans/revelation.js`) a ses dix paires, comme dans D-134. Les marques « à confirmer » sont retirées.
  - Voisines : TD-D Défavorable, D-N Neutre, N-F Neutre, F-TF Favorable.
  - Un niveau juste au milieu : TD-N Défavorable, D-F Neutre, N-TF Favorable, TD-TF Neutre.
  - Deux niveaux entre elles : TD-F Neutre, D-TF Neutre.
- `motSousLeTrait` ne rend plus qu'une position. « entre … et … » n'existe plus nulle part.
- Le texte `R.avis.entre` ne servait plus : il est retiré.
- Tests : les dix paires, dans les deux ordres. Le mot tombe toujours entre les deux réponses, ou sur l'une d'elles. À l'écran : N-F donne « Neutre », TD-F « Neutre », TD-N « Défavorable ».
- Contre-épreuve : avec Favorable pour N-F dans le tableau, le test des dix paires tombe.

## 2. La phrase suit le mot (commit 11)

- La phrase est écrite côté serveur, par la règle 10 (`jeu/src/regles/revelation.ts`). Deux fonctions s'y ajoutent :
  - `motDuMilieu` : le mot, avec le même tableau, `MOT_DU_MILIEU` ;
  - `phraseDuMot(mot, vote)` : la seule fonction qui écrive la phrase. Elle part du mot et de rien d'autre.
- La règle de la phrase :
  - mot Neutre : « Ton cercle, lui, était partagé. » ;
  - mot Très défavorable ou Défavorable : « rejeté », avec « aussi » ou « lui » selon le vote ;
  - mot Favorable ou Très favorable : « adopté », de même.
- Deux cas changent, comme prévu :
  - TD et N au milieu disent maintenant « rejeté », au lieu de « partagé » ;
  - N et TF disent maintenant « adopté », au lieu de « partagé ».
  Aucun autre cas ne change.
- `avisDuCercle` porte aussi le mot (`mot`). Le contrat ne change pas : l'écran recalcule le mot à partir du milieu, avec sa copie du tableau.
- Un test vérifie que l'écran et la règle 10 donnent le même mot pour les trente et un milieux possibles. Cela garantit que la phrase et le mot ne se contredisent pas.
- Le serveur ne change que dans un commentaire.
- La règle diffère maintenant de l'essai 2 sur deux milieux. L'écart est écrit en tête de `src/regles/revelation.ts`. La comparaison avec l'essai garde tout le reste et compte ces deux milieux.
- Tests (`tests/regles/regles-chiffrees.test.ts`). Les attendus sont écrits à la main d'après D-134, sans reprendre le code :
  - les dix paires, sous les deux votes ;
  - les cinq paires égales, sous les deux votes ;
  - les deux paires qui changent ;
  - tous les cercles de 3 à 7 réponses, qui couvrent les quinze milieux.
- À l'écran, `tests/navigateur/verifier-ecran.js` refuse désormais, sur chaque écran du vote, une phrase qui ne suit pas le mot sous le trait.
- Contre-épreuves :
  - L'ancienne règle (le côté pris aux deux réponses du milieu) est prise en défaut dans le test, et seulement sur TD-N et N-TF.
  - Si la phrase est calculée sur la première réponse du milieu au lieu du mot, cinq tests tombent.
  - Si le tableau du serveur diffère de celui de l'écran (Défavorable pour TD-F), le test qui les compare tombe.
  - Si l'écran écrit Neutre pour TD-N sous la phrase « rejeté », `verifier-ecran.js` le voit.

## 3. VoiceOver (commits 12 puis 13)

- Le commit 12 a suivi le brief : « Au milieu du cercle : {mot}. », marqué provisoire.
- Le commit 13 suit la précision envoyée ensuite. Il applique l'avis commun d'UX et de Game design (`docs/etape-6/rapports/voiceover-barre-d134-ux.md`, parties 2 à 4) :
  - La lecture : « Au milieu du cercle : {niveau}. », le mot écrit sous le trait, par la même fonction. Les phrases de parts et « Aucune réponse » ne changent pas.
  - La mention « provisoire » est retirée.
  - Le texte `R.avis.lu.niveauEntre` ne servait plus : il est retiré.
- Tests de leur partie 4 (`tests/interface/avis-du-cercle.test.ts`, sur l'avis calculé par la règle 10) :
  - les cinq exemples de leur partie 3, mot pour mot ;
  - les dix paires, chacune dans deux cercles. Le mot revient une seconde fois, et une seule. Il revient dans « Aucune réponse » seulement quand il n'a pas de morceau : douze cas, six paires dans deux cercles ;
  - tous les cercles de 3 à 7 réponses : le mot en tête, jamais « entre », et le mot une seconde fois.
- À l'écran, les exemples 1 et 5 s'ajoutent aux trois déjà lus dans Chromium. `verifier-ecran.js` exige que chaque lecture commence par le mot écrit sous le trait, sans « entre ».
- Contre-épreuves :
  - Si la lecture remet « entre {A} et {B} » au milieu, les trois tests tombent, et `verifier-ecran.js` le voit à l'écran.
  - Si « Aucune réponse » devient « Personne », les cinq exemples et les dix paires tombent.

## 4. Le trait

Rien ne change : le trait reste au milieu de la barre, sur la jointure, quand les deux réponses du milieu diffèrent. `verifier-ecran.js` le vérifie sur chaque écran, sans défaut.

## 5. La vidéo

- Dans `lot-barre`, `jeu/outils/video/ecrans-video.ts` appelle la règle (`avisDuCercle`), pas la fonction du mot. Le mot y vient de l'écran réel.
- Vérifié par calcul, sans rendu, pour le cercle D, F, F, TF :
  - milieu Favorable, pour la règle comme pour l'écran ;
  - phrase « Ton cercle aussi l'aurait adopté. » sous un texte adopté, et « Ton cercle, lui, l'aurait adopté. » sous un texte rejeté.
- **À traiter à la fusion.** La version plus récente de cet outil, sur `main` (`dea8f81`), n'est pas dans `lot-barre`. Elle écrit le mot elle-même : `entre {A} et {B}` dès que les deux réponses du milieu diffèrent.
  - Pour D, F, F, TF, elle écrit bien « Favorable » : les deux réponses du milieu sont égales.
  - Mais cette branche contredit D-134. Avec l'autre cercle (TD, D, F, TF), elle écrirait « entre Défavorable et Favorable » au lieu de « Neutre ».
  - Elle appelle aussi `avisDuCercle` avec un seul argument. Après fusion, `tsc` refusera cet appel : la règle demande le vote depuis le premier tour.
  - La correction est simple : lire `AVIS.mot`, ou `motDuMilieu(AVIS.milieu)`, et passer `FICHE.vote.issue`.
  - Je n'y ai pas touché : ce fichier n'est pas dans ma branche, et aucun rendu n'était demandé.

## 6. Vérifications finales

Base jetable sur le port 55121, au premier plan ; arrêtée et supprimée à la fin.

| Vérification | Résultat |
|---|---|
| `tsc` (serveur et tests) | 0 erreur |
| `tsc` (interface) | 0 erreur |
| `controle` (sortie dans un fichier, puis lue) | OK |
| `build` | 180 sur 180 |
| Interface | 48 sur 48 |
| Règles | 113 sur 113 |
| Socle, part 1 (30 fichiers) | 325 sur 325, 1 min 18 s |
| Socle, part 2 (29 fichiers) | 469 sur 469, 1 min 20 s |
| Navigateur, part 1 (10 fichiers) | 157 sur 158, 1 min 45 s ; le test à part est celui des captures, lancé seul ensuite |
| Navigateur, part 2 (11 fichiers) | 193 sur 193, 2 min 18 s |
| Contre-épreuves | les huit de ce rapport, chacune vue en échec, puis le code rétabli |

## 7. Captures, 375 × 667

- `(scratchpad de la session) lot-barre-captures-tour2/voisins-375x667.png`
  - Cercle D, F, D, F, texte adopté : « Ton cercle, lui, était partagé. », barre moitié Défavorable, moitié Favorable, « Neutre » sous le trait.
- `(scratchpad de la session) lot-barre-captures-tour2/neutre-375x667.png`
  - Cercle TD, D, F, TF : même phrase, quatre morceaux égaux, « Neutre » sous le trait, légende sur deux rangées.

D-134 ne change pas ces deux cercles. Les images sont donc celles du premier tour, refaites sur le code d'aujourd'hui. Le dessin est présent sur les deux, et aucun écran ne défile.

## 8. Fichiers touchés (dans `jeu/`)

- `public/ecrans/revelation.js`, `public/textes/revelation.js`
- `src/regles/revelation.ts` ; commentaires seulement dans `src/serveur/routes/revelation.ts` et `src/contrat.ts`
- `tests/interface/avis-du-cercle.test.ts`
- `tests/regles/regles-chiffrees.test.ts`, `tests/regles/comparaison-essai.test.ts`
- `tests/navigateur/avis-du-cercle.test.ts`, `tests/navigateur/verifier-ecran.js`

## Limites

- **Le tableau existe en deux copies**, une pour l'écran et une pour la règle 10. Un test les compare. Il ne peut pas en rester une seule sans changer le contrat : il faudrait que le serveur envoie le mot. Cela touchait le serveur au-delà de la phrase, et le contrat partagé. Je ne l'ai pas fait.
- **Les commits 10 à 12 laissent des étapes intermédiaires** dans l'historique de la branche :
  - entre les commits 10 et 12, VoiceOver disait encore « Neutre, entre Défavorable et Favorable » ;
  - le commit 12 se dit provisoire, et le commit 13 le rend final.
  Rien n'en reste dans le code final.
- **J'ai corrigé le message du commit 11** juste après l'avoir créé (un nombre de tests faux), avant tout autre commit. Ce commit n'avait jamais été poussé.
- **Les outils de la vidéo sur `main`** demandent la correction décrite au point 5 au moment de la fusion. Je ne l'ai pas faite ici.
- **Les exemples périmés des rapports d'UX** qui contiennent « entre » n'ont pas été touchés : je ne modifie pas `docs/`. UX les liste dans sa partie 4.
- **Les noms des cinq réponses sont écrits en dur** dans la vérification d'écran qui lie la phrase et le mot. Si ces noms changent un jour, il faudra la mettre à jour.
