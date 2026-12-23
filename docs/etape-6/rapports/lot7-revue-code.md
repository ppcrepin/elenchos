<!-- *Recopié par l'orchestrateur.*, recopié mot pour mot par l'orchestrateur (23 décembre 2026). -->

# Revue de code : lot 7, Quitter un cercle (serveur)

Commits relus : `87ddfb5` et `4be8231`, au-dessus de `92012aa`. Rien n'a été modifié, commité ni poussé dans le dépôt.

## Verdict

**OK avec corrections.** L'effacement est bien borné au cercle quitté et les 719 tests passent. Une correction est à faire avant toute mise en ligne : le ménage peut effacer un cercle où quelqu'un vient d'entrer (constat 1, reproduit, correction essayée).

## Ce qui a tourné

Copie détachée de `4be8231` dans `/tmp`, PostgreSQL 16 jetable sur le port 54999. Sorties dans `(scratchpad de la session) revue-lot7/`.

| Vérification | Résultat | Sortie |
|---|---|---|
| `tsc -p tsconfig.json` | OK | `tsc.log` |
| `tsc -p tsconfig.interface.json` | OK | `tsc-interface.log` |
| `npm run -s controle` | OK | `controle.log` |
| `npm run -s build` | 201 sur 201 | `build.log` |
| Tout le socle, modes « roles » et « repli » | 719 sur 719, 83 suites | `socle.log` |
| Ancien code (`92012aa`) après le nouveau, trois passes, deux modes | rien ne casse | `ancien-code-roles.log`, `ancien-code-repli.log` |
| Contre-épreuves : 4 de l'auteur, 6 inventées | 9 détectées, 1 non détectée | `contre-epreuves-1.log`, `contre-epreuves-2.log` |
| Épreuve 1 : le dernier membre part pendant qu'un invité entre | défaut reproduit, 5 essais sur 12 | `e1-menage-entree.log` |
| Épreuve 1 avec la correction proposée | 16 essais sur 16 sains ; `quitter.test.ts` 30 sur 30 | `e1-avec-correction.log` |
| Épreuve 2 : ménage en panne, demande rejouée, tempérament récrit | deux modes | `e2-menage-en-panne.log` |
| Nettoyage | base arrêtée, `/tmp/pg-revue-lot7` effacé, trois copies détachées retirées | |

## Constats

### 1. Haute : le ménage peut effacer un cercle où quelqu'un vient d'entrer
- **Lieu :** `jeu/src/base/effacement.ts`, `effacerCercleQuitte` et `effacerCerclesVides`.
- **Ce que j'ai vu.** Le ménage tourne après la transaction du départ, sans prendre le verrou du cercle. Si un invité entre au même moment, le `DELETE FROM cercle … NOT EXISTS (membre)` juge le cercle vide, attend la fin de l'entrée, puis efface quand même. La cascade emporte la place de l'invité.
- **Reproduit** par le vrai `POST /api/cercle/quitter` et une entrée en SQL au nom de l'invité : il reçoit « entré », puis son cercle et sa place ont disparu. Dans 4 autres essais, il est refusé avec `23503`.
- **Portée.** Il faut que le dernier membre parte dans la même fraction de seconde que l'entrée d'un invité : rare. L'invité garde son compte et ses réponses.
- **Limite de la preuve.** L'entrée est jouée en SQL, pas par la vraie route. J'ai lu `compte.ts` et `arrivee.noter` : la vraie entrée ne bute pas sur le lien disparu, elle se terminerait de même.
- **Correction.** Prendre `pg_advisory_xact_lock(hashtextextended('cercle:' || id, 0))` dans la transaction du ménage, avant le `DELETE`. Essayée sur une copie : l'invité reste dans son cercle à chaque essai.
- **Même défaut dans « Tout effacer »**, qui passe par `effacerCerclesVides` : antérieur au lot, à corriger du même geste.

### 2. Moyenne : ménage en échec ou serveur arrêté entre les deux temps
- **Lieu :** `jeu/src/serveur/routes/quitter.ts`, lignes 105 à 112.
- **Ce que j'ai vu** (épreuve 2, deux modes) :
  - le joueur reçoit `500 erreur_serveur` alors que son départ est fait et sa marque posée ;
  - la demande rejouée répond `404 introuvable` et ne relance pas le ménage ;
  - le cercle vide reste, avec son nom et son histoire ; le ménage quotidien ne l'efface pas ;
  - la base accepte qu'un compte jamais invité y écrive sa place (`cloison_peut_entrer` ouvre un cercle sans membre). Aucun chemin du serveur ne le fait.
