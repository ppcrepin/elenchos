<!-- Avis de Game design, recopié mot pour mot par l'orchestrateur (24 décembre 2026). -->

# L'avis du cercle, en jugement majoritaire : l'avis de Game design

## En bref

- **C'est fait, et c'est en ligne.** Le porteur l'a décidé le 8 octobre (D-025). À 18h, sur l'écran du vote, chaque cercle voit son avis sur le texte révélé, dès trois réponses. Cet avis a deux parties :
  - une ligne : « Ton cercle, lui, l'aurait adopté. », « … rejeté. » ou « … était partagé. » ;
  - cinq rangées, une par position, avec « le milieu » écrit au bout de la position du milieu.
- **C'est bien du jugement majoritaire appliqué à un seul texte.** La position du milieu est la mention majoritaire. La ligne dit de quel côté elle tombe.
- **Le porteur ne l'a jamais vu à cause du seuil de trois réponses, et de lui seul.** Son cercle n'a jamais réuni trois réponses à un même texte.
- **Le reste ne le cache pas, mais en limite l'intérêt.** Il vient après le vote. Dans un cercle de trois ou quatre, il n'apprend rien de neuf. Et il disparaît au 18h suivant.
- **Recommandation :**
  - garder le seuil et la place ;
  - le montrer tout de suite au porteur en captures ;
  - avant la sortie, mettre « aussi » dans la ligne quand le cercle et l'Assemblée vont dans le même sens ;
  - plus tard, avec de vrais cercles, décider s'il reste dans la fiche de chaque texte.

## 1. Pourquoi le porteur ne l'a jamais vu

**Le seuil, et cela suffit à tout expliquer.**
- Le graphique compte les réponses des membres présents à la fermeture du texte (D-065 point 4). Il en faut trois (règle 10, D-052 ; `REGLES.seuilAvisCercle: 3`, appliqué dans `jeu/src/serveur/routes/revelation.ts`, l. 454 à 462).
- Le cercle du porteur compte trois membres : lui, son père, et un compte de test qui ne répond pas (D-111). Il a donc au mieux deux réponses par texte.
- Le calendrier, déduit du journal (à vérifier) :
  - le père est entré au plus tôt le 23 décembre après 22h (D-111 en parle au futur) ;
  - le premier texte où sa réponse compte s'est ouvert le 23 à 18h et se révèle le 25 à 18h ;
  - jusque-là, il y avait au plus une réponse par texte. Même le 25, il n'y en aura que deux.
- **Quand il le verra.** Un troisième vrai proche entrera à la sortie, et le compte de test partira alors (conseil de D-111). Mais dans un cercle de trois, l'avis ne paraît que les soirs où les trois ont répondu. Dans nos cercles simulés, c'est 44 % des soirs, à peu près un sur deux (`docs/etape-6/regles.md`, tableau de la partie 1). À cinq membres, c'est 91 %.
- **Le voir avant, en répondant aussi avec le compte de test : déconseillé.** L'avis serait aux deux tiers celui du porteur. Et le jeu de son père en serait faussé.

**Les trois autres causes possibles, vérifiées dans le code.**
- **Sa place.** L'avis est sur l'écran du vote, sous « Et l'Assemblée ? » et le vote, qui sert de titre (`ecranVote`, `jeu/public/ecrans/revelation.js`, l. 462 à 475). La révélation montre ses étapes une à une, et passe forcément par cet écran : quand l'avis existe, on le voit. Avec deux cercles, chaque cercle a son écran (D-116, 2 h). Sa place ne le cache pas.
- **Son nom.** L'écran ne dit jamais « jugement majoritaire », ni « l'avis du cercle ». Il montre le nom du cercle (« Famille »), puis la ligne.
  - Pour un joueur, c'est bien ainsi : « jugement majoritaire » est un mot savant.
  - Le porteur, lui, le cherche sous ce nom, et peut ne pas le reconnaître.
  - Les cinq rangées n'ont pas l'allure connue du jugement majoritaire, une barre unique coupée par la ligne des 50 %. C'est parce qu'une seule teinte est permise (D-012 ; `docs/etape-6/mots-etape2.md`, partie 15). « Le milieu » donne la mention majoritaire en mots simples.
  - Je ne changerais rien. Si le porteur tient à cette allure, c'est à la Direction artistique de voir.
