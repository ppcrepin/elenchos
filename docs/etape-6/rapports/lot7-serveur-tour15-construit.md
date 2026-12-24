# Lot 7 serveur, quinzième tour : ce qui est construit

*Recopié par l'orchestrateur, d'après le rapport du lot 7 serveur du 24 décembre 2026. Travaux en cours, non relus.*

Un commit, `e5ebd1c`, après `9548bd8`. Il ne change que des textes :
- `jeu/src/base/LISEZMOI.md`, sept lignes ;
- l'en-tête de `jeu/outils/alerte-porteur.ts`, un commentaire.

Aucun code, aucun test, aucune migration. Rien n'est poussé, rien n'est fusionné.

Les sources :
- les corrections A à G du Vérificateur (`docs/etape-6/rapports/lot7-lisezmoi-alerte-verificateur.md`, « Corrections proposées ») ;
- pour A, le texte de Juridique (`docs/etape-6/rapports/lot7-lisezmoi-l188-juridique.md`), mot pour mot, comme demandé.

Les numéros de ligne sont ceux de `9548bd8`.

## Les corrections

### A. Ce que le ménage efface (LISEZMOI, l. 188)

C'est le texte de Juridique, à la place de celui du Vérificateur.

Avant :
> Effacer un lien reste permis : le ménage efface chaque jour les liens échus.

Après :
> Effacer un lien reste permis : le ménage efface chaque jour les liens échus jamais servis, et les liens de créateur échus. Un lien d'invitation servi, ou fermé comme servi, n'est pas effacé par le ménage : il reste. Cette durée de garde n'est pas décidée : c'est une question pour l'avocat (D-126, « Ne décide pas »).

J'ai vérifié la requête du ménage, dans `jeu/src/base/menage.ts`, l. 62 : `DELETE FROM invitation WHERE expire_le <= instant_du_jeu() AND (lie_le IS NULL OR sorte = 'createur')`. Ce qu'elle efface concorde avec la phrase.

### B. Les numéros prévus (LISEZMOI, l. 237 et l. 79)

**l. 237, les trois premiers numéros du lot 7.**

Avant :
> **0014 est pris par « Quitter un cercle »**, **0015 par les départs** et **0016 par le score du défi dans « Emporter mes données »** (lot 7, 23 et 24 décembre 2026).

