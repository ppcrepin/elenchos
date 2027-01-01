<!-- Seconde revue de code (Back-end, modèle de relecture), 1er janvier 2027 : le soir sans texte, recopié mot pour mot par l'orchestrateur (1er janvier 2027). -->

**Verdict : à fusionner après corrections.** Les constats 1, 2, 5, 7 et 8 sont corrigés, sans bug nouveau trouvé. Le constat 3 est corrigé sur le fond, mais la répétition ne protège pas encore assez d'une mise en ligne qui glisse (A) et se trompe dans un cas de base vide (B). Rien de bloquant.

Revue en lecture seule : rien n'a été exécuté, aucun test n'a tourné.
- **Lus :** `planificateur.ts` (lignes 230 à 650), `soir-sans-texte-sans-base.test.ts` et `outils/controle-textes.ts` en entier, `textes.ts` (120 à 500), la fin de `gel-des-soirs-sans-base.test.ts`, les deux tests à l'aveugle, les cas communs 518 à 560, `FORMAT.md` parties 7 et 10, `DECISIONS-TECHNIQUES.md` partie 8.3.
- **Non relus :** `horloge.ts` (je tiens `instantParis`, `partiesParis` et `jourDeJeu` pour justes), `lancement.test.ts`, `attente.test.ts`, `docs/decisions.md` et `docs/projet.md` en entier (délai de 12 minutes).

Chemins relatifs à `(scratchpad) wt-soir/jeu/`.

## 1. Les constats de la première revue

| Constat | État | Ce que j'ai vérifié |
|---|---|---|
| 1 | Corrigé | Voir ci-dessous, et la remarque E |
| 2 | Corrigé | `src/serveur/textes.ts` 167-172 reprend `FORMAT.md` ligne 173 mot pour mot ; l'exemple refait à la main tombe juste (mardi 10h : servi ; mardi 17h45 : sauté, vendredi servi) |
| 3 | Corrigé, deux défauts | A et B, plus les remarques C et D |
| 4 | Écrit, non tourné | Aucun échec certain trouvé ; risques en partie 3 |
| 5 | Corrigé | Les deux cas sont justes ; remarque F |
| 7 | Corrigé | `DECISIONS-TECHNIQUES.md` ligne 684, fidèle au scénario |
| 8 | Corrigé en partie | Les lignes d'erreur sont bien une par soir ; il reste du bruit, G |

**Constat 1, la requête** (`src/serveur/planificateur.ts` 305-315 et 414-424).
- `AND a.id <> ALL($3::uuid[])` est juste, pour Apple comme pour le web. Les colonnes `abonnement.id` et `abonnement_web.id` sont bien des `uuid` (migrations 0001 et 0012).
- Liste vide : `x <> ALL('{}')` est vrai en Postgres, donc rien n'est écarté. Un soir ordinaire passe `[]` : inchangé.
- La clause est placée avant le `DISTINCT ON`, donc le second compte est bien choisi au réveil suivant.
- Déroulé à la main avec deux comptes sur un appareil : un seul message part, jamais deux, y compris après un redémarrage à 18h05 et avec deux conteneurs.
- La liste passée est une copie (`[...rien]`), et Apple et le web ont chacun leur ensemble : pas de course.

## 2. Constats nouveaux

**A. À corriger : la répétition ne dit pas jusqu'à quand son résultat vaut.**
- Fichier : `outils/controle-textes.ts` 157-165 (`textesALHeurePres`) ; `textes/FORMAT.md` ligne 174.
- Scénario : répétition pour mardi 15h, tout passe. La mise en ligne traîne et le serveur démarre à 17h35. L'outil n'a rien dit, puisque 15h est hors fenêtre. Le texte du jeudi 18h est figé sans être déclaré : l'import est refusé. C'est le scénario du constat 3 d'origine.
- `FORMAT.md` dit bien « une mise en ligne qui glisse se répète à sa nouvelle heure ». C'est une consigne, pas un garde-fou.
- La fenêtre commence à 17h15, soit 15 minutes de marge. L'heure qui compte est celle du démarrage du serveur (l'import), pas celle du `git push` ; la durée de fabrication chez l'hébergeur n'est écrite nulle part.
- Correction, deux gestes courts :
  - l'outil écrit toujours l'échéance : il rejoue le calcul au prochain 17h30 et, si la liste change, écrit « ce résultat vaut jusqu'au JJ à 17h30 ; au-delà, déclarer [T..] » ;
  - `FORMAT.md` précise que l'heure prévue est celle du démarrage du serveur, lue au journal (« textes importes »).

