<!-- *Recopié par l'orchestrateur.*, recopié mot pour mot par l'orchestrateur (23 décembre 2026). -->

# Juridique : les droits d'un joueur sans cercle

J'ai lu le code de la branche `claude/elenchos-project-clarification-pov5du` sans rien lancer : `ecran.js`, `ecrans/cercles.js`, `ecrans/reglages.js`, `ecrans/entree.js`, `textes/reglages.js` et `src/serveur/routes/reglages.ts`. J'ai lu aussi les notes au relecteur d'Apple du jeu entier (`docs/etape-6/mots-jeu-entier.md`, partie 11.2).

## 1. Réponse

### Ce qui bloque

**Avant la mise en ligne de « Quitter »**
1. La ligne « Réglages › » sur 5.1, avec les Réglages entiers derrière. Sans elle, celui qui quitte son dernier cercle perd tous ses gestes de droits. Pour effacer son compte, il ne lui reste qu'un détour : créer un cercle. Textes : RGPD, art. 12.2 (faciliter l'exercice des droits), 7.3 (retirer son accord aussi simplement qu'on l'a donné), 17 et 20.
2. Un essai, après « Quitter » : depuis 5.1, « Tout effacer », « Emporter mes données », « Me déconnecter », « Qui, durée, droits » et « Signaler un problème » marchent. D'après le code, aucune route des Réglages ne demande un cercle. Personne ne l'a essayé.

La variante de « Tout effacer ? » est recommandée dans la même version, mais elle ne bloque pas à elle seule (question 3).

**Avant l'envoi à Apple**
1. La même ligne. Les cas 2 et 3 existent même sans « Quitter ». Exemple : un relecteur touche « Créer mon cercle », se connecte, rouvre l'application. Il est sur 5.1, sans aucun moyen de supprimer son compte.
2. Les deux phrases à ajouter aux notes au relecteur (question 2). Les notes actuelles mènent le relecteur droit dans le piège :
   - l'étape 6 lui fait quitter le cercle de démonstration, son seul cercle ;
   - l'étape 7 lui fait ensuite supprimer le compte par « Moi › Réglages › Tout effacer » ;
   - après ce départ, il n'a plus d'onglet Moi.
   Aujourd'hui, il ne trouverait pas la suppression : refus probable au titre de la règle 5.1.1 (v).

Le refus d'une nouvelle carte ne bloque pas l'envoi à Apple : « Tout effacer » y est déjà.

### Question 1 : le chemin

**Oui, il tient mes conditions.** « Tout effacer », « Pseudo » et « Signaler un problème » restent sur le premier écran. « Tes données » garde son nom. Depuis 5.1, il faut deux touchers puis la confirmation pour tout effacer : c'est le chemin le plus court du jeu.

Quatre précisions :
- La ligne dit « Réglages », mot pour mot. Elle ouvre un écran titré « Réglages », avec les mêmes lignes dans le même ordre (sans CERCLES). C'est ce qui rend vrais les chemins écrits (question 2).
- Elle est visible dès l'arrivée sur 5.1, sans toucher au champ. Si le clavier la masque, elle revient dès qu'il se ferme. VoiceOver la trouve.
- « Annuler » de « Tout effacer ? » ramène aux Réglages, puis « Retour » ramène à 5.1.
- Même ligne et même écran dans les trois cas.

Je rejoins UX pour écarter la page réduite : ce serait un second chemin, que les textes ne décriraient pas.

### Question 2 : les chemins qui commencent par « Moi › »

**Rien à changer dans « Qui, durée, droits » ni dans l'écran d'arrêt.**
- Le RGPD n'exige pas qu'on écrive un chemin. Il exige une information exacte et un droit facile à exercer (art. 12.1 et 12.2).
- Pour ce joueur, seul le mot « Moi » manque. La suite, « Réglages › Tout effacer », est sous ses yeux : « Réglages » est l'une des deux choses de son écran, et il lit le texte depuis les Réglages.
- Retirer « Moi › » partout rendrait le chemin moins clair pour presque tous les joueurs.
- Ajouter « sans cercle : … » dans l'« En bref » coûterait une ligne sur un écran mesuré au point près, pour rien.

