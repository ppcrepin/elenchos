<!-- Revue de code, recopiée mot pour mot par l'orchestrateur (28 décembre 2026) : la revue d'origine, puis son complément après les tests avec base. La première version de ce fichier ne portait que le complément, deux fois (relevé du Vérificateur sur D-185). -->

# Le registre sans premier jour : la revue de code

Revue du commit `4599b405` (diff de 8 fichiers), lue dans `.claude/worktrees/agent-a17bdc22ce817156b/jeu/`. Rien n'est modifié, rien n'est lancé.

## Verdict

**Aucun constat bloquant pour la fusion. Quatre constats à corriger, dont deux avant le lot qui ajoute le jour 32.**

- Je n'ai trouvé aucun chemin où une valeur fausse passe l'outil **et** l'import.
- L'inverse existe : l'outil accepte, l'import refuse sans que personne le voie. Deux de ces chemins sont **nouveaux** avec ce changement, et le rapport de l'auteur ne les nomme pas (constats 1 et 3).
- D-164 point 1 n'est pas tenu mot pour mot : une correction d'un texte servi peut rester bloquée, côté serveur aussi (constat 2).

## 1. Ce qui tient

- **Une valeur fausse ne passe pas les deux.**
  - L'outil ne dispense plus de jugement que deux sortes de textes : celui dont la ligne concorde (même rang, même clé), et celui déclaré sauté.
  - Le serveur dispense en plus les textes dont le jour est ouvert (`controles-textes.ts`, ligne 891). Mais il refuse tout registre en retard (`textes.ts`, ligne 317), donc chaque ligne qu'il croit a été jugée par l'outil à ce rang et avec cette clé.
  - Un texte déclaré sauté à tort est refusé par la base (`desaccordsDesSautes`, `textes.ts`, lignes 388 à 391) ou par « sauté avant son jour ».
  - J'ai refait le compte des fenêtres dans le seul cas où les deux côtés classent un texte différemment (un texte servi dont la clé a changé : il entre pour l'outil, il est servi pour le serveur). Un texte nouveau de rang plus grand reçoit le même verdict des deux côtés.
- **Le refus du premier jour tapé** (`controle-textes.ts`, ligne 248) couvre le socle et le registre lié, y compris le registre illisible.
- **Le lot de 31 jours sans registre : rien ne change.** Sans registre, `jugerLesEntrees` n'est pas appelé. Les deux seules lignes de code changées côté serveur sont la comparaison du premier jour (ligne 873) et `lireEntrees` (ligne 1435).
- **La forme datée est lue comme avant.** La comparaison reste pour elle ; le test avec base de la ligne 120 la garde.
- **Aucun mot servi, aucune migration, portrait non touché.** `textes.ts` ne change que par un commentaire ; la liste des motifs est inchangée ; aucun fichier de `src/regles/`, de `public/` ni de migration n'est dans le diff.
- **Les deux horloges concordent.** « Ouvert » dans C21 (`jourDeJeu`, bascule à 18h00 pile) et `texteOuvert` dans l'import donnent la même réponse.

## 2. Constats

### À corriger 1 — L'inscription ne contrôle plus aucune date de vote (avant le lot du jour 32)

- **Où :** `outils/controle-textes.ts`, lignes 177 à 181 et 248 ; `src/serveur/controles-textes.ts`, lignes 1251 et 1252.
- **Ce qui se passe :** l'outil ne passe jamais `jourImport`. Sans `--premier-jour`, C26 et C27 sortent donc tout de suite : seul « vote avant l'Assemblée actuelle » reste. Avant ce changement, l'inscription exigeait `--premier-jour`, donc ces deux contrôles tournaient forcément dans la passe qui inscrit. Maintenant, cette passe le refuse.
- **Le rapport de l'auteur se trompe sur ce point :** il écrit « C26 compare les votes au jour du contrôle » et « ce risque existait avant ». C'est vrai du serveur, pas de l'outil ; et la passe d'inscription, elle, était couverte.
- **Scénario :** le texte du jour 33 vient d'un vote du 6 janvier 2027.
  - `--inscrire-entrees` : OK. `npm run controle` : OK.
  - À l'import, le serveur a son premier jour : C26, « vote après le premier jour », bloquant.
  - Tout le lot est refusé. Personne ne le voit. Le jour 32 s'ouvre vide.
  - Ce cas est plausible : au-delà du jour 31, on cherche des textes récents (D-181).
