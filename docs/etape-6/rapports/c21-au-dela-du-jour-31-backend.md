<!-- Avis de Back-end (modèle de relecture), recopié mot pour mot par l'orchestrateur (27 décembre 2026). -->

# C21 au-delà du jour 31 : l'avis de Back-end

## En bref

- Le blocage ne vient pas du trente-deuxième texte. Il vient de la règle d'avant D-162, qui tourne encore parce qu'aucun registre n'existe.
- Le registre des entrées est bien le chemin prévu. Rien n'est à inventer : ni ligne de code, ni décision nouvelle du porteur.
- Il faut un fichier, `entrees.json`, écrit par l'outil du serveur, lancé une fois par Contenu sur le lot actuel de 31 jours, **avant** d'y ajouter le jour 32.
- Un seul point demande le porteur : la valeur exacte du premier jour du jeu chez l'hébergeur (21 ou 22 décembre). Sans elle, le registre ne peut pas être écrit correctement.
- Le registre ne change aucun mot servi ni aucune règle du jeu. Mais il part avec une version : il attend donc la fin de la relecture d'Apple.

## 1. Pourquoi C21 bloque au trente-deuxième texte

Le contrôle a deux chemins (`jeu/src/serveur/controles-textes.ts`, lignes 1041 à 1056).

