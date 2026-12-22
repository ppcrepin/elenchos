# Cohérence — relecture officielle du 22 décembre 2026 (D-071) : guides et documents de la sortie

*Cohérence, sur le modèle de relecture, en lecture seule ; l'orchestrateur a enregistré ce rapport tel quel. Note de l'orchestrateur : le point 1 vient d'une erreur du brief (« 5.1 à 5.3 ce matin ») ; le guide et le point du matin disent bien 5.1 seulement.*

Lu en entier : `CLAUDE.md`, `coherence.md`, `docs/decisions.md` (jusqu'à D-078), `docs/projet.md`, `docs/onboarding.md`, les sept documents du brief, `sortie/point-du-matin-22-decembre.md`, `sortie/testflight-proches-gestes.md`. Lu en partie : `docs/produit.md` (lignes 1 à 140, plus ses lignes datées). Aucun rapport de Cohérence antérieur n'a été ouvert. Des rapports du Vérificateur, seules les lignes de verdict ont été lues, après ma lecture.

## Verdicts
- `pas-a-pas-etape1.md` : **compatible avec réserves** (points 1 à 6). Rien de faux dans 5.1.
- `plan-b-signature.md` : **compatible avec réserves** (points 5, 7, 8).
- `pas-a-pas-app-store.md` : **incompatible en l'état** (points 9 à 16). Compatible avec réserves une fois 10, 11 et 12 appliqués.
- `fiche-app-store-textes.md` : **compatible avec réserves** (point 5). Elle est la source juste pour la description.
- `fiche-app-store-technique.md` : **compatible avec réserves** (points 5, 15, 19).
- `sortie/juridique.md` : **compatible avec réserves** (points 5, 17).
- `sortie/echeances.md` : **compatible avec réserves** (point 19).
- Captures (non ouvertes) : les quatre documents disent la même chose. Les captures 1 à 3 ne partent pas en l'état ; elles sont refaites sur des textes déjà révélés. Cohérent avec D-070 et D-037.
- `produit.md` et `onboarding.md`, lignes ajoutées depuis le 21 décembre : **compatibles avec réserves** (point 18). Les statuts « à ratifier » y sont exacts.

## Points
1. **Bloquant avant 5.1 — ce matin, c'est 5.1 seulement.** Le brief dit « 5.1 à 5.3 ce matin ». Le guide dit « Vous faites 5.1, et rien d'autre […] Vous vous arrêtez », et D-077, point 4 : la pose des clés « attend que l'application soit dans TestFlight ». Faire 5.2 sans TestFlight modifierait D-077, point 4, sans le dire. Message à envoyer : « Ce matin : 5.1 seulement. 5.2 et 5.3 attendent mon message « Elenchos est dans TestFlight », qui vous donne la date de `PREMIER_JOUR`. »
2. **Bloquant avant 5.1 — la forme de l'« allez-y ».** Guide, en-tête : « Vous répondez « Allez-y. » (partie 4) » ; partie 4 : « vous écrivez ». Point du matin : il est donné par un clic de QCM. Remplacer l'item 1 de l'en-tête par : « 1. L'équipe vous pose la question « Allez-y ». Vous choisissez « Allez-y » dans le QCM, ou vous l'écrivez (partie 4) : les deux valent votre « allez-y » écrit du jour (D-075). » L'entrée du journal qui le consigne est sur `main` avant l'avance rapide vers `mise-en-ligne` (D-054 : seulement des versions déjà sur `main`).
3. **Peut attendre 5.1, mais avant 5.2 — D-077 n'est pas ratifié.** Or 5.2 écrit `PREMIER_JOUR` sans retour possible (point 4), 5.3 passe par « Créer mon cercle » (point 1), et 5.2, geste 7, met en ligne la page publique avec ses engagements (point 7). Ajouter en tête de 5.2 : « Avant de commencer : vous avez répondu à la question « Dix choix » (D-077). Sinon, écrivez-nous. »
4. **Peut attendre — le QR code manque aux règles de sécurité.** Guide, règle 1, remplacer par : « ni clé, ni mot de passe, ni code de connexion, de vérification ou de secours, ni le QR code de la double vérification (3.2), ni capture d'écran qui en montre un ». Même ajout dans « Ce que vous ne faites jamais » (partie 6).
5. **Peut attendre (aujourd'hui) — statut « relu par Cohérence » inexact.** Guide, plan B, les deux fiches, `juridique.md`, point du matin. Ajouter à chaque en-tête : « Cohérence : les passes du 21 décembre après-midi au 22 décembre au matin sont nulles (D-071, `rapports/ecart-modeles-22-decembre.md`) ; relecture officielle du 22 décembre 2026, [verdict], corrections [appliquées / en cours]. »
6. **Peut attendre — D-078, point 1, absent des listes « jamais ».** Guide (partie 6) et pas-à-pas App Store (5.3 et liste finale), après la ligne des heures, quand la page est remise : « Seule exception : une fuite, ou un soupçon de fuite, des données des joueurs se traite à toute heure (page « si les données fuient » ; D-078, point 1, à ratifier). » Guide 3.6, même renvoi pour les conteneurs (D-078, point 3).
7. **Peut attendre — vocabulaire : trois noms pour une chose.** « plan B », « signature à la main » (guide), « solution de secours » (point du matin, deux fois). Dans le point du matin, remplacer par : « le plan B (la signature à la main, `plan-b-signature.md`) ». Le signal reste « on passe au plan B ».
8. **Peut attendre (avant mercredi soir) — plan B, 1.11 bis.10.** « quand Elenchos apparaît dans TestFlight » et « remettez `PREMIER_JOUR` comme le dit 3.7 » s'écartent du guide 5.2, où la date vient du message de l'équipe. Remplacer par : « puis 5.2 et 5.3 quand l'équipe vous écrit « Elenchos est dans TestFlight », avec la date de `PREMIER_JOUR` (D-077, point 4, à ratifier). Le plan B retarde 5.2 : n'écrivez que la date de ce message, ne la calculez pas seul. Après 5.2, n'y touchez plus. »
9. **Bloquant avant remise du pas-à-pas App Store (pas avant 5.1) — pas de Vérificateur.** Son en-tête dit « Proposé, non relu », et je n'ai trouvé aucun rapport du Vérificateur dans `rapports/`. Il ne se remet pas, même pour 4.1 à 4.4, avant l'étape 4 du circuit (`CLAUDE.md`).
10. **Peut attendre (avant l'envoi) — description fausse en 4.5 c.** Le pas-à-pas écrit « Seul ton cercle voit tes réponses. » La fiche des textes, sa source, écrit : « Seuls ton cercle et les proches que tu invites voient tes réponses. » La carte d'accord dit que les trois premières vont aux invités. Coller la phrase de la fiche, et retirer la dernière phrase du « point à confirmer » 6.
11. **Peut attendre (avant l'envoi) — D-075, point 1, modifié sans le dire.** Le guide 5.4 et le point du matin disent que l'envoi attend Google. Le pas-à-pas App Store n'en fait pas une condition et dit seulement « si Google n'est pas réglé chez Scalingo, retirez ces mots ». Ajouter en partie 1 : « 1.6 Google est réglé : 5.5 du premier pas-à-pas est faite. Sinon, l'envoi attend. Envoyer la 1.0 sans Google modifierait D-075, point 1 : c'est vous qui tranchez, par un QCM. » En 4.5 i, remplacer par : « ces mots ne se retirent que si vous avez choisi, par QCM, de sortir avec Apple seul ». Même correction dans `juridique.md`, partie 5, remarque 3.
12. **Peut attendre (avant l'envoi) — sécurité, contradiction interne.** La règle 1 interdit toute capture du lien du relecteur. La fin de 4.5 demande « des captures de toute la page », où figurent ce lien et le téléphone du porteur. Remplacer par : « des captures de la page, sauf le bloc « Informations pour la vérification de l'app », qui montre le lien du relecteur et votre téléphone. Pour ce bloc, écrivez-nous seulement « bloc i rempli ». » En 2.4 : « une capture de la fenêtre, sans mot de passe, ni code, ni le lien ».
13. **Peut attendre — « jour J » désigne deux jours.** Guide : la mise en ligne du 22. Pas-à-pas App Store : l'envoi à Apple. Dans ce dernier, remplacer partout par « le jour de l'envoi ». « Si le serveur est installé le mardi 22 » (déroulé et 1.1) devient « Si vous faites 5.2 le mardi 22 avant 16h30 » (D-077, point 4). Titre 1.5 : « La vérification de l'équipe, puis votre « allez-y » » (« feu vert » est le mot de D-054 pour l'accord du porteur).
14. **Peut attendre — renvois à une 5.6 qui n'existe pas.** Pas-à-pas App Store (partie 3 ; 6.1, point 4) et `echeances.md`. Tant que la question 3 n'a pas de réponse : « (5.6, ajoutée au premier pas-à-pas seulement si vous répondez « Oui » à la question 3 du 22 décembre) ».
15. **Peut attendre — statuts et journal.** Pas-à-pas App Store, 3.6 et 4.3 (deux fois) : « (D-077, point 2) » devient « (D-077, point 2, à ratifier) ». La catégorie est dite « à ratifier » mais n'est dans aucune entrée. Ajouter à D-077 : « 11. La catégorie sur l'App Store : Jeux, sous-catégories Questions-réponses et Jeux de société (proposition du Vérificateur). »
16. **Peut attendre — notes à Apple, deux versions.** Pas-à-pas : « Each day the app shows », « revealed to the circle every day at ». `juridique.md`, partie 5, référence de la fiche technique : « On each game day, the app shows », « revealed to the circle at ». Prendre la version de Juridique (D-077, point 3 : un jour sans texte est sauté).
17. **Peut attendre 5.1, mais avant 5.2 et la ratification — engagements publics hors journal.** « Qui, durée, droits » promet plus que D-077, point 7, et `juridique.md` dit lui-même que D-042, point 1, devient « un engagement ferme ». Aucune entrée ne porte cette ligne. Ajouter à D-077 : « 12. Autres engagements écrits dans « Qui, durée, droits » : accord redemandé avant tout changement d'usage des réponses, et avant un passage à une association ou une société (**modifie D-042, point 1** : le « probablement, à confirmer par l'avocat » devient ferme) ; base ouverte seulement pour une panne ou une demande du joueur ; totaux de gestes gardés sans limite ; boîte de contact vidée après un an ; correction d'une erreur en visant 24 heures. » Le point du matin en parle alors au choix 7.
18. **Peut attendre — lignes datées manquantes.**
    - `produit.md`, §5 « L'entrée » : « *Version publique : l'accueil propose « Créer mon cercle » et « J'ai déjà un compte » (D-077, point 1, à ratifier ; touche « ni accueil, ni compte », section 3, pour le créateur).* »
    - `produit.md`, ligne « Compte », et `onboarding.md`, étape 5 : « *Dans la 1.0 : Apple et Google ; l'e-mail arrive par une mise à jour, avec le domaine (D-075, point 1).* »
    - `produit.md`, « Les messages du jeu » : « *En cas de fuite, un message de 18h exceptionnel peut remplacer celui du jour, un soir (D-078, point 2, à ratifier).* »
    - `onboarding.md`, étape 6 : « *Depuis D-062 et D-075 : le jeu est une application ; l'accord pour le message de 18h se demande dans l'application, sans icône à ajouter.* »
19. **Peut attendre — détails entre documents.**
    - Fiche technique : « la vidéo » devient « les deux vidéos (le parcours, puis la révélation) » ; « (guide, parties 3 à 6) » devient « (`pas-a-pas-app-store.md`, partie 2) ».
    - `echeances.md`, ligne Scalingo : « (D-077, point 7 » devient « (D-077, point 7, à ratifier ».
    - Pas-à-pas App Store, 3.7, geste 4 : le guide 5.3, geste 7, donne déjà le chemin de « Signaler un problème ». Renvoyer à ce geste.
20. **Peut attendre — précision de fait pour le journal.** D-071 nomme une version précise du modèle de relecture ; cette passe tourne sur une version plus récente. À noter dans l'entrée qui consigne l'écart de modèles.

## Contrôles sans écart
- **Secrets** : dans 5.1 à 5.3, 5.5 et le plan B, le porteur saisit tout lui-même ; aucun geste ne fait sortir un secret (réserves : points 4 et 12).
- **D-063** : chaque coût est dit avant. Review apps, « Stop free trial », carte Google, Mac loué, commande Scalingo, domaine : tous présentés avec « demander d'abord ».
- **Branches** : `mise-en-ligne` seule chez Scalingo et dans le coffre `testflight`, jamais `main` ; le plan B passe par `main` puis `mise-en-ligne` ; `gh-pages` n'est pas touchée. La règle 3 du guide reprend D-075, point 2, à la lettre.
- **D-070 et D-037** : aucun sujet de texte du lot, aucun nom de député dans les documents lus. « peuvent parler de tabac, d'alcool, de santé ou de fin de vie » est une généralité, pas un texte désigné : je la laisse.
- **Promesse (D-002)** : exacte, mot pour mot, dans le texte promotionnel et la description.
- **« Carte d'accord » pour « carte de consentement »** : c'est le mot de D-075. Je le laisse.

## Décisions touchées, avec leur ligne
- D-043, point 2, et D-054 : « Suspend » (D-075, point 2). Cité par le guide.
- D-062, points 1 à 3, D-070, point 1, D-072 : « Remplace » (D-075, point 1).
- D-035 et D-057, point 3 : e-mail après (D-075, point 1).
- D-061, D-065, point 2, D-066, point 2 : réécrits pour le public (D-075).
- D-045, point 1 : « modifié de fait » (D-077, point 7, à ratifier).
- D-054 : « Modifie D-054 dans sa lecture iPhone seulement » (D-077, point 2, à ratifier).
- E1 : « modifie E1 » (D-077, point 3, à ratifier).
- D-014, maquette 1.7 : « modifie D-014 » (D-077, point 9, à ratifier).
- D-027 et D-052, point 2 : tranchés provisoirement (D-077, point 5, à ratifier).
- D-074, point 5 : « Remplace le premier élément du garde-fou 4 » (D-076, point 2).
- D-006, arbitrage 3 : « Exception » pour le lien de relecture (D-065, point 3, ratifié par D-069).
- D-014, E1, D-077, point 3, guide 3.6 et listes « jamais » : « Exception » (D-078, à ratifier).
- **Sans ligne au journal** : D-042, point 1 (point 17) ; la catégorie (point 15) ; D-075, point 1, si l'envoi part sans Google (point 11).

## Limites et doutes
- Les images n'ont pas été ouvertes. Le code n'a pas été lu.
- Non lus : `docs/vision.md`, `sortie/si-les-donnees-fuient.md`, la fin de `produit.md` hors lignes datées.
- Les mots des écrans d'Apple, de Google et de Scalingo (▲) ne sont pas de mon ressort.
- À voir avec le porteur lui-même : comprend-il qu'il s'arrête après 5.1, et qu'un clic « Allez-y » vaut son accord écrit ?
