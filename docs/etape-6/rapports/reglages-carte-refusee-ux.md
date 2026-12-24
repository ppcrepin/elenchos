<!-- *Recopié par l'orchestrateur.*, recopié mot pour mot par l'orchestrateur (23 décembre 2026). -->

# La ligne des Réglages pour un compte qui a refusé la nouvelle carte

## 1. Réponse au brief

**En bref.** La bascule reste allumée et active, sans changement. La ligne prend la place de la ligne d'accord : elle devient la deuxième ligne de la rangée de la bascule, et elle ne s'affiche que si la bascule est allumée. Je recommande le repli de Juridique, mot pour mot. Pas de lien vers la carte. Les deux phrases tiennent en hauteur, partout.

Je reviens sur mon avis précédent (D-117 point 7 a, « Limites »). Mon objection était le prix du refus. Mais cette ligne n'est pas sous les yeux au moment du choix. Elle décrit un réglage. Sans elle, la bascule ment.

### 1. La place

- **À la place de la ligne d'accord**, en petit, sans geste propre. La rangée devient « Recevoir le message de 18h [ ●] », puis la ligne.
- Les deux lignes ne se montrent jamais ensemble :
  - « Pas de relance. Ton iPhone va te demander ton accord. » ne s'affiche que bascule éteinte ;
  - celle-ci ne s'affiche que bascule allumée.
- Condition d'affichage : l'accord n'est pas à jour **et** la bascule est allumée. On la lit sur l'état que l'écran connaît déjà, pas sur l'écran d'où l'on vient. C'est la règle que D-117 point 4 b applique à « Tout effacer ? » sans cercle.
- En pratique, elle ne se voit que dans les Réglages ouverts depuis le refus, sans onglets. Un compte dans cet état n'atteint pas d'autres Réglages : avec une session et un accord qui n'est plus à jour, `ecran.js` (règle 5) montre la carte avant tout le reste.

```
← Retour
Réglages
Pseudo                                         Marie ›
─────────────────────────────────────────────────────
Connexion : Apple                       Me déconnecter
─────────────────────────────────────────────────────
Famille · Amis                                 Quitter
─────────────────────────────────────────────────────
Recevoir le message de 18h                        [ ●]
Pas de message de 18h tant que tu n’as pas
accepté la nouvelle carte d’accord.
Tes données                                          ›
─────────────────────────────────────────────────────
Signaler un problème                                 ›
─────────────────────────────────────────────────────
Tout effacer
```

