<!-- *Recopié par l'orchestrateur.*, recopié mot pour mot par l'orchestrateur (23 décembre 2026). -->

# Cohérence : les mots du jeu entier

Fichier relu : `/home/user/elenchos/docs/etape-6/mots-jeu-entier.md`. Les numéros de ligne sont ceux de ce fichier.

## 1. Verdict

**Compatible avec réserves.** Deux réserves bloquent, les autres sont des retouches.

- **Bloquant 1.** Le fichier met « Tout effacer » et « Signaler un problème » dans la sous-page « Tes données ». Juridique pose l'inverse comme condition bloquante.
- **Bloquant 2.** Le fichier écrit qu'« aucun mot ne change » selon la réponse sur Mes titres, et confie la question à Game design. Les deux sont inexacts : un mot s'ajoute dans un cas, et la question monte au porteur.

Les lignes rouges du §9 sont tenues : aucun taux d'accord, aucun total, aucun classement, aucun parti, rien sur qui a décroché. Une seule ligne frôle la première (« au centre », correction 4).

## 2. Ce qui est vérifié et fidèle

**Mots repris, retrouvés mot pour mot dans `docs/maquettes/maquettes-finales.html` (D-014).**
- 4.1 : « Ton tempérament : Le Pont. », « Souvent au centre quand le cercle est divisé. », « Encore flous ».
- 4.3 : « Le Devin cette semaine », « ● Toi ◎ Hugo », « Ses surprises », « Tu pensais à Paul », « Voir tout ».
- 5.2 : « Tempérament : », « Le Devin, Le Fidèle · Famille », « Semaine du 26 mai ».
- 5.3 : « Favorable · révélé vendredi à 18h ».
- 5.5 : « Titres des semaines passées », « Devin : Hugo · Mystère : Inès · Fidèle : Marie ».
- 5.7 : « Tes réponses quittent ce cercle. Tes titres passés y restent. », puis « Quitter ».
- 4.2 : « … et cinq autres tensions ».
- 5.9 : « Il faut trois joueurs pour deviner. ».

**Clés « déjà là », retrouvées dans `jeu/public/textes/`.**
- `COMMUN.ancienMembre`, `temperamentDuCercle`, `temperaments`, `titres`, `badges`, `curseurEtats`, `ligneReponse`, `boutons.suivant`.
- `REGLAGES.tesDonnees`, `effacer.texte`, `effacer.pasDeCote`.
- `CERCLES.nommer.apresQuitter`, `cercle.incomplet`, `cercle.titresPasses`.
- `REPONDRE` : les trois bandeaux, `inviter`, `inviterRaison`.
- `ENTREE.troisCercles.quitterDAbord`, `REVELATION.badge.decroche`.

**Règles appliquées fidèlement.**
- Règle 4, D-045 point 2 et D-066 point 1 : « un ancien membre », Le Pas de Côté effacé, deux anciens membres indistincts.
- Règle 13 et R9 : nom du cercle pour L'Original et Le Pont, ordre des tempéraments.
- Règle 14 : Le Sans-Faute vit comme un titre.
- E6, E10, R7.
- D-010 point 3 : aucun mot pour la pause ni le sommeil.
- D-104 point 4 et D-106.
- D-110 point 3 : l'e-mail reste sous réserve.
- D-077 point 6 : les notes ne citent pas la règle d'Apple.
- D-067 : « Tu pensais à un ancien membre » ne le contredit pas. D-067 ne vise que la révélation et sa relecture.

**Les trois lignes neuves des tempéraments.**
- « Souvent à contre-courant du cercle. » et « Souvent neutre. » sont les mots de l'en-tête de `regles.md` et de « Qui, durée, droits » déjà publié. Aucun jugement politique.
- « Souvent très favorable ou très défavorable. » dit ce que la règle 13 compte. Elle s'écarte de la lettre du §4 (« aux extrêmes »), le fichier le dit et le justifie. Aucun jugement politique.

