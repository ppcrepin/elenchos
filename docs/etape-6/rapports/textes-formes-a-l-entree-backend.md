<!-- Avis de Back-end, recopié mot pour mot par l'orchestrateur (26 décembre 2026). -->

# Textes : juger les formes à l'entrée, l'avis de Back-end

## En bref
- **C'est faisable sans toucher à la base, au rendez-vous de 18h ni au portrait.** Il faut 3 à 4 jours ouvrés après le oui du porteur, travail de Contenu compris. Le 8 janvier tient si le oui arrive vers le 2 janvier.
- **La mémoire des entrées : un registre versionné, posé à côté du lot**, sur le modèle de `confirmations.json`. Je déconseille une date dans la fiche et la base.
- **Le serveur ne compte pas la phrase fixe.** Mon avis : l'aligner, dans la même version, si la phrase se reconnaît par une chaîne exacte.
- **Le code change l'essai prévu par D-159 point 4.** Un jour laissé vide ne débloque rien : le rang 32 doit quand même porter un texte, et ce texte est jugé.

## 0. Où le serveur fait ce contrôle
- Le contrôle s'appelle C21. Il est dans `jeu/src/serveur/controles-textes.ts`, lignes 770 à 792. C'est une fonction pure. Elle a deux appelants : le contrôle du dépôt (`npm run controle`) et l'import au démarrage (`jeu/src/serveur/textes.ts`, ligne 285).
- Les formes comptées sont à la ligne 778 :
  `for (const forme of [`titre:${premierMot(t.titre)}`, `objet:${t.vote.objet}`]) {`
- Les fenêtres font 28 textes du jour, prises par rang (`fenetres`, lignes 578 à 583). Quand le lot a au moins 28 textes, seules les fenêtres complètes sont comptées. Un rejet de procédure n'entre dans aucun compte (lignes 776 et 777).
- Une fenêtre hors bornes fait refuser le lot entier. Le serveur redémarre alors avec le lot précédent. Le serveur ne garde aucune mémoire des entrées.

## 1. Comment savoir quels textes sont déjà entrés
**Les options :**
- **Un registre versionné à côté du lot (Recommandé).** Le verdict reste une fonction pure du dépôt : il est le même dans `npm run controle`, à l'import et sur la copie de Contenu.
- **Une date d'entrée dans la fiche : non.** Ajouter un champ change l'empreinte de chaque texte. L'import refuserait alors tout texte déjà servi qui change sans erratum (C30, `textes.ts`, lignes 326 à 329). Toutes les confirmations seraient aussi perdues, car leur clé porte l'empreinte (`controles-textes.ts`, lignes 14 et 15).
- **La base : non.** `npm run controle` n'a pas de base. Le verdict dépendrait de l'état de la base (une restauration, une base locale, la copie de Contenu).
- **Un journal des entrées rejoué à chaque import.** Plus solide, mais trop lourd pour le 8 janvier.

**Le registre recommandé :**
- **Le fichier.** `entrees.json` (format `elenchos-entrees/1`), dans le même dossier que le lot. Il est lu comme les confirmations (`textes.ts`, lignes 77, 110 et 434) et passé au contrôle comme une option.
- **Une ligne par texte du jour accepté**, avec trois champs :
  - l'identifiant ;
  - le rang ;
  - une « clé de formes » : les 8 premiers caractères d'une empreinte calculée sur le premier mot du titre, l'objet du vote, l'issue comptée et, si elle est comptée, la phrase. Elle est calculée de la même façon en TypeScript et en Python, comme `empreinteDesSept` (ligne 590).
- **Pourquoi pas l'empreinte du texte.** Corriger une coquille ferait rejuger le texte, ce qu'exclut D-155 point 1.
- **Un texte dont la ligne concorde est entré : il n'est jamais jugé.** Tous les autres sont jugés comme des entrées :
  - un texte nouveau ;
  - une réserve qui devient texte du jour (D-159 point 2) ;
  - un texte déplacé sans mise à jour du registre ;
  - un texte dont le premier mot, l'objet ou l'issue a changé.
