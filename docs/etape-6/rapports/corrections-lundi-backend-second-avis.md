<!-- Avis de Back-end, recopié mot pour mot par l'orchestrateur (24 décembre 2026). -->

# Les corrections du lundi et la phrase du dimanche : le second avis de Back-end

**En bref**
- **Je recommande la voie (c).** Elle est faisable et coûte peu : une table, un lot court, rien à accepter pour Juridique.
  - C'est la seule voie juste des deux côtés : la phrase du dimanche relue ne change pas, et la révélation du lundi lit la bonne étiquette.
  - Elle rend inutiles la fenêtre « pas avant le lundi 19h » et l'exception.
  - Un piège : il faut dater la correction par le jour de jeu, pas par le jour civil.
- **Les faits demandés sont confirmés, sauf un.** Aucune révélation n'est préparée d'avance : elle se calcule à sa première lecture, après 18h.
- **Le contrôle proposé par Contenu se place dans l'import, en une dizaine de lignes.** Avec (c), il n'est plus nécessaire, mais il reste une sécurité utile.
- **Deux défauts trouvés en chemin :**
  - le numéro 0016, promis à la migration du lot 3, est déjà pris par le lot 7 ;
  - un retrait fait un lundi à 20h peut donner un Pas de Côté dans un cercle et pas dans un autre (piège 1).

Fichiers cités (copie du lot 3, sauf mention) :
- `(copie du lot 3) jeu/src/serveur/textes.ts`
- `(copie du lot 3) jeu/src/serveur/badges.ts`
- `(copie du lot 3) jeu/src/serveur/routes/revelation.ts`
- `(copie du lot 3) jeu/src/serveur/routes/moi.ts`
- `(copie du lot 3) jeu/src/serveur/routes/entree.ts`
- `(copie du lot 3) jeu/src/serveur/attente.ts`
- `(copie du lot 3) jeu/src/serveur/controles-textes.ts`
- `(copie du lot 3) jeu/src/regles/portrait.ts`
- `(copie du lot 3) jeu/src/regles/heure.ts`
- `(copie du lot 3) jeu/src/base/carte.ts`
- `(copie du lot 3) jeu/src/base/roles.ts`
- `(copie du lot 3) jeu/src/base/migrations/0001-tables.sql`
- `(copie du lot 3) jeu/src/base/migrations/0002-cloisonnement.sql`
- Copie du lot 7 : `(copie du lot 7 serveur) jeu/src/base/migrations/` (0014 à 0017)
- Sur `main` : `jeu/src/base/migrations/0013-coupure.sql`

## 1. La voie (c) : dater l'étiquette

**C'est faisable, sans aucune donnée de joueur.** Quand l'import écrase un texte déjà ouvert, il a encore l'ancienne version en main (textes.ts, `avant`, l. 268 et 321 ; écriture l. 326–332). Il suffit de la garder.

**Le numéro de la migration.**
- Ce sera le premier numéro libre à l'intégration.
- Aujourd'hui, `main` s'arrête à 0013 (`0013-coupure.sql`). La copie du lot 7 porte déjà 0014 à 0017, dont `0016-score-du-defi.sql`.
- Or D-116 point 4 e promet 0016 à la lecture d'avant du lot 3 : les deux numéros se heurtent.
- Je propose 0018 pour la lecture d'avant et 0019 pour cette table. À confirmer à l'intégration.

**Le contenu de la migration.** Une table, nommée par exemple `texte_version` : chaque ligne est une version d'un texte ouvert qu'une correction a remplacée.
- `texte_id` : le texte, avec effacement de la ligne quand le texte est effacé.
- `remplacee_le` : le jour de jeu de l'import qui a remplacé cette version.
- `tension`, `sens`, `contenu`, `empreinte`, `erratum` : la ligne de `texte` telle qu'elle était avant la correction.
- La clé est (`texte_id`, `remplacee_le`). Si deux corrections tombent le même jour de jeu, on garde la première version remplacée.
- Le cloisonnement est celui de `texte` (0002, l. 329–339 et 358–359) : lecture par le jeu, le ménage et le propriétaire ; écriture par le propriétaire seul, à l'import.
- À compléter autour :
  - `carte.ts` : une entrée de catégorie « public », et le nom de la table dans `TABLES_SANS_JOUEUR` (l. 273) ;
  - `roles.ts` : le droit de lecture, comme pour `texte` (l. 36 et 118).