**Il faut en revanche changer les notes au relecteur.** Les mots exacts, en anglais comme les notes :
- Étape 6, après « cannot join a new one. », ajouter : `With no circle left, the app shows only the "Nomme ton cercle" screen ("Name your circle"), with Réglages at the bottom.`
- Étape 7, à remplacer par : `Account deletion is in Moi › Réglages › Tout effacer ("Delete everything"). With no circle, Réglages is at the bottom of the "Nomme ton cercle" screen. Review accounts and their demo circles are also erased automatically within 30 days.`
- Ces phrases sont à reporter partout où les notes sont recopiées : `sortie/juridique.md` (partie 5), `pas-a-pas-app-store.md`, et l'étape 5 de `sortie/etape3-relecture-apple.md` si une version part avant le jeu entier.

### Question 3 : « Tout effacer ? » sans cercle

**Rien d'obligatoire ne tombe.** L'écran doit dire trois choses :
- **Ce qui part tout de suite.** « Ton compte, tes réponses et tes devinettes » couvre tout. Cela inclut Le Mesuré et Le Tranché s'il les a encore, c'est-à-dire si le point C n'est pas retenu.
- **Ce qui reste.** La ligne des copies de secours reste. La phrase sur le visage et les titres « dans tes cercles » serait fausse pour lui : il croirait que son départ n'a pas tout fait. La ligne du Pas de Côté peut tomber : ce badge est déjà effacé au départ (D-066, point 1).
- **Pour un compte Apple, la ligne d'Apple.** Elle reste.

L'écran « C'est effacé » ne change pas.

Deux conditions :
- La variante se choisit sur ce que rend le serveur (liste des cercles vide), pas sur l'écran d'où l'on vient.
- Si le porteur retient B pour les titres, une ligne est recommandée, sans être obligatoire : « Tes titres passés restent dans les cercles que tu as quittés, sous « un ancien membre ». ». Avec A, la forme construite par défaut, rien à ajouter : ses titres ne lui sont déjà plus rattachés.

### Question 4 : le refus d'une nouvelle carte

Ce joueur garde un compte et ses données. Il garde donc tous ses droits.

**La portabilité doit y être.** Trois raisons :
1. « Qui, durée, droits », qu'il ouvre depuis la carte, lui donne le chemin « Moi › Réglages › Emporter mes données ». Ce chemin lui est fermé.
2. Par e-mail, il devrait prouver que le compte est le sien. Or le jeu ne garde pas son adresse : le droit existe, mais il est presque impossible à exercer.
3. Sans copie possible, la seule sortie est « Tout effacer ». Celui qui veut garder ses données n'a donc qu'une issue : accepter. Un accord obtenu ainsi n'est plus tout à fait libre (art. 7.4 ; lignes directrices 05/2020 du comité européen, de mémoire).

Niveau : bloquant avant la première nouvelle carte servie à des comptes existants. C'est une hypothèse : je ne vois aucune nouvelle carte prévue pour la sortie. La raison écrite sous « Autre », si elle est retenue, en demanderait probablement une.

