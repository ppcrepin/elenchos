<!-- Rapport du Vérificateur, recopié mot pour mot par l'orchestrateur (27 décembre 2026). -->

# La 25 ne part pas chez Apple : le rapport du Vérificateur

Relu : le paragraphe « Ce ne sera pas la version 25 qui partira chez Apple » et l'ajout des renvois, dans `docs/etape-6/sortie/annonce-dimanche-27.md` (ligne 7 et ligne 62). Rien n'a été écrit.

## Verdict

**OK avec corrections.** La dernière phrase, « Les dates de l'envoi ne changent pas », ne peut pas partir telle quelle : aucune source ne l'établit, et le chemin dit plutôt le contraire pour le lundi 28.

Rien ne renvoie aux spécialistes, à une condition : l'orchestrateur confirme ma lecture du point 1 ci-dessous avant d'appliquer le texte proposé.

**Note de clarté : 7 sur 10.** Le paragraphe est court et sans code. Mais le porteur n'y lit pas ce qu'il aura à faire de plus, ni à quoi sert alors la version 25.

## 1. Exactitude

**« Les dates de l'envoi ne changent pas » : non établi (compte).**
- Ni Juridique ni Back-end ne le disent. Juridique écrit seulement : « Le coût est une fabrication, pas une attente. »
- Le chemin, partie 3.1, garde la règle du guide : « la version que vous avez jouée, et aucune autre », jouée « au moins un soir avant l'envoi, avec votre réponse avant 18h et la révélation ».
- La nouvelle application n'existe pas avant le lundi 28. Pour un envoi le lundi soir, elle doit donc être sur l'iPhone avant la réponse du lundi, et avant la vidéo, que le chemin fait commencer « avant 17h » (partie 1, lundi).
- Le chemin traite un cas voisin : une version réparée le lundi matin se joue le lundi soir, « et l'envoi part le mardi 29 » (partie 1, repli).
- Le lundi matin porte déjà 30 minutes de réglages chez Scalingo et un redémarrage (partie 1, lundi).
- Les captures de la fiche « se refont seulement si le code du jeu ou le fichier des textes change » (même partie). Le code du jeu change : les phrases et les six demandes à taille fixe (Back-end, point 1).
- Ma lecture : le lundi 28 ne tient que si la nouvelle application est sur l'iPhone avant la réponse du lundi. C'est une déduction du chemin, pas un fait écrit : à confirmer par l'orchestrateur.

**« que vous avez validées hier » : trop fort.**
- Le porteur a répondu « Oui, l'ajouter » à une phrase, « en substance » (D-163 point 1). Il a décidé quand elle part, avec la ligne de Scalingo (point 2).
- « Les mots exacts sont écrits par Juridique, relus par le circuit, et montrés aux avocats » (D-163 point 1). Quatre lignes changent (Back-end, point 1). Rien ne dit qu'il les a lues.

**« le lundi 28 au matin » : une cible, pas un fait.**
- Back-end, point 5, liste ce qui manque : le diff, les tests sur l'ensemble fusionné, les revues des fusions, les relectures de l'annonce.
- Levés depuis : la page de Scalingo sur la compression et la passe WebKit (`docs/etape-6/rapports/version-suivante-compression-scalingo.md`).
- « si ses vérifications passent » le couvre à moitié. « prévue » le dit mieux.

**« une version 26 »** : le numéro peut être plus grand si une fabrication échoue (chemin, partie 3.1). « sans doute la 26 ».

**L'ordre** (le serveur, puis l'application) est juste : D-163, précisé le 27 décembre.

## 2. Décisions modifiées

- Aucune par le paragraphe. Il applique D-163, précisé le 27 décembre.
- À dire à l'équipe : le chemin n'est pas à jour. La partie 0, point 2, dit de la version 25 : « C'est cette version qui part chez Apple, et aucune autre. » La partie 3.1 aussi. D-163 l'emporte, mais le chemin et la partie 6 (les gestes du porteur) sont à corriger avant de lui être remis.
- La règle « la version que vous avez jouée » : le paragraphe ne dit pas si elle vaut pour la nouvelle application. Si l'équipe veut l'alléger, c'est un changement à dire au porteur, pas à taire.

