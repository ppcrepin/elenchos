<!-- Avis de Game design, recopié mot pour mot par l'orchestrateur (26 décembre 2026). -->

# Textes : les jours 31 et 32, l'avis de Game design

## En bref
- **Le vieillissement de la phrase reste dans le prix accepté par D-155. Le texte du jour 31 peut entrer.** Il ne porte pas la phrase : le bloquer ne protégerait aucun joueur.
- **Les deux lectures.**
  - La seconde est juste : un texte de réserve qui devient texte du jour est une entrée.
  - La première ne l'est pas. Un texte qui entre est jugé sur toutes les fenêtres qui contiennent son jour, y compris celles qui finissent après le dernier jour écrit. On les compte sur les seuls jours écrits. C'est la lettre de D-155.
- **L'échange de deux textes** peut se passer de Game design, si l'outil montre qu'aucun compte ne bouge, pour aucune règle.
- **Pour le jour 32, je recommande la voie 3, étendue à l'objet du vote.** Cela donne une seule règle pour les trois formes : une forme ne bloque jamais un texte qui ne la porte pas.
- **Laisser le jour 32 vide ne protège aucun joueur.** L'indice est dans les textes déjà servis. Et d'après les chiffres de Contenu, le serveur fermerait aussi les jours 33 et 34. Cela ferait au moins trois soirs sans texte, dont un week-end.
- **Ce choix change, pour les trois formes, la lettre d'une règle validée par le porteur.** Selon le critère retenu pour D-155, ce n'est pas une règle du jeu. Mais il va plus loin que D-155 : je recommande de poser le QCM au porteur (section 4).

## 1. Le vieillissement (D-155 point 4)

**Ma recommandation.** On garde la règle telle quelle, et le texte du jour 31 entre.

**Pourquoi :**
- **La baisse vient de la fenêtre, pas d'un texte nouveau.** Les fenêtres tombent parce que des adoptés anciens en sortent. Pour un joueur présent depuis le début, rien ne change : il a vu tous ces textes, et son intuition reste à environ 69 % tant qu'aucun texte à phrase n'entre.
- **Le cas réel est le joueur qui arrive plus tard.** S'il arrive vers le jour 16, son premier mois est la fenêtre la plus basse : un adopté sur cinq.
- **Mais la phrase devient rare.** Elle revient 4 à 5 fois en 28 jours, soit environ une fois par semaine, contre 3,4 fois aujourd'hui. La régularité est plus lente à remarquer, et la monotonie disparaît.
- **L'écart vaut au plus un texte par mois.** À un sur cinq, il manque un adopté pour revenir dans les bornes. Deviner le vote ne rapporte ni point, ni titre, ni badge, et ne touche pas le portrait (règles 10 à 14 et 16 à 18).
- **Le frein tient.** Aucune suppression rejetée à phrase n'entre dans ces fenêtres. Une suppression adoptée y entre toujours.

**Exemple (fictif).** Léa rejoint le cercle de son frère début janvier. En quatre semaines, elle voit la phrase cinq fois, et un seul de ces textes est adopté. Vers la troisième fois, elle pense « ça, c'est souvent rejeté ». Elle tombe juste une fois de plus que ne le voudrait la règle. À 17h55, ce qu'elle attend, c'est de savoir si elle a reconnu la réponse de son frère. La phrase ne le lui dit pas.

