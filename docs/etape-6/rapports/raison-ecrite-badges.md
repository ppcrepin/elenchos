<!-- *Recopié par l'orchestrateur.*, recopié mot pour mot par l'orchestrateur (23 décembre 2026). -->

# Écrire sa raison, et les badges : Game design, Juridique et UX

## En bref

- **Le bouton.** Il s'appelle « Aucune de ces raisons » (`jeu/public/textes/commun.js`, ligne 18). C'est le dernier choix, mis à part, de l'écran de la raison (`jeu/public/composants.js`, ligne 188, appelé par `jeu/public/ecrans/repondre.js`, ligne 219). Il n'existe nulle part de bouton « Autre », ni de champ de texte. Sur une carte, la réponse s'affiche « Défavorable · aucune des quatre raisons » (`commun.js`, ligne 20).
- **Écrire sa raison.** Les trois rôles recommandent la même option, A : garder « Aucune de ces raisons », sans changer les mots, et ne rien écrire avant l'envoi à Apple. Ils divergent sur la note privée (option B), détaillée plus bas.
- **Les badges.** Les titres du dimanche sont construits. Les badges rares et les tempéraments ne le sont pas.

## 1. Écrire sa propre raison

### 1.1 Game design

**Deviner.**
- **On reconnaîtrait les gens à leur plume.** Une raison écrite sur une carte porte une signature : le style, l'orthographe, un détail personnel. Exemple fictif : Hugo lit « comme la boulangerie de mamie » et pense aussitôt à Inès. Il ne devine plus ses valeurs, il reconnaît son écriture. Le jeu devient plus facile et perd son sens.
- **La carte « qui et pourquoi » devient impossible.** Sa raison se devine parmi les quatre raisons d'hier (`deviner.js`, feuille 2.2). Une raison écrite ne peut pas s'y glisser : elle sort de la pioche, comme « aucune » (règle 9). Plus les joueurs écrivent, plus cette carte devient rare, alors que le porteur l'a voulue (D-058, point 1). Le départage du Devin, qui compte les raisons cachées trouvées, s'affaiblit.
- **La règle du jumeau ne joue plus.** Deux réponses ne sont jumelles que si la position et la raison sont identiques (D-024). Deux textes écrits ne le sont jamais, alors que deux « aucune » de même position le sont aujourd'hui.
- **Effet pervers sur Le Mystère.** Celui qui écrit devient transparent, donc rarement Le Mystère. Celui qui n'écrit pas garde son mystère.

**La révélation.**
- **Un plaisir de 18h disparaît.** La révélation dit « Ta raison était l'argument de tel député » (`contrat.ts`, ligne 375). Une raison écrite n'a pas de député : celui qui écrit perd ce moment.

**Le portrait et les tensions.**
- **Personne ne peut lire le texte pour le classer.** L'équipe n'accède jamais aux données des joueurs (D-048), et aucune IA n'en reçoit (D-043, point 3). Le texte compterait donc comme « aucune » : un demi-point s'il penche, zéro s'il est neutre (règle 17). La phrase du jour serait « Aujourd'hui, tu as penché vers… ».
- **Le paradoxe.** Plus le joueur s'exprime, moins le jeu le comprend. C'est l'inverse de ce que le porteur cherche, découvrir son système de valeurs (D-084).
- **Le Pas de Côté s'éloigne.** Il demande une réponse qui fait nettement passer une valeur avant l'autre, ce qu'une raison écrite ne fait jamais.

**Les points.** Rien ne change, si la raison écrite vaut « aucune ».

**La promesse.**
- **Montrée au cercle, la raison écrite contredit la première moitié de la promesse.** Un champ « écris ta raison » demande justement « ce que tu penses », avec ses mots. La seconde moitié, « qui a pensé ça », glisse vers « qui écrit comme ça ».
- **Le « pourquoi » libre a déjà été écarté.** La question quotidienne « d'où vient ta conviction » est retirée de la boucle (§10). Un « pourquoi » plus profond rouvre ce §10 et revient au porteur (C-001 ; D-102, point 3).

**Les trois horizons.**
- À 90 secondes : 20 à 40 secondes de frappe, et le clavier.
- À une semaine : moins de cartes « qui et pourquoi ».
- À trois mois : un portrait moins précis chez ceux qui écrivent.

