<!-- *Recopié par l'orchestrateur.*, recopié mot pour mot par l'orchestrateur (23 décembre 2026). -->

# Game design : trois questions des revues du 23 décembre

*Ce rapport a quatre parties : les trois questions du brief, puis la question ajoutée en cours de route (revue du lot 6, constat 3). Les prénoms, les textes et les réponses des exemples sont fictifs.*

## En bref

1. **Le curseur d'un proche.** À 18h, chacun ne voit que les réponses de sa manche. Qu'on puisse lire une réponse en comparant deux soirs est une conséquence du portrait vu, pas un défaut de jeu. On ne touche ni au code ni à la règle 19. Il faut une phrase dans « Qui voit quoi », écrite par Juridique. Arrondir le curseur ou ne le faire bouger que le dimanche ne protège presque rien. Juridique : oui. Le porteur est informé après coup, et un QCM est prêt si Juridique juge l'information insuffisante.
2. **La surprise sur un ancien membre.** On garde la surprise, que D-067 compte expressément. On retire la ligne « Tu pensais à un ancien membre ». Décision par délégation.
3. **Sept textes ou sept jours.** « Sept textes » est juste. Des jours sans texte existent (D-077 point 3, ratifié). Rien à changer dans le code. Le même problème touche Le Fidèle, à corriger : d'après le code, une semaine avec un jour sans texte ne le donne à personne. Décision par délégation.
4. **Un titre vu avant la révélation.** C'est un vrai défaut, petit. Règle proposée : ce que la révélation annonce ne se montre ailleurs qu'une fois annoncé à ce joueur, au plus tard au 18h suivant. Pas « lundi 18h pour tous ». Décision par délégation.

---

## 1. Le curseur d'un proche trahit-il une réponse qu'on n'a pas vue ?

### Réponse

**À 18h, chacun ne voit que les réponses de sa manche.** Les sources :
- `docs/produit.md` §5, « Révélation de 18h » : « tes attributions justes ou fausses, cercle par cercle ».
- L'annexe de `produit.md`, écran 2.7c : « jamais : les réponses que Marie n'avait pas à deviner ». Deux exceptions y sont nommées : le jumeau désigné (D-024) et, dès cinq membres, ce que l'avis du cercle laisse déduire (D-025, qui le dit en toutes lettres).
- La règle 8 : jusqu'à quatre membres, toutes les réponses à l'heure sont servies ; dès cinq, trois le sont. Une réponse en retard n'est jamais servie (règle 6).
- Ce que lisent les joueurs, dans « Qui voit quoi » (`jeu/public/textes/reglages.js`) : « des proches de ton cercle la voient sur une carte ».

La phrase « tout le cercle découvre qui avait dit quoi » (`produit.md` §2, `projet.md` §1) est un résumé, pas la règle.

**Ce qu'on lit en comparant deux soirs** (calculé sur la règle 17, sans mesure) :
- au départ, une réponse qui fait passer une valeur avant l'autre déplace la bande d'un proche d'environ un dixième de la piste, et la resserre presque d'autant ;
- une réponse qui penche fait la moitié de ce mouvement ;
- une réponse neutre ou tiraillée ne fait rien ;
- sur un curseur net, une réponse déplace le curseur d'un à six centièmes de la piste.

On lit donc le côté de la réponse et le genre de sa raison, pas la position exacte. La phrase du jour nomme la tension du texte, ce qui suffit à orienter la lecture.

| Taille du cercle | Ce que la comparaison ajoute à ce qu'on savait déjà |
|---|---|
| 3 ou 4 | Le côté et le genre de raison des réponses en retard. Leur position, l'avis du cercle la livrait déjà quand il s'affiche. |
| 5 | Le genre de raison du membre qu'on n'avait pas à deviner. Sa position, D-025 la livrait déjà. |
| 6 à 10 | Le côté et le genre de raison de deux à six membres, avec leur nom. L'avis du cercle ne donnait que des positions, sans les noms. |

**Exemple joué.** Le cercle « Famille » compte sept membres. Jeudi, Marie devine les cartes de Hugo, Inès et Paul. Le texte de mercredi portait sur la vidéosurveillance en ville, entre sécurité et liberté. Mercredi soir, Marie avait ouvert l'écran de Léa. Jeudi à 18h, après la révélation, elle le rouvre. La bande de Léa s'est resserrée d'un cran et a glissé vers la liberté. Marie en déduit que Léa a répondu du côté de la liberté, avec une raison de ce côté. Aucune carte ne le lui avait montré.

