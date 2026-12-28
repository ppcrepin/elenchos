<!-- Back-end, la fusion par erreur et l'effacement du compte de test, recopié mot pour mot par l'orchestrateur (28 décembre 2026). -->

# La fusion par erreur et l'effacement du compte de test : Back-end

## 1. La fusion par erreur (6.3, avec le Gmail habituel)

**Ce que le code établit.** Le serveur trouve l'identité Google déjà liée au compte de test. Il ne crée aucun compte. Il retrouve le compte de test et y fond le joueur provisoire (`connexion.ts` l. 343-345 et 323-330 ; `fondre`, `routes/compte.ts` l. 189-237).

**Ce que devient le joueur provisoire**
- **Ses réponses d'entrée.** Elles ne sont recopiées que pour les textes auxquels le compte n'a pas répondu (`ON CONFLICT DO NOTHING`, `compte.ts` l. 217-223). Le trio d'entrée est le même pour tous les cercles (`cercles.ts` l. 238-245). Le compte de test y a déjà répondu pour entrer dans le vrai cercle. Rien n'est donc recopié, et ses propres réponses restent (règle 7).
- **Son accord.** Il n'est recopié que si le compte de test n'a pas d'accord de même version ou plus récent (l. 206-212). En temps normal, rien ne change.
- **Son pari sur Camille et le lien du cercle de démonstration.** Ils ne passent jamais à un compte qui existait déjà (migration 0009, point 7, l. 363-381). Le compte de test ne reçoit aucun défi en cours.
- **Le pseudo tapé (« Dominique »).** Il était rangé sous le joueur provisoire et disparaît avec lui. Le pseudo du compte de test ne change pas.
- **Le joueur provisoire lui-même.** Il est ensuite effacé (`connexion.ts` l. 327), avec sa session et sa marque de relecteur. La migration 0022 (point 1) décrit ce cas précis.

**Le cercle de démonstration**
- Il est bien né, à la première réponse d'entrée de 6.2 (`demonstration.ts` l. 159-202).
- Quand le joueur provisoire est effacé, la base vide son lien (`ON DELETE SET NULL`, 0001 l. 191). Le déclencheur range alors le cercle, puisqu'il n'y reste aucune vraie personne. Camille, Sacha, Alex, Morgan et leurs réponses partent avec lui (0009, point 5 et l. 266-304).
- Il n'y a rien à nettoyer à la main.

**Pour le compte de test et le vrai cercle**
- La fusion ne fait entrer personne dans un cercle et n'envoie aucune annonce d'arrivée (`connexion.ts` l. 324-330).
- Le père ne voit aucun nouveau visage, aucun pseudo changé, aucune réponse en plus.
- Le téléphone Android reste connecté. Une seule session s'ajoute, celle de l'iPhone (l. 329).
- Le seul vrai risque vient de la suite, si le porteur continue. Une réponse au texte du jour avec ce compte serait définitive, et révélée au père à 18h. Un geste dans Deviner compterait dans le vrai cercle. Le geste 3 de 6.3 l'arrête avant.

**La conduite la plus sûre**
1. Ne rien toucher dans Aujourd'hui. Ne toucher ni « Quitter » ni « Tout effacer ».
2. Si un écran s'ouvre avant les onglets (une révélation du compte de test, par exemple), n'y rien jouer. Le fermer ne touche que ce compte (`revelation.ts` l. 931). Front-end doit donner le bouton.
3. Aller dans **Moi** › **⚙ Réglages**. « Pseudo » montre celui du compte de test, « Connexion » dit Google. Toucher **Me déconnecter**, puis confirmer sur « Te déconnecter ? ».
4. C'est tout. Ce geste ferme la seule session de l'iPhone et son abonnement au message de 18h (`reglages.ts` l. 10 et 243-250 ; 0001 l. 416). Hypothèse : sans ce geste avant 18h, l'iPhone pourrait recevoir le message de 18h du compte de test.

**Refaire 6.2 tout de suite : oui, avec le même lien.** Le lien de relecture sert plusieurs fois et n'est jamais lié à personne (0009, point 1, l. 5-10 et 53-54). Chaque ouverture fait naître un cercle neuf (point 2). Il faut seulement que le lien ait moins de 30 jours et n'ait pas été retiré. Le même pseudo peut resservir. Ensuite, 6.3 avec le nouveau Gmail.

**Une découverte utile pour UX.** Sur l'iPhone, la page de connexion Google s'ouvre en mode privé (`public/ecrans/compte.js` l. 360 ; `ios/App/App/ElenchosNatif.swift` l. 408, `prefersEphemeralWebBrowserSession`). Elle ne reprend pas la session Google de Safari et n'en garde rien. Conséquences :
- Google ne peut pas connecter le Gmail habituel sans rien demander. La crainte du Vérificateur (ses limites) ne tient pas sur l'iPhone.
- Google ne proposera sans doute aucun compte : le porteur tapera l'adresse. Le bouton « Utiliser un autre compte » des corrections 2 et 3 n'apparaîtra sans doute pas.
- Hypothèse : le piège probable est le clavier de l'iPhone. Il peut proposer l'adresse et le mot de passe du Gmail habituel, enregistrés dans le trousseau. Le geste 2 de 6.3 devrait le dire.
- C'est la même application sur l'iPad (7.3). Rien de cela ne vaut pour le jeu ouvert dans un navigateur.

## 2. L'effacement B (« Tout effacer » sur le compte de test)

