# Lot 7 écrans, phase 9 : ce qui est construit

*Recopié par l'orchestrateur, d'après le rapport du lot 7 écrans du 24 décembre 2026. Travaux en cours, non relus.*

Copie : `(copie du lot 7 écrans)`, branche `lot-7-ecrans`, sur `73c1245` (fin de la phase 8). Deux commits, un par sujet. Rien n'est poussé, fusionné ni réécrit. `git status` est propre, à part le lien `jeu/node_modules`, non suivi comme au départ.

| Commit | Sujet |
|---|---|
| `e42be2f` | Constat 1 de la revue de la phase 8. « Tes cercles » ne s'ouvre plus vide sur Le Cercle en échec. |
| `d8ebaf4` | Remarque 1 de la même revue. L'écran du compte refusé par le serveur garde sa phrase, avec « Réessayer ». |

Quatre fichiers changent : 80 lignes ajoutées, 5 retirées. Le code tient en deux lignes (une dans `cercles.js`, une dans `compte.js`), plus leurs commentaires ; le reste est dans les tests. Aucun mot nouveau à l'écran.

## 1. Constat 1 : la feuille « Tes cercles » vide

**Le défaut.** Le joueur ouvre le jeu, va dans Moi, Réglages, puis touche « Changer ». Si la liste des cercles ne répond pas, l'écran en échec de Le Cercle posait la feuille « Tes cercles » sans aucun cercle, avec « Créer un cercle » grisé. Elle laissait croire que le joueur n'avait aucun cercle. Le défaut venait de la phase 8 (`5c092fd`).

**La correction, celle de la revue.** Dans `enPanne` (`jeu/public/ecrans/cercles.js`, l. 1082), la feuille n'est dessinée que si la liste des cercles a été lue. Sinon, la demande de feuille est oubliée :

```js
  if (memoire.mesCercles === null) memoire.feuille = false;
```

Au retour du serveur, la feuille ne revient donc pas : le joueur voit son premier cercle. Si la liste a déjà été lue, la feuille s'ouvre sur l'écran en échec, comme en phase 8 : le test « jamais la panne de l'autre » passe toujours.

**Le test.** Dans `reglages.test.ts`, « « Changer », la liste des cercles muette : l'écran en échec, sans « Tes cercles » vide ; le serveur revenu, le premier cercle » :
- la liste est muette dès l'ouverture, puis « Changer » est touché ;
- l'écran en échec apparaît, sans aucune feuille, et passe le vérificateur d'écran ;
- le serveur revenu, « Réessayer » montre Famille, toujours sans feuille.

**La contre-épreuve.** La ligne retirée, le test tombe (« aucune feuille »). Le fichier est rendu à l'identique.

## 2. Remarque 1 : l'écran du compte sans issue sur un refus

**Le défaut.** Si le chargement de l'écran du compte recevait un refus (une erreur 500, ou « trop de demandes », que le limiteur du serveur produit vraiment), l'écran montrait la phrase seule, sans bouton, occupé pour toujours.

**La correction.** Le refus passe à l'état `injoignable` de la phase 8, comme l'absence de réponse. L'écran garde la phrase, avec « Réessayer », et rien ne repart avant ce toucher.

**La phrase.** Ce sont celles déjà écrites, que l'écran montrait déjà.
- « Trop de demandes » : « Elenchos reçoit trop de demandes pour l'instant. Réessaie dans un quart d'heure. ». La phrase existe dans les textes communs, et c'est celle de toute l'application pour ce refus.
- Une erreur 500 : « Ça n'a pas marché », la phrase de toute l'application pour un refus sans phrase propre. Je n'ai pas mis « ne répond pas » à sa place, car le serveur a bien répondu.

À noter pour l'harmonisation que la phase 8 propose à UX : sur une erreur 500, Le Cercle (et Aujourd'hui dans le lot A) disent « Elenchos ne répond pas… », alors que le compte dit « Ça n'a pas marché ».

**Les lignes changées dans `jeu/public/ecrans/compte.js`** :

