<!-- Rapport du Vérificateur, recopié mot pour mot par l'orchestrateur (24 décembre 2026). -->

# Lot 7 serveur, les textes du LISEZMOI et de l'alerte : le rapport du Vérificateur

## VERDICT

**OK avec corrections.** Les corrections de Cohérence sont toutes reportées et justes ; il reste quatre retouches de texte à faire maintenant, dont les remarques 2 et 3 de la revue de code, et deux retouches facultatives.

Aucune ne touche au code ni à une migration : l'orchestrateur peut les appliquer.

**NOTE DE CLARTÉ : 6/10.** Les phrases de l'outil d'essai se lisent seules. Le LISEZMOI reste une référence pour un développeur, et le dit lui-même (l. 3 et l. 114) : il ne se remet pas au porteur tel quel.

Fichiers relus, au commit `9548bd8` :
- `(copie du lot 7 serveur)/jeu/src/base/LISEZMOI.md`
- `(copie du lot 7 serveur)/jeu/outils/alerte-porteur.ts`
- `(copie du lot 7 serveur)/jeu/src/base/carte.ts`
- pour recouper : `(copie du lot 7 serveur)/jeu/src/base/menage.ts` (l. 61 à 91)

## 1. Les corrections de Cohérence sont-elles reportées, et justes ?

Oui, toutes. Les numéros de ligne sont ceux de `9548bd8`.

| Correction de Cohérence | Où | État |
|---|---|---|
| 1. Trois modifications, et non deux | l. 188 | Faite, mot pour mot. Un raccourci reste dans sa dernière phrase (correction A) |
| 2. « prévu pour » 0017 et 0018 | l. 237 | Faite. Le même statut manque pour 0014 à 0016 (correction B) |
| 3. Le genre de l'invitée | l. 219 | Faite |
| 4. L'ordre des pertes | l. 223 et 224 | Faite, par la seconde voie de Cohérence |
| 5. La base de l'hébergeur existe | l. 79 et 237 | Faite. Conforme à D-127 point 1 (0013 en ligne) |
| 6. « un effacement pour de bon » en tête | l. 196 | Faite. Conforme à D-126, « Lecture de l'équipe » |
| 7. Le défi effacé nommé au pas 5 | l. 217 | Faite. Une petite ambiguïté de lecture en sort (correction F, facultative) |
| 8. La règle non décidée | l. 219 | Faite. Conforme à D-126, « Ne décide pas » |
| 9. La phrase `refus` | `alerte-porteur.ts`, l. 40 | Faite, mot pour mot |
| 10. « réduit le seul cas ambigu » | `alerte-porteur.ts`, l. 15 et 16 | Faite. C'est la lettre de D-126 point 8 d |
| 11. La ligne `tache_du_jour` | `carte.ts`, l. 258 | Faite : « ce jour-là », « par le porteur », « jamais transmis à l'équipe » |
| 12. Plus de `panne` après un succès | `alerte-porteur.ts`, l. 86 à 119 | Faite dans le code ; jugée par la revue de code, pas par moi |
| L'ajout des lignes rouges | l. 223 | Fait |
| Les trois glissements, et la l. 195 | l. 217, 223, 225, 195 | Faits |

