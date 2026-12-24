<!-- *Recopié par l'orchestrateur.*, recopié mot pour mot par l'orchestrateur (23 décembre 2026). -->

# Vérificateur : les réponses d'UX sur Aujourd'hui et les derniers défilements

**VERDICT : OK avec corrections.** Le fond des deux rapports est juste et peut rester à la construction, mais six précisions lui manquent, et la liste des exceptions à D-112 n'est pas encore honnête : une exception y est dite « sous condition » alors qu'elle est mesurée.

**NOTE DE CLARTÉ : 7/10.** C'est lisible pour la construction ; rien n'est prêt pour le porteur (« pire cas », « la cachée », « la frise », numéros de décisions).

## 1. Exactitude

Les corrections de Cohérence sont justes, sauf une. J'ai recoupé :
- **Les « 14 px »** ne sont pas dans D-116 point 2 g (l. 1452 : « 30 px libres », « aucune exception à présenter si la mesure le confirme »). Ils sont dans le rapport du second tour (l. 73).
- **« De 2 à 44 px »** est juste : le second tour mesure −44 sur l'iPhone SE, −52 et −69 en 360 × 640 (l. 132 et 135).
- **Le Compte avec l'e-mail** : D-117 dit bien « avant la sortie », pas « rien à faire dans la 1.0 ».
- **La phrase de Chrome** : D-116 dit bien « la phrase de l'iPhone avec « téléphone » » ; ce ne sera plus vrai.
- **Les comptes de signes** (53 et 48) sont exacts.

**La correction de Cohérence qui est fausse : A.7, « Calculé, non mesuré ».** Le cas sans solution est mesuré par la revue, à 23 px (constat 2, « Pire cas + un troisième cercle sans rien à deviner »). Aucun des cinq changements ne s'y applique : le tableau d'UX dit lui-même « 23 → 23 ». Seul le « 9 » est calculé. La revue écrit « un troisième cercle » ; « un autre » est d'UX.

Un petit écart entre les deux rapports : la raison de Répondre hors ligne vaut 24 / 17 dans le premier, 23 / 16 dans le second. Le second suit l'erratum et l'emporte.

## 2. Décisions modifiées

Les textes de remplacement de Cohérence pour les « Décisions antérieures touchées » sont bons, hors A.7. Ils peuvent attendre D-118.

**Un trou reste sur D-117 point 3 d.** Le défi s'arrête pendant qu'il est ouvert, le joueur revient sur Aujourd'hui, et si c'est Deviner, la ligne n'y est plus. Il est sorti du défi sans un mot. « La ligne attend Répondre » ne suffit pas pour ce chemin : c'est un trou de parcours, à rendre à UX.

**Faut-il le porteur ?**
- **D-002 et D-102 point 3** : rien n'y touche. Aucun point ne concerne la promesse, une dépense, ses comptes ou des données effacées. Je rejoins Cohérence.
- **D-112 est une décision du porteur, dans ses mots.** La délégation couvre le choix des remèdes. Elle ne couvre pas l'acceptation d'un écran qui défile. D-118 ne peut donc inscrire aucune exception comme décidée : chacune va au porteur, en QCM.
- **« 360 × 640, sous le minimum de D-112 » est une lecture de l'équipe.** Elle est raisonnable (« de la taille de l'iPhone SE »), mais D-112 nomme aussi « Chrome sur Android ». La revue n'a pas mesuré la hauteur réelle de Chrome sur un Android de 360 de large. Il faut le dire au porteur comme une lecture, pas comme un fait.
- **« Vérifier sur un vrai iPhone SE »** : l'équipe n'en a pas. Si la vérification passe par le téléphone du porteur, c'est une demande au porteur.

## 3. Décisions écartées réintroduites

Rien à signaler.

## 4. Lignes rouges

Rien à signaler sur ce qui est construit. Les trois indicateurs ne le sont pas. Celui qui compte « par cercle » devra passer par Juridique avant d'exister (D-042 ; l'élargissement que j'ai lu dit « jamais par cercle »).

## 5. Sur-promesses

- **« Aucune [exception] si les points 1 à 4 sont retenus »** est écrit trop tôt et faux aujourd'hui. Le cas à 23 px reste. Le point 4 n'est pas retenu, puisque les mots d'`injoignable` sont gardés en attente : la révélation du défi défile donc toujours de 2 px en 360 × 640.
- **« Deux noms de 24 signes tiennent toujours en deux lignes »** est calculé, et fragile en 360 de large. Deux mots de 24 signes insécables peuvent passer à trois lignes. La règle donnerait alors « et 1 autres », sans singulier.
- **« Environ 3 libres » pour les 9 pseudos de 24 signes et les 6 prénoms composés** : c'est une estimation sur une mise en page refaite, avec moins d'une ligne de marge (21 px). Elle peut servir d'objectif à la construction, pas de résultat.
- **« C'est ce que font Telegram et WhatsApp »** : plausible, mais cela ne prouve pas qu'on voie le message ici.
- **« Ce cas devient rare » (2 c)** : fréquence non mesurée.

