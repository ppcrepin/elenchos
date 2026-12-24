<!-- Rapport de la revue de code (relecture sur un autre modèle), recopié mot pour mot par l'orchestrateur (24 décembre 2026). -->

# Lot 3, huitième tour : la revue de code

## Verdict : OK avec corrections

La règle finale, les versions datées et le contrôle `repondu` font ce que disent leurs textes, cas par cas. Un constat compte avant la mise en ligne : un ancien serveur qui démarre retire au jeu le droit de lire la table des versions, et le nouveau serveur ne lit alors plus aucun texte. Les trois autres constats sont mineurs : un test qui manque, et deux phrases inexactes du rapport.

## Les vérifications

Toutes sur `05ff158`, au premier plan, dans la copie de sonde, avec la base jetable du port 55047.

| Vérification | Résultat |
|---|---|
| Typage, deux configurations | 0 et 0 |
| Contrôle (fichier lu), dans la sonde | 0, « Contrôle : OK » ; l'historique git n'y est pas lu (la sonde n'a pas de dépôt) |
| Contrôle (fichier lu), dans la copie relue, historique compris | 0, « Contrôle : OK » ; la copie est restée sans changement |
| Construction | 0, 180 sur 180 |
| Tests de l'interface | 42 sur 42 |
| Tests des règles | 106 sur 106 |
| Socle entier | 789 sur 789, en 146 secondes |
| Navigateur, en deux parts de dix fichiers | 174 + 165 = 339 sur 339, à la première passe |
| Migrations existantes | intactes : le diff de `jeu/src/base/migrations` n'ajoute que `0014-versions-des-textes.sql` |
| Contre-épreuves refaites | 10, toutes prises ; 2 de plus, les miennes, qu'aucun test du tour ne prend (constats 2 et 3) |

## Les contre-épreuves

Après chacune, le fichier est rendu par copie et vérifié avec `cmp`.

| N° | Ce que j'ai cassé | Ce qui tombe |
|---|---|---|
| 1 | La garde du retard retirée (`phrases.ts`) | Théo et Pia |
| 2 | La précision de Back-end retirée en entier | Hugo |
| 3 | La relecture sans le milieu exact | Odile |
| 4 | Le retrait daté du jour civil (`textes.ts`) | Tom (lundi 20h) et Raoul (samedi 20h) |
| 5 | La version datée du jour civil | Tom (lundi 20h), et le test des deux étiquettes par ricochet |
| 6 | `>=` au lieu de `>` dans `texteAu` | Le test des deux étiquettes (Le Pas de Côté du lundi manque) |
| 7 | `<` au lieu de `<=` pour le retrait dans `texteAu` | Raoul et Quentin |
| 8 | Le contrôle `repondu` retiré | Le test du `repondu`, dans les deux modes |
| 9 | L'étiquette comparée sans les pôles | Le même test, dans les deux modes |
| 10 | La dernière version gardée au lieu de la première (`DO UPDATE`) | Le test des versions, dans les deux modes |
| 11 | La précision gardée, sans sa moitié « exactement à 1/2 » | **Rien** : socle de la phrase 17 sur 17, règles 106 sur 106, `badges.test.ts` 32 sur 32 (constat 2) |
| 12 | La version la plus tardive au lieu de la plus ancienne (`findLast`) | Rien dans le jeu selon le rapport ; ma sonde F la prend par un comportement du jeu (constat 3) |

La garde retirée ne fait tomber aucun des 106 tests des règles pures : elle n'est tenue que par le socle (remarque 3).

## Les réponses

### La règle finale

Le code fait ce qu'elle dit. Ma sonde rejoue les cas sur une autre tension que les tests du tour (précaution et innovation, dimanche 6 décembre), par le vrai serveur.

| Cas | Ce que le jeu a fait | Conforme |
|---|---|---|
| Retard qui fait changer de côté, première lecture avant | 18h05 : « la précaution ». 21h et lundi 11h : pas de phrase. La ligne garde la tension. Le dimanche suivant ne la redit pas. | Oui |
| Retard qui ne fait pas changer de côté | 18h05 et 21h : « la précaution » | Oui |
| Centre exactement à 1/2 à la relecture | 21h : pas de phrase. La tension reste annoncée, pas redite le dimanche suivant. | Oui |
| Sans le retard, nette mais exactement à 1/2 ; lue après le retard | 18h09 et 21h : « l'innovation » (le côté n'est pas regardé) | Oui |
| Le même, lue avant le retard | 18h05 et 21h : pas de phrase, rien d'annoncé. Le dimanche suivant : « l'innovation ». | Oui |
| Tension devenue nette après la première lecture, qui en annonçait une autre | 21h : la sécurité, redite. Le dimanche suivant : « l'innovation ». | Oui |
| Première lecture sans tension | 18h05 : « encore flou ». 21h et lundi 11h : pas de phrase, ligne vide. Le dimanche suivant : « l'innovation ». | Oui |

