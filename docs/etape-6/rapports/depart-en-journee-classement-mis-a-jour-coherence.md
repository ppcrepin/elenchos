<!-- Cohérence, le classement mis à jour après la relance, recopié mot pour mot par l'orchestrateur (28 décembre 2026). -->

# Le classement mis à jour après la relance : Cohérence

Les remplacements ne contredisent aucune décision, mais cinq phrases disent plus que les relevés et sont à corriger avant la passe du Vérificateur. Réponses aux quatre questions :

1. **Contradiction avec une décision** : aucune. Les points 5 et 2 de D-187, la cinquième voie, l'article 13 et les règles de forme sont tenus dans les textes ajoutés.
2. **Fidélité à Back-end** : tous les nombres sont exacts. Trois formulations vont plus loin que les sources (constats 1, 2 et 4), une omet une réserve (constat 5).
3. **L'italique de D-187** : oui, il doit changer de mots. Le remplacement exact est au constat 3.
4. **La recommandation** : elle reste dite comme un jugement qui va au porteur. Une retouche d'attribution est au constat 6.

Fichiers :
- le classement corrigé : `docs/etape-6/rapports/depart-en-journee-passage-entier-classe-game-design-corrige.md`
- le journal : `docs/decisions.md`
- les chiffres : `docs/etape-6/rapports/depart-en-journee-passage-entier-chiffres.md`
- Back-end : `docs/etape-6/rapports/depart-en-journee-croisement-et-g3-prolongee-backend.md`
- Game design : `docs/etape-6/rapports/depart-en-journee-classement-mis-a-jour-game-design.md`

## Constats

**1. « Aucune à coup sûr » a perdu « sur tous les horaires » (à corriger, le plus important).**

La phrase de Back-end porte sur « la réponse tardive, sur tous les horaires (R19 et R21) ». Trois reprises ont perdu cette borne. Or dans le cas d'une manche ouverte à 18h00:01, C perd la carte d'une tardive à coup sûr dans 9 812 paires sur 14 519, et le code d'avant dans aucune (chiffres, l. 189 et 225, ligne « R16 · R21 »). C'est ma lecture du tableau, à confirmer par le Vérificateur.

- Classement corrigé, l. 122.
  - Ancien : `La réponse tardive : 24 264 contre 30 266, sur les mêmes 30 375 paires. Aucune n'est perdue à coup sûr, ni pour l'un ni pour l'autre.`
  - Nouveau : `La réponse tardive, sur tous les horaires (R19 et R21) : 24 264 contre 30 266, sur les mêmes 30 375 paires. Sur cette ligne, aucune n'est perdue à coup sûr, ni pour l'un ni pour l'autre. Dans le seul cas d'une manche ouverte à 18h00:01, C la perd à coup sûr dans 9 812 paires sur 14 519, et le code d'avant dans aucune (les autres lignes de R21, aux renvois).`
- Classement corrigé, l. 128 (« À 90 secondes »).
  - Ancien : `Et la carte d'une réponse tardive peut être perdue dans plus de paires que pour le code d'avant : 30 266 contre 24 264, sur les mêmes 30 375 paires, aucune à coup sûr.`
  - Nouveau : `Et, sur tous les horaires, la carte d'une réponse tardive peut être perdue dans plus de paires que pour le code d'avant : 30 266 contre 24 264, sur les mêmes 30 375 paires, aucune à coup sûr sur cette ligne.`
- Journal, l. 4583 : voir le constat 6, qui porte la même borne.
- Rapport de Game design, « Pourquoi la ligne R19 et R21 monte au corps », non appliqué mais à ne pas reprendre par UX : `c'est le seul cas où D-187 sans délai perd à coup sûr une réponse tardive (14 149 paires)`. Les chiffres disent le contraire : 11 852, 15 856 et 480 paires à coup sûr dans les trois autres cas (l. 207, 210, 213).
- Source : Back-end, partie 2, « La phrase exacte » ; règle de forme x/y et z/y du classement.

**2. Les deux comptes de la ligne 12 passent d'« hypothèse » à « déduction » sans relevé (statut inexact).**

Avant la relance, le texte disait : « C'est une hypothèse, pas un relevé, tant que Back-end n'a pas croisé cette classe avec la sorte de monde. » Back-end n'a croisé que le chiffre 1. Pour 11 973 et 2 246, rien n'a changé : la règle d'avant leur laisse « hypothèse ». De plus, ces comptes portent sur toute la classe, et 202 des 289 paires « par le moment » sont dans un monde avec une réponse en vol.

- Classement corrigé, tableau, ligne 12, « Chiffres dus ».
  - Ancien : `Les deux comptes ne sont pas croisés avec la sorte de monde : leur lien avec la tardive n'est qu'une déduction`
  - Nouveau : `Les deux comptes ne sont pas croisés avec la sorte de monde : leur lien avec la tardive reste une hypothèse, pas un relevé`
