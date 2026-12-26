<!-- Rapport de l'auteur, recopié mot pour mot par l'orchestrateur (27 décembre 2026). -->

# Qui, durée, droits : les quatre lignes posées, le rapport de l'auteur

**Commit `62bc5574`** sur `worktree-agent-a461c2c93c4585764`. Il n'est pas poussé. Aucune migration.

La branche contenait déjà `ba6d197e` (la taille fixe des demandes et des réponses), donc aucune fusion n'a été nécessaire.

Le fichier visé est `jeu/public/textes/reglages.js` (`REGLAGES.n6`). Le chemin `jeu/public/reglages.js` du brief n'existe pas. Les quatre lignes étaient bien aux numéros 321, 347, 348 et 372.

## Ce qui a été fait

1. **Les lignes de l'application.** Un script a copié les six lignes du brouillon sans les retaper. Une comparaison automatique confirme qu'elles sont identiques au brouillon, à l'octet près, et dans le bon ordre :
   - 372 a, b et c ouvrent la partie « Où, et chez qui » ;
   - 347 est suivie de 348.

   Apostrophes : uniquement des apostrophes typographiques. Espaces insécables : aucun, comme dans le reste du fichier. `{prenom}` est inséré comme ailleurs. J'ai ajouté des commentaires dans le code (non affichés) qui renvoient à D-163, aux rapports de Juridique, de Cohérence, du Vérificateur et d'UX, et au document technique de la taille fixe (partie 1.18).
2. **`docs/etape-6/sortie/juridique.md`.** La partie 2.1 est alignée mot pour mot, avec des apostrophes droites comme le veut ce fichier. Une comparaison automatique entre la 2.1 et `REGLAGES.n6` donne 75 lignes de chaque côté, aucune différence, même ordre. J'ai ajouté une ligne d'en-tête datée du 26 décembre : D-163 points 1 et 2, les quatre changements, les rapports, la condition de la taille fixe, et « aucun accord à redonner » (Juridique, partie 4).
3. **Les tests mis d'accord.**
   - `tests/interface/textes.test.ts` : 76 lignes deviennent 78, et la ligne qui suit le limiteur commence par « L’hébergeur, lui, garde un an le journal des demandes ».
   - `tests/navigateur/reglages.test.ts` : l'extrait de « Combien de temps » est mis à jour.
   - `tests/socle/porte-web-eteinte-sans-base.test.ts` : ce test garde l'empreinte de la page publique `/confidentialite`, qui change forcément. Avant de la remplacer, j'ai refait la page d'avant avec les anciennes lignes : elle retrouve exactement l'ancienne empreinte. Seuls les paragraphes visés diffèrent (quatre deviennent six). La nouvelle empreinte est inscrite, avec un commentaire qui explique pourquoi.
   - Aucun outil de `jeu/outils/` ne compare ces textes.

## Les textes, avant et après

- **321, « Qui voit quoi »**
  - Avant : « … La base n’est ouverte que pour réparer une panne, ou pour une demande de ta part que tu ne peux pas faire toi-même dans le jeu. »
  - Après : « … La base n’est ouverte que pour réparer une panne, pour une demande de ta part que tu ne peux pas faire toi-même dans le jeu, ou si la loi nous y oblige. On ne donne alors que ce qui est demandé. »
- **347, « Combien de temps »**
  - Avant : « … sans jamais l’écrire, ni dans la base ni ailleurs. … »
  - Après : « … sans jamais l’écrire lui-même, ni dans la base ni ailleurs. … »
- **348, « Combien de temps »**
  - Avant : « L’hébergeur garde aussi, de son côté, une trace technique des connexions pendant un an (voir « Où, et chez qui »). »
  - Après : « L’hébergeur, lui, garde un an le journal des demandes que ton appareil envoie au jeu, avec ton adresse internet (voir « Où, et chez qui »). Il garde aussi un an le journal du jeu, qui ne contient ni ton adresse internet ni rien de ce que tu réponds ou écris. »
- **372, « Où, et chez qui »**
  - Avant, une ligne : « Le jeu et tes données sont chez un hébergeur français, Scalingo, sur des serveurs en France. Il ne traite tes données que pour Elenchos, sur nos instructions, selon un contrat qui l’y oblige (RGPD, article 28). Il garde, de son côté, une trace technique des connexions pendant un an : probablement l’adresse internet et l’heure, car il ne décrit pas ce qu’elle contient. Ni toi ni nous ne pouvons l’effacer. Elle ne contient aucune de tes réponses. »
  - Après, trois lignes, mot pour mot comme la version 3 : 372 a (« … Il ne traite ces données que pour Elenchos … (RGPD, article 28). »), 372 b (« À part, et pour son propre compte, … des numéros de version de ses logiciels. ») et 372 c (« Scalingo note aussi le nom de chaque demande, … même avec « Tout effacer ». »).

