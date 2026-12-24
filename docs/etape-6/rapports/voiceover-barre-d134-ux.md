<!-- Avis d'UX, recopié mot pour mot par l'orchestrateur (24 décembre 2026). -->

# La lecture VoiceOver de la barre après D-134 : l'avis d'UX

**En bref.** Je me range à la lettre de Game design. Dans tous les cas, VoiceOver dit « Au milieu du cercle : {niveau}. », sans rien de plus. Ma lettre avec « entre » est retirée. Les phrases qui suivent ne changent pas.

## 1. Pourquoi je change d'avis

- **D-134 demande une lecture « sans « entre » »** (point 7). Ma lettre le gardait.
- **Pour deux réponses voisines, ma lettre dirait ce que le porteur a refusé.** Avec Neutre et Favorable, on entendrait « Neutre, entre Neutre et Favorable ». Le joueur aveugle entendrait l'option écartée, alors que le joueur voyant ne la lit nulle part. Il recevrait plus que ce que montre l'écran.
- **Mon objection ne tient plus.** Je craignais d'entendre deux fois « Neutre » : une fois au milieu, une fois dans « Aucune réponse ». Ce n'est pas une contradiction. C'est ce que voit l'œil : un mot sous le trait, et aucun morceau Neutre. C'est justement cette seconde fois qui empêche de croire qu'un proche a répondu Neutre.

**Option écartée aussi** : prévenir dès le début quand le mot n'a pas de morceau (« Au milieu du cercle : Neutre. Personne n'a répondu Neutre. »). Elle dit plus tôt ce que la dernière phrase dit déjà, avec des mots que l'écran n'écrit pas. Le joueur aurait en plus une seconde forme à apprendre. Elle servirait environ un soir avec avis sur dix, d'après un recalcul de ma part sur le modèle de Game design (partie 2).

## 2. La forme finale

La barre se lit en trois phrases, dans cet ordre. Seule la première change.

1. **Le milieu** : « Au milieu du cercle : {niveau}. » Le niveau est le mot écrit sous le trait. C'est toujours l'un des cinq.
2. **Les parts** (D-130 point 5, sans changement) :
   - une seule réponse donnée : « Toutes les réponses : {A}. » ;
   - plusieurs réponses, toutes à parts égales : « À parts égales : {A, B et C}. », dans l'ordre de la barre ;
   - sinon : « Le plus souvent : {A} ; puis {B et C}, à égalité. »
3. **Les réponses absentes** (sans changement) : « Aucune réponse : {X, Y}. », dans l'ordre de la barre, quand il en manque. Cette phrase n'est jamais dite après « Toutes les réponses ».

**La garantie.** Le joueur entend toujours le mot du milieu une seconde fois :
- dans la phrase 2 si le mot a un morceau sur la barre ;
- dans la phrase 3 s'il n'en a pas.

Abréviations du tableau : TD Très défavorable, D Défavorable, N Neutre, F Favorable, TF Très favorable.

| Cas | Ce que voit l'œil | Le mot | Seconde fois |
|---|---|---|---|
| n impair | le trait dans un morceau | celui de ce morceau | phrase 2 |
| n pair, les deux du milieu égales | le trait dans leur morceau | le leur | phrase 2 |
| n pair, un niveau juste au milieu : TD-N, D-F, N-TF, TD-TF | le trait sur la jointure, aucun morceau du mot | D, N, F, N | phrase 3 |
| Deux voisines : TD-D, D-N, N-F, F-TF | le trait sur la jointure, le mot est l'un des deux morceaux | D, N, N, F | phrase 3 jamais pour le mot ; phrase 2 |
| Écart de trois : TD-F, D-TF | le trait sur la jointure, aucun morceau Neutre | N | phrase 3 |

Le mot n'a pas de morceau dans deux cas seulement : un niveau juste au milieu, et l'écart de trois. Dans ces deux cas, personne n'a pu donner cette réponse : une fois les réponses rangées, personne n'est entre les deux du milieu. La phrase 3 est alors toujours dite, puisqu'au moins ce niveau manque.

## 3. Cinq exemples, mot pour mot

Les répartitions sont données dans l'ordre TD, D, N, F, TF.

1. **n impair**, [1, 1, 0, 3, 0]. L'œil voit le trait dans le morceau Favorable.
   « Au milieu du cercle : Favorable. Le plus souvent : Favorable ; puis Très défavorable et Défavorable, à égalité. Aucune réponse : Neutre, Très favorable. »
