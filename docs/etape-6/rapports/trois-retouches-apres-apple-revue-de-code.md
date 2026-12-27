<!-- Revue de code, recopié mot pour mot par l'orchestrateur (28 décembre 2026). -->

# Trois retouches pour après la relecture d'Apple : la revue de code

**Verdict : non bloquant pour la fusion, OK avec corrections.** Aucun constat bloquant. Six constats à corriger avant de présenter C33 comme une garantie de D-112, et sept mineurs.

Revue en lecture seule : rien lancé, rien modifié. Les chiffres de l'auteur (290,05 et 287,05 px, les trois mesures, 49 à 72 px de marge sur les vrais textes) ne sont pas revérifiés.

Chemins, sous `.claude/worktrees/agent-a4f9dc1447b555a6f/jeu/` :
- `src/serveur/controles-textes.ts` (C33 : lignes 509 à 593 ; l'appel : 733 à 739)
- `tests/navigateur/entree-place.test.ts`
- `tests/socle/entree-place-sans-base.test.ts`
- `public/style.css` (ligne 127)

## Bloquant

Aucun.

## À corriger

**A1. La place suppose un pseudo sur une ligne ; un pseudo long prend 23 px que C33 ne voit pas.**
- Où : `controles-textes.ts:576-579` (`place: 290`, `287`) ; `entree-place.test.ts:43` (« Jean-Baptiste »).
- Scénario : le pseudo va jusqu'à 24 signes (`src/base/migrations/0001-tables.sql:59`). La ligne « {pseudo} : Très défavorable » a 278 px en 360 de large, et « : Très défavorable » en prend environ 112. Un pseudo de plus de 18 à 21 lettres passe donc sur deux lignes, soit +23,2 px. Un texte accepté avec moins de 23 px de marge défile alors chez l'invité.
- L'auteur le dit dans ses limites. Mais le pseudo n'est pas dans la main de Contenu : c'est à la place de le couvrir.
- Correction : mesurer la place avec un pseudo de 24 signes et « Très défavorable » (environ 267 et 264 px), et ajouter ce cas au test du navigateur. Les vrais textes, à 49 px de marge au moins d'après l'auteur, passent encore. Les tests sans base qui épinglent +3, −17 et −10 sont à recaler.

**A2. Rien ne prouve que la place de 375 × 667 vaut sur l'iPhone : elle est mesurée dans Chromium, et l'application tourne sur WebKit.**
- Où : `controles-textes.ts:576-582`.
- Les hauteurs de ligne sont celles de Chromium (23,1875 et 19,703125 px). Hypothèse non vérifiée : WebKit peut poser 23,2 et 19,72 px, ou arrondir. Sur 8 à 10 lignes, l'écart est de 0,2 à 3 px, alors que la marge du calcul est de 0,05 px.
- Scénario : un texte accepté à 1 px près en Chromium défile de 1 à 3 px sur un iPhone SE.
- Correction : garder une réserve de 4 px dans `place` (286 et 283) tant que 1.6 n'a pas été mesuré sur un iPhone SE ou dans le WebKit de Playwright. Plus sûr : faire tourner le même test dans ce WebKit.

**A3. « La place supposée existe » est une inégalité à sens unique ; la zone sûre n'est pas vérifiée.**
- Où : `entree-place.test.ts:116` (`f.e.place <= place`) et ligne 79 (`Emulation.setSafeAreaInsetsOverride`, envoyé `as never`).
- Scénario : si l'émulation cesse d'avoir un effet sans lever d'erreur (changement de Chromium, de la balise viewport), la place mesurée monte à 310 px et l'assertion passe toujours. Une régression de 20 px sur 1.6 dans l'application passe alors sans bruit.
- Correction : `assert.equal(Math.floor(place), f.e.place)`. La place est la même pour les cinq cas. Tout changement d'un autre bloc de 1.6, dans un sens ou dans l'autre, force alors une mise à jour voulue. Ajouter une assertion que le haut de l'écran est bien décalé de 20 px.

**A4. Les largeurs et les tailles du calcul ne sont jamais comparées à l'écran.**
- Où : `controles-textes.ts:576-582` (343, 293, 328, 278, 16 et 13,6 px) ; `entree-place.test.ts:103-106`.
- Le test compare des nombres de lignes sur cinq cas, loin des seuils. Si une gouttière, l'écart du visage ou `.small` change de quelques px, il passe encore et C33 compte trop court.
- Correction : dans le même `evaluate`, relever la largeur des quatre blocs et leur taille de police calculée, et les comparer aux constantes par `assert.equal`.
- À la lecture, les valeurs sont justes : gouttière de 16 px, `.dot` de 40 px, écart de 10 px, visage en `div` (pas le `button.face` à 44 px).

**A5. « Ne compte jamais moins de lignes que l'écran » est prouvé sur 40 comparaisons, pas plus.**
- Où : `entree-place.test.ts:114`.
- Le crénage est écarté par une phrase de commentaire (`controles-textes.ts:545-546`, « presque toujours »). Des paires à crénage positif existent dans la plupart des polices (f devant une apostrophe, un guillemet, une parenthèse). Les ligatures (fi, fl, ff) ne sont pas regardées. La marge est de 0,2 %, soit 0,6 px par ligne.
- Scénario : une ligne remplie à 0,5 px près, avec deux paires « f’ », tient dans le calcul et passe à la ligne à l'écran : +19,7 ou +23,2 px.
- Correction, deux assertions peu coûteuses dans le test de la table :
  1. Pour toute paire de signes de la table (93 × 93), `measureText(a + b)` ne dépasse pas la somme des deux largeurs de plus que ce que couvre la marge. Sinon, relever la marge à la valeur mesurée.
  2. Quelques centaines de phrases inventées (traits d'union, « », fines, apostrophes, chiffres, noms composés), posées dans un bloc caché aux quatre largeurs : `lignesALEcran` ne compte jamais moins que le navigateur.

**A6. 360 × 640 bloquant : une règle nouvelle pour Contenu, à inscrire.**
- Où : `controles-textes.ts:578` ; `textes/FORMAT.md`, ligne C33, colonne source (« D-112 »).
- D-112 point 1 nomme « Chrome sur Android » sans taille et fixe le plancher à 375 × 667. Le journal dit déjà que « 360 × 640 est sous le minimum de D-112 » est une lecture de l'équipe, pas un fait (`docs/decisions.md`, ligne 2088).
- C33 ne modifie donc pas D-112 : il est plus strict, et compatible. Mais il refuse un texte qui tient en 375 × 667 (le cas inventé « amendement retiré » : −17 px en 360, admis en 375), et FORMAT.md donne D-112 comme source des deux tailles.
- Correction : une entrée au journal, par délégation (D-102 point 1), renversable, dite au porteur en une ligne. Corriger la source dans FORMAT.md (« D-112 pour 375 × 667 ; 360 × 640 : lecture de l'équipe »).
- Mon avis : garder 360 bloquant. Il ne coûte rien aujourd'hui, et un texte d'entrée ne se corrige plus une fois servi (C30).

## Mineur

**M1. Deux coupes que le calcul fait et que le navigateur ne fait pas.** `controles-textes.ts:560-561`.
- Une espace ordinaire devant « / », « ) », « , », « . » ou « … » ne coupe pas dans le navigateur (règle LB13 d'Unicode). `split(' ')` y coupe. Exemple : « et / ou ». Les espaces devant « ? ! ; : » » sont déjà insécables par `typographier`.
- Un trait d'union en début de mot (« -elle ») ne coupe plus après lui dans les Chromium récents (règle LB20a ; de mémoire, non vérifié ici).
- Les deux cas sont rares, et ce sont les seuls chemins de coupe qui comptent trop court. Correction : ne pas couper devant ces signes, ni après un trait d'union en tête de mot.
- Tout le reste compte au pire : pas de coupe au tiret, à la barre oblique, devant un chiffre (Blink coupe « 49-|3 », contrairement au commentaire de la ligne 554) ; espaces doubles comptées.

**M2. Un signe absent de la table prend 0,929 em : le plus large de la table, pas de la police.** `controles-textes.ts:544, 550`.
- Le code essaie la lettre de base (décomposition NFD), puis 0,929 em. C'est sûr pour « € », « ł », « ø », « ß », le trait d'union insécable.
- Trop court seulement pour « ‰ », un émoji, un idéogramme : sans objet dans un lot.
- La lettre de base n'est vérifiée que pour 29 lettres françaises (`entree-place.test.ts:133`). « ñ », « ã », « š », « ć » dans un nom de député ne le sont pas. Ajouter les lettres accentuées d'Europe à la liste.

**M3. Le test de la table ne voit pas un signe absent du fichier de police.** `entree-place.test.ts:130-132`.
- Si le `.woff2` ne porte pas un signe (« œ », la fine U+202F), le canevas mesure une police de repli. Ce n'est pas forcément celle de la page (`--fb` : Trebuchet MS, system-ui).
- Correction : mesurer chaque signe avec deux replis (`"Alegreya Sans", monospace` et `"Alegreya Sans", serif`). Deux largeurs égales prouvent que le signe vient de la police.

**M4. Deux commentaires en retard.**
- `tests/socle/textes-sans-base.test.ts:76` dit encore « passe les 32 contrôles ».
- `src/serveur/textes.ts:6` et `:295` disent « C1 à C29 » ; l'import passe maintenant aussi C33.

**M5. L'endroit du constat C33 est une taille d'écran, pas un champ.** `controles-textes.ts:738`. Partout ailleurs, `ou` est un chemin (« raisons[2].texte »). Rien ne casse à la lecture (`outils/cas-communs-c21.ts:82` l'écrit tel quel), et FORMAT.md le dit. À savoir pour qui lira la sortie de l'outil.

**M6. `pretty` sur l'iPhone sous iOS 26 n'est vu par aucun test.** `style.css:127`.
- Les tests de place tournent dans Chromium. L'algorithme de WebKit est différent, et je ne sais pas s'il garantit le même nombre de lignes.
- Les écrans touchés sont parmi les plus serrés (1.2, Répondre 2.3).
- À voir sur un iPhone sous iOS 26, ou dans le WebKit de Playwright, avant la fabrication de l'application qui l'embarque.
- Le risque existe déjà ailleurs dans la feuille (`.small.regle`, l'accueil, `.guess .ans`).

**M7. Aucune assertion ne garde `text-wrap: pretty` sur `.lines`.** L'auteur le dit. Une ligne dans un test du navigateur suffit (`getComputedStyle` sur un `span` de `.lines`).

## Ce qui tient

- **Le sens de l'erreur du calcul.** Hors M1, moins de points de coupe que le navigateur donne au moins autant de lignes. Les phrases sont celles du serveur (`voteAffiche`, `proposePar`, `taRaison`, `typographier`). Le plus long est pris sur les quatre raisons, des deux côtés. Le mode invité est bien le plus chargé : le mode créateur n'a ni verdict, ni pari, ni visage.
- **Les caractères du lot.** C2 (FORMAT.md, ligne 180) impose la forme NFC et refuse l'insécable, l'apostrophe courbe et les invisibles dans le fichier. Le calcul reçoit donc des chaînes propres, et l'insécable et la fine ne viennent que de `typographier`.
- **Pas d'exception possible.** C1 écarte un texte mal formé avant `controlerUnTexte` (`controles-textes.ts:1444`). La date est gardée par `dateValide` (ligne 736).
- **Un refus n'arrête pas le serveur.** L'import est refusé, la base reste telle quelle, le serveur démarre avec le lot précédent, et le journal ne dit que « C33 » et son motif (`src/serveur/textes.ts:15`, `307-309`). Le risque d'un faux positif est donc un lot neuf qui n'entre pas, pas une panne. Il se voit avant, à `npm run controle`.
- **Faux positifs.** Possibles (pas de crénage, signes inconnus à 0,929 em, moins de coupes), par pas de 19,7 ou 23,2 px. Sans effet tant que les vrais textes ont la marge que l'auteur rapporte.
- **Pas de trou entre les deux tailles.** Pour 1.6, l'écart de 6 px vaut jusqu'à 700 px de haut (`style.css:655-658`), et la marge basse de 4 px sous 660 (`:554`). La place ne redescend pas sous 287 px entre 640 et 700 px, ni au-dessus.
- **Le réseau.** Sur 1.6, la phrase hors ligne va dans la ligne d'avis, sans place perdue (`tests/navigateur/reseau-place.test.ts:443`).
- **Le renommage.** Aucune occurrence de `lAssemblee` ni `etLAssemblee` sous `jeu/` (src, public, tests, outils). Les deux valeurs servies sont identiques (« En vrai », « Et en vrai ? »). Les clés ne passent pas par le serveur : clés et écrans voyagent ensemble dans `public/`. Les occurrences restantes sont dans des rapports et des fichiers d'essai, qui décrivent l'état d'avant.
- **`pretty`.** `.lines` n'a qu'une règle (`style.css:127`) et un seul usage (`public/composants.js:160`, des `span` de texte). La propriété s'hérite, donc elle agit bien ligne par ligne, et sur rien d'autre.
- **Hors périmètre respecté.** Rien sous `src/regles/` ni sous les migrations dans le diff. Aucun mot servi ne change.
- **Les tests sans base** épinglent des valeurs exactes (+3, −17, −10, l'écran nommé, le rôle « jour » épargné, C8 seul sur une date fausse). Aucune assertion qui ne puisse échouer, hors l'inégalité de A3.

## Décisions antérieures touchées

- **D-112** : appliquée, non modifiée. C33 est plus strict que son plancher en 360 × 640 (A6) : à inscrire au journal et à dire au porteur.
- **D-163, D-102 point 2** : respectées si rien ne part pendant la relecture. La feuille de style et les clés sont servies à Chrome dès une mise en ligne.
- **D-180, D-183** : aucun mot validé ne change.
- **FORMAT.md, partie 7** : un contrôle bloquant de plus pour Contenu ; sa source est à corriger (A6).
- **D-126 point 5 e** : non concernée, le calcul du portrait n'est pas touché.

## Limites

- **Un écart à mes consignes.** Ma première recherche des anciens noms a porté sur tout le worktree. Elle a renvoyé des lignes de `docs/essai/…/outillage/page/` (du code d'interface de l'essai : noms de clés et « Et l'Assemblée ? »). Je n'ai ouvert aucun de ces fichiers. Aucun texte du lot ni rapport de tension n'est apparu. Les recherches suivantes sont restées sous `jeu/src`, `public`, `tests` et `outils`.
- **Rien n'a tourné.** Les règles de coupe de Chromium et de WebKit (LB13, LB20a, la coupe devant un chiffre) sont citées de mémoire.
- **Le crénage réel d'Alegreya Sans n'est pas lu** : A5 est un risque de principe, à lever par la mesure proposée.
- **La marge des vrais textes n'est pas vérifiée.** Tout le classement « non bloquant » repose sur les 49 à 72 px rapportés par l'auteur. Si un vrai texte d'entrée a moins de 25 px, A1 et A2 deviennent bloquants.
- **Hors du calcul, par nature :**
  - le texte agrandi par le joueur (exception de D-112) ;
  - une police qui ne se charge pas ;
  - Chrome avec sa barre d'adresse sur un téléphone de 360 × 640 (hauteur visible proche de 560 px).
- **À tester avec de vraies personnes ou de vrais appareils :**
  - 1.6 sur un iPhone SE réel, avec un invitant au pseudo de 20 signes et plus ;
  - les résumés de Répondre sur un iPhone sous iOS 26 avec `pretty`.
