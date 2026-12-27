<!-- Rapport d'UX, recopié mot pour mot par l'orchestrateur (27 décembre 2026). -->

# Chrome pour d'autres proches : la correction, l'avis d'UX

**Avis : OK avec corrections.** Une correction à faire sur le titre, une sur « ici ». Rien à changer pour la répétition. Les trois lignes retirées partent sans laisser de trou.

**Clarté de la partie ajoutée : 6 sur 10 telle quelle, 8 sur 10 après les deux corrections.** Le titre « Dans un navigateur » ne trie pas les lecteurs : tout le monde lit cette page dans un navigateur.

## 1. Le titre « Dans un navigateur » : à faire

**Le défaut.** `/confidentialite` est une page de site. Un joueur sur iPhone l'ouvre dans Safari. Il lit « Dans un navigateur », puis « Ton navigateur garde un jeton de connexion ». Il est dans un navigateur à ce moment précis, donc il croit que la phrase parle de lui et de Safari. C'est faux pour lui. Le titre doit dire la condition : jouer dans un navigateur, pas lire.

**Correction, mot pour mot** (`WEB.pages.confidentialite.titre`) :

- Avant : « Dans un navigateur »
- Après : « Si tu joues dans un navigateur »

Ce titre ne nomme pas Android. Le « si » règle aussi le « Ton navigateur » de la première ligne, qui devient celui de l'hypothèse.

**Formes écartées :**

- « Dans Chrome » : Chrome existe sur iPhone, le même malentendu revient. La première ligne dit par ailleurs « Ton navigateur », pas « Chrome ».
- « Si tu joues sans l'application » : le joueur de Chrome qui a mis l'icône sur son écran d'accueil pense avoir une application.
- « Dans Chrome, sur Android » : nomme Android, hors de question ici.

Le choix final du titre reste à Juridique (règle 2.3.10). « Navigateur » n'est pas un nom de plateforme, mais c'est son avis qui compte, pas le mien.

## 2. Le mot « ici » dans la ligne du jeton : à faire, sous réserve de Juridique

**Le défaut.** Dans le jeu, « ici » désigne le navigateur où l'on joue : c'est juste. Sur le site, « ici » désigne l'endroit d'où on lit : Safari sur un iPhone, un ordinateur, le Mac du relecteur d'Apple. Une politique de confidentialité ne doit pas changer de sens selon l'endroit où on la lit.

**Correction, mot pour mot** (`WEB.n6.ajouts`, ligne de « Ce qui est gardé ») :

- Avant : « l'autre pour savoir si le message de 18h peut arriver ici. »
- Après : « l'autre pour savoir si le message de 18h peut arriver dans ce navigateur. »

« Ce navigateur » renvoie à « Ton navigateur », sujet de la phrase. C'est juste dans le jeu comme sur le site. La source reste unique et la règle « mot pour mot » entre le jeu et le site tient.

**Forme écartée :** « peut y arriver », qui se lit « peut réussir ».

**Deux conséquences :**

- Cette ligne est de Juridique, reprise mot pour mot. La changer lui revient, et le texte lu dans Chrome change aussi.
- Je n'ai pas vérifié si un test fige « ici ».

Si Juridique refuse, le titre corrigé suffit à rendre la page honnête pour le lecteur sur iPhone. « Ici » reste alors un défaut mineur.

## 3. La répétition « Dans un navigateur » : rien à faire

Une précision : la répétition n'est pas avec la ligne qui suit le titre. Elle est avec la deuxième ligne, celle du message de 18h. La première commence par « Ton navigateur ».

Je garde « Dans un navigateur, » en tête de cette ligne, pour deux raisons :

- **Dans le jeu**, elle suit « Le message de 18h passe par Apple ». Sans ces trois mots, les deux phrases se contredisent.
- **Sur le site**, elle répond à la même phrase sur Apple, quatre parties plus haut. Le rappel sert.

Avec le titre corrigé, ce n'est plus un doublon mais un écho, qui coûte trois mots. Faire une version propre au site casserait le « mot pour mot » pour un gain nul.

## 4. La page reste-t-elle claire pour un lecteur sur iPhone ?