**La confirmation de Quitter.** La phrase « Tes titres passés y restent, sous « un ancien membre », sauf un Pas de Côté, qui est effacé » reste juste quelle que soit la réponse du porteur. Elle parle de l'historique du cercle, que règle 4 et D-045 fixent. Elle est en revanche incomplète dans un des deux cas (correction 2).

## 3. Corrections

**1. Bloquant. Partie 6.1, l. 154 à 162 ; partie 0, l. 27 ; partie 10.6, l. 412 ; partie 11.2, l. 469, 475 et 482 ; partie 12, l. 495.**

Trois positions sur le découpage des Réglages :

| Ligne | Ce fichier | Audit du défilement (3.4) | Juridique |
|---|---|---|---|
| Tout effacer | sous-page | page principale | page principale, **bloquant** |
| Signaler un problème | sous-page | page principale | page principale |
| Ligne des 12 mois | sous « Tout effacer » | sous-page | sous-page |
| Étiquettes « Message de 18h » et « Aide » | gardées | retirées | sans avis |

Les hauteurs divergent aussi. Le fichier estime 620 points pour une page principale plus courte. L'audit mesure 550 sur 583 pour une page plus longue. La mesure l'emporte sur l'estimation.

Texte corrigé, l. 155 et 156 :
- « **« Réglages »** : Compte (Pseudo, Connexion, Me déconnecter) ; Cercles, avec « Changer · Créer · Quitter » ; la bascule du message de 18h ; « Tes données › » ; « Signaler un problème › » ; « Tout effacer ». »
- « **« Tes données »**, retour « Réglages » : Qui, durée, droits ; Emporter mes données ; Compter mes gestes dans les totaux, avec sa ligne ; la ligne des 12 mois. »

Texte corrigé, l. 158 à 161 : seuls deux chemins changent, « Moi › Réglages › Tes données › Compter mes gestes dans les totaux » et « Moi › Réglages › Tes données › Emporter mes données ».
- Dans `textes/reglages.js`, cela touche quatre phrases : « Pourquoi », « Ce qu'on compte », « Tes droits » et l'écran d'arrêt.
- Le relevé de Juridique ajoute leur copie dans `sortie/juridique.md` (2.1) et le test `jeu/tests/navigateur/reglages.test.ts`.
- « En bref » (2e ligne), « Tes droits » (lignes 1 et 5) ne changent pas.

Notes au relecteur : l. 469 redevient « Moi › Réglages › Tout effacer », l. 475 redevient « Moi › Réglages › Signaler un problème », et la remarque de la l. 482 tombe.

**2. Bloquant. Partie 6.2, l. 208 (point ouvert), l. 175 et 189 (texte), l. 206 ; partie 10.1, l. 311.**

- **Qui tranche.** Le fichier dit « À trancher par Game design avec le lot 7 ». La revue de code du lot 0 (lecture 4) dit que cela monte au porteur : la règle 14 écrit sans réserve que Le Sans-Faute vit « dans Mes titres », et D-110 point 3 réserve au porteur ce qui touche une règle. Game design et Juridique donnent leur avis d'abord.
- **« Aucun mot ne change selon la réponse »** est inexact. La revue le dit : « Tes titres passés y restent » ne dit pas qu'ils quittent Mes titres. Or le serveur du lot 0 les en sort déjà.

Texte corrigé, l. 208 :
> « **Point ouvert, qui monte au porteur** (règle 14 ; D-110, point 3) : les titres d'un cercle quitté restent-ils dans les titres de qui part ? Tel que le serveur est construit, ils en sortent. Les phrases ci-dessus restent vraies dans les deux cas. S'ils en sortent, une phrase s'ajoute après « qui est effacé. » : `REGLAGES.quitter.mesTitres`, « Dans Moi, ils ne figurent plus dans tes titres. » S'ils y restent, rien ne s'ajoute à l'écran, mais « Qui, durée, droits » doit dire que le jeu garde le lien entre toi et ces titres. »

- La l. 311 suit la même réponse. Si les titres sortent, ajouter : « Ils ne sont plus rattachés à ton compte. »
- À ajouter à la liste « ce qui n'est pas dit, exprès » (l. 206), ou à l'écran : L'Original et Le Pont de ce cercle disparaissent aussi de Moi. La règle 13 les calcule dans le cercle. « Ton portrait reste » ne le dit pas.