**Est-ce un vrai défaut de jeu ? Non.**
- Rien n'est gâché. Le mouvement n'apparaît qu'après la révélation du texte, et il ne touche aucune carte encore à deviner. La boucle, les surprises et les titres sont intacts.
- C'est un écart d'information. Le jeu laisse lire quelque chose qu'il ne dit pas. Or l'équipe a déjà une habitude : quand le cercle peut apprendre le côté d'une réponse précise, on le dit au joueur (Le Pas de Côté, D-052 ; la répartition, D-025).
- Les lignes rouges tiennent : rien ne sort du cercle, et le jeu ne met en scène aucun désaccord. C'est un joueur qui déduit.

**Peut-on l'empêcher à bon prix ? Non.** Tout portrait que le cercle voit et qui bouge à chaque réponse révélée se lit par différence : chaque texte touche une seule tension, et le joueur la connaît.
- **Arrondir.** Pour cacher les mouvements du début, il faudrait des paliers d'un cinquième de la piste. La bande ne se resserrerait alors plus « à chaque réponse » (`projet.md` §5). Sur un curseur net, un palier de cinq centièmes cacherait environ un mouvement sur deux, et chaque palier franchi dirait encore le côté. Le gain est partiel et le dessin est abîmé.
- **Ne le faire bouger que le dimanche.** Une tension reçoit le plus souvent zéro ou un texte par semaine. Le lot de lancement compte environ dix textes par grande tension, sur neuf semaines (D-074 points 1 et 5). La comparaison du dimanche isole donc encore une seule réponse. Le gain est presque nul, et le portrait vu prendrait jusqu'à huit jours de retard sur Moi.
- **Montrer moins.** C'est le seul remède réel : ne montrer d'un proche que ses curseurs nets, par grandes zones. Le Cercle le fait déjà pour les curseurs flous ; l'écran d'un proche devrait aussi cacher les siens. La lecture deviendrait rare, sans disparaître. Le coût : l'écran d'un proche resterait vide de son portrait pendant environ deux mois, puisque le premier curseur net vient vers la septième ou huitième semaine (D-106 point 6 ; `regles.md`, section 1). On perdrait le portrait partagé à une semaine et à un mois. Je ne le recommande pas.

### La plus petite correction

1. **Rien dans le code, rien dans la règle 19.** « Réponses déjà révélées » veut dire « dont la révélation de 18h est passée », et non « qui t'ont été montrées ». C'est la lecture A telle qu'elle est écrite (D-010, question 1 ; D-052).
2. **Une phrase dans « Qui voit quoi ».** Juridique l'écrit, UX relit les mots. Elle entre quand la page passera au présent pour le portrait vu ; aujourd'hui, elle dit encore « Avec une prochaine mise à jour, ton cercle verra aussi ton portrait ». Le fond proposé : « Ton portrait, vu par ton cercle, bouge un peu après chaque révélation. En le comparant d'un soir à l'autre, un proche attentif peut deviner de quel côté penchait une de tes réponses, même s'il ne l'avait pas à deviner. »
3. **Un garde-fou à écrire, déjà vrai aujourd'hui.** Le mouvement du curseur d'un proche n'est jamais signalé : ni animation, ni marque « nouveau », ni trace. La trace que j'avais proposée pour Moi (D-106 point 3) ne doit jamais s'étendre à l'écran d'un proche. Elle ferait de cette fuite une fonction, et montrerait les réponses une à une.

**Ce que cela fait au joueur.** À 90 secondes : rien. À une semaine : rien de visible. À trois mois : quelques joueurs attentifs pourront lire ces mouvements, la page le dit, et le portrait des proches reste vivant dès la première semaine.

### Juridique : oui
Trois demandes :
- écrire la phrase ;
- dire si cette information suffit au regard du principe de minimisation, comme pour D-025, en particulier pour les cercles de six et plus et pour un adolescent dans un cercle familial (cas déjà nommé par D-025) ;
- si elle ne suffit pas, seul « montrer moins » protège, et la question va au porteur.

