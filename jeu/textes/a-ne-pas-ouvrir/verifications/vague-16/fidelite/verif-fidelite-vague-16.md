# Vérification de fidélité, vague 16 : T44 (jour 29, scrutin 5227)

*Vérificateur de fidélité, 25 décembre 2026. Lu : la fiche (`fiches-en-attente.md`), sa source et ses notes (`T44-5227.json`), `T43-6605.json` pour le voisinage, les huit points de `a-verifier.md`. Non lus : `annotation/cle.json`, `releve/cle-votes.json`, les réponses des autres vérificateurs.*

## VERDICT : à corriger

La fiche est fidèle au texte et au débat sur presque tout, et le point 7 est établi : la mesure est dans la loi. Mais la ligne 2 tait le loyer, que les deux camps tiennent pour le cœur du dispositif, et elle affirme une vente que l'article ne fait que permettre. Quatre écarts, tous corrigeables sans changer de texte ; deux doutes, dont un (le pôle de r3) que l'annotation à l'aveugle doit trancher.

**Note de clarté : 8/10.** Trois lignes qui se lisent seules ; « mettrait à disposition » est le seul mot flou, et c'est justement celui qui cache le loyer.

## Sources utilisées

- **Texte voté** : texte de la commission n° 2345, article premier, `https://www.assemblee-nationale.fr/dyn/opendata/PIONANR5L17BTC2345.html` (lu le 25 décembre 2026). Le texte n'a que deux articles ; l'article 2 est un gage. L'article premier est donc toute la mesure.
- **Amendements** : `S/contenu-dl-amendements/amendements.zip`, `json/DLR5L17N52746/PIONANR5L17BTC2345/AMANR5L17PO838901BTC2345P0D1N000007.json` (et `…N000008`, `…N000022`).
- **Débat** : `S/contenu-dl-cr/x/xml/compteRendu/CRSANR5L17S2026O1N130.xml`, paragraphes cités par leur identifiant.
- **Scrutin** : `S/contenu-dl-scrutins/x/json/VTANR5L17V5227.json`.
- **Acteurs et organes** : `S/contenu-dl-amo/x/json/acteur/` et `organe/`.
- **Dossier** : `S/contenu-dl-dossiers/x/json/dossierParlementaire/DLR5L17N52746.json` ; page `https://www.assemblee-nationale.fr/dyn/17/dossiers/DLR5L17N52746` (lue le 25 décembre 2026).
- **Texte définitif** : texte adopté n° 341, `https://www.assemblee-nationale.fr/dyn/opendata/PIONANR5L17BTA0341.html` (lu le 25 décembre 2026).

## Écarts

**Écart 1 · Ligne 2 : le loyer manque (le plus important).**
- La fiche : « les mettrait à disposition des services ».
- Le texte : après les six missions du IV B, « L'établissement public met les biens […] à la disposition de ce dernier [l'État] […] dans les conditions prévues par un ou plusieurs contrats de bail ou une ou plusieurs conventions d'occupation du domaine public » (article premier, IV B, texte n° 2345). La réponse à la question de Contenu est donc oui : le texte prévoit le bail, plus loin que le 2°.
- Le débat : le rapporteur en fait le ressort de la réforme, « une foncière qui serait propriétaire des bâtiments, les ministères devenant occupants en contrepartie du paiement d'un loyer » ; « Le paiement de loyers à la foncière leur révélera le coût aujourd'hui caché de l'occupation des locaux » (paragraphe 4002768). Les opposants l'attaquent sur ce même point (paragraphe 4002994, r2).
- Pourquoi c'est un écart et pas une nuance : sans le loyer, le joueur lit un simple changement d'étiquette, et r2 (« un opérateur qui raisonne en loyers ») semble inventer un grief que le résumé ne porte pas. Le côté « pour » en sort affaibli.
- Correction : voir l'écart 2 (une seule ligne corrige les deux).

