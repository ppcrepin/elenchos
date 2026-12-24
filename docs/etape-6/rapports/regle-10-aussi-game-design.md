<!-- Avis de Game design, recopié mot pour mot par l'orchestrateur (24 décembre 2026). -->

# La règle 10 avec « aussi » : la lettre, par Game design

J'ai lu ma définition, `CLAUDE.md`, ainsi que D-052, D-128 et D-130. Dans `docs/etape-6/regles.md`, j'ai lu les règles 3, 5, 6, 10 et 20, les sections 4 et 8, et la section 6 (le décor, J1 à J7, J10). Je n'ai rien lu d'autre, comme le brief le demandait.

**Conseil de collage.** Appliquez les changements de bas en haut : la ligne 712 d'abord, l'ajout après la ligne 7 en dernier. Le remplacement de la ligne 234 ajoute trois lignes, ce qui décale tout ce qui suit.

---

## 1. La règle elle-même (ligne 234)

### D'où vient le vote de l'Assemblée

Voici ce que dit `regles.md` :
- **Ce que c'est.** Le vote de l'Assemblée sur le texte du jour. C'est une donnée de la fiche du texte, parmi « ce qu'on apprend à 18h » (règle 20, l. 350 : « Erreur sur le vote, un auteur, une date […] la fiche du texte le dit »).
- **Quand on le connaît.** Avant que le texte soit servi. Les textes sont prêts quatre semaines à l'avance, et le mélange entre adoptés et rejetés se vérifie sur la période servie (règle 6, l. 192 ; règle 20, l. 359 ; D-028).
- **Quand il se montre.** À 18h, après les attributions, « et, avec lui, l'avis de chaque cercle », avant les auteurs (règle 10, l. 228). Il tombe toujours, même dans un cercle endormi (règle 5, l. 179, E1).
- **Une seule fois pour tous les cercles.** L'avis, lui, est donné cercle par cercle (règle 3, l. 159). Le même vote sert donc de repère à la ligne de chaque cercle.
- **Quel scrutin exactement.** Les règles ne le disent pas. Elles renvoient à « la règle de forme du vote (D-041, Contenu) », hors de ce document (l. 399). Je ne l'ai pas lue.

### Quand l'Assemblée n'a ni adopté ni rejeté le texte

**Les règles ne traitent pas ce cas.** Elles le supposent absent :
- la l. 192 (« soit 10 à 18 rejetés sur 28 textes ») ne compte que deux issues ;
- la règle 14 (l. 285) demande « au moins un texte rejeté » ;
- toutes les lignes de la règle 10 et des exemples n'ont que deux issues.

Pourtant, aucune phrase ne dit « seul un texte adopté ou rejeté est servi ».

**Question ouverte, pour Contenu d'abord, car c'est un fait de la chaîne de production** : la chaîne ne sert-elle que des textes que l'Assemblée a adoptés ou rejetés ?
- **Si oui**, une phrase dans la règle 6, après la l. 192, ferme le cas. Elle ne s'écrit qu'après la réponse de Contenu :
```
- **Le vote** : un texte n'est servi que si l'Assemblée l'a adopté ou rejeté. La ligne de l'avis du cercle en dépend (règle 10).
```
- **Si non**, il manque une règle, et elle revient au porteur en QCM. Je n'en propose aucune.

La nouvelle puce nomme les deux votes dans chaque branche, sans « sinon » : elle ne tranche pas ce cas en douce. Le « lui » de « était partagé » oppose le cercle à une Assemblée qui a tranché. Il ne reste juste que si ce cas n'existe pas.

### La nouvelle puce

