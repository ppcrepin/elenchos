<!-- *Recopié par l'orchestrateur.*, recopié mot pour mot par l'orchestrateur (23 décembre 2026). -->

# Revue de code : lot 1, les tempéraments

## Verdict

**OK avec corrections.** Le calcul suit la règle 13 : je n'ai trouvé aucun cas où il rend un résultat faux par les deux chemins d'appel prévus (la révélation du dimanche, le planificateur). Les corrections portent sur une garde qui manque (un dimanche ancien rejoué), quatre trous dans les tests, et trois points à transmettre aux lots 3, 4 et 7. Rien ne demande de reprendre le module.

## Ce qui a tourné

Copie détachée de `5e4061b`, retirée à la fin ; base jetable PostgreSQL 16 sur le port 54996, arrêtée et effacée. Le dépôt n'a pas été touché.

| Vérification | Résultat | Sortie (sous `/tmp/claude-0/-home-user-elenchos/aab25699-b440-58aa-ae88-65e053f9256b/scratchpad/revue-lot1/`) |
|---|---|---|
| `tsc -p tsconfig.json` | 0 erreur | `tsc.txt` |
| `tsc -p tsconfig.interface.json` | 0 erreur | `tsc-interface.txt` |
| `npm run -s controle` | OK, code 0 | `controle.txt` |
| `npm run -s build` | 179 sur 179 | `build.txt` |
| Test du lot | 52 sur 52 | `test-lot.txt` |
| Voisins (`moi`, `cloisonnement`, `revelation`) | 66 sur 66 | `test-voisins.txt` |
| 5 mutations de l'auteur rejouées | 5 détectées | `mutations.txt`, script `revue-mutations.py` |
| 6 mutations inventées | 2 détectées, **4 non détectées** | idem |
| 6 cas non couverts, joués (mode « roles » seulement) | 6 passent, dont 3 constats | `cas-non-couverts.txt`, test `revue-lot1.test.ts` |

## Réponses aux six questions

1. **Règle 13 à la lettre : oui.**
   - Fenêtre : dimanche − 56 à dimanche − 1.
   - Volume : 20 réponses.
   - Ancienneté : jour ≤ dimanche − 56 ; dans le cercle, le jour de jeu de l'arrivée.
   - Seuils par taille, marge des 4/5 : jugés par le moteur ; le module lui passe bien les précédents de ce membre et de cette personne.
   - Qui compte : les bornes sont strictes (`<`), comme l'avis du cercle dans `routes/revelation.ts`.
   - Le changement d'heure du 25 octobre tombe sur le jour − 56 de la base d'essai, donc il est couvert.
2. **Les six lectures** : avis plus bas. Aucune ne demande un QCM au porteur.
3. **Données.**
   - Aucune position ne sort du processus : rien n'est journalisé, les messages d'erreur ne portent ni identifiant ni position, et les requêtes ne reçoivent que des identifiants et des dates.
   - Aucun tempérament ne dit un sens (pour ou contre) ; L'Original et Le Pont ne se lisent que dans leur cercle.
   - La base ne laisse rien lire d'un autre cercle (vérifié par l'auteur et rejoué).
   - Restent les constats 3, 5 et 7.
4. **Le paramètre `cle` : bonne forme.** Le module reste sans état, comme `portraitDuJoueur`. `principal.ts` tient déjà `cleReponses` et la passe à `matinDeLaDemonstration`. Deux conseils pour le lot 3 au constat 4.
5. **Concurrence et rejeu.**
   - Deux figeages en même temps, sur deux cercles qui partagent un joueur : juste. Joué avec une transaction retenue ouverte : le second attend le premier, puis ne réécrit rien. Dix salves de quatre figeages parallèles : une seule ligne à chaque fois.
   - Rejeu du même dimanche : sans effet.
   - Rejeu d'un dimanche plus ancien : faux (constat 1).
6. **Contre-épreuves** : constat 2.

## Constats

