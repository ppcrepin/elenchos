# Lot 7 serveur, sixième tour : la restauration sans liste fausse

*Recopié par l'orchestrateur, d'après le rapport du lot 7 serveur du 24 décembre 2026. Travaux en cours, non relus.*

*Back-end, 24 décembre 2026. Branche de travail du lot 7, après `272bd16`. Source : `docs/etape-6/rapports/lot7-serveur-tour5-revue-code.md` (verdict « OK avec corrections »). Rien n'est poussé ni fusionné.*

**Migration : non.** Aucune table, aucune fonction, aucune règle de la base ne change. La 0015 n'est pas touchée.

## En bref

- **Une liste fausse n'efface plus rien.** Chaque lecture rend une liste étiquetée : sa sorte, son nombre, son empreinte. Une liste coupée, échangée, retouchée ou recopiée de travers est refusée. Rien n'est effacé.
- **Un cercle encore habité absent de la liste « en service » fait refuser**, sauf demande expresse nommée.
- **La restauration se fait serveurs arrêtés**, du début à la fin, puis un pas « Rouvrir le jeu ».
- **L'annonce et le miroir ne se lisent plus au-delà de 7 jours** après la liaison du lien, même avant le passage du ménage.
- **Le LISEZMOI se dit référence pour un développeur**, et chaque ambiguïté relevée par la revue est levée.

## Les commits

| Commit | Sujet | Constat |
|---|---|---|
| `6078f99` | Listes étiquetées, gardes, listes de la copie, nombres du passage à blanc, vérification du pas 4 ; un test par cas | 1 et 3 |
| `b0b5be1` | Serveurs arrêtés de bout en bout ; pas 5 « Rouvrir le jeu » ; en-tête de `restauration.ts` ; contrat, partie 13 | 2 |
| `2c2fa1f` | LISEZMOI : référence pour un développeur ; les ambiguïtés levées | 6 |
| `c205f92` | 6.4 : l'ordre de la ligne du journal, la fréquence du ménage | 4 |
| `244f29f` | L'annonce et le miroir bornés à 7 jours ; contrat 2.3, 2.7, 2.12 ; test de `cercle` non null | 5 |

## Constat 1 : une liste fausse mais non vide

**Les listes.**
- `lireLesCerclesEnService` (pas 1) rend une liste « en_service ».
- `lireLesCerclesDeLaCopie` (pas 2) rend, d'une seule lecture, deux listes : « habites » et « deja_vides ».
- Le passage à blanc rend une liste « vises ».
- Chaque liste porte `sorte`, `nombre`, `empreinte` (SHA-256 de la sorte, du nombre et des numéros rangés) et `ids`.

**Ce que refusent le passage à blanc et l'effacement**, sans rien effacer :
- une liste qui n'a pas exactement ces quatre clés ;
- une liste d'une autre sorte que celle attendue à sa place : deux listes échangées ;
- un numéro qui n'a pas la forme d'un identifiant : espace, guillemets, accolades, tirets ôtés, majuscules, chaîne vide ;
- deux fois le même numéro ;
- un nombre qui ne correspond pas aux numéros : une liste coupée ;
- une empreinte qui ne correspond plus : une liste retouchée, même avec un nombre recalculé à la main ;
- une demande expresse inconnue, ou qui ne vaut pas `true` ;
- la liste « en service » vide sans `enServiceVide`, et `enServiceVide` avec une liste non vide ;
- deux listes de la copie qui se recoupent : elles viennent de deux lectures ;
- un cercle de la base absent des deux listes de la copie : elles viennent d'une autre base ;
- des rejeux pas faits en entier : un joueur du journal des effacements encore là ou sans sa ligne, une place du journal des départs encore là ou sans sa ligne ;
- un cercle habité absent de la liste « en service », sans `habitesHorsService` ;
- un cercle déjà vide dans la copie absent d'elle, sans `videsHorsService` (constat 3, plus bas) ;
- une demande `habitesHorsService` ou `videsHorsService` sans son cas.

**L'effacement** reçoit en plus `confirmes`, la liste « vises » du passage à blanc. Il refait tout, et n'efface que si l'empreinte des cercles visés est celle de `confirmes`.