2. **n pair, les deux du milieu égales**, [0, 1, 0, 2, 1] : le cercle de la vidéo. L'œil voit le trait dans Favorable. La phrase est celle d'avant D-134, sans changement.
   « Au milieu du cercle : Favorable. Le plus souvent : Favorable ; puis Défavorable et Très favorable, à égalité. Aucune réponse : Très défavorable, Neutre. »
3. **Un niveau juste au milieu**, [1, 1, 0, 1, 1]. L'œil voit quatre morceaux égaux, le trait entre Défavorable et Favorable, et « Neutre » dessous. Neutre n'apparaît ni sur la barre ni dans la légende.
   « Au milieu du cercle : Neutre. À parts égales : Très défavorable, Défavorable, Favorable et Très favorable. Aucune réponse : Neutre. »
4. **Deux voisines**, [0, 0, 2, 2, 0]. L'œil voit Neutre sur une moitié, Favorable sur l'autre, le trait à leur jointure, et « Neutre » dessous.
   « Au milieu du cercle : Neutre. À parts égales : Neutre et Favorable. Aucune réponse : Très défavorable, Défavorable, Très favorable. »
5. **L'écart de trois**, [2, 0, 0, 1, 1]. L'œil voit Très défavorable sur la moitié, puis Favorable et Très favorable. Le trait est entre Très défavorable et Favorable, et « Neutre » est écrit dessous, sans morceau Neutre.
   « Au milieu du cercle : Neutre. Le plus souvent : Très défavorable ; puis Favorable et Très favorable, à égalité. Aucune réponse : Défavorable, Neutre. »

## 4. Ce que le constructeur change

- **Phrase 1** : la branche « entre » disparaît. Le mot lu est celui écrit sous le trait. Il n'est jamais recalculé à part.
- **Phrases 2 et 3** : rien.
- **Tests** :
  - les cinq exemples, mot pour mot ;
  - pour les dix paires, la seconde fois est bien là, et elle tombe dans la phrase 3 seulement quand le mot n'a pas de morceau ;
  - aucune lecture ne contient « entre ».
- **Exemples périmés** : ceux des rapports d'UX qui contiennent « entre » (`docs/etape-6/rapports/avis-cercle-cinq-nuances-maquettes-ux.md`, l. 37 ; `docs/etape-6/rapports/avis-cercle-cinq-nuances-legende-ux.md`, l. 60 et l. 85). Pour le premier, Game design donne déjà la nouvelle phrase.

## Décisions touchées

- **Aucune nouvelle décision n'est modifiée.** J'applique D-134, points 4 et 7, à la lecture fixée par D-130 point 5. Ses trois formules tiennent. Seule la phrase du milieu perd « entre ».
- **Retirée** : ma lettre (`docs/etape-6/rapports/milieu-neutre-ux.md`, partie 2 et partie 4 point 1). **Retenue telle quelle** : celle de Game design (`docs/etape-6/rapports/milieu-neutre-game-design.md`, paragraphe « VoiceOver »).

## Limites

- **Personne n'a encore entendu ces phrases**, ni sur un vrai iPhone, ni un joueur aveugle. Deux points à vérifier à l'écoute :
  - les pauses après « : » et après chaque point ;
  - les listes se joignent de deux façons : « et » dans « À parts égales », des virgules seules dans « Aucune réponse ». C'est la lettre en vigueur, je ne la change pas.
- **Le test à faire.** Les essais de D-130 point 6 ne prévoient aucune personne qui utilise VoiceOver. Il en faudrait au moins une ou deux. On leur fait entendre une fois la lecture de [1, 1, 0, 1, 1], puis on demande : « Quelqu'un de ton cercle a-t-il répondu Neutre ? ». Échec dès un seul oui.
- **Un risque à observer** : l'écoute qui s'arrête après la première phrase. La garantie n'arrive qu'en fin de lecture. Le voyant court le même risque s'il lit le mot sans regarder la barre.
- **Les longueurs ne s'entendent pas.** « Le plus souvent » donne l'ordre des parts, pas leur taille. C'était déjà le cas avant D-134. Exemple : avec [0, 1, 1, 2, 0], on entend « Neutre », puis « Le plus souvent : Favorable ». L'œil, lui, voit que Favorable fait la moitié. L'écart est faible et ne mène pas à un contresens.
- **Ce que j'ai lu** : D-128, D-130 à D-134, mes deux sources et les deux rapports d'UX qui portent la lecture en vigueur. Je n'ai lu ni la règle 10 ni le code, qui est hors champ. Mes exemples n'emploient que des formes déjà écrites dans ces rapports.
- **« Un soir sur dix »** est une estimation recalculée sur le modèle de Game design, pas une mesure.
