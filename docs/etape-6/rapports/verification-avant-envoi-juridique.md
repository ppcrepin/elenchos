<!-- Juridique, la vérification avant l'envoi du mardi 29, recopié mot pour mot par l'orchestrateur (28 décembre 2026). -->

# La vérification avant l'envoi du mardi 29 : Juridique

**En une ligne.** Rien de bloquant. Trois points sont tenus avec réserve, et le quatrième (« Assemblée ») est tenu au sens de D-180 mais pas à la lettre de votre brief. La réserve commune : j'ai lu l'arbre de travail (`2d9b922d`), pas `ff139639`. Je n'ai rien écrit ni lancé.

## 1. Le manifeste de confidentialité dit cinq types : tenu avec réserve

**Preuve.** `jeu/ios/App/App/PrivacyInfo.xcprivacy`, lignes 33 à 96, porte cinq entrées :

| Type | Finalités | Lié | Pistage |
|---|---|---|---|
| UserID (l. 37) | App Functionality | oui | non |
| SensitiveInfo (l. 49) | App Functionality | oui | non |
| GameplayContent (l. 61) | App Functionality | oui | non |
| DeviceID (l. 73) | App Functionality | oui | non |
| ProductInteraction (l. 85) | App Functionality, Analytics | oui | non |

- Aucune adresse e-mail et aucun diagnostic. `NSPrivacyTracking` est à `false`, sans domaine de pistage.
- C'est le tableau de `docs/etape-6/sortie/fiche-app-store-technique.md`, lignes 63 à 69, ligne pour ligne.
- Le manifeste de l'extension (`jeu/ios/App/Reception/PrivacyInfo.xcprivacy`) ne déclare que ProductInteraction, avec les deux mêmes finalités. Il est cohérent avec le premier.

**Réserves.**
- **Le commit.** Trente commits suivent `ff139639` dans `.git/logs/HEAD` (lignes 471 à 500). Leurs messages parlent de documents, mais je n'ai pas pu comparer les arbres. À lancer avant « Tout est prêt » : `git diff --quiet ff139639 HEAD -- jeu/ios jeu/public/textes jeu/web/textes-web.js jeu/src/serveur/pages.ts`.
- **L'e-mail.** « Cinq types » suppose la connexion par e-mail éteinte en ligne (D-147). C'est un réglage chez Scalingo, que je ne vois pas.
- **Les journaux du routeur.** L'étiquette suppose qu'ils sont éteints (D-163). C'est la tâche 3 du plan de mardi : sa phrase de fin doit être reçue avant « Tout est prêt ».

**Correction.** Aucune.

## 2. Les notes ne reprennent pas l'ancienne phrase sur la trace de l'hébergeur : tenu

**Preuve.** J'ai lu les quatre copies de la version A :
- `docs/etape-6/sortie/juridique.md`, 5.1, lignes 467 à 487 (la référence) ;
- `docs/etape-6/sortie/etape3-relecture-apple.md`, texte C, lignes 169 à 189 ;
- `docs/etape-6/pas-a-pas-app-store.md`, 4.5 i, lignes 415 à 435 ;
- `docs/etape-6/mots-jeu-entier.md`, 11.2, lignes 760 à 780.

Ce que j'y trouve :
- Aucune ne parle de l'hébergeur, d'un journal ni d'une adresse internet. Le seul mot sur l'hébergement est « stored encrypted in France », qui est exact.
- « or shared » est retiré partout (D-179 point 1). Chaque copie dit « Answers are never sold, never used for advertising, […] ».
- Les quatre copies sont identiques à l'œil.
- C'est bien la version A : l'étape 7 finit par « Review accounts and their demo circles are also erased automatically after 30 days. »

**Réserves.**
- **La migration 0022.** Sa présence dans `ff139639` est le constat de Back-end (D-190 point 6 bis, « lu dans git »). Je ne l'ai pas refait.
- **La taille.** Les 3 917 octets sont toujours une soustraction à la main (`sortie/juridique.md`, l. 465, « à refaire par le script »). La marge est de 83 octets : le script doit recompter avant le collage.
- **Trois phrases dépendent encore des gestes de mardi** (pas-à-pas, l. 437) :
  - « An attached video shows steps 6 and 7, with a Google account. » part si la vidéo n'est pas jointe ;
  - « Open in Elenchos » dépend de l'essai de la tâche 6 ;
  - « on iPad it runs in iPhone compatibility mode » suppose un essai sur un vrai iPad, que le plan rend facultatif.
