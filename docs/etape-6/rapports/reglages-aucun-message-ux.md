<!-- *Recopié par l'orchestrateur.*, recopié mot pour mot par l'orchestrateur (24 décembre 2026). -->

# Réglages : la ligne « aucun message »

## 1. Réponse au brief

### Mon choix : ni A ni B, mais B avec « du jeu »

> Aucun message du jeu tant que tu n’as pas accepté la nouvelle carte d’accord.

- **A est écartée.** Elle fait environ 115 signes, donc trois lignes, ce qui dépasse le plafond fixé. Elle se termine aussi par « il te ramènerait devant elle ». Le « il » renvoie à « aucun message », un nom nié, et le lecteur doit revenir en arrière pour comprendre. La raison est déjà écrite dans « Qui, durée, droits ».
- **B est juste, mais le contexte la rétrécit.** La ligne est sous le titre « MESSAGE DE 18H », juste sous « Recevoir le message de 18h ». À cet endroit, un lecteur neuf comprend facilement « aucun [de ces] message[s] », c'est-à-dire celui de 18h. Il ne connaît pas le message « … a relevé ton défi ». Rien dans B ne lui dit que ce message est coupé aussi.
- **« du jeu » enlève ce doute pour 7 signes.** Le message n'est plus seulement celui de cette rangée : c'est tout ce que le jeu envoie. Le mot est déjà celui du produit (« le jeu et le message de 18h s’arrêtent »). La phrase ne nomme aucun appareil, donc elle vaut aussi dans Chrome.
- **Hauteur.** 77 signes, contre 78 pour la forme courte actuelle. Elle se coupe aux mêmes endroits : la deuxième ligne reste « (pas) accepté la nouvelle carte d’accord. ». En petit texte (0,85 rem, environ 13,6 px), cela fait deux lignes à 375 comme à 360 de large. Pas un pixel de plus. C'est un calcul, pas une mesure.
- **La place ne change pas.** Même clé `REGLAGES.messageCarte`, même condition (l'accord n'est pas à jour et la bascule est allumée). La ligne n'est toujours pas un lien. Le libellé de la bascule ne change pas.

### 2. Les mots exacts

`REGLAGES.messageCarte` :
> Aucun message du jeu tant que tu n’as pas accepté la nouvelle carte d’accord.

### 3. La ligne de « Ce qui est gardé » : à corriger

Le fond est juste. Trois choses gênent la lecture :
- **Deux pronoms féminins à la suite.** Dans « Elle part dès que tu l’acceptes », « elle » est la marque et « l’ » la carte. On peut lire d'abord « la carte part ». Il faut écrire « la carte ».
- **« part ».** Le mot est flou pour une donnée. Le même bloc dit « sont effacées » (« tes réponses sont effacées au bout de 7 jours »). Il faut dire la même chose ici.
- **Les deux-points après la condition.** Les autres lignes conditionnelles du bloc mettent une virgule (« Si tu l’acceptes, l’adresse technique… »).

Correction :
> Si tu n’as pas accepté une nouvelle carte d’accord, une marque qui le dit, pour ne plus t’envoyer de message. Elle est effacée dès que tu acceptes la carte.

Je garde « marque », le mot du contrat. Je n'ai pas mis « note », qu'on peut lire comme un score dans un jeu à points. Je n'ai pas mis « encore » (« pas encore accepté ») : ce mot pousse à accepter.

## 2. Décisions antérieures touchées

- **`reglages-carte-refusee-ux.md`, point 2 (les mots)** : « Pas de message de 18h tant que… » est remplacé. Rien d'autre ne change dans ce rapport.
- **Avis de Juridique (`message-arrivee-carte-refusee-juridique.md`, question 2)** : je m'en écarte sur deux points, et Juridique doit les confirmer :
  - la ligne des Réglages : j'ajoute « du jeu » à son repli B ;
  - la ligne de « Ce qui est gardé » : je mets une virgule et j'écris « Elle est effacée dès que tu acceptes la carte ».
- **D-117 point 7 a** : déjà étendu par Juridique, sans changement de ma part.
- **Tiennent** : D-115 point 6 (rien n'est grisé), D-011 (aucun mot genré), la liste fermée des messages.

## 3. Limites et doutes

- **Rien n'est mesuré.** Le 360 × 640 reste le cas le plus incertain, comme avant.
- **« effacée » promet plus que « part ».** Back-end doit confirmer que la marque est vraiment supprimée au moment de l'accord, et pas seulement ignorée. Le contrat écrit « tant que cette marque est là et que son accord n'est pas à jour », ce qui laisse les deux lectures possibles. Si elle n'est pas supprimée, aucune des deux formes n'est vraie.
- **À essayer avec de vraies personnes**, juste après un refus, en montrant B et ma forme en alternance :
  - « Si un proche relève ton défi ce soir, reçois-tu un message ? »
  - « Cette phrase te pousse-t-elle à accepter ? »

Je n'ai modifié aucun fichier. Fichiers lus :
- .claude/agents/ux.md
- docs/etape-6/rapports/reglages-carte-refusee-ux.md
- docs/etape-6/rapports/message-arrivee-carte-refusee-juridique.md
- jeu/public/textes/reglages.js (l. 50 à 264)
- jeu/public/ecrans/reglages.js (l. 385 à 444)
- jeu/public/style.css (recherche ciblée sur les tailles de texte)

Je n'ai pas relu `docs/decisions.md`, `docs/projet.md` ni `docs/vision.md` en entier pour cette question courte.
