<!-- *Recopié par l'orchestrateur.*, recopié mot pour mot par l'orchestrateur (24 décembre 2026). -->

# Vérificateur : le message sur la version d'Android

**VERDICT : OK avec corrections mineures.** Le message est exact et ne modifie aucune décision. Deux manques changent quelque chose pour le porteur : il ne dit pas que cela ne concerne qu'Android, et il ne demande pas les nombres.

**NOTE DE CLARTÉ : 7/10.** Court, une idée par phrase. Mais « une phrase en ligne », « un chemin » et « le nouveau chemin » restent abstraits pour quelqu'un qui lit au réveil sans le projet en tête.

Lu : mon fichier de rôle, `CLAUDE.md`, le livrable v3, le rapport de Cohérence, les quatre rapports sources, la partie « À part » du construit, `projet.md` §9 et §10. Dans le journal : D-075, D-082, D-094, D-102, D-111, D-116 point 2 g, D-117 point 2 a et « À aligner ». J'ai aussi lu les lignes 56 à 58 de `jeu/web/textes-web.js`, pour citer la phrase en ligne. Je n'ai pas lu le journal en entier.

## Les corrections de Cohérence : toutes appliquées

| Correction | État en v3 |
|---|---|
| 1, « d'abord » | appliquée, mot pour mot |
| 2, « la phrase corrigée » au singulier | appliquée |
| 3, forme neutre sur le père, essai par les Réglages | appliquée ; la première phrase est encore plus neutre que celle proposée, c'est mieux |
| 4, question du QCM | appliquée, mot pour mot |
| 5, « Dès la relecture finie. » | appliquée |
| 6, note sur le contenu de la version, renvoi D-102 point 2 | appliquée |
| 7, deux phrases séparées, « et du vôtre » | appliquée |

## 1. Exactitude

- Chaque fait est fidèle aux sources. Je confirme le tableau de Cohérence.
- La phrase en ligne dit bien « touche l'icône à gauche de l'adresse » (`textes-web.js`, ligne 57 ; D-117, « À aligner »). On peut donc la citer (correction 2).
- **« par son icône dans Chrome » est maladroit.** L'icône est sur l'écran d'accueil, et c'est la fenêtre qui est celle de Chrome (recherche, 1.1).
- **« votre téléphone » est ambigu.** Le porteur a un iPhone et un Android, et le compte de test est sur l'Android (D-111 point 1).

## 2. Décisions modifiées

Aucune par le message. Trois précisions pour la partie « Hors message » :
- **Le second choix du QCM renverse « à relever d'abord »** (D-117 point 2 a, pris par délégation, renversable). Le porteur en a le droit. La note doit le dire, pour l'entrée au journal.
- **La note oublie une borne de D-102 point 2** : « jamais pendant la relecture d'Apple ». Elle ne cite que 17h30 à 18h30.
- **D-102 point 2 ne vaut que pour une version « déjà sur `main` » et relue.** Le construit est au commit `5c16382`. Les sources ne disent pas qu'il est sur `main`.

À part, hors du message :
- **L'entrée D-118 n'existe pas encore dans le journal.** Le Vérificateur précédent la demandait « avec le commit ». Elle doit être inscrite avant l'annonce de la mise en ligne.
- **Le repli de l'explication a été pris sans que sa condition soit établie.** La condition était un écran qui déborde. Le construit écrit que le repli « ne gagne pas de ligne dans ce harnais » et que sa mesure « ne retrouve pas celle du lot A ». L'entrée D-118 doit le dire franchement, ou la phrase avec « te » doit revenir.

## 3. Décisions écartées réintroduites

Rien à signaler.

## 4. Lignes rouges

Rien à signaler (§9, lu ligne par ligne).

## 5. Sur-promesses

