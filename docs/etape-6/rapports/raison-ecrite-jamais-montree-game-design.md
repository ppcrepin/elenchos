<!-- Avis de Game design, recopié mot pour mot par l'orchestrateur (26 décembre 2026). -->

# La raison écrite : la phrase jamais montrée dans un vrai cercle, l'avis de Game design

**En bref.** La phrase doit compter comme une réponse **sans phrase**, partout : au tirage, à l'échange, pour le jumeau et pour le hasard. Le plus simple : ne pas poser la marque quand la phrase est écrite sans trace. Le proche voit alors une réponse « aucune » ordinaire, rien de plus. Même réponse pour le cas « aucun cercle ». Aucune question au porteur.

## 1. Sans phrase, ou phrase retirée ?

**Ma recommandation : sans phrase, aux deux instants.** C'est la première ligne du tableau de D-165 point 4 : sans phrase au tirage, sans phrase à la fermeture des manches. Il n'y a pas d'état nouveau.

**Pourquoi.**
- **Aucune des deux raisons de traiter une carte « comme une phrase » ne joue ici.**
  - D-154 point 1 refuse le jumeau après un retrait pour deux motifs : « Signaler » ne doit pas faire gagner de points, et un point ne doit pas dépendre de l'heure d'un signalement. Ici, personne n'a signalé, et personne ne pouvait lire la phrase.
  - L'échange est refusé pour ne jamais écrire « C'était Paul. » sous une phrase qu'un proche se rappelle avoir lue (D-165 point 4). Ici, personne ne l'a lue.
- **C'est le motif de la voie C pour une phrase effacée avant le tirage** : on ne retient rien de ce que personne n'a lu (D-158 point 5, D-165 point 4).
- **Cela garde l'invariant de D-158 point 5** : écrire ne fait jamais mieux que ne rien écrire. Si la réponse comptait comme retirée, elle n'aurait pas de jumeau. Son auteur deviendrait plus difficile à trouver sans que personne ait rien fait, ce qui joue sur Le Mystère et sur « ses surprises ».
- **Le prix de « retirée » tombe sur les proches.** On retrouve le pire moment relevé dans mon avis du 26 décembre (partie 3) : deux cartes pareilles, une ligne de Deviner qui promet que l'un ou l'autre proche est juste, et zéro point sans explication. D-154 point 1 accepte ce prix pour un retrait, parce que donner le point ferait de « Signaler » un moyen de gagner. Ici, rien ne le justifie.

**Exemple joué (prénoms, texte et phrase inventés).**
- Le cercle de Marie a quatre membres : Marie, Paul, Hugo, et Noé, un relecteur arrivé à midi. Toutes les réponses sont servies (règle 8).
- À 11h, dans son cercle de démonstration, Noé a répondu « Défavorable » et écrit : « Je pense d'abord à la facture de la commune. » Aucune autre vraie personne ne l'a lue.
- Paul a répondu « Défavorable · aucune des quatre raisons ».
- Marie voit deux cartes « Défavorable · aucune des quatre raisons ». Elle pose Paul sur la carte de Noé, et Noé sur celle de Paul.

| Lecture | Ce que Marie lit à la révélation | Points |
|---|---|---|
| Sans phrase (recommandée) | « C'était Noé. Paul avait répondu la même chose. », et l'inverse | 2, comme pour deux réponses « aucune » ordinaires |
| Phrase retirée | « aucune des quatre raisons », « C'était Noé. », sans autre explication | 0 |

**Ce que voit le proche dans chaque cas.**
- **Sans phrase.**
  - Sur la carte à deviner, il lit « aucune des quatre raisons ».
  - À la révélation, il lit la même chose, plus la ligne du jumeau s'il a posé Paul.
  - Rien ne dit, ni ne laisse supposer, qu'une phrase a existé.
  - Dès cinq membres, R4 évite de servir cette carte en même temps qu'une autre « aucune » de même position.
- **Phrase retirée.**
  - La carte à deviner est la même.
  - À la révélation : pas de jumeau, pas d'échange, un zéro sans explication.
  - Dès cinq membres, R4 peut servir les deux cartes ensemble. La paire laisse supposer une phrase cachée chez le nouveau venu. Pour qui connaît R4, elle se lit « il a été signalé », dès son premier jour. C'est faux.

**Les horizons.**
- **90 secondes** : sans phrase, la ligne de Deviner reste vraie pour cette carte. Comme retirée, elle devient fausse sans raison.
- **Une semaine** : sans phrase, rien. Comme retirée, un point perdu sans explication, et un relecteur qui peut gagner Le Mystère grâce à une phrase que personne n'a vue.
- **Trois mois** : rien ne s'accumule, dans les deux cas (au plus une phrase, sur deux jours, d'après la revue en D2). Le portrait n'est touché dans aucun cas : il ne lit ni la marque ni la phrase (D-154 point 1).