**Ligne 234, texte actuel :**
```
  - la ligne suit le côté du milieu : favorable, « Ton cercle, lui, l'aurait adopté. » ; défavorable, « … l'aurait rejeté. » ; neutre, ou deux côtés différents au milieu, « Ton cercle, lui, était partagé. » ;
```
**Texte nouveau** (quatre lignes, sous-puces en retrait de 4 espaces) :
```
  - la ligne suit le côté du milieu, et le vote de l'Assemblée sur ce texte, révélé avec elle (D-130 point 3) :
    - favorable : « Ton cercle aussi l'aurait adopté. » si l'Assemblée l'a adopté ; « Ton cercle, lui, l'aurait adopté. » si elle l'a rejeté ;
    - défavorable : « Ton cercle aussi l'aurait rejeté. » si l'Assemblée l'a rejeté ; « Ton cercle, lui, l'aurait rejeté. » si elle l'a adopté ;
    - neutre, ou deux côtés différents au milieu : « Ton cercle, lui, était partagé. », quel que soit le vote ;
```

---

## 2. Les exemples

### Le constat

**Aucune des dix journées ne donne le vote de l'Assemblée.** Le tableau des textes (l. 527-536) ne le donne pas, les lignes non plus. Jusqu'ici, les lignes n'en avaient pas besoin : elles ne dépendaient que du cercle.

**La plus petite précision qui rend les exemples lisibles** : une colonne dans le tableau du décor, plus une phrase dessous. Les lignes ne changent qu'en ajoutant le vote.

### Le choix des votes, tous fictifs

| Texte | Vote |
|---|---|
| A | rejeté |
| B | adopté |
| C | rejeté |
| D | rejeté |
| E | adopté |
| F | adopté |
| G | rejeté |
| H | adopté |

Il y a quatre textes adoptés et quatre rejetés. Ces votes font apparaître dans la semaine à la fois « aussi » et « lui », et « partagé » sous les deux votes. Mettre partout un vote contraire au cercle aurait gardé toutes les lignes d'octobre, mais le corrigé n'aurait alors testé aucun « aussi ». H n'est révélé dans aucune journée ; son vote sert seulement à compléter le tableau.

### Lignes 527 à 536 : le tableau des textes

**Texte nouveau** (remplace le tableau entier) :
```
| Texte | Répondu le | Tension, sens | R1 | R2 | R3 | R4 | Vote de l'Assemblée |
|---|---|---|---|---|---|---|---|
| A | dimanche (sem. 2) | S, s = 0 (favorable sert la sécurité) | pour, sécurité | pour, hors tension | contre, liberté | contre, sécurité | rejeté |
| B | lundi | P, s = 1 (favorable sert l'innovation) | pour, innovation | pour, innovation | contre, précaution | contre, précaution | adopté |
| C | mardi | T, s = 0 (favorable sert la tradition) | pour, tradition | pour, changement | contre, changement | contre, hors tension | rejeté |
| D | mercredi | L, s = 1 (favorable sert la décision nationale) | pour, national | pour, national | contre, local | contre, local | rejeté |
| E | jeudi | P, s = 0 (favorable sert la précaution) | pour, précaution | pour, précaution | contre, innovation | contre, innovation | adopté |
| F | vendredi | S, s = 1 (favorable sert la liberté) | pour, liberté | pour, hors tension | contre, sécurité | contre, liberté | adopté |
| G | samedi | L, s = 0 (favorable sert la décision locale) | pour, local | pour, hors tension | contre, national | contre, local | rejeté |
| H | dimanche | T, s = 1 (favorable sert le changement) | pour, changement | pour, changement | contre, tradition | contre, tradition | adopté |
```

### Après la ligne 538 : une phrase ajoutée

Elle se place à la suite de « Les textes A, C, F et G ont un argument inattendu… » :
```
Le vote de l'Assemblée, fictif comme le reste, ne sert qu'à la révélation de 18h et à la ligne de l'avis du cercle (règle 10) ; aucun autre calcul de ces journées ne le lit.
```
J'ai vérifié cette phrase sur le fichier. En dehors des règles 6, 10, 14 et 20, aucune règle ne cite le vote. Les cartes, les points, les titres, les portraits et les phrases restent donc inchangés.

### Chaque exemple

Chaque médiane a été recalculée à la main à partir du tableau des réponses (l. 542-551).

