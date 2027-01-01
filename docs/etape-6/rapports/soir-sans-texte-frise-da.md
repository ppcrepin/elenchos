<!-- Direction artistique, 1er janvier 2027 : la frise sur l'écran d'attente d'un jour sans texte (D-198 point 7), recopié mot pour mot par l'orchestrateur (1er janvier 2027). -->

**1. La frise sur l'attente**

Je l'accepte, avec la ligne. La ligne seule marche, mais elle est moins bonne.

- **Continuité.** La frise est sur chaque étape d'Aujourd'hui (D-104 point 2), et sa hauteur ne change jamais. L'attente d'un jour sans texte est la seule exception. Elle ne l'est que par le code : la frise y est liée à la phrase du jour (`repondre.js` l. 591), rien de voulu. Le joueur qui finit Deviner voit aujourd'hui la frise disparaître au moment où sa journée se termine. Ce trou, plus que la frise, donne l'air d'un écran cassé.
- **C'est ce qui porte l'information à moindre coût.** Trois mots déjà connus ; le rond en tirets dit « rien ici » par sa forme. C'est le schéma déjà construit sur Répondre : la frise, puis juste dessous la petite ligne « Rien à deviner… » (`repondre.js` l. 205-209). L'attente le reprend en miroir : frise, puis « Rien à répondre… ».
- **Pourquoi la ligne reste.** Seul, le « – » sous Répondre peut se lire « tu as raté le texte » (D-010 point 3, D-029). De plus, la frise ne sait pas dire que le texte revient à 18h.
- **Le poids.** Par rapport à l'attente nue d'aujourd'hui, l'écran gagne une douzaine de mots et environ 110 px. Il reste plus léger que l'attente ordinaire déjà validée (D-116 point 2 g) : il n'a ni la phrase du jour, ni « Voir mon portrait › », ni « déjà joué » (Front-end le confirme : rien de tout cela un jour sans texte). L'écart est d'environ 70 px et de quelques mots (estimation).

**2. Le rond en tirets et « Pas de texte »**

