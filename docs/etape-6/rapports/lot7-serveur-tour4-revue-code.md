<!-- *Recopié par l'orchestrateur.*, recopié mot pour mot par l'orchestrateur (24 décembre 2026). -->

# Lot 7 serveur, quatrième tour : la revue de code

Branche `worktree-agent-a965df2bf9248881a`, de `18e0c5f` (exclu) à `d9a91ab`, huit commits. Rien n'a été commité ni poussé. La copie est propre sur `d9a91ab` ; seul reste le lien `jeu/node_modules`, non suivi, qui existait déjà.

## Verdict

**OK avec corrections.** Les quatre constats du troisième tour sont corrigés, et les mots de Juridique sont posés au mot près. Rien de bloquant pour fusionner. Quatre corrections restent à faire :

- le dernier geste de la restauration efface tout cercle vide si sa liste est vide ou fausse, et rien ne l'en garde (constat 1) ;
- la phrase du contrat sur l'annonce « après son accord » n'est vraie que 7 jours (constat 2) ;
- la précision `introuvable` est nécessaire dans le contrat (constat 3) ;
- la note de mise en ligne doit suivre 6.4 avant toute mise en ligne (constat 4).

## Les vérifications

| Vérification | Résultat |
|---|---|
| `tsc -p tsconfig.json` | 0 |
| `tsc -p tsconfig.interface.json` | 0 |
| `npm run -s controle` | 0 (« Contrôle : OK ») |
| `npm run -s build`, sans variable | 0 ; 202 tests sur 202, 13 suites |
| `npm run -s build`, avec `IGNORER_HORAIRES=oui` | 0 ; 202 sur 202 |
| Tout le socle, PostgreSQL 16.15 jetable au port 55013 | 841 sur 841, 117 suites, 289 blocs, 0 échec, 221 secondes |
| Nettoyage | base arrêtée, son dossier effacé, aucun processus restant, fichier de sonde retiré |

- Les deux modes tournent dans la même commande, `npm run -s test:socle` : chaque suite avec base se joue une fois en « roles », une fois en « repli ». Il n'y a pas de lancement séparé par mode.
- Mes chiffres sont ceux de l'auteur : 841 et 202.
- Le démarrage de la base a tourné comme tâche de fond de l'outil, suivie jusqu'à sa fin.

## Les contre-épreuves

Chacune casse le code, lance les tests visés, puis rend le fichier à l'identique.

| Sujet | Mutation | Résultat |
|---|---|---|
| Interrupteur | `EFFACER_LES_CERCLES_VIDES` mis à `true`, puis `npm run -s build` | détectée : la fabrication sort en 1, 201 sur 202, le test de l'interrupteur échoue |
| Message d'arrivée | sans le filtre d'Apple | détectée : 6 échecs (par Apple, l'accord, la course ; deux modes) |
| Message d'arrivée | sans le filtre du web | détectée : 6 échecs (par le web, l'accord, la course ; deux modes) |
| Message d'arrivée | le filtre d'Apple refuse tout le monde | détectée : 8 échecs, dont deux dans les tests des cercles (le joueur normal ne reçoit plus) |
| Message d'arrivée | la fonction lit l'accord périmé seul, sans la marque | détectée : 16 échecs, dont le témoin Lea |
| « Tout effacer » | la table des « déjà vu » sans suppression en cascade | détectée : 2 échecs, le seul test de Bruno, dans les deux modes |
| Restauration | le dernier geste sans la condition « absent de la liste » | détectée : 2 échecs (« Témoin » effacé aussi) |
| Export | un mot changé dans la phrase de `lire_ce_fichier` | détectée : 2 échecs |

Deux sondes montées par le relecteur, sur une base inventée, dans les deux modes :

- **La liste des cercles lue sous un autre module, puis passée au dernier geste** : constat 1.
- **Les droits d'un ancien serveur** (sans le journal des départs ni les deux fonctions), en mode « roles ». « Quitter » répond 500 et la place reste. Le ménage échoue (42501). « Tout effacer » répond 500 : les places sont parties, le compte reste, aucun journal n'est écrit. Les droits rétablis, le « Tout effacer » redemandé aboutit. C'est ce que dit 6.4.

