# Vérification de fidélité, vague 15 : T43 (jour 28, scrutin 6605)

*Vérificateur de fidélité, 25 décembre 2026. Lu : la fiche (`fiches-en-attente.md`), sa source et ses notes (`T43-6605.json`), le texte voisin T33 dans `lot-source.json`, les huit points de `a-verifier.md`. Non lu : `annotation/cle.json`, `releve/cle-votes.json`, les réponses des autres vérificateurs.*

## Verdict

**À corriger.** Quatre écarts, tous de rédaction ; aucun ne touche le vote, l'auteur, les groupes ni les extraits. Le point 7 est **établi** : l'article est dans la loi promulguée, sans censure. T43 peut entrer une fois les écarts 1 et 2 corrigés (3 et 4 recommandés), et sous réserve de l'annotation, du relevé et du recoupement, que je n'ai pas faits.

## Ce qui est exact (ne pas retoucher)

| Fait | Source |
|---|---|
| Scrutin 6605, 13 mai 2026, rejeté ; 62 votants, 57 exprimés, 15 pour, 42 contre, 5 abstentions | `contenu-dl-scrutins/x/json/VTANR5L17V6605.json` ; compte rendu, paragraphe 4087545 |
| Objet : amendement n° 71 « de M. Coulomme et l'amendement identique suivant », suppression de l'article 6, première lecture | titre du scrutin, même fichier ; compte rendu, paragraphe 4087305 |
| Auteur : Jean-François Coulomme (PA795136), premier signataire, groupe PO845413 ; dépôt le 7 mai 2026 ; n° 132 de Marie Pochon, même date | `amendements.zip`, `json/DLR5L17N54006/PIONANR5L17BTC2755/AMANR5L17PO838901BTC2755P0D1N000071.json` et `…N000132.json` |
| Les quatre votes : Coulomme pour, Pochon pour, Descoeur contre, Battistel contre, aucun par délégation ; groupes du jour : La France insoumise - Nouveau Front Populaire, Écologiste et Social, Droite Républicaine, Socialistes et apparentés | ventilation du scrutin 6605 |
| Les quatre extraits, mot pour mot | compte rendu CRSANR5L17S2026O1N233, paragraphes 4087289 (r1, à partir de la deuxième phrase), 4087296 (r2), 4087540 (r3), 4087302 (r4) |
| Aucun amendement adopté sur l'article entre les extraits et le scrutin : la mesure n'a pas changé (A.7, point 8) | compte rendu, paragraphes 4087284 à 4087546 |
| Étape `aucune`, suite `null` pour un amendement rejeté | FORMAT.md, C9 ; simulation-2.md, §7.10 |
| Ligne 3 : identique à celle de T13 et T39 | `lot-source.json` |
| Article 6 du texte n° 2755, trois alinéas, cités exactement dans la note « Lignes » | `https://www.assemblee-nationale.fr/dyn/opendata/PIONANR5L17BTC2755.html` |

## Écarts

**Écart 1 · r1 : « Cette règle » se lit comme la règle du titre, et « maisons » trahit l'orateur.**
- Le titre appelle « la nouvelle règle » l'article à supprimer. Dans r1, « Cette règle » désigne l'inverse : le principe actuel. Lue seule, la raison semble défendre l'article, donc le côté « contre ».
- L'extrait dit « constructions isolées ». L'orateur précise deux fois qu'il ne parle pas de maisons : « une maison dont on ignore la destination et qui se révélera peut-être orientée vers une activité commerciale » (paragraphe 4087315) ; « l'article 6 ne cherche pas à soutenir l'habitat domestique ; il concerne les bâtiments à vocation commerciale » (paragraphe 4087533).
- Correction (104 signes) : « La règle actuelle évite que des constructions isolées grignotent peu à peu terres agricoles et paysages. »
- Source : compte rendu, paragraphes 4087289, 4087315, 4087533.

