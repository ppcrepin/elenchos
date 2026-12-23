<!-- Rapport du Vérificateur (le réalignement sur D-098), recopié mot pour mot par l'orchestrateur (23 décembre 2026). -->

# Vérificateur : le réalignement sur D-098

**VERDICT : OK avec corrections.** Le réalignement applique D-098 fidèlement et les 16 corrections de Cohérence sont bien en place. Mais ni `prochaines-etapes-famille.md` ni `pas-a-pas-app-store.md` ne peuvent être lus par le porteur en l'état : le premier décrit encore le soir du 22, le second donne de fausses dates d'envoi.

**NOTE DE CLARTÉ : 7/10.** Les passages réalignés se lisent bien ; ce qui gêne un lecteur neuf, ce sont les restes d'avant (dates, « à ratifier », étapes déjà faites) autour d'eux.

Modèle de cette passe : le modèle de relecture. Je ne peux pas vérifier celui de la session principale (D-071, D-088).

## 1. Exactitude

Conformes aux sources :
- **Le prix** : même formule dans les cinq documents, et le périmètre de l'accord en 1.8 suit D-098 point 2 mot pour mot.
- **Les dates de sortie** : identiques partout (28 au plus tôt, 29 au 31 probable, début janvier si correction).
- **L'ordre à la sortie** : publier, poser l'adresse, effacer les comptes des relecteurs, inviter ; le même dans les trois documents.
- **La relecture des testeurs retirée** (`chemin-app-store.md`, 4.1) : fidèle au message lu par le porteur (`proches-avant-ou-a-la-sortie.md`).
- **L'onglet Activity de Scalingo** : sourcé (`sortie/etape3-relecture-apple.md`, partie 4).

Divergences :
1. **`pas-a-pas-app-store.md`, ligne 22 et 1.1** : révélations « le mercredi 23 et le jeudi 24 », envoi « au plus tôt le vendredi 25 ». `chemin-app-store.md` (0.1 et partie 2, ligne 1.1) dit : premier jour le 22, révélations les 24 et 25, envoi le 26 au plus tôt. Le point est connu (3.7 point 1), mais pas corrigé.
2. **`pas-a-pas-app-store.md`, lignes 9, 22, 66, 179, 218, 265, 267, 270** : D-077 et D-079 dits « à ratifier », alors que D-083 point 1 les a ratifiés. La ligne 9 dit même « Sans votre réponse, ne remplissez pas ces deux champs », alors que le geste 2 de la partie 6 de `chemin-app-store.md` lui demande de remplir ces pages aujourd'hui.
3. **`chemin-app-store.md`, 7.3** : « Le père dans Chrome à Noël : possible, mais serré. Il faut […] les trois préalables de la première invitation. » L'un des trois est la vidéo, impossible avant le 26. Noël n'est donc possible qu'avec la variante de 4.2, qui revient sur D-098 point 1. La ligne n'a pas été réalignée.
4. **`prochaines-etapes-famille.md`, étapes 1 et 2 et limite 2** : « Ce soir, aucun [Mac] n'est libre », « refusée deux fois », « jusque vers 23h ». C'est faux depuis le 23 (version 18 dans TestFlight, clés posées). L'en-tête le dit, le message non.
5. **`sortie/echeances.md`, lignes 8 et 19** : « D-077, point 7, à ratifier ». Ratifié par D-083 point 1. Relevé par Cohérence, non corrigé.
6. **`sortie/echeances.md`, ligne 22** : « Le jour 27 reste à trouver ». D-097 point 3 parle du jour 28 si l'avance est appliquée. Hors D-098, à voir avec Contenu.

## 2. Décisions modifiées

