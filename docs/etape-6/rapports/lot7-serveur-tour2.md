# Lot 7 : journal des départs, ménage et marque

*Recopié par l'orchestrateur, depuis la version française écrite par le constructeur.*

Côté serveur de « Quitter un cercle », second tour, sur `4be8231`. **14 commits**, un par sujet, sans aucune réécriture d'historique. Rien n'est poussé ni fusionné. La branche à relire est à `085648b`.

**Migration : oui.** Un seul fichier nouveau, `jeu/src/base/migrations/0015-departs.sql`, en quatre parties. Aucune ligne ancienne n'est rattrapée.

Fichiers partagés : **aucun n'est touché**. Le diff des six fichiers est vide.

Une correction d'abord. Mon commit `c644860` justifiait la règle du message du soir par D-010, point 3 (« aucune relance »). C'est une mauvaise lecture : D-029 dit que le message quotidien n'est pas une relance. Le commit `085648b` met la vraie raison dans les commentaires (voir « Le message du soir »).

## Ce qui est fait

**1. Le journal des départs.**
- Migration, partie 1 : la table `depart` (joueur, cercle, jour). Elle n'a aucune clé étrangère. Le jeu ne peut qu'y ajouter des lignes.
- `partir` (`quitter.ts`) écrit une ligne par départ.
- Nouveau fichier `src/serveur/restauration.ts` : après la restauration d'une sauvegarde, il rejoue les départs, après les effacements.
- « Tout effacer » efface les lignes du joueur.
- Le ménage garde chaque ligne 35 jours. C'est la plus longue rotation des sauvegardes écrite dans P-32 (30 jours), plus 5.

**2. Le ménage de chaque jour efface les cercles vides.**
- `effacerCerclesVides` efface un cercle resté sans membre, avec son histoire (D-102, point 3 ; CONTRAT 2.6).
- `BilanMenage` gagne `cerclesVides` et `departs`.

**3. La marque `cercle_quitte`.**
- Migration, partie 2 : le déclencheur `membre_apres_entree` retire la marque quand le joueur entre dans un cercle ou en crée un.
- `partir` ne pose la marque que si le départ le laisse sans aucun cercle.
- Mots du fichier emporté : « tu as quitté au moins un cercle (le jeu ne garde ni lequel ni quand) ».

**4. La revue de code (`lot7-revue-code.md`).**
- Constat 1 : le ménage prend le verrou du cercle avant d'effacer un cercle vide.
- Constat 2 : Quitter répond `{quitte:true}` dès que le départ est fait. Si son second temps (le ménage) échoue, il réessaie une fois. Puis il écrit une ligne au journal, avec le seul type de l'erreur et aucun identifiant.
- Constat 3 :
  - les mots du fichier emporté, ci-dessus ;
  - `outils/controle.ts` refuse désormais un `A_ECRIRE` dans `jeu/src/`, sauf dans `controles-textes.ts`.
- Constat 4 : traité par Juridique, point 7 ci-dessous.
- Constat 5 : `POST /api/deviner/ouvrir` prend le verrou du cercle, après la vérification d'appartenance et avant de lire la journée.
- Constat 6 : c'est le côté du lot 3 (`figerLesTemperaments` prend le verrou du cercle). Avec mon ordre des verrous, Quitter prend déjà ce verrou en premier.
- Constat 7 : la liste est plus bas, dans « Pour le rapport ».
- Constat 8 : l'en-tête de `routes/etat.ts` est corrigé.

**5. Lot 1 : la clé de verrou canonique.**
- Quitter prend `hashtextextended('cercle:' || $1::uuid::text, 0)`.
- Son test envoie le numéro du cercle en majuscules pendant une entrée.

**6. Le défi arrêté.**
- Nouveau parcours `defi_arrete` (`contrat.ts`, `routes/entree.ts`). Pour l'instant, `ecran.js` le renvoie à l'accueil.
- L'invité dont l'invitant part pendant le défi reçoit désormais cet état. Avant, il tombait dans une impasse.