- Même ligne, colonne « Forme ».
  - Ancien : `« Relevé », « déduction » et « non mesuré » écrits comme tels`
  - Nouveau : `« Relevé », « déduction », « hypothèse » et « non mesuré » écrits comme tels`
- Classement corrigé, limites de Back-end, puce du croisement.
  - Ancien : `Les deux comptes (11 973 et 2 246) ne sont pas croisés.`
  - Nouveau : `Les deux comptes (11 973 et 2 246) ne sont pas croisés : leur lien avec la tardive reste une hypothèse.`
- Classement corrigé, l. 229.
  - Ancien : `**Les deux faits laissés en hypothèse sont tranchés par Back-end**`
  - Nouveau : `**Des deux faits laissés en hypothèse, l'un est relevé et l'autre l'est en partie**`
- Source : Back-end, partie 1 : « Le croisement porte sur R1 seulement. »

**3. L'italique de D-187 sur les proches d'un seul cercle doit changer de mots (réponse à la question 3).**

Raison : le classement dit maintenant « C la tient en nombre », et le journal dit encore « tenu par C en paires ». Le journal l'emporte sur le rapport : les deux doivent dire la même chose. « En paires » voulait dire « compté en paires, pas en couples » (chiffres, l. 237). Après G3 prolongée, il se lirait « les mêmes paires ».

- Journal, l. 4503.
  - Ancien : `*[28 décembre, passage entier : tenu par C en paires (R22) ; pas par D-187 sans délai, 1 188 paires]*`
  - Nouveau : `*[28 décembre, passage entier : tenu par C en nombre de paires (R22 : le même nombre que le code d'avant dans les quatre cas, sur les mêmes paires comptées, G3 prolongée ; ce nombre n'est pas nul avec une manche ouverte à 18h00:01 ni sur tous les horaires, 13 394 et 20 805, et aucun relevé ne dit si les paires perdues sont les mêmes) ; pas par D-187 sans délai, 1 188 paires sur 20 726]*`
- Classement corrigé, l. 214 : remplacer `L'italique est déjà inscrit.` par `L'italique de D-187 dit maintenant « en nombre de paires ».`
- « C la tient en nombre » est fidèle aux chiffres (l. 238 à 241) et plus faible que l'ancien texte. Rien à corriger là.
- Source : chiffres, l. 190, 199, 226, 235 ; Back-end, « Ce que G3 n'établit pas ».

**4. « Les mêmes 30 375 paires » : la réserve de Back-end manque à la règle de forme et à la ligne 1.**

Back-end écrit : « "Les mêmes 30 375 paires" repose sur G3 par version et sur la lecture "toutes = union". » La réserve est bien aux limites du classement et du journal. Elle manque aux deux endroits qu'UX lira pour écrire.

- Classement corrigé, l. 144.
  - Ancien : `On peut écrire « sur les mêmes y paires ». On n'écrit pas que les paires perdues sont les mêmes : les numérateurs ne sont pas comparés.`
  - Nouveau : `On peut écrire « sur les mêmes y paires ». Pour un total toutes versions (30 375 en est un), « les mêmes » tient à G3 version par version et à une lecture du code (le total est l'union des trois versions), pas à une comparaison directe. On n'écrit pas que les paires perdues sont les mêmes : les numérateurs ne sont pas comparés.`
- Classement corrigé, tableau, ligne 1, colonne « Où ».
  - Ancien : `Back-end a montré ses dénominateurs identiques paire par paire, la condition posée`
  - Nouveau : `Back-end a montré ses dénominateurs identiques paire par paire, version par version, la condition posée ; pour le total toutes versions, par lecture du code`
- La phrase citée de Back-end reste mot pour mot. Je ne demande pas la réserve dans le corps du message : c'est au Vérificateur d'en juger, comme Game design le dit.
- Une réserve de plus existe chez Back-end, non reprise : la présence des 39 clés dans les trois constructions est vérifiée sur une clé, les 38 autres par lecture de la boucle. Back-end écrit « J'ai écarté ce risque ». Le reprendre n'est pas dû ; je le signale.

**5. Le fait 1 ne garde qu'un des points de « Ce que les sommes ne disent pas ».**

La condition « places écrites avant 18h00:30 » est fidèle. Back-end dit : « Entre 18h00:21 et 18h00:29, la tardive arrive après les places. À 18h00:30 ou plus tard, elle est déjà enregistrée, et le fait 1 ne s'applique pas tel qu'il est écrit. » La reformulation de Game design ne dit rien de plus fort. Mais la puce laisse croire que c'est la seule chose non dite.

- Classement corrigé, fait 1, puce « Ce que les sommes ne disent pas ».
  - Ancien : `Elles ne disent pas à quelle seconde ces places ont été écrites.`
  - Nouveau : `Elles ne disent pas à qui est la réponse tardive (au proche de la certitude, ou à un autre), ni à quelle seconde ces places ont été écrites.`
