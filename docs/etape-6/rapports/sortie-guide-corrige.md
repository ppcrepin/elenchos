# Le guide de demain corrigé (`docs/etape-6/pas-a-pas-etape1.md`)

*UX, avec Back-end pour les faits, 21 décembre 2026 au soir. Seul le guide a été modifié, plus ce rapport. Rien n'est commis. Pas encore relu par Cohérence ni par le Vérificateur : le guide doit passer par eux avant d'aller au porteur.*

## En bref

- **Toutes les corrections demandées sont faites**, sans exception. Ce sont celles du Vérificateur (1, 2, 10, 16, 17), de Cohérence (écarts 19 et 10, puis écarts 10 et 19 du plan B), de la répétition chez Scalingo (C1 à C9), de la revue de code (F3) et le chemin de « Signaler un problème ».
- **Le nouvel ordre** : le jour J, l'« allez-y », puis 5.1 seulement, une minute sur l'iPhone, et l'arrêt. Dès l'accord d'Apple viennent 1.11 et la partie 2, et l'équipe fabrique. Quand l'équipe écrit « Elenchos est dans TestFlight » : relire `PREMIER_JOUR`, puis 5.2 et 5.3 d'affilée.
- **Six adaptations dépassent la lettre des sources.** Elles sont dites plus bas, avec leur raison. La principale : la vérification « géré par » se fait demain matin (5.1, geste 4), pas juste avant 5.3.
- **Les renvois ont tous été vérifiés.** Les numéros cités (1.1 à 1.11, 3.1 à 3.7, 5.1 à 5.4) existent tous, et les gestes cités dans 5.1, 5.2, 5.3 et la partie 6 sont les bons. Un renvoi déjà faux a été réparé : 1.4 renvoyait à « 5.5 », qui n'existe pas (c'est maintenant 5.4).

---

## 1. Les corrections, une par une

### A. Vérificateur (`sortie-verification-finale.md`)

