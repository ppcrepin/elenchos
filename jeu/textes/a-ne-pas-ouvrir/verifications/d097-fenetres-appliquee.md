<!-- Rapport de Contenu (D-097 : fenêtres calculées et avance appliquée), recopié mot pour mot par l'orchestrateur (23 décembre 2026). -->

# D-097 : fenêtres calculées et avance appliquée (Contenu)

**L'avance est appliquée dans le dépôt.** Un script a refait le calcul : le plus grand écart de sens ne grandit pour aucune tension, dans aucun compte. La chaîne prévue a ensuite tourné sur le dépôt et tous les contrôles passent. Rien n'est commité.

« A » est la tension du texte avancé au jour 26, « B » celle du texte avancé au jour 27. Ce sont les étiquettes de Game design. La correspondance se lit dans `ETAT.md` (vingt-troisième agent).

## 1. Les fenêtres, calculées par script

Script : `/tmp/claude-0/-home-user-elenchos/aab25699-b440-58aa-ae88-65e053f9256b/scratchpad/contenu-23-d097-scripts/fenetres.py`. Sortie : `/tmp/claude-0/-home-user-elenchos/aab25699-b440-58aa-ae88-65e053f9256b/scratchpad/contenu-23-d097/fenetres.txt` (et `fenetres.json`, même dossier).

**La méthode**
- Deux rangements. Rangement actuel : case vide au jour 26, puis les deux textes aux jours 27 et 28. Rangement avancé : les deux textes aux jours 26 et 27, puis la case vide au jour 28.
- Les fenêtres finissent aux jours 1 à 110. Avant le jour 56, elles partent du premier jour du lot ; ensuite, elles font 56 jours. Après le jour 83, aucune fenêtre ne touche les jours 26 à 28.
- Trois comptes :
  - M1, les textes seuls ;
  - M2, les textes plus les cases prévues de la table (jours 29 à 55) ;
  - M3, comme M2, plus la tension que la table vise pour la case vide.
- Chaque compte est fait deux fois : sans puis avec les trois textes d'entrée.

**Plus grand écart, actuel → avancé**

| Compte | A | B |
|---|---|---|
| M1, textes seuls | 3 → 3 | 3 → 3 |
| M2, table | 2 → 2 | 3 → 3 |
| M3, table et case vide | 2 → 2 | 3 → 3 |
| Avec l'entrée (M1 / M2) | 3 → 3 / 2 → 2 | 4 → 4 / 4 → 4 |

Les six autres tensions gardent le même plus grand écart. Leurs fenêtres ne bougent pas, sauf en M3 pour la tension visée par la case vide, et son plus grand écart ne change pas.

**Les seules fenêtres qui changent** (sens 0 – sens 1, actuel → avancé)

| Fenêtre | A, textes seuls | A, table | B, textes seuls | B, table |
|---|---|---|---|---|
| Jours 1 à 26 | 2–3 → 2–4 | 2–3 → 2–4 | inchangé | inchangé |
| Jours 1 à 27 | inchangé | inchangé | 4–1 → 4–2 | 4–1 → 4–2 |
| Jours 27 à 82 | 0–1 → 0–0 | 2–1 → 2–0 | inchangé | inchangé |
| Jours 28 à 83 | inchangé | inchangé | 0–1 → 0–0 | 0–3 → 0–2 |

- **Sur la table**, A atteint son plus grand écart sur 36 fenêtres au lieu de 34. B l'atteint sur 4 au lieu de 6. Le calcul à la main est confirmé, chiffre pour chiffre.
- **Sur les textes seuls**, A garde les mêmes fenêtres et B en perd une.
- **La case vide ne change rien.** J'ai essayé toutes les tensions permises (ni A ni B), dans les deux sens, au jour 26 ou au jour 28 : aucun plus grand écart ne grandit.
- **Si la case 28 reçoit le sens qui manque à A**, son plus grand écart vaut 2, dans les deux comptes. Sur les 28 premiers jours, A serait alors à 3 contre 4.

## 2. Le doute de Game design

- **La phrase « aucun texte de ce sens n'est en stock » est juste.** La ligne 3 de mon calcul à la main comptait deux cases prévues de la table, et non deux textes.
  - Jour 41 : case « à remplacer », sans aucun candidat.
  - Jour 52 : un vote candidat (7880), pas encore lu. Le passage précédent de Contenu le lisait plutôt dans la tension B.
