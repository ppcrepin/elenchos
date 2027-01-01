<!-- Game design en « gamificateur », 1er janvier 2027 : accrocher davantage, l'argent, les mesures, recopié mot pour mot par l'orchestrateur (1er janvier 2027). -->

**1. Les idées pour accrocher**

Fil conducteur. À la sortie, les joueurs seront les proches du porteur, et chaque cercle passera par « un », puis « deux », avant d'arriver à « trois ». Le jeu accroche à 18h et se répand par les invitations. Les idées sont classées par effet attendu, d'abord sur le retour quotidien, puis sur le bouche-à-oreille. Les coûts sont estimés par Game design seul, sans Back-end ni Front-end. Prénoms et situations inventés.

Déjà prévu, donc hors liste : la raison écrite (fin janvier, D-142), la question de campagne du mercredi (mi-mars, D-142 point 6), le retrait d'un membre (D-174) et les cinq améliorations d'UX du 1er janvier.

**Idée 1. Le tête-à-tête : à deux, on se devine déjà**
- Ce que vit le joueur. Thomas et Marie sont deux, le troisième n'est pas encore là. Chaque jour, Marie voit « Et Thomas, hier ? » et choisit un côté (défavorable, neutre ou favorable), comme au défi d'entrée. À 18h, elle découvre la vraie réponse. Dès que Hugo arrive, le vrai jeu (qui a dit quoi) prend la place.
- Besoin : ne pas attendre sans rien faire, et garder la chaleur du défi.
- Coût : moyen (une carte copiée sur celle du défi, et une règle côté serveur).
- Ce qu'elle touche :
  - elle change le §3 (« cercle tombé à 2 : mis en sommeil ») et la règle 5 ;
  - elle change la phrase validée « dès que vous serez trois, ton cercle pourra te deviner » (D-011) ;
  - elle prolonge D-011 (« Thomas devine Marie à son tour quand ils sont deux ») ;
  - D-006 point 2 tient : le cercle se lance toujours à trois.
  - Condition ferme : le tête-à-tête se déclenche quand le cercle compte deux membres, jamais sur le nombre de membres actifs. Un cercle de trois dont un membre est en pause reste endormi, sinon le jeu trahirait la pause (règle 5, D-065 point 1). À deux, ni points ni titres (§4).
- Risque principal : la lassitude d'une paire qui s'en contente et n'invite plus personne. Parade : le tête-à-tête reste une salle d'attente, qui le dit (« À trois, vous jouerez à qui a dit quoi. »). Risque second : chacun voit la réponse de l'autre chaque soir. C'est déjà le cas à trois, et aucun texte ne doit la présenter comme un désaccord (§9).
- Effet attendu : fort sur le retour, pour tous les premiers cercles. Fort sur le bouche-à-oreille : la paire a une raison concrète de chercher un troisième.