**Les nombres du passage à blanc** : `copie`, `enService`, `absentsDuService`, `vises`. Le LISEZMOI dit contre quoi les juger :
- `absentsDuService` ne dépasse pas le nombre de départs datés du jour de la copie ou après, plus trois fois celui des effacements. Un « Quitter » vide un cercle au plus ; un « Tout effacer », trois (règle 3) ;
- `enService` dépasse `copie − absentsDuService` du nombre de cercles créés depuis la copie ;
- sans demande expresse, `vises` est égal à `absentsDuService`. C'est vrai par construction : sinon le geste refuse.

**Les tests** (`tests/socle/quitter.test.ts`, bloc « Les gardes de l'effacement des cercles disparus », deux modes). Chaque test joue sa scène lui-même ; chacun passe lancé seul, dans les deux modes (essayé un par un) :
1. sonde 1, la liste « en service » coupée d'un numéro, puis avec son nombre recalculé à la main ;
2. sonde 2, deux listes échangées, dans chaque sens, et la liste « habites » donnée comme `confirmes` ;
3. sonde 3, des numéros recopiés de travers : espace avant, espace après, guillemets, accolades, sans tirets, majuscules, vide ; un doublon ; une clé en trop ; un tableau nu ;
4. la liste vide fabriquée à la main, `enServiceVide` avec une liste non vide, une demande inconnue, une demande qui ne vaut pas `true` ;
5. la vraie liste vide d'une base sans aucun cercle : refusée sans `enServiceVide`, acceptée avec ;
6. **seuls les cercles absents de la liste « en service » sont visés** : c'est le test indépendant que demandait la remarque de la revue ;
7. les nombres du passage à blanc, et `confirmes` coupée ou venue d'un autre passage à blanc ;
8. un cercle habité absent de la liste « en service » ; la demande sans objet ;
9. un cercle déjà vide de la copie absent de la liste « en service » ;
10. les listes de la copie lues après les rejeux (constat 3) ;
11. deux listes de la copie de deux lectures, qui se recoupent ;
12. des rejeux pas faits : la ligne absente, puis la ligne revenue mais la place ou le joueur encore là ; un joueur effacé dont une ligne reste ailleurs ; un cercle de la base absent des listes de la copie ;
13. sous un autre module que le ménage, les deux lectures, les deux temps et la vérification lèvent une erreur.

Le test d'Eve et Quentin suit les nouveaux gestes, du `pg_dump` à la seconde passe. Il essaie aussi le passage à blanc refusé entre les deux rejeux, et la vérification faite trop tôt.

La vérification refuse les mêmes listes fausses (sondes 1 à 3, listes qui se recoupent, listes d'une autre base) : des listes fausses ne donnent pas de vérification.

## Constat 2 : la coupure ne survit pas à la restauration

**Le choix : arrêter les serveurs pendant toute l'opération.** Chez Scalingo, `web` à 0, le seul conteneur du jeu (`Procfile`). C'est le plus sûr, pour quatre raisons :
- **Recouper après la restauration laisse une fenêtre.** La copie ramène sa ligne de coupure, d'ordinaire jeu ouvert. Chaque serveur relit cette ligne toutes les 10 secondes. Entre la restauration et le recoupement, le jeu est ouvert sur une base où les joueurs effacés existent de nouveau. Serveurs arrêtés, il n'y a pas de fenêtre.
- **Le lien de la copie peut ne plus être connu.** S'il a été refait depuis, le porteur ne peut pas recouper par le lien.
- **Rien ne tourne** : ni échange, ni message de 18h, ni ménage, ni un ancien serveur qui redémarrerait (6.4).
- **Les deux lectures du pas 1 voient la même base** : c'est la remarque 1 du quatrième tour, réglée sans la coupure.

**Ce qui est écrit :**
- LISEZMOI, pas 0 : arrêter tous les serveurs, et pourquoi couper ne suffit pas ;
- LISEZMOI, pas 5 « Rouvrir le jeu » : redémarrer avec le code qui tournait avant ; la coupure qui vaut est celle de la copie, son état et son lien ; ouvrir le lien pour lire l'état ; le refaire s'il a été refait depuis la copie ; effacer le fichier des listes ;
- l'en-tête de `restauration.ts` : pas 0 à 5 ;
- `CONTRAT.md`, partie 13 : une puce sur ce que ramène une restauration.

## Constat 3 : les cercles déjà vides de la copie

Le pas 2 lit les deux listes de la copie, d'une seule lecture (`lireLesCerclesDeLaCopie`).

**J'ai rendu la règle plus stricte que sa lettre, et voici pourquoi.** La lettre dit : au pas 4, tout cercle vide absent de la liste « en service » doit être dans la liste des déjà vides ; sinon, le dire. Elle laisse passer un cas : les listes de la copie lues après les rejeux. Atelier, vidé par les rejeux, passe alors pour déjà vide dans la copie. Le pas 4 ne dit rien, et Atelier revient vide. J'ai donc fait deux choses :
- **l'effacement refuse** si un cercle déjà vide de la copie est absent de la liste « en service », sauf `videsHorsService`. L'interrupteur éteint, ce cas est le signe d'une liste fausse, ou de listes lues trop tard ;
- **la vérification du pas 4 dit les deux** : `revenusVides` (la règle telle que la revue l'écrit) et `videsDeLaCopieHorsService` (le cas qu'elle manquait). `ok` est faux dans les deux cas, sauf `videsHorsService` pour le second.

Tests : la vérification faite trop tôt dans le test d'Eve et Quentin (`revenusVides`) ; les listes lues après les rejeux (refus, puis `videsDeLaCopieHorsService`) ; le cercle déjà vide avec et sans la demande.

**La remarque de la revue sur l'interrupteur** : la raison « un cercle déjà vide n'a pas pu être effacé en service » ne tient que l'interrupteur éteint. Le code et le LISEZMOI le disent : allumé depuis la copie, le ménage a effacé ces cercles en service, la demande `videsHorsService` les laisse, et le ménage les efface de nouveau à son passage.

## Constat 4 : 6.4

- `{"evenement":"erreur","erreur":"42501","detail":"envoi interrompu"}`, dans l'ordre du journal.
- « le ménage en échec, tous les quarts d'heure, de 4h à 17h30 ».
- La note de mise en ligne n'est pas touchée.

## Constat 5 : les bornes de 7 jours

**Le code.** Deux lectures seulement, dans `src/serveur/routes/cercles.ts` :
- `annonces()`, lue par `GET /api/etat` ;
- `miroirEnCours`, lue par `GET /api/miroir` et `POST /api/miroir/parier`.

Chacune exige maintenant `i.lie_le > instant_du_jeu() - interval '7 days'`. **Rien d'autre ne lit l'annonce ni le miroir.** Je n'ai donc pas eu à m'arrêter. Trois autres lectures du score existent, et ne sont pas l'annonce :
- « Emporter mes données » donne ce qui est gardé, tant que c'est gardé. Je ne l'ai pas borné : le fichier doit dire ce que la base contient ;
- le défi en cours de l'invité (`entree.ts`) ;
- l'arrivée elle-même (`noter`), le jour de l'entrée.

**Le test** (`tests/socle/cercles.test.ts`, dernier bloc, deux modes). Thomas invite Marie, qui entre :
- une minute avant les 7 jours : l'annonce se lit, le miroir aussi, et le pari est reçu (`etape_incorrecte` sur un autre texte) ;
- une minute après, sans ménage : ni l'annonce, ni le miroir (`rien_a_deviner`), ni le pari. Le score et le miroir sont encore en base, et attendent le ménage.

**Le contrat.**
- 2.3, la phrase de Juridique n'est pas touchée. Elle devient exacte.
- 2.3, ma phrase technique donne l'ordre des réponses. D'abord `non_connecte` sans session. Puis `introuvable`, sans rien écrire, quand `cercle` n'est pas null, pour un joueur provisoire, sans accord antérieur, ou l'accord à jour. Sinon `{ note: true }`.
- 2.3, le test de `cercle` non null (`tests/socle/carte-refusee.test.ts`, bloc des Réglages, Vic) : `introuvable` et rien d'écrit ; sans session, `non_connecte`, avec ou sans cercle ; puis, avec `cercle: null`, la marque, pour prouver que Vic pouvait être noté.
- 2.7 : les mots de la revue, « , au plus 7 jours après la liaison du lien (2.4) », placés avant « jusqu'à `POST /api/vu` ». Placés après, « qui efface aussi le score » se rapporterait au lien.
- 2.12 : « `{ note: true }` à chaque fois tant que l'accord n'est pas à jour ; ensuite, `introuvable` » ; « L'écran, à construire par Front-end » ; « il relit les Réglages après l'accord, sinon la ligne reste affichée ».

**Ce qui reste inexact, et que je n'ai pas touché.**
- 2.4 dit du score : « Il s'efface dès que l'invitant a vu l'annonce (…), au plus tard 7 jours après la liaison du lien. » À l'écran, c'est maintenant exact. En base, le score part au ménage suivant, à 4h : jusqu'à presque 24 heures plus tard, plus si le ménage échoue ou si le jeu est coupé. Le brief ne demandait pas 2.4. Proposition : « Il ne se lit plus 7 jours après la liaison du lien, et s'efface au passage suivant du ménage (4h). »
- 2.3, la phrase de Juridique dit « tant que le score est gardé, soit au plus 7 jours ». « Au plus 7 jours » est exact. « Tant que le score est gardé » est un peu plus long, de la même fenêtre. Je n'ai pas changé un mot : la phrase est à Juridique.

## Constat 6 : le LISEZMOI

En tête du fichier et en tête de la partie : ce texte est la référence pour un développeur ; le pas-à-pas du porteur viendra avec l'outil (P-32).

| Ambiguïté relevée | Levée |
|---|---|
| « le dernier geste » | « l'effacement des cercles disparus », partout |
| « sous le rôle propriétaire », « sous le module du ménage » | `creerPoolModule(url, 'proprietaire' ou 'menage', mode)`, avec l'adresse et le mode des réglages du serveur |
| « garder hors de la base » | telles que rendues, en JSON, dans un fichier de la machine de l'opération ; ni dépôt, ni ticket, ni messagerie, ni journal ; données de joueurs ; effacé au pas 5 |
| « restaurer la copie » | serveurs arrêtés ; par l'outil de l'hébergeur, ou `pg_restore` |
| « on les relit » | les quatre nombres, et contre quoi les juger |
| « sauf demande expresse » | `expres: { enServiceVide \| habitesHorsService \| videsHorsService: true }`, chacune avec son cas |
| « chaque partant n'est plus dans le cercle » | `verifierLaRestauration`, champ `departsPasFaits` |
| la réouverture n'est pas un pas | pas 5 « Rouvrir le jeu » |

## Une règle de procédure que j'ai changée : à confirmer

**Avant :** si une lecture du pas 1 échouait, on restaurait, et on sautait seulement l'effacement des cercles disparus.
**Maintenant :** on s'arrête là, serveurs arrêtés, et on appelle un développeur ; restaurer quand même se décide avec le porteur.
**Pourquoi :** c'est la lecture la plus prudente.
- Sans les journaux, rien ne se rejoue : les effacements et les départs faits depuis la copie reviendraient.
- Sans la liste « en service », ni l'effacement des cercles disparus ni la vérification ne se font.
- Aucune règle écrite ne dit qui décide de restaurer dans ce cas.

## Fichiers partagés : chaque ligne changée

- `jeu/CONTRAT.md`, demandé par le brief :
  - l. 189 (2.3) : ma phrase technique seulement, celle qui commence par « Pour la route ». Les phrases de Juridique ne changent pas ;
  - l. 320 (2.7) : l'ajout de la borne ;
  - l. 425 (2.12) : les deux réserves ;
  - l. 1059 (partie 13) : une puce nouvelle, « Une restauration de la base ramène la ligne de la copie… ».
- `jeu/DECISIONS-TECHNIQUES.md`, 6.4, demandé par le brief : l. 481 (l'ordre de la ligne) et l. 483 (la fréquence du ménage).
- Non touchés : `src/serveur/routes/index.ts`, `src/serveur/routes.ts`, `tests/navigateur/harnais.ts`, `public/`, la note de mise en ligne.

## Vérifications

| Vérification | Résultat |
|---|---|
| `tsc -p tsconfig.json`, `tsc -p tsconfig.interface.json` | 0 et 0, sur l'arbre final et sur chacun des cinq commits seul |
| `npm run -s controle` | 0, sur l'arbre final et sur chacun des cinq commits seul |
| `npm run -s build` (sans base) | 0, 202 sur 202, sur chacun des cinq commits seul |
| Tout le socle, deux modes, base jetable (port 55107), sur une copie figée du dernier commit | 875 sur 875, `code=0` |
| Chaque test des gardes lancé seul, deux modes | 13 sur 13 |
| Navigateur | pas lancé : `public/` n'est pas touché |

La base jetable est arrêtée, et son dossier supprimé.

Le test d'Eve et Quentin reste en deux temps, la sauvegarde puis la restauration. Le second dépend du premier, comme avant. Ce qu'il était seul à garder, « absent de la liste en service », a maintenant son test indépendant (n° 6).

## Contre-épreuves

Chaque garde retirée à son tour, le fichier rendu à l'identique après chaque essai, 26 en tout. Pour la restauration, les deux blocs (gardes, et Eve et Quentin), deux modes, 30 tests ; les trois gardes ajoutées en dernier (la place encore là, le joueur encore là, `restesDuJoueur`) sur leur seul test. Les bornes de 7 jours sur le test des 7 jours, et `cercle` non null sur le test de Vic. Chaque essai fait tomber au moins un test, dans les deux modes. Au premier passage, la garde « la place encore là » ne faisait rien tomber : aucun test n'avait une ligne revenue au journal avec sa place encore en base. J'ai ajouté ce cas, et celui du joueur, au test des rejeux pas faits.

| Retiré | Tests qui tombent |
|---|---|
| la forme d'un identifiant | sonde 3 |
| la sorte attendue | sonde 2 |
| le nombre | sonde 1 ; les nombres du passage à blanc |
| l'empreinte | sonde 1 ; la liste vide fabriquée |
| `enServiceVide` refusé avec une liste non vide | la liste vide fabriquée |
| la liste vide refusée sans `enServiceVide` | la vraie liste vide |
| une demande inconnue | la liste vide fabriquée |
| une demande qui ne vaut pas `true` | la liste vide fabriquée |
| les quatre clés exactes | sonde 3 |
| un doublon | sonde 3 |
| le cercle habité hors service | le cercle habité absent |
| `habitesHorsService` sans objet | le cercle habité absent |
| le cercle déjà vide hors service | le cercle déjà vide ; les listes lues après les rejeux |
| les listes de la copie qui se recoupent | les deux lectures qui se recoupent |
| un cercle de la base absent des listes | les rejeux pas faits |
| les rejeux pas faits, en entier | les rejeux pas faits ; Eve et Quentin |
| la place encore là (journal des départs) | les rejeux pas faits |
| le joueur encore là (journal des effacements) | les rejeux pas faits |
| « absent de la liste en service » dans la cible | 5 tests, dont le test indépendant et Eve et Quentin |
| la confirmation | les nombres du passage à blanc |
| `revenusVides` | Eve et Quentin |
| `ok` tient compte de `videsHorsService` | le cercle déjà vide ; les listes lues après les rejeux |
| `restesDuJoueur` dans la vérification | les rejeux pas faits |
| la borne de 7 jours du miroir | le test des 7 jours (le miroir se lit encore) |
| la borne de 7 jours de l'annonce | le test des 7 jours |
| `cercle` non null pour l'objet `carte` | le test de Vic |

## Correction du rapport précédent

Le rapport du cinquième tour disait que chaque test d'arrivée règle lui-même son horloge. C'est faux pour celui de Noe : il ne règle pas l'horloge. Les autres la règlent.

## Limites

- **L'empreinte n'est pas une signature.** C'est un SHA-256 sans clé : elle arrête une liste coupée, échangée ou recopiée de travers, pas quelqu'un qui la recalcule exprès.
- **Les journaux ne sont pas étiquetés.** Un journal coupé laisse des cercles habités, et l'effacement des cercles disparus refuse alors. Mais les rejeux eux-mêmes font confiance aux journaux.
- **Les demandes expresses sont une décision d'un développeur.** Aucun outil ne les pose encore.
- **Une copie plus vieille que 35 jours** ramène des partants que rien ne rejoue. C'était déjà connu ; la demande `habitesHorsService` le rappelle.
- **Les écrans de Scalingo ne sont pas vus d'ici.** Le geste `web` à 0 vient de `docs/etape-6/sortie/si-les-donnees-fuient.md`, qui les marque non vérifiés.
- **Jamais essayé chez l'hébergeur** : l'arrêt des conteneurs, une vraie restauration, la réouverture. Les gestes sont essayés sur une base inventée, avec `pg_dump` et `pg_restore`.
- **L'annonce bornée à 7 jours** : le score reste en base jusqu'au ménage de 4h, et « Emporter mes données » le donne jusque-là. C'est voulu : le fichier dit ce que la base garde.