## Réponses aux huit points

**1. La restauration.**
- La logique est juste quand la liste est juste. Je n'ai trouvé aucun cas où un cercle encore en service est effacé à tort avec une liste complète.
  - Un cercle créé après la copie n'est pas dans la copie : le geste ne le voit pas.
  - Un cercle de démonstration garde ses joueurs inventés : il n'est jamais « sans membre ». La base le range elle-même au départ de sa dernière vraie personne, rejeu compris. Lu dans le code, pas essayé.
  - Un cercle vide encore en service est dans la liste : il reste. Le test le prouve.
  - Un cercle disparu qui a encore un membre reste aussi.
- **Le geste n'est pas assez gardé.** Une liste vide ou partielle efface pour de bon des cercles encore en service. Reproduit : constat 1.
  - La lecture rend une liste vide, sans erreur, sous le propriétaire, dans les deux modes. Or le propriétaire est le rôle de l'autre lecture du même geste 1.
  - En mode « repli », elle rend une liste vide sous tous les modules sauf le ménage. En mode « roles », trois modules sont refusés (42501), le jeu rend une liste vide.
  - Si la lecture échoue pour de bon (base perdue), rien ne dit à l'opérateur de sauter le dernier geste.
  - Le dégât est borné aux cercles sans membre : aucune place de joueur ne part. Mais leur histoire part, titres passés compris, ce que le porteur s'est réservé.

**2. L'interrupteur.** Tenu. Le test est dans `npm run build` (le motif `*-sans-base.test.ts` le prend). Mis à `true`, la fabrication échoue. Chaque fichier de test tourne dans son propre processus : aucune bascule d'un autre test ne le fausse.

**3. Le message d'arrivée.**
- **Entre Apple et le web** : pas de trou réel. Les deux requêtes portent le même filtre. Elles le lisent chacune de son côté, à quelques millisecondes d'écart. Un accord validé entre les deux donne un message par une seule voie, ce qui est légitime. Une marque posée entre les deux donne au plus un message, une fois.
- **La course avec l'accord** : elle tombe du côté sûr. Le déclencheur de l'accord efface la marque dans sa transaction. La fonction ne prend aucun verrou : elle n'attend pas l'accord, et ne voit que ce qui est validé. Le test de Noe est réel et la mutation le fait échouer.
- **Le joueur normal** : pas de régression. Les tests des cercles échouent si le filtre refuse tout le monde. Lea prouve qu'un accord périmé seul ne coupe rien.
- Un effet que personne n'a vu : constat 2.

**4. « Tout effacer » et la marque.** Le test est réel. Il vérifie d'abord que la marque existe, passe par la vraie route, puis lit la base en administrateur. Sans la cascade, il échoue seul parmi les 26 tests du fichier.

**5. Les mots.** Comparés par programme aux citations de Juridique : `lire_ce_fichier` (dans le code et dans le test), 2.3 et 2.7 sont identiques au caractère près.
- **La précision est nécessaire.** Le contrat est ce que lisent les écrans. La phrase « Si l'accord est à jour, la route n'écrit rien » ne dit pas la réponse. La phrase suivante dit `introuvable` pour les autres cas : le lecteur en déduit que celui-ci répond autre chose. Or ce cas arrive tout seul, quand l'accord est donné sur un autre appareil au même instant. Constat 3.

**6. `DECISIONS-TECHNIQUES.md` 6.4.**
- **Exact.** Chaque démarrage retire bien les droits sur toutes les tables et toutes les fonctions. La migration de « Quitter » n'ajoute ni table ni fonction. Ma sonde confirme le ménage, « Quitter » et « Tout effacer » à moitié fait.
- **Pas suffisant seul pour la mise en ligne.** Le porteur suit la note de mise en ligne, que l'auteur n'a pas touchée. Il manque aussi le signe qui dit que le remède est à appliquer. Constat 4.