L'enjeu est petit. Mais le fichier va se figer, et la bonne lecture ne coûte qu'une condition au moment de l'écriture (partie 2).

## 2. Ce que le proche doit pouvoir lire

**Ma recommandation : rien de plus. On ne pose pas la marque quand la phrase est écrite sans trace.** Oui, c'est possible, et c'est la meilleure voie.

**Pourquoi.**
- **La marque ne dit plus qu'une chose** : une phrase lisible par une autre vraie personne existe, ou a existé. Sans marque, le moteur lit une réponse sans phrase. Il n'a rien à savoir des cercles de démonstration. Aucune colonne ni aucun bit nouveau.
- **On le sait dès l'écriture, et cela ne change jamais.**
  - Une seule variable décide de la ligne de trace et de `sans_trace` (SQL 371-375).
  - La phrase ne se modifie jamais (SQL 304-306, d'après la revue).
  - Il n'y a donc jamais de marque à poser plus tard.
- **Le proche n'apprend rien**, pas même qu'une phrase a existé. Toute autre forme lui dit au moins : « ce nouveau venu a écrit quelque chose que tu ne liras pas ». Pour qui sait lire la base, cela veut dire « c'est un relecteur ».
- **La règle suit la trace, pas le cercle.** Elle ne dépend pas de la garde de `jeu/CONTRAT.md` 2.16. Elle couvre aussi le cas « aucun cercle » sans ligne de plus (partie 3).
- **Ce qu'on perd.** La seconde cause notée par la revue (partie 3) disparaît. La déduction de B1 (revue 2 : marque, pas de phrase, bit à faux, donc un lecteur a signalé) redevient exacte au lieu d'être un peu brouillée. Ce brouillage ne protégeait que les cercles où un relecteur est entré. B1 se règle de toute façon dans les routes : ni la marque ni le bit ne partent vers un joueur qui devine.

**Trois conditions, à vérifier par Back-end avant le gel.**
1. **Les écrans de l'auteur lisent sa phrase, pas la marque** : sa fiche, sa révélation, « Effacer ma phrase », « Emporter mes données ». Le relecteur doit voir sa phrase dans son cercle de démonstration, car c'est ce qu'Apple vient vérifier (D-154 point 7). Si ce n'est pas le cas, on passe au second choix.
2. **Seul le moteur lit la marque dans ce cas** : ni le compte des retraits, ni une mesure. Une phrase sans trace ne peut d'ailleurs pas être retirée : « Signaler » la dit « introuvable » (revue, partie 2).
3. **Juridique confirme la voie « la phrase n'est jamais montrée »** (D-167 point 3). Avec l'autre voie (la ligne s'écrit au passage dans un vrai cercle, et la phrase y est montrée), il faudrait poser la marque à ce moment-là, et ma réponse change.

**La réponse en retard.** Sa phrase est elle aussi sans trace (hypothèse). La règle lui retirerait donc aussi la marque. Le principe est le même : sa phrase n'est jamais lue (D-154 point 6) et sa réponse n'est jamais servie (règle 6). Si un proche en retard peut être le jumeau d'un autre sur une carte, la lecture « sans phrase » est la juste, puisque personne n'a lu sa phrase. Back-end confirme que rien d'autre ne lit cette marque. Sinon, la règle se limite aux phrases écrites sans aucun vrai cercle.

**Les autres options, dans l'ordre.**
- **Second choix, si la condition 1 ne tient pas.** On garde la marque et on y ajoute une seule information : « jamais montrée à une autre vraie personne ». Elle est posée à l'écriture, avec la trace, et ne change jamais. Le moteur la lit comme la première ligne du tableau. Le prix : le proche apprend qu'il y a eu une phrase, et l'obligation de B1 s'étend à cette information.
- **Troisième choix, si rien ne peut changer avant le gel.** On compte la réponse comme une phrase retirée, et on l'écrit dans l'en-tête. C'est acceptable parce que le cas est rare. Le prix est celui décrit en partie 1.
- **Écarté : mettre `effacee_avant_revelation` à vrai.** La fiche de l'auteur dirait « phrase effacée », un geste qu'il n'a pas fait. Cela confondrait aussi deux états que l'affichage distingue (D-158 point 5 ; mon avis du 26 décembre, partie 2).

## 3. Le cas « aucun cercle »

**Même réponse, sans règle de plus.** La phrase est écrite sans trace, donc sans marque. Elle compte comme absente dans tout cercle rejoint ensuite.

- **L'invariant compte encore plus ici.** L'auteur peut être un vrai joueur : soit le refus de la route a été contourné, soit il a quitté son dernier cercle entre le contrôle et l'écriture. Compter sa réponse comme retirée le rendrait plus difficile à trouver, sans jumeau. Comptée sans phrase, elle ne le place ni mieux ni moins bien que s'il n'avait rien écrit.
- **Ce qui reste concerne l'auteur, pas le jeu** : il croit sa phrase lue (revue, partie 2). L'intention de Game design est de ne pas le lui laisser croire ; les mots et la forme reviennent à UX (D3).
  - Comme pour la réponse en retard, la phrase reste à lui, et l'écran le dit (D-154 point 6).
  - Sa fiche ne dit ni « effacée » ni « retirée » : il n'a rien effacé, et personne n'a signalé.
- **Tests du moteur, à ajouter à D4 et au deuxième test de D-167 point 3**, pour les deux cas. Dans le vrai cercle, la réponse :
  - a un jumeau ;
  - est traitée par R4 comme identique à une « aucune » de même position ;
  - peut être échangée ;
  - fait compter le jumeau dans le hasard.

## 4. Décisions touchées

- **D-154 point 1** (délégation) : précisé dans sa lecture, pas dans sa lettre.
  - Pour le jeu, « une réponse avec une raison écrite » est une réponse dont une autre vraie personne peut lire la phrase.
  - La phrase prévue pour la règle 11 de `produit.md` ne change pas : aucun joueur ne rencontre ce cas.
  - Si Cohérence juge la lettre touchée, une ligne dans `docs/etape-6/regles.md`, règle 11, suffit. Rien ne change à l'écran.
- **D-158 point 5 et D-165 point 4** (délégation) : précisés.
  - La première ligne du tableau des trois états gagne une cause : « phrase écrite sans trace ».
  - « Un seul état de jeu nouveau » reste vrai.
  - L'invariant s'étend : écrire une phrase que personne ne lira ne fait jamais mieux que ne rien écrire.
- **D-167 point 3** (délégation) : précisé.
  - Le deuxième test gagne : « et sa réponse y compte comme une réponse sans phrase ».
  - Cet avis suppose la voie « jamais montrée ». Si Juridique ne la confirme pas, il se relit.
- **D-154 point 6** (réponse en retard) : précisé si la règle « pas de marque sans trace » le couvre. Back-end le confirme.
- **Tiennent** :
  - D-024 et R4, choix du porteur, qui retrouvent cette carte ;
  - D-041 (la formule) ;
  - D-154 points 2 à 4 ;
  - D-161 ;
  - D-167 points 1 et 2.
  - Le calcul du portrait n'est pas touché : D-126 point 5 e ne s'applique pas.
- **Au porteur : aucune question.**
  - Aucun joueur ne voit ce cas, il est rare, et il réduit une exception.
  - C'est la même lecture que pour D-158 point 5 et D-165 point 4. Un autre lecteur peut juger autrement.
  - Si l'on veut une ligne, elle complète celle de D-167 point 4 : « …ne laisse pas de trace, et compte comme s'il n'avait rien écrit. »

## Limites

- Je n'ai lu ni le moteur, ni le SQL, ni les routes. Ce qui lit la marque, je le tiens des revues (revue 2, B1 ; revue 3, D2 et partie 2) et des décisions.
- Dans le temps donné, je n'ai pas relu en entier `docs/decisions.md`, `docs/projet.md` ni `docs/vision.md`. J'ai lu :
  - D-024, D-154 à D-168 ;
  - mon avis `docs/etape-6/rapports/raison-ecrite-trois-points-game-design.md`, parties 2 et 3 ;
  - `jeu/CONTRAT.md`, partie 2.16 ;
  - `docs/etape-6/rapports/raison-ecrite-lot3-revue-3.md`, et le point B1 de la revue 2.
- **Hypothèses**, à confirmer par Back-end :
  - les écrans de l'auteur peuvent lire sa phrase sans la marque ;
  - la phrase en retard est sans trace et porte aujourd'hui une marque ;
  - un membre arrivé après le tirage n'entre pas dans la manche ouverte : le cas ne se pose donc qu'avant 18h, le jour du texte ;
  - les membres inventés répondent mais ne devinent pas (2.16) : la question ne se pose donc pas dans le cercle de démonstration.
- **Rien à tester avec de vraies personnes** : le cas ne concerne que des relecteurs, et seuls les tests du moteur peuvent le prouver. Le zéro sans explication après un vrai retrait reste, lui, un point à observer à l'essai.