- **Son poids.** C'est le vrai sujet, et il ne tient pas à l'écran.
  - **Pas de surprise dans un petit cercle.** Dans un cercle de trois ou quatre, chacun voit en Deviner toutes les autres réponses, chacune avec sa position (§2 ; D-114 point 2). À 18h, le graphique redit donc ce qu'on a vu le matin. Il n'apprend quelque chose qu'à partir de cinq membres, quand on reçoit trois cartes sur quatre ou plus. Or les cercles de la sortie seront petits.
  - **Rien ne l'annonce.** La carte du soir dit « Qui avait dit quoi ? » (D-116, 2 g). À 17h55, on ne pense pas à l'avis du cercle.
  - **Il ne laisse pas de trace.** On le revoit jusqu'au 18h suivant (« Revoir la révélation »), puis plus nulle part. Ni la fiche du texte ni l'historique ne le gardent (`jeu/src/contrat.ts`, types `Fiche` et `LigneHistorique`).
  - Dans un petit cercle, sa valeur n'est donc pas ce qu'il apprend. C'est la phrase « nous, face à l'Assemblée », et c'est elle qu'il faut soigner.

**Mon avis : sa place est la bonne.** À 18h, le cœur reste « qui avait dit quoi ». L'avis vient juste après le vote, avec lequel il se compare. Lui donner plus de poids dans la soirée ferait du jeu un sondage du cercle (« ce que nous pensons »). La promesse dit l'inverse : « qui, dans ton cercle, a pensé ça ».

## 2. Le seuil de trois : le garder

**Ce que voit aujourd'hui un cercle où deux personnes seulement répondent.** Il voit le vote et les auteurs, rien sur le cercle. Mais chacun des deux a reçu en carte la réponse de l'autre, et la révélation lui a dit « C'était … ». Le résultat de ce cercle de deux est déjà sur la carte.

**Pourquoi ne pas descendre à deux.**
- **À deux, le cercle est une paire.** « Ton cercle était partagé » voudrait dire « l'autre a répondu l'inverse de toi ». C'est l'exemple même de la ligne rouge : « tu as voté l'inverse de ton frère » (§9). D-025 a assoupli cette ligne pour la répartition d'un groupe, pas pour un face-à-face.
- **Le cas qui tranche : le cercle qui dort.** Avec moins de trois membres actifs, il n'y a plus de Deviner (règle 5). Avec un seuil à deux, le graphique serait chaque soir le seul endroit où l'on apprend la position de l'autre, sans l'avoir devinée. Ce serait un sondage à deux, sans jeu. C'est exactement ce qui attend le cercle du porteur : après sept textes sans réponse, le compte de test passera en pause, et le cercle s'endormira (D-111).
- **La vie privée à partir de trois.**
  - Dans un cercle de trois ou quatre, le graphique n'apprend rien que les cartes n'aient déjà dit. Il y a deux exceptions : une réponse arrivée en retard (entre 18h et 18h10, jamais servie en carte), et un joueur qui a répondu mais n'a pas ouvert Deviner.
  - À partir de cinq membres, il révèle, par soustraction, la position d'un membre qu'on n'a pas eu en carte. C'est ce que D-025 a accepté.
  - Le seuil de trois ne protège donc pas les petits cercles. Il garantit seulement qu'il y a un groupe, et c'est son vrai rôle.
- **Pas non plus de phrase quand il y a moins de trois réponses** (par exemple « L'avis du cercle s'affiche dès trois réponses »). Elle dirait chaque soir que quelqu'un n'a pas répondu. La règle 10 l'exclut, à juste titre (D-010 point 3).

## 3. Où d'autre l'avis du cercle aurait sa place

