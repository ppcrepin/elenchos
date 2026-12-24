# La fiche arrêtée de la vidéo des loyers (Contenu)

*Arrêtée le 23 décembre 2026, d'après la fiche révisée (`rapports/video-loyers-fiche-revisee.md`), la seconde passe de fidélité (`rapports/video-loyers-fidelite-2.md`, corrections 1 à 10), la seconde lecture à l'aveugle (`rapports/video-loyers-aveugle-2.md`) et l'avis de Juridique (`rapports/video-loyers-juridique.md`). Les choix de l'orchestrateur sont appliqués tels quels. Elle a ensuite passé les relectures de la version finale : Cohérence (`rapports/video-loyers-coherence.md`, corrections appliquées), la fidélité (`rapports/video-loyers-fidelite-3.md`, fidèle) et la lecture à l'aveugle (`rapports/video-loyers-aveugle-3.md`). Les lignes 2 et 3 sont nouvelles (partie 2). Le texte de la vidéo est recopié mot pour mot dans `jeu/outils/video/ecrans-video.ts`, qui calcule la phrase du jour, la ligne du vote et la ligne du cercle avec les règles du jeu.*

*Mise à jour du 24 décembre 2026, pour la version avec la barre de l'avis du cercle (D-130 point 4 ; `rapports/video-barre-construit.md`). La vidéo dure 69,80 s. De 50,0 à 58,0 s, juste après la carte, la barre passe seule. Les lignes marquées « 24 décembre » ci-dessous sont mises à jour ; le reste de la fiche ne change pas. Relectures : Direction artistique (`rapports/video-barre-da.md`), Cohérence (`rapports/video-barre-coherence.md`), Juridique (`rapports/video-barre-juridique.md`). Cette mise à jour de la fiche est relue par le Vérificateur (`rapports/video-barre-verificateur.md`).*

*Deuxième version, même jour (D-133 point 3 ; `rapports/video-barre-2-construit.md`) : le cercle penche vers Favorable. Les lignes marquées « deuxième version » sont mises à jour. Relectures : Direction artistique (`rapports/video-barre-2-da.md`), Juridique (`rapports/video-barre-2-juridique.md`) et Cohérence (`rapports/video-barre-2-coherence.md`), puis le Vérificateur (`rapports/video-barre-2-verificateur.md`). Un seul Très favorable reste : avec deux, le mot serait aussi « Favorable » (D-134), mais le trait tomberait à la jointure de deux morceaux.*

*Troisième version, même jour (D-135, demandée par le porteur) : la légende « Chaque jour, un vrai texte / de l'Assemblée. » devient « Chaque jour, / une proposition de loi. » ; le cercle compte huit réponses, et la barre a ses cinq nuances. Les lignes marquées « troisième version » sont mises à jour. Relectures : Direction artistique (`rapports/video-barre-3-da.md`), Cohérence (`rapports/video-barre-3-coherence.md`), Juridique (`rapports/video-barre-3-juridique.md`) et le Vérificateur (`rapports/video-barre-3-verificateur.md`).*

*Les noms des orateurs figurent ici pour le registre et les vérifications. Aucun n'apparaît dans la vidéo.*

## 1. Ce que montre la vidéo

**Titre** : « Prolonger de deux ans l'encadrement des loyers » (46 signes).

**Lignes** :
1. « À Paris, Lyon ou Lille, le loyer d'un nouveau bail resterait plafonné jusqu'en 2028. » (84 signes)
2. « Les villes concernées resteraient les mêmes ; chacune pourrait demander à en sortir. » (84)
3. « Partout en France, les loyers seraient à déclarer aux impôts dès 2027, au lieu de 2029. » (87)

**Tension et sens** (hors écran) : l'État ou le privé (EP). « Favorable » sert l'État (sens 0).

**Raisons**, dans l'ordre d'affichage :
1. « Tant que les loyers restent élevés, la loi doit les contrôler. » (62 signes, 11 mots). Pour, pôle l'État, attendue.
2. « Mieux vaut deux ans de plus qu'un arrêt sec, sans transition. » (61 signes, 11 mots). Pour, sans pôle, inattendue.
3. « Le propriétaire est un épargnant, et sans rendement il vend. » (60 signes, 10 mots). Contre, pôle le privé, attendue.
4. « Il manque des logements : il faut en construire, pas plafonner les loyers. » (74 signes, 12 mots). Contre, sans pôle, inattendue.

**Le cercle inventé** (prénoms et réponses inventés) :

