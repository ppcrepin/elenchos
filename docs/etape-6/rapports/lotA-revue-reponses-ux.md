<!-- *Recopié par l'orchestrateur.*, recopié mot pour mot par l'orchestrateur (23 décembre 2026). -->

# La revue du lot A : les réponses d'UX

Les pixels sont calculés à partir des mesures de la revue et du CSS (375 × 667 sauf mention). Rien n'est mesuré.

## 1. Le double toucher sur « Réponse suivante » (constat 1)

**Je recommande la garde de 0,6 s, avec une portée plus large, et grisée pendant qu'elle dure.**

Pourquoi c'est grave : une manche validée vide compte toutes ses réponses comme passées. Le joueur perd ses devinettes du jour et Le Sans-Faute de la semaine (regles.md, l. 221).

**Pourquoi pas « Valider inactif tant que rien n'est posé ni passé » :**
- Elle ne protège que la manche vierge. Cas courant : le joueur pose un visage sur la réponse 1, puis touche deux fois « Réponse suivante » sur la 2. La manche est validée avec la 3 vide.
- Elle change la lettre de la règle 9 (« Valider enregistre la manche telle qu'elle est ») : une manche intacte ne pourrait plus être validée.
- Un bouton grisé sans raison fait chercher ce qui manque. Il faudrait une phrase de plus, donc de la place.

**Quand la garde se déclenche.** Chaque fois que « Valider » apparaît sous le doigt :
- à l'arrivée sur la dernière réponse, qu'on y vienne par « Réponse suivante », par la rangée ou par « Passer » ;
- à l'ouverture d'une manche d'une seule réponse, juste après le « Valider » de la manche d'avant. Même mot, même place : lu dans le code (deviner.js, l. 367-378), pas reproduit ;
- quand l'écran se rouvre sur la dernière réponse (constat 8).

La garde démarre à l'arrivée, pas à chaque redessin : poser un visage ne la relance pas. Elle reprend la valeur de la carte d'accord (`GARDE_CARTE_MS`, 600 ms) : une seule constante, un seul comportement, un seul test.

**Un signe visible : oui, le grisé ordinaire des boutons inactifs, et rien d'autre.** Ni texte, ni compte à rebours, ni rond qui tourne.
- « Réponse suivante » et « Valider » ont la même forme noire, au même endroit. Seul le mot change. Le grisé montre que le bouton a changé.
- Une garde invisible avalerait le toucher sans rien montrer, et apprendrait à toucher deux fois.
- 0,6 s, c'est moins que le temps de lire « Une fois validé, tu ne peux plus changer. ». Personne n'attend.

**Hors brief, même cause (lu dans le code, pas reproduit).** « Passer » est au même endroit d'une réponse à l'autre, et il mène à la suivante. La garde `occupe` ne tient que pendant l'envoi. Si le serveur répond entre deux touchers rapides, le second passe aussi la réponse suivante, et une passe ne se défait pas. Il faut la même garde sur « Passer » quand on arrive par « Passer », et un test du double toucher.

**Indicateur :** la part des manches validées sans aucun visage posé, avant et après la garde.

## 2. Deviner défile sur l'iPhone SE (constat 2)

**Cinq changements, sans aucun mot nouveau. Un cas reste sans solution et ira au porteur.**

**a. « Revoir la révélation › »** : la marge négative proposée par la revue, calculée sur la hauteur du titre. C'est −9 px avec un titre de 26 px, et −10,5 px sous 660 px de haut, où le titre fait 23 px. La cible reste de 44 px. Gain : 18 px (21 en 360 × 640), sur Deviner, Répondre et l'attente.

**b. La ligne du défi : seulement sur Répondre et l'attente** (et l'écran provisoire).
- Pas sur la rangée de l'en-tête. À côté de « Revoir », il reste moins de 40 px ; la ligne en demande 150 à 280. Sans « Revoir », elle y reviendrait : sa place changerait d'un jour à l'autre.
- Nulle part ailleurs sur Deviner : tout emplacement coûte au moins 26 px, et le pire cas n'en a que 3 de libres.
- Pourquoi c'est juste : Deviner dure moins d'une minute, et le défi, c'est trois textes dans un autre cercle. Le commencer en pleine manche coupe la manche. Répondre vient juste après, et l'invitation vaut 7 jours : rien n'est perdu.
- Gain : 50 px. La clé `COMPTE.ligneDefi` ne change pas. `avecLaLigneDuDefi` (compte.js, l. 759) retire `deviner` de sa liste.
- La ligne « Ton défi s'arrête là… » (`COMPTE.ligneDefi.arrete`) suit le même chemin. Elle se montre la première fois que Répondre ou l'attente s'affiche.

