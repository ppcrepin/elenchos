<!-- Game design, le sixième cas du complément, recopié mot pour mot par l'orchestrateur (28 décembre 2026). -->

# Le sixième cas du complément : Game design

*Note de l'orchestrateur (28 décembre, vers 10h05) : Front-end retire la phrase selon laquelle une lecture arrivée après celle du refus lève le frein toute seule ; avec la correction, l'écran vide ne se lève qu'à un nouveau chargement (aller-retour d'onglet, retour au premier plan, réseau revenu). Voir `depart-en-journee-retour-d-onglet-front-end.md`.*

**Verdict : la définition tient avec ces retouches (mot pour mot, partie 4).** Le fond est juste. Il manque quatre précisions, une règle de compte à resserrer et trois contrôles à planter avant tout chiffre du complément. Je recommande le premier refus seulement.

Rien n'a été joué ni chiffré : tout ce qui suit vient des rapports lus.

## 1. La définition couvre-t-elle le chemin réel ?

**Le chemin trouvé ce matin : oui, exactement.** Exemple fictif, celui du rapport de Back-end :
- « Amis » réunit Hugo et Léa. Hugo est dans le sixième cas, Léa n'a pas répondu.
- H7, K = « Amis », 18h00:01 : l'ouverture est refusée, faute de cartes.
- C'est le premier refus de la journée, donc la réponse de Hugo s'enregistre.
- La relecture présente « Amis ».
- Version d'avant la correction : le renvoi est accepté. Version corrigée : écran vide, puis relance à 2 s ou à 5 s.

Trois raisons pour lesquelles cela tient :
- **Dans H7, l'ouverture de K est la première demande de la journée.** Si K est refusé, c'est donc toujours le premier refus. Chaque cercle y passe, puisque K est chacun de mes cercles tour à tour.
- **La définition s'accroche au refus, pas au chemin.** Elle vaut dans tous les horaires. C'est le bon choix.
- **La fenêtre va jusqu'à 18h00:30, donc au-delà de 18h00:21.** C'est le cas qui compte pour la règle des premières secondes : un refus tombé après le délai, puis une réponse qui s'enregistre. Il ne faut pas raccourcir cette fenêtre.

**Le retour sur Aujourd'hui après Le Cercle ou Moi : il n'y est pas comme horaire, il y est par équivalence.**
- Aucun horaire ne porte ce nom. H5 ne le joue pas : sa lecture est faite à 18h00:01, donc sous la clé du jour.
- H7 semble envoyer la même chose : une ouverture pour un cercle lu avant 18h, sous la clé de la veille, puis une lecture neuve. Le cercle du retour d'onglet est l'un des K de H7.
- Je le déduis des deux rapports, je ne l'ai pas lu dans le code. Front-end doit le confirmer d'une ligne. Sinon c'est une limite à écrire, pas un cas couvert.
- Deux écarts possibles restent à dire :
  - les heures : seuls 18h00:01 et 18h00:07 sont joués ;
  - l'ordre d'arrivée entre la relecture du refus et la lecture neuve. Front-end écrit que la seconde, si elle arrive après, lève le frein toute seule. Le modèle joue un seul ordre : Back-end dit lequel.

**Quatre trous dans la définition.**
- **Un refus que l'interface ne reçoit pas.** Dans H6, le premier envoi peut atteindre le serveur sans que sa réponse revienne. S'il y est refusé, il n'y a pas de relecture. « La première ouverture refusée » doit dire : la première dont l'interface reçoit le refus.
- **Le proche hors du cercle refusé.** La définition l'enregistre aussi. C'est plus large que le chemin réel et sans dommage. Il faut l'écrire, sinon deux lecteurs construiront deux modèles.
- **L'article 13.** Un monde du sixième cas doit être rangé « avec réponse en vol ». Sinon on ne sait pas quelle puce de la règle de décision le juge.
- **La référence.** Pour elle, le sixième cas est une réponse fermée avant 18h, tenue pour enregistrée. Elle ne bouge pas. À écrire aussi.

**Un chemin voisin que le sixième cas ne couvre pas, et que le complément ne nomme pas.**
- C'est un refus juste avant 18h00:21, relu juste après.
- Back-end le dit « dans aucun horaire, non mesuré ».
- Ce n'est pas une réponse enregistrée : c'est le délai qui s'achève entre les deux demandes.
- Il ne se produit que sous C. Il est donc au cœur de la règle jugée.
- Il doit au moins figurer dans les Limites avant le premier chiffre. Le Vérificateur dit s'il faut le jouer.