**Écart 2 · r2 : « ouvrirait de nouvelles constructions » n'est pas français et s'éloigne du mot.**
- L'extrait dit « en autorisant de nouvelles constructions ».
- Correction (108 signes) : « Cet article autoriserait de nouvelles constructions qui fractureraient durablement les paysages de montagne. »
- Source : compte rendu, paragraphe 4087296.

**Écart 3 · Ligne 2 : « ne romprait plus » dit plus que le texte (recommandé).**
- Le texte dit que le principe « intègre » les coupures physiques, parmi d'autres critères (habitat traditionnel, constructions implantées). Le rapport parle d'« un simple élément physique de faible portée ». Le rapporteur borne la mesure en séance : « Il ne s'agit pas d'autoriser une construction qui interviendrait à 50 ou 100 mètres après la coupure ; on reste à la limite du bâti existant. »
- « ne romprait plus » laisse croire que toute construction au-delà de toute route serait en continuité. C'est la lecture des opposants, pas celle du texte.
- Correction (84 signes) : « Une route ou une autre coupure physique ne suffirait plus à rompre cette continuité. »
- Sources : texte n° 2755, article 6 ; rapport n° 2755, commentaire de l'article 6 (`/dyn/opendata/RAPPANR5L17B2755.html`) ; compte rendu, paragraphe 4087518.

**Écart 4 · Note « Suite » : incomplète, et à mettre à jour.**
- La commission mixte paritaire ne fait pas que garder le premier alinéa. Elle ajoute un 1° qui modifie l'article L. 122-5 lui-même : « , groupes » devient « ou groupes », et les mots « traditionnelles ou d'habitations » sont supprimés. En commission mixte, Marie Pochon y voit « la modification la plus négative ». La mesure est donc entrée dans la loi sous une forme plutôt élargie sur ce point, et allégée des deux alinéas ajoutés en commission.
- « NON VÉRIFIÉ par Contenu » est à remplacer par l'issue établie au point 7.
- Correction de la note : « La commission mixte paritaire (texte n° 3068, 16 juillet 2026) garde le cœur de l'article (« Le principe de continuité intègre les caractéristiques locales de l'habitat traditionnel, les constructions implantées, l'existence de voies et réseaux et les coupures physiques. »), retire les deux autres alinéas et retouche l'article L. 122-5 (« ou groupes » ; « traditionnelles ou d'habitations » supprimé). Texte définitif : T.A. n° 336, 20 juillet 2026, article 6. Conseil constitutionnel : décision n° 2026-912 DC du 14 août 2026, « Conforme » (dossier DLR5L17N54006, acte CC-CONCLUSION). Loi n° 2026-797 du 18 août 2026. »
- Sources : `/dyn/opendata/PIONANR5L17BTC3068.html` et `/dyn/opendata/PIONANR5L17BTA0336.html`, article 6 ; `/dyn/opendata/RAPPANR5L17B3068.html`, discussion de l'article 6.

## Les huit points

**1. Titre.** Exact et neutre. « La nouvelle règle » ne dit ni assouplissement ni progrès. « Supprimer » suit la convention des titres qui retirent (A.7, point 13). Je n'ai pas trouvé mieux en 60 signes : « l'assouplissement » serait plus exact, mais c'est le mot d'un camp, et il dépasse (62 signes). À garder. Seule conséquence : l'écart 1 (r1 ne doit pas dire « cette règle »).

**2. Ligne 1.** Fidèle. L'article L. 122-5 est cité par le texte de la commission mixte (« , groupes », « traditionnelles ou d'habitations », « limitée ») et résumé par l'orateur (paragraphe 4087285 : « dans le prolongement direct des villages, des hameaux ou des agglomérations existantes »). « en principe » rend les exceptions. Limite : je n'ai pas lu le code lui-même (Légifrance hors des sites permis) ; les citations des textes de l'Assemblée concordent.

