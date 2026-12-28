<!-- Les premières secondes après 18h construites, recopié mot pour mot par l'orchestrateur (28 décembre 2026). -->

# Un départ en journée : les premières secondes après 18h construites

La construction C est faite, sur la branche de travail, en deux commits au-dessus de `2897567e`. Le délai est de 21 s. La préférence de Game design est retenue, et tous les tests de D-187 tiennent. Les deux points de Cohérence sont tranchés et testés. La dernière limite de la troisième revue est un vrai défaut : il est corrigé. Une mesure nouvelle est à peser : quand une manche s'ouvre d'elle-même pendant le délai, C perd plus de réponses de proches partagés qu'avant D-187 (chiffres plus bas). Rien n'est poussé ni fusionné, et la branche `d187-delai-suspendu` n'a pas bougé.

## Commits
- **`acfb07c0`** : la construction C, ses tests, ses textes, et N2 et N3 de la troisième revue.
- **`0026ad4f`** : une réponse reçue avant 18h et enregistrée après un geste fait maintenant rejuger ce geste.

## Le chiffre : 21 s
Une réponse est jugée à son arrivée, puis attend deux connexions :
- celle des comptes, pour lire la session : 2 connexions, jusqu'à 10 s ;
- celle du jeu : 4 connexions, jusqu'à 10 s.

21 s, ce sont ces deux attentes, plus 1 s pour l'enregistrement.
- **Plus court** ne couvre pas les deux attentes.
- **Plus long** ne protège rien de plus. En revanche, plus de manches s'ouvrent pendant le délai, et une manche ouverte fixe ce qu'elle montre.

Il reste un cas non couvert : un enregistrement plus long, par exemple une base lente. Il n'existe aucune limite de durée des requêtes.

## Ce que fait C
- **Pendant les 21 s**, une lecture ou un geste n'écrit aucune place.
- **Une manche qui s'ouvre** pendant le délai se tire comme avant D-187. Dans la même transaction, chaque proche qu'elle montre, visages et auteurs des cartes compris, reçoit sa place dans ce cercle. La manche garde ainsi ses cartes et ses visages, sauf départ.
- **Après le délai**, tout le reste se place en un seul calcul, avec toutes les réponses alors enregistrées. Ce calcul se fait à la première lecture, ouverture ou geste.
- **Une manche ouverte est fermée aux proches sans place.** C'est une nouvelle entrée du moteur (`ouvertes`, dans `regles/cartes.ts`), qui vaut toute la journée : un proche sans place se place parmi les manches pas encore ouvertes, ou nulle part.

**La préférence de Game design est retenue** : une simple lecture ne fixe rien pendant le délai. Tous les tests de D-187 tiennent avec elle. Elle a aussi un avantage pour la règle qui interdit de montrer qui n'a pas répondu : après le délai, un proche n'est jamais traité selon qu'il a répondu ou non.

## Les deux points de Cohérence
1. **Une réponse fermée avant 18h et enregistrée après le délai ne déplace aucune place.** Elle est servie dans la manche où ce proche a sa place, si cette manche n'est pas encore ouverte. C'est ce que dit la version B. Elle n'est jamais servie dans deux cas :
   - le proche a été placé « nulle part », parce qu'aucun de ses cercles n'avait de carte ;
   - sa manche est déjà ouverte.

   Les deux cas sont testés. La phrase « traitée comme une réponse en retard » n'est vraie que dans ces deux cas. Ce sont des pertes déjà nommées, à ne pas tenir pour la règle générale.
2. **Une manche ouverte pendant le délai garde tout, sauf départ.** C'est testé : Thomas part à 18:00:05, sa carte et son visage partent, rien d'autre ne bouge.

## Ce que coûte C, mesuré sur des mondes tirés au hasard
Tous les mondes sont tirés au hasard : ce ne sont pas des fréquences réelles. Les chiffres comptent les réponses enregistrées pendant le délai et jamais servies de la journée. La comparaison porte sur trois codes :
- la construction C ;
- D-187 sans délai, où tout se fixe à la première demande ;
- le code d'avant D-187.

Pour chaque code, deux situations :
- **aucune manche ne s'ouvre pendant le délai** ;
- **une manche s'ouvre d'elle-même à 18:00:01**, avant l'enregistrement de ces réponses.

| Monde, proches comptés | Aucune ouverture pendant le délai | Ouverture à 18:00:01 |
|---|---|---|
| Synthétiques, partagés, avec C | **0 %** | 53,8 % |
| Synthétiques, partagés, D-187 sans délai | 13,9 % | 67,7 % |
| Synthétiques, partagés, avant D-187 | 0 % | 19,0 % |
| Synthétiques, tous les proches (C / sans délai / avant D-187) | 0 / 6,0 / 0 % | 45,5 / 51,5 / 30,5 % |
| Monde du projet, partagés (C / sans délai / avant D-187) | 0 / 9,9 / 0 % | 61,2 / 71,2 / 38,4 % |

