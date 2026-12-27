<!-- Verdict du Vérificateur (modèle de relecture), recopié mot pour mot par l'orchestrateur (27 décembre 2026). -->

# D-180 et D-181 : le verdict du Vérificateur

**VERDICT : OK avec corrections.** Le fond tient (les mots, la phrase de source, les limites d'Apple, le test des lecteurs), mais le journal attribue mal plusieurs positions et la fiche garde trois traces de l'ancienne version.

**NOTE DE CLARTÉ : 7/10.** La fiche se lit bien ; D-180 est dense mais ordonné ; D-181 est clair, sauf là où il résume un désaccord qui n'est pas le bon.

Je n'ai rien écrit. Le code n'est pas encore changé : `jeu/public/textes/accueil.js:17` et `jeu/outils/legendes-app-store.ts:42` portent encore les anciens mots.

## 1. Exactitude

**D-180**

- **La consigne du porteur est paraphrasée, et adoucie.** L'entrée écrit « ne plus présenter le jeu par « l'Assemblée » ni « texte de loi » ». Le porteur a dit « ne mentionne pas », et n'a pas dit « texte de loi » : c'est un ajout de l'équipe dans D-173 point 4. Correction 1.
- **Point 2, « c'est la loi »** est entre guillemets, mais Juridique écrit « c'est devenu la loi » (`mot-assemblee-juridique.md`, partie 4). Correction 2.
- **Point 5 oublie une condition.** UX rappelle que le porteur joue un soir la version qui part (inventaire, partie 3). `pas-a-pas-app-store.md` 1.3 et ligne 612 la tiennent. Correction 3.
- **Point 7 oublie une décision touchée** : les mots de l'accueil de la version publique (D-075, D-077), que l'inventaire d'UX liste. Je n'ai pas relu ces deux entrées. Correction 4.
- **Point 8, « chacun de son côté ».** Aucun des quatre lecteurs ne le dit ; voir le jugement du test en section 8. Correction 5.
- **Point 8, « puis la suite de la phrase les corrige »** n'est vrai pour aucun des quatre :
  - G relit la phrase ;
  - H est corrigé par le début de la phrase ;
  - I et J écrivent « Ensuite j'ai compris ».
- **Point 8, « une seconde »** : I ne le dit pas.
- **Point 8 passe sous silence trois relevés sur « vote »** :
  - I : « Devine mes votes » peut faire croire qu'il s'agit du parti pour lequel on vote ;
  - I et J : « J'ai voté sur 3 vraies propositions politiques » fait penser à une consultation officielle ;
  - H, I et J : le même mot sert pour leur avis et pour le vrai vote.
- **Point 8, la liste de ce que « les quatre relèvent aussi » est incomplète.** Trois autres points sont relevés par les quatre :
  - « les proches que tu invites voient tes réponses » : et si l'invité ne rejoint pas, ou si le lien est transféré ?
  - « jamais confiées à une IA », puis « rédigés avec une IA » ;
  - la gêne que le cercle voie le portrait.
- **Point 9 teste une phrase retirée** : « tu devines ce qu'ont voté tes proches » n'est plus dans le produit. Correction 6.
- **Point 2, « n° 20 à 25, 27 »** : le n° 24 (les mots-clés) ne change pas, comme le dit le point 3. Écrire « n° 20 à 23, 25, 27 ».
- **Le reste est exact.** Les phrases de l'accueil, de l'invitation, de l'aperçu et de la fiche correspondent mot pour mot aux rapports et à `mots-sans-assemblee-lecture-v2.md`. Les quatre notes de 7 sont justes, comme les renvois à Juridique et à Contenu.

**D-181**

- **Point 3 nomme un désaccord qui n'existe pas, et tait le vrai.**
  - Game design écrit « l'équipe, par délégation, après l'avis de Juridique », et « revient au porteur si Juridique voit un risque à son nom ». Juridique le voit. Les deux positions convergent donc vers le porteur.
  - Le désaccord que Juridique nomme est avec Cohérence, et avec un lecteur strict de D-102 point 1.
  - Le vrai désaccord entre les deux porte sur l'ordre et le calendrier. Game design place la voie 2 en deuxième, « prête avant la mi-janvier », en relais « à partir du jour 32 ». Juridique la place en dernier : « ne pas compter sur elle pour les jours 32 à 36 ».
- **Point 3, « elle ne comble presque rien avant la fin janvier (Juridique, Game design) »** : faux pour Game design. Il écrit « rien avant le 10 janvier environ », puis relais dès le jour 32, vers le 22 janvier.
- **Point 3 s'écarte des deux avis sans le dire.** Les deux demandent de préparer la voie 2 dès maintenant (le QCM et C26 pour Juridique, une version du serveur avant la mi-janvier pour Game design). L'entrée reporte le QCM après l'envoi. C'est défendable, mais c'est un arbitrage de l'orchestrateur. Correction 7.
- **Point 4.** L'attribution de l'ordre est exacte. Mais avec la voie 2 en attente, l'ordre retenu de fait est celui de Juridique (1, 3, 2), avec la condition de Game design. Le dire. Manquent aussi :
  - les trois conditions de Juridique pour la voie 3 ;
  - la « lecture nouvelle de D-171 point 3 », que Game design demande d'inscrire au journal le jour où la voie s'ouvre.
- **Point 5.** L'estimation de Game design vaut pour les trois voies ensemble. Une seule est ouverte : pour elle, il donne « 2 à 6 jours, à vue de nez ». Les deux dates manquent : la marge casse vers le 8 janvier, le mur est vers le 22. Correction 8.
- **Point 2.** « Entre deux pistes qui se valent… » est rangé sous « toutes obligatoires ». Game design écrit « une préférence, pas une règle ».
- **Point 1.** « Finir les pistes, puis la voie 1 » est l'ordre de Game design. Juridique dit « en parallèle ». L'accord porte sur la voie 1 tout de suite et sans le porteur, pas sur cet ordre.
- **Il manque la ligne due au porteur** (D-102 point 1). Juridique demande « une ligne dans le prochain message sur les textes ».
- **L'en-tête** dit « n'a trouvé aucun texte neuf ». Contenu écrit : aucun candidat n'a tenu toutes les règles « dans les 60 minutes ». Nuance à garder.

**La fiche**

- **Le tableau des longueurs n'a pas été recompté.** Il affiche encore 155 (163 octets) et 1 502 (1 583 octets), 286 mots. Mon compte à la main, à refaire par le script :

| Champ | Affiché | Mon compte | Limite |
|---|---|---|---|
| Texte promotionnel | 155 (163 octets) | 148 (153 octets) | 170 |
| Description | 1 502, 286 mots | environ 1 586, environ 297 mots | 4 000 |

  Le compte de la description est déduit des trois lignes changées (−13, +8, +89). Les deux limites sont tenues largement.
- **Ligne 130** : « L'étiquette « Un vrai texte de l'Assemblée nationale » reste à l'écran. » C'est faux pour la version qui part si D-180 est appliqué.
- **Même paragraphe** : les captures sont dites « faites » sur la version 25, « celui qui part ». Or elles sont à refaire (D-180 points 5 et 6), et la légende du tableau ne correspond plus aux images rangées ni à `legendes-app-store.ts:42`. Correction 9.
- **L'en-tête de la fiche ne porte aucune note du 27 décembre.** Chaque modification précédente a la sienne.
- **Ligne 60**, déjà là avant : « le jeu en quatre lignes », alors qu'il y a cinq puces. À corriger au passage.
- **La copie** dans `pas-a-pas-app-store.md` (4.5 b, c, d, lignes 359 à 387) est identique mot pour mot à la fiche.
- **La fiche dit-elle vrai pour la version envoyée ?** Oui. Chaque texte vient de l'Assemblée, « proposition » est exact au sens courant (Contenu), et « le vrai vote des élus » est exact.
- **« des élus »** n'a été relu ni par UX ni par Juridique : il vient du lecteur G. I et J l'ont compris. Interprétation raisonnable, à laisser.

**La phrase de source exigée par Juridique** est là, en tête de « BON À SAVOIR », dans les deux fichiers, mot pour mot. La non-affiliation suit, après la phrase sur l'IA. Juridique écrivait « suivie de » : lecture raisonnable, et c'est l'ordre testé par I et J. À laisser.

## 2. Décisions modifiées

- **D-173 point 4 est renversé sans que ce soit dit.** Écrit le même jour sur la même phrase du porteur, il disait : « cette phrase n'ouvre rien d'autre ici », les textes validés « ne changent qu'à sa demande », et « la question de l'écran du jeu lui est posée ». D-180 écrit « Applique D-173 point 4 » et tranche sans poser la question.
  - La délégation le permet (D-102 point 1).
  - La direction est celle du porteur (« pour la millième fois »).
  - Mais l'entrée doit dire « Modifie », et l'annonce doit le dire. Correction 4.
- **Les deux QCM qu'UX voulait poser** (« À 18h », « Quand ») sont tranchés par délégation. C'est permis, à dire en une ligne chacun.
- **L'option 1 ajoute une mention neuve de l'Assemblée**, dans la ligne datée de 18h. C'est après un « ne mentionne pas » du porteur. Elle est fondée (Juridique), mais c'est le choix qu'il renversera le plus probablement. L'annonce doit le lui montrer en clair, avec la liste des endroits où le mot reste.
- **L'ajout de « campagne », « candidat », « élection »** aux mots écartés est, selon Juridique, « à ratifier avec les garde-fous (D-074 point 5) ». Le point 4 ne le dit pas.

## 3. Décisions écartées réintroduites

Rien à signaler. Le repli « une vraie proposition, déjà votée » est écarté et le reste.

## 4. Lignes rouges (§9)

Rien à signaler sur ce que j'ai lu : aucune mise en scène du désaccord, aucun nom, aucun classement. Je n'ai pas relu le §9 dans cette passe (voir Limites) ; Juridique le déclare respecté.

## 5. Sur-promesses et inventions

- « Les quatre disent… chacun de son côté » (section 1).
- D-181 point 5 : l'estimation des trois voies est appliquée à une seule.
- Fiche, ligne 105 : « s'il reste de la place ». Il reste 7 caractères sur 100, et « ,politique » en demande 10. La réserve couvre le cas ; à laisser.

## 6. Clarté pour un lecteur neuf

- **La fiche est claire.** Les quatre lecteurs en tirent le jeu.
- **D-180 point 8 mélange trois choses** : le résultat du test, ce qui est à dire au porteur, et ce qui existait avant. Les séparer en trois phrases.
- **D-181 point 3** : une fois le désaccord corrigé, il se lit en une fois.

## 7. Format

Rien à signaler pour des entrées de journal. Les messages au porteur ne sont pas dans ce livrable ; ils devront se lire sans codes (D-082).

## 8. Niveau d'exigence, le test, et le jour dans l'accueil

**Le test des quatre idées : réussi, avec une réserve.**

| Lecteur | Version lue | Proposition politique | Chacun de son côté | On devine qui a répondu quoi | 18h | Note |
|---|---|---|---|---|---|---|
| G | première | oui | implicite | oui | oui | 7 |
| H | première | oui | implicite | oui | oui | 7 |
| I | finale | oui | implicite | oui | oui | 7 |
| J | finale | oui | implicite (« Chacun dit… ») | oui | oui | 7 |

- **La réserve.** Aucun ne dit « chacun de son côté ». L'idée est portée par la devinette : on ne devine que ce qu'on n'a pas vu. Je la compte comme portée (D-173 : « l'idée compte, pas le mot »). Mais les textes eux-mêmes ne la disent nulle part, alors que la vidéo dit « Chacun vote, chez soi. », et le brief des lecteurs ne la demandait pas.
- **Le seuil.** Seuls I et J ont lu la version qui part. Ils suffisent : deux lecteurs, tous réussissent.
- **La marge.** Les quatre sont à 7, le seuil exact. Chacun dit qu'il « bafouillerait » sur le jour.