- **La variante de la vidéo** : désormais signalée en 4.2 et dans « Décisions touchées ». Elle fuit encore à deux endroits sans le dire : 7.3 (ci-dessus) et la phrase sous le tableau de la partie 6, écrite pour le porteur (« Avec la variante […] le geste 18 peut venir avant le 26 »).
- **Les reprises de commande** : D-098 point 2 couvre une reprise. La correction de Cohérence est posée à « le lien s'est perdu », mais pas aux lignes « timeout » (`pas-a-pas-app-store.md` 2.4 ; `sortie/lien-relecteur-seul.md` ligne 72), qui font relancer la commande sans limite. L'enjeu est nul en euros pendant l'essai gratuit, mais D-063 est strict.
- **Les invitations après 6.2** : un ordre de l'équipe, raisonnable. Son coût n'est dit nulle part au porteur : si Elenchos n'est visible qu'après 15h, les invitations glissent au matin de semaine suivant.

## 3. Décisions écartées réintroduites

Rien à signaler.

## 4. Lignes rouges (§9)

Rien à signaler, une par une.

## 5. Sur-promesses et inventions

Rien de problématique. Les dates sont données comme des estimations, « peut-être à Noël » reste conditionnel, et « mal sur iPad » vient du rapport d'UX. Aucune invention.

## 6. Clarté pour un lecteur neuf (D-082)

- **`prochaines-etapes-famille.md`** : aucun code dans le corps, renvois à la fin. Trois manques pour le porteur :
  - le geste le plus urgent n'y est pas : répondre au texte du jour le 24 et le 25 avant 18h, faute de quoi l'envoi recule d'un jour ;
  - l'étape 6 ne dit pas que les réglages du navigateur se posent avant l'envoi du 26, ou alors après la réponse d'Apple ;
  - aucune date sur les gestes.
- **Deux listes concurrentes** : ce message (7 étapes) et la partie 6 de `chemin-app-store.md` (19 gestes datés). Le porteur ne doit en recevoir qu'une.
- **Partie 6 de `chemin-app-store.md`** : « Aujourd'hui » et « Demain » seront faux si elle part le 24.
- **`pas-a-pas-app-store.md`** :
  - qui saute la partie 2 tombe ensuite sur « l'e-mail de 2.3 » (3.1, 4.5 i, 6.3), d'une section qu'il n'a pas faite ;
  - le geste 4 de 6.1 se fait après 6.2 : il est rangé au mauvais endroit ;
  - le corps garde les codes d'avant D-082 ; les neufs sont bien retirés.
- **Ligne de tête de `sortie/etape3-relecture-apple.md`** : « les parties 2 à 4 ne servent plus », puis « restent valables la partie 4 […] et la partie 2 ». Deux numérotations se croisent, celle du message et celle du fichier.

## 7. Format

Le QCM de 4.2 est conforme (recommandée en premier, une ligne par option). Les textes au porteur sont en « vous ». Rien d'autre à signaler.

## 8. Niveau d'exigence et circuit

- Le circuit est tenu : rédacteur, Cohérence, puis cette passe ; les mots de la page d'invitation viennent d'UX.
- La question du porteur (« mes proches pourraient tester sur Chrome ? », D-098, dernier paragraphe) est chiffrée, mais aucun message de réponse n'existe dans `docs/`.
- Le guide du test seul dans le cercle de démonstration, promis au porteur (« je vous expliquerai comment, une fois le lien fait »), n'est dans aucune liste de travail.

## Corrections proposées, une par ligne

`/home/user/elenchos/docs/etape-6/chemin-app-store.md`
1. 7.3, remplacer les deux premières phrases par : « **Le père dans Chrome à Noël : seulement avec la variante de la vidéo (4.2), qui revient sur ce qui a été noté le 23 décembre (D-098 point 1). Sinon, le 26 au soir au plus tôt.** Il faut aussi la version navigateur finie et relue, les réponses et les réglages du porteur, la page « Si les données fuient » lue et la coupure essayée. »
2. Partie 6, sous le tableau : retirer « Avec la variante de la vidéo (partie 4.2), le geste 18 peut venir avant le 26. » et l'ajouter à la note d'équipe : « Si le porteur choisit la variante (4.2), le geste 18 peut venir avant le 26. »
3. Partie 6, geste 13, colonne « Quand » : « Le 24 ou le 25, si la version pour Chrome est prête ; sinon, après la réponse d'Apple ».
4. Partie 6, geste 19, ajouter à la fin : « Si Elenchos n'est visible sur l'App Store qu'après 15h, l'adresse et les invitations attendent le matin de semaine suivant. »
5. Ligne 3 et limite 11, remplacer « Non relu […] » et « Ce document n'est passé ni par Cohérence ni par le Vérificateur. » par : « Le réalignement sur D-098 est relu par Cohérence et par le Vérificateur (`rapports/realignement-d098-coherence.md`, et le rapport de cette passe). Le reste, état de 13h30, ne l'est pas. »
6. Facultatif, 3.4 : supprimer la colonne « Avec la version 18 », déclarée sans objet mais encore remplie.