- **Test manquant.** Contre-épreuve I4, sans la seconde tentative : 30 tests sur 30 passent. Rien ne teste l'échec du ménage.
- **Fragilité.** Le pool du ménage n'a qu'une connexion (`principal.ts`, ligne 139) : un départ pendant le ménage de 4h attend derrière lui.
- **Corrections :**
  - répondre `{ quitte: true }` dès que le départ est validé, et noter l'échec du ménage au journal ;
  - ajouter au ménage quotidien l'effacement des cercles sans membre, sous le verrou du constat 1 (l'auteur le propose aussi) ;
  - ajouter un test avec le ménage en panne ;
  - côté écrans du lot 7 : après une erreur, relire l'état plutôt que d'afficher un échec.

### 3. Moyenne, bloquant avant la mise en ligne : « A_ECRIRE » dans le fichier du joueur
- **Lieu :** `jeu/src/serveur/emporter.ts`, ligne 54.
- **Ce que j'ai vu.** « Emporter mes données » écrit `"quoi":"A_ECRIRE"` (visible dans `ancien-code-roles.log`). `npm run controle` ne l'arrête pas. L'auteur le signale.
- **Correction.** Les mots de Juridique avant la mise en ligne, ou une garde dans le contrôle.

### 4. Faible, pour Juridique : un rapprochement reste possible dans la base
- **Lieu :** déclencheur `membre_avant_depart` (migration 0002), table `invitation`.
- **Ce que j'ai vu.** Le lien qui avait fait entrer le partant reste dans le cercle, avec sa date de liaison (`lie_le`) et son invitant. Le compte du partant garde `joueur.cree_le` et la date de son accord, proches de cette date. Qui lit la base peut donc retrouver quel compte a quitté quel cercle.
- **Conséquence.** La phrase de l'avis de Juridique, « il ne reste plus aucun lien après le départ », n'est pas tout à fait exacte. Avec « Tout effacer », le compte part, et ce rapprochement n'existe pas.
- **Aucun joueur ne le voit :** ni écran, ni fichier.
- **Correction.** À faire juger par Juridique : garder le lien sans date fine, ou l'accepter et l'écrire.

### 5. Faible : une manche ouverte par un proche pendant le départ
- **Lieu :** `quitter.ts`, ligne 92, et `deviner.ts`, `ouvrir`.
- **Raisonné, pas reproduit.** Le verrou des manches ne couvre pas une manche en cours de création. Le proche peut garder une passe fantôme dans ses comptes de la semaine, contre Le Sans-Faute, ou recevoir une erreur.
- « Tout effacer » a le même défaut. Un « Quitter » et un « Tout effacer » simultanés dans le même cercle peuvent aussi s'interbloquer : l'un reçoit une erreur, rien n'est corrompu.
- **Correction.** Faire prendre le verrou du cercle à `ouvrir`, ou l'écrire comme limite.

### 6. Faible, pour l'intégration du lot 3 : un figeage en vol pendant le départ du dernier cercle
- **Ce que j'ai vu.** Un figeage qui a lu le partant comme membre, puis écrit son Mesuré après son départ, est refusé par la base (`42501`, deux modes). Aucune ligne n'est recréée, mais le figeage échoue une fois.
- **Correction.** `figerLesTemperaments` prend le verrou du cercle, celui de Quitter.

