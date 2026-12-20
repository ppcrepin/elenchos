# Vérification indépendante de fidélité, seconde passe · 20 fiches (T01 à T20)

*Vérificateur de fidélité (brief 1), 20 décembre 2026, soir. État lu : `source/lot-source.json` de 20h13 et `fiches.md` de 20h15. Portée : les quatre fiches remplacées (T01, T06, T07, T08), les dix fiches corrigées (T02 à T05, T09 à T14) et les six fiches nouvelles (T15 à T20). Les dossiers `docs/essai/a-ne-pas-ouvrir*/` n'ont pas été ouverts. Rien n'est modifié dans le lot : ce rapport est le seul fichier écrit. Une fiche T21 est entrée dans le lot à 20h28, pendant la rédaction : elle n'est pas vérifiée ici ; les fiches T01 à T20 n'ont pas changé entre-temps.*

## Verdict d'ensemble

**À corriger avant scellement : 6 fiches bonnes telles quelles, 14 à corriger (7 par une simple retouche, 7 sur le fond), aucune à remplacer d'office ; T15 est à remplacer si sa raison r3, une fois rendue fidèle, est lue hors tension.**

Les faits mécaniques tiennent tous. Les corrections du premier rapport sont toutes appliquées. Les écarts nouveaux viennent de trois endroits : la lettre des textes de loi, que j'ai pu lire cette fois ; deux faits de vote (T07, T08) ; le sort du budget pour 2027 (T15, T19).

| Verdict | Fiches |
|---|---|
| OK | T04, T05, T10, T13, T14, T17 |
| À corriger, simple retouche | T02, T03, T06, T11, T12, T16, T20 |
| À corriger, sur le fond | T01, T07, T08, T09, T15, T18, T19 |
| À remplacer | aucune (T15 sous condition) |

## Les six points qui comptent le plus

1. **T07 : le texte a été retiré le jour même, il n'est pas « tombé ».** Après le vote, le président prend acte « du retrait de la proposition de loi par son auteure en application de l'article 84, alinéa 2, du règlement » (compte rendu CRSANR5L17S2026O1N022, paragraphe 3873063 ; le dossier DLR5L17N52801 porte l'acte « Retrait d'une initiative » du 30 octobre 2025). `suite` doit valoir `texte_retire`, valeur déjà permise pour un amendement (simulation-2, §7.10). Le point ouvert n° 2 de `ETAT.md` se ferme sans changer de règle pour cette fiche.
2. **T08 : l'auteur de l'amendement n° 18 est Patrick Hetzel, pas Christophe Bentz.** Trois sources concordent contre le titre du scrutin : l'open data des amendements (n° 18, texte 2915, premier signataire Patrick Hetzel, Droite Républicaine, déposé le 11 juin 2026) ; le compte rendu (« La parole est à M. Patrick Hetzel, pour soutenir l'amendement no 18 », paragraphe 4127012 ; le n° 94 est soutenu par une députée du Rassemblement National, 4127018) ; le lien de la page du scrutin, qui mène à l'amendement 18. Le titre du scrutin a gardé le nom du scrutin précédent (7433, amendement n° 31).
3. **T15 et T19 : l'Assemblée a rejeté le budget entier quelques jours plus tard.** La première partie du projet de loi de finances pour 2027 est rejetée le 4 novembre 2026 (scrutin 9759 ; dossier DLR5L17N54629, décision « rejeté »). Les amendements adoptés à l'Assemblée ne sont donc pas partis au Sénat dans le texte. L'étape `navette` (« Le Sénat devait encore voter ce texte ») devient trompeuse ; `aucune` est la valeur prudente et permise. Reste une limite que le format ne sait pas dire : l'écran affichera « Texte adopté. » pour une mesure que l'Assemblée a elle-même fait tomber avec le budget. À trancher par l'orchestrateur, pour ces deux fiches et pour tout amendement adopté de ce budget encore dans la table.
4. **T18 : le résumé durcit la mesure.** La résolution demande d'**autoriser** les acheteurs publics à donner une priorité, « sans instaurer d'obligation » (texte n° 3115). La ligne 2 dit « donner une priorité ».
5. **T01 : l'amendement voté est un impôt sur la fortune « climatique », et la raison r4 ne porte pas sur ce qu'il change.** Détail plus bas.
6. **T09 : une raison « contre » sur la mesure la plus disputée existe**, dans le paragraphe même d'où vient r3. La fiche écrit qu'il n'y en a pas.

