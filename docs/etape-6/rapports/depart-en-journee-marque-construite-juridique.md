<!-- Juridique, le joueur sans cercle, recopié mot pour mot par l'orchestrateur (28 décembre 2026). -->

# La marque construite : le joueur sans cercle, Juridique

**Confirmé : c'est bien le cas « sans proche » que j'ai accepté, et il vaut mieux écrire la marque sans condition. Le reste de la construction tient C1 à C5.** Une ligne reste à écrire, par l'orchestrateur, dans D-187.

## Le joueur sans cercle

- **C'est le même cas.** Mon avis acceptait « aucun proche placé (aucune ligne de place) ». Un joueur sans cercle en fait partie. Sa marque dit seulement qu'il a fait une demande à partir de 18h00:21 ce jour de jeu. C'est une trace de sa propre présence, sans heure, gardée environ 34 heures au plus. Elle ne dit rien d'un proche ni d'une opinion. C'est une donnée ordinaire, pour « faire tourner le jeu » (D-042 point 2).
- **Ce qui est nouveau : c'est peut-être sa seule trace du jour.** Sans cercle, il n'a sans doute ni « déjà vu » de la révélation ni étape de la révélation. La marque est alors la seule chose qui dit qu'il a ouvert le jeu. Cela ne change pas la qualification : un bit sur lui-même, sans heure, de courte durée.
- **Pourquoi ne pas ajouter de condition.** La règle actuelle est simple : la marque existe si et seulement si le joueur a fait une demande à partir de 18h00:21, ce que le test 3 vérifie. Une condition « seulement s'il a un cercle » ou « un proche » ferait dépendre la marque de la présence d'autres personnes dans ses cercles : départs, retraits (D-174), cercle effacé. C'est l'inverse de ce que C3 cherche. Le coût de la règle simple est un bit de plus chez un joueur rare, pendant environ 34 heures. C'est proportionné (RGPD, art. 5.1.c et 25).
- **La réponse « étape incorrecte » ne gêne pas.** Ce refus tient à l'état du joueur lui-même, pas à un proche. Que la courte transaction des places soit déjà validée avant ce refus ne met pas C3 en cause. Le cas protégé par la nuance de C3 est différent : le refus d'une ouverture faute de cartes, qui annule tout.
- **Dans son fichier**, il lira une date sous `journee_fixee` et une liste vide sous `places_du_jour`. La phrase reste vraie : il n'a aucune place, et elles sont fixées. UX l'avait déjà relevé, et le cas est rare.

## Le reste de la construction, condition par condition

- **C1 (contenu fermé) : tenu.** La table ne garde que le joueur et le jour, sans heure ni valeur par défaut.
- **C2 (pas de trace ailleurs) : tenu**, d'après la partie 4 du rapport précédent de Back-end (aucune ligne de journal nouvelle). Ce rapport ne le redit pas.
- **C3 (indépendance des proches) : tenu.**
  - Les 70 cas donnent la même présence de la marque, y compris une vraie pause de Hugo qui fait refuser l'ouverture.
  - Le refus est joué par les vraies routes : ni marque ni places juste après, les deux après la lecture suivante.
  - « Jamais une marque sans ses places » est vérifié, avec l'exception voulue du joueur sans proche.
  - Les deux refus de la base, puis la demande suivante qui recommence, sont une panne technique, pas l'effet d'un proche.
- **C4 (usage 1 seul) : tenu.** Les règles d'accès ne laissent lire que sa propre marque. Ce que voit Hugo ne dépend pas de la marque de Marie (test 4). Aucune mesure n'y a accès.
- **C5 (forme et effacement) : tenu.**
  - La table est à part, avec effacement en cascade.
  - Le ménage l'efface dans la même passe que les places, juste avant elles.
  - « Tout effacer » ne laisse rien (test 1).
  - Le fichier ne contient que le jour, et rien de Marie n'apparaît dans celui de Hugo (test 5).
- **Les textes.** La carte du code et la ligne de `donnees.md` sont mot pour mot les miennes. La phrase de l'en-tête est la phrase finale, et un test la compare mot pour mot.
- **« Heure de Paris » toujours absent.** Je l'ai déjà dit : à corriger plus tard, dans les deux phrases à la fois (places et marque). Non bloquant.

## Ce qui reste à faire

- **Une ligne à inscrire, par l'orchestrateur.** Le reste « dernier refus du jour » n'est pas encore écrit. Il a sa place dans D-187 point 9, parmi les restes ouverts, plutôt que dans la carte des données, qui décrit ce qui est gardé et non ce qui manque. Proposition : « Si la dernière demande du jour d'un joueur est une ouverture refusée, il n'a ce jour-là ni places ni marque ; cette absence ne dit rien d'un proche que son écran ne lui montrait déjà. »
- **Pas d'autre condition** de ma part avant la fusion.

## Décisions antérieures touchées

Aucune n'est modifiée. D-187 points 5 et 6 sont complétés comme prévu, et D-187 point 9 reçoit la ligne du reste ouvert ci-dessus. D-174 est tenu : la marque ne dépend pas d'un retrait ni d'un départ.

## Limites

- Je ne suis pas avocat, et ceci n'est pas un avis juridique définitif. Mon état du droit date de juin 2026, articles cités de mémoire.
- J'ai lu `docs/etape-6/rapports/depart-en-journee-marque-construite.md` en entier, pas le code de la branche.
- **Je ne sais pas tout ce que couvre « étape incorrecte »** pour Aujourd'hui. Back-end doit le confirmer. Si la réponse vient aussi d'un accord pas à jour (la nouvelle carte d'accord pas encore acceptée) ou d'un joueur provisoire, mon avis est le même : donnée ordinaire, sans opinion, de la même durée. Pour un joueur provisoire, je suppose que son effacement par le ménage, à 7 jours au plus, emporte sa marque par la même cascade.
- Le test 2 simule le ménage juste à 18h. En vrai, la marque part au passage suivant, vers 4h, comme le disent la carte et la phrase.
- **À voir avec de vraies personnes**, si l'occasion se présente : un joueur sans cercle qui télécharge son fichier comprend-il une date sous `journee_fixee` à côté d'une liste vide ?
- Je n'ai rien modifié, et je n'ai rien ouvert sous `jeu/textes/`, sous `docs/essai/`, ni parmi les rapports `tension-t-*`. Aucune donnée réelle de joueur.
