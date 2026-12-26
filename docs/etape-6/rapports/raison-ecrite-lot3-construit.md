<!-- Rapport de l'auteur, recopié mot pour mot par l'orchestrateur (26 décembre 2026). -->

# La raison écrite, lot 3 : la base en brouillon, le rapport de l'auteur

**Branche** `worktree-agent-a6cae35eec7c9b003`. **Commit** `9b7f2740`, sur `9d62615e`. Rien poussé, rien fusionné. Migration en ligne : non.

## Réponse au brief

Le brouillon est construit et testé. Il reste hors du dossier des migrations. Aucun fichier existant ne change.

**Fichiers ajoutés** (sous `.claude/worktrees/agent-a6cae35eec7c9b003/jeu/`) :
- `src/base/brouillons/0023-raison-ecrite.sql` : le brouillon de migration. Le numéro est provisoire. Il contient :
  - 9 tables, toutes avec un cloisonnement forcé ;
  - les déclencheurs « sens unique » ;
  - une seule fonction pour écrire ;
  - deux portes pour retirer une phrase (« Signaler », « Effacer ma phrase ») autour d'un même cœur ;
  - le rejeu du journal des retraits, la purge de la trace, la phrase du cercle de démonstration.
- `src/base/brouillons/raison-ecrite.ts` : les droits par rôle, la carte des données, les lignes du ménage, la constante de garde de la phrase, les trois réglages des retraits et le journal des retraits pour la restauration (lire, vérifier, rejouer, contrôler). Son en-tête dit où va chaque morceau à la fusion. Rien en service ne l'importe.
- `tests/socle/aides-raison-ecrite.ts` : joue le brouillon explicitement, après les 22 migrations, puis applique les droits.
- `tests/socle/raison-ecrite-base.test.ts` : 34 tests, dans les deux modes (rôles et repli). Ils comprennent une vraie sauvegarde et une vraie restauration avec `pg_dump` et `pg_restore`.
- `tests/socle/raison-ecrite-brouillon-sans-base.test.ts` : 5 tests sans base.

**Le lanceur ne lit jamais le brouillon.** `migrations.ts` ne lit que `src/base/migrations`, sans ses sous-dossiers. Un test le vérifie : 22 migrations, aucune ne parle de la raison écrite.

**Les retraits.** Le seuil (3), la fenêtre (90 jours glissants) et la durée (30 jours) sont des réglages. Ils sont lus dans l'environnement, passés à chaque appel et bornés par la base. La garde de la phrase est une constante, réglée sur « tant que le compte existe ». La garde courte existe et reste éteinte.

## Ce que les avocats (D-157) ont changé

