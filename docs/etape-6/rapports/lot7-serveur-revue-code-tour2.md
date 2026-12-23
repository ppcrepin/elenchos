# Revue de code du lot 7 serveur, second tour

*Recopié par l'orchestrateur, à la main (le script de recopie a échoué), d'après le rapport du relecteur. Les chemins de la machine sont retirés.*

Branche `worktree-agent-a965df2bf9248881a`, de `4be8231` (exclu) à `085648b`, 14 commits. Rien n'a été modifié, commité ni poussé dans le dépôt.

## Verdict

**OK avec corrections.** Les verrous, la migration et le ménage tiennent, et les 771 tests passent. Deux corrections sont à faire avant toute mise en ligne : le rejeu des départs fait repartir un joueur revenu (constat 1, reproduit), et les mots du fichier emporté sont ceux que D-115 point 13 écarte comme faux (constat 2).

## Ce qui a tourné

Copie détachée de `085648b`, PostgreSQL 16 jetable au port 55007. Sorties dans le scratchpad de la session (`revue2-lot7s/`).

| Vérification | Résultat |
|---|---|
| `tsc -p tsconfig.json` | 0 |
| `tsc -p tsconfig.interface.json` | 0 |
| `npm run -s controle` | 0 |
| `npm run -s build` | 201 sur 201 |
| Tout le socle, modes « roles » et « repli » | 771 sur 771, 97 suites |
| Épreuve : parti, revenu, copie prise après le retour, restauration, rejeu | défaut reproduit, deux modes |
| Contre-épreuve M1 : les deux relectures des envois retenus sans la condition du cercle | **non détectée** (50 tests passent) |
| Contre-épreuve M2 : 35 jours devenus 30 | détectée (4 échecs) |
| Contre-épreuve M3 : « Tout effacer » sans la relecture de ses cercles après le verrou du joueur | **non détectée** (117 tests passent) |
| Contre-épreuve M4 : le rejeu remet au journal la ligne d'un joueur effacé | détectée (2 échecs) |
| Nettoyage | base arrêtée, son dossier effacé, copie retirée, dépôt propre |

Deux commandes ont tourné comme tâches de fond de l'outil, suivies jusqu'à leur fin : le démarrage de la base et le socle. Aucun processus ne reste.

## Constats

### 1. Haute : après une restauration, le rejeu fait repartir un joueur qui était revenu dans le cercle

- **Lieu :** `jeu/src/serveur/restauration.ts`, `rejouerLesDeparts` (l. 61 à 70), et `partir` dans `routes/quitter.ts`.
- **Ce qui arrive.** Le rejeu refait chaque départ du journal si le joueur est membre du cercle restauré. Il ne compare aucune date.
  - Hugo quitte « Amis », puis y revient par un nouveau lien.
  - Une copie est prise après son retour, puis restaurée dans les 35 jours.
  - Le rejeu le sort du cercle : `refaits: 1`, sa place a disparu, dans les deux modes.
  - Sa nouvelle place, ses cartes et ses tempéraments de ce cercle sont perdus pour de bon. Si c'était son seul cercle, Le Mesuré et Le Tranché partent aussi, et le cercle peut être effacé.
- **Limite de la preuve.** Le retour est joué par l'aide `entrer` des tests, pas par la vraie route.
- **Test manquant.** Le test de restauration ne joue aucun retour.
- **Correction proposée.** Ne refaire un départ que si la place restaurée date d'avant lui : comparer `membre.arrive_le` (jour à Paris) à `parti_le`.
  - Le jour seul laisse un cas ambigu : parti et revenu le même jour. Il faut soit garder l'heure du départ au journal, soit choisir un côté et l'écrire.
  - Garder l'heure ajoute une donnée : à faire juger par Juridique.
  - Ajouter le test « parti, revenu, restauré ».

### 2. Moyenne, bloquant avant la mise en ligne : les mots du fichier emporté contredisent D-115 point 13

