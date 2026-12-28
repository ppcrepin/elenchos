<!-- Back-end, le critère avant le premier chiffre, recopié mot pour mot par l'orchestrateur (28 décembre 2026). -->

# Le critère, avant le premier chiffre : les contrôles et les confirmations

Les deux contrôles imposés tiennent sur les 150 familles, par le vrai lanceur. La somme refuse maintenant un rejeu incomplet. La déduction du Vérificateur sur l'écran vide est confirmée sur la construction la plus proche de C. Les cinq points à confirmer étaient déjà dans le code : rien n'est corrigé. C n'est pas lancé.

## 1. La somme refuse un rejeu incomplet

**Ce qui est écrit avant tout rejeu** (`jeu/tests/socle/critere-attendus.json`, pour chaque famille et chaque univers) :
- **Les situations.** Une situation, c'est un monde, un horaire, le monde de H6 et une version de l'interface. Leur nombre ne dépend pas de la construction : il est exact pour toutes.
  - Tous les mondes : 4 557 000.
  - Sans réponse en vol ni tardive : 133 824.
- **Les journées de la référence.** C'est chaque situation multipliée par les issues du tirage que rencontre le calcul unique.
  - Tous les mondes : 18 678 336. C'est le compte exact pour V3, qui ne consulte que le calcul unique. C'est un plancher pour C, V1, V2 et D-187 sans délai, qui consultent plus de clés.
  - Sans réponse en vol ni tardive : 356 802. C'est exactement le compte du test d'égalité sur le moteur, obtenu par un autre chemin : un recoupement indépendant.
- **Par morceau :** `node tests/socle/critere-rejeu.ts --morceaux tous 20` affiche, pour chacun des vingt morceaux, ses familles, ses situations et son plancher de journées. Par exemple, le morceau 1 : 7 familles, 204 750 situations, au moins 905 502 journées.

**Ce qui ne se sait pas avant de jouer C :** le nombre exact de ses journées. Les issues du tirage suivent les clés que C consulte. Pour C, la vérification est donc :
- exacte sur les familles, les situations et les lignes de fin ;
- un plancher sur les journées.

**La somme échoue, ne somme rien et sort en erreur** dans chacun de ces cas :
- un morceau sans sa ligne de fin, parce que son fichier manque ou qu'il a été arrêté par la limite de temps ;
- un morceau joué deux fois ;
- une famille manquante, en double, ou dans le mauvais morceau ;
- des situations différentes de l'attendu ;
- des journées sous le plancher (pour V3 : différentes du compte exact) ;
- une ligne d'une autre construction, d'un autre univers ou d'un autre découpage ;
- une ligne de fin dont les totaux ne sont pas ceux de ses familles.

Chaque morceau écrit son propre fichier, et un fichier qui existe déjà est refusé.

**Le test :** `jeu/tests/socle/critere-lanceur-sans-base.test.ts`, 3 tests.
- Les attendus écrits sont ceux que le code recalcule.
- Chaque faute ci-dessus est refusée, avec sa raison.
- Par la vraie commande : un morceau de V3 rend exactement son attendu ; la somme des 150 morceaux avec ce seul morceau joué échoue, sans rien sommer.

**Il a déjà servi pour de vrai.** Les quatre morceaux de D-187 sans délai sur tous les mondes ont été arrêtés à 580 s (partie 2). La somme les a refusés (165 erreurs) : aucun faux zéro.

## 2. Les écrans vides joués, par version

**La déduction du Vérificateur est confirmée.** Dans le modèle, la version corrigée ne joue jamais l'écran vide. La ligne « relance courte, Durcit » ne joue donc rien tant que le complément n'est pas joué.

Les comptes :

| Rejeu (par le vrai lanceur, 150 familles) | Refus par version | Écrans vides : corrigée, relance à 2 s | Corrigée, relance à 5 s | Ancienne |
|---|---|---|---|---|
| V1, tous les mondes (10 071 324 journées par version) | 1 820 979 | 0 | 0 | 6 176 |
| D-187 sans délai, sans réponse en vol ni tardive | 7 096 | 0 | 0 | 0 |
| V3, tous les mondes | 0 | 0 | 0 | 0 |