**Ligne 574, A (J1).** Le milieu est défavorable et l'Assemblée a rejeté A : **la ligne devient « aussi ».**
- Texte actuel : `- **Avis du cercle sur A** : D, D, D, F, TF. Cinq réponses, milieu au rang 3 : D. Ligne : « Ton cercle, lui, l'aurait rejeté. »`
- Texte nouveau :
```
- **Avis du cercle sur A** : D, D, D, F, TF. Cinq réponses, milieu au rang 3 : D. L'Assemblée a rejeté A. Ligne : « Ton cercle aussi l'aurait rejeté. »
```

**Ligne 596, B (J2).** Le milieu est favorable et B est adopté : **la ligne devient « aussi ».**
- Texte actuel : `- **Avis du cercle sur B** : D, D, F, F, TF. Milieu : F. « Ton cercle, lui, l'aurait adopté. »`
- Texte nouveau :
```
- **Avis du cercle sur B** : D, D, F, F, TF. Milieu : F. L'Assemblée a adopté B : « Ton cercle aussi l'aurait adopté. »
```

**Ligne 613, C (J3).** Le cercle est partagé : **la ligne reste la même**, quel que soit le vote. Le texte change pour deux raisons : dire que le vote ne compte pas ici, et suivre la nouvelle lettre du milieu (partie 4, l. 233).
- Texte actuel : `- **Avis du cercle sur C** : quatre réponses, D, D, N, F. Nombre pair : on marque les deux du milieu, D et N. Leurs côtés diffèrent : « Ton cercle, lui, était partagé. »`
- Texte nouveau :
```
- **Avis du cercle sur C** : quatre réponses, D, D, N, F. Nombre pair : les deux du milieu sont D et N, et le trait tombe entre leurs morceaux. Leurs côtés diffèrent : « Ton cercle, lui, était partagé. », quel que soit le vote (l'Assemblée a rejeté C).
```
Si la l. 233 n'est pas reprise, gardez « on marque les deux du milieu, D et N ».

**Ligne 644, D (J4).** Dans « Famille », le milieu est favorable et D est rejeté : **pas de « aussi »**, la phrase reste la même. On ajoute le vote, dont la ligne dépend désormais.
- Texte actuel : `- **Avis du cercle sur D.** « Famille » : D, D, F, F, TF, « Ton cercle, lui, l'aurait adopté. » « Amis » : deux réponses, rien.`
- Texte nouveau :
```
- **Avis du cercle sur D.** « Famille » : D, D, F, F, TF. Milieu : F. L'Assemblée a rejeté D : « Ton cercle, lui, l'aurait adopté. » « Amis » : deux réponses, rien.
```

**Ligne 673, E (J5).** E est adopté. Dans « Famille », le cercle est partagé : la ligne ne change pas. Dans « Amis », le milieu est favorable : **la ligne devient « aussi ».** C'est le seul exemple où un même vote donne deux lignes différentes, dans deux cercles.
- Texte actuel : `- **Avis du cercle sur E.** « Famille » : TD, D, N, F, F. Milieu : N. « Ton cercle, lui, était partagé. » « Amis » : D (Marie), F (Hugo), F (Léa) ; trois réponses, le seuil est atteint. Milieu : F. « Ton cercle, lui, l'aurait adopté. »`
- Texte nouveau :
```
- **Avis du cercle sur E.** L'Assemblée a adopté E. « Famille » : TD, D, N, F, F. Milieu : N. « Ton cercle, lui, était partagé. » « Amis » : D (Marie), F (Hugo), F (Léa) ; trois réponses, le seuil est atteint. Milieu : F. « Ton cercle aussi l'aurait adopté. »
```

**Ligne 702, F (J6).** Le cercle est partagé et F est adopté : **aucun changement.** Le vote figure dans le tableau.