**Écart 2 · Ligne 2 : « vendrait » affirme ce que le texte permet.**
- Le texte : « il peut les céder lorsque ceux-ci ne sont plus utiles à l'État » (IV B, 4°, texte n° 2345). C'est une faculté.
- Correction proposée pour la ligne 2 entière, 90 signes, la borne :
  > Il les entretiendrait, les louerait aux services et pourrait vendre ceux devenus inutiles.
- « louerait » : mot du rapporteur lui-même (« loyer », « contrat de bail », paragraphe 4002768). Limite dite franchement : pour un bien du domaine public, le texte parle de « convention d'occupation », pas de bail ; « louerait » est le mot courant, exact pour le lecteur, pas le mot du juriste.
- Variante si « louerait » est jugé trop fort (89 signes) : « Il les entretiendrait, les donnerait à bail aux services et pourrait vendre les inutiles. » Moins claire ; je recommande la première.
- Après correction : l'empreinte change, les clés de confirmation sont à redonner, et l'annotation à l'aveugle, si elle a déjà tourné sur l'ancienne ligne 2, est à refaire sur la nouvelle (la ligne pèse sur la lecture de r2 et de r3).

**Écart 3 · Note « Raisons » : le départ de l'orateur de r4 n'est pas dit.**
- L'open data : le mandat de député de Thomas Cazenave a pris fin le 26 avril 2026 (« Démission pour cause d'incompatibilité », `acteur/PA793940.json`, mandat `ASSEMBLEE`, `dateFin` 2026-04-26) ; son appartenance au groupe Ensemble pour la République (PO845407) se ferme le même jour.
- Le groupe de la fiche est le bon : c'est celui du jour de la séance (règle du moment, FORMAT partie 4).
- Mais FORMAT partie 4 veut que la note dise le départ et sa date. À ajouter à la note « Raisons » : « Thomas Cazenave n'est plus député depuis le 26 avril 2026 (démission pour incompatibilité) ; le groupe est celui du jour de la séance. »
- Hors de mon brief, à signaler à l'orchestrateur : l'écran dira « député » d'un homme qui ne l'est plus au jour servi. La règle du moment le couvre ; je n'ai pas vérifié si le lot a un précédent.

**Écart 4 · Note « Suite » : « NON VÉRIFIÉ » est à remplacer par les faits établis.**
- Texte de remplacement proposé : « Vérifié le 25 décembre 2026 sur le texte définitif (texte adopté n° 341 du 21 juillet 2026) : l'article premier y est, modifié. L'établissement public est créé par transformation de la société anonyme (V A ; il s'appelle « Établissement public immobilier et foncier de l'État ») ; les transferts gratuits sont au IV, étendus aux biens des établissements publics de l'État ; le bail est écrit dans la mission 2° ; la cession est permise « sans porter atteinte à la continuité du service public », sans la condition « plus utiles à l'État ». Conseil constitutionnel : « Conforme », sans censure ni réserve. Texte de la loi promulguée non lu (hors des sites permis). »
- Voir le point 7.

## Doutes (ni écart ni blocage)

