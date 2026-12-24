<!-- *Recopié par l'orchestrateur.*, recopié mot pour mot par l'orchestrateur (24 décembre 2026). -->

# UX : les trois derniers défilements du lot A

**En bref :** il y a une coupe honnête pour chacun des trois écrans. Aucune ne demande de mot nouveau, sauf la phrase du serveur muet. Si les trois sont retenues, il n'y a aucune exception à présenter au porteur.

Tous les chiffres sont calculés, rien n'est mesuré.
- **Police** : Alegreya Sans 400 (`--fb`). Elle fait 0,85 rem (13,6 px) dans la rangée de l'en-tête et le bandeau du haut, et 0,9 rem (14,4 px) dans la ligne d'avis.
- **Largeur utile en 360 de large** : 328 px.
- **Étalon** : la phrase de Chrome mesurée par le lot A, 53 signes pour 286 px à 0,85 rem. Cela donne environ 5,4 px par signe à 0,85 rem et 5,7 px à 0,9 rem.

## 1. Le serveur muet

- **Clé** : `COMMUN.reseau.injoignable` (`textes/commun.js`).
- **Phrase actuelle**, 70 signes : « Elenchos ne répond pas pour l’instant. Réessaie dans quelques minutes. »
  - Elle fait environ 378 px dans l'en-tête et 400 px dans la ligne d'avis.
  - Elle prend donc deux lignes partout.
- **Phrase proposée**, 48 signes espaces comprises : « Elenchos ne répond pas. Réessaie dans un moment. »
  - Dans l'en-tête (`.reseau-entete`) et le bandeau : environ 259 px sur 328, il reste 69 px.
  - Dans la ligne d'avis (`.avis-ligne`), le cas le plus serré : environ 274 px sur 328, il reste 54 px.
  - Une ligne en 360 tient au plus environ 57 signes dans la ligne d'avis. Je garde 10 % de marge pour l'écart avec un vrai Android : 52 signes au plus.
- **Ce qu'elle dit** :
  - ce qui se passe : « ne répond pas » ;
  - quoi faire : « Réessaie » ;
  - que c'est passager : « dans un moment ».
  - Elle ne dit ni « erreur », ni « serveur », ni « problème ».
- **Origine** : c'est la phrase de mon rapport précédent (point 4). Elle n'a jamais été appliquée et passe encore par le circuit.
- **Gain** : une ligne.
  - Dans l'en-tête : 8 px en 375 × 667 (34 → 26) et 11 px en 360 × 640 (34 → 23).
  - Dans la ligne d'avis : environ 21 px.
  - Chaque écran retrouve ses chiffres en ligne :
    - Deviner, réponse 1 : 3 / 0 ;
    - la raison de Répondre : 23 / 16 ;
    - la raison du défi : 7 / 0 ;
    - la révélation du défi : 31 / 19 ;
    - la réponse reprise : 35 / 11 ;
    - l'attente : 28 / 26.
- **Ce qu'on perd** :
  - « pour l'instant », que « dans un moment » redit déjà ;
  - « quelques minutes » devient « un moment », plus vague.
- **Écartée** : « Elenchos ne répond pas pour l’instant. Réessaie bientôt. » Elle fait 56 signes, soit environ 320 px sur 328 : trop juste.

## 2. Deviner, quand un autre cercle n'a rien à deviner

- **La ligne de trop** : `DEVINER.rienDans`, « Rien à deviner dans {nom} aujourd’hui. », sous la frise (`repereEtVides`). Ses mots ne changent pas.
- **La coupe : elle quitte le flux et s'écrit dans la ligne d'avis.** Cette ligne est déjà réservée au-dessus du bouton et vide la plupart du temps (D-115 point 10). Elle coûte 0 px.
  - La phrase vit comme la phrase de retour du défi, déjà construite et mesurée :
    - elle paraît à l'arrivée sur Deviner ;
    - elle reste quand on passe d'une réponse à l'autre ;
    - elle part au premier geste envoyé, ou quand on quitte Deviner.
  - Un message de geste ou la phrase de retour du défi passent devant elle.
  - Elle tient toujours sur une ligne :
    - un nom trop long se coupe seul avec « … », comme dans la ligne d'hier ; VoiceOver lit le nom entier ;
    - en 360 de large, la coupe commence vers 24 signes de nom ;
    - deux cercles vides donnent une seule phrase, les noms joints par le gabarit existant `REPONDRE.attente.et`.
- **Gain** : environ 26 px, la ligne (19,7 px) et son écart (6 px).
  - Réponse 1 : −23 / −25 devient environ +3 / 0. C'est le pire cas déjà admis.
  - Réponse 3 : −12 / −15 devient environ +13 / +11.
- **Ce qu'on perd** :
  - La ligne ne reste plus visible tout le long : elle part au premier visage posé.
  - Elle passe du petit texte gris au style de la ligne d'avis. La Direction artistique doit le voir.
  - Si la phrase de retour du défi est là en même temps (rare des deux côtés), « Rien à deviner… » ne s'affiche pas.
  - Si l'on va jusqu'à « Valider » sans aucun geste, elle se trouve entre « Une fois validé… » et le bouton. C'est déjà le cas de la phrase de retour.