## 3. Décisions écartées réintroduites

Rien à signaler. L'exception de Juridique (envoyer la 25 en publication manuelle) n'est pas reprise.

## 4. Lignes rouges

Rien à signaler dans ce paragraphe (non contrôlé une par une, voir limites).

## 5. Sur-promesses

- « Les dates de l'envoi ne changent pas » : voir le point 1.
- « Elles arriveront […] le lundi 28 au matin » : au futur simple, sans réserve. Voir le point 1.

## 6. Clarté pour un lecteur neuf

- Pas de code, « vous » et « nous », phrases courtes : bien.
- Le porteur ne lit pas à quoi sert la version 25 s'il ne l'envoie pas. D-163 le dit en une ligne : elle « sert au soir de jeu du porteur et aux essais ».
- Il ne lit pas ce qu'il aura à faire de plus. Or il y a au moins un second « allez-y » (D-163 point 2, D-075) et une seconde installation.
- Juste au-dessus, « Votre « allez-y » vaudra pour les deux » peut se lire comme couvrant aussi cette seconde mise en ligne.
- « Nous vous l'annoncerons » : « l' » est loin de son nom (la mise en ligne, ou la version 26).

## 7. Format

Rien à signaler. Aucune question dans ce paragraphe ; celle du moment suit après lecture.

## 8. Niveau d'exigence et accord avec le reste du message

- **L'introduction** : « Il peut partir le lundi 28 au soir, si tout passe du premier coup » tient avec le texte proposé, pas avec « ne changent pas ».
- **« Le moment », puce 5** : « Elle ne part pas […] du dimanche 18h au lundi 18h ». Trois paragraphes plus haut, le porteur vient de lire une mise en ligne « le lundi 28 au matin ». Les deux sont compatibles à la lettre : aucun seuil ni constante du portrait ne change (Back-end, point 4 ; chemin, partie 4, « Ne sont pas visés »). Mais le lecteur voit une contradiction. Je ne propose pas de toucher la puce : l'annonce du lundi doit le dire en une phrase.
- **« Pour l'équipe »** : Back-end demande d'y écrire que le diff montre `portrait.ts` et que la règle du dimanche ne s'applique pas à la lettre (point 4). Je ne l'y ai pas trouvé.
- **« Les textes »** : « jusqu'au mercredi 30 » reste juste et s'accorde avec le texte proposé.
- **« Ce que vous verrez », puce « la phrase juste »** : pas de confusion. La 25 porte la phrase sur le portrait ; les « nouvelles phrases » sont autre chose.
- **Circuit** : Juridique et Back-end ont contribué. Je n'ai trouvé aucune relecture de Cohérence sur ce paragraphe.

## Corrections proposées

**1. Le paragraphe (compte).**

Actuel :
« Ce ne sera pas la version 25 qui partira chez Apple. Celle qui part doit montrer les nouvelles phrases de « Qui, durée, droits », que vous avez validées hier. Elles arriveront avec une seconde mise en ligne, le lundi 28 au matin, puis une version 26 de l'application. Nous vous l'annoncerons à part, si ses vérifications passent. Les dates de l'envoi ne changent pas. »

Proposé :
« La version 25 ne partira pas chez Apple : elle sert à votre soir de jeu et aux essais. Celle qui part doit porter la page « Qui, durée, droits » corrigée, comme vous l'avez décidé hier. Cette correction demande une seconde mise en ligne, prévue le lundi 28 au matin, puis une nouvelle application, sans doute la version 26. Nous vous annoncerons cette mise en ligne à part, si ses vérifications passent : il faudra un second « allez-y », puis installer la nouvelle application. L'envoi le lundi 28 au soir ne tient que si elle est sur votre iPhone avant votre réponse du lundi ; sinon, c'est le mardi 29 ou le mercredi 30. »

