<!-- *Recopié par l'orchestrateur.*, recopié mot pour mot par l'orchestrateur (23 décembre 2026). -->

# Juridique : les titres d'un cercle quitté

*23 décembre 2026. Juridique n'est pas avocat. Lu : D-045, D-066, D-067, D-102, D-110 ; règles 4 et 14 ; revue du lot 0, lecture 4 ; `docs/etape-6/sortie/juridique.md` (le texte « Qui, durée, droits », appelé N6) ; la carte des données (`docs/etape-6/donnees.md`, partie 4). Dans le code : la table `titre` (`jeu/src/base/migrations/0001-tables.sql`, ligne 326) et le fichier « Emporter mes données » (`jeu/src/serveur/emporter.ts`).*

## 1. Réponse

### Ce que disent les titres (vaut pour A et pour B)

- **Le Devin, Le Sans-Faute** disent qu'on sait deviner les autres. **Le Fidèle** dit qu'on a répondu les sept jours. Aucun ne dit ce que pense celui qui l'a.
- **Le Mystère** dit que le cercle s'est souvent trompé sur ses réponses. On en tire qu'il est difficile à deviner, pas de quel côté il penche. Hors du cercle, on n'en déduit aucune opinion. C'est le critère de la Cour de justice de l'UE : une donnée est sensible si l'on peut en déduire une opinion (arrêt C-184/20, 1er août 2022, de mémoire).
- **La surprise de la semaine** n'a pas de titulaire : la base l'interdit (`membre_id` toujours vide). Elle n'est pas concernée.
- **Le Pas de Côté** révèle une opinion : une réponse contre son penchant, sur un texte nommé. Il est déjà effacé au départ (D-066 point 1), dans les deux options.
- **L'Original et Le Pont**, les tempéraments d'un cercle, viennent de la façon de répondre. Ils partent déjà avec le cercle (carte des données). Ce ne sont pas des titres gagnés.
- **Dans le cercle, A et B montrent la même chose** : les lignes « un ancien membre ». Les proches peuvent souvent deviner de qui il s'agit, de mémoire, surtout après un seul départ. C'est la limite acceptée par D-045 point 2 : on protège l'écran, pas la mémoire.

### Option A : Mes titres ne montre plus les titres du cercle quitté

