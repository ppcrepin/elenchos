# Les légendes posées sur les captures de l'App Store (Front-end, avec le système de la direction artistique)

*21 décembre 2026. Application de D-075 et de la fiche des textes, partie 2. Pas encore relu par Cohérence ni par le Vérificateur.*

**En bref.** Les quatre captures de `docs/etape-6/sortie/captures/` portent maintenant leur légende, mot pour mot celle de la fiche, avec la typographie française. Elles gardent leurs noms et leur format : 1290 × 2796, PNG en RVB, sans couche de transparence (vérifié). Les écrans sans légende sont gardés à part, dans `captures/ecrans/`. Tout se refait d'une commande. Toutes les légendes tiennent, aucune n'a été raccourcie.

---

## 1. D'où viennent les textes des écrans

Vérifié avant tout travail, en lisant l'outil et les dossiers qu'il lit, sans ouvrir le lot :
- `jeu/outils/captures-app-store.ts` écrit lui-même ses textes, ses raisons et ses proches, tous inventés : « Des places pour les vélos dans les trains », « Une heure de sport en plus au collège », Lucie, Camille, Hugo, Inès, Paul, Sacha. L'API est servie par un répondeur écrit dans l'outil, sans base ni serveur.
- Le harnais (`jeu/tests/navigateur/harnais.ts`) ne sert que `jeu/public/` et refuse tout chemin qui en sort (`..`). Il lit aussi `faux-pont.js` et `verifier-ecran.js`, à côté de lui.
- `a-ne-pas-ouvrir` n'apparaît dans ces fichiers que dans des commentaires d'origine (`style.css`, `composants.js`, `polices/polices.json`, et l'en-tête de l'outil, qui dit que le lot n'est jamais lu). Aucune lecture.
- Le nouvel outil ne lit que `jeu/public/style.css`, `jeu/public/polices/*.woff2`, les écrans bruts et la fiche des textes.

Les écrans bruts refaits sont identiques, octet pour octet, à ceux du dernier commit.

Reste vrai, et déjà signalé (`sortie-integration-application.md`, partie 6) : les captures 1 à 3 montrent des textes inventés sous l'étiquette « Un vrai texte de l'Assemblée nationale ». La capture 1 dit en plus « Chaque jour, un vrai texte de l'Assemblée. ». Les textes sont à remplacer avant l'envoi à Apple. La légende n'a alors rien à changer : relancer l'outil suffit.

## 2. La mise en page

Une planche de 1290 × 2796, rendue dans Chromium à l'échelle 1 :

| Élément | Choix | D'où |
|---|---|---|
| Fond | `--screen` de la palette de l'écran montré : lin `#F2EEE8` pour Répondre et Deviner (1, 2), brou `#1C1612` pour la révélation et les titres du dimanche (3, 4) | D-012 ; D-014 : la révélation passe toujours en palette du soir (maquettes 2.7a à 3.3e). La suite des quatre images raconte ainsi une journée, du jour à 18h. |
| Ligne forte | Alegreya gras (`--ft`), 104 px, interligne 1,1, `--ink` (`#2A211C` le jour, `#F2ECE3` le soir), lignes équilibrées (`text-wrap: balance`) | la face et la couleur des titres de l'application (`.ttl`, `.big`) |
| Ligne plus petite | Alegreya Sans (`--fb`), 62 px, interligne 1,3, `--muted` (`#6B5F57` / `#B8ACA2`), 30 px sous la forte | la petite ligne de l'application (`.small`) |
| Place de la légende | centrée, à 132 px du haut, 96 px de marge de chaque côté ; à la même hauteur sur les quatre images | les trois premières s'affichent côte à côte dans les résultats de recherche : leurs titres sont alignés |
| Écran | réduit à 954 px de large (74 %), centré ; marges égales de côté et en bas (168 px) ; au même endroit sur les quatre | — |
| Bord de l'écran | coins arrondis de 80 px (36 points de l'écran), filet `--line` d'un point, ombre des cartes (`.box`, `.guess` : `0 1px 2px`, `0 6px 16px`, `--shadow`) à l'échelle | le filet et l'ombre du système. Les coins évoquent un écran de téléphone, sans cadre d'appareil ni marque d'Apple. |

Les couleurs et les polices ne sont pas recopiées dans l'outil. La page charge `style.css` et `polices/` de l'application, et pose `data-palette="soir"` pour les captures 3 et 4.

Contrastes (niveau AA : 4,5:1) : ligne forte 13,6:1 le jour, 15,2:1 le soir ; ligne plus petite 5,3:1 le jour, 8,1:1 le soir.