### A. La comparaison avec le vote de l'Assemblée
- **Ce qui existe.** C'est déjà le cœur de l'avis : « Ton cercle, lui, … ».
- **Un défaut.** « Lui » marque une opposition. Après « Texte adopté. », la phrase « Ton cercle, lui, l'aurait adopté. » se lit comme un désaccord qui n'existe pas.
- **Ma proposition :**
  - « Ton cercle aussi l'aurait adopté. » (ou « rejeté ») quand le cercle et l'Assemblée vont dans le même sens ;
  - « Ton cercle, lui, … » quand ils divergent ;
  - « Ton cercle, lui, était partagé. » ne change pas.
  - Les mots sont à écrire par UX.
- **Sur le moment :** la comparaison se comprend du premier coup.
- **À une semaine et à trois mois :** rien ne s'accumule.
- **Risque pour la promesse :** aucun. On compare le cercle à l'Assemblée, jamais deux proches entre eux.
- **Verdict :** oui, avant la sortie. Cela change la lettre de D-025.

### B. L'historique, par la fiche du texte
- **Ce que ce serait.** La fiche d'un texte garde la ligne de l'avis, à côté du vote, sans le graphique. Une ligne par cercle.
- **Sur le moment :** rien. La fiche est en dehors de la journée de jeu.
- **À une semaine :** on retrouve l'avis du cercle sur un texte dont on a parlé au dîner. C'est la demande du porteur : « pour chaque proposition, le résultat au niveau du cercle ».
- **À trois mois :** une soixantaine de lignes, à relire une fiche après l'autre (aucune liste ne les rassemble).
- **Risques :**
  - La fiche montre aussi « Ta réponse ». Placée à côté, la ligne du cercle dirait « toi contre ton cercle », ce que la règle 10 refuse de marquer à 18h. Parade : mettre la ligne dans le bloc du vote, loin de ta réponse. La parade n'est que partielle.
  - Dans un cercle de trois, la ligne dit souvent de quel côté étaient les deux autres. Ce qu'on apprenait le temps d'une soirée devient relisable pour toujours.
  - Quand un membre part, ses réponses partent avec lui (règle 4). La ligne d'un texte ancien peut alors changer ou disparaître. C'est juste, mais déroutant.
  - Garder plus longtemps une donnée tirée d'opinions est une question pour Juridique.
- **Verdict :** c'est la piste qui répond à « pour chaque proposition ». Mais pas avant la sortie : on la décide avec les premiers vrais cercles, s'ils cherchent l'avis après coup.

### C. Le bilan du dimanche
- **C1, un compte : « Cette semaine, ton cercle a fait comme l'Assemblée sur 4 textes sur 7. »**
  - Sur le moment : une ligne de plus, un dimanche déjà chargé (titres, surprise, phrase, badges), sur un écran qui ne doit pas défiler (D-112).
  - À une semaine : un chiffre sur le cercle.
  - À trois mois : un taux s'installe, du genre « notre famille est d'accord avec l'Assemblée à 60 % ». Il devient une étiquette politique du cercle, et elle s'accumule. C'est ce que le §9 écarte pour les partis (« jamais de proximité partisane cumulée ») et le §10 sous le nom d'« agrégat ».
  - Ce taux serait aussi faux par construction : nos règles fixent la part des textes adoptés entre un tiers et deux tiers (D-028).
  - Risque pour la promesse : le jeu dirait au cercle ce qu'il pense, en chiffres. C'est l'inverse de la promesse.
  - Verdict : non.
- **C2, un texte : « Le texte qui a rassemblé ton cercle », à côté de la surprise de la semaine.**
  - C'est positif, sans chiffre, et cela nomme un texte, pas une personne.
  - Mais cela dit en creux que les autres textes divisaient. Son contraire, « le texte qui a le plus divisé », serait interdit, et la frontière entre les deux est mince.
  - Verdict : pas maintenant. À garder si le dimanche paraît trop centré sur chacun.

