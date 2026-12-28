<!-- UX, le complément au message de l'écran vide, recopié mot pour mot par l'orchestrateur (28 décembre 2026). -->

# Le complément au message de l'écran vide, UX

## 1. Le complément (à envoyer seul, avant la question)

> Un complément, avant la question.
>
> En vérifiant encore la correction ce matin, nous avons trouvé un cas où elle fait elle-même apparaître l'écran vide.
>
> Ce cas commence de deux façons. Soit un joueur devine encore quand 18h passe : le jeu arrête sa partie, et il touche « Continuer ». Soit il est allé sur Le Cercle ou sur Moi avant 18h, et il revient sur Aujourd'hui après 18h.
>
> Dans les deux cas, il faut aussi qu'un proche réponde au même instant, à une fraction de seconde près.
>
> Sans la correction, le jeu continue normalement. Avec elle, l'écran Aujourd'hui reste vide. Aller sur Le Cercle puis revenir devrait le débloquer.
>
> Nous l'avons seulement lu dans le code, sans l'essayer. Nous ne savons pas à quelle fréquence cela arrive.
>
> Nous avions écrit que le jeu ne change pas tant qu'il marche normalement. C'était trop large : ce cas fait exception.
>
> Notre recommandation ne change pas : ce cas devrait se débloquer en allant sur Le Cercle puis en revenant, alors que le défaut corrigé oblige à quitter le jeu pour de bon.
>
> Quand vous aurez lu, la question suivra.

## 2. L'option 1 du QCM, retouchée

- **En-tête** : Correction
  1. **L'ajouter ce matin (Recommandé)** : l'application part corrigée, à la même date ; dans le cas du complément, aller sur Le Cercle puis revenir devrait débloquer le joueur.

(L'option 2 et la question ne bougent pas.)

## 3. La phrase prête de « Pour vos proches »

**Je ne la change pas.** Elle reste mot pour mot :

> Si, après 18h, l'écran Aujourd'hui reste vide : ferme complètement le jeu, puis rouvre-le. Dans Chrome, recharge la page du jeu. Tu devrais pouvoir de nouveau deviner et répondre.

Pourquoi :
- D'après Front-end, quitter le jeu pour de bon marche avec les deux versions.
- Le porteur ne saura pas quelle version a son proche. Une page Chrome déjà ouverte garde l'ancienne version, et un iPhone garde la 25 jusqu'à la 26.
- Avec l'ancienne version, le geste « aller sur Le Cercle puis revenir » ne marche pas. Le mettre en premier ferait faire un geste inutile à une partie des proches.
- Ce geste n'a pas été essayé pour le nouveau cas.

La proposition du Vérificateur (ajouter « ou va sur Le Cercle puis reviens ») ne vaudra que plus tard : une fois l'essai fait et la 26 installée chez tous.

## Limites

- **Décisions touchées.** Pour la décision du 28 décembre sur l'écran vide, le message de la version A reçoit un complément et l'option 1 est retouchée. La recommandation ne change pas. Aucune autre décision n'est touchée.
- **La condition « un proche répond au même instant » est la seule cause que le brief me demande d'écrire.** Front-end en cite deux autres, que Back-end doit vérifier : le passage de 18h00:21, et une lecture de l'écran Aujourd'hui qui écrirait les places. Si l'une des deux se confirme, le cas n'est plus une coïncidence. La quatrième phrase devient alors fausse, et le Vérificateur dit que la recommandation doit être rejugée (partie 2). Le complément ne doit pas partir tel quel avant que Back-end ait répondu, ou alors en sachant ce risque.
- **Rien n'est essayé.** Si Front-end reproduit le cas avant l'envoi, il faut faire trois changements :
  - « devrait le débloquer » devient « l'a débloqué dans notre essai » ;
  - « Nous l'avons seulement lu dans le code, sans l'essayer » devient « Nous l'avons reproduit dans un essai, sur ordinateur » ;
  - dans l'option 1, « devrait débloquer » devient « a débloqué ».
- **« Le jeu arrête sa partie » est une paraphrase.** Elle s'appuie sur le commentaire du code (« 18h ferme la manche telle qu'elle est »). Je n'ai pas lu les mots affichés à l'écran : ils sont dans les textes du jeu, que je ne devais pas ouvrir. L'orchestrateur ajuste si l'écran dit autre chose.
- **J'ai laissé de côté exprès** :
  - la variante plus rare, avec un second cercle ;
  - le cas où la correction évite le problème seule, selon la vitesse du réseau ;
  - le geste « sortir du jeu un instant », non vérifié sur iPhone.
  Les ajouter rendrait le message plus lourd sans changer la décision.
- **Je n'écris pas « rare ».** On ne connaît pas la fréquence. La fenêtre d'une fraction de seconde le fait comprendre sans l'affirmer.
- **Deux endroits à mettre à jour, sans nouvel envoi** :
  - La puce de l'annonce du lundi. Phrase proposée, à placer après « L'écran ne dit toujours rien. » : « Juste après 18h, un cas étroit peut faire apparaître l'écran vide là où l'ancienne version n'en montrait pas ; le même geste devrait le lever. »
  - La note de renvoi, qui dit d'où vient la phrase « le jeu ne change pas tant qu'il marche normalement ». Il faut y ajouter que cette phrase est corrigée par le complément.
- **À tester avec de vraies personnes.** On ne peut pas mettre en scène ce cas devant un joueur. Après la sortie, il faudra noter si des proches parlent d'un écran vide juste après 18h, et ce qu'ils faisaient à ce moment-là.
- **Fichiers.** Je n'ai rien modifié. Je n'ai rien ouvert sous `jeu/textes/`, sous `docs/essai/`, ni parmi les rapports `tension-t-*`. J'ai lu :
  - `.claude/agents/ux.md`
  - `docs/etape-6/message-defaut-ecran-vide.md`
  - `docs/etape-6/rapports/defaut-ecran-vide-h7-front-end.md`
  - `docs/etape-6/rapports/defaut-ecran-vide-h7-verificateur.md`
  - les entrées du 22 décembre (message au porteur en français courant) et du 28 décembre (l'écran vide) dans `docs/decisions.md`
  - les commentaires de `jeu/public/ecrans/deviner.js`
- **Lecture incomplète.** Faute de temps, je n'ai lu en entier ni le journal des décisions ni le document de projet.
