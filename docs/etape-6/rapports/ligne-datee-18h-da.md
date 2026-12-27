<!-- Avis de la direction artistique, recopié mot pour mot par l'orchestrateur (27 décembre 2026). -->

# La ligne de 18h à l'écran : l'avis de la direction artistique

Fichiers lus sur la branche du constructeur : `.claude/worktrees/agent-a759a0c56ff079214/jeu/public/style.css`, `…/jeu/public/ecrans/entree.js` (`dessinerRevele`), `…/jeu/public/ecrans/socle.js` (`accueil`), `…/jeu/tests/navigateur/reseau-place.test.ts`. J'ai lu aussi les mesures du constructeur dans le scratchpad : `(scratchpad) construire-assemblee-mesure-accueil.txt` et `(scratchpad) construire-assemblee-nav2-reseau-place.txt` (« entree_revele : -1 »).

## 1. L'écran révélé du défi (1.6) en 360 × 640 : prendre 4 px là où rien ne se voit

**Ma recommandation.** Ajouter une ligne dans le bloc `@media (max-height: 660px)` qui existe déjà (`style.css`, lignes 543 à 550) :

```css
[data-ecran="entree_revele"] .corps { padding-bottom: 4px; }
```

- **Gain : 4 px.** En 360 × 640, au pire cas du test, l'écran passe de −1 px à environ +3 px. C'est calculé, pas mesuré.
- **Où elle joue : sous 660 px de haut seulement**, le seuil des très petites hauteurs du lot A.
  - En 375 × 667 et au-dessus, rien ne change.
  - En 320 × 568, elle rend aussi 4 px, sans effet nuisible.
- **Ce qui se voit : rien ne bouge d'un écran à l'autre.**
  - Entre 1.5 et 1.6, le bandeau « Texte 1 sur 3 », le titre et « Texte suivant » restent à leur place.
  - Seul l'air sous le dernier paragraphe raccourcit : 12 px au lieu de 16 avant la ligne d'avis réservée, vide d'ordinaire.
  - Entre la dernière ligne et le bouton, il reste environ 41 px au lieu de 45.
  - Quand le message du réseau occupe la ligne d'avis, son filet du haut passe à 9 px de la dernière ligne au lieu de 13. Il se lit toujours comme un état du système.
- **Pourquoi cette marge-là.** C'est la seule place de l'écran qui n'est pas dessinée. Les 8 px du bas du corps s'ajoutent aux 8 px du haut de la zone du bas, puis à la ligne réservée. C'est l'air le plus large de l'écran, et personne n'y lit une intention.

**Les autres leviers, écartés** (gain en 360 × 640) :

| Levier | Gain | Pourquoi non |
|---|---|---|
| Filet entre le pari et « En vrai » (`.rule`, marge de 2 px à 0) | 4 px | Le filet n'aurait plus que l'air d'un écart entre deux lignes (6 px), et la pause avant la vérité s'affaiblit. C'est mon second choix si le premier ne suffit pas. |
| Écart de la zone du bas (`.bas`, de 8 à 6 px) | 2 px | Il ne laisse que 1 px de marge, et la bande du réseau viendrait à 5 px du bouton. |
| Interligne du petit texte (de 1,45 à 1,35) | environ 7 px | Il casse l'échelle typographique : la ligne datée n'aurait plus le même interligne qu'à 18h (2.7d). |
| Marge du haut du corps, ou du bandeau | 2 à 4 px | Le bandeau, repère du défi, sauterait entre 1.5 et 1.6. |
| Écarts du corps | 0 | Ils sont déjà à 6 px sous 660 px de haut. |

**Accepter ce pire cas : non.** Depuis le lot A, aucun écran du défi ne défile en 360 × 640 (D-119). Accepter ferait une exception à présenter au porteur (D-112 point 3), pour 1 px, alors que 4 px invisibles suffisent.

**Une réserve qui compte plus que ce pixel : le pire cas du test n'est pas le pire cas de la ligne datée.**
- Le test prend la forme « texte, navette » : 74 signes, 2 lignes à cette taille.
- D'autres formes sont bien plus longues :
  - « amendement, navette, retiré » : environ 192 signes ;
  - « article, navette, retiré » : environ 165 signes ;
  - la résolution : environ 129 signes.
- Sur 1.6, en 360 × 640, cela donne 3 à 4 lignes, soit 20 à 40 px de plus. Aucun réglage invisible ne couvre cela.
- Si les trois textes du défi d'entrée ne sont jamais que des textes entiers ou des motions, le test est bien le pire cas, et la ligne ci-dessus suffit. C'est à confirmer par Contenu ; je n'ai pas ouvert le lot.
- Sinon, il faut agir ainsi :
  - en 375 × 667, le premier levier est d'ajouter `[data-ecran="entree_revele"]` à la liste du bloc `@media (max-height: 700px)` (lignes 645 à 647), comme les autres écrans du défi. Les 9 écarts passent de 8 à 6 px, soit 18 px de gagnés ;
  - en 360 × 640, il ne reste aucun levier invisible : il faut une coupe d'UX ou une exception présentée au porteur.
- Dans tous les cas, Front-end devrait ajouter la forme la plus longue au test de 1.6, par `voteAffiche`, comme le fait déjà `avis-du-cercle`.

## 2. L'accueil : « quoi. » seul sur la quatrième ligne

**Ma recommandation : `text-wrap: pretty` sur le paragraphe du texte, et rien d'autre.**

```css
[data-ecran="accueil"] .corps > .p + .p { text-wrap: pretty; }
```

- **Le sélecteur ne prend que le texte**, c'est-à-dire le paragraphe qui suit la promesse.
  - La promesse (formule figée, D-002) garde sa coupe d'aujourd'hui sur tous les moteurs.
  - La ligne d'avis n'est pas touchée : c'est un `.avis-ligne`, pas un `.p`.