**1. Moyen. Un dimanche ancien, rejoué après un plus récent, défait le plus récent.**
- Lieu : `figerLesTemperaments`, garantie 1.
- Vu : figé pour le 20 décembre, puis appelé pour le 13 décembre au même instant, le module efface les deux Tranché obtenus le 20 (`cas-non-couverts.txt`, cas 3). La table ne garde que l'état courant, et rien ne refuse un dimanche passé.
- Portée : aucun des deux appelants d'aujourd'hui ne peut le faire, car ils ne figent que le dernier dimanche. C'est donc une garde de robustesse, mais l'en-tête promet plus qu'il ne tient.
- Correction : refuser, sans rien écrire, si l'heure déclarée est au-delà du dimanche suivant à 18h ; ajouter le cas au test et la phrase à la garantie 1.

**2. Moyen. Quatre mutations passent les 52 tests.**
- Lieu : `tests/socle/temperaments.test.ts`.
- Vu, puis joué sur le vrai module (qui est juste dans les deux premiers cas) :
  - la première réponse cherchée seulement dans la fenêtre : aucun joueur n'a une première réponse antérieure sans réponse au jour − 56 ;
  - un tempérament perdu qui emporte l'autre (effacement sans la sorte) : aucun joueur n'en tient deux ;
  - un membre arrivé à 18h00 pile compté à la fermeture (`<=` au lieu de `<`) ;
  - une réponse qui ne s'ouvre pas, sautée en silence au lieu de lever.
- Correction : quatre cas à ajouter. Les deux premiers sont écrits dans `revue-lot1.test.ts` (cas 1 et 2).

**3. Moyen, pour le lot 7. Un Mesuré ou un Tranché périmé s'affiche sans avoir été rejugé.**
- Lieu : garantie 4 et « Limites » du rapport de l'auteur.
- Vu : un joueur entré après le dimanche 18h, sans autre cercle, garde un Mesuré ancien ; il s'affiche sous son visage dès son arrivée (cas 6). Même chose pour quelqu'un qui a quitté tous ses cercles puis revient des mois plus tard, jusqu'au dimanche suivant.
- Conséquence : une donnée tirée des réponses reste gardée sans cercle, jusqu'à l'effacement du compte.
- Correction : au lot 7, effacer les tempéraments de la personne quand elle quitte son dernier cercle, avec l'avis de Juridique. Sinon, le dire dans la règle 13.

**4. Mineur, pour le lot 3. L'accroche.**
- Lieu : `titresDuCercle`, dans `routes/revelation.ts`.
- À faire :
  - appeler dans la branche où la ligne de `journee_cercle` vient d'être prise (une fois par cercle et par dimanche, en série), que des titres existent ou non, que le cercle ait dormi ou non ;
  - `titresDuCercle` est aussi appelée sans figer (`titresCeSoir`) : ne demander la clé qu'au figeage, par exemple en remplaçant `figer: boolean` par `figer: { cle } | null` ;
  - décider ce qui arrive si une réponse ne s'ouvre pas : aujourd'hui l'erreur ferait tomber la révélation du dimanche de tout le cercle, à chaque lecture. Un point de reprise (`SAVEPOINT`) avec une ligne au journal garderait les titres.

**5. Mineur, pour le lot 4. `temperamentsDuCercle` ne vérifie pas que le joueur déclaré est membre.**
- Vu : un invité lié, pas encore membre, reçoit une entrée, celle du membre qui l'invite, avec une liste vide (cas 5). Aucun tempérament ne fuit : la base le protège.
- Correction : rendre une liste vide, ou lever, si le joueur déclaré n'est pas membre, comme le fait `figerLesTemperaments`.

**6. Mineur. Le seuil suit la taille d'aujourd'hui, les textes comptent les membres d'hier.**
- Lieu : lectures B et C ensemble (game design).
- Vu, par lecture seule, non simulé : quand un quatrième membre entre dans un cercle de trois, le seuil de L'Original passe de 2/5 à 1/3, alors que les textes des 56 jours restent à trois réponses. L'Original devient plus facile pendant deux mois. L'écart existe aussi sans la lecture C, pour un vrai nouveau joueur.
- Correction : aucune dans ce lot. À inscrire dans ce qui se recale à mi-bêta.