**Avec le titre actuel : non**, pour la raison du point 1.

**Avec « Si tu joues dans un navigateur » : oui.**

- Les onze parties qu'il lit ne changent pas d'un mot.
- La douzième est à la fin, après « Mentions légales », sous un titre qui lui dit en cinq mots qu'il peut s'arrêter.
- Je n'ajoute pas de phrase du type « cette partie ne te concerne que si… » : le titre fait ce travail.

**La place : au choix, je recommande la fin**, comme construit. Après « Où, et chez qui », la partie couperait la lecture de tous pour un cas qui en concerne peu. À la fin, elle ne coûte rien à qui elle ne concerne pas. Le joueur de Chrome, lui, a déjà les deux lignes à leur place dans le jeu.

## 5. Les trois lignes retirées dans le navigateur : bon

J'ai relu les deux parties sans elles (`jeu/public/textes/reglages.js`, l. 328 à 390).

- **« Ce qu'on compte »** : sans la ligne du Mac, « Ces totaux ne sont jamais publiés » suit directement la ligne des totaux. C'est mieux qu'avant.
- **« Où, et chez qui »** : « Ces deux sociétés sont américaines » suit toujours la ligne de la connexion, qui nomme Apple et Google. Aucun renvoi ne tombe dans le vide.

## 6. Hors des quatre questions

**« l'icône » dans la ligne du jeton : au choix, sous réserve de Juridique.** Le mot n'est défini ni sur le site ni dans le jeu avant la première révélation.

- Avant : « l'une pour ne te proposer l'icône qu'une fois »
- Après : « l'une pour ne te proposer qu'une fois l'icône de l'écran d'accueil »

**Un reste pour Juridique, que le constructeur a déjà relevé.** Dans le navigateur, « Le message de 18h passe par Apple, sans tes réponses. » précède aussitôt « Dans un navigateur, le message de 18h passe par Google ». Le joueur de Chrome lit d'abord une phrase qui semble fausse pour lui, puis sa correction : il doit relire. Je ne propose pas de mots, c'est une question de fait. La suite de cette ligne, sur l'annonce de l'arrivée, peut rester vraie pour lui.

Les deux autres restes relevés par le constructeur dans « Tes droits » (« Si ton compte passe par Apple », « les Réglages de l'iPhone ») sont du même ordre et vont aussi à Juridique.

## Décisions antérieures touchées

- Aucune décision du porteur n'est modifiée.
- Les points 2 et 6 changent des mots de Juridique repris mot pour mot (`porte-web-juridique-pere.md`, 23 décembre), dans le cadre de D-105 point 3. Ils demandent son accord.
- Le titre proposé respecte la règle « aucun mot ne nomme Android » (D-094 point 2).

## Limites

- **Lecture partielle des sources.** Je n'ai pas relu `docs/decisions.md`, `docs/projet.md` ni `docs/vision.md` en entier, pour tenir le délai. De D-105, je n'ai vu que le titre. Lus : ma définition, le rapport du constructeur, le diff, les parties de N6 dans `jeu/public/textes/reglages.js` et les ajouts dans `jeu/web/textes-web.js`. Rien sous `jeu/textes/`, `docs/essai/` ni `a-ne-pas-ouvrir`.
- **Page non vue rendue.** Je juge les mots, pas l'écran. Le titre plus long (30 signes) devrait tenir sur une ligne ou deux en `<h2>`. À vérifier sur un petit écran : le constructeur n'a pas fait ce rendu non plus.
- **Un fait supposé.** Je suppose que lire `/confidentialite` dans Safari ne dépose ni jeton ni marque. Si c'est faux, le point 1 change de nature.
- **Test non lancé.** Je ne sais pas si un test fige « ici » ou « l'icône ».
- **À essayer avec de vraies personnes.** Un joueur sur iPhone qui lit la page jusqu'au bout comprend-il, au titre seul, que la dernière partie n'est pas pour lui ? Un joueur de Chrome avec l'icône sur l'écran d'accueil sait-il qu'il « joue dans un navigateur » ? Le second point est le plus fragile. Aucun mot ne le règle sans nommer ce qu'on ne doit pas nommer.