**7. Juridique (`quitter-lien-cascades-juridique.md`, constat 4).**
- Au départ, le lien qui avait fait entrer le joueur perd l'heure de sa liaison.
- Migration, partie 3 : `membre_avant_depart` est redéfini. Il pose `lie_le` au 1er janvier 1970 à 0 h UTC, la même valeur pour tous.
- Le lien reste « servi » et ne se rouvre jamais (P-29). Le ménage le garde.
- Aucun rattrapage : avant ce tour, seuls des départs par « Tout effacer » existaient, et ces comptes sont partis.

**8. L'ordre des verrous : ce que j'ai changé pour le suivre.** La règle : les cercles, en ordre croissant, avant toute écriture.
- `effacement.ts` gagne trois aides :
  - `verrouillerLesCercles` : forme en minuscules, sans doublon, en ordre croissant, avec la clé du lot 1 ;
  - `cerclesDe(joueurs)` ;
  - `cerclesSansMembre`.
- `effacerJoueurs` verrouille tous les cercles des joueurs, et les cercles déjà quittés, avant sa première écriture.
- `effacerCerclesVides` verrouille tous les cercles vides avant le premier DELETE.
- `menage.ts`, `passe` :
  - il lit les joueurs échus et les cercles vides ;
  - il verrouille tous leurs cercles en un seul passage croissant, puis il efface ;
  - l'INSERT de `tache_du_jour` vient avant les verrous, car ce n'est pas une ligne du jeu.
- `reglages.ts`, premier temps de « Tout effacer », dans cet ordre :
  1. tous ses cercles, en ordre croissant ;
  2. puis la clé `'joueur:'` ;
  3. puis il relit ses cercles. Si une entrée s'est glissée entre-temps, il lève une erreur, et la route réessaie une fois ;
  4. puis `avantDepart`, puis le reste.
- `quitter.ts` prenait déjà son verrou de cercle en premier. J'y ai seulement ajouté un commentaire.
- **L'écart à la lettre de la règle est accepté par le coordinateur.** La clé `'joueur:'` vient *après* les cercles, et non avant :
  - c'est la seconde clé du déclencheur d'entrée : l'entrée prend le cercle, puis `'joueur:'` (migration 0002, `membre_avant_entree`) ;
  - Quitter les prend dans le même ordre ;
  - c'est la seule forme sans cycle. Si « Tout effacer » prenait `'joueur:'` en premier, il tiendrait `'joueur:'` en attendant le cercle A, pendant que Quitter du même joueur tiendrait le cercle A en attendant `'joueur:'` ;
  - le verrou de joueur du lot 3 est d'une autre classe (1811, les tempéraments). Aucun départ ne le prend : les lignes de tempérament d'un partant ne s'écrivent que sous le verrou de son cercle.
  - Le coordinateur en informe le lot 3.

**9. Le message du soir ne part qu'aux joueurs qui ont un cercle.** Le détail est dans la section suivante.

## Le message du soir (vos cinq questions)

**1. La condition, pour Apple et pour le web.**
- Migration, partie 4 : la fonction `cloison_a_un_cercle(joueur)`. Elle tourne avec les droits de son auteur, sous le module interne « cloison », et ne répond que oui ou non, rien d'autre.
- Seul le module de l'envoi peut l'appeler (`roles.ts`). Sans elle, ce module ne peut pas lire `membre` : il n'a ni le droit ni la règle de cloisonnement pour cela.
- `planificateur.ts` ajoute `AND cloison_a_un_cercle(a.joueur_id)` à quatre endroits :
  - la liste du soir pour Apple ;
  - la liste du soir pour le web ;
  - les deux relectures des envois retenus après une coupure (`retenusConfirmes`, `retenusWebConfirmes`).
- C'est pourquoi la réponse est **migration : oui**. Elle tient dans la migration des départs, sans fichier de plus.

**2. L'abonnement reste.** Le test vérifie que l'abonnement Apple et l'abonnement web sont toujours là. Rentré dans un cercle, le joueur retrouve le message sans redonner son accord.