**c. « Tu as rejoint {nom}. » ne s'affiche plus sur Deviner : il attend Répondre.**
- Avec b, ce cas devient rare : un défi lancé depuis Répondre ou l'attente se termine sur ces écrans. Reste le lien d'invitation ouvert avant d'avoir fait Deviner.
- Coût : la confirmation arrive une minute plus tard. Gain : 37 px.
- « Ton cercle {nom} est créé. » passe par la même fonction (`bandeauArrivee`). Aujourd'hui, il s'efface au rechargement suivant (`avancerBandeauCree`). Il doit attendre d'avoir été affiché, sinon on ne le verrait jamais (lu dans le code).

**d. Les visages, et les 9 pseudos de 24 signes : la coupe.**
- Les visages se rangent en cinq colonnes égales, d'environ 57 px sur l'iPhone SE.
- Le nom sous le rond tient sur deux lignes au plus jusqu'à cinq visages, sur une ligne au-delà, avec « … » s'il dépasse. Un mot n'est jamais coupé d'une ligne à l'autre (il faut retirer `overflow-wrap: anywhere`).
- Les initiales du rond restent entières, et VoiceOver lit le pseudo entier (`aria-label`, déjà en place).
- Si deux noms coupés se lisent pareil, on les coupe au milieu pour garder la fin (« Marie-C…ine », « Marie-C…elle »). Un pseudo est unique dans un cercle, mais pas son début.
- Le calcul : aujourd'hui, 4 visages par rangée et des noms sur 3 lignes donnent 3 rangées d'environ 77 px. Avec la coupe, on a 2 rangées d'environ 50 px, comme le pire cas.
- Deux colonnes, écarté : 9 visages avec le nom à côté font 5 rangées de 44 px, environ 120 px de plus qu'aujourd'hui.
- Une page, écarté : on choisit un visage en les comparant tous, et un visage déjà posé ailleurs est grisé. Tous doivent être visibles ensemble.

**e. Hors ligne.** Sur les écrans qui ont une ligne d'avis (Deviner, la raison de Répondre et celle du défi), le message du réseau s'écrit dans cette ligne, au-dessus du bouton. Il ne pousse plus l'écran depuis le haut. C'est « Pas de connexion. Elenchos réessaie tout seul. » (`COMMUN.reseau.bandeau`).
- Si un geste échoue, « Pas encore envoyé… » le remplace dans la même ligne.
- Gain : 37 px.
- Coût : sur ces écrans, le message n'est pas au même endroit qu'ailleurs.
- C'est la mise en page que D-116 (point 1 b) laissait « à trancher à part ». Elle revient au Front-end et à la Direction artistique.

**Ce que ça donne.** Dépassement mesuré par la revue, puis estimation après les cinq changements :

| État (375 × 667) | Revue | Après |
|---|---|---|
| Pire cas + « Revoir » | 15 | 3 libres |
| Pire cas + défi | 47 | 3 libres |
| Pire cas + « Revoir » + défi | 65 | 3 libres |
| Pire cas + arrivée | 34 | 3 libres |
| Pire cas, hors ligne | 34 | 3 libres |
| Manche ordinaire + « Revoir » + défi (raisons de 50 / 110 signes) | 7 / 18 | 61 / 50 libres |
| 9 visages + « Revoir », raisons de 50 signes | 5 | 13 libres |
| 7 visages + « Revoir », raison de 110 signes | 15 | 3 libres |
| 6 prénoms composés | 25 | environ 3 libres |
| 9 pseudos de 24 signes | 134 | environ 3 libres (tient aussi en 360 × 780) |
| **Pire cas + un autre cercle sans rien à deviner** | 23 | **23, sans solution** |

