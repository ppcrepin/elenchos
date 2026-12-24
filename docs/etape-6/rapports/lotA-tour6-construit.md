# Lot A, sixième tour : la main dans les feuilles, Échap, la garde, le message de 18h, le jour qui ne vient pas, la bande du défi

*Recopié par l'orchestrateur, d'après le rapport du lot A du 24 décembre 2026. Travaux en cours, non relus.*

Travail fait dans la copie du lot, à partir de `ada2061`. Neuf commits, un par sujet. Rien n'est poussé ni fusionné, et aucun commit n'est réécrit.

## Les commits

| Commit | Sujet | Point de la revue |
|---|---|---|
| `0b53d39` | Une feuille qui paraît donne la main à son titre | constat 1 |
| `c70b729` | Échap ferme la feuille ouverte, comme son voile | constat 2 |
| `8cd7d41` | Un test pour la borne basse de la garde après une feuille | remarque 5 |
| `556f8bf` | Un doigt parti en défilement pendant la garde n'avale plus le clic suivant | remarque 10 |
| `5d956d3` | Au succès du message de 18h, la ligne qui le dit s'annonce et prend la main | constat 4 |
| `142facd` | Les deux lignes « un abonnement réussi efface la panne » gardées, et testées | remarque 6 |
| `32f8355` | Aujourd'hui qui ne vient pas montre l'état du système et « Réessayer », plus « Bientôt ici » | remarque 7 |
| `f292a46` | Le test de bout en bout attend l'attente du jour et lit ses phrases | constat 3 |
| `78f2c9a` | La bande des deux écrans du défi est gardée ; une panne passée n'y reste plus | remarque 9 |

Fichiers touchés : `app.js`, `ecrans/aujourdhui.js`, `ecrans/repondre.js`, `ecrans/entree.js` (une ligne), `style.css` (une règle), et six fichiers de test. Aucun fichier partagé n'est touché : ni les routes, ni `CONTRAT.md`, ni `DECISIONS-TECHNIQUES.md`, ni `harnais.ts`. Aucun mot nouveau à l'écran : chaque phrase montrée existe déjà dans les textes.

## Ce qui a été fait, point par point

**Constat 1 : la main dans la feuille.**
- Quand une feuille paraît, la main va à son titre.
- Elle reste sur ce titre quand la feuille se redessine sans que rien ait été touché. Deux feuilles se redessinent : « Emporter », quand le fichier est prêt, et « Signaler », quand le contact arrive.
- À la fermeture, rien ne change : la main revient au bouton qui a ouvert la feuille.
- Test : la vérification commune des feuilles lit maintenant la main, sur les six feuilles (Pourquoi, Relire, Tes cercles, Qui, durée, droits, Emporter, Signaler).

**Constat 2 : Échap.**
- Un écouteur unique actionne le voile de la feuille ouverte, par un clic.
- La garde de 0,3 s part donc de lui d'elle-même, et la main revient au bouton qui a ouvert.
- Sans feuille ouverte, Échap ne fait rien.

**Constat 3 : le test de bout en bout.**
- Il attend maintenant l'attente du jour, et non plus l'écran nommé comme l'onglet.
- Il lit deux phrases que le serveur n'écrit qu'en lisant le jour : « Tu as rejoint Famille. » et « Thomas et Hugo ont déjà joué. ».
- Les deux noms viennent dans l'ordre de leurs réponses. Celles-ci sont inventées au même instant, donc l'un ou l'autre peut venir en premier.

**Constat 4 : le succès du message de 18h.**
- La ligne qui dit ce qu'a fait le bouton devient une ligne d'annonce, et prend la main du bouton parti. Cela vaut pour « C'est fait. À 18h. », pour le refus, et pour le navigateur qui ne peut pas.
- J'ai choisi la ligne plutôt que le titre de la carte : VoiceOver lit alors ce qui vient de se passer, et non « Qui avait dit quoi ? ».
- Le bouton prend la main dès qu'on le touche, car toucher un bouton ne la donne pas sur iPhone. Sans cela, la main n'aurait rien à suivre.
- La ligne n'a pas de contour quand elle a la main, comme les titres. Son dessin ne change pas.

**Remarque 5 : la borne basse de la garde.**
- Un toucher vers 250 ms après la fermeture de « Relire » est arrêté. Mesuré : 245 ms.
- Un essai qui tombe hors de 205 à 290 ms ne compte pas et se refait, trois fois au plus.