### Le porteur

**Pas de question, tant que Juridique juge l'information suffisante.** Aucune règle ni aucun écran ne change : c'est une lecture et une phrase d'information (D-102 point 1).

**Mais il faut le lui dire après coup, en clair.** Il s'agit de ce que ses proches peuvent apprendre les uns des autres, et il a tranché lui-même sur ce sujet (D-025). Ligne proposée, à relire par le circuit :
> « En relisant le code, l'équipe a vu une chose. Le portrait d'un proche bouge un peu après chaque révélation de 18h. Quelqu'un de très attentif, qui compare d'un soir à l'autre, peut deviner de quel côté a penché une réponse qu'il n'avait pas à deviner. On ne peut pas l'empêcher sans vider le portrait des proches pendant deux mois. On le dira aux joueurs dans « Qui voit quoi ». Vous pouvez demander qu'on revienne dessus. »

**Si Juridique juge l'information insuffisante**, ce QCM part, après le message (D-082). Les options 2 et 3 changent la règle 19 (D-052) ; l'option 2 change aussi D-010 (question 2) et l'écran 4.3 (D-014). La position de Juridique serait à nommer, et ma recommandation à revoir selon son avis.
- **« Le garder, et le dire aux joueurs » (Recommandé)** : le portrait des proches vit dès la première semaine ; un proche très attentif peut deviner le côté d'une réponse.
- **« Ne montrer d'un proche que ses curseurs nets »** : cette lecture devient rare ; mais son portrait reste vide environ deux mois.
- **« Ne le faire bouger que le dimanche »** : cela ne protège presque rien, et le portrait vu prend jusqu'à huit jours de retard.

### Décisions touchées
Aucune n'est modifiée. Lues et tenues : D-010 (questions 1 et 2), D-052 (règle 19), D-025 (le précédent), D-014 (l'esprit du « jamais » de 2.7c, sans changer l'écran), D-106 (« rien d'animé ») et `projet.md` §9.

---

## 2. Une surprise sur un ancien membre

### Réponse
**On garde la surprise et on retire la ligne du pari.**
- **D-067 ne retire pas la carte de la révélation, il retire le pari** (« ni pseudo, ni « un ancien membre » »). Il range même « ses surprises » parmi ce qui compte la carte comme avant : « la règle 11 les compte pareil partout (… « ses surprises ») ». Retirer la surprise contredirait D-067, et aussi Le Mystère de ce proche, qui compte cette erreur.
- **Ce que la surprise dit du partant, que sa réponse différait, le verdict le dit déjà.** C'est le « Ça alors ! », gardé par D-067. Retirer la surprise ne l'effacerait pas. D-067 a déjà nommé cette limite (« le joueur se souvient de son pari ») ; on ne l'éviterait qu'en retirant un point, ce qui serait punitif.
- **Il reste à aligner le pari.** La ligne « Tu pensais à un ancien membre » est le seul endroit où le partant apparaît encore à côté d'une réponse. D-067 l'a retiré de la révélation ; l'écran d'un proche fait de même.

**Exemple joué.** Marie avait posé Hugo sur la carte de Paul « Défavorable, ça coûte trop cher » (un texte sur les éoliennes). C'était faux. Hugo quitte le cercle la semaine suivante. Sur l'écran de Paul, sous « Ses surprises », Marie lit le texte et la réponse de Paul, avec sa raison, et rien d'autre.

### La plus petite correction
- Dans l'application : quand `tuPensais` vaut `null`, n'afficher aucune ligne à la place de « Tu pensais à … ». Le serveur ne change pas : il envoie déjà `null`.
- À aligner :
  - `jeu/CONTRAT.md` 2.10 (« ou « un ancien membre » si la personne désignée a quitté le cercle ») ;
  - la ligne « Un ancien membre, sur l'écran d'un proche » du tableau des mots (`A_ECRIRE`) ;
  - le commentaire de `SurpriseProche.tuPensais` dans `jeu/src/contrat.ts`.
- UX vérifie que l'entrée se lit bien sans cette ligne.
- « Un ancien membre » reste dans les titres passés (D-045 point 2).

