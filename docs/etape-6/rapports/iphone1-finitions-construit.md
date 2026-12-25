# La version iPhone, partie 1 : les finitions des écrans

*Recopié par l'orchestrateur, d'après le rapport de l'auteur du 25 décembre 2026 (branche iphone-1, tête ada4e7cc, non encore fusionnée).*

Six des huit finitions demandées sont faites, en cinq commits courts, et toute la série de tests passe. Deux ne sont pas faites :
- le voile plus foncé en mode sombre, faute de valeur dans les rapports ;
- la phrase d'UX pour le plus petit iPhone, qui va dans l'annonce et non dans le code.

Dans `(copie de la version iPhone)`, branche `iphone-1`, partie de `7b336ec`. Rien n'est poussé.

**La tête :** `ada4e7cc`.

**Migration : non**, comme attendu. `jeu/src/base/migrations/0015-departs.sql` ne change pas. Aucun fichier SQL n'est touché.

**Pas touchés :** `PREMIERE_FABRICATION_DEFI_ARRETE` et `PREMIERE_FABRICATION_PHRASE_SANS_CURSEUR`.

## Les commits

| Commit | Ce qu'il fait |
|---|---|
| `fbeb6052` | Le filet sous « Fermer » collé, et le fondu de suite en bas (D-140 point 6) |
| `473f2ad4` | Deux commentaires de `cercles.ts`, sans changement de code (dernière revue, remarques 1 et 3) |
| `515919c9` | Le test d'un refus né sans lien (dernière revue, remarque 2) |
| `ea33e612` | La boîte de la croix contient son dessin (revue des écrans, remarque d) |
| `ada4e7cc` | Deux relectures à la fois gardent le lien du défi (revue des écrans, remarque c) |

En tout, 7 fichiers changés, 195 lignes ajoutées et 15 retirées. Fichiers touchés :
- `public/ecrans/droits-pages.js`, `public/ecrans/entree.js`, `public/style.css` ;
- `src/serveur/routes/cercles.ts`, pour des commentaires seulement ;
- trois fichiers de test : `droits-pages`, `defi-arrete`, `avis-du-cercle`.

## 1. D-140 point 6 : les finitions de la feuille « Qui, durée, droits »

### Le filet sous « Fermer » collé : fait

J'ai repris les valeurs d'UX telles quelles :
- 1 px en `--line`, au bas de la rangée, sur toute la largeur de la feuille ;
- il paraît dès le premier pixel défilé et part quand on revient en haut ;
- un filet, pas une ombre.

Comment c'est construit :
- La feuille dessine le filet par-dessus son contenu. La zone qui défile ne peut pas le porter : elle couperait tout ce qui dépasse de sa largeur.
- Une petite fonction mesure où il va (`suivreLesBords`, dans `droits-pages.js`). Elle repasse à chaque défilement et à chaque changement de taille : polices, fenêtre, texte agrandi.

### Le fondu de suite en bas : fait, mais sa hauteur reste à confirmer

Ce qui est construit :
- 24 px en bas de la zone qui défile, du transparent vers la couleur de la feuille ;
- il reste tant qu'il y a du contenu en dessous ;
- on peut toucher un lien qui passe dessous.

Il ne paraît que là où la feuille défile : en 320 × 568, ou avec le texte agrandi.

**Valeur à confirmer.** UX propose « environ 24 px » et dit que la hauteur revient à la Direction artistique. La Direction artistique ne l'a pas réglée dans son rapport. J'ai donc mis les 24 px d'UX, et le commentaire de `style.css` le dit.

### Ce qui ne change pas au repos

En 375 × 667 et en 390 × 844, l'ouverture ne défile pas : ni filet ni fondu. Les captures avant et après y sont identiques octet par octet.

En 320 × 568, la feuille montre au repos le fondu du bas : c'est le signe voulu qu'il y a une suite.

### Le test du filet et du fondu

Dans `droits-pages.test.ts`, en 320 × 568, clair et sombre :
- au repos, puis à 1 px défilé, au bout, et revenue en haut ;
- la place, la largeur et la couleur du filet ;
- le fondu au bas de la zone, et un toucher qui passe à travers ;
- en 375 × 667, ni l'un ni l'autre.

Contre-épreuve, dans le test : sans la fonction qui mesure, ni filet ni fondu.

### Le voile plus foncé en mode sombre : pas fait, valeur manquante

UX propose « un voile plus foncé que la feuille » et laisse le choix à la Direction artistique. Aucun des deux rapports ne donne de couleur. Je ne l'ai pas inventée.

Le voile reste à 45 % de #1C1612, la couleur de la feuille en mode sombre. Il faut que la Direction artistique donne sa valeur.

### La phrase d'UX sur le plus petit iPhone (partie 3 b) : rien dans le code

D-140 la place dans l'annonce de l'iPhone, après le circuit de relecture. Rien dans le dépôt ne la porte : ni le code, ni `jeu/CONTRAT.md`, ni `jeu/DECISIONS-TECHNIQUES.md`. C'est donc à l'orchestrateur. La voici, prête :

> « Sur le plus petit iPhone, le SE de 2016, certains écrans défilent encore. L'écran du vote, dans de rares cas. L'ouverture de « Qui, durée, droits », dans la carte d'accord, à chaque fois. « Fermer » et le bouton principal restent toujours visibles. Les iPhone plus récents ne sont pas concernés. »

## 2. Les remarques c et d de la revue des écrans

### c. Deux relectures à la fois (`entree.js`) : corrigé, sans test par l'écran

Ce qui change :
- Une seconde relecture garde le lien que la première a gardée, au lieu de le remplacer par rien.
- Le lien gardé ne s'efface que quand plus aucune relecture n'est en route.
- Le compteur `derniereRelecture` ne servait qu'à cela : il est retiré.