**Le prix.** Pendant environ quatre semaines (fenêtres 16-43 à 18-45), la phrase compte un adopté pour trois ou quatre rejetés. D-155 point 1 avait déjà accepté ce prix (« l'écart grandir, par le seul vieillissement »).

**« Atteint » ou « sous » : je confirme « atteint ».** Un point de contrôle doit plutôt regarder trop souvent que trop peu. Ici, les deux lectures déclenchent de toute façon.

**Pour la suite :**
- Ce retour vaut pour les fenêtres 31 à 57, telles que Contenu les a mesurées.
- Contenu refait la mesure chaque fois qu'elle s'allonge, au-delà du jour 57.
- Il revient vers Game design seulement si le point le plus bas descend sous celui accepté ici : moins d'un adopté sur cinq, avec au moins quatre textes à phrase (par exemple zéro sur quatre).
- Un levier gratuit : entre deux textes qui tiennent toutes les règles pour la même case, Contenu prend celui qui rapproche une forme de ses bornes. Ce critère ne passe jamais avant la règle de priorité des tensions (D-097 point 1), parce que le portrait compte plus que l'indice.

**Décisions touchées.** Ceci précise D-155 point 4. Ce n'est pas une règle du jeu.

## 2. Les deux lectures

**a. « Toutes ses fenêtres » : je ne confirme pas la lecture de Contenu.**
- D-155 point 1 dit « chaque fenêtre de 28 jours qui contient son jour », et c'est ce que j'avais écrit. Une fenêtre qui finit après le dernier jour écrit contient aussi ce jour.
- On la compte sur les seuls jours écrits. Contenu fait déjà ce calcul pour le serveur et pour le vieillissement.
- **Pourquoi c'est important.** Ces fenêtres sont celles que le joueur vivra pendant les 27 jours suivants. Avec la lecture de Contenu, une suppression rejetée pourrait entrer au dernier jour, jugée sur une fenêtre encore dans les bornes, alors que la fenêtre du lendemain est déjà en écart. C'est exactement ce que le frein interdit.
- **Ce que ça change.**
  - Rien pour un texte sans la phrase : il n'est jamais bloqué.
  - Rien pour une suppression adoptée : elle aide toujours une fenêtre qui manque d'adoptés.
  - Seule une suppression rejetée est jugée plus sévèrement. C'est le frein, pas un ajout.
- **Le vieillissement que D-155 accepte est autre chose.** C'est celui que causent les textes anciens en sortant de la fenêtre. Il n'autorise pas un texte nouveau à abîmer une fenêtre qu'il contient.
- **Le prix.** Contenu modifie `construire.py` et `planifier.py`. Il refait ensuite l'essai sur une copie : une suppression rejetée au dernier jour, avec la fenêtre du lendemain en écart.
- **Décisions touchées.** Aucune : c'est la lettre de D-155 point 1.

**b. Un texte de réserve qui devient texte du jour est une entrée : je confirme.**
- Pour le joueur, ce qui compte, c'est ce qui est servi un jour donné. En réserve, ce texte n'était dans aucune fenêtre.
- Il est jugé sur toutes les fenêtres qui contiennent son nouveau jour, selon la lecture a.
- Si le texte qu'il remplace porte la phrase, c'est un retrait, qui repasse par Game design (D-155 point 1).
- **Décisions touchées.** Ceci précise D-155 point 1.

## 3. L'échange de deux textes

**Ma recommandation.** J'accepte la suggestion, avec une condition stricte.
- Un échange passe sans Game design si l'outil montre qu'aucun compte ne bouge, dans aucune fenêtre, pour aucune règle qu'il vérifie : les trois formes, les adoptés et les rejetés (D-028), les tensions et leurs sens sur 56 jours (D-097 point 3), les commissions.
- Les autres bloquants restent : même député deux jours de suite, même tension deux jours de suite.
- Contenu me le signale après coup, en une ligne.

**Pourquoi :**
- Dans un déplacement, je regarde ce qu'il fait aux indices et au portrait. Si aucun compte ne bouge, le joueur ne peut rien en tirer, et un aller-retour ne protège personne.
- Je demande « aucun compte ne bouge » et pas seulement « même issue ». Deux textes de même issue peuvent différer par la phrase, le titre, l'objet ou la tension. Les échanger déplacerait alors un indice d'une fenêtre à l'autre.

**Le prix.** L'outil compare tous les comptes avant et après l'échange. Si c'est trop lourd, la dispense se limite à deux textes identiques sur tout ce que les outils comptent.

**Décisions touchées.** Ceci précise D-155 point 1 (« tout autre déplacement […] repasse par Game design ») et la même phrase dans D-097 point 3. Ce n'est pas une règle du jeu. Cohérence dira si l'ordre « tiré au hasard » de D-028 en souffre. Je pense que non : l'échange ne crée aucune régularité d'issue, et D-097 point 3 a déjà déplacé des textes.

## 4. Le jour 32

### Ce que coûte un jour vide
- **Ce soir-là**, il n'y a ni texte ni message à 18h (D-077 point 3). Aucune série ne casse, car le jeu n'en a pas. Le Fidèle et la pause comptent des textes, pas des jours (D-115 points 20 et 21). Le portrait reçoit une réponse de moins.
- **Ce qui casse, c'est le rendez-vous.** À 17h55, il n'y a rien à attendre. À un mois de jeu, l'habitude est encore fragile : c'est le moment où un trou fait décrocher.
- **Un jour vide ne protège personne.** L'indice vient des textes déjà servis. Un soir sans texte ne l'efface pas : il enlève seulement une partie.
- **Ce ne serait probablement pas un seul soir.** D'après Contenu, les fenêtres 6-33 et 7-34 sont aussi sous le tiers. Avec la règle actuelle du serveur, les jours 33 et 34 seraient fermés de la même façon.
  - Le 22 janvier 2027 est un vendredi. Les jours 32 à 34 couvrent donc un week-end entier.
  - Le cas pourrait être pire, selon la façon dont le serveur compte une fenêtre qui finit sur un jour vide. Les jours écrits de la fenêtre 5-32 ne changent plus : elle resterait en écart pour toujours, et plus rien n'entrerait après le jour 31.
  - À essayer sur une copie avant tout choix : le jour 32 vide, puis un texte quelconque au jour 33, puis au jour 35.
- D-155 point 3 écartait déjà une voie à cause de « deux soirs vides probables ».

**Exemple (fictif).** Hugo joue avec ses parents depuis Noël. Le vendredi à 18h, rien n'arrive. Le samedi non plus, ni le dimanche. Le lundi, le message revient. Personne ne sait pourquoi le jeu s'est tu. Sa mère a déjà rangé l'application dans un dossier.

### Les voies
1. **Attendre un vote nouveau.** Le texte doit être prêt vers le 8 ou le 9 janvier (règle des 14 jours), et l'Assemblée reprend le 5. Il faudrait un texte rare, voté en trois ou quatre jours, dont le sort final soit établi (D-073 point 7), puis vérifié. C'est presque impossible. Je l'écarte comme solution, mais c'est la source normale pour la suite.
2. **Réécrire deux titres.** C'est le remède prévu par la règle, mais il agit sur le compteur plus que sur le joueur.
   - Le joueur reconnaît un retrait en lisant, quel que soit le premier mot. Il verrait toujours deux retraits rejetés de plus.
   - Il faudrait reprendre et revérifier deux textes.
   - Un titre moins direct risque des réponses à l'envers : le joueur doit savoir que « favorable » veut dire « pour retirer ».
   - Enfin, la contrainte de l'objet du vote resterait.
   - Je l'écarte.
3. **Juger à l'entrée les formes du serveur. C'est ma recommandation, étendue à l'objet du vote.** Si on l'applique au titre seul, le jour 32 reste suspendu à un type de texte que personne n'a encore trouvé. Les jours 33 et 34 le restent aussi, d'après les mêmes chiffres.

### La règle recommandée
**En une phrase :** « Une forme ne bloque jamais un texte qui ne la porte pas ; un texte qui porte une forme est jugé une fois, à son entrée, selon D-155 point 1. »
- Elle vaut pour les trois formes de `produit.md` : le premier mot du titre, la phrase fixe et l'objet du vote.
- Elle vaut dans les outils de Contenu et dans le contrôle du serveur.

**Pourquoi :**
- **Le raisonnement de D-155 s'applique tel quel.** Les fenêtres se dégradent parce que des textes anciens en sortent. Le texte nouveau n'y est pour rien.
- **Une règle au lieu de deux.** Aujourd'hui, la phrase est jugée à l'entrée et les deux autres formes sur le lot entier. Cette différence est difficile à retenir, et c'est elle qui a fait écrire à tort que le jour 32 était ouvert (D-155, contexte et point 5).
- **Le frein reste, forme par forme.** Dans une fenêtre où une forme manque d'un côté, aucun texte qui porte cette forme et aggrave l'écart n'entre.
- **Elle ouvre les jours 32 à 34** à tout texte qui n'aggrave aucune forme.

**Le prix, franchement :**
- Pour les trois formes, les bornes de `produit.md` ne sont plus garanties sur chaque fenêtre. Elles peuvent rester dépassées quelques semaines, par vieillissement. Aujourd'hui, l'écart est du même ordre que pour la phrase : environ 70 % pour une borne de 67 %.
- Le serveur doit changer (Back-end). Il doit savoir quels textes sont déjà entrés. Contenu tient un registre pour la phrase ; Back-end dit comment faire. Il faut aussi un test et une mise en ligne (D-102 point 2). Le portrait ne change pas : la restriction de D-126 point 5 e ne s'applique pas.
- Avant la mise en ligne, Contenu mesure le vieillissement du titre et de l'objet sur les fenêtres 31 à 57, comme pour la phrase. Le seuil de retour vers Game design est celui de la section 1.
- Le calendrier est serré. Tout doit être prêt vers le 8 ou le 9 janvier : la décision, le serveur, la recherche avec toutes les formes et les vérifications.

**Les trois horizons :**
- *90 secondes* : le 22 ou le 23 janvier, il y a un texte comme les autres soirs.
- *Une semaine* : pas de trou, et le week-end garde son rendez-vous.
- *Trois mois* : aucun texte nouveau ne renforce un indice. Les indices baissent à mesure que les votes nouveaux arrivent et que le lot ancien sort des fenêtres. Le risque : quelques points d'écart pendant quelques semaines, sur trois formes au lieu d'une.

**Mon second choix.** La voie 3 pour le seul titre, comme Contenu la décrit. Elle est plus étroite, mais le jour 32 reste incertain.

### Règle du jeu ?
- Selon le critère retenu pour D-155 (D-115 point 22 ; D-110 point 3), non : ce choix ne change ni ce qu'on joue, ni ce qu'on devine, ni ce qui se révèle, ni qui reçoit un titre.
- Mais il change la lettre d'une règle que le porteur a validée (D-041), pour toutes ses formes. Or Cohérence n'a jugé D-155 délégable que « de justesse », alors qu'il ne portait que sur une phrase.
- Je recommande donc de poser le QCM plutôt que de dire le choix après coup. L'orchestrateur décide. Si le porteur n'a pas encore reçu l'annonce de D-155 point 6, elle doit passer avant.

**Le QCM, s'il est posé** (mots courants, D-082, sans chiffre ni indice sur les votes).
« Pour qu'on ne puisse pas deviner le vote sans lire, une règle surveille ce qui se reconnaît d'un coup d'œil : le premier mot du titre, une phrase qui revient, le type de texte. On l'a déjà assouplie pour la phrase : elle ne bloque plus que les textes qui la portent. Faut-il faire de même pour les deux autres ? »
1. **Oui, pour les deux (Recommandé).** Les soirs de fin janvier ont un texte, et aucun texte nouveau ne peut rendre un indice plus fort.
2. **Seulement pour le premier mot du titre.** Le changement est plus étroit, mais des soirs de fin janvier restent incertains.
3. **Non, la règle reste telle quelle.** Rien ne change, mais plusieurs soirs de suite risquent de rester sans texte.

## Décisions antérieures touchées
- **D-155 point 4 : précisé.** « Atteint » est confirmé. La mesure continue au-delà du jour 57. Contenu ne revient vers Game design que sous un adopté sur cinq.
- **D-155 point 1 :**
  - « toutes ses fenêtres » garde sa lettre, contre la lecture de Contenu ;
  - il est précisé pour un texte de réserve ;
  - il est précisé pour l'échange où aucun compte ne bouge.
- **D-097 point 3 : précisé**, sur la même phrase à propos des déplacements.
- **D-155 point 2 : modifié.** « Les autres formes gardent la règle telle quelle » ne vaut plus.
- **La règle « Une forme n'annonce jamais le vote » de `docs/produit.md` (validée avec D-041) est modifiée dans sa lettre, pour les trois formes.**
  - « Sur le lot servi » ne vaut plus pour aucune.
  - « Sinon, la forme est réécrite » ne s'applique pas quand l'écart vient du vieillissement.
- **D-073 point 9 : précisé.** Le serveur et les outils suivent la même règle. Back-end et Contenu disent si le serveur compte aussi la phrase (question laissée ouverte par D-155 point 2).
- **D-155, contexte et point 5** : « le serveur les accepte déjà » est faux pour le jour 32. Cohérence corrige le journal.
- **Tiennent :**
  - D-028, qui reste vérifiée sur le lot entier. C'est une décision du porteur : si son vieillissement bloquait un jour, la question irait au porteur.
  - D-002, D-074, D-097 point 1, D-073 points 5 à 8, C14 et E9.
  - Le calcul du portrait.

## Limites
- **Je n'ai ouvert ni le lot ni le serveur.** Les comptes viennent du rapport de Contenu.
  - « Les jours 33 et 34 seraient fermés aussi » est ma lecture de sa phrase « les fenêtres 6-33 et 7-34 aussi ». Elle reste à confirmer sur une copie.
  - Le cas d'un lot bloqué pour de bon après le jour 31 est une hypothèse, qui dépend de la façon dont le serveur traite une fenêtre qui finit sur un jour vide.
- **Je ne connais pas le vieillissement du titre et de l'objet au-delà du jour 34.** Il pourrait être plus fort que celui de la phrase. Ma recommandation suppose qu'il est du même ordre ; Contenu le mesure avant la mise en ligne.
- **Je ne sais pas ce que voit le joueur un jour sans texte.** Je sais seulement qu'aucun message ne part. L'effet d'un trou sur l'habitude, à un mois de jeu, est un jugement d'expérience : il n'est pas mesuré ici.
- **Je ne connais ni la faisabilité ni le délai côté serveur.** Back-end ne s'est pas prononcé sur la mémoire des entrées.
- **L'effet des indices sur le joueur n'est toujours pas mesuré.** Après trois semaines, poser deux questions à 6 à 8 joueurs : « Avant 18h, aviez-vous une idée du vote ? D'où venait-elle ? », et « Un soir sans texte, qu'avez-vous fait ? ».
- **Mes lectures sont partielles, faute de temps.** Je n'ai lu en entier ni le journal, ni `docs/projet.md`, ni `docs/vision.md`. J'ai lu D-028, D-073, D-077 point 3, D-097, D-102, D-110 point 3, D-115 points 20 et 21, D-155, la règle de `docs/produit.md` (ligne 150) et les deux rapports :
  - `docs/etape-6/rapports/textes-jours-31-32-apres-d155.md`
  - `docs/etape-6/rapports/textes-phrase-fixe-game-design.md`
- **Ce rapport contient des indices sur l'issue de certains jours.** Comme celui de Contenu, il décrit des contraintes de forme qui laissent deviner l'issue de certains jours. Le message au porteur doit les retirer (D-155 point 6).
