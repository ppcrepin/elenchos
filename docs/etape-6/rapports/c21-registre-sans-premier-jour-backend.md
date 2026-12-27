<!-- Rapport de Back-end, recopié mot pour mot par l'orchestrateur (28 décembre 2026). -->

# Le registre des entrées sans demander le premier jour : Back-end

## En bref

- **Le choix : le registre est lié au serveur.** L'outil écrit `"premierJour": null`. Le serveur date les rangs avec son propre réglage `PREMIER_JOUR`. Personne ne lit ni ne tape cette valeur.
- Le socle se tire sans `--premier-jour`. Si quelqu'un le tape, l'outil refuse et n'inscrit rien : le refus se voit.
- **Migration : non.** Ni table, ni colonne. La `0015-departs.sql` n'est pas touchée.
- Pour le lot de 31 jours, rien ne change. Aucun mot servi ne change. Le calcul du portrait n'est pas touché (aucun fichier de `src/regles/`, rien dans `portrait.ts`).
- **Les tests avec base n'ont pas tourné.** Rien ne répondait sur 127.0.0.1:54329 (trois essais avec `pg_isready`), et je ne devais pas démarrer la base. Le test est écrit ; il faut le lancer avant la fusion.

## 1. Le choix, et pourquoi

**Pourquoi l'outil n'a pas besoin du premier jour.** Il ne lui sert qu'à savoir quels textes sont déjà servis.
- Au socle, il ne sert à rien : sans registre, C21 suit la règle d'avant, et le premier jour était seulement recopié dans le fichier.
- Ensuite, sans premier jour, l'outil ne tient aucun texte pour servi. Il juge donc tout texte qui entre ou qui change. Il juge plus, jamais moins : aucune entrée ne peut passer sans jugement.
- À l'import, le serveur compte ce qui est servi avec son propre premier jour. Il ne rejuge pas un texte servi (D-164 point 1), mais il refuse tout lot dont le registre est en retard (« registre des entrées en retard »). *(Phrase corrigée après la revue de code, constat 2.)*

**Pourquoi refuser le premier jour tapé, au lieu de l'ignorer.** Un premier jour trop tôt ferait passer pour servis, donc dispenser de jugement, des textes que le serveur n'a pas servis. Le serveur ferait confiance à leurs lignes, et rien ne le refuserait. Une valeur fausse passerait sans refus. Le refus de l'outil ferme cette porte.

**Les trois pistes du brief :**
- **« Le serveur le lie au premier import qui le trouve sans valeur »** (le garder en base) : inutile. Le calendrier de la base porte déjà le premier jour. Un autre `PREMIER_JOUR` déplacerait les textes ouverts, et l'import refuse alors (« texte ouvert déplacé »). Une migration n'apporterait rien.
- **« Des rangs seulement, le serveur calcule les dates »** : c'est la piste retenue, sous sa forme la plus petite. La clé reste, à `null`, et le format `elenchos-entrees/1` est inchangé.
- **« Le serveur écrit lui-même le socle »** : impossible. Le serveur n'écrit pas dans le dépôt, et l'outil a besoin du registre dans le dépôt pour juger le jour 32.

**Ce qui est vérifié pour chaque critère :**
- **D-162 et D-164 point 2 :** le socle se tire une fois, sur un lot final qui passe la règle d'avant, avec la vérification de la phrase fixe par `--phrase-attendue`.
- **Aucune valeur fausse sans refus visible :** aucune valeur n'est tapée.
- **Le lot de 31 jours :** le test avec base écrit le montre : le même lot, avec son socle, donne « inchangé », et la base ne change pas.
- **Le jeu sans texte en silence :** le refus muet « premier jour différent du registre » disparaît. Ceux qui restent sont dans « Limites ».

**La forme datée** (un registre qui garde une date) reste lisible : les cas communs et les essais l'utilisent. L'outil n'en écrit plus.

## 2. Fichiers touchés

- `jeu/src/serveur/controles-textes.ts` : le registre accepte `null`. Aucun premier jour n'est comparé pour un registre lié au serveur.
- `jeu/outils/controle-textes.ts` :
  - sur un registre lié au serveur, aucun texte n'est tenu pour servi ;
  - le premier jour tapé est refusé pour le socle et pour l'inscription ;
  - la ligne « Servis : registre lié au serveur ; l'outil ne tient aucun texte pour servi, le serveur le sait à l'import. » ;
  - la forme datée garde sa règle.
