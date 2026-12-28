<!-- Vérificateur, si le lien ouvre Safari, et « Tout est prêt », recopié mot pour mot par l'orchestrateur (28 décembre 2026). -->

# Si le lien ouvre Safari, et « Tout est prêt » : le Vérificateur

**VERDICT : OK avec corrections.** Les trois morceaux et le message sont sûrs et justes dans l'ensemble. Une phrase contredit le code (la demande des notifications), l'aiguillage laisse passer la première cause de Back-end, et la limite de 16h50 ne laisse pas le temps de filmer.

**NOTE DE CLARTÉ : 7/10.** 6.2 ter, 6.2 quater et « Tout est prêt » se lisent d'une traite. 6.2 bis perd des points sur son geste 3 : neuf phrases et trois embranchements dans un seul geste.

## Ce que j'ai vérifié

**1. Les gestes, contre le code et la mémoire d'iOS**

- **La réinstallation ne perd rien : confirmé par le code**, pas sur un appareil.
  - L'application ne garde que le jeton de session, dans le trousseau (`jeu/public/natif.js`, ligne 11 ; `jeu/ios/App/App/ElenchosNatif.swift`, lignes 275 à 309).
  - « Me déconnecter » l'efface (`jeu/public/client.js`, lignes 109 à 114).
  - Rien d'autre n'est écrit sur le téléphone (`jeu/public/app.js`, ligne 650 ; `PrivacyInfo.xcprivacy`, ligne 7).
  - La limite 4 d'UX (« à confirmer par Front-end ») est donc levée pour le code.
