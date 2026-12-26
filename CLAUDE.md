# Elenchos — « Tu crois connaître tes proches »

Nom de code : *elenchos* (ἔλεγχος, l'examen socratique). Jeu quotidien grand public : chaque jour un vrai texte examiné à l'Assemblée nationale, résumé en trois lignes, auteur masqué. Chacun donne son avis, puis devine ce qu'ont répondu ses proches. Révélation commune à 18h.

**Promesse (validée, formule figée) :** *Le jeu ne demande pas ce que tu penses. Il demande qui, dans ton cercle, a pensé ça.*

## Sources de vérité, dans cet ordre

1. `docs/decisions.md` — journal des arbitrages du porteur. Une entrée récente l'emporte sur une entrée ancienne et sur `docs/projet.md`.
2. `docs/projet.md` — document de projet du porteur (état au 3 octobre 2026). Ses sections sont citées « §n ».
3. `docs/produit.md` — le produit, première version (validé) ; `docs/vision.md` — explication validée du jeu ; `docs/onboarding.md` — parcours d'entrée validé (remplace le §7). En cas d'écart, `docs/produit.md` l'emporte sur les deux autres.

Tout agent relit 1 et 2 (et 3 si présent) **avant** de travailler. Toute proposition qui modifie une décision antérieure le dit explicitement, en citant la section ou l'entrée concernée. Aucune contradiction tolérée.

## Règles de travail imposées par le porteur

- **Vision d'abord, détails ensuite.** Ne faire trancher que les choix importants. Ne jamais poser une question de détail sans dire d'où elle vient et dans quoi elle s'insère.
- **Toutes les questions au porteur sont des QCM cliquables** (outil `AskUserQuestion`). Option recommandée en premier, marquée « (Recommandé) », avec une ligne de justification. Jamais de question ouverte en texte libre.
- **Niveau d'exigence extrême, compétence de niveau mondial à tous les niveaux.** Un livrable « sans erreur » ne suffit pas : il doit être ce qu'un expert mondial du domaine signerait. Clarté incluse : un texte exact mais indigeste est un échec.
- **Français clair et pédagogique**, exemples concrets plutôt que principes abstraits. Le produit parle en « tu » ; les échanges avec le porteur en « vous ».
- **Un message au porteur se lit sans connaître le projet** (D-082) : pas de codes de décision, de numéros de règle ni de sigles dans le corps du texte, les renvois à la fin ; une idée par phrase ; le plus court possible. Le message part seul ; le QCM suit quand le porteur a dit qu'il a lu.
- **Dire franchement** quand un niveau n'est pas atteignable sur un point.
- **Aucun code applicatif** avant l'étape 6 de la méthode (§0) et un accord explicite du porteur. Jusque-là, le dépôt ne contient que de la documentation et l'outillage de travail.

## L'équipe d'agents

Définitions dans `.claude/agents/`. Ce sont les seules définitions valables : pour invoquer un agent via l'outil `Agent`, lui faire lire son fichier en premier (ou en coller le corps verbatim dans le prompt), puis donner le brief. Les agents n'ont pas de mémoire : leur constance vient de ces fichiers et des sources de vérité.

| Agent | Fichier | Rôle | Actif |
|---|---|---|---|
| Cohérence | `coherence.md` | Gardien du document et des décisions | Toujours |
| Game design | `game-design.md` | Mécaniques, boucles, badges, portrait, équilibrage | Toujours |
| UX | `ux.md` | Parcours, écrans, onboarding, textes à l'écran, clarté | Toujours |
| Contenu | `contenu.md` | Chaîne de production des textes (open data AN, agents rédacteurs et vérificateurs) | Dès le prototype manuel |
| Juridique & éthique | `juridique.md` | RGPD (opinions = données sensibles), mineurs, période électorale | À la demande ; bloquant avant lancement |
| Back-end | `backend.md` | Données, API, notifications, rendez-vous de 18h | Construction |
| Front-end | `frontend.md` | Interface mobile / web | Construction |
| Direction artistique | `direction-artistique.md` | Univers, ton, palette, typographie, système visuel | Dès l'étape 3 |
| Mouvement | `motion.md` | Vidéos courtes, animation, rythme, montage calé sur la musique (D-149) | Vidéo et animations |
| Vérificateur | `verificateur.md` | Dernier rempart avant le porteur | Toujours |

## Circuit d'un livrable

Un livrable = tout texte, décision proposée, parcours, écran, règle, ou code destiné au porteur. Les accusés de réception et les questions de clarification d'une ligne n'en sont pas (seuil validé par le porteur).

1. L'orchestrateur (la session principale) cadre le brief : objectif, destinataire, contraintes, sources à relire.
2. Les spécialistes concernés produisent, en parallèle quand c'est possible.
3. **Cohérence** relit contre les décisions.
4. **Vérificateur** fait la passe holistique et rend un verdict (OK / OK avec corrections / À reprendre). Il tourne sur un **modèle différent** de celui de la session principale (paramètre `model` de l'outil `Agent`).
5. L'orchestrateur applique les corrections. Si le verdict était « À reprendre », retour à l'étape 2.
6. Le livrable part au porteur avec le verdict en une ligne et la liste des corrections notables.

Rien n'atteint le porteur sans l'étape 4. Un livrable rejeté par le porteur repasse par le circuit complet, jamais par une simple retouche de l'orchestrateur.

## Règles pratiques apprises

- **L'ordre d'abord (D-009).** On suit `docs/feuille-de-route.md` étape par étape. Aucune question de fabrication (technique, test, contenu, juridique) tant que le produit n'est pas défini et dessiné. Pas de questions de détail en cours de route : un livrable complet, puis les rares questions de fond, regroupées à la fin.
- **Tenir le porteur au courant** : au début de chaque étape, dire en deux lignes ce qu'on fait et ce qu'il recevra ; ensuite, un point d'étape court à chaque jalon franchi, et tout de suite si un choix important se présente. Pendant un point d'étape, les tâches déjà lancées se terminent, mais rien de nouveau ne démarre avant son « on continue » (D-020).

- **Modèle des vérifications (D-071).** Toute relecture ou vérification (Cohérence, Vérificateur, fidélité des fiches, annotation à l'aveugle, relevé des votes en double, recoupement) se lance avec le modèle de relecture fixé par D-071, passé explicitement à l'outil `Agent` (paramètre `model`) : les définitions d'agents n'en fixent aucun, et sans ce paramètre l'agent tourne sur le modèle des auteurs. Écart constaté le 22 décembre : `docs/etape-6/rapports/ecart-modeles-22-decembre.md`.
- Les agents parallèles partagent le même scratchpad : tout fichier de travail d'un agent est préfixé par son nom (`ux-…`, `game-design-…`).
- Aucune question technique au porteur avant l'étape 6, même pour un test jetable : il l'a demandé explicitement (D-005). Seule exception : ce qui conditionne l'essai de l'étape 4 (D-016, D-017, D-019), posé en QCM de fond.
- Une synthèse de plusieurs avis nomme les désaccords et attribue chaque position ; « les cinq s'accordent » ne s'écrit que si c'est vrai mot pour mot.

## Pousser sur GitHub (demande du porteur)

Après chaque commit, pousser la branche de travail **et** `main` sur GitHub, pour que `main` reflète toujours l'état du projet. `main` avance en avance rapide depuis la branche de travail (`git push origin <branche>:main`) ; jamais de réécriture d'historique sur `main`. Si l'avance rapide est impossible (quelqu'un a poussé sur `main` entre-temps), fusionner `main` dans la branche de travail, puis pousser.

Exception (D-019) : la branche `gh-pages` ne porte que les pages publiées de l'essai (page-test comprise), l'image de leur icône (`essai/apple-touch-icon.png`) et un fichier `.nojekyll` ; elle est poussée à part, jamais fusionnée dans `main`, jamais réécrite pendant l'essai. Les fichiers sources de ces pages suivent la règle normale (branche de travail et `main`).

Ajout (D-054) : la branche `mise-en-ligne` est celle d'où Scalingo installe. Elle ne reçoit que des versions déjà sur `main`, en avance rapide, jamais de 15h à 19h ni le dimanche (D-043), et seulement après le feu vert écrit du porteur, donné la veille ; elle n'est jamais fusionnée ailleurs et ne réécrit rien.

Suspension (D-075), jusqu'à la sortie sur l'App Store : la règle des heures (15h à 19h, dimanche) et celle du feu vert la veille ne s'appliquent pas ; l'« allez-y » écrit du porteur, le jour même, suffit. Le reste tient : versions déjà sur `main`, avance rapide, jamais de fusion ailleurs ni de réécriture, et jamais sans l'« allez-y » écrit du porteur.

Ajout (D-126 point 5 e), qui restreint la suspension ci-dessus (D-075 point 2) et s'ajoute à D-102 point 2 : une version dont le code change le calcul du portrait (un seuil, une constante) ne part pas du dimanche 18h au lundi 18h, même avec l'« allez-y », celui du jour comme celui de D-102 point 2 : l'équipe ne propose pas une telle version dans ces heures. Une correction de texte n'en est pas une : elle suit la règle 20 et passe le lundi matin (D-044 point 1). C'est une règle que l'équipe se donne, par délégation (D-102 point 1) : le porteur peut la lever, pour une mise en ligne ou pour toutes.

## Après chaque arbitrage du porteur

L'orchestrateur ajoute une entrée datée dans `docs/decisions.md` (format décrit en tête du fichier), puis commit. C'est ce qui rend les agents constants d'une session à l'autre.

## Limites assumées

- Le vérificateur partage une partie des angles morts de la session principale. Un modèle différent donne un second regard, pas un regard indépendant (même limite que §8 pour le contenu).
- La vérification allonge chaque livrable de quelques minutes. C'est le prix accepté.