## 2. « Le complément ne peut qu'ajouter des cas »

**La proposition de Back-end est juste. Elle se resserre en une règle plus simple, qui se contrôle.**

Le raisonnement :
- **Un groupe existant ne peut que grossir.** Un couple des cinq cas donne à Marie le même écran qu'avant. Son groupe garde tous ses couples et peut en recevoir du sixième cas. Une certitude vaut pour tous les couples du groupe : elle peut donc tomber, jamais naître.
- **La référence ne change pas.** La nouveauté d'une certitude se juge donc comme avant.
- **Conséquence : aucune paire nouvelle ne peut sortir sur un monde des cinq cas.** Tout ce que le complément ajoute porte sur un monde qui a au moins un proche dans le sixième cas.

**Ce que cela donne pour le compte.**
- **Le chiffre du complément est la réunion.** Ce sont les paires du premier chiffre, plus les paires sûres et nouvelles des mondes du sixième cas. C'est la proposition de Back-end, dite autrement.
- **Une paire ajoutée sur un monde des cinq cas est un défaut du modèle.** Elle se dit avant tout chiffre, comme le genre « autre » de l'article 7.
- **Les paires que le sixième cas défait restent comptées, et leur nombre est donné à part.** Sans cela le complément servirait à effacer un cas, ce que sa phrase interdit.
- **Les deux comptes de l'article 9 ne posent pas ce problème.** Ils se calculent monde par monde et tirage par tirage, pas par groupe. Le complément y ajoute ceux des mondes du sixième cas, rien d'autre.

**Deux faits à dire avant le chiffre.**
- **Pour la décision, « restent comptées » ne change rien.** Le complément n'est joué que si le premier chiffre n'arrête pas C. Les chiffres bloquants valent alors zéro : il n'y a rien à défaire de ce côté. La règle ne protège que les « il a répondu », comptés sans bloquer. Elle reste utile pour le rapport.
- **Les « il a répondu » du complément sortiront sans doute non nuls.** Marie voit « Amis » refusé puis présenté : elle sait qu'une réponse vient d'arriver. C'est attendu et cela ne bloque pas (article 6). Ce qui bloque reste « il n'a pas répondu », par élimination comprise.

## 3. Le premier refus, ou tous

**Recommandé : le premier refus seulement.**
- **C'est le chemin trouvé.** Dans H7 et dans le retour d'onglet, le refus de K est le premier de la journée.
- **Un complément bloquant écrit d'avance doit pouvoir être joué tel qu'écrit.** La variante n'est pas chiffrée. Si elle s'avère trop chère après le premier chiffre, il faudra réduire les cas, ce que l'article 14 interdit.
- **C'est la logique déjà admise pour les heures** : « les heures sont des choix », et un zéro ne prouve rien pour les autres.

**Ce que ce choix laisse de côté, à inscrire comme limite avant le chiffre.**
- Une réponse enregistrée après un deuxième refus : la relance à 2 s refusée à son tour, puis débloquée.
- La variante que Front-end dit plus rare : K refusé, puis un autre cercle refusé, puis K présenté de nouveau.
- Plusieurs proches enregistrés à des refus différents.

Je ne peux pas montrer que ces chemins ne créent aucune certitude : c'est un choix, pas une preuve. Si le Vérificateur veut plus sévère, la voie intermédiaire est « un refus de rang 1 ou 2, tous les proches ensemble », et non « tous les sous-ensembles ». Elle se chiffre avant de s'écrire.

## 4. Les retouches, mot pour mot

**La deuxième puce devient :**
« Elle s'enregistre juste après le premier refus d'ouverture que l'interface de Marie reçoit strictement avant 18h00:30. Cela vaut dans tous les horaires, pour les deux versions, quel que soit le cercle refusé, que ce proche en soit membre ou non. C'est avant la relecture de ce refus, à la même seconde. Un refus dont la réponse n'atteint pas l'interface n'a pas de relecture : il ne compte pas. »

**La troisième puce devient :**
« Si l'interface ne reçoit aucun refus avant 18h00:30, la réponse s'enregistre à 18h00:30. La journée est alors celle du monde où ces proches ont une réponse tardive. Elle est écartée, journée par journée et non monde par monde. Back-end vérifie d'abord que les deux journées sont identiques. »