**La bascule : allumée et active** (recommandé). La règle qui tient toute la page : la bascule laisse sa place à une phrase quand un toucher ne peut rien changer (refus d'iOS, Chrome). Elle reste quand un toucher change quelque chose, même plus tard. C'est le cas ici : son choix s'appliquera le soir où il acceptera.

Options écartées :
- **Grisée, allumée.** D-115 point 6 dit « caché, jamais grisé ». Et elle mentirait sur le geste : il peut la toucher.
- **Cachée, la ligne à sa place** (comme pour le refus d'iOS). Elle cacherait son propre choix. Et pour un joueur qui avait coupé le message, la bascule disparaîtrait sous son doigt au moment où il la rallume.
- **Éteinte d'office.** Elle se rallumerait seule le soir de l'accord. Or D-117 point 7 a dit : « La bascule des Réglages reste comme il l'a mise ».

### 2. Les mots

**Recommandé : le repli de Juridique, mot pour mot.**
> Pas de message de 18h tant que tu n’as pas accepté la nouvelle carte d’accord.

- 78 signes, deux lignes à 375 comme à 360 de large.
- Il a la forme de l'autre phrase d'état du même endroit (« Pas de message de 18h. Pour changer d’avis : … »). Le joueur n'apprend qu'une forme.
- La raison est déjà dans « Qui, durée, droits », avec les mêmes mots : « il te ramènerait chaque soir devant la carte ».
- La phrase longue est juste, mais elle prend trois lignes et finit par deux pronoms (« il… elle ») qu'il faut relier. Sous une bascule, cette rangée deviendrait la plus lourde de la page.
- J'ai essayé une phrase plus courte qui garde une raison (« … : il ne mènerait qu’à elle. ») : 104 signes, trois lignes à 360. Pas mieux.

### 3. Les hauteurs

Ce sont des calculs, pas des mesures. Base : les Réglages ouverts depuis le refus, dans leur pire cas (trois cercles de 40 signes, pseudo de 24 signes larges). Le lot 7 a mesuré cette page à 652 px avec la mise en page actuelle. Après le premier resserrement du lot A (−32) et la forme unique (−92), elle fait environ 528 px. Le budget est la hauteur visible moins 24 px.

| Taille | Budget | Repli (+17 px) | Phrase longue (+37 px) |
|---|---|---|---|
| iPhone SE, 375 × 667 (647 visibles) | 623 | 545, tient (78 de marge) | 565, tient (58) |
| Chrome, 375 × 667 | 643 | 545, tient (98) | 565, tient (78) |
| Chrome, 360 × 640 (lu comme la fenêtre visible) | 616 | 565 à 585, tient (31 à 51) | 585 à 605, tient (11 à 31) |

- Pourquoi +17 : une rangée de 44 px devient un intitulé (21 px) plus deux lignes de 20 px.
- À 360 de large, j'ajoute une ou deux lignes repliées, surtout dans la rangée des cercles. Les Réglages n'ont jamais été mesurés à cette taille.

### 4. Le geste

- **La bascule garde son sens.** Elle porte le choix qui vaudra dès l'accord.
  - Allumée, un toucher l'éteint (`POST /api/message`, comme aujourd'hui) et la ligne disparaît. C'est vrai : pas de message, ni maintenant ni après l'accord.
  - Éteinte, un toucher la rallume et la ligne revient. Si l'iPhone n'a jamais demandé son accord, la fenêtre d'iOS s'ouvre, comme aujourd'hui.
  - Aucun appel au serveur sur la carte.
- **La ligne n'est pas un lien** : pas de « › », pas de soulignement, petit texte en gris. Elle est dans la rangée, donc un toucher sur elle actionne la bascule, comme pour la ligne d'accord. Le changement se voit tout de suite.
- **Pas de lien vers la carte**, pour trois raisons :
  - un lien ferait de cette ligne un appel à accepter, la pression qu'on tient hors de l'écran du refus ;
  - la carte est déjà à deux touchers (« ← Retour », puis « Retour »), et elle s'ouvre à chaque lancement ;
  - D-117 point 4 c, condition 1 : aucun chemin de ces Réglages ne mène au jeu, et la carte en est la porte.

### 5. Le désaccord

- **Sur la place : aucun.** Je rejoins Juridique.
- **Sur les mots : un.** Juridique préfère la phrase longue, je recommande le repli. Sous une bascule, une ligne doit dire l'état et ce qui le change, en deux lignes. La raison est déjà écrite dans « Qui, durée, droits ». Placée en troisième ligne, elle alourdit la rangée sans rien apprendre de plus.
- La hauteur ne départage pas. Si la phrase longue est retenue, on garde la même clé et rien d'autre ne change, à 20 px près.

### Les clés

- **`REGLAGES.messageCarte`** (nouvelle) : « Pas de message de 18h tant que tu n’as pas accepté la nouvelle carte d’accord. »
  - Deuxième ligne de la rangée de la bascule, seulement si l'accord n'est pas à jour et la bascule allumée.
  - Elle sert aussi dans Chrome.
- **Aucune clé `WEB.reglages.*`** : la phrase ne nomme aucun appareil.
- Ne changent pas : `REGLAGES.recevoirMessage`, `REGLAGES.messageAccord`, `REGLAGES.messageRefuse`, `WEB.reglages.messageImpossible`, `WEB.reglages.messageRefuse`.

## 2. Décisions antérieures touchées

- **D-117 point 7 a.**
  - Mon avis des « Limites » (aucune ligne nulle part) change : une ligne dans les Réglages.
  - Ce qui tient : rien sur l'écran du refus, ni sur la carte, ni près de « Non merci » ; aucun septième message ; « la bascule reste comme il l'a mise », lu au pied de la lettre (allumée et active).
- **`reglages-qui-tiennent-ux.md`, point 2** (D-117 point 2 d) : la place de la deuxième ligne de la rangée reçoit une seconde phrase. Les deux ne s'affichent jamais ensemble.
- **D-014, écran 5.7** : une ligne d'état de plus, dans cet état seulement.
- **Tiennent** :
  - D-115 point 6 (rien n'est grisé) ;
  - D-117 point 4 c (les trois conditions) ;
  - D-112 (par le calcul) ;
  - la liste fermée des six messages de 18h (cette ligne n'est pas un message) ;
  - D-011 (aucun mot genré).

## 3. Limites et doutes

- **Rien n'est mesuré.** Le 360 × 640 est le plus incertain. À mesurer avec la forme unique.
- **La ligne suppose que la marque est posée.** L'écran ne voit que « accord pas à jour ». Si l'envoi de la marque à l'affichage de la carte a échoué, le message part quand même et la ligne est fausse ce soir-là. À signaler à Back-end et Front-end.
- **Les Réglages à onglets** ne sont pas atteignables dans cet état. Si cela change un jour, trois cercles plus la ligne font 565 pour 559 : 6 px dans la marge.
- **Refus d'iOS ou de Chrome, compte bloqué** : leurs phrases restent. Elles sont vraies (« Pas de message de 18h »), mais leur chemin pour changer d'avis ne suffit pas tant que la carte attend. Quand le joueur revient, il voit la bascule et cette ligne. Accepté.
- **À essayer avec de vraies personnes**, juste après un refus, cinq personnes, les deux phrases en alternance :
  - « Le message de 18h arrivera-t-il ce soir ? »
  - « Cette phrase te pousse-t-elle à accepter ? »
  - « La nouvelle carte d’accord », c'est bien l'écran que tu viens de refuser ?
  - Quelqu'un touche-t-il la ligne en croyant ouvrir la carte ?
- **Mesure** : aucun indicateur utile. Ces comptes seront quelques-uns au plus, c'est l'essai avec ces personnes qui tranchera.

Je n'ai modifié aucun fichier. Fichiers lus :
- .claude/agents/ux.md
- CLAUDE.md
- docs/etape-6/rapports/lot7-tour3-mots-juridique.md
- docs/etape-6/rapports/reglages-qui-tiennent-ux.md
- docs/etape-6/rapports/reglages-qui-tiennent-juridique.md
- docs/etape-6/rapports/lot7-ecrans-construit.md
- docs/decisions.md (D-102, D-112, D-117 : points 2, 4 et 7, « À aligner »)
- jeu/public/ecrans/reglages.js, jeu/public/ecran.js, jeu/public/style.css (extraits)
- jeu/public/textes/reglages.js, jeu/public/textes/entree.js (recherches ciblées)
- jeu/src/serveur/accord.ts (recherche ciblée sur le titre de la carte)

Je n'ai pas relu `docs/projet.md` ni `docs/vision.md` en entier pour ce brief, qui ne porte que sur une ligne.
