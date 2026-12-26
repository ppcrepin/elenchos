<!-- Rapport de Contenu à l'orchestrateur (26 décembre 2026), recopié tel qu'il a été rendu. -->

# Textes : D-170 dans les outils de Contenu, le rapport de Contenu

**En bref.** La règle de D-170 est dans les outils. Le plan est refait, dans le scratchpad seulement. Sur ce plan, la confirmation de D-164 point 4 est acquise. Mais le contrôle du côté montre un risque, qu'il faut soumettre à Game design. Rien n'est poussé.

## Ce qui est fait
- **Les sources de D-170 sont rangées.** Les neuf fichiers sont copiés sans modification dans `jeu/textes/a-ne-pas-ouvrir/notes/d170/` (commit `607813c8`).
- **La règle est dans les outils** (même commit).
  - `entrees.py` :
    - à l'entrée, seules les fenêtres complètes sont jugées ;
    - quand moins de 28 jours sont placés, rien n'est jugé ;
    - la mesure lit les fenêtres complètes et celles qui finissent dans les 7 jours après le dernier jour écrit ;
    - l'échange se juge sur toutes les fenêtres.
  - `construire.py` et `planifier.py` suivent les mêmes fenêtres.
  - Six petits essais inventés passent.
- **Le format du registre a changé à la revue de code.** Chaque ligne porte maintenant un rang d'entrée. Le lecteur de nos outils suit ce format : l'ancien format y devient illisible, comme dans le code du serveur. Je l'ai vérifié des deux côtés.
- **Contrôles avant chaque commit.**
  - Le lot et les fiches refaits sont identiques à l'octet.
  - 0 bloquant, sur le lot écrit comme sur la table actuelle.
  - Le contrôle du serveur, premier jour au 21 et au 22, passe.
  - Le contrôle global (`npm run controle`) rend le code 0.
- **Détail et suivi** : `ETAT.md`, suite 13 (commit `621d2e1f`).

## Le plan refait, dans le scratchpad
- **Les jours pas encore en ligne** sont les jours écrits 28 à 31 et toutes les cases prévues. Je l'ai lu sur la branche de mise en ligne locale, datée du 25 décembre.
- **Les quatre jours écrits pas encore en ligne gardent leur place.** Rejugés à leur entrée sous la nouvelle règle, dans l'ordre des jours, ils passent toutes les règles.
- **Le planificateur trouve un ordre dès son premier essai.** Le contrôle complet de ce plan ne donne aucun bloquant.
- **La table du dépôt n'est pas touchée.** Le plan est dans `/tmp/claude-0/s/745222997449/scratchpad/contenu-d162/table-d170.json` (et sa version lisible `table-d170.md`). J'attends les nouveaux cas communs et le test 15 avant de refaire la table.

## Les deux contrôles de D-170 point 7
- **Le côté des textes : risque.**
  - Sur le plan tiré, un indice simple, tiré du vote des soirs précédents, devine le côté plus souvent que la règle des formes ne le tolère.
  - Cet indice dépassait déjà ce seuil sur les jours déjà en ligne.
  - D'autres tirages du planificateur le ramènent près du hasard. Mais choisir un tirage pour cet effet s'écarte de l'ordre « tiré au hasard » de D-028 : c'est à Game design de décider.
  - Le détail est dans `ETAT.md` seulement.
- **La confirmation de D-164 point 4 : oui.** J'ai essayé chaque fin de lot possible jusqu'au dernier jour du plan. Aucune fenêtre lue par la mesure n'a un écart de deux, pour aucune des trois formes.

## Limites
- **Le test 15 n'est pas relancé.** Les cas communs de la branche du serveur datent d'avant D-170. Ils portent aussi l'écart par forme ajouté par D-166, que nos outils ne lisent pas encore.
- **Textes qui entrent ensemble.** Ma lecture : pour un texte du milieu du lot qui entre avec d'autres, aucune fenêtre ne doit contenir un texte qui entre à un rang plus grand. Elle suit la partie 4 des précisions de Game design. Les nouveaux cas communs trancheront.
- **Premiers mots.** Une case prévue n'a de premier mot que si c'est une suppression. La mesure du premier mot est donc incomplète sur le plan. Elle sera à refaire quand les fiches de ces cases seront écrites.
- **Mise en ligne.** Je ne l'ai lue que sur la branche locale, sans la mettre à jour depuis GitHub.
- **Indice du côté.** Il n'est mesuré que sur 28 à 29 jours, et je n'ai essayé que quatre indices simples.
- **Durée** : à peu près les 60 minutes visées.