**Ce que cela fait au joueur.** À 90 secondes et à une semaine : rien. À trois mois : une surprise perd un peu de contexte. Le cas est rare : il faut un départ après 18h et un pari faux sur la personne partie.

### Décisions touchées
Précise D-067 : sa règle « la révélation ne le nomme plus » vaut aussi pour l'écran d'un proche. Les règles 4 (« ses réponses partent avec lui ») et 19 (« ses surprises ») tiennent. D-045 point 2 n'est pas touché. Le contrat 2.10 est un texte de l'équipe.

### Le porteur
Non. C'est une précision de lecture d'une décision ratifiée (D-067, par D-069). Elle ne touche ni la promesse ni une règle. Décision par délégation, avec une ligne dans la liste dite après coup.

---

## 3. « Sept textes » ou « sept jours » ?

### Réponse

**Oui, il peut y avoir des jours sans texte.** D-077 point 3, ratifié par D-083, dit « un jour ouvert sans texte est sauté » et « un soir sans texte, aucun message ne part » (repris dans `produit.md` §5, « Les messages du jeu »). Les cas prévus :
- le lot s'allonge au fil des jours (D-077 point 3, D-075) ;
- des jours restent à repourvoir (D-081 point 3 : la question va au porteur si un remplaçant manque le 3 janvier) ;
- le lot reste sous sa cible (D-074 point 4) ;
- les jours avant le premier jour du jeu.

C'est un cas de secours, pas un rythme voulu : « un jour sans texte par semaine » a été écarté (`docs/etape-6/couvrir-les-textes.md`, D3).

**« Sept textes » est la bonne lecture.**
- **C'est la lettre validée la plus récente.** Ce sont la règle 5 de `docs/etape-6/regles.md` (« aucun des 7 derniers textes ») et son tableau de la section 4 (« À 18h, sur les 7 derniers textes »). Le porteur les a validées par D-052, le 11 octobre, et elles sont reportées dans la règle 5 de `produit.md`. D-010 (4 octobre) et D-029 écrivaient « sept jours » quand un texte par jour allait de soi. L'entrée la plus récente l'emporte. D-111 point 3 dit déjà « après sept textes ».
- **C'est aussi la bonne raison de jeu.** La pause veut dire « ce proche a décroché ». Un soir sans texte, personne n'a rien manqué. Compter ces soirs mettrait des joueurs en pause pour un trou dans le calendrier de l'équipe. Et comme tous les cercles suivent le même calendrier, un trou de sept soirs mettrait tout le monde en pause, et endormirait tous les cercles le même soir.

**Exemple joué.** Trois soirs n'ont pas de texte. Léa avait manqué les quatre textes d'avant. Avec « sept jours », elle passe en pause, et son cercle de trois s'endort. Avec « sept textes », il lui en reste trois à manquer avant la pause.

### La plus petite correction
- **Rien dans le code.** Le lot 2 compte les textes ; la contre-épreuve CE6 le prouve.
- **Une ligne au journal** : « « Sept jours sans réponse » (D-010 point 3, D-029) se lit « aucune réponse aux sept derniers textes du calendrier », comme la règle 5 validée par D-052. »
- **À corriger aussi : Le Fidèle, qui a le même problème.**
  - La règle 12 dit « tous ceux qui ont répondu aux 7 textes de la semaine ». Une semaine avec un jour sans texte n'en compte que six : à la lettre, personne n'aurait Le Fidèle.
  - C'est ce que fait le code, lu mais pas essayé : `jeu/src/regles/titres.ts`, ligne 157, demande une réponse pour chacun des sept jours de la semaine.
  - La bonne lecture : « a répondu à tous les textes de la semaine ». Une semaine sans aucun texte n'a pas de Fidèle.
  - À Back-end, avec un test.
  - Le Sans-Faute (« un jour sans carte ne compte ni pour ni contre »), la phrase du dimanche et les tempéraments tiennent sans changement.

### Décisions touchées
- D-010 point 3 et D-029 : leur lettre « sept jours » se lit « sept textes ». Le fond ne change pas.
- D-052 (règle 5) : tenue.
- D-077 point 3 et D-083 : la source des jours sans texte.
- Pour Le Fidèle : précision de la règle 12 et de `projet.md` §4 (« a déposé les 7 jours »), sans effet sur une semaine normale.

