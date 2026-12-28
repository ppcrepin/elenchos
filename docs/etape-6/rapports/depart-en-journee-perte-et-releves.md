<!-- Game design, la perte et les relevés, recopié mot pour mot par l'orchestrateur (28 décembre 2026). -->

# La perte et les relevés : Game design signe d'avance

## 1. Ma recommandation

**Je la confirme : la question va au porteur.** La prémisse contredite fondait mon diagnostic de la cause 1, déjà déclaré faux. Elle ne fondait pas la recommandation, qui tient par l'article 13 (deux suites seulement) et parce que personne n'a écrit de fermeture sans règle nouvelle. Des certitudes nées sans refus vu la renforcent même : réparer le chemin des refus ne les fermerait pas (constat sur cinq familles).

## 2. La perte

### Où elle a été définie

**Elle n'a jamais été définie en entier par écrit.** Voici ce qui existe.
- **Le texte unique ne la définit pas.** Il ne nomme que « le 53,8 % », à l'article 8, point 4 (le chiffre 4 « va dans la ligne au porteur, avec le 53,8 % »).
- **La seule définition écrite** est une phrase de Back-end. Elle se trouve dans `docs/etape-6/rapports/depart-en-journee-18h-pile-construit.md`, partie « Ce que coûte C, mesuré sur des mondes tirés au hasard » : « Les chiffres comptent les réponses enregistrées pendant le délai et jamais servies de la journée. »
  - Suivent deux situations : « aucune manche ne s'ouvre pendant le délai » ; « une manche s'ouvre d'elle-même à 18:00:01, avant l'enregistrement de ces réponses ».
  - Puis le tableau, ligne « Synthétiques, partagés » : 53,8 %, 67,7 %, 19,0 % et 13,9 %.
- **Le 13,9 % est plus ancien.** Il vient de `docs/etape-6/rapports/depart-en-journee-seconde-revue-corrigee.md`, partie « Seulement les proches partagés ? Oui, par le code. ».
  - Ce sont 1 751 proches partagés sur 12 604, dans 29 366 mondes, sous D-187 sans délai, sans manche ouverte.
  - La phrase n'est pas la même : « réponse s'enregistre après la première lecture ».
  - Rien n'écrit si le rapport construit a refait ce calcul ou l'a repris.
- **Repris sans définition** dans quatre endroits :
  - D-187 point 9, « La mesure à peser » ;
  - mon rapport `depart-en-journee-piste-pendant-le-delai.md`, partie 3, mesure 2 ;
  - `depart-en-journee-piste-consigne.md`, point 9 ;
  - l'avenant, troisième ajout.
- **Jamais écrit** :
  - le dénominateur des 53,8 %, 67,7 % et 19,0 % ;
  - les mondes (combien, et tirés comment) ;
  - l'unité ;
  - si une réponse tardive compte ;
  - le lien avec les horaires du texte unique, qui n'existaient pas encore.

### La définition que je signe, le 28 décembre 2026, avant tout chiffre du passage

Elle garde la phrase du rapport construit et ses deux situations, et les pose sur les mondes et les horaires du texte unique.