| Correction | État | Où, et comment |
|---|---|---|
| **1. Fin de 5.1** | Fait, mot pour mot | « Arrêtez-vous ici. Le serveur attend ses clés… « Elenchos est dans TestFlight ». » |
| **1. 3.7, deuxième puce** | Fait, mot pour mot, plus une phrase | Ajouté : « Dans ce cas, le premier texte s'ouvre à 18h ce jour-là, et sa révélation a lieu le surlendemain à 18h. » Raison : sans elle, 5.3 (geste 5) et 5.4 seraient fausses quand la pose des clés commence après 16h30. Fait vérifié dans le code : `textes.ts`, un texte s'ouvre à 18h la veille de son jour et se révèle à 18h le lendemain. |
| **1. Début de 5.2** | Fait, mot pour mot, plus une précision | Ajouté : relire la date « dans l'onglet Environment, et corrigez-la s'il le faut, avant d'ajouter les clés : le redémarrage du geste 5 la prendra en compte ». Raison : si Scalingo redémarre de lui-même à l'enregistrement des clés (▲), une date pas encore corrigée serait figée pour toujours. |
| **1. Fin de 5.2 supprimée** | Fait | « L'équipe fabrique ensuite l'application… une à deux heures » a disparu. |
| **1. Partie 6, 48 heures** | Fait | Il remplace « une semaine » (voir aussi l'ajout 1 du coordinateur). |
| **1. Sommaire** | Fait | Le sommaire suit le nouvel ordre (6 lignes). « 1.11, puis 2 » vient après le jour J, « à tout moment ». |
| **1. Suites du nouvel ordre** | Fait | Il fallait reprendre tout ce qui disait l'ancien ordre : en-tête « État » ; 3.7, première puce (« la veille du jour où vous posez les trois clés du serveur (5.2) ») ; 3.7, les trois clés, qui « viennent quand Elenchos est dans TestFlight » ; 5.2, titre et première phrase (« Depuis 5.1, le serveur tourne… ») ; 5.4 (« à partir du soir de 5.3 », et le lendemain ou le surlendemain) ; partie 6, ligne « Vous posez les clés (5.2) un autre jour que prévu » ; partie 4, portée de l'« allez-y » (point 2.5 ci-dessous). |
| **1. (b), si Apple tarde** | Fait | Fin de 5.1 : « regardez sa page une fois le matin et une fois l'après-midi », puis 1.11, la partie 2 et « Partie 2 faite ». Ces gestes viennent du (b) du Vérificateur, pas de sa correction 1 : sans eux, le porteur ne sait pas quand faire 1.11. |
| **2. Les deux comptes Apple, 5.3** | Fait, mot pour mot | Ajouté avant l'ancien geste 2, devenu le geste 2 : les gestes 5.3 sont renumérotés de 1 à 7 ; aucun renvoi extérieur ne citait leurs numéros. Au geste 4 (l'ancien 3) : « « Continuer avec Apple » prend le compte Apple de l'iPhone… écrivez-nous ses mots ». Deux ajouts (point 2.3). |
| **2. Vérification d'une minute, ▲** | Fait, à un autre endroit que celui du brief | C'est le geste 4 de 5.1, le jour J (point 2.1) : « Réglages », son nom en haut ; une ligne qui contient « géré par » ; « arrêtez-vous et écrivez-nous « compte géré », sans le nom de l'organisation ». |
| **10. « Ce que vous ne faites jamais »** | Fait, mot pour mot | La ligne est en deuxième position. Par cohérence, la partie 6 (début) dit aussi : une capture est bienvenue « si elle ne montre aucun secret, ni aucune réponse dans Elenchos ». |
| **16. En-tête et 1.10** | Fait | « sur une à deux semaines » devient « sur quelques jours ». « Ensuite, trois soirs de 2 minutes » devient « Ensuite, 2 minutes chaque soir jusqu'à l'envoi à Apple (5.4) » : leur nombre dépend de l'heure de 5.2. Pour 1.10, voir l'écart 19 de Cohérence. |
| **17. Windows, 3.7** | Fait, et étendu à la partie 2 | « clic droit sur le fichier › Ouvrir avec › Bloc-notes ▲ », « la touche Retour arrière (celle qui efface vers la gauche, au-dessus de Entrée) », Ctrl+A, Ctrl+C, « Ne pas enregistrer ▲ ». Le même geste d'ouverture est repris pour `ASC_CLE_P8` (partie 2), que le porteur fera le prochain, sur son PC. 1.4 et 1.5, déjà faits, gardent leur texte. |

### B. Cohérence (`sortie-coherence-finale.md`)

| Écart | État | Où, et comment |
|---|---|---|
| **19, l. 9 (domaine)** | Fait, une seule tournure | « le domaine elenchos.fr, environ 6 à 10 € par an, vous sera présenté avec son prix avant tout achat (D-075, D-063) ». « Présenté avant l'achat » est fondu dans la phrase existante, pour ne pas le dire deux fois. |
| **19, l. 107 (1.10)** | Fait, mot pour mot | « Ensuite, l'envoi à l'App Store, après deux vraies révélations (D-075). » |
| **19, l. 199 (3.7)** | Fait | « (D-077, point 4, à ratifier) », dans la puce réécrite. |
| **19, l. 227 (3.7)** | Fait, mot pour mot | « (D-075 ; et « Créer mon cercle », D-077 point 1) ». |
| **10, effacement à 12 mois** | Fait | Dans « Ce qui n'est pas encore sûr » : à construire avant le 22 décembre 2027 (D-077, point 7, à ratifier). |

### C. Répétition chez Scalingo (`sortie-repetition-scalingo.md`)