### Le porteur
Non. Aucune règle ne change, et la lettre validée la plus récente dit déjà « textes ». Pour Le Fidèle, c'est une précision : elle évite de priver tout le monde du titre à cause d'un trou dans le calendrier de l'équipe. Décision par délégation, avec une ligne après coup.

---

## 4. Un titre vu avant la révélation du dimanche

### Réponse
**Oui, c'est un vrai défaut, mais petit.**
- **Les titres sont la seule récompense de la semaine, et leur valeur tient au moment de l'annonce.** La révélation les annonce l'un après l'autre (D-011 ; contrat 2.9, étapes 4 à 6), le même soir pour tout le cercle. Le message de 18h les promet : « Ce soir, aussi : les titres de la semaine. » Lus d'abord comme une ligne sous un visage, ils perdent ce moment.
- **Qui est touché.** La règle E3 fait déjà commencer par la révélation la première ouverture après 18h. Il reste deux chemins : le joueur qui referme la révélation avant les titres, ce qu'E3 prévoit (« Finir la révélation › »), et celui qui avait Le Cercle ouvert à 18h. Leur fréquence n'est pas connue, sans doute faible.
- **Ce n'est pas une fuite** : rien ne se voit avant 18h.
- **Le même cas existe les autres soirs pour Le Pas de Côté**, annoncé après les auteurs puis montré sous le visage (règle 14).

### La plus petite règle juste
> « Ce que la révélation annonce (les titres de la semaine, la surprise de la semaine, Le Sans-Faute, Le Pas de Côté) ne se montre ailleurs dans le jeu, pour un joueur et pour un cercle, qu'une fois que ce joueur l'a vu annoncé dans la révélation, ou au plus tard au 18h suivant. »

- **« Ailleurs » veut dire partout à la fois** : sous les visages dans Le Cercle, la surprise de la semaine dans Le Cercle, l'écran d'un proche, Mes titres et les titres passés. La semaine tout juste close entre dans les titres passés dès le dimanche (revue du lot 4, changement 3). Si un seul de ces écrans est oublié, la règle fuit par lui.
- **« Vu annoncé ».** La révélation garde déjà la dernière étape vue par chaque joueur, pour E3 (contrat 2.9, `POST /api/revelation/etape`). La marque `vu revelation` dit seulement « ouverte ». Elle laisserait passer le cas principal : la révélation refermée avant les titres. Back-end dit laquelle sert, à partir de cette règle.
- **Entre-temps, aucun titre de la semaine sous les visages.** Les titres de la semaine passée partent le dimanche à 18h, comme le veut « jusqu'aux titres suivants ». Les nouveaux arrivent quand le joueur les a vus. Montrer les anciens serait faux. Aucun mot ni élément nouveau à l'écran (D-112 tenue). Les tempéraments ne sont pas annoncés : ils restent.
- **« Au plus tard au 18h suivant ».** C'est l'heure où la révélation ne peut plus s'ouvrir. Un joueur qui ne l'a pas ouverte voit les titres le lundi à 18h, sans annonce. C'est son choix.

**Pourquoi pas « lundi 18h pour tous ».** Ce serait pénaliser tout le monde pour le chemin de quelques-uns. Le dimanche soir, c'est justement le moment où l'on va regarder les visages. Ils resteraient vides jusqu'au lundi 18h, ou montreraient les anciens titres, qui seraient faux. Et le joueur qui vient d'apprendre qu'il est Le Devin ne le trouverait pas dans Mes titres ce soir-là.

**Exemple joué.** Dimanche, 18h20, Paul ouvre le jeu et la révélation commence. Après le vote, il la referme pour répondre à un message. Il touche Le Cercle : aucun titre sous les visages. À 21h, il touche « Finir la révélation › » et lit « Le Devin : Inès ». Ensuite, Le Cercle le montre sous le visage d'Inès.

### La plus petite correction
- La règle ci-dessus, appliquée aux cinq endroits en même temps, par les lots 3 et 4, et le lot 6 pour Mes titres.
- Avant cela, la borne d'heure déjà demandée par la revue du lot 6 (constat 1) : Mes titres ne montre jamais plus que Le Cercle.

