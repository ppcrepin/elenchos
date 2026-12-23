<!-- Rapport de l'auteur (étape 3 : la relecture d'Apple pour les proches), recopié mot pour mot par l'orchestrateur (23 décembre 2026). -->

# Étape 3 : la relecture d'Apple pour les proches (UX et Juridique)

**Fichier créé, non commité :** `/home/user/elenchos/docs/etape-6/sortie/etape3-relecture-apple.md`. Je n'ai touché aucun autre fichier. Je n'ai rien fait chez Scalingo ni chez Apple. Je n'ai ouvert aucun dossier interdit. Le fichier ne contient aucun nom de modèle. Il n'est pas encore relu : il doit passer par Cohérence et le Vérificateur, sur le modèle de relecture prévu par D-071.

## Ce que contient le fichier
1. **Le message au porteur** (partie 1), selon D-082. Il commence par répondre à sa question : son proche n'a pas pu installer Elenchos parce qu'Apple doit d'abord relire le jeu. Le proche doit attendre, puis recevra un lien TestFlight et une nouvelle invitation. Les codes de décision ne figurent que dans les renvois, à la fin.
   - **Les gestes** : 23 gestes numérotés pour un PC Windows, en quatre parties, soit environ 35 minutes (3 + 15 + 10 + 6), puis l'attente.
   - **Ce qu'il ne doit jamais envoyer** : le lien du relecteur, ses mots de passe et codes, les clés, des captures de l'onglet Environment, son téléphone, des captures montrant une réponse.
   - **Les trois textes à copier** sont dans le message. La description de test et « What to Test » sont ceux de Juridique, mot pour mot. Les notes en anglais (environ 3 300 octets, sous la limite de 4 000) n'existent qu'en un seul exemplaire.
2. **Les notes pour Apple** (partie 2), corrigées pour aujourd'hui :
   - la phrase sur l'iPad est retirée, aucun iPad n'ayant été essayé ;
   - « Open in Elenchos » est retiré ;
   - « (Google is also offered) » est gardé, à condition que la connexion avec Google (5.5) soit faite. Le serveur ne propose le bouton que si les deux réglages Google sont posés.
   - « Signaler un problème » et « Créer mon cercle » sont gardés : j'ai vérifié dans f383ba0 qu'ils sont construits.
3. **Le prix** (partie 4) : 0 € pendant l'essai gratuit. Après l'essai, environ 0,0004 € TTC pour une minute de conteneur M, et 0,024 € TTC au pire pour une heure.
4. **La version à choisir** (partie 5) : la version `1.0 (N)` installée sur l'iPhone du porteur, sans attendre la prochaine, avec ses raisons.
5. **La question qui suit le message** (partie 6) : un seul QCM, sur le prix, posé après « j'ai lu ».
6. **Pour l'équipe, avant d'envoyer** (partie 7) : une liste de contrôles. Puis les parties « Limites et doutes » et « Décisions touchées ».

## Ce qui est vérifié, et ce qui ne l'est pas
- **Aide d'Apple, lue ce jour.** J'ai lu « Invite external testers », « Provide test information », « View tester feedback », « App build statuses », « TestFlight overview » et « App Review information ». Cela confirme la plupart des mots d'écran : Test Information sous Additional, External Testing, Add Builds, What to Test, Automatically notify testers, Submit Review, Tester Feedback › Disable, et les statuts Waiting for Review, In Beta Review, Ready to Test, Rejected. Les autres mots portent un ▲ (32 en tout, Windows et l'outil de Scalingo compris). La page « Submit a build for beta review » n'existe pas à l'adresse attendue.
- **La relecture des versions suivantes.** Apple écrit : « The first build you submit requires a full review, but later builds for the same version might not. » La phrase est vérifiée, mais c'est un « peut-être ». Pour en profiter, il faut garder le numéro de version 1.0, ce que prévoit déjà DECISIONS-TECHNIQUES 1.10.
- **Le prix n'est pas vérifié à la source.** `scalingo.com` et `doc.scalingo.com` ne répondent pas depuis cette session. Les faits viennent d'un moteur de recherche : one-off en taille M par défaut, 0,02 €/h, facturation à la minute, essai de 30 jours sans facturation, limite de 5 conteneurs. Le calcul se recoupe avec les 26 € TTC par mois des guides. Le brief parlait de 28 jours d'essai, les sources disent 30 : cela ne change rien aujourd'hui. Pour vérifier à la source, il faut autoriser ces deux sites dans les réglages réseau.
- **Non vérifié :** l'adresse du fichier .zip de l'outil Scalingo pour Windows, et les gestes Windows, jamais essayés sur un PC.

## Ce que l'orchestrateur doit savoir
- **Un refus d'Apple coûterait une fabrication.** D'après la page des statuts d'Apple, une version « Rejected » ne sert plus dans TestFlight, pour les testeurs internes comme externes, donc aussi pour le porteur. On ne sait pas si l'application déjà installée continue de s'ouvrir, ni si cette version peut encore partir à l'App Store. Je l'ai dit au porteur en une phrase.
- **Une invitation est déjà partie** chez un proche, avant les préalables prévus par D-083 point 2. C'est sans effet sur les données : ce proche ne peut rien installer. Cette invitation ne servira pas, car la vidéo efface le cercle du porteur. D'où, dans le message, « une nouvelle invitation » et « n'envoyez encore rien à vos proches » après l'accord d'Apple.
- **Désaccord nommé.** UX, dans son rapport sur le premier jour (limite 3), et `premier-jour-propositions.md` (« Après les réponses », point 4) voulaient faire relire la prochaine version. Ce guide recommande l'inverse, comme le demandait le brief. Ce point 4 est à corriger.
- **Une phrase devenue fausse dans le brouillon 5.6.** Sa ligne « Un proche n'a pas d'iPhone » dit encore qu'Android ne peut pas jouer, ce qui est faux depuis D-094. Je ne l'ai pas corrigée : ce fichier n'était pas dans mon périmètre.
- **Avant d'envoyer le message**, trois conditions :
  - la connexion avec Google (5.5) est confirmée ;
  - il reste assez de jours de textes pour toute la durée de la relecture (contrôles C26 et C27) ;
  - le serveur sert le fichier des liens universels.
- **Lecture à confirmer par Cohérence** : demander cette relecture ne demande pas d'« allez-y », puisque c'est un geste du porteur, sans mise en ligne ni fabrication.
