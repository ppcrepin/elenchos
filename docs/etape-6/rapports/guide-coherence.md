# Relecture de Cohérence : le guide de demain corrigé (`docs/etape-6/pas-a-pas-etape1.md`)

*21 décembre 2026, au soir. Cohérence, en lecture seule ; l'orchestrateur a enregistré ce rapport tel quel. Relu contre `docs/decisions.md` (jusqu'à D-077), `docs/projet.md`, `docs/vision.md` et `docs/onboarding.md`, règle 4. Également relus : le rapport `sortie-guide-corrige.md`, les quatre rapports d'origine, `jeu/src/serveur/journal.ts`, `principal.ts` (les lignes d'écriture du journal), `jeu/public/textes/compte.js` et `reglages.js`, `sortie/echeances.md` et `CONTRAT.md` (lignes `FIN_DU_TEST`). Pour `plan-b-signature.md`, seuls les renvois du guide ont été vérifiés. Les dossiers `a-ne-pas-ouvrir` et `docs/essai/` n'ont pas été ouverts.*

## VERDICT : compatible avec réserves

- **Les deux points demandés à ma relecture précédente sont appliqués.** L'écart 10 l'est mot pour mot (l. 348). Les quatre lignes de l'écart 19 sont faites (l. 9, 107, 201, 229). Mais ma tournure pour la l. 229 laissait passer une erreur sur `FIN_DU_TEST` : c'est l'écart 1 ci-dessous.
- **Lignes rouges (§9) : aucune n'est touchée.** Aucune décision n'est renversée.
- **Quatre écarts touchent une décision sans le dire** (écarts 1, 2, 3 et 5). Deux contradictions sont nées du réordonnancement (écarts 4 et 8). Ces six écarts, et les écarts 6, 7 et 9, sont à corriger avant que le guide parte au porteur. Les écarts 10 à 19 sont mineurs.
- **Sécurité.** Le porteur n'a jamais à envoyer de secret. La capture du cas 42501 est sûre pour les lignes écrites par le serveur, vérifié dans `journal.ts`. Il reste deux réserves : les lignes ajoutées par Scalingo lui-même (écart 7), et le mot « code », qui sert à la fois pour un secret et pour un code d'erreur (écart 9).

---

## A. Écarts, numérotés

### Décisions modifiées sans le dire

**1. [Avant l'envoi au porteur] `FIN_DU_TEST` est déclaré « ne sert plus », alors qu'il porte le préavis d'un mois de D-077, point 7.**
- **Lignes :**
  - l. 229 : « **Ni `FIN_DU_TEST`, ni `COMPTE_PORTEUR`** : ils ne servent plus (D-075 ; et « Créer mon cercle », D-077 point 1) » ;
  - l. 3 : « Plus de `FIN_DU_TEST` ni de `COMPTE_PORTEUR` : vous entrez dans le jeu par « Créer mon cercle ». »
- **Sources :**
  - D-077, point 7 : prévenir les joueurs au moins un mois avant un arrêt ;
  - `CONTRAT.md` 2.12 (`JOURS_AVANT_LA_FIN = 31`) ;
  - `sortie/echeances.md`, l. 8 : « le jeu doit prévenir 31 jours avant (D-077, point 7 ; réglage `FIN_DU_TEST`) » ;
  - `sortie-revue-code-2.md`, « Préavis d'un mois avant un arrêt ».
- **Problème :**
  - Ne pas poser `FIN_DU_TEST` à l'installation est juste. Dire qu'il « ne sert plus » est faux : c'est le seul moyen de tenir le préavis public d'un mois.
  - Le relier à « Créer mon cercle » mélange deux sujets.
  - D-077, point 1, est cité sans son statut (« à ratifier »), alors que les l. 201 et 348 le donnent pour les points 4 et 7.
  - C'est ma tournure de l'écart 19 qui a laissé passer ces deux défauts.
- **Correction, l. 229 :**
  > **Ni `FIN_DU_TEST`, ni `COMPTE_PORTEUR`.** `COMPTE_PORTEUR` ne sert plus (D-075 ; et « Créer mon cercle », D-077, point 1, à ratifier). `FIN_DU_TEST` ne se pose que pour annoncer un arrêt d'Elenchos, au moins 31 jours avant, quand l'équipe vous en donne la ligne (D-077, point 7, à ratifier). Si vous les aviez déjà ajoutés, supprimez-les avant 5.1.
- **Correction, l. 3 :**
  > Pas de `FIN_DU_TEST` à l'installation (il ne sert qu'à annoncer un arrêt, D-077, point 7), et plus de `COMPTE_PORTEUR` : vous entrez dans le jeu par « Créer mon cercle » (D-077, point 1, à ratifier).