**Le reste :**
- « Me déconnecter » : recommandé, non bloquant. Sur un téléphone partagé, la personne suivante tombe sur la carte d'un autre compte et pourrait l'accepter à sa place (art. 7.1 : il faut pouvoir montrer que l'accord vient de la personne).
- « Signaler un problème » : pas nécessaire. L'adresse de contact est dans « Qui, durée, droits », ouvert depuis la carte.
- « Qui, durée, droits » : déjà là, par « Retour » puis la carte.

**La forme :**
- **(Recommandé)** La même ligne « Réglages › », sous « Tout effacer », qui reste en lien direct. « Retour » ramène au refus. C'est une seule forme pour les deux défauts, et les chemins écrits deviennent vrais à partir de « Réglages ». « Quitter » peut rester dans CERCLES : c'est un effacement. « Changer » et « Créer » sont à trancher par UX.
- Le seul lien « Emporter mes données ». Plus court, mais c'est un second chemin, toujours sans « Me déconnecter ».

### Question 5 : la suppression du compte chez Apple

Apple, page « Offering account deletion in your app », lue le 23 décembre 2026 :
- « Make the account deletion option easy to find in your app » ;
- « apps that make it unnecessarily difficult […] will not pass review » ;
- l'application « should not require people to […] send an email ».

Règle 5.1.1 (v).

| Cas | Aujourd'hui | Après la réparation |
|---|---|---|
| 1. Après « Quitter » | absent en ligne ; pas tenu sur la branche | tenu |
| 2. Créateur arrêté avant de nommer son cercle | pas tenu, seulement un détour | tenu |
| 3. Compte sans cercle retrouvé | pas tenu, seulement un détour | tenu |
| Refus d'une nouvelle carte | tenu | tenu |

Le détour ne compte pas. Créer un cercle, donc écrire une donnée de plus, pour pouvoir supprimer son compte, c'est « inutilement difficile ». Le comité européen range ce défaut parmi les interfaces trompeuses : il l'appelle l'« impasse » (lignes directrices 03/2022, de mémoire).

Après la réparation, c'est tenu à deux conditions :
- les notes au relecteur sont corrigées ;
- la révocation chez Apple marche depuis 5.1. Elle a besoin de la voie du compte, que `GET /api/reglages` rend sans cercle d'après le code. C'est à essayer.

Dans Chrome, les cas 2 et 3 existent déjà en ligne. Le détour et l'e-mail existent : la correction peut partir avec la prochaine mise à jour, sans mise à jour urgente à part.

## 2. Décisions antérieures touchées

Aucune n'est modifiée.
- **D-115, point 3 : précisé.** Les Réglages s'ouvrent aussi depuis 5.1, et depuis le refus si l'option recommandée est retenue, sans onglets. CERCLES n'y est pas quand le joueur n'a aucun cercle. Mes conditions restent tenues.
- **D-115, point 16 : tenu.** Sa ligne « Ton compte et ton portrait restent » rend la réparation nécessaire : ce qui reste doit pouvoir s'effacer.
- **D-014 (5.1) et l'écran du refus (hors maquettes)** : écarts d'UX, renversables.
- **N14** : une variante. Une ligne dépend du point B, en attente du porteur.
- **Notes au relecteur** : deux phrases, à faire passer par le circuit.
- **Tenues** : D-045 point 1, D-066 point 3, D-079 point 2, D-094 point 3, D-102 point 3, D-112 (sur l'estimation d'UX).

## 3. Limites et doutes

- **Je ne suis pas avocat.** Seule la page d'Apple est lue à la source, aujourd'hui. Le RGPD et les lignes directrices 03/2022 et 05/2020 sont cités de mémoire.
- **La branche lue a encore les Réglages sur une seule page**, d'avant D-115 point 3. Mes réponses valent pour les deux formes.
- **À essayer sur le simulateur avant l'envoi :**
  - le parcours du relecteur : entrer dans la démonstration, quitter, puis tout effacer avec la révocation chez Apple ;
  - « Emporter mes données » depuis 5.1 après « Quitter » ; le fichier doit contenir la marque du départ (D-115, point 13).
- **À tester avec de vraies personnes** : sur 5.1, puis après le refus d'une carte, « Tu veux supprimer ton compte : que touches-tu ? ».
- **À surveiller, hors brief :**
  - Un compte sans cercle garde ses réponses d'entrée, donc des opinions politiques, jusqu'à 12 mois sans ouverture (D-045). C'est discutable pour un créateur arrêté pour de bon sur 5.1. C'est une question pour l'avocat, pas un blocage. Changer ce délai modifierait D-045.
  - D'autres écrans n'offrent pas les Réglages à un compte : la mise à jour obligatoire, et le Mac. Non bloquant : la mise à jour, ou l'iPhone, rend l'accès.

Fichiers cités :
- `docs/etape-6/rapports/droits-sans-cercle-ux.md`
- `docs/etape-6/rapports/reglages-defilement-juridique.md`
- `docs/etape-6/mots-jeu-entier.md` (partie 11.2, étapes 6 et 7)
- `docs/etape-6/sortie/etape3-relecture-apple.md` (étape 5)
- `jeu/public/ecrans/cercles.js` (l. 128 à 156)
- `jeu/public/ecrans/entree.js` (l. 473 à 490)
- `jeu/public/ecrans/reglages.js` (l. 408 à 454, 576 à 591)
- `jeu/src/serveur/routes/reglages.ts`

Sources : [Apple, Offering account deletion in your app](https://developer.apple.com/support/offering-account-deletion-in-your-app/)
