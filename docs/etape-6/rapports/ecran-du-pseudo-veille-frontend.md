<!-- Front-end, l'écran du pseudo et la veille, recopié mot pour mot par l'orchestrateur (28 décembre 2026). -->

# L'écran du pseudo et la veille : Front-end

Dans chaque réponse, je sépare **Code** (ce que le dépôt établit) et **Mémoire d'iOS** (ce que je sais d'iOS, sans l'avoir vérifié sur l'app 28).

**1. Veille, ou passage dans une autre app, puis retour**

Code :
- **L'écran reste le même.** Le pseudo tapé est gardé à chaque lettre, dans la mémoire du script seulement (`memoire.pseudo`, `jeu/public/ecrans/compte.js` l. 73-74 et 636). Rien n'est gardé dans le téléphone sauf le jeton de session.
- **Le pseudo n'est envoyé au serveur qu'au toucher d'une voie** (`pseudoDAbord`, l. 310-326). Avant ce toucher, il n'existe que dans cette mémoire.
- **Les réponses aux trois textes sont sur le serveur**, dans la session provisoire. Son jeton est dans le trousseau de l'iPhone, et la session dure 7 jours (compte.js l. 720 ; `ElenchosNatif.swift`, `Trousseau`).
- **Au retour, l'app relit l'état**, puis redessine tout l'écran (`app.js` l. 695 et 355-402, puis `replaceChildren` l. 274). Pendant la relecture, les boutons sont grisés une fraction de seconde. Le champ est recréé avec le pseudo gardé.
- **Cette relecture n'efface ni le pseudo ni l'étape.** Elle appelle `oublierLaSession()` sans l'option `parcours`, qui ne touche ni compte.js ni entree.js (`ecrans.js` l. 109-121). L'écran du compte n'est pas rechargé : il est déjà chargé.
- **Une seule exception** : si le serveur dit que la session a changé (échue, effacée ailleurs), tout le parcours est oublié (app.js l. 380-384). Ce n'est pas attendu en quelques minutes.
- **Sans réseau au retour**, l'écran reste, avec un bandeau.

Mémoire d'iOS :
- Le clavier sera fermé au retour. Le pseudo sera dans la case.
- Arrêter l'enregistrement par le témoin rouge ouvre une alerte du système : l'app ne passe pas en arrière-plan, et rien n'est relu.
- Si iOS ferme seulement la page intérieure de l'app (manque de mémoire en arrière-plan), Capacitor la recharge. On est alors dans le cas 2.

**2. Si iOS a fermé l'app**

Code :
- **À la réouverture**, l'app relit le jeton dans le trousseau et demande l'état. L'entrée est finie : l'app montre l'écran du bilan, le résultat des trois textes, avec le bouton « Créer mon compte » (`entree.js` l. 1268-1280 et 1097 ; `textes/entree.js` l. 90).
- **Un toucher sur « Créer mon compte » rouvre l'écran du pseudo, case vide.** Il faut retaper le pseudo (Dominique).
- **Rien n'est à rejouer**, et il n'est pas nécessaire de rouvrir le lien.
- Je n'ai pas vérifié ce que ferait un nouveau toucher sur le lien dans cet état. Mieux vaut le lui déconseiller.

**3. Au toucher de « Continuer avec Google »**

Code :
- **Deux échanges avec le serveur d'abord** : le pseudo, puis le début de la connexion. Les boutons sont grisés pendant ce temps. Si le pseudo est pris, une phrase s'affiche sous la case et rien ne s'ouvre.
- **Ensuite, une feuille du système s'ouvre, en mode privé** (`privee: true`, compte.js l. 360 ; `prefersEphemeralWebBrowserSession`, ElenchosNatif.swift l. 408). Elle n'ouvre que `https://accounts.google.com/…`.
- D'après les commentaires du code, ce mode privé n'utilise pas la session Google de Safari, et il faut retaper son mot de passe (ElenchosNatif.swift l. 193-194 ; compte.js l. 19-20).

Mémoire d'iOS :
- La feuille monte du bas et montre la page de connexion de Google, avec « Annuler » en haut.
- En mode privé, iOS ne montre pas l'alerte « Elenchos souhaite utiliser google.com pour se connecter ».
- **Google ne devrait proposer aucun compte déjà connu.** Il demande l'adresse.
- Deux propositions peuvent quand même paraître :
  - iOS peut proposer, au-dessus du clavier, une adresse et un mot de passe enregistrés dans l'iPhone. Ce n'est pas Google qui la fait.
  - Google peut proposer une clé d'accès après l'adresse.

**4. Phrase proposée pour le porteur** (à faire reprendre par UX, qui écrit les textes)

« Si l'iPhone se met en veille, rallumez-le : Elenchos revient sur le même écran, avec votre pseudo. S'il montre plutôt votre résultat aux trois textes, touchez « Créer mon compte », puis retapez le pseudo. Rien n'est à rejouer. Ne rouvrez pas le lien. »

**Décisions antérieures touchées** : aucune.

## Limites

- **Je n'ai pas relu en entier** `docs/decisions.md` ni `docs/projet.md`, à cause du temps fixé. Je n'ai lu que le code, les textes de l'app et le morceau 6.2/6.3.
- **Je n'ai pas vérifié en lisant les modules** les points suivants, qui viennent de ma mémoire :
  - l'instant exact où Capacitor 8 envoie l'événement de retour au premier plan (`@capacitor/app` 8.1.2) ;
  - le rechargement de la page intérieure si iOS la ferme ;
  - l'absence de l'alerte d'iOS en mode privé.
- **Je n'ai pas lu le code du serveur.** Que les réponses restent après une fermeture vient du client et de ses commentaires, pas du serveur.
- **À tester sur l'iPhone, en deux minutes** : verrouiller l'écran trois minutes, puis rouvrir. Le pseudo doit être là, et l'écran doit être le même.

Fichiers lus : `jeu/public/app.js`, `jeu/public/ecrans.js`, `jeu/public/ecrans/compte.js`, `jeu/public/ecrans/entree.js`, `jeu/public/natif.js`, `jeu/ios/App/App/ElenchosNatif.swift`, `jeu/ios/App/App/SceneDelegate.swift`.