**7. La migration 0015.**
- L'empreinte est le SHA-256 du fichier entier, commentaires compris, rangée par numéro. Les trois commits qui touchent ses commentaires la changent donc trois fois.
- Une base qui a joué une version antérieure de 0015 refuse le nouveau serveur : « migration déjà jouée, modifiée depuis ». Oui, une base d'essai existante peut la refuser. Lu dans le code, pas essayé.
- Le risque réel est faible. Ni `main` ni `mise-en-ligne` ne contiennent 0013 à 0015 : leurs migrations s'arrêtent à 0012. Les tests créent un schéma neuf et le détruisent. Seule une base gardée, lancée à la main depuis cette branche, serait touchée. Le remède : la supprimer et la recréer, jamais retoucher la table des migrations.
- Ce que cela impose : après la fusion et la première installation, ce fichier ne bouge plus, même d'une virgule en commentaire. Les consignes d'exploitation écrites dans ses commentaires ne pourront plus être corrigées là.

**8. Ce que l'auteur n'a pas vu** : les constats 1 et 2, et les remarques.

## Les constats

### Bloquant

Aucun.

### À corriger

**1. Le dernier geste de la restauration efface tous les cercles vides si sa liste est vide ou fausse.**
- Lieu : `jeu/src/serveur/restauration.ts`, `lireLesCerclesEnService` et `effacerLesCerclesDisparus` ; `jeu/src/base/LISEZMOI.md`, « Restaurer une sauvegarde ».
- Reproduit, dans les deux modes. « Témoin » est vide et en service, l'interrupteur éteint. La liste est lue sous le propriétaire : zéro cercle, sans erreur. Passée au dernier geste, elle fait effacer « Témoin ».
- L'erreur est facile à faire : le geste 1 compte deux lectures, l'une sous le propriétaire, l'autre sous le ménage.
- Le geste efface alors, pour de bon, ce que l'interrupteur garde pour le porteur (D-102 point 3, D-115 point A).
- Le geste tourne aussi sur une base qui n'a pas été restaurée : rien ne le distingue.
- Aucun outil ne l'appelle encore. La garde doit être là avant que l'outil et le pas-à-pas existent.
- Correction proposée :
  - la lecture vérifie qu'elle tourne sous le ménage, et lève une erreur sinon ;
  - le dernier geste refuse une liste vide, sauf demande expresse ;
  - il rend les numéros visés avant d'effacer (un passage à blanc), et n'efface que sur cette liste confirmée ;
  - le LISEZMOI dit : si le geste 1 n'a pas pu être fait, on ne lance pas le dernier geste ;
  - un test par garde.
- En option, pour réduire encore le dégât possible : ne viser que les cercles qui avaient un membre dans la copie avant les rejeux. On n'y perd rien : interrupteur éteint, un cercle déjà vide n'a pas pu être effacé en service.

**2. Passé 7 jours, l'invitant qui a refusé la carte ne voit ni le message ni l'annonce.**
- Lieu : `jeu/CONTRAT.md`, 2.3 ; `jeu/src/base/menage.ts`, l. 63 à 64 ; `jeu/src/serveur/routes/cercles.ts`, l. 510.
- Le contrat dit : « L'annonce d'arrivée reste dans `Etat.annonces` et s'affiche à l'écran après son accord ».
- Or l'annonce n'est servie que tant que le score existe. Le ménage efface le score 7 jours après la liaison du lien. Le miroir part avec lui.
- Un invitant qui accepte la carte au huitième jour n'a donc rien : pas de message, pas d'annonce, pas de miroir.
- L'avis de Juridique (« perdu comme message, pas comme information ») repose sur cette annonce. Il supposait une borne de 12 mois, sans l'avoir vérifiée.
- Avant ce tour, le message partait quand même : la perte est nouvelle.
- Correction proposée : faire confirmer par Juridique et Game design que cette perte est acceptée. Puis ajouter au contrat, hors des mots de Juridique ou avec son accord : « tant que le score est gardé, soit 7 jours après la liaison du lien (2.4) ».

