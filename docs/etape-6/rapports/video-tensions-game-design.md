<!-- Rapport de Game design (les tensions dans la vidéo), recopié mot pour mot par l'orchestrateur (22 décembre 2026). -->

# Les tensions dans la vidéo (Game design)

J'ai lu ma définition, le contexte commun, `CLAUDE.md`, `decisions.md` (jusqu'à D-083), `projet.md`, `vision.md` et `produit.md` (§2 à §5, règles 15 à 19). J'ai aussi lu la fiche de fabrication, le découpage et le scénario de la version 1, et le code cité, que j'ai vérifié dans le serveur. Je n'ai rien ouvert sous `jeu/textes/a-ne-pas-ouvrir/` ni sous `docs/essai/`. Je n'ai modifié aucun fichier.

## 1. Réponse au brief

### 1.1 Les faits : ce que la 1.0 montre des tensions

**Deux corrections d'abord.**
- **La phrase du dimanche n'est pas dans la 1.0.** L'application sait l'afficher (`/home/user/elenchos/jeu/public/ecrans/revelation.js`, lignes 523-530 : « Pour toi, cette semaine », la phrase, un curseur). Mais le serveur ne l'envoie pas. Le code le dit en toutes lettres : « Les badges rares (3.2) et la phrase de la semaine (3.3e) viennent à l'étape 3 […] ce module n'en sert pas encore » (`/home/user/elenchos/jeu/src/serveur/routes/revelation.ts`, lignes 25-26). Le serveur ne fabrique que les étapes `titre` et `surprise_semaine` (lignes 468-487). Le dimanche, la 1.0 montre donc les trois titres et la surprise de la semaine, et rien sur les valeurs. **La vidéo ne doit pas la montrer.**
- **La phrase du jour et l'esquisse sont bien dans la 1.0.** Le scénario de la version 1 les classe à tort parmi les absents (`/home/user/elenchos/docs/etape-6/rapports/video-scenario.md`, ligne 97 : « Absent de la 1.0 : le portrait, la phrase du jour, les curseurs… »).

**Écran par écran**

| Écran de la 1.0 | Ce qu'il montre des tensions | Mots exacts |
|---|---|---|
| **Répondre** (texte, avis, raison) | Rien. La tension reste cachée tant qu'on n'a pas répondu (règle 16 ; §5 : « le lien option → tension reste caché »). Les raisons sont des arguments concrets, sans valeur nommée. | « Ton avis ? », « Qu’est-ce qui a le plus pesé ? », les quatre raisons, « Aucune de ces raisons », « Ta réponse sera définitive. » |
| **En attendant 18h** (2.5) : l'écran qui suit « Valider » sur un texte du jour | L'étiquette « Ta phrase du jour », puis une phrase. L'écran la remontre à chaque ouverture jusqu'à 18h. Le joueur est seul à la voir. Pas de curseur. Le bouton « Voir mon portrait » existe dans les mots mais il est caché (`textes/repondre.js`, lignes 33-34). Aucune phrase après un texte d'entrée (règle 15 ; `phrases.ts`, lignes 30-32). | Une des quatre formes ci-dessous, puis « Révélation dans 5 h 30 » (ou « Nouveau texte dans … »), puis « Déjà joué aujourd’hui : » avec des visages (la ligne disparaît si personne n'a joué). |
| **Réponse en retard** | La même phrase, sous un autre titre. | « Réponse prise, de justesse » ; « Elle est arrivée après 18h : elle compte pour ton portrait, mais tes proches ne la devineront pas. » ; « Ta phrase du jour » |
| **Bilan d'entrée** (1.7 pour l'invité, N16 pour le créateur) : une fois, et seulement pour un nouveau joueur | Sous le résultat, un filet, « Ton portrait commence », puis un curseur flou par tension touchée par les trois textes d'entrée (trois ; moins si deux textes ont la même tension ; `routes/entree.ts`, lignes 680-699). La barre n'est pas dessinée (`ecrans/entree.js`, ligne 633). Ces curseurs ne se revoient nulle part ailleurs dans la 1.0. | « Ton portrait commence » ; « Chaque réponse les précise. Tu verras ton portrait en entier avec une mise à jour. » |
| **Le curseur** (`composants.js`, lignes 254-273) | Les deux valeurs aux deux bouts, sans article, la première valeur de la paire à gauche, et une zone floue entre les deux. Après trois réponses, la zone couvre 86 à 95 % de la piste : un brouillard presque d'un bout à l'autre. | VoiceOver lit « Précaution ou Innovation ». |
| **Carte d'accord** (`/home/user/elenchos/jeu/src/serveur/accord.ts`, ligne 35) | Le portrait au présent, et le cercle au futur. | « … Elles dessinent aussi ton portrait, que ton cercle verra. » |
| **Révélation de 18h** | Rien sur les valeurs : les cartes, le vote et l'avis du cercle, les auteurs. Le dimanche, les titres et la surprise. | — |
| **Le Cercle** | Aucune barre « Où chacun se place », aucun tempérament (`routes/cercles.ts`, lignes 34-35 ; `barres: []`, ligne 272). | — |
| **Moi** | Le pseudo et l'entrée des Réglages, pas de portrait (`ecrans/moi.js`, lignes 2-5). | — |
| **Qui, durée, droits** (`textes/reglages.js`, lignes 175 et 204) | Ce qui est fait aujourd'hui, et ce qui arrive avec une mise à jour. | « Dès ton entrée, le jeu esquisse trois curseurs de ton portrait ; le reste arrive à l’écran avec une mise à jour. Ton portrait est calculé par le jeu à partir de tes réponses. » ; « Avec une prochaine mise à jour, ton cercle verra aussi ton portrait : où tu te situes sur huit grandes tensions, par exemple entre sécurité et liberté… » |