`/home/user/elenchos/docs/etape-6/pas-a-pas-app-store.md`
7. Ligne 22, remplacer de « Si vous faites 5.2 le mardi 22 » jusqu'à « vous choisissez le jour » par : « Le premier jour du jeu est le 22 décembre : les deux révélations tombent le jeudi 24 et le vendredi 25 à 18h, et le jour de l'envoi est au plus tôt le samedi 26. Vous choisissez le jour ».
8. 1.1, remplacer « Si vous faites 5.2 le mardi 22 avant 16h30, ce sont le mercredi 23 et le jeudi 24 à 18h. » par : « Ce sont celles du jeudi 24 et du vendredi 25 à 18h : répondez au texte du jour avant 18h ces deux jours-là. »
9. Ligne 9, remplacer le paragraphe par : « **Deux choix de l'équipe** : la catégorie (4.1) et le pays (4.3). Vous les avez validés le 22 décembre : remplissez ces deux champs comme écrit. »
10. 1.5, remplacer le texte par : « Vous avez répondu « Oui, tout valider » le 22 décembre. Rien à faire. »
11. Lignes 179, 218, 265, 267, 270 : retirer « à ratifier » et « voir « Dix choix » » pour D-077 et D-079. Les « à ratifier » de D-078 (1.7, 5.3, liste « jamais ») restent.
12. Ligne 93, ajouter : « Là où ce guide dit « l'e-mail de 2.3 » ou « le lien de 2.3 », c'est votre e-mail « Elenchos : lien du relecteur ». »
13. 2.4, ligne « timeout », ajouter : « Si cela bloque encore, écrivez-nous avant un troisième essai. »
14. 6.1, geste 4 : le déplacer à la fin de 6.2, après le geste 5, et laisser en 6.1 : « 4. Vos proches sur iPhone : leur invitation part après 6.2 (voir la fin de 6.2). »
15. Facultatif, ligne 141 : « vous sortirait de son cercle » devient « vous sortirait du cercle que vous partagez ».
16. Ligne 3 : « Ce réalignement n'est pas encore relu. » devient « Réalignement relu par Cohérence et par le Vérificateur le 23 décembre. »

`/home/user/elenchos/docs/etape-6/sortie/lien-relecteur-seul.md`
17. Ligne 72, ajouter à la fin : « Si cela bloque encore, écrivez-moi avant un troisième essai. »

`/home/user/elenchos/docs/etape-6/sortie/etape3-relecture-apple.md`
18. Ligne de tête, remplacer « Les parties 2 à 4 du message » par « Dans le message (section 1 de ce fichier), les parties 2 à 4 ».
19. Ligne de tête, remplacer « la partie 4 de ce fichier (le prix des commandes) ; le texte C et la partie 2, comme base des notes de l'App Store » par « dans ce fichier, la section 4 (le prix des commandes) et la section 2 (les notes pour Apple, texte C), base des notes de l'App Store ».

`/home/user/elenchos/docs/etape-6/sortie/echeances.md`
20. Lignes 8 et 19 : « (D-077, point 7, à ratifier) » devient « (D-077, point 7, ratifié par D-083 point 1) ».

`/home/user/elenchos/docs/etape-6/prochaines-etapes-famille.md`
21. Aucune retouche du message : il doit être refait, pas corrigé. Seule la note d'en-tête change : « Le réalignement n'est pas encore relu. » devient « Réalignement relu par Cohérence et par le Vérificateur ; le message reste à refaire. »

## Avant que le porteur lise l'un des deux documents