1. **La trace d'un an.** C'est une table à part. Elle garde une ligne par phrase montrée au cercle, écrite dans la même transaction que la phrase. Elle contient un numéro tiré au hasard, le jour en clair (pour le ménage) et 69 octets chiffrés (l'empreinte d'identifiant et l'heure à la seconde). Il n'y a ni texte, ni position, ni cercle, ni adresse IP. Ni « Tout effacer », ni un retrait, ni « Effacer ma phrase » ne la touchent. Le ménage l'efface au bout d'un an. Aucune ligne n'est écrite pour une phrase en retard ni dans le cercle de démonstration. Aucun rôle du jeu ne la lit ; le propriétaire seul la lit. Tout cela est testé.
2. **Pas de colonne « motif ».**
3. **Aucune lecture d'une phrase avant son effacement.** La phrase est effacée dans la transaction du retrait, sans état intermédiaire. Le ménage ne voit que les deux clés de la phrase, jamais son texte chiffré.
4. **Garde de la phrase** : tant que le compte existe. La constante reste, éteinte.
5. **« Effacer ma phrase »** passe par le même cœur et le même journal que le retrait. Elle ne compte pas vers la suspension et ne donne pas d'annonce.
6. Le brouillon reste hors du dossier des migrations.

## Ce que les trois points de D-158 ont changé

1. **« Effacer ma phrase »** : la marque et le journal gagnent une colonne `retiree_par`. Elle vaut `lecteur`, `auteur_avant_revelation` ou `auteur_apres_revelation`. La révélation, c'est 18h le lendemain du texte. Ce n'est pas un motif : la colonne dit qui, jamais lequel des lecteurs. Seul `lecteur` compte vers la suspension. Après un effacement, une nouvelle phrase pour ce texte est refusée (testé). La borne est en paramètre : `toujours` par défaut, comme l'a choisi Game design ; `apres_revelation` reste possible, à retirer à la revue.
2. **La trace se retire facilement.** Elle tient d'un bloc, à la fin du fichier, marqué « [TRACE] ». Hors de ce bloc, seules quelques lignes marquées la nomment, dans la fonction d'écriture et dans le module TypeScript. Un test le garde. J'ai aussi joué le brouillon sans la trace : 87 lignes en moins, la migration passe, plus aucun objet de trace.
3. **Un seul lecteur** : mon lot ne touche pas à la lecture des réponses. C'est donc pour le lot 4. Côté base, un test vérifie ce que la revue demandait en troisième verrou : la marque se lit partout où se lit la réponse du jour. Il porte sur chaque joueur et plusieurs heures, avec un masque, l'affichage coupé et des retraits, ainsi que pour le ménage.

## Écarts au plan, et pourquoi

- **On n'écrit que par une seule fonction de la base.** Aucun joueur n'écrit directement dans les tables. Sinon, rien ne garantissait la trace dans la même transaction, dans les deux modes.
- **L'accord aux règles est une table à part** (D-154 point 9). Elle ne garde que la version et le jour.
- **Démonstration** : une fonction nouvelle, pour ne toucher à aucune migration existante.
- **Une suspension remet le compte à zéro** : chaque retrait garde le jour de la suspension à laquelle il a compté.
- **Un contrôle ajouté, trouvé par les tests.** Dans une fonction qui s'exécute avec les droits du propriétaire, le module de l'appelant n'est plus lisible directement en mode rôles. J'ai ajouté une petite fonction qui le lit dans le réglage `role` (vérifié sur PostgreSQL 16). Les migrations existantes s'appuient seulement sur le droit d'exécuter ; les miennes vérifient aussi l'appelant en mode repli.
- **Les refus** ont dix codes nouveaux, de EL061 à EL070. Leurs messages sont fixes, sans valeur. Ils passent avant les contraintes, qui recopieraient des identifiants.
- **Une seule clé de verrou nouvelle**, « ecrite: » suivie de l'auteur. L'ordre tient avec celui de « Tout effacer ».
- **Pas fait** : le rejeu des masques et de l'affichage coupé après une restauration (plan, 2.4, dernier point).

## Ce qui attend

- **Le choix du porteur** (D-158 point 8), avant que le brouillon entre au dossier des migrations. S'il dit non, on retire le bloc « [TRACE] ».
- **D-158 point 3 n'est pas dans le brouillon** : le total annuel des retraits et des suspensions. Le journal des retraits est purgé après 90 jours ; il ne peut pas servir à ce total. Les totaux par jour des refus par motif (point 6) n'y sont pas non plus.
- **Lot 7** : le format chiffré de la trace est proposé, à confirmer.
- **Lot 1** : le moteur doit lire `retiree_par`. Effacée par l'auteur avant la révélation, sa réponse compte comme une réponse sans phrase pour le jumeau, et sa carte n'est jamais échangée.
- **Lot 4** : le lecteur unique. Les routes doivent écrire la réponse et la phrase sans point de sauvegarde (SAVEPOINT). Elles doivent ignorer un doublon (`ON CONFLICT DO NOTHING`) pour les masques, l'affichage coupé et l'accord.
- **Juridique** : ce que garde le journal de Scalingo, non vérifié (je n'y ai pas accès).
- **UX** : le mot de la fiche, « effacée » ou « retirée ».
- **La fusion** : le numéro, puis les ajouts dans `DROITS`, `CARTE`, `COLONNES_JOUEUR`, `ECHEANCES`, `restauration.ts`, `config.ts` et le LISEZMOI.

## Contrôles

- Les deux vérifications de types : 0.
- `npm run -s controle` : 0, « Contrôle : OK ». Sortie dans `(scratchpad) backend-lot3-controle.txt`.
- Tests sans base : 254 sur 254. Tests des règles : 113 sur 113.
- Mes tests avec base : 34 sur 34, sur PostgreSQL 16 local, serveur arrêté ensuite. Le traceur de phrase est absent du journal de PostgreSQL. Sorties dans `(scratchpad) backend-lot3-tests.txt`.
- `0015-departs.sql` : `a7e0ce33e5b0866b67f74862a32d3dfd4aeda8138c481654de5c9f9b41e8ea11`, inchangé. Aucune migration en service n'est modifiée.

## Décisions antérieures touchées

Aucune n'est modifiée. Le brouillon applique D-153 point 1, D-154, D-157, et D-158 points 2, 3 et 5. La trace qui survit à « Tout effacer » touche D-079 point 2 et D-142 point 2. C'est la question de D-158 point 8 : la trace n'est construite que sur la branche.

## Limites

- Testé seulement sur PostgreSQL 16 local. Je n'ai pas vérifié la version de Scalingo.
- Les tests de simultanéité lancent des appels en parallèle. Ce n'est pas une preuve pour tous les entrelacements.
- En mode repli, la protection ne tient qu'aux règles de lignes. Une connexion du propriétaire peut se déclarer module interne. C'est la limite connue de ce mode.
- Dans les tests, la trace est faite d'octets au hasard. Le vrai chiffrement est le travail du lot 7.
- Une restauration perd les lignes de trace écrites après la copie. Elles ne sont pas rejouées.
- Je n'ai pas relancé les autres tests avec base du dépôt : ils ne jouent pas le brouillon.
- Erreur de ma part, réparée. J'avais d'abord écrit par-dessus `tests/socle/raison-ecrite-sans-base.test.ts`, le fichier du lot 2. Je l'ai remis tel quel depuis la branche avant le commit ; le commit ne le touche pas.
- PostgreSQL refuse de tourner en root et ne peut pas lire le dossier de travail. Ses données étaient donc dans `un dossier temporaire du système`, supprimé à la fin.
- J'ai installé les dépendances (`npm ci`) dans le worktree ; git les ignore.
- De D-158, j'ai lu l'entrée ; de la revue du lot 1, la section demandée. Je n'ai pas relu toutes les sources.