**3. Les autres sortes d'envoi.**
- L'annonce d'arrivée (`'arrivee'`, `cercles.ts`) va à l'invitant, qui est membre par construction. Ses liens partent en cascade quand il part : un joueur sans cercle ne la reçoit donc jamais.
- L'e-mail de code ne part qu'à la demande du joueur lui-même.
- Il n'y a aucune autre sorte d'envoi.

**4. Un joueur dont tous les cercles dorment.** Rien n'a changé.
- Il a encore des places, donc le message part toujours, sous sa forme « vote » ou « question » (`formeMessage18h`).
- On répond toujours, et le vote et les auteurs tombent toujours (E1).
- C'est la même chose que D-029 pour la pause.

**5. Le test, par les vraies routes**, dans `quitter.test.ts`, dans les deux modes.
- Olga, Bruno et Carl sont dans « Famille ». Bruno est aussi dans « Amis ». Chacun a un abonnement Apple et un abonnement web.
- Lundi : les trois reçoivent le message.
- Olga et Bruno quittent « Famille » par `POST /api/cercle/quitter`.
- Mardi : Bruno et Carl le reçoivent, par les deux voies. Olga ne reçoit rien, et ses abonnements restent.
- Olga crée un cercle par `POST /api/cercle`. Mercredi : les trois le reçoivent de nouveau.
- Pour rentrer dans un cercle, j'ai pris la création. Une entrée par un lien écrit la même ligne `membre`, mais ce test ne la joue pas.

**D'où vient la règle.**
- Ni `produit.md` ni `regles.md` ne disent ce que reçoit un joueur sans cercle.
- Sans cercle, le jeu ne lui ouvre que « nommer un cercle ». Le message lui annoncerait une révélation et une question qu'il ne peut ni voir ni jouer.
- C'est donc la lecture prudente, comme vous l'avez demandé. C'est une règle nouvelle, à faire ratifier.

## Les commits

| Commit | Contenu |
|---|---|
| `cc507d3` | Le ménage prend le verrou du cercle avant d'effacer un cercle vide (constat 1) |
| `2a013e8` | Journal des départs (partie 1), et son rejeu après une restauration |
| `e7612d8` | Le ménage de chaque jour efface un cercle resté sans membre |
| `412084b` | `defi_arrete`, pour l'invité dont le défi s'arrête |
| `c932db6` | Quitter prend son verrou sur la clé canonique (lot 1) |
| `f1f8acc` | La marque `cercle_quitte` ne vit que chez un joueur sans cercle (partie 2), et les mots du fichier emporté |
| `a8a9ff1` | « quitte », même si le ménage échoue (constat 2) |
| `f72c328` | Le contrôle refuse un `A_ECRIRE` dans `jeu/src/` |
| `93f1ebf` | Une manche ne s'ouvre jamais avec un proche en train de partir (constat 5) |
| `eb0afcf` | En-tête de `etat.ts` (constat 8) |
| `e76262f` | L'ordre des verrous des départs |
| `385c8b9` | Le lien perd l'heure de sa liaison (partie 3, Juridique) |
| `c644860` | Le message du soir, seulement aux joueurs qui ont un cercle (partie 4) |
| `085648b` | Commentaires seulement : la bonne source de cette règle |

## Vérifications

