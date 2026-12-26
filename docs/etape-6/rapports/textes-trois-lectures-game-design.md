<!-- Avis de Game design, recopié mot pour mot par l'orchestrateur (26 décembre 2026). -->

# Textes : trois lectures de D-155 pour le serveur, l'avis de Game design

## En bref
- **Lecture 1 (le rejet de procédure n'est pas jugé)** : je la confirme, mais pour une autre raison que celle de Back-end.
- **Lecture 2 (les entrées sont jugées dans l'ordre des rangs)** : je la confirme. La phrase qui dit quels textes compter est à préciser.
- **Lecture 3 (un texte dont le jour est ouvert n'est jamais jugé)** : je la corrige. L'exemption doit valoir pour un texte déjà servi, pas pour un texte sauté.
- **Un texte sauté ne doit compter dans aucune fenêtre des formes jugées à l'entrée.** Pour les règles jugées sur le lot entier, je ne recommande pas de changer : cela pourrait bloquer le lot pour de bon. Dans tous les cas, un texte sauté n'est jamais choisi pour l'effet qu'il a sur un compte.
- **Mon analyse des jours 32 à 34 tient.** Une de mes hypothèses tombe, une autre la remplace. Ma recommandation sort renforcée.
- **Le message au porteur reste exact si la lecture 3 est corrigée.** Sinon, une de ses phrases devient fausse dans un cas rare.

## 1. Lecture 1 : confirmée
**Phrase à retenir :** « Un texte qui n'entre dans aucun compte d'une forme ne porte pas cette forme au sens de la règle : il n'est pas jugé pour elle. C'est le cas du rejet de procédure. »
- **La vraie raison** est la première phrase de D-155 point 1 : une forme ne bloque jamais un texte qui ne la porte pas. Le blocage par la troisième clause n'en est qu'une conséquence.
- **Pour le joueur, le cas est presque vide.** Depuis D-131 point 1, un rejet de procédure n'est plus servi, et C9 le refuse à tout rang pas encore ouvert. Un rejet de procédure déjà servi relève de la lecture 3.
- **Garde-fou** : ne pas être jugé par C21 n'exempte pas de C9.

## 2. Lecture 2 : confirmée, avec une phrase plus précise
**Phrase à retenir :** « Quand plusieurs textes entrent ensemble, ils sont jugés un par un, dans l'ordre des rangs, comme s'ils étaient entrés chacun à leur tour. Pour juger l'un d'eux, chaque fenêtre compte les textes déjà entrés, quel que soit leur rang, et ceux qui entrent avec lui à un rang plus petit. Elle ne compte jamais ceux d'un rang plus grand. »
- **« Quel que soit leur rang » compte.** Prenons un texte de réserve placé avant des textes déjà entrés. Il doit voir ces textes, qui sont plus loin dans le lot : ils font partie des fenêtres que le joueur vivra. La phrase de Back-end (« sur les textes entrés et sur ceux de rang plus petit ») peut se lire « entrés et de rang plus petit ».
- **Pourquoi l'ordre des rangs.** C'est l'ordre dans lequel le joueur vit les textes. Aucun texte n'entre en comptant sur un texte placé plus loin, qui pourrait être retiré ou déplacé ensuite. C'est la logique de D-159 point 2 : on compte les seuls jours écrits.
- **Exemple (fictif, côtés abstraits).** Une fenêtre manque d'un côté pour une forme. Deux textes portent cette forme :
  - celui du côté qui manque est au rang 40, l'autre au rang 41 ;
  - le premier passe ;
  - le second est jugé avec lui, et il passe si la fenêtre est revenue dans ses bornes ;
  - si on inverse les rangs, le texte du côté en excès, désormais premier, est bloqué.

  C'est juste : le joueur voit d'abord le texte qui rééquilibre.
- **Un point voisin, à confirmer par Back-end.** Le registre juge comme une entrée tout texte dont le rang a changé. Or certains déplacements sont validés sans jugement d'entrée : par D-097 point 3, par D-159 point 3 ou par Game design. Un tel déplacement doit mettre à jour la ligne du registre sans rejuger le texte. Sinon, dans une fenêtre en écart, le registre bloquerait un échange où aucun compte ne bouge, alors que D-159 point 3 le laisse passer.

## 3. Lecture 3 : corrigée
**Phrase à retenir :** « Un texte déjà servi n'est jamais jugé, pour qu'une correction de la règle 20 puisse toujours partir. Un texte sauté n'a jamais été servi : cette exemption ne le couvre pas. »
- **Pour un texte servi, le fond est juste.** L'indice est déjà donné. Refuser la correction ne protégerait personne, et laisserait un fait faux à l'écran.
- **Mais « dont le jour est ouvert » couvre aussi un texte sauté** (Back-end, section 6). Ce texte entrerait sans jamais être jugé, et il compterait quand même.
- **Exemple (fictif, côtés abstraits).** Le jour 32 est resté vide.
  - Contenu place au rang 32 un texte qui ne sera jamais servi, et au rang 33 un texte du côté en excès.
  - Le texte sauté est du côté qui manque, et il compte. La fenêtre revient dans ses bornes, et le texte du jour 33 entre.
  - Le joueur, lui, n'a jamais lu le texte du rang 32. Dans la fenêtre qu'il vit, le côté en excès a gagné un texte, et l'autre côté rien.

  La règle est satisfaite par un texte que personne n'a lu.
- **Ce n'est pas théorique.** Le levier de D-159 point 1 (prendre le texte « qui rapproche une forme de ses bornes ») choisirait précisément ce texte.

## 4. Un texte sauté doit-il compter ?
**Le principe** : la règle protège ce que le joueur vit. Un texte sauté, le joueur ne l'a jamais vu.

**Pour les formes jugées à l'entrée, si le porteur dit oui : non.**
- Phrase à retenir : « Un texte sauté ne compte dans aucune fenêtre des formes. Sa fenêtre compte un texte de moins. »
- Il n'y a pas d'impasse. Une fenêtre passée, même en écart, ne bloque que les textes qui y entrent, et plus aucun n'y entre.
- C'est aussi plus simple : n'importe quel texte valide peut remplir le rang sauté, sans chercher un texte « neutre ». Un tel texte n'existe d'ailleurs presque pas, puisque tout texte a un objet de vote.

**Pour les règles jugées sur le lot entier : je ne recommande pas de changer.** Ce sont les adoptés et les rejetés (D-028), les tensions, les commissions, et les formes si le porteur dit non.
- Dans ces règles, chaque fenêtre est revérifiée à chaque import, y compris une fenêtre passée.
- Si le texte sauté n'y comptait pas, une fenêtre sortie de ses bornes en vieillissant le resterait pour toujours. Le lot serait alors refusé à chaque import. C'est le cas « plus rien n'entre » de mon rapport précédent.
- L'écart de lettre existe déjà, et je le signale à Cohérence. D-028 parle « des textes servis », D-159 point 6 de « tous les textes du lot », et le serveur compte le texte sauté. S'il fallait trancher, ce serait au porteur : D-028 est sa décision.

**Dans tous les cas :** « Un texte placé à un rang déjà ouvert n'est jamais choisi pour l'effet qu'il a sur un compte. Le levier de D-159 point 1 ne s'y applique pas, et Game design relit ce choix avant l'import. »
- Si le porteur dit non, cette garde a une conséquence. Le rang sauté ne peut pas servir de contrepoids. Les soirs restent vides jusqu'au remède de la règle actuelle (réécrire la forme), ou la question revient au porteur. C'est un argument de plus pour le oui, pour l'équipe seulement.

**Les trois horizons, pour la règle du texte sauté :**
- *90 secondes* : rien de visible.
- *Une semaine* : après un soir vide, le jeu reprend dès qu'un texte valide existe pour le jour suivant.
- *Trois mois* : les comptes des formes restent ceux que le joueur a vécus, et aucun indice ne grossit sans qu'on le voie.

## 5. Ce que la section 6 de Back-end change à mon analyse des jours 32 à 34
- **Ma conclusion tient : un soir vide ne protège personne.** Back-end montre qu'il ne fait même pas gagner de temps. Le rang 32 doit quand même porter un texte, jugé sur les mêmes fenêtres.
- **Une hypothèse tombe.** Je craignais qu'une fenêtre reste figée en écart et ferme tout après le jour 31. Avec le comptage actuel, ce n'est pas le cas : le texte sauté y compte.
- **Une autre la remplace.** Avec la règle actuelle, la seule sortie passe par un texte que personne ne lira et qui équilibre un compteur. L'indice n'est pas corrigé : il est caché.
- **« Au moins trois soirs, dont un week-end » tient.** « Au moins » est le bon mot : la série dure jusqu'à ce qu'un texte convienne au rang 32.
- **Ma recommandation ne change pas : la voie 3, étendue à l'objet du vote.** Avec le jugement à l'entrée, et un texte sauté qui ne compte pas, un soir vide reste un seul soir vide.
- **L'essai de Back-end me convient** : un lot qui finit au jour 31, puis un texte sauté au rang 32 et un texte au rang 33, avec une horloge placée après l'ouverture du jour 32. J'ajoute une vérification : le verdict du rang 33 doit être le même quel que soit le texte sauté. On fait deux passes, avec deux textes sautés de côtés opposés. Si les verdicts diffèrent, c'est que le texte sauté compte encore.

## 6. Le message au porteur
- **Lectures 1 et 2** : elles ne changent rien au message.
- **Lecture 3 telle que Back-end l'écrit** : la phrase « Aucun texte nouveau ne pourrait creuser ce dépassement ; seul le temps qui passe le peut » deviendrait fausse dans un cas rare. Après un soir vide, le texte du lendemain pourrait creuser le dépassement vécu, grâce à un texte sauté (exemple de la section 3).
  - Avec la correction des sections 3 et 4, la phrase reste vraie. Il n'y a pas de rectificatif à envoyer, à cette condition.
- **Une nuance qui ne justifie pas de rectificatif.** Une correction du vote d'un texte servi (D-131 point 2) peut aussi déplacer un compte, rarement. Ce n'est pas un texte nouveau : la première moitié de la phrase reste vraie. « Seul le temps qui passe » est une simplification que j'accepte. Si le porteur pose la question, on le lui dit en une ligne.
- **« Sans doute plusieurs de suite »** : la section 6 rend ces soirs vides plus probables, pas moins. La phrase reste juste.

## Décisions antérieures touchées
- **D-155 point 1 : précisé** par les trois lectures. La première et la deuxième sont confirmées. La troisième est corrigée : elle vaut pour un texte « déjà servi », pas pour un texte « dont le jour est ouvert ».
- **D-159 point 1 (le levier) : précisé.** Il ne s'applique jamais à un rang déjà ouvert.
- **D-159 point 2 : appliqué tel quel.** La phrase de la lecture 2 le suit.
- **D-159 point 3, D-097 point 3 et D-155 point 1 (les déplacements) : non modifiés.** J'ajoute une exigence sur le registre (section 2).
- **D-159 point 4 (l'essai)** : une vérification ajoutée.
- **D-131 point 1** : il fonde la lecture 1, et C9 tient.
- **La règle « Une forme n'annonce jamais le vote » de `produit.md`** : la règle du texte sauté la précise, si le porteur dit oui. Elle suit sa lettre (« sur le lot servi »). C'est un arbitrage de l'équipe, à ratifier.
- **D-028 : non modifié.** L'écart de lettre qui existe déjà est signalé à Cohérence. S'il fallait le changer, ce serait au porteur.
- **Le portrait** n'est pas touché : D-126 point 5 e ne joue pas.

## Limites
- **Lecture partielle, faute de temps.** Je n'ai lu en entier ni le journal, ni `docs/projet.md`, ni `docs/vision.md`. J'ai lu D-028, D-131 points 1 et 2, D-155, D-159, la règle de `docs/produit.md` (ligne 150) et trois documents :
  - `docs/etape-6/rapports/textes-formes-a-l-entree-backend.md`
  - `docs/etape-6/rapports/textes-jours-31-32-game-design.md`
  - `docs/etape-6/questions/textes-formes-a-l-entree.md`
- **Je n'ai pas ouvert le code.** Que C20, C23 et C25 soient les adoptés et les rejetés, les tensions et les commissions, c'est mon hypothèse, tirée de la liste de D-159 point 3.
- **Je ne sais pas si C9 est construit.**
- **L'impasse décrite en section 4** (un texte sauté retiré des règles jugées sur le lot entier) est un raisonnement, pas un essai.
- **Distinguer un texte servi d'un texte sauté revient à Back-end.** Mon hypothèse : par le registre, où un texte servi a sa ligne et un texte sauté n'en a jamais eu.
- **Les rejets de procédure servis avant D-131.** D'après mon principe, ils devraient compter selon le vote affiché. J'ignore s'il en reste dans les fenêtres après le jour 31. Contenu peut le dire, sans le nommer.
- **Si le porteur dit non,** il n'y a pas de registre. Une correction de texte servi peut alors encore être bloquée par la règle actuelle (commentaire de test cité par Back-end). Ce cas existait déjà et se traite à part.
- **À tester avec de vraies personnes :** que fait un joueur un soir sans texte ? Une forme remarquée fait-elle pencher sa réponse ? (Ce sont les deux questions de mon rapport précédent.)
- **Cet avis n'a été relu ni par Cohérence ni par le Vérificateur.**
