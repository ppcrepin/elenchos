<!-- Rapport de la revue de code (relecture sur un autre modèle), recopié mot pour mot par l'orchestrateur (24 décembre 2026). -->

# Intégration 1, septième tour : la revue de code

## Verdict

**OK avec corrections.** Rien ne bloque dans les six commits.

- Les constats 1 à 4 et la remarque 2 de la revue précédente sont corrigés.
- Les sondes S, Q et R échouent sur l'ancien code et passent sur le nouveau. Les sondes N et P passent sur les deux, et échouent quand leur garde est retirée.
- La note suit D-119 point 2 mot pour mot, mais sa troisième puce peut se lire de travers (constat 2).
- Trois gardes du tour n'ont aucun test (constat 3).
- Mes sondes ont trouvé deux défauts anciens, hors du tour. L'un est sérieux : une boucle de demandes sans fin quand le serveur refuse le texte suivant (constat 1).

Branche `integration-1-porte-web`, de `dfeb62f` (exclu) à `1f64526`, six commits.

## Les vérifications (sur `1f64526`, base jetable au port 55029)

| Vérification | Résultat |
|---|---|
| `tsc -p tsconfig.json` | code 0 |
| `tsc -p tsconfig.interface.json` | code 0 |
| `npm run -s controle` (sortie dans un fichier, code lu directement) | « Contrôle : OK », code 0 |
| `npm run -s build` | code 0 ; « Horaires : règle suspendue… », puis 203 sur 203 (13 suites) |
| `tests/interface` | 43 sur 43 (8 suites) |
| Socle entier | 697 sur 697 (78 suites), aucun échec, aucun saut, 166 s |
| Suite du navigateur entière, en trois parts au premier plan, avec la base | 428 sur 428 (81 suites) : 90 en 120 s, 123 en 82 s, 215 en 334 s |
| Les tests de l'entrée et de « Rien n'a été effacé », ensemble | 115 sur 115, en 128 s |

Mes chiffres sont ceux de l'auteur, sauf ce dernier : il a compté 113 en cours de route, avant ses deux derniers tests. Node est en 22.23.5 ; `package.json` demande 22.24.0. La machine était chargée par d'autres sessions (charge de 2 à 6,7 pour 4 cœurs).

## Les contre-épreuves et les sondes

Chaque garde a été retirée seule. Les tests de l'entrée et de « Rien n'a été effacé » ont tourné à chaque fois (115 tests). Le fichier a été remis par `git checkout` après chaque essai, et l'état vérifié.