- On garde la ligne entière, et pas seulement l'étiquette : le coût est le même, et on garde aussi ce que le joueur a lu (point 4).

**La lecture.**
- Un seul endroit choisit déjà le texte « tel qu'il était » : `texteAu` (badges.ts, l. 113–116), aujourd'hui pour le retrait.
- Il choisirait aussi la version : celle qui a été remplacée le plus tôt après le jour demandé ; s'il n'y en a pas, la version d'aujourd'hui.
- Les trois fonctions qui lisent les textes (textes.ts, l. 396–414) iraient aussi chercher les versions. La table n'aura que quelques lignes.

**Quels calculs lisent quelle étiquette.**

| Calcul | Étiquette lue | Où |
|---|---|---|
| La phrase du dimanche D, résumé de la semaine compris | celle du dimanche D | badges.ts l. 244 et 260 |
| Le Pas de Côté d'une révélation : à sa première lecture, quand le planificateur le fige, et quand il rattrape les trois jours d'avant | celle du jour de la révélation | badges.ts l. 199–212 ; revelation.ts l. 1114–1141 |
| Moi et l'export | celle d'aujourd'hui | portrait-du-joueur.ts l. 37 ; emporter.ts l. 260 |
| Deviner, et la phrase du jour juste après une réponse | celle d'aujourd'hui, qui est celle du jour | deviner.ts l. 200 et 222 ; repondre.ts l. 105 |
| L'Historique, pas encore construit | à décider par UX et Contenu : la version lue ou la version corrigée | — |

**Le coût.**
- Une migration et cinq fichiers : textes.ts, badges.ts, carte.ts, roles.ts, et le type `TexteGarde`.
- Environ huit tests.
- À vue d'œil, un tour de construction et un tour de revue.
- Pour l'hébergement : rien.

**Ce que (c) apporte de plus.**
- La phrase du dimanche ne voit aucune correction faite après ce dimanche.
  - La fenêtre « pas avant le lundi 19h » et l'exception deviennent inutiles.
  - La règle 20 garde ses heures : hors de 15h–19h, jamais le dimanche.
- La limite écrite en tête de badges.ts (l. 19–24, constat 7 du second tour de revue) se ferme : le rattrapage du planificateur ne peut plus écrire un Pas de Côté qui n'a jamais été annoncé.
- La garde du retard reste nécessaire : (c) ne la remplace pas.

**Les pièges.**
1. **Dater par le jour de jeu, pas par le jour civil.**
   - Aujourd'hui, l'import date le retrait du jour civil (textes.ts, l. 319 et 325).
   - Une correction faite un lundi à 20h, ce qui est permis, est donc datée « lundi ». Or la révélation du lundi a commencé à 18h.
   - Un cercle lu à 18h05 a déjà figé son Pas de Côté. Un cercle ouvert pour la première fois à 21h, ou figé par le planificateur le mardi à 4h, le calcule avec la correction.
   - Le même joueur peut alors avoir le Pas de Côté dans un cercle et pas dans l'autre. C'est déjà vrai aujourd'hui pour le retrait.
   - Si on date par le jour de jeu (`jourDeJeu`, déjà importé, l. 55), une correction de 20h compte à partir du mardi. À corriger pour le retrait comme pour l'étiquette.