- Aucune fiche de ce sens n'existe : ni au lot, ni en attente, ni parmi les retirées.
- **Si ces deux cases devenaient des textes**, A serait à égalité (4 contre 4) sur les 55 premiers jours. Le lot écrit resterait à 2 contre 4. Le plus grand écart de A ne dépasserait pas 2.
- **Ils n'existent pas.** L'écart de 2 contre 4 est donc réel sur le lot. La condition 1 de Game design (aucun nouveau texte du sens déjà majoritaire de A tant que l'écart dure) s'applique telle quelle.
- **Pour le journal**, deux retouches à la phrase proposée par Game design :
  - écrire « Contenu a vérifié par script », et non « à la main » ;
  - « deux fenêtres de plus, deux de moins » n'est vrai qu'en comptant les cases de la table.

## 3. Ce qui a été fait dans le dépôt

1. **J'ai lancé `contenu-22-scripts/essai_avance.py` sur le dépôt, avec une sortie à part.** Il écrit avec une indentation de 2 et ne peut pas écrire sur ses propres fichiers.
2. **Un script neuf, `contenu-23-d097-scripts/entrer.py`, a écrit le dépôt.**
   - Il vérifie d'abord que seules trois choses changent : les deux fiches ajoutées aux rangs 26 et 27, la commission `PO59047`, et les deux cases prévues retirées.
   - Il écrit au format du dépôt (indentation 1).
   - Il pose les notes d'entrée : « Attente » devient « Entrée », et « Place » est mise à jour.
   - Il retire les deux fiches de `source/en-attente/`.
   - Toute la chaîne a d'abord tourné sur une copie, avec un résultat identique.
3. **`planifier.py`** trouve un ordre au premier essai (59 cases). La table est identique à celle de l'essai du 23 décembre. `table_md.py` refait `table.md`.
4. **`construire.py --premier-jour 2026-12-21 --premier-jour 2026-12-22`** donne 30 textes et **0 bloquant**.
   - Les 28 textes déjà au lot ne changent pas, empreinte comprise, et gardent leur ordre.
   - Les deux textes ajoutés ont les empreintes `f3e0ec43` et `b1d8d94c`.
   - Le lot est identique à celui de l'essai.
5. **Six clés ajoutées à `confirmations.json`** (24 en tout) :
   - deux clés C18 et une C27 pour le texte du jour 26 ;
   - une clé C18 pour le texte du jour 27 ;
   - deux clés C24 à 6.

   Ce sont exactement les six prévues au journal du 23 décembre. Sans elles, le serveur relève 6 bloquants, et rien d'autre. Chaque clé a sa justification dans `ETAT.md`.
6. **Voisinage vérifié par script** : jamais la même tension deux jours de suite, jamais le même orateur deux jours de suite.
7. **J'ai ajouté une entrée datée à la fin de `jeu/textes/a-ne-pas-ouvrir/ETAT.md`.**

## 4. Contrôles

- **Outil de contrôle du serveur** (`controle-textes.ts --lancement --comptes`) : OK au 22 puis au 21 décembre, avec et sans `--organes`. Aucune clé à confirmer ni sans objet.
- **Le vrai serveur démarre** (`principal.ts`), sur une base PostgreSQL jetable et neuve, avec le premier jour au 22 puis au 21 décembre. Le journal montre l'import (30 textes, 27 jours de calendrier), puis « pret ». J'ai effacé ces bases et arrêté la base jetable, que j'avais trouvée arrêtée.
- **`npm run -s controle`** : code 0 à trois reprises (avant le geste, après le geste, après le journal). Sortie lue dans des fichiers, jamais par `tail`.

## Décisions antérieures touchées

- **D-097 point 3** est exécuté, sans modification.
- **D-081 point 3 et D-082 point 1** valent maintenant dans le dépôt tels que D-097 point 3 les a modifiés : le jour 28 est la case à pourvoir.
- Le nouvel « allez-y » écrit du porteur reste exigé pour toute version qui porte ces textes. La branche de mise en ligne n'a pas été touchée.
- La relecture de la condition par Game design (« modifie ») reste à inscrire au journal par l'orchestrateur, avec les retouches de la partie 2.

## Limites et doutes

- **Les jours 56 à 83 n'existent pas encore.** Les fenêtres qui les contiennent ne sont comptées que sur leur partie connue. Il faut refaire ce calcul à chaque case pourvue.
- **Une échéance pour Game design (condition 2).** Si aucun texte du sens qui manque à A n'entre avant le jour 58, les fenêtres qui finissent aux jours 58 à 61 passeront à 1 contre 4. C'est vrai dans les deux rangements.
- **Démarrage du serveur** : il a été fait en local, sur une base jetable, pas chez l'hébergeur. Le fichier de textes lu est le même que celui lu en ligne.
- **Notes dépassées, non touchées.** Dans les fiches, les notes « Choix » et « Âge » datent d'avant l'avance ; la note « Place » le signale. Dans `verifications/a-traiter.md`, deux lignes sont dépassées ; le brief ne demandait pas d'y toucher.
- **Rien n'a été mesuré avec de vraies personnes.**

## Pour l'orchestrateur

- **Appliqué.**
- **Contrôles** :
  - `construire.py` : code 0, 0 bloquant ;
  - outil de contrôle du serveur, premier jour au 22 puis au 21 décembre, avec et sans organes : code 0 aux quatre passes ;
  - vrai démarrage du serveur aux deux premiers jours : textes importés, « pret » ;
  - `npm run -s controle` : code 0 avant le geste, après le geste et après le journal.
- **Fichiers modifiés** (tous sous `jeu/textes/a-ne-pas-ouvrir/`) :
  - `ETAT.md`
  - `confirmations.json`
  - `controles.md`
  - `fiches.md`
  - `lot-test.json`
  - `table.json`
  - `table.md`
  - `source/lot-source.json`
  - `source/cases-prevues.json`
  - supprimés : `source/en-attente/T38-6525.json` et `source/en-attente/T39-2745.json`
- Le fichier non suivi `docs/etape-6/rapports/video-loyers-aveugle.md` ne vient pas de moi ; je n'y ai pas touché.
- **Le doute est éclairci.** Les « textes » du sens manquant que comptait le calcul à la main étaient des cases prévues de la table, et non des textes écrits : la phrase sur le stock est juste, et la réponse sur le déplacement ne change pas.