- **Sans media query**, à toutes les tailles : la règle n'agit que si la dernière ligne serait trop courte.
- **C'est l'outil que le système utilise déjà** pour le texte courant : la phrase du jour, la raison d'inviter, « Rien à deviner… », la règle de Deviner, la raison d'une carte. Je l'avais aussi proposé pour `.lines` (`captures-finales-da.md`, partie 4).

**Pourquoi il faut l'éviter.**
- C'est le premier écran du créateur.
- « qui avait dit quoi » est l'expression même du jeu. La couper laisse la chute seule sur sa ligne.
- Isolé, « quoi. » se lit comme le « quoi » de l'oral (« c'est comme ça, quoi. »).
- Une ligne entière pour cinq signes, sous une promesse de deux lignes pleines, déséquilibre le bloc.

**Ce que donne chaque solution.** Pour « rien », les chiffres en 320 et en 375 sont mesurés par le constructeur dans Chromium. Le reste est estimé : environ 57 signes par ligne en 343 px de large, 55 en 328 px, 48 en 288 px.

| | 320 × 568 | 360 × 640 | 375 × 667 | WebKit (iPhone) |
|---|---|---|---|---|
| Rien | dernière ligne « découvre qui avait dit quoi. » (mesuré) | non mesuré ; estimé : 2 à 4 mots en dernière ligne | « quoi. » seul (mesuré) | sans doute la même coupe ; ou bien 3 lignes, si « politique. » tient en première ligne à 1 ou 2 px près |
| Espace insécable entre « dit » et « quoi. » | aucun effet | sans doute aucun effet | « dit quoi. » sur la 4e ligne : deux mots courts, la ligne reste presque vide | le même effet sur tous les iOS, dès iOS 15 |
| `text-wrap: pretty` | aucun mot seul à corriger ; toujours 4 lignes | au plus quelques mots déplacés ; toujours 4 lignes | 2 à 4 mots descendent (par exemple « avait dit quoi. ») ; toujours 4 lignes | iOS 26 et après (de mémoire) : le paragraphe entier est repris, la dernière ligne protégée ; iOS 15 à 18 : ignoré, comme « rien » |

**Pourquoi pas l'espace insécable**, ni seule ni en plus de `pretty` :
- **elle change la chaîne validée** mot pour mot (D-180 point 2). Les tests qui figent `ACCUEIL.texte` et la relecture de Cohérence devraient la suivre, pour un caractère invisible ;
- **elle ne règle qu'à moitié en 375 × 667** : la dernière ligne garde deux mots courts ;
- **elle ne se reprend que dans un cas** : si un iPhone sous iOS 18 ou avant montre encore « quoi. » seul (sur l'iPhone du porteur ou au simulateur).

**La hauteur.**
- `pretty` ne devrait pas ajouter de ligne : dans Chromium, il ne reprend que les quatre dernières lignes, ici le paragraphe entier.
- Même s'il en ajoutait une (23 px), l'accueil a de la place. D'après la feuille de style, il reste environ 160 px libres en 375 × 667 et environ 95 px en 320 × 568.
- Le test « N1 tient d'un bloc en 375 × 667 » (`compte.test.ts`) le vérifie. Je demande d'y relever aussi la dernière ligne du texte en 320 × 568, 360 × 640 et 375 × 667.

## Décisions antérieures touchées

- Aucune.
- Point 1 :
  - D-112 est tenue sans exception ;
  - les valeurs du resserrement du lot A ne changent qu'à un endroit, sur un seul écran, sous 660 px de haut ;
  - le dessin de 1.6 (D-014) et la palette (D-012) ne bougent pas.
- Point 2 :
  - aucun mot ne change (D-180 point 2), et la promesse (D-002) n'est pas touchée ;
  - l'espace insécable, si on la retenait, toucherait la lettre de D-180 point 2.

## Limites

- **Je n'ai rien mesuré moi-même** : je n'ai ni navigateur ni WebKit. Les pixels viennent de la feuille de style et des mesures du constructeur. Front-end doit relancer `reseau-place` et `compte`, et vérifier qu'aucun test ne fige la marge du bas de `.corps` sur tous les écrans.
- **La coupe exacte de l'accueil avec `pretty` est une estimation**, tout comme les lignes en 360 × 640 : le constructeur n'a pas mesuré l'accueil à cette taille.
- **`pretty` dans WebKit à partir d'iOS 26 : c'est de mémoire**, à vérifier. Le résultat est à voir sur l'iPhone ou au simulateur en 375 × 667, au moment où la Direction artistique regarde les captures, avant le « Je suis prêt. » (D-180 point 5).
- **Le 360 × 640 des tests est la fenêtre visible.** Un vrai Chrome Android de cette taille a moins de hauteur, à cause de la barre d'adresse ; c'est une limite déjà connue.
- **Hors brief, une remarque seulement** : la même règle rendrait 4 px à la raison du défi, qui ne garde que 0,6 px en 360 × 640 (D-118 point 9 m). Je ne la propose pas sans mesure.
- **J'ai lu le journal en partie seulement** : D-112, D-180, et les passages trouvés par recherche (360 × 640, la marge de 24 px, `text-wrap`). Le fichier fait 1 Mo. Je n'ai rien ouvert sous `jeu/textes/`, `docs/essai/` ni `a-ne-pas-ouvrir`.
- **Rien à tester avec de vraies personnes** pour ces deux points. Si un test à cinq a lieu, noter qui bute sur la fin de la phrase d'accueil.
- **Ce rapport n'est relu ni par Cohérence ni par le Vérificateur.** Il doit passer par eux, avec le modèle de relecture de D-071.
