# Vérification : le guide Google (5.5) et les captures de l'App Store

*Vérificateur, sur un modèle différent de la session principale, 21 décembre 2026, tard. Lecture seule ; l'orchestrateur a enregistré ce rapport tel quel. Sources lues : D-054, D-063, D-075 à D-077, le guide, les deux rapports d'auteur, `google.ts`, `config.ts`, `connexion.ts` (par recherche), `ecrans/compte.js`, `textes/compte.js`, `ElenchosNatif.swift` (par recherche), la fiche des textes, les quatre images. Non relus : `docs/projet.md` et le journal en entier, `sessions.ts`, `app.js`, `CONTRAT.md`.*

## A. La section 5.5 « La connexion avec Google »

**VERDICT : OK avec corrections.** Les faits tiennent, aucun geste ne fait sortir un secret, mais le guide laisse croire que Google peut attendre après l'envoi à Apple, ce qui change D-075 point 1 sans le dire.
**Clarté : 7/10.** Quatorze gestes bien découpés ; le geste 5 porte trop d'idées, et les ▲ sont très nombreux (inévitable sans écran vu).

**Faut-il faire 5.5 avant la sortie ? Oui, et plus tôt : avant l'envoi à Apple.** Trois raisons :
- D-075 point 1 met « le compte (Apple et Google) » dans la première version.
- Le relecteur d'Apple doit voir ce que les joueurs auront ; les notes disent « Google is also offered » seulement si les deux réglages sont posés ce jour-là (`sortie/juridique.md` l. 436 et 455).
- Allumer Google après la relecture mettrait devant de vrais joueurs une voie jamais essayée avec le vrai Google.

Sortir sans Google reste possible, mais c'est une décision du porteur, à poser en QCM, pas un geste de l'équipe.

**Exactitude : vérifiée, rien de faux.**
- Adresse de retour : `google.ts` l. 33 à 37, 86, 113. Portée `openid` seule : l. 89.
- Les deux noms signalés sans bloquer le démarrage : `config.ts` l. 280 à 287.
- Bouton non dessiné sans les réglages : `compte.js` l. 163 et 428. Feuille privée : l. 238 ; `ElenchosNatif.swift` l. 222 et 408.
- « J'ai déjà un compte » ouvre « Retrouver ton compte » quelles que soient les voies : `compte.js` l. 644. « Créer mon cercle » sous l'avis : l. 466.
- Messages cités : `textes/compte.js` l. 27, 78, 80, 82, 84. « jeton refuse » : `connexion.ts` l. 461.
- `scalingo.io` absent de la liste des suffixes publics : vérifié sur la copie locale.

**Secrets, 0 €, carte : rien à signaler.** La fenêtre de Google reste ouverte jusqu'au rangement, pas de fichier JSON, la ligne « 5.5 faite » ne demande aucun secret, et l'arrêt devant toute carte est dit trois fois (D-063).