**Le jour, même jour ou lendemain : je recommande de corriger maintenant, par UX, avec repli.**

- **Pourquoi maintenant.**
  - C'est le seul relevé des quatre sur quatre qui touche une phrase que D-180 réécrit déjà.
  - L'accueil est embarqué dans l'application. Le corriger après l'envoi coûte une relecture d'Apple, l'argument même du point 5.
  - Les mots existent déjà, validés par le porteur et passés au test, dans la vidéo : « Le lendemain, tu devines », puis « À 18h, tout se révèle » (D-173 point 3).
- **Les mots proposés** (161 signes, moins que les 166 de l'accueil actuel, donc D-112 devrait tenir) :
  « Chaque jour, tu votes sur une vraie proposition politique. Le lendemain, tu devines ce qu’ont répondu tes proches. À 18h, ton cercle découvre qui avait dit quoi. »
  - « tu votes » garde son objet dans la même phrase (condition de Juridique).
- **Ce qu'il ne faut pas changer.** L'aperçu et la page `/` : l'invité y lit un défi immédiat, « le lendemain » l'embrouillerait. Ils sont servis par le serveur et peuvent changer sans Apple.
- **Les conditions.**
  - UX valide les mots. Ce n'est pas une retouche de l'orchestrateur : cela touche le parcours.
  - L'écran est vérifié d'un bloc.
  - Deux nouveaux lecteurs à l'aveugle passent (D-173 : toute retouche refait le test).
- **Le repli.** Si l'une manque avant la fabrication, la phrase de D-180 part telle quelle. Elle passe le test, et la correction suit avec la première mise à jour.

**Le circuit.** UX, Juridique et Contenu ont contribué à D-180 ; Game design et Juridique à D-181. Il n'y a pas de défaut de circuit. Cohérence doit encore passer ; la revue de code et la Direction artistique (captures) restent dues, comme l'entrée le dit.

## CORRECTIONS PROPOSÉES

1. **D-180, en-tête.** Remplacer la première phrase par : « Le porteur, le 27 décembre, mot pour mot (D-173 point 4) : « Pour la millième fois, ne mentionne pas "l'assemblée" surtout que ça sera aussi des textes qui ne sont pas de l'assemblée, mentionne vote sur une proposition politique. » Lecture de l'équipe : ce qui présente le jeu ne nomme plus l'Assemblée ; ce qui dit un fait la nomme encore (point 3). Cette lecture est dite au porteur, avec la liste des endroits où le mot reste. »
2. **D-180 point 2.** « laissait lire « c'est la loi » » devient « laissait lire « c'est devenu la loi » ». Et « n° 20 à 25, 27 » devient « n° 20 à 23, 25, 27 ».
3. **D-180 point 5.** Après « vues par la Direction artistique », ajouter : « et si la règle du jour de l'envoi tient (`pas-a-pas-app-store.md`, 1.3 : la version que le porteur a jouée, et aucune autre) ». À la fin, ajouter : « Dans le second cas, la fiche et le site peuvent partir avec les nouveaux mots et l'application après (Juridique, point 6) : la capture 1 garde alors l'ancienne étiquette, seule sa légende change. »
4. **D-180 point 7.** Remplacer « **Applique** D-173 point 4 (…) » par : « **Modifie D-173 point 4** : il réservait ces textes à la demande du porteur et annonçait une question sur l'écran du jeu ; l'équipe tranche par délégation (D-102 point 1), dans le sens de sa phrase, et le lui dit dans l'annonce du lundi. Le conflit prévu sur la source n'a pas lieu : Juridique ne la juge due ni sur l'étiquette ni à l'accueil. » Ajouter aux décisions modifiées : « les mots de l'accueil de la version publique (D-075, D-077) ». Au point 4, après « un nom de parti » : « (ajout de Juridique à sa partie 6 point 6, à ratifier avec les garde-fous, D-074 point 5) ».
5. **D-180 point 8.** Remplacer, de « Les quatre disent » à « (D-002, qui ne change pas) », par :
   « Jugement du Vérificateur : les quatre disent, avec leurs mots, qu'on donne son avis sur une proposition politique, qu'on devine ce qu'ont répondu les autres, et que tout se découvre à 18h. Aucun ne dit « chacun de son côté » : l'idée n'est portée que par la devinette, et aucun des textes lus ne la dit. Chacun note 7 sur 10, le seuil. Seuls I et J ont lu la version qui part.
   **À dire au porteur.** Le mot « vote » fait d'abord penser aux élections, chez les quatre, puis ils comprennent. I et J ont cru un instant à une consultation officielle (« J'ai voté sur 3 vraies propositions politiques »). Pour I, « Devine mes votes » peut faire croire au vote pour un parti. H, I et J relèvent que le mot sert aussi pour le vrai vote. C'est le mot du porteur ; on le garde. Il peut revenir à « Tu donnes ton avis », que Juridique juge aussi sûr.
   **Relevé par les quatre, et qui existait avant ce changement.** Le jour : l'accueil laisse croire que tout se passe le même jour, la fiche dit « le lendemain » (correction proposée à UX avant l'envoi, sinon après). La promesse en tête de la fiche leur paraît contredire « Tu donnes ton avis » (D-002, qui ne change pas ; dit au porteur en une ligne). « Les proches que tu invites voient tes réponses » : et si l'invité ne rejoint pas ? « Jamais confiées à une IA », puis « rédigés avec une IA ». La gêne que le cercle voie le portrait. Ces trois derniers sont à reprendre par UX et Juridique après l'envoi. »