| Correction | État | Où |
|---|---|---|
| **C1. 5.1, geste 2, « Manual deployment »** | Fait, mot pour mot | 5.1, geste 2 |
| **C2. 5.1, geste 3, « mode preparation »** | Fait, mot pour mot | 5.1, fin du geste 3 |
| **C3. 5.2, geste 1, l'adresse seule** | Fait, mot pour mot | 5.2, geste 1 |
| **C4. 5.2, geste 6, deux lignes « reglages incomplets »** | Fait, un mot adapté | « Si une ligne « reglages incomplets » nomme autre chose » au lieu de « Si l'une d'elles nomme autre chose ». Raison (Back-end) : la correction de F3 en cours dans le code, non commise (`principal.ts`, `blancsDeN6Manquants`), écrit une ligne de plus quand un réglage `RESPONSABLE…` manque. La phrase reste juste avec ou sans elle. |
| **C5. 5.2, geste 6, le cas 42501 (option A)** | Fait, mot pour mot, plus ce que le brief demande | Où le porteur la voit : onglet **Logs**, juste sous « migrations jouees », la ligne `{"evenement":"erreur","erreur":"42501"}`. Rien n'est perdu : « le serveur s'est arrêté avant de les enregistrer ». Ce qu'il envoie : une capture de ces lignes. Après le redémarrage, la ligne « roles » dit « repli » : c'est normal. |
| **C6. 5.2, geste 6, la page encore affichée** | Fait, mot pour mot | 5.2, geste 6, dernière sous-puce |
| **C7. Partie 6, code d'erreur** | Fait, mot pour mot | Ligne « Le serveur ne démarre pas » |
| **C8. 5.3, nom du cercle** | Fait, mot pour mot | 5.3, geste 4 (l'ancien 3) |
| **C9. 5.3, l'ordre du message de 18h** | Fait, mot pour mot | 5.3, gestes 5 et 6 (les anciens 4 et 5, échangés). Le cas « après 16h30 » est ajouté au geste 5 (point 2.2). |

**La capture du 42501 ne montre aucun secret : c'est vérifié, à une réserve près.** Le rapport de répétition cite les lignes exactes, en deux blocs. Le premier (partie 2) : `{"evenement":"migration","detail":"migrations jouees","nombre":11}`. Le second (E1) : `{"evenement":"erreur","erreur":"42501"}`. `journal.ts` le garantit par construction : listes fermées d'événements et de détails, noms de réglages seulement, et `typeErreur` ne rend qu'un code (« 42501 »), jamais un message. La réserve : les lignes que Scalingo ajoute lui-même dans l'onglet **Logs** n'ont été vues par personne (▲). Le guide dit donc « une capture de ces lignes du journal », pas de tout l'onglet.

### D. Revue de code, F3 (`sortie-revue-code-2.md`)

| Point | État | Où |
|---|---|---|
| **F3, la page publique après 5.2** | Fait | C'est le geste 7 de 5.2 (« Une fois « pret » vu », comme F3 le place) : ouvrir `/confidentialite`, voir « Qui, durée, droits » avec le prénom et le contact. Si la page dit « Service indisponible. » : `RESPONSABLE_PRENOM` et `RESPONSABLE_CONTACT`, corriger, redémarrer, rouvrir. Faits vérifiés dans `pages.ts` : le corps du 503 est bien « Service indisponible. » et le titre est celui de N6. |

### E. « Signaler un problème »

| Point | État | Où |
|---|---|---|
| **Le chemin, en 5.3** | Fait, en ajoutant un geste | 5.3 ne parlait pas de « Signaler un problème ». Il y a maintenant un geste 7, d'une minute : « Moi › Réglages › Signaler un problème (« Aide » est un titre de cet écran) ». La feuille montre l'adresse de contact ▲. Le chemin vient de Juridique (`sortie-juridique-confirmations.md`, partie 4) ; dans le code, `rubrique: 'Aide'` et `lien: 'Signaler un problème'`. |

### Les deux ajouts du coordinateur (Cohérence, plan B, écarts 10 et 19)

| Ajout | État | Où, et comment |
|---|---|---|
| **1. 48 heures, et le renvoi au plan B** | Fait, plus une phrase | Partie 6 : « l'équipe passe à la signature à la main : ses gestes sont écrits dans `docs/etape-6/plan-b-signature.md` (environ 55 minutes, gratuits) ». Ajouté : « Vous les faites quand elle vous écrit « on passe au plan B » », qui reprend le « Quand » du plan B. L'encadré de 1.9 dit la même chose : « 48 heures », « 11 gestes… environ 55 minutes », « déjà écrits ». « qu'elle vous écrira alors » et « probablement » sont retirés. |
| **2. « mot de passe pour app »** | Fait | Encadré de 1.9. C'était la seule occurrence du guide. |

---

## 2. Les adaptations qui dépassent la lettre, et pourquoi

1. **La vérification « géré par » se fait le jour J, au geste 4 de 5.1, et non juste avant 5.3.** Elle reste « avant 5.3 », comme le demande le brief, mais elle arrive plus tôt. Faite au moment de 5.3, elle tomberait après la pose des clés : si le compte est géré, des jours de textes s'écouleraient pendant que l'équipe cherche une parade. Le Vérificateur voulait lever cette hypothèse « ce soir » : demain matin est le plus tôt possible dans le guide. Ce n'est pas un geste du serveur : « 5.1 seulement » tient. Elle demande « compte géré », sans le nom de l'organisation : l'équipe n'en a pas besoin (minimisation).
2. **5.3, geste 5 : le cas « après 16h30 ».** S'il n'y a pas encore de texte, Elenchos montre l'attente. Le porteur touche d'abord « Recevoir le message de 18h », puis répond après 18h, et la révélation a lieu le surlendemain. Fait tiré du code (`routes/repondre.ts` : rien à répondre un jour sans texte, donc l'étape « en attendant »), écran non vu (▲).
3. **5.3, geste 4, deux phrases.** La première est « (celui du haut des Réglages) » : après le geste 2, « le compte Apple de l'iPhone » devient ambigu. Or la connexion Apple prend le compte iCloud, pas celui des achats. La seconde porte sur la phrase de l'écran du compte, « Connecte-toi avec ton compte personnel, pas celui du travail ou de l'école » (`textes/compte.js`, `comptePerso`) : elle « vise un compte géré par un employeur ». Le Vérificateur avait repéré ce piège sans écrire de phrase. Son but est dit dans `onboarding.md` (règle 4 : que l'employeur ne voie pas qu'on joue).
4. **Partie 4, « Partie 2 faite ».** Après le nouvel ordre, l'équipe ne peut pas savoir seule que les secrets sont rangés, et c'est ce qui déclenche la fabrication. La règle 2 du guide est élargie pour couvrir ce que demandent 5.1 à 5.3 : « compte géré », la capture du 42501, les noms de réglages.
5. **Partie 4, la portée de l'« allez-y ».** L'ancienne phrase disait que l'« allez-y » du jour J valait aussi pour la fabrication (« 5.1 à 5.3 »). Le nouvel ordre la rend fausse. Elle dit maintenant : « … et pour la fabrication… si elle part le même jour. Sinon, l'équipe vous redemande un « allez-y » le jour où elle la lance. » C'est la lecture de `plan-b-signature.md` (l. 175) et de D-075 (« le jour même »).
6. **Partie 2 : « Si le coffre `testflight` existe déjà, avec `APPLE_ID_EQUIPE`… »** Le brief parle des « trois secrets qui restent ». La phrase est conditionnelle : elle reste juste que le coffre existe déjà ou non.

En plus, et de moindre portée : l'en-tête signale la répétition de Back-end (5.1 à 5.3, sans les écrans de Scalingo) ; le renvoi « 5.5 » de 1.4 est réparé.

---

## 3. Désaccords entre les sources (la relecture la plus récente l'emporte)

1. **Les deux comptes Apple.** Le récapitulatif du 21 décembre (l. 71) dit qu'une invitation TestFlight « se lie au premier compte qui l'accepte » : on l'accepte sur l'iPhone, puis on garde ce compte. `sortie-iphone.md` (partie 8) et la correction 2 du Vérificateur demandent de changer d'abord le compte « Contenu multimédia et achats ». **Suivi : le Vérificateur.**
2. **Le délai d'Apple.** Le récapitulatif (l. 51) et l'ancien guide disent « une semaine » ; le Vérificateur et le plan B, 48 heures. **Suivi : 48 heures.** Cohérence (plan B, écart 10) note qu'aucune décision ne le dit : c'est un choix d'équipe, à dire au porteur (D-062, point 5).
3. **Le chemin de « Signaler un problème ».** Le Vérificateur (tableau des risques) dit « Réglages › Aide » ; `sortie-integration-application.md` dit « Réglages › Aide › Signaler un problème ». Juridique dit « Moi › Réglages › Signaler un problème », avec « Aide » pour titre. **Suivi : Juridique** (brief, point E), conforme au code.
4. **L'emplacement de la vérification « géré par ».** Le brief la place « avant 5.3 ». Le Vérificateur voulait que l'hypothèse soit levée « ce soir ». **Retenu : 5.1, geste 4** (point 2.1). À confirmer par l'orchestrateur.
5. **L'« allez-y » de la fabrication.** L'ancien guide, partie 4, contre `plan-b-signature.md` l. 175 et D-075. **Suivi : un « allez-y » le jour où la fabrication part** (point 2.5).

---

## 4. Ce que l'orchestrateur devrait savoir

- **`PREMIER_JOUR` et le contrôle du lot (F4).** Si 5.2 glisse après le 22, le porteur écrira une autre date que 2026-12-21. Le lot doit passer C26 et C27 avec cette date, avant que les clés soient posées. Proposition, non écrite dans le guide : le message « Elenchos est dans TestFlight » donne la date à écrire, déjà contrôlée par l'équipe. Il n'aurait alors plus à la déduire de l'heure.
- **Le code de F3 n'est pas commis** (`pages.ts`, `principal.ts`, tests). Le guide marche avec ou sans lui. S'il part sur `mise-en-ligne`, il faut un nouvel « allez-y ».
- **Hors de ce fichier, non modifié** : `pas-a-pas-app-store.md` demande encore, en 3.7 (point 4) et l. 500, de regarder où se trouve « Signaler un problème ». La question est tranchée (point E).

## 5. Décisions touchées

- **D-077, point 4** : appliqué tel que précisé ce soir (la veille si 5.2 commence avant 16h30, le jour même après). Aucune nouvelle modification.
- **D-075, point 2** : lu au plus strict pour la fabrication (point 2.5). Rien ne change.
- **Les 48 heures** : choix d'équipe, pas une décision (voir 3.2).
- Aucune autre.

## 6. Limites et doutes

- **Écrans non vus.** Rien n'a été vu sur un iPhone, chez Scalingo ou sous Windows. Les mots d'iOS « géré par », « Contenu multimédia et achats » et « Se déconnecter » sont de mémoire (▲). Les mots du Bloc-notes, « Ouvrir avec » et « Ne pas enregistrer », le sont aussi (▲).
- **Le changement du compte des achats** n'est peut-être pas nécessaire (désaccord 1). De mémoire, iOS limite aussi le changement de ce compte pendant 90 jours dans certains cas : le guide le couvre par « Si l'iPhone refuse, arrêtez-vous ».
- **Le Bloc-notes de Windows 11**, de mémoire, peut fermer sans rien demander et garder sur le disque le texte non enregistré de sa session. Ici, ce serait le contenu d'une clé .p8 mis sur une ligne. Rien n'est écrit dans le guide, faute de source : à vérifier par Front-end, qui pourrait ajouter un geste pour vider ce texte avant de fermer.
- **Clarté** : le geste 6 de 5.2 est devenu long (quatre sous-puces). Le cas 42501 y est complet, mais c'est l'endroit à relire en premier pour la clarté.
- **Durées** : environ 2 h 30 en tout, en cinq fois, inchangé. 5.1 passe à 20 min, 5.2 à 15 min, 5.3 à 20 min.
- **À tester avec de vraies personnes** : un lecteur seul comprend-il qu'il s'arrête après 5.1 ? La règle des 16h30 se suit-elle sans aide ?