**3. Partie 6.2, l. 190 et 203.** « Si personne d'autre n'est dans ce cercle, il est effacé, avec ses titres » est présenté comme acquis. La source (`jeu/CONTRAT.md`, 2.6) dit « proposé ». Écrire le statut. Cette règle efface aussi les titres d'anciens membres, à qui l'écran avait dit « y restent ». À dire au porteur en une ligne.

**4. Partie 1, l. 43, 52 et 57 ; partie 3, l. 91.** C'est « Souvent au centre quand le cercle est divisé. » (Le Pont) qui peut se lire comme un jugement politique.
- L'argument de la l. 57 contre « aux extrêmes » vaut aussi pour « au centre » : on lirait « centriste ».
- La l. 56 promet qu'« un même trait se dit partout de la même façon ». Or la position s'appelle « Neutre » partout ailleurs.
- La règle 13 de `produit.md`, validée par D-052 et plus récente que D-014, dit « souvent neutre quand le cercle se partage ».

Texte corrigé : « **Souvent neutre quand le cercle se partage.** » Cela modifie un mot validé de la maquette 4.1 (D-014). À inscrire en partie 13. Décidable par délégation, dit au porteur après coup.

**5. Partie 0, l. 24 ; partie 3, l. 97 ; partie 13, l. 504.** Sortir le cadre des tempéraments de Portrait touche aussi `produit.md` §5 (« Mon portrait : … tous tes tempéraments ») et son annexe 4.1. La partie 13 ne le dit pas. À ajouter.

**6. Partie 0, l. 26 ; partie 2, l. 74 et 82 ; partie 13, l. 505.**
- Déplacer les surprises sur leur propre écran touche aussi D-010, question 2 (« l'écran d'un proche montre les deux portraits superposés et ses surprises »). À ajouter en partie 13.
- Préciser l. 74 : « Ses surprises › » ne s'affiche pas quand il n'y a aucune surprise. Sinon elle ouvrirait un écran vide.

**7. Partie 4, l. 108 et 111 ; partie 13.** `produit.md` §5 dit : « La phrase du jour d'un texte sorti des portraits porte une mention ». Le fichier pose la mention sous la réponse et retire la phrase du jour de la liste. C'est un écart à la lettre, raisonnable sous D-112. À ajouter en partie 13.

**8. Partie 10.1, l. 296.** « en sont tirés aussi » laisse croire que les tempéraments viennent du portrait. Ils viennent des réponses (règle 13). « Ton cercle les voit » ne dit plus que le cercle voit le portrait, alors que la phrase retirée parlait de lui.

Texte corrigé :
> « Ton portrait est calculé par le jeu à partir de tes réponses : dès ton entrée, puis à chaque nouvelle réponse. Tes tempéraments et ton Pas de Côté, s’il y en a un, sont tirés eux aussi de tes réponses. Ton cercle voit ton portrait, tes tempéraments et ton Pas de Côté (voir « Qui voit quoi »). Ils ne servent qu’au jeu : aucune décision n’est prise à ton sujet à partir d’eux. »

**9. Partie 10.2, l. 320, contre partie 11.1, l. 423.** Contradiction interne. La l. 320 dit « L'adresse e-mail elle-même n'est jamais gardée ». Les l. 327 et 423 disent que Scaleway garde une trace de l'envoi.

Texte corrigé, l. 320 : « Elenchos ne garde jamais l’adresse e-mail elle-même. »

**10. Partie 10.2, l. 327 ; partie 10.4.** Aucune entrée du journal ne nomme Scaleway. C'est un choix de l'équipe, à présenter comme tel. Ouvrir ce compte et accepter son contrat sont des gestes du porteur (D-102 point 3), prix dit d'abord (D-063).

**11. Partie 10.5, l. 362, 387 à 389 et 399 ; partie 0, l. 30 ; partie 13, l. 509.**

