<!-- *Recopié par l'orchestrateur.*, recopié mot pour mot par l'orchestrateur (23 décembre 2026). -->

# Juridique : la lecture d'avant, gardée le dimanche

## 1. Réponse au brief

**Une correction de fait d'abord.** Les 8 bits ne disent pas vers où penche le joueur. Ils disent seulement sur quels axes ses réponses sont nettes, pas de quel côté. La carte des données le dit déjà (« huit bits, sans leur sens »), et l'export ne donne que le nom de l'axe. Je traite quand même la donnée comme relevant de l'article 9, par prudence. La Cour de justice lit « qui révèlent » largement (arrêt OT, C-184/20, 1er août 2022, cité de mémoire). La base légale reste l'accord explicite déjà donné sur la carte de consentement (art. 9.2.a). Le but est le même : faire tourner le jeu (usage 1). Ce n'est donc pas un nouveau traitement, et il ne faut aucun nouvel accord.

### 1. Garder `nettes_avant` : acceptable

- **But.** Elle sert à refaire la même phrase jusqu'au lundi 18h. Seule la révélation du dimanche la lit (`routes/revelation.ts`, l. 735). Sans elle, la phrase changerait d'une ouverture à l'autre. Le but est légitime et précis.
- **Minimisation (art. 5.1.c).** C'est la donnée la plus petite qui suffit. Garder la phrase elle-même serait pire : son texte dit le côté. Recalculer la lecture d'avant à partir des réponses demanderait de garder une date de lecture, donc une trace des habitudes, ce que D-066 point 4 écarte. Et le résultat pourrait changer à cause des réponses en retard ou d'une étiquette corrigée.
- **Durée (art. 5.1.e) : un petit reste, à écrire.** La colonne ne sert plus après le lundi 18h. Elle reste pourtant jusqu'au dimanche suivant où le joueur ouvre la révélation. Pour un joueur qui ne revient pas, elle reste jusqu'à l'effacement de son compte.
  - **Option A (recommandée) :** garder « même durée que la ligne », et l'écrire. Ce que la colonne ajoute est presque nul. C'est à peu près la valeur `nettes` de la semaine d'avant, déjà gardée. Tout se recalcule aussi depuis les réponses, gardées tant que le compte existe. L'article 25.1 permet de peser le coût et le risque.
  - **Option B :** la vider au ménage qui suit le lundi 18h10. C'est le plus strict, mais il faut une écriture de plus, avec un droit par colonne, là où le constat 2 vient de montrer une fragilité. Je la garde pour l'analyse d'impact de la version publique.
- **« Qui, durée, droits » : rien à changer.** La catégorie y est déjà nommée : « les tensions sur lesquelles tes réponses sont nettes (sans leur sens) ». Le but est couvert par « Faire tourner le jeu ». La durée est couverte par « tant que ton compte existe ». L'article 13 ne demande pas une ligne par colonne. Une ligne de plus coûterait un écran dans un texte mesuré au point près.
- **Carte des données : oui, il faut la changer.** « Une seule lecture » devient faux. Cette carte sert de registre, et le registre est dû dès qu'il y a des données de l'article 9 (art. 30.5). Les mots exacts, pour la ligne 410 de `docs/etape-6/donnees.md` :

`| Tensions nettes au dernier dimanche, et celles de la lecture à laquelle sa phrase s'est comparée (deux fois huit bits, sans leur sens) | 1 | Scalingo | Une ligne par joueur, remplacée le dimanche suivant où il ouvre la révélation, sinon gardée jusqu'à l'effacement du compte. La lecture comparée ne sert que jusqu'au lundi 18h ; elle part avec la ligne | Règle 18 de `docs/etape-6/regles.md` ; lecture comparée : Game design, 23 décembre 2026 (`rapports/lecture-du-dimanche-game-design.md`) ; reste après le lundi 18h à peser dans l'analyse d'impact |`

Je n'y mets pas le numéro de migration, puisqu'il passera de 0013 à 0016. Le commentaire de `badges.ts` (l. 35-36) cite l'ancienne formule « une seule lecture, remplacée chaque dimanche » : il faut l'aligner. La mettre dans l'export est obligatoire (art. 15 ; P-36), et c'est bien fait.

### 2. Le nom de la clé

Non, `tensions_comparees` ne se comprend pas seul : comparées à quoi ? La contrainte de droit est simple : le nom ne doit rien dire de faux (art. 5.1.a et 12.1).
- **`tensions_la_fois_d_avant` (Recommandé)** : il reste vrai dans tous les cas (le dimanche gardé d'avant, ou l'arrivée), et il va de pair avec `tensions`.
- `tensions_avant_ce_dimanche` : plus parlant au premier coup d'œil, mais faux pour Lou. Sa tension était nette avant ce dimanche, et la liste est vide.
- `tensions_comparees` plus la phrase d'en-tête : tout reposerait sur l'en-tête.

Pas besoin d'un champ qui dise « arrivée » ou « lecture passée ». Il faudrait garder une donnée de plus, et l'article 15 ne le demande pas. Les mots « ou à ton arrivée » dans l'en-tête suffisent.

### 3. Une phrase dans `lire_ce_fichier` : oui

