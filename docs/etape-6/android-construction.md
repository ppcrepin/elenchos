# La porte web : le cahier de construction

*22 décembre 2026. Ce cahier découle de D-094 (« Navigateur, tout de suite »). Il est écrit par l'orchestrateur à partir des quatre rapports : `rapports/android-frontend.md`, `rapports/android-backend.md`, `rapports/android-juridique.md` et `rapports/android-ux.md`. Il fixe ce que les deux constructeurs, Back-end et Front-end, doivent tenir ensemble. Les choix de détail sont à eux ; chacun le dit dans son compte rendu.*

## 0. La règle qui passe avant tout

**À chaque commit, `main` reste bon à mettre en ligne pour l'iPhone** (D-094, point 2). Si une correction pour Apple arrive demain, elle part avec tout ce qui est sur `main`. Concrètement :
- **Réglage `VOIE_WEB` absent, ou différent de `oui`** : le serveur fait exactement ce qu'il fait aujourd'hui. Les routes `/jouer/…` et `/api/abonnement/web` répondent comme une route inconnue. `GET /api/etat` est identique, octet pour octet. La page d'invitation sur Android montre toujours N2. Des tests le prouvent.
- **`jeu/public/natif.js` n'est pas modifié.**
- **Tout ce qui ne sert qu'au navigateur vit dans `jeu/web/`**, que `cap sync` ne recopie pas dans l'application.
- **Les fichiers communs de `jeu/public/`** ne changent qu'en ajoutant une branche « porte web », jamais en changeant le chemin de l'iPhone. Les mots de l'iPhone ne changent pas, et aucun mot nulle part ne nomme Android : on écrit « dans un navigateur » ou « ton téléphone ».
- **Tous les tests actuels passent sans retouche**, ou avec une retouche dite et justifiée : socle, navigateur, interface, passe WebKit et contrôle.
- **La migration ne fait qu'ajouter.**

## 1. Le contrat entre la page et le serveur

À ajouter dans `jeu/CONTRAT.md` par Back-end, dans une partie « La porte web ». Front-end s'y tient.

**C1. La page.** `GET /jouer/` et `GET /jouer/connexion` servent `jeu/public/index.html`, réécrit par le serveur :
- la marque de l'adresse remplie, comme le fait déjà le harnais ;
- une table d'import (`<script type="importmap">`) qui mène `/jouer/natif.js` à `/jouer/natif-web.js`, placée avant le premier module ; son empreinte va dans `script-src` ;
- `<link rel="manifest" href="/jouer/manifest.webmanifest">` ;
- une marque `elenchos-fabrication-web`, qui porte le numéro de fabrication minimal en vigueur ;
- la règle de chargement de la page, plus `manifest-src 'self'` et `worker-src 'self'`.

**C2. Les fichiers.** `GET /jouer/<chemin>` sert `jeu/web/<chemin>` s'il existe, sinon `jeu/public/<chemin>`.
- Ne passent qu'une liste fermée d'extensions, sans `..`, sans liste de dossier, et rien après « ? » (P-08).
- `/jouer/sw.js` est servi avec `default-src 'none'; connect-src 'self'`.
- Sur un iPhone ou un iPad, `/jouer/` montre la page qui renvoie vers l'application ; sur un ordinateur, N2, « se joue sur un téléphone ».