- **« – » pour Répondre : lisible et cohérent.** C'est l'état « rien » du système, déjà appris sur Deviner :
  - tirets de 2 px couleur `--muted` ; tiret demi-cadratin « – » (pas un trait d'union), jamais barré ; verbe en gris ;
  - le composant le dessine déjà sur toute station qui reçoit l'état `rien` (`composants.js` l. 490, style l. 216-217) : aucun style nouveau ;
  - les filets de part et d'autre passent en double filet caramel, comme après une étape faite : « plus rien à faire avant 18h ».
- **« Pas de texte » sous 18h : lisible.** Il tient dans la colonne : plus court que « Nouveau texte », qui tient déjà en 375 et en 320. Il se lit avec le rond : « 18h : pas de texte ».
- **Un complément que je recommande.** D-198 fixe le mot, pas le dessin du rond. Quand le mot est « Pas de texte », rien n'arrive à 18h pour ce joueur. Un rond creux (« à venir ») ou allumé promettrait le contraire du mot. Je recommande donc :
  - le troisième rond en tirets gris, « 18h » gardé dedans dans sa police ;
  - « Pas de texte » en gris ;
  - jamais allumé, sans halo.

  Un soir tout à fait vide, la frise montre donc trois ronds en tirets. C'est vrai, et c'est calme.
- **Couleur et positions (D-012, D-128).** La frise ne montre aucune position. Aucune couleur nouvelle, aucune icône : seulement `--muted`, l'encre et le caramel déjà validés.
- **Contrastes (calculés).** Le gris fait 5,3:1 sur le fond clair et 8,1:1 sur le fond sombre. Dans la carte du soir, il fait 7,1:1, et environ 5,2:1 sous la lueur de miel. AA tenu, y compris pour le trait (3:1 demandé).
- **Pas d'icône.** Lune, « zzz », cadenas, calendrier : une icône « repos » se lirait comme un jugement sur l'Assemblée qui ne travaille pas, donc comme un commentaire politique. Le mot nu est neutre.
- **Point de code pour Front-end.** `soirAllume` (`composants.js` l. 498) n'allume 18h que si Répondre vaut `fait`. Avec Répondre en `rien`, le rond resterait creux après Deviner. Il faut traiter `rien` comme `fait` pour l'allumage, quand quelque chose se révèle.

**3. La place (estimée d'après les styles, rien n'est mesuré)**

Repères :
- sous 700 px de haut, l'écart du corps est de 6 px ; la carte a 12 px de marge intérieure en haut et 10 en bas ;
- une petite ligne (0,85 rem × 1,45) fait 19,7 px ;
- la largeur des lignes est calibrée sur « Pas de relance… », mesurée à 282 px (D-116) : environ 5,3 px par signe.

Pire cas retenu :
- un seul cercle, de moins de trois, donc la raison d'inviter, sur deux lignes en 375, deux ou trois en 320 ;
- le bloc du message visible ;
- une question en tête de carte (un vote qui se révèle), le compte à rebours et une ligne de plus dans la carte.

Les deux lignes de la carte ne peuvent pas être ensemble : l'une suppose un texte à 18h, l'autre aucun. Il y en a donc une au plus.

| | 375 × 667 | 320 × 568 |
|---|---|---|
| Frise, avec son écart | 59 px | 57 px |
| « Rien à répondre… », avec son écart | 26 px | 26 px (46 si elle passe sur deux lignes) |
| Ligne de la carte, avec l'écart | 26 px | 26 px |
| Total ajouté à l'écran d'aujourd'hui | ≈ 111 px | ≈ 109 px |
| Place qui reste, pire cas, Chromium (comme le harnais) | ≈ 174 px | ≈ 40 à 60 px |
| Même cas dans l'application, barre d'état de 20 px comprise (hypothèse) | ≈ 154 px | ≈ 20 à 40 px |
| Avec en plus la ligne « Défi de … à finir › » (51 px) | ≈ 103 à 123 px | de −11 à +9 px (Chromium) ; de −31 à −11 px (application) |

- **375 × 667 : tient sans défiler**, avec au moins 100 px de reste dans tous les cas, défi compris.
- **320 × 568 : le cas de base tient.** Dans l'application, il passerait sous la marge de 24 px du harnais si la raison d'inviter prend trois lignes. C'est un tirage : avec 288 px de large, « proche : » se joue à environ 1 px.
- **Ce qui défile en 320 × 568.** Avec la ligne du défi, ou une ligne « Rien à répondre… » sur deux lignes, l'écran défilerait de 10 à 30 px. Cas rare : moins de trois membres, un défi ouvert, un jour sans texte et un vote révélé, tout à la fois. La précision du 24 décembre à D-112 le couvre (défilement de secours, bouton visible), et la phrase prévue pour le porteur (« un écran peut encore défiler un peu dans de rares cas ») le dit déjà.
- **Si la mesure confirme un défilement, je ne retire pas la frise** : on accepte ce secours.
- **« Rien à répondre : le prochain texte s'ouvre à 18h. »** fait environ 270 px. Elle tient sur une ligne en 320 (288 px de place), marge mince.

**4. Recommandation pour Front-end**

Ordre du corps : l'en-tête ; la ligne du défi, s'il y en a une ; la frise ; « Rien à répondre… » ; la carte du soir. Rien d'autre ne bouge : en-tête, bloc du message, « Il faut trois joueurs… », « Inviter un proche », onglets.

- **La frise.** Même composant, même place, même hauteur (53 px ; 51 px sous 660 px de haut).
  - Répondre sans texte : état `rien`, dessin identique à Deviner « rien ». VoiceOver lit la phrase d'UX (« Rien à répondre. »), jamais « à venir ».
  - Troisième rond, si quelque chose se révèle : « Révélation ». Il s'allume dès que Deviner n'est plus en cours.
  - Troisième rond, si rien ne se révèle : « Pas de texte » en gris, rond en tirets gris de 2 px, « 18h » dedans (Alegreya gras 0,74 rem, gris). Jamais allumé.
- **« Rien à répondre : le prochain texte s'ouvre à 18h. » / « Rien à répondre pour l'instant. »**
  - Juste sous la frise, à l'écart du corps : 6 px sous 700 px de haut, 8 au-dessus.
  - Exactement le style de « Rien à deviner… » sur Répondre : Alegreya Sans normal, 0,85 rem, interligne 1,45, gris, aligné à gauche.
  - Sans cadre ni icône, marge 0, coupe « pretty ».
  - Espace insécable entre « à » et « 18h ».
- **Dans la carte : « {Jour} à 18h, pas de nouveau texte. » ou « Pas de nouveau texte à 18h. »** (quand quelque chose se révèle)
  - Un paragraphe juste sous le compte à rebours, à l'écart de la carte (6 px).
  - Alegreya Sans normal, 0,85 rem, interligne 1,45, gris de la carte (#B8ACA2), centré, marge 0.
  - Le bloc du message garde sa marge de 6 px au-dessus : 12 px séparent la ligne du bouton. Elle se lit avec l'heure, pas avec le bouton.
  - Pas de caramel (réservé au compte à rebours), pas d'italique, pas de rôle « timer ».
- **« Pas de nouveau texte à 18h. » seule** (rien ne se révèle)
  - À la place du compte à rebours, dans son style sans question : Alegreya gras 1,45 rem, interligne 1,2, encre de la carte, centré, lignes équilibrées.
  - Sans rôle « timer ».
  - Deux lignes possibles sous 375 px de large, comme « Nouveau texte à 18h, dans … » aujourd'hui.
  - Après l'abonnement, « C'est fait. » prend la place et le style de « C'est fait. À 18h. ».

**Décisions touchées**

- D-116 point 2 g : confirme l'ajout déjà nommé par D-198 point 5 (la frise et sa ligne sur l'attente) ; rien de plus.
- D-104 point 2 et D-116 point 2 a : un nouvel état du troisième rond (en tirets quand il dit « Pas de texte »), et Répondre « rien » qui compte comme fait pour l'allumer. Cela complète D-198 point 5, sans le modifier. D-116 point 2 a laisse les couleurs du troisième rond au porteur : ce tiret n'en ajoute aucune, il reprend le gris existant.
- Tenues : D-012, D-128, D-010 point 3, D-029. D-112 tient en 375 × 667 ; en 320 × 568, on reste dans la précision du 24 décembre.
- Répond à la demande de D-198 point 7 (l'avis de la Direction artistique avant de construire).

**Limites et doutes**

- **Rien n'est mesuré.** Ce sont des calculs d'après `style.css`, et la barre d'état de 20 px dans l'application est une hypothèse. À mesurer au harnais en 375 × 667, 320 × 568 et 360 × 640/780, clair et sombre, et dans WebKit.
- **À tester avec de vraies personnes :**
  - trois ronds en tirets se lisent-ils « rien aujourd'hui, c'est normal » ou « le jeu est en panne » ?
  - le « – » sous Répondre se lit-il « rien à répondre » ou « j'ai raté » ?
- **« 18h » revient quatre fois** sur l'écran (le rond, la ligne, le compte à rebours, le bouton). À regarder sur capture ; je ne change pas les mots.
- **Un grand blanc sous la carte** (environ 150 px en 375) : D-116 notait qu'un blanc sous un texte se lit comme un manque. Je ne recommande pas de centrer la carte : elle doit rester à la place qu'elle a sur toute attente. À juger sur capture.
- **Hors de mon champ, pour UX** : la phrase du refus (« Ouvre Elenchos après 18h pour la révélation. ») devient fausse un soir où rien ne se révèle.

Fichiers lus : `jeu/public/ecrans/repondre.js`, `jeu/public/ecrans/aujourdhui.js`, `jeu/public/composants.js`, `jeu/public/style.css`, `docs/etape-6/rapports/soir-sans-texte-ux-final.md`. Aucun fichier écrit ; aucun fichier interdit ouvert.
