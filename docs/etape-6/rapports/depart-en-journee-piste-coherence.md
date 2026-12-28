<!-- Confirmation de Cohérence sur la piste à chaque calcul, recopié mot pour mot par l'orchestrateur (28 décembre 2026). -->

# La piste à chaque calcul : la confirmation de Cohérence

**Confirmé sauf : (1) la borne doit s'écrire comme une règle (« pendant le délai et au premier calcul qui le suit »), pas par le signe que le serveur utilise, et D-187 point 2 n'est « tenu » qu'une fois testé le cas où ce signe réapparaît plus tard ; (2) la construction inscrite à D-187 point 9 change et doit être réécrite au journal ; (3) deux statuts sont à corriger dans la note de Game design.** C'est bien une correction sans règle nouvelle. Ma réserve sur V1 et V2 n'est pas rouverte.

Textes relus :
- `docs/etape-6/rapports/depart-en-journee-refus-piste-egalite.md`
- `docs/etape-6/rapports/depart-en-journee-piste-pendant-le-delai.md`

## Correction, ou règle nouvelle ?

**Correction.** Trois raisons.

- **Elle ne choisit rien que la règle 3 ne laisse au moteur.** L'ordre de placement des proches partagés est une précision du moteur (texte unique, article 1). L'extension fait redonner au moteur son propre calcul, qu'il soit fait une fois ou trois. Elle ne dit ni quelle manche sauver, ni où placer un proche.
- **Elle suit le chemin écrit d'avance.** Article 13 : le test d'égalité ne fait pas zéro, donc « Back-end corrige sans règle nouvelle et rejoue le même critère ». Le critère ne bouge pas.
- **Les quatre façons de faire cesser le refus sont bien refusées.** Deux demanderaient de choisir quelle manche vider : la règle 3 n'en dit rien, donc le porteur. Game design et Back-end ne les proposent pas.

Une conséquence à dire : C calcule désormais comme la référence. Sans réponse en vol, l'égalité devient presque acquise d'avance. L'article 10 le dit déjà : c'est un contrôle de construction. La version faussée « piste après le délai seulement », que Game design demande, est le bon garde-fou.

## Les lettres de D-187 point 9 tiennent-elles ?

- **« Pendant le délai, une lecture ou un geste n'écrit aucune place » : tient.** L'extension change le calcul, pas ce qui est écrit. Une réponse enregistrée entre deux lectures change toujours le résultat : la lecture n'a donc rien fixé.
- **« Une manche qui s'ouvre fixe ce qu'elle montre » : tient.** Les autres manches suivent le calcul de la journée, sans être fixées. En cas de désaccord, la manche ouverte l'emporte.
- **« Le reste en un seul calcul après le délai » : ne tient plus à la lettre.** C'est la phrase « Construit le 28 décembre » de D-187 point 9. La piste jouait « après le délai seulement » ; elle joue maintenant à chaque calcul du délai. Game design le signale (« je la renverse, et je le dis »). **Réserve 2 :** la phrase est à réécrire à l'inscription, avec « que C ne fait jamais refuser », déjà à retirer.
- **La lettre pour la règle 3** (le texte destiné à `regles.md`) n'a pas à changer pour cela : elle dit ce qui est fixé et quand, pas comment le moteur calcule.

## D-187 point 2 tient-il ?

**Oui pendant le délai. À prouver au-delà.**

