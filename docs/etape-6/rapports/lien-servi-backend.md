<!-- Avis de Back-end, recopié mot pour mot par l'orchestrateur (24 décembre 2026). -->

# Le lien servi, « tant que l'invitant est dans le cercle » : l'avis de Back-end

## 1. La phrase est-elle juste ? Oui.

La nouvelle phrase est juste. L'ancienne, « tant que le cercle existe », était fausse : le lien partait plus tôt, au départ de l'invitant. Ce que j'ai lu (assemblage, lecture seule, aucun test lancé) :

- **Le lien part avec la place de l'invitant.** `0001-tables.sql` l. 193 : `FOREIGN KEY (invitant_membre_id, cercle_id) REFERENCES membre (id, cercle_id) ON DELETE CASCADE`. Pour un lien d'invitation, ces deux colonnes ne sont jamais vides (l. 197 ; refait à l'identique par `0009-demonstration.sql` l. 49-52). La cascade joue donc toujours.
- **La place part au départ comme à l'effacement.** `0001-tables.sql` l. 166 : `membre.joueur_id … ON DELETE CASCADE`. « Quitter » supprime la place. « Tout effacer » supprime le joueur, donc sa place, donc ses liens.
- **Aucune migration ne change cette clé.** J'ai cherché « invitation » dans tout le dossier `migrations/`. Les seules retouches de la table portent sur les contrôles de sorte (0009), une contrainte d'unicité (0006 l. 25) et un déclencheur (0017). Ni la clé ni sa cascade ne changent.
- **Le ménage ne l'efface pas avant.** `menage.ts` l. 62 : il n'efface que `lie_le IS NULL OR sorte = 'createur'`. Les lignes 63-64 (scores) et 87-88 (défis) ne touchent pas à la ligne du lien.
- **Personne ne peut le rouvrir.** `0017-sens-unique-des-liens.sql` l. 37-46 : le ménage ne peut pas remettre l'heure de liaison à vide.
- **Le test va dans le même sens.** `defi-arrete.test.ts` l. 2-3, 142, 155-156 : Thomas quitte le cercle. Aucun lien ne désigne plus Marie, et le défi d'Ugo est parti. Le défi part avec le lien, par la clé de `0007-defi.sql` l. 30.

La seconde moitié de la phrase est juste aussi : « il ne désigne plus personne après l'effacement ou le départ de l'invité ».
- **Départ de l'invité** : `0015-departs.sql` l. 106-107. L'invité et le score sont vidés, l'heure de liaison est mise au 1er janvier 1970. Le lien reste, comme le dit le commentaire l. 89-90.
- **Effacement de l'invité** : `0001-tables.sql` l. 191, `invite_joueur_id … ON DELETE SET NULL`.

## 2. Un cas où il part plus tôt, ou reste plus longtemps ?

Dans la base en service, aucun cas ne contredit la phrase. Cas par cas :

- **Au ménage** : il ne part pas plus tôt (l. 62).
- **« Tout effacer » de l'invitant** : il part aussitôt, par la cascade. C'est conforme à la phrase, puisque l'invitant n'est plus dans le cercle. Le test l. 171-178 (Léa efface tout) le montre seulement de façon indirecte : il compare l'état de Zoé à celui de Marie, sans regarder la table des liens.
- **Départ ou effacement de l'invité** : le lien reste, sans désigner personne. C'est conforme.
- **L'invitant revient dans le cercle** : il a une place neuve, sous un autre identifiant. L'ancien lien est déjà parti et ne revient pas.
- **Le cercle est effacé** : le lien part (`0001-tables.sql` l. 185). Mais un cercle n'est effacé que vide, donc après l'invitant. Rien ne change.
- **Le cercle de démonstration**, pour la personne d'Apple qui relit le jeu, est un cas à part. Quand la dernière vraie personne part ou s'efface, le cercle est rangé avec ses joueurs inventés, l'invitant compris (`0009-demonstration.sql` l. 269-286 et 288-304). Le lien part donc au départ de l'invité, au lieu de rester sans désigner personne. La phrase reste vraie à la lettre : l'invitant inventé quitte le cercle au même instant. À mon avis, une mention dans la carte n'est pas nécessaire.
- **Un cas où il reste plus longtemps : les copies de secours.**
  - Une copie prise avant le départ de l'invitant garde le lien.
  - Si on la restaure, le journal des départs (`0015-departs.sql`, partie 1) refait le départ, et la cascade efface de nouveau le lien.
  - Ce cas relève de la règle générale des sauvegardes, pas de cette ligne.
- **Une durée sans borne.** Tant que l'invitant reste, le lien servi reste, même des années après le départ de l'invité. La phrase le dit honnêtement. La durée elle-même est encore une question ouverte pour l'avocat (D-126, « Laissées ouvertes », la durée de garde d'un lien servi).