| Ce que j'ai cassé ou sondé | Résultat |
|---|---|
| L'ancien `entree.js` (`dfeb62f`) avec les nouveaux tests | 3 échecs : sondes S, R et Q. Les sondes N et P passent |
| La main donnée au titre par `relire`, retirée | 1 échec : sonde S |
| La marque posée seulement si le numéro n'a pas changé | 1 échec : sonde Q |
| L'avis de l'envoi perdu posé sans garde | 1 échec : sonde Q |
| La marque oubliée avec le défi (`oublierLeDefi`) | 1 échec : sonde P. La sonde Q passe, comme le dit l'auteur |
| L'écran de fin retiré de la tête de l'écran du lien | 1 échec : sonde R |
| La garde de l'écran de fin dans `ouvrirLeLien`, retirée | 1 échec : sonde R |
| Le dessin d'une réponse tardive remis dans `chargerN6` | 1 échec : sonde N |
| **La garde du numéro dans `relire`, retirée (la main toujours donnée)** | **115 sur 115 : aucun test ne le voit** (constat 3) |
| **La marque gardée à une nouvelle session** | **115 sur 115 : aucun test ne le voit** (constat 3) |
| **La marque « rien effacé » jamais remise à faux** | **115 sur 115 : aucun test ne le voit.** Je ne trouve pas non plus d'ordre où elle compte |
| La marque gardée après l'écran de fin | 115 sur 115. C'est une ceinture : le jeton part au même moment, et toute session suivante l'oublie |
| Sonde G : l'état de `relire` en route, le lien de Léa ouvert, sa feuille ouverte, « Fermer » a la main ; l'état revient | Avec la garde : la main n'est sur rien. Sans elle : la main va au titre de la carte, **derrière la feuille ouverte** |
| Sonde G2 : le même ordre, rien touché sur l'écran de Léa | Avec la garde : la main n'est sur rien. Sans elle : elle va au titre du texte de Léa |
| Sonde S2 : une réponse refusée (« l'étape a changé »), l'état relu, le même texte revient | Le titre a la main. C'est juste |
| Sonde M : un envoi perdu qui efface ; une nouvelle session par le lien de Léa ; elle disparaît ; refus faute de session | « Rien n'a été effacé. » C'est juste. Avec la marque gardée à la nouvelle session : « C'est effacé, ou ça le sera. » |
| Sonde R2 : refus faute de session, l'ouverture du lien de Léa encore en route | « Rien n'a été effacé. » reste, avec la main sur son titre. « Fermer » rouvre le lien, sans session |
| Sonde R3 : le lien de Léa touché deux fois pendant l'échange, puis une troisième fois devant l'écran de fin | Une seule ouverture avant. L'écran de fin reste. « Fermer » : une seule réouverture, sans session, aucun accord parti |
| Sonde R5 : le lien du défi qu'on efface (celui de Thomas), touché pendant l'échange | « Un défi à la fois », le lien est rendu. Puis « C'est effacé. ». « Fermer » mène à l'accueil. Aucun accord parti, plus de jeton |
| **Sonde D : deux envois en route à la fois. Le premier efface, sa réponse tarde ; le second part du défi de Léa et est refusé faute de session** | **« Rien n'a été effacé. », alors que le premier a effacé. L'écran ne change pas quand le premier se perd** (constat 4, ancien) |
| Sonde L : à froid, par un lien, le premier texte s'affiche | La main n'est sur rien, pas sur le titre (remarque 2, ancien) |
| **Sonde B : après la révélation, le texte suivant est refusé à chaque fois** | **182 refus et 182 états relus en 2 secondes, sans fin. Pareil quand l'état est refusé lui aussi (187 et 199 de chaque en 2 secondes, pour deux codes d'erreur)** (constat 1, ancien) |

## Les huit points

**1. Les constats de la revue précédente.**
- Constat 1 : corrigé. La sonde S passe, et voit la main retirée.
- Constat 2 : corrigé. La sonde Q passe, et voit ses deux reculs possibles.
- Constat 3 : corrigé. La sonde R passe, et voit ses deux gardes retirées. Les commentaires ne disent plus « toujours ».
- Constat 4 : corrigé. Les sondes N et P sont dans la suite, et mordent.
- Remarque 2 : faite. Voir la remarque 4 pour sa ponctuation.

**2. Constat 1, la main au titre.**
- L'effet plus large est juste. Après un accord ou une réponse refusés, la main n'était sur rien ; elle est maintenant sur le titre (sonde S2).
- Quand l'écran change de nom, l'application donne déjà la main au titre. Le second appel tombe sur le même titre : rien n'est lu deux fois. C'est lu, pas joué.
- VoiceOver ne perd rien ailleurs, sauf dans un cas étroit. `relire` attend toute la relecture, y compris l'envoi de l'abonnement au message pour un compte. Si cet envoi tarde, le titre peut reprendre la main à un joueur inscrit qui a déjà touché autre chose. C'est lu, pas joué (remarque 3).
- La garde du numéro : il faut un test. L'auteur écrit que son effet ne se voit pas ; c'est inexact. Quand un lien prend l'écran, l'application donne la main à l'écran d'attente, qui n'a pas de titre. Le texte arrivé ensuite ne la reçoit pas. Sans la garde, la main irait au titre de la carte derrière une feuille ouverte (sonde G). La sonde G fait un test tout prêt.