- **Si aucun iPad n'est essayé**, je recommande de retirer la phrase, comme le 23 décembre :
  - avant : `The app is in French and designed for iPhone; on iPad it runs in iPhone compatibility mode.`
  - après : `The app is in French and designed for iPhone.`
  - à reporter dans les quatre copies.

## 3. D-175 point 2, la relecture des notes contre la page : refaite aujourd'hui, tenu avec réserve

**Fallait-il la refaire ? Oui, mais pas pour la raison du brief.**
- La partie « Si tu joues dans un navigateur » était déjà dans ma relecture du 27 (rapport, partie 1 : « plus la douzième partie »). Elle n'a donc pas été gagnée depuis.
- Ce qui a changé depuis : un mot des notes, « or shared », retiré sur ma propre correction C1.
- D-180 a changé des mots du jeu, mais pas « Qui, durée, droits » ni `/confidentialite` (D-180 point 3).

**Ce que j'ai relu.** Les notes (version A) contre `jeu/public/textes/reglages.js`, `n6`, lignes 247 à 418. **Aucun écart.**
- « never sold » répond à « Personne ne les vend » (l. 250) et à « ni vendues, ni louées » (l. 278). Il ne contredit plus « ou si la loi nous y oblige. On ne donne alors que ce qui est demandé. » (l. 322).
- « never sent to any AI service » répond aux lignes 250 et 388.
- « stored encrypted in France » répond aux lignes 292 et 379.
- « Sign in with Apple (Google is also offered) » répond à la ligne 385.
- Le cercle inventé du relecteur répond à la ligne 387.
- « closing it still erases everything » répond à la ligne 362.
- Les notes décrivent encore juste l'application après D-180 : chaque texte de la version 1.0 vient de l'Assemblée, et la révélation de 18h nomme toujours le vrai vote.
- Les réponses préparées A, B et C (`docs/etape-6/sortie/reponses-apple-navigateur.md`) restent justes. La C vaut, car la 28 embarque les lignes de D-163 (`reglages.js`, l. 322, 350, 380 et 381).

**Réserves.**
- La comparaison avec le 27 est une relecture, pas un diff. À lancer : `git diff --stat 9d8469f9 ff139639 -- jeu/public/textes/reglages.js jeu/web/textes-web.js`. Ajuster le premier commit à celui que j'ai lu le 27 ; attendu : rien dans `n6` ni dans `WEB.n6`.
- Je n'ai pas relu aujourd'hui la seconde ligne de `WEB.n6.ajouts` (le message par Google).
- Dans la réponse A, « by invitation link only » reste à confirmer par Back-end (même fichier, l. 7).

## 4. « Assemblée » dans ce qui part à Apple : tenu au sens de D-180 et D-183, non tenu à la lettre du brief

D-180 ne dit pas « plus nulle part ». Il retire le mot de ce qui présente le jeu et le garde là où il dit un fait (point 1). Son point 3 garde les notes au mot près, les mots-clés et deux mentions dans la description. D-183 point 1 valide ces mots « tels quels ».

| Ce qui part | État | Preuve |
|---|---|---|
| Les quatre captures | Le mot n'y est pas | Images vues dans `docs/etape-6/sortie/captures/`. La 1 porte « UNE VRAIE PROPOSITION · AUTEUR MASQUÉ » et « Chaque jour, une vraie proposition politique. ». La 3 ne montre pas le titre de 18h. |
| Texte promotionnel, sous-titre, légendes | Le mot n'y est pas | `fiche-app-store-textes.md`, l. 47, 57, 127 à 130 |
| Description | **Deux fois**, dans « BON À SAVOIR » | l. 82 : la source des données et « Elenchos n'est pas lié à l'Assemblée nationale. » Gardées exprès (D-180 points 2 et 3). |
| Mots-clés | **« assemblée,nationale »** | l. 104. Gardés par D-180 point 3, invisibles sur la page. |
| Notes au relecteur | **Deux fois** | « voted on by the French National Assembly » et « the Assembly's vote » (`sortie/juridique.md`, l. 469). Gardées au mot près par D-180 point 3. |

