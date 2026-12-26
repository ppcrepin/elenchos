# Textes : quatre indices du côté, sur le plan refait sous D-170 (note de Contenu pour Game design, 26 décembre 2026)

Note abstraite : aucun sujet, aucun jour, aucune issue, aucune suite de côtés. Les taux sont des parts de réussite d'un
joueur qui appliquerait l'indice chaque soir, sur les textes où l'indice s'applique.

## Les quatre indices
1. **Le côté minoritaire des trois précédents du même type** : parmi les trois derniers textes du même type (dans les
   27 jours d'avant), le joueur parie sur le côté le moins représenté. C'est l'indice que Game design avait décrit pour
   la lecture abandonnée.
2. **Le contraire du précédent du même type** : le joueur parie sur le côté opposé à celui du dernier texte du même
   type.
3. **Le côté imposé par une règle** : la part des soirs où l'autre côté aurait été refusé par l'une des règles que le
   planificateur applique (D-028, tensions, commissions, formes). Ces soirs-là, un joueur qui connaîtrait les règles et
   tiendrait les comptes devinerait à coup sûr ; les autres soirs, cet indice ne dit rien.
4. **Le côté imposé par la règle des formes seule** : la même part, pour la seule règle des formes.

## Les taux

| Indice | Jours en ligne (anciennes règles) | Plan tiré (jours pas encore en ligne) | 20 autres tirages, sous D-170 : médiane (étendue) | Hasard |
|---|---|---|---|---|
| 1. Minoritaire des trois | 53 % | 59 % | 56 % (33 % à 70 %) | 50 % |
| 2. Contraire du précédent | **70 %** | **75 %** | 61 % (39 % à 72 %) | 50 % |
| 3. Imposé par une règle | 0 % des soirs | 17 % des soirs | 14 % (7 % à 24 %) | sans objet |
| 4. Imposé par les formes | 0 % des soirs | 17 % des soirs | 14 % (7 % à 24 %) | sans objet |

- **Seuil pris pour comparaison : deux tiers (67 %).** La règle des formes tolère qu'une forme penche jusqu'aux deux
  tiers ; un indice qui devine mieux que cela en dit plus que la règle n'accepte d'une forme.
- **Taux attendu par le hasard : 50 %** pour les indices 1 et 2 (calcul avec la part réelle de chaque côté parmi les
  textes du même type, sur les jours en ligne comme sur le plan : 50 % arrondi dans les deux cas). Pour les indices 3 et
  4, il n'y a pas de taux de hasard : sans règle, aucun soir n'est imposé.
- **Taille** : de 17 à 29 textes selon l'indice et la période ; un écart de 10 points autour de 50 % reste dans le bruit
  d'un tel nombre, un écart de 20 à 25 points n'y est plus.

## Les réponses aux deux questions
- **Les quatre jours écrits pas encore en ligne pèsent-ils dans l'indice du plan ? Non, au contraire.** Sans eux,
  l'indice 2 du plan monte de quelques points, et l'indice 1 aussi. Ce qui le porte, ce sont les cases prévues.
- **Un tirage proche du hasard garde-t-il toutes les autres règles ? Oui.** Le tirage le plus proche du hasard parmi les
  20 (indice 2 un peu sous 50 %, indice 1 un peu au-dessus) est un ordre du planificateur : D-028, tensions, commissions
  et formes à l'entrée tiennent par construction. Le contrôle complet (`construire.py`, premier jour au 21 et au 22) n'y
  trouve aucun bloquant, avec autant de lignes à confirmer que le plan tiré. Les quatre jours écrits pas encore en ligne,
  rejugés à leur entrée, passent, et la mesure de D-164 point 4 n'y trouve aucun écart de deux. Ce tirage est dans le
  carnet de travail de Contenu (`contenu-d162/table-proche.json`).

## Ce que Contenu en retient (sans trancher)
- L'indice 2 dépasse le seuil sur le plan tiré, et il le dépassait déjà sur les jours en ligne : ce n'est pas un effet
  de D-170. Il vient de ce que les règles d'équilibre, appliquées jour après jour, poussent à alterner.
- La graine du planificateur donne un plan au-dessus de tous les 20 autres tirages pour cet indice ; la médiane des
  tirages reste au-dessus de la moitié.
- Choisir un tirage pour son effet sur un indice s'écarte de l'ordre « tiré au hasard » de D-028 ; une règle qui
  limiterait l'alternance changerait le planificateur. Les deux sont des choix de Game design.

## Limites
- Quatre indices seulement, tous simples ; un joueur peut en inventer d'autres (par tension, par commission, sur deux
  types à la fois).
- Les cases prévues ne portent pas encore de premier mot de titre (sauf les suppressions) : les indices par premier mot ne
  sont pas mesurables sur le plan.
- Les 20 tirages sont ceux du planificateur avec d'autres graines (200 essais chacun) ; ce n'est pas un tirage uniforme
  parmi tous les ordres possibles.
- Les indices 3 et 4 supposent un joueur qui tient les comptes de quatre semaines par type : c'est une borne haute de ce
  que la règle laisse deviner, pas ce qu'un joueur fait.