**Idée 2. Ce que ton cercle a cru de toi**
- Ce que vit le joueur. À 18h, après ses propres devinettes, Inès lit une ligne sur elle : « Tu as surpris ton cercle. » ou « Ton cercle t'a reconnue. ». Au dîner, elle demande : « Qui m'a prise pour Paul ? »
- Besoin : être vu par les siens, et savoir quelle image on renvoie (le « Et toi-même ? » de la vidéo, D-177).
- Manque constaté : aujourd'hui, l'auteur d'une réponse n'apprend rien de la façon dont on l'a devinée, sauf par Le Mystère, une fois par semaine. Je le tire des mots de `jeu/public/textes/revelation.js`, pas d'un écran vu.
- Coût : petit. Les attributions existent déjà ; il s'agit d'une ligne de plus à la révélation, cercle par cercle.
- Ce qu'elle touche : aucune décision, à trois conditions.
  - Ni nombre ni nom.
  - La ligne ne s'affiche que si au moins un proche a posé un visage sur la carte. Sinon, rien. Jamais « personne ne t'a deviné », qui dirait qui n'a pas joué (règle 5, D-065 point 1).
  - Les deux verdicts ont le même poids (« Surprise n'est pas une erreur », D-012). Un jumeau désigné compte « reconnu » (D-024).
  - Juridique dira si « Qui, durée, droits » doit l'écrire.
- Risque principal : une triche douce, où l'on répond contre son avis pour surprendre. Parade : « reconnu » est aussi chaleureux que « surpris », et rien n'est compté. À tester. Elle entame aussi un peu le suspense du Mystère ; je le juge acceptable.
- Effet attendu : fort sur le retour, avec une deuxième attente à 17h55 (« m'ont-ils eu ? »). Moyen sur le bouche-à-oreille : ça se raconte à table.

**Idée 3. La bienvenue : tout le cercle devine le nouveau venu**
- Ce que vit le joueur. Léa rejoint Famille. Le lendemain, chaque membre trouve une carte de plus : « Léa, à son entrée : quelle position ? », sur un des trois textes d'entrée. Tous y ont répondu, puisqu'un seul trio sert à tous les cercles (D-065 point 2, D-075). À 18h, tout le cercle lit « Un couvert de plus : Léa a rejoint la table. ». Léa lit « Ton cercle t'a trouvée. » ou « Tu as surpris ton cercle. », sans nombre, comme à l'idée 2.
- Besoin : pour le nouveau venu, être accueilli ; pour le cercle, avoir du neuf.
- Coût : moyen.
- Ce qu'elle touche :
  - D-006 point 3 : l'exception ne vaut aujourd'hui qu'entre l'invitant et l'invité ;
  - la règle 15 : les textes d'entrée ne servent qu'au portrait ;
  - « Qui, durée, droits » : la page dit que seule la personne qui invite voit les trois premières réponses (`reglages.js` l. 318) ;
  - D-079 point 2 : changer qui voit ces réponses demande sans doute un nouvel accord de tous les joueurs (à confirmer par Juridique) ;
  - D-187 point 8, le jour d'une entrée, est en attente du porteur et doit être réglé avant.
- Risque principal : la pression sur le nouveau venu, examiné par tout le cercle dès son premier soir, surtout un adolescent qui entre dans un cercle de famille. Parade : une seule carte, sur un seul texte, révélée à 18h seulement.
- Effet attendu : moyen sur le retour, avec un pic à chaque arrivée. Fort sur le bouche-à-oreille : chaque invitation donne une partie à tout le cercle, et pas seulement à l'invitant. Le premier jour du nouveau venu, pauvre aujourd'hui (D-039), devient celui où il compte.

**Idée 4. La carte du titre, à montrer hors du cercle**
- Ce que vit le joueur. Dimanche à 18h, Paul est Le Mystère. Il touche « Montrer » et envoie à un ami une image : « Le Mystère · semaine du 11 janvier. Mon cercle ne me devine pas. Tu crois connaître tes proches ? », avec le lien de l'App Store. L'image ne porte ni nom de cercle, ni pseudo, ni chiffre, ni réponse.
- Besoin : la fierté, se raconter, et la curiosité de celui qui reçoit.
- Coût : petit à moyen (une image et la feuille de partage de l'iPhone).
- Ce qu'elle touche : **la ligne rouge « rien ne sort du cercle » (§9).** L'idée n'avance que si le porteur étend à ces titres l'exception que le §9 prévoit pour le Portrait de l'année, parce qu'ils ne parlent que de soi, comme D-006 point 3 l'a fait pour le défi. Sinon, elle tombe.
  - Seuls Le Devin, Le Mystère et Le Sans-Faute se partagent : ils viennent des devinettes.
  - Jamais un tempérament ni Le Pas de Côté, qui sont tirés des opinions (D-066 point 1).
  - Jamais Le Fidèle, qui mettrait l'assiduité en vitrine.
  - Par prudence, elle s'ouvre après le second tour, à cause du lancement discret (D-076 point 2).
- Risque principal : faible. Aucune fuite avant 18h n'est possible, puisque les titres tombent le dimanche à 18h.
- Effet attendu : faible sur le retour. Fort sur le bouche-à-oreille : c'est la seule idée qui touche des gens hors des cercles. On partage une image qui ne dévoile rien, comme la grille des jeux de mots du jour.

**Idée 5. Le coup de maître, un badge rare qui peut tomber n'importe quel soir**
- Ce que vit le joueur. Mardi, Hugo a trouvé qui et pourquoi sur la carte à raison cachée, alors que cette réponse a trompé tous les autres proches qui l'avaient. À la révélation, le cercle lit : « Coup de maître : Hugo a vu juste, et pourquoi. »
- Besoin : l'espoir d'une bonne surprise chaque soir, et la reconnaissance d'un moment plutôt que d'un total.
- Coût : petit.
- Ce qu'elle touche : la liste des badges rares (§4, validée par D-010), donc une règle du jeu qui revient au porteur (D-110 point 3). Elle change aussi R5 (règle 9), où la raison cachée trouvée « sert seulement à départager Le Devin ».
- Risque principal : la lassitude s'il tombe trop souvent, la frustration s'il est hors d'atteinte (Le Sans-Faute l'est déjà dès cinq membres, règle 14). Le seuil se règle au bilan de mi-bêta.
- Effet attendu : moyen sur le retour, faible sur le bouche-à-oreille.

**Idée 6. Le chapitre du mois**
- Ce que vit le joueur. Le 1er février, Moi ouvre une page « Janvier ». Marie y lit ses réponses du mois, le nombre de fois où elle a surpris son cercle, le texte qui a le plus trompé Famille et la tension qui s'est le plus précisée. Rien sur les autres, aucun total de titres par personne.
- Besoin : voir le chemin parcouru, entre la semaine et les trois mois du portrait.
- Coût : moyen.
- Ce qu'elle touche : aucune décision, si aucun total ne compare deux personnes (§9 ; titres passés sans total, D-010). Elle ajoute un palier au rythme du §5 (jour, semaine, puis mois). Elle prépare le Portrait de l'année (§9, `produit.md` §7).
- Risque principal : la lassitude, faible. Et un écran de plus à faire tenir d'un bloc (D-112).
- Effet attendu : moyen sur le retour, dans le creux des semaines 4 à 8, quand la nouveauté est passée et qu'aucun curseur n'est encore net (premiers curseurs attendus en février, D-188 point 7). Faible sur le bouche-à-oreille ; il deviendra fort avec le Portrait de l'année.

**Idée 7. Elenchos à table**
- Ce que vit le joueur. À Pâques, la famille est réunie. Marie ouvre une « table » : chacun répond sur son iPhone à cinq textes anciens, puis tous devinent et les cartes se retournent ensemble, en direct, hors compétition.
- Besoin : vivre le jeu en vrai, le « Alors, tu m'as deviné ? » de la vision.
- Coût : gros (un mode en direct, et des textes en plus).
- Ce qu'elle touche : « Rejouer d'anciens textes » (`produit.md` §7), reporté pour protéger le rendez-vous et la découverte lente du portrait. Elle resterait donc hors portrait, hors points et hors titres.
- Risque principal : la pression sociale. Le désaccord se dit à voix haute, et un adolescent est exposé devant toute la famille. Autre risque, concret : les textes. Le lot manque déjà de candidats après le jour 31 (D-181), et une table en consomme cinq.
- Effet attendu : faible sur le retour. Fort sur le bouche-à-oreille, mais rare : ceux qui sont à table sans jouer voient le jeu.

**Idée 8. Le compte à rebours sur l'écran d'accueil**
- Ce que vit le joueur. Inès pose sur l'écran d'accueil de son iPhone un petit cadre qui affiche « Révélation dans 1 h 05. ». À 17h55, elle y pense sans qu'aucun message ne parte.
- Besoin : attendre le rendez-vous.
- Coût : moyen. Il faut du code propre à l'iPhone dans l'application, et une relecture d'Apple (hypothèse).
- Ce qu'elle touche : aucune décision, si le cadre ne dit jamais « à toi de jouer » ni qui a joué, et ne montre aucun texte (D-010 point 3, D-029, « Pas de relance » de D-116). Le message unique de 18h (§2) ne change pas.
- Risque principal : un téléphone vu par d'autres ; rien de personnel n'y est donc affiché.
- Effet attendu : moyen sur le retour, chez ceux qui l'installent. Faible sur le bouche-à-oreille.

**Écartés, et pourquoi**
- Les séries de jours, les flammes et les rappels « tu n'as pas encore joué » : ce sont des mécaniques de culpabilité (§10, D-010 point 3). Le Fidèle est déjà la limite.
- Tout total par personne, même mensuel (« Devin du mois », nombre de titres par tête) : c'est un classement (§9).
- « Vos jumeaux de la semaine » ou « ton proche le plus proche » : c'est un taux d'accord entre deux personnes (§9).
- Un badge collectif « tout le cercle a joué sept jours » : son absence désigne un absent (règle 5, D-065 point 1).
- Parier sur le vote de l'Assemblée : le jeu deviendrait un quiz politique, alors que le sujet, ce sont les gens (§1).
- Réagir par un emoji à une réponse : ce serait juger une opinion (§9).
- Montrer qui regarde la révélation en direct : cela dirait qui n'est pas là.
- Pronostiquer « qui sera Le Mystère » : le cercle désignerait une personne, un classement déguisé.
- Voter pour le thème des textes : la réponse du jour vaut pour tous les cercles (§3), et l'équilibre des textes ne se négocie pas (D-028, D-044 point 3).
- Se comparer à d'autres cercles ou à « la France » (§9, §10).

**2. Rémunérateur et payant**

Seulement ce que la note de rémunération ne dit pas.

1. **Le vrai levier, c'est le nombre de cercles vivants.** Les frais sont presque fixes (note, section 1). Chaque idée de la partie 1 qui fait passer un cercle de deux à trois améliore plus le rapport entre dons et frais que n'importe quelle forme de paiement. Cela tient dans D-042.
2. **Une licence du format, et pas seulement des textes.** On céderait le jeu, ses règles et son moteur à un éditeur d'un pays qui a son propre parlement, ou à des animateurs (médiathèques, éducation populaire) pour des ateliers entre adultes volontaires. Jamais en classe, ni entre collègues d'une même équipe, pour la raison qui a fait reporter les cercles de collègues (§3).
   - Cela tient dans D-042 : aucune donnée de joueur ne passe, et le jeu français ne change pas.
   - C'est une activité professionnelle : D-076 point 3 (publication hors métier, sans revenu) tombe, et il faut une structure (note, section 4 ; D-042 point 1).
   - Pour la promesse : un licencié qui exploiterait ses données ferait douter du jeu français. La licence doit donc imposer les mêmes lignes rouges.
   - Ce qu'elle rapporterait est inconnu. Pas avant d'avoir montré que les cercles tiennent deux mois (§8, mesure 4).
3. **Un soutien mensuel avec une contrepartie privée**, par exemple une autre icône pour l'application. C'est ce qui pourrait faire accepter par Apple un abonnement de soutien, puisqu'un abonnement doit apporter quelque chose (note, annexe A, règle 3.1.2 a ; lecture à vérifier par Juridique). La règle 1 tient à la lettre, puisque rien ne change dans le jeu. Mais une icône se voit sur un téléphone posé sur la table, et la règle 2 (personne ne sait qui paie) s'use. Je ne la recommande pas.
4. **Une soirée « à table » payante** (idée 7). Elle changerait D-042 point 3 : la règle 1, puisque jouer reste gratuit, et la règle 2, puisque toute la table saurait qui a payé. **Elle abîmerait la promesse** : le moment le plus partagé deviendrait celui où l'argent se voit. Si ce mode se fait, il est gratuit.
5. **Le portrait imprimé** (affiche ou carnet). Il ne débloque rien, donc la règle 1 tient. Mais il faudrait envoyer un portrait de valeurs, une donnée sensible, à un imprimeur. Ce serait un usage hors de la liste fermée, donc D-042 point 2 serait à changer, avec un imprimeur européen (D-043 point 3). Et le portrait deviendrait un produit qu'on veut « beau », ce qui pousse à répondre pour lui. Je l'écarte.

Franchement, aucune piste payante à l'intérieur du jeu ne tient avec la promesse. Ce qui aide à deviner casse l'égalité des points (§2), et ce qui se voit devient une devinette de plus.

**3. Ce qu'il faut mesurer**

Sans pistage : des totaux de gestes, jamais par personne ni par cercle, jamais croisés avec une réponse, au-dessus des seuils, et sans ceux qui ont refusé les mesures (§8 ; D-066 points 3 et 4).

1. **Les cercles bloqués à deux.** La part des cercles qui restent plus de 7 jours à deux membres, et la part de leurs membres qui répondent encore le 7e jour. Si elle est haute, le tête-à-tête passe en premier. Elle complète le délai entre le 2e et le 3e membre proposé par UX.
2. **La tenue par semaine d'arrivée.** Parmi les joueurs arrivés la même semaine, la part qui répond au moins 5 jours sur 7 en semaines 1, 2, 4 et 8. C'est la mesure 3 du §8, rangée par semaine d'arrivée. Une chute en semaine 1 désigne le tête-à-tête et la bienvenue. Une chute entre les semaines 3 et 8 désigne le chapitre du mois et le coup de maître.
3. **Les entrées sans invitation.** La part des nouveaux comptes créés par « Créer mon cercle » plutôt que par un lien. C'est le seul signe, sans pistage, d'un bouche-à-oreille qui sort des cercles. Si elle reste basse après le second tour, la carte du titre passe devant.

**4. Ma recommandation**

1. **Le tête-à-tête.** Chaque cercle passe par deux, le porteur est seul à créer, et c'est là que le jeu perd des joueurs aujourd'hui (UX, amélioration 2).
   - À 90 secondes : une devinette au lieu d'un écran vide.
   - À une semaine : la paire revient chaque soir en attendant le troisième.
   - À trois mois : plus rien, le vrai jeu a pris le relais, sauf dans un cercle retombé à deux.
2. **Ce que ton cercle a cru de toi.** C'est le plus petit coût, un effet chaque soir, au cœur de la promesse.
   - À 90 secondes : rien, elle vit à 18h.
   - À une semaine : une seconde attente à 18h, et Le Mystère du dimanche se prépare sous les yeux.
   - À trois mois : avec le portrait, le joueur sait ce qu'il pense et ce que les siens croient qu'il pense.
3. **La bienvenue.** Chaque invitation devient une partie pour tout le cercle. Ses décisions (D-006, un nouvel accord, l'avis de Juridique) prennent du temps : il faut les ouvrir tôt.
   - À 90 secondes : une carte de plus le lendemain d'une arrivée.
   - À une semaine : le nouveau venu existe dès son premier soir.
   - À trois mois : un cercle qui grandit a plus de surprises, puisque la sélection des réponses inattendues joue dès cinq membres (règle 8).

La carte du titre se prépare pour après le second tour, avec sa question sur le §9. Le reste attend les mesures.

**QCM prêts**, à poser après le message, quand le porteur aura dit qu'il l'a lu (D-082) :
- « À deux » :
  - « Oui, à deux on se devine (Recommandé) » : la paire reste en jeu en attendant le troisième, et rien ne trahit une pause.
  - « Non, le cercle dort à deux » : la règle d'aujourd'hui ; inviter reste la seule issue.
  - « Seulement les 14 premiers jours » : la salle d'attente est bornée, mais un cercle retombé à deux se rendort.
- « La bienvenue » :
  - « Oui, tout le cercle devine le nouveau (Recommandé) » : chaque arrivée devient une partie commune ; il faut l'avis de Juridique et sans doute un nouvel accord.
  - « Non, seul l'invitant devine » : la règle d'aujourd'hui, sans nouvel accord.

**Décisions antérieures touchées**
- Idée 1 : change le §3 et la règle 5 (le cercle à deux en sommeil) et la phrase de D-011 ; prolonge D-011 ; D-006 point 2 tient.
- Idée 2 : aucune, à ses trois conditions ; « Qui, durée, droits » est à faire relire par Juridique.
- Idée 3 : D-006 point 3, règle 15, « Qui, durée, droits », D-079 point 2 ; D-187 point 8 est à régler avant.
- Idée 4 : **ligne rouge du §9 (« rien ne sort du cercle »)**, par extension de l'exception du Portrait de l'année ; cela revient au porteur (D-102 point 3). D-076 point 2 fixe le moment.
- Idée 5 : §4 et D-010 (la liste des badges rares) ; R5, dans la règle 9.
- Idées 6 et 8 : aucune.
- Idée 7 : `produit.md` §7 (rejouer d'anciens textes) ; D-181 (le stock de textes).
- Partie 2 : la piste 2 touche D-076 point 3 et D-042 point 1 ; la piste 3, la règle 2 de D-042 point 3 ; la piste 4, les règles 1 et 2 de D-042 point 3 ; la piste 5, D-042 point 2 et D-043 point 3.
- Aucune idée ne change la promesse (D-002). Le seul danger pour elle, ce sont des réponses insincères, à surveiller avec l'idée 2.

**Limites et doutes**
- Ce que j'ai lu :
  - en entier : `projet.md`, `produit.md`, `vision.md`, la note de rémunération, le rapport d'UX et la partie 1 de l'inventaire ;
  - dans `decisions.md` : D-001 à D-030, D-042 à D-046, D-065 à D-067, D-075 à D-079, D-094, D-102, D-110 à D-114, D-128, D-130, D-142 et D-174 à D-181 ;
  - le reste par les titres et par recherche. Une entrée non lue, en particulier D-115 à D-127 qui règlent des écrans, pourrait toucher une idée.
- Tous les coûts sont estimés par Game design seul.
- Aucun effet n'est mesuré. Tout repose sur l'expérience des jeux quotidiens. Les essais avec des joueurs simulés n'ont pas pu montrer le plaisir de deviner de vrais proches (D-039).
- Les trois mesures n'ont de sens qu'au-dessus des seuils, environ 30 joueurs. Avant cela, ce sont les proches du porteur qui renseignent.
- Pour le porteur, ce rapport est à réécrire selon D-082, sans codes de décision dans le corps du texte.
- À tester avec de vraies personnes : le porteur, auprès de six à huit proches, pendant deux semaines.
  - À deux : « Tu reviendrais demain pour deviner Thomas, sans personne d'autre ? »
  - Idée 2 : montrer « Tu as surpris ton cercle. », puis demander « Demain, tu réponds comment ? ». Cherche-t-on à surprendre ?
  - Idée 3 : à un nouveau venu, et surtout à un adolescent : « Tout le cercle te devine dès ton arrivée : plaisir ou gêne ? »
  - Idée 4 : montrer la carte du Mystère à quelqu'un qui ne joue pas : « Tu as envie de savoir ce que c'est ? Tu y lis quelque chose de politique ? »
  - « Tu penses au jeu avant 18h ? Qu'est-ce qui te le rappelle ? »
- Aucun fichier écrit. Rien n'a été ouvert sous `jeu/textes/` ni sous `docs/essai/`, ni aucun fichier `tension-t-*` ou `a-ne-pas-ouvrir`.

**Fichiers utiles**
- docs/decisions.md
- docs/produit.md
- docs/projet.md
- docs/etape-6/remuneration-note.md
- docs/etape-6/rapports/ameliorations-1er-janvier-ux.md
- docs/etape-6/rapports/inventaire-1er-janvier.md
- jeu/public/textes/revelation.js
- jeu/public/textes/reglages.js