- **Pendant le délai :** « rien n'apparaît dans une manche que j'ai ouverte » tient, puisque la manche ouverte l'emporte. Aucun proche placé ne change de cercle.
- **Réserve 1, au-delà du délai.** Deux bornes différentes sont écrites.
  - Game design : « tant que la journée n'est pas entièrement fixée ».
  - Back-end : un signe, « toutes les places déjà écrites sont dans des manches ouvertes, et aucune n'est "nulle part" ». Il prévient que ce signe « peut réapparaître » plus tard, si un proche arrive.
  - D-187 point 2 dit que la journée se fixe une fois, et qu'ensuite un départ « ne fait qu'enlever ». Un calcul de toute la journée refait à 20h, le jour d'une entrée ou d'une arrivée, sort de l'exception du point 9, qui ne vaut que « dans les 21 premières secondes ».
  - Mon raisonnement : comme toutes les places écrites sont alors dans des manches ouvertes, et qu'elles l'emportent, seul un proche sans place peut être touché. Cela ressemble à ce que D-187 fait déjà pour lui. Ce n'est pas vérifié.
  - **Correction demandée :** écrire la borne comme une règle, « pendant le délai, et au premier calcul qui le suit ». Hors de là, le test doit montrer que le signe ne change rien à ce que D-187 point 2 donne aujourd'hui, départ, entrée et arrivée compris. Si le test montre un écart, c'est une modification du point 2, à dire comme telle. Game design demande déjà ce test ; je demande qu'il conditionne le mot « tenu ».
- **Le jour d'une entrée** reste sous réserve de la réponse du porteur (D-187 point 8). L'extension ne doit pas y servir ni proposer, dans le nouveau cercle, un proche qui a déjà sa place.

## Ma réserve sur V1 et V2 est-elle rouverte ?

**Non.**

- V1 et V2 cachaient un visage selon que la réponse était enregistrée ou non. L'extension ne distingue pas : un proche sans réponse et un proche en vol sont traités de la même façon tant que rien n'est enregistré. Aucun visage n'est retiré d'une manche qui s'ouvre.
- Une manche ouverte pendant le délai montre toujours le visage d'un proche partagé qui attend, quand le tirage l'y place. C'était le point de ma réserve.
- Ce n'est pas une preuve, et Game design le dit. Les trois contrôles tranchent : V1 et V2 prises, mon cas fixe au même écran par les vraies routes, le second compte de l'article 9 à zéro.
- **Un point à surveiller au rejeu :** quand le calcul de la journée ne s'accorde pas avec une manche ouverte, on retombe sur l'ancien calcul. C'est là qu'un proche partagé peut encore n'être proposé nulle part. La première des quatre mesures de Game design vise ce cas. Si le second compte n'y est pas à zéro, D-065 point 1 est touché et l'article 13 envoie la question au porteur.

## Deux statuts à corriger (réserve 3)

- **« D-187 sans délai […] comme l'option simple ».** Source, D-187 point 9, liste des écartées : « ne rien faire (une perte silencieuse, qui grossit avec le jeu) ». D-187 sans délai est cette option. Si elle revient dans une question au porteur, elle est présentée comme écartée, avec sa raison et son 13,9 %.
- **« L'écran vide demande deux refus de suite pour le même cercle ».** Vrai seulement avec l'interface corrigée. Source, D-188 point 1, pour le jeu en ligne et la version 25 : un refus suffit, si la manche revient le même jour. Correction : ajouter « avec l'interface corrigée ».

## Contradictions avec D-065 point 1

Aucune. Il reste bloquant et non délégable. Aucune règle sur le choix d'une manche à vider n'est proposée.

## Limites

- Je n'ai pas lu le code. « Sans règle nouvelle » est mon jugement sur deux descriptions, comme celui de Game design.
- Je n'ai pas vérifié comment le signe du serveur se comporte hors du délai. Mon raisonnement sur ce cas est fait sur le papier.
- Le zéro vient d'une copie jetable, sans réponse en vol. Avec réponse en vol, rien n'est mesuré.
- Seules 21 familles sur 150 ont trois cercles, dont 11 avec une chaîne. Le défaut vient de ces chaînes : l'échantillon est petit.
- Le chemin « Continuer » n'a toujours pas été joué par les vraies routes. Ma demande d'un complément au porteur, s'il est confirmé, reste ouverte.
- Rien n'a été vu dans un navigateur.
- À observer avec de vraies personnes : combien de joueurs ont trois cercles, et combien touchent « Continuer » juste après 18h.
- Je n'ai rien modifié, ni rien ouvert sous `jeu/textes/`, `docs/essai/` ou les rapports `tension-t-*`.