Deux précisions facultatives pour la même ligne 413. Elles restent dans le cadre déjà décidé.
- **Un lien jamais servi part aussi avant ses 7 jours** si l'invitant quitte le cercle ou s'efface (même cascade, l. 193). La ligne ne le dit pas. Texte possible : « Lien jamais servi : valable 7 jours ; il part plus tôt si l'invitant quitte le cercle. »
- **Un lien de créateur part à ses 7 jours, servi ou non** (`menage.ts` l. 62). « Lien de créateur : valable 7 jours » le dit déjà. Ajouter « servi ou non » lèverait le doute pour qui lit la phrase sur le lien servi juste avant.

## Décisions touchées

Aucune n'est modifiée.
- Ce contrôle fait la vérification par Back-end que D-126, « À aligner », demandait avant de changer la ligne 413 de `docs/etape-6/donnees.md`.
- Reste à aligner, comme l'auteur le signale : `jeu/src/base/carte.ts` l. 129 dit encore « Servi : tant que le cercle existe ». Je ne l'ai pas lu, ce fichier sort du cadre du brief.

## Limites

- J'ai tout lu, rien lancé. Je n'ai aucun outil d'exécution et la copie est en lecture seule.
- **Le test est plus faible qu'il n'en a l'air.**
  - La l. 155 cherche un lien qui désigne Marie, pas le lien par son identifiant. Elle donnerait 0 même si la ligne restait sans désigner personne.
  - C'est le schéma qui permet de conclure : le départ de Thomas ne vide que les liens qui le désignent, lui (`0015` l. 106-107), pas celui de Marie.
  - Le test couvre un invité provisoire, en plein défi. Le cas courant de la ligne 413 est celui d'un invité devenu membre, et aucun test lu ne le couvre. La clé et sa cascade sont les mêmes : la conclusion tient par le raisonnement, pas par un test.
- **Je n'ai pas lu les fichiers hors du cadre** : `effacement.ts`, `routes/quitter.ts`, `restauration.ts`, `carte.ts`.
  - Ma conclusion repose sur les clés de la base. Celles-ci s'appliquent quel que soit le chemin du code.
  - Je n'ai pas vérifié l'ordre entre le rejeu des liens (D-126 point d) et le rejeu des départs après une restauration.
- **Une remarque pour Juridique, hors question.** Quand un joueur provisoire qui n'est pas membre est effacé, son lien perd l'invité, mais l'heure de liaison réelle reste (l. 191). Elle n'est pas ramenée au 1er janvier 1970 comme au départ d'un membre. Le compte qu'elle permettrait de rapprocher n'existe plus, et le risque me paraît faible. Je n'ai pas vérifié l'ordre des cascades quand le joueur effacé était membre.
- Aucun point à tester avec de vraies personnes : c'est une question de schéma, pas de comportement.

Fichiers lus :
- `jeu/src/base/migrations/0001-tables.sql`
- `jeu/src/base/migrations/0002-cloisonnement.sql`
- `jeu/src/base/migrations/0009-demonstration.sql`
- `jeu/src/base/migrations/0015-departs.sql`
- `jeu/src/base/migrations/0017-sens-unique-des-liens.sql`
- `jeu/src/base/menage.ts`
- `jeu/tests/socle/defi-arrete.test.ts`
- `docs/etape-6/donnees.md` (l. 413)
- `docs/etape-6/rapports/donnees-d126-construit.md`
