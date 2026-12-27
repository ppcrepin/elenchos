<!-- Avis de Game design, recopié mot pour mot par l'orchestrateur (28 décembre 2026). -->

# Retirer un membre du cercle : l'avis de Game design

*Sources relues. Ma définition. Dans `docs/decisions.md`, lus en entier : D-174, D-111, D-115, D-121, D-110, D-102, D-065 à D-067, D-117 points 4 et 5, D-136, D-139 et D-154. Le reste du fichier (1 Mo) a été lu par recherche. Aussi : `docs/projet.md`, `docs/produit.md`, `docs/vision.md`, `docs/onboarding.md`, `docs/etape-6/regles.md` (règles 1 à 9 et la journée J10), `docs/etape-6/mots-jeu-entier.md` (partie 6.2) et `jeu/CONTRAT.md` (partie 2.6). Les prénoms et les situations sont fictifs. Je n'ai rien modifié.*

## En bref

La règle en une phrase, pour un joueur : **« Le créateur du cercle peut en faire sortir un membre. Le départ a lieu au 18h suivant, personne n'en est prévenu, et ce membre ne revient que si le créateur l'invite de nouveau. »**

La proposition repose sur trois choix :
1. **Le départ a lieu à 18h, juste avant la fermeture de la manche.** Jusque-là, on peut annuler, et la journée ne change pour personne. Pour le reste, c'est le départ que les règles connaissent déjà (règle 4), comme si le membre avait quitté à 17h59.
2. **Rien n'est dit au cercle.** On voit un visage en moins, comme pour tout départ. Seul le membre retiré est prévenu, une fois, sans qu'on lui dise qui l'a retiré ni pourquoi.
3. **Le geste reste loin des réponses.** Il est dans les Réglages. On ne le trouve jamais sur la révélation, sur une carte ou sur l'écran d'un proche.

Le risque principal n'est pas technique. C'est que le pouvoir de retirer pèse sur ce que les gens répondent. Si l'on craint d'être retiré pour un avis, on répond pour plaire, et la promesse tombe. Ces trois choix éloignent ce risque. Aucun ne l'annule.

## Un exemple joué

