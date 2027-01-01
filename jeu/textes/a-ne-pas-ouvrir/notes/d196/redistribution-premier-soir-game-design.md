<!-- Game design, 1er janvier 2027 : repousser le premier soir vide, les permutations (interne, jamais au porteur), recopié mot pour mot par l'orchestrateur (1er janvier 2027). -->

**Verdict : la version 4, sous quatre conditions. Si l'une d'elles tombe, le repli (échanger les jours 32 et 33). Pas la version 5.**

J'ai recompté les versions 4 et 5 à partir des deux fichiers JSON et de `table.md`. Sur 56 jours, aucun compte ne bouge, ni par tension ni par sens. Aucune tension ne tombe deux jours de suite. Chaque case échangée garde sa sorte : amendement adopté, sans suppression.

## Les cinq questions

**1. Une permutation est-elle une redistribution au sens de D-196 point 1 ? Oui.**
- D-196 point 1 dit que les tensions des cases à partir du jour 32 « se refont d'après le stock ». C'est ce que fait la permutation : elle avance les cases qui ont un candidat, et les deux équilibres tiennent.
- Elle passe par Game design pour une seconde raison. Elle déplace des cases de 7 à 20 jours, et D-097 point 3 renvoie à Game design tout déplacement de plus d'un rang.
- La dispense de D-159 point 3 ne la couvre pas, car des comptes bougent dans les fenêtres qui partent du jour 1. Par exemple, l'écart de sens de EM passe de 2 à 1.
- Le repli n'avance une case que d'un rang. Il relève de la lecture d'un rang de D-097 point 3.

**2. Mon plafond interdit-il d'avancer une case S sans en ajouter ? Non.**
- Le plafond limite deux choses tant que les mots de S ne sont pas fixés : le nombre de textes S servis, et la fréquence de cette paire.
- Avancer une case sans en ajouter ne change ni l'un ni l'autre. À l'ancienne date comme à la nouvelle, le texte sera servi avant qu'un renommage puisse partir (D-184 point 1). Il sera relu de toute façon.
- La version 5 ne tombe donc pas sur le plafond. Elle tombe sur la question 4.

