<!-- Juridique, la phrase de la marque, recopié mot pour mot par l'orchestrateur (28 décembre 2026). -->

# La phrase de la marque : la confirmation de Juridique

**Confirmé.** Les cinq retouches d'UX sont exactes. La phrase peut entrer dans le code telle quelle :

> '« journee_fixee » : les jours où le jeu a fixé tes places du jour. Comme pour elles, chaque jour commence à 18h la veille. Le jeu ne garde que ces dates, sans heure ni rien d’autre. Elles servent au même but que tes places du jour et sont effacées avec elles.',

## Les cinq retouches

1. **« a fixé » au lieu de « a fini de fixer » : exact, et meilleur.** Le jour d'une entrée, des places peuvent encore s'écrire après la marque (D-187 point 9). « A fini de » aurait été faux ce jour-là. « A fixé » reste vrai pour un joueur sans aucun proche, même si sa liste de places est vide.
2. **« Comme pour elles, chaque jour commence à 18h la veille » : exact.** Back-end confirme que la marque utilise le même `jour date` que les places, avec la même fenêtre d'ajout. La phrase dit aussi la seule chose qui rendait la date trompeuse. C'est une exigence de clarté (RGPD, art. 12.1).
3. **« ne garde que ces dates, sans heure ni rien d'autre » : exact.** La table garde le joueur et le jour, rien d'autre. Le lien au joueur est celui de tout le fichier (« ce qu'Elenchos garde de toi ») : ne pas le redire est loyal. Ma première phrase avait la même forme.
4. **« tes places du jour » au lieu de « ces lignes » : exact, et nécessaire.** Le mot « lignes » avait trois sens possibles. Le renvoi nomme maintenant la chose, et la phrase se comprend même lue seule.
5. **« Elles servent au même but que tes places du jour et sont effacées avec elles » : exact, sans durée.**
   - **« Au même but ».** C'est la même simplification que la phrase des places, déjà acceptée. La marque ne sert qu'à garder les places cohérentes quand un cercle change. Son but est donc celui des places, dans l'usage « faire tourner le jeu » (D-042 point 2). Le droit d'accès demande les finalités par famille (art. 15.1.a), pas le détail des deux cas étroits. Une formule plus précise demanderait une notion interne au jeu, ce qu'UX a écarté à raison.
   - **« Sont effacées avec elles ».** C'est vrai dans tous les cas que je connais :
     - même passe de ménage et même transaction, la marque avant les places, jamais seule (Back-end, partie 4) ;
     - « Tout effacer » efface les deux, en cascade ;
     - le rejeu après une restauration couvre les deux.
   - Quand un proche efface son compte, les places qui le concernent partent seules et la marque reste. Elle part ensuite avec les places restantes, au même ménage. « Avec elles » reste juste.
   - **Pas de durée dans la phrase.** La durée est donnée par renvoi à la phrase qui précède, qui la dit en entier, nettoyage de 4h compris. C'est suffisant (art. 15.1.d) : les deux phrases se suivent dans le même en-tête, et le renvoi nomme les places. « Moins de 24 heures » ne s'écrit jamais (D-187 point 6).

## Deux remarques, non bloquantes

- **« Elles … avec elles ».** Les deux « elles » ne désignent pas la même chose. La phrase se lit quand même, car le premier suit « ces dates » et le second suit « tes places du jour ». Si UX veut l'alléger : « Ces dates servent au même but… ». C'est son choix, pas une condition.
- **« 18h » sans « heure de Paris ».** L'en-tête dit que les heures du fichier sont en temps universel (UTC) : un lecteur pourrait lire « 18h UTC ». Le défaut existe déjà dans la phrase des places (« à partir de 18h la veille »). Je recommande de le corriger dans les deux phrases à la fois, à la prochaine retouche de l'en-tête. Le faire dans une seule les rendrait incohérentes. Ce n'est pas nouveau, et cela ne bloque pas.

## Décisions antérieures touchées

Aucune n'est modifiée. La phrase applique D-187 point 6, la convention du jour de D-187 point 2 et la condition C1 de mon avis. La phrase des places ne change pas.

## Limites

- Je ne suis pas avocat, et ceci n'est pas un avis juridique définitif. Mon état du droit date de juin 2026, articles cités de mémoire.
- J'ai lu le rapport d'UX en entier (`docs/etape-6/rapports/depart-en-journee-marque-phrase-ux.md`), et je m'appuie sur la partie 4 du rapport de Back-end, déjà lue. Je n'ai lu ni `emporter.ts` sur la branche, ni `depart-en-journee-emporter-ux-2.md`, ni `depart-en-journee-emporter-juridique-3.md`. Je reprends de la citation d'UX la phrase des places telle qu'arrêtée.
- Je n'ai pas vérifié si un test compare l'en-tête lettre pour lettre : c'est à Back-end.
- UX signale que D-187 point 5 ne cite pas la version arrêtée de la phrase des places. C'est pour Cohérence, pas pour moi.
- **À essayer avec de vraies personnes**, comme UX le propose : un fichier téléchargé le 27 à 20h, avec deux dates. Ajouter une question : « Le jeu garde-t-il l'heure à laquelle tu as joué ? ». La bonne réponse est non.
- Je n'ai rien modifié, et je n'ai rien ouvert sous `jeu/textes/`, sous `docs/essai/`, ni parmi les rapports `tension-t-*`. Aucune donnée réelle de joueur.