## Les contrôles

Tous ont été lancés depuis `jeu/`, avec un lien vers `node_modules` créé puis retiré à la fin.

- `npx tsc -p tsconfig.json` : OK. `npx tsc -p tsconfig.interface.json` : OK.
- `npm run -s controle` : OK, avant et après le commit (`(scratchpad) frontend-qdd-controle-apres-commit.txt`).
- `node --test` sur les tests sans base, les règles et l'interface : 456 sur 456. Au premier passage, un seul échec : l'empreinte de `/confidentialite`, traitée comme décrit plus haut.
- Tests du navigateur (Chromium) :
  - `droits-pages` : 30 sur 30 ;
  - `reglages` et `reglages-tiennent` : 129 sur 129 ;
  - `droits-sans-cercle` : 24 sur 24 ;
  - `entree`, qui contient la feuille de la carte d'accord : 110 sur 110.

## Aucune page ne défile (D-112) : tenue

La page en pages existante passe déjà avec les lignes nouvelles. Son test vérifie les onze parties, écran par écran, à l'iPhone SE en clair et en sombre, en 360 × 640 et en 320 × 568, dans les Réglages et dans la feuille de la carte.

J'ai ajouté une mesure de travail, hors du dépôt (`(scratchpad) frontend-qdd-mesure/frontend-qdd-mesure.test.ts`). Elle porte sur les trois parties touchées, avant et après, dans les Réglages et dans la feuille, en clair et en sombre, sur trois tailles :
- iPhone SE, 375 × 667 ;
- iPhone 15, 393 × 852 ;
- grand iPhone, 430 × 932, avec 59 px en haut et 34 px en bas.

Résultat : sur ces 72 mesures (36 avant, 36 après), aucun écran ne défile, chaque écran garde au moins les 24 px de marge de la règle, et le vérificateur d'écran ne relève rien.

Les plus petites marges, après le changement :

| Écran | Marge | Ce qu'il porte |
|---|---|---|
| iPhone SE, Réglages | 30 px | « Où, et chez qui » écran 2 (372 c et la ligne de l'App Store) |
| iPhone 15, feuille | 24 px | « Qui voit quoi » écran 1, inchangé, sans ligne nouvelle |
| Grand iPhone, Réglages | 28 px | « Où, et chez qui » écran 1 (372 a, b, c et la ligne de l'App Store, 695 px sur 723) |

Le clair et le sombre donnent les mêmes mesures.

Nombre d'écrans, avant puis après (Qui voit quoi / Combien de temps / Où, et chez qui) :

| Taille | Réglages | Feuille de la carte |
|---|---|---|
| iPhone SE | 5/3/4 → 5/3/4 | 6/3/4 → 6/4/5 |
| iPhone 15 | 4/2/2 → 4/2/3 | 4/2/2 → 4/2/3 |
| Grand iPhone | 3/2/2 → 3/2/2 | 3/2/2 → 3/2/3 |

La question qu'UX laissait à la mesure est tranchée : à l'iPhone SE, 372 a et 372 b partagent le premier écran, et 372 c ouvre le suivant. « répondre » et « jamais ce qu’elle a répondu » sont toujours sur le même écran, puisqu'ils sont dans la même ligne.

Aucune coupe à proposer.

## Limites

- Les mesures sont faites dans Chromium, pas sur un iPhone ni dans WebKit. Le texte agrandi n'a pas été mesuré : le secours prévu (D-112 point 3) le couvre.
- Le grand iPhone n'est couvert que par ma mesure de travail. Aucun test permanent ne le couvre, et ses marges de 59 px et 34 px sont une hypothèse de ma part.
- Dans un navigateur (la porte web), 372 b dit encore « par exemple un iPhone ». Le remplacement de « ton iPhone » par « ton téléphone » ne touche pas cette formule. Je n'ai rien changé, puisque les mots ne viennent pas de moi : à signaler à UX et à Juridique.
- Je n'ai pas lancé `porte-web.test.ts`, ni les tests qui demandent une base.
- La ligne d'en-tête de `juridique.md` est de moi, pas de Juridique : elle doit passer par la relecture habituelle.
- Juridique n'a pas relu l'étiquette de confidentialité d'Apple (D-158 point 7) contre ces lignes ; je ne l'ai pas fait non plus.
- D-163 point 2 reste à appliquer : ces lignes partent dans une version annoncée, avec l'« allez-y » du porteur.
