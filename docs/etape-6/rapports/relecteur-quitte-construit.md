# Le relecteur qui quitte le cercle de démonstration : le rapport de l'auteur

*Recopié par l'orchestrateur, d'après le rapport de l'auteur du 25 décembre 2026 (commits 6838c06 puis d533d8a après la revue de code, branche relecteur-1, non encore fusionnés).*

## Verdict : le défaut est réel

Je l'ai confirmé par un test jetable, lancé sur le code de `main` (`94c70e8`) avant toute modification. Un relecteur entre par le lien, crée son compte avec Apple, puis fait « Quitter ». Résultat :
- son cercle de démonstration et ses quatre membres inventés sont effacés aussitôt ;
- son compte reste, avec ses 3 réponses d'entrée ;
- le module du matin, 30 jours plus une heure après la naissance du cercle, efface 0 compte ;
- l'outil (`--effacer`, `neesAvant` à null) efface 0 compte ;
- le compte existe toujours après les deux.

La cause : quand le relecteur part, la base range son cercle (`demonstration_ranger`, migration 0009). Elle efface alors le cercle, sa marque et ses membres inventés. `effacerLesRelecteurs` ne trouve un relecteur que par sa place dans un cercle de démonstration, ou par le lien de ce cercle lié à lui. Après le rangement, il n'y a plus ni l'un ni l'autre.

Le défaut touche tout relecteur qui fait « Quitter » sur son cercle de démonstration, qu'il crée ou non un cercle ensuite. Il touche aussi celui qui rejoint un vrai cercle avant de quitter le sien. « Tout effacer » n'est pas touché : c'est le cas témoin, et il marchait déjà.

## La réparation

- **`jeu/src/base/migrations/0022-relecteurs.sql`** (nouvelle) :
  - une table, `demonstration_relecteur` (l. 34) : le joueur, et la naissance de son premier cercle de démonstration. Ses lignes partent avec le joueur (clé étrangère, `ON DELETE CASCADE`) ;
  - un déclencheur sur `demonstration_cercle` (l. 60) pose la marque. Seule `demonstration_naitre` écrit dans `demonstration_cercle` : la marque ne se pose donc que par le lien de relecture. Elle ne se pose que sur le joueur provisoire déclaré (`etat = 'provisoire'`), jamais sur un compte ;
  - la mise à niveau (le bloc `DO`, en fin de fichier) marque les relecteurs déjà en place. Ce sont les vraies personnes des cercles de démonstration : les membres qui ne sont pas inventés, et les joueurs liés au lien d'un cercle. Chacun garde la date de son premier cercle ;
  - qui voit quoi : seul le module du ménage lit la table (et, depuis les corrections, la fonction des totaux, dans la base), seul le module interne de la démonstration y écrit. Aucun autre module n'en voit rien, dans les deux modes.
- **`jeu/src/serveur/demonstration.ts`, l. 222 à 233** : `effacerLesRelecteurs` lit aussi la marque (`UNION … FROM demonstration_relecteur`, l. 231), avec le même filtre de date. Les deux chemins d'avant restent.
- **`jeu/src/base/roles.ts`, l. 163** : le ménage reçoit `SELECT` sur la table (pour le mode « roles »).
- **`jeu/src/base/carte.ts`, l. 160** : la table entre dans la carte des données, avec sa durée. Du coup, `restesDuJoueur` la vérifie aussi après chaque effacement.
- **Documentation** :
  - `jeu/CONTRAT.md`, 2.16 ;
  - `jeu/DECISIONS-TECHNIQUES.md`, 1.16, et 6.4 (ce qui casse si un ancien serveur redémarre). Le fichier est sous `jeu/`, et non sous `docs/etape-6/` comme l'écrivait le brief ;
  - `jeu/src/base/LISEZMOI.md` : la ligne de 0022 dans le tableau des migrations, et le numéro 0022 dans la liste des numéros ;
  - le commentaire d'en-tête de `jeu/outils/lien-relecture.ts`.

Pourquoi la marque est posée à la naissance du cercle, et non à l'entrée dans le cercle :
- le joueur provisoire garde son numéro quand il devient un compte (`connexion.ts`, l. 269), donc la marque le suit ;
- la marque couvre aussi le joueur provisoire, qui n'est pas encore membre ;
- la naissance est le seul geste propre au lien de relecture.