## 6. Clarté

C'est correct pour la construction. Un défaut de fond : le second rapport ne dit pas qu'il remplace le point 2 e pour Deviner. L'orchestrateur l'a déjà corrigé auprès de la construction.

## 7. Format

La « base de message au porteur » de Cohérence (A.7) n'a pas de QCM. Une exception à D-112 est un choix du porteur : il faut un message court, puis un QCM avec l'option recommandée en premier.

## 8. Niveau d'exigence, circuit

- **Ordre du circuit inversé** : les rapports sont partis à la construction avant cette passe. C'est rattrapable, puisque rien n'est allé au porteur.
- **Game design n'a rien vu**, alors que la garde sur « Passer », la passe « pour de bon » et Le Sans-Faute sont du jeu. Les règles disent « brouillon » avant Valider, le code dit « pour de bon ».
- **La Direction artistique n'a vu ni l'en-tête hors ligne ni la grille des visages.** Contenu n'a pas vu sa contrainte.
- **Ce qu'un expert ajouterait** : la garde ne doit pas faire perdre la main à VoiceOver et TalkBack. Le constat 4 de la revue montre qu'un redessin la fait tomber sur `BODY`.

## Risques pour le joueur réel

- **La garde de 0,6 s** : le risque de la prendre pour une panne est faible. Le vrai risque est la perte de la main au lecteur d'écran sur le bouton principal, à chaque arrivée (correction 1).
- **Un nom coupé** : le risque est réel et il touche le jeu. Se tromper de visage coûte Le Sans-Faute. Deux « Marie-C… » ont aussi les mêmes initiales. La règle de coupe au milieu n'est donc pas un confort : il lui faut un test (correction 3).
- **Le message hors ligne dans l'en-tête** : sur Deviner, l'œil est en bas. Le filet existe : au premier geste qui échoue, « Pas encore envoyé… » s'écrit au-dessus du bouton. La Direction artistique doit rendre le message du haut distinct du titre. Cela reste à tester avec de vraies personnes.

## CORRECTIONS PROPOSÉES

### Avant la construction, mot pour mot

1. **La garde.** « La garde grise le bouton sans le retirer de la page ni redessiner l'écran. Quand elle se lève, la main de VoiceOver et de TalkBack est toujours sur ce bouton. Un test vérifie `document.activeElement` avant et après les 0,6 s, sur « Valider » et sur « Passer ». »
2. **« et {n} autres ».** « À deux noms, la règle ne s'applique jamais : la phrase garde les deux noms, même sur trois lignes. Un test mesure deux pseudos de 24 signes en 360 de large. S'ils passent à trois lignes, le cas est rendu à UX, sans mot nouveau construit. »
3. **Les noms coupés.** « Deux visages d'un même cercle n'affichent jamais le même nom coupé. Un test le vérifie avec « Marie-Charlotte » et « Marie-Christine », à six visages et plus. »
4. **« Tu as rejoint {nom}. » et « Ton cercle {nom} est créé. »** « Ces bandeaux ne s'affichent jamais sur Deviner. Ils sont gardés dans la mémoire de l'écran jusqu'à Répondre ou l'attente. Si l'application est fermée entre-temps, le bandeau est perdu : c'est une limite connue, à noter pour l'intégration. »
5. **Hors ligne.** « « Finir la révélation › » est caché comme « Revoir la révélation › » tant que dure la coupure. Le message tient sur une ligne dans la rangée de l'en-tête, en 360 comme en 375 de large : c'est à mesurer. S'il prend deux lignes, le cas est rendu à UX. »
6. **Le défi arrêté pendant qu'il est ouvert (D-117, point 3 d), quand Aujourd'hui est sur Deviner.** « Ce chemin n'est pas construit tant qu'UX n'a pas dit où s'écrit « Ton défi s'arrête là… » ce jour-là. » Une piste pour UX : la ligne d'avis déjà réservée au-dessus du bouton, si la phrase y tient.
7. **Les mesures à rendre.** « La construction mesure et rend, en 375 × 667 et en 360 × 640 : les onze états du tableau de la revue, le cercle sans rien à deviner à deux puis à trois cercles, et les 9 pseudos de 24 signes. Elle dit dans chaque cas si le bouton principal reste visible. Ces états entrent dans le test. »
8. **Les mots d'`injoignable`.** « Aucune des deux propositions n'est posée. Les mots actuels restent. »