- **Exception : un texte dont le jour est déjà ouvert n'est jamais jugé.** Une correction de la règle 20 doit toujours pouvoir partir. Le contrôle le sait par la date du premier jour et le jour de l'import, comme pour C26 et C27. L'ancienne règle bloquait ce cas (commentaire de `jeu/tests/socle/avis-du-cercle.test.ts`, lignes 112 à 114).
- **Garde-fous :**
  - une ligne sans texte correspondant est bloquante, pour qu'un retrait soit toujours explicite (D-155 point 1) ;
  - un registre absent ou illisible fait revenir l'ancienne règle, plus stricte : une erreur produit un refus, jamais un passage.
- **Qui l'écrit.** Je recommande l'outil du serveur : une option de `npm run controle` qui inscrit les entrées, seulement si le verdict est bon. Les outils de Contenu le lisent, ce qui suit D-073 point 9. Autre voie : `construire.py`, qui tient déjà un registre. Elle coûte moins à Contenu, mais avec deux écrivains, les registres risquent de diverger.
- **Le socle de départ.** Il est tiré une fois de la version du lot qui est sur `mise-en-ligne`, déjà acceptée sous l'ancienne règle, plus stricte. Pas de la copie de travail.

## 2. Le changement minimal, les tests, le risque
**Le changement :**
- **C21 garde deux chemins.**
  - Sans registre : rien ne change. Les tests actuels restent valables.
  - Avec registre : les textes qui entrent sont jugés un par un, dans l'ordre des rangs. Pour chaque forme qu'il porte, chaque texte est jugé sur chaque fenêtre de 28 rangs qui contient le sien, y compris celles qui finissent après le dernier rang écrit (D-159 point 2). Chaque fenêtre est comptée sur les textes entrés et sur ceux de rang plus petit. On applique les trois clauses de D-155 point 1, en entiers.
  - Le constat bloquant désigne le texte. Il ne dit jamais la forme (ligne 771).
- **Une fenêtre hors bornes sans texte qui entre donne une note**, sans effet sur le verdict. Elle sert à la mesure du vieillissement par Contenu (D-159 point 1).
- **Le reste :** de nouveaux motifs dans la liste fermée, la lecture du registre, et la mise à jour de `FORMAT.md` (partie 7).
- **Rien d'autre ne bouge :** aucune migration, aucune donnée de joueur. Le contrôle ne tourne qu'à l'import. Coût d'hébergement nul.

**Trois lectures à confirmer par Game design et Contenu :**
- **Un rejet de procédure n'est pas jugé.** Sinon, la troisième clause de D-155 le bloquerait : sa part est égale avec et sans lui, donc pas « plus haute ».
- **Plusieurs textes qui entrent ensemble sont jugés dans l'ordre des rangs.**
- **Un texte déjà ouvert n'est jamais jugé.**

**Les tests**, sur le lot inventé, dans la forme de `jeu/tests/socle/textes-sans-base.test.ts` (ligne 336) :
1. Sans registre, le verdict est identique à l'actuel.
2. Une fenêtre vieillie : un texte qui ne porte pas la forme passe ; le même lot sans registre est refusé.
3. Le frein : un texte du côté en excès est bloqué ; un texte du côté qui manque passe.
4. Le seuil : avec lui, moins de trois occurrences, rien n'est exigé.
5. Un tiers exact passe.
6. Une fenêtre qui finit après le dernier rang : le texte est bloqué même si la fenêtre qui finit à son rang passe.
7. Un texte entré n'est jamais rejugé, et la note de vieillissement apparaît.
8. Une nouvelle entrée est jugée : rang changé, premier mot changé, issue changée. Une coquille corrigée n'est pas jugée.
9. Une réserve promue est jugée.
10. Plusieurs entrées à la fois : même verdict, quel que soit l'ordre du fichier.
11. Le registre : une ligne orpheline bloque ; un registre illisible fait revenir l'ancienne règle ; un doublon le rend illisible.
12. Un rejet de procédure n'est pas jugé.
13. Un texte déjà ouvert, corrigé par erratum, ne déclenche jamais C21.
14. Aucun constat ni aucune note ne cite la forme.
15. Un jeu de cas communs (lots inventés, avec le verdict attendu), lancé par le code TypeScript et par les outils Python de Contenu.