*Tout est fictif.* Le cercle Famille compte Thomas (qui l'a créé), Marie, Hugo et Inès. Lundi soir, Inès poste son lien d'invitation dans un groupe de messagerie. Une personne étrangère au cercle, « Jules », l'ouvre la première et entre : un lien ne sert qu'une fois, au premier qui répond (`onboarding.md`, étape 1).

- **Mardi 9h.** Dans ses Réglages, Thomas choisit Jules. Le jeu lui dit quatre choses : Jules quittera Famille ce soir à 18h ; personne ne sera prévenu ; Thomas peut annuler jusque-là ; Jules ne reviendra que si Thomas l'invite.
- **Mardi, dans la journée.** Rien ne change pour personne. La carte de Jules est dans la manche de Marie, qui y pose le visage de Hugo. Jules joue aussi sa propre manche.
- **Mardi 18h.** Jules part juste avant la fermeture. Sa carte sort de la manche de Marie : elle ne compte ni juste ni fausse. La manche de Jules ne se ferme pas : il ne saura pas qui avait dit quoi. Le cercle voit quatre visages, sans aucun message.
- **Mardi 18h20.** Jules ouvre le jeu. Famille était son seul cercle : il arrive sur l'écran « Nomme ton cercle » (D-117 point 4). Une ligne s'affiche une seule fois. Elle dit qu'il ne fait plus partie de Famille, et que son compte et son portrait restent. Elle ne dit ni qui, ni pourquoi.
- **Dimanche.** Les titres de Famille se calculent à quatre.

## 1. Qui peut retirer qui

- **Le créateur seul**, comme le porteur l'a dit (D-174 point 1). Pas de vote du cercle : un vote mettrait le désaccord en scène (§9). Pas de droit pour tous les membres non plus : deux membres pourraient se retirer l'un l'autre.
- **Quand le créateur n'est plus là** (il a quitté, tout effacé, ou son compte a été effacé après 12 mois sans ouvrir le jeu), le droit passe au **membre arrivé le plus tôt** parmi ceux qui restent. C'est le premier visage du Cercle, puisque les membres sont rangés par ordre d'arrivée (`produit.md` §5). Chacun peut donc savoir qui a le droit, sans couronne ni marque. Il n'y a rien à annoncer ni à choisir.
  - S'il revient, l'ancien créateur entre comme un nouveau membre (règle 4) et ne retrouve pas ce droit.
  - Hypothèse, à confirmer par Back-end : le serveur sait qui a créé le cercle, ou peut le déduire de l'ordre d'arrivée.
- **La pause ne compte pas.** Un créateur en pause garde le droit. S'il passait au suivant, celui qui le recevrait apprendrait que le créateur est en pause, ce que la règle 5 cache (« sans que le cercle en soit averti »). Le prix : dans un cercle dont le créateur ne joue plus, personne ne peut retirer. Un membre en pause peut être retiré, et la liste des membres à retirer ne montre jamais la pause.
- **Les limites** :

| Limite envisagée | Avis | Pourquoi |
|---|---|---|
| Jamais pendant la manche | Impossible telle quelle | La manche dure de 18h à 18h. Le départ à 18h répond à la même crainte : le geste est permis à toute heure, mais il ne prend effet qu'à la frontière des jours. |
| Jamais le dimanche des titres | Non | Si l'on retire un membre le samedi, il manque aussi aux titres du dimanche : l'interdiction ne ferait que déplacer le geste. Et le jeu ne montre aucun total en cours de semaine (c'est ma lecture des écrans) : on ne peut pas viser celui qui allait être Le Devin. |
| Un retrait par semaine | Non | Une phrase de plus et un compteur pour un abus rare. Le cas honnête de deux inconnus entrés le même soir devrait attendre une semaine. |
| **Un seul retrait en attente à la fois** | **Oui** | Cela fait au plus un retrait par jour, chacun avec sa nuit de réflexion. Une purge devient lente et délibérée. Il n'y a ni compteur ni date à afficher. |
| Pas de retrait sous trois membres | Non | C'est dans les petits cercles qu'un membre indésirable expose le plus : à trois, chacun voit presque toutes les réponses à 18h (D-115, ligne au porteur). On dit la conséquence au créateur, on ne bloque pas (partie 4). |

## 2. Ce que voit le membre retiré, et quand

- **Avant 18h : rien.** Il ne passe pas des heures à se savoir condamné. Il n'apprend rien de nouveau entre la demande et 18h : rien ne se révèle avant 18h (lecture A, D-010).
- **Après 18h, à sa prochaine ouverture : une ligne, une seule fois, dans le jeu**, sans message envoyé sur le téléphone. Ce qu'elle doit contenir (les mots sont à UX) :
  - le fait et le nom du cercle ;
  - ce qu'il garde (son compte, son portrait, ses autres cercles) ;
  - comment revenir (partie 4 et question 3).
  
  Elle ne nomme pas l'auteur et ne donne pas de raison. Ce n'est pas une relance : elle ne parle pas d'une absence (même raisonnement que D-117 point 5).
- **Si c'était son dernier cercle**, il arrive sur « Nomme ton cercle », sans onglets (D-117 point 4), et le message de 18h s'arrête (D-117 point 5). Sans la ligne, cet écran serait brutal et incompris. Elle est donc indispensable, et doit aussi s'afficher là. À savoir : son portrait reste, mais il ne le voit plus tant qu'il n'est pas dans un cercle.
- **Voit-il la différence avec une pause ? Oui, il le faut.** Un joueur en pause reste dans le cercle : il le voit encore, et sa prochaine réponse le fait revenir. Un joueur retiré n'a plus le cercle. Lui cacher ce retrait serait mentir : il répondrait pour un cercle qui ne le devine plus. Il sait donc qu'il n'est pas parti de lui-même. Le cercle, lui, ne sait pas si l'ancien membre a quitté ou a été retiré.
- **Il peut deviner qui l'a retiré** : une seule personne a ce droit. C'est inévitable dès qu'une seule personne le détient, et c'est honnête.
- **Revenir** : seulement si celui qui a le droit l'invite de nouveau (question 3). Il entre alors comme un nouveau membre (règle 4) et relève le défi comme tout invité déjà inscrit (règle 15).

## 3. Ses traces

Pour le cercle, le retrait vaut un départ (règle 4). Les seules différences sont l'heure (18h, avant la fermeture) et la façon de revenir.

| Trace | Pour le cercle | Dans Moi, pour le retiré |
|---|---|---|
| Ses réponses (raisons écrites comprises, D-154) | Elles quittent le cercle à 18h. Sa carte du jour sort de la manche, sans compter. | Elles restent à lui : historique, portrait, barre « Ton portrait se dessine ». |
| Sa manche du jour, ses devinettes | Comme pour Quitter. | Sa manche ne se ferme pas, et il n'en voit pas le résultat. Aucun total n'existe dans Moi. |
| Titres du dimanche, Le Sans-Faute | Ils restent dans les titres passés, sous « un ancien membre », tant que quelqu'un est encore dans le cercle (D-045 point 2, D-139). Un titre de la semaine qu'il détenait n'est pas redonné. | Ils quittent Mes titres, comme pour Quitter (D-121 point 1). Variante : les garder (question 4). |
| Le Pas de Côté | Effacé (D-066 point 1). | Effacé. |
| L'Original et Le Pont de ce cercle | Effacés (D-115 point 11 bis). | Effacés. |
| Le Mesuré, Le Tranché | Ils restent sous son visage dans ses autres cercles. | Gardés. Si c'était son dernier cercle, ils sont effacés, puis recalculés un dimanche s'il entre de nouveau dans un cercle, sans la marge des 4/5 (D-121 point 3). |
| « Où chacun se place » | Son initiale part des barres à 18h. | Son portrait reste entier. |
| La barre de l'avis du cercle | Celle du soir se calcule sans lui : seuls comptent les membres présents à la fermeture (règle 10, D-065 point 4). Elle peut disparaître si elle tombe sous trois réponses. Les barres plus anciennes ne vivaient que jusqu'au 18h suivant. | — |
| Les manches déjà closes | Verdicts et points restent (règle 4, « scores figés »). | — |
| Ce que les autres devinaient sur lui | Sa carte du jour ne compte ni juste ni fausse. Une carte où son visage était posé redevient vide : elle est passée sans compter contre Le Sans-Faute. Les points déjà gagnés restent. | — |
| Ses invitations en cours | Elles ne marchent plus. Un invité en plein défi voit « Ce lien ne marche plus » (D-115 point 18). | — |

Comme le départ se fait avant la fermeture, D-067 (un départ juste après 18h) ne s'applique jamais à un retrait. La révélation ne montre donc jamais une carte privée de son pari, et on évite le pire cas : des titres du dimanche annoncés pour un membre qui vient de disparaître.

## 4. L'abus entre proches

*Pour ne pas mettre en scène un désaccord entre deux personnes nommées, les cas s'écrivent ici avec des rôles.*

- **Retirer à chaud, après une révélation.** Un avis surprend à 18h, et le créateur veut retirer le membre qui l'a donné. Avec la proposition, le geste fait à 18h05 ne prend effet que le lendemain à 18h, et il peut être annulé. Le geste n'est jamais proposé sur la révélation. C'est le cas le plus important : c'est lui qui ferait du retrait une sanction d'opinion.
- **Retirer pour humilier.** Le jeu ne montre rien au cercle, et « un ancien membre » ne distingue pas un retrait d'un départ volontaire. L'humiliation reste privée, ou passe par une conversation hors du jeu, qu'on ne peut pas empêcher. Il reste un abus possible : retirer puis réinviter pour remettre quelqu'un à zéro (ses titres quittent Moi, ses tempéraments du cercle partent). La variante de la question 4 lui enlève son effet.
- **Retirer avant une révélation gênante.** Le créateur ne connaît aucun verdict avant 18h (lecture A). Il ne peut donc pas viser une erreur à effacer, ni un titre à prendre. Il peut, en revanche, empêcher un membre de voir la révélation du soir, ce qui protège surtout ses propres réponses. Quitter le cercle lui donne déjà ce pouvoir. Aucune forme ne l'empêche.
- **Retirer en chaîne.** Avec un seul retrait en attente à la fois, une purge prend des jours, une décision à la fois. Ceux qui sont retirés peuvent créer leur propre cercle. Dit franchement : on ralentit la purge, on ne l'interdit pas.
- **Le va-et-vient.** Un membre retiré, réinvité par un autre membre, puis retiré de nouveau : le cercle verrait la dispute se jouer en visages. Réserver le retour au seul détenteur du droit y met fin (question 3). Cela protège aussi celui qui a retiré quelqu'un pour ne plus être lu par lui.
- **Cercle de trois.** Un retrait laisse deux membres : on ne devine plus avant une nouvelle arrivée (« Il faut trois joueurs pour deviner. », D-115 point 9). Le troisième membre subit, sans savoir pourquoi, comme après un départ volontaire. Le créateur doit le lire avant de confirmer.
- **Cercle de deux.** Le créateur se retrouve seul. Le défi en miroir (le créateur devine son premier invité, D-006) s'arrête. Un retrait ne vide jamais un cercle, puisque celui qui retire reste. D-121 point 2 (le cercle vide effacé) n'est donc jamais déclenché par un retrait.
- **Le compte de test (D-111).** Le porteur a créé le cercle : il aurait le droit. Retirer ce compte n'efface pas le compte. Le conseil de D-111 point 3 reste donc le meilleur : l'effacer depuis ce compte (« Tout effacer ») le soir où un troisième vrai proche entre. Le retrait sert de repli si le porteur n'a plus accès à ce compte. Le compte de test est arrivé en deuxième, juste après le porteur : si le porteur partait, c'est lui qui recevrait le droit, raison de plus pour l'effacer à temps. Jusqu'à la sortie de la fonction, D-111 ne change pas (D-174 point 3).
- **Un membre qui ne veut plus qu'un autre lise ses réponses** (par exemple après une rupture) mais n'a pas le droit de retirer : la proposition ne lui donne rien. Il garde « Quitter », et peut créer un autre cercle. C'est une limite assumée.

## 5. Ce que cela change aux règles existantes

- **Règle 4 (Partir).** Elle gagne une quatrième façon de partir : être retiré. Les effets sont les mêmes, à une heure fixe (18h, avant la fermeture). « S'il revient, il entre comme un nouveau membre » tient, avec la condition de la question 3.
- **Règle 5 (pause, sommeil).** La lettre ne change pas. Une précision : le droit de retirer ne dépend jamais de la pause, et rien n'en montre une. Si les membres actifs tombent sous trois à 18h, le cercle s'endort, selon la règle telle qu'elle est.
- **Règle 2 et §3 (« N'importe quel membre peut inviter »).** Si l'option recommandée de la question 3 est retenue, **ceci change §3 et la règle 2 pour un seul cas** : un membre retiré ne revient que par l'invitation de celui qui a le droit de retirer.
- **« Quitter » (D-115, D-121).** Le geste ne change pas, ni ses écrans, ni ses mots. Ce qu'il efface s'applique au retrait (D-115 point 11 bis, D-121 points 1 et 3, D-066 point 1, D-139). Il y a une différence de fond : Quitter efface par le geste du joueur, ce que l'équipe a lu comme hors de D-102 point 3 (D-115 point 12, D-117). Un retrait efface par le geste d'un autre, et cela revient donc au porteur (question 4).
- **D-115, points 12 et 13** (la marque laissée quand un joueur se retrouve sans cercle). Sa phrase dans « Emporter mes données », « tu as quitté au moins un cercle », serait fausse pour un joueur retiré. À réécrire par Juridique et UX.
- **D-115, point 14** (le journal des départs). Les retraits doivent y entrer. Sinon, la restauration d'une copie de secours ferait revenir le membre retiré.
- **D-115, point 16** (ce que dit la confirmation de « Quitter »). Le membre retiré n'a pas de confirmation. La ligne de la partie 2 en tient lieu, et le créateur lit les pertes du membre dans sa propre confirmation.
- **D-115, point 18** (l'invité dont le défi s'arrête). La chaîne s'applique : les invitations du membre retiré cessent de marcher.
- **D-117, points 4 et 5** (le joueur sans cercle). Ils s'appliquent, et la ligne de la partie 2 s'y ajoute.
- **D-121, point 2** (le cercle vide effacé). Il tient : un retrait ne vide jamais un cercle.
- **D-067** (un départ juste après 18h). Il ne s'applique pas au retrait.
- **D-111.** Il tient jusqu'à la sortie de la fonction, puis comme dit en partie 4.
- **Le vocabulaire.** « Retirer » sert déjà pour les raisons écrites (« phrase retirée », « trois retraits en 90 jours », D-154 ; le journal des retraits, D-169). Je ne change aucune décision, mais je signale à UX qu'il faut deux mots distincts.

## 6. La proposition, ses variantes, et les questions au porteur

**La règle proposée (règle 4 bis).**
- *Qui.* Le créateur du cercle. S'il n'y est plus, le membre arrivé le plus tôt parmi ceux qui restent. La pause n'y change rien.
- *Le geste.* Depuis les Réglages, à toute heure. Jamais depuis la révélation, une carte ou l'écran d'un proche. Un seul retrait en attente à la fois. On peut l'annuler jusqu'à 18h. Si celui qui l'a demandé quitte le cercle avant 18h, le retrait tombe sans que personne l'apprenne.
- *18h.* Le membre part juste avant la fermeture de la manche, avec les effets de la règle 4.
- *Le cercle.* Un visage en moins, sans message.
- *Le membre retiré.* Une ligne, une fois, à sa prochaine ouverture : le fait, ce qu'il garde, comment revenir. Ni qui, ni pourquoi.
- *Le retour.* Seulement par une invitation de celui qui a le droit de retirer. Il entre alors comme un nouveau membre.

**Trois horizons, la proposition et ses variantes.**

| | Proposée | V1 : tout de suite, comme Quitter | V2 : retour par n'importe quelle invitation | V3 : il garde ses titres dans Moi |
|---|---|---|---|---|
| 90 secondes | La boucle ne change pour personne ce jour-là. À 18h, un visage de moins. Le membre retiré lit une ligne, puis joue dans ses autres cercles. | Les manches changent en pleine journée : une carte disparaît, un visage posé redevient vide. Le geste peut suivre une révélation à la minute. | Comme la proposition. | Comme la proposition. |
| Une semaine | Il ne reçoit pas les titres du dimanche. Ses titres passés restent dans le cercle. À trois, le cercle s'endort jusqu'à une arrivée. | Comme la proposition. | Va-et-vient possible et visible. Un retrait fait pour protéger quelqu'un peut être défait par un tiers. | Ses titres restent dans Moi, sans le nom du cercle. |
| Trois mois | Son portrait est intact, l'histoire du cercle aussi. Le risque d'autocensure est tenu à distance, pas annulé. | Même risque, sans la nuit de réflexion. | Chaque retour remet le membre à zéro dans ce cercle. | Retirer n'enlève plus rien de ce qu'il a gagné, et l'abus « remettre à zéro » perd son effet. |
| Coût | Une règle nouvelle et deux précisions (règles 2 et 5). Pour UX : le geste, sa confirmation, l'état « en attente » et son « Annuler », la ligne du membre retiré. Pour Juridique : la demande gardée jusqu'à 18h et la marque du retour. Pour Back-end : le départ fait par le passage de 18h. Pour tout le reste, le départ actuel resservi. | Le plus bas : c'est « Quitter » déclenché par un autre, sans état en attente. | Ni marque de retour, ni changement de §3. | Un lien gardé entre son compte et le cercle (Juridique). La règle diffère de celle que le porteur a choisie pour Quitter (D-121 point 1). |

Pourquoi je recommande la proposition contre V1 : protéger la journée et laisser une nuit de réflexion coûtent un état en attente. En échange, le retrait ne sert jamais de réponse à chaud. Contre V2 : une phrase de règle en plus empêche le jeu de devenir le terrain d'une dispute de famille. Contre V3 : une seule règle pour tous les départs, et le choix que le porteur a déjà fait. V3 reste pourtant la forme la plus généreuse pour le membre retiré.

**Les questions au porteur (QCM proposés).** Les questions 1 et 3 touchent une règle du jeu (D-110 point 3). La question 4 touche un effacement pour de bon, fait par le geste d'un autre (D-102 point 3). La question 2 a une réponse nette : l'orchestrateur peut la présenter comme un choix fait, que le porteur peut renverser, plutôt que comme une question.

*Question 1. Quand le membre part, et ce que voit le cercle*
- **« Au 18h suivant, sans rien dire au cercle » (Recommandé)** : la journée ne change pour personne, on peut annuler jusqu'à 18h, et le cercle voit seulement un visage en moins.
- « Tout de suite, sans rien dire au cercle » : c'est plus simple à construire, mais le geste peut suivre une révélation à la minute et changer les devinettes du jour.
- « Au 18h suivant, et le cercle en est prévenu » : c'est plus transparent, mais le jeu montrerait à tous une exclusion, ce que les départs évitent aujourd'hui.

*Question 2. Quand le créateur a quitté le cercle*
- **« Le droit passe au membre le plus ancien » (Recommandé)** : c'est le premier visage du Cercle, chacun peut le savoir, et rien d'autre n'est à construire.
- « Plus personne ne peut retirer » : c'est plus simple, mais ce cercle ne pourra plus jamais retirer personne.
- « Le créateur choisit qui le remplace en partant » : cela ajoute un écran au départ, et il faut quand même une règle s'il ne choisit pas.

*Question 3. Le retour d'un membre retiré*
- **« Seulement si celui qui l'a retiré l'invite de nouveau » (Recommandé)** : le cercle ne voit jamais un visage partir puis revenir, et une protection voulue tient. Aujourd'hui, tout membre peut inviter : cela change pour ce seul cas.
- « Par n'importe quelle invitation, comme aujourd'hui » : il n'y a rien de nouveau à construire, mais un autre membre peut défaire le retrait.

*Question 4. Ce que perd le membre retiré*
- **« La même chose que s'il avait quitté » (Recommandé)** : une seule règle pour tous les départs. Ses titres restent dans le cercle et quittent son onglet Moi, ses tempéraments de ce cercle sont effacés, son portrait reste entier.
- « La même chose, mais il garde ses titres dans Moi » : il ne perd rien de ce qu'il a gagné, mais le jeu garde un lien entre son compte et ce cercle, et la règle diffère de celle de « Quitter ».

*Renvois, pour l'orchestrateur, hors du texte au porteur (D-082)* : question 1, règle 4, D-067 et D-010 point 3 ; question 2, D-174 point 1 ; question 3, §3 et règle 2 ; question 4, D-102 point 3, D-121 points 1 et 3, D-115 point 11 bis et D-066 point 1.

## Décisions antérieures touchées

- **D-174 point 1 : étendu.** Le « créateur » devient, s'il est parti, le membre arrivé le plus tôt (question 2).
- **§3 et règle 2 (« N'importe quel membre peut inviter ») : modifiés pour un seul cas** si la question 3 retient l'option recommandée.
- **Règle 4 : étendue** (une quatrième façon de partir, à heure fixe). **Règle 5 : précisée** (le droit ne dépend jamais de la pause), sans changer sa lettre.
- **D-121 points 1 et 3, D-115 point 11 bis, D-066 point 1 : étendus au retrait**, c'est-à-dire à un effacement fait par le geste d'un autre. Cela relève de D-102 point 3, donc de la question 4.
- **D-115 points 12 et 13 :** la phrase de la marque est fausse pour un joueur retiré, à réécrire. **Point 14 :** le journal des départs doit compter les retraits. **Points 16 et 18 :** ils s'appliquent, avec la ligne du membre retiré en plus.
- **D-117 points 4 et 5 :** ils s'appliquent, et la ligne du membre retiré s'ajoute à l'écran « Nomme ton cercle ».
- **Tiennent :** D-121 point 2, D-139, D-045 point 2, D-065 point 4, D-067 (sans objet ici), D-010 point 3 (rien de visible pour le cercle, aucune relance), §9 (à condition que le geste ne soit jamais à côté d'une réponse), et D-111, qui ne change pas avant la sortie de la fonction (D-174 point 3).
- **D-154 et D-169 :** aucune décision modifiée. Je signale le mot « retirer », déjà pris.

## Limites

- **Lecture partielle du journal.** `decisions.md` fait 1 Mo. J'ai lu en entier les entrées citées, et le reste par recherche. Une entrée sur les départs ou la restauration a pu m'échapper, par exemple dans D-118 à D-120. Cohérence doit vérifier.
- **Hypothèse non vérifiée :** le serveur sait qui a créé le cercle, ou peut le déduire de l'ordre d'arrivée. À confirmer par Back-end. Je n'ai pas vérifié non plus si les devinettes d'un membre parti, sur les cartes des autres, comptent encore pour Le Mystère de la semaine. La proposition reprend sur ce point ce que fait Quitter.
- **Le risque principal n'est pas mesurable à petite échelle.** Savoir que le créateur peut retirer change-t-il ce qu'on répond ? Un test à 6 ou 8 personnes sur deux semaines ne le prouvera pas, et on ne compte jamais les opinions. On peut seulement le demander en entretien : « Savoir que le créateur peut te retirer, ça change ce que tu réponds ? »
- **À observer avec de vraies personnes.** Le membre retiré comprend-il la ligne, et la distingue-t-il d'une panne ? Le cercle remarque-t-il un visage disparu à 18h, et demande-t-il « qui l'a retiré ? » ? Comptes possibles, en totaux seulement : le nombre de retraits par mois, et la part de retraits annulés avant 18h, qui dira si la nuit de réflexion sert. Ce sont des mesures sur des gestes : Juridique confirme.
- **Ce qui reste possible :**
  - le membre retiré devine toujours qui l'a retiré ;
  - une purge est ralentie, pas interdite ;
  - un retrait demandé à 17h59 n'a qu'une minute de réflexion. Si la bêta montre des retraits de dernière minute, on pourra reporter au lendemain ceux qui sont demandés juste avant 18h ;
  - un membre qui voit les départs tomber à 18h peut soupçonner qu'il s'agit de retraits. C'est une fuite faible : un départ volontaire peut aussi avoir lieu à cette heure.
- **Hors de mon domaine :**
  - Juridique : la marque du retour et sa durée, l'information donnée avant d'entrer (on peut être retiré), le cas d'un mineur, la ligne de « Qui, durée, droits » ;
  - UX : le mot du geste, les écrans, la ligne du membre retiré ;
  - Back-end : l'ordre des opérations à 18h.