**Ligne 712, G (J7).** Le milieu est favorable et G est rejeté : **pas de « aussi »**, la phrase reste la même. On ajoute le vote.
- Texte actuel : `- **Avis du cercle sur G.** « Famille » : D, F, F, F (Hugo n'a pas répondu). Nombre pair, les deux du milieu : F et F. « Ton cercle, lui, l'aurait adopté. » « Amis » : une réponse, rien.`
- Texte nouveau :
```
- **Avis du cercle sur G.** « Famille » : D, F, F, F (Hugo n'a pas répondu). Nombre pair, les deux du milieu : F et F. L'Assemblée a rejeté G : « Ton cercle, lui, l'aurait adopté. » « Amis » : une réponse, rien.
```

**Lignes 838 (M) et 850 (N), J10.** Elles citent l'avis du cercle sans en donner la ligne : **aucun changement.**

**Ligne 238 : la liste des exemples de la règle 10.**
- Texte actuel : `- **Exemples.** J1 (« rejeté »), J2 (« adopté »), J3 (nombre pair, « partagé »), J6 (sous le seuil).`
- Texte nouveau :
```
- **Exemples.** J1 (« aussi », rejeté), J2 (« aussi », adopté), J3 (nombre pair, « partagé », quel que soit le vote), J4 (« lui » : le cercle l'aurait adopté, l'Assemblée l'a rejeté), J5 (un même vote, deux cercles, deux lignes), J6 (sous le seuil). Aucune journée ne montre « Ton cercle, lui, l'aurait rejeté. » : le seul milieu défavorable de la semaine est celui de A (J1).
```

### Ce que couvre le corrigé

| Cas | Où |
|---|---|
| « aussi … adopté » | J2 (B), J5 (E, « Amis ») |
| « aussi … rejeté » | J1 (A) |
| « lui, … adopté » | J4 (D), J7 (G) |
| « lui, … rejeté » | aucun |
| « partagé », texte adopté | J5 (E, « Famille »), J6 (F) |
| « partagé », texte rejeté | J3 (C) |

---

## 3. Le paragraphe sur « partagé » (ligne 237)

**Oui, il faut y toucher, mais peu.** Son argument tient. Seuls les mots « les trois lignes de D-025 » deviennent inexacts : il y a maintenant cinq phrases possibles. Le paragraphe doit aussi garder trace que « partagé » a été réexaminé et gardé, pour que personne ne repropose « n'aurait pas tranché ».

- Texte actuel : `- **« Partagé » pour un cercle tout entier neutre.** UX objectait que ce serait faux. Nous gardons les trois lignes de D-025 : « être partagé » veut aussi dire hésiter entre deux avis, et le cas reste rare (0,6 % des soirs où l'avis s'affiche à trois, 0,2 % à cinq, jamais à dix dans nos cercles simulés).`
- Texte nouveau :
```
- **« Partagé » pour un cercle tout entier neutre.** UX objectait que ce serait faux. Nous gardons la ligne « partagé » de D-025, que vous avez gardée telle quelle le 24 décembre (D-130 point 3 ; l'autre retouche, « n'aurait pas tranché », n'est pas retenue) : « être partagé » veut aussi dire hésiter entre deux avis, et le cas reste rare (0,6 % des soirs où l'avis s'affiche à trois, 0,2 % à cinq, jamais à dix dans nos cercles simulés).
```

---

## 4. Ailleurs : ce que la barre en cinq nuances change

**« Contre », « pour » et les couleurs : rien à retirer.**
- La règle 10 ne nomme aucune couleur et n'emploie ni « contre » ni « pour ». Dans `regles.md`, « couleur » et « nuance » n'apparaissent nulle part.
- « Pour » et « contre » n'y décrivent que le côté des raisons (l. 529-536, 765), ce qui n'a rien à voir avec la barre.
- Je recommande de **ne pas ajouter les couleurs** dans les règles. La forme est restée hors de ce document dès octobre (l. 401), et les codes couleur vivent dans D-130 point 1. Les recopier créerait deux sources qui peuvent diverger.

**Quatre retouches de la règle 10, plus deux renvois.**

**Ligne 232.** « Graphique » reste vrai, mais la légende est nouvelle et se montre cercle par cercle.
- Texte actuel : `  - **seuil : 3 réponses** ; en dessous, ni ligne, ni graphique, ni phrase de remplacement ;`
- Texte nouveau :
```
  - **seuil : 3 réponses** ; en dessous, ni ligne, ni barre, ni légende, ni phrase de remplacement ;
```