**Les quatre formes de la phrase du jour** (règle 18, R1 ; `/home/user/elenchos/jeu/src/regles/phrases.ts`, lignes 17-25 ; apostrophes courbes à l'affichage) :
- « Aujourd’hui, tu as fait passer {A} avant {B}. » quand la raison défend la valeur du côté qu'on a choisi ;
- « Aujourd’hui, tu as penché vers {A}. » quand la raison ne touche pas la tension, ou quand c'est « aucune » ;
- « Aujourd’hui, tu as donné du poids à {A} comme à {B}. » quand la raison défend l'autre valeur (on écrit « au mérite », « au changement », « au privé ») ;
- « Aujourd’hui, tu n’as penché ni vers {A} ni vers {B}. » quand la réponse est neutre.

**En coulisse.** D'après le code, le portrait se calcule dès la première réponse, sur toutes les réponses gardées. Il sert déjà à choisir les cartes de Deviner (règle 8 ; `routes/deviner.ts`, lignes 204-228). « Tes réponses dessinent ton portrait » est donc vrai dès la 1.0, même si l'écran du portrait manque.

**Ce qui ne vient que par une mise à jour** (D-075 point 1 ; `cap-une-semaine.md`, lignes 34-38 ; `plan-etape2.md`, ligne 323) :
- l'écran du portrait (dans Moi, les curseurs du plus net au plus flou, et la barre « Ton portrait se dessine ») ;
- les barres du Cercle ;
- l'écran d'un proche (les deux portraits superposés, ses surprises) ;
- les tempéraments ;
- les badges rares, dont Le Pas de Côté ;
- la phrase du dimanche ;
- Mes titres, les titres passés et l'Historique.

### 1.2 La phrase du jour de « Toi »

**Avec la réponse de la version 1** (T01 : tension P, sens 1 ; Favorable ; raison r2, sans pôle) :
- `classer` (`/home/user/elenchos/jeu/src/regles/portrait.ts`, lignes 50-60) : Favorable, donc la valeur servie est celle du sens 1, l'innovation. La raison r2 n'a pas de pôle, donc la réponse est un « penchant », de poids 1/2.
- `phraseDuJour` (`phrases.ts`, lignes 19-20) donne « Aujourd'hui, tu as penché vers l'innovation. »
- `phraseDe` la typographie (`/home/user/elenchos/jeu/src/serveur/routes/repondre.ts`, lignes 103-106) : **« Aujourd’hui, tu as penché vers l’innovation. »**
- L'écran l'affiche sous « Ta phrase du jour » (`/home/user/elenchos/jeu/public/ecrans/repondre.js`, ligne 357).
- La règle est le premier point de la règle 18 de `produit.md` (R1, D-030) : « si ta raison ne touche pas la tension, ou si c'est « aucune », « Aujourd'hui, tu as penché vers la liberté. » ».

Cette phrase ne nomme qu'une valeur. Le novice ne voit pas le choix entre deux valeurs : pour montrer une tension, c'est la forme la plus faible.

**Avec la raison r1** (« Une ville qui n’essaie rien prend du retard. », pôle innovation) : la réponse devient un arbitrage, de poids 1, et la phrase devient **« Aujourd’hui, tu as fait passer l’innovation avant la précaution. »** C'est la forme de la vision. Elle nomme les deux valeurs et le choix entre elles, et le lien entre la raison et la valeur se lit tout seul.

Toutes les phrases possibles sur T01, pour UX :

| Réponse | Phrase |
|---|---|
| Favorable ou Très favorable, avec r1 | « Aujourd’hui, tu as fait passer l’innovation avant la précaution. » |
| Favorable ou Très favorable, avec r2, r4 ou « aucune » | « Aujourd’hui, tu as penché vers l’innovation. » |
| Favorable ou Très favorable, avec r3 | « Aujourd’hui, tu as donné du poids à la précaution comme à l’innovation. » |
| Défavorable ou Très défavorable, avec r3 | « Aujourd’hui, tu as fait passer la précaution avant l’innovation. » |
| Défavorable ou Très défavorable, avec r2, r4 ou « aucune » | « Aujourd’hui, tu as penché vers la précaution. » |
| Défavorable ou Très défavorable, avec r1 | « Aujourd’hui, tu as donné du poids à la précaution comme à l’innovation. » |
| Neutre | « Aujourd’hui, tu n’as penché ni vers la précaution ni vers l’innovation. » |

**Ce que r1 change dans le reste de la vidéo**
1. Au plan 4, on touche la première raison au lieu de la deuxième, et la carte pliée porte r1.
2. La carte 1 de Deviner et la carte de la révélation (la réponse d'Inès) portent aujourd'hui r1. Si on les garde ainsi, le novice voit sa propre raison sur une carte à deviner. Il croira deviner sa propre réponse, que le jeu ne sert jamais (règle 8). **Il faut donc donner r2 à Inès** : « Très favorable · « Moins de camionnettes, ce sont des rues moins encombrées. » ».
   - Inès reste du même côté que Toi : aucun désaccord entre deux personnes nommées.
   - Il n'y a pas de jumeau : les positions diffèrent, et la règle du jumeau ne vaut qu'entre proches.
   - « Hugo, sûrement. », « Ton pari : Hugo. », « C’était Inès. » et « Ça alors ! » ne changent pas.
3. Le coût : la carte 1 passe de 65 à 78 signes. Avec la règle de lecture d'UX, il faut 5,7 s au lieu de 4,8 s.
   - Sur Deviner, elle aura à peu près la longueur de la carte 2, qui tient sur deux lignes à 21 px.
   - Agrandie à 44 px dans la vidéo, elle passera peut-être sur trois lignes. C'est à mesurer : la carte 3 n'avait que 12 pt de marge.
4. L'avis du cercle, s'il revenait dans la vidéo, ne change pas : les positions restent les mêmes.
5. Dans `/home/user/elenchos/jeu/outils/video/ecrans-video.ts`, Toi prend `R[0]` au lieu de `R[1]`, et la carte k1 et l'attribution prennent `R[1]` au lieu de `R[0]`.
   - L'écran « En attendant » doit recevoir la phrase produite par `phraseDuJour` et `typographier`. Il ne faut pas la recopier à la main.
   - T01 est un texte d'entrée dans le lot d'exemple, et la vidéo le joue comme un texte du jour. La phrase est celle qu'aurait un texte du jour.

**Option écartée : Défavorable avec r3** (« Un trottoir doit rester sûr… »).
- La phrase serait « Aujourd’hui, tu as fait passer la précaution avant l’innovation. », et aucune carte ne changerait.
- Mais Toi (défavorable) et Inès (très favorable) seraient opposés : l'un se voit au plan 4, l'autre est révélé à 18h. Le spectateur peut y lire un désaccord entre deux personnes nommées (§9).

**Recommandation : Toi prend r1, et Inès prend r2.**

### 1.3 Les huit tensions

| Code | Sur un curseur, sans article (`/home/user/elenchos/jeu/public/textes/commun.js`, lignes 54-63) | Dans une phrase, avec article (`/home/user/elenchos/jeu/src/regles/tensions.ts`, lignes 15-24) |
|---|---|---|
| S | Sécurité · Liberté | la sécurité · la liberté |
| EM | Égalité · Mérite | l’égalité · le mérite |
| SR | Solidarité collective · Responsabilité individuelle | la solidarité collective · la responsabilité individuelle |
| P | Précaution · Innovation | la précaution · l’innovation |
| T | Tradition · Changement | la tradition · le changement |
| SO | Indépendance · Ouverture | l’indépendance · l’ouverture |
| EP | État · Privé | l’État · le privé |
| L | Décision locale · Décision nationale | la décision locale · la décision nationale |

Sur le curseur, la première valeur est à gauche et la seconde à droite, dans un ordre fixe. Chaque valeur a un seul libellé (règle 16, E2, D-053 point 3).

**Combien en montrer : trois, ni huit ni une.**
- **Huit, non.**
  - Les libellés font 178 signes, soit environ 12 s avec la règle d'UX, pour un passage de 6 à 10 s.
  - La 1.0 n'en montre jamais huit à la fois : c'est l'écran du portrait, qui arrive avec une mise à jour. En montrer huit, c'est promettre cet écran.
  - Et la huitième est la question ouverte de D-081, point 5.
- **Une seule, non.** Seule sur une piste horizontale, elle se lit comme l'axe gauche-droite (« tu es un peu à droite »). Elle ne montre pas non plus les « différentes dimensions » que demande le porteur.
- **Trois, oui.** La tension vécue (P, celle de la phrase) et deux autres derrière elle. C'est le nombre que montre la 1.0 (l'esquisse, et « trois curseurs » dans Qui, durée, droits). Trois paires différentes empêchent d'y voir un seul axe politique.

**Lesquelles : P, S et L.**
- S est l'exemple déjà validé partout (vision, produit, Qui, durée, droits).
- T est écartée : la question de D-081 point 5 est ouverte, et le lot de lancement n'a aucun texte de cette tension.
- SO est écartée : l'immigration en fait partie (D-053 point 2).
- EM, SR et EP sont écartées : c'est sur elles que le camp de l'auteur se devine le plus (`tensions.md`, ligne 425). De plus, montrées ensemble, elles placent chaque fois à gauche de la piste la valeur réputée de gauche (égalité, solidarité, État) : une lecture gauche-droite toute faite. Avec P, S et L, c'est la sécurité qui est à gauche, et rien ne s'aligne.

**D-081.** Sans T et sans aucun nombre écrit, la vidéo reste vraie dans les trois cas : huit tensions, sept, ou un test d'abord. Il ne faut écrire ni « huit » ni « sept ».

Ce choix ne dit rien du lot, que je n'ai pas ouvert. Le porteur joue : la vidéo ne doit pas laisser deviner quelles tensions reviennent le plus souvent (`couvrir-les-textes.md`, ligne 90).

### 1.4 Ma recommandation

**Ce qu'un novice doit comprendre : deux idées, pas plus.**
1. Ta raison n'est pas un détail : elle dit quelle valeur tu fais passer d'abord.
2. Réponse après réponse, cela dessine ton portrait.

« Et celui de tes proches » ne doit pas figurer dans cette version. La 1.0 ne montre le portrait d'aucun proche, et la carte d'accord en parle au futur (« que ton cercle verra »). Le dire, ce serait promettre l'écran d'un proche. On l'ajoutera avec la mise à jour qui l'apporte.

**Où : juste après la réponse, entre « Valider » et « Tes proches aussi. »**
- C'est là que la 1.0 la montre : l'écran qui suit « Valider » est « En attendant 18h », avec « Ta phrase du jour ». Il n'y a ni montage ni promesse.
- C'est le moment où le jeu répond à ce qu'on vient de faire. Ensuite, la vidéo passe aux proches, et la promesse finale ramène l'attention sur eux.
- Ailleurs, c'est faux ou contradictoire. Après la révélation, on croirait que 18h révèle des valeurs, et on casse « C’était Inès. ». À la fin, « ton portrait » juste avant « Le jeu ne demande pas ce que tu penses » se contredit.
- Jamais avant la réponse : la tension est cachée quand on répond (règle 16). L'annoncer avant ferait croire qu'on la voit, et qu'on répond pour soigner son portrait.

**Comment, en 8 à 9 s.** Les mots sont des propositions qu'UX tranche ; le dessin revient à la Direction artistique.
- **Temps 1, environ 5 s, dans le téléphone.**
  - L'écran de la 1.0 « En attendant 18h » : « Ta phrase du jour », puis « Aujourd’hui, tu as fait passer l’innovation avant la précaution. », agrandie (64 signes, 4,8 s).
  - « Révélation dans 5 h 30 » reste en décor.
  - Pas de légende, ou une très courte : c'est la phrase qu'on doit lire.
  - Si UX le veut, « Déjà joué aujourd’hui : » avec deux ronds fait le pont vers « Tes proches aussi. ». C'est aussi la 1.0.
- **Temps 2, environ 4 s, hors du téléphone.** C'est un dessin propre à la vidéo, comme la table.
  - Les mots « Précaution » et « Innovation » deviennent les deux bouts d'un curseur flou.
  - Deux autres curseurs apparaissent dessous : « Sécurité · Liberté » et « Décision locale · Décision nationale ».
  - Légende au choix d'UX : « Jour après jour, tes réponses / dessinent ton portrait. » (les mots de la carte d'accord, au présent, déjà validés) ou « Jour après jour, / ton portrait se dessine. » (les mots de la barre, D-038).