- **Ce qui est compté.** On compte une réponse qui remplit trois conditions :
  - elle est en vol : fermée avant 18h, enregistrée à 18h00:06 ou à 18h00:16 (cas 3 et 4 de l'article 1), donc pendant le délai ;
  - elle est d'un proche partagé (au moins deux de mes cercles) ;
  - sa carte n'est montrée dans aucune manche que Marie ouvre avant la fin de l'horaire, ouvertures de 18h01 comprises.

  Une carte qui n'aurait pu être montrée que dans une manche jamais ouverte est perdue. Elle est aussi comptée à part.
- **L'unité.** La paire (monde, proche), comme à l'article 8. Une paire est perdue si un tirage au moins la perd. Le nombre de paires perdues sous tous les tirages est donné à côté.
- **Les mondes.** Les 150 familles figées (articles 1 et 14), les cinq cas par proche, tous les tirages. Ce sont les mêmes pour les trois constructions. Chacune est jouée sur ses propres issues du tirage : l'unité ne compare jamais deux constructions tirage par tirage.
- **Le cas « une manche ouverte à 18h00:01 ».** Horaire H1, fin a, chaque version de l'interface. On garde les couples (monde, tirage) où la lecture de 18h00:01 présente une manche. Cette manche s'ouvre donc à 18h00:01, avant les réponses en vol. C'est la seconde situation du rapport construit.
- **Le cas « aucune manche ouverte pendant le délai ».** Deux sources, données à part :
  - H1, fin a : les couples où la lecture de 18h00:01 ne présente aucune manche ; rien ne s'ouvre avant 18h01 ;
  - H6 bis, dans le monde où le premier envoi n'a pas atteint le serveur (article 1) : la première ouverture reçue arrive à 18h00:31.

  Aucun horaire du texte unique ne joue ce cas seul. Ces deux sources sont les endroits où il se produit, quelle que soit la construction.
- **Pourquoi ce découpage ne dépend pas de la construction.** La lecture de 18h00:01 se calcule sans aucune place, avant toute réponse en vol. Les trois constructions y rendent donc le même plan (D-187 point 5 : sans places, le calcul rend celui d'avant). La garde G3 le vérifie.
- **Sur tous les horaires, à côté.** La même perte, sur tous les horaires, fins et versions du texte unique. Une paire y compte une fois. C'est la perte « sur les mondes et les horaires du texte unique » que demande le Vérificateur.
- **Le dénominateur.** Pour chaque cas et chaque ligne : les paires (monde, proche) dont le proche est partagé et la réponse en vol, qui ont au moins un couple dans ce cas. Il est le même pour les trois constructions. On écrit « perdues sur dénominateur », avec les deux nombres, puis le pourcentage.
- **Ce qui n'est pas la perte.** La réponse tardive (enregistrée à 18h00:30, après le délai) et le proche d'un seul cercle. Ils sont comptés à part (R21, R22), jamais ajoutés à la perte.
- **Les quatre anciens chiffres.** Ils restent cités comme des mesures d'autres mondes, dans une autre unité (un tirage au hasard). Les nouveaux les remplacent dans la question ; ils ne les prolongent pas. Aucune phrase ne compare un ancien chiffre à un nouveau.

## 3. La liste fermée des relevés

**Ce qui vaut pour toutes les lignes**, sauf si la ligne dit autre chose :
- les trois constructions : C, D-187 sans délai, le code d'avant ;
- les 150 familles, tous les tirages, tous les horaires et toutes les fins ;
- les trois versions de l'interface jouées au premier chiffre : corrigée avec relance à 2 s, corrigée à 5 s, d'avant la correction à 5 s ;
- les deux univers : sans réponse en vol ni tardive ; avec.

**Règles de lecture.**
- Une paire compte une fois dans un total.
- Dans une répartition, une paire compte dans chaque classe où un couple la donne : la somme des classes peut dépasser le total. Seules la forme de famille et la sorte de monde partagent exactement.
- « Groupes » s'entend au sens de l'article 4.
- Pour D-187 sans délai et le code d'avant, les chiffres du critère ne jugent rien : l'article 13 ne s'applique qu'à C.

**Gardes, lues avant tout le reste**
- G1. C : les quinze champs de la somme gardée, famille par famille. S'ils diffèrent, rien n'est lu. Unités : celles de la somme.
- G2. Journées, refus et écrans vides, par construction et par version. Unité : journées, comme la somme (ni paires ni groupes), pour rester comparable à elle.
- G3. Couples de H1 où la lecture de 18h00:01, ou la réponse à son ouverture, diffère entre les trois constructions. Unité : couples (monde, tirage). Attendu : zéro. Sinon, les deux cas de la perte se découpent construction par construction, et on le dit.

**Les chiffres du critère**
- R1. Chiffre 1 (articles 4 à 6), avec à part ce qui est hors de la référence (article 5, second cas) : paires ; groupes à côté.
- R2. Chiffre 2, « tel qu'écrit » : paires ; groupes à côté.
- R3. Chiffre 3, la vue finale seule : paires ; groupes à côté.
- R4. Chiffre 4, monde par monde : paires.
- R5. Premier compte de l'article 9 : paires (monde, manche) ; couples (monde, tirage) à côté.
- R6. Second compte de l'article 9 : paires (monde, proche) ; couples à côté.
- R7. Les genres de l'article 7, des deux sortes (« il n'a pas répondu », 1 à 4 ; « il a répondu », 1 à 3), et la colonne « par le moment » : groupes ; paires à côté.

**Les répartitions de ma question 4**, pour R1, R5 et R6, sur l'univers avec réponse en vol ou tardive
- R8. Par forme de famille : les 22 formes, et à part les 44 familles qui ont un cercle de quatre proches. Unités de R1, R5, R6.
- R9. Par horaire et par fin : R1 en groupes (un groupe tient dans un seul horaire), paires à côté ; R5 et R6 en paires.
- R10. Par version de l'interface : comme R9.
- R11. Par sorte de monde (en vol seulement, tardive seulement, les deux) et par nombre de proches en vol : paires ; groupes à côté pour R1.
- R12. Avec ou sans refus vu par Marie dans la journée : R1 en groupes (le refus fait partie de ce qu'elle voit, article 2), paires à côté ; R5 et R6 en paires, rangées selon la journée qui les donne.
- R13. Ce qui a écrit les premières places de la journée, croisé, pour R1, avec « par le moment » et « hors de la référence ». Sous C : une ouverture pendant le délai, un envoi de H6 reçu, ou la première demande après 18h00:21. Sous D-187 sans délai : la première demande. Sous le code d'avant : sans objet. Groupes pour R1, paires pour R5 et R6. C'est le classement du point 5 de la suite : il doit être dans la liste pour se faire dans ce passage.

**Les manches jamais ouvertes**
- R14. Par construction, par version et par genre : les certitudes « il n'a pas répondu » de R1 dont la vue finale garde une manche qui a des cartes et n'a jamais été ouverte. Paires ; groupes à côté.
- R15. Ces manches elles-mêmes, et parmi elles celles qui entrent dans R5 : paires (monde, manche).

**La perte (partie 2)**
- R16. Cas « une manche ouverte à 18h00:01 » (H1, fin a), par version, avec à part les paires dont le visage est montré dans cette manche : paires perdues sur dénominateur ; « sous tous les tirages » à côté.
- R17. Cas « aucune manche ouverte pendant le délai », source H1, fin a : comme R16, sans la part du visage.
- R18. Le même cas, source H6 bis, premier envoi perdu : comme R17.
- R19. Sur tous les horaires, fins et versions : comme R17.
- R20. Dans R16 à R19, les paires dont la carte n'aurait pu être montrée que dans une manche jamais ouverte : paires.
- R21. Les réponses tardives (18h00:30) de proches partagés jamais servies, dans les cas de R16 à R19 : paires sur dénominateur. Jamais ajoutées à la perte.
- R22. Les réponses en vol de proches d'un seul cercle jamais servies, dans les mêmes cas : paires sur dénominateur. Cette ligne contrôle la phrase de D-187 point 9 : « Pour les proches d'un seul cercle, rien ne change par rapport au code d'avant. »

**Une ligne pour le code d'avant**
- R23. Par construction : les paires (monde, proche) où un visage ou une carte change de manche après l'ouverture de celle-ci. Unité : paires.
  - Attendu nul pour C et D-187 sans délai (D-187 point 2).
  - Si le moteur ne voit pas ce changement dans ce que Marie voit, Back-end le dit : le R1 du code d'avant n'est alors qu'un plancher.

Rien d'autre n'est relevé, et aucun chiffre n'est lu morceau par morceau.

## Décisions antérieures touchées

- **Aucune n'est modifiée** : ni le critère, ni C, ni le texte unique, ni l'avenant.
- **Un manque est comblé, sans changer de décision.** D-187 point 9 (« La mesure à peser ») et la garde 2 du Vérificateur nomment la perte sans la définir. Ma définition garde la phrase du rapport construit et ses deux situations, et y ajoute quatre choix :
  - l'unité de l'article 8 ;
  - les 150 familles ;
  - H1 fin a et H6 bis pour les deux cas ;
  - la réponse tardive hors de la perte.

  Cohérence et le Vérificateur les relisent avant le passage.
- **La ligne au porteur** « 53,8 % contre 19,0 % » (D-187 point 9, « V2 retirée ») sera remplacée par la perte remesurée. Cohérence le dit déjà (partie 5, ligne 6).
- **Lignes rouges (§9)** : aucune n'est touchée.

## Limites

- **Lu** : la fin du point 9 de D-187 ; les trois rapports du brief ; le texte unique, articles 1 à 14 ; l'avenant, troisième et quatrième ajouts ; mon rapport sur le premier chiffre ; le rapport construit ; la seconde revue corrigée ; la partie 3 de `piste-pendant-le-delai.md` ; le point 9 de `piste-consigne.md`.
- **Pas lu**, pour tenir le temps : `decisions.md`, `projet.md` et `vision.md` en entier, ce que mon socle demande ; ni le code, ni les fichiers de la somme.
- **Le découpage des deux cas** repose sur ma lecture : à 18h00:01, sans places, les trois constructions rendent le même plan. G3 le vérifie. Si G3 n'est pas nul, le dénominateur n'est plus commun.
- **R18 suppose** que le modèle joue, dans H6 bis, les deux mondes « premier envoi reçu ou non ». Sinon, R18 ne se calcule pas, et Back-end le dit.
- **L'unité n'est pas une fréquence.**
  - « Un tirage au moins » compte une perte possible ; « tous les tirages », une perte sûre.
  - Une fréquence demanderait de peser chaque issue du tirage. Or une clé non consultée ne se compte qu'une fois (article 1), donc les issues ne pèsent pas toutes pareil.
  - Je n'ai pas vérifié si le moteur sait les peser.
- **Le cas « aucune manche ouverte »** n'a pas d'horaire à lui dans le texte unique. Mes deux sources sont un choix, et H6 bis est un horaire douteux.
- **La réponse tardive hors de la perte** suit la lettre « pendant le délai ». Pour le joueur, c'est aussi une carte perdue : R21 la montre à part.
- **Le défaut du genre 4** touche la version d'avant la correction. Il peut gonfler R14, R15 et R20 pour cette version. Le modèle ne sera pas corrigé avant ce passage, puisque la garde dit que ni C ni le moteur ne changent.
- **Les mondes sont inventés.** Aucun chiffre n'est une fréquence réelle, et la rareté ne se plaide pas. À observer avec de vraies personnes :
  - combien de joueurs ont une manche présentée à 18h00:01 ;
  - combien d'ouvertures le réseau perd dans les 21 secondes ;
  - combien de réponses fermées avant 18h s'enregistrent après.
- **Ce que je n'ai pas fait** : je n'ai écrit aucun fichier ni lancé aucune commande. Je n'ai rien ouvert sous `jeu/textes/` ni sous `docs/essai/`, ni aucun rapport `tension-t-*`.