**Ligne 233.** « On marque » venait de l'ancien graphique. Avec la barre, le milieu se dit par le trait, la réponse écrite dessous, et « entre … et … » (D-130 point 1). Le calcul ne change pas. J'ai vérifié que le trait et la médiane donnent toujours la même réponse :
- si n est impair, le milieu de la barre est à au moins 1/(2n) de toute frontière entre deux morceaux ;
- si n est pair, il tombe exactement sur la frontière entre la réponse de rang n/2 et la suivante.

Ce qui est écrit sous le trait ne peut donc jamais contredire la ligne.
- Texte actuel : `  - on range les n réponses de TD à TF. Si n est impair, la mention du milieu est celle de rang (n + 1)/2. Si n est pair, on marque les deux du milieu, ou une seule si elles sont égales ;`
- Texte nouveau :
```
  - on range les n réponses de TD à TF, dans l'ordre de la barre. Si n est impair, la mention du milieu est celle de rang (n + 1)/2 : le trait du milieu tombe dans son morceau, et elle s'écrit dessous. Si n est pair, on prend les deux du milieu : égales, le trait tombe dans leur morceau, et cette mention s'écrit dessous ; différentes, il tombe entre leurs deux morceaux, et on écrit « entre … et … » (D-130 point 1) ;
```

**Ligne 235.** La règle existante, appliquée aux deux nouveaux éléments.
- Texte actuel : `  - la réponse du joueur n'est jamais marquée (lecture d'UX de la maquette 2.7a).`
- Texte nouveau :
```
  - la réponse du joueur n'est jamais marquée, ni sur la barre ni dans la légende (lecture d'UX de la maquette 2.7a).
```

**Ligne 239 : la source de la règle 10.**
- Texte actuel : `- *Source : règle 10 ; D-010, D-011, D-025 ; R10, E1 (D-030).*`
- Texte nouveau :
```
- *Source : règle 10 ; D-010, D-011, D-025 ; R10, E1 (D-030). La ligne « aussi » suit D-130 point 3, qui modifie cette règle ; le trait et « entre … et … », D-128 et D-130 point 1. La forme de la barre (nuances, légende, dessin) reste hors de ce document.*`
```

**Ligne 401.** Elle suit le modèle de la l. 397 (« confirmés depuis par D-053 »).
- Texte actuel : `- la forme du graphique de l'avis du cercle (UX et Direction artistique, D-025).`
- Texte nouveau :
```
- la forme du graphique de l'avis du cercle (UX et Direction artistique, D-025) ; fixée depuis par D-128 et D-130 point 1 : une barre en cinq nuances de l'ocre du jeu.
```

**Après la ligne 7 : une nouvelle ligne d'état**, sur le modèle des lignes 5 et 7.
```
*État, 24 décembre 2026 : règle 10, la ligne de l'avis du cercle dit « aussi » quand le côté du milieu est celui du vote de l'Assemblée (D-130 point 3, décidé par le porteur) ; « Ton cercle, lui, était partagé. » ne change pas. Le décor de la section 6 donne désormais le vote, fictif, de chaque texte ; les lignes de J1 à J7 le suivent, refaites à la main, sans le script de vérification d'octobre. Le milieu se dit avec le trait de la barre en cinq nuances (D-128, D-130 point 1), dont la forme reste hors de ce document. Report dans `docs/produit.md` : à faire.*
```

**Restent vraies sans changement :**
- l. 58 : « il « l'aurait adopté » ou « l'aurait rejeté » » se lit dans les deux formes ;
- l. 236 : le seuil de trois ;
- l. 379 : « médiane » ;
- l. 477 : « sans pencher » ;
- l. 902 et l. 911 : ce sont des traces d'octobre.