**Remarque 6 : les deux lignes « un abonnement réussi efface la panne ».**
- Je les ai gardées et testées, parce qu'elles changent un écran.
- Elles ne changent rien dans la carte du soir. Mais dans les Réglages, la panne reste sous l'interrupteur tant que rien ne l'efface.
- Ce qui se passait sans elles : on allume l'interrupteur, le serveur ne répond pas, la panne paraît. Le réseau revient et l'abonnement repart sans bruit et réussit. Pourtant « Elenchos ne répond pas. Réessaie dans un moment. » restait sous un interrupteur allumé.
- Test sur iPhone et sur Chrome.

**Remarque 7 : le jour qui ne vient pas.**
- Quand Aujourd'hui ne vient pas et que rien n'en est su, l'onglet montre l'état du système déjà prévu. Son titre est « Elenchos ne répond pas. Réessaie dans un moment. », avec « Réessayer ».
- Cela vaut pour une erreur 500, et aussi pour le serveur muet, qui laissait lui aussi « Bientôt ici » pour toujours.
- « Réessayer » relit l'état, puis Aujourd'hui.
- La barre des onglets reste : Le Cercle et Moi marchent encore.
- Une réponse déjà reçue reste à l'écran, comme avant.
- Si le message du réseau dit la même phrase, elle ne se voit qu'une fois. Le titre reste alors pour VoiceOver, comme sur les trois étapes.

**Remarque 9 : la bande sur deux écrans du défi.**
- Oui, une panne peut y paraître, sur les deux écrans. Cela arrive quand le texte à l'écran a été répondu ailleurs et que le suivant ne vient pas. Le texte reste, et la panne prend sa bande.
- La bande est donc gardée (« défi compris »).
- En l'établissant, j'ai trouvé un défaut. Après une panne au premier chargement du défi, le texte arrivait au retour du réseau, mais la panne restait dans la bande, au-dessus du texte chargé.
- Une ligne de `entree.js` l'efface quand le texte vient. C'est la seule ligne touchée dans ce fichier.

**Remarque 10 : le toucher au clavier avalé.**
- La correction était petite et sûre, je l'ai faite.
- Quand un doigt part en défilement, le navigateur annule son toucher. La marque de ce toucher part maintenant avec l'annulation.
- Un toucher commencé pendant la garde et levé après elle reste arrêté en entier.
- Le test utilise un vrai toucher de Chromium, commencé puis annulé, suivi d'Entrée sur « Passer ».

## Les vérifications

| Vérification | Résultat |
|---|---|
| Types, les deux configurations | OK |
| Contrôle | OK |
| Construction | 179 sur 179 |
| Suite entière, base comprise, au premier plan, en six parts | 1269 sur 1269 : rien de sauté, rien d'annulé |

La suite entière, part par part :

| Part | Tests | Durée |
|---|---|---|
| Interface | 42 sur 42 | 1 s |
| Règles | 105 sur 105 | 4 s |
| Socle, avec la base | 655 sur 655 | 130 s |
| Navigateur, part 1 (5 fichiers) | 154 sur 154 | 275 s |
| Navigateur, part 2 (8 fichiers) | 157 sur 157 | 130 s |
| Navigateur, part 3 (8 fichiers) | 156 sur 156 | 215 s |

- Le tour précédent comptait 1257 tests ; ce tour en ajoute 12.
- Chaque part a tourné au premier plan, sous dix minutes. Aucune n'est partie en tâche de fond.
- La base d'essai, sur le port 55108, a été créée pour ce tour, puis arrêtée et effacée. Elle ne contient que des joueurs inventés.
- Le test de bout en bout est passé vert deux fois de suite, et le test de la borne basse trois fois sur trois.
- La planche ne change pas, parce qu'aucun écran qu'elle montre n'a changé. Son écran d'attente a l'accord déjà donné, donc pas de bouton du message ; les quatre autres écrans ne sont pas touchés.

## Les contre-épreuves

Vingt contre-épreuves, de c212 à c231 : chacune défait une partie du changement, puis le fichier est rendu. Toutes sont prises.

