<!-- *Recopié par l'orchestrateur.*, recopié mot pour mot par l'orchestrateur (23 décembre 2026). -->

# Lot 6 : corrections de la revue

Toutes les corrections demandées sont faites, une par commit, par-dessus `3033ac9`. Rien n'est réécrit, poussé ni fusionné. Tous les contrôles passent, sauf un test de `entree.test.ts` qui échouait déjà avant le lot 6 (voir le tableau). Le constat 3 est laissé à Game design : rien n'a changé pour lui.

Branche : `worktree-agent-ad0b1a28e96d49bad`. Dossier : `.claude/worktrees/agent-ad0b1a28e96d49bad`.

## Les commits

| Commit | Point |
|---|---|
| `ce81cfe` | Constat 1 : Mes titres prend la borne d'heure du Cercle, `fin_du_jour_de_jeu(t.jour) <= instant_du_jeu()`. Les trois tests des titres partent de dimanche 19h. Un test neuf montre qu'un titre daté du futur ne paraît pas avant dimanche 18h, puis paraît à 18h pile. |
| `838c826` | Constat 2 : le filtre `sesTitres.filter(...)` et la requête `ouIlEst` sont retirés. Un commentaire juste les remplace : la base écarte d'elle-même les titres d'un cercle quitté, car `titre.membre_id` passe à NULL au départ. L'en-tête de `moi.ts` et le contrat 2.11 disent la même chose. Le test « après un départ » est gardé. |
| `28a85f8` | Constat 4 : les mots d'UX (détail plus bas). |
| `b65b00c` | Constats 5 et 6 : les gestes de page passent à `COMMUN.pages`. |
| `bdc7724` | Constat 7 : le contrat 2.11 dit d'où vient la date de « Pour commencer ». |
| `f2f64df` | Question 5 : `verifierEcran` sur chaque page. Le test VoiceOver compare de nouveau les libellés entiers. |
| `47f8307` | Constat 4, mesure : Mes titres avec quatre tempéraments tient sur chaque écran. |

## Les mots placés (`jeu/public/textes/moi.js`)

Les dix `A_ECRIRE` sont partis. Huit prennent les mots du fichier des mots. Les deux de la paire `MOI.pages` sont retirés, et `COMMUN.pages` les remplace. Quand ma clé diffère de celle du fichier des mots, celle-ci est nommée en commentaire (`MOI.onglets`, `MOI.temperament`, `MOI.portrait.encoreFlous`, `MOI.titres.ligne`, `MOI.historique.ligne`…).

- **Tempéraments, plusieurs :** « Tes tempéraments : {temperaments}. »
- **Lignes de sens :**
  - Pont : « Souvent neutre quand le cercle se partage. » ;
  - Original : « Souvent à contre-courant du cercle. » ;
  - Mesuré : « Souvent neutre. » ;
  - Tranché : « Souvent très favorable ou très défavorable. ».
- **Titres :**
  - plusieurs tempéraments : « Tempéraments : » ;
  - aucun titre : « Pas encore de titre. Les titres sont annoncés le dimanche à 18h. ».
- **Historique :** « Texte corrigé après ta réponse. » et « Pas encore de réponse. ».
- **Clé neuve `titres.temperamentEtLigne` :** « {temperament} : {ligne} ». Elle donne par exemple « Le Mesuré : souvent neutre. », avec la ligne de sens commencée par une minuscule.

## Comment ils s'affichent

- **Portrait :**
  - un seul tempérament : en gras, suivi de sa ligne ;
  - plusieurs : la liste seule, en gras jusqu'aux deux-points ;
  - le même tempérament dans deux cercles s'écrit une fois, dans l'ordre servi : « Le Pont (Famille, Amis) ».
- **Titres :**
  - un seul : « **Tempérament :** Le Pont (Famille) » ;
  - plusieurs : « **Tempéraments :** », puis un par ligne, chacun avec sa ligne de sens.
- **Historique :** la phrase du jour n'est plus dans la liste. La mention du texte corrigé est en petit, sous la réponse, dans sa colonne.

## Les gestes de page

- `jeu/public/textes/commun.js` : le bloc `pages` est collé mot pour mot, comme dernière clé de `COMMUN`, juste après `appareil`.
- Titres et Historique prennent « Plus anciennes › ». Le portrait prend « Suivant › ». Les trois prennent « ← Retour ».
- Un geste qui ne sert pas n'est plus dessiné :
  - sur la première page, la suite seule, à droite ;
  - sur la dernière page, « ← Retour » seul ;
  - entre les deux, les deux gestes.
- La rangée garde sa hauteur, et les tests le vérifient. L'astuce de l'opacité et d'`aria-disabled` est partie.
- Après une page tournée, la main va sur la première ligne de la page. Les curseurs et les semaines, qui ne sont pas des boutons, reçoivent `tabindex=-1`.

## Fichiers partagés touchés