- **Un dessin fidèle au calcul** (règle 17, en ne comptant que T01).
  - P, après la réponse de Toi avec r1 : la zone floue va de 17 % à 100 % de la piste (centre 0,60, largeur 0,86). Elle est à peine poussée vers l'innovation.
  - S et L, sans réponse : la zone va de 2,5 % à 97,5 % (centre 0,50, largeur 0,95).
  - Rien n'est net : pas de point, et pas de zone qui se resserre en mouvement, car aucun écran de la 1.0 ne le montre.
  - Une seule teinte, et les deux bouts à la même encre (D-012).
- **Si Cohérence juge le temps 2 trop proche d'une promesse,** on le remplace par l'écran de la 1.0 lui-même : le bloc « Ton portrait commence », avec ses trois curseurs et sa ligne « … Tu verras ton portrait en entier avec une mise à jour. ». C'est plus exact, moins beau, et cela sort de l'ordre du récit.

**Ce qu'il ne faut surtout pas laisser croire, et la parade**

| Ce qu'on pourrait croire | La parade |
|---|---|
| Un classement politique | Jamais « gauche », « droite », un parti ou un groupe. Trois paires différentes, jamais une seule. Aucune couleur par valeur. |
| Une note | Aucun chiffre, aucun pourcentage, aucune jauge qui se remplit. |
| Un test de personnalité | La phrase commence par « Aujourd’hui » et parle d'une réponse, pas de la personne. Aucune légende du genre « découvre qui tu es » ou « ton profil ». |
| Un portrait déjà complet dans la 1.0 | Que du flou, trois curseurs au plus, aucun proche, pas d'onglet Moi. |
| Que le cercle lit ta phrase | Elle reste dans le téléphone de Toi, jamais sur la table avec les ronds. |
| Qu'une valeur est la bonne | Ni flèche, ni coche, ni vert ou rouge. |