**2. [Avant l'envoi au porteur] D-063 : « Ce que ça coûte » laisse croire qu'arrêter à la fin de l'essai ne coûte rien.**
- **Lignes :**
  - l. 9 : « Rien pendant 30 jours. Ensuite, environ 26 € TTC par mois chez Scalingo, l'hébergeur, si vous continuez » ;
  - l. 147 : « l'équipe vous présente la suite, continuer ou tout supprimer, au plus tard une semaine avant ».
- **Sources :**
  - D-077, en-tête et point 7 : « le point 7 engage environ 26 € en cas d'arrêt (D-063), à ratifier comme une dépense » ;
  - `echeances.md`, l. 8 : « Arrêter coûte environ un mois de plus (≈ 26 €) ».
- **Problème :**
  - L'essai a commencé le 21 décembre (`echeances.md`, l. 10). Il finit donc vers le 20 janvier, après la sortie visée (D-075).
  - À cette date, « tout supprimer » ne peut venir qu'un mois après l'annonce aux joueurs.
  - La seule dépense connue du guide est donc tue, alors que la ligne affirme « Tout le reste de ces gestes est gratuit ».
- **Correction, l. 9**, après « (D-055, D-063). » :
  > Une fois Elenchos sur l'App Store, arrêter coûte environ un mois de plus (≈ 26 €) : le jeu doit prévenir les joueurs 31 jours avant (D-077, point 7, à ratifier).
- **Correction, l. 147**, à la fin du paragraphe :
  > Une fois Elenchos sur l'App Store, « tout supprimer » ne peut venir qu'un mois après l'annonce aux joueurs (D-077, point 7, à ratifier).

**3. [Avant l'envoi au porteur] La règle 3 est plus étroite que D-075, et elle suspend tout D-043 au lieu de son seul point 2.**
- **Ligne 27 :** « **Rien ne se met en ligne sans votre « allez-y » écrit, le jour même** (D-075). Jusqu'à la sortie sur l'App Store, c'est la seule règle […] (D-075 suspend D-043 et le feu vert de D-054 ; […]) ».
- **Sources :**
  - D-075, point 2 : l'« allez-y » du jour même « suffit pour une mise en ligne ou un envoi à Apple » ; les outils suspendus sont la « fabrication pour Apple, installation chez l'hébergeur » ;
  - D-075 suspend « D-043 point 2 », pas D-043 en entier. D-043, point 3 (prestataires européens seulement) tient.
- **Problème :**
  - La règle 3 ne couvre que la mise en ligne. Or le guide définit la mise en ligne comme « installer une nouvelle version du serveur chez Scalingo » (l. 34).
  - La partie 4 (l. 248) l'étend à la fabrication et à l'envoi à l'App Store. `plan-b-signature.md`, l. 175, invoque même « règle 3 du guide » pour les deux passages de la fabrication. La règle citée ne dit donc pas ce qu'on lui fait dire.
- **Correction, l. 27 :**
  > **Rien ne se met en ligne, et rien ne part chez Apple (fabrication pour TestFlight, envoi à l'App Store), sans votre « allez-y » écrit, le jour même** (D-075). […] (D-075 suspend D-043, point 2, et le feu vert de D-054 ; […])

**5. [Avant l'envoi au porteur] D-077, point 4 : la règle des 16h30 se lit selon deux moments différents.**
- **Lignes :**
  - « commencer 5.2 » : l. 203 (« Si vous commencez 5.2 avant 16h30 »), l. 289 (« Si vous avez commencé 5.2 après 16h30 ») et l. 317 ;
  - « poser les clés » : l. 201 (« Si vous les posez le mardi 22 avant 16h30 ») et l. 304 (« si vous posez les clés le mardi 22 avant 16h30 […] si vous les avez posées après 16h30 »).
- **Source :** D-077, point 4 : « si les clés sont posées après 16h30, le premier jour est le jour même ». La correction 1 du Vérificateur dit, elle, « Si vous commencez 5.2 ».
- **Problème :**
  - Prenons un porteur qui commence 5.2 à 16h20. Il écrit la veille. S'il pose les clés à 16h35, 5.4 lui annonce la révélation pour le surlendemain, alors qu'elle a lieu le lendemain.
  - Le bon repère est le début de 5.2 : c'est le moment où la date se fixe. La lettre de D-077 dit autre chose, sans que ce soit signalé.
- **Correction, l. 201 :**
  > Si vous commencez 5.2 le mardi 22 avant 16h30, écrivez 2026-12-21 (D-077, point 4, à ratifier).
- **Correction, l. 304 :**
  > (le mercredi 23, si vous commencez 5.2 le mardi 22 avant 16h30), ou le surlendemain si vous l'avez commencée après 16h30
- **Pour l'orchestrateur :** aligner D-077, point 4, avant sa ratification, en remplaçant « si les clés sont posées après 16h30 » par « si 5.2 commence après 16h30 ». Le dire au porteur avec la ratification.

### Contradictions internes, dont celles du réordonnancement

**4. [Avant l'envoi au porteur] Partie 4 : « Partie 2 faite » se lit comme un « allez-y ».**
- **Lignes :**
  - l. 242-248 : « > Allez-y. », puis « Quand vous avez fini 1.11 et la partie 2 : > Partie 2 faite. », puis « Jusqu'à la sortie sur l'App Store, **cet** « allez-y » écrit le jour même suffit […] » ;
  - l. 18 : « […] puis « Partie 2 faite » (4). L'équipe fabrique ensuite l'application. »
- **Source :** D-075, point 2. La fabrication part chez Apple et demande donc un « allez-y » du jour (l. 248 ; `plan-b-signature.md`, l. 175).
- **Problème :**
  - Depuis l'insertion, « cet « allez-y » » suit « Partie 2 faite ». Le porteur peut croire que ce message déclenche la fabrication.
  - Le sommaire ne dit pas qu'il faut un « allez-y » si la fabrication part un autre jour que le jour J.
- **Correction, l. 242-248 :** placer le paragraphe « Jusqu'à la sortie […] et l'envoi à Apple pour l'App Store aussi. » juste après « > Allez-y. ». Mettre ensuite le bloc « Partie 2 faite. », suivi de :
  > Ce message n'est pas un « allez-y » : il dit seulement que les secrets sont rangés. Si la fabrication part un autre jour que le jour J, l'équipe vous demande d'abord votre « allez-y » du jour.
- **Correction, l. 18 :**
  > L'équipe fabrique ensuite l'application, avec votre « allez-y » du jour (4).

**8. [Avant l'envoi au porteur] Cas 42501 : « avant de les enregistrer » contredit le geste 4.**
- **Ligne 274 :** « Ne créez pas d'autres clés : aucune n'est perdue, le serveur s'est arrêté avant de les enregistrer. »
- **Ce que dit le guide ailleurs :**
  - le geste 4 de 5.2 dit « Enregistrez » : les clés sont bien enregistrées chez Scalingo ;
  - l'encadré de la l. 281 dit que le serveur « retient une empreinte de ces deux clés ».
- **Problème :** le porteur peut croire ses clés non enregistrées, et en refaire.
- **Correction :**
  > Ne créez pas d'autres clés : les vôtres sont bonnes, le serveur s'est arrêté avant d'en retenir l'empreinte (encadré ci-dessous).

### Sécurité

**7. [Avant l'envoi au porteur] La capture du cas 42501 : sûre pour les lignes du serveur, ▲ pour celles de Scalingo.**
- **Ligne 274 :** « Envoyez-nous une capture de ces lignes du journal : elles ne contiennent aucun secret, le serveur n'y écrit que des mots d'une liste fermée. »
- **Vérifié dans `journal.ts` :**
  - `assainir` ne garde que les champs d'une liste fermée : `EVENEMENTS`, `DETAILS` et `ROUTES` ;
  - `erreur` ne reçoit que `typeErreur(e)`, un code sans message (« 42501 ») ;
  - `manquants` ne garde que des noms filtrés par `^[A-Z][A-Z0-9_]{0,63}$`, jamais une valeur ;
  - `requete` est un numéro tiré au hasard ;
  - les lignes citées par le guide sont exactes au caractère près : `{"evenement":"migration","detail":"migrations jouees","nombre":11}`, `{"evenement":"erreur","erreur":"42501"}`, `{"evenement":"roles","detail":"repli"}`, `{"evenement":"demarrage","detail":"pret"}`.
- **Réserve :**
  - L'onglet **Logs** montre aussi des lignes écrites par Scalingo lui-même. Personne ne les a vues (rapport du guide corrigé, partie 1.C).
  - La phrase du guide est pourtant sans condition.
  - La partie 6 (l. 319) demande, pour le même cas, de copier seulement le code.
- **Correction, l. 274 :**
  > Envoyez-nous une capture de ces seules lignes, celles qui commencent par `{"evenement"` : le serveur n'y écrit que des mots d'une liste fermée et des noms de réglages, jamais une valeur. Si l'écran montre d'autres lignes, écrites par Scalingo ▲, ne prenez que celles-ci, ou écrivez-nous simplement « 42501 ».

**9. [Avant l'envoi au porteur] Le mot « code » est à la fois interdit et demandé.**
- **Lignes :**
  - interdit : l. 25 (« ni clé, ni mot de passe, ni code ») et l. 331 (« nous envoyer une clé, un mot de passe, un code ») ;
  - demandé : l. 274 (« écrivez-nous ce code »), l. 319 (« copiez-nous aussi le code qui suit, par exemple `42501` ») et l. 321 (« le code qui suit (par exemple `C31`) »).
- **Problème :** les corrections ont multiplié les codes d'erreur à envoyer. Lu au pied de la lettre, le porteur hésitera, ou se taira.
- **Correction, l. 25 :**
  > ni clé, ni mot de passe, ni code de connexion, de vérification ou de secours, ni capture d'écran qui en montre un (D-048). Les codes d'erreur du journal, comme `42501` ou `C31`, ne sont pas des secrets : ceux-là, vous pouvez nous les écrire.
- **Correction, l. 331 :** « un code » devient « un code de connexion, de vérification ou de secours ».

### Statuts inexacts

**6. [Avant l'envoi au porteur] L'en-tête cite D-075 pour une règle qui vient de D-077, point 4.**
- **Ligne 3 :** « les trois clés du serveur (5.2) attendent qu'Elenchos soit dans TestFlight (D-075 : l'App Store visé dans la semaine) ».
- **Source :** D-077, point 4, précisé : « la pose des trois clés du serveur (pas-à-pas 5.2), qui attend que l'application soit dans TestFlight ». C'est un arbitrage de l'équipe, à ratifier.
- **Correction :** « (D-077, point 4, à ratifier) ».

**11. [Mineur] L'adresse de contact est présentée comme un choix ouvert, alors que D-076, point 4, l'a tranché.**
- **Lignes :** l. 210 (« `RESPONSABLE_CONTACT=…une adresse e-mail` ») et l. 213 (« choisissez celle que vous acceptez de montrer »).
- **Source :** D-076, point 4 : « Adresse personnelle ». Le porteur la pose lui-même chez l'hébergeur, et elle n'est écrite dans aucun fichier du dépôt.
- **Correction, l. 210 :** « `RESPONSABLE_CONTACT=…votre adresse e-mail personnelle` ».
- **Correction, l. 213 :**
  > l'adresse où les joueurs, et Apple, vous écrivent : votre adresse personnelle, comme vous l'avez choisi (D-076, point 4). Elle sera visible de tous. Elle n'est écrite que chez Scalingo, jamais dans le dépôt.

**12. [Mineur] Ligne 74 (1.5), périmée par D-075 : « Elle ne servira qu'à l'étape 2 ».**
- **Source :** D-075, point 1 : « Tout effacer » fait partie de la première version, et 3.7 fait poser `APPLE_CLE_CONNEXION` dès maintenant.
- **Correction :**
  > Elle sert dès la première version : « Tout effacer » en fait partie (D-075).

**13. [Mineur] Ligne 5 : « Gestes 5.1 à 5.3 rejoués par Back-end au plus près de Scalingo ».**
- **Source :** `sortie-repetition-scalingo.md`, partie 1. Seul le côté serveur de 5.3 a été rejoué, en HTTP. Ni TestFlight, ni les comptes Apple, ni « géré par », ni l'autorisation du message n'ont été essayés sur un iPhone.
- **Correction :**
  > Le côté serveur de 5.1 à 5.3 a été rejoué par Back-end au plus près de Scalingo le 21 décembre 2026, sans ses écrans ni un iPhone.

### Contradictions internes mineures

**10. [Mineur] 5.2, geste 7 (F3) : la liste des réglages à vérifier est incomplète.**
- **Ligne 277 :** « vérifiez `RESPONSABLE_PRENOM` et `RESPONSABLE_CONTACT` ».
- **Source :** `sortie-revue-code-2.md`, F3 : « en ligne, sans les trois réglages, `/confidentialite` répond 503 ».
- **Correction :**
  > vérifiez `RESPONSABLE`, `RESPONSABLE_PRENOM` et `RESPONSABLE_CONTACT` : présents, écrits comme en 3.7.

**14. [Mineur] Ligne 344 contre 5.1, geste 2.**
- **Les deux phrases :**
  - l. 344 : « Scalingo installe dès que le code y arrive » ;
  - l. 257 : « Scalingo n'installe de lui-même qu'au prochain envoi de l'équipe, pas au moment où vous branchez ».
- **Correction, l. 344 :**
  > Scalingo installe à chaque envoi de l'équipe sur cette branche ; au premier branchement, l'installation se lance à la main (5.1, geste 2).

**15. [Mineur] Les durées ne s'additionnent plus.**
- **Ligne 7 :** « environ 2 h 30 de gestes, en cinq fois […] ajoute une demi-heure ».
- **Problème :** les lignes du sommaire font 35 + 60 + 20 + 15 + 35 minutes, soit 2 h 45. Le rapport le reconnaît : 5.1, 5.2 et 5.3 ont été allongés, mais le total n'a pas bougé.
- **Correction :**
  > environ 2 h 45 de gestes, en cinq fois (le plan annonçait environ 2 heures ; le détail des gestes ajoute trois quarts d'heure)

**16. [Mineur] 5.3, geste 5 : le cas « après 16h30 » est faux après 18h. Le mot de l'écran glisse aussi.**
- **Ligne 289 :** « Si vous avez commencé 5.2 après 16h30, aucun texte n'est encore ouvert : Elenchos vous montre directement l'attente ▲. »
- **Sources :**
  - 3.7, l. 203 : dans ce cas, le premier texte s'ouvre à 18h ce jour-là ;
  - `produit.md`, l. 103 : l'écran s'appelle « En attendant 18h ».
- **Correction :**
  > Si vous avez commencé 5.2 après 16h30 et qu'il n'est pas encore 18h, aucun texte n'est encore ouvert : Elenchos vous montre directement l'écran « En attendant 18h » ▲. Faites le geste 6, puis répondez au premier texte après 18h. S'il est déjà plus de 18h, répondez au premier texte, puis faites le geste 6. Dans les deux cas, sa révélation a lieu le surlendemain (3.7).

**17. [Mineur] 5.3 : avec deux comptes Apple, « votre compte Apple » est ambigu, et un ▲ manque.**
- **Lignes :**
  - l. 286 : « Un e-mail d'Apple arrive à l'adresse de votre compte Apple ». Or l'invitation part vers le compte développeur (1.10) ;
  - l. 285 : le chemin « Contenu multimédia et achats › Se déconnecter » est de mémoire (rapport du guide corrigé, partie 6), mais le ▲ n'est placé qu'après « iCloud ne changent pas ».
- **Correction, l. 286 :** « à l'adresse de votre compte développeur (1.10) ».
- **Correction, l. 285 :** « Réglages › votre nom › **Contenu multimédia et achats** › **Se déconnecter** ▲ ».

**18. [Mineur] La règle 2 se lit comme une liste complète, mais elle oublie des messages demandés ailleurs.**
- **Ligne 26 :** « se limite à ce que ce guide vous demande : la partie 4, les mots ou les captures que demandent 5.1 à 5.3, les lignes du soir (5.4) et ce que la partie 6 vous demande ».
- **Ce qui manque :**
  - partie 3 : la date d'un compte Scalingo déjà ouvert (l. 151) et l'arrêt de 3.4, geste 3 ;
  - l'encadré ▲ de la l. 36 (« arrêtez-vous et écrivez-nous »).
- **Correction :**
  > […] : la partie 4, ce que demandent les parties 3 et 5 (des mots, des noms de réglages, des captures sans secret), les lignes du soir (5.4), et ce que la partie 6 et les encadrés ▲ vous demandent.

### Hors sources

**19. [Facultatif] Ligne 328 : une lecture de D-048 et de D-052, point 3, présentée comme leur lettre.**
- **Ligne 328 :** « Jusqu'à la sortie seulement, nous vous demandons parfois un extrait du journal […] Avec de vrais joueurs, aucun extrait de journal ne nous sera demandé (D-052, point 3). »
- **Sources :**
  - D-052, point 3, écarte l'option « aussi des extraits de journaux » et rappelle « aucun journal ne va aux agents » ;
  - D-048 vise « des journaux qui contiennent des données de joueurs ».
- **Avis :** c'est une hypothèse raisonnable. Par construction, ce journal ne contient aucune donnée de joueur (`journal.ts`, P-07), et le porteur est encore seul. Mais D-052 ne dit pas « avec de vrais joueurs », et la capture du cas 42501 s'ajoute maintenant à cette pratique.
- **Correction :**
  > … (lecture de l'équipe : D-048 exclut les journaux qui contiennent des données de joueurs, et le nôtre n'en contient aucune, par construction. Avec de vrais joueurs, aucun extrait ne nous sera demandé : D-052, point 3.)

---

## B. Les cinq adaptations qui dépassent la lettre, jugées une par une

1. **Le message « Partie 2 faite » : compatible.** C'est une hypothèse raisonnable : sans lui, l'équipe ne peut pas savoir que les secrets sont rangés. Il ne contient aucun secret. La règle 2 le couvre (« la partie 4 »). Seule sa place pose problème (écart 4).
2. **L'« allez-y » du jour même pour la fabrication : fidèle à D-075, point 2,** et à la suspension de `CLAUDE.md`. Une seule réserve : la règle 3 doit dire la même chose (écart 3). Lecture stricte et juste : chaque nouvelle version, et l'envoi à l'App Store, demandent un nouvel « allez-y » (l. 248).
3. **Les lignes « après 16h30 » (3.7, 5.3 et 5.4) : fidèles à D-077, point 4, et au code.** Dans ce cas, le premier texte s'ouvre à 18h le jour même. On y répond jusqu'au lendemain 18h, on le devine le jour suivant, et il est révélé le surlendemain (lecture A de C-006, D-010). Deux réserves : un seul repère pour les 16h30 (écart 5), et le cas d'après 18h (écart 16).
4. **Les phrases sur le compte Apple en 5.3 : compatibles.**
   - Le geste 2 reprend mot pour mot la correction 2 du Vérificateur.
   - « (celui du haut des Réglages) » suit `sortie-iphone.md`, partie 8 : iCloud reste sur le compte de l'adresse professionnelle, TestFlight suit le compte des achats.
   - Lire « Connecte-toi avec ton compte personnel, pas celui du travail ou de l'école » comme visant un compte géré par un employeur est une interprétation raisonnable de `onboarding.md`, règle 4 (but : « sinon l'employeur verrait »). Un compte Apple non géré, même ouvert avec une adresse professionnelle, reste un compte personnel. À garder.
   - Une conséquence est à dire au porteur, sans être un écart : son compte Elenchos sera lié au compte Apple de l'adresse professionnelle, si c'est celui de l'iPhone. Sur les mots, voir l'écart 17.
5. **La vérification « géré par » déplacée en 5.1, geste 4 : compatible.**
   - « 5.1 seulement » tient : ce geste se fait sur l'iPhone, sans toucher au serveur, et le sommaire le dit (« et une minute sur votre iPhone »).
   - Ce n'est pas une question au porteur : la règle des QCM n'est pas touchée.
   - Le guide demande « compte géré », sans le nom de l'organisation : il ne demande que le nécessaire.
   - Le QCM que le Vérificateur voulait poser « ce soir » reste au choix de l'orchestrateur ; la vérification ne l'empêche pas.

La sixième adaptation est juste elle aussi : la phrase conditionnelle de la partie 2 (« Si le coffre `testflight` existe déjà ») vaut dans les deux cas.

## C. Les vérifications demandées

- **Mes écarts 10 et 19 : appliqués.** Réserve pour la l. 229 : voir l'écart 1.
- **Les renvois vers le plan B sont cohérents** (l. 100 et ligne de la partie 6 sur l'accès refusé) : 48 heures, 11 gestes, environ 55 minutes, 0 €, « on passe au plan B », mot de passe pour app rangé dans le coffre `testflight`. Deux nuances, sans gravité : le guide dit que l'équipe « passe » au plan B, le plan B qu'elle le « propose » ; et les 11 gestes se font aussi sur le PC, pas seulement « chez Apple et chez GitHub ». Le plan B renvoie à la « règle 3 du guide » pour l'« allez-y » de la fabrication, d'où l'écart 3.
- **Les numéros de partie et les renvois tiennent après le réordonnancement.** Tous ont été vérifiés un par un : 1.1 à 1.11, partie 2 (points 1 à 5), 3.1 à 3.7, partie 4, 5.1 (gestes 1 à 4), 5.2 (gestes 1 à 7), 5.3 (gestes 1 à 7), 5.4 et la partie 6. Les seules contradictions sont celles des écarts 4, 5, 8, 14 et 15.
- **D-063 :** chaque montant est présenté, sauf le mois de préavis (écart 2). Les points vérifiés sans écart : les « Review apps » facturées, la taille des conteneurs, « Stop free trial », le compte Scalingo déjà ouvert, le Mac loué présenté avant, le domaine présenté avant l'achat, le renouvellement Apple rappelé une semaine avant.
- **Les « ▲ » :** posés sur tous les écrans nouveaux (5.1, gestes 1 à 4 ; 5.2, gestes 4 à 6 ; 5.3, gestes 4 et 5 ; Bloc-notes), sauf deux : le chemin iOS de 5.3, geste 2 (écart 17), et les lignes que Scalingo écrit lui-même (écart 7).
- **Vocabulaire :** pas de glissement sur les mots du projet (cercle, texte du jour, révélation commune, réponse, « Qui, durée, droits », « Créer mon cercle ») ; « carte d'accord » est le mot de D-075. Deux écarts : « code » (écart 9) et « l'attente » au lieu de « En attendant 18h » (écart 16).
- **Lignes rouges (§9), une par une :** aucune n'est touchée. Le guide ne montre aucun chiffre, aucun classement, aucun désaccord ; rien ne sort du cercle (pas de capture d'une réponse, l. 332) ; aucune donnée de joueur ne va à une IA ; aucun nom de modèle n'apparaît dans le guide.

## D. Décisions antérieures touchées

- **Par le guide, sans le dire :**
  - D-077, point 7 (`FIN_DU_TEST`, écart 1 ; le mois de préavis, écart 2) ;
  - D-063 (écart 2) ;
  - D-075, point 2, et D-043, point 2 (portée de la règle 3, écart 3) ;
  - D-077, point 4 (« posées » ou « commencée », écart 5) ;
  - D-076, point 4 (statut, écart 11).
- **Par cette relecture :** aucune. Elle propose seulement d'aligner D-077, point 4, avant sa ratification (écart 5).

## E. Limites et doutes

- **Écrans jamais vus :** rien n'a été vu sur un iPhone, chez Scalingo ou sous Windows. Le contenu des lignes que Scalingo ajoute dans l'onglet **Logs** reste inconnu.
- **`plan-b-signature.md` est en cours de correction :** seuls les renvois du guide vers lui ont été vérifiés.
- **Le Bloc-notes de Windows 11** peut garder sur le disque un texte non enregistré, ici une clé .p8 mise sur une ligne (rapport du guide corrigé, partie 6). Rien n'est écrit dans le guide, faute de source. C'est un point de sécurité à confier à Front-end, hors du champ de Cohérence.
- **La l. 345** dit prouvée en octobre une fabrication pour le simulateur. Le Vérificateur écrit que le workflow du simulateur « n'a pas encore tourné ». C'est un fait technique à faire trancher par Front-end, sans effet sur les décisions.
- **À tester avec de vraies personnes :**
  - comprend-on qu'on s'arrête après 5.1 ?
  - la règle des 16h30 se suit-elle sans aide ?
  - « Partie 2 faite » est-il pris pour un « allez-y » ?
