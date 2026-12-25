# Intégration 3, partie 4, la table des jours des badges : la revue de code

*Recopié par l'orchestrateur, d'après le rapport de la revue de code (relecture sur un autre modèle) du 25 décembre 2026.*

Relu : le commit `64d3710` de `(copie de l’intégration 3)`, lu sur la tête `6c33a7e` (les fichiers du commit n'ont pas changé depuis, vérifié par `git diff --stat 64d3710 6c33a7e`). Règle tenue : D-140 point 4.

## Verdict

**OK avec corrections.**

La lettre de D-140 point 4 tient dans tous les cas demandés, sauf une fenêtre de quelques secondes (constat 2). La migration est juste dans les deux modes. Aucun constat ne bloque.

Un cas reste hors de la lettre mais contre la promesse faite au porteur : un retour en arrière fait le soir, après 18h (constat 1). Il est à trancher avant la mise en ligne, parce que la migration ne se retouche plus ensuite.

## Constats

### 1. Moyen. Un retour en arrière fait après 18h donne quand même un badge jamais annoncé

- **Fichier.** `jeu/src/serveur/badges.ts`, lignes 213 à 215 (`badgesDuJour`) et 221 à 231 (`creerNoteDuJourDesBadges`).
- **Cause.** La ligne du jour prouve que la nouvelle version tournait à 18h. Elle ne prouve pas qu'elle a servi toute la révélation, qui dure jusqu'au 18h suivant.
- **Scénario, joué dans ma copie.**
  - La nouvelle version tourne depuis lundi 10h. Mardi à 18h00, elle écrit la ligne de mardi.
  - Mardi à 18h02, retour à l'ancienne version. Paul ouvre la révélation sous elle et touche « Finir ».
  - Mercredi à 10h, la nouvelle version revient. Son planificateur écrit le Pas de Côté de Paul pour mardi.
  - Mercredi à 12h, Paul le voit sous son visage et dans Mes titres. Personne ne le lui a annoncé.
  - Léa, qui a aussi touché « Finir », ne voit rien à 12h. Je n'ai pas joué la suite, après le 18h de mercredi.
- **Portée.** Le planificateur rattrape les trois révélations d'avant la dernière : le cas vaut si la nouvelle version revient dans ces jours-là. C'est le retour en arrière le plus probable, celui qu'on décide après avoir vu un défaut à 18h.
- **Lettre et promesse.** La lettre de D-140 point 4 tient (« a commencé à 18h sous une version qui le calcule »). La phrase promise au porteur au point 8 ne tient pas (« Personne ne verra donc un badge qui ne lui a pas été annoncé »).
- **Aucun test ne le voit.** Le test du retour en arrière le place à 10h, avant le 18h.
- **Correction proposée, au choix de Game design et de l'orchestrateur.**
  - (a) L'écrire comme limite : dans le rapport, dans `DECISIONS-TECHNIQUES.md` partie 5, et dans la note de mise en ligne. C'est le minimum.
  - (b) Le fermer dans le code. Il faut alors une trace de la continuité du service, donc une colonne ou une règle de plus. `0021` n'est pas encore jouée en ligne et peut encore changer ; après la mise en ligne, ce sera une migration de plus.
  - Dans les deux cas, ajouter le test du retour en arrière à 18h02.

### 2. Faible. Un retour en arrière qui s'achève à 18h pile peut laisser une ligne, ou un badge, pour un 18h servi par l'ancienne version

- **Fichier.** `jeu/src/serveur/badges.ts`, ligne 206 (`serveurDu18h`) ; `jeu/src/serveur/principal.ts`, lignes 276 à 284 (l'arrêt).
- **Cause.** La marge de 17h45 protège le sens « ancienne vers nouvelle ». Dans l'autre sens, le serveur qui s'en va a démarré depuis longtemps : sa garde reste ouverte jusqu'à sa dernière seconde.
- **Scénario.** Mardi à 17h59, on lance le retour en arrière. L'ancienne version reçoit les joueurs à 17h59:50. Le serveur sortant vit encore à 18h00:00.
  - S'il fait son tour avant de recevoir l'ordre d'arrêt, il écrit la ligne de mardi.
  - S'il répond encore à une demande déjà ouverte, il écrit un Pas de Côté sans même lire la table.
  - La nouvelle version, revenue le lendemain, donne alors les badges de mardi.
- **Ce qui limite.** `planificateur.arreter()` est appelé dès l'ordre d'arrêt, et le tour en cours s'arrête avant la note (`planificateur.ts`, ligne 472). La fenêtre est de quelques secondes. Une horloge en avance l'élargit d'autant.
- **Correction proposée.** Fermer la garde à l'ordre d'arrêt : un champ `arrete` dans la garde, mis à vrai en tête du `SIGTERM`, qui fait répondre faux à `serveurDu18h`. Deux lignes. À défaut, une consigne dans la note de mise en ligne : pas de retour en arrière de 17h45 à 18h05, sauf urgence.

### 3. Faible. La note s'écrit après l'envoi du message de 18h : la fenêtre de perte est plus longue qu'annoncé (point 5)

- **Fichier.** `jeu/src/serveur/planificateur.ts`, lignes 456 à 481.
- **Cause.** Le tour de 18h00 attend la fin de l'envoi à tous les abonnés d'Apple (`envoyerLeSoir`), puis écrit la ligne.
- **Scénario.** Dimanche à 18h00:00, le serveur envoie « Ce soir, aussi : les titres de la semaine. » à Sami, pour un Sans-Faute seul. Il tombe à 18h00:20, avant d'avoir écrit la ligne. Le serveur relancé n'a ni la preuve ni la ligne : le Sans-Faute est perdu, et le message est déjà parti.
- **Correction proposée.** Écrire la ligne en tête du tour, avant l'envoi : c'est une seule insertion. Pour ne jamais retarder le message, la lancer sans l'attendre, comme la file web (`lancerLeWeb`), et lire son résultat après l'envoi. Le test du planificateur est à adapter.

**Réponse au point 5.**
- Le cas décrit dans le rapport est inexact. Un serveur arrêté entre 17h45 et 18h n'a envoyé aucun message de 18h : le message ne part qu'à partir de 18h, et il recalcule ce qui attend avec la garde du serveur qui l'envoie (`attente.ts`, ligne 90 ; `planificateur.ts`, lignes 287 et 342). Le serveur relancé à 17h50 n'annonce donc pas de titres pour un Sans-Faute seul.
- Ce qu'un tel redémarrage laisse : la carte du soir et le compte à rebours, vus avant lui, qui ont pu dire « Révélation à 18h ». Je ne vois pas de parade simple sans affaiblir la preuve.
- La vraie perte après un message parti est celle du constat 3. Elle est évitable simplement.

### 4. Faible. Rien dans le journal ne dit que la garde est en place ni que la ligne s'écrit (point 4)

- **Fichier.** `jeu/src/serveur/principal.ts`, lignes 161, 228 et 246 ; `jeu/src/serveur/badges.ts`, lignes 221 à 231.
- **Cause.** La garde ne vit que si `CONTAINER` existe (`config.ts`, ligne 190). Sans lui, elle vaut `null`, tous les badges se calculent pour tous les jours, et rien ne le signale. Une note réussie n'écrit aucune ligne de journal. Or l'équipe ne lit pas la vraie base.
- **Scénario.** Un oubli futur dans ces trois lignes, ou un hébergement sans `CONTAINER` : les badges d'avant la mise en ligne sortent, muets. Personne ne le voit, ni dans un test, ni dans le journal.
- **Correction proposée.**
  - Une ligne au démarrage, par exemple `{"evenement":"demarrage","detail":"garde des badges","nombre":1}` (0 sans garde).
  - Une ligne par jour quand la note est écrite, par exemple `{"evenement":"planificateur","detail":"jour des badges note"}`.
  - La note de mise en ligne peut alors demander au porteur de voir la seconde le premier soir.

**Réponse au point 4, ligne à ligne.** Je n'ai trouvé aucun oubli.
- Ligne 161 : la garde est prise après les migrations, comme annoncé.
- Lignes 225, 231 et 262 : la même variable va aux titres en attente, à ce qui attend et aux routes.
- Ligne 228 : la note écrit par le module du ménage, le seul que la base accepte.
- Ligne 246 : la note est passée au planificateur.
- Si la note manquait, seuls les jours de redémarrage perdraient leurs badges. Rien ne serait muet pour toujours.
- Une garde `null` par erreur montrerait les badges trop tôt : c'est le seul risque, et c'est celui du constat 4.

### 5. Faible. La base accepte du ménage une ligne pour n'importe quel jour passé

- **Fichier.** `jeu/src/base/migrations/0021-jours-des-badges.sql`, lignes 37 et 38.
- **Constaté dans les deux modes.** Le ménage insère `2020-01-01` sans refus. La règle ne refuse que l'avance.
- **Scénario.** Un défaut futur du code, ou un geste, écrit la ligne d'un jour servi par l'ancienne version : la base ne l'arrête pas, et ses badges sortent.
- **Correction proposée, à décider avec le constat 1.** Borner aussi par le haut : `AND instant_du_jeu() < fin_du_jour_de_jeu(jour + 1)`. Seul le dernier jour clos reste inscriptible. Le code n'écrit jamais autre chose, sauf après une panne de plus de 24 heures, où le jour est alors perdu. À faire avant la mise en ligne ou pas du tout.

## Point 1, cas par cas

| Cas | Jugement |
|---|---|
| Heure d'été, heure d'hiver | Tient. `instantParis` et `fin_du_jour_de_jeu` passent par Paris. Essayé en base le 28 mars et le 31 octobre 2027 : refus à 17h59, accord à 18h00. |
| Un dimanche | Tient. Le Sans-Faute passe par la même garde, avec le jour du dimanche (`revelation.ts`, ligne 381). Des titres figés sans lui le restent. |
| Un jour sans texte | Tient. La ligne s'écrit chaque jour, texte ou non ; le rattrapage saute un jour sans calendrier. |
| Le rattrapage jusqu'à 18h30 | Tient. Un serveur relancé à 18h10 lit la ligne écrite à 18h00. Voir le constat 3 pour l'ordre. |
| Deux serveurs qui se chevauchent | Tient vers la nouvelle version (la marge de 17h45). Fenêtre de quelques secondes vers l'ancienne : constat 2. |
| Une horloge qui dérive | Tient à la marge près. La base juge sur l'heure que le serveur déclare, pas sur la sienne : une avance de plusieurs minutes élargit le constat 2. |
| Un redémarrage en pleine révélation | Tient. Ce qui est écrit se relit ; le reste dépend de la ligne. Perte acceptée de 17h45 au premier tour d'après 18h, envoi compris (constat 3). |
| Un jeu coupé à 18h, rouvert plus tard | Tient. La ligne s'écrit au premier tour après la réouverture, jusqu'au 18h suivant. |

## Point 2, la migration

- **Rejouable sans dommage : oui.** Elle se joue une fois, dans la transaction de toutes les migrations en attente. Un échec annule tout. Rejouée à la main, elle échoue sur `CREATE TABLE` sans rien abîmer.
- **Rien d'un joueur : oui.** Une colonne, la date. La carte la range dans `TABLES_SANS_JOUEUR`.
- **`FORCE ROW LEVEL SECURITY` : présent**, lu dans `pg_class` dans les deux modes.
- **Mode « repli » : juste.**
  - Écriture : le ménage seul, à partir de 18h.
  - Lecture : le jeu et le ménage. Les autres modules, le propriétaire compris, lisent zéro ligne.
  - Changer ou effacer : zéro ligne touchée, pour tous.
- **Mode « roles » : juste.** Les mêmes règles, et « permission denied » pour les modules sans droit.
- **`0015-departs.sql` : inchangé.** SHA-256 `a7e0ce33e5b0866b67f74862a32d3dfd4aeda8138c481654de5c9f9b41e8ea11`, dans la copie et dans `git show 6c33a7e:`.

## Point 3, l'ancienne version sur la base nouvelle

- **`0021` ne peut pas faire tomber `077b7c0`.**
  - Son installateur ignore les migrations jouées qu'il ne connaît pas (`migrations.ts` : il ne compare que les empreintes de ses propres fichiers).
  - Il ne lit jamais la liste des tables en service : `colonnesReelles` ne sert qu'aux tests.
  - Aucune de ses requêtes ne touche `jour_des_badges`. La table n'a ni déclencheur ni lien vers une autre.
- **En mode « repli », rien ne change pour elle.**
- **En mode « roles »**, son démarrage retire les droits sur la table. C'est la limite déjà écrite, et elle ne touche que la nouvelle version.
- **Non relu ici** : l'effet de 0014 à 0020 sur l'ancienne version (déclencheurs de 0015 et 0017, contraintes de 0014 et 0018). Ce n'est pas ce commit.

## Remarques mineures

- a. Les 14 tests de `jours-des-badges.test.ts` tournent tous en mode « roles ». Le mode en ligne est « repli ». Ma sonde l'a couvert à la main ; un test de la règle en « repli » le tiendrait.
- b. En « repli », `TRUNCATE` vide la table depuis n'importe quel module : tous sont le propriétaire. C'est vrai de toutes les tables, et aucun code ne le fait. « Jamais effacée » est tenu par le code, pas par la base, dans ce mode.
- c. `badgesDuJour` appelé sous un autre module que le jeu ou le ménage rendrait faux sans erreur en « repli ». Tous les appels d'aujourd'hui passent par le jeu. Une phrase dans son en-tête suffirait.
- d. La garde est prise avant l'import des textes et l'écoute du port (`principal.ts`, ligne 161). Elle avance donc de la durée du démarrage, dans le sens le moins sûr. La marge de 15 minutes l'absorbe ; la prendre dans le rappel de `listen` serait plus exact.

## Ce que j'ai lancé

Base jetable du port 55075, `IGNORER_HORAIRES=oui`, `--test-concurrency=1`.

| Série | Résultat |
|---|---|
| `jours-des-badges`, `planificateur`, `badges` | 62 sur 62 (25 s) |
| `droits`, `cloisonnement`, `carte`, `attente`, `planificateur-sans-base`, `coupure-sans-base` | 81 sur 81 (12 s) |
| Sonde des droits, modes « repli » et « roles » : chaque module, chaque verbe, 17h59 et 18h00 aux deux changements d'heure | constats du point 2 et constat 5 |
| Sonde du retour en arrière à 18h02, par le vrai serveur HTTP du test | constat 1 |

Les deux sondes étaient des fichiers ajoutés dans ma copie, effacés ensuite. Aucun fichier d'origine n'a été modifié : je n'ai rejoué aucune des neuf contre-épreuves de l'auteur.

Nettoyage fait : base arrêtée et effacée, `(copie de sonde de la revue)` effacé. `(copie de l’intégration 3)` n'a reçu aucune écriture.

## Limites

- Le comportement de Scalingo pendant une mise en ligne (ordre de bascule, durée du chevauchement) est supposé, pas observé. Les constats 2 et 3 en dépendent pour leur fréquence, pas pour leur existence.
- Les constats 2, 3 et 4 sont lus dans le code, pas joués. Seuls les constats 1 et 5 ont été reproduits.
- Je n'ai pas relu les documents du commit (`CONTRAT.md`, `DECISIONS-TECHNIQUES.md`, `LISEZMOI.md`), ni les migrations 0014 à 0020.
- Je n'ai pas lancé la série entière, ni les tests du navigateur, ni `tsc`, ni `controle`.
- Je n'ai pas vérifié que les deux lignes de journal proposées passent le contrôle des journaux.
- Second regard sur un autre modèle, pas regard indépendant : je partage sans doute une part des angles morts de l'auteur.