### 7. Faible : la liste du rapport est incomplète
Partent aussi, par cascade, sans être nommés :
- le défi en cours d'un invité qui n'est pas encore entré (donnée d'un autre joueur) ; le test « Seul » le couvre ;
- les liens que le partant avait envoyés à des membres encore présents, avec leur score ;
- toutes ses cartes passées dans les manches des autres, pas seulement celle du jour.

Rien de cela ne sort du cercle quitté. À ajouter à la liste remise à Juridique.

### 8. Notes
- L'en-tête de `routes/etat.ts`, ligne 9, dit encore que `premierCercle` vient de `moi.ts`.
- `moi.ts` garde un `premierCercle` mort (dit par l'auteur).
- N'importe quel compte connecté peut prendre un instant le verrou d'un numéro de cercle quelconque : sans effet.

## Réponses aux neuf questions

1. **Ce qui part et ce qui reste.** Conforme à la règle 4 et à P-37, à la liste près du constat 7.
   - Aucune donnée d'un autre cercle n'est touchée : les contre-épreuves I2 et I3 échouent bien.
   - Aucune donnée du joueur qui devrait partir ne reste.
   - Les cascades ne sortent pas du cercle ; le seul effacement en trop est celui du constat 1.
2. **La transaction.**
   - Ordre des verrous : cercle, joueur, manches, le même que l'entrée. Je n'ai pas trouvé d'interblocage entre Quitter, une entrée et un geste de Deviner.
   - Deviner en vol : le départ attend (testé).
   - Deux départs du même joueur : un seul passe (testé). Deux joueurs du même cercle passent l'un après l'autre.
   - Demande rejouée : `introuvable`, rien ne bouge.
   - Le ménage peut effacer un cercle où quelqu'un vient d'entrer : oui, constat 1.
3. **Le ménage hors transaction.**
   - Il tourne sous le rôle du ménage : sous celui du jeu, les tests échouent dans les deux modes (I5).
   - Il est rejoué une fois au plus.
   - Serveur arrêté entre les deux : le départ est fait, le cercle vide reste pour toujours (constat 2).
4. **La marque.**
   - Le joueur ne peut pas la poser : `POST /api/vu` la refuse, et la base refuse un jour ou un cercle.
   - Il ne peut pas l'effacer non plus.
   - Elle est lue à deux endroits : « Emporter mes données », et `premierCercle` de son propre état quand il n'a plus de cercle.
   - Le cercle ne lit rien : la règle de `vu` ne montre que ses propres lignes.
5. **Option A.** Après le départ, aucun identifiant du membre ne reste dans le cercle. Les écrans ne donnent qu'un nombre d'anciens membres, sans ordre ni date.
   - Restent : le rapprochement par dates du constat 4, pour qui lit la base.
   - Reste aussi une limite de la règle elle-même : l'avis du cercle, recalculé sans lui, change. Un proche qui compare avant et après peut déduire sa position.
6. **Les tempéraments.**
   - Le Mesuré et Le Tranché partent au dernier cercle seulement : les contre-épreuves A1 et A4 échouent bien.
   - L'Original et Le Pont partent avec la place.
   - `figerLesTemperaments` n'est pas dans cette branche : lu dans `7d34eab`.
   - Un départ le dimanche entre 18h00 et le figeage ne recrée rien : le figeage ne compte que les membres présents, et arrivés avant 18h.
   - En vol, la base refuse l'écriture (constat 6).
   - Un retour avant un dimanche 18h fait recalculer le tempérament ce dimanche-là, comme l'en-tête le dit.
7. **L'ancien code après le nouveau.** Les trois passes de l'auteur, rejouées dans les deux modes :
   - aucune migration rejouée, tous les écrans répondent ;
   - son « Emporter » écrit `cercle_quitte` tel quel ;
   - son Quitter répond `introuvable` ;
   - son « Tout effacer » emporte la marque, son ménage n'y touche pas ;
   - `premierCercle` redevient vrai chez lui : seul un texte change.
8. **Les journaux.** Deux lignes au plus : `{"evenement":"effacement","erreur":"P0001"}` et la ligne de la route, avec un numéro de requête tiré au hasard. Ni pseudo, ni identifiant, ni cercle.
9. **Les contre-épreuves.**
   - De l'auteur, rejouées et détectées : sans l'effacement des tempéraments ; sans le verrou des manches ; sans la marque ; effacement à chaque départ.
   - Inventées et détectées : le ménage efface un cercle encore habité (20 échecs) ; le départ efface toutes ses places (16) ; l'accroche pour tous ses cercles (4) ; le ménage sous le rôle du jeu (10) ; sans les verrous du cercle et du joueur (2).
   - Inventée et non détectée : sans la seconde tentative du ménage (constat 2).

## Limites

- Le constat 1 est reproduit avec une entrée en SQL, pas par la vraie route d'entrée.
- Les constats 5 et 6 sont raisonnés. Le lot 1 n'est pas dans cette branche : son lien avec Quitter n'a pas tourné ensemble.
- Je n'ai relu ni les écrans, ni les tests navigateur, ni rien chez l'hébergeur.
- Je ne suis pas juriste : le constat 4 est un fait de la base, sa portée revient à Juridique.
- L'option A et l'effacement des tempéraments effacent pour de bon : selon D-102 point 3, leur validation revient au porteur.
- Même modèle que l'auteur ou non, je partage une part de ses angles morts : c'est un second regard, pas un regard indépendant.