**3. Deux textes du même budget deux soirs de suite : acceptable ici, sous conditions.**
- L'écart de 14 jours était ma condition pour le troisième texte d'un dossier ordinaire. Dans ce cas, c'est la même loi, sur le même sujet, qui revient.
- Un budget est un texte fourre-tout. Le joueur perçoit la mesure, pas le texte qui la porte.
- Deux soirs de suite passent donc, à quatre conditions :
  - les deux textes ont des tensions différentes (c'est le cas ici) ;
  - ni le titre ni les trois lignes des deux textes ne nomment le budget ;
  - aucun député n'a une raison les deux soirs (D-073 point 8) ;
  - le second vote ne contredit pas le premier sans que la ligne du vote le dise (condition de Juridique, D-196 point 3).
- Le plafond de quatre textes par budget tient.
- C'est une lecture de D-196 point 3 : l'écart de 14 jours ne vaut pas pour les lois de budget. À inscrire au journal et à faire relire par Cohérence, pour qu'elle ne reste pas implicite.

**4. Un deuxième texte de dossier, quatre jours après le premier : non, pour ce cas-là.**
- Aucune règle écrite ne l'interdit.
- Mais ce texte aurait la même tension et le même sens que le premier de son dossier, dans la même semaine. C'est le cas où le jeu perd le plus.
- La révélation de 18h du premier texte a montré qui a répondu quoi. Quatre jours plus tard, deviner ses proches sur une question presque identique devient un effort de mémoire, pas une déduction. C'est le contraire de la surprise servie.
- La version 5 a deux autres défauts :
  - S disparaît des 22 derniers jours de la table ;
  - elle crée une nouvelle paire de la même tension à deux jours d'écart.
- Les jours 21 et 23 ont déjà cette configuration (même dossier, même tension, même sens, deux jours d'écart). Ce n'est pas un précédent à étendre.
- Proposition pour les prochaines passes, sans rien décider aujourd'hui : un deuxième texte de dossier de même tension et de même sens attend 14 jours, comme le troisième. Cela ajouterait une condition à D-073 point 6 ; c'est à poser à part.

**5. Le prix : on gagne du temps, pas des textes.**
- Le nombre de soirs vides ne change pas. Avec la version 4, la longue suite de cases vides commence au jour 34 au lieu du jour 32.
- Deux jours gagnés servent à trois choses :
  - les nouvelles sources (votes de janvier, Assemblée précédente, raisons de commission) ont plus de temps pour remplir les premières cases ;
  - la règle des dix jours couverts avant un envoi à Apple (D-196 point 7) gagne deux jours ;
  - sur iPhone, les phrases restent fausses un soir vide tant qu'une nouvelle version n'est pas sortie (D-198 point 6). Le premier soir vide arrive deux jours plus tard.
- Ce que ça coûte :
  - une suite de cases vides en fin de table s'allonge d'un soir ;
  - le candidat avancé a trois semaines de moins pour passer ses contrôles. S'il échoue tard, le trou revient au jour 32 avec un préavis court. L'annonce ne se fait que la veille (D-198 point 4) : c'est la condition (a) ci-dessous.
- La question du rythme, vers le 15 janvier, peut tout redécouper. La permutation est provisoire, et c'est bien ainsi, parce qu'elle ne coûte presque rien.

## Pourquoi la version 4 plutôt que le repli

- **Un soir de plus** : le premier soir vide passe au jour 34, contre le jour 33 avec le repli.
- **EM circule mieux.** Elle est absente près de quatre semaines d'affilée au milieu de la table. La version 4 la fait revenir une fois dans ce creux, et son écart de sens baisse (de 2 à 1).
- **Le repli a son propre défaut.** Une grande tension vient trois fois en sept jours, tous les trois jours, ce qu'elle ne fait nulle part ailleurs.

## Conditions de la version 4

- (a) Le sort final du candidat avancé (D-073 point 7) et ses quatre vérifications (D-071) sont acquis environ une semaine avant le jour 32. Sinon, on passe au repli, à la même date.
- (b) Les quatre conditions de la question 3 tiennent à l'écriture. Sinon, repli.
- (c) La lecture de D-196 point 3 sur les budgets est inscrite au journal et relue par Cohérence.
- (d) La rotation laisse, dans la seconde moitié de la table, deux paires de cases vides de même tension et même sens à deux jours d'écart. Quand des textes arrivent pour ces cases, on défait ces paires par un échange plutôt que de les remplir telles quelles.

## Décisions antérieures touchées

- D-196 point 1 est appliqué, et D-097 point 3 aussi, par le passage chez Game design.
- D-159 point 3 ne s'applique pas.
- D-196 point 3 est précisé par la lecture sur les budgets (condition c).
- E9 (D-030) et D-074 point 5 tiennent : les comptes ne changent pas.
- D-184 n'est pas touché.
- La proposition de la question 4 (14 jours pour un deuxième texte de même tension et même sens) toucherait D-073 point 6. Elle n'est pas faite ici.
- Rien ne part en ligne avant la réponse d'Apple (D-163). Une version qui porte un nouvel ordre est annoncée au porteur en une ligne, sans tension ni jour (D-102 point 2).

## Limites et doutes

- Je n'ai lu ni les fiches ni le stock. Je ne peux pas vérifier que les deux textes du budget sont de vraies mesures distinctes, ni que leurs lignes peuvent éviter de nommer le budget : c'est à Contenu de le voir à l'écriture.
- Mes mesures de répétition sont des approximations (retours à deux jours, tensions sur sept jours), comptées en jours de jeu.
- L'idée qu'un deuxième texte si proche transforme la déduction en mémoire est une hypothèse de design, pas une mesure. Les jours 21 et 23 la mettront à l'épreuve autour du 10 au 13 janvier. On peut seulement écouter ce que le porteur en dit de lui-même. L'interroger fausserait son jeu.

Fichiers lus :
- `jeu/textes/a-ne-pas-ouvrir/notes/d196/redistribution-premier-soir-synthese.md`
- `jeu/textes/a-ne-pas-ouvrir/notes/d196/redistribution-premier-soir-contenu.md`
- `jeu/textes/a-ne-pas-ouvrir/notes/d196/table-redistribution-v5.json` (la version 4 s'en déduit : mêmes cases, sans l'échange des jours 34 et 44)
- `jeu/textes/a-ne-pas-ouvrir/table.md`
- D-200 dans `docs/decisions.md`