- `jeu/src/serveur/textes.ts` : un commentaire en tête, sans changement de code.
- `jeu/textes/FORMAT.md`, partie 7 : le registre, l'inscription, la mise en ligne.
- `jeu/outils/cas-communs-c21.ts` et `jeu/tests/socle/c21-cas-communs.json` : deux cas de plus, `13-registre-lie-au-serveur` et `13-registre-lie-sans-jour-de-jeu`. Il y a 74 cas.
- `jeu/tests/socle/textes-entrees-sans-base.test.ts` :
  - le test de l'outil est adapté ;
  - un nouveau test refait le chemin réel : le socle sur 31 jours, puis le jour 32, sans premier jour ;
  - avec la règle d'avant, le trente-deuxième texte bloque ; avec le socle, il passe ;
  - côté serveur, il passe pour trois premiers jours différents, à toute heure.
- `jeu/tests/socle/textes-entrees.test.ts` : un nouveau test avec base, non lancé :
  - le socle sur un lot déjà en ligne donne « inchangé » ;
  - un autre `PREMIER_JOUR` est refusé par l'import (« texte ouvert déplacé ») ;
  - le jour suivant entre ;
  - « texte sauté non déclaré » est refusé, puis passe une fois déclaré.

## 3. Résultats des contrôles

- `npx tsc -p tsconfig.json` : 0. `npx tsc -p tsconfig.interface.json` : 0.
- `npm run -s controle` : code 0, « Contrôle : OK ». Le vrai lot : « 34 textes, OK », « aucun registre ; C21 juge le lot entier ». Le socle peut donc se tirer aujourd'hui. Sortie : `(scratchpad) backend-controle.txt`.
- `node --test tests/socle/*-sans-base.test.ts tests/regles/*.test.ts tests/interface/*.test.ts` : 502 tests, 74 suites, 502 réussis, 0 échec.
- Avec base : non lancé (base absente). Il reste à lancer `IGNORER_HORAIRES=oui npm run -s test:socle`. J'ai suivi le nouveau test pas à pas, en regard des tests existants qui passent (mêmes lots, mêmes heures). Ce n'est pas une preuve.
- Pour les tests, j'ai lancé `npm ci` dans le worktree. Le dossier `node_modules` est ignoré par git ; rien n'est commité.

## 4. Branche et commit

- Branche `worktree-agent-a17bdc22ce817156b`, commit `4599b405`, sur `2030cbb0`.
- Rien n'est poussé ni fusionné. `main`, `mise-en-ligne` et `gh-pages` ne sont pas touchées.

## 5. La commande de Contenu

Depuis `jeu/`, dans cet ordre.

0. **Avant tout,** `a-ne-pas-ouvrir/outils/entrees.py` doit accepter `"premierJour": null` et rejouer les deux nouveaux cas communs. Je n'ai pas pu le vérifier.

1. **Le socle, sur le lot de 31 jours tel qu'il est** (aujourd'hui sans aucun bloquant) :
   `node outils/controle-textes.ts textes/a-ne-pas-ouvrir/lot-test.json --inscrire-entrees --phrase-fixe "<phrase fixe>" --phrase-attendue <identifiant:rang,…>`
   - Aucun `--premier-jour`.
   - Attendu : « Entrées : 31 lignes à inscrire », la ligne « Phrase fixe : … les mêmes, aux mêmes rangs », « Entrées : 1 registres inscrits. », « Contrôle des textes : OK ».
   - La phrase tapée reste dans l'historique du shell (D-166 point 6).

2. **La vérification :** `node outils/controle-textes.ts textes/a-ne-pas-ouvrir/lot-test.json`
   - Attendu : « registre lu, 31 lignes », la ligne « Servis : registre lié au serveur… », OK.
   - Puis `npm run -s controle`.

3. **Le jour 32**, ajouté au lot, puis `node outils/controle-textes.ts textes/a-ne-pas-ouvrir/lot-test.json --inscrire-entrees`.
   - Attendu : 32 lignes.
   - Puis `npm run -s controle`.

**Les mises en ligne.** Je recommande toujours deux versions : le registre seul, puis le jour 32. Les deux partent après la relecture d'Apple (D-181 point 6), chacune avec son « allez-y ».

## 6. Ce qui reste à vérifier avant la mise en ligne

- **D-166 point 3 et point 6, le test avec base de l'import** : à lancer sur une base de test vivante.
- **La vérification des jours restés vides avant le socle** : le script de l'historique n'existe pas dans `jeu/outils/` ; il faut l'écrire.
  - Sans le premier jour, il se fait avec le 21 décembre, la date la plus tôt.
  - S'il ne trouve aucun jour vide avec le 21, il n'y en a pas non plus avec le 22.
- **La règle d'exploitation du jour 32** se fait avec les deux dates :
  - le jour 32 s'ouvre le 21 janvier à 18h si le jeu a commencé le 21 décembre, le 22 janvier à 18h s'il a commencé le 22 ;
  - il faut donc le mettre en ligne avant le 21 janvier à 17h30 ;
  - jamais entre le 21 à 17h30 et le 22 à 18h30 : selon la vraie date, l'import refuserait en silence le texte déclaré sauté comme le texte non déclaré.