**Une retouche facultative de la règle 20 (ligne 350)**, à confirmer par Contenu et Back-end, qui l'ont écrite. Elle découle de « aussi », pas de la barre. Depuis D-130, une erreur sur le vote rend aussi fausse la ligne du soir. « Rien ne change dans le jeu » le couvre déjà à la lettre ; la retouche le dit.
- Texte actuel : `- **Erreur sur le vote, un auteur, une date** (ce qu'on apprend à 18h) : un erratum daté au registre, et la fiche du texte le dit. Rien ne change dans le jeu.`
- Texte nouveau :
```
- **Erreur sur le vote, un auteur, une date** (ce qu'on apprend à 18h) : un erratum daté au registre, et la fiche du texte le dit. Rien ne change dans le jeu, pas même la ligne de l'avis du cercle, qui suit le vote depuis D-130 : elle a été dite ce soir-là, avec le vote.
```

---

## Décisions antérieures touchées

- **La règle 10, validée par D-052 point 1, est modifiée par D-130 point 3.** C'est le porteur qui l'a décidé ; la lettre ci-dessus l'applique, rien de plus.
- **D-128 et D-130 point 1** passent dans la lettre du milieu (l. 233). C'est une précision : le calcul ne change pas.
- **D-025, à vérifier par Cohérence.** D-130 ne dit modifier que la règle 10. Si D-025 porte la lettre exacte « Ton cercle, lui, … », D-130 la touche aussi. Je ne l'ai pas lue.
- **La règle 20 (D-052, D-126 point 5 e)** : rien ne change sur le fond. La précision est facultative.
- **La règle 6 et D-028** : une phrase est à ajouter seulement si Contenu confirme que le vote n'a que deux issues.
- **D-012** : rien dans `regles.md`, puisqu'aucune couleur n'y entre.
- **`docs/produit.md`** reprend les règles (l. 5 et 7 : « Report dans `docs/produit.md` »). Il porte sans doute la ligne d'octobre. C'est une hypothèse, à vérifier.

## Limites

- **Lectures restreintes.** Conformément au brief, je n'ai lu ni D-025, ni D-028, ni D-041, ni `produit.md`, ni le code. Ce que je dis de l'origine du vote repose sur `regles.md` seul.
- **Calculs à la main.** Les huit médianes ont été refaites à la main, sans le script de vérification d'octobre (outillage hors du dépôt). La l. 517 dit que le calcul à la main et le script « concordent » ; pour les nouvelles lignes, ce n'est plus vrai tant que personne n'a relancé le script. La ligne d'état le dit. Le Vérificateur devrait refaire les huit médianes.
- **Un cas n'a pas d'exemple.** « Ton cercle, lui, l'aurait rejeté. » n'apparaît dans aucune journée, et le couvrir demanderait de modifier les réponses de la semaine, ce qui déborde sur les cartes et les points. Les tests du code doivent couvrir les six cas du tableau de la partie 2, au-delà du corrigé. Les tests actuels, s'ils reprennent J1 à J7, devront recevoir le vote en entrée (D-130 point 6).
- **Le dessin sous le seuil.** Les règles ne disent pas si le dessin de l'amphore et du caillou s'affiche quand l'avis du cercle ne s'affiche pas. C'est une question pour UX ; je ne l'ai pas tranchée.
- **Les arrondis d'écran.** Ce qui s'écrit sous le trait suit la règle, jamais les pixels. À dire à Front-end, même si l'écart reste d'au moins 1/18 de la barre jusqu'à neuf réponses.
- **À tester avec de vraies personnes : « aussi » entendu comme une bonne réponse.** Le risque, à trois mois : le joueur sent que le jeu approuve quand son cercle pense comme l'Assemblée, et le « lui » prend un air de reproche. La question n'est pas dans la liste des essais de D-130 point 6. Je propose de l'y ajouter : « Quand tu lis « Ton cercle aussi l'aurait adopté », tu te dis quoi ? », en guettant « on a bon » ou « on a gagné ».
- **Lignes visées.** Les numéros de ligne sont ceux du fichier tel que je l'ai lu le 24 décembre. Une modification faite entre-temps les décale.