## Méthode et sources

- Scrutins : `contenu-dl-scrutins/x/json/VTANR5L17V{n}.json`. Comptes rendus : `contenu-dl-cr/x/xml/compteRendu/{id}.xml` ; les numéros entre crochets sont les `id_syceron` des paragraphes. Dossiers : `contenu-dl-dossiers/x/json/dossierParlementaire/`. Acteurs et organes : `contenu-dl-amo/x/json/`. Amendements : archive de l'open data (`contenu-dl-amendements/`), lue avec `outils/amendement.py`.
- **Textes de loi lus sur le site de l'Assemblée** (`/dyn/docs/{référence}.raw`), comme des données : PIONANR5L17B1839 (T07), PIONANR5L17BTC2915 (T08), PRJLANR5L17BTC1779 (T06), PIONANR5L17BTC0991 (T16), PNREANR5L17B3115 (T18), PIONANR5L17BTC3190 (T20), PIONANR5L17BTC3531 (T02), PNREANR5L17B3119 (T03), PIONANR5L17BTC2468 (T11), PIONANR5L17B1826 (T12), PIONANR5L17BTC3533 (T13), PRJLANR5L17BTC2233 (T14). La limite dite au premier rapport est donc levée pour ces douze fiches.
- Mes scripts et sorties : dossier de travail, `fidelite2-outils/`, `fidelite2-sorties/`, `fidelite2-web/`.

**Contrôles passés sur les 20 fiches (points 3, 4 et 5 du brief) :**

- **80 orateurs sur 80** : chaque extrait est dans un paragraphe de l'orateur nommé.
- **80 votes personnels sur 80** dans le sens de la raison, au scrutin servi ; aucune mise au point ne touche un orateur retenu.
- **80 groupes sur 80** égaux au libellé de l'organe le jour de la séance ; les 17 auteurs députés nommés ont bien ce groupe au dépôt (pour T08, c'est le nom de l'auteur qui est en cause, voir plus bas).
- **80 extraits sur 80 placés avant le vote**, dans la même séance.
- **75 extraits sur 80 mot pour mot. Cinq ont une espace qui manque** à l'endroit d'un saut de ligne du compte rendu (la convention veut une espace) :

| Fiche | Écrit | À écrire |
|---|---|---|
| T01 r4 | « achetés.Un jour » | « achetés. Un jour » |
| T03 r3 | « commune.Quarante ans » | « commune. Quarante ans » |
| T08 r2 | « protestent.)Vous » | « protestent.) Vous » |
| T16 r3 | « souplesse.Cela » | « souplesse. Cela » |
| T18 r1 | « français.Il enclenche » | « français. Il enclenche » |

  Ces cinq extraits sont passés par `ajouter.py` ou `corriger.py` : l'outil recopie sans rendre le saut de ligne. À corriger dans l'outil, sinon le défaut reviendra.
- **Votes** : objet, issue et date exacts pour les 20 scrutins. Étapes et suites : exactes, sauf T07 (suite), T15 et T19 (étape), détaillées plus bas.
- **Dates de dépôt** : les 14 dates d'amendement sont celles de l'open data (T01 8 octobre 2026 ; T05 10 octobre 2026 ; T06 3 octobre 2026 ; T07 22 octobre 2025 ; T08 11 juin 2026 ; T10 30 octobre 2025 ; T11 9 avril 2026 ; T13 28 novembre 2026 ; T14 11 décembre 2025 ; T15 10 octobre 2026 ; T16 3 mars 2025 ; T17 9 octobre 2026 ; T19 7 octobre 2026 ; T20 28 septembre 2026). T16 : la date de mars 2025 est juste, la commission avait examiné le texte en février et mars 2025 (dossier DLR5L17N51330).

## Les corrections du premier rapport : toutes appliquées

