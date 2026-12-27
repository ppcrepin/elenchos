<!-- Revue de code (modèle de relecture), recopié mot pour mot par l'orchestrateur (27 décembre 2026). -->

# La ligne datée et l'accueil : la revue de code

**Verdict : OK avec corrections.** Aucun constat bloquant dans le code. Un test du navigateur reste rouge après fusion (constat 1) : c'est un choix à trancher avant de fusionner, pas un défaut de code.

- **Migration : non.** `git diff --stat f1b766e9 16983f80 -- jeu/src/base/migrations/` est vide, et il l'est aussi depuis la base commune avec la branche de travail.
- **Calcul du portrait touché : non.** Rien sous `jeu/src/regles/`. Le commit ne touche que `phrases.ts`, `controles-textes.ts`, `accueil.js`, deux commentaires d'outils et des tests.

Tout a été relancé dans la fusion d'essai (`(scratchpad) orch-wt-d180`, `65799b5a`) :

| Contrôle | Résultat |
|---|---|
| `npm run -s controle` | « Contrôle : OK » |
| `tests/socle/*-sans-base` | 311 sur 311 |
| `avis-du-cercle` + `compte` | 37 réussis, 1 sauté |
| `reseau-place` | 9 sur 10 |

## Ce qui est vérifié et juste

- **`voteAffiche`, toutes les formes** (`jeu/src/serveur/phrases.ts:208-220`). J'ai sorti les 22 combinaisons que C9 permet : chaque ligne correspond au tableau du rapport, partie 1.
  - La motion donne « Le 3 juin 2025, à l’Assemblée nationale, avant même l’examen de ses articles. » : deux virgules, pas de point parasite.
  - Les espaces insécables de la date tiennent, y compris avec « 1er » ; la virgule n'en ajoute ni n'en retire.
  - La ligne permise la plus longue fait 192 signes avec la date d'exemple (amendement adopté, navette, texte retiré).
- **Le lien avec C7** (`jeu/src/serveur/controles-textes.ts:366-373` et `:549-551`). `lienDuScrutin` rend la même chaîne que l'expression d'avant, et la comparaison, le code, la sorte et le motif du constat sont identiques. Aucun refus ni calcul ne change.
- **Les deux nouveaux tests** (`jeu/tests/socle/phrases-sans-base.test.ts`, vers les lignes 66-115) prouvent ce qu'ils disent.
  - Contrôle fait à la main : le lot inventé intact n'a aucun constat bloquant et atteint la base (erreur sur la base absente).
  - Le même lot avec un lien `senat.fr` est refusé avec `controle: 'C7'`, avant toute demande à la base.
  - « La base garde le lot précédent » est prouvé par construction (base absente, donc jamais touchée), pas par un test avec base.
- **Aucune autre phrase servie ne change.** Dans `src/` et `public/`, seules bougent `voteAffiche` et `ACCUEIL.texte` (`jeu/public/textes/accueil.js:17`), mot pour mot la phrase de D-180. `pages.js:29` et `:80` gardent « puis tu devines », comme le veulent D-180 et UX.
- **La taille fixe des réponses** : `taille-fixe-sans-base` passe. Son `voteMax` parcourt tous les objets, étapes, suites et dates par la vraie fonction, donc avec la nouvelle ligne.
- **« N1 tient d’un bloc en 375 × 667 »** (`jeu/tests/navigateur/compte.test.ts`, vers 437-459) passe et il est sensible. Mesuré à part : phrase réelle, 4 lignes, contenu 469 sur 469 ; phrase quadruplée, 514 sur 469, donc le test casserait. Les trois polices sont chargées. Je retrouve les chiffres du constructeur en 320 × 568 (350 sur 350).

## Constats

**1. À corriger (décision avant fusion) : `reseau-place`, 1 px en Android 360 × 640.** `jeu/tests/navigateur/reseau-place.test.ts:363` (donnée), `:384` (assertion), test en `:421`.
- La cause est très probablement la ligne plus longue : 10 sur 10 sur la tête de la branche de travail (`5743d869`), 9 sur 10 dans la fusion, avec « entree_revele : -1 ».
- Je n'ai pas isolé `16983f80` de `f1b766e9` par une exécution. Dans ce test, seule la ligne du vote change entre les deux commits.
- Le test n'est pas affaibli. Mais la fusion rend `npm run test:navigateur` rouge : il faut gagner la place (Direction artistique et UX) ou accepter ce cas par écrit et adapter le test en le disant.

