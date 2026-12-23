<!-- Rapport de Front-end (ta journée, plus visuelle), recopié mot pour mot par l'orchestrateur (22 décembre 2026). -->

# Ta journée, plus visuelle : maquette qui marche (Front-end)

Les six demandes sont faites et en un seul commit, que personne n'a encore relu. Tous les contrôles passent, et 29 captures montrent l'avant et l'après.

**Branche et commit :** `worktree-agent-adefecc82404ae7d7`, dernier commit `c6c7bc69121501a52586313c9808d79f17e00302`. Rien n'est poussé. Le lien `jeu/node_modules` est resté hors du commit.

## Ce qui est fait, fichier par fichier (dans `jeu/`)

**La frise**
- `public/composants.js` :
  - `repere()` dessine maintenant la frise du dessin de la Direction artistique, en trois étapes : Deviner, Répondre, 18h.
  - Chaque étape prend l'état du contrat. 18h s'allume une fois Répondre fait.
  - Dans les ronds : « 1 », « 2 », une coche quand c'est fait, « – » quand il n'y a rien à deviner.
  - VoiceOver lit « Ta journée. Deviner : fait. Répondre : en cours. 18h : à venir. » ; le rond en pointillé se lit « Rien à deviner. ».
  - La ligne « Famille ✓ · Amis » reste sous la frise.
  - La constante `FRISE_LIGNE_OBJET = false` cache la ligne d'objet. `banner()` accepte maintenant plusieurs paragraphes.
- `public/style.css` :
  - Le bloc du repère est remplacé sur place par le CSS de la frise.
  - Un seul bloc nouveau, `/* Ta journée (23 décembre 2026) */`, en fin de fichier : les teintes de la frise, le point de l'onglet, le lien dans le cadre de la phrase, la bannière à deux lignes.
  - Il n'y avait pas de bloc « Moi, réduit » dans ma copie.
- `public/textes/deviner.js` : les mots de la frise (les verbes, les objets de la variante, les phrases de VoiceOver) remplacent ceux de l'option A.
- `public/ecrans/aujourdhui.js` : `friseDuJour(a)`, commune aux trois étapes ; elle choisit aussi les mots d'objet de la variante.
- `public/ecrans/deviner.js` utilise `friseDuJour`.

**Les écrans d'Aujourd'hui** (`public/ecrans/repondre.js`, `public/textes/repondre.js`)
- La frise est sur Répondre et sur l'écran de la raison.
- Sur 5.12, la bannière « Rien à deviner aujourd'hui. » revient. La clé `repereRien` est retirée.
- Sur En attendant :
  - le titre « C'est fait pour aujourd'hui. », seulement un jour avec texte ;
  - « Voir mon portrait › » dans le cadre de la phrase du jour, qui ouvre Moi ;
  - sur 1.13, une seule bannière, juste sous le compte à rebours : « Il faut trois joueurs pour deviner. » puis « Invite un proche : il essaiera de deviner tes 3 premières réponses. ».
- **La règle 15 rend la seconde ligne vraie.** Un invité devine d'abord les réponses d'entrée de qui l'invite (`moment = 'entree'` dans `src/serveur/routes/entree.ts`). Ces trois textes d'entrée sont ses trois premières réponses.

**Le créateur conduit vers Aujourd'hui** (`public/ecrans/cercles.js`, `public/textes/cercles.js`)
- Après une création depuis 5.1, « Plus tard » et « Retour » d'Inviter mènent à Aujourd'hui.
- Après « + Créer un cercle » de 5.6, ils ramènent à Le Cercle, sans bandeau : le joueur venait de là.
- « Ton cercle {nom} est créé. » prend la place de « Tu as rejoint {nom}. ». Il se garde dans le téléphone seulement :
  - il paraît avec le premier Aujourd'hui que l'onglet charge après la création ;
  - il reste tant que l'écran se redessine (le choix d'une position, par exemple) ;
  - il part au chargement suivant (« Valider », un autre onglet puis le retour).