**Le risque :**
- **Pour le jeu en cours, il est faible.** Deux mises en ligne séparées, chacune réversible :
  - d'abord le serveur seul, sans registre : l'import doit dire « textes inchangés » ;
  - ensuite le lot avec son registre.

  Un refus garde le lot précédent.
- **Le principal risque technique : un écart entre Python et TypeScript.** Les fenêtres qui finissent après le dernier rang, l'ordre et les clauses sont faciles à mal recopier. Le test 15 le couvre.
- **Le registre peut servir à contourner la règle.** Une ligne ajoutée à la main fait passer un texte jamais jugé. La confiance est la même que pour `confirmations.json` aujourd'hui. Parades : un seul écrivain, un diff visible, et le Vérificateur contrôle chaque ligne nouvelle.
- **Un registre perdu en ligne fait revenir l'ancienne règle.** L'import refuse, et des soirs restent vides si personne ne le voit. Le journal le dit (« textes refuses C21 »). L'alerte prévient sous sept jours à servir (`textes.ts`, lignes 457 et 458).
- **Des bornes dépassées par le vieillissement, pour les trois formes : c'est un prix produit**, chiffré par Game design, pas un risque technique.

## 3. Le calcul du portrait
- **Il n'est pas touché.**
  - C21 est pur.
  - Dans `jeu/src`, seul `textes.ts` importe `controles-textes.ts`.
  - `regles/portrait.ts` et `regles/constantes.ts` ne bougent pas : le seuil de 3 est déjà écrit dans C21, et je n'ajoute aucune constante à `REGLES`.
- D-126 point 5 e ne s'applique pas. Le code confirme D-159 point 4.

## 4. Le délai
- **Back-end :** 1 à 1,5 jour pour le code, 1 jour pour les tests, une demi-journée pour `FORMAT.md`.
- **Relectures** Cohérence et Vérificateur, au modèle de D-071 : une demi-journée.
- **Contenu :** 1 à 1,5 jour. Il aligne `construire.py` et `planifier.py` sur les cas communs, lit le registre, tire le socle et refait les essais.
- **Mise en ligne :** l'« allez-y » du porteur le jour même suffit (D-075). La restriction de D-126 point 5 e ne joue pas.
- **Total : 3 à 4 jours ouvrés après le oui, 5 avec de la marge.** Le 8 janvier tient si le oui arrive vers le 2 janvier. Après le 5, c'est serré.
- **Avant le oui,** le code peut se préparer sur une branche, sans rien mettre en ligne. Si le porteur dit non, on perd environ un jour et demi.
- **Si le porteur choisit le seul premier mot du titre :** le coût est le même. L'objet garde l'ancien chemin, avec quelques tests de plus.
- **L'ordre compte.** La version du serveur doit être en ligne avant le lot qui ajoute le jour 32. Le jour 31 n'en a pas besoin (D-159 point 5).

## 5. La phrase fixe
- **Le serveur ne la compte pas.** C'est la ligne 778, et rien dans `jeu/src` ne la reconnaît.
- **Mon avis : l'aligner.**
  - Une règle et un seul compte : l'erreur de D-155 (« le serveur les accepte déjà ») venait de cet écart.
  - Le serveur est le dernier filtre avant les joueurs.
- **À une condition.** Contenu fournit une reconnaissance qui ne dépend que de la fiche, par exemple une chaîne exacte dans les trois lignes.
  - **Si c'est le cas : dans la même version.** Cela ajoute une demi-journée, avec un test de concordance : sur une copie, lancée par Contenu, le serveur trouve exactement les textes de son registre. La raison de tout faire ensemble : la clé de formes contient la phrase. L'ajouter plus tard changerait toutes les clés, et il faudrait refaire le registre.
  - **Si la reconnaissance demande un jugement :** la phrase reste aux outils de Contenu.