- **Sans registre** (aujourd'hui) : la règle d'avant D-162. Elle juge chaque fenêtre de 28 jours du lot entier, et son constat ne vise aucun texte en particulier.
- **Avec registre** : seuls les textes qui entrent sont jugés, et seulement pour les formes qu'ils portent (`jugerLesEntrees`).

Avec 31 jours, le lot a quatre fenêtres, et elles passent. Un jour 32 en crée une cinquième, faite de 27 textes déjà au lot et du nouveau. Si ces 27 textes sont déjà hors bornes pour une forme, la fenêtre échoue, que le nouveau texte porte cette forme ou non.

« Quel qu'il soit » se lit dans le code : dès que le manque dépasse ce qu'un seul texte peut rattraper, aucun trente-deuxième texte ne passe. Exemple inventé : 7 d'un côté et 2 de l'autre ; un texte de plus du bon côté donne 7 et 3, toujours sous le tiers. Je n'ai pas ouvert le lot : je ne peux pas dire quelle forme ni quel compte. Le témoin de Contenu concorde avec cette lecture.

C'est exactement le cas que D-162 a voulu régler (« une forme ne bloque jamais un texte qui ne la porte pas »), et le test 2 de `jeu/tests/socle/textes-entrees-sans-base.test.ts` (ligne 95) le rejoue : le même lot allongé d'un jour est refusé sans registre, accepté avec.

## 2. Le registre est-il le chemin prévu ? Oui

- D-162 point 2 : le serveur garde la mémoire des entrées dans `entrees.json`, écrit par l'outil du serveur, lu par ceux de Contenu.
- D-164 point 2, dernier tiret : le socle du registre est tout le lot déjà accepté sous l'ancienne règle, en ligne ou pas encore, « et rien d'autre ». Il se tire une fois.
- Avec le socle, les 31 textes sont « entrés » : ils ne sont plus jamais jugés. Le jour 32 est jugé une fois, sur la seule fenêtre qui finit à son rang, pour les seules formes qu'il porte.

Ce que le registre ne fait pas : laisser tout passer. Un trente-deuxième texte qui porte la forme vieillie, du côté déjà en excès, reste bloqué. Du côté qui manque, ou sans la forme, il passe. C'est la règle voulue (D-155 point 1), pas un défaut.

## 3. Ce qu'il faut exactement, et qui le fait

**Aucune ligne de code.** Le code des deux chemins, l'outil, l'import et les tests sont là. `NOM_ENTREES` (`jeu/src/serveur/textes.ts`, ligne 84) pointe déjà vers le bon endroit.

**Aucune décision nouvelle du porteur.** D-162 est décidé. Il reste son « allez-y » pour la version qui porte le registre (D-075), comme pour toute version.

**Un fichier de données, écrit par l'outil, lancé par Contenu.**

- Où : `jeu/textes/a-ne-pas-ouvrir/entrees.json`, à côté du vrai lot (`LOT_EN_LIGNE`, `textes.ts` ligne 78 ; le serveur et l'outil le cherchent tous deux dans le dossier du lot).
- Format : `elenchos-entrees/1` ; quatre clés (`format`, `phraseFixe`, `premierJour`, `entrees`) ; une ligne par texte du jour (`id`, `rang`, `rangEntree`, `cle`). Contenu ne l'écrit pas à la main : une clé en trop ou un doublon le rend illisible, et la règle d'avant revient.
- Commande (en-tête de `jeu/outils/controle-textes.ts`, lignes 21 à 35) : `node outils/controle-textes.ts textes/a-ne-pas-ouvrir/lot-test.json --inscrire-entrees --premier-jour <AAAA-MM-JJ> --phrase-fixe "<la chaîne de Contenu>" --phrase-attendue <identifiant:rang de Contenu>`.
- Pourquoi Contenu : lui seul a la vraie phrase fixe et la liste des textes qui la portent ; Back-end n'ouvre pas le lot (D-070). La phrase tapée reste dans l'historique du shell de qui la tape (D-166 point 6).
- L'ordre compte : **le socle d'abord, sur le lot de 31 jours tel qu'il passe aujourd'hui (0 bloquant), puis le jour 32**, puis la même commande pour réinscrire. Un socle tiré d'un lot de 32 jours échouerait (le blocage actuel), et il serait contraire à « rien d'autre ».
- Ensuite, à chaque lot : le registre est réinscrit et part avec le lot. Sinon l'outil échoue (« registre des entrées pas à jour ») et l'import refuse (« registre des entrées en retard », `textes.ts` ligne 313).

**Un fait à obtenir du porteur : le premier jour.** L'inscription exige `--premier-jour`, et le registre le garde. D-182 dit que l'équipe ne sait pas si c'est le 21 ou le 22 décembre et ne peut pas le lire. Or :

- si la valeur inscrite diffère du réglage `PREMIER_JOUR` de l'hébergeur, l'import refuse (« premier jour différent du registre », `controles-textes.ts` ligne 860) ; le jeu garde le lot précédent, donc sans jour 32 ;
- l'équipe ne verrait pas ce refus : le journal ne lui parvient pas (D-052 point 3) ;
- une valeur fausse ne se corrige par aucune option : on efface le registre et on refait le socle (en-tête de l'outil, lignes 27 et 28).

La commande citée dans `docs/etape-6/rapports/textes-formes-a-l-entree-construit.md` (ligne 77) n'a pas encore `--premier-jour` : elle est périmée sur ce point.

QCM proposé pour le porteur, après la réponse d'Apple (une seule question, de fait, pas de choix) : « Chez Scalingo, le réglage PREMIER_JOUR vaut : » — « 2026-12-21 » / « 2026-12-22 » / « Je ne trouve pas l'option ». Aucune n'est « recommandée » : c'est une lecture. Elle lève aussi le doute de D-182.

**Deux vérifications dues avant la mise en ligne, déjà décidées** (je n'ai pas vérifié si elles sont faites) : le test avec base de l'import, et la vérification qu'aucun jour ouvert n'a manqué de texte depuis le premier jour (D-166 points 3 et 6). Plus ce que D-162 point 3 exige : mesure du vieillissement, essai du jour sauté sur une copie.

## 4. Cela change-t-il un mot servi ou une règle du jeu ?

- **Un mot servi : non.** Le registre ne contient que des identifiants, des rangs et des clés. Il ne touche ni le lot ni son empreinte. Les textes servis ne sont jamais rejugés.
- **Une règle du jeu : non.** C'est une règle de choix des textes, déjà décidée (D-162 ; D-166 point 5 : « ni ce qu'on joue ni ce qu'on devine »). Le calcul du portrait n'est pas touché (D-126 point 5 e ne joue pas).
- **Mais c'est une version.** Le fichier vit dans l'arbre installé : le mettre en ligne, c'est faire partir une version. D-181 point 6 et D-163 s'appliquent : rien pendant la relecture d'Apple.
- **Attention au dépôt.** Tout commit va sur `main`. Si le socle était commité avant la version du lundi, il partirait avec elle. Le socle se tire donc après la mise en ligne du lundi. Le tirer pendant la relecture est possible (un commit n'est pas une mise en ligne), tant que `mise-en-ligne` ne bouge pas.

## 5. Recommandation, prête à faire après la relecture d'Apple

Deux options.

- **Deux versions (Recommandé)** : d'abord le registre seul, sur le lot de 31 jours inchangé ; puis le lot avec le jour 32 et son registre réinscrit. Une erreur de socle (premier jour, jour sauté non déclaré) se voit alors sans qu'un texte nouveau en dépende.
- **Une seule version** : registre et jour 32 ensemble. Un « allez-y » de moins, mais un refus d'import retient le jour 32, et l'équipe ne le voit pas.

Les étapes, dans l'ordre :

1. Après la version du lundi : le porteur lit `PREMIER_JOUR` (le QCM ci-dessus).
2. Contenu vérifie les jours sautés (script qui n'affiche que des nombres), puis tire le socle sur le lot de 31 jours. Attendu : « 31 lignes à inscrire », puis au contrôle suivant « registre lu, 31 lignes ; C21 juge les textes qui entrent ».
3. Contenu ajoute son témoin du jour 32 sur une copie : le blocage général doit disparaître. S'il reste un blocage, c'est que le témoin porte la forme du mauvais côté : un cas de fond, pour Game design.
4. Après la réponse d'Apple, avec l'« allez-y » : version du registre seul. Le porteur confirme que le jeu tourne ; l'équipe ne peut pas lire le journal.
5. Plus tard, le lot avec le jour 32, registre réinscrit, en suivant la règle d'exploitation de D-166 point 3 (import fini avant 18h si le jour s'ouvre le soir même).

Le mur reste le soir du jour 32, vers le 22 janvier (D-181 point 5) : le registre doit être en ligne avant, quel que soit le texte trouvé.

## Décisions antérieures touchées

Aucune n'est modifiée. Appliquées : D-162 points 2 et 3, D-164 point 2, D-166 points 3 et 6, D-181 point 6, D-163, D-075. Deux écarts à faire relever par Cohérence :

- D-162 point 2 dit « la version du serveur part avant le lot qui ajoute le jour 32 » : le code part lundi, mais sans registre il ne lève rien. Le registre doit lui aussi partir avant ce lot, ou avec lui.
- D-182 tenait le premier jour pour non lisible et sans conséquence (« rien n'est demandé ») : pour le socle, il devient nécessaire.

## Limites

- Je n'ai ouvert ni le lot, ni `jeu/textes/FORMAT.md`, ni les outils Python de Contenu. La forme en cause et ses comptes me sont inconnus ; l'explication du « quel qu'il soit » est déduite du code et du témoin de Contenu, pas mesurée.
- Je n'ai rien exécuté (lecture seule) : la disparition du blocage avec un socle est établie par le code et par le test 2, pas par un essai sur le vrai lot. L'étape 3 ci-dessus est cet essai.
- Je n'ai pas vérifié si le test avec base de l'import, la mesure du vieillissement et l'essai du jour sauté sont faits. À confirmer par l'orchestrateur.
- Je n'ai pas lu en détail ce que fait l'import quand le lot est inchangé et que seul le registre arrive : je ne sais pas si la comparaison avec le calendrier de la base tourne alors. Si elle ne tourne pas, la version « registre seul » prouve moins que prévu ; à vérifier par le test avec base.
- L'historique du lot dit ce qui a été mis en ligne, pas ce qui a été servi (D-166 point 3) : si un jour s'est ouvert vide, le premier import avec registre refuse, et le socle se refait en deux temps.
- Je n'ai pas relu `docs/decisions.md` ni `docs/projet.md` en entier dans le temps imparti : seulement D-162, D-164 point 2, D-166, D-181, et des extraits de D-163 et D-182. Une décision plus récente sur le socle ou le premier jour pourrait m'avoir échappé.
- Rien ici ne demande un test avec de vraies personnes.

Fichiers lus : `jeu/src/serveur/controles-textes.ts`, `jeu/src/serveur/textes.ts`, `jeu/outils/controle-textes.ts`, `jeu/tests/socle/textes-entrees-sans-base.test.ts`, `docs/etape-6/rapports/textes-formes-a-l-entree-backend.md`, `docs/etape-6/rapports/textes-formes-a-l-entree-construit.md`, `docs/etape-6/rapports/textes-voie-3-contenu.md`, `docs/decisions.md`.

---

*Note de l'orchestrateur, 27 décembre au soir.* Le QCM proposé en partie 3 (lire `PREMIER_JOUR` chez Scalingo) n'est pas posé : D-182 point 1 a choisi de ne pas demander cette valeur au porteur, et l'équipe ne lui demande aucune valeur de réglage. Avant de rouvrir D-182, Back-end cherchera, après la relecture d'Apple, une voie sans cette lecture (par exemple que le serveur fournisse ou vérifie lui-même le premier jour du registre). Les deux écarts signalés pour Cohérence (D-162 point 2, D-182) sont à relire avec cette suite. Rien ne part pendant la relecture d'Apple (D-181 point 6).