**Le vrai besoin.** Le porteur ne se reconnaît pas dans les quatre raisons. C'est déjà sa demande du 9 octobre (D-034). La parade est en amont :
- de meilleures raisons, attendues et inattendues, de chaque côté (D-034) ;
- dès 30 joueurs, la part de « aucune » comptée texte par texte, pour repérer un texte mal écrit (D-027). Ce compte n'est pas fait tant que les joueurs sont peu nombreux (D-066, point 2 ; D-075).

**Recommandation : A.**

### 1.2 Juridique

**Qualification.**
- **Une raison écrite est une donnée qui révèle une opinion politique** (RGPD, article 9.1), comme le choix d'une raison.
- **Elle est moins contrôlable qu'un choix.** Un texte libre peut contenir :
  - le nom d'un tiers et son opinion supposée (« mon frère vote… »), donc la donnée sensible de quelqu'un qui n'a pas consenti ;
  - des données de santé ;
  - une injure ou une diffamation, envers un proche ou un député (loi du 29 juillet 1881).
- **Des mineurs peuvent écrire et être lus.** Le jeu est ouvert dès 15 ans, en famille (D-076, point 1).

**Qui le lit.**
- **Personne (option B).**
  - Finalité et minimisation (articles 5.1.b et 5.1.c) : défendables seulement si la note sert au joueur, relue dans son historique.
  - Conditions :
    - chiffrée comme les réponses ;
    - jamais lue par l'équipe ;
    - comprise dans « Emporter mes données » et dans « Tout effacer » ;
    - effacée avec le compte ;
    - dite dans « Qui, durée, droits ».
  - Risque faible.