- **Lieu :** `jeu/src/serveur/emporter.ts`, l. 54 ; `jeu/tests/socle/quitter.test.ts`, l. 295.
- **Ce qui arrive.** Le fichier écrit « tu as quitté au moins un cercle (le jeu ne garde ni lequel ni quand) ». D-115 point 13 fixe « (cette marque ne dit ni lequel ni quand) » et dit pourquoi : avec le journal des départs, « le jeu ne garde ni lequel ni quand » est faux pendant 35 jours.
- **Correction.** Remplacer les mots dans les deux fichiers. Le commentaire l. 48 de `emporter.ts` suit.

### 3. Moyenne : `defi_arrete` casse l'écran d'une application déjà installée

- **Lieu :** `jeu/src/serveur/routes/entree.ts`, l. 305 à 310 ; `jeu/public/ecran.js`, l. 116 à 130.
- **Ce qui arrive.** Une version installée avant ce lot ne connaît pas `defi_arrete` : son `choisirEcran` ne rend rien. Avant, ce joueur recevait `dehors` et voyait l'accueil.
- **Portée.** L'état arrive dès que le serveur est en ligne, sans attendre « Quitter » : un invitant qui fait « Tout effacer » pendant un défi suffit, ou un lien de créateur échu.
- **Raisonné, pas essayé** sur une ancienne version. L'auteur dit lui-même qu'il faut une nouvelle version et `FABRICATION_MINIMALE`.
- **Correction.** Soit le serveur ne rend `defi_arrete` qu'aux versions qui le connaissent, et `dehors` aux autres. Soit la mise en ligne est liée par écrit au relèvement de `FABRICATION_MINIMALE`.

### 4. Moyenne : les envois retenus ne sont protégés par aucun test

- **Lieu :** `jeu/src/serveur/planificateur.ts`, `retenusConfirmes` et `retenusWebConfirmes` (l. 208 à 229).
- **Ce qui arrive.** Le code est juste : un envoi retenu pendant un arrêt ne part pas si le joueur a quitté son dernier cercle entre-temps. Mais sans la condition dans ces deux requêtes, `coupure.test.ts`, `planificateur.test.ts`, `porte-web.test.ts` et le test du message du soir passent tous (M1).
- **Correction.** Un test dans `coupure.test.ts` : un envoi retenu, le joueur quitte son dernier cercle, la réouverture n'envoie rien, par Apple et par le web. Ajouter aussi la condition au commentaire de `retenusConfirmes`, que l'auteur signale en retard.

### 5. Faible : la garde de « Tout effacer » contre une entrée glissée n'est pas testée

- **Lieu :** `jeu/src/serveur/routes/reglages.ts`, l. 185.
- **Ce qui arrive.** Sans la relecture des cercles après le verrou du joueur, 117 tests passent (M3). Sans elle, une place serait effacée dans un cercle dont le verrou n'est pas tenu.
- **Correction.** Un test : une entrée validée entre la lecture et le verrou du joueur, puis l'effacement qui recommence et aboutit.

### 6. Faible : le ménage peut reprendre des verrous hors de l'ordre

- **Lieu :** `jeu/src/base/menage.ts`, `passe` (l. 97 à 98), et `effacerJoueurs`.
- **Ce qui arrive.** `passe` verrouille les cercles en ordre croissant, puis `effacerJoueurs` relit les cercles des joueurs échus et les verrouille de nouveau. Un cercle apparu entre les deux lectures serait pris après de plus grands.
- **Portée.** Théorique aujourd'hui : un joueur provisoire n'a aucune place (EL006). Raisonné, pas reproduit.
- **Correction.** Passer à `effacerJoueurs` la liste déjà verrouillée, ou l'écrire comme limite.

### 7. Faible : l'effacement des cercles vides n'a pas d'interrupteur à lui (D-115, « En attente du porteur », point A)

