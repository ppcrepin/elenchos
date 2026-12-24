<!-- Rapport du Vérificateur, recopié mot pour mot par l'orchestrateur (24 décembre 2026). -->

# D-138, la règle 18 et la carte des données : le rapport du Vérificateur

## Verdict

**OK avec corrections mineures.** Le fond est juste et la délégation est fondée. La ligne à dire au porteur est à réécrire avant de partir : elle date par le jour civil et oublie le cas de la première lecture, le seul où la lettre validée change.

**Note de clarté : 7/10.** D-138 et la règle 18 se lisent bien. La ligne au porteur est ambiguë, et la ligne 399 de la carte porte une dizaine d'idées en un paragraphe.

## Réponses aux quatre questions du brief

1. **Exactitude.** Les faits cités correspondent aux sources, sauf deux points sur le code (corrections 2 et 3). J'ai recoupé :
   - D-116 point 4 e, pour le cas de Malik ;
   - D-126 points 5 a et 5 e, cités mot pour mot dans la règle 18 ;
   - D-126 « Laissées ouvertes » et « À aligner » ;
   - les règles 6 et « Le jour de jeu » de `regles.md`.
2. **D-110 point 3 : c'est bien une précision.** Rien à poser au porteur.
   - `regles.md`, l. 114, texte validé, dit déjà que la phrase du dimanche porte « sur les sept textes de ces jours » (lundi à dimanche). Ni Game design ni Cohérence ne citent cet argument, qui est le plus fort.
   - L'ancienne lettre disait elle-même « réponse du dimanche comprise ».
   - D-116 et D-126 ont déjà changé la lettre de cette règle par délégation, avec une ligne au porteur après coup.
   - La voie inverse, elle, changerait ce qui se révèle : D-138 point 3 le dit.
3. **La ligne au porteur : juste à moitié, pas assez claire.** Voir la correction 1.
4. **La règle 18 se lit sans contradiction.** Les lignes 337 et 347, le bloc cité de D-126, la forme 2, la règle 6 et la ligne 114 s'accordent. Une phrase peut se lire de travers (correction 4).

**Décisions modifiées.** D-138 les dit toutes : la lettre de la règle 18 (D-052 point 1), et les précisions de D-126 point 5 e et de D-115 point 24. Aucune n'est modifiée sans être dite.

## Corrections

### 1. La ligne au porteur (D-138 point 5) : à réécrire

- **Texte actuel** : « Une réponse donnée le lundi ne change pas la phrase du dimanche, même si vous la relisez ensuite : elle comptera le dimanche suivant. »
- **Les défauts** :
  - « donnée le lundi » date par le jour civil, ce que D-138 écarte. Le texte du lundi ouvre le dimanche à 18h. Le cas de Malik lui-même (réponse le dimanche à 20h) n'est pas « donnée le lundi » : le porteur en déduirait qu'une réponse du dimanche soir change la phrase.
  - La première lecture manque. Or c'est le titre de D-138, et le seul cas où la lettre validée change.
  - « la » et « elle » peuvent désigner la réponse ou la phrase.
- **Texte proposé** : « La phrase du dimanche s'arrête au texte du dimanche. Une réponse au texte suivant, qui ouvre le dimanche à 18h, ne la change pas, que vous lisiez cette phrase pour la première fois ou que vous la relisiez : cette réponse comptera le dimanche suivant. »

### 2. D-138 point 1 : dire de quel code on parle

- **Texte actuel** : « Le code fait déjà ainsi (`badges.ts`, l. 131 : `k.jour <= dimanche`), lu, pas joué ; un test est demandé à l'intégration 3. »
- **Les défauts** :
  - Ce code n'est pas dans l'arbre de travail que j'ai lu : `jeu/src/serveur/` n'a ni `badges.ts` ni `phraseDuDimanche`. C'est le code de l'intégration 3, pas en ligne.
  - La citation est une paraphrase. Game design cite `r.moment = 'entree' OR k.jour <= $2::date`, appelé avec `jusquAu: dimanche`.
  - Le cas de la première lecture est déduit de cette requête par Cohérence. Game design n'a traité que la relecture.
- **Texte proposé** : « Le code de l'intégration 3, pas encore en ligne, fait déjà ainsi (`badges.ts`, l. 131 et 277 : les réponses sont lues jusqu'au texte du dimanche). Lu par Game design pour la relecture, déduit de la même requête pour la première lecture, pas joué. Un test est demandé à l'intégration 3, pour les deux cas : réponse au texte du lundi puis première lecture ; réponse au texte du lundi puis relecture. »

### 3. D-138 point 3 et ligne « Source » : « rien ne change pour aucun joueur »

- **Texte actuel** (D-138 point 3) : « Rien ne change pour aucun joueur (critère de D-115 point 22). »
- **Le défaut** : c'est vrai face au code construit. Face à la lettre validée, un cas diffère, et D-138 le nomme au point 1 sans le relier ici.
- **Texte proposé** : « Rien ne change dans ce que le code construit fait (critère de D-115 point 22). Face à l'ancienne lettre, un seul cas se lit autrement : la réponse au texte du lundi donnée avant la première lecture. »
- **Ligne « Source » de la règle 18**, même retouche : « le code fait déjà ainsi (lu, pas joué ; un test est demandé), rien ne change pour aucun joueur » devient « le code de l'intégration 3 fait déjà ainsi (lu, pas joué ; un test est demandé) ; face à l'ancienne lettre, seul change le cas d'une réponse au texte du lundi donnée avant la première lecture ».

### 4. Règle 18, l. 347 : une phrase qui peut se lire comme absolue