- **Le cercle (option C).**
  - C'est du contenu de joueurs, montré à d'autres.
  - Le porteur devient hébergeur (régime de l'hébergeur de la loi pour la confiance dans l'économie numérique, article 6 dans sa numérotation d'avant la loi de 2024 ; numérotation actuelle non vérifiée). Il doit retirer promptement un contenu manifestement illicite qu'on lui signale.
  - Le règlement européen sur les services numériques (article 16, signalement) s'appliquerait-il à un particulier qui publie un jeu gratuit ? C'est incertain : à trancher par un avocat.
  - Une raison peut aussi trahir son auteur avant 18h, ou trahir la réponse d'un autre.
  - Risque élevé.
- **L'équipe (option D).**
  - C'est un nouvel usage des opinions, hors de la liste fermée (D-042, point 2).
  - D-027 dit « seuls les comptes sont gardés ».
  - La phrase publique « Seul ton cercle les voit » (`reglages.js`, ligne 151) deviendrait fausse.
  - Il faudrait redemander l'accord de tous (D-079, point 2).
  - Seul le porteur pourrait lire : ni les agents (D-048), ni une IA (D-043, point 3).

**Apple, règle 1.2** (texte lu sur le site d'Apple le 23 décembre 2026).
- **Ce qu'Apple exige** de toute application où les joueurs contribuent du contenu :
  - un filtre ;
  - un moyen de signaler, avec des réponses rapides ;
  - un moyen de bloquer ;
  - un contact publié.
- **Ce qui existe aujourd'hui :** le contact, et « Signaler un problème » par e-mail. Pas de filtre, pas de blocage (`docs/etape-6/sortie/juridique.md`, risque 5 : « faible à moyen »).
- **Les notes au relecteur d'Apple** disent : « The only text players write is a nickname […] and a circle name […]. There are no posts, comments, messages ». Avec l'option C, cette phrase deviendrait fausse, et il faudrait construire les trois parades.
- **Le filtre ne pourrait être qu'une liste de mots,** sans IA, donc faible en français.
- **Le blocage, dans un cercle familial de trois à dix personnes, n'a pas de forme simple.**
- **Les signalements arriveraient dans la boîte personnelle du porteur** (D-076, point 4).
- **Pour l'option B,** une note que seul son auteur lit n'est pas, à mon sens, du contenu partagé au sens de la règle 1.2. C'est ma lecture, non vérifiée. La phrase des notes serait à réécrire tout de même.

**Conservation et effacement** (toute option avec texte).
- La même vie que la réponse : gardée tant que le compte existe.
- Effacée par « Tout effacer », à l'effacement du compte, et au bout de 7 jours pour un invité sans compte.
- Comprise dans l'export.
- Chiffrée.
- En cas de fuite, un texte libre est plus grave qu'un choix parmi quatre, parce qu'il identifie davantage. L'obligation de prévenir les joueurs (article 34) devient plus probable.

**Aucune IA ne reçoit de données de joueur.** Cela exclut un filtre intelligent, un classement automatique du texte dans une tension, et toute lecture par les agents de l'équipe.

**Niveau de blocage.**
- A : rien.
- B : à traiter avant sa mise en ligne.
- C : bloquant avant Apple, et à faire relire par un avocat avant de le construire.
- D : demande un nouvel accord de tous les joueurs.

### 1.3 Les options

**A. Garder « Aucune de ces raisons » (recommandée)**
- **Ce que vit le joueur.** Rien ne change. Pour dire qu'un texte manque un argument, il peut passer par Moi › Réglages › Signaler un problème (« Un pseudo, un nom de cercle, une erreur dans un texte : écris-nous. »). C'est un e-mail, hors du jeu, jamais rangé dans la base.
- **Règles et décisions touchées.** Aucune.
- **Risque.** Le besoin du porteur n'a pas de réponse dans le jeu.
- **Coût.** Nul.
- **Avant samedi 26 ?** Oui : il n'y a rien à faire.

**B. Une note que seul le joueur relit**
- **Ce que vit le joueur.** Après « Aucune de ces raisons », un champ facultatif apparaît. Le clavier couvre la moitié de l'écran. La note ne change rien au jeu : pour le cercle et le portrait, la réponse reste « aucune ».
- **Règles et décisions touchées.**
  - Les règles 7 à 19 ne changent pas.
  - La donnée est nouvelle : « Qui, durée, droits », l'export et « Tout effacer » sont à reprendre.
  - L'esprit du §10 et C-001 sont touchés.
  - La phrase des notes à Apple est à réécrire.
- **Risque.** Faible en droit. Côté jeu : l'attente est déçue (« à quoi sert-elle ? »), et la note ne se relit nulle part tant que l'historique de Moi n'existe pas (`moi.js`, en-tête : titres et historique pas encore montrés).
- **Coût.** Quelques jours : base, contrat, écran, export, effacement, historique, textes, relectures. Ordre de grandeur de ma part, à confirmer par Back-end et Front-end.
- **Avant samedi 26 ?** Non, après la sortie.

**C. Une raison écrite que le cercle lit**
- **Ce que vit le joueur.** Il écrit sa raison. Le lendemain, ses proches la lisent sur la carte, sans son nom ; à 18h, avec son nom.
- **Règles et décisions touchées.**
  - La promesse (D-002), donc une décision du porteur (D-102, point 3).
  - Le §10 rouvert (C-001).
  - Les règles 8, 9, 10 et 17 ; D-024.
  - La ligne rouge « aucune mise en scène du désaccord » (§9).
  - Une nouvelle version de la carte d'accord (D-006, D-061).
  - Les notes à Apple.
- **Risque.**
  - Le plus élevé : injures, noms, opinion d'un tiers dévoilée, adolescent lu par ses parents.
  - Refus d'Apple sans filtre ni blocage.
  - Modération à la main par le porteur.
- **Coût.** Une à deux semaines, puis la modération, chaque jour.
- **Avant samedi 26 ?** Non. L'ajouter avant ferait passer le risque Apple de « faible à moyen » à « probable ».

**D. Une « autre raison » proposée à l'équipe**
- **Ce que vit le joueur.** Il écrit l'argument qui manque, puis rien ne revient : un texte n'est jamais resservi.
- **Règles et décisions touchées.**
  - D-042, point 2 ; D-027 ; D-048 ; D-043, point 3 ; D-079, point 2.
  - « Seul ton cercle les voit » deviendrait faux.
  - Une raison doit être un vrai argument de député (règle 7, §2, §8) : la proposition ne peut pas entrer telle quelle.
- **Risque.** Moyen : l'éditeur lit des opinions. La valeur est faible.
- **Coût.** Moyen, plus le temps du porteur.
- **Avant samedi 26 ?** Non, et il faut un nouvel accord de tous les joueurs.

### 1.4 UX : les mots

**Option A : les mots ne changent pas.**
- Bouton : « Aucune de ces raisons ».
- Ligne d'une carte : « aucune des quatre raisons ».
- Raisons :
  - le bouton répond juste à la question de l'écran (« Qu'est-ce qui a le plus pesé ? ») ;
  - il ne promet pas de champ, contrairement à « Autre », qui en ouvre un dans la plupart des formulaires ;
  - le porteur sait qu'on ne peut pas écrire, puisqu'il demande si ce serait possible : rien ne montre que les mots trompent ;
  - pas de ligne d'explication en plus, puisque le porteur demande des écrans plus légers.
- Variante étudiée, non recommandée : « Ma raison n'est pas dans la liste », et sur la carte « une autre raison ». Elle est plus respectueuse sur la carte (« aucune des quatre raisons » peut se lire « sans raison »), mais elle modifierait E10 (D-030), et Game design s'y oppose (voir 1.5).
- **Avec un champ, le bouton « Valider » passerait sous le clavier.** Il faudrait faire défiler, ce qui va contre la demande du porteur que « tout tienne dans l'écran ».

**Option B, si elle est retenue un jour.**
- Le bouton reste « Aucune de ces raisons ».
- Une fois touché, un champ apparaît, étiqueté « Écris-la pour toi (facultatif) ».
- Dessous : « Personne d'autre ne la lira, pas même ton cercle. »
- Dans l'historique : « Ta note : « … » ».

**Option C, pour mémoire.**
- Le bouton devient « Une autre raison ».
- Le champ est étiqueté « Ta raison, en une phrase ».
- Dessous : « Ton cercle la lira demain, sans ton nom. À 18h, il saura qu'elle est de toi. »

**Mesures** (option A) :
- la part de « aucune » par texte, dès 30 joueurs ;
- la durée médiane de l'écran de la raison (D-041).

### 1.5 Désaccords entre les rôles

- **Sur la note privée (B).**
  - Juridique : faisable après la sortie, aux conditions du 1.2, avec un risque faible.
  - Game design : contre. Elle n'a aucun effet dans le jeu, crée une attente déçue, et ramène l'introspection retirée par le §10.
  - UX : contre maintenant, à cause du clavier, du défilement et du rythme de 90 secondes. UX l'accepterait plus tard, une fois l'historique construit.
- **Sur les mots du bouton.** UX a pesé « Ma raison n'est pas dans la liste ». Game design s'oppose à tout libellé qui rend « aucune » plus attirant : chaque « aucune » divise par deux le poids de la réponse dans le portrait et retire la carte de la pioche « qui et pourquoi ». UX garde finalement les mots actuels : il ne reste pas de désaccord.
- **Sur C et D.** Les trois rôles sont contre.

## 2. Les badges

**Présent dans cette version** (vérifié dans le code ; en ligne : `mise-en-ligne` à `38fffe7`).
- **Les titres du dimanche.**
  - Le Devin, Le Mystère, Le Fidèle et la surprise de la semaine sont calculés par `jeu/src/regles/titres.ts` (`titresDuDimanche`).
  - Ils sont figés et écrits par `jeu/src/serveur/routes/revelation.ts`, vers la ligne 270.
  - La révélation du dimanche les annonce (`jeu/public/ecrans/revelation.js` : `ecranTitre`, `ecranSurprise`).
  - Ils s'affichent ensuite sous les visages, dans Le Cercle, jusqu'aux titres suivants (`jeu/src/serveur/routes/cercles.ts`, ligne 270 ; `jeu/public/ecrans/cercles.js`, ligne 442).
  - Il faut au moins trois joueurs dans le cercle. Aucun dimanche n'est encore passé : le premier est le 27 décembre à 18h.

**Absent.**
- **Les badges rares.** Le Sans-Faute et Le Pas de Côté ont leur écran (`ecranBadge`) et leurs mots, et le moteur calcule Le Sans-Faute. Mais le serveur ne les écrit ni ne les sert (en-tête de `revelation.ts`, lignes 25 et 26 ; seuls `devin`, `mystere`, `fidele` et `surprise` sont écrits).
- **Les tempéraments.** Le moteur existe (`jeu/src/regles/temperaments.ts`), mais rien ne remplit la table, et Moi ne les montre pas (`moi.js`, en-tête).
- **Les autres pièces.** Ni la phrase de la semaine, ni « Mes titres », ni les titres passés (`titresPasses: false`).
- « Qui, durée, droits » le dit déjà : « Avec les mises à jour qui les apportent : Le Sans-Faute […], tes tempéraments, ton Pas de Côté ».

**Prévu.**
- Les badges rares, les tempéraments et les titres passés arrivent par mises à jour, dans les deux premières semaines après la sortie (D-075, point 1).
- Le travail sur la version Chrome est pris sur ces mêmes jours : si une mise à jour doit attendre, on le dit au porteur (D-094, point 4).
- Au plus tôt, d'après les règles :
  - Le Sans-Faute : un dimanche, après une semaine entière sans erreur ni passe ;
  - Le Pas de Côté : quand un curseur est net, donc dans plusieurs semaines ;
  - les tempéraments : 56 jours et 20 réponses, donc vers le 21 février 2027.

**À dire au porteur** (trois phrases) :
> Oui pour les titres de la semaine : chaque dimanche à 18h, la révélation annonce Le Devin, Le Mystère, Le Fidèle et la surprise de la semaine, puis ils restent affichés sous les visages dans Le Cercle ; le premier dimanche sera le 27 décembre, si le cercle compte au moins trois joueurs. Les badges rares, Le Sans-Faute et Le Pas de Côté, et les tempéraments, comme Le Pont ou L'Original, ne sont pas encore dans cette version : leurs écrans sont prêts, mais le jeu ne les calcule pas encore. Ils arriveront par une mise à jour dans les deux semaines qui suivent la sortie, et il faut de toute façon jouer longtemps pour les obtenir : une semaine sans erreur pour Le Sans-Faute, plusieurs semaines pour Le Pas de Côté, environ deux mois pour un tempérament.

**Note pour l'orchestrateur.** Le Fidèle demande d'avoir répondu aux sept textes de la semaine (`revelation.ts`, `repondus >= 7`). Si le premier jour du jeu est bien le 22 décembre, la semaine du 27 n'a que six textes : Le Fidèle n'aura probablement pas de titulaire ce dimanche-là. À confirmer par Back-end, et à dire au porteur avant le 27 s'il le faut.

## 3. La question au porteur

À poser après qu'il a dit avoir lu (D-082).

**Faut-il pouvoir écrire sa propre raison ?**
1. **Non, on garde « Aucune de ces raisons » (Recommandé).** Le jeu reste « deviner qui a pensé ça » parmi de vrais arguments de députés, et rien ne change avant l'envoi à Apple.
2. **Oui, une note que vous seul relisez, après la sortie.** Personne d'autre ne la lit, donc le risque est faible ; mais elle ne compte ni pour deviner ni pour le portrait, et il faut d'abord construire l'historique pour la relire.
3. **Oui, une raison écrite que le cercle lit, après la sortie.** Plus vivant, mais on reconnaîtrait ses proches à leur façon d'écrire, la promesse changerait, et Apple exigerait un filtre, des signalements et un blocage.

L'option D n'est pas posée : elle contredit la phrase publique « Seul ton cercle les voit », et elle ne peut rien ajouter au jeu.

## 4. Décisions antérieures touchées

- **Par la recommandation (A) :** aucune.
- **Par les autres options :** celles listées au 1.3.

## 5. Limites

- **Un seul agent a tenu les trois rôles.** Ce sont trois angles, pas trois regards indépendants. Cohérence et le Vérificateur restent dus avant l'envoi au porteur.
- **Je ne suis pas avocat.** Plusieurs points ne sont pas vérifiés :
  - si le règlement européen sur les services numériques s'applique à un particulier qui publie un jeu gratuit ;
  - la numérotation actuelle de la loi pour la confiance dans l'économie numérique ;
  - si Apple traite une note privée comme du contenu de joueurs : c'est ma lecture.
  
  La règle 1.2 d'Apple a été lue à la source le 23 décembre 2026.
- **Les coûts de construction sont mes ordres de grandeur.** Back-end et Front-end ne les ont pas chiffrés.
- **Ce que vérifier avec de vraies personnes :** si « Aucune de ces raisons » est lu comme « Autre », et à quelle fréquence aucune des quatre raisons ne convient.
- **Je n'ai pas consulté la composition réelle du cercle du porteur** (données de joueurs, D-048). Les titres du 27 dépendent de ses trois joueurs.
- **Ce que j'ai lu.** J'ai lu en entier `docs/decisions.md`, `docs/projet.md` et `docs/vision.md`, ainsi que `docs/produit.md`, sections 1 à 7. Je n'ai ouvert ni `jeu/textes/a-ne-pas-ouvrir/` ni `docs/essai/a-ne-pas-ouvrir*/`. Je n'ai rien modifié, commité ni poussé.
