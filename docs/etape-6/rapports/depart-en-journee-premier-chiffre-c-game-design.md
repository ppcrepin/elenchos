<!-- Game design, le premier chiffre de C, recopié mot pour mot par l'orchestrateur (28 décembre 2026). -->

# Le premier chiffre de C, lu par Game design

**En une ligne.** L'article 13 arrête C. Avec une réponse en vol ou tardive, le chiffre 1 et les deux comptes de l'article 9 sont au-dessus de zéro. Mon diagnostic de la cause 1 est faux, et le critère ne bouge pas. Je recommande que la question aille au porteur, une fois que Back-end aura répondu aux questions de la partie 4, et pas avant l'accord d'Apple.

## 1. Ce que dit l'article 13, puce par puce

- **« Le critère est figé. Aucune quatrième version. »** Rien dans cette lecture ne change le critère. Je ne propose ni seuil, ni reclassement, ni nouvelle lecture d'un article.
- **« Sans réponse en vol ni tardive : zéro exigé au test d'égalité et au chiffre 1 »**, avec sa précision : « les certitudes calculées sur tous les mondes (article 4), et seules comptées les paires dont le monde n'a ni réponse en vol ni réponse tardive ».
  - Le rapport dit : « Sur tous les mondes, les paires des mondes sans vol ni tardive valent 0 pour chaque chiffre. » La colonne restreinte vaut aussi 0 partout.
  - La somme rend exactement 356 802 journées, et le rapport écrit : « C rend exactement la référence ».
  - **Cette puce est tenue.** Son « Sinon C ne fusionne pas » ne joue pas.
- **« Avec réponse en vol ou tardive : zéro au chiffre 1 et zéro aux deux comptes de l'article 9. Alors C reste, par délégation, avec la ligne au porteur. Un seul cas dans l'un des trois : on le ferme sans règle nouvelle et on rejoue, ou la question va au porteur. »**
  - Les chiffres : chiffre 1, 1 815 paires (13 278 groupes) ; premier compte, 49 783 paires ; second compte, 3 673 paires.
  - **Aucun des trois ne vaut zéro.** « C reste, par délégation » ne s'écrit pas. Il reste les deux suites prévues, et seulement elles.
  - Le complément du sixième cas n'est pas joué, H5 ter et H7 ter compris : « Si le premier chiffre arrête déjà C, il n'est pas joué. »
- **« La rareté ne se plaide pas sur des mondes inventés. »** Je ne plaide pas que ces cas ne touchent que 44 familles sur 150. Je ne plaide pas non plus qu'il faut une réponse en vol pour qu'ils existent. Les répartitions demandées en partie 4 servent à comprendre la cause, jamais à plaider la rareté.
- **« Si le chiffre 1 dépasse cent cas, mon diagnostic de la cause 1 est faux. Je le dirai, et le critère ne bougera pas. »** Le chiffre 1 vaut 1 815 paires et 13 278 groupes : il dépasse cent dans les deux unités. Je le dis en partie 2, et le critère ne bouge pas.

**Trois faits du rapport que d'autres articles appellent :**
- **Le genre 4 (« autre ») vaut 6 paires et 8 groupes.**
  - L'article 7 dit : « Ce genre doit valoir zéro. Sinon c'est un défaut du modèle, à dire avant tout chiffre. » Back-end avait écrit que ce genre valait zéro « par construction ». Le rapport donne le 6 sans commentaire.
  - Le verdict n'en dépend pas : sans ces paires, le chiffre 1 reste à 1 809 au moins.
  - Le classement par groupe est conforme à l'article 7 : 6 111 + 4 713 + 2 446 + 8 = 13 278 groupes, chacun dans un seul genre. Seules les paires sont comptées plusieurs fois.
- **La dernière puce de l'article 12 ne s'écrit pas.** Elle dit : « C donne le même chiffre au critère qu'en vue finale seule : C ne fuit pas par le moment. » Or le critère donne 1 815 paires, et la vue finale seule 1 427.
- **C refuse encore** : 7 387 287 refus par version, et 3 538 écrans vides avec la version d'avant la correction. Les trois suites de « Hors du critère » tiennent donc.

## 2. En quoi mon diagnostic de la cause 1 était faux

J'avais avancé trois choses (`depart-en-journee-certitudes-game-design-2.md`, partie 1) :
- « Une ouverture refusée ne fixe rien. Après le délai, C fait donc le calcul unique, celui de la référence. La vue finale est la même, et elle porte les mêmes certitudes. »
- Les 912 cas étaient un effet de mon critère : il comptait comme nouveau tout écran inconnu de la référence, « même ce que la vue finale dit déjà ».
- Le moment où une carte arrive « ne dit pas qui n'a pas répondu » : il donne tout au plus un penchant sur l'auteur.