**3. Le contrat ne dit pas ce que répond la route quand l'accord est à jour.**
- Lieu : `jeu/CONTRAT.md`, 2.3 ; `jeu/src/serveur/routes/reglages.ts`, l. 107 à 115.
- La route répond `introuvable` dans ce cas aussi, et quand `cercle` n'est pas nul.
- Sans cette précision, l'écran peut prendre `introuvable` pour une panne.
- Correction proposée : une phrase technique après celles de Juridique, sans toucher aux siennes. Par exemple : « Dans tous ces cas sauf le dernier, la route répond `introuvable` ; l'écran n'en fait rien. » À valider par Cohérence.

**4. La note de mise en ligne ne dit pas encore ce que dit 6.4.**
- Lieu : `docs/etape-6/sortie/note-mise-en-ligne.md` (non touchée, l'auteur le signale) ; `jeu/DECISIONS-TECHNIQUES.md`, 6.4.
- Le porteur suit la note, pas 6.4. Sans elle, le remède n'est pas appliqué.
- 6.4 ne dit pas à quoi on reconnaît la panne. Les signes existent : « envoi interrompu » au journal, des erreurs 500 sur « Quitter », le ménage en échec.
- 6.4 ne dit pas non plus que l'ancien serveur, seul après un retour arrière, envoie le message à qui a refusé la carte et à qui n'a plus de cercle. La revue du troisième tour l'avait écrit.
- Correction proposée : reporter dans la note ce qui casse et le remède, avec ces signes. Ajouter la phrase sur les messages de l'ancien serveur. À faire avant la mise en ligne de « Quitter ».

### Remarques

- **Le geste 1 se fait en deux lectures, sous deux rôles, donc à deux instants.** Un « Tout effacer » tombé entre les deux peut refaire le cas d'Eve et de Quentin. Le LISEZMOI ne dit pas de couper le jeu avant le geste 1. À écrire dans le pas-à-pas.
- **« Tout effacer » à moitié fait ne laisse aucune trace.** Les places sont parties sans ligne au journal des départs. Une restauration faite à ce moment ramènerait le joueur dans ses cercles. Cas très étroit ; 6.4 dit déjà que le joueur redemande.
- **Le filtre est lu deux fois, une par voie.** Une seule lecture pour Apple et le web donnerait toujours la même réponse aux deux. Sans urgence.
- **Les tests du message d'arrivée appellent `noter` et `envoyer` directement**, comme ceux des cercles. Le chemin de la route jusqu'à l'envoi n'a pas changé, mais il n'est pas rejoué avec le filtre.
- **Ces quatre tests s'enchaînent** : le deuxième lit ce que le premier a fait. Si le premier échoue, les suivants trompent.
- **La branche a 156 commits de retard sur `main`** et ses numéros de migration croisent ceux du lot 3. La fusion renumérote : déjà dit au troisième tour.
- **À inscrire au journal des décisions**, comme l'auteur le liste : D-029, D-117 points 7 a et 7 c, D-115.

## Ce qui n'a pas été vérifié

- L'ancien code réellement lancé : j'ai seulement appliqué ses droits. Le tableau de l'auteur n'est donc recoupé que pour « Quitter », le ménage et « Tout effacer ».
- « Emporter mes données » et les deux messages sous les anciens droits : non essayés.
- Le refus d'une base qui a joué l'ancienne 0015 : lu dans le code.
- Une restauration avec un cercle de démonstration : raisonnée, pas jouée.
- Que l'hébergeur lance bien `npm run build` à l'installation : non vu d'ici.
- Les écrans, les tests du navigateur, la fusion avec `main` et avec le lot 3.
- Les commits un par un : seul l'état final a tourné.
- Second regard, pas regard indépendant.

## Migration : oui

Aucun fichier nouveau. `0015-departs.sql` change en commentaires seulement, vérifié ligne par ligne. Son empreinte change. Aucune base installée depuis `main` ou `mise-en-ligne` ne l'a jouée.