- **Lieu :** `jeu/src/base/effacement.ts`, `effacerCerclesVides` ; `menage.ts`, l. 103.
- **Ce qui arrive.** D-115 dit que A et C peuvent être neutralisés chacun seul. La coupure proposée par l'auteur (`return 0` en tête de `effacerCerclesVides`) coupe aussi l'effacement du cercle après « Tout effacer », qui existait avant le lot.
- **Autre effet.** Le ménage de chaque jour efface désormais tout cercle sans membre, y compris un cercle resté vide avant ce lot. C'est un effacement pour de bon de plus, sous D-102 point 3.
- **Correction.** Un réglage qui ne coupe que les deux chemins nouveaux : le second temps de « Quitter », et la passe quotidienne.

### 8. Faible : un ancien serveur redémarré après le nouveau coupe le message du soir

- **Lieu :** `jeu/src/base/roles.ts`, `appliquerDroits` ; migration, partie 4.
- **Ce qui arrive.** L'ancien code retire au module de l'envoi son droit sur `cloison_a_un_cercle`. Tant que le nouveau n'a pas redémarré, ses quatre requêtes échouent : aucun message ne part de lui ce soir-là. « Quitter » échoue aussi, proprement, sur la table `depart`.
- **Non rejoué par le relecteur.** L'auteur le dit et l'a sondé. La consigne « l'ancien code ne démarre jamais après le nouveau » le couvre.
- **Correction.** Écrire dans le pas-à-pas de mise en ligne : jamais de retour arrière entre 17h30 et 18h30 sans redémarrer le nouveau.

### 9. Notes

- `routes/deviner.ts`, l. 63 à 64 : le commentaire dit encore que « Tout effacer » ne prend pas le verrou des cercles dans son premier temps. C'est faux depuis `e76262f`.
- `routes/moi.ts`, l. 11 et 105 : le `premierCercle` mort est toujours là (constat 8 du premier tour, moitié faite).
- La règle « pas de message du soir sans cercle » est une règle nouvelle. D-029 ne la couvre pas. Elle touche aussi un compte qui n'a encore jamais nommé de cercle. À inscrire au journal des décisions.
- Le journal des départs n'est lu que dans la base en service. Si cette base est perdue avec la panne, le journal l'est aussi. C'est la même limite que pour le journal des effacements (P-32).
- Le ménage efface les cercles vides dans la même transaction que le reste. Un effacement de cercle qui échoue ferait échouer toute la passe, chaque jour.

## Réponses aux huit points

1. **La migration.**
   - Sûre si l'ancien code tourne encore : il ignore la table, et les deux déclencheurs passent sous ses droits. Seule réserve : le constat 8.
   - Les trois fonctions sont `SECURITY DEFINER` avec `SET search_path FROM CURRENT`, retirées à `PUBLIC`, comme celles de la migration de cloisonnement. La migration se joue en une transaction : aucune fenêtre entre la création et le retrait.
   - `cloison_a_un_cercle` ne rend que oui ou non, pour un joueur, au seul module de l'envoi.
   - La table `depart` : le jeu n'y écrit que la ligne de son propre joueur, sans la lire.
2. **L'ordre des verrous.** Aucun cycle trouvé.
   - Partout : les cercles en ordre croissant, puis la clé `'joueur:'`. C'est l'ordre du déclencheur d'entrée.
   - `compte.ts`, que l'auteur n'avait pas lu : `entrer` et `POST /api/rejoindre` insèrent la place avant d'écrire le lien (`arrivee.noter`, `finirLeDefi`). Le lien se lie dans une transaction antérieure. L'interblocage que l'auteur craignait n'existe pas.
   - La création d'un cercle et le cercle de démonstration écrivent le cercle et ses places dans la même transaction.
   - `POST /api/deviner/ouvrir` prend un seul verrou de cercle, avant toute écriture.
   - Seule réserve : le constat 6.
3. **Les cercles vides.**
   - Un joueur qui entre pendant le ménage n'est pas perdu. Le verrou est pris avant, et l'effacement revérifie sous lui, à l'isolement par défaut.
   - Aucune invitation valide ne mène à un cercle vide : les liens partent avec la place de qui les a envoyés (clé étrangère en cascade). Un lien de créateur n'a pas de cercle.