**Quatre puces ajoutées :**
- « Pour la référence, le sixième cas est une réponse fermée avant 18h, tenue pour enregistrée. La référence ne change pas. »
- « Pour l'article 13, un monde qui a un proche dans le sixième cas est un monde avec réponse en vol. L'univers sans réponse en vol ni tardive ne change pas. »
- « Le retour sur Aujourd'hui après Le Cercle ou Moi, sur une lecture d'avant 18h, est joué par H7 et H7 bis : même ouverture, même clé de la veille. Front-end le confirme d'une ligne ; sinon c'est une limite. »
- « Seul le premier refus est joué. Une réponse enregistrée après un refus suivant n'est pas jouée. Un zéro ne dit rien de ce chemin. »

**La règle de compte, à la place des deux tirets de Back-end :**
« Le chiffre du complément est la réunion : les paires du premier chiffre, plus les paires sûres et nouvelles dont le monde a au moins un proche dans le sixième cas. Une paire du premier chiffre que le sixième cas défait reste comptée ; leur nombre est donné à part. Une paire ajoutée sur un monde des cinq cas est un défaut du modèle, dit avant tout chiffre. Les deux comptes de l'article 9 s'ajoutent de la même façon, sur les seuls mondes du sixième cas. »

**Trois contrôles plantés, avant tout chiffre du complément :**
- « Les mondes des cinq cas rendent, dans le rejeu à six cas, exactement les journées du premier rejeu. La somme le vérifie. »
- « L'exemple de Hugo et Léa, joué dans le moteur, donne le même écran que par les vraies routes, pour les deux versions. »
- « Le nombre d'écrans vides joués par la version corrigée est donné, et il n'est pas nul. S'il est nul, le sixième cas est mal construit et aucun chiffre ne se lit. »

## Décisions antérieures touchées

- **Aucune décision du porteur n'est modifiée.** D-187 point 9 reste tel quel.
- **Le troisième ajout du 28 décembre à l'avenant** reçoit ces précisions. Elles durcissent ou disent ; aucune n'allège.
- **Les articles 4, 5, 6 et 13** ne bougent pas. L'article 13 reçoit un rangement (« avec réponse en vol »), pas une règle.
- **La ligne « relance courte, Durcit »** du second ajout ne jouera vraiment qu'avec le complément : le troisième contrôle le vérifie.

Fichiers lus :
- .claude/agents/game-design.md
- docs/etape-6/rapports/depart-en-journee-critere-controles.md
- docs/etape-6/rapports/depart-en-journee-critere-texte-unique.md
- docs/etape-6/rapports/depart-en-journee-critere-texte-unique-avenant.md
- docs/etape-6/rapports/defaut-ecran-vide-h7-renvoi-compte.md
- docs/etape-6/rapports/defaut-ecran-vide-h7-front-end.md
- docs/etape-6/rapports/depart-en-journee-critere-pret-verificateur.md
- docs/decisions.md (D-187, première phrase du point 9 seulement)

## Limites

- **Je n'ai pas relu les sources en entier.** Ni `docs/decisions.md` (seulement le début de D-187 point 9), ni `docs/projet.md`, ni `docs/vision.md`, faute de temps. Mon agent l'exige : Cohérence doit relire ce rapport contre les décisions.
- **Je n'ai lu aucun code.** « H7 joue la même demande que le retour d'onglet » et « un refus peut se perdre dans H6 » sont des déductions des rapports. Front-end et Back-end les confirment ou les corrigent.
- **« Aucune paire nouvelle sur un monde des cinq cas » est un raisonnement, pas un résultat.** Il suppose que les journées des cinq cas ne changent pas et que la référence ne bouge pas. Le premier contrôle planté le vérifie.
- **Le sixième cas peut rejoindre un groupe existant.** Je le crois possible, comme Back-end, sans en avoir un exemple.
- **Le premier refus seul est un choix.** Les chemins à deux refus ne sont pas joués, et je ne sais pas s'ils créent des certitudes.
- **Le passage de 18h00:21 entre un refus et sa relecture reste hors du modèle.** C'est le reste le plus sérieux, parce qu'il est propre à C.
- **Le coût de la variante « tous les refus » n'est pas chiffré**, celui de la voie intermédiaire non plus.
- **Aucun chiffre du complément ne sera une fréquence réelle.** À observer avec de vraies personnes : combien touchent « Continuer » ou reviennent d'un autre onglet dans les trente secondes après 18h, et combien voient alors un écran vide.
- Je n'ai rien écrit ni modifié. Je n'ai rien ouvert sous `jeu/textes/`, `docs/essai/` ni parmi les rapports `tension-t-*`.
