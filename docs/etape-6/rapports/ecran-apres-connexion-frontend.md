<!-- Front-end, l'écran après la connexion, recopié mot pour mot par l'orchestrateur (28 décembre 2026). -->

# L'écran après la connexion : Front-end

## 1. L'écran qui s'affiche après Google

**Ce que le code établit**

- **L'onglet.** Après la connexion, l'app relit son état (`compte.js` l. 389-404, `apresConnexion`). Elle affiche ensuite l'onglet gardé dans `memoire.onglet` (`app.js` l. 65 et 198). Cette valeur ne change que par `choisirOnglet` (l. 405-406). Ni la déconnexion (`oublierJeton`, l. 581) ni la connexion (`rangerJeton`, l. 565) ne la remettent à Aujourd'hui.
  - Si Elenchos est resté ouvert depuis le geste 7 de 6.1 (Moi › Réglages), il revient sur **l'onglet Moi**, à sa page principale. Les Réglages se referment avec la session (`reglages.js` l. 186 et 222).
  - Il ne revient sur **Aujourd'hui** que si iOS a relancé l'app entre-temps.
- **Ce qui passe avant l'onglet** (`ecran.js` l. 114-130). Avant tout onglet, l'app montre dans l'ordre : la carte d'accord si elle n'est pas à jour, une révélation à ouvrir, l'écran d'arrêt, puis une annonce. C'est le serveur qui décide de chacun.
- **La phrase.** Le texte exact est « Tu as rejoint {nom}. » (`textes/cercles.js` l. 69). Elle ne s'affiche que sur deux écrans d'Aujourd'hui (`repondre.js` l. 208 et 588) :
  - sur Répondre, en bandeau sous l'en-tête et la frise du jour, au-dessus du texte ;
  - sur l'attente (texte du jour déjà répondu), à la place de « Aujourd'hui · {jour} ».
- **Où elle n'apparaît pas.** Ni sur Deviner (`deviner.js` l. 717-719), ni dans Moi, ni dans Le Cercle.
- **Combien de temps.** Aucune minuterie. La phrase est notée vue dès son premier affichage (`POST /api/vu`, `cercles.js` l. 1219-1225). Elle disparaît à la relecture suivante d'Aujourd'hui. Tant qu'elle n'a pas été affichée, le serveur la renvoie : visiter Deviner, Moi ou Le Cercle ne la fait pas perdre.
- **L'heure.** Le code de l'écran ne pose aucune condition d'heure sur la phrase. Avant 18h, l'heure ne joue que sur l'étape donnée par le serveur et sur la ligne « Revoir la révélation › », qui se met à droite de l'en-tête sans cacher la phrase.

**Conséquence pour 16h-17h.** Si l'étape du jour est Deviner, comme le prévoit le geste 5 de 6.3, la phrase n'est visible nulle part juste après Google, quel que soit l'onglet. Elle apparaîtra plus tard, sur Répondre, donc dans la partie filmée. Le geste 3 actuel conduirait le porteur à écrire « Ce n'est pas le Cercle de démonstration. » alors que tout va bien.

**Ce qui vient de ma mémoire ou d'une hypothèse, et non du code de l'écran**

- Que l'étape de ce nouveau venu soit Deviner : c'est le serveur qui la donne. Le morceau 6.3 le suppose.
- Qu'il n'y ait ni révélation à ouvrir ni annonce pour un compte qui vient de naître.
- Qu'iOS n'ait pas relancé l'app depuis 6.1.

## 2. La vérification sûre

**L'onglet Le Cercle.**
- En tête de l'écran, le titre est le nom du cercle, suivi de « ▾ » (`cercles.js` l. 1103-1112). Ici : « Cercle de démonstration ▾ ».
- Ce titre est un bouton : le toucher ouvre « Tes cercles ». Il ne faut donc pas y toucher.
- Le compte de la vidéo vient de naître et n'a qu'un cercle. Si le porteur était dans son vrai compte, son propre cercle s'afficherait à cette place.
- Ouvrir Le Cercle ne note pas la phrase d'arrivée comme vue : elle reste disponible pour Répondre.

**Un second signe, sur Deviner.** La ligne au-dessus de la question commence par le nom du cercle : « Cercle de démonstration · Hier : … » (`deviner.js` l. 385-391). Si la place manque, c'est le titre du texte qui est coupé en premier (`style.css` l. 583-587).

Je ne fais pas reposer la vérification sur les prénoms sous les visages : leur affichage n'est pas vérifié ici.

## 3. Texte proposé pour le geste 3 de 6.3

> 3. Touchez l'onglet **Le Cercle**. En haut, le titre doit être « Cercle de démonstration ▾ ». N'y touchez pas. S'il affiche autre chose, votre cercle par exemple, arrêtez-vous. Ne touchez pas « Tout effacer », et écrivez-nous seulement : « Ce n'est pas le Cercle de démonstration. »

Le geste 5 commence déjà par « Dans l'onglet **Aujourd'hui** ▲ », ce qui le ramène au bon onglet. Le « ▲ » de ce geste 5 peut être retiré : « Aujourd'hui » est un nom d'onglet tiré des textes de l'écran. Pour la phrase « Tu as rejoint… », mieux vaut ne rien en dire : elle viendra sur Répondre, filmée.

## Limites

- J'ai lu le code actuel du dépôt (`jeu/public/`). Je n'ai pas vérifié que la version 28 installée sur l'iPhone est la même.
- Le chemin n'a été suivi qu'en lisant le code, sans rien exécuter. Le test `jeu/tests/navigateur/bout-en-bout.test.ts` (l. 69) attend bien « Tu as rejoint Famille. », mais je n'ai pas lu son chemin.
- L'étape de 16h-17h (Deviner, Répondre ou l'attente), une révélation à ouvrir et les annonces dépendent du serveur. À confirmer par Back-end si l'équipe veut garantir le geste 5.
- Le fait que l'onglet ne soit pas remis à Aujourd'hui après une connexion est un écart d'interface réel. Un nouveau venu peut arriver sur Moi au lieu d'Aujourd'hui. Il est à signaler à UX, et il ne se corrige pas avant demain.
- J'ai lu seulement les extraits utiles des sources, pas `docs/decisions.md` ni `docs/projet.md` en entier, faute de temps.
- Décisions antérieures touchées : aucune.