Typographie : espace fine insécable (U+202F) avant « ? » dans la capture 2 (la fiche a une espace ordinaire), et apostrophe courbe dans la capture 1 (déjà dans la fiche). Les polices de l'application ont ces deux signes, et « À » (`polices.json`).

**Ce qui tient.** Ligne forte sur 2 lignes pour les captures 1 à 3, sur 1 ligne pour la 4. La ligne plus petite tient sur 1 ligne partout. Rien ne déborde et rien n'est coupé : l'outil le mesure et refuse d'écrire une image sinon. J'ai regardé les quatre images en grand, puis les quatre au quart (322 px de large). Au quart, la ligne forte fait environ 26 px et se lit sans effort ; la ligne plus petite, environ 15 px, se lit encore.

**Écarts voulus.** Le vide au-dessus de l'écran est plus grand dans les captures 3 (sans ligne plus petite) et 4 (ligne forte sur une ligne). C'est le prix d'avoir les titres et les écrans au même endroit sur les quatre images.

**Options non retenues :**
- le fond du jour pour les quatre : les écrans du soir y auraient fait deux trous sombres ;
- l'écran coupé en bas, pour l'agrandir : le brief demande que rien ne soit coupé ;
- la légende alignée à gauche, comme les titres de l'application : centrée, elle peut être plus large que l'écran, ce qui évite une troisième ligne à « À 18h, le cercle découvre qui avait dit quoi. ».

## 3. Comment refaire les captures

Dans `jeu/`, sur la machine de l'équipe :

```text
PLAYWRIGHT_BROWSERS_PATH=/opt/pw-browsers node outils/captures-app-store.ts ../docs/etape-6/sortie/captures
```

Cette commande prend les écrans (`captures/ecrans/ecran-<nom>.png`), puis pose les légendes (`captures/<nom>.png`), en environ 10 secondes. Pour ne refaire que les légendes, sans reprendre les écrans :

```text
PLAYWRIGHT_BROWSERS_PATH=/opt/pw-browsers node outils/legendes-app-store.ts ../docs/etape-6/sortie/captures
```

**Si une légende change dans la fiche**, la recopier dans `LEGENDES` (`jeu/outils/legendes-app-store.ts`), puis relancer. L'outil compare les deux, typographie mise à part, et refuse de composer tant qu'ils diffèrent. Le test `jeu/tests/socle/legendes-app-store.test.ts` fait la même comparaison. Il vérifie aussi la taille et l'absence de transparence des huit images. Il n'a pas le suffixe « -sans-base », pour ne pas tourner à la fabrication chez l'hébergeur, qui n'a pas `docs/`.

## 4. Fichiers

| Fichier | Changement |
|---|---|
| `jeu/outils/legendes-app-store.ts` | créé : les légendes, la vérification contre la fiche, la composition |
| `jeu/outils/captures-app-store.ts` | les écrans bruts vont dans `ecrans/` ; la composition suit |
| `jeu/tests/socle/legendes-app-store.test.ts` | créé (3 tests, passent) |
| `docs/etape-6/sortie/captures/` | les 4 captures légendées ; `ecrans/` avec les 4 écrans bruts |
| `docs/etape-6/sortie/fiche-app-store-textes.md`, partie 2 | « Où vont les légendes » : c'est fait, avec quel outil, et où sont les écrans sans légende |
| `docs/etape-6/sortie/fiche-app-store-technique.md`, l. 81 | ne pas envoyer le sous-dossier `ecrans/` |

Les deux contrôles passent : `npx tsc -p tsconfig.json` et `npm run -s controle`. Rien n'est commité.

## 5. Décisions touchées

Aucune. D-012 et D-014 sont appliqués, et le tableau des légendes de la fiche n'a pas changé.

## 6. Limites et doutes

- **Pas de zones sûres dans Chromium.** Le contenu des écrans bruts commence à environ 13 points du haut, sans barre d'état. Sur un iPhone, il commencerait sous l'île. C'était déjà le cas des captures précédentes, mais la réduction de l'écran le rend plus visible : « Aujourd'hui · jeudi » est proche du bord haut de l'écran.
- **Rendu vu dans Chromium sous Linux seulement**, ni sur un iPhone, ni dans App Store Connect. Au quart, la lisibilité a été jugée à l'œil. La taille exacte d'une vignette dans les résultats de recherche n'a pas été vérifiée.
- **À regarder par Direction artistique** : la taille de la ligne forte (104 px) et le rayon des coins (36 points) sont des choix faits à l'œil, que le système ne fixe pas.
- Pendant ce travail, d'autres fichiers ont changé sous `jeu/textes/a-ne-pas-ouvrir/`. Ce n'est pas ce travail, qui ne les a ni ouverts ni touchés.