**Migration : oui.** Aucune réparation sans migration n'est aussi sûre. Après le rangement, la base ne garde plus rien qui distingue le relecteur d'un autre joueur. La ligne du journal des départs (`depart`) donne bien le cercle quitté. Mais ce cercle n'existe plus, et un cercle ordinaire laissé vide disparaît aussi. Les autres voies sans migration changeraient ce que voit le relecteur :
- interdire « Quitter » dans un cercle de démonstration : un bouton en erreur sous les yeux d'Apple ;
- transformer « Quitter » en « Tout effacer » : il serait déconnecté sans l'avoir demandé.
Ce sont des choix produit, et ils sont plus risqués pour la relecture.

Les contraintes du brief :
- aucune migration existante ne change ;
- l'empreinte de `0015-departs.sql` est vérifiée : `a7e0ce33e5b0866b67f74862a32d3dfd4aeda8138c481654de5c9f9b41e8ea11` ;
- la migration a pour seuls effets une table, une fonction de déclencheur et la marque des relecteurs déjà en place (depuis les corrections, elle redéfinit aussi `demonstration_joueur_courant`, partie suivante) ;
- la marque part avec le joueur, donc aussi lors du rejeu des effacements après une restauration (P-32). Le journal des effacements garde le joueur effacé, comme pour tout « Tout effacer ».

## Les tests ajoutés

`jeu/tests/socle/demonstration-depart.test.ts`. Il passe par le vrai serveur HTTP, avec un lot inventé, en mode « roles » et en mode « repli » : 7 cas par mode dans le premier commit, 14 en tout, tous passés (10 cas par mode depuis les corrections, partie suivante).

1. **Les relecteurs déjà en place.** On retire 0022 d'une base, puis un relecteur entre dans son cercle et un joueur provisoire se lie à un autre. On rejoue 0022 comme au démarrage. Les deux sont marqués, à la naissance de leur cercle. Le relecteur quitte, et l'outil (null) les efface tous les deux. Il ne reste rien d'eux.
2. **Il quitte.** Son cercle part, son compte garde ses réponses. Daté d'avant sa naissance : 0 effacé. Le module du matin à 30 jours moins une heure : 0. À 30 jours plus une heure : 1.
3. **Il quitte, puis crée son propre cercle.** Il est effacé (daté), son cercle avec lui.
4. **Il rejoint un vrai cercle avant de quitter.** Il est effacé (null). Le vrai cercle garde ses deux membres.
5. **« Tout effacer » (le cas témoin).** Sa marque part avec lui. L'outil trouve ensuite 0 compte.
6. **Le porteur qui essaie le lien.** Connecté, le lien lui répond « inconnu » et rien n'est marqué. Sur un autre téléphone, déconnecté : son joueur provisoire est marqué, fait naître un cercle, puis retrouve son compte avec Apple. Il s'y fond et part, avec sa marque et son cercle. Ensuite, les deux appels (daté et null) effacent 0 compte. Le porteur garde son compte et son cercle.
7. **Les droits.** Le module du jeu ne peut pas écrire une marque. Ni le jeu, ni les comptes, ni l'envoi ne la lisent.

À chaque cas, les vrais joueurs qui n'ont jamais touché un cercle de démonstration (Thomas, Paul) restent, et leur cercle aussi.

Ce que le test prouve, corrigé après la revue de code. Sans la ligne qui lit la marque dans `effacerLesRelecteurs`, les cas 1 à 4 échouent parce qu'ils ont besoin de la marque. Dans cette première version, les cas 5 et 6 échouaient aussi, mais pour une autre raison : les relecteurs laissés par les cas d'avant. Ils ne prouvaient rien sur la marque. Depuis les corrections, chaque cas est indépendant (partie suivante).

## Les contrôles

- `npx tsc -p tsconfig.json` : OK. `npx tsc -p tsconfig.interface.json` : OK.
- `npm run -s controle > (copie de la réparation du relecteur)/controle.log 2>&1; echo $?` : **0** (« Contrôle : OK »).
- `npm run -s build` : 0 (217 tests sans base, passés).
- Toute la suite `tests/socle/` contre la base jetable (port 55079), en deux parties de moins de 10 minutes : 543 et 744 tests, **1287 passés, 0 échec**. Le nouveau fichier en fait partie.
- La base jetable est arrêtée.
- **Commit : `6838c06`**, sur `relecteur-1`, dans `(copie de la réparation du relecteur)`. Il n'est pas poussé. Les corrections après la revue sont dans le commit `d533d8a` (partie suivante).

## Corrections après la revue de code

La revue a rendu « OK avec corrections », avec cinq constats mineurs. Les cinq sont traités. **Commit : `d533d8a`**, sur `relecteur-1`, dans `(copie de la réparation du relecteur)`, après `6838c06`. Il n'est pas poussé. **Migration : oui** (la même, 0022, complétée).