4. **Le journal et la restauration.**
   - L'ordre est bon : les effacements, puis les départs. Le rejeu est sans effet la seconde fois.
   - Il ne rejoue pas juste pour un joueur revenu : constat 1.
   - Les 35 jours couvrent les rotations écrites dans P-32 (30 jours, quatre semaines, un mois). C'est une constante : si une rotation s'allonge, elle doit suivre.
5. **Le message du soir.** Les quatre requêtes portent la condition. Un envoi retenu ne part pas à un joueur sans cercle. Deux des quatre ne sont pas testées : constat 4.
6. **`defi_arrete`.**
   - Le reçoit : une session provisoire, sans défi, avec au moins une réponse d'entrée. Donc aussi un créateur dont le lien est échu.
   - Il n'est pas bloqué côté serveur : `POST /api/accord` avec un nouveau lien lui rend un défi, et `POST /api/tout-effacer` marche.
   - Une ancienne application, elle, est bloquée : constat 3.
   - La reprise des réponses reste à moitié vraie, comme l'auteur le dit. La ligne de l'écran doit rester éteinte (D-115 point 18).
7. **`lie_le` à 1970.** Aucun effet de bord trouvé.
   - Le ménage des liens ne regarde que « vide ou non » : le lien reste.
   - Les ménages des scores et des défis le visent, sans rien trouver : le score est déjà vidé, le défi déjà fini.
   - L'export n'écrit que « servi », oui ou non.
   - Toutes les autres lectures l'associent à l'invité, que le départ vide.
8. **Les tests.** Solides sur les verrous, le ménage et la restauration simple. Quatre contre-épreuves de la main du relecteur : deux détectées, deux non (constats 4 et 5). Un scénario manquant : constat 1.

## Les constats du premier tour

| Constat | État |
|---|---|
| 1. Le ménage efface un cercle où l'on entre | Corrigé, testé pour « Quitter », « Tout effacer » et le ménage quotidien |
| 2. Ménage en échec entre les deux temps | Corrigé : `quitte` rendu, cercle rattrapé le lendemain, test ajouté. Le pool d'une seule connexion reste |
| 3. `A_ECRIRE` | Retiré, et le contrôle le refuse. Mais les mots posés sont faux : constat 2 |
| 4. Rapprochement par les dates | Réduit (`lie_le` à 1970), testé. La fenêtre de sept jours reste, dite par Juridique |
| 5. Manche ouverte pendant un départ | Corrigé et testé. Un commentaire est en retard |
| 6. Figeage en vol | Renvoyé au lot 3. Non vérifiable ici |
| 7. Liste incomplète | Complétée dans le rapport de l'auteur |
| 8. Notes | En-tête de `etat.ts` corrigé ; `premierCercle` mort toujours dans `moi.ts` |

## Ce qui n'a pas été vérifié

- L'ancien code redémarré après le nouveau : les trois passes de l'auteur n'ont pas été rejouées.
- Le lot 3 n'est pas dans cette branche : le figeage et son verrou de joueur n'ont pas tourné avec ces départs. Les deux tests « un départ pendant la révélation » ne peuvent pas échouer ici.
- L'ordre des verrous est lu dans le code et couvert par les tests de l'auteur. Aucune épreuve d'interblocage montée par le relecteur.
- Les constats 3, 6 et 8 sont raisonnés, pas reproduits.
- Ni les écrans, ni les tests navigateur, ni rien chez l'hébergeur.
- Le relecteur n'est pas juriste : garder l'heure du départ (constat 1) et la règle du message du soir reviennent à Juridique et au journal des décisions.
- L'effacement des cercles vides, les titres d'un cercle quitté et Le Mesuré et Le Tranché attendent toujours la réponse du porteur (D-115, points A, B et C).
- Second regard, pas regard indépendant : le relecteur partage une part des angles morts de l'auteur.
