# Vérification indépendante de fidélité, troisième passe · 13 fiches corrigées, 5 fiches nouvelles

*Vérificateur de fidélité (brief 1), 20 décembre 2026, nuit. État lu : `source/lot-source.json`, `lot-test.json` et `fiches.md` de 21h06. Portée : (1) les treize fiches corrigées après le second rapport (T01, T02, T03, T06, T07, T08, T09, T11, T12, T13, T16, T18, T20) : chaque correction est-elle appliquée, et les raisons entrées depuis sont-elles fidèles ; (2) les cinq fiches nouvelles (T15, T19, T21, T22, T23), en entier. T05 (à remplacer) n'est pas relue. Les dossiers `docs/essai/a-ne-pas-ouvrir*/` n'ont pas été ouverts. Rien n'est modifié dans le lot : ce rapport est le seul fichier écrit.*

## Verdict d'ensemble

**OK avec corrections : les treize fiches corrigées sont bonnes ; les cinq fiches nouvelles sont à corriger, quatre par une retouche, une sur le fond (T23). Aucune n'est à remplacer d'office ; T23 demande un arbitrage de l'équipe avant d'être servie.**

| Verdict | Fiches |
|---|---|
| OK, corrections appliquées | T01, T02, T03, T06, T07, T08, T09, T11, T12, T13, T16, T18, T20 |
| À corriger, simple retouche | T15, T19, T21, T22 |
| À corriger, sur le fond | T23 |
| À remplacer | aucune (T23 selon l'arbitrage, point 1 ci-dessous) |

## Les cinq points qui comptent le plus

1. **T23 : la mesure supprimée par l'amendement est revenue dans le texte final, que l'Assemblée a adopté.** L'amendement de suppression de l'article 2 est bien adopté le 16 juillet 2026 (60 contre 59), et l'article n'est pas rétabli avant le vote du 21 juillet : la seconde délibération ne porte que sur l'article 11 (compte rendu CRSANR5L17S2026E1N023, paragraphes 4166685 et 4166875). Mais la commission mixte paritaire a rétabli l'article 2 sous une forme adoucie : le délai « peut être abaissé à huit mois si l'intérêt supérieur de l'enfant le justifie », avec l'accueil de suppléance parentale (texte n° 3558, article 2 ; compte rendu CRSANR5L17S2027O1N093, paragraphe 4253037). L'Assemblée a adopté ce texte le 9 décembre 2026 (scrutin 10382, dossier DLR5L17N54372). La ligne du vote reste exacte mot pour mot (« Texte adopté. […] Le Sénat devait encore voter ce texte. »). Mais un joueur qui cherche trouvera une loi qui contient la mesure. C'est le même genre de cas que l'arbitrage (a) de l'équipe sur les budgets, en moins net. **À trancher par l'équipe : servir la fiche telle quelle, ou la remplacer.**
2. **T23 : la ligne 1 dit pour tous les enfants ce que l'article réserve aux moins de 3 ans.** L'article 2 ajoute : « Lorsque l'enfant est âgé de moins de trois ans à la date d'introduction de la requête, le délai […] est de six mois » (texte de la commission n° 3018). La fiche met « moins de 3 ans » en ligne 2, comme une conséquence, et non comme la condition.
3. **T23 r1 : un contresens d'un mot.** L'oratrice dit « chaque fois que possible » ; la raison écrit « dès que possible », qui veut dire « au plus vite ».
4. **T15 et T21 : la ligne 1 est au présent pour une règle qui n'existe plus.** Les deux lois sont promulguées (6 novembre 2025 ; 21 mai 2025). Quand le texte sera servi, le viol ne sera plus « aujourd'hui défini » par les quatre critères seuls, et l'on ne « peut » plus rayer des noms dans les petites communes : la règle nouvelle vaut depuis les élections municipales de 2026, l'échéance que visent les orateurs [3699840]. Un imparfait suffit.
5. **T19 r3 et T22 r3 : deux raisons disent un peu plus, ou autre chose, que l'orateur.** « Grandes entreprises » pour « entreprises de plus de cinquante salariés » (T19) ; « les outils pour prévenir les vols » pour « les outils de police administrative et judiciaire » (T22).

## Méthode et sources

- Scrutins : `contenu-dl-scrutins/x/json/VTANR5L17V{n}.json`. Comptes rendus : `contenu-dl-cr/x/xml/compteRendu/{id}.xml` ; les numéros entre crochets sont les identifiants des paragraphes. Dossiers : `contenu-dl-dossiers/x/json/dossierParlementaire/`. Acteurs et organes : `contenu-dl-amo/x/json/`. Amendements : archive de l'open data, lue avec `outils/amendement.py`.
- Textes de loi lus sur le site de l'Assemblée (`/dyn/docs/{référence}.raw`), comme des données : PIONANR5L17BTC1982 (T15), PIONANR5L17BTC3599 (T19), PIONANR5L17B1105 (T21), PIONANR5L17BTC2400 (T22), PRJLANR5L17BTC3018 et PRJLANR5L17BTC3558 (T23), PRJLANR5L17BTC3611 (T06, suite du texte). Page du dossier DLR5L17N53699 (T19, vote du Sénat).
- Mes scripts et sorties : dossier de travail, `fidelite3-outils/`, `fidelite3-sorties/`, `fidelite3-web/`. Tous lancés avec `python3 -I`, hors des dossiers de données.

**Contrôles passés sur les 23 fiches du lot (points 3 et 4 du brief), 92 raisons :**

- **92 extraits sur 92 mot pour mot** dans le compte rendu de la séance (apostrophes ramenées à l'apostrophe droite, saut de ligne rendu par une espace). Les cinq espaces manquantes du second rapport sont rétablies ou sans objet (T03 r3, T16 r3, T18 r1 : rétablies ; T01 r4 et T08 r2 : raisons remplacées).
- **92 orateurs sur 92** : chaque extrait est dans un paragraphe de l'orateur nommé.
- **92 votes personnels sur 92** dans le sens de la raison, au scrutin servi ; aucune mise au point ne touche un orateur retenu.
- **92 groupes sur 92** égaux au libellé de l'organe le jour de la séance.
- **92 extraits sur 92 placés avant le vote**, dans la même séance.
- `lot-test.json` porte bien les mêmes titres, lignes, votes, auteurs et raisons que la source, pour les 23 fiches. Seule différence : des apostrophes courbes dans 26 extraits de la source, redressées dans le lot. Sans effet.
- Longueurs : aucun titre au-delà de 60 signes, aucune ligne au-delà de 90, aucune raison au-delà de 110.

---

## Partie 1 · Les fiches corrigées : chaque correction du second rapport est appliquée

| Fiche | Corrections demandées | État |
|---|---|---|
| T01 | ligne 3 (part « climatique ») ; r4 remplacée | appliquées, avec les textes du rapport |
| T02 | ligne 3 (sujet rétabli) | appliquée |
| T03 | espace dans l'extrait de r3 ; ligne 3 précisée | appliquées |
| T06 | ligne 2 ; libellé de commission en entier ; titre laissé à UX | appliquées ; le titre reste à voir avec UX |
| T07 | suite `texte_retire` ; ligne 2 ; r4 | appliquées ; r4 est remplacée plutôt que retouchée (annotation), r2 aussi |
| T08 | auteur ; titre ; ligne 2 ; espace dans l'extrait de r2 | appliquées ; r2 est remplacée (annotation) |
| T09 | r3 sur les logements mal isolés ; note retirée | appliquées |
| T11 | ligne 2 (« quinze ans ou plus ») ; extrait de r2 allongé | appliquées |
| T12 | ligne 3 (« signé ni renouvelé ») | appliquée |
| T13 | ligne 2 (amélioration proposée) | appliquée |
| T16 | espace dans l'extrait de r3 ; r2 | appliquées |
| T18 | lignes 1 à 3 (« autoriser », sans obligation) ; espace dans l'extrait de r1 | appliquées |
| T20 | ligne 2 (sujet rétabli) | appliquée ; r2 est remplacée (annotation) |

**Les sept raisons nouvelles ou réécrites depuis le second rapport** (liste de `ETAT.md`) :

| Raison | Orateur, paragraphe | Fidélité |
|---|---|---|
| T01 r4 | Jean-Paul Mattei [4192221] | Fidèle. « pas ici » rend « gêné que nous ayons ce débat […] dans ce contexte ». |
| T07 r2 | Richard Ramos [3872793] | Fidèle. « croyaient en la France » rend « pensaient que la France était un grand pays ». L'extrait s'arrête avant l'attaque contre un groupe : bon choix. |
| T07 r4 | Marine Le Pen [3871198] | Fidèle. L'oratrice prête ce vœu à « la volonté du peuple » ; la raison le dit en son nom. Acceptable : elle le défend. |
| T08 r2 | Lisette Pollet [4127043] | Fidèle, presque mot pour mot. |
| T09 r3 | Stéphane Peu [4238236] | Fidèle ; texte du second rapport. |
| T16 r2 | Philippe Ballard [4045209] | Fidèle ; texte du second rapport : la raison décrit, elle ne pose plus une règle. |
| T20 r2 | Elsa Faucillon [4172623] | Fidèle, mot pour mot. Voir la remarque ci-dessous. |

**Trois remarques, sans changer le verdict.**

- **T20 r2 : « amendable » est un mot rare, et il ressemble à « amendement »**, que le jeu emploie à l'écran pour ce même vote. C'est le mot de l'oratrice. Si UX le juge obscur : « Chacun peut s'amender : c'est là-dessus qu'il faut travailler, même si c'est difficile à dire. » (94 signes). r1 et r2 disent maintenant presque la même chose (deux attendues voisines, permises).
- **T06 : la suite du texte confirme la fiche.** La commission mixte paritaire a gardé la suppression de l'article 16 bis (texte n° 3611 : « Article 16 bis (Supprimé) », accord du 11 décembre 2026).
- **T09 : le texte est revenu en nouvelle lecture le 15 décembre 2026** (compte rendu CRSANR5L17S2027O1N101). L'étape `navette` reste exacte à la date du vote.

**Notes de fiche devenues fausses** (elles ne vont pas au téléphone, mais elles tromperaient un successeur) : T01, note « Lignes » (« non dite ») et note « Objet » (elle décrit l'ancienne r4) ; T06, note « Lignes 1 et 2 » (« messagerie », « à vérifier ») ; T07, note « Lignes 1 et 2 » (« à vérifier ») ; T08, note « Objet » (« L'auteur suit le titre du scrutin », « à trancher »), contredite par la note « Auteur » ; T12, note « Lignes » (« à vérifier […] avant scellement ») ; T13, note « r4 » (elle cite une ligne 2 qui n'existe plus) ; T16, note « Dépôt » (« à vérifier »). À nettoyer.

**Adversaire, pour les fiches dont l'équilibre a changé.**
- T01. Le « contre » n'a plus d'anecdote hors sujet ; r4 renvoie le débat à plus tard, ce qui peut sembler une esquive. **Tient faiblement** : c'est une inattendue pratique, en miroir de r2.
- T07. Le « pour » a deux raisons de cœur, le « contre » un chiffre et un rappel à la règle. **Tient faiblement** : c'est le débat tel qu'il a eu lieu, et les quatre raisons se lisent seules.
- T08. r1 et r2 emploient toutes deux « donner la mort ». **Ne tient pas** : deux attendues voisines, de deux groupes éloignés.
- T20. Le « pour » dit deux fois la même idée, le « contre » en a deux. **Tient un peu**, comme au second rapport.

---

## Partie 2 · Les fiches nouvelles

### T15 · Inscrire le consentement dans la définition du viol — à corriger (retouche)

1. **Ligne 1 : le présent est devenu faux.** La loi est promulguée depuis le 6 novembre 2025 (dossier DLR5L17N51349). Correction (78 signes) : « Le viol était défini par la violence, la contrainte, la menace ou la surprise. »
2. **Ligne 3 : il manque « seul ».** Le texte dit que le consentement « ne peut être déduit du seul silence ou de la seule absence de réaction de la victime » (texte n° 1982, article premier). Correction (87 signes) : « Le consentement devrait être libre et éclairé ; le silence seul ne vaudrait pas accord. »
3. **r1, léger.** L'oratrice dit qu'il a fallu des siècles « pour que nous admettions le principe du consentement », pas pour l'inscrire dans le droit pénal [3854136]. Correction (108 signes) : « Le droit pénal évolue avec la société : il aura fallu des siècles pour admettre le principe du consentement. »
4. À savoir : le texte garde les quatre critères (« Il n'y a pas de consentement si l'acte […] est commis avec violence, contrainte, menace ou surprise »). La fiche ne dit pas le contraire ; la ligne 1 à l'imparfait ne doit pas laisser croire qu'ils disparaissent. La correction proposée tient.
5. Confirmé : ligne 2 (« tout acte sexuel non consenti », article 222-22) ; r2 [3854106], r3 [3854085] et r4 [3854066] fidèles ; auteure première nommée, Écologiste et Social au dépôt du 21 janvier 2025 ; commission des lois ; adopté 155 contre 31 sur le texte de la commission mixte paritaire ; le Sénat a voté le 29 octobre 2025, donc après : `navette` exact.

**Adversaire.** Le « pour » a un chiffre fort (73 % de plaintes classées), le « contre » une raison de droit que le camp d'en face juge fausse et une formule générale. **Tient faiblement** : r4 est l'objection la plus sérieuse du débat, et elle est rendue sans l'affaiblir.

### T19 · Débloquer jusqu'à 7 500 euros d'épargne salariale — à corriger (retouche)

1. **r3 : « grandes entreprises » durcit le propos.** L'oratrice dit : « Aux salariés des entreprises de plus de cinquante salariés […]. En réalité, essentiellement aux cadres » [4259602]. Une entreprise de soixante salariés n'est pas une grande entreprise. Correction (107 signes) : « Cela profite aux salariés des entreprises de plus de cinquante salariés, surtout aux cadres : un privilège. »
2. **Ligne 1, précision.** Ces primes ne sont pas toujours placées : le salarié peut les toucher. Ce sont les sommes placées qui sont bloquées, cinq ans (« l'indisponibilité de cinq ans », rapporteure, [4258754]). Plus exact (90 signes) : « Les primes d'intéressement et de participation placées sur un plan sont bloquées cinq ans. »
3. Confirmé par le texte n° 3599 : plafond de 7 500 euros net (article premier, III) ; une seule fois, pendant un an à compter de la promulgation (II) ; naissance ou adoption d'un enfant, dès le premier (article 2 bis). Le texte exige que la somme serve à acheter des biens ou des services (I) : non dit, sans tromper.
4. Confirmé : r1 [4258931], r2 [4259451] et r4 [4258918] fidèles. r1 et r4 viennent de la motion de rejet préalable, même séance, même texte : permis (A.7, point 8).
5. **Vote : `navette` exact, preuve à l'appui.** L'Assemblée adopte le 15 décembre 2026 le texte de la commission mixte paritaire, modifié par un amendement de rédaction [4259650]. Le Sénat l'adopte le 17 décembre 2026 (page du dossier sur le site de l'Assemblée). Adopté 325 contre 159.
6. Auteur : Olivier Rietmann, premier des trois sénateurs nommés, groupe Les Républicains du Sénat au dépôt du 29 janvier 2026 (organe PO286005, mandat du 5 octobre 2020 au 30 septembre 2026). Exact.

**Adversaire.** « le fruit de leur travail » (r1) et « un privilège » (r3) sont deux mots forts, un par côté ; les deux inattendues se répondent. **Ne tient pas.**

### T21 · Listes paritaires même dans les plus petites communes — à corriger (retouche)

1. **Ligne 1 : le présent est devenu faux.** La loi est promulguée depuis le 21 mai 2025 ; elle vaut depuis les élections municipales de 2026, l'échéance que visent les orateurs [3699840]. Correction (90 signes) : « Dans les communes de moins de 1 000 habitants, on pouvait rayer des noms sur son bulletin. »
2. **Réponse au doute sur r3.** L'orateur dit bien les deux phrases : changer les mentalités « en deux ans seulement de travaux parlementaires : c'est trop court », puis « l'habitude du panachage est si ancrée que de nombreux bulletins seront déclarés nuls » [3699462]. Le lien de cause entre les deux est de la fiche ; il ne trahit pas le propos. La raison est fidèle. Le risque est ailleurs : l'orateur dit lui-même que l'enjeu n'est pas de garder une loi centenaire. Si l'annotation ne lit pas « tradition », la fiche n'a pas d'autre raison « contre » de ce pôle parmi les orateurs relus.
3. Confirmé par le texte n° 1105 : scrutin de liste étendu aux communes de moins de 1 000 habitants (article L. 252 réécrit) ; liste « réputée complète si elle compte jusqu'à deux candidats de moins que l'effectif » (ligne 3, mot pour mot).
4. Confirmé : r1 [3699654], r2 [3699840] et r4 [3700440] fidèles ; les seuils cités par r2 sont ceux de l'orateur. Adopté 206 contre 181 ; deuxième lecture, sans modification : `definitif` exact (permis pour un texte entier). Conseil constitutionnel le 15 mai 2025, promulgation le 21 mai 2025.
5. Auteure : seule nommée au dépôt du 19 octobre 2021 (texte n° 4587, 15e législature) ; groupe au dépôt : Mouvement Démocrate (MoDem) et Démocrates apparentés (organe PO774834, mandat du 24 septembre 2020 au 21 juin 2022). Exact. À savoir pour UX : le texte voté en 2025 a été largement réécrit par le Sénat.

**Adversaire.** r1 range les opposants du côté des « préjugés d'un autre temps », et r3 semble l'admettre en parlant de « mentalités » à changer. Le « contre » paraît le camp du retard. **Tient un peu** : les deux phrases sont fidèles, et r4 donne au « contre » une raison pratique solide.

### T22 · Supprimer l'analyse automatique des vidéos dans les magasins — à corriger (retouche)

1. **r3 : la raison change l'objet de la phrase.** L'oratrice dit : « face à des menaces qui évoluent, les outils de police administrative et judiciaire doivent se moderniser » [4006594]. « les outils pour prévenir les vols » n'est pas dans l'extrait. Correction (84 signes) : « Les menaces évoluent : les outils pour y faire face doivent se moderniser eux aussi. »
2. **Ligne 2 : trois mots qui rassurent, aucun qui inquiète.** « un essai », « les vols », « sans reconnaissance faciale » : c'est la présentation des partisans. L'essai durerait jusqu'au 31 décembre 2031 (texte n° 2400, II). Le dire rééquilibre (88 signes) : « Ce serait un essai jusqu'à fin 2031, pour repérer les vols, sans reconnaissance faciale. »
3. **Titre : il laisse croire que cette analyse existe déjà** (même remarque que pour T08 au second rapport). Proposition, toujours en « Supprimer » (60 signes) : « Supprimer l'essai d'analyse automatique de vidéos en magasin ». À voir avec UX.
4. **r1, léger.** « par un logiciel » n'est pas dans l'extrait. Plus sûr (80 signes) : « On doit pouvoir faire ses courses ou aller chez le coiffeur sans être surveillé. »
5. À savoir, r2 : « n'est pas au point » est un mot de la fiche ; l'orateur dit que « la démonstration est très loin d'être probante » [4006755], puis cite le rapport. Acceptable.
6. Confirmé par le texte n° 2400 : traitement des images des caméras « à la seule fin de prévenir le vol », dans les lieux ouverts au public exposés au vol ; aucune reconnaissance faciale (V). r4 [4006694] fidèle. Amendement n° 1, premier signataire Jean-François Coulomme, La France insoumise - Nouveau Front Populaire, déposé le 29 janvier 2026 ; rejeté 30 contre 83 ; étape `aucune`. Le titre du scrutin dit « article premier » pour l'article unique : sans effet.

**Adversaire.** Le résumé parle comme le rapporteur, et r4 donne au « contre » un chiffre que r2 n'égale pas. **Tient** tant que la ligne 2 n'a pas sa date.

### T23 · Supprimer le délai réduit pour déclarer un enfant délaissé — à corriger (fond) ; à trancher par l'équipe

1. **Suite du texte : voir le point 1 du début.** Rien à changer aux champs du vote (amendement, adopté, `navette`, suite `null` : exacts). C'est la décision de servir qui est à prendre.
2. **Lignes 1 et 2 : la condition d'âge est mal placée, et « serait déclaré » est trop fort** (point 2 du début). Le délai de six mois ne vaut que pour un enfant de moins de 3 ans ; c'est un délai avant de pouvoir saisir le juge, pas une déclaration automatique. Corrections :
   - ligne 1 (86 signes) : « Un enfant de moins de 3 ans sans lien avec ses parents pourrait être déclaré délaissé. »
   - ligne 2 (89 signes) : « Il suffirait de six mois, et non d'un an. Il pourrait être proposé plus tôt à l'adoption. »
3. **r1 : « dès que possible » est un contresens** (point 3 du début). L'extrait dit « préserver, chaque fois que possible, le lien entre l'enfant et sa famille » [4161669]. Correction (108 signes) : « Il faut d'abord aider les parents et garder, chaque fois que possible, le lien entre l'enfant et sa famille. »
4. **L'article 2 porte deux autres mesures, que la fiche ne dit pas.** L'accueil de suppléance parentale, dans une famille agréée pour l'adoption (la note de la fiche le sait). Et l'adoption simple prononcée malgré le refus des parents, si le tribunal juge ce refus abusif (III de l'article ; la note ne le dit pas). Les orateurs en parlent ([4161674], [4162276]). Les lignes proposées tiennent sans elles, mais la note « Lignes 1 et 2 » doit les nommer toutes les deux.
5. À savoir, r4 : « pupille de l'État » est un terme que peu de joueurs connaissent ; l'oratrice dit « pupille ». À voir avec UX. La raison est fidèle [4162046] (« plus de vingt fois », rendu par « vingt essais » : à écrire « plus de vingt essais » si la place le permet).
6. Confirmé : r2 [4161674] et r3 [4162057] fidèles. Amendement n° 181, première signataire Fatiha Keloua Hachi, Socialistes et apparentés au dépôt du 8 juillet 2026 et au vote ; commission spéciale (organe PO883517) ; adopté 60 contre 59, 32 abstentions ; texte adopté le 21 juillet 2026 puis transmis au Sénat.

**Adversaire.** Le résumé ne garde de l'article que la mesure la plus dure à défendre (un délai coupé en deux), dite sans sa limite d'âge ; les deux raisons « contre » sont des récits, les deux « pour » des principes. **Tient** tant que les lignes 1 et 2 ne sont pas corrigées.

---

## Bilan

**Ce qui est solide.** Les 92 extraits, orateurs, votes et groupes. Les votes des cinq fiches nouvelles : objet, issue, date, étape, suite, auteur, groupe au dépôt, date de dépôt, commission. Toutes les corrections du second rapport, et les sept raisons nouvelles ou réécrites depuis. Ne pas y retoucher.

**Ce qui pèche, par ordre d'importance.**
1. **T23** : une décision à prendre (la mesure supprimée est revenue dans le texte final), une ligne inexacte sur l'âge, un contresens dans r1.
2. **Deux lignes au présent pour des lois déjà en vigueur** : T15 et T21.
3. **Trois raisons à resserrer sur les mots de l'orateur** : T19 r3, T22 r3, T15 r1 ; deux retouches légères : T22 r1, T23 r4.
4. **Un résumé qui penche** : T22, ligne 2 ; et un mot qui manque : T15, ligne 3.

**Pour la suite de l'écriture.**
- Pour tout amendement adopté, regarder aussi ce que le texte est devenu **à la fin de la navette**, quand elle est finie, et pas seulement dans la même lecture. Sur les amendements adoptés du lot, c'est fait pour T06 (suppression gardée) et T23 (mesure rétablie) ; T10 et T16 restent à regarder.
- Pour une loi déjà promulguée, la ligne qui décrit la règle d'avant s'écrit à l'imparfait.
- Une raison réécrite garde le sujet de la phrase de l'orateur.

**Constats hors fidélité, pour l'orchestrateur.**
- Mêmes orateurs plusieurs fois : Hervé Saulignac deux jours de suite (T21 au jour 18, T22 au jour 19) ; Olivier Fayssat trois fois (T12, T13, T22) ; Elsa Faucillon (T07, T20) ; Nicole Dubré-Chirat (T02, T12) ; Sophie Taillé-Polian (T04, T16) ; Constance de Pélichy (T12, T18, et auteure de T02) ; Patrick Hetzel (raison en T02, auteur de T08). Dans T23, l'auteure de l'amendement porte aussi r1 ; rien n'en paraît avant 18h.
- Le titre de T06 attend toujours UX ; celui de T22 pose la même question que ceux de T08 et T20.

**Non vérifié.** Le côté et le pôle des raisons, et la tension des textes (annotation à l'aveugle), sauf le risque signalé en T21 r3 ; le recoupement avec les essais ; les contrôles du lot (C19 à C25) ; la fiche T05, à remplacer ; la fiche en attente (scrutin 7260) ; le sort final des textes de T10 et T16.
