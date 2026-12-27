<!-- Avis de Cohérence (modèle de relecture), recopié mot pour mot par l'orchestrateur (27 décembre 2026). -->

# D-180 et D-181 : l'avis de Cohérence

**VERDICT**
- **D-180 : incompatible sur un point (la délégation), compatible avec réserves sur le reste.** Un bloquant, treize « à corriger », quatre mineurs.
- **D-181 : compatible avec réserves.** Aucun bloquant, six « à corriger », deux mineurs.
- **La fiche et le guide : compatibles avec réserves.** Les deux blocs à coller sont identiques mot pour mot (fiche lignes 55, 63 à 80, 102 ; guide lignes 359, 365 à 382, 387). Trois « à corriger » dans la fiche.

Je n'ai pas pu lancer git : j'ai lu les fichiers dans leur état actuel, pas le diff de `a8d49573` ni du commit d'avant.

---

## 1. D-180 — bloquant

### B1. La délégation ne tient pas telle qu'elle est écrite : D-180 dit « Applique D-173 point 4 », elle le modifie

- **Livrable, point 7** : « **Applique** D-173 point 4 (la question annoncée pour l'écran du jeu, avant l'envoi […]) et **répond** à D-175 point 7 ».
- **D-173 point 4** : « Les textes publics déjà validés qui disent « Assemblée » (`docs/vision.md`, l'écran du jeu, « Un vrai texte de l'Assemblée nationale · auteur masqué », D-135 point 1) **ne changent qu'à sa demande** ; **la question de l'écran du jeu lui est posée** avec la vidéo, avant l'envoi à Apple. »
- **D-175 point 7** : « **la question est posée au porteur** avec celle de l'écran du jeu, avant l'envoi à Apple ». D-179 point 4 s'y rattache aussi.
- **D-142 point 5** : la phrase « chaque jour, un vrai texte de l'Assemblée » relève du §1 et de D-004 ; « le texte réécrit reviendra au porteur (D-102 point 3) ».
- **L'inventaire d'UX** : les trois façons de dire le vote à 18h sont « à poser au porteur », avec deux projets de QCM (« À 18h », « Quand »). D-180 tranche les deux sans dire qu'elle écarte cette demande.

Trois journaux annoncent une question au porteur ; D-180 la remplace par une décision d'équipe. Si le porteur a redemandé, depuis D-173, d'appliquer la consigne au jeu, son message doit être cité mot pour mot dans le contexte : aujourd'hui, « Le porteur, le 27 décembre : … » paraphrase la phrase déjà consignée en D-173 point 4, qui portait sur la vidéo.

Ce qui revient au porteur, à mon sens (D-102 point 3, vision) :
- la phrase qui présente le jeu à l'accueil, sur la page `/` et dans l'aperçu ;
- « tu votes » à la place de « Tu donnes ton avis » ;
- « à l'Assemblée nationale » à 18h, que D-180 ajoute dans une phrase neuve.

Le reste est délégable, avec une ligne au porteur : l'étiquette, « Adopté ou rejeté ? », le détail de la fiche, le moment.

**Correction, deux voies.**

(a) Recommandée : poser le QCM avant la fabrication de la version qui part. Le titre devient « … · Proposé par l'équipe ; les points 1 (le mot « vote »), 2 (l'accueil, la page, l'aperçu, la ligne de 18h) reviennent au porteur (D-102 point 3) ; le reste décidé par délégation (D-102 point 1) ». Dans le point 7, remplacer « **Applique** D-173 point 4 (…) et **répond** à D-175 point 7 (…) » par :

> « **Modifie D-173 point 4** (« les textes publics déjà validés […] ne changent qu'à sa demande ; la question de l'écran du jeu lui est posée ») : l'équipe lit le message du porteur du 27 décembre comme cette demande, et lui pose en QCM, avant la fabrication, les trois choix qui touchent la façon de présenter le jeu (D-102 point 3) : le mot « vote » ou « avis » ; la source à 18h (les trois options d'UX) ; le moment. **Répond** à D-175 point 7 et à D-179 point 4, sous la même réserve. »

