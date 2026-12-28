<!-- Back-end, le premier chiffre du critère sur C, recopié mot pour mot par l'orchestrateur (28 décembre 2026). -->

# Le premier chiffre du critère, sur C : la somme

J'ai suivi l'ordre de lecture du quatrième ajout, sur les 20 fichiers que vous avez joués avec l'arbre `69cf1759`. Ni C, ni le critère, ni le lanceur, ni la somme n'ont changé. Comme la fourchette a été dépassée, j'ai expliqué l'écart (partie 2) avant de lire le moindre chiffre du critère, puis tout a été lu en une fois (partie 3). Je n'interprète rien et je ne propose rien sur C.

## 1. La somme passe
- `--somme C tous 20` sur les 20 fichiers rend « rejeu complet : C, tous, 20 morceaux, 150 familles » (code 0). Elle est écrite dans un nouveau fichier, `(scratchpad) backend-critere-c-tous-somme-2.txt`.
- Sans réponse en vol ni tardive, la somme passe aussi. Elle vérifie que C y rend exactement 356 802 journées, famille par famille.

## 2. Les journées, l'avertissement et les écrans vides
**Tous les mondes**
- 4 557 000 situations (exactes) et **118 281 984 journées**, soit 39 427 328 par version.
- **L'avertissement sort** : 118 281 984, c'est hors de la fourchette 18 678 336 à 40 000 000 (V1 : 30 213 972).
- Refus : 7 387 287 par version.
- Écrans vides : **0** pour la version corrigée relancée à 2 s, **0** pour la version corrigée à 5 s, **3 538** pour l'ancienne version (3 538 journées).

**Sans réponse en vol ni tardive**
- 356 802 journées, soit 118 934 par version, et 7 096 refus par version.
- Écrans vides : 0 dans les trois versions.

**L'écart, expliqué avant toute lecture.** Seules les journées et les secondes ont servi ; aucun chiffre du critère.
- **Ce qu'est une journée.** C'est une issue du tirage pour une situation (un monde, un horaire, une version). Les issues sont tous les ordres des éléments que rencontrent les clés du tirage qui comptent (`toutesLesIssues`, `tests/regles/delai-au-hasard.ts`). Une clé qui rencontre plus d'éléments multiplie les issues.
- **Les situations sont exactes.** L'écart vient donc du nombre d'issues par situation : 4,1 pour la référence, 6,6 pour V1, 26,0 pour C.
- **Il ne touche que les familles qui ont un cercle de quatre proches**, et ce sont exactement 44 familles.
  - Sur ces 44, C rend 4,8 à 7,0 fois les journées de V1. Par exemple, sur les six familles de la forme la plus lourde (2, 6, 54, 78, 118 et 122) : 7 130 226 journées contre 1 013 082. Ces six familles portent à elles seules 40 % de l'écart.
  - Sur les 106 autres familles, C rend 0,99 à 1,02 fois V1.
  - Les comptes ne dépendent que de la forme de la famille : il y a 22 formes, et les familles d'une même forme rendent les mêmes comptes.
- **Il ne vient que des mondes où une réponse est en vol ou tardive.** Sans vol ni tardive, C rend exactement la référence : la somme le vérifie sur les 150 familles.
- **Mesure sur la famille 60** (Famille = Marie, Hugo, Léa, Paul, Zoé). Un script jetable, qui n'appelle que les fonctions existantes, redonne exactement les journées du lanceur (C : 960 627 ; V1 : 165 810). Le script est supprimé.

  | Mondes | C | V1 | Référence |
  |---|---|---|---|
  | Sans vol ni tardive | 2 046 | 2 046 | 2 046 |
  | Avec une réponse en vol | 231 561 | 50 517 | 39 600 |
  | Avec une réponse tardive | 48 798 | 13 266 | 10 164 |
  | Avec les deux | 678 222 | 99 981 | 54 384 |

  - Tous les horaires sont touchés : de 1,5 fois V1 (H5 bis) à 10,2 fois V1 (H3).
