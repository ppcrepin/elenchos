<!-- Rapport de l'auteur, recopié mot pour mot par l'orchestrateur (26 décembre 2026). -->

# La raison écrite, lot 3 : les corrections après la seconde revue, le rapport de l'auteur

## En bref

Les corrections demandées sont faites, D-167 point 3 compris. Tous les tests passent.

- Commit `041a9b2d` sur la branche `worktree-agent-a6cae35eec7c9b003`, après `5070edd9`. Rien n'est poussé.
- Le fichier reste dans `jeu/src/base/brouillons/`.
- Fichiers modifiés, sous `.claude/worktrees/agent-a6cae35eec7c9b003/jeu/` :
  - `src/base/brouillons/0023-raison-ecrite.sql`
  - `src/base/brouillons/raison-ecrite.ts`
  - `tests/socle/raison-ecrite-base.test.ts`
  - `tests/socle/raison-ecrite-brouillon-sans-base.test.ts`

## La trace dans le cercle de démonstration (D-167 point 3)

**Ce que fait le code.** Au moment où la phrase est écrite, la base regarde les cercles de l'auteur.
- Il est membre d'au moins un cercle qui n'est pas de démonstration : la ligne de trace s'écrit. Un seul vrai cercle suffit, même s'il est encore dans son cercle de démonstration.
- Tous ses cercles sont de démonstration (ou il n'en a aucun) : pas de ligne.
- La marque du compte n'entre jamais en compte : seule la marque du cercle compte.

**Une phrase montrée dans plusieurs cercles.** Une réponse vaut pour tous les cercles de son auteur, et sa phrase aussi. La ligne est donc due dès qu'un de ces cercles est un vrai cercle.

**Le relecteur qui part vers un vrai cercle.** Une phrase écrite sans ligne le dit, par une nouvelle colonne de la phrase (`sans_trace`). La règle de lecture ne la montre alors jamais à un proche.
- C'est le cas d'un relecteur qui quitte son cercle de démonstration et rejoint un vrai cercle avant la fermeture du texte.
- Ses nouveaux proches voient sa réponse et la marque, jamais la phrase. « Signaler » répond « introuvable ».
- Lui la lit toujours.

**Les deux voies, et ma recommandation : la phrase n'est jamais montrée. C'est celle que j'ai construite.**
- Elle est la plus simple : une colonne et une condition dans la règle de lecture.
- Elle est la plus sûre : la règle de lecture la garantit dans les deux modes. Même un cercle rejoint au même instant, dans une autre transaction, ne peut rien montrer.
- L'autre voie, écrire la ligne au moment où il rejoint le cercle, est plus lourde. Seul le serveur sait chiffrer la trace : il faudrait le faire à chaque entrée dans un cercle, par toutes les routes d'entrée. Une route qui l'oublie laisserait une phrase montrée sans ligne.
- Le prix : au plus une phrase, sur deux jours, que ses nouveaux proches ne voient pas.

**Les trois tests de D-167 point 3, dans les deux modes :**
- Le même compte de relecteur n'a pas de ligne dans son cercle de démonstration et en a une dans un vrai cercle. Son nouveau proche lit la seconde phrase, pas la première.
- Le relecteur qui quitte son cercle de démonstration et rejoint un vrai cercle à midi : sa phrase n'y est jamais montrée, et elle n'a pas de ligne.
- Les joueurs inventés (`demonstration_ecrire`) n'ont jamais de ligne.

**L'en-tête dit aussi** que l'exception repose sur la garde du cercle de démonstration : aucune invitation n'en part, et aucun compte existant n'y entre. Si cette garde est levée, D-167 se relit.

## Les autres corrections

**A1, le jour du retrait ne recule plus.** Une fois la clé de l'auteur prise, le jour du retrait est le plus tardif de deux dates : aujourd'hui, et son dernier retrait.
- Nouveau test : le signalement de jeudi passe le premier, celui parti mercredi à 23h59 passe ensuite.
- J'ai vérifié que ce test échoue sans la correction, sur le refus « sens unique » (EL061) que la revue avait trouvé.
- Le test des trois signalements simultanés ne dépend plus de l'ordre d'arrivée.

**A2, le cœur du retrait.** Il refuse tout appelant dont le module d'entrée n'est pas le module interne (EL068). Les deux portes posent ce module juste avant l'appel. Testé :
- mode repli : refus EL068 ;
- mode rôles : refus 42501 ;
- rien ne part.

**A3, le test du journal de PostgreSQL.** Il exige d'abord trois refus que la suite provoque, avant de chercher les chiffrés. Sans la variable `JOURNAL_DE_POSTGRES`, le test est **sauté**, et la sortie le dit : « SAUTÉ : JOURNAL_DE_POSTGRES absent ».

**A4, l'attente de verrou.** Elle ne compte que les sessions de la même base que bloque la connexion qui tient le verrou.

**A5, deux points :**
- la forme de la trace (69 octets) est écrite en tête comme une condition de sortie du brouillon : son chiffrement est construit d'abord, puis la contrainte et le commentaire sont confirmés ;
- au rejeu, l'erreur de clé étrangère est attrapée et devient un refus fixe (EL067). En pratique, cette branche ne peut pas être atteinte : le rejeu n'écrit que si la marque existe, et la marque garantit la réponse, donc le texte. La phrase de l'en-tête est nuancée en conséquence.

**C3.** Le rejeu donne le rang de la ligne qui diverge, jamais ses identifiants : « à la ligne 4 sur 6 : rien n'est rejoué ». Testé.

**C5.** Le cœur du retrait refuse aussi en EL072 si une ligne du journal existe déjà avec une autre valeur de « qui l'a fait partir ». Testé : la phrase reste.

**B4.** Le ménage ne lit plus que les deux clés du retrait.

**C6.** La sonde de détection du point de sauvegarde est devenue un test (cinq cas). Le tour du compteur lui-même est écrit « vérifié à la main ».

**B3 et C1.** Notés en tête pour la procédure :
- le fichier « qui masque qui » se détruit après la restauration ;
- un masque levé depuis la copie revient avec elle ;
- avec en plus, sous C3, ce que veut dire un refus EL072 et quoi faire.

Comme demandé, B1, B2 et C4 ne sont pas codés.

## Contrôles

- Tests de la base : 47 sur 47, deux passes, dans les deux modes.
  - Serveur PostgreSQL 16 à mon nom (un dossier temporaire), port 54461, libre vérifié avant le démarrage.
  - Avec le journal fourni : rien de la phrase ni des chiffrés n'y figure.
  - Une troisième passe sans la variable : 46 réussis, 1 sauté (le test du journal).
- Les deux vérifications de types : 0.
- `npm run -s controle` : OK.
- Tests sans base : 255 sur 255.
- Règles : 113 sur 113.
- 0015 intacte : `a7e0ce33…e8ea11`.
- Le serveur est arrêté et son dossier effacé.
- Migration en ligne : non.

## Décisions antérieures touchées

- D-167 est appliquée. Elle renverse ma correction 1.1 pour la seule phrase écrite sans vrai cercle.
- D-158 point 2 et D-161 tiennent.

## Limites

- La colonne `sans_trace` est un choix de construction : à confirmer par Juridique (D-167 point 3) et à relire par la revue de code.
- Le cas « aucun cercle du tout » est traité comme le cercle de démonstration : pas de ligne, phrase jamais montrée. D-167 ne le nomme pas.
- Le contrôle du journal vaut pour les réglages par défaut de PostgreSQL, pas pour ceux de l'hébergeur.