- **Sur le père : tenu.** Le titre, la première phrase et « avant votre père » n'affirment ni qu'il a rejoint le cercle, ni qu'il a posé l'icône.
- **« une vérification d'une minute » et « Une minute, et on sait »** supposent que le téléphone du père est à portée de main. Rien ne le dit.
- **« on sait si la nouvelle phrase est vraie pour lui » dit trop.** Sur Android 13 et plus, elle n'est vraie que d'après le code. La version dit seulement si le chemin peut valoir.
- **« la nouvelle ne l'est que sur Android 12 ou moins » dit trop aussi**, pour la même raison. Il manque « d'après le code ».
- La phrase d'honnêteté est bien dans le message.

## 6. Clarté

- **Le message ne dit pas que seul Android est concerné.** Le porteur joue sur iPhone : il peut croire son propre jeu touché.
- **« une phrase en ligne » se lit mal.** Dire « une phrase du jeu ».
- **« un chemin qui n'existe pas dans cette fenêtre » est abstrait.** L'exemple concret tient en une ligne : la phrase parle de l'adresse, et il n'y a pas d'adresse.
- **« le nouveau chemin » n'a jamais été présenté.** Dire « la phrase corrigée ».
- **Le message ne dit pas ce qu'on cherche** (un nombre), ni quoi en faire.
- Longueur : onze lignes après corrections, contre neuf. C'est acceptable.

## 7. Format du QCM

- Deux options, la recommandée en premier, marquée, une ligne chacune. En-tête de 7 signes. Tenu.
- La recommandation est raisonnable et conforme à D-117 point 2 a. Je la laisse.
- Dit franchement : mettre en ligne sans attendre ne serait pas un recul, puisque la phrase en ligne est fausse dans l'icône sur toutes les versions. La seconde option le dit. Le porteur choisit en connaissance de cause.

## Le point laissé par Cohérence : est-ce la bonne question ?

**Oui, à une condition : que le message demande les nombres.**
- Le QCM sert à trancher une décision. Ici, elle existe : attendre la version, ou mettre en ligne sans elle. La question la pose bien.
- Le nombre est un fait, pas un choix. Un QCM « 13 ou plus / 12 ou moins » n'aurait pas d'option recommandée. Il faudrait aussi une option « pas encore regardé » et une quatrième pour ne pas attendre, pour deux téléphones. C'est plus lourd, et moins clair au réveil. Je l'écarte.
- Le défaut réel est ailleurs. Rien ne dit au porteur de donner les nombres. Il répondrait « Je regarde d'abord », et l'équipe devrait lui reposer une question.
- Avec une phrase de plus dans le message et quelques mots dans la première option, le « second échange » devient sa simple réponse. Corrections 3 et 5.

## 8. Niveau d'exigence et circuit

- Circuit tenu : recherche, UX, Cohérence, Vérificateur, puis Cohérence sur ce message.
- Un expert enverrait ce message, corrections faites.

## CORRECTIONS PROPOSÉES

**Dans le message**

1. **Titre et première phrase** : dire Android, retirer « dans Chrome » et « en ligne ».
   - Titre : « Sur Android, une phrase fausse quand on ouvre Elenchos par l'icône »
   - Première phrase : « Sur Android, quand on ouvre Elenchos par son icône, une phrase du jeu est fausse. »
2. **Deuxième phrase**, à remplacer par deux phrases concrètes : « Elle s'affiche quand on a refusé le message de 18h. Elle dit de toucher « l'icône à gauche de l'adresse », et cette fenêtre n'a pas d'adresse. »
3. **Demander les nombres.** Après la phrase sur le Samsung, ajouter : « C'est un nombre, comme 12, 13 ou 14. Donnez les deux dans votre réponse. »
4. **« d'une minute »** → « courte ». Et la phrase sur Android 12 : « Si c'est 12 ou moins, la phrase corrigée est fausse aussi, depuis l'icône. »
5. **Dernière phrase** : « sur votre téléphone » → « sur votre téléphone Android ».

**Dans le QCM**