- **La demande des notifications : la phrase du geste 4 de 6.2 quater est au mauvais endroit.**
  - L'application ne demande l'accord d'iOS qu'au toucher sur « Recevoir le message de 18h » (`app.js`, lignes 491 à 500). Jamais à l'ouverture du lien.
  - Après une réinstallation, l'interrupteur des Réglages sera éteint si iOS a remis l'accord à zéro (mémoire d'iOS). Le toucher ouvre alors la fenêtre d'iOS (`ecrans/reglages.js`, lignes 399 et 813).
  - Si le porteur refuse, l'interrupteur disparaît, remplacé par une phrase (`reglages.js`, lignes 810 et 821). Le geste 3 de 7.4 ne suffit alors plus : il faut passer par les Réglages de l'iPhone.
  - Pendant le film, Répondre propose un bouton pour le message de 18h quand l'accord n'est pas encore demandé (`ecrans/repondre.js`, lignes 470 à 486). Le porteur ne l'avait jamais vu.
- **Sélection « à la main » dans un e-mail (6.2 bis, geste 3) : fragile.**
  - Sur iPhone, un appui long sur un lien ouvre son menu, pas la sélection de texte (mémoire d'iOS).
  - L'e-mail ne contient que le lien (morceau 1.3, geste 6) : aucun mot voisin d'où partir.
  - Un lien sélectionné à moitié commence bien, ouvre Elenchos, puis l'écran dit que le lien ne marche pas. Le « Si ça bloque » de 6.2 renvoie alors à tort vers la déconnexion.
  - Le repli existe (« vous n'arrivez pas : geste 4 »). Je propose de sortir ce geste du morceau (correction 6).
- **Comparaison de 10 signes (6.2 ter, geste 4) : faisable.** Mais un « non » par erreur mène à recommander un report d'un jour. Une seconde lecture suffit (correction 8).
- **« Retirer de l'écran d'accueil » :** de mémoire, l'iPhone en français écrit « Supprimer de l'écran d'accueil ». Les deux choix commencent alors par « Supprimer » (correction 7).
- **TestFlight :** de mémoire, la première ouverture d'une application réinstallée montre un ou deux écrans de TestFlight. Le geste 2 fait aussi installer avant de lire le numéro (correction 7).
- **Le morceau 6.2 ter n'a pas de cas « téléchargé » pour le fichier du serveur.** La phrase de lundi le prévoit (D-191 point 6). Sans lui, le porteur écrirait « non », et l'équipe conclurait à la cause 1.

**L'aiguillage et le geste de lundi**

- Il en tient compte sur le fond : « oui » aux deux mène droit à 6.2 quater.
- Il le dit en jargon (« G2 b et G3 »), pas avec la phrase de lundi.
- **Il a un trou.** Lundi n'a vérifié ni l'identifiant d'équipe ni les 10 signes. Avec « oui, oui » lundi et un message de 18h « n'arrive pas » ou « je ne sais pas », il envoie la réinstallation sans contrôler l'identifiant. C'est pourtant la cause 1 de Back-end, « le seul maillon jamais observé ». Et « Après réinstallation : Safari. » conclurait alors « aucune cause connue », à tort.
- Deux jeux de phrases pour le même coup d'œil en 24 heures : « Serveur / Apple » lundi, « Fichier du serveur / Copie d'Apple » mardi.

**2. Sécurité : rien à signaler.** Aucun lien, aucune valeur, aucune capture ne revient à l'équipe. L'identifiant d'équipe n'est jamais écrit. Chaque ligne ▲ dit « sans le lien » ou « sans recopier ces pages ». D-048 tient.

**3. Les heures**

- Rien de 17h30 à 18h30 : tenu (6.2 ter le dit, et la règle des tâches 5 à 9 couvre le reste).
- « Pas après 16h50 » tient à la lettre, mais ne sert à rien : 5 minutes de réinstallation, 2 d'attente, puis 20 de film (6.2 et 6.3) mènent à 17h17. Le porteur s'arrêterait à 17h, peut-être avec un compte de la vidéo déjà créé. UX le signale lui-même (limite 5). Je recommande 16h30 (correction 4).

**4. « Tout est prêt »**

- « Au moins trois semaines de textes d'avance » : vrai le 29 et le 30, si la version de lundi est en ligne. La source est la marge de 21 jours du chemin (`chemin-app-store.md`, ligne 179) avec D-182 point 1, pas D-182 seul. Le message ne part pas après « Ancienne version remise : oui. » : la condition est gardée.
- « Vos réglages chez Scalingo sont en place » : trop large. Le coup d'œil vérifie un réglage éteint et un réglage absent, et l'alerte du nettoyage est reportée (D-189). Correction 9.
- « Rien d'autre n'y change » : peut devenir faux une heure plus tard, si la vidéo n'est pas jointe en 8.3. Correction 9.
- « Le lien ouvre bien le jeu : vous l'avez vu en filmant » : vrai dès la phrase de 6.3.
- « Environ 30 minutes, en quatre morceaux » : exact (8 + 7 + 7 + 8).
- Le fichier « Emporter mes données » est prouvé depuis lundi (D-188 point 11) : rien ne reste dû de ce côté.
- **Le report est bien posé comme une décision du porteur** dans 6.2 bis (« Ce sera votre décision : nous vous poserons la question »). Mais la question n'est pas écrite. Elle doit être prête avant mardi, en QCM (correction 5).

**5. Clarté.** 4, 5 et 4 gestes : dans la cible. Le geste 3 de 6.2 bis est le seul passage où le porteur peut se perdre. « Notre recommandation », en tête de 6.2 bis, est juste et honnête : à garder.

**Décisions touchées.** Aucune décision du porteur n'est modifiée. Phrases nouvelles et règle d'heure à inscrire par délégation, comme le dit UX.

## CORRECTIONS PROPOSÉES

**1. 6.2 quater, les notifications (contre le code).**
- Geste 4, remplacer : « Si l'iPhone vous demande d'autoriser les notifications d'Elenchos ▲, touchez **Autoriser** ▲. »
- Par : « Pendant le film, Elenchos peut vous proposer de recevoir le message de 18h, après votre réponse ▲ : n'y touchez pas. »
- « Ce que vous perdez », remplacer : « Rien, selon nous. » par « Presque rien. »
- Même paragraphe, remplacer : « Ce soir, en revenant dans votre compte, vous rallumerez le message de 18h s'il s'est éteint. Nous ne l'avons pas vérifié sur un iPhone. »
- Par : « L'iPhone oubliera sans doute que vous aviez autorisé le message de 18h. Ce soir, vous le rallumerez d'un toucher : nous vous dirons où. Nous l'avons lu dans le code, pas essayé sur un iPhone. »
- Aiguillage, ajouter : « Si 6.2 quater a été fait, mettre en tête de 7.4 : "Au geste 3, « Recevoir le message de 18h » sera sans doute éteint, à cause de la réinstallation. Touchez-le. L'iPhone demande alors d'autoriser les notifications ▲ : touchez **Autoriser** ▲." »

**2. Aiguillage, après la phrase de 6.2 bis.** Remplacer les deux sous-puces par :
- « si, lundi, le porteur a écrit "Serveur : oui. Apple : oui.", si le message de 18h arrive ("arrivé" lundi, ou "arrive" aujourd'hui), et si la tâche 3 a dit "Ancienne version remise : non." : envoyer 6.2 quater ; »
- « dans tous les autres cas (pas de réponse lundi, un "non", "téléchargé", ou un message de 18h pas sûr) : envoyer 6.2 ter. »
- Titre de 6.2 ter, remplacer « seulement si G2 b et G3 n'ont pas déjà été faits » par « sauf si les trois conditions de l'aiguillage sont réunies ».

**3. 6.2 ter, le cas « téléchargé » et les phrases de lundi.**
- Geste 2, ajouter une ligne : « Chrome télécharge un fichier au lieu d'afficher du texte : ne l'ouvrez pas. Écrivez-nous seulement : "Serveur : téléchargé." »
- Aiguillage, ajouter : « "Serveur : téléchargé." : le geste ne conclut pas ; envoyer 6.2 quater si le message de 18h arrive, sinon s'arrêter et juger. »
- Recommandé : reprendre partout les mots de lundi. « Fichier du serveur : » devient « Serveur : », « Copie d'Apple : » devient « Apple : ». « rien de lisible » reste, c'est un bon ajout.

**4. La limite d'heure.**
- Aiguillage, remplacer : « 6.2 quater ne part pas après 16h50 : la réinstallation doit être finie avant 17h. »
- Par : « 6.2 quater ne part pas après 16h30 : il faut 7 minutes pour réinstaller, puis 20 pour filmer, avant 17h. »
- Titre de 6.2 quater : « jamais après 16h30 ». Le texte du porteur garde « avant 17h, jamais après ».

**5. La question du report, à écrire maintenant.** Elle part après un message seul, quand le porteur a dit qu'il a lu. Elle sert pour les causes 1 et 2, pour « Après réinstallation : Safari. », et quand 16h30 est passé.
- Question : « Le lien ouvre encore Safari. Que décidez-vous pour l'envoi ? »
- « Reporter au mercredi 30 (Recommandé) » : la personne d'Apple entre dans le cercle de démonstration par ce lien ; mercredi, les textes d'avance suffisent encore.
- « Envoyer ce soir quand même » : la personne d'Apple risque de ne pas entrer, et les notes en anglais seraient à réécrire et à faire relire ; nous ne pensons pas y arriver ce soir.
- Aiguillage, remplacer « aucune cause connue, on s'arrête (Back-end). » par « aucune cause connue : on s'arrête, et la question du report est posée au porteur. »

**6. 6.2 bis, le geste 3 sort du morceau.**
- Le morceau garde trois gestes : fermer l'onglet, lire le début du lien, la question sur le message de 18h. Le porteur écrit sa phrase.
- Geste 2, seconde puce, remplacer « faites le geste 3 » par « passez au geste suivant, et écrivez "autre début" dans votre phrase ».
- Le texte du geste 3 devient un morceau à part, envoyé seulement après « Lien : autre début. », avant 16h30.
- Y ajouter, après « Touchez **Copier** ▲. » : « Prenez l'adresse en entier, jusqu'à son dernier signe. »
- Y ajouter une ligne de repli : « Elenchos s'ouvre, mais dit que le lien ne marche pas : le lien est sans doute coupé. Arrêtez l'enregistrement, et écrivez-nous seulement : "Lien : coupé." » (phrase nouvelle, à inscrire).

**7. 6.2 quater, les gestes 1 et 2.**
- Geste 1, remplacer : « Ne choisissez pas **Retirer de l'écran d'accueil** ▲ : l'application resterait installée. »
- Par : « Ne choisissez pas la ligne qui parle de l'écran d'accueil ▲ : l'application resterait installée. »
- Geste 2, remplacer : « Sous Elenchos, touchez **Installer** ▲. Lisez le numéro : il doit être `1.0 (28)` ▲. »
- Par : « Sous Elenchos, lisez le numéro : il doit être `1.0 (28)` ▲. Alors seulement, touchez **Installer** ▲. »
- Geste 4, ajouter : « À la première ouverture, TestFlight peut montrer un ou deux écrans d'explication ▲ : touchez **Suivant**, puis **Commencer à tester** ▲. »

**8. 6.2 ter, geste 4.** Remplacer : « `0/0`, une page d'erreur, ou 10 signes différents : "Copie d'Apple : non." »
- Par : « `0/0`, une page d'erreur, ou 10 signes différents, relus une seconde fois : "Copie d'Apple : non." »

**9. « Tout est prêt ».**
- Remplacer : « le lien de coupure et vos réglages chez Scalingo sont en place ; »
- Par : « le lien de coupure est fait, et les deux réglages regardés chez Scalingo sont comme il faut ; »
- Remplacer : « Rien d'autre n'y change. »
- Par : « Rien d'autre n'y change, sauf si une vidéo ne peut pas être jointe tout à l'heure : nous vous le dirions alors. »
- Note finale, remplacer « "Au moins trois semaines" vient de D-182 point 1 » par « vient de la marge de 21 jours du chemin (partie 2) et de D-182 point 1 ; vrai seulement avec la version de lundi en ligne ».

**10. Aiguillage, « voir la limite 3 ».** Le geste 5 de 8.4 vérifie déjà le début exact du lien : la première moitié de la limite 3 est faite.
- Remplacer : « Avant 8.4, voir la limite 3. »
- Par : « Mettre alors en tête de 8.4 : "Au geste 2, ne prenez pas « Copier l'adresse du lien ». Sélectionnez le lien avec la souris, puis faites Ctrl+C." »

## CE QUI EST CORRECT (ne pas retoucher)

- Le découpage en trois morceaux, un par appareil.
- « Notre recommandation » et « Ce sera votre décision : nous vous poserons la question ».
- « Vous ne changez rien, et vous n'ouvrez pas Elenchos vous-même » ; « Votre compte ne risque rien ».
- Les deux adresses de 6.2 ter, le Ctrl+F sur `io.github.ppcrepin.elenchos`, « rien de lisible », le geste 5 réservé au message de 18h pas sûr.
- « Nous n'en sommes pas sûrs » sur l'effet de la réinstallation.
- Les consignes de sécurité des trois morceaux et leurs lignes ▲.
- Dans « Tout est prêt » : les variantes [A], [B], [C], la vidéo jointe dite en tête de 8.4, la liste « Quand il ne part pas », « L'envoi, qui est votre geste ».
- Les deux phrases de Back-end non reprises (« pas bleu », « Après réinstallation : par le menu »).

## Limites

- **Lecture partielle, faute de temps.** Dans `docs/decisions.md`, j'ai lu D-102, D-182, D-188 à D-191. Je n'ai pas relu D-048 (je m'appuie sur ce qu'en disent D-190 et D-191), ni `projet.md`, ni `vision.md`. Je n'ai pas vu de rapport de Cohérence sur ces textes : cette relecture reste due.
- **Mémoire d'iOS, rien d'observé :** la remise à zéro de l'accord des notifications à la suppression, les mots « Supprimer de l'écran d'accueil », les écrans de TestFlight à la première ouverture, l'appui long sur un lien dans un e-mail. Tout cela porte un ▲ dans mes textes.
- **Le code est lu, pas essayé sur un iPhone.** Le mot exact du bouton de Répondre pour le message de 18h n'est pas vérifié.
- **Lundi n'a pas comparé les 10 signes** entre le serveur et Apple. Avec la correction 2, ce cas reste non vérifié quand le message de 18h arrive. Je le juge acceptable : il faudrait que le réglage ait changé depuis la dernière lecture d'Apple.
- **Je ne sais pas si le porteur a répondu lundi** au geste des deux pages. La correction 2 couvre les trois cas : oui, non, pas de réponse.
- **Si « Tout est prêt » part mercredi**, « vos phrases de la journée » couvre deux jours : à ajuster à la main.
- **À essayer avec une vraie personne**, si un iPhone est libre avant mardi : sélectionner une adresse seule dans un e-mail, et supprimer puis réinstaller une application de TestFlight.

Fichiers lus (dans le dépôt) : `docs/etape-6/rapports/si-le-lien-ouvre-safari-ux.md`, `docs/etape-6/rapports/si-le-lien-ouvre-safari-backend.md`, `docs/etape-6/rapports/message-lien-apple-verificateur.md`, `docs/etape-6/sortie/morceaux-mardi-29.md`, `docs/etape-6/sortie/annonce-mardi-29.md`, `docs/etape-6/chemin-app-store.md` (ligne 179), `docs/decisions.md`, `jeu/public/natif.js`, `jeu/public/app.js`, `jeu/public/client.js`, `jeu/public/ecran.js`, `jeu/public/ecrans/reglages.js`, `jeu/public/ecrans/repondre.js`, `jeu/ios/App/App/ElenchosNatif.swift`, `jeu/ios/App/App/SceneDelegate.swift`. Aucun fichier écrit.