Le point 13 de Cohérence (le LISEZMOI n'est pas un texte pour le porteur) ne demandait pas de correction. Il tient toujours.

## 2. Les textes sont-ils exacts au regard des décisions ?

Oui, sauf les deux écarts des corrections B et D.

- **D-048** : l. 69 (« aucun agent ne touche la base réelle ; c'est le porteur qui lance ») et l. 122 (« ni ticket, ni messagerie, ni journal, ni assistant d'IA ») sont fidèles. La l. 213 reprend la liste de D-120 point 2 et de D-126 point 4 f sur ce qui se transmet à l'équipe.
- **D-078 et D-101** : rien ne les modifie. La l. 124 renvoie bien à la seconde coupure de la page « si les données fuient ».
- **D-120** : la l. 114 dit bien qu'appeler un développeur est une dépense que le porteur seul décide (point 2). La l. 229 reprend le registre (point 3). Sa phrase « La note seule suffit si… » est mot pour mot celle de D-126 point 4 f.
- **D-121** : la l. 181 (« Il est éteint aujourd'hui ») est juste tant que « Quitter un cercle » n'est pas en ligne. À revoir à sa mise en ligne, comme Cohérence le note.
- **D-125 point 2 et D-126 point 8** : la ligne de la carte et la l. 26 disent ce que contient le réglage, qui le pose et à qui il ne va jamais. La phrase `heure` suit le point 8 d ; « et avant minuit » est ce que fait le code (l. 46 à 49).
- **D-126 point 4 d** : la perte du défi est dite avant le pas 3 (l. 155) et nommée au pas 5 (l. 217).

**Écart 1 (correction B).** D-126 point 5 e dit : « Prévus aujourd'hui, à confirmer : lot 7 serveur, 0014 à 0017 ». La l. 237 écrit encore « 0014 est pris », « 0015 par… », « 0016 par… ».

**Écart 2 (correction D).** D-120 point 2 donne une conduite sûre au porteur tant que l'outil n'existe pas : « couper le jeu, arrêter les serveurs, ne pas restaurer, puis appeler un humain sous contrat ou le support de l'hébergeur ». Le LISEZMOI ne la dit nulle part.

Une lecture que je laisse : la l. 227 interdit de redémarrer de 17h30 à 18h30 après une restauration. D-078 point 1 permet de redémarrer à toute heure, mais pour une fuite seulement. Une restauration répond à une panne, et la raison donnée est technique (le message de 18h repartirait à tous). C'est une interprétation raisonnable.

## 3. Le porteur comprend-il quoi faire, et ce qui se passe ?

**Pour une restauration : non, et le texte ne le prétend pas.** Le pas-à-pas du porteur n'existe pas (D-120, « État » : « elle manque »). Deux manques comptent quand même, pour qui lit ce texte le jour d'une panne :
- la conduite sûre de D-120 point 2 n'y est pas (correction D) ;
- la l. 225 décrit un téléphone perdu qui rouvre le jeu de son propriétaire, sans dire que la note au registre ne suffit plus. La l. 229 le dit pourtant (« si aucune session supprimée depuis la copie n'a pu revenir »). La l. 223 a reçu ce renvoi pour les liens ; la l. 225 doit le recevoir pour les sessions (correction C).

**Pour une fuite** : les renvois à la page « si les données fuient » sont justes (l. 124, 223, 229).

**Pour l'alerte : en partie.** Les neuf phrases de l'outil disent ce qui s'est passé, sans secret, pseudo ni date. Elles ne disent pas quoi faire ensuite : c'est le rôle du guide, qui n'est pas écrit (D-126, « À aligner »).

**Défaut de circuit, non bloquant.** Ces phrases sont lues par le porteur et n'ont pas été relues par UX. D-126 point 8 d dit lui-même « à confirmer par UX et Back-end ». Tant que le guide n'existe pas, le porteur ne lance pas l'outil : rien ne presse. À confier à UX avec le guide, pas à corriger ce tour :
- ce que le porteur fait après chaque échec ;
- devant `reglage` et `compte`, l'interdit d'envoyer la valeur du réglage à l'équipe, là où la tentation est la plus forte (D-126 point 8) ;
- après `refus`, un appareil que son service dit mort est retiré de la base : l'essai suivant répond « aucun appareil » sans dire pourquoi (Cohérence, point 9).

## 4. Les remarques 2 et 3 de la revue de code : à corriger maintenant ?

**Oui pour les deux, sur leurs mots seulement.** Ce sont deux retouches de texte sans risque, dans un fichier que ce tour retouche déjà.

- **Remarque 3** : vérifiée dans `menage.ts`, l. 62. Le ménage n'efface que les liens échus jamais servis et les liens de créateur échus. La l. 188 contredit en plus la l. 196, qui dit qu'un lien fermé « resterait aussi longtemps que son invitant dans le cercle ». La durée de garde d'un lien servi est une question ouverte pour l'avocat (D-126, « Ne décide pas ») : la phrase doit être exacte. Correction A.
- **Remarque 2** : le mot « pris » se corrige maintenant (correction B). Le choix du numéro, lui, se tranche à l'intégration, comme la revue le dit.

## CORRECTIONS PROPOSÉES

### À faire maintenant

**A. `LISEZMOI.md`, l. 188 (remarque 3 de la revue de code).**

Texte actuel :
> Effacer un lien reste permis : le ménage efface chaque jour les liens échus.

Texte proposé :
> Effacer un lien reste permis : le ménage efface chaque jour les liens échus jamais servis, et les liens de créateur échus.

**B. `LISEZMOI.md`, l. 237 (remarque 2 de la revue de code ; D-126 point 5 e).**

Texte actuel :
> **0014 est pris par « Quitter un cercle »**, **0015 par les départs** et **0016 par le score du défi dans « Emporter mes données »** (lot 7, 23 et 24 décembre 2026).

Texte proposé :
> **0014 est prévu pour « Quitter un cercle »**, **0015 pour les départs** et **0016 pour le score du défi dans « Emporter mes données »** (lot 7, 23 et 24 décembre 2026 ; D-126 point 5 e : à confirmer à l'intégration).

Et, aux l. 79 et 237, texte actuel :
> 0014 à 0018 n'existent que sur la branche du lot 7 :

Texte proposé :
> Les migrations 0014 à 0018 du lot 7 n'existent que sur sa branche :

Si l'orchestrateur confirme le constat de la revue (un autre `0014` sur la branche `lot-barre`), ajouter à la l. 237 : « Un autre lot a pris aussi le numéro 0014 sur sa branche : le gardien tranche à l'intégration. » Je n'ai pas vu cette branche.

**C. `LISEZMOI.md`, fin de la l. 225 (D-126 point 4 f).**

Texte actuel (fin) :
> de même, chaque soir jusqu'à ce qu'il rouvre le jeu, un joueur qui avait vu une nouvelle carte d'accord sans l'accepter.

Texte proposé :
> de même, chaque soir jusqu'à ce qu'il rouvre le jeu, un joueur qui avait vu une nouvelle carte d'accord sans l'accepter. Dans ce cas non plus, la note au registre ne suffit pas : des sessions supprimées depuis la copie sont revenues. Suivre la page « si les données fuient ».

**D. `LISEZMOI.md`, l. 114, à ajouter à la fin du paragraphe (D-120 point 2).**

Texte proposé :
> **Tant que l'outil et son pas-à-pas n'existent pas et n'ont pas été répétés, la conduite sûre pour le porteur est de ne pas restaurer** : couper le jeu, arrêter les serveurs, puis décider d'appeler un humain sous contrat ou le support de l'hébergeur (D-120, point 2).

### Mineures

**E. `alerte-porteur.ts`, en-tête, l. 12.** Le guide n'existe pas.

Texte actuel :
> : le guide le dit.

Texte proposé :
> : le guide le dira (à écrire ; D-126, « À aligner »).

**F. `LISEZMOI.md`, l. 217, facultative.** Depuis la correction 7, « de même celle qui avait accepté la carte d'accord… » suit « il est effacé pour de bon ». On ne sait plus si « de même » veut dire « demande un autre lien » ou « son défi est effacé ».

Texte proposé pour le tiret entier :
> **le lien n'avait pas encore servi** : le rejeu des liens le ferme comme servi. La personne qui l'avait pris, arrivée depuis ou déjà dans la copie, demande un autre lien à l'invitant ; de même celle qui avait accepté la carte d'accord par ce lien avant la copie sans y avoir encore répondu, et qui y a répondu depuis. Un lien de créateur n'a pas d'invitant : elle repart de « Créer mon cercle », dans l'application, ou demande un autre lien à qui le lui avait donné. Dans tous ces cas, un défi en cours sur ce lien est effacé pour de bon (la perte lue avant le pas 3) ;

« Un défi en cours sur ce lien » est la formule de la l. 183.

**G. `LISEZMOI.md`, l. 223, facultative.** « (plus bas) » renvoie à un paragraphe qui cite la page, pas à la page. Proposé : remplacer « (plus bas) » par « (`docs/etape-6/sortie/si-les-donnees-fuient.md`) ».

## CE QUI EST CORRECT

À ne pas retoucher :
- la l. 155, la perte dite avant le pas 3 ;
- la l. 188, hors sa dernière phrase ;
- la l. 196, le repli des liens ;
- la l. 219, avec la règle non décidée ;
- la l. 229, le registre ;
- la ligne `tache_du_jour` de `carte.ts` ;
- les neuf phrases de `PHRASES_ESSAI`, en attendant UX ;
- l'en-tête de l'outil, hors « le guide le dit ».

## Décisions antérieures touchées

Aucune n'est modifiée. La correction B rapproche le texte de D-126 point 5 e. Les corrections C et D appliquent D-126 point 4 f et D-120 point 2. La correction A précise encore un texte venu de Juridique : à lui dire, avec la correction 1 de Cohérence.

## Limites

- **Je n'ai pas lu les sources en entier.** Dans `docs/decisions.md` : D-048, D-078, D-101, D-120 (jusqu'au point 3), D-121, D-125, D-126 en entier, et le début de D-127. Je n'ai ouvert ni `docs/projet.md` ni `docs/vision.md` : les lignes rouges (§9) sont jugées d'après le rapport de Cohérence.
- **Rien n'est joué.** Je n'ai lancé ni test ni outil. Du code, j'ai lu `menage.ts`, l. 54 à 93, et `alerte-porteur.ts`. La correction 12 repose sur la revue de code.
- **L'autre `0014`** (remarque 2) : je le tiens de la revue de code seule.
- **Les avis de Juridique ne sont pas ouverts.** « Le nombre de migrations jouées » (l. 213) est vérifié contre D-120 point 2, pas contre son texte.
- **Le LISEZMOI est jugé comme référence pour un développeur.** Je n'ai relu de près que les l. 180 à 240, et les l. 79, 114, 122 à 124 et 155. Les pas 1 et 2 sont lus en diagonale.
- **À tester avec une vraie personne** : le porteur, devant chaque phrase d'échec de l'essai, sait-il quoi faire sans écrire à l'équipe, et sans envoyer la valeur du réglage ? D-126 laisse ces essais à UX.
- **Second regard, pas regard indépendant.**