Voici ce que le rapport montre, dans les mondes avec une réponse en vol ou tardive.
- **La vue finale n'est pas la même.**
  - La vue finale seule, sans rien du moment, donne déjà 1 427 paires (chiffre 3).
  - 11 028 des 13 278 groupes du chiffre 1 tombent dans une vue finale que la référence ne donne jamais dans cette famille.
  - Dans le même monde et le même tirage, C saute des manches que le calcul unique garde (49 783 paires).
  - Toujours dans le même monde et le même tirage, C laisse des proches partagés proposés nulle part alors qu'une de leurs manches a des cartes (3 673 paires).
  - Mon « donc » ne tenait pas. Le rapport ne dit pas par quel chemin la vue finale diffère, seulement qu'elle diffère.
- **Ce n'est pas un effet du critère.**
  - J'ai obtenu la comparaison que je demandais, avec la vue finale de la référence : elle donne 1 815 paires.
  - Le chiffre 4 compare monde par monde, sans la clause « vue finale absente ». Il trouve 11 012 paires où C rend sûr « il n'a pas répondu » alors que la référence laissait le doute.
- **Le moment dit bien qui n'a pas répondu.** 621 paires (3 126 groupes) sont « par le moment ». Ce que Marie voit en cours de route lui rend sûr « il n'a pas répondu », au-delà de ce que lui dit sa propre vue finale sous C. Ce n'est pas un simple penchant sur l'auteur.
- **Une phrase que je retire.** « Ce n'est pas né avec C » : le rapport ne mesure ni D-187 sans délai ni le code d'avant sur ces mondes. La phrase n'est ni prouvée ni réfutée. Je la retire jusqu'à ce que la perte soit remesurée.
- **Un indice, sans lien prouvé.**
  - L'écart du nombre de journées ne vient que des mondes avec une réponse en vol ou tardive, et des 44 familles qui ont un cercle de quatre proches.
  - Dans la situation la plus extrême, C rencontre 144 issues du tirage, la référence 3. Dans ces mondes, C tire donc autrement que la référence.
  - Le rapport ne relie pas ce fait aux chiffres du critère.

## 3. La suite que je recommande

1. **La question va au porteur (Recommandé).** Les cas se comptent par milliers dans les trois comptes, et ce que je lis de leur cause renvoie à la règle même de C.
2. **On le ferme sans règle nouvelle et on rejoue.** L'article 13 le permet à la lettre. Il faudrait que Back-end montre par écrit, avant de construire, une fermeture qui ne touche à rien de la liste ci-dessous, puis que Cohérence et le Vérificateur la confirment. Viendraient ensuite le même critère, puis le complément.

**Pourquoi la première :**
- **Les trois comptes ne sortent que dans les mondes où une réponse s'enregistre pendant le délai ou après.** Ce que C fait d'une telle réponse, c'est sa règle (D-187 point 9) : une manche ouverte pendant le délai garde ce qu'elle montre. Les autres proches qui attendent sont placés parmi les manches pas encore ouvertes, ou nulle part.
- **Mon hypothèse, que le rapport ne prouve pas :** fermer ces cas demande l'une de quatre choses déjà écartées ou réservées au porteur :
  - une manche ouverte qui change, ce que D-187 point 2 interdit ;
  - une réponse traitée selon l'heure de son enregistrement ;
  - le choix de la manche à vider, qui serait une règle nouvelle ;
  - un écran d'attente, la construction A, déjà écartée.

  Si l'hypothèse est vraie, la seconde suite n'existe pas.
- **D-065 point 1 est une décision du porteur** (D-069). J'avais moi-même écrit que des « il n'a pas répondu » nouveaux qu'on ne sait pas fermer vont au porteur.
- **Le Vérificateur a étendu sa lecture de D-187 point 8 à l'adoption de C** (« issue jugée probable : le porteur »). Je l'ai acceptée.
- **C en est à sa quatrième couche.** À la lettre, la borne « la marque est la dernière construction ajoutée à C avant le premier chiffre » ne vaut que jusqu'au premier chiffre. Sa raison pèse plus après. Une cinquième couche, puis un nouveau rejeu sous un critère figé : c'est le cycle que la borne voulait arrêter.
- **Pour le joueur, c'est un jugement de ma part.** Ces cas se jouent dans les 21 premières secondes du rendez-vous. Ce qu'ils touchent, ce n'est pas une carte de plus ou de moins : c'est la règle selon laquelle personne ne sait que je n'ai pas répondu (D-011). C'est au porteur de peser ce prix contre la perte de 13,9 % de D-187 sans délai.

**Ce que la question devra contenir, déjà inscrit :**
- la perte remesurée, due avant toute question au porteur ;
- D-187 sans délai, avec son statut d'option écartée, sa raison et ses chiffres ;
- à côté, le coût de C ;
- l'écran d'attente présenté comme écarté ;
- « revenir en arrière » qui dit de quel code il s'agit ;
- les trois suites si C refuse encore.

Rien ne part avant l'accord d'Apple.

## 4. Ce qu'il faut demander à Back-end, avant tout rejeu