- **D-162 point 3** : l'essai du jour sauté, sur une copie, se fait maintenant à l'import, puisque l'outil ne voit plus les jours ouverts. Le test avec base le couvre. La mesure du vieillissement (confirmée par D-164 point 4) et les trois lectures (D-164) : je n'ai pas vérifié leur état.
- **La revue de code et le circuit** (Cohérence, Vérificateur) sur `4599b405`. Contenu relit la partie 7 de `FORMAT.md`.
- **Une phrase de `FORMAT.md` contredit D-052 point 3.** Elle dit qu'« après la mise en ligne, on vérifie au journal » ; l'équipe ne lit pas le journal. Aucun canal ne dit aujourd'hui à l'équipe qu'un import a été refusé ; D-166 point 3 laissait cette question à Back-end. Deux voies, qui reviennent à l'orchestrateur :
  - une phrase fixe du porteur après la version du registre (« textes importés » lu chez Scalingo) : c'est un geste sur son compte (D-102 point 3) ;
  - l'alerte « jours bientôt épuisés », non décidée (D-126).

## Décisions antérieures touchées

- **D-182 tenu.** Le QCM sur la valeur de `PREMIER_JOUR`, proposé dans mon rapport précédent, n'a plus d'objet.
- **D-162 point 2 précisé** : le registre ne garde pas de premier jour.
- **La seconde revue, D6** (le premier jour gardé au registre) : elle ne vaut plus que pour la forme datée.
- **D-166 point 3, modifié dans les faits**, pour le registre lié au serveur :
  - « la note "jour ouvert sans ligne" fait échouer l'outil » et « l'outil tient pour servi un texte qui a sa ligne et dont le jour est ouvert » ne valent plus ;
  - c'est l'import qui refuse, sans que l'équipe le voie ;
  - à inscrire par délégation.
- **D-164 point 1, troisième tiret** : tenu mot pour mot au serveur. Le cas limite où l'outil retient une correction est décrit dans « Limites ».

## Limites

- Les tests avec base n'ont pas tourné.
- **Le cas limite d'une correction de la règle 20.** Une correction d'un texte déjà servi peut changer une de ses formes (le premier mot du titre, l'objet ou l'issue du vote, la phrase). Si elle ne passe pas le jugement, l'outil la bloque, de façon visible : il ne sait pas que le texte est servi. Le serveur la refuse aussi : la ligne du texte garde son ancienne clé, et l'import refuse le lot (« registre des entrées en retard »). *(Phrase corrigée après la revue de code, constat 2.)* C'est rare, et sans effet sur le passage du 31 au 32. Mais « pour qu'une correction de la règle 20 parte toujours » ne tient pas dans ce cas. La suite que je propose, non construite :
  - Contenu déclare le texte servi (`--servis`), en jugeant avec la date la plus tardive ;
  - la ligne en garde la marque ;
  - l'import refuse le lot si ce texte n'est pas ouvert.
  C'est un changement de format, à faire passer par le circuit.
- **Ce que l'outil ne voit plus :**
  - un texte nouveau placé sur un jour déjà ouvert resté vide ;
  - un déplacement ou un retrait d'un texte servi.
  Dans ces cas, l'import refuse sans que l'équipe le voie, et le jeu garde l'ancien lot. Seule la procédure, avec les deux dates, l'évite.
- **C26 et C27 sont plus larges dans l'outil sans premier jour** (C26 compare les votes au jour du contrôle). Le serveur, avec son premier jour, est plus strict. Un vote du jour 32 daté du 21 décembre ou après, ou proche des 18 ou 30 mois, peut passer l'outil et être refusé à l'import, sans bruit. Ce risque existait avant ce changement. Contenu vérifie donc C26 avec le 21 décembre et C27 avec la date la plus tardive.
- Je n'ai pas pu vérifier `entrees.py` (dossier `a-ne-pas-ouvrir`).
- J'ai relu D-048, D-052, D-070, D-102, D-155, D-162 à D-164, D-166, D-181 à D-184, et la partie 7 de `FORMAT.md` ; ni `docs/decisions.md` ni `docs/projet.md` en entier.
- Rien ici ne demande un essai avec de vraies personnes.

---

**Note de l'orchestrateur (28 décembre 2026, nuit).** La base de test s'était arrêtée seule ; l'orchestrateur l'a relancée, puis a passé les tests avec base sur la branche (`4599b405`), avec `IGNORER_HORAIRES=oui npm run -s test:socle` : 1 471 tests, 1 470 réussis, 0 échec, 0 annulé, 1 sauté (le même qu'avant), en 268 secondes. Les deux nouveaux tests du registre lié au serveur passent. La revue de code de la branche est en cours.