2. **Plusieurs corrections d'un même texte.** Il faut une ligne par version, jamais une seule colonne « avant ».
3. **Tout calcul daté doit passer par `texteAu`.** C'est le cas de tous les calculs datés d'aujourd'hui. Un futur calcul daté qui lirait le texte courant casserait « tel qu'il était » sans que rien ne le signale. À écrire en tête de textes.ts et de badges.ts.
4. **Moi et la phrase peuvent différer quelques heures.** Moi prend la correction tout de suite ; la phrase relue garde l'étiquette du dimanche jusqu'au lundi 18h. La phrase ne se contredit jamais, mais elle peut différer du point affiché dans Moi. C'est déjà le cas après un retrait fait le lundi matin.
5. **Un retour à un code d'avant (c).** Ce code n'écrit pas de version : une correction importée par lui perd sa date. C'est rare, puisqu'une correction part avec une version du code.

## 2. Les faits à confirmer

**Une réponse de plus ne fait jamais perdre sa netteté à une tension : confirmé.**
- « Net » veut dire W ≥ 8 (portrait.ts, l. 69–73).
- Une réponse ajoute un poids w de 0, 1/2 ou 1 (l. 50–60), jamais négatif (l. 64–67).
- Seuls un retrait et une correction d'étiquette peuvent faire baisser W. Par exemple, une étiquette corrigée peut changer un arbitrage (w = 1) en tiraillé (w = 0).

**Le lundi à 18h, c'est bien le texte du dimanche qui se révèle : confirmé.**
- Le texte du jour d se révèle à 18h le jour d + 1 (textes.ts, l. 125).
- La révélation du lundi porte sur le texte de la veille (revelation.ts, l. 122–124 et 1123).

**« La révélation préparée d'avance » n'existe pas.**
- Le code le dit : « Rien n'est préparé d'avance » (attente.ts, l. 22).
- Avant 18h, le serveur ne prépare que ce qui attend le joueur, pour le message et le compte à rebours :
  - des faits notés au moment des gestes, qui ne lisent aucune étiquette ;
  - les titres du dimanche, qui n'en lisent pas non plus (revelation.ts, l. 998–1013).
- Le Pas de Côté, lui, lit bien l'étiquette (badges.ts, l. 199, 205 et 210), au moment où il se calcule.

**L'heure à laquelle se calcule la révélation du lundi.**
- Elle se calcule à sa première lecture dans chaque cercle, dès 18h, et se fige à ce moment-là.
- Les cercles que personne n'a ouverts sont figés par le planificateur le mardi, avant le ménage, dès 4h (revelation.ts, l. 1097–1119).
- Une correction faite le lundi avant 15h est donc vue par la révélation du lundi. La lecture de Contenu tient, et son cas du texte du dimanche existe bien.

**L'interdiction du dimanche dans `retraitPermis` vise bien le dimanche : confirmé.**
- `jourSemaine` compte 0 pour le lundi et 6 pour le dimanche (heure.ts, l. 36–39).
- Il s'applique au jour civil de Paris (l. 143–144).
- Le test proposé par Game design (une correction refusée le dimanche) reste à écrire.

## 3. Le contrôle à l'import : une correction `repondu` garde l'étiquette

- **Où.** Dans l'import (textes.ts), dans la boucle du contrôle C30 sur les textes ouverts (l. 267–282), juste après la comparaison hors erratum (l. 280). Seul l'import connaît la version en base : le contrôle sans base ne peut pas le faire.
- **Comment.**
  - Si la nouvelle correction est de sorte `repondu`, on compare l'ancienne et la nouvelle version sur trois champs : la tension, le sens, et le pôle de chaque raison, repérée par son identifiant (r1 à r4, stables grâce à C3 et C32).
  - S'il y a une différence, l'import refuse avec C30 et un motif nouveau, à ajouter dans la liste fermée (controles-textes.ts, l. 99–101).
- **Ces trois champs suffisent.** C'est tout ce que le moteur lit pour calculer un portrait (portrait.ts, l. 50–60 et 100). Le côté d'une raison (`pour` ou `contre`) n'y entre pas.
- **Ce que fait un refus.**
  - Tout le lot est refusé, car l'import se fait en un seul bloc (textes.ts, l. 9–12).
  - Le serveur garde le lot d'avant.
  - Le journal ne dit que « C30 » (P-07).
  - Contenu l'a déjà relevé pour l'option A.