- **Texte actuel** : « Une réponse au texte du lundi n'y entre pas, même donnée avant la première lecture ou avant une relecture : la phrase relue reste celle du dimanche, avec le même curseur. »
- **Le défaut** : après les deux points, la suite ne parle que de la relecture. Lue seule, elle contredit le bloc cité juste au-dessus, où une relecture peut changer après une réponse en retard.
- **Texte proposé** : « Une réponse au texte du lundi n'y entre pas, même donnée avant la première lecture ou avant une relecture : elle ne change ni la phrase ni son curseur. »

### 5. Règle 18 : un exemple pour la première lecture

- **Texte actuel** : le seul exemple (comme Malik) montre une relecture.
- **Texte proposé**, à ajouter après l'exemple de Malik : « Exemple (fictif) : Léa répond au texte du lundi le dimanche à 18h02, puis ouvre sa révélation à 18h05 pour la première fois. Sa phrase ne compte pas cette réponse. Moi la montre déjà. »

### 6. Retouches d'une ligne

- **D-138 point 1.** « le texte du lundi ouvre à 18h00 » devient « le texte du lundi ouvre le dimanche à 18h00 ».
- **Règle 18, l. 337.** « relue le lundi, voir plus bas » devient « relue jusqu'au lundi 18h, voir plus bas » : Malik relit le dimanche soir.
- **Statut de ma relecture.** L'en-tête de D-138 dit déjà « puis par le Vérificateur », et la ligne « Source » dit « à relire par le Vérificateur ». Mettre les deux à jour : « relu par le Vérificateur (OK avec corrections mineures) », avec le chemin de ce rapport une fois recopié.

### 7. Carte des données, l. 413 : la condition de D-126 n'est pas dite remplie

- **Texte actuel** : « lien servi : Juridique, texte 9 (D-126, « À aligner ») ; lu dans le schéma et dans un test à `78be31b`, pas joué »
- **Le défaut** : D-126 « À aligner » demande « à vérifier par Back-end d'abord ». Ni la ligne ni le rapport de l'auteur ne disent qui a lu.
- **Texte proposé**, si l'auteur est Back-end : « lu par Back-end dans le schéma et dans un test à `78be31b`, pas joué ». Sinon : ajouter « à confirmer par Back-end (D-126, « À aligner ») » et le lui demander.

### 8. Carte des données, l. 399 : « jamais en base »

- **Texte actuel** : « Ce compte est désigné par le réglage `ALERTE_PORTEUR`, que le porteur pose chez Scalingo, jamais en base ni dans le dépôt, jamais transmis à l'équipe ; il contient l'instant de création du compte du porteur. »
- **Le défaut** : l'instant de création d'un compte est en base. C'est le réglage qui n'y est pas. Cohérence m'avait renvoyé ce point.
- **Texte proposé** : « Ce compte est désigné par le réglage `ALERTE_PORTEUR`, que le porteur pose chez Scalingo. Ce réglage n'est écrit ni en base ni dans le dépôt, et n'est jamais transmis à l'équipe. Sa valeur est l'instant de création du compte du porteur. »

## Ce qui est correct, à ne pas retoucher

- Le titre de D-138, ses points 2 et 4, et le « Pourquoi » de Game design.
- Le bloc cité de D-126 dans la règle 18 : mot pour mot.
- « Moi limité aux textes jusqu'à celui du dimanche […] quelle que soit l'heure de la lecture » : c'est la bonne lettre, le critère est le texte et non l'heure.
- Le cas non décidé des réponses d'entrée, dit dans D-138 et dans la règle 18.
- Les lignes 410 et 439 de la carte, et le renvoi signalé comme ajout de l'orchestrateur.
- « critère de D-115 point 22 » : l'usage est établi au journal (D-116, D-126 et d'autres).
- Circuit : Game design a produit, Cohérence a relu. L'avis de Game design renvoie à UX la question d'un mot à l'écran pour l'écart avec Moi ; rien n'est ajouté à l'écran, donc pas de défaut de circuit.

## Limites

- **Sources lues en partie.** Je n'ai pas lu en entier `docs/decisions.md`, `docs/projet.md` ni `docs/vision.md`. J'ai lu D-102, D-110, D-116 point 4 e, D-115 points 22 et 24, D-126 point 5 et D-138.
- **Lignes rouges non passées une à une.** Je n'ai pas ouvert le §9. Rien dans ces trois textes ne m'a paru y toucher ; Cohérence conclut de même.
- **Aucun code de l'intégration 3 lu.** Ce que fait `badges.ts` vient du rapport de Game design. Le cas de la première lecture reste une déduction tant que le test n'est pas joué.
- **Citations de Juridique non recomparées.** Je reprends le constat de Cohérence pour les lignes 410, 413 et 439. Je n'ai pas ouvert les revues de l'alerte ni son guide.
- **Hors du livrable, toujours dû** (relevé par l'auteur et par Cohérence) : `jeu/src/base/carte.ts` l. 129, `jeu/CONTRAT.md` 2.12, et la note sous le tableau de `donnees.md`.
- **Second regard, pas regard indépendant.** Je partage une partie des angles morts des auteurs.
- **À observer avec de vraies personnes.** Un joueur qui répond au texte du lundi à 18h02, puis lit sa phrase, remarque-t-il l'écart avec Moi ? Le porteur comprend-il la ligne proposée à la première lecture ?

Fichiers :
- `docs/decisions.md` (D-138, l. 3533 à 3543)
- `docs/etape-6/regles.md` (l. 114, 337, 347, 348, 361)
- `docs/etape-6/donnees.md` (l. 399, 410, 413, 439)
- `docs/etape-6/rapports/regle-18-lundi-et-donnees-coherence.md`
- `docs/etape-6/rapports/phrase-dimanche-relue-lundi-game-design.md`
- `docs/etape-6/rapports/donnees-d126-construit.md`
