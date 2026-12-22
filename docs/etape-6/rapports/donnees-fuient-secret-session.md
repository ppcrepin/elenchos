# Back-end : changer `SECRET_SESSION` en cours de journée, 22 décembre 2026

*Back-end, en lecture seule ; l'orchestrateur a enregistré ce rapport tel quel. Question posée par la correction 6 du Vérificateur (`rapports/donnees-fuient-verification.md`) sur `sortie/si-les-donnees-fuient.md`.*

**1. À quoi sert SECRET_SESSION.** Le serveur en tire une clé distincte par usage (`jeu/src/serveur/crypto.ts:25-37`).
- Sessions : l'empreinte du jeton de session, écrite en `sessions.ts:58` et lue en `sessions.ts:68` (appelée par `serveur.ts:254`).
- Liens : l'empreinte du jeton des invitations, des liens de créateur et du lien du relecteur (`routes/entree.ts:130`). Elle est écrite en `routes/cercles.ts:411`, `routes/entree.ts:424`, `outils/lien-createur.ts:35` et `outils/lien-relecture.ts:40`, et lue en `routes/entree.ts:367, 479, 495, 573`.
- Codes de connexion : le code e-mail et son adresse (`connexion.ts:515-516`, utilisés l. 544, 574 et 585 ; cette voie est éteinte sans `VOIE_EMAIL`, `config.ts:289-292`) ; le code de retour de Google (`connexion.ts:468, 485`).
- Tirage : Deviner (`routes/deviner.ts:619`, lu l. 630, 636, 642, 694) ; titres et surprise (`routes/revelation.ts:113-115`, utilisés l. 473, 621, 691) ; `routes/repondre.ts:205` ; `principal.ts:168, 172`.
- Contrôle au démarrage : le serveur refuse que deux des trois clés aient la même valeur (`config.ts:205, 209`).
- Les usages « abonnement » et « comparaison » sont déclarés (`crypto.ts:27`) mais jamais utilisés. Rien d'autre n'en dépend : ni les identités, ni les réponses, ni les clés d'Apple, ni le limiteur, qui a son propre secret (`limiteur.ts:177`).

**2. Si on la change en cours de journée.**
- **Deviner, manche déjà ouverte.** Les cartes, leur ordre, la carte « qui et pourquoi », les paris et les verdicts sont écrits en base, à l'ouverture et à chaque geste (`routes/deviner.ts:645-655, 710-712`). Le verdict se recalcule sans tirage (l. 530-536), le rejugement d'une réponse en retard aussi (l. 414-482). Seuls les visages proposés se recalculent (l. 26-27 et 288-289), avec le tirage de R8 (`regles/cartes.ts:201, 251`).
  - Joueur dans un seul cercle : rien ne change.
  - Joueur dont deux cercles partagent un proche : le visage de ce proche peut changer de cercle, sauf s'il est l'auteur d'une carte déjà écrite. Un pari déjà posé sur lui reste sur sa carte, avec son verdict. Mais ce visage peut alors être posé aussi dans l'autre cercle, ce qui enfreint R8 (D-065, point 1) ce jour-là. La carte d'un proche pas encore servie peut aussi n'être servie nulle part.
- **Deviner, manche pas encore ouverte.** Ses cartes seront autres, mais personne ne les a vues : elles ne s'affichent qu'à l'ouverture (R10).
- **Réponses à vos deux questions.** Un pari peut-il atterrir sur une autre carte ? Non. Un verdict peut-il changer ? Non.
- **Révélation et « Revoir la révélation ».** Elles lisent les cartes, les paris et les verdicts écrits. Le tirage n'y sert qu'aux titres (`routes/revelation.ts:473`). Rien ne change.
- **Titres et surprise de la semaine.** Le tirage ne sert qu'à départager une égalité (`regles/titres.ts:132, 150, 178`).
  - Une fois figés, rien ne change : ils se figent à la première lecture à partir de 18h10, ou par le planificateur avant le ménage (`routes/revelation.ts:253-277, 672-699`).
  - Le dimanche entre 18h et 18h10, ils sont calculés sans être écrits : un départage vu avant le changement peut changer après.
  - « Des titres ce soir ? » (le message de 18h et le compte à rebours) ne dépend pas du tirage (l. 617-625).
