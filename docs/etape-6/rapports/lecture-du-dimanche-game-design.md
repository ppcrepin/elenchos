<!-- *Recopié par l'orchestrateur.*, recopié mot pour mot par l'orchestrateur (23 décembre 2026). -->

# Game design : quand garder la lecture du dimanche

J'ai lu mon fichier de rôle, CLAUDE.md, `decisions.md` en entier, `projet.md`, `vision.md`, la règle 18 de `produit.md` et de `regles.md`, mon avis C, la revue du tour 2 (constat 1) et le code de la branche relue (`badges.ts`, l. 1-40 et 202-233 ; `revelation.ts`, l. 40-69, 655-720 et 980-1029). Je n'ai rien modifié.

## 1. La voie recommandée : celle du relecteur

**Justification.** La lecture se garde au moment où la phrase s'affiche. Rien ne dépend donc d'un passage du planificateur, et une réponse en retard n'est jamais perdue.

**Pourquoi c'est important pour le jeu.** Le défaut touche d'abord les joueurs les plus fidèles, ceux qui ouvrent à 18h pile. Pour eux, le portrait se fige : la même phrase revient chaque dimanche, et « Cette semaine, … » n'arrive jamais.

**La règle, dite en termes de jeu :**
- La première lecture du dimanche garde deux choses : le portrait de ce dimanche, et la lecture à laquelle la phrase s'est comparée.
- Les lectures suivantes du même dimanche mettent à jour le portrait gardé, jamais la lecture de comparaison. La phrase reste donc la même jusqu'au lundi 18h. Seule exception : le joueur a lui-même répondu en retard entre-temps.
- Pour le jeu, peu importe que la ligne se garde aussi un dimanche sans phrase (forme 4) : le dimanche suivant donne le même résultat. Le constructeur choisit le plus simple.

**Pourquoi pas le planificateur :**
- Il calcule le portrait du dimanche avec toutes les réponses, retards compris. Une tension rendue nette par une réponse en retard, donnée après la lecture, entrerait dans la lecture gardée sans avoir été dite (cas de Hugo, plus bas).
- Il s'appuie sur la marque `vu`. D-115 point 22 l'écarte pour dire ce qu'un joueur a vu, parce qu'elle est posée même quand la révélation est refermée tôt. Il ne ferait donc pas mieux sur ce point.
- Il est plus lourd à construire.

**Une troisième voie, plus juste, mais pas maintenant.** On ne ferait avancer la lecture que si le joueur a vu l'étape de la phrase, avec le signal « vu annoncé » de D-115 point 22. Cela fermerait le cas que j'avais accepté en C : une révélation refermée avant la phrase. Mais ce signal n'est pas encore branché, et le jeu doit sortir vite (D-110). À reprendre si la bêta le demande (limite 1).

**L'effet sur le joueur :**
- À 90 secondes : rien ne change, la phrase lue à 18h05 est la bonne.
- À une semaine : le dimanche suivant, une phrase neuve ou pas de phrase, jamais la même.
- À trois mois : chaque tension devenue nette est dite une fois, y compris celle qu'une réponse en retard a rendue nette.

## 2. Trois cas (exemples fictifs)

Les réponses et les phrases sont inventées. « Aujourd'hui » désigne le code de la branche relue.

**Nora lit à 18h05 et ne rouvre jamais.**
- Ce dimanche, sa tension sécurité / liberté vient de devenir nette. À 18h05, elle lit : « Entre sécurité et liberté, tu choisis le plus souvent la sécurité. » Elle ne rouvre pas avant lundi 18h.
- La semaine suivante, elle répond deux fois sur précaution / innovation, les deux fois vers l'innovation. Aucune autre tension ne devient nette.
- Le dimanche suivant, avec la correction, elle lit : « Cette semaine, entre précaution et innovation, tu as le plus souvent choisi l'innovation. »
- Aujourd'hui, elle relirait la phrase sur la sécurité, et ce serait le cas chaque dimanche tant qu'elle lit avant 18h11.

**Malik lit à 18h05, puis rouvre à 21h.**
- À 18h05, il lit : « Entre égalité et mérite, tu choisis le plus souvent le mérite. »
- À 20h, il répond au texte du lundi. À 21h, « Revoir la révélation » montre la même phrase, mot pour mot : sa réponse de 20h ne compte que pour le dimanche suivant.
- Le dimanche suivant, il lit une phrase neuve (« Cette semaine, … ») si une tension a reçu au moins deux réponses qui comptent. Sinon, il n'a pas de phrase, puisqu'il a déjà un curseur net. Jamais la phrase sur le mérite.
- Aujourd'hui, le résultat est le même, car la lecture de 21h se gardait déjà. La correction ne change rien pour lui, et c'est voulu.