- **Permise : oui.** C'est l'option qui garde le moins de données : principe de minimisation (RGPD, art. 5.1.c) et protection des données dès la conception (art. 25). À ma connaissance, aucun texte n'oblige à garder un titre de jeu pour le joueur. Le droit à la portabilité (art. 20) ne couvre que ce que le joueur a fourni, pas ce que le jeu calcule (lignes directrices européennes sur la portabilité, 2017, de mémoire).
- **Durée : rien ne change.** Les titres restent dans le cercle tant qu'il existe.
- **« Emporter mes données » : rien à changer.** Le fichier ne cherche déjà les titres que dans les cercles où le joueur est encore (`emporter.ts`, lignes 197 à 199). Après le départ, ils n'y sont plus. C'est juste : la base ne les relie plus à lui. Le RGPD n'oblige pas à garder de quoi le retrouver pour répondre à ses droits (art. 11).
- **Carte des données : pas de ligne nouvelle.** La ligne « Titres passés » gagne une précision : « ne sont plus rattachés à qui part, ni dans Mes titres, ni dans son fichier ».
- **Opinion, retrouver l'ancien membre :** aucune opinion, comme vu plus haut. Dans la base, il ne reste plus aucun lien après le départ. *(Corrigé par Juridique le 23 décembre, `quitter-lien-cascades-juridique.md` : « après le départ, plus rien ne relie directement le compte au cercle ; un rapprochement par les dates reste possible pour qui lit la base ».)* Seules exceptions, les copies de secours, qui disparaissent en quatre semaines environ.
- **Deux phrases à poser avant la sortie**, pour que le joueur soit prévenu (loyauté, art. 5.1.a) :
  - sur la confirmation de Quitter, par exemple « Ils quittent aussi Mes titres. » (mots d'UX ; la revue l'a déjà relevé) ;
  - dans la ligne de N6 sur Quitter : « Tes titres du dimanche y restent, sous « un ancien membre », et quittent Mes titres. » (mots d'UX à valider).

### Option B : une trace chez le joueur, sans le cercle

- **Permise : oui, à cinq conditions, toutes à remplir avant la sortie.**
  1. La trace ne garde que le titre et la semaine. Ni le nom ni l'identifiant du cercle, ni un texte.
  2. Jamais Le Pas de Côté (D-066 point 1), jamais un tempérament.
  3. « Emporter mes données » contient la trace (droit d'accès, art. 15).
  4. Une ligne nouvelle dans la carte des données (`donnees.md` et `jeu/src/base/carte.ts`) : « Titres d'un cercle quitté (titre, semaine) : tant que le compte existe ; effacés par Tout effacer et après 12 mois sans ouverture. »
  5. N6 le dit, dans la ligne sur Quitter : « Dans Mes titres, tu en gardes la trace, sans le nom du cercle. »
- **Durée : une donnée nouvelle**, gardée tant que le compte existe. Elle survit au cercle, même si le cercle est effacé.
- **Ce qui ne change pas.** Le fondement juridique est le même que pour les autres titres : faire tourner le jeu. La carte d'accord ne change pas, donc personne n'a à redonner son accord. La fiche de l'App Store ne change pas non plus : ces données y sont déjà déclarées comme « Gameplay Content ».
- **Opinion : aucune**, si les conditions 1 et 2 sont tenues.
- **Retrouver l'ancien membre : c'est le vrai coût de B.**
  - La trace du joueur et la ligne du cercle portent le même titre et la même semaine. Qui lit la base peut les rapprocher.
  - Les départs sont rares : une semaine donnée compte peu de lignes « un ancien membre ». Pour Le Sans-Faute, très rare, le rapprochement est presque sûr.
  - L'« ancien membre » redevient donc quelqu'un, avec le nom du cercle quitté. Cela vaut pour le porteur pendant une réparation, et pour un voleur en cas de fuite.
  - On apprend qu'il était dans ce cercle, jusqu'à quand, et ses titres. On n'apprend aucune opinion. Gravité faible, à surveiller.
  - Mais B refait dans la base le lien que D-045 point 2 coupe. Pour la Cour de justice de l'UE, une donnée qu'on peut relier à une personne par des moyens raisonnables reste une donnée personnelle pour qui détient ces moyens (arrêt C-413/23 P, 4 septembre 2025). Les lignes « un ancien membre » redeviendraient alors des données de ce joueur.
- **La seule parade : retirer la semaine.** La trace devient une liste de titres sans date. Ce n'est plus guère qu'un total, et le jeu n'en montre pas (D-010, « titres passés sans total »).

### Recommandation : A

A garde dans la base ce que D-045 point 2 a voulu : après un départ, plus rien ne relie la personne à ce qu'elle laisse, sans donnée nouvelle ni changement du fichier ni de la carte des données. B ajoute une donnée qui, par la semaine et le titre, se rapproche de la ligne du cercle et refait ce lien pour qui lit la base, presque à coup sûr pour Le Sans-Faute. Sources : RGPD, art. 5.1.c, 11 et 25 ; arrêts de la Cour de justice de l'UE C-413/23 P (4 septembre 2025) sur les données pseudonymisées et C-184/20 (1er août 2022) sur les données sensibles qu'on déduit.

**Niveau de blocage.** A : rien de bloquant en droit, deux phrases à poser avant la sortie. B : les cinq conditions, avant la sortie.

## 2. Décisions antérieures touchées

- **Règle 14 (validée par D-052) et `docs/produit.md`, Moi** (« Mes titres : tes propres titres, Le Sans-Faute et Le Pas de Côté compris ») : A en restreint la lettre pour un cercle quitté. Lecture possible : la règle 4, qui traite du départ, l'emporte sur la règle 14, qui décrit la vie ordinaire d'un badge.
- **Qui tranche : deux lectures se contredisent.** D-110 point 3 réserve au porteur « ce qui toucherait une règle du jeu ». La revue lit D-102 point 1 : une ligne après coup suffit si Game design et Juridique s'accordent. C'est à Cohérence de trancher, pas à Juridique.
- **D-045 point 2** : A l'applique. B n'en change pas la lettre, mais en affaiblit l'effet dans la base.
- **D-066 point 1** : tenu dans les deux options.
- **N6** (`sortie/juridique.md`, 2.1, ligne « [Quand « Quitter un cercle » est dans l'application] ») : une phrase à compléter, avec A comme avec B.
- **`docs/etape-6/mots-jeu-entier.md`, 6.2** : « aucun mot ne change selon la réponse » devient faux. Avec A, la confirmation doit dire que les titres quittent Mes titres ; avec B, qu'il en reste une trace.

## 3. Limites et doutes

- Je ne suis pas avocat. L'arrêt C-413/23 P est connu par des résumés trouvés en recherche, pas par son texte. L'arrêt C-184/20 et les lignes directrices sur la portabilité sont cités de mémoire.
- Je n'ai pas lu le code de Quitter (lot 7). Je suppose, avec la revue, que Quitter supprime la ligne du membre, ce qui vide `titre.membre_id`. Si le membre était gardé, A ne tiendrait plus tel quel.
- Le risque de rapprochement dans B est jugé avec peu de cercles. Il baisse quand les cercles se multiplient pour Le Devin, Le Mystère et Le Fidèle, presque pas pour Le Sans-Faute.
- À tester avec de vraies personnes :
  - un joueur qui quitte un cercle est-il déçu de perdre ses titres de Mes titres ?
  - lit-il la phrase de la confirmation avant de toucher « Quitter » ?
  - avec B, comprend-il « un cercle quitté » ?

Sources :
- [Cour de justice de l'UE, affaire C-413/23 P, EUR-Lex](https://eur-lex.europa.eu/case/EN/C_413_23_P)
- [Publication au Journal officiel, C/2025/5551](https://eur-lex.europa.eu/eli/C/2025/5551/oj/eng)
- [Commentaire de Clifford Chance sur l'arrêt EDPS contre SRB](https://www.cliffordchance.com/insights/resources/blogs/talking-tech/en/articles/2025/09/pseudonymized-data-after-edps-v-srb.html)