- **Sessions.** Tout le monde est déconnecté. Les comptes se retrouvent par `CLE_IDENTITES`. Exception : un joueur provisoire (un invité pas encore inscrit, session de 7 jours, `routes/entree.ts:509`) n'a aucun moyen de revenir. Son défi est perdu et il lui faut un nouveau lien.
- **Liens.** Tous les liens déjà fabriqués ne s'ouvrent plus et répondent « inconnu » : invitations, liens de créateur (outil et « Créer mon cercle ») et lien du relecteur. Ce dernier est à refaire avec `outils/lien-relecture.ts`, puis à recopier dans les notes d'App Store Connect ▲. Un défi déjà commencé par un compte continue : la base compare deux empreintes déjà écrites (`routes/entree.ts:233`), et l'application n'envoie le jeton qu'au premier texte (`contrat.ts:356-359`).
- **Message de 18h.** Le jeton de l'appareil est gardé tel quel (`routes/message.ts:32`), et l'envoi ne vérifie pas la session (`planificateur.ts:170-174`). Le message continue donc d'arriver, même déconnecté, jusqu'à l'échéance de l'ancienne session (30 jours au plus). Après reconnexion, un seul message part par appareil (`DISTINCT ON jeton`).
- **Ce qui était en cours.** Un code e-mail en attente est refusé comme faux. Une connexion Google en cours répond « connexion expirée ». Rien d'autre en base n'a été calculé avec l'ancienne clé.

**3. L'heure.** Le changement est sûr sans code : rien n'est perdu, et aucun pari ni verdict ne bouge.
- L'effet sur Deviner ne touche que la journée de jeu en cours, commencée au dernier 18h. Il est donc plus faible quand on rouvre peu après 18h, et nul si le jeu a été coupé avant 18h et rouvre après.
- Jamais de 17h30 à 18h30 : un redémarrage pendant l'envoi du message de 18h peut en empêcher un de partir, et il n'est plus rattrapé après 18h30 (`planificateur.ts:7-10, 49-50`).
- Recommandé : un soir de semaine, entre 19h et 20h.
- Code utile plus tard, pas avant ce changement : une graine tirée au hasard pour chaque jour, gardée en base jusqu'à ce que les titres soient figés, sans lien avec aucune clé. Une clé de tirage séparée ne suffirait pas : elle fuirait avec les autres réglages.

**4. Cellule « Ce qui casse »** (à remplacer en entier : « sans rien perdre » est faux pour les invités pas encore inscrits) :
« Tout le monde est déconnecté et se reconnecte avec Apple ou Google ; réponses, scores, paris et titres restent. Un invité qui n'a pas encore son compte perd son défi : envoyez-lui un nouveau lien. Les liens déjà envoyés ne s'ouvrent plus (invitations, créateur, relecteur d'Apple) : à refaire. Le message de 18h continue. Rouvrez de préférence un soir de semaine entre 19h et 20h, jamais de 17h30 à 18h30. Le dimanche de 18h à 18h10, un titre départagé au sort pourrait changer. Le reste de la journée, chez un joueur de plusieurs cercles, un proche commun peut être proposé dans un autre cercle ; aucun pari ne change. »

**Décisions antérieures touchées** : aucune. Le créneau 19h-20h respecte D-043, point 2 (suspendu par D-075). Une manche ouverte changée en cours de journée peut enfreindre R8 (D-065, point 1) ce jour-là : c'est dit, pas décidé.

**Limites** : constaté en lisant le code, sans essai. Il faudrait un test : changer la clé à midi chez un joueur de deux cercles qui partagent un proche. Deux points restent incertains ▲ : ce qu'affiche l'application quand un pari est posé sur un visage qui n'est plus proposé, et le chevauchement possible des deux clés pendant quelques secondes au redémarrage chez Scalingo. Si la voie e-mail est allumée un jour, `SECRET_SESSION` et une copie de la base suffiraient à retrouver un code e-mail encore valable (6 chiffres) : il faudrait alors changer la clé sans attendre.
