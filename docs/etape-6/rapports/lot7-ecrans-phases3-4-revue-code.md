<!-- *Recopié par l'orchestrateur.*, recopié mot pour mot par l'orchestrateur (24 décembre 2026). -->

# Lot 7 écrans, phases 3 et 4 : la revue de code

Branche `lot-7-ecrans`, de `d0a0603` (exclu) à `e39241c`, dix commits. Rien n'a été commité ni poussé. La copie est propre sur `e39241c`.

## Verdict

**OK avec corrections.**

- Les mots sont exacts, la coupe de « Tes droits » ne change rien, les interrupteurs sont éteints.
- Cinq corrections sont à faire avant l'intégration ou pendant.
- Les deux plus importantes :
  - la phrase « Ton défi s’arrête là » s'affiche à tort après une entrée réussie dont la réponse s'est perdue (reproduit) ;
  - aucun écran n'envoie la marque de la carte refusée, donc la ligne des Réglages serait fausse chaque soir.

## Les vérifications

| Vérification | Résultat |
|---|---|
| Types, configuration du serveur | OK, 0 erreur |
| Types, configuration de l'interface | OK, 0 erreur |
| `controle` | code 0, 10 lignes lues, « Contrôle : OK » |
| `build` | 179 sur 179 |
| Tests de l'interface | 47 sur 47 |
| Suite du navigateur entière, 27 fichiers, d'une traite | 442 sur 443 |
| Socle entier, base jetable au port 55011 | 792 sur 792 |
| Tests des règles (en plus) | 105 sur 105 |

- L'échec du navigateur est `entree.test.ts`, « le joueur inscrit : ni carte… ». Il attend l'écran Rejoindre, qui ne vient pas.
- C'est le test irrégulier que l'auteur a signalé.
  - Relancé seul : 6 passages sur 6.
  - Le fichier entier, sur `e39241c` : 1 échec sur 4.
  - Le fichier entier, avec les trois fichiers d'écran d'avant le lot (`compte.js`, `aujourdhui.js`, `ecrans.js`) : 1 échec sur 7.
- Il échouait donc avant ce lot. Je ne peux pas exclure que le lot l'aggrave un peu : les séries sont trop courtes.
- L'auteur annonce 437 puis 43 tests, en plusieurs passes. Le total est bien 443. Sa suite n'a pas tourné d'une traite après le dernier commit.
- La base jetable est arrêtée et son dossier effacé.

## Les contre-épreuves

Chaque ligne : le code cassé, puis les tests concernés. Chaque fichier a été remis à l'identique.