**Corrections**
1. **l. 32 et l. 341 (décision modifiée sans le dire).** Remplacer « Elle ne bloque ni TestFlight ni l'envoi à Apple » et « rien ne bloque : ni TestFlight, ni l'envoi à Apple » par : « Elle ne bloque pas TestFlight. Elle se fait avant l'envoi à Apple : la première version prévoit Google (D-075), et le relecteur d'Apple doit le voir. » l. 32, colonne « Quand » : « Après 5.3, avant l'envoi à Apple ». Même changement dans le titre de 5.5 (l. 340), à l. 18 et à l. 245 (« quand vous voulez après 5.3 »). l. 343 : « Le mieux : avant » devient « À faire avant ».
2. **l. 338.** Remplacer la dernière phrase par : « Après ces deux révélations, et 5.5 faite, l'équipe vous propose l'envoi à Apple (D-075). »
3. **l. 445 (même défaut).** Remplacer la cellule de droite par : « L'équipe vous pose la question avant l'envoi : attendre Google, ou sortir avec Apple seul et ajouter Google ensuite. Sortir sans Google change D-075 : c'est vous qui tranchez. Si vous choisissez Apple seul, vous retirez les deux lignes `GOOGLE_…` et vous redémarrez. »
4. **l. 439 et 440 (il peut se tromper de panne).** De mémoire, Google titre « Accès bloqué » ses trois pages d'erreur. Fusionner les deux lignes : « La page de Google affiche « Accès bloqué » ▲ (5.5, geste 12) | Lisez la ligne « Erreur … » sous le titre ▲. `403 : access_denied` : l'écran d'accord est encore en mode Test (geste 5, **Publier l'application**). `400 : redirect_uri_mismatch` : l'adresse de retour du client est mal copiée (geste 6). `401 : invalid_client` : `GOOGLE_ID_CLIENT` est mal copié chez Scalingo (corrigez, enregistrez, redémarrez). Fermez la page (**Annuler** ▲), attendez un quart d'heure, recommencez au geste 11. Autre code : écrivez-le-nous. »
5. **l. 350 (l'adresse d'assistance se décide au geste 1, pas au geste 3).** Ajouter : « Si l'adresse de `RESPONSABLE_CONTACT` (3.7) est une adresse Gmail, connectez-vous avec ce compte-là : Google peut montrer aux joueurs l'adresse du compte qui crée le projet. Sinon, une seconde adresse à vous devient publique (D-076, point 4, n'en a accepté qu'une) : écrivez-nous avant de commencer. »
6. **Durée.** « 25 min environ » devient « 25 à 40 min » (l. 18, 32, 340) : aucun écran de Google n'a été vu.
7. **l. 413.** « [l'adresse ou le nom affiché] » devient « [le nom ou l'adresse de site affiché à la place d'« Elenchos », pas votre adresse e-mail] ».
8. **Cadre du haut (l. 12 à 14).** Ajouter une puce : « Entre 5.3 et l'envoi à Apple : 5.5, la connexion avec Google (25 à 40 min). »
9. **Après le circuit :** l. 16 et l. 482 à compléter avec ce verdict ; dans `sortie/point-du-matin-22-decembre.md` l. 34, « avant la sortie sur l'App Store » devient « avant l'envoi à Apple ».

**À ne pas retoucher :** l'ordre des cinq blocs, la fenêtre gardée ouverte, la vérification par « J'ai déjà un compte » qui s'arrête à « Aucun compte… », les trois réserves d'horaire, le renvoi à D-054 point 2.

**Limites.** La création d'un compte par Google ne sera jamais essayée avec le vrai Google avant le relecteur d'Apple. Le refus d'un compte d'organisation (`hd`) reste non vérifié. Ce que la page de Google montre aux joueurs (`scalingo.io` ?) est à remonter au porteur par UX dès sa ligne « 5.5 faite ».

## B. Les quatre captures et leurs légendes

**VERDICT : À reprendre pour les captures 1 à 3 (Contenu puis Front-end) ; capture 4, légendes et mise en page : OK.** Un texte inventé sous « Un vrai texte de l'Assemblée nationale », avec la légende « Chaque jour, un vrai texte de l'Assemblée. », est une affirmation fausse sur la vitrine.
**Clarté des légendes : 8/10.** Lues en une fois, même en vignette ; la ligne forte est grande, les contrastes sont bons.

**Acceptable ? Non.**
- Pour Apple : les captures doivent montrer l'application telle qu'elle est (règles 2.3.3 et 2.3.7, déjà citées par l'outil lui-même). Le relecteur ne le verrait sans doute pas ; ce n'est pas une raison.
- Pour le projet : « vrai texte » est le cœur de la promesse et le mot de la fiche. Un faux texte de loi, à quatre mois de la présidentielle, est le pire endroit pour une approximation.
- Les proches inventés (Camille, Hugo, Inès, Paul) sont acceptables : c'est un cercle de démonstration, sans personne réelle.

**Corrections**
1. **Remplacer les textes inventés par ceux des deux premiers jours du jeu, que le porteur aura déjà joués au moment de l'envoi.** Rien ne lui est montré à l'avance, ce qui était la raison des faux textes. Captures 2 et 3 (« Hier : … ») : le texte du premier jour, avec ses vraies raisons. Capture 1 : le texte du deuxième jour. Contenu donne titres, lignes et raisons mot pour mot, après la deuxième révélation ; Front-end relance l'outil.
2. **Contenu et Juridique valident ces deux textes pour la vitrine** (aucun mot qui penche, `sortie/juridique.md` partie 6). Si l'un ne convient pas, prendre un autre texte déjà révélé. Ne jamais retirer l'étiquette « Un vrai texte… » de l'écran : la capture ne montrerait plus l'application.
3. **Fiche des textes, partie 2, sous le tableau, ajouter :** « **Ne pas envoyer à Apple en l'état.** Les captures 1 à 3 montrent encore des textes inventés. Elles sont refaites avec les textes des deux premiers jours, après la deuxième révélation. »
4. **Capture 4 (facultatif, à faire trancher par UX).** La ligne forte ne décrit pas l'écran. Inverser : forte « Le dimanche, les titres de la semaine. », petite « Entre proches, de 3 à 10. »
5. **Captures 3 et 4 : les deux tiers de l'écran sont vides.** Apple ne refuse pas pour cela, mais c'est faible pour une vitrine. À regarder par Direction artistique, qui n'a pas relu (défaut de circuit signalé par l'auteur lui-même) : cadrer plus serré, ou montrer le moment où plusieurs proches sont révélés.

**Ce qu'Apple pourrait refuser d'autre : rien de net.** Format 1290 × 2796 sans transparence, pas de cadre d'appareil ni de marque d'Apple, pas de prix ni de superlatif. À vérifier par Front-end : qu'aucune capture iPad n'est exigée (D-077 point 2, jeu en mode iPhone) et que le sous-dossier `ecrans/` n'est pas envoyé.

**À ne pas retoucher :** les légendes 1 à 3 mot pour mot, la typographie française, les deux palettes jour et soir, l'outil qui refuse de composer si la fiche et le code diffèrent.

## Décisions touchées
- D-075 point 1 : le guide l'assouplissait (corrections A1 à A3). Aucune autre.
- D-076 point 4 : une seconde adresse publique possible (correction A5).

## Limites de cette relecture
- Aucun écran de Google ni d'App Store Connect n'a été vu ; les mots de Google cités en A4 sont de mémoire.
- Je n'ai pas ouvert le lot des textes : la correction B1 suppose que les deux premiers textes conviennent à une vitrine.
- Second regard, pas regard indépendant.
