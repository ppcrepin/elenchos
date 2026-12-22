<!-- Rapport de Front-end (la porte web, côté interface), recopié mot pour mot par l'orchestrateur (22 décembre 2026). -->

# La porte web, côté interface (Front-end)

La porte web marche de bout en bout dans Chromium, contre un serveur simulé par le harnais. La partie complète est jouée du lien à la révélation, à deux tailles d'Android, avec le message de 18h livré au vrai service worker. Le chemin de l'iPhone n'a pas changé : `natif.js`, `invitation.js`, `src/`, `tests/socle/` et `CONTRAT.md` sont intacts, et les 172 tests navigateur passent, ceux de l'iPhone compris. Le code est commité et rien n'est poussé.

## Ce qui est fait
- **Le jumeau web de `natif.js` (`web/natif-web.js`).** Il a la même forme, vérifiée à la compilation par `tests/navigateur/porte-web-forme.js`. Il est branché par la table d'import de la page (C1). Il fournit aussi `appareil().web`, les gestes du navigateur :
  - la session est rangée dans le stockage local de l'adresse, puis `storage.persist()` est demandé ;
  - le vérificateur S256 passe par WebCrypto ;
  - pour Google (C6), la page entière part chez Google. Le vérificateur et le but sont gardés 10 minutes au plus dans `sessionStorage`, et effacés à la lecture. Au retour par `/jouer/connexion#code=…`, l'adresse est nettoyée ;
  - pour l'abonnement de Chrome (C7), la clé de 65 octets est vérifiée, l'ancien abonnement est retiré si la clé a changé, et l'attente est bornée à 20 s ;
  - le lien `#lien=` est lu une seule fois, puis retiré de l'adresse ;
  - un iPhone ou un iPad est renvoyé à `/invitation` (C2) ;
  - l'icône d'écran d'accueil passe par `beforeinstallprompt` ;
  - la copie des données est un téléchargement.
- **Le service worker (`web/sw.js`).** Il affiche le message, ou le texte de secours s'il est illisible, avec `lang: fr` et sans étiquette. Il prévient `POST /api/recu` avec `Elenchos-Porte: web`, sans session, et réessaie une fois. Au toucher, il prévient l'onglet ouvert puis le met au premier plan, ou en ouvre un sous `/jouer/` seulement. Il n'a ni cache ni interception des requêtes.
- **Le manifeste et ses icônes** (`web/manifest.webmanifest` et `web/icones/`, 192, 512 et masquable 512) sont tirés de l'icône de l'iPhone.
- **Les branches web dans `public/`.** Elles sont toujours en tête de fonction, sous `gestes.web`, qui n'existe que dans la page de `/jouer/` :
  - `client.js` envoie `Elenchos-Porte: web` à chaque échange (C3) ;
  - `ecran.js` montre N2 à un ordinateur ;
  - `app.js` a son propre démarrage, l'accord puis l'abonnement de Chrome, et retire l'abonnement à la déconnexion ;
  - `compte.js` met Google seul en bouton principal, sans Apple (C5). Il n'offre pas « Créer mon cercle », ni à l'accueil, ni après un compte inconnu (C11). Il gère aussi la reprise après le retour de Google ;
  - `entree.js` rouvre le bilan au retour de Google ;
  - `socle.js`, `repondre.js`, `reglages.js` et `cercles.js` prennent les mots de la porte web ;
  - `revelation.js` propose l'icône une fois, à la fin d'une vraie révélation, sous « Jouer » qui reste le geste principal.
- **Les mots dans `public/textes/web.js`.** Ce sont ceux d'UX (« Les mots qui changent »), appliqués à la porte web seulement. Aucun mot affiché ne nomme Android. Les mots de l'iPhone sont inchangés.

## Choix de détail
- **C10 : un renvoi direct, comme UX le demande.** Sur Android, la page d'invitation mène tout de suite à `/jouer/#lien=<jeton>`, ou à `/jouer/` si le lien est illisible. Ce renvoi est dans un nouveau fichier, `pages/porte-web.js`, et non dans `invitation.js`. Le test du socle, que je ne dois pas toucher, interdit `location` et `hash` dans `invitation.js`. Le serveur doit donc servir `pages/porte-web.js` et l'insérer dans `<head>`, sans `defer`, avant `invitation.js`, seulement avec `VOIE_WEB=oui`. La visite est toujours comptée sous `android`.
- **Mots proposés par Front-end** (à faire valider par UX) :
  - la mise à jour : « Pour continuer, recharge la page. Tu ne perds rien de ce que tu as joué. », avec le bouton « Recharger la page » ;
  - les avis de connexion « compte inconnu », « compte d'organisation » et « refus du fournisseur » : les phrases de l'iPhone, sans « Créer mon cercle » ni « ou Apple » ;
  - après un effacement, la ligne « retire l'icône » n'apparaît que si l'icône est installée.
- **La fenêtre d'accord de Chrome.** L'écran ne se fige pas pendant qu'elle attend. Au bout de 5 s sans réponse, la ligne « Rien ne s'est affiché ? » apparaît.
- **Retouche à signaler.** `tests/interface/textes.test.ts` : la famille de mots `web` est ajoutée à la liste attendue, avec un commentaire qui le justifie.