**Ce que la vidéo promet, comparé à ce que vit le joueur**
- **Les 90 premières secondes.** Le nouveau joueur voit « Ton portrait commence » et trois curseurs flous à l'entrée, puis sa phrase après sa première réponse du jour. La vidéo tient parole tout de suite.
- **La première semaine.** Il a une phrase chaque jour. Le dimanche, la 1.0 n'en donne pas, et la vidéo n'en promet pas. Il cherchera peut-être son portrait dans Moi : il n'y est pas avant la mise à jour, et la ligne du bilan d'entrée l'a prévenu.
- **Trois mois.** Si la mise à jour est sortie, il a trois ou quatre curseurs nets. « Tes réponses dessinent ton portrait » reste vrai, avec huit tensions comme avec sept.

**Si le porteur demande les portraits des proches**, voici un QCM prêt :
« Dans la vidéo, montre-t-on aussi les portraits des proches ? »
- Pas encore, seulement le tien (Recommandé) : la 1.0 ne les montre pas ; on les ajoutera avec la mise à jour qui les apporte.
- Oui, en disant « avec une mise à jour » : c'est honnête, mais la vidéo dit alors que le jeu n'est pas fini.

### 1.5 Les risques

1. **Une lecture gauche-droite.** Le plus grand risque, c'est un curseur horizontal seul. Les parades : trois paires, choisies parmi P, S et L, et aucune couleur. « Innovation » peut se lire « progrès » comme « monde des affaires » : c'est ambigu, donc sans camp.
2. **Une tension qui fâche.** Indépendance · Ouverture (l'immigration), Tradition · Changement, Égalité · Mérite et État · Privé restent hors de la vidéo. Sécurité · Liberté peut fâcher (police, surveillance). Mais c'est l'exemple validé, et aucun texte n'y est attaché dans la vidéo.
3. **Un proche qui se sent jugé.** La vidéo part du porteur vers sa famille, et « le jeu dessine ton portrait » peut devenir « il va nous ficher ».
   - Seul « Toi » a un portrait. Marie, Hugo et Inès ne sont jamais liés à une valeur.
   - La phrase reste dans le téléphone, et le plan 11 (« Tes réponses restent entre vous. ») reste.
   - Si un vrai proche porte un de ces prénoms (doute 8 d'UX), ne rien lier à un prénom compte d'autant plus.
4. **Une promesse brouillée.** Ce passage parle de toi, alors que la promesse dit « ne demande pas ce que tu penses ». Il doit rester court et tomber tôt. Le signe d'échec, à la question 1 d'UX : « c'est un test qui te dit tes valeurs ».
5. **« Précaution » peut sonner comme de la frilosité** face à « innovation ». Le risque est petit, et ces mots ont déjà servi aux essais. Il ne faut pas en rajouter (pas de « prudent » ni d'« audacieux »).

## 2. Décisions antérieures touchées

**Aucune décision du porteur n'est modifiée.** J'applique :
- D-002, la promesse intacte ;
- D-012, une seule teinte et aucune couleur par position ;
- la règle 16, E2 et D-053 point 3, pour les libellés ;
- la règle 18 (R1), pour la phrase du jour ;
- D-075 point 1, le portrait qui vient par une mise à jour ;
- D-077 point 9, ratifié par D-083, pour l'esquisse ;
- D-081 point 5, que je laisse ouvert : pas de T, pas de nombre ;
- D-037, sans rien dire du lot ;
- le §9 et D-076 point 2.

**Ce qui touche le travail de l'équipe** (pas une décision du porteur) :
- le découpage et la fabrication de la version 1 : Toi passe de r2 à r1, Inès de r1 à r2 ;
- la ligne 97 du scénario de la version 1, à corriger ;
- le brief, sur la phrase du dimanche, qui n'est pas dans la 1.0.

Ce sont des choix de détail (D-062, point 5) : ils ne demandent aucune question au porteur.

## 3. Limites et doutes

1. Les risques gauche-droite, « tension qui fâche » et « proche jugé » sont un jugement de designer, pas une mesure. On les testera avec la famille, par les questions 1 et 2 d'UX. On peut aussi noter qui met la vidéo en pause sur les curseurs.
2. Deux tailles sont à mesurer par UX et la Direction artistique : la carte 1 avec r2, et la phrase à 44 px (64 signes, sans doute deux ou trois lignes).
3. Ce que je dis de la phrase du dimanche repose sur le serveur d'aujourd'hui. L'application sait déjà l'afficher : elle pourrait donc arriver par le seul serveur, sans nouvelle version de l'application. C'est à confirmer par Back-end, et ça ne change rien pour la vidéo.
4. « Tes réponses dessinent ton portrait » est vrai dans la 1.0. Mais pendant les premiers jours, un joueur peut chercher l'écran du portrait sans le trouver. La mise à jour est estimée « dans les deux semaines » (D-075) : c'est une estimation, pas un engagement. Si elle tarde, l'écart grandit.
5. Je ne sais pas comment « Précaution » et « Innovation » se lisent chez les 15-25 ans comparé à leurs aînés.
6. Je ne peux rien dire de la façon dont la musique et ce passage s'accorderont.