**Pas de test par l'écran.** Je n'ai pas réussi à faire naître le cas depuis l'écran :
- les deux appels sans la garde sont dans un geste ;
- une sonde, jetable et retirée, montre que pendant une relecture l'écran attend sans offrir aucun geste.

La correction rend le code solide pour un cas qui ne se produit pas aujourd'hui. Les 16 tests des relectures passent, et `entree` entier aussi (110 sur 110).

### d. La boîte de la croix à 44 px pour un dessin de 44,8 (`style.css`) : corrigé

Ce qui change :
- la boîte fait 44 px au moins, et grandit avec son dessin quand celui-ci les dépasse (texte réglé à 32 px) ;
- à la taille par défaut, rien ne change : 44 × 44.

Aucune valeur n'est nouvelle. Mais **la Direction artistique n'a pas été consultée** : je ne peux pas lancer d'autre agent. C'est le choix qui ne change rien au repos, à lui faire confirmer.

Test (`avis-du-cercle.test.ts`) :
- 44 × 44 à la taille par défaut ;
- à 32 px, la boîte contient le dessin.

Contre-épreuve dans le test : la boîte fixée à 44 px, le dessin déborde.

## 3. Les trois remarques faibles de la dernière revue

- **Remarque 1 (`cercles.ts`, lignes 346-347).** Un commentaire dit pourquoi la liste donnée est `l.jour` alors que `semaine` est demandée pour son dimanche. Il dit aussi ce qu'il faudrait faire si l'on retirait ce court-circuit. Pas de changement de code.
- **Remarque 3 (`cercles.ts`, ligne 54).** La longue ligne de l'en-tête est recoupée à la largeur des autres.
- **Remarque 2 (un refus né sans lien).** Nouveau test (`defi-arrete.test.ts`) :
  - le défi arrêté est montré par l'état, sans lien ;
  - « Effacer » est refusé faute de session ;
  - puis le lien du défi est touché, sans relecture de l'état ;
  - l'écran dit « Ce lien ne marche pas », et le test vérifie que l'état n'a pas été relu.

  Contre-épreuve : avec le code d'avant `c267e4d`, qui faisait passer l'état en premier, le test échoue et le refus reste à l'écran.

## Les vérifications, sur la tête `ada4e7cc`

- **La série entière, fichier par fichier, en cinq parts de moins de dix minutes** (base jetable sur le port 55078, `IGNORER_HORAIRES=oui`) :
  - 117 fichiers : interface, règles, socle et navigateur ;
  - 2 488 tests : 2 487 passés, 1 sauté (les captures d'`avis-du-cercle`, sans `ELENCHOS_CAPTURES`), 0 échec ;
  - le plus long fichier : `entree`, 205 s.
- `npx tsc -p tsconfig.json --noEmit` : 0. `npx tsc -p tsconfig.interface.json --noEmit` : 0.
- `npm run -s controle` : 0, lu en entier, sans `tail`. Textes OK, puis « Contrôle : OK (types, secrets dans les fichiers et l'historique, …) ». Dans ce clone sain, l'historique git est lu, contrairement à la copie d'avant.
- `npm run -s build` : 0, 217 tests.
- La base est arrêtée et effacée. Mes fichiers de travail sont effacés, sauf les captures.

## Ce qui reste

1. **La Direction artistique** a trois choses à trancher :
   - la couleur du voile en mode sombre : pas fait, valeur manquante ;
   - la hauteur du fondu : 24 px, pris chez UX ;
   - le choix pour la croix (remarque d).
2. **La phrase d'UX** pour le plus petit iPhone, dans l'annonce de l'iPhone, après le circuit : c'est à l'orchestrateur.
3. **À voir sur le simulateur, ou sur un iPhone SE de 2016 sous iOS 15**, avant la version : la rangée collée, le filet, le fondu, et `ResizeObserver` (présent depuis iOS 13.4). Tout n'est vérifié que dans Chromium. Il faut aussi y voir VoiceOver qui remonte vers un titre caché sous la rangée.
4. **Le test avec 3 à 5 personnes** qu'UX propose sur le faux bas de page n'est pas fait. Il sort de ce chantier.
5. **Un point vu en passant.** Pendant la série, le proxy a refusé deux connexions sortantes : `www.conseil-constitutionnel.fr` et `web.archive.org`. Une page ouverte par un test suit sans doute un lien externe. Aucun test n'échoue, mais une série hors ligne ne devrait rien demander au dehors. Je ne l'ai pas cherché plus loin.

## Les captures

Dans `(scratchpad de la session)/iphone1-captures/`, à double densité.

**La feuille « Qui, durée, droits » ouverte, avant et après** (`avant-…` et `apres-…`) :
- 320 × 568, clair et sombre : en haut, défilée de 70 px, défilée au bout (l'ouverture défile de 141 px) ;
- 375 × 667 et 390 × 844, clair et sombre : en haut. Elles ne défilent pas, et l'avant et l'après sont identiques.

**L'écran du dimanche, pour UX et la Direction artistique :**
- `dimanche-sans-faute-dix-courts-320x568.png` : en 320 × 568, Le Sans-Faute à dix titulaires aux pseudos courts. On y voit les dix petits visages.
- `dimanche-sans-faute-dix-320x568.png` : le même avec dix pseudos longs, en 320 × 568. Le serrage y retire les visages : le titre les nomme tous, sans visage.
- `dimanche-sans-faute-dix-375x667.png` : les pseudos longs en 375 × 667, avec les dix petits visages.

Je les ai prises avant les changements. Ces écrans montrent la croix, mais à la taille de texte par défaut sa boîte reste à 44 × 44 : ils ne changent pas.