(b) Si l'orchestrateur maintient la délégation : écrire au moins « **Modifie D-173 point 4** : la question annoncée n'est pas posée ; l'équipe lit la consigne du 27 décembre comme la demande ; **écarte** les deux QCM proposés par UX (inventaire, partie 2) ; **touche D-142 point 5** (la phrase du §1 réécrite devait revenir au porteur) », et le dire au porteur dans l'annonce, avant son « allez-y ». Je ne recommande pas (b) : la réserve de D-102 point 3 est « sans exception ».

---

## 2. D-180 — à corriger

**C1. Le pied d'entrée contredit le point 8.** Pied : « les phrases publiques, par deux lecteurs à l'aveugle ». Point 8 : quatre lecteurs ont déjà lu. Et D-173 point 2 : « Le Vérificateur, ni l'orchestrateur ni le constructeur, juge si les deux phrases portent les quatre idées ». Le point 8 donne le résultat sans juge. Correction du pied : « *À relire par Cohérence et le Vérificateur, qui juge aussi le test à l'aveugle du point 8 (D-173 point 2) ; le code, par une revue à part.* » Au point 8, après « chacun note 7 sur 10 » : « , le seuil exact, sans marge ; le jugement du test revient au Vérificateur ».

**C2. Le point 9 teste une phrase que le point 1 a retirée.** Point 9 : « En lisant « tu devines ce qu'ont voté tes proches » ». Point 1 : « ce que devine le joueur se dit donc « ce qu'ont répondu tes proches » ». Correction : « En lisant « tu votes sur une vraie proposition politique » et « Devine mes votes », à quoi as-tu pensé ? ».

**C3. Le point 8 omet trois constats des lecteurs, dont deux touchent des mots interdits par le point 4.**
- Lecteurs i et j, sur la version finale : c'est la phrase de l'invitation, « J'ai voté sur 3 vraies propositions politiques », qui fait croire à « un vrai scrutin ou à une consultation officielle » (i), « une consultation officielle ou une pétition » (j). Le point 1 la présente comme réglée (« porte son objet dans la phrase d'avant »).
- Lecteurs h et i : « vraie proposition politique : […] une promesse de candidat ? ». C'est la question de test de Juridique (« as-tu pensé au programme d'un candidat ? »), et le mot « candidat » est écarté au point 4.
- Lecteur j : « ressemble plus à un avis de sondage qu'à un vote ». Lecteur h : « Trois sens pour le même mot ».

À ajouter au point 8 : « Deux lecteurs de la version finale (i, j) disent que la phrase de l'invitation leur a fait croire, une seconde, à un scrutin ou à une consultation officielle ; deux (h, i) se demandent si « proposition politique » veut dire une promesse de candidat ; un (j) pense à un sondage. À dire au porteur avec le choix du mot. »