**B. À corriger : base vide, la répétition lit le registre d'avant les déclarations.**
- Fichier : `outils/controle-textes.ts` lignes 288 et 300 (`entreesLues`), contre la ligne 289 (`entrees`).
- Scénario : `--lot-en-ligne aucun --sautes T35` dans la même commande. Les « attendus » viennent du registre lu sur disque, sans T35. Les « déclarés » viennent du registre après déclaration, avec T35. L'outil annonce « l'import serait refusé » alors qu'il passerait.
- L'import, lui, reçoit le registre inscrit, donc celui d'après les déclarations.
- Correction : passer `entrees` aux deux appels, et ajouter un test (base vide, `--sautes` dans la commande).

**C. Remarque : le calendrier déduit prend le registre du lot nouveau, pas celui du lot en ligne.**
- Fichier : `outils/controle-textes.ts` 130-136.
- `FORMAT.md` ligne 174 dit « du lot en ligne et des sautés de son registre ». Le code retire tout rang marqué sauté dans le registre posé à côté du lot contrôlé.
- Scénario étroit : un texte nouveau, déclaré sauté à tort à un rang que le lot en ligne sert encore (un remplacement). La répétition vide ce jour dans sa fausse base, puis approuve la déclaration. L'import, lui, la refuse.
- Correction : ne retirer que les rangs dont l'entrée sautée porte un identifiant présent dans le lot en ligne, au même rang.

**D. Remarque : « l'outil rejoue l'import » promet trop.**
- Il ne rejoue que les textes sautés. Ligne 141, un texte nouveau posé sur un jour ouvert qui avait déjà le sien est ignoré (`continue`), alors que l'import le refuse (C30, « jour déjà ouvert »). Les autres refus de C30 et C32 ne sont pas rejoués non plus.
- Correction : écrire « rejoue le calcul des textes sautés » dans `FORMAT.md` et dans l'en-tête de l'outil. Ajouter un problème pour « jour déjà ouvert », qui ne coûte qu'une ligne.
- Une heure prévue déjà passée (faute de frappe sur la date) n'est pas signalée : une ligne d'avertissement suffirait.

**E. Remarque : la fausse base ne vérifie pas le texte de la requête.**
- Fichier : `tests/socle/soir-sans-texte-sans-base.test.ts` 44-58.
- Elle rejoue bien l'exclusion, puis l'appareil déjà verrouillé, puis le plus petit identifiant. Si le code ne passait plus `$3`, le test échouerait : bon.
- Mais si la clause SQL disparaissait alors que le paramètre reste passé, le test passerait, et seule une vraie base le verrait.
- Correction : dans la fausse base, affirmer que le texte contient `a.id <> ALL($3::uuid[])`, pour les deux requêtes.
- Limite déjà écrite dans le test : le verrou y est pris par appareil, la vraie base le prend par abonnement.

**F. Remarque : les deux cas communs n'encadrent pas la borne.**
- Fichier : `outils/cas-communs-c21.ts` 541-556.
- Le cas accepté est à 0 jour du gel, le cas refusé à 3. Un outil Python qui écrirait « au plus 1 » passerait les deux.
- Correction : un troisième cas à exactement 2 jours (contrôlé à 10h, un jour plus tôt que le cas refusé), attendu sans constat.
- La demi-heure n'est pas couverte par les cas : elle est déjà dans la clé. Le point 4 du rapport (l'outil Python calcule lui-même le jour du gel) reste donc sans test commun.
- `FORMAT.md` ligne 159 dit que les outils de Contenu « rendent les mêmes verdicts » : ce sera faux tant que l'outil Python n'a pas appris la clé. Son test 15 échouera sur le premier cas.

**G. Remarque : constat 8, il reste une ligne par réveil.**
- Fichier : `src/serveur/planificateur.ts` 495 et 537.
- Scénario : soir sans texte, la lecture de ce qui attend échoue durablement. Les lignes d'erreur sont bien réduites à une par soir et par file. Mais la file n'est jamais vide (ni verrou, ni liste « rien »), donc « soir fini, nombre 0 » et « soir web fini, nombre 0 » s'écrivent à chaque réveil : environ 240 lignes en 30 minutes.
- Correction : un soir sans texte, n'écrire « soir fini » que si un message est parti ou si la liste « rien » a grandi. Attention, six fichiers de tests lisent ces lignes ; ne toucher que le cas sans texte.
- Aucune donnée de joueur au journal : les lignes ne portent que l'événement, le détail, un type d'erreur et des nombres. Le test (ligne 198) le vérifie.
- Une erreur d'un autre type, plus tard le même soir, n'est plus écrite. Acceptable.