**Pourquoi V1.**
- D-187 sans délai sur tous les mondes ne se joue pas à ce coût. Elle fixe les places dès la première lecture, avec le tirage, et rencontre environ 8 fois plus d'issues que V1 : 252 807 journées contre 32 001, sur un horaire de la famille 2.
- Ses quatre premiers morceaux ont été arrêtés à 580 s. La somme les a refusés.
- V1 joue le même harnais que C, plus un seul filtre pendant le délai : c'est l'approximation la plus proche de C.

**V1 a aussi servi de répétition du rejeu de C, avec le découpage prévu.**
- 20 morceaux de 251 à 371 s, la famille la plus longue (122) en 221 s.
- Cinq commandes, environ 27 minutes d'horloge, 6 029 s de calcul.
- 30 213 972 journées : dans mon estimation de 30 à 34 millions.

Je n'ai lu de ce rejeu que les journées et les comptes par version. Ses chiffres du critère ne servent à rien : V1 et V2 restent « prises sur trois familles faites à la main ».

**Ce n'est pas une règle démontrée.** Après un refus, la version corrigée prolonge aussi le frein des cercles refusés plus tôt. Une relecture pourrait en présenter un, s'il a retrouvé des cartes entre-temps. Ce cas n'apparaît nulle part dans les rejeux ci-dessus.

**Pour C lui-même,** le compte viendra avec son rejeu. Chaque ligne le porte, et je le donnerai avant tout chiffre.

## 3. Les deux contrôles sur les 150 familles, par le vrai lanceur

- **D-187 sans délai à zéro**, sans réponse en vol ni tardive, tous les horaires :
  - rejeu complet : 4 morceaux, 22 s, 356 802 journées, autant que le plancher ;
  - zéro partout : chiffre 1, « il a répondu », chiffres 2, 3 et 4, et les deux comptes de l'article 9.
- **V3**, tous les mondes :
  - rejeu complet : 4 morceaux, 3 minutes, 18 678 336 journées, exactement l'attendu ;
  - le chiffre 1 n'est pas nul : 33 887 paires (689 010 groupes), toutes de genre 3, toutes « par le moment », aucune hors de la référence ;
  - « vue finale seule » vaut zéro, et les deux comptes de l'article 9 aussi.
- **Les deux tiennent.** L'ordre imposé est respecté : D-187 sans délai, puis V3, et pas C.

## 4. Les cinq confirmations (`jeu/tests/socle/critere.ts`)

- **(a) Oui.** Une certitude n'est écartée que si la référence existe et la porte (l. 299 : `if (ref !== undefined && ref[sorte].has(p)) continue;`). Une vue absente de la référence garde donc la sienne, marquée `horsReference` (l. 302). Le chiffre 1 compte toutes les « il n'a pas répondu » (l. 318 et 390), et ces mêmes cas sont donnés à part (l. 391).
- **(b) Oui.** Pour la référence du chiffre 2, chaque réponse en vol ou tardive devient « avant 18h » (l. 165). D-187 sans délai est jouée sur ce monde, dans le même horaire (l. 171). La nouveauté se juge par ensemble de proches qui ont répondu, en vol compris (l. 91 et 327).
- **(c) Oui.** Le chiffre 4 se calcule couple par couple, contre la référence du même monde et du même tirage (l. 350 à 360, rendu l. 398).
- **(d) Oui.** Les deux comptes se calculent sur chaque couple du rejeu, avec les réponses en vol et tardives dans l'univers « tous » (l. 363 à 381). La vue finale de la construction y est comparée au calcul unique du même monde et du même tirage, calculé avec toutes les réponses fermées avant 18h (l. 125 et 132). Ils sortaient non nuls sur V1 et V2 dans les familles faites à la main.
- **(e) Une fois.** Les paires ne sont repérées que par le monde et le proche (l. 312), sur tous les groupes de tous les horaires. Le test fait à la main le vérifie : une même paire sortie dans deux horaires compte une fois. Le nombre de groupes, lui, se compte par horaire.

## 5. Le sixième cas du complément : définition proposée et coût (non construit)