**3. Ligne 2.** Le sens est juste : rapport n° 2755 (« La coupure physique est désormais intégrée dans la continuité urbaine »), rapporteur (paragraphe 4087518), et une députée du côté des amendements de repli (paragraphe 4087558 : « ne doit pas faire obstacle à une continuité d'urbanisation »). Le mot est trop fort : écart 3. Les deux autres alinéas n'ont pas à être dits : le débat des deux côtés porte sur la coupure physique, la ligne 3 dit « ces mesures », et ces alinéas ne sont pas restés dans la loi. Un seul effet à connaître : sans l'alinéa sur le représentant de l'État, la lecture « décision locale ou nationale » n'a aucun appui dans les lignes (point 6).

**4. Ligne 3.** Identique à T13 et T39. Rien à signaler.

**5. Les raisons.**
- r1 : fidèle sur le fond ; deux mots à changer (écart 1).
- r2 : fidèle ; un verbe à changer (écart 2).
- r3 : fidèle, presque mot pour mot. « une famille » pour « une nouvelle famille » ne change rien. Détail de `a-verifier.md`, sans effet sur la fiche : ce n'est pas tout à fait la dernière intervention avant le scrutin, l'orateur conclut au paragraphe 4087542.
- r4 : fidèle. « à sec depuis cent ans » rend « n'a pas vu une goutte d'eau depuis cent ans » ; « peut suffire » rend l'exemple sans le généraliser ; « hameau » est le mot de l'oratrice plus bas dans la même intervention (« des hameaux qui peuvent compter moins de cinq maisons »). Pôle 1 : défendable, la raison plaide pour laisser bâtir. Doute dit franchement : l'oratrice parle au nom du « bon sens », et un annotateur peut y lire une raison pratique (« aucun »). Si l'annotation à l'aveugle rend « aucun », le côté « contre » aurait une inattendue sans pendant « pour » (C13) : il faudrait une autre raison, par exemple celle d'Émilie Bonnivard (paragraphe 4087294, « sécuriser des permis de construire afin que les jeunes puissent rester dans nos villages »), mais elle est du même groupe que r3 : à trancher par Contenu.
- Côtés : les quatre votes confirmés au scrutin 6605, sans délégation.
- Quatre groupes différents, aucun non-inscrit (C14).

**6. Tension et sens.** Précaution ou innovation, sens 0 : juste. Les orateurs « pour » parlent de protéger espaces et paysages, les « contre » de laisser les villages accueillir. « Décision locale ou nationale » : écartée, l'alinéa du représentant de l'État n'est pas dans les lignes et un seul orateur parle de réponse « homogène ». « Sécurité ou liberté » : aucun orateur ne plaide la liberté de bâtir en tant que telle. L'annotation à l'aveugle tranche.

**7. Le sort de la mesure : établi. L'article est dans la loi promulguée.**
- **Le Conseil constitutionnel n'a rien censuré.** Open data, dossier DLR5L17N54006, acte `CC-CONCLUSION` (uid L17-VD233380CCC), 14 août 2026 : `statutConclusion` = « Conforme » (code TCD01), `numDecision` = 912 (décision n° 2026-912 DC). Saisine du 23 juillet 2026 par soixante députés au moins.
- **La page du dossier dit la même chose** (`https://www.assemblee-nationale.fr/dyn/17/dossiers/DLR5L17N54006`, lue le 25 décembre 2026) : « Décision du Conseil constitutionnel, vendredi 14 août 2026, Conforme », puis « Loi n° 2026-797 du mardi 18 août 2026 », publiée au Journal officiel du 19 août.
- **Le champ distingue bien les censures partielles.** Dans la même copie de l'open data, il prend quatre valeurs : « Conforme » (20 dossiers), « Partiellement conforme » (18), « Conforme avec réserve » (5), « Non conforme » (1). Trois lois dont l'issue est connue portent la bonne valeur : décisions n° 2025-885 DC et n° 2025-891 DC, « Partiellement conforme » ; n° 2025-894 DC, « Conforme avec réserve ». « Conforme » veut donc dire : ni censure, ni réserve.
- **Sous quelle forme.** La loi étant conforme, son texte est le texte définitif (T.A. n° 336, adopté le 20 juillet 2026 par l'Assemblée, le 21 par le Sénat). Son article 6 : « Art. L. 122-5-1. – Le principe de continuité intègre les caractéristiques locales de l'habitat traditionnel, les constructions implantées, l'existence de voies et réseaux et les coupures physiques. » Les deux alinéas ajoutés en commission (nature du projet ; appréciation par le représentant de l'État) n'y sont plus. Un 1° retouche en plus l'article L. 122-5 (écart 4).
- **Conséquence.** Ce que dit la ligne 2 (la coupure physique entre dans la continuité) est dans la loi. « Texte rejeté. » sur l'amendement de suppression ne trompe pas le joueur : D-073 point 7 est tenu.
- **Limites.** Je n'ai lu ni la décision elle-même ni le Journal officiel (sites hors des sites permis). L'issue repose sur deux sources de l'Assemblée qui concordent, et sur le texte définitif.

**8. Le voisinage avec T33.** Les deux mesures sont distinctes pour un joueur : interdire de construire sur les glaciers ; laisser bâtir de l'autre côté d'une route au bord d'un village. Le plafond de deux textes par dossier est tenu (D-073 point 6). Mais tout le reste se répète, et il faut le savoir avant de placer le texte :
- même tension, même sens, même issue (rejeté), même date de vote affichée ;
- même auteur affiché à la révélation, à six jours d'écart ;
- Marie Pochon porte une raison « pour » dans les deux ; les deux mêmes groupes du côté « pour » ;
- la convention du second essai (annexe A.4 : « au plus deux scrutins par dossier, sur des mesures sans rapport et des tensions différentes ») ne serait pas tenue. Elle n'a pas été reprise dans D-073 point 6 : ce n'est pas un écart, c'est un choix à assumer.
- Mon avis : assez distinct pour entrer. Si une autre case P de sens 0 se libère plus loin que le jour 28, l'éloigner de T33 vaudrait mieux.

## L'accusation de l'adversaire

> Le côté « contre » a des visages (une famille, des jeunes) et un cas absurde (un ru à sec depuis cent ans) ; le côté « pour » n'a que des paysages et un verbe au conditionnel. Qui lit les quatre raisons sait quel côté est le bon sens, et devine que la suppression a été rejetée.

**Elle tient en partie, sans bloquer.**
- Ce qui tient : r4 est un cas limite, choisi pour être absurde, et r2 affirme sans montrer. Le côté « contre » paraît un peu plus concret.
- Ce qui ne tient pas : le déséquilibre est celui du débat, pas de la rédaction (les partisans de l'article ont parlé par exemples, ses adversaires par principes). r1, une fois corrigée, est concrète (constructions isolées, terres agricoles). Les groupes ne dessinent pas un camp net : un groupe de gauche est du côté « contre ». Aucune ligne n'annonce le vote : le titre en « Supprimer » compte 6 adoptés pour 9 rejetés dans la fenêtre (note « Choix », non recomptée ici).
- Pour resserrer, sans obligation : donner à r2 le fait concret de sa propre oratrice, dans le même extrait. Proposition (99 signes) : « En montagne, un cours d'eau, une falaise ou une voie ferrée n'ont rien d'une coupure de faible portée. » Elle répond terme à terme à r4. Risque : son côté se lit moins bien à l'aveugle ; à ne retenir que si l'annotation retrouve le côté du premier coup. Sinon, garder r2 avec l'écart 2 corrigé.

## Décisions antérieures touchées

Aucune. D-073 points 6, 7 et 8 sont tenus. La convention A.4 du second essai (tensions différentes dans un même dossier) n'est pas tenue ; elle ne vaut pas pour le jeu (point 8).

## Limites et doutes

- Je n'ai pas lu `docs/decisions.md` en entier (trop long pour le temps donné) : seulement D-073 et D-074. `docs/projet.md` n'a pas été relu pour cette passe.
- Point 7 : établi sur les sources de l'Assemblée, sans lecture de la décision ni du Journal officiel.
- Le pôle de r4 et la lisibilité du côté de r1 corrigée sont à confirmer par l'annotation à l'aveugle. Les comptes du lot (formes, rejets, commissions, orateurs) n'ont pas été recomptés. Le recoupement avec les essais n'a pas été fait ici.
