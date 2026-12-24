<!-- Avis d'UX, recopié mot pour mot par l'orchestrateur (24 décembre 2026). -->

# UX : cinq questions sur le défi arrêté venu d'un lien

## Question 1. Le compte sans cercle arrive sur 5.1

**Recommandation : oui, la phrase a une place sur 5.1.** Elle va sous le titre, là où s'affiche déjà « Tu n'es plus dans aucun cercle… » (`CERCLES.nommer.apresQuitter`).
Raison : sans un mot, le joueur passe du défi de Thomas à « Nomme ton cercle ». Il croit à une panne, ou il croit qu'il doit créer un cercle pour finir le défi.

**Le texte**, sans changement : « Ton défi s'arrête là. Il faudra une nouvelle invitation. » (`COMPTE.ligneDefi.arrete`).

```
Nomme ton cercle
Ton défi s'arrête là. Il faudra une nouvelle invitation.
Nom du cercle
[                              ]
Famille, amis… Tes invités le verront.
Réglages ›
[        Créer le cercle        ]
```
- **Sa forme** est celle de `apresQuitter` : un paragraphe à l'encre, en romain (D-118 10 f). VoiceOver lit le titre, puis la phrase.
- **Si les deux phrases sont dues** (un joueur qui a quitté tous ses cercles), celle du défi passe d'abord, pour cet affichage seulement. « Tu n'es plus dans aucun cercle… » revient au dessin suivant. C'est la règle de D-118 10 g.
- **Elle part comme sur Répondre** : au premier geste, puis au dessin suivant. Le champ ne se redessine pas pendant la frappe, donc la phrase reste visible pendant que le joueur tape le nom.
- **Jamais sur le 5.1 ouvert par « Créer »** : ce joueur a déjà ses onglets et ses cercles.
- **Le lien retouché** ramène sur 5.1, avec la phrase, à chaque fois, sous la garde de la question 3 b.
- **Rien n'est gardé pour plus tard** : la phrase se montre sur 5.1 ou se perd. Une fois le cercle créé, Répondre ne la montre pas.
- **Écartés :**
  - au-dessus du titre : la phrase y serait lue en premier, mais VoiceOver, posé sur le titre, la sauterait, et 5.1 n'a pas de ligne d'en-tête (D-117 4 a) ;
  - un écran seul avant 5.1 : c'est celui de D-115 18, déjà écarté pour un compte (D-117 3).

**Hauteur.** La phrase fait 56 signes ; quand les deux sont dues, elle remplace une phrase de 82.
- Le pire cas de 5.1 reste donc la variante d'après « Quitter », qui doit déjà tenir sous D-112.
- Pour un compte qui n'a encore jamais eu de cercle, c'est une ou deux lignes de plus. C'est calculé, pas mesuré.
- À mesurer à 375 × 667, 360 × 640 et 360 × 780, clavier fermé, puis clavier ouvert : le champ doit rester au-dessus du clavier (D-117 4 a).
- Si un écran défile : resserrer d'abord (D-112 point 2), sans couper la phrase.

**À construire :** retirer la condition « au moins un cercle ». Quand l'état relu mène au 5.1 du parcours, la phrase prend la place de `apresQuitter`, une fois. Le test « (sans cercle) » s'inverse : 5.1 avec la phrase, puis Répondre sans elle une fois le cercle créé. Contre-épreuves : le 5.1 de « Créer » ne la montre jamais ; un cercle créé ailleurs la fait taire.

**Serveur :** rien à changer.

**Décisions touchées :**
- Élargit D-118 9 c (et D-117 3 a, que 9 c modifie) au 5.1 du parcours, pour un compte sans cercle.
- Précise D-117 3 e et D-118 7 d : « aucun cercle nouveau » vaut aussi quand le joueur n'a aucun cercle.
- Ajoute un cas à D-118 10 g.
- Touche D-014 (5.1), dans une place qui existe déjà.
- Tiennent : les mots (D-118 7 b) et D-117 4 a.

## Question 2. N13 au premier texte

**Recommandation : non, ne pas garder N13 ici.** Prenons un compte dont ce téléphone suit le lien. Si sa réponse au premier texte reçoit « lien échu », c'est un arrêt, comme à tout autre geste : relevé des cercles, puis Aujourd'hui (ou 5.1) avec la phrase.
Raison : D-117 3 d le dit déjà (« Jamais N13, qui nomme l'invitant »). Ce téléphone ne sait pas si le lien est échu ou effacé ; seule la phrase est vraie dans les deux cas.

- Il ne faut aucun mot nouveau : c'est la phrase déjà décidée. L'obstacle que donnait le rapport tombe.
- Ce qu'on perd : « Demandes-en une nouvelle à Thomas », quand le lien a vraiment échu pendant le premier texte. C'est rare : il faut l'avoir ouvert dans ses dernières minutes, et le joueur sait qui le lui a envoyé.
- « Déjà servi » au premier texte suit la règle de la question 4.

**Hauteur :** rien de nouveau. Sur Aujourd'hui, la forme est déjà décidée ; sur 5.1, voir la question 1.

**À construire :** dans `envoyer` ((copie du lot 7 écrans) jeu/public/ecrans/entree.js), `lien_expire` avec un jeton suivi prend le chemin d'« inconnu » (`lienDuDefiConclu`, puis l'état relu), au lieu de `finDuLienDite` et de N13. La seconde moitié du test 5 s'inverse : la phrase, puis la phrase de nouveau au lien retouché. Contre-épreuve : sans jeton suivi, N13 reste.