| Ce que j'ai cassé | Résultat |
|---|---|
| La ligne de la carte sans la condition « interrupteur allumé » | Détecté, 2 échecs |
| La ligne de la carte sans la condition « accord pas à jour » | Détecté, 2 échecs |
| L'interrupteur rendu inactif quand la carte attend | Détecté, 3 échecs |
| La condition « à jour » retirée d'Aujourd'hui | Détecté, 1 échec (le test de Deviner, comme l'auteur le dit) |
| `prendreAvisDuRetour()` ne marque plus la phrase vue | Détecté, 1 échec |
| « Rejoint » n'est plus une fin connue | Détecté, 1 échec |
| « Ce lien ne marche plus » n'est plus une fin connue | Détecté, 1 échec |
| La phrase ne part plus au premier geste | Détecté, 4 échecs |
| La ligne du défi remise sur Deviner | Détecté, 1 échec |
| **L'appel `oublierLeSuiviDuDefi()` retiré de la fin de session** | **Non détecté, 29 sur 29** |
| Point A allumé dans le code | Détecté, 5 échecs, mais par ricochet (voir le point 5) |
| Point C allumé dans le code | Détecté, 8 échecs, dont un test « tel qu'il part » |
| « Seul » sans regarder les autres membres | Détecté, 3 échecs |
| Serveur : un membre sans réponse sort de la liste vue par les autres | Détecté, 1 échec (le test du socle ajouté) |
| Pages allumées avec 10 parties, puis avec 2 | Détecté par le test d'interface |
| **Les mêmes, vues par `build` et par `controle`** | **Non détecté : 179 sur 179, contrôle OK** |
| Pages allumées avec 11 ; éteintes avec 2 | Le test passe, comme attendu |
| Une partie de moins s'ouvre, pages allumées par le test | Détecté, 8 échecs |
| La coupe sans sa marge de 24 px | Détecté, 6 échecs (les six cas) |
| Le retour au sommaire pose la main sur le titre | Détecté, 10 échecs |
| Un signe changé dans le second morceau de « Tes droits » | Détecté, 2 échecs (le test et l'empreinte de la page) |
| La coupe de « Tes droits » déplacée | Détecté |
| La marque : « Elle part » au lieu de « Elle est effacée » | Détecté, 2 échecs |
| `texteVide` : « avec tes réponses » | Détecté, 3 échecs |
| `ligneDefi.arrete` : « Pour entrer » remis | Détecté, 7 échecs |
| `defiArrete.texte` : une virgule en moins | Détecté, 8 échecs |
| `messageCarte` : une apostrophe droite dans le fichier des mots | Non détecté, et sans effet : l'affichage la recourbe toujours |
| **La vraie feuille de style desserrée (marges de 40 px, écart de 30 px)** | **Non détecté par le garde-fou des Réglages** |
| Le garde-fou des Réglages sans le resserrement du lot A | 11 échecs sur 43 |

## Les réponses aux huit points

### 1. Les mots

- Les cinq phrases demandées sont au signe près, apostrophes typographiques comprises.
- Je les ai comparées par programme au texte des rapports d'UX et de Juridique.
- J'ai vérifié de même neuf autres clés : `gardeVide`, `gardeSeulVide`, `invitations`, les deux `dernierTemperament`, `messageAccord`, `messageRefuse`, `donneesJusquAu`, `connexionVoie`, et les deux phrases du navigateur.
- Aucune apostrophe droite dans ces phrases.
- La ligne de la marque est juste après « Ton accord : sa date et la version de la carte. ».

### 2. La 2e ligne de « Tes droits »

- Les deux morceaux font 371 et 219 signes. Recollés d'une espace, ils redonnent la ligne de 591 signes, signe pour signe.
- J'ai comparé tout le texte de « Qui, durée, droits » avant et après les dix commits.
  - Une ligne retirée, trois ajoutées : les deux morceaux et la ligne de la marque.
  - L'ordre du reste est identique. Les onze titres aussi.
- La page /confidentialite se construit à partir de ce seul texte. Son code n'a pas changé. Elle ne change donc que de cela.
- Son empreinte relevée est la bonne : `build` passe.

### 3. La ligne de la carte refusée

- La condition tient dans les deux sens, tant que l'interrupteur est à l'écran.
- Elle n'est jamais avec la ligne d'accord. La ligne d'accord demande un interrupteur éteint, celle-ci un interrupteur allumé.
- L'interrupteur reste actif : un toucher l'éteint et la ligne part.
- Quand l'iPhone ou Chrome a refusé les notifications, ni l'interrupteur ni la ligne ne s'affichent. La phrase du refus prend la place. UX l'avait accepté.

**Les états où elle ment :**
- **Toujours, tant que la marque n'est pas envoyée.** La règle dit que la marque se pose quand la carte est montrée, par un appel de l'écran. Aucun écran de cette branche ne fait cet appel. Je ne l'ai pas trouvé non plus dans les écrans de la branche du serveur que j'ai pu lire. Sans marque, le message part, et la ligne dit le contraire.
- Si l'envoi de la marque échoue un soir (déjà relevé par UX).
- Si le joueur a accepté la carte sur un autre appareil : la ligne reste jusqu'à ce que l'état soit relu.

### 4. « Ton défi s’arrête là »

- Je n'ai trouvé aucun double affichage. La ligne du défi et la phrase s'excluent. Prise par Deviner, la phrase ne revient pas.
- La condition « à jour » fait son travail. Sans elle, le test de Deviner échoue.
- Une seule demande d'Aujourd'hui est gardée à la fois, la dernière. Je n'ai pas trouvé de course qui montre la phrase sur l'ancienne étape.

**Les faux positifs, au-delà de celui de l'auteur :**
- **La réponse de « Rejoindre » perdue en route. Reproduit.**
  - Le serveur fait entrer le joueur. La réponse n'arrive pas. L'écran dit « Pas encore envoyé ».
  - Le joueur retouche « Rejoindre ». Le serveur répond que l'étape est incorrecte, puisqu'il n'y a plus de défi.
  - L'écran prend cela pour un arrêt. Aujourd'hui revient avec « Ton défi s’arrête là. Il faudra une nouvelle invitation. ».
  - Le joueur vient d'entrer dans le cercle, et on lui dit le contraire.
  - J'ai joué ce cas avec un répondeur qui suit le code du vrai serveur. Je ne l'ai pas joué contre le vrai serveur.
- Deux fenêtres du même téléphone, l'icône et un onglet de Chrome. C'est le cas de l'auteur, sans second appareil.

**Les phrases perdues :**
- L'application relancée (dit par l'auteur).
- Un nouveau défi arrive avant que la phrase soit montrée : elle est effacée. C'est voulu et testé.
- Une fin « connue » notée sans défi suivi. Les marques « fin connue » et « ouvert » ne s'usent qu'au départ d'un défi suivi. Si elles sont posées alors qu'Aujourd'hui n'a jamais vu ce défi, elles restent armées. Le défi suivant qui s'arrête serait alors muet. Lu dans le code. Une sonde, sur le chemin du lien direct, montre bien « défi non suivi » à l'arrivée sur Rejoindre, mais avec un répondeur de test qui n'est pas fidèle sur ce point. À vérifier avec le vrai serveur.
- Si Aujourd'hui ne se recharge pas (réseau coupé), la phrase attend. Elle n'est pas perdue.

### 5. « Quitter » derrière les points A et C

- Les deux réglages valent faux. Ce sont des constantes. Rien ne les change en cours de route : ni adresse, ni mémoire du téléphone, ni réponse du serveur.
- Les allumer par une retouche du code fait échouer des tests.
  - Pour C, un test « tel qu'il part » échoue directement.
  - Pour A, les seuls échecs viennent des tests qui allument A eux-mêmes et ne trouvent plus la ligne à remplacer. Aucun test ne dit « A est éteint ».
- Les membres en pause comptent. « Seul » lit la liste entière du cercle, et le serveur ne filtre pas la pause.
- Le test du socle ajouté est bon. Il vérifie d'abord que Hans est en pause (trois actifs sur quatre). Il lit la liste vue par un autre membre et par Hans lui-même. Il échoue si le serveur retire un membre de la liste.
- La course relevée par Juridique n'est pas construite. L'auteur le dit.

### 6. Les mesures et les garde-fous

**Mes mesures confirment le tableau de la partie 3, à 1 px près.** À 360 × 640, budget de 552 px :

| Contenu | État | Branche | Lot A |
|---|---|---|---|
| Ordinaire | Repos | 522 (30) | 478 (74) |
| Ordinaire | Refus | 571 (−19) | 527 (25) |
| Ordinaire | 5 secondes | 591 (−39) | 543 (9) |
| Pire cas | Repos | 608 (−56) | 564 (−12) |
| Pire cas | Refus | 657 (−105) | 613 (−61) |
| Pire cas | 5 secondes | 676 (−124) | 628 (−76) |

- Chrome à 375 × 667, pire cas avec la ligne des 5 secondes : −47 sur la branche, −19 avec le lot A. Confirmé.
- iPhone SE, avec le lot A : 11 px de reste à trois cercles de 40, 15 px au refus. Confirmé.
- Le garde-fou mesure bien ce qu'il dit : la hauteur du contenu contre la hauteur visible moins 24 px.
- Les règles posées par le test sont celles du commit `b7c29d4` du lot A, pour le corps de l'écran. Je n'ai pas lu les commits suivants du lot A.

**Un garde-fou peut passer alors que la vraie page défile. Oui, de deux façons.**
- Le garde-fou des Réglages pose lui-même les marges et l'écart du corps. Il ne voit donc plus ceux de la vraie feuille. Je les ai portés à 40 et 30 px : le garde-fou passe encore.
- Sur la branche telle qu'elle est, sans le lot A, 11 cas sur 43 sortent du budget. Certains défilent pour de bon :
  - à 360 × 640, le contenu ordinaire avec la ligne des 5 secondes défile de 15 px ;
  - le pire cas y défile de 32 à 100 px ;
  - dans Chrome à 375 × 667, le pire cas avec la ligne des 5 secondes défile de 23 px.
- Avec le lot A, trois états défilent encore à 360 × 640, dans le pire cas : le refus (37 px), la ligne des 5 secondes (52 px), l'accord jamais demandé (5 px). Ils n'ont pas de garde-fou. L'auteur les donne dans son tableau.
- Le garde-fou de « Quitter » et celui de la ligne de la carte mesurent la vraie feuille. Ils n'ont pas ce défaut.

### 7. La forme en pages

- `QDD_EN_PAGES` vaut faux.
- Le test d'interface échoue si la forme est allumée avec 10 ou 2 parties. Il passe avec 11.
- **Mais `build` et `controle` passent dans ce cas.** Le test ne protège que si la suite de l'interface tourne avant une mise en ligne.
- `n6-prevu.ts` ne peut pas fuir. Il est sous les tests. Aucun fichier du produit, du serveur ou des outils ne le cite. Il lit le fichier des mots et n'écrit rien. Les remplacements se font en mémoire, dans le harnais.
- **Il est périmé depuis la phase 4.** Voir le constat 5.

### 8. Ce que l'auteur n'a pas vu

- Le faux positif de la réponse perdue (constat 1).
- La marque que personne n'envoie (constat 2).
- Le branchement de l'oubli du suivi, sans test (constat 4).
- Le texte prévu qui porte la marque deux fois (constat 5).
- Les marques armées sans défi suivi (constat 6).
- `build` qui laisse passer la forme en pages incomplète (constat 7).

## Les constats

### Bloquant

Aucun. Rien de ce lot n'est en ligne, et les formes nouvelles sont derrière leurs réglages.

### À corriger

**1. La phrase du défi arrêté après une entrée réussie.**
- Lieu : `ecrans/compte.js`, `rejoindre` et `finirRejoindre`.
- Ce qui arrive : une réponse perdue, puis un second toucher, et le joueur entré lit « Il faudra une nouvelle invitation. ». Reproduit.
- Correction proposée : après un envoi resté sans réponse, un refus « étape incorrecte » ne vaut pas arrêt. La fin est inconnue : ne rien dire. Mieux vaut un silence qu'une phrase fausse. La correction durable est celle que l'auteur nomme : le serveur dit pourquoi le défi part. Ajouter le test.

**2. La marque de la carte refusée n'est envoyée par aucun écran.**
- Lieu : `ecrans/entree.js`, l'affichage de la carte pour un compte dont l'accord n'est plus à jour.
- Ce qui arrive : la ligne « Aucun message du jeu… » s'affiche, et le message part quand même.
- Correction proposée : à l'intégration avec le serveur, envoyer la marque quand la carte s'affiche, avec un test. Ne pas servir de nouvelle carte avant. C'est le niveau que Juridique avait fixé.

**3. Le garde-fou des Réglages ne voit pas la vraie feuille.**
- Lieu : `reglages-tiennent.test.ts`, `LOT_A`.
- Ce qui arrive : il passe quelle que soit la marge du corps dans la feuille. Sans `LOT_A`, 11 cas sur 43 échouent.
- Correction proposée : retirer `LOT_A` dans le commit même qui apporte le lot A. D'ici là, ajouter une vérification qui échoue dès que la feuille porte déjà ces règles, pour forcer ce retrait. Ne pas écrire « les Réglages tiennent » pour cette branche seule.

**4. L'oubli du suivi à la fin de la session n'est pas prouvé.**
- Lieu : `ecrans.js`, `oublierLaSession` ; `defi-qui-s-arrete.test.ts`, dernier test.
- Ce qui arrive : le test appelle la fonction lui-même. L'appel retiré du code, tout passe. La phrase due passerait alors à la personne suivante sur le même téléphone.
- Correction proposée : le test se déconnecte pour de bon. Son répondeur sait déjà le faire.

**5. Le texte prévu porte la marque deux fois.**
- Lieu : `tests/navigateur/n6-prevu.ts`, le troisième remplacement.
- Ce qui arrive : il ajoute l'ancienne phrase de la marque après « Ton accord ». La phase 4 a construit la nouvelle au même endroit. Le « texte prévu » compte 77 lignes et dit deux fois la même chose, dont une fois « le message de 18h » seul.
- Correction proposée : retirer ce remplacement (11 au lieu de 12), corriger l'en-tête et le compte attendu. Les totaux d'écrans de la phase 3 avec le texte prévu sont à relever de nouveau avant d'être cités.

### Remarques

**6. Les marques « fin connue » et « ouvert » peuvent rester armées.**
- Lieu : `ecrans/compte.js`, `finirRejoindre` et `suivreLeDefi`.
- Ce qui arrive : posées sans défi suivi, elles s'appliquent au défi suivant. « Fin connue » le rendrait muet. « Ouvert » enverrait la phrase à Deviner au lieu de Répondre.
- Correction proposée : ne les poser que si un défi est suivi, ou les effacer quand l'état n'a pas de défi et qu'aucun n'est suivi.

**7. `build` n'arrête ni la forme en pages incomplète, ni un point A ou C allumé.**
- Ce qui arrive : la protection tient aux suites de l'interface et du navigateur, que l'installation ne lance pas.
- Correction proposée : un test sans base, ou une règle du contrôle, qui lit les trois réglages. Et un test direct « A et C sont éteints tant que le porteur n'a pas répondu ».

**8. Le test d'entrée irrégulier touche Rejoindre.** Il échouait avant ce lot. À stabiliser avant l'intégration, puisque ce lot change ce chemin.

**9. Le refus dans Chrome garde la phrase d'avant, en taille normale.** Le code porte « À REVOIR ». C'est lui qui pèse le plus à 360 × 640 (93 px).

**10. Les états qui défilent encore avec le lot A** (point 6) sont des exceptions à la règle de non-défilement. Elles vont à UX, puis au porteur si aucune coupe ne suffit.

**11. « Dernier cercle » se lit sur les Réglages déjà chargés.** Un cercle créé ailleurs entre-temps fausserait la ligne. Ce défaut existait avant le lot.

## Ce qui n'a pas été vérifié

- Rien sur un vrai iPhone ni sur un vrai Android. Tout est mesuré dans Chromium.
- Les cas négatifs de « Quitter » à 360 × 640 (−36, −12, −13). Je n'ai refait que les mesures de la page principale.
- Les restes annoncés pour la ligne de la carte (32 à 99 px). Leurs tests passent aux trois tailles gardées, sur la vraie feuille. Je n'ai pas relevé les chiffres moi-même, ni le 360 × 640.
- Les variantes de Chrome depuis l'icône : elles ne sont pas dans la copie.
- Les tableaux d'écrans de la phase 3, partie par partie. J'ai vérifié que la coupe garde sa marge par contre-épreuve, pas chaque chiffre.
- Le contraste de « 1 sur 3 » : son test passe, je n'ai pas refait la mesure.
- Le faux positif du constat 1 contre le vrai serveur. Le constat 6 avec le vrai serveur.
- Les commits du lot A après `b7c29d4`.
- Le texte de la partie 10.1 du fichier des mots, que `n6-prevu.ts` dit recopier : je ne l'ai pas comparé.
- VoiceOver et TalkBack eux-mêmes : seuls les attributs sont testés.

## Migration : non

Le lot ne touche ni au serveur ni à la base. Deux tests du socle changent : un test ajouté et une empreinte relevée.