**Le cas sans solution, franchement.** Il faut trois conditions le même jour : un cercle de sept personnes ou plus, des raisons longues, et un autre cercle sans rien à deviner. La ligne « Rien à deviner dans {nom} aujourd'hui. » explique pourquoi ce cercle manque ; elle doit rester. Pour gagner encore de la place, il faudrait retirer des éléments déjà décidés : la frise, la question, ou la règle de D-024 sur une ligne. Je ne le recommande pas. Ce cas ira au porteur comme exception (D-112, point 3), sauf si la mesure trouve plus de place. Selon la réponse qui limite la hauteur (la première ou la cachée), il reste entre 9 et 23 px.

Le pire cas lui-même n'a que 3 px de marge, sous les 24 px du garde-fou. C'était déjà le cas avant ce lot. En 360 × 640, sous le minimum de D-112, des états avec 6 visages ou plus défileront encore : il faut les remesurer et les dire au porteur avec l'exception.

## 3. Répondre, premier écran, et la raison (constat 6)

- **Premier écran : on ne coupe rien.** Avec le gain de « Revoir » (2 a), les deux cumuls tiennent en 375 × 667 : 8 px de dépassement deviennent 10 px libres, et le « plus chargé » gagne 18 px de plus.
- **En 360 × 640** (sous le minimum de D-112), le cumul de 1.12 dépasse encore de 9 px. Je ne coupe rien non plus. Ce jour-là, c'est le premier jour d'un nouveau venu, et chaque ligne sert : l'arrivée confirme, 1.12 donne la raison de répondre, le défi et « Revoir » sont des gestes.
- **La raison, hors ligne, dépasse aussi en 375 × 667** (13 px), donc dans la plage de D-112. « Aucune de ces raisons » passe sous le pli : c'est une réponse cachée, on ne peut pas la laisser. Le point 2 e règle ce cas : 24 px libres en 375 × 667, 17 en 360 × 640. Sans 2 e, c'est une exception.
- **La raison avec une ligne d'erreur** (5 px en 360 × 640). Si c'est `COMMUN.reseau.injoignable` (70 signes, deux lignes), je propose « Elenchos ne répond pas. Réessaie plus tard. » (43 signes, une ligne). Mots nouveaux, à faire relire. Gain d'environ 21 px, aussi sur le défi, Compte, Réglages et Le Cercle.

## 4. Les trois textes coupés par « … » (constat 9)

- **Le titre sur « Ton avis ? »** (`.titre-rappel`) : à changer. Je propose deux lignes au plus, puis « … ». Un titre de 60 signes s'affiche alors en entier, à environ 56 signes par ligne.
  - Pourquoi : c'est l'écran où l'on donne son avis, et la coupe peut retirer la fin du sujet (« …, sauf dans les forêts publiques »).
  - Coût : 20 px les jours de titre long. L'écran a environ 80 à 100 px libres.
  - Ces jours-là, les positions descendent de 20 px. C'est acceptable : choisir une position n'engage pas, « Suivant » confirme.
  - Même règle sur l'écran d'avis du défi, à mesurer.
- **« Famille · 1 sur 2 · Hier : … · Relire »** : acceptable (D-116, point 2 e), à une condition sur l'ordre de coupe. Le titre se coupe en premier ; « 1 sur 2 » ne se coupe jamais ; le nom du cercle seulement s'il ne tient pas seul. Aujourd'hui la ligne est un seul bloc : avec un nom de 40 signes, environ 43 signes seulement tiennent avant « Relire », et « 1 sur 2 » est coupé. Il faut des morceaux séparés.
- **« Ta devinette : « … » »** : acceptable (D-116, point 2 d). Environ 25 signes de la raison sont visibles. Le joueur l'a choisie quelques secondes plus tôt, et « Changer » montre les quatre raisons en entier, la sienne marquée. Une demande à Contenu : les quatre raisons d'un texte ne commencent pas par les mêmes mots.
- Dans les trois cas, la coupe vient du CSS : le texte entier reste dans la page, et VoiceOver le lit en entier. Il faut le garder ainsi.

## 5. `moinsDeTrois`

