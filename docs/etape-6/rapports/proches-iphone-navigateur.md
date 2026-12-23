<!-- Rapport de Front-end et Back-end (les proches sur iPhone dans le navigateur avant la sortie), recopié mot pour mot par l'orchestrateur (23 décembre 2026). -->

# Les proches sur iPhone dans le navigateur avant la sortie (Front-end et Back-end)

*Étude de faisabilité. J'ai lu le code du worktree `agent-af0b18a1040e285f5` (commit a3c8d26), sans rien modifier. Rien n'a tourné sur un vrai iPhone.*

## 1. Ce que voit aujourd'hui un proche sur iPhone

Il voit une impasse, avec ou sans la porte allumée.

- `pages/porte-web.js` s'arrête tout de suite sur un iPhone ou un iPad (ligne 19). Il ne mène donc pas au jeu.
- `pages/invitation.js` montre alors le bloc `sur-iphone` : « D'abord, installe Elenchos », puis « Cherche « Elenchos » dans l'App Store, et installe-le. C'est gratuit. » Avant la sortie il n'y a pas de bouton, puisque `LIEN_APP_STORE` est absent, et la recherche dans l'App Store ne trouve rien.
- S'il tape `/jouer/`, `sorteDAppareil` répond `'iphone'` et `versLApplication()` le renvoie sur cette même page.
- Chrome sur iPhone se comporte comme Safari : l'agent du navigateur contient « iPhone », et tous les navigateurs d'iPhone tournent sur WebKit.
- Le lien n'est pas consommé, mais il expire au bout de 7 jours.

Conséquence pratique : aucune invitation ne doit partir vers un iPhone avant la sortie.

## 2. Ouvrir la porte web aux iPhone : faisable, mais pas petit

- **Aiguillage (Front-end).** Il faut laisser passer l'iPhone dans `porte-web.js`, `sorteDAppareil` et `horsDeChrome`.
  - L'équivalent iPhone de `horsDeChrome` est nouveau : il doit repérer la fenêtre intégrée d'une messagerie (Instagram, Messenger), où Google refuse la connexion. De mémoire, l'agent de ces fenêtres n'a pas « Safari/ ».
  - Il faut aussi un réglage serveur pour refermer cette porte à la sortie sans nouvelle mise en ligne.
- **Connexion avec Google.** Le même chemin marche dans Safari : une navigation vers Google, puis le retour par `/jouer/connexion#code=`.
  - Sur iPhone, l'icône de l'écran d'accueil a un stockage séparé de Safari ([WebKit 181849](https://bugs.webkit.org/show_bug.cgi?id=181849), [Netguru](https://www.netguru.com/blog/how-to-share-session-cookie-or-state-between-pwa-in-standalone-mode-and-safari-on-ios)). Le proche se connecte donc deux fois : dans Safari, puis depuis l'icône.
  - L'aller-retour chez Google depuis l'icône n'est pas vérifié (la garde est dans `sessionStorage`). C'est le premier risque technique.
  - Rien n'a été fait pour l'instant : la connexion par Google (pas-à-pas, 5.5) est le préalable de toute porte web. D'après les messages du jour, elle tourne encore en rond chez le porteur (à confirmer).