### Les versions datées

Les trois cas de la règle 20, rejoués avec une étiquette qui crée un Pas de Côté, pour ne pas refaire les tests du tour (qui le retirent) :

| Cas | Cercle lu à 18h05 | Cercle ouvert plus tard | Cercle figé par le planificateur à 4h05 | Le reste |
|---|---|---|---|---|
| Étiquette le lundi à 10h | Le Pas de Côté | Le même, à 23h | Le même | La phrase du dimanche relue à 11h ne change pas ; Moi change tout de suite |
| Étiquette le lundi à 20h | Aucun | Aucun, à 21h | Aucun | Moi change tout de suite ; version datée du mardi |
| Étiquette le mardi à 2h (sans test dans le tour) | Aucun | Aucun, à 2h30 | Aucun | Version datée du mardi |
| Retrait le samedi à 20h d'un texte plus ancien du curseur | Le Pas de Côté | Le même, à 21h | Le même | La phrase du dimanche le voit : « encore flou » |

Le calcul est le même dans chaque cercle, quelle que soit l'heure d'ouverture.

**Deux corrections le même jour de jeu : la dernière compte pour ce jour, la première version remplacée reste pour les jours d'avant.**
- Lundi 10h puis lundi 14h : une seule ligne, datée du lundi. La révélation du lundi lit la seconde correction dans les trois cercles. La phrase du dimanche, lue pour la première fois à 14h30, lit le texte d'avant les deux.
- Lundi 20h puis mardi 10h : une seule ligne, datée du mardi. La révélation du lundi ne voit ni l'une ni l'autre.

**Un texte jamais corrigé : rien ne change.** Sur les 99 textes d'un lot inventé, `texteAu` rend exactement `texteMoteur`, à trois dates. Aucune ligne de version.

### Le contrôle `repondu`

**Il refuse ce qu'il doit** (motif « étiquette changée par un repondu ») :
- les pôles de deux raisons ;
- un pôle retiré ;
- la tension d'un texte d'entrée ;
- un `repondu` qui revient aux pôles d'origine après une étiquette corrigée : la comparaison se fait avec la version en base.

**Et seulement cela.** Sont acceptés :
- une ligne seule ;
- le nom d'un député seul ;
- les côtés de deux raisons, sans leurs pôles ;
- les raisons du fichier dans un autre ordre ;
- un `repondu` qui garde les pôles déjà corrigés ;
- un `repondu` sur un texte pas encore ouvert, même s'il change les pôles : ni retrait, ni version.

Trois de mes essais ont été arrêtés plus tôt par un autre contrôle (C13, C23), comme le rapport le dit des siens : je n'ai donc pas rejoué le refus du sens.

**Un refus refuse tout le lot.** Mon lot mêlait une étiquette valable, un texte futur changé et un `repondu` fautif : la base n'a pas bougé (textes, calendrier, versions). Le même lot sans le `repondu` fautif passe. Au démarrage, le journal ne reçoit que « C30 » (`textes.ts`, l. 440).

### La migration 0014

**Les droits, mode « roles ».**
- Le jeu et le ménage lisent la table. Toute écriture leur est refusée (42501), `TRUNCATE` compris.
- Comptes, envoi et mesures n'ont aucun droit sur elle.
- Les droits en base sont exactement : SELECT pour le jeu, SELECT pour le ménage.
- Le ménage ne s'en sert pas (remarque 1).

**Mode « repli ».**
- Le jeu et le ménage lisent. Leur insertion est refusée ; leurs modifications et effacements touchent 0 ligne.
- Les trois autres modules ne voient aucune ligne.
- `TRUNCATE` passe pour tout module, puisque chaque connexion est celle du propriétaire. C'est une limite du mode, pas de cette table ; je ne l'ai pas rejouée sur `texte`.

**Un ancien serveur (`f876566`) sur une base qui a la migration.**
- Il démarre sans refus, dans les deux modes : il ignore la ligne 14 du registre.
- Il lit les textes normalement.
- S'il importe une correction, aucune version n'est gardée : le rapport le dit.
- En mode « roles », son démarrage retire le droit du jeu sur la table : c'est le constat 1.

**Les migrations existantes** sont intactes.

### Ce que le rapport ne dit pas