**Mon avis.**
- **Description : garder.** La phrase de source répond à l'obligation de citer les données publiques (licence, de mémoire). L'autre écarte la confusion avec l'institution.
- **Notes : garder.** Apple doit lire ce que l'application montre.
- **Mots-clés : le seul point faible.** Ils ne disent pas un fait. Ils font trouver le jeu, donc ils le présentent. D-180 note « dit au porteur ». Je n'ai pas trouvé la trace qu'il l'ait lu en clair.

**Si le porteur veut zéro mot de présentation**, la correction des mots-clés, mot pour mot :
- avant : `jeu,quotidien,famille,amis,cercle,loi,assemblée,nationale,parlement,débat,quiz,devinette,défi`
- après : `jeu,quotidien,famille,amis,cercle,loi,parlement,débat,quiz,devinette,défi`
- 20 caractères de moins. À reporter dans le pas-à-pas 4.5.
- Elle modifie D-180 point 3. Elle revient au porteur, car elle touche la fiche (D-102 point 3).

**La question, si vous la posez.** « Les mots-clés de recherche, invisibles sur la page, contiennent "assemblée" et "nationale" : on les garde ? »
1. **Les retirer (Recommandé)** : c'est votre consigne, et ils ne disent aucun fait.
2. **Les garder** : ils aident qui cherche « assemblée nationale » à trouver le jeu.

**Mineur, sans effet sur l'envoi.** Trois passages décrivent encore des branches tombées depuis D-183 :
- `fiche-app-store-textes.md`, l. 13 (« Si le porteur garde les anciens mots… ») ;
- `fiche-app-store-textes.md`, l. 132 (« elles sont à refaire ») ;
- `fiche-app-store-technique.md`, l. 83 (« si la version du lundi partait sans ces mots… »).

## Décisions antérieures touchées

- **D-163** (précisé le 27 décembre, « À vérifier le jour de l'envoi ») : appliquée, points 1 et 2.
- **D-175 point 2 et D-179** : la relecture est refaite. Celle-ci vaut pour mardi, sauf mot changé d'ici l'envoi.
- **D-180 point 3** : non modifiée. Seul le retrait facultatif des deux mots-clés la modifierait, sur décision du porteur.
- **D-143 et D-117 point 4 d** : non modifiées. La phrase de l'iPad ne part que si aucun iPad n'est essayé, dans les quatre copies.

## Limites

- **Je n'ai pas lu `ff139639`.** L'arbre de travail est à `2d9b922d`, et `.git/refs/remotes/origin/mise-en-ligne` vaut bien `ff139639`. Sans commande, je ne peux pas prouver que `jeu/` est identique entre les deux. Les deux `git diff` ci-dessus lèvent ce doute.
- **Je n'ai ouvert ni l'application 28 ni App Store Connect.** Le manifeste embarqué dans la 28 est supposé être celui du dépôt à `ff139639`. Ce que le porteur a coché dans « App Privacy » n'est pas vu : sa page doit porter les cinq lignes du tableau, avec « Analytics » sur Product Interaction seulement.
- **La page en ligne n'est pas vue.** Je m'appuie sur le « La page : la partie y est. » du porteur (D-188 point 11).
- **Les quatre copies des notes sont comparées à l'œil**, et les octets ne sont pas recomptés.
- **Les captures sont celles du dépôt.** Leur identité à l'octet avec la version en ligne est le constat de l'orchestrateur (D-190 point 5). Je n'ai pas ouvert les écrans bruts de `captures/ecrans/`.
- **Je n'ai pas lu en entier `docs/decisions.md` ni `docs/projet.md`**, faute de temps : seulement D-163, D-175, D-179, D-180, D-182, D-183 et D-188 à D-190. Cohérence doit vérifier qu'aucune autre décision ne touche ces constats.
- **Les règles d'Apple et la licence des données de l'Assemblée sont citées de mémoire**, non relues à la source aujourd'hui. Ceci n'est pas un avis d'avocat.
- **Rien n'est testé avec de vraies personnes.** La seule épreuve réelle est la relecture d'Apple.