**1. Le relecteur parti de son cercle entrait dans les totaux.** C'est corrigé.
- `jeu/src/base/migrations/0022-relecteurs.sql`, l. 95 à 113 : `demonstration_joueur_courant` est redéfinie. Son corps est celui de 0009, plus une condition, à la l. 107 : le joueur déclaré porte la marque. Comparé au corps de 0009, c'est la seule ligne qui change.
- Une seule fonction appelle `demonstration_joueur_courant` : `totaux_refuses` (0003, 0009). Cette fonction-là n'est appelée que par les fonctions des totaux, sous le propriétaire. Aucune route, aucun outil et aucun test ne lit `demonstration_joueur_courant` directement. Les droits ne changent pas : `CREATE OR REPLACE` garde ceux de la fonction, et le `REVOKE … FROM PUBLIC` est redit.
- Aucune migration existante ne change. L'empreinte de `0015-departs.sql` est vérifiée de nouveau : `a7e0ce33e5b0866b67f74862a32d3dfd4aeda8138c481654de5c9f9b41e8ea11`.
- Un cas est ajouté au test. Un relecteur quitte, crée son cercle (sans cercle, le jeu ne le laisse pas répondre), puis répond au texte du jour par la vraie route. Sa réponse n'entre pas dans la part de « aucune ». Son geste n'entre pas dans les compteurs, ni ses apports dans les mesures et l'histogramme. Le geste du témoin, un vrai joueur, est compté. Le cas passe dans les deux modes.
- Les vues futures des totaux devront écarter cette marque aussi : c'est écrit dans `LISEZMOI.md` (« Ce que le socle ne fait pas encore »).

**2. Un compte créé par le lien part à 30 jours quoi qu'il fasse.** Comme demandé, aucune requête sur la vraie base.
- `jeu/src/base/LISEZMOI.md`, l. 116 : une nouvelle partie, « Retirer la marque d'un relecteur (geste manuel) ». Elle dit qui décide (le porteur seul, D-048), la condition (le compte a déjà quitté son cercle de démonstration), la transaction du propriétaire, ce qu'on attend (`DELETE 1`) et ce que devient le compte. Le geste est essayé dans le test, dans les deux modes.
- `jeu/DECISIONS-TECHNIQUES.md`, 6.4, l. 507 : la limite est écrite. Elle dit aussi qu'avant 0022, « Quitter » sauvait ce compte par accident, et que c'est au porteur de dire si un tel compte existe.

**3. Les gardes du déclencheur sont testées.** C'est fait dans un cas nouveau, dans une transaction annulée à la fin :
- une naissance sans joueur déclaré : 0 marque ;
- une naissance avec le compte du porteur déclaré : 0 marque ;
- le témoin, avec un joueur provisoire déclaré : 1 marque.

Dans un autre cas, le bloc `DO`, lu dans le fichier de la migration, se rejoue deux fois sur un relecteur en place dont on a retiré la marque. Les deux fois, on retrouve les mêmes marques, avec la même date.

**4. La phrase sur ce que le test prouve est corrigée** (partie « Les tests ajoutés »). Les cas sont maintenant indépendants :
- après chaque cas (`afterEach`), l'outil efface les relecteurs restants ;
- les assertions portent sur le relecteur du cas, et non plus sur le nombre total de marques ou de membres.

J'ai refait les essais en retirant une ligne à la fois :
- sans la lecture de la marque dans `effacerLesRelecteurs`, 5 cas échouent par mode, ceux qui en ont besoin : les relecteurs déjà en place, il quitte, il quitte puis crée son cercle, les totaux (par son effacement final), il rejoint un vrai cercle. « Tout effacer », le porteur, les gardes, le bloc `DO` et les droits passent : ils ne dépendent plus des autres cas ;
- sans la ligne ajoutée à `demonstration_joueur_courant`, seul le cas des totaux échoue ;
- sans la garde `etat = 'provisoire'` du déclencheur, seul le cas des gardes échoue.

**5. La documentation est complétée.**
- `DECISIONS-TECHNIQUES.md`, 6.4, « Après un retour arrière » : seul, l'ancien code ne lit pas la marque. Tant qu'il tourne seul, le défaut d'avant 0022 revient. La base continue pourtant de poser les marques et de garder les marqués hors des totaux, et le nouveau code, revenu, les rattrape tous.
- `LISEZMOI.md`, partie « Les migrations » et dernière phrase des numéros de migration : la base de l'hébergeur a joué 0001 à 0021, dont 0014 à 0021 depuis le 25 décembre 2026. 0022 est la seule pas encore en ligne. Cette date vient de l'orchestrateur : je ne l'ai pas vérifiée sur la base.
- `CONTRAT.md`, 2.16, et le commentaire d'en-tête de `demonstration.ts` disent aussi les totaux.