**3. Constat 2, la marque à la session.**
- Elle s'oublie au bon moment. Je n'ai trouvé aucun ordre qui la laisse à une nouvelle session.
- Toute session neuve passe par `rangerJeton` ou `changerJeton`, qui l'oublient avant d'écrire le jeton. Le retour de chez Google recharge la page.
- Un envoi encore en route quand la nouvelle session arrive ne pose rien : il s'arrête sur le compte des sessions, avant la marque.
- L'oubli à la nouvelle session n'a pas de test (sonde M, constat 3).
- La marque est lue au retour de l'envoi, plus au départ. C'est mieux : elle voit un envoi perdu entre-temps.
- Un ordre reste faux, et il est ancien : le second envoi revient avant le premier (sonde D, constat 4).

**4. Constat 3, l'écran de fin.**
- Le lien rouvert est le bon : celui que l'application garde, donc le dernier touché.
- Touché deux fois pendant l'échange, il ne s'ouvre qu'une fois avant, et une fois après « Fermer » (sonde R3).
- Si l'ouverture revient avant l'effacement avec « un défi à la fois », le lien est rendu. Après « Fermer », c'est l'accueil, et le lien est à toucher de nouveau. C'est cohérent : il a eu sa réponse.
- Aucun joueur n'est créé sans le savoir. Ouvrir un lien n'écrit rien au serveur (`src/serveur/routes/entree.ts`, point 1 de l'en-tête). Le joueur ne naît qu'à l'accord, sur la carte.
- Rouvert sans session, le lien montre le premier texte, puis la carte au premier toucher. Aucun accord ne part seul (sondes R3 et R5).
- Le refus faute de session tient de la même façon (sonde R2).

**5. La note, règle 1.**
- Le titre et la phrase de la troisième puce suivent D-119 point 2 a et b mot pour mot. Vérifié par script, comme les points c, d et e.
- Retirer « Le retard du message compte alors moins qu'elle. » est juste. C'était la raison de l'exception, et « elle » désignait la fuite. D-119 point 2 a la cite comme « la raison de l'auteur ».
- « Sachez qu'après ce retour » : oui, le lecteur peut se tromper, de deux façons. Il peut croire qu'on lui décrit le retour qu'on vient de lui interdire. Plus grave, il peut croire que la coupure ne tombe qu'après un retour fait entre 17h30 et 18h30. Elle tombe après tout retour allé au bout, à toute heure.
- **Le texte le plus clair** fond la phrase dans la deuxième puce. **Il modifie la lettre de D-119 point 2 b** (« Sachez qu'après ce retour, s'il va au bout, » disparaît, et la phrase change de puce). Le fond ne change pas :
  > - Si le retour est allé au bout, seule l'ancienne tourne, et elle ignore la coupure : un jeu coupé se rouvre, et le lien ne coupe plus rien. Pour couper, il reste la mise à zéro du serveur, avec nous. Remettez la nouvelle avec nous dès que possible, puis faites le contrôle.
  > - Entre 17h30 et 18h30, ne revenez jamais en arrière : chaque démarrage peut retarder d'une minute ou deux le message de 18h.
  > - En cas de fuite de données, coupez le jeu : c'est permis à toute heure.
- **Sans toucher à la lettre** : couper la troisième puce en deux, et mettre la règle des heures après. La phrase de D-119 reste mot pour mot, reste la troisième puce, et « ce retour » désigne alors le retour allé au bout de la puce d'avant :
  > - Si le retour est allé au bout, seule l'ancienne tourne, et elle ignore la coupure. Remettez la nouvelle avec nous dès que possible, puis faites le contrôle.
  > - Sachez qu'après ce retour, s'il va au bout, la coupure ne tient plus : un jeu coupé se rouvre, et le lien ne coupe plus rien. Pour couper, il reste la mise à zéro du serveur, avec nous.
  > - Entre 17h30 et 18h30, ne revenez jamais en arrière : chaque démarrage peut retarder d'une minute ou deux le message de 18h.
  > - En cas de fuite de données, coupez le jeu : c'est permis à toute heure.
- La note entière, lue comme le porteur : elle se suit sans contradiction. Deux accrocs, dans les remarques 4 et 5.

**6. Les vérifications.** Refaites, toutes vertes. Voir le tableau.

**7. Les contre-épreuves.** Les sept de l'auteur donnent ce qu'il dit. Quatre de plus : trois ne sont vues par aucun test.

**8. Ce que l'auteur n'a pas vu.**
- La boucle de demandes (constat 1). Elle est ancienne, et ce tour ne la change pas.
- L'ambiguïté la plus gênante de « ce retour » : la fenêtre des heures semble borner la chute de la coupure.
- L'effet de la garde du numéro se voit, contrairement à son rapport.
- L'oubli de la marque à la nouvelle session n'a pas de test.
- Deux envois en route à la fois (constat 4).

## Constats

### Bloquant

Aucun dans ce tour.

### À corriger

**1. Une boucle de demandes sans fin quand le texte suivant est refusé (ancien, hors du tour).**
- Lieu : `jeu/public/ecrans/entree.js`, `chargerLeTexte` et `chargerLeBilan` (`if (!r.reponse.ok) { await relire(g); return; }`), avec `relire` et `entree.charger`.
- Ce qui arrive : pour n'importe quel refus, `relire` relit l'état. L'état dit encore « défi en cours », donc l'écran redemande le texte, qui est refusé, et ainsi de suite. Dans le test, environ 90 paires de demandes par seconde, sans arrêt, y compris quand l'état est refusé aussi. L'écran dit pendant ce temps « Elenchos ne répond pas pour l'instant. Réessaie dans quelques minutes. ».
- Quand : une erreur du serveur sur cette route, ou la limite de demandes atteinte, pour un joueur en plein défi d'entrée. Chaque téléphone dans ce cas martèle le serveur, au moment même où il va mal. Les appels s'empilent aussi dans la page.
- Limite de ma mesure : faux serveur, sans délai de réseau. En vrai, le rythme suit l'aller-retour. Je n'ai pas vérifié si la version en ligne (`38fffe7`) a le même défaut.
- Gravité : sérieuse pour une mise en ligne, faible tant qu'il y a peu de joueurs. Ce n'est pas un recul de ce tour.
- Correction proposée : ne relire que pour les trois codes qui disent que l'étape a changé, comme le font déjà `accepter` et `envoyer`. Pour les autres, un avis et un « Réessayer ». Et une relecture lancée par une relecture ne repart pas. Avec un test sur le modèle de la sonde B, qui borne le compte des demandes.

**2. La troisième puce de la règle 1 peut se lire de travers.**
- Lieu : `docs/etape-6/sortie/note-mise-en-ligne.md`, règle 1.
- Ce qui arrive : voir le point 5.
- Correction proposée : l'un des deux textes du point 5. Le premier demande une entrée au journal qui modifie la lettre de D-119 point 2 b. Le second n'en demande pas.

**3. Deux gardes du tour n'ont pas de test.**
- Lieu : `jeu/tests/navigateur/entree.test.ts`.
- La garde du numéro dans `relire` : test tout prêt, la sonde G (la main ne va pas derrière la feuille ouverte).
- L'oubli de la marque à une nouvelle session : test tout prêt, la sonde M.
- Mes sondes sont dans `(scratchpad de la session) revue-integ1t7/revue-sondes-ajout.ts`.

**4. Deux envois d'« Effacer mes réponses » en route à la fois : « Rien n'a été effacé. » peut être faux (ancien).**
- Lieu : `jeu/public/ecrans/entree.js`, `effacerMesReponses`.
- Ce qui arrive : le premier envoi efface, sa réponse tarde (jusqu'à 15 secondes). Un lien touché libère les boutons. Le joueur refuse la carte du nouveau défi et efface de nouveau. Le second envoi est refusé faute de session avant que le premier soit compté comme perdu.
- Gravité : très faible, il faut cinq touchers en quinze secondes. Mais c'est une phrase fausse sur un effacement. L'ancien code faisait pareil.
- Correction proposée : compter les envois en route pour la session. Un refus faute de session pendant qu'un autre envoi est en route dit « C'est effacé, ou ça le sera. ».

### Remarques

1. **Le rapport de l'auteur** dit que l'effet de la garde du numéro « ne se voit pas ». Il se voit (sondes G et G2). À corriger dans le rapport et dans le commentaire si besoin.
2. **À l'ouverture d'un lien, le titre du premier texte ne reçoit pas la main** (sonde L, ancien). L'écran d'attente n'a pas de titre, et l'écran garde son nom quand le texte arrive. C'est le premier écran du jeu pour un invité. À faire juger par UX, sur un vrai VoiceOver.
3. **`relire` attend toute la relecture**, envoi de l'abonnement compris, avant de donner la main. Lu, pas joué.
4. **« marche parfois : elle peut ne pas suivre »** : les deux-points font croire que la seconde moitié explique la première. Plus clair, sans toucher aux mots fixés par D-119 point 2 d : « marche parfois. Dans ce cas, elle peut ne pas suivre un « Me déconnecter » fait ailleurs, jusqu'à ce qu'on la recharge. »
5. **« En cas de fuite de données, coupez le jeu »** ne dit pas comment. Or le lien n'existe pas encore à cette mise en ligne, et il ne coupe plus rien après un retour allé au bout. Une parenthèse suffirait : « (par le lien, ou, s'il n'existe pas ou ne coupe plus, par la mise à zéro du serveur, avec nous) ». Cette phrase n'est pas dans la lettre de D-119 : elle traduit son point 2 a.
6. **La relecture lancée par `relire` redessine l'écran d'un autre défi** : une feuille ouverte y perd la main (sonde G). C'est le dessin de l'application, ancien, hors de portée du module.
7. **Les renvois de la note** vers des revues absentes de cette branche : inchangé, comme le dit l'auteur.

## Ce qui n'a pas été vérifié

- Tout a tourné contre le faux serveur des tests. Côté vrai serveur, j'ai seulement lu que l'ouverture d'un lien n'écrit rien.
- La boucle du constat 1 : ni contre le vrai serveur, ni sur la version en ligne.
- Ce que dit le vrai serveur pour le lien d'un joueur effacé après sa première réponse : pas lu.
- VoiceOver lui-même. Je n'ai mesuré que l'élément qui a la main dans Chromium.
- Les corrections proposées : aucune n'a été essayée.
- Le second texte proposé pour la note n'a pas été relu par Cohérence.
- Rien sur un vrai téléphone, ni dans WebKit, ni chez Scalingo.
- La stabilité sous une charge mesurée. Les vérifications négatives des nouveaux tests attendent 300 millisecondes.
- C'est un second regard, pas un regard indépendant.

## État laissé

- La base du port 55029 est arrêtée, son dossier effacé.
- La copie est propre sur `1f64526`. Seul le lien `jeu/node_modules`, déjà là, est non suivi.
- Rien n'est commité ni poussé. Aucun processus détaché.
- Pendant les essais, `entree.js` a été modifié puis remis par `git checkout`. Un fichier de sondes a été posé dans `jeu/tests/navigateur/`, puis retiré après chaque passage.
- Je n'ai touché à aucune autre copie, base ou processus. Rien lu sous `jeu/textes/` ni `docs/essai/`.
- Mes sorties, mes scripts et mes sondes sont dans `(scratchpad de la session) revue-integ1t7/`.

**Migration : non.** Les six commits ne touchent que la note, `jeu/public/ecrans/entree.js` et son fichier de tests.

Décisions antérieures touchées par cette revue : aucune. Le premier texte proposé au point 5 modifierait la lettre de D-119 point 2 b, s'il est retenu.
