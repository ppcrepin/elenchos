<!-- Front-end, H7 la correction contre main, recopié mot pour mot par l'orchestrateur (28 décembre 2026). -->

# H7 : la correction contre main, Front-end

*Note de l'orchestrateur (28 décembre, vers 10h05) : Front-end retire la phrase selon laquelle une lecture arrivée après celle du refus lève le frein toute seule ; avec la correction, l'écran vide ne se lève qu'à un nouveau chargement (aller-retour d'onglet, retour au premier plan, réseau revenu). Voir `depart-en-journee-retour-d-onglet-front-end.md`.*

**En bref : oui, un cas existe où le joueur est plus mal avec la correction.** Il a un écran vide et un geste à faire, là où `main` ne lui montre rien d'anormal. La phrase « le jeu ne change pas tant qu'il marche normalement » est vraie au sens strict, mais elle trompe le lecteur dans ce cas.

J'ai lu deux fichiers, rien d'autre n'a été lancé :
- `main` : `jeu/public/ecrans/deviner.js` ;
- la correction : `.claude/worktrees/orch-l28/jeu/public/ecrans/deviner.js`.

Ils ne diffèrent que dans ce qui suit un échec.

## La seule différence qui compte

Après un refus `etape_incorrecte` ou `introuvable`, les deux versions relisent l'état. La suite diffère.

- **`main`** ne note rien de plus (l. 284-288). La clé « jour:cercle » de l'ouverture refusée reste marquée. Une ouverture repart donc tout de suite si la relecture présente le même cercle sous une autre clé (l. 643-649).
- **La correction** freine le cercle et efface toutes ses clés (l. 293 et 309-316). Elle ne relance rien tant qu'aucun Aujourd'hui plus récent n'est arrivé (l. 661-663).

## (1) Le cas où le joueur est plus mal

**Le cas exact :**
1. Une ouverture part sur une lecture d'avant 18h : elle porte la clé de la veille.
2. Elle est refusée après 18h.
3. La relecture présente encore le même cercle K.

Deux chemins y mènent :
- **H7** : « Continuer » après « manche fermée » (`main` l. 740-745, correction l. 757-762).
- **Ailleurs** : le retour sur l'onglet Aujourd'hui après un passage sur Le Cercle ou Moi commencé avant 18h. Le premier dessin utilise alors la lecture du point de l'onglet, faite avant 18h.

**Ce qui se passe dans chaque version :**

| Suite | `main` | Correction |
|---|---|---|
| Le renvoi immédiat de K serait **accepté** | K repart aussitôt sous la clé du jour et s'ouvre. Le joueur joue, sans rien voir d'anormal. | Écran vide tout de suite. Il faut un geste (aller sur Le Cercle puis revenir, ou sortir du jeu un instant), puis K s'ouvre. **Plus mal : un écran vide et un geste de plus.** |
| Le renvoi immédiat de K serait **refusé** | K repart, il est refusé, la clé du jour reste marquée. Écran vide. Ni l'onglet ni la sortie d'un instant n'y font rien. Il faut quitter le jeu pour de bon. | Écran vide. Chaque geste relance K une fois. **Mieux.** |

**Quand le renvoi de `main` serait-il accepté ?** Il faut que l'état de K change entre l'ouverture refusée et la relecture, à une fraction de seconde près.
- Une cause possible est une réponse de proche enregistrée entre les deux.
- Une autre est le passage de 18h00:21, à vérifier par Back-end.
- Une autre encore, si une lecture d'Aujourd'hui écrit les places : la relecture elle-même. C'est également à vérifier par Back-end.
- Si le refus vient de l'écart entre le tirage avec curseurs et la composition (le cas voisin, celui de février), le renvoi de `main` est refusé aussi. Alors la correction n'est pas pire.

**Une variante, encore plus rare.** K est refusé sous la clé de la veille, puis un autre cercle X est présenté et refusé à son tour. Si la relecture présente de nouveau K :
- `main` l'envoie ;
- la correction le freine encore, parce que le refus de X prolonge le frein des autres cercles (l. 314). Écran vide, un geste.

**Ce que la correction peut éviter.** Si la relecture lancée par « Continuer » ou par le changement d'onglet arrive après celle du refus, elle lève le frein à elle seule. K repart alors sans geste, comme sur `main` (l. 662 ; `aujourdhui.js` l. 76-86). Cela dépend du réseau.