**C'est juste. On garde les mêmes mots.**
- La phrase est vraie pour tout joueur. Par la règle 15, tout invité devine d'abord les trois premières réponses de la personne qui l'invite, qu'elle ait déjà invité ou non.
- L'écran ne peut pas distinguer les deux cas : le champ compte les membres, il ne connaît pas l'historique. Pour l'invité resté seul avec le créateur, et qui n'a jamais invité, la raison est nouvelle.
- C'est aussi le bon moment : inviter est le seul geste qui fait revenir Deviner. Rappeler ce qu'apporte une invitation n'a rien de moralisateur.
- Coût : celui qui a déjà invité relit une phrase qu'il connaît.
- **Indicateur :** la part des cercles retombés à deux qui retrouvent un troisième membre en 7 jours.

## Décisions antérieures touchées

- **Constat 1** : aucune n'est modifiée. La garde de la carte d'accord s'étend à « Valider » et à « Passer ». D-116 (point 1 b), D-052 et la règle 9 tiennent. La voie écartée aurait changé la lettre de la règle 9.
- **Constat 2** :
  - **Modifie D-117, point 3 a** (« Elle y est sur Deviner, Répondre et l'attente »), et pour Deviner la dernière phrase de D-116, point 2 g, sur la place de la ligne du défi.
  - **D-117, point 3 b** devient « la première fois que Répondre ou l'attente s'affiche ».
  - Les bandeaux d'arrivée et de création : je ne connais aucune décision qui les place sur Deviner. Cohérence doit vérifier.
  - Les visages : touche D-014 (2.1, 5.8).
  - Hors ligne : touche N18 (le bandeau en haut) sur les écrans qui ont une ligne d'avis. D-115, point 10 tient : la ligne garde sa place.
  - Une exception à présenter au porteur (D-112, point 3).
- **Constat 6** : aucune. Les mots nouveaux d'`injoignable` passent par le circuit.
- **Constat 9** : D-116, points 2 d et 2 e tiennent, avec un ordre de coupe en plus pour 2 e. Le titre sur deux lignes revient sur un choix de la seconde maquette (« le titre en rappel sur une ligne », aujourdhui-revu-ux-da-2.md, 1.5). D-114 (point 7) laissait ces choix ouverts : Cohérence doit vérifier s'il a été décidé depuis. Une contrainte nouvelle pour Contenu : les raisons d'un même texte ne commencent pas pareil.
- **`moinsDeTrois`** : D-116, point 2 g tient.

## Limites et doutes

- **Rien n'est mesuré.** Les largeurs et le nombre de signes par ligne sont estimés. On ne sait pas laquelle des réponses limite la hauteur dans le pire cas (la première ou la cachée).
- **La garde** n'a été vue que dans Chromium. Il faut l'essayer sur un vrai iPhone. Le double toucher sur « Passer » et la manche d'une seule réponse sont lus dans le code, pas reproduits.
- **À tester avec de vraies personnes :**
  - Le grisé de 0,6 s passe-t-il pour une panne ?
  - Un nom coupé à environ 9 signes, avec ses initiales, se reconnaît-il dans un vrai cercle ?
  - Hors ligne, voit-on le message au-dessus du bouton ?
  - Les défis sont-ils toujours lancés quand la ligne n'est plus sur Deviner ? (Indicateur : la part des défis lancés, avant et après.)
- **Hors ligne, point 2 e** : quand « Pas encore envoyé… » remplace le message du réseau, plus rien ne dit « pas de connexion » sur ces écrans.
- **Ce que j'ai lu** : mon fichier de rôle, D-112 à D-117 dans `docs/decisions.md`, la revue, mon rapport précédent, `docs/etape-6/regles.md` (lignes sur « Valider » et « Passer »). Dans la copie du lot A : `jeu/public/ecrans/` (deviner.js, repondre.js, aujourdhui.js, compte.js, entree.js, cercles.js), `style.css`, `composants.js`, et des fichiers de `jeu/public/textes/` (pas `jeu/textes/`), plus le pire cas de `jeu/tests/navigateur/deviner.test.ts`. Aucun dossier `a-ne-pas-ouvrir`, aucune recherche sur `docs/` en entier, aucun fichier modifié.

Fichiers cités :
- `docs/etape-6/rapports/lotA-revue-code.md`
- `(copie du lot A) jeu/public/ecrans/deviner.js`
- `(copie du lot A) jeu/public/ecrans/compte.js`
- `(copie du lot A) jeu/public/style.css`
- `(copie du lot A) jeu/public/textes/commun.js`