**2. À corriger : le « pire cas » de l'écran révélé du défi n'est pas le pire.** Même fichier, `:363`.
- Il sert la ligne courte, « … Le Sénat devait encore voter. », environ 75 signes.
- La ligne permise la plus longue en fait 192, soit plusieurs lignes d'écran de plus.
- Je n'ai trouvé aucun test du navigateur qui mesure cet écran avec une ligne d'article ou d'amendement (`entree`, `defi-arrete`, `defi-arrete-lien`, `porte-web`).
- Le trou existait avant ce commit, mais le commit ajoute 25 signes à toutes les formes. D-180 point 5 demande que les trois endroits soient vus sur le plus petit écran.
- À mesurer avec la ligne la plus longue qu'un texte d'entrée peut porter, en 375 × 667 d'abord. Je ne l'ai pas mesuré.

**3. Mineur : `avis-du-cercle`, le changement de données est légitime et ne masque pas de défaut.** `jeu/tests/navigateur/avis-du-cercle.test.ts:50` et `:82`.
- Le soir « mixte » est un scénario construit pour avoir un écran au-dessus de 112 px et un en dessous. L'assertion (`:328-329`) est intacte.
- Le pire cas garde le vote long (`:76`, `:322-324`, `:338`) et ne déborde toujours pas.
- Le commentaire `:48-49` dit « à un mot près » : `MOYEN` est en fait 23 signes plus court que l'ancien `LONG`.
- `MOYEN`, comme `LONG` avant lui, est une forme que C9 refuse (amendement rejeté en navette). La phrase est la même que la forme permise, mais mieux vaudrait `adopte`.
- Effet sur le produit, à dire à la Direction artistique et à UX : avec le vote long, le cercle « bureau » passe sous 112 px (103,1 px selon le constructeur, non remesuré), donc le dessin de l'avis disparaît un soir où il s'affichait.

**4. Mineur : le test de C7 peut être durci en deux lignes.** `phrases-sans-base.test.ts`, test « C7 bloque ».
- Ajouter `r.controle === 'C7'`. Aujourd'hui, il vérifie « refusé » et « un C7 bloquant dans le verdict », pas que C7 est le motif retenu.
- Ajouter le contrôle positif : le lot intact n'est pas refusé par les contrôles.
- Dans le test « pour tout vote », la première assertion (l'origine de `lienDuScrutin`) fige la fonction, pas le contrôle. C'est le troisième test qui garde vraiment le lien.

**5. Mineur : deux commentaires périmés** citent encore « Le 9 octobre 2024. Le Sénat devait encore voter. » : `jeu/src/serveur/phrases.ts:12` et `jeu/src/contrat.ts:119`.

**6. Mineur : dans le test de N1, `basVisible` ne distingue rien.** Le bas reste collé à l'écran même quand le contenu déborde (mesuré : bas à 667 dans tous les cas). Seul `defile` protège. Le titre du test promet « le bas se voit » : à dire dans le commentaire, ou mesurer le dernier élément du corps.

**7. Mineur, pour UX : « quoi. » seul sur une quatrième ligne en 375 × 667.** Je confirme les 4 lignes sous Chromium. L'écran tient, avec de la marge : la phrase doublée ne déborde pas encore.

## Limites

- Aucun test avec base n'a tourné : PostgreSQL ne répond pas ici. `socle/revelation.test.ts`, `textes.test.ts`, `taille-fixe.test.ts` et les autres restent à lancer avant la mise en ligne.
- Chromium seulement, pas WebKit : les retours à la ligne et le pixel du constat 1 peuvent différer sur un vrai iPhone.
- Je n'ai lancé que `reseau-place`, `avis-du-cercle` et `compte` côté navigateur. Les autres chiffres du tableau du constructeur ne sont pas revérifiés.
- Je n'ai fait aucun test par mutation sur fichier (aucune écriture permise). La sensibilité des tests est établie par des exécutions en mémoire (lot modifié, phrase allongée dans la page).
- Je n'ai relu de `docs/decisions.md` que D-180, et les avis de Juridique et d'UX seulement par extraits. Rien ouvert sous `jeu/textes/`, `docs/essai/` ni `a-ne-pas-ouvrir`.
- « À l’Assemblée nationale » n'est exact que si chaque fiche est fidèle à son scrutin : C7 vérifie le site du lien, pas la date ni l'issue. Le constructeur le dit aussi.
