<!-- Back-end, le tableau corrigé, recopié mot pour mot par l'orchestrateur (28 décembre 2026). -->

# Le premier chiffre de C : le tableau corrigé

Je n'ai rien construit ni rejoué, et je n'ai lancé aucun passage. Aucun fichier du dépôt n'a changé (dernier commit `69cf1759`). Migration : non.

## 1. Le tableau de la réponse 4
**L'erreur venait de la seule ligne que j'avais regroupée.**
- J'avais écrit « 15 familles, trois cercles, quatre proches, neuf autres formes ; premier compte 14 174 ». Le bon compte est **13 familles, dix formes, premier compte 15 174** : 1 000 de trop dans un sens, 2 familles de trop dans l'autre.
- Mes deux totaux étaient justes, et le script les redonne depuis les fichiers gardés : 106 familles, 1 815 paires (13 278 groupes), 27 337 au premier compte, 2 761 au second. Ils sont recoupés par le total des 150 familles : 49 783 et 3 673.
- Les 108 familles et les 26 337 du Vérificateur sont la somme de mes lignes telles que je les avais écrites. Sa remarque est donc juste sur les lignes, mais la cause n'est pas celle qu'il suppose : la ligne « 4 familles, 3 cercles, 4 proches (2+2+2) » est exacte (familles 45, 109, 114 et 139).
- Voici le tableau entier, sans regroupement, recalculé depuis les fichiers gardés. Il compte 22 formes de comptes. Une même répartition de proches peut donner deux formes : par exemple, la répartition « 2+2+2 » à quatre proches donne trois lignes.

| | Familles | Forme | Chiffre 1 : paires (groupes) | Premier compte | Second compte | Numéros |
|---|---|---|---|---|---|---|
| 1 | 26 | 2 cercles, 4 proches (4+3 ou 3+4) | 0 | 12 558 | 624 | 1 4 5 8 14 26 29 35 59 64 65 73 75 76 81 86 90 92 99 111 120 121 123 132 140 142 |
| 2 | 12 | 2 cercles, 4 proches (4+2 ou 2+4) | 0 | 5 100 | 288 | 7 19 22 42 44 60 66 84 85 130 133 145 |
| 3 | 6 | 2 cercles, 4 proches (4+4) | 0 | 4 788 | 0 | 2 6 54 78 118 122 |
| | **44** | **avec un cercle de quatre proches** | **0** | **22 446** | **912** | |
| 4 | 25 | 2 cercles, 3 proches (3+2 ou 2+3) | 0 | 2 475 | 200 | 17 23 25 34 38 41 46 47 51 52 57 61 67 69 91 93 94 97 103 104 105 106 131 135 143 |
| 5 | 23 | 2 cercles, 4 proches (3+2 ou 2+3) | 230 (1 656) | 2 070 | 322 | 9 30 32 36 40 48 49 50 55 62 70 74 80 83 98 100 112 124 125 126 136 137 149 |
| 6 | 21 | 2 cercles, 3 proches (2+2) | 84 (1 008) | 588 | 126 | 3 10 15 16 24 31 37 68 71 72 82 87 107 108 115 119 127 128 141 148 150 |
| 7 | 9 | 2 cercles, 4 proches (3+3) | 72 (432) | 1 512 | 216 | 12 27 28 39 79 89 96 117 147 |
| 8 | 7 | 2 cercles, 3 proches (3+3) | 0 | 1 190 | 0 | 18 20 21 33 43 56 63 |
| 9 | 4 | 3 cercles, 4 proches (2+2+2) | 318 (2 040) | 2 316 | 428 | 45 109 114 139 |
| 10 | 2 | 3 cercles, 4 proches (3+3+2) | 204 (1 506) | 2 888 | 234 | 13 88 |
| 11 | 2 | 3 cercles, 4 proches (2+3+3) | 128 (1 110) | 2 836 | 230 | 102 146 |
| 12 | 2 | 3 cercles, 4 proches (2+2+3) | 154 (1 488) | 2 012 | 184 | 110 129 |
| 13 | 2 | 3 cercles, 4 proches (2+2+2) | 0 | 1 500 | 0 | 53 144 |
| 14 | 1 | 3 cercles, 4 proches (3+3+2) | 117 (759) | 1 449 | 133 | 134 |
| 15 | 1 | 3 cercles, 4 proches (3+2+2) | 75 (541) | 1 055 | 137 | 101 |
| 16 | 1 | 3 cercles, 4 proches (2+2+2) | 42 (270) | 264 | 14 | 116 |
| 17 | 1 | 3 cercles, 4 proches (2+2+3) | 82 (435) | 967 | 97 | 77 |
| 18 | 1 | 3 cercles, 4 proches (3+2+2) | 69 (545) | 965 | 83 | 138 |
| 19 | 1 | 3 cercles, 4 proches (2+3+2) | 87 (538) | 1 020 | 142 | 113 |
| 20 | 1 | 3 cercles, 4 proches (3+2+2) | 65 (348) | 997 | 72 | 95 |
| 21 | 1 | 3 cercles, 4 proches (2+2+3) | 82 (581) | 985 | 134 | 11 |
| 22 | 1 | 3 cercles, 3 proches (2+2+2) | 6 (21) | 248 | 9 | 58 |
| | **106** | **sans cercle de quatre proches** | **1 815 (13 278)** | **27 337** | **2 761** | |
| | **150** | **toutes** | **1 815 (13 278)** | **49 783** | **3 673** | |

**Les lignes qui changent par rapport à mon rapport :**
- La ligne regroupée « 15 familles, neuf autres formes » disparaît. Elle est remplacée par ses dix lignes réelles : 10, 11, 12, 14, 15, 17, 18, 19, 20 et 21. Ensemble, elles font 13 familles, 1 063 paires (7 851 groupes), 15 174 au premier compte et 1 446 au second.
- La ligne « 3 cercles, 4 proches (2+2+2), autre forme » est maintenant la ligne 16.
- Les autres lignes et les totaux ne changent pas.
- Rien ne change dans ce que j'en tirais : chiffre 1 nul dans les 44 familles qui ont un cercle de quatre proches ; dans chaque forme, chiffre 1 non nul dans toutes ses familles ou dans aucune ; 72 familles avec un chiffre 1 non nul.

## 2. Le genre 4 dans l'ancienne version (une ligne)
**Oui, c'est bien la cause.** Dans l'ancienne version, la manche refusée revient à 18h01 et tombe sur l'écran vide. La relance à cinq secondes, une arrivée qui vide la mémoire, l'ouvrirait à 18h01:05, mais le moteur s'arrête après 18h01 (`if (e.t > 60) break`) et lit la vue finale à 18h01 (`tests/socle/moteur-d-horaires.ts`, l.272 à 279 et 385 à 399). C'est vrai des 20 certitudes à manche « jamais ouverte » des cinq familles recalculées : les 8 de genre 4 et les 12 de genre 3 ont toutes leur seul écran vide à 18h01, en dernière ligne. C'est donc un effet de l'heure de lecture, pas un écran que Marie garde.

Le script jetable est supprimé. Je n'ai rien ouvert sous `jeu/textes/` ni sous `docs/essai/`, ni aucun rapport `tension-t-*`. La base n'a été ni démarrée ni arrêtée.