- **Sans ouverture**, C ferme la perte : 0 % contre 13,9 %.
- **Avec ouverture**, C fait mieux que D-187 sans délai, mais moins bien qu'avant D-187 pour les proches partagés : 53,8 % contre 19,0 %.
- **Cet écart vient en entier d'un seul cas** : le visage du proche est montré dans la manche ouverte. C'est la perte que Game design a acceptée. Elle est désormais chiffrée. Pour les proches d'un seul cercle, les pertes sont identiques à celles d'avant D-187.
- **La fréquence réelle de cette situation est inconnue** : il faut à la fois une réponse encore en cours d'enregistrement, et un joueur sur l'écran à 18:00:01 sans révélation.

## Les tests
- **Les neuf de Game design** :
  - les tests 1 à 6 et 8 passent par les vraies routes ;
  - le test 3 vérifie que la réponse compte pour l'avis du cercle, à la révélation ;
  - le test 8 suit le chemin de l'interface au niveau des routes (l'état, puis Aujourd'hui, puis l'ouverture qui part seule), sans navigateur ;
  - le test 7 rejoue 400 mondes dans le moteur, avec des ouvertures pendant le délai, sur les quatre invariants ;
  - le test 9 : 14 versions du code faussées exprès (les 7 d'avant et 7 propres à C), toutes prises par les tests.
- **Les deux de Cohérence**, plus un test de la limite exacte du délai : 18:00:20.999, puis 18:00:21.

## La troisième revue
- **N2** : l'en-tête du fichier de test est corrigé.
- **N3** : la ligne des cartes de CONTRAT.md dit maintenant « reçues avant 18h00 » et « les cartes d'une manche s'écrivent à son ouverture ». J'ai aussi traité N6 : la ligne dit désormais que l'auteur doit avoir sa place dans ce cercle, ou pas encore de place.
- **N5** : rien à changer. Le journal écrit déjà les champs dans l'ordre que donne la documentation.
- **La dernière limite est un défaut, antérieur à D-187, et il est corrigé.** Le verdict écrit pouvait différer de la règle 11 jugée avec toutes les réponses. La transaction de la réponse est datée de son arrivée, avant 18h : la base n'y montre pas encore les réponses des autres. Le rejugement se fait donc dans une seconde transaction, datée de la fermeture du texte. Il est testé par la vraie route (un « faux » devient un « jumeau »). Deux versions faussées exprès le confirment, dont un rejugement dans la première transaction, qui échoue.

## Les contrôles, sur `0026ad4f`
- tsc (serveur et interface) : 0 erreur.
- `npm run -s controle` : OK.
- Tests sans base, règles et interface : 517 sur 517.
- `test:socle` : 1538 tests, 1537 réussis, 0 échec, 1 sauté (déjà sauté avant), 258 s.
- Tests en navigateur : non lancés, `public/` n'est pas touché.
- Non touchés : `portrait.ts`, `regles.md`, `produit.md`, `docs/etape-6/sortie/`.

## Décisions antérieures touchées
- **D-187 point 9** : construit selon C, avec 21 s et la préférence de Game design. La lettre de la règle 3 devra le dire à l'inscription. Aujourd'hui, elle laisse entendre que seuls les proches sans réponse enregistrée attendent leur place. En réalité, tous attendent, sauf ceux que montre une manche ouverte. Cohérence l'avait prévu.
- **D-187 point 9, ce qui reste ouvert** : la perte « visage montré dans la manche ouverte » est maintenant mesurée. Le Vérificateur devra peser ces chiffres, comme il l'a fait au point 8.
- **D-187, version B, première puce** (« rien n'apparaît dans une manche que j'ai ouverte ») : le moteur la tient désormais pour toute la journée, pas seulement pendant le délai.
- **D-024 et règle 11** : mieux tenues, puisqu'une réponse reçue avant 18h fait maintenant rejuger, comme une réponse en retard.
- **Règle 6** : inchangée.

## Limites
- Les mesures viennent de mondes synthétiques. Ce ne sont pas des fréquences réelles.
- Le test 8 suit le chemin de l'interface au niveau des routes, pas dans un navigateur. À confirmer par Front-end.
- Le rejugement se fait après coup, dans une seconde transaction. S'il échoue, la réponse reste enregistrée, l'ancien verdict reste, et le journal l'écrit.
- Un enregistrement plus long que 21 s reste un cas ouvert.

Fichiers :
- .claude/worktrees/agent-a3a475c18f7932cfa/jeu/src/serveur/routes/deviner.ts
- .claude/worktrees/agent-a3a475c18f7932cfa/jeu/src/serveur/routes/repondre.ts
- .claude/worktrees/agent-a3a475c18f7932cfa/jeu/src/regles/cartes.ts
- .claude/worktrees/agent-a3a475c18f7932cfa/jeu/tests/regles/delai-au-hasard.ts
- .claude/worktrees/agent-a3a475c18f7932cfa/jeu/tests/socle/places-du-jour.test.ts
- .claude/worktrees/agent-a3a475c18f7932cfa/jeu/CONTRAT.md
- (scratchpad) backend-d187-mesure-c.txt
- (scratchpad) backend-d187-mutations-c.txt
- (scratchpad) backend-d187-f-socle.txt