Trois positions sur « Qui, durée, droits » :
- **L'audit (3.7)** propose de garder le défilement, comme exception à présenter au porteur.
- **Juridique** : un sommaire et une page par section, les sections longues tournées en pages avec « 1 sur 2 ». Aucune exception n'est nécessaire.
- **Ce fichier** : option A, la même que Juridique dans son principe, ou option B avec défilement. Il laisse le choix au porteur.

Deux écarts avec Juridique :
- Juridique exige les **onze titres** sur le sommaire, chacun sous son nom exact, « Mentions légales » compris. Le fichier en met neuf, dont un regroupé. Texte corrigé, l. 362 : onze lignes, une par titre. La clé `REGLAGES.droitsPages.dernieres` (l. 399) tombe.
- Juridique voit l'« En bref » et le sommaire ensemble. Le fichier les sépare par « Lire le détail ». Juridique n'a pas vu cette forme : elle doit la confirmer. Onze lignes de 44 points font environ 650 points, à mesurer.

« Le choix revient au porteur » (l. 389) est trop large. L'option A applique D-112 point 2 sans exception : elle se décide par délégation. Seuls montent au porteur l'option B, ou un sommaire qui devrait défiler.

**12. Partie 10.5, l. 397 ; partie 9.1, l. 257 et 258.** Deux noms pour « la page d'avant ». L'audit (3.3, point 6) met « ← Retour » dans Deviner en pages. Le fichier met « ‹ Précédent ». Les signes diffèrent aussi : « ← » chez l'audit, « ‹ » et « › » ici, « → » dans `CERCLES.cercle.titresPasses`. À accorder par UX : un seul mot, un seul signe.

**13. « Comment lire », l. 9 à 12 ; l. 70, 188 et 280.** Le statut « validé » est défini comme « recopié mot pour mot ». Trois lignes le portent sans l'être : la surprise avec « · », « Quitter {nom} ? » avec son point d'interrogation, et « … et {n} autres tensions … › ». Écrire « validé, modifié », et les traiter comme des mots neufs. Un quatrième statut existe aussi sans être annoncé : « déjà proposé par UX » (l. 108).

**14. Partie 7, l. 226 à 228.** Le fichier cite « dès que vous serez trois » et « à 18h, ton cercle pourra te deviner ». L'audit (3.3, points 1 et 2) propose de les remplacer. Le raisonnement tient avec les deux versions. Ajouter une ligne : « ces mots peuvent changer avec l'audit du défilement ».

**15. Partie 11.1, l. 452.** « où tu te places » dans la ligne proposée pour l'App Store, « où tu te situes » dans « Qui, durée, droits ». Garder « te situes », déjà publié.

**16. Partie 13, l. 510.** Ajouter « règle 14 (« dans Mes titres ») : question ouverte, qui monte au porteur ».

## 4. Vocabulaire : un objet, deux noms

- **Les titres de qui part** : « titres passés » (l. 175, mot validé), « titres du dimanche et Le Sans-Faute » (l. 311), « titres du dimanche » (`effacer.texte` actuel). La variante de la partie 6.3 aligne les deux écrans de confirmation : la retenir. « Qui, durée, droits » peut garder sa liste précise, si c'est dit.
- **L'onglet** : « Titres » à l'écran, « Mes titres » dans les documents. Toute phrase affichée dit « tes titres ».
- **La position du milieu** : « au centre » et « neutre » (correction 4).
- **La page d'avant** : « Précédent » et « Retour » (correction 12).
- **Le bouton d'invitation** : « Inviter », « + Inviter », « Inviter un proche ». L'écart de 5.10 est signalé par le fichier.
- **Hors du fichier, pour mémoire** : « aucune des quatre raisons » à l'écran, « aucune de ces raisons » dans « Qui, durée, droits ».

## 5. Ce qui monte au porteur

