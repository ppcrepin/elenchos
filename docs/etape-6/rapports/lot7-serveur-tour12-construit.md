# Lot 7 serveur, douzième tour : ce qui est construit

*Recopié par l'orchestrateur, d'après le rapport du lot 7 serveur du 24 décembre 2026. Travaux en cours, non relus.*

Neuf commits sur la branche de la copie, après `fd8b5c2`. Rien n'est poussé, rien n'est fusionné, aucun commit n'est réécrit.

**Migration : oui.**
- `0017-sens-unique-des-liens.sql` est modifiée en place (constat 1 : aucune vraie base ne l'a jouée).
- `0018-alerte-au-porteur.sql` est ajoutée (partie B).
- L'empreinte de `0015-departs.sql` n'a pas changé : `a7e0ce33…e8ea11`.

## Partie A : la revue du onzième tour

**Constat 1** (`1e7013a`)
- Le déclencheur devient `BEFORE INSERT OR UPDATE`. Sous le ménage, il refuse toute création d'un lien, avec un message fixe (« sens unique : le ménage ne crée aucun lien », code 42501).
- J'ai aligné les textes cités par la revue :
  - l'en-tête de la migration ;
  - le LISEZMOI : la ligne de 0017, et une phrase au pas 3, ajoutée après le texte de Juridique, qui reste intact ;
  - le commentaire de `roles.ts`.
- Lignes de test, dans les deux modes :
  - créer un lien ouvert est refusé, et créer un lien servi avec un score aussi ;
  - effacer puis recréer dans une même transaction est refusé, et le lien reste identique ;
  - effacer seul passe, puis la recréation est refusée.
- Contre-épreuves :
  - avec `BEFORE UPDATE` seul, le mode « repli » échoue ;
  - sans la branche de création, le message ne correspond plus.

**Constat 2.** 0018 sert à l'alerte (partie B). La ligne de numérotation du LISEZMOI le dit.

**Constats 3, 4 et 5** : corrections de la revue appliquées.
- Constat 3, pas 5 (`cf539a7`) :
  - « sans y avoir encore répondu, et qui y a répondu depuis » ;
  - « fini, entré, et dont l'annonce a été lue depuis ».
- Constat 4, pas 4 (`e01aad3`) : on recommence tant que la vérification nomme un geste du pas 3 pas encore fait. Une phrase d'exemple, de moi, montre le cas de la carte rangée.
- Constat 5 (`92b007a`) :
  - le repli s'appelle partout « tout déconnecter » ;
  - au pas 5, les pertes communes viennent d'abord, puis « Avec le repli des liens », puis « Sans le repli des liens ».

**Remarques 1, 5 et 6**
- Remarque 1 (`45e0382`) : une ligne de test fixe que le repli efface aussi un lien jamais servi déjà échu. Une phrase au LISEZMOI le dit (ligne 196). Contre-épreuve : la condition « pas encore échu » ajoutée fait échouer les deux modes.
- Remarque 5 (`1f1e85b`) : le commentaire de `effacerLesLiensOuverts` dit qu'elle ne sert que dans la branche sans liste.
- Remarque 6 (`c65f94f`) : une ligne de test compare les colonnes que le déclencheur nomme (NEW et OLD) aux colonnes de la table. Contre-épreuves :
  - une colonne retirée du déclencheur fait échouer la comparaison ;
  - une colonne ajoutée à la table la fait échouer aussi.

**Remarque 2 : où est le texte de Juridique.** Il est dans `jeu/src/base/LISEZMOI.md`, au pas 3, ligne 188, sous le rejeu des liens. C'est le paragraphe qui commence par « **Un seul sens, tenu aussi par la base.** » et cite Juridique, partie 4, point 2. Je n'y ai pas touché. Les phrases qui le suivent sont de moi.

## Partie B : l'alerte au porteur d'un jour sans ménage (`ce31cf2`)

### Ce que fait le serveur

**Quand.**
- Le planificateur regarde à partir de 9h00, heure de Paris, et jusqu'à 17h30.
- Il ne regarde qu'après un essai du ménage par ce serveur le même jour, et seulement si aucun ménage n'a réussi.
- Un jour normal, rien de plus ne se passe : aucune requête.
- Après une erreur, il réessaie un quart d'heure plus tard.
- Une fois le jour regardé sans erreur, il ne le regarde plus.

**Qui reçoit.** Le seul compte dont l'instant de création, au millième de seconde, vaut `ALERTE_PORTEUR`.
- Ni un joueur provisoire, ni un joueur inventé de la démonstration.
- Zéro compte, ou deux : rien ne part. Le journal nomme le réglage, jamais sa valeur.

**Le message.**
- Il ne passe par aucun filtre du soir : ni le message coupé, ni « sans cercle », ni la carte refusée.
- Un message part par appareil, vers l'iPhone et vers Chrome. L'échec de l'un n'arrête pas l'autre.
- Un appareil mort est retiré.
- Le texte est celui d'UX, mot pour mot, dans `MESSAGES_ALERTE`, sous le titre « Elenchos ». Les apostrophes sont typographiques, et é et É précomposés.
- Sa durée de vie est de 8 heures. Sans l'option, les deux envoyeurs gardent 30 minutes.

**Une seule fois par jour.**
- Une marque `('alerte_menage', jour)` est posée avant l'envoi.
- Après un redémarrage, ou avec deux serveurs, la marque trouvée fait qu'on n'envoie rien.
- Coupé entre la marque et l'envoi, rien ne part.

**Ce qui n'est jamais écrit.**
- Aucune ligne d'envoi : `POST /api/recu` ne compte rien.
- Le journal ne reçoit ni la valeur du réglage, ni jeton, ni identifiant, ni texte.

**Un écart au plan de Back-end, choisi par prudence.** Back-end posait la marque par une seule requête, « s'il n'y a pas de ligne du ménage ».
- Le défaut : une simple lecture ne voit pas la ligne d'un ménage en cours sur un autre serveur, pendant une mise en ligne. L'alerte partirait alors pendant un ménage qui va réussir.
- Ce que j'ai fait : la marque se pose dans une courte transaction. Elle tente de prendre la ligne du ménage, ce qui attend la fin de ce ménage, puis la rend aussitôt.
  - Si le ménage réussit, rien ne part. S'il échoue, la marque est posée.
  - L'attente est bornée à 4 secondes dans la base elle-même. Au-delà, l'essai échoue et le planificateur réessaie.
- Un test couvre les trois cas.

**Autres lectures prudentes de ma part**
- Le compte et ses appareils sont lus avant la marque. Une base muette ne pose donc pas de marque, et l'essai suivant peut encore envoyer.
- Un guillemet seul, d'un côté de la valeur, est toléré, comme les guillemets de chaque côté.
- Réglage absent : une ligne « reglages incomplets » le nomme à chaque démarrage, en local aussi. Réglage illisible : seule la ligne des manques le nomme.

**Juridique, points 3 et 4**
- Point 3 : la règle est écrite dans le commentaire de `typeErreur`. Ce sont les mots « Jamais une donnée dans le `code` d'une erreur », suivis de « Une revue le vérifie à chaque changement du ménage ». Un test lit ce commentaire.
- Point 4 :
  - la ligne de `tache_du_jour` dans la carte des données dit que le réglage contient « l'instant de création du compte du porteur ». Elle dit aussi qu'il est posé chez l'hébergeur, jamais en base ni dans le dépôt ;
  - zéro ou deux comptes : rien ;
  - les trois points du guide (copier la seule valeur ; ne jamais envoyer le fichier ; refaire l'essai après un « Tout effacer » ou une restauration) restent au guide d'UX.

**Pas construit** : l'alerte « jours bientot epuises ».

### Le réglage et le geste d'essai, pour le guide d'UX

- **Le réglage : `ALERTE_PORTEUR`.** C'est la valeur qui suit `"cree_le"` sous `"compte"` dans « Emporter mes données », par exemple `2026-10-16T17:42:13.512Z` (valeur inventée).
- **Le geste d'essai : `node outils/alerte-porteur.ts --essai`**, lancé chez l'hébergeur.
  - **Il se lance de 18h30 à minuit, heure de Paris. Ce point est à confirmer par UX et Back-end.**
  - « Avant minuit » est ma lecture de « après 18h30 », le jour même. Avant 18h30, il refuse sans rien lire ni envoyer.
  - Il ne pose pas la marque.
  - Il compte les appareils qui ont accepté : iPhone et navigateurs ensemble.

## Partie C : la perte au pas 3 (`33ec3c3`)

Le pas 3 du mode d'emploi s'ouvre maintenant sur une phrase en gras : « **Avant de lancer ce pas, une perte à lire : un défi en cours, pris par un lien servi après la copie, est effacé pour de bon.** »
- Deux phrases suivent : comment la perte arrive, et que la personne demande un autre lien.
- Puis : « Le porteur lit cette perte avant de lancer le pas 3, et pas seulement au pas 5 (D-126, point 4 d). »
- Je n'ai touché à aucun texte de Juridique.

## Textes que j'ai écrits pour le porteur, à relire

1. Le LISEZMOI, pas 3 :
   - la phrase de la perte, et les trois phrases qui la suivent (ligne 155) ;
   - la phrase « Elle refuse enfin au ménage toute création d'un lien… » (ligne 188, après le texte de Juridique).
2. Le LISEZMOI, pas 4 : « on recommence tant que… » et la phrase d'exemple de la carte rangée (ligne 211).
3. Le LISEZMOI, pas 5 et repli :
   - les mots du constat 3 ;
   - l'ordre nouveau des pertes ;
   - « tout déconnecter » aux trois endroits ;
   - la phrase de la remarque 1 (ligne 196).
4. Le LISEZMOI, migrations :
   - la ligne de 0017, retouchée ;
   - la ligne de 0018 ;
   - la phrase de numérotation : « 0017 est pris par le sens unique des liens et 0018 par l'alerte au porteur… Ces numéros se fixent à l'intégration… ».
5. Les phrases de l'outil d'essai, que le porteur lit à l'écran (`outils/alerte-porteur.ts`, `PHRASES_ESSAI`) :
   - « Essai envoyé à 1 appareil. » et « Essai envoyé à N appareils. »
   - « Essai impossible : le réglage ALERTE_PORTEUR manque, ou ne se lit pas. Rien n'a été envoyé. »
   - « Essai impossible : aucun compte, ou plus d'un, n'a été créé à l'instant que donne ALERTE_PORTEUR. Rien n'a été envoyé. »
   - « Essai impossible : ce serveur n'a pas les réglages pour envoyer un message. Rien n'a été envoyé. »
   - « Essai impossible : ce compte n'a aucun appareil qui reçoit les messages du jeu. Rien n'a été envoyé. »
   - « Essai refusé : le service d'Apple ou celui de Chrome l'a refusé pour chaque appareil. »
   - « L'essai se lance après 18h30, heure de Paris, et avant minuit. Rien n'a été envoyé. »
   - « L'outil n'a pas pu faire ce geste. Rien n'a été envoyé. »
   - Et les deux lignes reprises de l'outil de la coupure : l'usage, et « Il manque la base… ».
6. La ligne de `tache_du_jour` dans la carte des données (`src/base/carte.ts`), qui va au registre des traitements.

## Les tests de l'alerte

**Où.**
- `tests/socle/alerte.test.ts` : 18 tests, dans les deux modes.
- `tests/socle/alerte-sans-base.test.ts` : 6 tests.
- `apns-sans-base.test.ts` et `demarrage-blancs.test.ts` : un test de plus chacun.

**Ce qu'ils couvrent.** Les 18 tests de Back-end, plus quatre :
- un ménage en cours ailleurs (attente, réussite, échec, plus de 4 s) ;
- un autre serveur qui trouve le ménage réussi ;
- le compte inventé et le compte provisoire exclus ;
- la ligne de démarrage.

**Deux limites, dites franchement.**
- « Le fichier du porteur ne change pas » est vérifié par l'absence de ligne d'envoi, pas en relisant le fichier.
- L'outil est essayé par sa fonction `lancerLEssai`, avec de faux envoyeurs et une vraie base. Son entrée en ligne de commande (les arguments, les connexions) n'est lancée par aucun test.

**34 contre-épreuves, toutes en échec comme attendu, chaque fichier restauré à l'identique.**
- Le moment :
  - 9h devenu 8h59 ;
  - la mémoire du ménage réussi retirée ;
  - l'alerte avant le ménage ;
  - le créneau élargi après 17h30 ;
  - le délai d'un quart d'heure retiré ;
  - les heures en temps universel ;
  - `encore` ignoré, ou toujours vrai côté planificateur.
- La marque :
  - toujours posée ;
  - `ON CONFLICT` qui laisse gagner les deux ;
  - le ménage en cours ignoré ;
  - la borne de 4 s retirée ;
  - l'essai qui pose la marque ;
  - le contrôle de la migration ouvert à tout mot ;
  - le ménage qui n'efface plus les marques.
- Le compte :
  - deux comptes acceptés ;
  - le joueur inventé, ou le provisoire, plus exclu ;
  - la seconde au lieu du millième.
- Les appareils :
  - un filtre du soir remis ;
  - `DISTINCT ON` retiré ;
  - l'appareil mort pas retiré.
- Le journal et le texte :
  - la valeur écrite au journal ;
  - le texte avec une apostrophe droite ;
  - la règle de `typeErreur` effacée ;
  - un mot du journal retiré.
- Les réglages et l'outil :
  - 8 heures ignorées chez Apple, ou chez Chrome ;
  - réglage absent signalé ;
  - guillemets plus tolérés ;
  - l'outil à 18h29 ;
  - l'outil qui lit la base avant l'heure ;
  - la ligne de démarrage retirée, ou en double.

## Vérifications finales

- Chaque commit du tour, extrait à part : tsc des deux configurations = 0, contrôle = 0, construction = 0.
  - 202 tests sur les huit premiers commits, 209 sur le dernier.
- Contrôle dans un fichier : `lot7-ctl12.txt`, « Contrôle : OK ».
- Socle complet, 64 fichiers, en deux parties : 405 et 604 tests, tous réussis (1009 ; 965 avant le tour).
- Suite navigateur, 20 fichiers, en deux parties :
  - deuxième moitié : 165 sur 165 ;
  - première moitié : un premier passage à 139 sur 140, puis 140 sur 140 au second passage.
- L'échec est `entree.test.ts`, « le joueur inscrit » : l'écran « rejoindre » n'est pas apparu dans les 10 secondes.
  - Je l'ai reproduit avant ce tour, à `fd8b5c2` : 1 échec sur 12 passages. Il vient donc d'avant ce tour, qui ne touche ni à l'interface ni au harnais.
- La base jetable du port 55107 est arrêtée et effacée. Aucun processus détaché. Je n'ai touché à aucun processus qui n'était pas à moi.

## Fichiers partagés

Aucun n'est touché : ni `routes/index.ts`, ni `routes.ts`, ni `CONTRAT.md`, ni `DECISIONS-TECHNIQUES.md`, ni `harnais.ts`.

**À aligner à l'intégration** (je n'y ai pas touché) :
- `CONTRAT.md`, partie 2.13 : une puce pour l'alerte. Elle part hors des filtres, sans ligne d'envoi, et `POST /api/recu` ne compte rien.
- `docs/etape-6/donnees.md`, ligne 399 : « l'alerte reste à construire, proposé ».
- Le guide du réglage, à écrire par UX.

## Corrections au rapport du onzième tour

- Il comptait 16 commits. L'intervalle `d7bef9d..fd8b5c2` en a 17.
- Il disait que le déclencheur gardait « chaque écriture ». Il ne gardait que les modifications ; c'est réparé ici (constat 1).
- Il disait que la scène de Thomas, Nina et Hugo était jouée « entièrement par le serveur ». C'est trop large : les comptes, les cercles et les réponses d'entrée de Thomas sont posés par les aides des tests.

## Les commits

1. `1e7013a` Sous le ménage, la base refuse aussi toute création d'un lien.
2. `c65f94f` Le test du sens unique compare les colonnes du déclencheur à celles de la table.
3. `45e0382` Le repli des liens efface aussi un lien jamais servi déjà échu, fixé par le test.
4. `1f1e85b` Le commentaire du repli des liens dit qu'il ne sert que dans la branche sans liste.
5. `cf539a7` Le pas 5 nomme ses deux cas comme le code les fait.
6. `e01aad3` Au pas 4, on recommence tant que la vérification nomme un geste pas fait.
7. `92b007a` Le LISEZMOI nomme le repli « tout déconnecter », et met d'abord les pertes communes.
8. `33ec3c3` La perte du défi en cours, dite au pas 3, avant le geste.
9. `ce31cf2` L'alerte au porteur d'un jour sans ménage réussi.