- **La situation la plus extrême de la famille 60.** C'est H1 a, avec Léa et Zoé en vol à 18h00:06 : C y rencontre 144 issues, V1 et la référence 3 chacune.
  - Sous C, la clé du tirage des cartes du cercle Famille (`surprise|Famille|…`) rencontre 4 éléments ; sous V1, 2.
  - La clé `hasard|Famille|…` rencontre 2 éléments sous C ; V1 ne la rencontre jamais.
  - La clé des cartes ne compte comme issue qu'au-delà de 3 éléments (`cartesMax: 3`, `src/regles/constantes.ts`, l.45). Il faut donc un cercle d'au moins quatre proches.

## 3. Les chiffres, lus en une fois
| | Tous les mondes | Sans vol ni tardive |
|---|---|---|
| Chiffre 1 | **1 815 paires** (13 278 groupes) | 0 |
| — dont hors de la référence | 1 427 paires (11 028 groupes) | 0 |
| — « par le moment » | 621 paires (3 126 groupes) | 0 |
| Chiffre 2 | 9 464 paires (31 641 groupes) | 0 |
| Chiffre 3 | 1 427 paires (8 123 groupes) | 0 |
| Chiffre 4 | 11 012 paires (46 335 groupes) | 0 |
| Article 9, premier compte | **49 783 paires** | 0 |
| Article 9, second compte | **3 673 paires** | 0 |
| « Il a répondu » (article 6, sans bloquer) | 16 274 paires (37 824 groupes) | 0 |

- **Genres du chiffre 1** : genre 1, 746 paires ; genre 2, 658 ; genre 3, 544 ; genre 4, 6 (6 111, 4 713, 2 446 et 8 groupes). Le code compte une paire dans chacun des genres où elle sort, d'où un total de 1 954, plus que les 1 815 du chiffre 1.
- **Genres de « il a répondu »** : genre 1, 8 822 paires ; genre 2, 8 804 ; genre 3, 721.
- Sur tous les mondes, les paires des mondes sans vol ni tardive valent 0 pour chaque chiffre.
- Les 118 281 984 couples sont exactement les journées.

## 4. Les fichiers, gardés tels quels
Tous sont dans `(scratchpad) ` :
- les sommes : `backend-critere-c-tous-somme-2.txt`, `backend-critere-c-sansvol-somme.txt`, et l'échec gardé `backend-critere-c-tous-somme-echec-1.txt` ;
- les morceaux : `backend-critere-c-tous-1.jsonl` à `-20.jsonl`, et `backend-critere-c-sansvol-1.jsonl` à `-4.jsonl`.

## 5. Les limites du premier chiffre, telles qu'elles sont inscrites
- **Secondes rondes** : les réponses s'enregistrent aux secondes rondes, donc la relecture d'un refus ne présente jamais le cercle refusé ; le complément joue ce chemin. Une certitude née des secondes rondes est classée et revient au Vérificateur.
- **Pause** : « Le modèle n'a pas de membre en pause. […] Un zéro ne dit rien des cercles qui ont un membre en pause. »
- **Curseurs** : le modèle n'en a pas ; le cas de février n'est pas couvert.
- **Un refus juste avant 18h00:21** : « Le premier chiffre ne joue pas un refus reçu juste avant 18h00:21 et relu juste après. Un zéro au premier chiffre ne dit rien de ce passage ; le complément le joue. »
- **Le retour d'onglet après 18h00:21** : « Le retour sur Aujourd'hui après Le Cercle ou Moi, touché après 18h00:21, n'est pas joué : la lecture neuve peut y fixer les places avant l'ouverture. Un zéro au premier chiffre ne dit rien de ce chemin. »
- **Le premier refus seulement**, pour le complément : « Seul le premier refus est joué. Une réponse enregistrée après un refus suivant n'est pas jouée. Un zéro ne dit rien de ce chemin. »
- Et celles du texte unique : des mondes inventés, des heures choisies, le presque sûr non compté, et aucun chiffre n'est une fréquence réelle.

## État
- Aucun fichier du dépôt n'a changé et rien n'est commité : le dernier commit est toujours `69cf1759`.
- **Migration : non.**
- La base n'a été ni démarrée ni arrêtée, et aucune de mes commandes n'a dépassé 10 minutes.
- Je n'ai rien ouvert sous `jeu/textes/` ni sous `docs/essai/`, ni aucun rapport `tension-t-*`.
- Le rapport est pour Game design, Cohérence et le Vérificateur ; l'article 13 s'applique.