Sans rien construire et sans rejouer C. Sur les fichiers gardés, calculé sur la somme entière, jamais lu morceau par morceau.

1. **Les 6 paires de genre 4.** Lesquelles, et d'où vient l'écart avec « zéro par construction » ? Si le défaut va au-delà de ces 6, il le dit, et la question va au Vérificateur.
2. **Le tirage commun.** L'article 1 dit : « C et la référence lisent ainsi la même table. » Comment une issue de C (26,0 par situation) est-elle rapprochée de celle de la référence (4,1) « dans le même monde et le même tirage » ? Une ligne. Les deux comptes de l'article 9 et le chiffre 4 en dépendent. Le chiffre 1 n'en dépend pas.
3. **« C rend exactement la référence ».** Cette phrase vaut-elle pour la vue finale (le test d'égalité), ou seulement pour le nombre de journées ? Une ligne.
4. **La répartition des trois comptes bloquants.**
   - Par forme de famille : les 22 formes, et à part les 44 familles qui ont un cercle de quatre proches.
   - Par horaire et par fin.
   - Par version de l'interface.
   - Par sorte de monde (en vol, tardive, les deux) et par nombre de proches en vol.
   - Avec ou sans refus vu par Marie dans la journée : c'était la prémisse de mon diagnostic.
5. **Des exemples, écrits comme Marie les voit**, envoyés à Game design et à Cohérence. Deux par genre, et deux pour chacune des deux sortes : « hors de la référence » et « par le moment ». Pour chacun : ce qu'elle voit, ce qui devient sûr, et ce que la référence montrait dans le même monde et le même tirage.
6. **La question de fond, par écrit.** Ces cas se ferment-ils sans aucune des quatre choses de la partie 3 ? Oui ou non, avec la raison.

Avant la question au porteur : la perte remesurée. Pour information seulement, les mêmes chiffres du critère pour D-187 sans délai et pour le code d'avant, sur les mêmes mondes. Le coût est donné avant de lancer, car l'estimation d'avant date d'un C trois fois moins lourd. Ces chiffres ne jugent pas C : ils éclairent les options du porteur.

## Décisions antérieures touchées

- **Mon jugement** (`depart-en-journee-certitudes-game-design-2.md`, partie 1) : le diagnostic de la cause 1 est déclaré faux, et « ce n'est pas né avec C » est retiré. Le critère ne bouge pas.
- **Texte unique et avenant** : aucun article touché. Le complément ne se joue pas, et la dernière puce de l'article 12 ne s'écrit pas.
- **D-187 point 9** : « C reste, par délégation » ne s'écrit pas, et C ne fusionne pas en l'état. C'est l'application de la règle écrite avant le chiffre, pas une modification.
- **D-187 point 8** : si la première suite est retenue, l'adoption de C rejoint le QCM prévu.
- **Article 7** : le genre 4 contredit « zéro par construction ».
- **D-065 point 1, D-069, D-011** : tenus. C'est ce qu'ils protègent qui est en jeu.

## Limites

- **Ce que j'ai lu** : le rapport de Back-end, le texte unique et son avenant, mon jugement sur la cause 1, et D-187 en entier.
- **Ce que je n'ai pas lu**, pour tenir les dix minutes : `decisions.md` en entier, `projet.md`, `vision.md`. Je connais les autres décisions par ce qu'en cite D-187. Je n'ai lu ni le code ni les fichiers de la somme.
- **Ma recommandation repose sur une hypothèse non prouvée** : que ces cas naissent de la règle même de C. La question 6 la tranche. Si Back-end montre une fermeture sans règle nouvelle, la recommandation se rejuge.
- **Le genre 4** : un défaut du modèle peut aller au-delà des 6 paires. Le verdict tient tant que le chiffre 1 reste au-dessus de cent.
- **Le rapprochement des tirages** : les deux comptes de l'article 9 et le chiffre 4 en dépendent (question 2). Le chiffre 1 n'en dépend pas, et il suffit à arrêter C.
- **Les mondes sont inventés** : aucun chiffre n'est une fréquence. À observer avec de vraies personnes, pour éclairer la question et non pour plaider la rareté :
  - combien de joueurs sont sur Deviner dans les 21 premières secondes ;
  - combien ont un cercle de quatre proches et un proche partagé ;
  - combien de réponses fermées avant 18h s'enregistrent après.
- **Ce que je n'ai pas fait** : je n'ai écrit aucun fichier, lancé aucune commande, ni rien ouvert sous `jeu/textes/`, `docs/essai/` ou les rapports `tension-t-*`.

Fichiers lus :
- docs/etape-6/rapports/depart-en-journee-premier-chiffre-c-somme.md
- docs/etape-6/rapports/depart-en-journee-critere-texte-unique.md
- docs/etape-6/rapports/depart-en-journee-critere-texte-unique-avenant.md
- docs/etape-6/rapports/depart-en-journee-certitudes-game-design-2.md
- docs/decisions.md (D-187 seulement)