### D. Plusieurs cercles
- **Ce qui existe.** Un écran par cercle à 18h, jamais additionnés (D-025 ; D-116, 2 h) : Famille, puis Amis.
- **Sur le moment :** un toucher de plus par cercle. **À une semaine et à trois mois :** rien ne s'accumule.
- **Risque :** aller plus loin, en montrant les cercles côte à côte ou réunis, reviendrait à comparer ou additionner des groupes. D-025 et le §10 l'écartent.
- **Verdict :** rien à ajouter.

### E. Autre chose
- **E1. Deviner l'avis du cercle.** Après sa réponse, un toucher : « Et ton cercle, il l'aurait adopté ? » (adopté, rejeté, partagé). À 18h : « Tu l'avais vu venir. »
  - C'est la piste la plus proche de la promesse : on devine son cercle.
  - Sur le moment : un écran de plus pour Répondre, et un par cercle (trois cercles, trois questions).
  - À une semaine : l'avis a enfin un enjeu à 18h, même dans un petit cercle.
  - À trois mois : il pourrait donner un titre, celui qui sent le mieux son cercle.
  - Risques : une phrase d'explication de plus. Le pari doit se faire avant Deviner, car après, dans un petit cercle, on a vu toutes les positions. Et il pousse à penser « comme le groupe » juste après avoir donné son propre avis.
  - Verdict : pas avant la sortie. À essayer avec de vrais cercles si l'avis y paraît sans enjeu.
- **E2. Un écran rien que pour l'avis à 18h.** Non : un toucher de plus, et l'avis serait séparé du vote auquel il se compare.
- **E3. Une phrase quand il y a moins de trois réponses.** Non (partie 2).

**Exemple joué** (prénoms, texte et réponses inventés). Le cercle « Famille » réunit Claire, Hugo, Inès, Paul et Marie. Le texte, inventé : « Une aide aux commerces de village ».
- À 18h, Claire retourne ses trois cartes, puis arrive le vote : « Texte adopté. »
- Dessous : « Famille. Ton cercle aussi l'aurait adopté. »
- Les cinq rangées : Favorable, la plus longue, porte « le milieu ». Très favorable, Neutre et Défavorable ont une barre plus courte. Très défavorable est vide. Rien ne marque la réponse de Claire.
- Au dîner, quelqu'un dit : « Même nous, on l'aurait votée. »
- Si la fiche est retenue plus tard : une semaine après, Claire rouvre ce texte depuis son historique. À côté du vote, elle retrouve la même ligne, sans graphique.

## 4. Recommandation

**Selon le moment :**
- **Tout de suite :** montrer au porteur des captures de l'écran tel qu'il est construit (un cercle de trois, un cercle de cinq, deux cercles). Lui dire pourquoi il ne l'a pas vu, et quand il le verra.
- **Avant la sortie :** mettre « aussi » dans la ligne quand le cercle et l'Assemblée vont dans le même sens (mots d'UX). Rien d'autre ne change : ni le seuil, ni la place, ni la forme.
- **Plus tard :** avec les premiers vrais cercles, regarder s'ils parlent de l'avis et s'ils le cherchent après coup. Décider alors de la ligne dans la fiche. Et si l'avis paraît sans enjeu, essayer « deviner l'avis du cercle ».

**QCM proposé.** « L'avis de votre cercle sur chaque texte existe déjà : il s'affiche à 18h dès trois réponses. Que fait-on ? »
1. **Le garder, et le rendre plus clair (Recommandé).** Vous le voyez en captures tout de suite. Avant la sortie, la phrase dit « aussi » quand votre cercle fait comme l'Assemblée. Après la sortie, on décide avec vos proches s'il reste dans la fiche de chaque texte. *Justification : on ne touche ni au seuil ni à la soirée, et on attend que de vrais cercles l'aient vu pour décider s'il doit rester après le soir même.*
2. **Le garder tel quel.** *Justification : rien à faire de plus avant la sortie ; mais la phrase reste ambiguë quand votre cercle fait comme l'Assemblée, et l'avis disparaît le lendemain.*
3. **L'afficher dès deux réponses.** *Justification : vous le verriez dans les prochains jours ; mais dans un cercle de deux joueurs, il dirait chaque soir, sans rien à deviner, si l'autre a répondu comme vous.*
4. **Le garder aussi dans la fiche de chaque texte, dès la sortie.** *Justification : vous retrouvez l'avis de votre cercle sur chaque texte passé dès le premier jour ; c'est du travail en plus avant la sortie, pour une trace des avis que personne n'a encore essayée.*