| Vérification | Résultat |
|---|---|
| `tsc`, dans les deux configurations | sans erreur, avant chaque commit |
| `npm run -s controle` | 0, avant chaque commit |
| `npm run -s build` | 201 sur 201 |
| Suite complète du socle, sur une copie de l'index de chaque commit (elle couvre les deux modes) | au dernier commit, `085648b` : 771 sur 771 |
| Tests navigateur, avec le Chromium déjà installé : deviner, reglages, compte, moi, entree, porte-web, coupure | 154 sur 154 (après `c644860`) |
| `tests/interface/ecran.test.ts` | 18 sur 18 (après `412084b` ; `ecran.js` n'a plus changé depuis) |
| L'ancien code (`4be8231`), redémarré sur une base mise à jour par le nouveau, puis le nouveau redémarré ; trois passes, dans les deux modes | tout est bon |
| Sonde : les droits d'un ancien serveur sur la nouvelle fonction | droit du module de l'envoi : oui, puis non après l'ancien serveur, puis oui au redémarrage du nouveau |

Les suites des commits précédents :
- 753, 753, 755, 755, puis 767 tests passés.
- 769 : au premier passage, 2 échecs dans `effacement.test.ts`. Son montage remettait l'invité sur le lien sans heure récente ; c'est corrigé.
- 771 : au premier passage, 2 tests annulés. L'imitation d'un ancien serveur donnait un droit sur une fonction qu'il ne connaissait pas ; c'est corrigé.

## Contre-épreuves

Chacune casse le code exprès, puis le fichier est remis à l'identique, octet pour octet. Toutes échouent comme prévu.
- **Le ménage sans le verrou du cercle** : Tom, qui entre pendant le ménage, est perdu.
- **Le journal des départs**, quatre fois :
  - sans l'INSERT ;
  - sans l'effacement par « Tout effacer » ;
  - sans l'étape des 35 jours ;
  - sans le rejeu.
- **Les cercles vides** : sans l'effacement ; sans le verrou (Ève entre pendant le ménage).
- **`defi_arrete`** : deux points de coupure, et les deux échouent.
- **La clé canonique** : un numéro en majuscules pendant une entrée.
- **La marque** :
  - sans le déclencheur, la marque reste après un nouveau cercle ;
  - sans `if (dernier)`, la marque est posée même quand le joueur garde d'autres cercles.
- **Le ménage en échec** : la réponse n'est plus « quitte ».
- **Le contrôle** : un `A_ECRIRE` posé dans `src/serveur/restauration.ts` donne le code 1, et le fichier est nommé.
- **L'ouverture d'une manche sans le verrou** : erreur 500.
- **L'ordre des verrous**, quatre fois :
  - le premier temps de « Tout effacer » sans les verrous de cercle ;
  - `effacerJoueurs` sans son verrouillage préalable ;
  - `passe` sans son verrouillage préalable ;
  - Quitter qui prend son verrou après `manche FOR UPDATE`.
- **L'heure du lien** : sans la colonne `lie_le`, l'heure reste.
- **Le message du soir** : sans la condition côté Apple, puis côté web, Olga reçoit le message.

Les deux tests « un départ pendant la révélation » ne peuvent pas échouer dans cette copie, car le figeage n'y prend aucun verrou. Ils prendront leur sens après la fusion du lot 3.

## Lignes à fusionner dans les fichiers partagés

Aucune : je n'ai touché aucun fichier partagé.

Fichiers d'autres lots modifiés, au plus petit :

- **Code :**
  - `outils/controle.ts` ;
  - `public/ecran.js` (`case 'defi_arrete'`) ;
  - `src/contrat.ts` ;
  - `routes/entree.ts`, `routes/etat.ts` (en-tête), `routes/deviner.ts`, `routes/reglages.ts` ;
  - `planificateur.ts`, `roles.ts`, `carte.ts`, `emporter.ts`, `effacement.ts`, `menage.ts` ;
  - `src/base/LISEZMOI.md`.
- **Tests :**
  - `menage.test.ts` : un cercle vide et deux lignes de départ en plus. Le bilan attendu passe à `departs: 1, cerclesVides: 1`. Les lignes échues effacées passent de 15 à 17. Le compte de `cercle` baisse de 1.
  - `effacement.test.ts` : le montage qui remet l'invité sur le lien lui donne aussi une heure de liaison récente, puis remet l'ancienne.
  - `planificateur.test.ts` : une aide `dansUnCercle`. Zoé et Yann reçoivent une place dans « Famille ». Les comptes d'envois ne changent pas.
  - `coupure.test.ts` : les 20 joueurs « Proche » sont rangés dans deux cercles de dix. Les comptes d'envois ne changent pas.
  - `porte-web.test.ts` : les six joueurs sont rangés dans un même cercle. Les comptes d'envois ne changent pas.
  - `tests/interface/ecran.test.ts` : le test 8 bis.

## Changements proposés au contrat

**CONTRAT.md, partie 2.1.** Une ligne pour `defi_arrete` :
- pour l'instant, l'état renvoie à l'accueil ;
- ensuite, l'écran du défi arrêté, avec `POST /api/tout-effacer`.

**`GET /api/etat`.** Sa description gagne `defi_arrete`.

**CONTRAT.md, partie 2.13.** Le message du soir ne part qu'aux joueurs qui ont au moins un cercle. L'abonnement est gardé.

**DECISIONS-TECHNIQUES, partie 6.4**, proposée ainsi :
- la table `depart` : 35 jours, aucune clé étrangère, le jeu ne peut qu'y ajouter des lignes ;
- les déclencheurs `membre_apres_entree` et `membre_avant_depart` redéfini ;
- la fonction `cloison_a_un_cercle`, donnée au seul module de l'envoi ;
- **l'ordre des verrous, pour tout le jeu :**
  1. d'abord les verrous de joueur du lot 3 (classe 1811, les tempéraments) ;
  2. puis les verrous de cercle (clé du lot 1, `hashtextextended('cercle:' || id::uuid::text, 0)`). Ils se prennent en ordre croissant de leur forme canonique, tous avant la première écriture, `avantDepart` compris ;
  3. puis la clé `'joueur:'`, après les cercles, comme dans le déclencheur d'entrée (`membre_avant_entree`). C'est la seule forme sans cycle avec une entrée ou un « Quitter » du même joueur ;
  4. puis les lignes.

  L'écart à « les joueurs d'abord » est accepté par le coordinateur, et le lot 3 en est informé. Aucun départ ne prend le verrou de joueur du lot 3.

## A_ECRIRE posés

Aucun. Un seul a été retiré : celui de `emporter.ts`, remplacé par les mots du fichier emporté.

## Pour le rapport (demandé, pas construit)

**Constat 7 : la liste complète de ce qui part au départ.** En plus de ce que disait le premier rapport, partent aussi, en cascade :
- le défi en cours d'un invité qui n'est pas encore entré ;
- les liens qu'il avait envoyés à des membres encore présents, avec leur score ;
- toutes ses cartes passées dans les manches du cercle, pas seulement celle du jour ;
- son visage, sur les cartes où on l'avait désigné.

Rien de tout cela ne sort du cercle quitté.

**Constat 2 : une ligne pour les écrans.** Après une erreur sur Quitter, les écrans du lot 7 doivent relire `GET /api/etat` et `/api/cercles` avant de dire que le départ a échoué.

**Les mots de Juridique, à poser dans les écrans par UX et le front-end :**
- « Si tu as quitté un cercle : une marque qui le dit, sans dire lequel ni quand. Elle sert à te montrer les bons mots si tu n'es plus dans aucun cercle. »
- « après le départ, plus rien ne relie directement le compte au cercle ; un rapprochement par les dates reste possible pour qui lit la base »
- Sur la confirmation de Quitter : « Les invitations que tu as envoyées pour ce cercle ne marchent plus. »
- Sur la page : « Si ton entrée s'arrête avant que ton compte soit créé, tes réponses sont effacées au bout de 7 jours, et tu peux les effacer toi-même avant. »
- Sur la page : « Si ton entrée s'arrête avant que ton compte soit créé : 7 jours. Une invitation vaut 7 jours. »

### Reprendre un défi arrêté (vérifié, pas construit)

**La phrase du lot M, mot pour mot :**

> Si un proche t’envoie une nouvelle invitation avant, elles seront reprises.

**Où elle est.**
- **Dans le code :** `jeu/public/textes/entree.js`, ligne 121, clé `ENTREE.defiArrete.reprise`. Elle n'est que sur la branche `lot-7-ecrans` (dernier commit `a76d074`). Elle n'est ni dans `main` ni dans `origin/main`.
- **Dans les documents, sur `origin/main` :**
  - `docs/decisions.md`, ligne 1198 : D-115, point 18, l'écran. Sa condition est ligne 1202 : « La ligne de la reprise n'entre dans l'écran qu'une fois vérifié, par le test que demande Juridique, que le serveur reprend ces réponses avec un nouveau lien. Personne ne l'a vérifié. »
  - `docs/etape-6/mots-jeu-entier.md`, partie 17.2, lignes 946 et 955. Sa condition est aux lignes 967 à 970.
  - `docs/etape-6/rapports/lot-m-apres-revues-23-decembre.md`, ligne 35 : « Le serveur doit reprendre ces réponses, ce que je n'ai pas vérifié. »

**L'écran qui la montrerait, et dans quel cas.**
- C'est l'écran « Ce lien ne marche plus » du défi arrêté : `jeu/public/ecrans/defi-arrete.js`, sur `lot-7-ecrans`.
- Il s'adresse à un invité encore sans compte, dont le défi n'existe plus. Le cas typique : son invitant a quitté le cercle. C'est aussi le cas si l'invitant a tout effacé, ou si le cercle a été effacé.
- La ligne est éteinte. Elle ne s'affiche que si `MONTRER_LA_REPRISE` est vrai (ligne 35 du même fichier, utilisée ligne 120), et cette constante vaut `false`.
- Le test navigateur de cette branche (`jeu/tests/navigateur/defi-arrete.test.ts`, ligne 85) vérifie qu'elle est absente.

**Est-elle déjà en ligne ? Non.**
- Elle n'est pas sur `origin/mise-en-ligne` (commit `38fffe7`).
- Même sur `lot-7-ecrans`, elle ne s'affiche pas.
- Je ne vois pas à partir de quoi la version TestFlight a été fabriquée. Une version faite à partir de `main` ou de `mise-en-ligne` ne contient pas cette phrase.

**Une phrase voisine, elle, est en ligne.**
- C'est `jeu/public/textes/compte.js`, ligne 131, clé `COMPTE.rejoindre.lienExpire.texte` : « Une invitation vaut 7 jours. Demandes-en une nouvelle à {invitant} : tes réponses seront reprises. »
- Elle est sur `origin/mise-en-ligne`.
- L'écran « Rejoindre » la montre (`jeu/public/ecrans/compte.js`, ligne 598) à un joueur **qui a déjà un compte**, quand son lien a expiré avant qu'il touche « Rejoindre » (`POST /api/rejoindre` répond `lien_expire`).
- C'est le chemin des comptes (règle 15). Mon essai ne le couvrait pas, et je ne l'ai pas vérifié dans ce tour.

**Ce que fait le serveur aujourd'hui pour un invité sans compte**, selon ce qu'il avait déjà fait au moment de l'arrêt :
- **Cas A, il avait répondu à un texte.**
  - Avec un nouveau lien et son accord, le défi reprend au deuxième texte (T02).
  - Son pari contre le nouvel invitant sur le premier texte (T01) n'a jamais lieu.
  - Le bilan dit `trouves 2`.
  - `POST /api/lien` répond `reprise: null` pour un joueur provisoire.
- **Cas B, il avait répondu aux trois textes.**
  - Il est `entree_finie` tout de suite.
  - Chaque réponse reçoit une erreur 409, et le bilan donne `etape_incorrecte`.
  - `GET /api/compte` donne `but 'connexion'`.
  - C'est une impasse, qui existait déjà avant mon changement.
- **Donc la phrase est à moitié vraie dans le cas A, et fausse dans le cas B.**

**Ce qu'il faudrait pour la rendre vraie**, sans migration :
- traiter un joueur provisoire dont on a gardé les réponses comme la règle 15 : garder les réponses, refaire les paris, lier le lien au premier pari, et garder un compteur `faits` ;
- `repondre` accepte `reponse: null` ;
- `POST /api/lien` renvoie `reprise` pour un joueur provisoire.

Deux précisions :
- les 7 jours comptent depuis le premier accord ;
- D-065, point 2, s'applique aussi : les textes d'entrée doivent rester les mêmes d'un cercle à l'autre.

### Comment couper chaque chemin

**L'effacement des cercles vides.**
- Il suffit d'un `return 0` en tête de `effacerCerclesVides`. Les tests qui vérifient l'effacement partiraient aussi.
- `REGLAGES.quitter.dernier` et sa ligne dans « Qui, durée, droits » deviendraient faux.
- Le cercle resterait pour toujours. Personne ne pourrait le voir ni y entrer. Cela va contre la durée limitée (Juridique 1.4, point 4).

**Le Mesuré et Le Tranché au dernier départ.**
- Il suffit de retirer la ligne `if (dernier) DELETE FROM temperament …` de `partir`.
- `REGLAGES.quitter.dernierTemperament(s)` deviendrait faux.
- L'ancien titre se montrerait de nouveau à la rentrée dans un cercle, jusqu'au calcul du dimanche.

**L'Original et Le Pont.** On ne peut pas les couper. La cascade sur `(membre_id, cercle_id)` date de la migration 0001.

## Limites

**Un ancien serveur après le nouveau, en mode `roles`.**
- Un ancien serveur qui redémarre après le nouveau retire au module de l'envoi son droit sur `cloison_a_un_cercle`. C'est vérifié par la sonde.
- L'envoi du soir du nouveau serveur échoue alors, jusqu'à ce que le nouveau redémarre.
- L'ancien serveur, lui, envoie à tout le monde.
- Je ne l'ai pas essayé de bout en bout.

**Les autres fenêtres de l'ancien code :**
- aucune ligne de départ n'est écrite ;
- la marque est posée à chaque départ ;
- un ancien « Tout effacer » laisse des lignes de départ jusqu'à 35 jours.

**Les 35 jours** sont une constante (`menage.ts`), liée aux rotations des sauvegardes de P-32. Si elles s'allongent, ce nombre doit suivre.

**Le journal des départs n'est pas dans le fichier emporté.** C'est une question d'article 15, à poser à Juridique.

**`defi_arrete` demande une nouvelle version de l'application**, plus `FABRICATION_MINIMALE`.

**Qui reçoit `defi_arrete`.**
- Un créateur dont le lien expire en plein défi le reçoit aussi.
- Un joueur provisoire sans aucune réponse reste `dehors`.

**Des courses résiduelles, rares :**
- une entrée validée entre la lecture et les verrous de `effacerJoueurs` ;
- dans « Tout effacer », un essai de plus et une ligne au journal ;
- un interblocage entre Quitter et une entrée qui écrirait le lien avant de prendre le verrou de son cercle. PostgreSQL le détecterait. Je ne l'ai pas vérifié dans `compte.ts`.

**Des tests qui lisent toute la base.** Les tests de l'ordre des verrous lisent `pg_locks` sur toute la base. Ils supposent qu'aucun autre test ne tourne en même temps sur le même PostgreSQL.

**Des points faibles des tests :**
- dans le test en majuscules, « l'invité reste » est vrai d'avance ;
- le contrôle de l'ancien code n'a aucune entrée par un lien, donc sa sonde « liens sans heure » lit 0. Le test dédié couvre ce chemin.

**La limite de Juridique elle-même.** `accord_invitant_le` et `expire_le` laissent encore une fenêtre de 7 jours pour un rapprochement par les dates.

**Pas construit :** la rotation du journal des effacements.

**Un commentaire en retard.** Le commentaire de `retenusConfirmes` (`planificateur.ts`) ne dit pas encore la condition du cercle. C'est une ligne à ajouter à la fusion.

## Décisions touchées

- P-32, P-31, P-29, article 17.
- D-102, point 3 ; D-065, point 2 ; D-115.
- Règles 4, 5, 13 et 15.
- D-029 et E1 : lues seulement, sans changement.
- D-010, point 3 : mal citée dans `c644860`, corrigée dans `085648b`.
- L'ordre des verrous du lot 3 : la clé `'joueur:'` vient après les cercles. C'est accepté par le coordinateur, et le lot 3 en est informé.
- Une règle nouvelle, à faire ratifier : pas de message du soir pour un joueur sans cercle.

Ma base de test est arrêtée, et son dossier est effacé. Les copies de travail sont effacées.