**Aucun autre cas pire.** Partout ailleurs, la correction fait comme `main` ou mieux.
- Même cercle, même clé : `main` bloque jusqu'à ce qu'on quitte pour de bon ; la correction débloque en un geste.
- Autre cercle jamais refusé : identique.
- Autres erreurs, et renvoi sans réponse : la correction lève le frein aussi après un geste réussi, et un refus dans un cercle ne lève pas le frein d'un autre.

## (2) Le geste débloque-t-il toujours, avec la correction ?

**Oui, il relance toujours une fois, à condition que le réseau réponde.**
- **L'aller-retour d'onglet.** Le premier dessin est encore freiné, puis Aujourd'hui est relu à chaque fois (`app.js` l. 405-409, `ecrans.js` l. 58). Ce nouvel Aujourd'hui lève le frein (l. 662), et les clés de K ont été effacées (l. 310) : K repart.
- **Le retour au premier plan sur iPhone.** L'application relit l'état puis Aujourd'hui (`natif.js` l. 252, `app.js` l. 695 et 399), avec le même effet.

Mais relancer n'est pas débloquer à coup sûr :
- **Si K est refusé de nouveau**, l'écran vide revient, et il faut un autre geste.
- **Dans le cas voisin**, chaque geste échoue tant que l'état ne change pas.
- **Sans réseau**, rien ne se relève.
- **Sur iPhone**, « sortir un instant » ne marche que si iOS envoie le retour au premier plan. C'est le cas en passant par l'écran d'accueil. Pour un simple coup d'œil au centre de contrôle, c'est une hypothèse non vérifiée. Rien n'a été vu sur un iPhone.

## (3) Une phrase de la version A devient-elle fausse ?

**Une phrase devient trompeuse, sans être fausse au sens strict.** C'est « D'après nos relectures, le jeu ne change pas tant qu'il marche normalement. » Elle revient dans l'option 1 (« le jeu normal ne change pas ») et dans la note de renvoi.
- **Vraie au sens strict** si « normalement » veut dire « sans refus du serveur ». La troisième revue a vérifié ce parcours-là, et le cas trouvé commence par un refus.
- **Trompeuse pour le porteur.** Dans ce cas, `main` ne montre au joueur rien d'anormal : le refus est invisible et réparé aussitôt. La correction, elle, montre un écran vide qu'un geste lève. Le porteur lira « la correction ne fait que réparer », et ce n'est plus tout à fait vrai.

**Ce qu'UX doit pouvoir dire.** Dans un cas rare, juste après 18h, la correction peut faire apparaître un écran vide que l'ancienne version n'avait pas. Un aller-retour sur Le Cercle le lève. À l'inverse, là où l'ancienne version laissait l'écran vide, il fallait quitter le jeu pour de bon. Je n'écris pas la phrase : les mots viennent d'UX.

**Les autres phrases tiennent :**
- « Aller sur Le Cercle puis revenir… n'y change rien. Il faut quitter le jeu pour de bon » : vrai pour `main`, y compris quand le renvoi de K est refusé.
- « a débloqué le joueur dans notre essai » : vrai.
- Le cas voisin : vrai.
- La phrase pour les proches : quitter pour de bon vide la mémoire, donc elle marche avec les deux versions.

## Décisions antérieures touchées

- **Aucune décision du porteur n'est modifiée.**
- **Le message version A**, encore à envoyer, est touché par la phrase signalée au point (3).
- **Le texte du critère, article 3, l. 53**, est confirmé faux pour H7 : les deux versions n'y envoient pas les mêmes demandes.

## Limites

- **Lecture seule.** Rien n'a été joué. Je ne sais pas si le renvoi immédiat de `main` peut être accepté dans les mondes du critère. Back-end peut le compter tout de suite avec le moteur, qui joue déjà H7 comme `main` : dans H7, combien de mondes donnent K refusé, la relecture qui présente K, puis le renvoi accepté ? Si la réponse est zéro, la correction n'est jamais pire dans les horaires joués.
- **La fréquence réelle est inconnue**, pour ce cas comme pour le défaut lui-même. Je ne sais pas non plus lequel des deux est le plus fréquent.
- **Le passage par Le Cercle ou Moi** suppose qu'aucune relecture de l'état n'a eu lieu depuis avant 18h. C'est déduit du code, pas observé.
- **Chrome** : je n'ai pas relu son retour au premier plan (`app.js` l. 741).
- Je n'ai rien ouvert sous `jeu/textes/`, sous `docs/essai/` ni parmi les rapports `tension-t-*`.

Fichiers lus :
- `jeu/public/ecrans/deviner.js`
- `.claude/worktrees/orch-l28/jeu/public/ecrans/deviner.js`
- `docs/etape-6/message-defaut-ecran-vide.md`