| Contre-épreuve | Ce qui est défait | Résultat |
|---|---|---|
| c212 | La main n'est plus donnée à l'ouverture | les six tests de feuille tombent, et eux seuls (6 sur 146) |
| c213 | La main est perdue au redessin | Emporter et Signaler tombent |
| c214 | Sans l'écouteur d'Échap | la feuille reste ouverte ; le test tombe |
| c215 | Échap sans la garde | le toucher passe ; le test tombe |
| c216 (r12) | La garde à 0,2 s | le toucher à 247 ms passe ; le test tombe |
| c217 | Sans l'annulation du toucher | le clic au clavier est avalé ; le test tombe, les deux tests voisins de la garde passent |
| c218 | La ligne du message sans sa marque | iPhone et Chrome tombent |
| c219 | Le bouton qui ne prend pas la main au toucher | l'iPhone tombe ; Chrome tient, comme prévu, car le clavier donne la main |
| c220 | La ligne sans annonce | iPhone et Chrome tombent |
| c221 | Le contour revenu | iPhone et Chrome tombent |
| c222 (r28) | Sans la ligne qui efface la panne, côté iPhone | l'iPhone tombe |
| c223 (r29) | Sans la ligne qui efface la panne, côté navigateur | Chrome tombe |
| c224 | « Bientôt ici » revenu | l'erreur 500 et le serveur muet tombent |
| c225 | L'erreur 500 oubliée | son test tombe |
| c226 | Le silence oublié | son test tombe |
| c227 | La phrase montrée deux fois | les deux tests tombent |
| c228 (r33) | Le test de bout en bout sans la clé des réponses | il tombe |
| c229 | Le premier écran du défi sans bande | son test tombe, et lui seul |
| c230 | « Ton avis ? » sans bande | son test tombe, et lui seul |
| c231 | La panne passée qui reste | son test tombe, et lui seul |

Les quatre contre-épreuves que la revue n'avait pas vu tomber (r12, r28, r29, r33) tombent maintenant.

## Migration : non

Aucun code du serveur, aucun fichier de base.

## Hors construction, comme demandé

- **Remarque 8 :** la fiche d'un texte n'a pas « Réessayer » sous « Elenchos ne répond pas. Réessaie dans un moment. ». Elle n'est pas de ce lot ; c'est à donner au lot qui porte la révélation.
- **Remarque 11 :** le cas « l'iPhone a dit oui, le serveur n'a rien enregistré » va à UX.
- **Remarque 12 :** dans le journal des décisions, la limite « se perd si l'application se ferme avant » ne vaut que pour « Ton cercle {nom} est créé. ». Elle est à préciser là où elle est écrite.

## Ce qui reste

- **« Rejoindre » refusé après Apple.** Ce n'est pas un défaut. Après une connexion d'invité, l'application ne sait pas si le compte est neuf ou retrouvé. Elle demande l'écran Rejoindre pour le savoir, et ignore le refus. Le coût est une demande et un refus au journal du serveur à chaque compte créé. À la prochaine retouche, il faudrait lire cette information dans l'état plutôt que dans un refus.
- **« Bientôt ici » paraît pendant le premier chargement d'Aujourd'hui.** Je l'ai trouvé avec une sonde : à chaque démarrage, l'onglet montre « Bientôt ici » jusqu'à l'arrivée du jour. Je ne l'ai pas corrigé, pour deux raisons :
  - ce n'est pas dans la demande de ce tour ;
  - la main ne va au titre d'un écran qu'à son premier dessin. Une attente sans titre l'empêcherait donc d'aller au vrai titre une fois le jour chargé.

  Il faut décider soit une attente avec un titre lu par VoiceOver seul, soit une retouche de cette règle de la main.
- **Le Cercle, sur une erreur 500, reste sur son attente sans fin.** Lu dans le code, non joué.

## Ce qui n'a pas été vérifié

- Aucun vrai iPhone, aucun vrai Android, aucune passe WebKit. VoiceOver est lu dans l'arbre d'accessibilité de Chromium, jamais entendu.
- Le toucher sur iPhone, qui ne donne pas la main, est imité par un clic sans main.
- La ligne d'annonce du message de 18h a la main et s'annonce aussi. Je n'ai pas entendu si VoiceOver la lit une fois ou deux.
- Je n'ai pas vérifié que le geste « échapper » de VoiceOver envoie Échap. Le bouton retour d'Android n'est pas traité.
- Les nouveaux tests tournent en clair ; je n'ai rien vérifié en sombre ni en texte agrandi.
- La fusion avec les autres lots, en particulier avec l'intégration 1, qui travaille dans `entree.js` (une ligne touchée ici).
