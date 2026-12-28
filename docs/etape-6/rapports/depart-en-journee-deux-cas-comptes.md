<!-- Back-end, les deux cas étroits comptés, recopié mot pour mot par l'orchestrateur (28 décembre 2026). -->

# Les premières secondes après 18h : les deux cas étroits, comptés

**En bref.**
- **Le second cas existe dans le vrai jeu.** Une réponse tardive (jusqu'à 18h10) suffit à réveiller deux cercles à la fois. Les écarts y sont rares : 26 visibles sur 3 406 journées possibles.
- **Le premier cas aussi, mais mes variantes d'avant étaient toutes impossibles.** Chacune contenait un nouveau cercle de deux proches. Or un tel cercle dort le jour où Marie y entre. Avec deux cercles de trois proches, l'écart est plus fréquent qu'annoncé : 1 182 écarts visibles.
- **Aucun écart visible n'est « un simple autre tirage ».** Chacun est l'un de trois genres :
  - une manche sautée que la référence garde ;
  - une manche sautée à la place d'une autre ;
  - un proche proposé nulle part, que la référence propose.
- **Les 1 121 paires du jour d'une entrée étaient toutes déjà sûres avant l'entrée** : toutes les manches de ces proches étaient déjà sautées.
- **La marque proposée tient C1 à C5**, avec une nuance sur C3, à soumettre à Juridique.
- La marque n'est pas construite.

**Correction de mon rapport précédent.** Son en-tête disait « cinq cas sur six » et « un cas étroit ». Le tableau avait huit lignes. Le signe qui réapparaît ne change rien dans six cas sur huit. Il change quelque chose dans deux : deux entrées sans lecture entre elles, et deux cercles réveillés à la fois. De plus, les 1 938 écarts annoncés pour les deux entrées venaient tous de journées impossibles (point 1).

## Commit
- `f745a04f`, au-dessus de `900132fa`. Il ne touche que les tests :
  - `jeu/tests/socle/piste-sans-base.test.ts` ;
  - `jeu/tests/socle/journee-du-serveur.ts`.
- Rien n'est poussé.

## 1. Les cas existent-ils dans le vrai jeu ?

**Les faits lus dans le code :**
- Un cercle dort sous trois membres hors pause, Marie comprise (`regles/cercle.ts`). L'éveil ne compte que les membres arrivés avant 18h la veille (`serveur/eveil.ts`).
- Entre 18h00 et 18h11, seule une réponse tardive (jusqu'à 18h10) peut sortir un membre de la pause, et donc réveiller ses cercles.
- Une réponse tardive n'est jamais servie (filtre `tardive` dans `regles/cartes.ts`).

**Deux cercles réveillés à la fois.** Pour chaque journée, le test cherche s'il existe un état de pause compatible : mes autres cercles restent éveillés, les deux cercles dorment avant les réponses tardives et sont éveillés après. Un proche qui a répondu à temps est forcément hors pause ; les autres membres, Marie comprise, peuvent être en pause ou non. On essaie une puis deux réponses tardives.

| Comment les deux cercles se réveillent | Journées | Écarts | Visibles |
|---|---|---|---|
| Une réponse tardive d'un proche, Marie hors pause | 1 554 | 110 | 16 |
| La réponse tardive de Marie, en pause jusque-là | 1 122 | 10 | 10 |
| Deux réponses tardives | 730 | 52 | 0 |
| Impossible (pas assez de membres actifs) | 1 842 | 106 | 96 |

Sur 3 406 journées possibles, il y a 172 écarts, dont 26 visibles.

**Deux entrées sans lecture entre elles.**
- Ce cas est possible : une entrée n'écrit aucune place. Seuls une lecture d'Aujourd'hui, une ouverture ou un geste en écrivent.
- Mais Marie ne compte pas dans un cercle où elle entre le jour même. Un nouveau cercle de deux proches dort donc ce jour-là.
- Les quatre façons que j'avais mesurées avaient toutes un tel cercle : elles sont impossibles dans le vrai jeu (15 744 journées, 1 938 écarts, 832 visibles).
- J'ai ajouté trois façons possibles, avec deux nouveaux cercles de trois proches : 23 616 journées, 2 076 écarts, 1 182 visibles.

## 2. Le genre des écarts visibles

| Genre | Deux entrées (possibles) | Réveil possible | Deux entrées (impossibles) | Réveil impossible |
|---|---|---|---|---|
| La piste saute une manche que la référence garde | 234 | 0 | 146 | 42 |
| Une manche sautée à la place d'une autre | 512 | 10 | 268 | 32 |
| Les mêmes manches, mais un proche proposé nulle part que la référence propose | 436 | 16 | 418 | 22 |
| Un simple autre tirage | 0 | 0 | 0 | 0 |

Ce qu'on en retire :
- La piste ne garde jamais une manche que la référence saute.
- Les écarts non visibles ne portent que sur les places : par exemple le visage d'un proche sans réponse rangé dans une manche sans carte.
- Le troisième genre est un proche partagé proposé nulle part alors qu'une de ses manches a des cartes. C'est le défaut que compte le second compte, et c'est exactement la crainte de Game design. Fermer l'écart est donc justifié.

## 3. Les 1 121 paires du jour d'une entrée
- **Toutes étaient déjà sûres avant l'entrée** : pour les 1 121, chaque manche du proche était sautée avant l'entrée. Aucune ne l'était pas.
- Marie savait donc déjà que ce proche n'avait pas répondu à temps. Un proche qui a répondu à temps a toujours sa carte dans une de ses manches.
- Le raisonnement de Game design et de Cohérence est vérifié sur ces mondes.
- **Par taille du nouveau cercle :**
  - 844 paires avec un nouveau cercle de trois proches, qui peut être éveillé ;
  - 277 avec un nouveau cercle de deux proches, qui dort ce jour-là dans le vrai jeu.
- **Les nouveaux cercles sautés, à corriger pour la question au porteur :**
  - sur les cercles de trois proches : 1 968 sur 5 904 (un tiers) ;
  - les cercles de deux proches ne sont pas « sautés » : ils dorment, sans aucune manche ce jour-là ;
  - le chiffre de 3 936 donné jusqu'ici mêle les deux.

## 4. La marque que je construirais (pour Juridique)

**La forme.**
- Une table à part : `journee_fixee (joueur_id uuid NOT NULL REFERENCES joueur (id) ON DELETE CASCADE, jour date NOT NULL, PRIMARY KEY (joueur_id, jour))`.
- Mêmes règles d'accès que `place_du_jour` :
  - le jeu lit seulement ses propres lignes ;
  - il n'en ajoute que pour le jour de jeu en cours, par la même vérification de fenêtre ;
  - le ménage lit et efface ;
  - aucun autre module n'y a de droit.
- Une entrée dans `carte.ts`, celle que propose Juridique.

**La migration.**
- Recommandé : dans 0023, qui n'a encore joué sur aucune vraie base (elle n'est pas sur `main`). Les bases d'essai sont refaites à chaque passage.
- La règle « une migration jouée ne se modifie jamais » vise les migrations déjà jouées ; à confirmer par l'orchestrateur.
- Sinon : une 0024, et le brouillon de la raison écrite prend 0025.
- Comme pour toute table nouvelle, un ancien serveur qui redémarre retire aux modules leurs droits dessus.

**Quand elle s'écrit.**
- À la première demande qui suit les 21 secondes : lecture d'Aujourd'hui, ouverture ou geste.
- Dans la même transaction que les places, par `INSERT … ON CONFLICT DO NOTHING`.
- Sans condition : même si aucune place ne s'ajoute, même sans proche, même sans texte la veille.
- **La piste, avec la marque :**
  - pendant le délai, sans changement ;
  - hors du délai, seulement au calcul qui écrit la marque ;
  - ensuite, jamais. Le signe actuel disparaît.

**Sa durée.** Celle des places : jusqu'au 18h qui finit son jour de jeu. Elle est effacée à la passe de ménage suivante (vers 4h), soit environ 34 heures au plus. Elle est effacée dans la même transaction que les places du même jour, et avant elles : elle ne survit jamais seule.

**« Emporter mes données »** : l'option recommandée par Juridique. Une clé `journee_fixee`, avec les jours seuls, et la phrase d'en-tête, à relire par UX.

**L'effacement.** La clé étrangère efface en cascade, et « Tout effacer » la retire dans sa transaction. Le rejeu des effacements après une restauration la couvre : `effacement.ts` traite toute colonne `joueur_id`. Il n'y a pas de ligne « côté proche ».

**Les conditions de Juridique, une par une :**
- **C1, contenu fermé : tenu.** Le joueur et une `date`, rien d'autre. Pas de colonne de création, pas de valeur par défaut, pas de cercle, de proche, de nombre ni de version.
- **C2, pas de trace ailleurs : tenu.** Aucune ligne de journal nouvelle. La ligne existante « places du jour refusées » ne porte pas le joueur.
- **C3, elle ne dépend que du joueur et de l'heure : tenu, avec une nuance à lui soumettre.**
  - Elle s'écrit à la première demande du joueur après 18h00:21, sans condition.
  - La nuance : si cette demande est refusée, toute la transaction est annulée, places comprises (vérifié dans `base/connexion.ts`). Or le refus d'une ouverture peut dépendre des proches : une manche sans cartes, faute de réponses.
  - La marque s'écrit alors à la demande suivante, en général la lecture d'Aujourd'hui qui suit, quelques dixièmes de seconde après. Les places du jour ont déjà ce comportement.
  - L'écrire dans une transaction à part la rendrait strictement indépendante. Mais elle existerait alors sans places, et le calcul suivant perdrait la piste. Je le déconseille.
- **C4, usage 1 seul : tenu.** Seul le calcul de la journée du joueur la lit ; les règles d'accès interdisent d'en lire une autre. Le ménage ne fait que l'effacer. Aucune mesure n'y a accès.
- **C5, forme explicite et effacement : tenu.** Une table à part, jamais une ligne spéciale parmi les places. La clé étrangère efface en cascade. Le ménage la traite dans la même passe et la même transaction que les places.

**Les trois hypothèses de Juridique :**
1. **Le moment de la fixation ne dépend que de l'heure et des demandes du joueur : confirmé**, avec la nuance de C3. Après le délai, chaque lecture d'Aujourd'hui fixe, dans une courte transaction à part (`aujourdhui.ts`). Chaque ouverture et chaque geste fixe aussi. Un lien d'invitation ne fixe rien.
2. **La clé étrangère est possible : confirmé.** `place_du_jour.joueur_id` le fait déjà, sous les mêmes règles d'accès : la base vérifie une clé étrangère sans passer par ces règles.
3. **Le jour suit la convention des places : confirmé.** C'est le même `jour date` (le jour de jeu commence à 18h la veille), avec la même fenêtre d'ajout et la même condition de ménage.

**Les cinq tests de Juridique** sont à ajouter à la construction. Le troisième (avec ou sans une réponse de Hugo en cours d'enregistrement) suit directement ce que je décris pour C3.

## Contrôles
Lancés depuis `jeu/`, sur `f745a04f`. Les sorties sont dans `(scratchpad) backend-d187-*-2.txt`.
- `tsc` : 0 erreur.
- `controle` : OK.
- Sans base : 540 tests, 537 réussis, 0 échec, 3 « à faire ». Durée 119 s.
- `test:socle` : 1 590 tests, 1 587 réussis, 0 échec, 1 sauté, 2 « à faire ». Durée 376 s.

## Limites
- Hors du délai, un seul tirage par monde. Les chiffres peuvent changer avec tous les tirages.
- Le réveil « possible » est jugé sur les seules contraintes de pause, avec Marie libre d'être en pause. Je n'ai pas vérifié qu'un joueur en pause peut jouer Deviner, ni la vraisemblance d'une réponse tardive tombée juste après que Marie a tout ouvert.
- Le classement d'un écart prend un seul genre par écart, dans l'ordre du tableau.
- « Déjà sûr » veut dire : toutes ses manches étaient sautées dans la vue de Marie avant l'entrée. Les nouveaux proches ont toujours répondu dans ce test.
- Que le jeu en ligne n'ait jamais joué 0023 est déduit des branches (elle n'est pas sur `main`), pas vérifié sur une vraie base, à laquelle je n'ai pas accès.
- La marque n'est pas construite. La relecture de la phrase du fichier téléchargé par UX et la ligne de la carte des données (`donnees.md`) restent à faire.
- Je n'ai rien ouvert sous `jeu/textes/` ni `docs/essai/`, ni parmi les rapports `tension-t-*`. Aucun chiffre du critère.