**C4. « Le conflit prévu n'a pas lieu » est trop large.** Juridique ne juge la source due ni sur l'étiquette ni à l'accueil. Il la juge due sur la page de l'App Store (« Le n° 23 n'est pas facultatif ») et la recommande à 18h. D-173 point 4 : « Si Juridique juge la source due […], le conflit avec cette règle revient au porteur. » Correction : « Juridique ne juge la source due ni sur l'étiquette ni à l'accueil. Il la juge due sur la page de l'App Store et la recommande dans la ligne de 18h : ces deux phrases nomment l'Assemblée, comme un fait ; dit au porteur (D-173 point 4). »

**C5. La phrase de source dit ce que le porteur dit faux pour la suite.** Fiche : « Les propositions et leurs votes viennent des données publiques de l'Assemblée nationale. » Porteur (D-173 point 4) : « ça sera aussi des textes qui ne sont pas de l'assemblée ». C'est exact pour la version 1.0, et la fiche (partie 3) prévoit de la changer. Mais la page publique nomme maintenant l'Assemblée deux fois dans « BON À SAVOIR », et les lecteurs g et h redisent le jeu en « une vraie proposition de loi ». À écrire au point 3 ou 4 : « La description nomme l'Assemblée deux fois, dans « BON À SAVOIR » : la source (Juridique) et la non-affiliation. Vrai pour la version 1.0 ; à récrire avec les questions de campagne (fiche, partie 3). »

**C6. Les mots-clés gardent « loi, assemblée, nationale, parlement » sans raison dite.** Le point 3 les range dans « ce qui ne change pas ». Ils ne disent pas un fait : ils font trouver le jeu par ces mots. La règle du point 1 ne les couvre pas. UX : « au choix » ; Juridique : garder (« invisible, et vraie pour la version 1.0 »). Correction : « les mots-clés de la fiche (« loi », « assemblée », « nationale », « parlement » : invisibles sur la page, gardés sur l'avis de Juridique ; UX les laissait au choix) ; dit au porteur ».

**C7. Décisions touchées non dites, à ajouter au point 7.**
- **D-175 point 2** (« Tiennent : la page `/`, identique à l'octet, version Chrome allumée ») : la page `/` change (n° 16).
- **D-175 point 5** : les tests cités valent pour la tête `afea2078` ; ils sont à refaire sur la tête qui porte ces mots. Le message de 18h est une liste fermée avec son test.
- **`sortie/juridique.md` partie 6 point 6 et D-074 point 5** : le point 4 ajoute « campagne », « candidat », « élection », un nom de parti. Juridique : « un ajout à ratifier avec les garde-fous ». À écrire : « **Étend** `sortie/juridique.md`, partie 6, point 6 (D-074 point 5) ».
- **D-179 point 4** : reçoit sa réponse.
- **D-077** (les mots de l'accueil de la version publique), que l'inventaire d'UX cite et que le point 7 ne reprend pas.
- **D-142 point 5** : voir B1.

**C8. Le repli du point 5 ne dit pas ce que deviennent la fiche, le guide et le deuxième proche.** La fiche et le guide portent déjà les mots nouveaux. Si l'application part avec les anciens, il faut l'écrire : « Dans ce cas : la fiche garde ses mots (Juridique, point 6 : deux choses vraies) ; la capture 1 garde l'étiquette de l'application, seule sa légende change ; l'aperçu du lien dit encore « Assemblée », et D-175 point 7 reste ouverte : aucun lien à un deuxième proche avant la correction. »

**C9. L'annonce du lundi.** D-102 point 2 : chaque version est annoncée avant, « avec ce qu'elle contient ». L'annonce du lundi 28 a déjà été relue (D-175, D-179) sans ces mots. À écrire au point 5 : « Le paragraphe ajouté à l'annonce repasse par Cohérence et le Vérificateur ; si l'annonce est déjà partie, une seconde part avant la mise en ligne. » Je n'ai pas vérifié si elle est partie.

**C10. Deux vocabulaires sur les surfaces publiques.** Point 1 : « « voter » reste au joueur et au vrai vote ». Mais la fiche ne dit jamais que le joueur vote : « Tu donnes ton avis » (description, capture 1), « le vrai vote des élus ». L'accueil, l'aperçu et l'invitation disent « tu votes ». Les lecteurs h et j le relèvent. Le vocabulaire du projet est « position », « donner son avis » ; D-128 : « c'est pas pour et contre ». Ce n'est pas une contradiction à corriger seul : c'est le choix à poser (B1). À écrire au point 3 : « La fiche garde « Tu donnes ton avis » : sur la page de l'App Store, le joueur ne « vote » pas (écart voulu, ou à aligner selon la réponse du porteur). »

**C11. « C'est le mot du porteur » : à préciser.** Il l'a dit pour la vidéo (D-173 point 4 : « Dans la vidéo, on dit un vote sur une proposition politique »). Son extension à l'accueil est la « lecture de l'équipe, renversable ». Correction au point 8 : « C'est le mot du porteur pour la vidéo, étendu au jeu par l'équipe ».

**C12. « Adopté ou rejeté ? » le soir d'un tour.** Juridique : « à surveiller, non bloquant », avec une parade après la sortie (la veille et le jour de chaque tour, la forme « Qui avait dit quoi ? »). D-180 n'en garde rien. À ajouter au point 9 ou dans `sortie/echeances.md` : « Le message de 18h la veille et le jour de chaque tour : à revoir par Back-end et Juridique après la sortie (Juridique, point 4). »

**C13. Un message de présentation hors inventaire.** `docs/etape-6/sortie/testflight-proches-gestes.md`, ligne 85, que le porteur recopie pour ses proches : « Je lance Elenchos, un jeu entre proches sur iPhone : chaque jour, un vrai texte de l'Assemblée. » Il présente le jeu ; ni l'inventaire ni D-180 ne le citent. Le changer, ou l'inscrire au point 3 avec sa raison.

## 3. D-180 — mineur

- **m1.** Point 3 : les deux règles d'écriture de Contenu manquent (jamais « une proposition de loi » comme mot général ; l'étiquette ne nomme jamais une motion « la proposition »).
- **m2.** Les limites d'UX ne sont pas reprises : pages de l'essai encore en ligne, vidéos déjà envoyées qui disent « Assemblée ».
- **m3.** Point 2 : « seulement quand le vote vient de l'Assemblée » suppose un autre cas, absent de la version 1.0. Ajouter « (toujours, dans la version 1.0) ».
- **m4.** `sortie/fiche-app-store-technique.md`, ligne 83, cite encore l'ancienne étiquette (note d'histoire, sans effet public).

---

## 4. La fiche et le guide — à corriger

**F1. Les longueurs ne sont pas recomptées.** Tableau de la partie 1 : « Texte promotionnel | 155 (163 octets) ». Compté à la main, le texte actuel fait **148 caractères (153 octets)** ; 155 est la longueur de l'ancienne phrase. « Description | 1 502 (1 583 octets), 286 mots » est donc suspect aussi (une phrase ajoutée, deux réécrites). Aucune limite d'Apple n'est en jeu (170 et 4 000). La fiche dit que « les longueurs sont comptées par un script » : le relancer.

**F2. La partie 2 contredit D-180 point 6** (fiche, ligne 130).
- « L'étiquette « Un vrai texte de l'Assemblée nationale » reste à l'écran. » À remplacer par : « L'étiquette est celle de la version qui part : « Une vraie proposition · auteur masqué » (D-180). »
- « **Les quatre captures sont faites […] sur le code de la version 25** : celui qui part le dimanche 27 » : la capture 1 est à refaire (légende et étiquette changées), et D-163 dit que la 25 ne part pas chez Apple. À ajouter : « La capture 1 se refait sur la version envoyée et repasse par la Direction artistique (D-180 point 6) ; `legendes-app-store.ts` suit le tableau. »

**F3. L'en-tête de la fiche ne porte aucune note du 27 décembre.** À ajouter : « *27 décembre 2026, UX et Juridique (D-180) : le texte promotionnel, trois lignes de la description, la phrase de source en tête de « BON À SAVOIR », la légende de la capture 1, la règle 6 de 2.1 et la note des mots-clés. À relire par Cohérence et le Vérificateur.* »

**Fidèle** : fiche lignes 95, 105, 155 et règle 6 (ligne 149), mot pour mot celles de Juridique ; la partie 3 (ligne 176) ; la copie du guide.

---

## 5. D-181 — à corriger

**T1. Point 3 : le désaccord nommé n'est pas le vrai, et une position est mal attribuée.**
- « Game design la juge délégable, après Juridique ; Juridique recommande de la poser au porteur. » Game design écrit : « La voie revient au porteur si Juridique voit un risque à son nom ». Les deux s'accordent donc, une fois l'avis de Juridique rendu.
- « Elle ne comble presque rien avant la fin janvier (Juridique, Game design). » Faux pour Game design : « prête avant la mi-janvier », « prend le relais à partir du jour 32 », « rien avant le 10 janvier environ ». Juridique : premier vote neuf « vers le 20 janvier au plus tôt », « ne pas compter sur elle pour les jours 32 à 36 ».
- « Après l'envoi à Apple » n'est la position de personne : les deux demandent de préparer dès maintenant (le QCM pour Juridique, C26 et une version du serveur pour Game design).

Correction :

> « **La voie 2 […] n'est pas ouverte.** Game design la jugeait délégable sauf risque au nom du porteur selon Juridique ; Juridique voit ce risque (débats de campagne, responsabilité éditoriale, D-044 point 1, D-075) et recommande un QCM, avec six conditions (dont 14 jours entre le vote et le service, et aucun candidat déclaré cité) : elle revient donc au porteur. **Désaccord nommé sur ce qu'elle donne** : Game design compte sur elle à partir du jour 32 ; Juridique dit de ne pas compter sur elle pour les jours 32 à 36 (premier service vers le 20 janvier au plus tôt). **Le moment** : tous deux demandent de préparer dès maintenant, le QCM (Juridique) et la lecture de C26 par Back-end (Game design, Juridique) ; l'orchestrateur place le QCM après l'envoi à Apple [raison à écrire] ; Back-end prépare, ou ne prépare pas, d'ici là [à trancher et à écrire]. »

**T2. Point 4 : qui tranche l'ordre n'est pas dit, et « attend » contredit la suite.** Le titre dit « les deux autres voies attendent ». Le point 4 dit qu'elle « ne s'ouvre qu'après la voie 1 » : c'est une ouverture décidée, dans l'ordre de Juridique. Game design la plaçait après les étapes 0 à 2, voie 2 comprise, « seulement quand une case entre dans la marge de 14 jours sans candidat » ; son critère : « on élargit la source avant de dépenser une protection ». À ajouter : « L'orchestrateur suit l'ordre de Juridique, parce que la voie 2 attend le porteur, et garde la condition de Game design ; Game design n'a pas été consulté sur cet ordre. »

**T3. Point 4 : D-171 n'est pas cité, et la lecture de D-028 non plus.**
- Game design : étendre « l'autre issue est permise » aux cases de fin de lot est « une lecture nouvelle [de D-171 point 3], à inscrire au journal ». La voie touche aussi ce que la table avait fixé avant le tirage (D-171 point 2).
- Game design : « Un lecteur strict dirait que choisir la sorte d'une case d'après le stock touche déjà la lettre de D-028, « dans un ordre tiré au hasard » ». D-028 est une décision du porteur.
- Les trois conditions de Juridique manquent : la table passe la mesure de D-171 point 3, puis Game design ; la case garde son issue ; Juridique relit la phrase du registre (D-171 point 6).

À ajouter : « **Lecture nouvelle de D-171 point 3**, étendue aux cases de fin de lot jamais pourvues (Game design), et touche D-171 point 2. Lecture de l'équipe : la lettre de D-028 tient tant que l'ordre des issues n'est pas choisi ; un lecteur strict dirait le contraire (Game design) : dit au porteur à chaque usage. Conditions de Juridique : mesure de D-171 point 3 puis Game design ; la case garde son issue ; Juridique relit la phrase du registre (D-171 point 6). »

Avec cette lecture dite au porteur, la délégation tient pour la voie 3. Sans elle, le point reviendrait au porteur (D-171 point 2, D-159 point 6).

**T4. Point 2 : une préférence rangée sous « toutes obligatoires ».** Game design : « Une préférence, pas une règle ». Correction : terminer la liste des conditions, puis : « Une préférence, pas une condition (Game design) : entre deux pistes qui se valent, … ». Attribuer aussi : la condition sur l'amendement est de Game design ; les autres de Juridique, qui demandait pour la dernière « Contenu et Cohérence ».

**T5. Point 5 : la phrase de Game design valait pour les trois voies menées ensemble.** Game design : « Ensemble, les trois voies tiennent probablement le soir du jour 32 ». D-181 n'ouvre que la voie 1. Correction : « Franchement (Game design, pour les trois voies ensemble) : … Avec la seule voie 1 et les pistes, c'est moins : 2 à 6 jours, à vue de nez. »

**T6. Rien sur le moment où le porteur l'apprend, ni sur D-074 point 4 aujourd'hui.** D-074 point 4 : si le lot reste sous 63 textes du jour, « l'équipe revient vers le porteur avec les vrais comptes ». Le lot en compte 31 et la dernière passe n'a rien trouvé. Juridique demande « une ligne dans le prochain message sur les textes ». À ajouter : « Dit au porteur en une ligne dans le prochain message sur les textes (D-102 point 1), avec le compte : le lot s'arrête au jour 31. » Et dire si un lot nouveau peut être mis en ligne pendant la relecture d'Apple (D-102 point 2, D-163) : D-181 n'en dit rien.

## 6. D-181 — mineur

- **m5.** Point 1 : « (elle applique D1 […], suivie par D-074) » est fidèle. Aucune phrase « juste avant le vote » dans `projet.md`, `produit.md`, `vision.md`, `onboarding.md` (cherché). `jeu/textes/FORMAT.md` non ouvert : la condition reste à Contenu.
- **m6.** Game design, partie 6 : aucune des trois voies ne va vers des textes hors de l'Assemblée. D-181 peut le dire en une ligne, puisque D-180 s'appuie sur cette perspective.

---

## 7. Contradictions avec D-179, D-163, D-102 point 2

- **D-179** : tient. La page `/confidentialite` et les notes ne changent pas. Réserve : D-179 point 4 à citer (C7).
- **D-163** : tient (« Aucun mot servi par le serveur ne change pendant la relecture d'Apple »). Réserve : les tests de la version du lundi sont à refaire (C7).
- **D-102 point 2** : tient si l'annonce est relue et part avant (C9). **D-102 point 3** : ne tient pas (B1).
- **D-175 point 2** : contredite sans le dire pour la page `/` (C7).

## 8. Lignes rouges (§9) et statuts

- Lignes rouges : aucune touchée par les deux entrées. « Et en vrai ? » peut se lire « la bonne réponse » (Juridique) ; la question de test du point 9 le couvre.
- Statut : « Décidé par délégation » est inexact pour D-180 tant que B1 n'est pas réglé. Pour D-181, exact avec T2 et T3.

## 9. Hors sources

- **Hypothèses raisonnables, à laisser** : « sans doute la 26 » ; « exemple inventé » pour la date du 9 octobre 2024.
- **Non sourcé** : « après l'envoi à Apple » pour le QCM de la voie 2 (T1).

---

## Limites

- **Pas de git.** Mes outils ne lancent aucune commande. Je n'ai lu ni le diff de `a8d49573` ni le commit d'avant : seulement l'état actuel de `docs/etape-6/sortie/fiche-app-store-textes.md` et de `docs/etape-6/pas-a-pas-app-store.md`. Un mot changé puis rechangé m'échappe.
- **Journal non lu en entier**, contre ma définition : `docs/decisions.md` fait plus de 4 300 lignes. Lus : D-028, D-074, D-102, D-110, D-135, D-142, D-145, D-163, D-171 (points 1 à 5), D-173 à D-181. Non relus : D-014, D-105 point 2, D-116 g, D-162, D-077, D-004, `produit.md` E1 et E4, `projet.md`, `vision.md`. Pour eux, je me fie aux citations d'UX et de Juridique.
- **Rapports** : lus en entier, l'inventaire d'UX, les deux avis de Juridique, l'avis de Game design, les deux rapports de Contenu. Les quatre lecteurs à l'aveugle : par recherche de mots seulement, pas en entier ; `lecture-v1` et `-v2` non ouverts. Le constat « chacun porte les quatre idées » n'est pas vérifié par moi : il revient au Vérificateur.
- **Les comptes de F1 sont faits à la main.** 148 et 153 sont à confirmer par le script. Je n'ai pas recompté la description.
- **Je ne sais pas** si le porteur a redit la consigne après D-173, ni si l'annonce du lundi est déjà partie. B1 et C9 en dépendent.
- **Le code n'est pas lu** : je n'ai pas vérifié que les mots de D-180 point 2 sont ceux du code. Rien ouvert sous `jeu/textes/`, `docs/essai/` ni `a-ne-pas-ouvrir`.
- **À tester avec de vraies personnes** : les questions du point 9 de D-180, corrigées (C2), plus « En lisant « une vraie proposition politique », as-tu pensé au programme d'un candidat ? » (Juridique ; deux lecteurs à l'aveugle y ont pensé).