1. Le droit retiré par un ancien serveur, et son effet sur toutes les lectures (constat 1).
2. Chaque lecture de texte fait une requête de plus, même là où rien n'est daté (remarque 2).
3. Le droit donné au ménage ne sert à aucun code (remarque 1).
4. La moitié « exactement à 1/2 » de la précision n'a pas de test (constat 2).
5. La limite « version la plus tardive » est inexacte : le jeu peut la montrer (constat 3).
6. Les numéros de migration qu'il annonce ne sont pas ceux de D-126 (constat 4).

## Les constats

**1. Un ancien serveur qui démarre coupe toutes les lectures de textes du nouveau. Moyen, à traiter avant la mise en ligne.**
- Fichiers : `jeu/src/serveur/textes.ts`, l. 195 à 214 (`lireVersions`, `avecVersions`) ; `jeu/src/base/roles.ts`, l. 39 et l. 176 à 182 (`appliquerDroits`).
- Ce qui se passe : au démarrage, tout serveur retire tous les droits des modules, puis redonne ceux de sa propre liste. Un serveur d'avant ce tour ne connaît pas `texte_version`. Or, depuis ce tour, les quatre fonctions de lecture (`lireTexte`, `lireTextes`, `texteDuJour`, `textesDEntree`) interrogent toutes cette table.
- Preuve (ma sonde, mode « roles ») : après le démarrage de l'ancien code, le nouveau `lireTexte` répond « permission denied for table texte_version » (42501), `texteDuJour` aussi. Après un redémarrage du nouveau, tout revient. En mode « repli », rien ne casse.
- Portée : Répondre, Deviner, la révélation, Moi, l'entrée. Le cas arrive quand un ancien conteneur démarre pendant que le nouveau sert encore, par exemple lors d'un retour en arrière.
- Pourquoi c'est un constat : au second tour, le même cas (le droit sur `nettes_avant`) avait conduit à écrire la relecture ordinaire sans ce droit. Ici, la panne touche toutes les lectures.
- Correction proposée, au choix de Back-end :
  - au minimum, l'écrire dans les limites, dans le commentaire de la migration et dans la note de mise en ligne : « après un retour à un code d'avant cette migration, redémarrer tout serveur plus récent encore en service » ;
  - ou ne lire les versions que là où un calcul est daté (`lireReponsesDatees` et le texte du Pas de Côté). La panne se limiterait alors à la phrase du dimanche et au Pas de Côté. Le prix : `versions` ne serait plus rempli partout, ce que le tour a voulu pour qu'aucun calcul daté ne l'oublie.

**2. La moitié « ou avait son centre exactement à 1/2 » de la précision n'a pas de test. Mineur.**
- Fichier : `jeu/src/regles/phrases.ts`, l. 104.
- Preuve : la contre-épreuve 11. En retirant `|| s.c.egal(Fraction.DEMI)`, aucun test ne tombe. Ma sonde montre que le jeu change : lue à 18h09 après le retard, « l'innovation » ; relue à 21h, plus de phrase, alors que la règle veut la redite.
- Correction : ajouter au socle le cas de ma sonde. Quatre arbitrages de chaque côté (W = 8, centre à 1/2), la réponse en retard vers un pôle, une première lecture à 18h09, une relecture à 21h qui redit.

**3. La limite « version la plus tardive » du rapport est inexacte : le rattrapage du planificateur la montre en jeu. Mineur.**
- Fichiers : le rapport, partie « Limites », l. 196 ; `jeu/src/serveur/badges.ts`, l. 147.
- Le rapport dit que le jeu ne permet pas de relire un jour après deux corrections faites depuis. Le planificateur rattrape pourtant les trois révélations d'avant.
- Preuve (ma sonde F) : deux étiquettes du même texte, le lundi à 10h et le mardi à 10h. Le mercredi à 4h05, le planificateur calcule la révélation du dimanche dans un cercle jamais ouvert. Avec le code : Le Pas de Côté est écrit. Avec `findLast` : il manque.
- Correction : corriger la phrase du rapport, et ajouter ce test à `versions-des-textes.test.ts`.

**4. Les numéros de migration du rapport ne sont pas ceux de D-126. Mineur.**
- Fichier : le rapport, partie « Migration : oui », l. 116.
- Le rapport écrit « 0019 pour cette table, 0018 pour la lecture d'avant ». D-126 point 5 e, plus récent, prévoit 0018 pour l'alerte du porteur, 0019 pour la lecture d'avant et 0020 pour la table des versions, « à confirmer ».
- Correction : reprendre les numéros de D-126, ou écrire seulement « le premier numéro libre à l'intégration », comme le fait déjà le commentaire de la migration.

## Les remarques

