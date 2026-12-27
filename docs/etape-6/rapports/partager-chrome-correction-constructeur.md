<!-- Rapport du constructeur (Front-end), recopié mot pour mot par l'orchestrateur (27 décembre 2026). -->

# Chrome pour d'autres proches : la correction du texte des données, le rapport du constructeur

Les deux gestes de Juridique sont faits et commités. Aucun mot de `REGLAGES.n6` ne change : `public/textes/reglages.js` n'est pas modifié. Le titre de la nouvelle partie ne nomme pas Android. Juridique doit encore valider ce titre.

## Branche et commit

- Branche `worktree-agent-a726d8010a191762b`, commit `41514cf0`, dans le worktree. Rien n'est poussé ; `main` et `mise-en-ligne` ne sont pas touchées.
- **Migration : non.** Aucune table et aucun calcul du portrait ne sont touchés.

## Fichiers changés

- **`jeu/web/textes-web.js`**
  - `WEB.pages.confidentialite = { titre: 'Dans un navigateur' }`, nouveau mot.
  - `WEB.n6.retirer`, nouvelle liste de trois lignes, chacune repérée par sa partie et par son début.
  - Commentaires mis à jour. L'ancien « à /confidentialite, le texte ne change pas » est corrigé.
- **`jeu/src/serveur/pages.ts`**
  - `lireLesMotsDuNavigateur` lit aussi le titre et les lignes de `WEB.n6.ajouts`, et les vérifie. Un mot manquant fait lever une erreur, et le jeu démarre alors comme réglage éteint, comme avant.
  - `pageConfidentialite(m, blancs, web = null)` ajoute une douzième partie après les onze, avec le même balisage (`<section class="partie">`, `<h2>`, `<p>`).
  - `creerPages` ne la passe que si `porteWeb` est vrai. Réglage éteint, la page est la même octet pour octet : l'empreinte relevée dans `tests/socle/porte-web-eteinte-sans-base.test.ts` est **inchangée**, je n'y ai pas touché.
- **`jeu/public/ecrans/reglages.js`**
  - `partiesDeN6(true)` saute les lignes de `WEB.n6.retirer`.
  - Sur l'iPhone, rien ne change : la fonction rend `R.n6.sections` avant de lire `WEB`.
- **`jeu/CONTRAT.md`** (C10) : un paragraphe sur `/confidentialite` quand la version Chrome est allumée, et sur `WEB.n6.retirer`.
- **Tests**
  - `tests/socle/porte-web-sans-base.test.ts` :
    - `/confidentialite` est retiré de la boucle « les autres pages ne changent pas ».
    - Nouveau test : la page allumée est exactement la page d'avant plus cette partie, insérée avant `</main>`. Statut, type et règle de chargement sont les mêmes. Les deux lignes y sont mot pour mot, et la partie ne contient pas « android ». En ligne sans les blancs, la page répond 503.
  - `tests/interface/textes.test.ts`, test « N6 dans un navigateur » réécrit :
    - chaque ligne de `retirer` correspond à une seule ligne de N6, dans sa partie. Si l'iPhone change la sienne, le test échoue au lieu de la laisser repasser en silence ;
    - plus rien dans le navigateur ne parle du Mac, de l'App Store ni de « Quand Apple vérifie » ;
    - total : 3 lignes en moins, 2 en plus ;
    - le titre ne nomme pas Android.
  - `tests/navigateur/droits-pages.test.ts` : l'aide `versLeNavigateur` applique `retirer`.
  - `tests/navigateur/porte-web-serveur.test.ts` : nouvelle vérification que « sur un mac », « app store » et « quand apple vérifie » sont absents.

## Les mots exacts

**Ajouté sur `/confidentialite`, seulement quand la version Chrome est allumée**, en dernière partie :
- Titre, nouveau, proposé par Front-end : « Dans un navigateur »
- Deux lignes, déjà dans `WEB.n6.ajouts`, reprises mot pour mot :
  - « Ton navigateur garde un jeton de connexion : un code qui te reconnaît, pour que tu n'aies pas à te reconnecter. « Me déconnecter » et « Tout effacer » l'effacent. Il garde aussi deux marques : l'une pour ne te proposer l'icône qu'une fois, l'autre pour savoir si le message de 18h peut arriver ici. Pendant une connexion avec Google, il garde dix minutes au plus de quoi la finir. »
  - « Dans un navigateur, le message de 18h passe par Google, qui achemine les messages de Chrome. Ce qui t'arrive ainsi est chiffré : Google ne peut pas le lire. Il voit seulement qu'un message d'Elenchos arrive, et quand. »
- Avant : rien. La page s'arrêtait après « Mentions légales ».