- **Correction proposée :** l'inscription sur un registre lié exige deux bornes, la date la plus tôt et la date la plus tard du premier jour (21 et 22 décembre, déjà écrites dans les décisions). Elles ne servent qu'aux dates : C26 avec la plus tôt, C27 avec la plus tard, jamais à dire ce qui est servi. Elles peuvent aussi vivre dans un fichier versionné à côté du lot, pour que personne ne les tape. Un test : un vote daté après la borne fait échouer l'inscription.

### À corriger 2 — Une correction d'un texte servi peut rester bloquée, serveur compris ; D-164 point 1 n'est pas tenu mot pour mot

- **Où :** `controles-textes.ts`, lignes 898 à 912 (l'outil rejuge) et 1720 à 1726 (`textesEnRetard` ne connaît pas les jours ouverts) ; `textes.ts`, lignes 317 à 319.
- **Scénario :** le texte du rang 10, servi, reçoit un erratum qui corrige l'issue du vote. Sa clé change.
  - L'outil ne sait pas qu'il est servi : il le rejuge. Une fenêtre déjà hors bornes le refuse. L'outil échoue, le registre ne s'inscrit pas.
  - Le rapport dit : « le serveur, lui, l'aurait laissée passer ». **C'est faux.** Le serveur ne le juge pas, mais la ligne n'a plus la clé du texte : refus « registre des entrées en retard ».
  - Aucune option n'en sort : `--premier-jour` est refusé, `--sautes` est refusé par la base, et un nouveau socle sur 32 jours échoue à la règle d'avant.
- **Portée :**
  - C'est une régression par rapport à la forme datée : là, l'outil tenait le texte pour servi et réinscrivait sa clé.
  - Ce n'est pas pire que la production d'aujourd'hui : sans registre, la règle sur le lot entier bloque aussi.
  - Le blocage se voit, puisque l'outil échoue.
  - Il tombe au pire moment : une correction de la règle 20, et tous les jours suivants retenus avec elle.
  - Il est sans effet sur le passage du 31 au 32.
- **Le cas commun `13-registre-lie-au-serveur` donne une fausse assurance :** il montre que C21 passe, alors que l'import refuserait ce lot pour registre en retard.
- **Correction proposée :** la voie de l'auteur, à construire avant la première correction de ce type. Contenu déclare le texte servi ; la ligne en garde la marque ; l'import refuse si son jour n'est pas ouvert chez lui. La marque seule ne suffit pas : `textesEnRetard` et l'outil doivent accepter la nouvelle clé pour une ligne marquée. C'est un changement de format, donc le circuit. D'ici là : corriger la phrase du rapport et l'explication du cas commun, et écrire la limite dans une décision.

### À corriger 3 — Un texte déclaré sauté n'est plus vérifié par l'outil

- **Où :** `controle-textes.ts`, lignes 151 à 153 (`jourDeJeuImport` est toujours `null` sur un registre lié) ; `controles-textes.ts`, lignes 886 à 889.
- **Ce qui se passe :** « sauté avant son jour » ne se contrôle qu'avec un jour de jeu. Sur un registre lié, l'outil accepte donc `--sautes` sur n'importe quel texte, sans le juger pour aucune forme. Avant, l'inscription avait toujours un jour de jeu. Le rapport ne liste pas ce cas dans « ce que l'outil ne voit plus ».
- **Scénario :** le 21 janvier à 19h, Contenu déclare sauté le texte du jour 32, en comptant avec le 21 décembre. L'outil : OK.
  - Si le serveur est réglé au 22, le jour n'est pas ouvert : « sauté avant son jour », import refusé sans bruit.
  - Le 22 à 18h, le jour 32 s'ouvre vide.
  - Aucune valeur fausse ne passe : le serveur refuse toujours. Seul le refus est invisible.
- **Correction proposée :** avec les deux bornes du constat 1, l'outil refuse une déclaration « sauté » dont le jour n'est pas ouvert avec la date la plus tardive, et écrit une note quand les deux bornes ne disent pas la même chose (« à ne pas mettre en ligne aujourd'hui »). À défaut, l'ajouter à la liste de `FORMAT.md` (ligne 170) et à la procédure.

### À corriger 4 — La décision citée ne décide pas ce choix

- **Où :** « (D-182) » dans `controle-textes.ts` (lignes 20, 147, 249), `controles-textes.ts` (lignes 132, 870, 1425), `textes.ts` (ligne 12), `FORMAT.md` (lignes 165 et 170), les deux tests et les cas communs.
- **Ce qui se passe :** D-182 dit que le premier jour n'est pas lu et fixe la date prudente de l'envoi à Apple. Elle ne décide pas un registre sans premier jour. Le journal s'arrête à D-184.
- **Ce que le changement modifie dans les faits :**
  - D-162 point 2 ;
  - D-166 point 3 (« jour ouvert sans ligne » fait échouer l'outil ; l'outil tient pour servi) ;
  - le garde de la seconde revue (D6) ;
  - D-164 point 1, pour le cas du constat 2.
- **Correction proposée :** une entrée au journal avant la fusion, par délégation, qui nomme ces quatre points ; puis les renvois du code vers elle.

### À corriger 5 — Rien ne dit à l'équipe qu'un import a été refusé (avant la mise en ligne, hors diff)

- **Où :** `FORMAT.md`, ligne 170 : « on vérifie au journal du serveur ». L'équipe ne lit pas ce journal (D-052 point 3). L'auteur l'a signalé.
- **Pourquoi c'est une condition :** ce changement déplace plusieurs refus de l'outil, où on les voit, vers l'import, où on ne les voit pas (constats 1 et 3, déplacement ou retrait d'un texte servi, jour ouvert resté vide). Le choix « lié au serveur » ne tient que si un refus se voit quelque part.
- **Voies :**
  - celle de l'auteur : une phrase fixe du porteur après chaque version qui touche le lot ;
  - une autre : un refus d'import fait échouer le déploiement chez l'hébergeur, donc l'ancienne version reste en service et le porteur le voit. Elle modifie D-166 point 3 (« il ne bloque pas le démarrage »).
  - Le choix revient à l'orchestrateur.

### Mineurs

- **« L'outil n'en écrit plus » est inexact** (`controle-textes.ts`, lignes 26 et 258 ; `FORMAT.md`, ligne 165). Sur un registre daté, l'inscription avec `--premier-jour` réécrit un registre daté ; le test le fait. Ce chemin garde l'ancien risque d'un premier jour tapé qui dispense. Aucun registre de production n'est daté : je propose que l'outil refuse d'inscrire sur un registre daté, ou au moins de corriger la phrase.
- **Une boucle de test ne prouve presque rien** (`textes-entrees-sans-base.test.ts`, « Le serveur : aucun premier jour n'est comparé »). Toutes les lignes concordent, donc aucun texte n'entre : le lot passe quel que soit le jour. Elle ne peut échouer que sur la comparaison retirée. À compléter par un texte servi dont la clé a changé.
- **Tests manquants :**
  - C26 et C27 à l'inscription (constat 1) ;
  - `--sautes` sur un registre lié, puis « sauté avant son jour » à l'import avec un registre lié (constat 3) ;
  - l'import d'un texte servi corrigé avec un registre lié (constat 2) ;
  - `importerAuDemarrage` lisant un fichier `"premierJour": null` sur disque (le test avec base passe des objets, et la ligne 183 écrit la forme datée) ;
  - l'import d'un lot de lancement de 31 puis 32 jours (le test avec base joue 60 et 63 jours).
- **Le socle n'exige pas `--phrase-attendue`** (`controle-textes.ts`, ligne 213), alors que D-164 point 2 dit « toute différence bloque ». Existait avant ; seule la procédure le tient. Je propose de l'exiger au socle.
- **La ligne « Servis : registre lié au serveur… »** s'écrit à chaque passe, `--comptes` compris. Sans valeur du lot : rien à corriger.

## 3. Le test avec base, relu ligne à ligne

Je le trouve juste, sans l'avoir lancé.

- Les constantes concordent : le rang 61 tombe le 17 avril, ouvert le 16 à 18h ; à 17h, les rangs 1 à 60 sont ouverts.
- Le socle sur le lot en ligne donne « inchangé », 0 sauté : chaque jour ouvert porte déjà son texte.
- L'autre premier jour donne bien « texte ouvert déplacé » et rien d'autre : aucun contrôle ne refuse avant, et les textes d'entrée passent la boucle sans erreur quel que soit l'ordre de lecture.
- La seconde moitié reprend le test existant du jour sauté, avec le registre lié.

## 4. Décisions antérieures touchées

- **D-164 point 1, troisième tiret :** non tenu dans le cas du constat 2.
- **D-164 point 2, deuxième tiret** (« les outils ne bloquent jamais, pour une forme, un texte dont le jour est passé ») : l'outil du serveur fait maintenant l'inverse.
- **D-166 point 3 :** deux phrases ne valent plus pour le registre lié.
- **D-162 point 2 et la seconde revue (D6) :** précisés.
- **D-162 et D-164 point 2 pour le socle :** tenus (tiré sur un lot final, sous la règle d'avant, sans premier jour), sous la réserve mineure de `--phrase-attendue`.
- **D-182 :** citée à tort comme source du choix.

## Limites

- Je n'ai rien lancé : ni tests, ni contrôle, ni base. Tout vient de la lecture du code.
- Je n'ai pas relu `docs/decisions.md` ni `docs/projet.md` en entier, contrairement à ma définition : seulement D-162, D-164, D-166 et D-182, et le rapport de l'auteur. Je n'ai pas ouvert l'avis précédent (`c21-au-dela-du-jour-31-backend.md`).
- Une recherche du mot `--premier-jour` dans `jeu/` a renvoyé des numéros de lignes de fichiers sous `a-ne-pas-ouvrir/` (`ETAT.md` et trois notes de vérification). Je n'en ai lu aucun contenu. Elle montre seulement que la procédure de Contenu cite encore cette option à de nombreux endroits : à mettre à jour par Contenu.
- `entrees.py` n'est pas vérifié : il doit accepter `"premierJour": null` et rejouer les deux nouveaux cas.
- La fréquence réelle du constat 2 dépend du lot, que je ne lis pas : je ne sais pas combien de fenêtres sont hors bornes aujourd'hui.
- Les deux bornes des constats 1 et 3 supposent que le premier jour est le 21 ou le 22 décembre, comme l'écrit D-182. Si c'est faux, le serveur reste le seul juge.
- Rien ici ne demande un essai avec de vraies personnes.

---

# Le registre sans premier jour : la revue de code — complément après l'exécution des tests avec base

Ce complément s'ajoute à ma revue déjà rendue. Elle tient telle quelle, sauf les deux phrases corrigées ci-dessous.

## Ce que le fait nouveau change

- **Le test avec base est juste, et il passe.** Vous l'avez lancé sur `4599b405` : 1 471 tests, 1 470 réussis, 0 échec, 1 sauté (le même qu'avant). Ma relecture ligne à ligne (partie 3 de la revue) concluait qu'il était juste ; l'exécution va dans le même sens.
- **Deux phrases de ma revue sont à lire autrement :**
  - partie 3, « sans l'avoir lancé » : le test a maintenant tourné, lancé par vous ;
  - « Limites », première puce : « ni tests, ni base » reste vrai pour moi seul. Je n'ai toujours rien lancé moi-même.
- **Le verdict ne change pas.** Aucun bloquant pour la fusion ; les constats à corriger 1 à 5 restent entiers.

## Ce que cette exécution ne prouve pas

Les tests passent parce qu'ils ne jouent pas les cas des constats. Aucun des 1 471 tests ne couvre :

- un vote daté après le premier jour, inscrit sans erreur par l'outil puis refusé à l'import (constat 1) ;
- un texte servi corrigé dont la clé change, refusé à l'import pour « registre des entrées en retard » (constat 2) ;
- `--sautes` accepté par l'outil sur un registre lié, puis « sauté avant son jour » à l'import (constat 3) ;
- `importerAuDemarrage` lisant sur disque un fichier `"premierJour": null` ;
- l'import d'un lot de lancement de 31 puis 32 jours (le test avec base joue 60 et 63 jours).

La boucle du test sans base « Le serveur : aucun premier jour n'est comparé » reste faible : toutes les lignes concordent, donc elle passe quel que soit le jour.

## Limites

- Je n'ai pas vu la sortie des tests : je reprends vos chiffres.
- Le reste des limites de la revue tient. En particulier, je n'ai pas relu `docs/decisions.md` ni `docs/projet.md` en entier, et `entrees.py` n'est pas vérifié.