- **Le coût.** Une dizaine de lignes et deux tests : un refus, et une acceptation quand seule une ligne de texte change.
- **Avec (c),** ce contrôle n'est plus nécessaire à la phrase : une correction `repondu` datée du lundi ne touche plus le dimanche. Je le garderais quand même : il coûte peu, et il dit vrai sur le fond, puisqu'on a répondu à ce texte-là.

## 4. Les deux questions de Contenu hors du brief

**Un texte sorti des portraits avant sa révélation donne-t-il encore un Pas de Côté ? Non.**
- Si le retrait est daté du jour de la révélation ou d'avant, le calcul ne rend rien (badges.ts, l. 199–200).
- Un Pas de Côté déjà figé reste (l. 176–177).
- Le piège 1 s'applique ici aussi : un retrait fait le lundi à 20h, daté « lundi », retire le Pas de Côté aux seuls cercles pas encore ouverts.

**Une correction `repondu` remplace le contenu en base : est-ce un défaut du code d'aujourd'hui ? Il ne se voit pas encore, mais la donnée se perd.**
- L'Historique n'est pas encore servi : `GET /api/moi/historique` répond « introuvable », dans la copie du lot 3 comme sur `main` (moi.ts, l. 5–8).
- Mais l'import écrase le contenu (textes.ts, l. 171–174 et 326–332), et l'ancienne version n'est gardée nulle part en base. Une fois construit, l'Historique ne pourrait donc pas montrer ce que le joueur a lu.
- La table de (c) garde cette version, sans coût de plus.
- Ce que l'Historique doit montrer reste à décider par UX et Contenu avant sa construction : la version lue avec la mention, ou la version corrigée.
- La fiche du texte, elle, montre la version corrigée avec la ligne d'erratum, comme le veut la règle 20.

## 5. Un second cercle rejoint le dimanche soir, dans la version publique

**Aujourd'hui, ce cas est impossible.**
- Le lot a exactement trois textes d'entrée (contrôle C4).
- Tous les cercles servent le même trio (D-065 point 2 ; `trioDEntree`, entree.ts l. 189 et 193).
- Un joueur ne répond qu'une fois à un texte (0001, l. 215).

**Dans la version publique, ces réponses compteraient, et la garde du retard ne les verrait pas.**
- Une réponse d'entrée n'a pas de jour : elle entre dans tout portrait daté, même si elle est donnée le lundi (badges.ts, l. 121 et 127).
- Elle ne peut pas être marquée en retard (0001, l. 217) : la garde du retard ne la voit donc pas.
- Elle peut faire changer une tension de côté, jamais lui faire perdre sa netteté (point 2). C'est la lecture de Game design.
- Elle touche aussi un Pas de Côté recalculé plus tard, car l'entrée compte comme venue avant tout le reste (badges.ts, l. 8–13).

**Ce qu'il faudrait : savoir quel jour de jeu une réponse d'entrée a été donnée.** Aucune donnée ne le dit aujourd'hui de façon sûre. Deux pistes :
- garder un jour de jeu, sans heure, sur la réponse d'entrée. C'est une donnée nouvelle, une trace d'habitude plus faible qu'une heure (D-066 point 4), à peser par Juridique ;
- ou poser une règle : les réponses d'un second trio ne comptent dans le portrait qu'à partir du jour de jeu suivant. Elle demande la même date.

C'est à trancher avant de lever la suspension de D-065 point 2. Rien à faire pour l'essai.

## 6. Ma recommandation : (c)

- **(c) (Recommandé).**
  - C'est la seule voie juste des deux côtés : la phrase du dimanche relue ne change pas, et la révélation du lundi lit la bonne étiquette.
  - Elle supprime la fenêtre « pas avant le lundi 19h » et l'exception.
  - Elle ferme la limite du rattrapage et garde la version lue pour l'Historique.
  - Coût : une migration et un lot court ; rien pour Juridique.
  - Deux conditions : dater par le jour de jeu, pour le retrait aussi (piège 1) ; garder la garde du retard.