6. **D-180 point 9.** Remplacer la deuxième question par : « En lisant « J'ai voté sur 3 vraies propositions politiques. Devine mes votes », à quoi as-tu pensé ? »
7. **D-181 point 3.** Remplacer, de « Désaccord nommé » à la fin, par : « Sur qui décide, les deux avis convergent : Game design la juge délégable sauf si Juridique voit un risque au nom du porteur ; Juridique le voit et recommande un QCM (débats de campagne, responsabilité éditoriale à son nom, D-044 point 1, D-075), avec six conditions (dont un délai de 14 jours entre le vote et le service, et aucun candidat déclaré cité). Juridique nomme un désaccord possible avec Cohérence, pour qui C26 n'est pas une décision du porteur. Désaccord entre les deux, sur le calendrier : Game design la place en deuxième, prête avant la mi-janvier, en relais dès le jour 32 ; Juridique la place en dernier et ne compte pas sur elle pour les jours 32 à 36 (premier vote servi vers le 20 janvier au plus tôt). Les deux demandent de la préparer dès maintenant. Arbitrage de l'orchestrateur, qui s'écarte des deux sur ce point : le QCM part après l'envoi à Apple, pour ne rien ajouter au porteur avant ; Back-end peut préparer C26 sans attendre. »
8. **D-181, points 1, 2, 4 et 5.**
   - Point 1, ajouter : « Juridique lit les pistes en parallèle de la voie 1, Game design d'abord. Dit au porteur en une ligne, dans le prochain message sur les textes (Juridique). »
   - Point 2, dernière phrase : la faire précéder de « Une préférence, pas une règle (Game design) : ».
   - Point 4, ajouter : « De fait, l'ordre retenu est celui de Juridique (1, 3, 2), avec la condition de Game design. Le jour où elle s'ouvre, une entrée inscrit la lecture nouvelle de D-171 point 3 (Game design) et les trois conditions de Juridique (la mesure, l'issue gardée, la phrase du registre relue). »
   - Point 5 : « ensemble, les voies » devient « les trois voies ensemble », suivi de : « Seule la voie 1 est ouverte : 2 à 6 jours, à vue de nez (Game design). La marge de 14 jours casse vers le 8 janvier ; le mur est le soir du jour 32, vers le 22 janvier. »
9. **La fiche.**
   - Tableau : recompter par le script (attendu : 148 et 153 octets ; environ 1 586 signes et 297 mots).
   - En-tête, ajouter : « *27 décembre 2026, D-180 : le texte promotionnel, trois lignes de la description, la phrase de source en tête de « BON À SAVOIR », la légende de la capture 1, les lignes sur « politique » et la règle 6 de 2.1 changent (UX, Juridique). Longueurs recomptées. Les quatre captures sont à refaire sur la version qui part.* »
   - Ligne 130 : « L'étiquette « Un vrai texte de l'Assemblée nationale » reste à l'écran. » devient « L'étiquette est celle du jeu, telle qu'elle est à l'écran dans la version qui part (règle 6). » Ajouter après « sur le code de la version 25 » : « Depuis D-180, elles sont à refaire sur la version qui part : l'étiquette et la légende de la capture 1 changent, et `legendes-app-store.ts` suit le tableau. »
   - Ligne 60 : « le jeu en quatre lignes » devient « le jeu en cinq lignes ».
10. **L'accueil**, si UX le valide avant la fabrication (section 8) : « Chaque jour, tu votes sur une vraie proposition politique. Le lendemain, tu devines ce qu’ont répondu tes proches. À 18h, ton cercle découvre qui avait dit quoi. » D-180 point 2, première puce, et la fin du point 8 suivent.

## CE QUI EST CORRECT

- Les mots de remplacement de D-180 point 2, mot pour mot conformes à UX et à Juridique.
- La règle « cadre ou fait » du point 1, et « répondu » pour ce qu'on devine.
- Le point 3 (ce qui ne change pas) et le point 6 (capture jamais retouchée).
- La levée de « politique » et ses deux exceptions (mots-clés, ligne du portrait) : lignes 95, 105 et 155 de la fiche conformes au texte de Juridique.
- La règle 6 de 2.1, réécrite sans citer les mots.
- La description, le texte promotionnel et les mots-clés, identiques dans la fiche et dans le guide, sous les limites d'Apple.
- La phrase de source et la non-affiliation.
- La partie 3 de la fiche, qui prévoit déjà les questions de campagne.
- D-181 : les conditions de la voie 1, l'attribution de l'ordre de la voie 3, le renvoi à D-074 point 4.

## Décisions antérieures touchées

- **Par ce verdict : aucune.**
- **Par les corrections proposées :**
  - D-173 point 4, à dire « modifié » et non « appliqué » ;
  - D-075 et D-077 (les mots de l'accueil), à ajouter à la liste ;
  - D-112, à vérifier sur l'écran si l'accueil gagne « Le lendemain ».

## Limites

- **Sources non lues en entier.** En douze minutes, je n'ai lu ni `docs/decisions.md` en entier, ni `docs/projet.md`, ni `docs/vision.md`, ni `docs/produit.md`, contrairement à ma définition. J'ai lu D-102, D-173, D-175 à D-181, les onze rapports cités, la fiche en entier et la partie 4.5 du guide. Une décision non lue peut contredire un point. Le §9 et le contenu de D-075 et D-077 n'ont pas été relus : je m'appuie sur UX et Juridique.
- **Les longueurs sont comptées à la main.** Celle de la description est déduite de l'ancien total, que je n'ai pas recompté. Le script fait foi.
- **Je n'ai pas vu l'écran d'accueil.** « 161 signes contre 166 » ne prouve pas que le texte tient d'un bloc : UX ou Front-end doit le vérifier.
- **« Le lendemain » dans l'accueil** suppose que la boucle quotidienne est bien « répondre le jour, deviner le lendemain, révélation ce lendemain à 18h ». Je le tire de la fiche (partie 2) et de la vidéo, pas de `docs/produit.md`.
- **Les quatre lecteurs sont des agents, pas des personnes**, et sur le même modèle que moi : c'est un second regard, pas un regard indépendant. Les quatre notes à 7, pile au seuil, et leurs formulations proches invitent à la prudence. À tester avec de vraies personnes : les questions de D-180 point 9, plus « Tu réponds aujourd'hui : quand devines-tu, et quand vois-tu le résultat ? ».
- **Rien n'a été ouvert** sous `jeu/textes/`, `docs/essai/` ni `a-ne-pas-ouvrir`. Dans le code, j'ai seulement lu par recherche deux lignes : `jeu/public/textes/accueil.js` et `jeu/outils/legendes-app-store.ts`.

Fichiers relus :
- docs/decisions.md (lignes 4303 à 4336, et les entrées citées)
- docs/etape-6/sortie/fiche-app-store-textes.md
- docs/etape-6/pas-a-pas-app-store.md (lignes 340 à 414)
- docs/etape-6/rapports/mot-assemblee-inventaire-ux.md
- docs/etape-6/rapports/mot-assemblee-juridique.md
- docs/etape-6/rapports/mot-assemblee-contenu.md
- docs/etape-6/rapports/mots-sans-assemblee-lecteur-g.md, -h.md, -i.md, -j.md
- docs/etape-6/rapports/mots-sans-assemblee-lecture-v1.md, -v2.md
- docs/etape-6/rapports/textes-trois-voies-game-design.md
- docs/etape-6/rapports/textes-trois-voies-juridique.md