**Retiré dans le navigateur seulement** (dans les Réglages et dans la feuille de la carte d'accord) ; ces lignes restent sur l'iPhone et sur `/confidentialite`. Numéros de ligne vérifiés :
- l. 331, « Ce qu'on compte » : « Sur un Mac, où le jeu ne s'ouvre pas, l'application compte seulement qu'elle a été ouverte, sans rien garder de la personne. »
- l. 383, « Où, et chez qui » : « Elenchos s'installe depuis l'App Store. Comme pour toute application, Apple sait que tu l'as téléchargée. Il donne à {prenom} des chiffres d'ensemble, sans nom : […] l'utilisation et les plantages. »
- l. 387, « Où, et chez qui » : « Quand Apple vérifie une version du jeu, la personne de chez Apple joue dans un cercle inventé, avec des membres et des réponses inventés : elle ne voit jamais un vrai cercle. »

**Gardé** : l. 259, « Ce texte est aussi publié sur le site d'Elenchos : c'est la politique de confidentialité du jeu. » Elle reste dans le navigateur et devient vraie grâce à la partie ajoutée au site.

Le mot « Assemblée » n'est pas touché ; `WEB.pages.description` le porte toujours.

## Tests lancés

- `node --test tests/socle/*-sans-base.test.ts tests/regles/*.test.ts tests/interface/*.test.ts` : 497 tests, 497 réussis, 0 échec. Sortie dans `(scratchpad) frontend-chrome-tests.txt`.
- `npx tsc -p tsconfig.json`, `npx tsc -p tsconfig.interface.json`, puis `npm run -s controle` : code 0, « Contrôle : OK ». Sortie dans `(scratchpad) frontend-chrome-controle.txt`.
- Dans Chromium, `tests/navigateur/droits-pages.test.ts` filtré sur « les onze parties, le texte construit » : 13 réussis sur 13, dont les quatre cas « lignes du navigateur ». La page la plus haute garde 26 px de marge. Sortie dans `(scratchpad) frontend-droits-pages-nav.txt`.
- Contre-épreuves, faites puis défaites :
  - sans la partie ajoutée, le nouveau test de la page échoue ;
  - sans la ligne `retirer` dans `partiesDeN6`, le test de l'interface échoue ;
  - avec le titre « Dans Chrome, sur Android », deux tests échouent, dont la règle déjà en place « la porte web : aucun mot affiché ne nomme Android ».
- Non lancé : `tests/navigateur/porte-web-serveur.test.ts`, qui demande une base d'essai. Il passe seulement la vérification des types.
- Pour lancer les tests, j'ai mis un lien vers `node_modules` du dépôt principal. Il est retiré, et le worktree est propre.

## La règle 2.3.10 (aucun mot ne nomme Android)

- **La partie construite ne nomme pas Android.** Le titre est « Dans un navigateur ». Les deux lignes nomment Chrome et Google ; Google est déjà nommé sur la page pour la connexion. Je lis Chrome comme un navigateur, qui existe aussi sur iPhone, et non comme une « autre plateforme ». C'est une lecture, pas un avis juridique.
- **La forme de Juridique, « Dans Chrome, sur Android », nommerait Android** dans la politique de confidentialité que lit Apple. Elle casserait aussi la règle de `textes-web.js` (« Aucun mot ne nomme Android ») et le test qui la tient.
- **Autres formes possibles sans Android** : « Si tu joues dans un navigateur » (plus explicite pour un lecteur sur iPhone, que la partie ne concerne pas) ou « Dans Chrome ».
- **Je ne tranche pas.** Le choix revient à Juridique, puis à UX pour les mots. Changer le titre se fait en un mot, dans `WEB.pages.confidentialite.titre`.

## À savoir avant la mise en ligne

- **La version Chrome est allumée en ligne.** Dès que ce code est en ligne, la page publique change. Juridique demande qu'elle ne bouge pas pendant la relecture d'Apple : la mise en ligne doit donc venir avant l'envoi à Apple, ou après sa réponse.
- **Comme à chaque mise en ligne qui touche l'interface**, la version du jeu dans Chrome change. Un joueur qui a la page ouverte verra « recharge la page ».
- **L'application iPhone** : `reglages.js` change d'octets, mais aucun mot ni aucun comportement ne change sur l'iPhone.

## Ce qui reste à relire

- **Juridique**
  - Le titre de la partie, et la question de la règle 2.3.10.
  - Sa place : à la fin, après « Mentions légales ». Elle pourrait aussi aller après « Où, et chez qui ».
  - Des restes hors de sa liste, encore lus dans le navigateur :
    - « Tes droits », lignes 362 et 363 : « Si ton compte passe par Apple… » et « ouvre les Réglages de l'iPhone ». « l'iPhone » n'est pas remplacé, seul « ton iPhone » l'est ;
    - « Le message de 18h passe par Apple… », suivi aussitôt de la ligne de Google ;
    - « une fenêtre d'Apple ou de Google ».
- **UX**
  - Le titre.
  - Le mot « ici » de la ligne du jeton, ambigu quand on le lit sur le site.
  - La répétition « Dans un navigateur », dans le titre et en tête de la ligne suivante.
- **Revue de code**
  - `lireLesMotsDuNavigateur` (forme du retour, vérifications).
  - Le saut des lignes retirées dans `partiesDeN6` : une ligne retirée ne peut pas porter un ajout ; le test le tient.

## Limites

- Je n'ai pas fait rendre la page allumée dans Chromium (débordement, contrastes). Elle utilise le même balisage et la même feuille de style que les onze autres parties.
- Le test de bout en bout du navigateur contre le vrai serveur n'a pas tourné : il lui faut une base.
- La page du site reste un peu plus large que ce que lit le joueur de Chrome : elle garde « ton iPhone » et les trois lignes retirées. Juridique jugeait cela suffisant ; je ne l'ai pas revérifié avec lui.
- Fichiers lus : `CLAUDE.md`, `.claude/agents/frontend.md`, D-105 dans `docs/decisions.md`, le rapport de Juridique, et les fichiers de code et de tests cités. Je n'ai pas relu `projet.md` ni `vision.md` en entier : le travail ne touche ni le produit ni la vision. Rien n'a été ouvert sous `jeu/textes/`, `docs/essai/` ni `a-ne-pas-ouvrir`.