## 6. Ce que le code dit d'un jour vide (essai de D-159 point 4)
- **Un jour ne peut pas rester vide au milieu du lot.**
  - Les rangs sont contigus (C3, ligne 1090).
  - Le rang k est le jour de jeu « premier jour + k » (lignes 937 et 938).
  - Un jour vide n'existe que si le lot s'épuise avant son ouverture. À l'import suivant, le texte placé à ce rang est « sauté » (`textes.ts`, lignes 343 à 353) : il est rangé en base mais jamais servi, et C20, C21, C23 et C25 le comptent quand même.
- **Avec la règle actuelle, laisser le jour 32 vide ne débloque donc rien.** Pour placer un texte au jour 33, il faut encore un texte au rang 32, jugé sur les mêmes fenêtres. L'hypothèse de Game design, selon laquelle plus rien n'entre après le jour 31, est confirmée par le code, tant qu'aucun texte ne convient pour le rang 32.
- **Je propose de faire l'essai ainsi :**
  1. un lot qui finit au jour 31 ;
  2. puis une version avec un texte au rang 32, qui sera sauté, et un texte au rang 33 ;
  3. importée avec une horloge placée après l'ouverture du jour 32.

  Je peux écrire ce test sur le lot inventé.
- **Effet de bord, déjà présent avant ce changement :** un texte sauté compte dans des fenêtres que les joueurs n'ont pas vécues.

## Décisions antérieures touchées
- **D-159 point 4 et D-155 point 2 :** aucune décision prise ici. C'est le porteur qui tranche. Cet avis répond à la demande « Back-end dit comment le serveur garde la mémoire des entrées, avec un test ».
- **D-155 point 1 :** précisé par trois lectures à confirmer : le rejet de procédure n'est pas jugé, plusieurs entrées sont jugées dans l'ordre des rangs, un texte ouvert est exempté.
- **D-159 point 2 :** appliqué tel quel dans le serveur (fenêtres qui finissent après le dernier rang, réserve promue).
- **D-159 point 4, l'essai « jour 32 vide » :** sa forme est à revoir (section 6). Son but ne change pas.
- **D-073 point 9 et D-155 point 2 :** si la phrase entre au serveur, l'écart que D-155 point 2 laissait ouvert se ferme. Que l'outil du serveur écrive le registre suit D-073 point 9. Le registre `source/phrase-fixe.json` de Contenu devient alors redondant ; c'est à Contenu d'en décider.
- **D-126 point 5 e :** ne s'applique pas. Le code le confirme.
- **D-075 :** la mise en ligne suit la suspension en cours.

## Limites
- **Je n'ai ouvert ni le lot, ni le registre de Contenu, ni `FORMAT.md`, ni les outils Python.** Les comptes et le nombre de textes à phrase viennent du rapport de Contenu. Je ne connais pas la façon dont la phrase est reconnue.
- **Le lot réel dépasse 28 jours : c'est une hypothèse,** tirée de « jusqu'au jour 30 ». Si elle est fausse, la logique des lots de lancement courts (`formePossible`) entre en jeu, et le chemin avec registre devra la traiter.
- **Lecture partielle du journal (857 Ko).** J'ai lu D-073, D-155, D-159, la règle de `produit.md` (ligne 150), D-075 et D-126 point 5 e (repris dans `CLAUDE.md`), et les deux rapports. Une entrée récente que je n'ai pas lue pourrait changer l'avis.
- **Les délais sont des ordres de grandeur.** Rien n'a été écrit ni lancé.
- **La confiance dans le registre repose sur son écrivain et sur la relecture du diff.** Ce n'est pas une garantie mécanique.
- **Ni Cohérence ni le Vérificateur n'ont relu cet avis.**
- **La technique ne répond pas à la question de fond.** Un vote deviné fait-il pencher la réponse ? Cela reste à tester avec de vraies personnes, comme le propose Game design.
