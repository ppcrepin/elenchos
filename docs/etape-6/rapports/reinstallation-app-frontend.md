<!-- Front-end, la réinstallation de l'app, recopié mot pour mot par l'orchestrateur (28 décembre 2026). -->

# La réinstallation de l'app : Front-end

Je distingue ce que **[code]** établit de ce qui vient de **[iOS, mémoire]**, c'est-à-dire de ce que je sais d'iOS sans l'avoir vérifié sur un iPhone.

## 1. Ce que l'app garde sur le téléphone, et ce que la réinstallation perd

**[code]**
- **Une seule chose est gardée : le jeton de session, dans le trousseau.**
  - C'est un élément unique (service `elenchos`, compte `session`), réglé `AfterFirstUnlockThisDeviceOnly` (`jeu/ios/App/App/ElenchosNatif.swift` l. 6 et 274-311 ; `jeu/public/natif.js` l. 11).
  - « Me déconnecter » l'efface. La suite est `reglages.js` l. 451-458, puis `app.js` `oublierJeton` l. 581-594, puis `client.js` l. 109-114 : dans l'app, l'effacement a lieu dans tous les cas.
  - Une seule exception : si le serveur n'a pas répondu (l. 454), rien n'est effacé et un message s'affiche. Si le porteur a revu l'accueil, le trousseau est vide.