```diff
-  /** `injoignable` : la demande n'a pas abouti ; elle ne repart qu'au toucher de « Réessayer » (`attente`).
-   *  @type {'a_charger' | 'en_cours' | 'charge' | 'injoignable'} */
+  /** `injoignable` : la demande n'a pas abouti, sans réponse ou refusée ; elle ne repart qu'au toucher de « Réessayer »
+   *  (`attente`). @type {'a_charger' | 'en_cours' | 'charge' | 'injoignable'} */
@@ chargerLeCompte, l. 249 à 251
-  if (!r.reponse.ok) { memoire.avis = g.messageErreur(r.reponse.erreur); return; }
+  // Un refus (une erreur du serveur, « trop de demandes ») : sa phrase, et « Réessayer », comme sans réponse (revue de la
+  // phase 8, remarque 1 : l'écran restait occupé, sans bouton, pour toujours).
+  if (!r.reponse.ok) { memoire.avis = g.messageErreur(r.reponse.erreur); memoire.etatCompte = 'injoignable'; return; }
```

**Le test.** Dans `compte.test.ts`, sous le titre « le serveur refuse l'écran du compte : sa phrase et « Réessayer » ». Il joue deux cas, une erreur 500 et « trop de demandes » :
- la phrase exacte s'affiche, et une seule demande part en une seconde, sans toucher ;
- l'écran passe le vérificateur, et « Réessayer » est là ;
- le serveur revenu, « Réessayer » charge l'écran (« Ton pseudo »), sans la phrase ni « Réessayer », en deux demandes en tout ;
- la console reste vide.

Le répondeur du test gagne une option `refus`, qui rend une erreur choisie tant que la route y est.

**La contre-épreuve.** Le changement d'état retiré seul, les deux cas tombent : l'écran reste occupé et n'arrive jamais chargé. Le fichier est rendu à l'identique.

## Vu en route, non construit

Une autre impasse, du même genre et antérieure, est dans `ecranCompte` (`compte.js`, l. 729 à 732). Si l'écran du compte arrive sans création à faire (le commentaire dit « deux appareils, un lien disparu »), il montre « Ça n'a pas marché » dans une attente occupée, sans bouton. Elle ne boucle pas, mais elle n'offre aucune issue. Je ne l'ai pas touchée : elle n'était pas demandée, et la bonne sortie (relire l'état, ou mener ailleurs) est un choix d'UX. À vous de dire si elle part en phase suivante.

## Pas faits, comme demandé

Les remarques 2 à 8 de la revue de la phase 8 attendent, ou vont à UX.

## Les vérifications

Toutes ont tourné au premier plan, après le dernier commit (`d8ebaf4`). La base jetable était au port 55114 ; elle est arrêtée, et `(base jetable du lot)` est effacé.

| Vérification | Résultat |
|---|---|
| `npx tsc -p tsconfig.json` | 0 |
| `npx tsc -p tsconfig.interface.json` | 0 |
| `npm run -s controle`, sortie dans un fichier, lue en entier | 0, « Contrôle : OK (types, secrets…, textes) » |
| `npm run -s build` | 0 ; 181 sur 181 |
| Interface (`tests/interface/*.test.ts`) | 47 sur 47 |
| Règles (`tests/regles/*.test.ts`) | 105 sur 105 |
| Socle (`tests/socle/*.test.ts`), avec la base | 794 sur 794, en 147 s |
| Navigateur, première part (14 fichiers, de `barre-onglets` à `entree`) | 245 sur 245, en 231 s |
| Navigateur, seconde part (14 fichiers, de `moi-entier` à `ta-journee`) | 311 sur 311, en 256 s |

La suite du navigateur compte désormais 556 tests : les 553 de la revue, plus les trois de cette phase.

## Migration : non

Cette phase ne touche ni au serveur ni à la base.

## Ce que je n'ai pas pu vérifier

- Rien sur un vrai téléphone, et pas de passe WebKit.
- VoiceOver n'est pas écouté. En particulier, l'avis du compte en échec n'a ni titre ni main posée (remarque 4 de la revue, non construite).
- La fusion avec le lot A n'est pas tentée. La revue note que le lot A modifie aussi `ongletCercle` et `reglages.test.ts`. La ligne ajoutée dans `enPanne` et le nouveau test de Le Cercle seront donc à reprendre dans la fusion à la main.
- La version en ligne n'est pas mesurée.