**`pas-a-pas-app-store.md`** : appliquer les corrections 7 à 14. Les dates et les « à ratifier » sont bloquants ; le reste peut suivre avec le rafraîchissement prévu le 25 (partie 5, ligne 12 de `chemin-app-store.md`).

**`prochaines-etapes-famille.md`** : le refaire par le circuit complet (UX, Cohérence, Vérificateur). Le nouveau message doit :
- partir de la partie 6 de `chemin-app-store.md`, avec des jours nommés (« mercredi 23 », « jeudi 24 ») ;
- dire en une ligne ce qui est fait (TestFlight, serveur, accord sur le prix) ;
- mettre en tête les deux soirs du 24 et du 25 avant 18h ;
- dire que le père entre au plus tôt le 26 au soir, et que ses réglages se posent avant l'envoi ou après la réponse d'Apple ;
- dire que les invitations peuvent glisser d'un matin après la publication ;
- ne citer la variante de la vidéo que si l'orchestrateur décide de la proposer, par son QCM.

**À part, avant ou avec ce message** :
- la réponse à sa question sur Chrome pour ses proches sur iPhone : un message court et relu, suivi d'un QCM, recommandation « attendre l'App Store » (4 à 5 jours de travail pour 0 à 2 jours gagnés) ;
- `pas-a-pas-etape1.md`, ligne 456 (« première invitation d'un proche par TestFlight ») : à faire valider par Juridique avant l'invitation du père. Texte proposé : « ou jusqu'à la première invitation de votre père dans Chrome, si elle vient avant » ;
- la mise en ligne du 24 doit porter les mots « arrive bientôt » d'UX ; aujourd'hui, `jeu/public/textes/pages.js` ligne 55 dit encore « Cherche « Elenchos » dans l'App Store… ». Sinon, 6.2 du guide et la ligne du tableau de la sortie sont à réécrire ;
- le guide du test seul, promis, à inscrire dans la partie 5 de `chemin-app-store.md`.

## Ce qui est correct (à ne pas retoucher)

- La note d'en-tête de `chemin-app-store.md`, qui nomme le renversement.
- 0.3, 0.4, 4.1, 7.2, la limite 6 et « Décisions touchées » de `chemin-app-store.md`.
- 1.8 et « Ce que ça coûte » de `pas-a-pas-app-store.md`.
- L'encadré du père dans la partie 3 et la phrase de 6.2 sur « arrive bientôt ».
- Les étapes 3, 4, 5 et 7 du message à la famille, sur le fond.
- Les lignes 20 et 21 de `sortie/echeances.md`, la ligne 63 de `premier-jour-propositions.md`, la ligne de tête de `sortie/testflight-proches-gestes.md`.
- `sortie/lien-relecteur-seul.md`, hors correction 17.

## Décisions antérieures touchées

- D-098 point 1 : par 7.3 et par la phrase sous la partie 6 (corrections 1 et 2).
- D-098 point 2 et D-063 : par les reprises sans limite (corrections 13 et 17).
- D-083 point 1 : par les « à ratifier » restants (corrections 9 à 11 et 20).
- D-082 : par l'état du message à la famille (correction 21).

## Limites et doutes

- Je n'ai pas d'outil pour voir le diff : j'ai lu l'état actuel des fichiers. `chemin-app-store.md`, `pas-a-pas-app-store.md`, `prochaines-etapes-famille.md`, `lien-relecteur-seul.md` et `echeances.md` sont lus en entier ; les trois autres, pour leurs passages changés.
- `docs/decisions.md` est lu de D-062 à D-098, pas avant. `docs/vision.md` n'a pas été ouvert.
- Les dates des corrections 7 et 8 viennent de `chemin-app-store.md` (`PREMIER_JOUR=2026-12-22`) ; je n'ai pas vu Scalingo.
- Je ne sais pas si une commande arrêtée par « timeout » est facturée : les corrections 13 et 17 sont une prudence.
- À essayer avec de vraies personnes : rien de plus que la limite 10 de `chemin-app-store.md` (la page « arrive bientôt », lue par un proche).