- **Écartées** :
  - la fondre dans la ligne d'hier : il n'y a plus de place ;
  - la fondre dans la règle : trois lignes en 360, et un état mêlé à une règle ;
  - la retirer tout court : le joueur ne saurait plus où est passé son autre cercle.

## 3. L'attente la plus chargée (1.13)

Je n'ai pas lu l'écran lui-même : `ecrans/repondre.js` et `ecrans/cercles.js` sont hors de mon périmètre. La forme du bandeau « Tu as rejoint Famille. » est donc une hypothèse.

- **La coupe : « Tu as rejoint {nom}. » (`CERCLES.cercle.arrivee`) prend la rangée de l'en-tête.** Il y remplace « Aujourd’hui · {jour} » (`DEVINER.entete`), sur l'attente seulement, le temps de son seul affichage. Même règle pour « Ton cercle {nom} est créé. » (`CERCLES.cercle.cree`). Les mots ne changent pas.
  - C'est le mécanisme déjà construit pour le message du réseau : le titre reste pour VoiceOver, caché à l'œil.
  - Si « Revoir la révélation › » est là, il reste à droite, et le nom se coupe avec « … ».
  - Sans réseau ou avec le serveur muet, le message du réseau garde la rangée. Le bandeau ne s'affiche pas, et le serveur le redonne au prochain affichage, puisqu'il n'est noté vu qu'une fois montré.
- **Gain** : la place du bandeau et son écart.
  - Environ 27 px si c'est une simple ligne à 0,9 rem.
  - Environ 53 px si c'est un `.banner` d'une ligne : filet 6 px, marges 10 + 10 px, ligne 21 px, écart 6 px.
  - Dans les deux cas, −8 / −11 devient au moins environ +19 / +16.
  - Avec un nom de 40 signes et sans « Revoir », la ligne fait 55 signes, environ 297 px sur 328 : elle tient sur une ligne.
- **Ce qu'on perd** : « Aujourd’hui · jeudi », pour cet affichage seulement. La frise et l'onglet allumé disent déjà où l'on est, et le jour de la semaine ne sert à aucun geste.
- **Repli, que je ne recommande pas** : retirer « Voir mon portrait › » (`REPONDRE.attente.voirPortrait`) pour cet affichage seulement, soit environ 46 px. C'est le moment où le nouveau venu lit sa première phrase du jour : le lien vers son portrait y sert le plus.
- **Écartées** :
  - fondre le bandeau dans la phrase « Il faut trois joueurs… Invite un proche… » au-dessus du bouton : trois lignes en 360, le gain peut tomber à 6 px ;
  - retirer la question du soir : le compte à rebours grossit et passe sur deux lignes, on ne gagne rien ;
  - couper la phrase du jour : c'est un texte du serveur, et 100 signes est son plafond.

## Décisions antérieures touchées

- **Cas 1** : `COMMUN.reseau.injoignable` reçoit des mots nouveaux, déjà proposés mais jamais relus. Ils passent par le circuit complet. Aucune décision du porteur n'est touchée.
- **Cas 2** :
  - D-014, maquette 5.8 : la ligne quitte le dessous de la frise ;
  - D-115 point 10 : la ligne réservée gagne un usage ;
  - D-117 point 3 d tient : la phrase de retour passe devant ;
  - D-024 et D-052 tiennent.
- **Cas 3** :
  - D-014, maquettes 1.12 et 1.13 : la place du bandeau change ;
  - la mise en page de l'attente (`aujourdhui-revu-ux-da.md`, partie 1.4) est touchée ;
  - la rangée de l'en-tête (`derniers-defilements-ux.md`, partie 3 a) sert pour la première fois à un message qui ne parle pas du réseau ;
  - E3 tient.
- **Exceptions à présenter au porteur (D-112 point 3)** : aucune si les trois coupes sont retenues. Sinon : Deviner (23 / 25 px) et l'attente 1.13 (8 / 11 px).

## Limites et doutes

- Tout est calculé, sur une seule mesure d'étalon. Un vrai Android peut s'écarter de quelques pixels.
- **Cas 2** : le test du lot A semble avoir utilisé un nom de cercle court, puisque la ligne y tient sur une ligne. Avec un nom de 40 signes, la ligne actuelle prendrait deux lignes, et Deviner défilerait d'environ 49 / 51 px (non mesuré). La coupe règle aussi ce cas ; il reste à le mesurer.
- **Cas 3** : je n'ai pas lu la forme du bandeau. Front-end doit mesurer.
- **À tester avec de vraies personnes** :
  - un nouveau venu voit-il « Tu as rejoint Famille. » en haut, à la place du titre ?
  - lit-on « Rien à deviner dans Amis… » au-dessus du bouton avant de poser un visage ?
  - « dans un moment » fait-il réessayer trop tôt ?
- **Fichiers** : en plus du brief, j'ai lu `docs/etape-6/rapports/aujourdhui-revu-ux-da.md`, partie 1.4, pour connaître la composition de l'attente. Je n'ai modifié aucun fichier ni ouvert aucun dossier interdit.