**Le point de l'onglet** (`public/onglets.js`, `public/ecrans.js`, `public/ecrans/aujourdhui.js`, `public/textes/commun.js`)
- La constante `POINT_ONGLET = true` le pose tant que l'étape est Deviner ou Répondre. VoiceOver lit « Aujourd'hui, à faire » ; le mot affiché ne change pas.
- Depuis Le Cercle et Moi, `chargerPourLePoint` lit Aujourd'hui en même temps que l'onglet :
  - une seule demande par nouvel état de l'application ;
  - aucune si Aujourd'hui a déjà été lu depuis ;
  - jamais à chaque dessin ;
  - un refus du serveur ne relance pas la lecture de l'état.

**La page d'invitation**
- `public/textes/pages.js` : `sansApplication.chercher` porte le texte TestFlight d'UX, mot pour mot. Le commentaire d'en-tête est mis à jour.
- `src/serveur/pages.ts` : l'en-tête et la doc de `pageInvitation` citent D-083 point 2. Ils disent que le choix du 21 décembre (ne jamais nommer TestFlight) est défait tant que `LIEN_APP_STORE` manque. Aucun code du serveur n'a changé.

**Tests et outil de captures**
- Mis à jour : `tests/navigateur/repondre.test.ts`, `deviner.test.ts`, `pages-web.test.ts` (4 tests nouveaux, sans `LIEN_APP_STORE`), `tests/socle/pages-sans-base.test.ts`.
- Nouveau : `tests/navigateur/ta-journee.test.ts`, 8 tests. Ils couvrent :
  - la même hauteur de frise sur Deviner, Répondre et En attendant, et rien à y toucher ;
  - le lien du portrait vers Moi ;
  - le point de l'onglet : les cas où il paraît, combien de demandes il fait, ce qu'il fait quand le serveur refuse ;
  - le créateur, par « Plus tard » et par « Retour », puis le cas de 5.6.
- `tests/navigateur/harnais.ts` : une aide `lireFrise`, et deux options pour les captures seulement (l'écran entier, l'échelle des pixels).
- `outils/captures-premier-jour.ts` : l'outil qui prend les captures, avec `avant` ou `apres` en argument.

## Résultats des contrôles
- `node --test tests/navigateur/barre-onglets.test.ts` : 2 sur 2.
- Toute la suite du navigateur : 172 sur 172, en 34 suites. Un PostgreSQL jetable a tourné sur le port 54342 ; il est arrêté et son dossier effacé.
- Tests de l'interface : 38 sur 38.
- Tests du socle avec base : 574 sur 574. Je les ai lancés avant trois dernières retouches qui n'y touchent pas (le CSS du pointillé, des commentaires, le test des pages web). Relancé ensuite, `tests/socle/pages-sans-base.test.ts` passe 8 sur 8.
- `npx tsc -p tsconfig.json && npx tsc -p tsconfig.interface.json && npm run -s controle` : code 0, « Contrôle : OK ».

## Captures (`docs/etape-6/captures/premier-jour/`)
Elles sont à l'échelle 2. L'iPhone 15 (393 × 852) a la barre d'accueil simulée ; l'iPhone SE fait 375 × 667. Textes, cercle et proches sont inventés.
- Le cas du porteur (rien à deviner, Répondre en cours), avant et après :
  - `repondre-rien-a-deviner-avant.png` / `-apres.png`
  - `repondre-rien-a-deviner-se-…` et `…-sombre-…`, avant et après
  - `repondre-rien-a-deviner-se-sombre-…`, avant et après