## Décisions antérieures touchées

- **Par la recommandation :**
  - **D-025 et la règle 10** (`docs/produit.md`, `docs/etape-6/regles.md`) : ceci change la lettre de la ligne (« aussi » quand le cercle et l'Assemblée vont dans le même sens). Le fond tient : trois lignes, même règle du milieu. Cela touche aussi D-014 (maquette 2.7d) et `PHRASES_AVIS` (`jeu/src/regles/revelation.ts`, l. 154).
  - Comme D-116 l'a fait pour d'autres phrases, ce point peut se décider par délégation (D-102 point 1), après avis d'UX, si l'orchestrateur préfère ne pas le soumettre au porteur.
  - **Plus tard, si la fiche est retenue :** cela change `docs/produit.md` §5 (« L'avis de ton cercle (D-025), à la révélation seulement ») et ce que contient la fiche ; la durée de conservation est à voir avec Juridique.
- **Par les options non recommandées :**
  - l'option 3 change D-052 (seuil de trois) et la règle 10, et étend l'assouplissement du §9 accordé par D-025 ;
  - l'option 4, comme la fiche, plus D-110 : la liste des travaux d'avant la sortie s'allonge ;
  - C1, absent du QCM, toucherait le §9 (proximité cumulée) et le §10 (agrégat).
- D-111 n'est pas touché.

## Limites

- **Lecture du journal incomplète.** `docs/decisions.md` fait 624 Ko. Je l'ai lu jusqu'à D-116 point 5. Pour la suite (jusqu'à D-125), je n'ai cherché que « avis du cercle », « jugement majoritaire », « répartition » et « Ton cercle, lui ». Une entrée récente peut toucher l'avis sans employer ces mots.
- **J'ai lu le code du dépôt, pas la version en ligne.**
- **Le calendrier du père est déduit de D-111.** À vérifier.
- **Les chiffres (44 %, 91 %) viennent de joueurs simulés.**
- **« Lui » qui se lit comme une opposition :** c'est mon oreille, pas un test. À faire lire à cinq personnes.
- **« Pas de surprise dans un petit cercle » est un raisonnement sur les règles,** jamais observé.
- **Je ne fais pas de juridique.** La durée de conservation, pour la fiche, est à Juridique.
- **À tester avec les premiers vrais proches :**
  1. Après la révélation, savent-ils dire ce que leur cercle aurait voté ?
  2. Après « Texte adopté. », lisent-ils « Ton cercle, lui, l'aurait adopté. » comme un accord ou comme un désaccord ?
  3. Une semaine plus tard, cherchent-ils l'avis d'un texte passé ?
  4. Dans un cercle de trois, regardent-ils le graphique, ou passent-ils l'écran ?
  5. En parlent-ils au dîner (« nous, on l'aurait rejetée ») ?
- **« Deviner l'avis du cercle » n'a jamais été essayé,** même sur papier.

**Fichiers lus :**
- `docs/decisions.md` (lu en partie, voir plus haut)
- `docs/produit.md`
- `docs/vision.md`
- `docs/projet.md`
- `docs/etape-6/regles.md` (règle 10, partie 1)
- `docs/etape-6/mots-etape2.md` (partie 15)
- `jeu/src/regles/revelation.ts` (l. 152 à 194)
- `jeu/src/regles/constantes.ts` (l. 47)
- `jeu/src/serveur/routes/revelation.ts` (l. 449 à 466)
- `jeu/public/ecrans/revelation.js` (l. 345 à 386 et 460 à 475)
- `jeu/public/textes/revelation.js`
- `jeu/src/contrat.ts` (types `AvisCercle`, `Fiche`, `LigneHistorique`)