**Ce que cela fait au joueur.** À 90 secondes : rien. À une semaine : chacun garde le moment du dimanche. À trois mois : les titres restent un rendez-vous, pas une ligne qu'on croise par hasard.

### Décisions touchées
- Aucune n'est modifiée.
- La règle sert E3 (D-030), l'ordre de D-011, `projet.md` §4 (« décernés le dimanche à 18h, affichés toute la semaine » : l'affichage suit l'annonce) et les règles 12 et 14 (« jusqu'aux titres suivants »).
- Elle touche les parties 2.6, 2.9, 2.10 et 2.11 du contrat (textes de l'équipe).
- Pendant quelques heures, Le Cercle n'est plus le même pour tous, pour les seuls titres. Les barres des curseurs restent les mêmes pour tous.

### Le porteur
Non. C'est une règle d'affichage nouvelle, mais elle applique des règles validées sans en changer aucune, ni la promesse. Le journal la note « décidé par délégation (D-102 point 1) », avec une ligne pour le porteur après coup : « Le dimanche, les nouveaux titres n'apparaissent sous les visages qu'une fois que chacun les a vus annoncés à 18h, ou le lundi à 18h au plus tard. »

---

## Décisions antérieures touchées

- **Aucune décision du porteur n'est modifiée.**
- **Précisions à décider par délégation** :
  - D-067 (partie 2) ;
  - D-010 point 3 et D-029, lus « sept textes » (partie 3) ;
  - Le Fidèle : règle 12 et `projet.md` §4 (partie 3) ;
  - l'affichage de ce que la révélation annonce, au service de E3, D-011, `projet.md` §4 et des règles 12 et 14 (partie 4).
- **Une phrase d'information pour Juridique** (partie 1), sans changer la règle 19 (D-052), D-010 ou D-014.
- **À aligner par l'équipe** :
  - `jeu/CONTRAT.md`, parties 2.6, 2.9, 2.10 et 2.11 ;
  - `jeu/public/textes/reglages.js` (« Qui voit quoi ») ;
  - une ligne chacune dans `docs/etape-6/regles.md` (règles 5, 12, 14, 19) et dans `docs/produit.md` (règles 5, 12, 19).
- **Si Juridique demande plus que la phrase**, la règle 19, D-010 (question 2) et l'écran 4.3 (D-014) changeraient : le QCM de la partie 1 va alors au porteur.

## Limites et doutes

- **Ce que j'ai lu.** `docs/decisions.md` en partie seulement : D-001 à D-013, D-021 à D-034, D-045, D-046, D-065 à D-084 et D-102 à D-114 (dont toutes les entrées demandées). J'ai aussi lu `docs/projet.md` (§1 à §11), `docs/vision.md`, `docs/produit.md` (§1 à §5 et l'annexe utile), `docs/etape-6/regles.md` (sections 1 à 3), les revues et rapports cités, et les extraits du code et du contrat cités. Je n'ai pas relu le reste du journal.
- **Partie 1.** Les chiffres sont calculés sur la règle 17, pas mesurés sur le vrai lot. Le dessin de la marque d'un proche n'est pas encore réglé (`jeu/public/composants.js` : « à régler avec l'écran d'un proche ») : s'il change, la lisibilité change, pas le raisonnement. Personne ne sait combien de joueurs compareront d'un soir à l'autre ; seuls de vrais joueurs le diront. Si un questionnaire de bêta a lieu, une question sous forme de QCM pourrait demander si l'on s'est senti observé par le portrait que voient ses proches.
- **Partie 3.** Pour Le Fidèle, j'ai lu le code sans l'essayer.
- **Partie 4.** La fréquence du chemin « révélation refermée avant les titres » n'est pas mesurée. Une mesure serait possible en total par jour, sans personne (D-066 point 4), mais je ne la propose pas ici : ce serait une mesure nouvelle, qui demande sa propre décision. Que le serveur sache quelles étapes ont été vues est écrit dans le contrat (E3) ; Back-end le confirme.
- **Le cercle du porteur.** Il a trois membres : le porteur, son compte de test et son père. La partie 1 n'y ajoute rien aujourd'hui, puisque toutes les réponses à l'heure y sont servies. La partie 3 le protège si un soir reste sans texte : la pause du compte de test viendra plus tard. La partie 4 s'y applique dès le prochain dimanche.