L'argument du constructeur porte sur le style. Le droit demande un fichier compréhensible (art. 12.1 et 15.3). Les lignes directrices 01/2022 du Comité européen de la protection des données (adoptées le 28 mars 2023, citées de mémoire) disent qu'une donnée brute ou codée peut demander une explication. Les autres clés sont des mots du quotidien. Celle-ci dépend d'une règle interne, et aucun nom ne la porte seul. Il y a un précédent : l'en-tête nomme déjà `textes_repondus` quand c'est nécessaire.

La phrase exacte, une entrée de `ENTETE`, après celle des comptes :

« « tensions_la_fois_d_avant » donne les tensions sur lesquelles tes réponses étaient nettes au précédent dimanche que le jeu a gardé, ou à ton arrivée. La phrase sur ton portrait, à la révélation du dernier dimanche, s'est comparée à elles. »

Si le nom reste `tensions_comparees`, seul le nom change dans la phrase.

### 4. Bloquant ?

- **Non, pour la mise en ligne du lot 3.** Aujourd'hui, seuls le porteur, son compte de test et son père jouent : c'est encore l'essai entre proches (§11.4).
- **À faire avant l'envoi à Apple** (D-110) : la ligne de la carte, le nom de la clé et la phrase d'en-tête. Le mieux est de les faire dans le lot 3 lui-même. C'est peu de travail, et renommer une clé après une sortie change la forme du fichier.
- **À surveiller :** le reste après le lundi 18h, dans l'analyse d'impact.

## Partie séparée : le message du compte d'une organisation

**Oui, le sens de la règle tient**, dans les deux fichiers. La règle 4 de `docs/onboarding.md`, reprise par P-41 : un compte personnel seulement, sinon l'employeur verrait que la personne joue ; une autre voie proposée. Les nouveaux mots gardent les trois parties :
- le refus, sous-entendu par « Choisis un compte personnel », comme dans le texte actuel ;
- la raison, la vie privée ;
- l'autre voie : Apple dans l'app, l'exemple Gmail dans Chrome.

« Ton employeur ou ton école » est même plus proche de la règle (« employeur ou lycée ») que « l'organisation ». L'exemple que demandait UX (`porte-web-hors-chrome-ux.md`, partie 3, point 3) reste dans « comme Gmail ».

Deux remarques sans conséquence :
- Dans `main`, la clé `compteOrganisation` de `jeu/web/textes-web.js` est à la ligne 75, pas 78. Il faut vérifier la ligne sur la branche.
- Le cas rare d'un domaine Google personnel (une personne qui a son propre domaine) est mal décrit par l'ancien texte comme par le nouveau. Ce n'est pas un cas nouveau.

## 2. Décisions antérieures touchées

- Aucune n'est modifiée.
- La ligne de la carte des données, validée avec `donnees.md` par D-052, est précisée. C'est l'alignement que D-115 demande (« `donnees.md` et `carte.ts` »).
- Ces décisions tiennent : D-066 point 4 (aucune heure gardée), P-36, D-102 point 3 (rien n'est effacé) et D-115 point 2 (« Qui, durée, droits » ne change pas, donc pas de nouvelle mesure).
- Partie séparée : P-41 et la règle 4 de `docs/onboarding.md` tiennent.

## 3. Limites et doutes

- **Lignes directrices européennes citées de mémoire.** Je n'ai pas pu les relire : `www.edpb.europa.eu` n'est pas joignable depuis cette session, et doit être autorisé dans ses réglages réseau pour vérifier. La recherche confirme seulement leur existence et leur adoption le 28 mars 2023 ([page de l'EDPB](https://www.edpb.europa.eu/our-work-tools/our-documents/guidelines/guidelines-012022-data-subject-rights-right-access_en), [PDF](https://www.edpb.europa.eu/system/files/2023-04/edpb_guidelines_202201_data_subject_rights_access_v2_en.pdf)). L'arrêt OT est lui aussi cité de mémoire.
- **J'ai lu la branche avant la correction de Game design** (garder la lecture dès la première ouverture). Mes mots tiennent dans les deux versions, puisqu'ils disent « le dimanche où il ouvre la révélation ».
- **Hors du brief, même question :** d'autres clés de l'export ne se comprennent peut-être pas seules (`verrous_des_totaux`, `revelations_a_reprendre`, `miroir`, `de_0_à_1000`). Je propose de les revoir d'un bloc avant l'envoi à Apple. La question 10 pour l'avocat (`donnees.md`, partie 5) reste ouverte.
- **Hypothèse non vérifiée :** quand le lot 3 sera en ligne, la ligne « Avec les mises à jour qui les apportent » de « Ce qui est gardé » devra peut-être passer au présent pour ce qu'il apporte.
- **À tester avec de vraies personnes :** donner le fichier à un lecteur qui ne connaît pas le jeu, lui faire lire l'en-tête, puis lui demander ce que veut dire la clé. Pour le message de l'organisation : un joueur refusé comprend-il qu'il doit changer de compte, et non pas réessayer ?

Fichiers lus :
- `(copie du lot 3) jeu/src/serveur/emporter.ts`
- `(copie du lot 3) jeu/src/serveur/badges.ts`
- `(copie du lot 3) jeu/src/base/migrations/0013-lecture-d-avant.sql`
- `docs/etape-6/donnees.md`
- `jeu/public/textes/reglages.js`
- `jeu/public/textes/compte.js`
- `jeu/web/textes-web.js`
- `docs/etape-6/rapports/quatre-derniers-defilements-ux.md`
- `docs/etape-6/rapports/porte-web-hors-chrome-ux.md`