Seul `jeu/CONTRAT.md`, comme vous l'avez demandé, en deux endroits de la partie 2.11 :

- **La ligne de Mes titres** (`838c826`) gagne une phrase : « C'est la base qui les écarte, sans filtre dans la route : au départ, ta place est effacée et `titre.membre_id` passe à NULL. Les montrer encore demanderait d'abord une migration qui garde ce lien au départ. »
- **La puce du jour du texte dans l'historique** (`bdc7724`) gagne : « Cette date est celle de ton premier accord (le plus ancien `consentement.donne_le`), comme sur la fiche (2.9), et non celle de la réponse : les deux diffèrent si le défi s'est fini un autre jour ».

## Lignes périmées laissées telles quelles

Elles ne sont pas de mon lot :

- **`CONTRAT.md`, ligne 428 :** l'italique d'en-tête de 2.11 dit encore que les deux routes répondent `introuvable` jusqu'au lot 6.
- **`CONTRAT.md`, partie 9, point 14 :** le tableau donne encore les routes du lot 6 comme non servies.
- **`src/serveur/routes/etat.ts`, ligne 9 :** elle dit encore que `premierCercle` vient de `moi.ts`.

## Contrôles

| Contrôle | Résultat |
|---|---|
| `tsc`, les deux configurations | OK |
| `controle` | OK |
| `build` | 179 sur 179 |
| socle complet (PostgreSQL 16 jetable, port 55106) | 682 sur 682 |
| tests navigateur et interface | 346 sur 347 |

L'échec est « le joueur inscrit… » dans `entree.test.ts`. Il échouait déjà en première phase, et il échoue de la même façon sans les fichiers d'interface du lot 6 : il n'est pas de mon lot.

À la fin, j'ai arrêté ma base, supprimé `/tmp/pg-lot6` et retiré le lien `jeu/node_modules`. L'arbre de travail est propre.

## Contre-épreuves

Chacune a été faite sur une copie sauvegardée, puis le fichier a été rétabli et comparé octet par octet.

- **Sans la borne d'heure :** le test neuf du titre futur échoue (2 échecs sur 26). Sortie : `(scratchpad de la session) lot6r-contre-borne.txt`.
- **Curseurs de la page 1 qui ne sont plus des images nommées :** le nouveau test VoiceOver échoue. L'ancien ne regardait que la dernière page et aurait laissé passer ce défaut.
- **La main remise sur le geste plutôt que sur la première ligne :** le test de la fiche et celui des gestes échouent.
- **« ← Retour » dessiné, inactif, sur la première page :** le test des gestes échoue.
- **Tempéraments non regroupés :** les deux tests « plusieurs tempéraments », Portrait et Titres, échouent.

## Mesures et captures

Les captures sont prises à 375×667 en taille explicite, sur l'iPhone 15 et sur l'Android de 360×780. Aucune page ne défile : sur chaque capture, la hauteur du contenu égale la hauteur visible.

| Liste | 375×667 | iPhone 15 | Android 360×780 |
|---|---|---|---|
| Historique, textes par page | 6, 6 et 1 | 9 et 4 | 7 et 6 |
| Mes titres à quatre tempéraments, nombre de pages | 2 | 1 | 2 |

- **Historique :** à 375×667, il reste environ 50 px libres sous la sixième ligne, plus une réserve d'environ 31 px en bas du corps (sans doute la place gardée pour un avis). Ce n'est pas une erreur de mesure : une septième ligne déborderait de 8 px.
- **Mes titres à quatre tempéraments :** c'est le cas le plus long (deux tempéraments dans deux cercles, chacun avec sa ligne de sens), vérifié par le commit `47f8307`.

Captures : `(scratchpad de la session) lot6r-captures/`.

Aucun chiffre de cet envoi n'a été pris à 320×568. Seuls les tests déjà présents de `moi.test.ts` et `curseurs.test.ts` tournent à `TAILLES.iphoneSE`.

## Limites

- Le serveur sert toujours `phraseDuJour` dans l'historique, mais l'écran ne s'en sert plus. Le contrat n'a pas été touché sur ce point.
- Les zones sûres de l'Android restent une estimation : aucun appareil Android n'a été mesuré.
- Avec un texte agrandi, si même une seule ligne ne tient pas, le corps défile en secours (D-112, point 3).

## Fichiers principaux

- `jeu/public/ecrans/moi.js`
- `jeu/public/textes/moi.js`
- `jeu/public/textes/commun.js`
- `jeu/src/serveur/routes/moi.ts`
- `jeu/CONTRAT.md`
- `jeu/tests/socle/moi-entier.test.ts`
- `jeu/tests/navigateur/moi-entier.test.ts`
- `jeu/tests/navigateur/moi-donnees.ts`
- `jeu/tests/navigateur/moi.test.ts`
- `jeu/tests/navigateur/curseurs.test.ts`
- `jeu/outils/captures-moi-entier.ts`