| Fiche | Corrections demandées | État |
|---|---|---|
| T02 | ligne 3 ; « souvent non viables » ; r3 | appliquées ; la ligne 3 a perdu son sujet (voir T02) |
| T03 | lignes 2 et 3 ; r2 ; extrait de r3 ; note sur l'auteure | appliquées ; une espace manque dans l'extrait de r3 |
| T04 | ligne 3 | appliquée |
| T05 | date de dépôt ; note sur r2 | appliquées |
| T09 | ligne 3 ; r3 ; r4 | appliquées ; la remarque de l'adversaire reste ouverte (voir T09) |
| T10 | titre et ligne 1 ; date de dépôt ; note sur le scrutin 4641 | appliquées |
| T11 | r3 ; date de dépôt ; ligne 2 ; note sur r4 | appliquées |
| T12 | ligne 1 ; r3 | appliquées ; le doute sur l'article premier est levé (voir T12) |
| T13 | date de dépôt ; suite `texte_retire` | appliquées ; retrait confirmé [4250646], compte rendu CRSANR5L17S2027O1N088 |
| T14 | lignes 1 et 2 ; r1 ; r3 ; date de dépôt | appliquées |
| T01, T06, T07, T08 | fiches remplacées | sans objet ; T08 prend bien le scrutin 7438 conseillé |

---

## Fiches remplacées

### T01 · Rétablir l'impôt sur la fortune au-delà d'un million — à corriger (fond)