## Ce que le harnais simule, à remplacer par le vrai serveur à l'intégration
1. **La page de `/jouer/` réécrite (C1)** : la marque de l'adresse, la table d'import avec son empreinte sha256 dans `script-src`, le lien vers le manifeste, la marque `elenchos-fabrication-web`, et `manifest-src 'self'; worker-src 'self'`. Voir `pageDuJeuWeb` dans `harnais.ts`.
2. **Le service des fichiers sous `/jouer/` (C2)** : `web/` d'abord, puis `public/`, avec une liste fermée d'extensions. La liste de Back-end doit comprendre `.webmanifest` et `.png`. `sw.js` est servi avec la règle `default-src 'none'; connect-src 'self'`.
3. **`/invitation` avec `VOIE_WEB=oui`** : les mots `WEB.pages` (l'aperçu sans « sur iPhone », N2 de l'ordinateur), et `porte-web.js` inséré avant `invitation.js`. Voir `pageInvitationWeb`.
4. **C5 : `voies.apple` faux et `message.cleWeb`.** Le contrat n'a pas encore `cleWeb` : `app.js` le lit par un transtypage (`cleWeb()`), à retirer.
5. **C6 : la page de Google.** Elle est jouée et renvoie à `/jouer/connexion#code=…`. Le serveur doit construire cette adresse de retour à partir de `debut`, et `echanger` doit accepter le code avec son vérificateur.
6. **C7 : `POST /api/abonnement/web` `{adresse, cles:{p256dh, auth}}`.** La route est absente du contrat : `appelerAbonnementWeb` dans `app.js` est un transtypage à retirer. `PushManager.subscribe` est simulé, avec une adresse `fcm.googleapis.com`.
7. **Le format du message (C8)** : `{notification:{title, body, navigate, data:{envoi}}}`, livré par le protocole d'outils de Chromium. Le serveur doit envoyer exactement ce format.
8. **C4 : l'origine.** Le harnais relève seulement `sec-fetch-site: same-origin`. La règle appliquée côté serveur reste à Back-end.

## Fichiers
- **Créés** :
  - `jeu/web/natif-web.js`, `jeu/web/sw.js`, `jeu/web/manifest.webmanifest`, `jeu/web/icones/` (3 PNG) ;
  - `jeu/public/textes/web.js`, `jeu/pages/porte-web.js` ;
  - `jeu/tests/navigateur/porte-web.test.ts`, `jeu/tests/navigateur/porte-web-forme.js`.
- **Modifiés** :
  - `jeu/public/app.js`, `client.js`, `ecran.js`, `textes.js` ;
  - `jeu/public/ecrans/compte.js`, `entree.js`, `socle.js`, `repondre.js`, `reglages.js`, `cercles.js`, `revelation.js`, `type.js` ;
  - `jeu/tests/navigateur/harnais.ts` (le réglage `porte: 'web'`) ;
  - `jeu/tests/interface/textes.test.ts`, `jeu/tsconfig.interface.json`.

## Branche, commit, vérifications
- La branche est `worktree-agent-a0232b2511b38193b`, dernier commit `f384982` (« La porte web, côté interface (D-094) »), sur `1bf4987`. Rien n'est poussé.
- **Vérifications :**

| Vérification | Résultat |
|---|---|
| `tsc` (les deux configurations) | sortie 0 |
| Tests navigateur | 172 sur 172, sortie 0, dont 14 pour la porte web |
| Tests d'interface | 38 sur 38 |
| Tests du socle | 574 sur 574 |
| Tests des règles | 105 sur 105 |
| `build` | 154 sur 154 |
| `controle` | sortie 0, relancé après le commit |

- Les tests navigateur et du socle ont tourné contre la base jetable du port 54330, arrêtée ensuite.
- **La passe WebKit n'a pas pu tourner.** WebKit n'est pas installé sur cette machine, et `npm run -s passe-webkit` sort en 1 parce que l'exécutable manque. L'essai à blanc dans Chromium (`--chromium`) réussit sur 13 tests.

## Captures à 360 px
- Le bloc du message, avec « Ton téléphone va te demander ton accord » : `/tmp/claude-0/-home-user-elenchos/aab25699-b440-58aa-ae88-65e053f9256b/scratchpad/captures-porte-web/porte-web-360-3-message.png`
- La fin de la révélation, avec l'icône proposée et « Jouer » : `/tmp/claude-0/-home-user-elenchos/aab25699-b440-58aa-ae88-65e053f9256b/scratchpad/captures-porte-web/porte-web-360-4-icone.png`
- Trois autres captures sont dans le même dossier : le texte, le compte et l'accueil.

## Limites et doutes
- Rien n'a été essayé sur un vrai téléphone Android. Tout tourne dans Chromium sur Linux, avec les profils Pixel 7 et Galaxy S8.
- L'abonnement de Chrome et la fenêtre d'accord sont simulés. Le vrai envoi par le service de Google n'est jamais exercé.
- Le toucher sur la notification est joué par un événement synthétique dans le service worker, car Chromium ne laisse pas toucher une notification ici.
- `beforeinstallprompt` est simulé. Que Chrome juge la page installable (le manifeste et les icônes) n'est pas vérifié.
- Restent sur les mots de l'iPhone, pour ne pas changer son chemin (règle 0) : la ligne « Inviter » qui parle d'iPhone, l'aperçu du lien hors `VOIE_WEB`, et l'écran de secours d'`index.html`, qui dit « Ferme Elenchos ».
- Pas de page hors ligne : sans réseau, le navigateur montre sa propre page d'erreur au chargement.
- Non construits, faute de contrat : la ligne d'UX « le message n'est pas arrivé hier » et l'état du message dans les Réglages. L'exception d'UX qui propose l'icône après un refus n'est pas construite non plus.
- Seul Chrome est visé. Samsung Internet, Firefox et les autres navigateurs Android ne sont pas couverts.
- Les mots proposés par Front-end (mise à jour, avis de connexion, « retire l'icône ») n'ont pas été relus par UX.