**Serveur :** rien à changer.

**Décisions touchées :** aucune n'est modifiée. La construction rejoint D-117 3 d. D-118 7 a tient. Cela corrige le choix d'exécution 2.

## Question 3. Le lien d'un défi conclu sans phrase, retouché

**Recommandation : oui, Aujourd'hui sans phrase est juste dans trois cas.** Ces cas sont : le défi rejoint (ici, ou ailleurs, vu par un cercle nouveau), la réponse de Rejoindre perdue, le relevé coupé. Il faut deux corrections.
Raison : dans ces cas, le joueur est sans doute dans le cercle, et Aujourd'hui le montre : la phrase serait fausse. Le relevé coupé, c'est le silence déjà choisi.

**a. Une fin dite par un écran.** Ce sont « Ce lien ne marche plus » de Rejoindre et 5.14 au premier texte. Au lien retouché, si le serveur répond « inconnu », la phrase s'affiche, comme pour un lien dont la phrase a déjà été dite.
Raison : la fin est sûre, le joueur vient de faire un geste, et la phrase est vraie. Le silence se lirait comme une panne.
Le cas « aucun cercle » passe dans les fins avec phrase (question 1).

**b. Pour tout lien gardé, relever les cercles au retouché.** Si un cercle est apparu depuis la fin du défi, pas de phrase. Si le relevé est coupé, pas de phrase.
Raison, avec un cas réel : le défi de Marie s'arrête. Thomas lui envoie un nouveau lien, et elle entre. Le soir, elle touche l'ancien lien, resté dans la conversation. Sans cette garde, Aujourd'hui lui dit « Il faudra une nouvelle invitation » alors qu'elle est déjà dans le cercle. Mon avis précédent n'avait pas vu ce cas, et il a été construit tel quel : je le corrige.

**Hauteur :** rien.

**À construire :** garder, avec chaque lien conclu, les cercles de la fin et l'indication « phrase à redire » (vraie aussi après une fin dite par un écran). Au retouché, refaire un relevé et comparer avant de dire la phrase. Tests, chacun avec sa contre-épreuve :
- l'ancien lien, retouché après une entrée par un autre lien : Aujourd'hui sans phrase ;
- « Ce lien ne marche plus », puis le lien retouché : la phrase.

**Serveur :** rien à changer.

**Décisions touchées :**
- Précise de nouveau D-118 7 a : la phrase répond aussi au retouché d'un lien dont « Ce lien ne marche plus » a dit la fin, et à ce seul geste.
- Étend D-118 7 d au lien retouché.
- Corrige mon avis `defi-arrete-lien-rangee-ux.md`, partie « Le lien retouché ».

## Question 4. Rejoint sur un autre appareil pendant le défi

**Recommandation : oui, éviter 5.14 ici.** Pour un lien que ce téléphone suit, « déjà servi » se lit avec le relevé des cercles :
- un cercle nouveau : le joueur est entré. La fin se conclut sans phrase, puis Aujourd'hui s'affiche ;
- aucun cercle nouveau : 5.14 s'affiche tel quel, et c'est vrai : quelqu'un d'autre a pris le lien avant la première réponse du joueur ;
- relevé coupé : Aujourd'hui, sans phrase.

Raison : 5.14 dit à quelqu'un qui est déjà membre de demander une nouvelle invitation. Le cercle nouveau est le seul signe dont ce téléphone dispose, et D-118 7 d s'en sert déjà.

**Hauteur :** rien.

**À construire :** dans `ouvrirLeLien` (état `deja_servi`) et dans `envoyer` (`lien_deja_servi`), si le jeton est suivi : relevé, comparaison, puis Aujourd'hui ou 5.14. Tests, avec contre-épreuves :
- rejoint ailleurs, puis une réponse au 2e texte, « Texte suivant » ou le bilan : Aujourd'hui, jamais 5.14 ;
- un autre a pris le lien avant le 1er texte : 5.14.

**Serveur :** rien à changer.

**Décisions touchées :** étend D-118 7 d à ce moment. Les mots de 5.14 (D-014) tiennent. La lecture de Game design (« vrai ici, et seulement ici ») redevient exacte.

## Question 5. Le lien retouché sur la porte web

**Recommandation : oui, c'est acceptable pour cette version, à écrire dans les limites.**
Raison : le joueur de l'application voit déjà la même chose après une relance, et cette limite a été acceptée. L'écran ne nomme personne et ne dit pas la cause. Le cas exige beaucoup : un joueur web, invité dans un second cercle, dont le défi s'arrête, et qui retouche l'ancien lien.