- **Rien d'autre n'est écrit sur le téléphone.**
  - Aucun stockage local, aucun cookie, aucune base dans le navigateur intégré : la recherche ne trouve rien dans `jeu/public/`, et `CapacitorCookies` est éteint (`capacitor.config.json`).
  - Aucune préférence enregistrée : pas de module de préférences (`package.json` n'a que `app` et `push-notifications`), et `PrivacyInfo.xcprivacy` l. 7 dit qu'il n'y en a pas.
  - L'extension `Reception/NotificationService.swift` n'écrit rien.
  - Tout le reste vit dans la mémoire du script, qui disparaît quand l'app se ferme.
- **Compte, cercle, réponses :** l'app n'en garde aucun sur le téléphone. Elle les relit au serveur à chaque ouverture. Que le serveur les conserve, je le tiens de `CONTRAT.md`, pas du code serveur.

**[iOS, mémoire]** La suppression perd trois choses, dont une seule compte ce soir :
- **L'accord de l'iPhone pour les notifications d'Elenchos.** C'est la seule perte réelle.
- Le jeton de notification de l'app : il change d'ordinaire à la réinstallation. Sans conséquence, puisque le serveur n'en a plus pour ce téléphone depuis la déconnexion.
- Les fichiers internes de l'app : rien des nôtres.

Ce qui survit :
- Le trousseau survit d'ordinaire à la suppression, mais le nôtre est vide.
- Le lien « Se connecter avec Apple » est gardé du côté de l'identifiant Apple. Apple redonne le même identifiant, donc le même compte.

## 2. Le message de 18h

**[code]**
- **Quand l'accord est-il demandé ?** Jamais au lancement, jamais à la connexion. Seulement au toucher sur « Recevoir le message de 18h » : le bouton de la carte du soir (`repondre.js` l. 486), ou l'interrupteur des Réglages (`reglages.js` l. 399). Voir `app.js` `recevoirMessage` l. 491-509, « la seule demande d'accord à iOS », et `CONTRAT.md` 2.13.
- **À la connexion,** l'app lit l'accord d'iOS sans rien demander (`app.js` l. 401 et 477-486). S'il est déjà donné, elle envoie le jeton de notification toute seule. Sinon, elle n'envoie rien.
- **L'ancien jeton n'est pas remplacé.**
  - Il est déjà parti à « Me déconnecter » : la session et son abonnement sont révoqués (`CONTRAT.md` l. 492, comportement du serveur selon le contrat).
  - La nouvelle connexion ouvre une session neuve, et donc un abonnement neuf (`changerJeton` l. 548-561). Le règle est d'un abonnement par session (`CONTRAT.md` l. 502-504).
  - Conséquence : aucun message de 18h n'arrive sur cet iPhone entre la déconnexion et le retour dans le compte. Si le porteur revient après 18h, le premier message sera celui de demain. La réinstallation n'y change rien.
- **Ce que l'interrupteur reflète :** les deux à la fois (`reglages.js` l. 404-406). Allumé veut dire réglage du compte allumé (`message.actif`, valable pour tous ses appareils, D-029) **et** accord d'iOS donné ou cet appareil abonné.
- **Après la réinstallation, cas probable (iOS n'a encore rien demandé) :**
  - L'interrupteur paraît **éteint**, même si le réglage du compte est resté allumé.
  - Il porte la ligne « Pas de relance. Ton iPhone va te demander ton accord. ».
  - Un toucher n'appelle pas le serveur (le réglage est déjà allumé). Il ouvre la demande d'iOS. Avec « Autoriser », le jeton part et l'interrupteur s'allume.
- **Si iOS est sur « refusé » : toucher ne suffit pas.** Il n'y a même plus d'interrupteur. À sa place s'affiche « Pas de message de 18h. Pour changer d'avis : Réglages de l'iPhone › Notifications › Elenchos. » (`reglages.js` l. 810 et 821 ; `public/textes/reglages.js` l. 118). Une fois l'accord donné dans les Réglages de l'iPhone, l'app renvoie le jeton toute seule au retour au premier plan (`app.js` l. 695, 401 et 485). Aucun autre geste n'est nécessaire si le réglage du compte est allumé.

**[iOS, mémoire]**
- La suppression remet d'ordinaire l'accord à « jamais demandé ». Une ancienne note d'Apple disait qu'il pouvait être gardé tant que l'app n'était pas restée supprimée au moins un jour. Je ne sais pas ce que fait l'iOS actuel. Le code tient les trois cas.
- Après un refus, iOS ne redemande jamais.

## 3. Une fois déconnecté, l'app garde-t-elle quelque chose qui change la suite ?

**[code] Non.**
- La note d'accord (la carte), avec sa marque et son état « à jour », est au serveur : `POST /api/vu { objet: 'carte' }`, `entree.js` l. 446-459.
- Les « déjà vu » passent par la même route.
- Le seul objet local était le jeton, effacé.
- La seule chose qui change la suite n'est pas gardée par l'app : c'est l'accord d'iOS (point 2).

## 4. La phrase de 6.2 quater : à corriger

« Rien » est juste pour le jeu : compte, cercle et réponses. « Vous rallumerez le message de 18h s'il s'est éteint » est flou. L'interrupteur sera très probablement éteint. Un toucher demandera l'accord de l'iPhone. Et après un refus, aucun toucher ne suffit.

Texte proposé pour 6.2 quater, à faire valider par UX :

> **Ce que vous perdez.** Rien de votre jeu : vous êtes déjà déconnecté, et votre compte, votre cercle et vos réponses sont sur notre serveur, pas dans l'application. L'iPhone, lui, oubliera sans doute votre accord pour les notifications d'Elenchos. Ce soir, dans les Réglages d'Elenchos, « Recevoir le message de 18h » sera donc éteint : touchez-le, puis **Autoriser** ▲ quand l'iPhone vous le demande. Nous ne l'avons pas vérifié sur un iPhone.

7.4, geste 3, à compléter de la même façon :

> « Recevoir le message de 18h » doit être allumé. S'il est éteint, touchez-le, puis **Autoriser** ▲ si l'iPhone vous le demande. Si une phrase qui commence par « Pas de message de 18h » remplace l'interrupteur, suivez-la : Réglages de l'iPhone › **Notifications** › **Elenchos**, allumez **Autoriser les notifications** ▲, puis revenez dans Elenchos.

Une remarque sur 6.2 quater, geste 4 : « Si l'iPhone vous demande d'autoriser… » est sans danger. Mais la demande n'apparaît pas toute seule à l'ouverture du lien : seulement si le film fait toucher « Recevoir le message de 18h ».

## Limites

- Décisions antérieures touchées : aucune. Les deux textes ci-dessus sont des propositions pour UX, pas une décision.
- Pour tenir les 8 minutes, je n'ai pas relu `docs/decisions.md` ni `docs/projet.md` en entier. Je me suis appuyé sur le code et `CONTRAT.md`. Je n'ai pas lu le code serveur : ce que fait la déconnexion au serveur et l'abonnement par session viennent du contrat.
- **« Allumé » ne prouve pas que le serveur a reçu le jeton.** Si l'accord est donné mais que l'envoi échoue (20 secondes sans réponse), l'interrupteur s'affiche quand même allumé (`messageAllume`). L'envoi est retenté à chaque retour au premier plan. Si l'envoi avait été fait sans toucher, à la connexion, rien ne signale l'échec.
- Restent à voir sur l'iPhone de fabrication 28 :
  - L'accord est-il bien remis à « jamais demandé » après la suppression ?
  - Les mots d'iOS (« Autoriser », « Autoriser les notifications ») sont-ils bien ceux-là ?
  - La connexion avec Apple retrouve-t-elle le même compte ?