**Ce que le code établit.** « Tout effacer » fait trois choses, dans l'ordre : l'accroche de Deviner, le départ de toutes ses places, puis l'effacement du joueur et de tout ce qui porte son numéro (`reglages.ts` l. 18-31 et 204-218).

- **Message au père : aucun** (l. 31, D-045). Le visage disparaît de Le Cercle.
- **Les réponses du compte de test** sont toutes effacées (0001 l. 209).
- **Les cartes dont il était l'auteur** partent, tous jours confondus, passés compris (0001 l. 245-247 et 271).
  - Dans la manche en cours, pas encore révélée, leurs points sont retirés des comptes de la semaine du père (`deviner.ts` l. 833-895).
  - Dans les manches déjà révélées, la carte disparaît de l'écran, avec le point du jour. Les points de la semaine restent : ce sont les « scores figés » (D-067 ; `revelation.ts` l. 39-45).
- **Les cartes où le père avait posé le visage de ce compte** (sur la carte du porteur, par exemple) :
  - dans la manche en cours, la carte redevient vide, sans compter comme une passe. Le père peut la rejouer tant qu'il n'a pas validé (0015 l. 97-99 ; 0001 l. 251-253) ;
  - pour un jour déjà révélé, un « jumeau » devient « juste » (0015 l. 100-103).
- **Les révélations.** Celle qui court perd la carte du compte de test. Une étape disparue est remplacée par la suivante (`revelation.ts` l. 64-65). L'avis du cercle ne se montre qu'à partir de trois réponses (l. 20-21) : à deux, il disparaît.
- **Les titres.** Ceux du compte de test passent à « un ancien membre ». Son Pas de Côté est effacé (0001 l. 322-331 ; 0015 l. 104).
- **Le portrait du père.** Il se calcule sur ses seules réponses (`portrait-du-joueur.ts` l. 60) et ne change pas.
- **La suite.** L'éveil du jour est figé juste avant le départ (`deviner.ts` l. 51-56 et 843-844) : la manche en cours reste jouable. Au 18h suivant, le cercle n'a que deux membres et s'endort (règle 5). Il n'y a plus de manche. Le dimanche 3 janvier, un cercle endormi n'a pas de titres (`revelation.ts` l. 56-59). Le message de 18h du père continue, car il a encore un cercle (0015 l. 112-120).
- **Le compte réel du porteur** subit les mêmes effets.
- **Si le compte de test n'a pas répondu** au texte deviné, il n'a aucune carte. Seul son visage disparaît des choix proposés.

**Le moment.** Lundi après 18h30 et mardi matin tombent dans le même jour de jeu, de lundi 18h à mardi 18h (`deviner.ts` l. 15). Le code les traite à l'identique. Seul compte ce que le père a fait entre-temps :
- s'il n'a pas encore ouvert Deviner, sa manche se tire sans le compte de test, et il n'a rien à perdre ;
- s'il l'a déjà ouverte, les cartes de ce compte partent, avec leurs points du jour.

Hypothèse sur ses habitudes : s'il joue tard dans la soirée, le lundi juste après 18h30 lui retire le moins. Aucun des deux moments ne touche aux points déjà révélés. La garde « jamais de 17h30 à 18h30 » proposée par UX est prudente ; je n'y vois rien à changer. La condition que pose la correction 10 du Vérificateur est remplie.

## Limites

- J'ai seulement lu le code. Je n'ai rien exécuté et je n'ai lu aucun test. La version en ligne et celle de TestFlight peuvent différer. En particulier, la connexion Google privée suppose une version de l'application qui contient `compte.js` l. 360.
- **Hypothèse sur le trio d'entrée** : il n'a pas changé depuis l'entrée du compte de test. S'il a changé, la fusion recopierait trois réponses d'entrée dans le compte de test. Elles entreraient dans son portrait, que le père peut voir (`portrait-du-joueur.ts` l. 60 ; 0002 l. 435).
- **Le rangement du cercle de démonstration** dépend du déclencheur lancé quand la base vide le lien. C'est le fonctionnement habituel de PostgreSQL, et la migration compte dessus (0009 l. 288-289). Je ne l'ai pas vérifié en le faisant tourner. Un essai local, horloge réglée sur mardi 16h, ferait foi.
- **Points non suivis jusqu'au bout** :
  - si l'avis du cercle disparaît aussi quand on revoit une révélation déjà vue ;
  - L'Original et Le Pont, qui peuvent changer faute d'un membre ;
  - à quoi ressemble une manche du père qui n'aurait plus que la carte du porteur.
- Je n'ai pas lu en entier `docs/decisions.md` ni `docs/projet.md`. D-111 point 3 n'est connu que par le rapport du Vérificateur.
- **Décisions antérieures touchées : aucune.** L'analyse du moment précise D-111 point 3 (« après la révélation de 18h ») sans le changer : pour le code, lundi soir et mardi matin reviennent au même.
- **À tester avec une vraie personne** : le geste 2 de 6.3, sur l'iPhone, avec un clavier qui propose le Gmail habituel.

Fichiers clés : `jeu/src/serveur/connexion.ts`, `jeu/src/serveur/routes/compte.ts`, `jeu/src/base/migrations/0009-demonstration.sql`, `jeu/src/base/migrations/0022-relecteurs.sql`, `jeu/src/serveur/routes/reglages.ts`, `jeu/src/serveur/routes/deviner.ts`, `jeu/src/base/migrations/0015-departs.sql`, `jeu/src/base/migrations/0001-tables.sql`, `jeu/public/ecrans/compte.js`, `jeu/ios/App/App/ElenchosNatif.swift`.