### Pour D-118 et le message au porteur

Ces corrections peuvent attendre D-118.

- **Toutes les corrections de Cohérence, telles quelles, sauf A.7.** Je remplace son paragraphe par :
  > **Le cas sans solution.** Il faut trois conditions le même jour : un cercle de sept personnes ou plus, des raisons longues, et un troisième cercle sans rien à deviner. L'écran dépasse alors de 23 px sur l'iPhone SE : c'est mesuré par la revue. Les noms sur une ligne peuvent ramener ce dépassement à 9 px : c'est calculé. Resserrer et couper des mots ne suffisent plus. Répartir sur un écran de plus : [raison d'UX à écrire]. C'est une exception à présenter au porteur (D-112, point 3), sans condition.

- **La liste des exceptions.** Je remplace celle de Cohérence par :
  > **Exceptions à présenter au porteur (D-112, point 3), une par une, en QCM.**
  > - **Certaine** : le cas sans solution de Deviner (23 px mesurés, 9 au mieux).
  > - **Sous condition** :
  >   - le hors-ligne, si la mise en page du point 3 ne tient pas à la mesure, ou si les écrans du défi n'ont pas de ligne d'avis ;
  >   - les 9 pseudos de 24 signes, si la mesure ne confirme pas l'estimation ;
  >   - le Compte avec l'e-mail, sans l'option A.
  > - **À dire avec elles, comme une lecture de l'équipe** : sur un écran plus petit que l'iPhone SE (360 × 640), des états défilent encore. Ce sont Deviner dès six visages, le premier jour de Répondre (9 px) et la révélation du défi quand le jeu ne répond pas (2 px). La hauteur réelle de Chrome sur un Android de cette largeur n'est pas mesurée.
  > - **À dire aussi** : le pire cas de Deviner et de la raison du défi tient à 0 à 3 px près, dans Chromium seulement. Aucun vrai téléphone ne l'a vérifié.

- **Dans D-118**, écrire : « ne décide aucune exception à D-112 ».
- **Game design** relit la garde sur « Passer » et « une passe ne se défait pas » avant D-118.
- **L'en-tête des deux copies** est daté du 23 décembre ; les rapports répondent à une revue du 24.

## CE QUI EST CORRECT

À ne pas retoucher :
- la garde de 0,6 s plutôt que « Valider » inactif, et sa portée ;
- la marge négative de « Revoir » ;
- la ligne du défi hors de Deviner ;
- les cinq colonnes ;
- le titre de « Ton avis ? » sur deux lignes ;
- l'ordre de coupe de la ligne du haut ;
- `moinsDeTrois` gardé ;
- la phrase de Chrome en 53 signes ;
- le hors-ligne dans une place qui existe déjà ;
- le refus de couper le premier jour de Répondre.

Les huit points déjà envoyés par l'orchestrateur sont justes. La retenue des mots d'`injoignable` aussi.

## Décisions antérieures touchées

Aucune par ce rapport. Il confirme la liste de Cohérence et y ajoute le trou de D-117 point 3 d.

## Limites et doutes

- Je n'ai pas relu `docs/decisions.md` en entier, ni `docs/projet.md`, ni `docs/vision.md`. J'ai lu D-001 à D-005, D-102, D-112, et des extraits ciblés de D-116 et D-117. Une décision hors de ces passages peut m'avoir échappé.
- Je n'ai ouvert ni maquette ni les mots de « Ton défi s'arrête là… ». Je n'ai fait qu'une recherche de trois mots dans `deviner.js`. La perte de la main après la garde est déduite du constat 4 de la revue, pas reproduite.
- À tester avec de vraies personnes : les questions d'UX tiennent. J'ajoute : un joueur renvoyé du défi sur Deviner sans un mot comprend-il ce qui s'est passé ?
- Aucun fichier modifié, aucun dossier `a-ne-pas-ouvrir` ouvert, aucune recherche sous `jeu/textes/`, sous `docs/essai/` ni sur `docs/` en entier.

Fichiers lus :
- .claude/agents/verificateur.md
- docs/etape-6/rapports/lotA-revue-reponses-ux.md
- docs/etape-6/rapports/derniers-defilements-ux.md
- docs/etape-6/rapports/lotA-revue-reponses-ux-coherence.md
- docs/etape-6/rapports/lotA-revue-code.md
- docs/etape-6/rapports/lotA-tour2-construit.md
- docs/decisions.md (extraits)
- docs/etape-6/regles.md (extraits)
- jeu/CONTRAT.md (extraits)
- jeu/public/ecrans/deviner.js (une recherche)