1. **Les titres d'un cercle quitté dans Moi** (règle 14 ; D-110 point 3). En QCM, après l'avis de Game design et de Juridique.
2. **Le domaine et la voie e-mail** : prix d'abord, le compte Scaleway, son contrat (D-110 point 3 ; D-063).
3. **Sept ou huit tensions** (D-081 point 5 ; D-104 point 4). « Huit » est écrit dans « Qui, durée, droits », les notes à Apple et la ligne de l'App Store.
4. **Les exceptions à la règle « rien ne défile »**, une par une : le texte agrandi ; la page publique `/confidentialite` ; « Qui, durée, droits » seulement si l'option B ou un sommaire qui défile est retenu ; la fiche d'un texte (5.4) si elle ne tient pas.
5. **Ce qui part chez Apple** : la fiche de confidentialité, les notes au relecteur, la ligne de description, et l'ordre fiche, fabrication, allumage de l'e-mail (D-102 point 3 ; D-110 point 3).

**Par délégation (D-102 point 1), dit après coup en une ligne.**
- Tous les mots neufs.
- Les Réglages en deux écrans, selon la correction 1.
- L'option A de « Qui, durée, droits ».
- La ligne du Pont (elle modifie un mot de D-014).
- Les surprises et le cadre des tempéraments déplacés.
- « Inviter un proche ».
- La variante courte de « Tout effacer ».
- La règle du cercle vide, avec son statut « proposé ».

## 6. Décisions antérieures touchées

- **Signalées par le fichier** : D-014 (4.1, 4.2, 4.3, 5.7, 5.10), D-112, D-083 point 3, la ligne à condition de `sortie/juridique.md`.
- **Non signalées** : D-010 question 2 (4.3) ; `produit.md` §5 (« Mon portrait », « Historique ») ; la lettre de la règle 14 (« dans Mes titres ») ; le mot validé du Pont si la correction 4 est retenue.

## 7. Limites et doutes

- J'ai lu `docs/decisions.md` en entier. J'ai lu `docs/projet.md`, `docs/produit.md` et `docs/etape-6/regles.md` par parties ciblées : §3 à §10, règles 4 et 10 à 20, la section des écrans et l'annexe des maquettes. Je n'ai pas relu `docs/vision.md` ni `docs/onboarding.md`.
- Les mots des maquettes sont vérifiés par recherche, pas écran par écran. Les clés « déjà là » sont vérifiées par sondage. Je n'ai pas ouvert `mots-etape2.md`, `donnees.md` ni le plan.
- Les parties 10 et 11 ont été écrites par un agent qui tenait aussi le rôle de Juridique. Une vraie passe de Juridique reste due, surtout sur l'« En bref » (l. 291) et sur la forme du sommaire.
- **Doute, l. 110** : « Pas d'état vide » dans l'historique suppose que tout compte a joué les trois textes d'entrée. Le compte du porteur ouvert sans défi (D-068) ferait exception, s'il existe encore.
- **Doute, l. 94** : « Ils sont annoncés le dimanche à 18h » est vrai des titres, pas du Pas de Côté, annoncé n'importe quel soir. Je le laisse : le mot affiché est « titre ».
- **À essayer avec de vraies personnes** : « Souvent neutre » (lu « sans avis » ?), et la ligne du Pont, dans ses deux versions.
- Je n'ai ouvert ni `jeu/textes/a-ne-pas-ouvrir/` ni `docs/essai/a-ne-pas-ouvrir*/`.

**Fichiers**
- `/home/user/elenchos/docs/etape-6/mots-jeu-entier.md`
- `/home/user/elenchos/docs/etape-6/rapports/lot-m-mots-construit.md`
- `/home/user/elenchos/docs/etape-6/rapports/reglages-defilement-juridique.md`
- `/home/user/elenchos/docs/etape-6/rapports/ecrans-qui-defilent-audit.md`
- `/home/user/elenchos/docs/etape-6/rapports/lot0-revue-code.md`
- `/home/user/elenchos/docs/decisions.md`
- `/home/user/elenchos/docs/produit.md`
- `/home/user/elenchos/docs/etape-6/regles.md`
- `/home/user/elenchos/docs/maquettes/maquettes-finales.html`
- `/home/user/elenchos/jeu/CONTRAT.md`
- `/home/user/elenchos/jeu/public/textes/reglages.js`
- `/home/user/elenchos/jeu/public/textes/commun.js`