- **Connexion avec Apple sur le web.** C'est faisable, mais déconseillé.
  - Gestes du porteur, environ 20 minutes sur developer.apple.com : Identifiers › + › Services ID, activer Sign in with Apple, le grouper avec l'identifiant de l'application, puis saisir le domaine et l'adresse de retour. Aucun fichier n'est plus à poser sur le serveur ([aide Apple, lue le 23 décembre](https://developer.apple.com/help/account/capabilities/configure-sign-in-with-apple-for-the-web)).
  - Côté serveur : un nouveau réglage, une route de retour, une deuxième audience, et la révocation de « Tout effacer » avec ce nouvel identifiant. Comptez 1,5 à 2 jours, plus les relectures, et une reprise à l'arrivée du domaine.
  - Sans Apple, un proche sans compte Google personnel ne peut pas jouer avant l'e-mail.
- **Message de 18h.**
  - Il demande iOS 16.4 ou plus, et seulement depuis l'icône posée sur l'écran d'accueil, jamais dans un onglet. L'icône se pose depuis Safari, ou depuis Chrome ou Edge sur iPhone par Partager › Sur l'écran d'accueil ; Chrome le permet depuis mi-2023 ([WebKit](https://webkit.org/blog/13878/web-push-for-web-apps-on-ios-and-ipados/), connu par la recherche seulement : webkit.org n'est pas joignable d'ici ; [9to5Mac](https://9to5mac.com/2023/07/14/google-chrome-web-apps-ios/)).
  - iPhone n'a pas `beforeinstallprompt` : `ICONE.proposable()` y répond toujours faux. Il faut un écran d'explication, avec des mots d'UX.
  - Sur iPhone, l'icône doit venir le premier jour, avant l'accord pour le message. Cela change l'ordre posé par D-094 point 3 (l'icône à la fin de la première révélation).
  - Côté serveur, un seul service d'envoi est permis aujourd'hui (`HOTE_WEB = 'fcm.googleapis.com'`), et la base ne garde que le chemin. Il faut une migration qui ajoute une colonne pour le service, puis `web.push.apple.com` dans la vérification et dans l'envoi (`aud` selon le service).
  - Le jeton VAPID convient déjà à Apple : `sub` est une adresse https, et sa durée de 12 heures reste sous les 24 heures qu'exige Apple ([Apple](https://developer.apple.com/documentation/usernotifications/sending-web-push-notifications-in-web-apps-and-browsers)).
- **Continuité à la sortie.** Oui pour Google.
  - L'identité est l'empreinte de `google:sub`, avec le même client Google pour l'application et le navigateur (`connexion.ts`, `google.ts`). « J'ai déjà un compte » › Google retrouve donc le même compte, le cercle et les réponses.
  - Il n'existe aucune liaison entre deux voies : ce proche restera sur Google, comme le porteur l'a constaté aujourd'hui avec Apple.
  - Il recevrait deux messages à 18h (l'icône et l'application), sauf s'il se déconnecte dans le navigateur ou si le serveur retire l'abonnement web quand un jeton Apple arrive. Cela coûte une demi-journée.
- **Règles d'Apple.**
  - La 4.8 vise l'application, qui offre déjà Apple en premier ; elle ne vise pas un site (texte non relu aujourd'hui : [guidelines](https://developer.apple.com/app-store/review/guidelines/#login-services)). Aucune règle n'interdit une version web.
  - Risque faible : la règle 4.2 (« pas assez différente d'un site »). Un relecteur qui verrait le jeu complet dans Safari aurait un argument, l'application étant une coque de Capacitor.
  - Risque réel : mettre en ligne et redémarrer le serveur pendant la relecture d'Apple. Une régression pendant la session du relecteur coûterait un refus, puis un nouveau tour. Le guide de la porte pose déjà la question « allumer avant ou après la relecture » (limites, point 6).
- **Juridique.**
  - D-094 point 3 ne couvre que le canal Android ; il faut le rouvrir.
  - Dans « Qui, durée, droits », la ligne du message doit nommer Apple pour Safari. Apple doit aussi être inscrit au registre comme service d'envoi web.
  - Deux jetons vivent dans deux stockages : « Me déconnecter » dans l'un ne touche pas l'autre, et il faut le dire.
  - L'ordre icône puis accord change une condition posée pour le père. La relecture de Juridique est bloquante.
- **Préalables.**
  - La page « si les données fuient », l'essai de la coupure et la vidéo restent dus avant toute entrée. Leur nature ne change pas.
  - La vidéo efface deux fois le compte du porteur : aucun proche ne peut entrer avant elle, donc pas avant le 26.
- **Coût.**
  - Fichiers : `pages/porte-web.js`, `web/natif-web.js`, `web/textes-web.js`, les écrans du message et de l'icône, une migration 0013, `message-web.ts`, `routes/message.ts`, `planificateur.ts`.
  - Tests à étendre : `porte-web.test.ts`, `pages-web.test.ts` et `porte-web-serveur.test.ts`, avec un passage sous WebKit et un faux service d'Apple.
  - Puis Cohérence, Vérificateur, Juridique et UX, et un essai du porteur sur son iPhone avec un compte Google de test (environ 30 minutes).
  - Total : environ 4 à 5 jours sans Apple, 6 à 7 avec.

## 3. Le gain réel et le risque

- **Gain.** Au plus tôt, le jeu s'ouvrirait aux iPhone le 28 décembre : la porte n'est ni fusionnée ni allumée, elle vient après la fabrication du 24, puis il faut 4 à 5 jours et les préalables. Plus probablement le 29 ou le 30. La sortie est attendue au plus tôt le 28, plus probablement du 29 au 31. **Le gain est de 0 à 2 jours, le plus probablement 0 ou 1.**
- **Le prix de ce gain.** À la sortie, chaque proche refait son entrée : installer, se reconnecter, redonner l'accord, retirer l'icône. Il garde Google pour toujours.
- **Risque pour le calendrier.**
  - Les mêmes jours et la même attention du porteur sont pris sur la fabrication du 24 et l'envoi du 26.
  - Des mises en ligne tomberaient pendant la relecture d'Apple.
  - D-094 a déjà accepté ce risque pour le seul père. L'étendre le double.
  - Un refus d'Apple coûte plus de jours que le gain espéré.

## 4. Recommandation

Non : n'ouvrez pas la porte web aux iPhone. Comptez 4 à 5 jours de travail pris sur la fabrication et l'envoi à Apple, pour 0 à 2 jours gagnés, qui se paient par une seconde inscription à la sortie. Les proches sur iPhone attendent l'App Store (D-098), et seul le père passe par Chrome.

## Décisions touchées

Aucune n'est modifiée par cette étude. Une ouverture aux iPhone modifierait D-098 point 1, D-054 point 3 tel que D-094 l'a repris, et les conditions de D-094 point 3 (ordre de l'icône, canal limité à Android). Elle relancerait aussi la question de la relecture d'Apple (guide de la porte, limites, point 6).

## Limites et doutes

- Rien n'a été essayé sur un vrai iPhone : ni l'aller-retour chez Google depuis l'icône, ni la séparation des stockages (iOS 17 et suivants), ni l'envoi par `web.push.apple.com`.
- La séparation des stockages s'appuie sur des sources de développeurs, pas sur une page officielle d'Apple.
- L'agent des fenêtres intégrées sur iPhone est cité de mémoire.
- Le texte exact de la règle 4.8 n'a pas été relu aujourd'hui.
- webkit.org n'est pas joignable dans cette session : la page de WebKit est connue par le résumé de la recherche seulement.