**H. Remarque : deux erreurs dans `DECISIONS-TECHNIQUES.md`, partie 8.3.**
- Ligne 686 : `hierSansTexte` est dit testé dans `lancement.test.ts`. Il l'est dans `repondre.test.ts`.
- Ligne 687 : « un cas du gel ». Il y en a deux (`saute-fige-par-le-gel`, `saute-hors-du-gel`).

## 3. Tests avec base écrits à l'aveugle

Je n'ai trouvé aucun échec certain. Déroulés à la main :
- **`repondre.test.ts` 236-255.**
  - Marie (cercle de trois, ancien) reçoit `pour_l_instant` et `true`.
  - Ugo, arrivé à 9h après la fermeture d'hier, reçoit `false`.
  - Zoé, cercle de deux, sort avant la lecture du calendrier : `false`.
  - Ligne remise : `aujourd_hui`, `false`.
  - Le faux « deviner » du fichier rend « rien », donc le retrait de la ligne ne touche que le bandeau.
- **`revelation.test.ts` 591-605.** À 18h12 le dimanche, `jour` vaut `JOUR(6)` et la route lit la ligne de `JOUR(7)`, celle que le test retire. Le test suivant efface d'abord la marque de reprise, donc les lectures en plus ne le gênent pas.

À regarder en premier au lancement :
- **Droits.** Les deux tests suppriment puis remettent une ligne de `calendrier` par `base.admin`. `badges.test.ts` (1515) le fait déjà, donc c'est probablement bon.
- **Clé étrangère.** Aucune table ne référence `calendrier` : vérifié.
- **Copie en mémoire.** Si le serveur du test garde une copie du calendrier (je n'ai pas relu `texteDuJour`), les valeurs « vraies » ne sortiront pas.
- **Ordre dans `revelation.test.ts`.** Le test nouveau appelle trois fois la révélation de Marie après le gel des titres. « Les lectures ne changent rien » (ligne 732) doit rester vrai.
- **Test interrompu.** Le `finally` remet la ligne. Si la suppression lève elle-même, rien n'est perdu.

## 4. Relecture des documents

- **`FORMAT.md` partie 7.**
  - La règle et l'exemple (ligne 173) sont justes.
  - La répétition (ligne 174) : corrections A et D.
  - La ligne d'usage de l'outil (ligne 151) ne cite pas `--mise-en-ligne` ni `--lot-en-ligne`. Elle ne citait déjà pas les options du registre : défaut ancien, à compléter.
- **`FORMAT.md` partie 10, le retrait qui défige (ligne 281).** Juste.
  - L'import du retrait lui-même passe : la base a encore la ligne de ce soir quand il compare.
  - Ce sont les imports suivants, avant 17h30, qui sont refusés.
  - Conséquence non écrite : une correction urgente (erratum) est bloquée elle aussi jusqu'à 17h30. À ajouter en une phrase.
- **`DECISIONS-TECHNIQUES.md` partie 8.3.** Les lignes 682 à 685 sont justes ; corrections H.
- **Heure de Paris et changements d'heure.**
  - La fenêtre et l'heure prévue passent par `partiesParis` et `instantParis`.
  - Le gel ajoute 30 minutes à l'instant, puis prend le jour de jeu.
  - Les bascules ont lieu entre 2h et 3h, loin de 17h30 et de 18h.
  - Rien à corriger, sous réserve de `horloge.ts`, non relu.

## 5. Décisions antérieures touchées

Aucune de plus que la première revue. Le constat 6 (entrées à écrire pour D-166 point 3 et D-198 points 2 et 8) reste à faire par l'orchestrateur. La correction A ne change pas D-075 : elle outille la règle d'exploitation.

## 6. Limites et doutes

- Rien n'a tourné : les tests avec base restent à lancer, `repondre` et `revelation` d'abord.
- Le constat A est un jugement d'exploitation. Il pèse parce que le refus coûte plusieurs soirs et qu'il reste silencieux.
- La durée d'une mise en ligne chez l'hébergeur est une hypothèse, non mesurée. À relever au journal sur les deux ou trois prochaines mises en ligne.
- Charge à 18h : la liste `$3` grandit avec le nombre d'abonnés sans rien à révéler, et repart à chaque réveil. Sans effet à la taille du test. À mesurer avant l'ouverture publique.
- À faire relire par Juridique, sans urgence : le nombre « rien a reveler » dans un petit cercle (déjà noté ligne 685).