**Doute A · Le pôle de r3 (pôle 1).**
- La phrase de la fiche est fidèle à l'extrait.
- Mais dans le même paragraphe (4003471), l'orateur réfute lui-même l'idée d'une privatisation : « À ceux qui affirment que la création d'un établissement public industriel et commercial revient à privatiser le patrimoine, je voudrais rappeler que les offices publics de l'habitat […] sont eux-mêmes des établissements publics industriels et commerciaux ». Et tous les orateurs « contre » disent la même chose : paragraphes 4003534 à 4003537 (le rapporteur), 4002916 et 4003006 (« Il n'est pas question de privatisation »), 4002933.
- Lecture qui tient le pôle 1 : « rompre avec le dogme de l'État propriétaire » retire à l'État la propriété directe de ses murs et y met un opérateur à logique commerciale. C'est défendable, pas évident.
- Lecture voisine : une raison de gestion (qualité de service), pôle « aucun ». Alors le côté « contre » n'a plus d'attendue (C13).
- Ce que je recommande : laisser l'annotation à l'aveugle trancher. Si elle ne retrouve pas le pôle 1, une raison de repli existe dans le même débat, plus nette sur ce pôle : paragraphe 4003514 (discussion générale, Alexandre Allegret-Pilot, groupe Union des droites pour la République à la séance, organe PO872880 ; a voté contre au scrutin 5227) : « l'État saura-t-il enfin se comporter en propriétaire avisé ou continuera-t-il de s'en remettre à une gestion dispersée, financée à crédit et sans raisonnement économique ? ». Je n'ai pas contrôlé ses effets sur les comptes du lot (groupes, orateurs) : ce n'est pas mon brief.

**Doute B · r2 : « les bâtiments des services publics ».**
- L'extrait dit « le patrimoine immobilier de l'État » ; « service public » y figure, mais dans l'autre membre de la phrase (« leur affectation aux missions de service public »).
- La formule de la fiche est une interprétation raisonnable. Je la laisse. « les bâtiments de l'État » serait plus littéral, mais ferait 91 signes au lieu de 102 et poserait une clé C17 de plus : pas de gain net.

## Réponse aux huit points

**1. Titre : OK.**
- 60 signes, recomptés.
- « l'établissement prévu » est exact : le texte parle lui-même de « l'établissement public créé en application » de l'article premier (I, 1°, texte n° 2345), et « prévu » évite de dire « nouveau », que le rapporteur conteste (c'est une société anonyme transformée, IV A).
- Neutre. Une seule négation (A.7, point 13). Commence par « Supprimer » (A.7, point 13).
- Je n'ai pas de formule plus juste en 60 signes.

**2. Ligne 1 : fidèle.**
- III de l'article : « peuvent être transférés en pleine propriété à l'établissement public […]. Ces transferts s'effectuent à titre gratuit. Un décret établit la liste des biens transférés ».
- « pourraient » rend « peuvent ». « bâtiments » rend « biens immobiliers » (les terrains en font aussi partie) : simplification acceptable.
- « passer à » ne dit pas que c'est la propriété qui passe. Avec « louerait » en ligne 2 (écarts 1 et 2), le lecteur le comprend. Sans cette correction, la ligne 1 serait trop vague.

**3. Ligne 2 : deux écarts (1 et 2).**
- Missions 1°, 2° et 4° du IV B : bien rendues pour l'entretien et la mise à disposition.
- « pourrait vendre » : oui, il le faut (écart 2).
- Les loyers : oui, il faut les dire ; le texte prévoit le bail (écart 1).