- `deviner-avant.png` / `-apres.png` et `deviner-se-avant.png` / `-apres.png`. Sur SE, la première carte reste entière sans défiler.
- `attente-cercle-incomplet-avant.png` / `-apres.png` et leurs versions `-se-`.
- `attente-cercle-lance-apres.png` et `attente-cercle-lance-se-apres.png`.
- `cercle-point-onglet-apres.png`.
- `creation-plus-tard-avant.png` (Le Cercle) et `-apres.png` (Aujourd'hui avec le bandeau).
- `invitation-avant.png` / `-apres.png` et `invitation-sombre-avant.png` / `-apres.png`, la page web dans Safari sur iPhone 15.
- `repondre-variante-objets.png` et `-se.png`, `deviner-variante-objets.png`, `attente-variante-objets.png`.

J'ai regardé chaque image. Deux défauts sont corrigés :
- sur SE, la bannière de 1.13 était coupée : elle est remontée sous le compte à rebours ;
- les pointillés faisaient un petit tiret à la jonction entre deux étapes : ils sont maintenant dessinés en fond.

## Décisions antérieures touchées
- **D-038** : trois étapes au lieu de deux, avec une étape 18h, et des filets caramel.
- **D-014** : les écrans 2.1, 2.3, 2.4, 2.5, 5.8, 5.12, 1.12 et 1.13, et la barre d'onglets.
- **D-022** : l'exception s'élargit à l'étape 18h, au titre, au lien du portrait, à la ligne pour inviter et au point de l'onglet.
- **Onboarding, étape 6** : le créateur va de nouveau vers la question du jour.
- **D-083 point 2** : la page d'invitation s'y aligne. Cela défait le choix d'équipe du 21 décembre pris au titre de D-075.
- **`mots-etape2.md`, partie 14** : la proposition de retirer la bannière de 5.12 est défaite.
- **D-010 point 3 et D-029** : le point ne compte rien, ne parle jamais d'un jour manqué, et ne va jamais sur l'icône.

## Choix faits là où le brief laissait la main
- **Le point est absent sur l'onglet Aujourd'hui ouvert.** Il se voit depuis Le Cercle et Moi ; sur Aujourd'hui, la frise dit déjà ce qui reste.
- **La coche est dessinée en CSS, pas en SVG.** Le contrôle refuse l'adresse d'espace de noms du SVG dans `public/`. Le dessin est le même.
- **Le trait qui part du rond « rien à deviner » est plein**, comme dans le dessin de la Direction artistique. Le croquis d'UX le montrait en pointillé.
- **Dans la variante, sur Répondre sans rien à deviner, l'objet de 18h est « un nouveau texte ».** L'application ne sait pas s'il y aura une révélation ce soir-là, et ce mot est vrai chaque soir.
- **Le message de commit n'a pas la ligne `Co-Authored-By`**, parce qu'elle contient un nom de modèle et que le brief l'interdit. Les commits précédents l'avaient.

## Limites et doutes
- Rien n'est vu sur un vrai iPhone : tout est pris dans Chromium.
- Sur 320 × 568, la taille « iphoneSE » du harnais, la bannière de 1.13 reste sous le pli, comme l'ancienne. Le test ne vérifie donc sa visibilité que sur l'iPhone 15.
- En clair, le rond sombre de 18h et les halos attirent fort l'œil. C'est le doute que la Direction artistique avait déjà noté.
- La frise est un peu décalée : la colonne de 18h est plus étroite, comme dans la grille de la Direction artistique.
- Le premier geste de la page d'invitation fait environ 45 mots en un seul paragraphe. Le couper demanderait du code serveur.
- Dans ma copie, Moi montre encore la version réduite : le lien « Voir mon portrait › » y mène, sans portrait. Un autre développeur construit Moi.
- Après un « Valider » de Deviner, l'application relit le texte du jour sans relire l'état. Si le joueur passe alors sur Le Cercle, le point se fie encore au dernier chargement d'Aujourd'hui. Le seul effet : une réponse donnée sur un autre appareil n'éteint le point qu'à la lecture d'état suivante (ouverture, retour du réseau).
- Le geste 3 de la page d'invitation dit qu'un lien touché de nouveau s'ouvre dans Elenchos. Je n'ai pas vérifié que c'est vrai pour une version installée par TestFlight.
- UX avait demandé « sans numéros » ; j'ai suivi l'arbitrage, qui garde 1 et 2 dans les ronds.