1. **Le droit du ménage ne sert pas.** Aucun code ne lit `texte_version` sous le ménage : le planificateur liste les cercles sous le ménage, puis lit les textes sous le jeu (`revelation.ts`, l. 1125 à 1141). Le droit suit la lettre de l'avis de Back-end (« comme `texte` ») et porte sur des données publiques. À Back-end de dire s'il le garde.
2. **Une requête de plus par lecture de texte**, y compris à Répondre et à Deviner, au moment le plus chargé. La table est petite et lue par sa clé. Je n'ai rien mesuré.
3. **La garde n'a aucun test dans les règles pures.** Le tour 7 en avait ajouté un pour le milieu exact. Un test de `phraseDimanche` avec `sansRetard` tiendrait la règle sans base.
4. **« La première version reste » n'est tenue que par un test sur la table.** Mon cas « lundi 10h puis lundi 14h » la montre en jeu : avec `DO UPDATE`, la phrase du dimanche lue à 14h30 devient « encore flou » au lieu de « la sécurité ». Test possible à peu de frais.
5. **La correction de nuit** (mardi 2h) n'a pas de test dans le tour, le rapport le dit. Ma sonde la confirme : même résultat qu'à 20h.
6. **L'ordre des refus** : un `repondu` fautif à une heure interdite reçoit « étiquette changée par un repondu », pas « heure du retrait ». Sans conséquence.
7. **Une ligne de commentaire très longue** : `badges.ts`, l. 323.
8. **Les trois tests de `versions-des-textes.test.ts` partagent une base** : le troisième vérifie les lignes laissées par les deux premiers, et tombe par ricochet quand le premier est cassé (contre-épreuve 5).
9. **Vérifié et juste dans le rapport** :
   - `jourRevele` n'a pas changé et vaut bien le jour de jeu, moins un, à la lecture comme au figeage (`revelation.ts`, l. 122, 674, 1115, 1140) ;
   - aucun fichier partagé n'est touché ;
   - le moteur ne lit pas le côté d'une raison (`portrait.ts`, `classer`).

## Migration : oui

Numéro **0014** dans la copie du lot 3 (`0014-versions-des-textes.sql`), à renuméroter à l'intégration (constat 4). Aucune migration existante n'est modifiée.

## Limites

- **Un incident de session.** Ma première commande a attendu sans fin : la sortie du démarrage de la base passait par un tuyau que le serveur de la base gardait ouvert. Le système l'a mise en arrière-plan au bout de dix minutes. Je l'ai arrêtée avant qu'elle ne lance quoi que ce soit, puis tout relancé au premier plan. Aucune vérification n'a tourné en arrière-plan.
- **Le contrôle a aussi tourné dans la copie relue**, pour lire l'historique git que la sonde n'a pas. La copie est restée sans changement : `git status` identique, toujours sur `05ff158`.
- **Les essais de la sonde utilisaient le `node_modules` de la copie relue**, par le lien demandé. Je n'ai pas vérifié qu'aucun cache n'y a été écrit.
- **Le constat 1 est joué par les fonctions de démarrage de l'ancien code** (`installerBase` de `f876566`), pas par un vrai conteneur ni par Scalingo. Je n'ai pas vérifié comment Scalingo fait se chevaucher les conteneurs.
- **Le refus du sens par le contrôle `repondu`** n'est pas rejoué par ma sonde (arrêté avant par C23). Je le tiens du test du tour et de la contre-épreuve 8.
- **Contre-épreuves du rapport non refaites** : « la garde sur toute réponse en retard » (Hugo, Ugo) ; l'étiquette sans le sens seul, sans la tension seule ; `texteAu` sans versions.
- **Le navigateur n'a tourné qu'une fois** : je ne dis rien du test instable « le joueur inscrit ».
- **Lectures.** Je n'ai pas relu en entier `docs/decisions.md`, `docs/projet.md` ni `docs/vision.md`. J'ai lu D-126 point 5, le paragraphe « Quand » de la règle 20, les six rapports nommés, et le code du tour. Je n'ai rien cherché sous `jeu/textes/` ni dans `docs/`. Le contrôle, lui, lit le lot rangé sous `a-ne-pas-ouvrir` ; je n'ai ouvert aucun de ces fichiers.
- **Rien n'est mesuré** sur le coût de la requête de plus, et rien n'est testé avec de vraies personnes.
- **Le ménage est fait.** La sonde a été comparée à `05ff158` (identique, fichier par fichier), puis effacée. La base est arrêtée et son dossier effacé. Rien n'est commité ni poussé.
- **Mes sorties de travail** sont dans `(scratchpad de la session) rev47/`. Les fichiers de test de mes sondes ont disparu avec la sonde ; leurs scénarios sont décrits plus haut.