- Source : Back-end, partie 1, deuxième et troisième puces de « Ce que les sommes ne disent pas ».

**6. La recommandation dans le journal : jugement toujours dit sans ambiguïté, deux retouches (réponse à la question 4).**

« C'est un jugement, pas une décision », « D-102 point 1 ne joue pas ici », « une option recommandée ne vaut pas accord (D-110 point 3) » et « Passe du Vérificateur et mots d'UX dus » sont intacts. L'ajout a deux faiblesses. « Inchangée » n'a pas d'auteur : on peut lire que la relance la confirme. Et les nombres sont donnés sans dénominateur ni « peut être perdue », contre la règle de forme.

- Journal, l. 4583.
  - Ancien : `Inchangée après la relance : la réponse tardive, désormais comparée sur les mêmes paires, était déjà comptée contre C (30 266 paires, contre 24 264 pour le code d'avant).`
  - Nouveau : `Game design la maintient après la relance, et c'est toujours son jugement : la réponse tardive, sur tous les horaires, désormais comparée sur les mêmes 30 375 paires, était déjà comptée contre C (la carte peut être perdue dans 30 266 paires pour C, contre 24 264 pour le code d'avant ; mondes inventés, pas des fréquences).`
- « Était déjà comptée contre C » est exact : la ligne figurait déjà parmi les quatre points où le code d'avant a moins de paires.

**7. Trace périmée dans le classement corrigé (mineur).**

- L. 279 : `24 264 contre 30 266 (avec « dénominateurs égaux en nombre »)` côtoie l. 286 : `la mention « dénominateurs égaux en nombre » tombe partout`.
- Nouveau, l. 279 : `24 264 contre 30 266 (alors avec « dénominateurs égaux en nombre » ; la mention est tombée après la relance)`.
- Le rapport des chiffres, l. 297, dit encore « G3 ne compare pas tout ». C'est un rapport daté et le journal l'emporte. Une note en tête suffirait.

**8. Ce qui est fidèle et ne demande rien.**

- Tous les nombres repris : 556, 436, 120, 289, 202, 174, 28, 87, 845, 11 973, 2 246, 5 850, 450, 39, 30 375, 30 266, 24 264, 14 149, 1 188, 20 726, 13 394, 20 805.
- La rédaction du fait 1 et de la ligne 12 (première phrase) est celle de Back-end, mot pour mot. La phrase R19 et R21 aussi.
- « Dans le modèle, la tardive y est la seule réponse enregistrée après 18h » et « la déduction ne repose que sur les heures » sont fidèles.
- Journal, « Les limites du passage » : fidèle, et les deux restes de Back-end y sont (numérateurs et couples non comparés ; union par lecture du code).
- Journal, fin de la suite 5 : « appliquée, à relire par Cohérence et le Vérificateur » dit le statut exact. Le texte a été inscrit avant la relecture ; c'est dit, et ce n'est pas une décision.
- Règles de forme de D-187 : aucun pourcentage, aucun « souvent », « rarement », « en général », « parfois » dans les ajouts. Les 44 familles ne servent nulle part d'argument. Aucun couple n'est comparé. « Le code d'avant » garde son nom. R17 n'est cité seul dans aucun ajout.
- Points 5 et 2, cinquième voie, article 13, D-188, D-065 point 1, D-011 : non touchés. Lignes rouges (§9) : aucune touchée.
- Vocabulaire : rien ne glisse.

## Décisions antérieures touchées

Aucune n'est modifiée. Le constat 3 change les mots d'une note en italique de D-187 point 9, pas la règle. Le constat 2 rétablit un statut que le texte d'avant la relance fixait lui-même.

## Limites et doutes

- Je n'ai pas relu `decisions.md` en entier, ni `projet.md`, ni `vision.md`, pour tenir le temps. J'ai lu D-187 point 9 et ses décisions touchées (l. 4486 à 4601), les trois rapports, le diff, et les lignes R16 à R22 des chiffres.
- Je n'ai pas relu le classement corrigé en entier : le diff, les l. 84 à 131, et une recherche sur les mots périmés.
- Le constat 1 repose sur ma lecture de « R16 · R21 » comme « la tardive, dans le cas d'une manche ouverte à 18h00:01 ». Si R21 désigne autre chose, il tombe ; le Vérificateur peut le trancher en une ligne.
- Je n'ai ouvert aucune somme ni aucun code : la fidélité est jugée contre le rapport de Back-end, pas contre les fichiers qu'il a lus.
- À observer avec de vraies personnes, comme Back-end et Game design le disent : à quelle seconde arrive la première demande après 18h00:21.

**Verdict : compatible avec réserves** (constats 1, 2 et 3 à appliquer avant la passe du Vérificateur ; 4, 5 et 6 recommandés ; 7 mineur).