**4. Ligne 3 : OK.** Égale, signe pour signe, à la phrase fixe de A.7, point 14. Dispositif des trois amendements : « Supprimer cet article. » (fichiers d'amendements cités plus haut).

**5. Les quatre raisons.**
- **r1 : fidèle.** Paragraphe 4003529 : c'est la défense de l'amendement n° 7 lui-même, juste après l'appel de l'article (paragraphe 4003528). « DIE » est bien la direction de l'immobilier de l'État, développée au paragraphe 4002994 ; « l'administration » la rend sans sigle. « nouvel établissement » rend « la foncière dont la création est envisagée » : c'est le cadrage de l'orateur, pas celui de la fiche.
- **r2 : fidèle** (doute B). Porte sur l'article premier : l'exposé de l'amendement n° 8, du même groupe, reprend la même phrase en nommant « l'article 1er » (`…N000008.json`), et l'oratrice annonce « un amendement de suppression » dans le même paragraphe.
- **r3 : fidèle à l'extrait** ; pôle fragile (doute A). Porte sur l'article premier : le même paragraphe enchaîne « C'est la raison pour laquelle il faut mettre fin au dogme du propriétaire-occupant. L'établissement public industriel et commercial qu'on se propose de créer… », et l'article 2 n'est qu'un gage. « dogme » est le mot de l'orateur, deux fois.
- **r4 : fidèle.** Paragraphe 4003537, avis de la commission sur les trois amendements : c'est la réponse directe à r1. L'orateur est rapporteur et député, pas le Gouvernement (A.7, point 8). Le D de l'article range bien « le produit des aliénations » dans les ressources de l'établissement.
- **Côtés** (à confirmer par le relevé) : au scrutin 5227, Maurel et Ozenne dans les « pour », Jolivet et Cazenave dans les « contre », aucun par délégation. Résultat : 10 pour, 51 contre, 1 abstention, rejeté.
- **Groupes au jour de la séance** (open data des acteurs) : Gauche Démocrate et Républicaine (PO845514), Écologiste et Social (PO845439), Horizons & Indépendants (PO845470), Ensemble pour la République (PO845407). Quatre groupes différents. Voir l'écart 3.
- **Auteur** : amendement n° 7, premier signataire Emmanuel Maurel, groupe PO845514, déposé le 22 janvier 2026 ; le titre du scrutin le nomme en premier (A.7, point 4). Le n° 22 est déposé le 23 janvier, le n° 8 le 22 : sans effet sur la fiche.
- **Convention 8** : les quatre extraits sont de la même lecture et de la même séance, avant le scrutin ; l'article n'a pas changé entre eux et le vote (les suppressions sont appelées en premier).

**6. Tension et sens : le sens 0 tient ; le pôle de r3 est le point faible.**
- Être favorable à la suppression garde l'État propriétaire et gestionnaire direct : pôle 0. Les deux raisons « pour » le disent, et les exposés des amendements aussi (« logique de financiarisation du foncier public, inspirée de modèles privés », n° 8).
- La lecture voisine (gestion contre gestion) est réelle : aucun orateur « contre » ne se réclame du privé, tous disent « établissement public à 100 % ». Je ne la trouve pas plus juste pour le texte ; elle l'est peut-être pour r3 (doute A).

**7. Le sort de la mesure : ÉTABLI. La mesure est dans la loi.**
- **Le texte définitif** (texte adopté n° 341 du 21 juillet 2026, « Texte définitif ») garde l'article premier :
  - l'établissement : V A, « La société anonyme Agence de gestion de l'immobilier de l'État est transformée en un établissement public national à caractère industriel et commercial, dénommé « Établissement public immobilier et foncier de l'État » » ;
  - les transferts : IV, « peuvent être transférés en pleine propriété […]. Ces transferts s'effectuent à titre gratuit », étendus aux biens des établissements publics de l'État ;
  - les missions : V C, 1° (gérer, entretenir, rénover) et 2° (mise à disposition « dans le cadre d'un ou de plusieurs contrats de bail ») ;
  - la vente : « L'établissement public peut céder les biens immobiliers qu'il détient, le cas échéant, sans porter atteinte à la continuité du service public. »
- **Le Conseil constitutionnel** : open data du dossier, acte `CC-CONCLUSION` du 14 août 2026, `statutConclusion` = `TCD01` « Conforme », `numDecision` 913, année 2026. La page du dossier dit la même chose : « Décision du Conseil constitutionnel · Conforme · décision n° 2026-913 DC du vendredi 14 août 2026 ».
  - « Conforme » veut bien dire sans censure : dans la même copie de l'open data, la nomenclature distingue « Conforme » (TCD01, 20 dossiers), « Partiellement conforme » (TCD02, 18), « Conforme avec réserve » (TCD03, 5) et « Non conforme » (TCD04, 1).
- **La promulgation** : acte `PROM-PUB`, loi n° 2026-795 du 18 août 2026, Journal officiel du 19 août ; même mention sur la page du dossier.
- **Forme** : l'article est entré dans la loi tel que la commission mixte paritaire l'a écrit, donc modifié par rapport au texte voté le 28 janvier, mais avec les trois choses que la fiche décrit.
- **Limite, dite franchement** : je n'ai pas lu le texte de la loi promulguée ni la décision (ni l'un ni l'autre n'est sur les sites permis). L'issue repose sur deux sources de l'Assemblée qui concordent, et sur le fait qu'une décision « Conforme » laisse le texte définitif intact.
- « Texte rejeté. » ne trompe pas le joueur : la suppression a échoué, et l'article est devenu loi.

**8. Le voisinage : il pèse un peu, sans bloquer.**
- T43 et T44 : deux amendements de suppression rejetés deux jours de suite, même ligne 3, tous deux venus des mêmes bancs, avec un orateur du même groupe du côté « pour » (Écologiste et Social).
- Le risque : le joueur apprend en deux jours que « Supprimer… » veut dire « rejeté ». La règle de forme (C21) ne regarde que la fenêtre de 28 textes, pas la suite immédiate ; le contrôle dit OK, et je ne l'ai pas refait.
- Ce qui limite le risque : tension, commission, sujet et dossier différents ; le vote ne se voit qu'à 18h.
- Ma recommandation, pour l'orchestrateur : si le plan des cases le permet, glisser un texte d'une autre forme entre les deux. Ce n'est pas une condition d'entrée.

## L'adversaire

**L'accusation la plus forte, en deux lignes.**
Le côté « contre » paraît le plus raisonnable : r4 donne un mécanisme concret et r3 traite l'autre camp de « dogme », quand r1 ne répond qu'à un argument de détail (l'inventaire) et que r2 parle de « loyers » que le résumé tait.
Et deux suppressions rejetées de suite, avec la même ligne 3, annoncent le vote.

**Tient-elle ? En partie.**
- **Les loyers : oui, elle tient.** C'est l'écart 1. La correction de la ligne 2 la fait tomber.
- **r1 plus faible que r4 : elle tient un peu, et je la laisse.** r1 est l'argument que l'auteur a lui-même choisi pour défendre son amendement, et r4 est la réponse qui lui est faite : la paire est fidèle au débat. Remplacer r1 par la mise en garde du paragraphe 4003511 donnerait une raison plus forte, mais laisserait la pratique d'un seul côté (C13) : Contenu a eu raison de l'écarter.
- **« dogme » : elle ne tient pas.** C'est le mot de l'orateur, dit deux fois ; une raison est un argument de camp, et le joueur le sait.
- **Le camp qui se devine : oui, mais c'est le débat.** Titre et lignes ne nomment aucun camp ; « gratuitement » et « établissement public » se compensent.
- **La ligne qui annonce le vote : voir le point 8.** Risque réel, de calendrier, pas de fiche.

## Ce qui est correct (à ne pas retoucher)

- Le titre, la ligne 1, la ligne 3.
- Les quatre extraits : recopiés mot pour mot, aux paragraphes dits.
- Les textes de r1, r3 et r4.
- L'auteur, la date de dépôt, l'objet, l'issue, l'étape `aucune`, la suite `null`, les quatre groupes, les quatre côtés.
- La note « Objet » et la note « Lignes ».

## Décisions antérieures touchées

Aucune. Les corrections proposées appliquent A.7 (points 8, 13 et 14), FORMAT partie 4 et D-073 point 7 ; elles n'en modifient aucune.

## Limites

- Loi promulguée et décision du Conseil constitutionnel non lues : hors des sites permis. Le point 7 repose sur le texte définitif, l'open data et la page du dossier.
- Je n'ai pas refait les comptes du lot (C21, C22, C24, C25) ni contrôlé la raison de repli du doute A contre eux.
- Le pôle de r3 et le sens du texte sont un jugement : seule l'annotation à l'aveugle les éprouve, et seuls de vrais joueurs diront si la ligne 2 corrigée se lit bien.