| Qui | Avis | Raison | Où on le voit |
|---|---|---|---|
| Toi | Favorable | 1 | Écrans Répondre et Raison, puis la phrase du jour |
| Inès | Très favorable | 2 | Carte 1 de Deviner, révélée à 18h (« C'était Inès. ») |
| Carte 2 (Marie ou Hugo) | Défavorable | 3 | Carte 2 de Deviner |
| Carte 3 (l'autre) | Favorable (*deuxième version* ; Très défavorable dans la première) | cachée (l'outil ne la montre pas ; ce serait une raison « pour » ; la 4 dans la première) | Carte 3 de Deviner : « Favorable · raison cachée » |
| Quatre proches sans carte (*troisième version*) | Très défavorable, Neutre, Favorable, Très favorable | aucune raison montrée | La barre seulement |

*24 décembre* : la barre de l'avis du cercle montre aussi les quatre avis, de 50,0 à 58,0 s : un morceau par position, long selon le nombre de proches. Dans la deuxième version, trois morceaux pour quatre personnes.

*24 décembre, deuxième version (D-133 point 3, demandée par le porteur ; `rapports/video-barre-2-construit.md`)* : la carte 3 passe de « Très défavorable » à « Favorable ». Elle affiche « Favorable · raison cachée » dans Deviner (29,40 à 38,88 s). Sa raison reste cachée : l'outil ne la montre pas ; ce serait une raison « pour ». Les quatre avis deviennent (4, 5, 2, 4). Les comptes sont [0, 1, 0, 2, 1], et le milieu est Favorable : la barre a trois morceaux, un quart Défavorable, la moitié Favorable, un quart Très favorable, et « Favorable » s'écrit seul sous le trait. Calculé par `avisDuCercle`. Avec ce cercle, la ligne du cercle serait « Ton cercle aussi l'aurait adopté. » (D-130 point 3, texte adopté) ; elle n'est toujours pas dans la vidéo. L'outil, lui, calcule encore « Ton cercle, lui, l'aurait adopté. » : « aussi » n'est pas construit dans le jeu (`rapports/video-barre-2-construit.md`, limite 5). Cette ligne reste hors de la vidéo.

*24 décembre, troisième version (D-135)* : le cercle compte huit réponses, les quatre ci-dessus et quatre proches qui ne sont sur aucune carte (Très défavorable, Neutre, Favorable, Très favorable). Les huit avis sont (4, 5, 2, 4, 1, 3, 4, 5). Les comptes sont [1, 1, 1, 3, 2]. Les deux réponses du milieu sont Favorable : la barre a ses cinq morceaux, le trait tombe dans le morceau Favorable (x 540, dans 447–728), et « Favorable » s'écrit dessous. *Raccourci de la vidéo* : dans le jeu, Deviner proposerait les visages des sept autres membres ; la vidéo en garde trois (Marie, Hugo, Inès), pour rester lisible. La légende « Chaque jour, une proposition de loi. » est exacte pour ce texte, déposé par un député (partie 5), mais c'est un raccourci pour le jeu, qui sert aussi des projets de loi et d'autres scrutins (`docs/projet.md` §8).

*Écart à la fiche révisée* : elle mettait la raison 4 sur la carte 2 et cachait la 3. La nouvelle raison 4 (74 signes) prend trois lignes sur la carte, et la carte 3 passe alors en partie sous « Valider ». Les deux raisons ont donc été échangées. L'avis du cercle ne dépend que des avis : il ne change pas.

**Phrase du jour de « Toi »**, calculée par `phraseDuJour` (Favorable, raison 1, pôle l'État) : « Aujourd'hui, tu as fait passer l'État avant le privé. ». Si la raison 1 se lisait sans pôle, elle deviendrait « Aujourd'hui, tu as penché vers l'État. ».

**Ligne du cercle**, calculée par `avisDuCercle` sur les quatre avis (4, 5, 2, 1) : « Ton cercle, lui, était partagé. ». Comptes [1, 1, 0, 1, 1], milieu entre Défavorable et Favorable. Avec Toi et Inès favorables, « rejeté » est impossible. *24 décembre* : la barre et « entre Défavorable et Favorable » sont désormais à l'écran (50,0 à 58,0 s). La phrase « Ton cercle, lui, était partagé. » n'y est toujours pas (D-130 point 4) ; avec « aussi » (D-130 point 3), elle ne changerait pas, puisque le cercle est partagé. « le milieu du cercle » et « entre … et … » sont écrits dans `ecrans-video.ts`, d'après D-130 point 1, en attendant que le jeu les ait ; la répartition reste calculée par `avisDuCercle`. *24 décembre, deuxième version (D-133 point 3)* : ce paragraphe décrit la première version, qui n'est pas envoyée. Dans la deuxième, les avis sont (4, 5, 2, 4), le milieu est Favorable, et « Favorable » est seul sous le trait : « entre Défavorable et Favorable » n'est plus à l'écran, et D-133 point 1 le remplace par « Neutre » dans le jeu. « Favorable » vient des textes de l'application ; seul « le milieu du cercle » reste écrit dans `ecrans-video.ts`. La ligne serait « Ton cercle aussi l'aurait adopté. » (D-130 point 3) ; elle n'est toujours pas dans la vidéo.

**Ligne du vote**, calculée par `voteAffiche` : « Texte adopté. », puis « Le 19 novembre 2026. C'était le vote définitif du Parlement. ». C'est le scrutin n° 10062 sur l'ensemble (148 pour, 95 contre, 4 abstentions).

**Mentions de Juridique**, adaptées par l'équipe (décidé par délégation, D-102 ; `rapports/video-loyers-coherence.md`, corrections 2 et 8) :
- « Adopté définitivement le 19 novembre 2026 · Scrutin n° 10062 », puis « Source : Assemblée nationale », en deux lignes, sur les plans du texte. Elle dit l'issue du vote, faute de plan du vote ;
- « Proches et réponses inventés. », dans l'étiquette, de la première réponse de « Toi » (toucher sur « Favorable », 9,67 s) jusqu'à la fin de la barre de l'avis du cercle, avec laquelle elle sort (57,75 → 58,00 s), soit environ 48 s, portrait et table du lendemain compris. Règle : elle reste tant qu'une réponse inventée est à l'écran, et ne sort jamais avant la barre. Sur le premier plan du texte, avant cette réponse, elle reste cachée. *24 décembre* : confirmé par Juridique (`rapports/video-barre-juridique.md` ; D-103 point 3, D-130 point 6, D-132 point 1). Elle ne suit plus le téléphone à sa sortie.

La mention 1 de Juridique n'est pas reprise mot pour mot : les deux lignes de l'application en tiennent lieu. La mention 2 passe du plan du vote aux plans du texte. Lectures de l'équipe, confirmées par Juridique le 23 décembre (`rapports/video-loyers-juridique-mentions.md`) : la mention du haut ne doit jamais disparaître des plans du texte.

**Mentions de l'application, visibles sur l'écran du texte** : « Un vrai texte de l'Assemblée nationale · auteur masqué » et « Résumé et raisons rédigés avec une IA, d'après le texte et les débats. ».

**Ce qui n'est pas dans les 69,80 s** (*24 décembre* ; 61,80 s avant la barre) : la ligne du vote et la ligne du cercle. Ces deux lignes sont calculées et gardées dans les écrans « 9-vote » de l'outil, mais le plan du vote n'est plus dans la vidéo depuis sa version 2. La barre de l'avis du cercle, elle, y est. L'issue du vote est dite dans la mention du scrutin.

## 2. Les lignes et leurs appuis

### Ligne 1

« À Paris, Lyon ou Lille, le loyer d'un nouveau bail resterait plafonné jusqu'en 2028. »
- **Durée** : article 1er, I, A du texte adopté n° 368 (« huit » devient « dix »). Le rapport n° 3432 dit « jusqu'en novembre 2028 ». L'échéance réelle est le 23 novembre 2028. « Jusqu'en 2028 » est exact ; « fin 2028 » ne l'était pas.
- **Champ** : rapport n° 3432, François Jolivet en commission : l'encadrement vaut pour les nouveaux baux, « ce qui inclut les baux renouvelés, et non […] ceux qui sont reconduits tacitement ». Stéphane Peu, § 4233582 : « les nouveaux baux signés […] échapperont au plafonnement ». Pour un bail en cours, la hausse annuelle suit l'indice de référence des loyers.
- **Simplification assumée** : le plafond ne vaut que pour le parc privé, il admet un complément de loyer, et certaines résidences en sont exemptées.

### Ligne 2

« Les villes concernées resteraient les mêmes ; chacune pourrait demander à en sortir. » (84 signes)

Elle remplace « Seulement là où c'est déjà le cas, et une ville pourrait demander à en sortir plus tôt. ». La lecture à l'aveugle y voyait la ligne qui oriente le plus vers le « pour » : deux assurances de suite, portées par « Seulement » et « plus tôt ».

| Mots | Pourquoi | Appui |
|---|---|---|
| « Les villes concernées » | Renvoie aux villes de la ligne 1, avec le mot courant. La loi dit « commune » et « territoire ». | Article 1er, I bis |
| « resteraient les mêmes » | Dit le fait sans adverbe : ni « seulement », ni « déjà ». Conditionnel, comme « resterait » à la ligne 1. | Le ministre, § 4232144 : « uniquement dans les territoires où elle est déjà appliquée » ; Patricia Maussion, § 4232547 : « à périmètre constant, sans rouvrir de candidatures » |
| « ; » | Relie deux mesures du même article (I, A et I, B). | — |
| « chacune » | Le droit de sortie appartient à chaque commune, seule. | I bis, second alinéa : « Une commune peut également demander la fin du dispositif, sur tout ou partie de son territoire » |
| « pourrait demander » | C'est une demande adressée au ministre, pas une décision de la ville. | I bis : « elle en informe le ministre chargé du logement » |
| « à en sortir » | « La fin du dispositif » sur son territoire, en mots simples. | I bis |
| « plus tôt », retiré | Redondant : après 2028, le plafond s'arrête de toute façon. C'était l'une des deux assurances relevées par la lecture à l'aveugle. | — |

*Limite* : le I bis donne aussi à l'intercommunalité qui a demandé le dispositif le droit d'y mettre fin, et à chaque commune celui de le garder. La ligne n'en dit rien. Le droit de sortie reste, par nature, une souplesse du texte : c'est sa mesure nouvelle, on ne peut pas l'ôter sans trahir le texte. Relue par la fidélité (fidèle) et à l'aveugle (« léger frottement » entre « resteraient les mêmes » et « chacune pourrait demander à en sortir »), sans correction.

### Ligne 3

« Partout en France, les loyers seraient à déclarer aux impôts dès 2027, au lieu de 2029. » (87 signes)

Elle remplace « Tout propriétaire devrait déclarer ses loyers aux impôts dès 2027, au lieu de 2029. ». La lecture à l'aveugle y voyait une légère pente vers le « contre » (« Tout propriétaire », « aux impôts »). Elle relevait aussi une contradiction apparente avec l'ancienne ligne 2 : partout, ou seulement dans les villes encadrées ?

| Mots | Pourquoi | Appui |
|---|---|---|
| « Partout en France » | Lève la contradiction : la ligne 2 parle des villes encadrées, la ligne 3 d'une mesure nationale. | Article 1496 ter du code général des impôts, sans aucune limite de territoire ; Olivier Fayssat, § 4233589 : la déclaration « ne concernerait pas seulement les communes soumises à l'encadrement » |
| « les loyers » | Le sujet est la chose déclarée, plus la personne visée : « Tout propriétaire […] ses loyers » évoquait un contrôle de chacun. | Article 2, I : le « montant hors charges locatives » du loyer |
| « seraient à déclarer » | Dit l'obligation sans « devrait », qui pèse sur une personne. Conditionnel, comme les lignes 1 et 2. | Article 1496 ter : les propriétaires des locaux loués « sont tenus de déclarer à l'administration » le « montant du loyer » ; rapport n° 3432 : la déclaration « ne deviendra obligatoire qu'à compter du 1er janvier 2029 » ; elle n'est aujourd'hui « renseignée » que « pour 65 % des biens loués » |
| « aux impôts » | L'administration fiscale, en mot courant. « Au fisc » est plus chargé ; « à l'administration fiscale » ferait passer la ligne au-dessus de 90 signes. Gardé : c'est le fait lui-même. | Code général des impôts ; livre des procédures fiscales (article 2, II) |
| « dès 2027, au lieu de 2029 » | Le contenu de la mesure : la date avance de deux ans, et l'obligation vaut chaque année à partir de 2027. « Dès » est aussi le mot d'un opposant, Olivier Fayssat : « rendue obligatoire dès 2027, soit deux ans plus tôt que prévu ». | Loi n° 2026-1072 du 21 novembre 2026, article 2, III (« 2029 » devient « 2027 » dans la loi de finances pour 2020, article 146, X, A) et V (entrée en vigueur au 1er janvier 2027) |

*Variante plus neutre, plus lourde, non retenue* : « Partout en France, les loyers seraient déclarés aux impôts à partir de 2027, et non 2029. » (89 signes). « Dès » souligne un peu l'accélération ; « à partir de » non, mais « seraient déclarés » dit moins l'obligation. La fidélité recommande de garder la ligne telle quelle, et déconseille « en 2027 », qui se lirait comme une seule année.

*Limites* : l'article 1496 ter est lu dans sa rédaction de 2019 (loi de finances pour 2020, article 52, sur le site de l'Assemblée), pas dans sa version en vigueur. Il n'exclut ni le parc social (ses loyers sont seulement écartés du calcul des tarifs) ni l'outre-mer ; une exception ajoutée depuis 2020 n'est pas exclue, mais jugée peu probable par la fidélité. Les collectivités à fiscalité propre, comme la Polynésie française ou la Nouvelle-Calédonie, ne relèvent pas du code : cela vient de la mémoire du vérificateur, sans source lue, et reste sans portée pour un résumé en trois lignes. La lecture à l'aveugle trouve cette ligne la plus obscure des trois (qui déclare, et pourquoi ?), et « aux impôts » et « dès 2027 » très légèrement défavorables.

## 3. Les raisons et leurs orateurs (registre)

Quatre groupes différents, deux « pour » et deux « contre ». Pour les raisons inattendues, voir la partie 7.

1. **Valérie Létard**, Libertés, Indépendants, Outre-mer et Territoires (PA227089).
   - Membre du groupe depuis le 8 novembre 2025. Vote pour aux scrutins n° 10062 et n° 10055, sans délégation.
   - Extrait, § 4234259, séance n° 069, explication de vote : « Comment faire tant que les loyers restent élevés et ne diminuent pas ? […] en attendant que le marché se détende et que les loyers baissent, nous avons besoin d'une disposition intermédiaire, d'une solution pour éviter que de trop nombreux ménages se retrouvent en situation d'endettement, voire d'expulsion, faute d'un contrôle des loyers. »
   - La formule est littérale : « tant que les loyers restent élevés » (le « si » de la fiche révisée est retiré). Le « Tant que » porte le caractère provisoire de sa position ; la raison ne lui fait pas dire que le contrôle est la bonne solution de fond.
   - Parti : rattachée à l'UDI pour le financement des partis. D'après sa déclaration d'intérêts du 1er décembre 2025, lue par un résumé de recherche (Juridique), elle préside la fédération du Nord de l'UDI depuis novembre 2021. C'est une fonction locale dans un parti, pas la direction d'un parti : Juridique la garde. Elle n'est ni candidate, ni présidente de groupe, ni autrice ou cosignataire du texte. Ancienne ministre du logement, jusqu'au 9 septembre 2025.
2. **Patricia Maussion**, apparentée au groupe Les Démocrates. Vote pour aux deux scrutins.
   - Extrait, § 4232547 : « Sans ce texte, l'encadrement des loyers prendrait fin de manière sèche, sans transition. » et « il vise à le prolonger de deux ans à périmètre constant ».
3. **Frédéric Falcon**, Rassemblement National. Vote contre au n° 10062 ; absent au n° 10055.
   - Extrait, § 4233610 : « Ce n'est pas un spéculateur, chers collègues de gauche, c'est un épargnant. […] et maintenant l'encadrement des loyers, qui réduit la rentabilité à rien. Puis l'on s'étonne qu'il vende ».
   - Juridique le garde : il soutient une candidate, mais n'est lui-même ni candidat ni chef de parti, et l'extrait ne dit rien de la campagne.
4. **Emeline Rey-Rinchet**, apparentée au groupe Droite Républicaine depuis le 22 avril 2026. Vote contre aux deux scrutins.
   - Extraits : § 4234231, première explication de vote, au nom du groupe : « la crise du logement est avant tout une crise de l'offre. […] plutôt que de construire davantage et d'encourager l'investissement locatif, on choisit de plafonner les loyers. […] Notre pays a besoin de davantage de logements, pas de nouvelles contraintes. » ; § 4232116 : « Il manque aujourd'hui des centaines de milliers de logements dans les agglomérations concernées ».
   - La formule retenue est celle de la fidélité (correction 2) : elle garde ce qui distingue l'oratrice, construire au lieu de plafonner.

**Notes pour le registre** :
- Valérie Létard juge le dispositif « loin d'être satisfaisant en l'état » (§ 4234254). Elle parle des soixante-dix villes en zone tendue, pas de tout loyer élevé : la raison 1 est une maxime un peu plus générale que son propos. Elle demande une « disposition intermédiaire » et défend en même temps les propriétaires et la construction.
- L'idée que l'encadrement ne bâtit rien est aussi dite par Patricia Maussion, favorable au texte : il « ne crée pas un seul logement » (§ 4232547). La raison 4 retient donc la proposition propre à l'oratrice (construire), pas ce constat partagé.
- Le groupe de Patricia Maussion « ne s'opposera pas » et « ne donne pas un blanc-seing ».

## 4. Les orateurs écartés

- **Guillaume Kasbarian** (ancienne raison 4b), écarté par Juridique.
  - D'après quatre députés opposants, cités aux comptes rendus, et sans démenti de sa part, il a lancé le « Parti de la liberté » en avril 2026 ; aucun registre de l'Assemblée ne le confirme.
  - Mentions : 14 avril 2026, Antoine Léaument (§ 4064073), qui l'interpelle ensuite en « président du Parti de la liberté ! (Sourires.) » (§ 4064079) ; réponse de l'intéressé : « Merci pour la publicité ! » (§ 4064168) ; 28 mai 2026, François Piquemal (§ 4104782 et § 4105628) ; 9 juillet 2026, Antoine Léaument (§ 4154192) et Pierre-Yves Cadalen (§ 4155764) ; 18 novembre 2026, Iñaki Echaniz (§ 4232045), puis François Piquemal (§ 4233260).
  - Le titre de « président » ne vient, aux comptes rendus, que d'une interpellation ironique. Juridique le tient pour établi par sa déclaration d'intérêts et par la presse, lues par des résumés de recherche, et l'écarte : la vidéo exclut les chefs de parti parmi les auteurs des raisons.
- **Iñaki Echaniz**, auteur du texte : nommé au registre comme déposant, jamais auteur d'une raison.
- **Les autres orateurs écartés par la fiche révisée** restent écartés, pour les mêmes motifs : Boris Tavernier (phrases sans pôle), Nosbé (le mot « marché »), Piquemal (propos de campagne), Runel (cosignataire), Travert (propos descriptif), Morel et Mattei (même groupe que Maussion), Peu, Chatelain, Vallaud et Chenu (présidents de groupe).
- **Emmanuel Grégoire**, cosignataire, maire de Paris depuis le 29 mars 2026 : rien n'est retiré (Juridique). Le registre de 18h ne cite que l'auteur et les quatre orateurs.

## 5. Le registre de 18h (jamais dans la vidéo)

« Texte adopté, le 19 novembre 2026, en deuxième lecture ; c'était le vote définitif du Parlement. Déposé par Iñaki Echaniz, député Socialistes et apparentés. Raisons : 1. Valérie Létard (Libertés, Indépendants, Outre-mer et Territoires) ; 2. Patricia Maussion (apparentée Les Démocrates) ; 3. Frédéric Falcon (Rassemblement National) ; 4. Emeline Rey-Rinchet (apparentée Droite Républicaine). »

- L'article 2 de la loi s'appelle « article 1er bis A » dans le débat et les scrutins.
- Le dossier est exclu du lot du jeu tant que la vidéo circule (condition 6 de Juridique) ; l'exclusion est inscrite là où la chaîne la prévoit.

## 6. Ce que fait le texte

D'après le texte adopté n° 368, « adopté sans modification, en deuxième lecture » ; c'est la loi n° 2026-1072 du 21 novembre 2026, publiée au Journal officiel du 22 novembre 2026 (dossier législatif).

- **Article 1er**, qui modifie l'article 140 de la loi n° 2018-1021 :
  - **I, A** : dix ans au lieu de huit, donc jusqu'en novembre 2028.
  - **I, B** (nouveau I bis) : la collectivité qui a demandé le dispositif peut en demander la fin plus tôt, et chaque commune peut alors demander à le garder. Une commune peut aussi demander la fin.
  - **I, C** : l'action du locataire en baisse de loyer se prescrit par un an, au lieu de trois, et la saisine de la commission est suspensive. Le délai pour contester un complément de loyer passe de trois mois à un an.
  - **I, D** : l'exemption des résidences avec services gérées par un mandataire unique est précisée ; elle s'applique au 1er janvier 2027 (II). Le coliving n'y est pas (rapport n° 3432, mesures non retenues).
  - **I, E** : le contrôle et les sanctions peuvent être délégués « aux maires », et plus seulement aux présidents d'intercommunalité et au maire de Paris. Le produit des amendes va au délégataire.
- **Article 2**, « article 1er bis A » dans le débat, adopté au § 4234227 :
  - on déclare le loyer hors charges, ainsi que le loyer de base et le complément (article 1496 ter du code général des impôts) ;
  - le livre des procédures fiscales organise la transmission de ces données ;
  - au III, « 2029 » devient « 2027 » ;
  - au V, les I, II et IV entrent en vigueur au 1er janvier 2027.
- **Le Sénat a supprimé cinq articles** : 1er bis, 1er ter, 2, 2 bis et l'article de gage, l'article 3, supprimé en séance par un amendement du gouvernement (Travert, § 4232173 ; rapport n° 3432).
- **Adoption conforme** : la commission a choisi l'adoption conforme (le ministre, § 4232146). Le gouvernement l'a soutenue : il a donné un avis défavorable aux amendements, et Stéphane Peu rappelle qu'il a appelé à respecter le compromis (§ 4233196 et § 4233582). Jean-Paul Mattei, député Les Démocrates, en donne l'objectif (§ 4232367).
- Les villes citées et la contestation des chiffres sont chez Sandrine Runel au § 4232481.

## 7. Contrôles faits

- Aucun mot de valeur dans les lignes ni dans les raisons ; aucun nom de député à l'écran (vérifié sur les écrans gardés et sur les deux fichiers de l'outil).
- Raisons de 10 à 12 mots, une phrase, un point final, moins de 110 signes ; lignes de moins de 90 signes ; titre de 46 signes.
- Quatre groupes : LIOT, Les Démocrates, RN, Droite Républicaine.
- Côtés conformes à la règle A.7. Raisons inattendues : la 2 est confirmée à l'aveugle ; la 4 ne l'est pas (ancienne formule lue « attendue » ; nouvelle formule rangée à l'aveugle du côté « le privé », « probable », alors que la fiche la classe sans pôle). La règle « un inattendu de chaque côté, ou aucun » n'est pas établie pour ce texte. Sans effet sur la vidéo : « Toi » choisit la raison 1, et ce texte n'est jamais servi dans le jeu.
- Phrase du jour, ligne du vote et ligne du cercle calculées par les règles du jeu, jamais recopiées. *24 décembre* : une exception, les mots « le milieu du cercle » et « entre … et … » de la barre, écrits dans l'outil d'après D-130 point 1 tant que le jeu ne les a pas. *Deuxième version* : seuls les mots « le milieu du cercle » sont dans ce cas ; « Favorable » est pris dans les textes de l'application. La règle « Neutre » de D-133 point 1 n'est pas dans l'outil : le cas montré n'en a pas besoin.
- Temps de lecture des mentions (signes ÷ 17 + 0,5 s) : la source du vote (88 signes, 5,7 s) reste 15,5 s ; « Proches et réponses inventés. » (29 signes, 2,2 s) environ 48 s (*24 décembre* ; environ 40 s avant la barre).

## 8. Décisions antérieures touchées

- **D-098 point 3** est appliqué pour le thème et pour le texte définitif. Écart : la ligne du vote (« Texte adopté. » puis « Le 19 novembre 2026. C'était le vote définitif du Parlement. ») n'est pas dans la vidéo, qui n'a plus de plan du vote depuis sa version 2. L'issue est dite dans la mention du scrutin : « Adopté définitivement le 19 novembre 2026 ».
- **D-076 point 2** est appliqué (Juridique, condition 8 non remplie), dans les mots de Juridique : « Vidéo réservée à la famille : envoi direct à des proches, sans publication sur un réseau social, une page publique ni la fiche de l'App Store. Pas de version publique des loyers jusqu'au second tour de la présidentielle inclus (2 mai 2027, date à confirmer par le décret de convocation). » Pour une future version publique seulement, correction facultative : « Proches inventés, avis inventés. »
- **D-085 point 2**, écart à sa lettre : il nomme le curseur « Précaution · Innovation » pour le flou qui se resserre. Avec ce texte, le premier curseur devient « État · Privé », la tension du texte montré, resserré vers l'État comme la réponse de « Toi ». Le dessin, les temps et les largeurs ne changent pas : c'est le miroir exact de l'ancien. Décidé par délégation (D-102), inscrit au journal (D-103 point 1) ; dit au porteur dans le message de livraison ; renversable.
- *24 décembre, deuxième version* : **D-133 point 3**, demandé par le porteur, modifie D-130 point 4 pour le cas montré : la carte 3 devient Favorable, la barre a trois morceaux. Il s'écarte du conseil de Juridique de montrer un cercle partagé (`rapports/video-clivant-juridique.md`, « Neutralité » : un engagement du projet, pas une obligation). La condition 5, dans sa lettre, tient : la carte 2 garde l'autre avis, et aucune phrase n'oppose deux proches. Dit au porteur dans le message de livraison. **D-132** ne change pas. **D-133 points 1 et 2** ne touchent pas la vidéo. Garde-fous de Juridique (`rapports/video-barre-2-juridique.md`, partie 3) : jamais un cercle unanime, la carte « Défavorable » reste si le cercle change encore ; la ligne « Ton cercle aussi l'aurait adopté. » n'entre jamais dans cette vidéo ; aucune version publique des loyers jusqu'au second tour de la présidentielle inclus, qu'elle penche ou non ; après, cette version qui penche ne sert de base à aucune version publique, qui partira du cercle partagé (avec « Neutre » sous le trait) ou d'un cercle qui penche sur un texte qui n'est la marque d'aucun camp, relu par Juridique, et jamais payée.
- *24 décembre* : **D-090 et D-091** ne changent pas. La durée passe à 69,80 s (D-130 point 4, qui modifie D-085 point 1, et D-093 et D-086 point 3 pour la durée seulement). **D-128 et D-130 points 1 et 4** : la barre et l'extrait « deux mesures ». **D-012**, modifié par D-128 pour cette barre seulement. **D-103 point 3**, étendu jusqu'à la fin de la barre. **L'écran d'attente** de la vidéo reste celui du 23 décembre (décidé par délégation, D-132). **D-085 point 1** : deux phrases du texte des loyers restent un peu sous la règle de lecture, comme avant ; le porteur en est informé.
- *Avant le 24 décembre* : **D-090, D-091 et D-093** ne changent pas : Lumen, la promesse hors de la vidéo, ἔλεγχος seul une seconde, 61,80 s.
- **D-070, D-071 et D-080** sont respectés. Relectures de D-071 sur la version finale, faites le 23 décembre :
  - Cohérence : compatible avec réserves ; corrections appliquées (`rapports/video-loyers-coherence.md`) ;
  - fidélité des lignes 2 et 3, des raisons 1 et 4 et de la mention : fidèle, aucune correction nécessaire (`rapports/video-loyers-fidelite-3.md`) ;
  - lecture à l'aveugle de la version finale (`rapports/video-loyers-aveugle-3.md`) : globalement neutre ; tension retrouvée ; raison 1 rangée « l'État », sûr ; clarté 3,5 sur 5 pour un lecteur de 15 ans.

*Troisième version (24 décembre)* : **D-135** modifie D-133 point 3 (cinq morceaux, et non trois), la précision sous D-133 point 3 et D-134 point 6 (deux Très favorable au lieu d'un). Les garde-fous de Juridique tiennent : le cercle n'est pas unanime, la carte « Défavorable » reste, aucune phrase n'oppose deux proches.

## 9. Limites

1. **Relectures** : la fidélité et la lecture à l'aveugle de la version finale sont faites (partie 8). Ce qui reste de la lecture à l'aveugle, sans correction : la ligne 3 est la plus obscure ; « À Paris, Lyon ou Lille » peut se lire comme une liste ; « un nouveau bail » laisse ouverte la question des loyers en cours ; le texte ne dit pas que l'encadrement s'arrêterait sans prolongation ; les raisons 3 et 4 sont les plus proches. Les mots « encadrement des loyers », « bail », « rendement », « épargnant » et « arrêt sec » peuvent bloquer un lecteur de 15 ans.
2. **Droit consolidé non lu** (Légifrance hors périmètre) : article 140 de la loi de 2018 ; article 1496 ter du code général des impôts, lu seulement dans sa rédaction de 2019. Le champ de la ligne 1 repose sur le rapport n° 3432 ; celui de la ligne 3, sur cette rédaction, le rapport, le texte adopté et un orateur.
3. **Faits lus par résumé** : la fonction de Valérie Létard à l'UDI et la présidence de Guillaume Kasbarian viennent de résumés de recherche (Juridique), sites non ouverts.
4. **Pour le public**, Juridique préfère « jusqu'en novembre 2028 » (88 signes) à « jusqu'en 2028 ». Sans objet tant que la vidéo reste en famille.
5. **La raison 4 a gardé le pôle « aucun »** de la fiche révisée, alors que la lecture à l'aveugle la range « le privé », probable. Sans effet sur la vidéo : aucun proche ne la donne à l'écran (dans la deuxième version, plus aucun ne la porte), et la phrase du jour vient de la raison 1.

*Renvois : D-070, D-071, D-076 point 2, D-080, D-085 point 2, D-090, D-091, D-093, D-098 point 3, D-102 ; `rapports/video-loyers-coherence.md` ; `docs/etape-6/tensions.md` (A.7, E2) ; `rapports/video-clivant-juridique.md` (partie 4, conditions 4 à 8) ; `rapports/video-loyers-fiche-revisee.md`, `video-loyers-fidelite-2.md`, `video-loyers-fidelite-3.md`, `video-loyers-aveugle-2.md`, `video-loyers-aveugle-3.md`, `video-loyers-juridique.md`. Le 24 décembre : D-128, D-130, D-132, D-133, D-134, D-135 ; `video-barre-construit.md`, `video-barre-da.md`, `video-barre-coherence.md`, `video-barre-juridique.md`, `video-barre-2-construit.md`, `video-barre-2-da.md`, `video-barre-2-coherence.md`, `video-barre-2-juridique.md`.*