**7. Mineur, hors du commit. Un droit inutilisé.**
- Lieu : `jeu/src/base/roles.ts`, ligne 58.
- Vu : le module du jeu a `UPDATE(depuis)` sur `temperament`, et le module ne s'en sert pas. Le reste (lire, écrire et effacer ceux de ses cercles et de ses proches) est nécessaire, puisque le figeage tourne au nom d'un membre.
- Correction : retirer ce droit à la prochaine migration, si aucun lot n'en a besoin.

**8. Mineur. Ordre des paramètres.**
- Vu : `portraitDuJoueur(c, cleReponses, joueur)` met la clé en deuxième, ce module en dernier. Sans effet ; à harmoniser seulement si le lot 3 y touche.

## Avis sur les six lectures

| Lecture | Avis | Suite |
|---|---|---|
| **A.** Fenêtre de dimanche − 56 à dimanche − 1 | Fidèle. Déjà confirmée à l'étape 1 ; le texte du dimanche n'est révélé que le lundi. | Rien |
| **B.** Membres actuels arrivés avant le dimanche 18h ; taille avec les membres en pause | Fidèle (règles 1 et 4). Le résultat ne dépend pas de l'heure du figeage, sauf départ entre-temps, ce que la règle 4 veut. | Rien |
| **C.** Sur un texte, seuls comptent les membres qui l'étaient à sa fermeture | Fidèle, et c'est la bonne. Même critère que l'avis du cercle (D-065 point 4, confirmé par le porteur) et que les cartes (règle 8). Elle ne change rien pour le candidat lui-même, que l'ancienneté couvre déjà ; elle n'écarte que les réponses anciennes d'un nouveau venu. Elle précise pourtant la phrase du moteur (« membres actuels »). | Ne monte pas en QCM. À écrire dans la règle 13 et dans le commentaire du moteur ; une entrée « arbitré par l'équipe, à dire au porteur ». |
| **D.** Mesuré et Tranché sur toutes les réponses aux textes du jour, sans l'entrée ; un texte corrigé compte encore | Fidèle (règle 15 ; règle 20, « tout le reste tient »). | Rien |
| **E.** Pour la personne, la première réponse est celle au premier texte du jour | Fidèle dans l'effet, plus étroite que la lettre. Prémisse vérifiée : la table des réponses ne porte aucune date. Le retard possible est d'un dimanche au plus, jamais une avance. | Ne monte pas en QCM. Une ligne dans la règle 13, dans la même entrée que C. |
| **F.** Ni le sommeil ni la pause ne jouent ; figer chaque dimanche | Fidèle. La règle 12 ne retire que les titres. Sans F, le Mesuré d'un joueur dont le seul cercle dort ne serait plus jamais rejugé. Un cercle endormi perd de lui-même L'Original et Le Pont, faute de textes à trois réponses. | Une ligne dans la règle 13 (« même si le cercle a dormi »). |

## Limites

- Les mutations rejouées sont 5 sur 20 ; je n'ai pas relancé les 15 autres.
- Mes cas ajoutés n'ont tourné qu'en mode « roles », pas en mode « repli ».
- La concurrence est jouée avec de vraies transactions parallèles, mais sur une seule machine et au niveau d'isolation par défaut ; si l'aide des transactions changeait de niveau, il faudrait rejouer.
- Je n'ai pas relu les tests du moteur (`tests/regles/`) : la marge du Pont et du Mesuré, et la part de Neutre du Pont, reposent sur eux.
- Le constat 6 est un raisonnement, pas une simulation.
- Je n'ai pas vu le lot 3 : l'avis sur `cle` vaut pour le code d'aujourd'hui de `routes/revelation.ts` et de `principal.ts`.
- `npm run controle` a lu lui-même `textes/a-ne-pas-ouvrir/lot-test.json` ; je ne l'ai pas ouvert.
- Second regard, pas regard indépendant : je partage une partie des angles morts de l'auteur.