- **(b), seulement si la migration est refusée, et avec une clause de plus.**
  - Sans cette clause, l'exception ramène la contradiction que la garde veut éviter : la phrase relue change de côté, même si c'est « vers le juste ».
  - La clause, sans donnée nouvelle : la relecture se tait si trois conditions sont réunies : le joueur a répondu au texte du dimanche, ce texte porte la tension annoncée, et il porte une correction d'étiquette.
  - Elle se tait parfois pour rien (après une correction faite le samedi soir), mais jamais à tort.
  - La limite du rattrapage reste ouverte.
- **(a) : écartée.** À 10h, l'équipe saurait que la révélation de 18h sera fausse, et cela devant tout le cercle.
- **Dans les trois cas :** la fenêtre interdite du dimanche 18h au lundi 18h, pour les mises en ligne qui changent le calcul du portrait, reste une règle de procédure.

## Décisions antérieures touchées

- **Règle 20, paragraphe « Quand » (D-052 point 1).**
  - Avec (c), on prend la phrase de Contenu pour la variante (c), précisée ainsi : « compte à partir de son jour de jeu ».
  - Les heures ne bougent pas. La ligne que Game design proposait pour l'option A n'a plus lieu d'être.
  - Le retrait se date lui aussi du jour de jeu.
  - La ligne de Contenu sous « Erreur sur ce à quoi on a répondu » tient.
- **D-116 point 4 e.**
  - Le numéro 0016, promis à la lecture d'avant, est pris par le lot 7 : la migration est à renuméroter à l'intégration.
  - Sa limite (« faite un lundi à 10h, elle peut changer la phrase du dimanche ») se ferme avec (c).
  - Avec (b), la règle « la phrase reste la même » reçoit la clause de silence décrite au point 6.
- **La limite acceptée au constat 7 du second tour de revue du lot 3** : fermée pour l'étiquette avec (c).
- **Mon option A, dans mon premier avis** : remplacée par (c), si (c) est retenue.
- **D-044 point 1** : tenue. Une correction `repondu` passe le lundi matin.
- **D-066 point 4** : tenue. (c) date des textes, pas des joueurs. La première piste du point 5 la toucherait, pour la version publique.
- **D-065 point 2** : avant de lever cette suspension, il faut répondre au point 5.
- **D-102 point 3** : rien n'en relève. Il n'y a ni dépense, ni donnée de joueur effacée.

## Limites

- J'ai lu la copie du lot 3 sans rien lancer. Les numéros de ligne valent pour son état du 24 décembre.
- Les numéros de migration du lot 7 viennent de sa copie (`agent-a965df2bf9248881a`), qui peut encore changer.
- Le piège 1 est raisonné sur le code, pas reproduit. Le test qui le montrerait : un retrait le lundi à 20h, un cercle lu à 18h05, un autre ouvert pour la première fois à 21h.
- Le coût de (c) est une estimation à vue, pas encore chiffrée par un constructeur.
- Je n'ai pas lu FORMAT.md, rangé sous `jeu/textes/`. À Contenu de dire si une correction `repondu` a d'autres raisons de changer l'étiquette.
- Je n'ai pas relu en entier `docs/decisions.md`, `docs/projet.md` ni `docs/vision.md`. J'ai lu :
  - les deux avis ;
  - D-065, D-116 point 4 et D-122 ;
  - la règle 20.
- Tests à ajouter avec (c) :
  - une étiquette corrigée le lundi à 10h : la relecture du dimanche ne change pas, le Pas de Côté du lundi lit la nouvelle étiquette, et Moi la prend tout de suite ;
  - deux corrections du même texte ;
  - une correction faite à 20h, comptée à partir du lendemain ;
  - le rattrapage du planificateur n'écrit rien de neuf ;
  - un import relancé sans changement ne fait rien ;
  - le contrôle `repondu` ;
  - une correction refusée le dimanche.
- Côté serveur, rien de plus à tester avec de vraies personnes.