**C3. La porte.** Sur chaque échange, la page envoie `Elenchos-Fabrication` (la valeur de la marque) et `Elenchos-Porte: web`. Le serveur ne reconnaît la porte web que si `VOIE_WEB=oui`. Un écart de version (`mise_a_jour`) se dit « recharge la page » sur cette porte (mots d'UX).

**C4. L'origine.** Si `VOIE_WEB=oui`, une demande sans `Origin` mais avec `Sec-Fetch-Site: same-origin` vaut l'adresse publique. Rien ne change pour l'application.

**C5. L'état.** Sur la porte web :
- `voies.apple` est faux ;
- Google et l'e-mail suivent les réglages, comme aujourd'hui ;
- `message` porte la clé publique d'envoi (`cleWeb`) quand les deux clés VAPID sont posées. Sans elles, la porte web marche, sans message.

**C6. La connexion avec Google.**
- `POST /api/connexion/debut` venu de la porte web inscrit `porte = 'web'` dans `connexion_en_cours`.
- Au retour, le serveur mène à `https://<adresse>/jouer/connexion#code=…`, ou à `/jouer/connexion` sans code, là où l'application reçoit `elenchos://connexion…`.
- Le vérificateur et le but survivent au passage chez Google dans `sessionStorage`, 10 minutes au plus, et sont effacés à la lecture. C'est un écart à CONTRAT 1.7, à écrire.
- La page ne charge rien de Google : la connexion est une navigation, faite après un toucher (P-10).

**C7. L'abonnement au message.**
- `POST /api/abonnement/web` reçoit `{ adresse, cles: { p256dh, auth } }`.
- L'adresse doit être en `https://`, sur la seule `fcm.googleapis.com` (Chrome). Les autres services sont refusés (Juridique).
- Un abonnement par appareil connecté ; il remplace le précédent.
- Il est retiré à la déconnexion, par « Tout effacer », et quand le service répond 404 ou 410.
- La route d'Apple (`POST /api/abonnement`) ne change pas.

**C8. L'envoi.**
- Le planificateur et l'annonce d'arrivée envoient aussi par le web, avec l'envoyeur de l'essai d'octobre (`test-18h/src/push/`, `chiffrement.ts` et `envoyeur.ts`, aes128gcm et VAPID), repris dans `jeu/src/`.
- La file est séparée, 15 secondes au plus par envoi : elle ne retarde jamais celle d'Apple.
- Attention au dédoublonnage par `DISTINCT ON (a.jeton)` (Back-end) : la requête d'Apple reste telle quelle.
- Le contenu est le même texte que pour Apple, avec l'adresse à ouvrir sous `/jouer/`. `sw.js` affiche la notification, ramène l'onglet au toucher et prévient `POST /api/recu`, comme dans l'essai.

**C9. Les clés.**
- `VAPID_CLE_PUBLIQUE` et `VAPID_CLE_PRIVEE` sont posées chez Scalingo par le porteur. Les agents ne voient jamais la clé privée (D-048).
- Un outil tire une paire neuve, sans réseau.
- Le chemin le plus simple pour le porteur, sur un PC Windows, est à proposer et à décrire pas à pas : console de Scalingo, `scalingo run`, ou autre.

**C10. L'invitation.** Si `VOIE_WEB=oui`, sur Android, la page d'invitation mène à `/jouer/#lien=<jeton>`. Le jeton n'est jamais envoyé dans une demande, et il est retiré de l'adresse par `history.replaceState`. Le compteur `android` reste. UX choisit entre un renvoi direct et un bouton ; Front-end applique ce choix, avec les mots d'UX.

**C11. L'accès.** Dans le navigateur, on n'entre que par un lien d'invitation ou une session déjà ouverte. « Créer mon cercle » n'y est pas offert (D-094, point 3). Le serveur le tient aussi : sur la porte web, `POST /api/creer` est refusé sans lien.

## 2. Ce que chacun écrit

**Back-end** : `jeu/src/**`, la migration 0012, `jeu/tests/socle/**`, les parties nouvelles de `jeu/CONTRAT.md` et de `jeu/DECISIONS-TECHNIQUES.md` (1.3, 1.8, 1.13, et une partie « La porte web »), l'outil des clés, et le pas-à-pas du porteur pour les clés. Il écrit aussi les deux lignes de « Qui, durée, droits » et du registre, mot pour mot depuis `rapports/android-juridique.md` (« Ce qui bloque », point 1), si ce texte est servi par le serveur. Il met alors à jour `docs/etape-6/sortie/juridique.md` 2.1, pour que le contrôle « 0 écart » tienne.

**Front-end** :
- `jeu/web/**` : `natif-web.js`, `sw.js`, le manifeste ; pour les icônes, celles de l'application, réduites ;
- la branche « porte web » dans `jeu/public/` : `ecran.js`, `app.js`, `ecrans/compte.js` ;
- les mots propres à la porte web, dans `jeu/public/textes/` : une famille ou des clés à part, jamais une retouche des mots de l'iPhone ;
- `jeu/pages/invitation.js` ;
- `jeu/tests/navigateur/**`, avec un réglage `porte: 'web'` du harnais : profil « Pixel 7 » et Android de 360 px ; `ServiceWorker.deliverPushMessage` ; retour de Google simulé.

**Les mots** sont ceux d'UX (`rapports/android-ux.md`, « Les mots qui changent »), sur la porte web seulement. L'icône est proposée une fois, à la fin de la première révélation. L'exception d'UX (l'icône au compte à rebours après un refus du message) n'est pas construite : elle toucherait D-005, condition 1.

## 3. Les preuves demandées

1. **Réglage éteint** : un test montre que `/jouer/`, `/jouer/sw.js`, `/api/abonnement/web` et `GET /api/etat` répondent comme aujourd'hui.
2. **Réglage allumé** :
   - Back-end : un test par point de C1 à C11 ;
   - Front-end : une partie complète dans Chromium, du lien à la révélation, sur la porte web, avec le message livré au service worker ;
   - les vérifications d'écran habituelles : 44 px, rien qui déborde, chaque bouton nommé.
3. **Non-régression** : toute la suite, la passe WebKit, `npx tsc -p tsconfig.json`, `npx tsc -p tsconfig.interface.json` et `npm run -s controle`, sortie redirigée vers un fichier et code de retour lu.
4. **Le compte rendu** de chaque constructeur : ce qui est fait, les choix de détail, ce qui n'a pas pu être prouvé ici, et une section « Limites et doutes ».

## 4. Après la construction

1. Une relecture du code, sur le modèle de relecture (D-071).
2. Cohérence et le Vérificateur sur les documents changés et sur le message au porteur.
3. Le message au porteur : les clés, guidées ; la connexion avec Google (5.5), à confirmer ; puis son « allez-y » pour la mise en ligne.
4. Rien n'est mis en ligne sans cet « allez-y ». Si Apple demande une correction entre-temps, elle passe avant, réglage éteint.