**Inès lit à 18h05 ; à 18h08, Hugo, de son cercle, valide une réponse en retard qui rend nette sa propre tension précaution / innovation.**
- Pour Inès, rien ne change. Sa phrase ne parle que de son portrait à elle. Le dimanche suivant, elle lit ce que ses propres réponses disent, comme Nora ou Malik. La réponse d'un proche ne touche jamais la phrase d'un joueur.
- Pour Hugo, le cas courant : il ouvre à 18h09, après sa réponse, et sa première lecture la compte : « Entre précaution et innovation, tu choisis le plus souvent l'innovation. » Le dimanche suivant, pas de redite. Aujourd'hui, rien ne se garderait à 18h09, et cette phrase reviendrait le dimanche suivant.
- Pour Hugo, le cas rare (deux appareils, ou une réponse laissée en cours) : il avait lu à 18h05, avant sa réponse, et sa phrase disait alors « Cette semaine, … ».
  - S'il ne rouvre pas, la lecture gardée à 18h05 ne contient pas cette tension. Le dimanche suivant, il lit : « Entre précaution et innovation, tu choisis le plus souvent l'innovation. » Rien n'est perdu, et la phrase reste vraie une semaine plus tard, puisqu'elle ne dit pas « cette semaine ».
  - S'il rouvre à 21h, la phrase a changé et dit déjà cette tension. Le dimanche suivant, pas de redite.
  - Avec la voie du planificateur, s'il ne rouvre pas, cette tension ne lui est jamais dite.

Ces cas sont les tests à ajouter, avec celui du relecteur (« lu à 18h05, jamais rouvert, pas de redite »).

## 3. Décisions touchées

- **Règle 18 (D-052 ; R2, D-030)** : précisée une seconde fois, sans changer sa lettre. « La dernière lecture gardée » est celle de la première lecture du dimanche. Les lectures suivantes du même dimanche la mettent à jour, sauf sa base de comparaison.
  - C'est la même nature que la précision de C : un choix courant (D-102 point 1), pas une règle du jeu au sens de D-110 point 3. Elle rétablit ce que la règle promet : chaque tension devenue nette est dite une fois. Pas de QCM.
- **La précision de C n'a pas encore d'entrée au journal** : à ma lecture, elle n'existe que dans le code et les rapports. Les deux précisions peuvent s'inscrire ensemble.
- **Tenues** :
  - la réponse en retard acceptée jusqu'à 18h10 (D-052, règle 6) ;
  - D-115 point 22 : la voie retenue ne lit pas la marque `vu` ;
  - D-115 point 24 : la phrase reste calculée sur le portrait de Moi ;
  - mon avis C : un dimanche sans révélation ne fait rien perdre.
- **Promesse et vision** : pas touchées.

## 4. Limites et doutes

1. **Le cas accepté en C reste ouvert.** Un joueur ouvre la révélation, la referme avant la phrase et ne la rouvre pas avant lundi 18h : la lecture est gardée, et sa phrase « devenue nette » est perdue. La troisième voie le fermerait. Je propose une mesure de bêta, sur un geste et en totaux : la part des révélations du dimanche refermées avant la phrase. Si elle est forte, on reprend la troisième voie.
2. **Un défaut plus ancien, hors de la question : deux tensions devenues nettes la même semaine.**
   - La phrase n'en dit qu'une (règle 18 : « la plus éloignée de 1/2 »). L'autre entre dans la lecture gardée et ne sera jamais dite.
   - Pour la dire le dimanche suivant, il faudrait que la lecture gardée n'ajoute que la tension que la phrase a dite. Cela changerait la lettre de la règle 18, donc la question irait au porteur (D-110 point 3).
   - D'abord, compter la fréquence avec `jeu/outils/simuler-portrait.ts`. Ce n'est pas mesuré.
3. **Le cas rare de Hugo** (lire avant sa propre réponse en retard) est raisonné, jamais observé.
4. **Rien à tester avec de vraies personnes pour cette correction.** En bêta, un joueur qui signalerait une phrase répétée indiquerait un autre défaut.

Fichiers lus :
- `docs/etape-6/rapports/lot3-revue-code-tour2.md`
- `docs/etape-6/rapports/lot3-questions-game-design.md`
- `docs/etape-6/rapports/lot3-corrections.md` (partie « La phrase de la semaine »)
- `(copie du lot 3) jeu/src/serveur/badges.ts`
- `(copie du lot 3) jeu/src/serveur/routes/revelation.ts`
- `(copie du lot 3) jeu/src/regles/phrases.ts` (`phraseDimanche`)