- **Ce qu'il voit :** « Ce lien ne marche pas » (`ENTREE.lienIllisible`). Le conseil renvoie vers la personne partie, sans la nommer.
- **Écarté : garder la mémoire sur l'appareil** (`localStorage`). Ce serait une donnée nouvelle sur l'appareil, donc l'affaire de Front-end et de Juridique, après la sortie, si la porte web grandit. `sessionStorage` ne suffirait pas si Chrome ouvre un nouvel onglet.
- **Ce qui marche quand même :** les questions 1, 2 et 4 valent sur la porte web, parce qu'elles se jouent dans la même page.
- **Le point ouvert web ou application (§11.1)** : ce choix en dépend. Je ne le tranche pas.

**Hauteur :** rien.

**À construire :** rien. Une ligne dans les limites. Vérifier sur un vrai Android que le lien retouché recharge bien la page : c'est lu dans le code seulement.

**Décisions touchées :** aucune.

## Les trois choix d'exécution (partie 1.2)

1. **Aujourd'hui sans phrase au lien retouché : corrigé**, voir la question 3. Après une fin dite par un écran, la phrase s'affiche. Pour tout lien, le relevé passe avant la phrase. « Aucun cercle » passe dans les fins avec phrase (question 1).
2. **N13 au premier texte compté comme une fin dite : corrigé** par la question 2 : un compte suivi ne voit plus N13 à cet endroit. Le choix reste juste pour 5.14 au premier texte (question 4) : c'est une fin dite, sans phrase ensuite.
3. **L'obstacle de Rejoindre, puis « Continuer » : confirmé.** Le défi est encore en cours, et Aujourd'hui l'affiche (« Défi de Thomas à finir › »). Sa fin se dit une fois, par le premier des deux qui l'apprend.

## Décisions touchées, en bref

- D-117 3 a et D-118 9 c : élargis au 5.1 du parcours (Q1).
- D-117 3 e et D-118 7 d : valent pour zéro cercle (Q1), pour le lien retouché (Q3) et pour « déjà servi » (Q4).
- D-118 7 a : précisé de nouveau (Q3 a).
- D-118 10 g : un cas de plus, sur 5.1 (Q1).
- D-014 : 5.1, dans une place qui existe déjà (Q1).
- D-117 3 d : tenu ; la construction le rejoint (Q2).
- Mon avis précédent, partie « Le lien retouché » : corrigé (Q3 b).
- Aucune réponse ne demande de changer le serveur.

## Limites et doutes

- **Ce que j'ai lu.** Je n'ai lu ni le serveur, ni le journal en entier, ni `docs/projet.md` : le brief limitait la lecture. Deux faits viennent du seul rapport : « lien échu » pour un lien inconnu au 1er texte, et « déjà servi » à la réouverture.
- **À vérifier en premier, peut-être fréquent : le membre qui retouche le lien qui l'a fait entrer.** Beaucoup de gens se servent du lien du message comme raccourci vers le jeu. Si le serveur leur répond « déjà servi », 5.14 dit à un membre de demander une nouvelle invitation. C'est une question à part, peut-être à régler au serveur.
- **À vérifier : « Ce lien ne marche plus » de Rejoindre** nomme l'invitant et promet que les réponses seront reprises. Si `POST /api/rejoindre` répond aussi « lien échu » pour un lien effacé, la question 2 vaut là aussi.
- **L'invité sans compte** qui accepte la carte au moment où l'invitant part voit N13 avec le pseudo de l'invitant (`accepter`). Ce cas est hors de D-117 3 d et rare : je le laisse.
- **Une hypothèse sous la question 4 :** une fois lié au joueur par sa première réponse (CONTRAT 2.3, cité dans les textes), le lien ne peut plus servir à personne d'autre. C'est une déduction de ma part, pas un fait vérifié.
- **Le faux positif entre deux lectures** (remarque 5) reste possible. La hauteur de 5.1 est calculée, pas mesurée.
- **À essayer avec de vraies personnes :**
  - sur 5.1 avec la phrase : « Que s'est-il passé ? Qui doit envoyer une invitation ? ». Le risque : lire « Il faudra une nouvelle invitation » comme « tu dois inviter », à côté de « Tes invités le verront ». Si ce risque se confirme, repli sur 5.1 seul : « Pour entrer, il faudra une nouvelle invitation. » (les mots de D-117 3). Ce repli modifierait D-118 7 b (« la même partout ») ;
  - après l'arrêt au 1er texte : « Que comprends-tu ? ».

**Fichiers lus.** Je n'ai modifié aucun fichier.
- .claude/agents/ux.md
- docs/decisions.md : D-112, D-117 points 3 et 4 a, D-118 points 7, 9, 10 et 11 d
- docs/etape-6/rapports/lot7-ecrans-phase6-construit.md, en entier
- docs/etape-6/rapports/defi-arrete-lien-rangee-ux.md
- (copie du lot 7 écrans) jeu/public/textes/entree.js, compte.js et cercles.js (le début)
- (copie du lot 7 écrans) jeu/public/ecrans/entree.js, compte.js (l. 760 à 1009) et cercles.js (5.1), des extraits ; reglages.js (l'en-tête)
