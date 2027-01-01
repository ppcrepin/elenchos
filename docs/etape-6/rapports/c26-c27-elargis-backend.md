<!-- Back-end, 1er janvier 2027 : C26 et C27 élargis aux votes de 2027 et à l'Assemblée précédente (D-197), recopié mot pour mot par l'orchestrateur (1er janvier 2027). -->

**1. C26 et C27**

Les contrôles d'import acceptent maintenant les votes de 2027 et ceux de l'Assemblée précédente. Tests sans base : 321 sur 321. Les deux contrôles de types passent. Le vrai lot passe toujours, avec les mêmes comptes qu'avant. Rien n'est commité ni poussé.

**Ce que j'ai changé, fichier par fichier**

- **`jeu/src/serveur/controles-textes.ts`**
  - **C26.** Un vote doit précéder d'au moins `DELAI_DU_VOTE_AU_SERVICE` jours (14) le jour où son texte est servi, et non plus le premier jour.
    - Texte du jour : le jour servi est le premier jour plus le rang.
    - Texte d'entrée ou de réserve : c'est le premier jour.
    - Sans premier jour : c'est le jour de l'import, pour tous les textes.
    - Le motif « vote après le premier jour » devient « vote trop proche du service ».
    - E11 tient : un texte s'ouvre à 18h la veille de son jour, donc après son vote.
  - **C27, les bornes** (elles tournent aussi sans premier jour) :
    - un vote d'avant le 28 juin 2022 est refusé, marqué ou non (« vote avant l'Assemblée précédente ») ;
    - un texte marqué 16 mais voté après le 9 juin 2024 est refusé (« législature du scrutin ») ;
    - un texte non marqué d'avant le 18 juillet 2024 est refusé, comme avant.
  - **C27, les textes de l'Assemblée précédente.** Chacun est « à confirmer », un par un, sous sa propre clé. Ce relevé remplace ceux de 18 et de 30 mois.
  - **C27, le cinquième.** Il se compte sur les seuls textes de l'Assemblée actuelle, au numérateur comme au dénominateur. Exemple : un lot de 69 textes, dont 10 de 2022-2024, admet 11 votes de plus de 18 mois au lieu de 13.
  - **C27, la cible d'un texte sur trois.** C'est une note, jamais un blocage : au-delà de 9 textes de l'Assemblée précédente dans une fenêtre glissante de 28 textes du jour, une note par suite de fenêtres en dépassement. Les textes d'entrée et de réserve n'y comptent pas.
  - **C15 et C22, hors du brief mais nécessaire.** Deux groupes portent, de mémoire, le même nom dans les deux Assemblées (Rassemblement National ; Libertés, Indépendants, Outre-mer et Territoires). Avec l'ancienne recherche par nom seul, un texte de 2022-2024 aurait été rangé sous le groupe d'aujourd'hui.
    - C15 cherche le groupe d'une raison dans la législature du scrutin ; sinon, nouveau motif « législature du groupe ».
    - Le groupe de l'auteur peut être de n'importe quelle législature : un texte déposé en 2023 peut être voté en 2025.
    - Un même nom peut figurer une fois par chambre et par législature.
    - C22 laisse hors de son compte les textes de l'Assemblée précédente et les relève dans la note « autre législature ».
  - La liste fermée des motifs reçoit les nouveaux motifs ; les commentaires d'en-tête sont mis à jour.
- **`jeu/outils/lot-invente.ts`** : les votes inventés reculent de 14 jours (25 à 125 jours avant le premier jour). Sinon, les textes de réserve, votés 11 à 13 jours avant, auraient échoué au nouveau C26. Le fichier des cas communs de C21 reste à jour : son test passe.
- **`jeu/tests/socle/textes-sans-base.test.ts`** : 10 tests de plus (71 dans le fichier).
  - C26 : le délai vaut 7 ou 14, FORMAT.md dit la même valeur, E11 tient, la limite pile passe et le jour d'après est refusé, un vote postérieur au premier jour passe s'il est servi assez tard, les textes d'entrée et de réserve, le cas sans premier jour.
  - C27 : la marque, les bornes exactes des deux Assemblées, le cinquième (11 passent, 12 sont refusés), la note d'un sur trois.
  - C22 : les textes de 2022-2024 sont hors du compte.
  - C15 : groupe de la mauvaise législature, nom en double, ligne inutilisée, auteur d'une autre législature.
- **`jeu/tests/socle/textes.test.ts`** (tests avec base) : seul le nom du motif change, ligne 329. Je ne l'ai pas lancé, faute de base de test.
- **`jeu/textes/FORMAT.md`** :
  - partie 2 : le délai de C26 pour l'allongement ; une ligne de `groupes` par chambre et par législature ;
  - partie 3 : la marque, dans la ligne `scrutin` ;
  - partie 4 : comment nommer les groupes d'un texte de 2022-2024 ;
  - partie 7 : les lignes C15, C22, C26 et C27 réécrites, et l'outil `--premier-jour` ;
  - partie 10 : les nouvelles lectures, et D-197 ajouté aux décisions appliquées.