6. **Première option, description** : « Vous donnez les deux nombres, et la mise en ligne attend. On saura si la phrase corrigée peut valoir pour lui. »
7. **Seconde option, description** : « Dès la relecture finie. Depuis l'icône, la phrase en ligne est fausse sur tous les téléphones ; la nouvelle, d'après le code, seulement sur Android 12 ou moins. »

**Dans « Hors message »**

8. **Première puce**, à remplacer : « La mise en ligne ne part que d'une version sur `main`, relue, annoncée d'abord avec ce qu'elle contient (D-075, D-102 point 2). Jamais de 17h30 à 18h30, jamais pendant la relecture d'Apple. »
9. **Dernière puce**, à remplacer : « Le QCM tranche s'il faut attendre la version. Les nombres viennent dans la réponse du porteur, que le message demande. S'il choisit « Mettez en ligne sans attendre », il renverse « à relever d'abord » (D-117 point 2 a, par délégation) : à inscrire au journal. »
10. **Puce sur l'annonce**, ajouter : « L'entrée D-118 est inscrite avant l'annonce. Elle dit que le repli a été pris alors que la mesure du construit ne montre ni débordement ni ligne gagnée. Sinon, la phrase avec « te » revient. »

**Facultative**

11. Si le message paraît long, la dernière phrase (l'essai sur le téléphone du porteur) peut partir avec l'annonce de la mise en ligne. « et du vôtre » reste : sans la version de son téléphone, l'essai ne dirait rien.

## CE QUI EST CORRECT

- La forme neutre sur le père, partout.
- « La correction est construite, et en cours de relecture. »
- Le chemin dans les Paramètres, mot pour mot d'UX.
- « La phrase corrigée vient de la lecture du code de Chrome. Personne ne l'a encore vue sur un téléphone. »
- « Une question à choix suivra, quand vous aurez lu. »
- La question du QCM, son en-tête, ses deux libellés, l'ordre et la recommandation.
- Les renvois à la fin, aucun code dans le corps.
- L'essai par Moi, puis Réglages, qui tient le conseil de D-111 point 3.

## Décisions antérieures touchées

Aucune n'est modifiée par le message.
- D-117 point 2 a : appliqué ; renversé seulement si le porteur prend la seconde option.
- D-102 point 2 : borne oubliée dans la note (correction 8).
- D-116 point 2 g : modifié par le construit, entrée D-118 absente du journal (correction 10).

## Limites et doutes

- Lecture ciblée du journal, pas intégrale. Je n'ai pas lu `vision.md`.
- Je ne sais pas si le commit `5c16382` est sur `main`, ni si une relecture d'Apple est en cours.
- Je ne sais pas si le père a rejoint le cercle ou posé l'icône : aucune source lue ne le dit.
- La phrase en ligne est citée d'après la copie de travail, pas d'après le serveur.
- À voir avec de vraies personnes : le porteur trouve-t-il la version sur le téléphone de son père par ce chemin, dont la marque n'est pas connue ?

Fichiers :
- `(scratchpad de la session) message-android-version-v3.md`
- `docs/etape-6/rapports/message-android-version-coherence.md`
- `docs/etape-6/rapports/chrome-depuis-l-icone-notifications.md`
- `docs/etape-6/rapports/message-18h-depuis-l-icone-ux.md`
- `docs/etape-6/rapports/message-18h-depuis-l-icone-coherence.md`
- `docs/etape-6/rapports/message-18h-depuis-l-icone-verificateur.md`
- `docs/etape-6/rapports/integration1-corrections-construit.md` (lignes 90 à 133)
- `docs/decisions.md` (D-102 : ligne 924 ; D-111 : ligne 1003 ; D-116 point 2 g : lignes 1432 à 1441 ; D-117 point 2 a : ligne 1790)
- `jeu/web/textes-web.js` (lignes 56 à 58)

Aucun fichier modifié.