**Les contrôles après les corrections.**
- Les deux `tsc` : 0.
- `npm run -s controle > (copie de la réparation du relecteur)/controle.log 2>&1; echo $?` : **0** (« Contrôle : OK »).
- `npm run -s build` : 0 (217 tests sans base).
- `demonstration-depart.test.ts` : 20 tests, 10 cas par mode, tous passés.
- Les fichiers qui lisent les totaux, dans les deux modes, en deux séries de moins de 10 minutes : 209 et 291 tests, tous passés. Ce sont `demonstration`, `totaux`, `cloisonnement`, `effacement`, `repondre`, `reglages`, `alerte`, `carte`, `droits`, `deviner`, `planificateur`, `porte-web`, `restauration-choix`, `revelation`, `web`, `quitter` et `menage`.
- Je n'ai pas relancé toute la suite `tests/socle/`.
- La base jetable est arrêtée.

**Limite propre aux corrections.** Le cas des gardes ne distingue pas les deux façons de tenir la règle « sans joueur déclaré, aucune marque ». Le `IF joueur_courant() IS NULL` du déclencheur est redondant : sans lui, la requête ne trouve pas non plus de joueur. Le test tient le comportement, pas la ligne.

## Ce que doivent dire les notes pour Apple

La phrase actuelle se trouve dans `docs/etape-6/sortie/juridique.md`, l. 452, et dans `docs/etape-6/sortie/etape3-relecture-apple.md`, l. 178 (je ne l'ai pas touchée) :
> Review accounts and their demo circles are also erased automatically within 30 days.

- **Une fois 0022 en ligne**, elle devient vraie, même pour un relecteur qui a quitté son cercle. Elle peut rester telle quelle.
- **Tant que 0022 n'est pas en ligne**, elle est fausse pour un relecteur qui a fait « Quitter ». On peut alors l'ajuster, par exemple :
  > Review accounts are erased automatically within 30 days while they stay in their demo circle; to remove one at any time, use Tout effacer.

  Le plus simple est de ne pas envoyer l'application en relecture avant la mise en ligne de 0022.

## Limites

- **Un relecteur déjà parti avant 0022 reste introuvable.** Rien ne le distingue plus d'un autre joueur, et la migration ne peut pas le rattraper. Si une relecture a déjà eu lieu en ligne et que le relecteur a fait « Quitter », son compte n'est effacé ni par l'outil ni à 30 jours. Seul le porteur peut dire si une relecture a déjà eu lieu : l'équipe ne lit pas la base réelle (D-048). La suite se décide avec lui, hors de ce travail.
- **Une sauvegarde prise avant 0022 et restaurée ensuite.** Rejouer 0022 sur la copie marque seulement les relecteurs qui y sont encore dans un cercle de démonstration. Même limite que le point précédent.
- **Ce que la marque change.** La marque vise le joueur provisoire qui a fait naître un cercle de démonstration par le lien, puis le compte qu'il devient. Ce compte part dans les 30 jours, quoi qu'il fasse ensuite (nouveau cercle, autre cercle rejoint), comme le promet P-19 a. Prenons le porteur qui essaie le lien sur un téléphone déconnecté. S'il retrouve son compte avec Apple, son compte n'est jamais marqué (cas 6). S'il crée au contraire un nouveau compte, ce nouveau compte est un compte de relecture : il sera effacé, comme avant la réparation.
- **L'arbitrage B n'est pas actif** (le porteur jouant dans un cercle de démonstration). Le déclencheur ne marque jamais un compte. Si l'arbitrage B est ratifié un jour, il faudra revoir aussi cette règle, avec la limite des 30 jours, déjà notée au rapport du travail 2-10.
- **« Emporter mes données »** ne rend pas la marque : un identifiant tiré au hasard et une heure, sur un compte de relecture. À faire confirmer par Juridique si l'on veut être complet (RGPD, art. 15).
- **Le retour arrière (mode « roles » seulement).** Un serveur d'avant 0022 qui redémarre pendant que le nouveau tourne retire au ménage son droit sur la table. Le module du matin et l'outil du nouveau échouent alors (erreur 42501) sans rien effacer à moitié, jusqu'à son redémarrage (`DECISIONS-TECHNIQUES.md`, 6.4). En ligne, le mode est « repli » : rien ne casse.
- **Ce qui n'a pas été essayé.** Le test n'a pas tourné sur la base de l'hébergeur, ni par le vrai écran « Quitter » sur un iPhone : seulement par la route `POST /api/cercle/quitter`. Le cas 4 fait entrer le relecteur dans un vrai cercle par les aides de la base, et non par l'écran Rejoindre.