Après :
> **0014 est prévu pour « Quitter un cercle »**, **0015 pour les départs** et **0016 pour le score du défi dans « Emporter mes données »** (lot 7, 23 et 24 décembre 2026 ; D-126 point 5 e : à confirmer à l'intégration).

**l. 237, l'autre 0014**, que vous confirmez sur la branche `lot-barre`. J'ai ajouté la phrase juste après « Ces numéros se fixent à l'intégration, dans l'ordre où les lots entrent (D-126) : si un autre lot entre avant, ils changent. », c'est-à-dire là où il est question des numéros qui changent.

Avant : la phrase n'existait pas.

Après :
> Un autre lot a pris aussi le numéro 0014 sur sa branche : le gardien tranche à l'intégration.

**l. 79 et l. 237, la même phrase aux deux endroits.**

Avant :
> 0014 à 0018 n'existent que sur la branche du lot 7 :

Après :
> Les migrations 0014 à 0018 du lot 7 n'existent que sur sa branche :

### C. Les sessions revenues (LISEZMOI, fin de la l. 225)

Avant :
> de même, chaque soir jusqu'à ce qu'il rouvre le jeu, un joueur qui avait vu une nouvelle carte d'accord sans l'accepter.

Après :
> de même, chaque soir jusqu'à ce qu'il rouvre le jeu, un joueur qui avait vu une nouvelle carte d'accord sans l'accepter. Dans ce cas non plus, la note au registre ne suffit pas : des sessions supprimées depuis la copie sont revenues. Suivre la page « si les données fuient ».

### D. La conduite sûre (LISEZMOI, fin de la l. 114)

Avant : rien, après « …en appeler un est une dépense, prix dit d'abord (D-120, point 2). »

Après, ajouté à la fin du paragraphe :
> **Tant que l'outil et son pas-à-pas n'existent pas et n'ont pas été répétés, la conduite sûre pour le porteur est de ne pas restaurer** : couper le jeu, arrêter les serveurs, puis décider d'appeler un humain sous contrat ou le support de l'hébergeur (D-120, point 2).

### E. Le guide de l'essai (`alerte-porteur.ts`, en-tête, l. 12)

Avant :
> : le guide le dit.

Après :
> : le guide le dira (à écrire ; D-126, « À aligner »).

La phrase est coupée sur deux lignes de commentaire, pour garder la largeur des lignes de cet en-tête.

### F. Le défi effacé, pour tous les cas (LISEZMOI, l. 217)

C'est le tiret entier proposé par le Vérificateur.

Avant :
> **le lien n'avait pas encore servi** : le rejeu des liens le ferme comme servi. La personne qui l'avait pris, arrivée depuis ou déjà dans la copie, demande un autre lien à l'invitant ; si son défi était en cours, il est effacé pour de bon (la perte lue avant le pas 3) ; de même celle qui avait accepté la carte d'accord par ce lien avant la copie sans y avoir encore répondu, et qui y a répondu depuis. Un lien de créateur n'a pas d'invitant : elle repart de « Créer mon cercle », dans l'application, ou demande un autre lien à qui le lui avait donné ;

Après :
> **le lien n'avait pas encore servi** : le rejeu des liens le ferme comme servi. La personne qui l'avait pris, arrivée depuis ou déjà dans la copie, demande un autre lien à l'invitant ; de même celle qui avait accepté la carte d'accord par ce lien avant la copie sans y avoir encore répondu, et qui y a répondu depuis. Un lien de créateur n'a pas d'invitant : elle repart de « Créer mon cercle », dans l'application, ou demande un autre lien à qui le lui avait donné. Dans tous ces cas, un défi en cours sur ce lien est effacé pour de bon (la perte lue avant le pas 3) ;

### G. Le chemin de la page (LISEZMOI, l. 223)

Avant :
> suivre la page « si les données fuient » (plus bas)

Après :
> suivre la page « si les données fuient » (`docs/etape-6/sortie/si-les-donnees-fuient.md`)

## La question de Juridique : qu'est-ce qui efface finalement un lien servi ?

J'ai lu le code sans rien y changer.

**La réponse.** Un lien d'invitation servi, ou fermé comme servi, n'est effacé que par le départ de son invitant du cercle. La borne de la l. 196, « aussi longtemps que son invitant dans le cercle », est donc exacte.

**Ce qui l'efface.**
- Le lien tient à la place de son invitant. Dans `jeu/src/base/migrations/0001-tables.sql`, l. 193 : `FOREIGN KEY (invitant_membre_id, cercle_id) REFERENCES membre (id, cercle_id) ON DELETE CASCADE`. Aucune migration plus récente ne change cette clé.
- La place de l'invitant part de trois façons :
  - par « Quitter un cercle » (`jeu/src/serveur/routes/quitter.ts`, l. 106). Ce chemin n'existe que sur la branche du lot 7 ;
  - par « Tout effacer » (`jeu/src/serveur/routes/reglages.ts`, l. 215), qui efface toutes ses places, puis son compte ;
  - quand son compte est effacé autrement : la place part avec le compte (`membre.joueur_id … ON DELETE CASCADE`, même migration, l. 166). C'est le cas d'un joueur provisoire, effacé par le ménage après 7 jours, ou à la fusion de son compte (`jeu/src/serveur/connexion.ts`, l. 257 et 327).

**Ce qui l'efface aussi, mais toujours après le départ de l'invitant.**
- L'effacement du cercle emporte aussi ses liens (`invitation.cercle_id … ON DELETE CASCADE`, l. 185).
- Mais le code n'efface un cercle que s'il n'a plus de membre, donc l'invitant est déjà parti :
  - l'effacement des cercles vides : `jeu/src/base/effacement.ts`, l. 116, avec `NOT EXISTS (SELECT 1 FROM membre …)`. Il est d'ailleurs éteint aujourd'hui ;
  - l'effacement des cercles disparus, à une restauration, qui passe par la même fonction (`jeu/src/serveur/restauration.ts`, l. 776) ;
  - le rangement d'un cercle de démonstration (`jeu/src/base/migrations/0009-demonstration.sql`, l. 275 à 281). Il ne se fait que si le cercle n'a plus que des joueurs inventés et aucun lien lié à quelqu'un.

**Ce qui ne l'efface jamais.**
- Le ménage : il ne vise que les liens jamais servis et ceux de créateur (`menage.ts`, l. 62).
- La restauration : `effacerLesLiensOuverts` ne vise que les liens encore ouverts (`restauration.ts`, l. 930, `lie_le IS NULL`).
- Aucun effacement pour inactivité n'existe. L'en-tête de `menage.ts`, l. 42, le dit : « Ce qu'il ne fait pas : l'effacement après 12 mois d'inactivité ».

**Ce que cela veut dire pour l'avocat.**
- Un lien servi reste sans limite de temps, tant que son invitant reste dans le cercle.
- Sur `main`, sans « Quitter un cercle », l'invitant ne quitte un cercle qu'en effaçant son compte.
- Ce qui reste sur ce lien, je ne l'ai pas relu en entier. Ce que j'ai vu :
  - son score, effacé 7 jours après la liaison (`menage.ts`, l. 63) ;
  - son invité, retiré si celui-ci efface son compte ou quitte le cercle ;
  - quand l'invité quitte le cercle, le lien est fermé comme servi (`0015-departs.sql`, l. 106).

Juridique peut reprendre la borne de la l. 196 à la l. 188. Je ne l'ai pas fait : le texte demandé était le sien, mot pour mot.

## Migration : non

Aucune migration n'est créée ni modifiée. L'empreinte de 0015 reste `a7e0ce33e5b0866b67f74862a32d3dfd4aeda8138c481654de5c9f9b41e8ea11`.

## Les vérifications de fin, sur `e5ebd1c`

| Vérification | Résultat |
|---|---|
| tsc, les deux configurations | OK |
| Contrôle, sorti dans `lot7-ctl15.txt` puis lu | « Contrôle : OK (types, secrets…, textes) » |
| Build | 211 sur 211 |
| Tests de l'alerte | 46 sur 46 (`alerte.test.ts`, deux modes, et `alerte-sans-base.test.ts`) |
| Empreinte de 0015 | identique |
| Script de vérification sur le commit pris seul | OK |

Le socle n'a pas été joué, comme demandé : aucun code ne change.

La base jetable :
- elle a tourné au premier plan, sur le port 55107, le temps des tests de l'alerte ;
- elle est arrêtée et effacée ;
- aucun processus détaché.

## Limites

- **Je n'ai pas vu la branche `lot-barre`.** La phrase sur l'autre 0014 repose sur votre confirmation.
- **La réponse à Juridique est lue dans le code, pas jouée.**
  - Les cascades viennent des clés étrangères de la migration des tables. Aucune migration plus récente ne les change, d'après une recherche sur les clés et les contraintes retirées.
  - Je n'ai pas cherché d'effacement fait à la main, hors du code, par exemple chez l'hébergeur.
- **Le contenu exact d'un lien servi qui reste** (son empreinte, son cercle, son invitant, la version de l'accord) n'est pas relu ici colonne par colonne. La carte des données le décrit (`carte.ts`, « invitation »).
- **La l. 188 dit « il reste » sans borne.** C'est le choix de Juridique. La borne de la l. 196 est exacte, s'il veut la reprendre.
- **Les autres remarques du Vérificateur ne sont pas faites ce tour**, comme le texte des phrases de l'essai, confié à UX avec le guide.