**Où se règle le délai.** C'est la constante `DELAI_DU_VOTE_AU_SERVICE = 14` dans `jeu/src/serveur/controles-textes.ts`, avec la ligne C26 de FORMAT.md. Un test refuse toute valeur autre que 7 ou 14, et vérifie que FORMAT.md dit la même.
- De 14 à 7 : on change ce seul nombre.
- De 7 à 14 ensuite : cela bloquerait tout import suivant si un texte déjà servi avait été voté 7 à 13 jours avant son service, car un texte ouvert ne change plus (C30). Je l'ai écrit dans le commentaire de la constante.

**La marque des textes de l'Assemblée précédente, à transmettre à Contenu**
- Dans le texte : `scrutin.legislature` vaut 16, et `lienScrutin` suit, en `…/dyn/16/scrutins/N` (C7 les recoupe déjà). Aucun champ nouveau : un champ obligatoire de plus aurait changé l'empreinte de chaque texte déjà servi, ce que C30 refuse. La date seule ne marque jamais un texte, et une date qui contredit la marque est refusée.
- Dans `groupes` : chaque groupe de la XVIe législature a sa propre ligne, avec `legislature` à 16, l'identifiant d'organe de cette législature, et son nom à la date du vote (du dépôt pour l'auteur).
- La clé à confirmer : `C27:Txx:<8 premiers signes de l'empreinte>:vote.date:assemblee-precedente`. La confirmer atteste :
  - le sort final (caducité, commission mixte paritaire, Conseil constitutionnel, abrogation) ;
  - les groupes sous leur nom à la date du vote ;
  - aucun candidat déclaré comme auteur ni porteur d'une raison ;
  - les conditions de fidélité de D-181, point 2 ;
  - aucun dossier des essais, sauf un texte repris pour un soir qui serait sinon vide (D-197, point 3) ;
  - un vote dont l'issue n'est pas restée connue du grand public.

**La ligne du vote : constats seulement, aucun mot changé**
- « Le {date}, à l'Assemblée nationale. » reste vrai pour un vote de 2022-2024.
- « Texte adopté. » et « C'était le vote définitif du Parlement. » sont vrais à leur date. Ils peuvent tromper si le texte est devenu caduc, a été censuré ou abrogé. C'est la vérification du sort final par Contenu.
- « député » ou « députée » n'est pas daté : ce titre se lit comme actuel, pour l'auteur comme pour la raison. La condition 2 de Juridique demande qu'il soit daté ; les mots reviennent à UX.
- Le nom du groupe affiché est celui de 2022-2024, vrai à cette date. Aucune promesse de récence n'apparaît à l'écran.

**Résultats**
- `textes-sans-base.test.ts` : 71 sur 71. Tous les tests sans base : 321 sur 321 (311 avant).
- `npm run typer` et `npm run typer:interface` : aucune erreur. `npm run controle` : OK.
- Vrai lot, par l'outil prévu, en comptes seuls, avec les deux premiers jours possibles (21 et 22 décembre) : 34 textes, OK, mêmes comptes qu'avant mes changements. 11 et 10 textes tenus pour servis. Aucun texte déjà servi n'est bloqué : pas besoin d'exemption.
- Pour dire franchement : j'ai aussi lancé un petit script de travail qui passe le vrai lot dans ces mêmes contrôles. Il n'affichait que les noms de motifs de C26 et C27 avec leur nombre, aucun contenu : aucun constat C26 ; deux votes de plus de 18 mois, déjà confirmés. Le script est dans `(scratchpad) backend-motifs-c27.ts`.

**Migration : non.** Seul le contenu du fichier JSON change ; le schéma de la base ne bouge pas.

**Décisions touchées**
- D-074, point 2, par D-197, point 2.
- D-080, point 4 : le cinquième se compte sur les textes de l'Assemblée actuelle. Sans texte de 2022-2024, rien ne change. L'autre lecture, sur le lot entier, tient en une ligne de code.
- D-080, point 1 : le retour au porteur au-delà de 31 mois est lu comme couvert, pour les textes de 2022-2024, par son oui de D-197.
- D-044, point 3 : les textes de 2022-2024 sortent de C22 ; leur égalité se mesure par la table de correspondance de Contenu.
- FORMAT.md, partie 4 : la règle du « nom actuel » du groupe ne vaut plus que pour l'Assemblée actuelle.
- E11 tient.

**Doutes**
1. Les dates de la XVIe législature (28 juin 2022, 9 juin 2024) sont de mémoire. Le site de l'Assemblée et son open data étaient en maintenance, et Légifrance est bloqué ici. Contenu doit les vérifier sur sa copie de l'open data.
2. Le changement de C15 et C22 dépasse le brief : Cohérence doit le voir.
3. Un vote de 2027 ne peut pas aller en réserve s'il date de moins de 14 jours avant le premier jour, puisque la réserve se compte depuis le premier jour. Il doit aller à un texte du jour plus lointain.
4. Sans premier jour, le jour de l'import sert pour tous les textes. C'est prudent, et c'est une lecture de Back-end. Un texte d'entrée servi avant le premier jour n'est pas couvert.
5. Les tests avec base n'ont pas tourné : pas de base de test, et le brief l'interdit.
6. `docs/etape-6/video-exemple-clivant.md` dit encore que le jeu ne sert que des votes de l'Assemblée actuelle. Ce n'est plus vrai ; je n'y ai pas touché.
7. Un dossier non suivi `jeu/textes/a-ne-pas-ouvrir/legislature-precedente/` est apparu dans l'état du dépôt. Ce n'est pas moi ; je ne l'ai pas ouvert. À ne pas commiter sans vérifier d'où il vient.