- Environ 95 mots au lieu de 62. Je ne coupe pas plus : chaque ajout répond à une question que le porteur se poserait.
- Si l'orchestrateur juge que la nouvelle application n'a pas à être jouée un soir avant l'envoi, la dernière phrase devient : « L'envoi reste possible le lundi 28 au soir, si tout passe du premier coup ; plus probablement le mardi 29 ou le mercredi 30. » Ce choix allège la règle du guide : il s'inscrit au journal et se dit au porteur.

**2. L'introduction, une précision facultative.**
- Actuel : « Votre « allez-y » vaudra pour les deux. »
- Proposé : laisser tel quel si la correction 1 est prise. « un second « allez-y » » lève le doute.

**3. « Pour l'équipe », une ligne à ajouter.**
« La seconde mise en ligne touche `portrait.ts` (une fonction, sans effet sans marque) : aucun seuil ni constante ne change, la règle du dimanche 18h au lundi 18h ne s'applique pas à la lettre (`rapports/version-suivante-backend.md`, point 4). Elle est proposée le lundi matin, dans ces heures : à dire au porteur dans son annonce. »

**4. Les renvois.**
- L'ajout est juste et à sa place.
- À compléter après « `rapports/version-suivante-backend.md` » : « ; la compression et la passe WebKit : `rapports/version-suivante-compression-scalingo.md` ; la version jouée avant l'envoi : chemin, partie 3.1 ».

**5. Hors de ce message, pour l'annonce du lundi.** Elle devra dire :
- le contrôle des Logs, avec des mots différents : 0 migration cette fois (Back-end, point 3) ;
- l'ouverture de l'application iPhone juste après la mise en ligne (Back-end, risque 1 ; la passe WebKit a levé le moteur, pas l'essai réel) ;
- l'ordre avec les deux réglages du lundi matin chez Scalingo ;
- la ligne aux testeurs, une fois, quand la nouvelle application arrive (D-163, précisé le 27 ; brouillon à relire par UX) ;
- si les captures se refont ;
- pourquoi le lundi matin est permis malgré la règle du dimanche soir.

## Ce qui est correct, à ne pas retoucher

- L'idée du paragraphe et sa place, juste après la phrase de l'envoi.
- L'ordre : la mise en ligne d'abord, l'application ensuite.
- « Nous vous l'annoncerons à part, si ses vérifications passent » : l'idée est gardée dans le texte proposé.
- Le reste du message : aucune phrase n'est rendue fausse par ce paragraphe.
- L'ajout des renvois, codes compris : ils sont à la fin, comme le veut la règle.

## Décisions antérieures touchées

Aucune n'est modifiée. Appliquées ou rappelées : D-163 points 1 et 2 et sa précision du 27 décembre ; D-075 et D-102 point 2 (l'« allez-y ») ; D-126 point 5 e (ne s'applique pas à la lettre) ; D-082 (un message qui se lit seul).

## Limites

- **Pas de git.** Je n'ai pas pu lancer `git show 2c8528ab`. J'ai lu le fichier dans son état présent : je ne peux pas garantir que le paragraphe et le renvoi lus sont exactement ceux du commit, ni que rien d'autre n'a changé.
- **La date du lundi 28** : ma lecture (« seulement si l'application est sur l'iPhone avant la réponse du lundi ») est déduite du chemin, parties 1 et 3.1. Aucune source ne tranche si la nouvelle application doit avoir son propre soir de jeu. C'est le point à confirmer avant d'appliquer la correction 1.
- **Les captures** : je n'ai pas vérifié si elles montrent « Qui, durée, droits ». La règle citée les fait refaire dès que le code du jeu change.
- **La note jointe « Mise en ligne »** n'a pas été relue cette fois. Elle peut dire encore que la 25 part chez Apple.
- **`decisions.md` lu en partie** : D-163 en entier, des recherches ciblées ailleurs. Ni `projet.md` ni `vision.md` : les contrôles 3 et 4 ne sont pas faits ligne par ligne. Ce paragraphe ne touche ni au jeu ni au portrait.
- **Rien ouvert** sous `jeu/textes/` ni `docs/essai/`.
- **À tester avec une vraie personne** : le porteur comprend-il, à la première lecture, qu'il installera deux applications en deux jours ?
- **Second regard, pas regard indépendant.**