**La définition proposée : un sixième cas par proche, « en vol, enregistrée au refus ».**
- La réponse du proche est fermée avant 18h, comme dans les cas en vol.
- Elle s'enregistre juste après la première ouverture refusée de la journée de Marie qui tombe avant 18h00:30. C'est donc avant la relecture de ce refus, à la même seconde.
- Si aucune ouverture n'est refusée avant 18h00:30, elle s'enregistre à 18h00:30. Le couple est alors celui du monde où ce proche a une réponse tardive : il est écarté, pour ne pas compter deux fois.
- Plusieurs proches dans ce cas s'enregistrent ensemble, au même refus.
- Tout le reste est inchangé : articles 2 à 9, les deux versions, les deux relances.
- Pourquoi 18h00:30 : c'est l'enregistrement le plus tardif du modèle. Aller au-delà ouvrirait une autre question, un enregistrement plus long que le délai, déjà nommée comme reste ouvert.

**Deux points pour Game design.**
- **« Le complément ne peut qu'ajouter des cas. »** Un monde du sixième cas peut tomber dans un groupe existant et y défaire une certitude. Ma proposition :
  - le complément compte les paires sûres et nouvelles sur six cas qui ne sont pas déjà au premier chiffre ;
  - celles du premier chiffre restent comptées, même si le sixième cas les défait.
- **Le premier refus seulement, ou tous.** Une variante plus complète : à chaque refus, chaque réponse en vol pas encore enregistrée peut l'être avant la relecture. Elle coûte nettement plus (tous les sous-ensembles, à chaque refus) ; je ne l'ai pas chiffrée.

**Le coût de la définition proposée.**
- Il y a 6^n mondes au lieu de 5^n : 1,73 fois plus pour 3 proches, 2,07 fois pour 4.
- Estimation d'après le rejeu de V1 :
  - environ 62 millions de journées et 12 400 s de calcul ;
  - environ 52 minutes sur quatre processus, en dix commandes de quatre morceaux de 310 s environ.
- Mémoire : environ 1,1 Go pour la plus grosse famille, 4,5 Go pour quatre à la fois, sur 15 Go libres.
- La construction : dans le moteur, l'enregistrement entre le refus et la relecture, puis le sixième cas, ses attendus, des tests sur un serveur écrit à la main et le lien avec le test déjà épinglé par les vraies routes. Environ une demi-journée de travail, puis le rejeu.

## Contrôles
- Les deux vérifications de types et les contrôles du projet : OK.
- La suite sans base : 567 tests, 0 échec, 2 à faire, 128 s.
- La suite avec la base : 1 651 tests, 0 échec, 1 sauté, 1 à faire, 485 s.

## Commits
- `c8665881`, dans ma copie isolée, poussé nulle part.

migration : non

## Limites
- **Le nombre exact de journées de C ne se sait pas avant de jouer C.** Pour C, la somme vérifie exactement les familles, les situations et les lignes de fin, et seulement un plancher sur les journées.
- **Le compte d'écrans vides de C n'est pas donné :** il vient avec le rejeu de C. Les comptes ci-dessus viennent de V1, la plus proche de C, et des deux constructions déjà jugées.
- **D-187 sans délai sur tous les mondes n'est pas jouée :** environ 8 fois le coût de C. Ses quatre fichiers partiels restent dans le dossier de travail, refusés par la somme et non utilisés.
- **Les chiffres du critère de V1 sur les 150 familles existent** dans le dossier de travail (`backend-critere-v1-tous-somme.txt`). Je ne les ai pas lus, et ils ne servent à rien.
- **La répétition du découpage vaut pour V1.** C a le même harnais et un nombre de refus voisin, mais un morceau de C peut durer plus longtemps. S'il est arrêté, la somme le refuse.
- **Le sixième cas est une proposition,** et la règle « ne peut qu'ajouter » demande la lecture de Game design.
- **La suite avec la base prend 485 s,** toujours près de la limite.
- **Le fichier `/backend-d187-socle.txt` est laissé en place,** comme vous l'avez demandé.

Les fichiers sont dans `.claude/worktrees/agent-a3a475c18f7932cfa/jeu/tests/socle/` :
- `critere-lanceur.ts`
- `critere-rejeu.ts`
- `critere-attendus.json`
- `critere-lanceur-sans-base.test.ts`
- `critere.ts`

Les relevés sont dans `(scratchpad) ` :
- `backend-critere-sansdelai-sansvol-somme.txt` (le contrôle à zéro)
- `backend-critere-v3-somme.txt` (V3)
- `backend-critere-v1-tous-somme.txt` (V1)
- `backend-d187-sans-base-2.txt`
- `backend-d187-socle-2.txt`