1. **L'amendement voté est un impôt sur la fortune « climatique ».** Le rapporteur général le résume ainsi juste avant le vote : « L'amendement no 1077 […] tend à instaurer un ISF climatique, avec une composante socle et une composante chapeau » [4191730]. Le dispositif module la valeur des biens par un « bonus-malus climatique » à partir de 2028 (article 885 U rétabli : coefficients de 1 à 1,5 selon la classe énergétique des logements, « score carbone » des placements). La fiche le sait et le tait. Ce n'est pas faux, mais un joueur qui ouvre la page du scrutin se sentira trompé. Correction de la ligne 3 (90 signes) : « Il porterait sur tout le patrimoine ; les biens les plus polluants compteraient davantage. »
2. **r4 ne porte pas sur ce que l'amendement change** (A.7, point 8.1). L'orateur parle d'une maison qui a pris de la valeur. Or l'immobilier est déjà soumis à l'impôt actuel : c'est la ligne 1 de la fiche. La raison plaide contre l'impôt d'aujourd'hui autant que contre l'amendement. De plus, « Avec la hausse des prix » vient de la phrase d'avant, hors de l'extrait. Remplacement conseillé, même côté, raison pratique, d'un groupe peu présent dans le lot : Jean-Paul Mattei (Les Démocrates ; a voté contre au scrutin 8856). Extrait [4192221] : « Je ne me sens pas autorisé aujourd'hui à déposer un tel amendement, car c'est un débat de société qui devra être abordé au moment de la présidentielle. Je suis donc gêné que nous ayons ce débat sur l'ISF dans ce contexte. » Raison (101 signes) : « Rétablir l'impôt sur la fortune est un choix de société : il se tranche à la présidentielle, pas ici. »
3. Extrait de r4, s'il est gardé : une espace manque (tableau plus haut).
4. Confirmé : lignes 1 et 2 (seuil d'un million, article 885 A ; assiette « l'ensemble des biens, droits et valeurs », 885 E ; remplacement de l'ISF en 2018, exposé) ; r1, r2, r3 fidèles ; auteure, groupe, dépôt ; rejet 32 contre 69.

**Adversaire.** Le « pour » a un chiffre et une image forte ; le « contre » a une généralité (r3) et une anecdote qui vise l'immobilier, déjà taxé. **Tient** : le « contre » est le côté faible tant que r4 n'est pas changée.

### T06 · Supprimer l'interdiction d'affaiblir le chiffrement — à corriger (retouche)

1. **La ligne 2 ne garde que la lecture d'un camp.** L'article 16 bis interdit d'imposer « des clés de déchiffrement maîtresses ou tout autre mécanisme ou processus permettant un accès non consenti aux données protégées » (texte n° 1779). C'est ce « tout autre mécanisme » qui fonde la suppression : pour ses partisans, il couvre aussi les écoutes légales ([4224135], [4224896], [4224985]). « un accès caché aux messages » est le mot du camp opposé. Correction (90 signes) : « Ni clé maîtresse, ni autre moyen d'accéder aux données sans l'accord de leur propriétaire. »
2. **Titre : trois renversements à la suite** (« Supprimer », « interdiction », « affaiblir »). A.4 demande de ne pas enchaîner deux négations. Je n'ai pas de titre neutre plus simple en 60 signes ; à soumettre à UX.
3. Confirmé : ligne 1 ; les quatre raisons fidèles (r1 parle comme rapporteur, r2 comme président de la commission spéciale et pour son groupe : permis) ; amendement du Gouvernement déposé le 3 octobre 2026 ; adopté 69 contre 37 ; le texte part ensuite en commission mixte paritaire, le Sénat devait encore voter.
4. Commission : le lot porte un libellé raccourci, pas celui de l'organe PO866672 (148 signes). Même cas pour T20 (organe PO884839, 309 signes). C15 veut un libellé de la table ; à accorder avec Back-end.

**Adversaire.** Le résumé présente l'article comme une pure protection de la vie privée ; voter « pour » revient alors à vouloir des accès cachés, ce que les partisans de la suppression nient tous. **Tient** tant que la ligne 2 n'est pas corrigée.

### T07 · Supprimer le retour du délit de séjour irrégulier — à corriger (fond)

1. **Suite : `texte_retire`**, et non `null` (point 1 du début). La phrase servie, « Le jour même, le texte entier a été retiré. », est exacte mot pour mot. La note « le texte tombe » est à corriger : l'Assemblée n'a pas voté sur le texte entier.
2. **r4 : le côté ne se lit pas.** « l'interdiction du territoire s'appliquerait dix ans, sans réexamen » sonne comme un reproche fait à l'article. L'oratrice dit l'inverse : c'est pour elle l'avantage de cette peine sur l'obligation de quitter le territoire [3872816]. « dix ans » heurte aussi la ligne 2 (« trois ans »). Correction (100 signes) : « À la différence d'une obligation de quitter le territoire, cette peine s'exécute sans nouvel examen. »
3. **Ligne 2, léger.** L'article unique punit de 3 750 euros d'amende ; l'interdiction du territoire est une peine complémentaire que l'étranger « encourt » (texte n° 1839). Correction (90 signes) : « Amende de 3 750 euros ; le juge pourrait y ajouter trois ans d'interdiction du territoire. »
4. Confirmé : ligne 1 (délit abrogé par la loi du 31 décembre 2012) ; r1, r2, r3 fidèles ; r1 vient de la discussion générale d'un texte à article unique, donc sur la mesure ; auteur, groupe, dépôt du 22 octobre 2025 ; adopté 209 contre 169.

**Adversaire.** Le « pour » a une raison de cœur et un chiffre net ; le « contre » a un constat et un point de procédure pénale difficile à suivre. **Tient un peu** : r4 corrigée reste la raison la plus technique des quatre.

### T08 · Supprimer le droit à l'aide à mourir — à corriger (fond)

1. **Auteur : Patrick Hetzel, Droite Républicaine, dépôt le 11 juin 2026** (point 2 du début). Il a voté pour au scrutin 7438. La convention (A.7, point 4) suppose un titre de scrutin exact ; ici il ne l'est pas, preuve à l'appui.
2. **Ligne 2 : il manque la condition qui a fait débat.** L'article 2 dit : la personne s'administre la substance « ou, lorsqu'elle n'est physiquement pas en mesure de le faire », se la fait administrer par un médecin ou un infirmier (texte n° 2915). « ou se le faire administrer » laisse croire à un choix libre. Correction (90 signes) : « Le malade prendrait un produit mortel ; s'il ne le peut pas, un soignant le lui donnerait. »
3. **Titre : il laisse croire que ce droit existe déjà.** Proposition, toujours en « Supprimer » (50 signes) : « Supprimer la création d'un droit à l'aide à mourir ».
4. Extrait de r2 : une espace manque (tableau plus haut).
5. Confirmé : ligne 1 (l'article 2 définit le droit ; « certains malades incurables » rend l'affection grave et incurable de l'article 4, sans erreur) ; les quatre raisons fidèles et prises dans le débat de l'article 2 ; rejet 78 contre 103 ; nouvelle lecture.

**Adversaire.** r3 (« un vrai choix ») et r2 (« pas de vrai choix ») emploient le même mot pour deux côtés. **Ne tient pas** : c'est le désaccord réel du débat, et chaque raison se lit seule.

---

## Fiches corrigées

### T02 · Examiner les chromosomes des embryons en FIV — à corriger (retouche)

1. **Ligne 3 : « Il » ne renvoie à rien.** Le texte de remplacement supposait le mot « examen » plus haut ; les lignes 1 et 2 ne l'ont pas. Correction (89 signes) : « L'examen serait réservé à des cas précis, par exemple après des fausses couches répétées. »
2. Précision tirée du texte de la commission (n° 3531, article premier) : la première situation ouvrant droit à l'examen est « un âge maternel supérieur à trente-cinq ans », avant les échecs d'implantation et les fausses couches répétées. « cas précis » reste exact ; si l'on veut nommer le cas le plus large (82 signes) : « L'examen serait réservé à certains cas : plus de 35 ans, fausses couches répétées. »
3. Nouvelle r2 (Nicole Dubré-Chirat) : fidèle [4248422] ; vote pour. r3 et r4 : fidèles.

**Adversaire.** Avec deux raisons « pour » médicales et deux « contre » de principe, le « pour » paraît le camp des faits. **Tient faiblement** : c'est le débat tel qu'il a eu lieu.

### T03 · Contrôles aux frontières nationales dans Schengen — à corriger (retouche)

1. Extrait de r3 : une espace manque (tableau plus haut).
2. Ligne 3, précision facultative. La résolution souhaite que la révision « conduise les États membres à soumettre les ressortissants de pays tiers à des vérifications » (texte n° 3119) : c'est une règle, pas une faculté. Plus exact (80 signes) : « Chaque pays contrôlerait à sa frontière les voyageurs qui ne sont pas européens. »
3. Ligne 2 confirmée par le texte (« Invite le Gouvernement à soutenir […] le principe d'une double frontière »). r2 et r3 fidèles.

**Adversaire.** r2 (« le moyen de le faire durer ») prête au « pour » l'habit du camp d'en face. **Ne tient pas** : c'est une inattendue croisée, fidèle [4177659].

### T04 · Lutter contre les fraudes sociales et fiscales — OK

Ligne 3 neutre. Nouvelles r2 (Jocelyn Dessigny [4054655]) et r4 (Emmanuel Maurel [4054439]) : fidèles, votes dans le bon sens.

**Adversaire.** Les deux « contre » disent presque la même chose (les précaires sont visés). **Tient faiblement** : deux raisons attendues proches, permises.

### T05 · Heures supplémentaires sans impôt, sans plafond — OK

Dépôt du 10 octobre 2026 saisi. Résumé confirmé par le dispositif. Rien de nouveau. Le titre reste à confirmer par l'orchestrateur (convention 13), comme le dit la fiche.

**Adversaire.** r3 esquive la mesure. **Tient un peu**, comme au premier rapport.

### T09 · Relancer la construction et la location de logements — à corriger (fond)

1. **Une raison « contre » sur les logements mal isolés existe.** Stéphane Peu, dans le paragraphe d'où vient déjà r3 [4238236] : « L'adoption de l'amendement du Rassemblement national supprimant l'interdiction progressive de la mise en location des passoires thermiques le montre bien. Le RN propose de condamner les locataires à demeurer dans des logements indécents, loués au prix fort, au détriment de leur santé et de celle de leurs enfants ». Raison possible, à la place de l'actuelle r3 : « Sans cette interdiction, des locataires resteront dans des logements indécents, loués au prix fort. » (99 signes) Boris Tavernier en parle aussi [4237975]. La note « les orateurs relus n'en offrent pas d'extrait net » est à retirer.
2. Corrections du premier rapport : appliquées (ligne 3, r3, r4). Ligne 3 recoupée par quatre orateurs ([4238365], [4237992], [4238223], [4238236]).

**Adversaire.** La ligne 3 pèse lourd dans le vote et aucune raison n'y répond. **Tient** jusqu'au changement de r3.

### T10 · Supprimer le gel des retraites et des aides en 2026 — OK

Titre et ligne 1 complétés ; dépôt du 30 octobre 2025 ; note sur le scrutin 4641. Rien de nouveau.

**Adversaire.** La ligne 2 (3,6 milliards d'économie) donne d'avance l'argument du « contre ». **Ne tient pas** : c'est un fait chiffré, confirmé [3906455], et le « pour » y répond (r1, r2).

### T11 · Supprimer la rétention des terroristes après leur peine — à corriger (retouche)

1. **Ligne 2 : « plus de quinze ans » est inexact.** L'article 2 exige une peine « d'une durée égale ou supérieure à quinze ans » (texte n° 2468). Correction (86 signes) : « Il faudrait une peine de quinze ans ou plus, un trouble grave et une idéologie tenace. » Les deux autres conditions sont confirmées (« trouble grave de la personnalité », « adhésion persistante à une idéologie […] incitant à la commission d'actes de terrorisme »).
2. **Nouvelle r2 : « Après quinze ans de prison » n'est pas dans l'extrait**, mais deux phrases plus haut. Allonger l'extrait, qui commencerait à : « Mais nous, sommes-nous capables de créer les conditions de la réinsertion, après quinze ans de prison ? » [4064901].
3. r3 retouchée : fidèle.

**Adversaire.** Les deux « pour » disent la même chose (enfermer après la peine). **Tient faiblement** : deux attendues proches.

### T12 · Parkings gratuits dans les hôpitaux publics — à corriger (retouche)

1. **Le doute de la fiche est levé** : les trois mesures sont dans l'article premier lui-même (proposition n° 1826).
2. **Ligne 3 : « un nouveau parking » est trop étroit.** Le texte dit : « Nulle délégation de service public ne peut être conclue ou renouvelée pour sa gestion. » Les contrats en cours ne pourraient pas être renouvelés. Correction (89 signes) : « Aucun contrat avec une société privée ne pourrait être signé ni renouvelé pour les gérer. »
3. Suite `null` : confirmée, le dossier ne porte ni retrait ni décision.

**Adversaire.** Inchangé : tient sur la représentativité des « contre », pas sur la fidélité.

### T13 · Supprimer l'encadrement des coupes rases en forêt — OK

Suite `texte_retire` confirmée [4250646]. Lignes confirmées par l'article premier (texte n° 3533 : définition à partir de 0,5 hectare, interdictions, autorisations).
Amélioration possible, qui ferait disparaître l'écho entre la ligne 2 et r4 (89 signes) : « Elle serait interdite près des cours d'eau et sur forte pente, ou soumise à autorisation. »

**Adversaire.** Inchangé : tient faiblement (ligne 2 et r4).

### T14 · Supprimer l'interdiction de paraître aux grands événements — OK

Lignes confirmées par l'article 34 (texte n° 2233 : « raisons sérieuses de penser que son comportement constitue une menace d'une particulière gravité » ; « aux seules fins de prévenir la commission d'actes de terrorisme »). r1 et r3 retouchées : fidèles.

**Adversaire.** Inchangé : tient un peu (r4 rassure, r2 alarme).

---

## Fiches nouvelles

### T15 · Taxer les superdividendes des grandes entreprises — à corriger (fond) ; à remplacer si r3 sort de la tension

1. **Étape : `aucune`**, et non `navette` (point 3 du début).
2. **r2 fait dire à l'orateur le contraire de sa thèse.** « L'argent laissé aux entreprises » : l'orateur reproche justement au Gouvernement de confondre l'entreprise et le capital (« C'est vous qui faites sans arrêt la confusion entre les entreprises et le capital » [4210850]). Correction (103 signes) : « Les avantages donnés au capital ne sont allés ni à l'investissement ni à l'emploi, mais aux dividendes. »
3. **r3 retourne le ton de l'extrait.** « l'impôt en prend la moitié » se lit comme une plainte. Or l'orateur dit que la redistribution « marche bien », que c'est « le plus puissant » système « au monde », et que le manque est ailleurs [4210860]. Version fidèle (89 signes) : « La redistribution marche déjà très bien en France : ce qui manque, c'est plus d'activité. » Elle ne parle pas de la taxe elle-même, et elle risque d'être lue « aucune valeur ». Le côté « contre » aurait alors deux raisons hors tension. Le débat n'a que deux orateurs « contre » hors Gouvernement : pas de remplaçant. La fiche serait à remplacer, comme sa note le prévoit.
4. Confirmé par le dispositif : seuil d'un milliard de chiffre d'affaires, 1,2 fois la moyenne de cinq exercices, taux de 5 %. r1 et r4 fidèles. Adopté 27 contre 18, avec 31 abstentions.

**Adversaire.** Le « pour » attaque avec un chiffre ; le « contre » n'a qu'une objection technique et une généralité. **Tient** : c'est le point faible de la fiche.

### T16 · Supprimer le minimum de 25 % pour les journalistes — à corriger (retouche)

1. Extrait de r3 : une espace manque (tableau plus haut).
2. **r2, léger.** L'orateur décrit ce qui se passe ; la raison en fait une règle (« C'est à… de… »). Correction (108 signes) : « Dans les rédactions, la part des journalistes se décide lors de la négociation entre syndicats et direction. »
3. Confirmé par l'article 1er bis (texte n° 0991 : « ne peut être inférieure à 25 % de la rémunération ») et par l'exposé de l'amendement. Dépôt du 3 mars 2025 exact. Adopté 80 contre 29 ; le Sénat a voté le texte ensuite : `navette` exact.
4. À savoir : l'oratrice de r4 ajoute aussitôt qu'« un seuil unique ne serait pas opérant non plus » [4045212]. La raison reste fidèle à sa phrase et à son vote.

**Adversaire.** « garantissait » puis « retiré » : le résumé parle comme les défenseurs du minimum. **Tient faiblement** : les deux verbes décrivent l'état du texte.

### T17 · Tripler la contribution sur les très hauts revenus — OK

1. Résumé confirmé par le dispositif et l'exposé (3 % et 4 %, 250 000 et 500 000 euros, personne seule ; 9 % et 12 %). Les quatre raisons fidèles. Rejet 40 contre 77.
2. **Pour l'annotation, pas pour la fidélité.** r3 (les contribuables qui partiraient) est classée « mérite » ici, alors que le même argument, retourné, est classé « aucune valeur » en T01 r2. Si r3 ou r4 est lue hors tension, le « contre » aurait une inattendue sans pendant.

**Adversaire.** Aucune ligne ne penche ; les deux côtés ont deux raisons de même force. **Ne tient pas.**

### T18 · Priorité à la production française dans les achats publics — à corriger (fond)

1. **Ligne 2 : la résolution demande une faculté, pas une priorité imposée.** Texte n° 3115 : « Appelle à mobiliser la commande publique française, en autorisant les acheteurs publics à accorder une priorité aux offres dont tout ou partie des moyens d'exécution sont localisés en France » ; « sans instaurer d'obligation ». Correction (90 signes) : « Le texte demande d'autoriser les acheteurs publics à préférer les offres faites en France. »
2. **Ligne 3 : « usines » et « savoir-faire » viennent d'un orateur, pas du texte**, qui dit « emploi », « production » et « innovation ». Correction (87 signes) : « Ils pourraient tenir compte des emplois, de la production et de l'innovation en France. »
3. **Ligne 1 : le texte dit « jusqu'à près de 400 milliards »** et ne nomme pas les hôpitaux. Correction (76 signes) : « Chaque année, les achats publics représentent près de 400 milliards d'euros. »
4. Extrait de r1 : une espace manque (tableau plus haut).
5. Confirmé : les quatre raisons fidèles ; dépôt du 7 septembre 2026 ; rejet 151 contre 187.

**Adversaire.** Sans « autoriser », la mesure paraît obligatoire, et r3 (« si nous fermons nos marchés ») devient évidente. **Tient** tant que la ligne 2 n'est pas corrigée.

### T19 · Convertir des jours de RTT en salaire jusqu'en 2029 — à corriger (fond)

1. **Étape : `aucune`**, et non `navette` (point 3 du début).
2. **r2, léger.** L'orateur dit que la mesure « allégerait un peu cette contrainte » [4189524]. « donnerait de l'air » promet plus. Correction (105 signes) : « Le prix des carburants étouffe ceux qui travaillent, surtout à la campagne : cela les soulagerait un peu. »
3. Confirmé par le dispositif et l'exposé (échéance du 31 décembre 2026 portée au 31 décembre 2029 ; dispositif ouvert en 2022 ; majoration et régime des heures supplémentaires). r1, r3, r4 fidèles. Adopté 58 contre 38.

**Adversaire.** r4 vise « ces rafistolages liés aux heures supplémentaires », pas la mesure seule. **Tient faiblement** : la mesure servie en fait partie.

### T20 · Supprimer la perpétuité pour le meurtre d'une prostituée — à corriger (retouche)

1. **Ligne 2 : « Il » ne renvoie à rien.** Correction (89 signes) : « L'article étendrait aussi à tous les viols aggravés la période sans aménagement possible. »
2. À savoir : r4 parle des nouvelles circonstances aggravantes du viol (préméditation, enregistrement), que le résumé ne nomme pas. Le lecteur la rattachera à la ligne 2, sans contresens.
3. Confirmé par l'article 16 (texte n° 3190 : le meurtre d'« une personne qui se livre à la prostitution », « dans l'exercice de cette activité », rejoint les meurtres punis de la perpétuité ; la période de sûreté s'applique aux viols aggravés). Les quatre raisons fidèles. Dépôt du 28 septembre 2026. Rejet 29 contre 84.
4. Titre : il laisse croire que cette peine existe déjà (même remarque que T08). « une prostituée » est à juger par UX, comme le dit la fiche.

**Adversaire.** Le « contre » protège des personnes en danger ; le « pour » dit « inutile » et défend le condamné. Le « contre » paraît le camp du cœur. **Tient un peu** : les quatre raisons sont fidèles, c'est le rapport de force du débat (29 contre 84).

---

## Bilan

**Ce qui est solide.** 80 orateurs, 80 votes, 80 groupes, 20 votes (objet, issue, date), 14 dates de dépôt, toutes les corrections du premier rapport. Ne pas y retoucher.

**Ce qui pèche, par ordre d'importance.**
1. **Trois faits de vote** : la suite de T07, l'auteur de T08, l'étape de T15 et T19. Ils changent ce que l'écran affirme à 18h.
2. **Trois résumés inexacts ou incomplets sur le texte voté** : T18 (obligation au lieu d'autorisation), T01 (part climatique tue), T12 (contrats renouvelés oubliés) ; et trois précisions : T07, T08, T11.
3. **Quatre raisons à reprendre** : T01 r4 (hors mesure), T07 r4 (côté illisible), T15 r2 et r3 (sens retourné) ; une à remplacer par mieux : T09 r3. Deux retouches légères : T16 r2, T19 r2.
4. **Deux lignes sans sujet** (T02, T20) et **cinq extraits sans espace**, tous dus aux outils de correction.

**Pour la suite de l'écriture.**
- Lire le texte de loi lui-même : il est en ligne à `/dyn/docs/{référence du texte}.raw`. La référence est dans le dossier législatif et dans l'open data des amendements.
- Pour tout amendement adopté, vérifier ce que le texte est devenu **dans la même lecture** avant d'écrire `navette`.
- Quand le titre d'un scrutin et l'open data ne nomment pas le même auteur, le compte rendu tranche.

**Constats hors fidélité, pour l'orchestrateur.**
- Cinq fiches sur vingt viennent du même projet de loi de finances (T01, T05, T15, T17, T19), toutes en « égalité ou mérite ». T05 et T19 portent deux mesures voisines (heures supplémentaires ; jours de RTT au régime des heures supplémentaires). A.4 voulait deux scrutins par dossier au plus, sur des mesures sans rapport.
- Mêmes orateurs plusieurs fois : Philippe Juvin (T05, T15, T17), Éric Coquerel (raison en T15 et T19, auteur en T17), Tristan Lahais (T17, T19), Gabrielle Cathala (T14, T20, auteure en T20), Constance de Pélichy (T12, T18, auteure en T02).
- `FORMAT.md` a été modifié pendant cette vérification : il permet maintenant `texte_tombe` pour un amendement adopté. T07 n'en a pas besoin (le texte a été retiré). Sa phrase, « Avec lui, l'Assemblée a rejeté le texte entier. », suivrait d'ailleurs « Texte adopté. » : à relire avec UX avant de s'en servir.

**Non vérifié.** Le texte de loi pour T04, T05, T09, T10, T15, T17 et T19 au-delà du dispositif des amendements et des débats ; le côté et le pôle des raisons (annotation à l'aveugle), sauf les risques signalés en T15 et T17 ; le recoupement avec les essais.
