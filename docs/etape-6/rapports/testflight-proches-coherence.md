# Cohérence : A (correctif de la ligne TestFlight de N6) et B (brouillon 5.6), 22 décembre 2026

*Cohérence, en lecture seule ; l'orchestrateur a enregistré ce rapport tel quel. Objets : `rapports/testflight-proches-patch.diff` et `.md` (A), `sortie/testflight-proches-gestes.md` (B).*

**VERDICT** : A est compatible avec réserves. B est compatible avec réserves, dont trois bloquantes avant d'insérer 5.6 (B3, B4, B5).

**DÉCISIONS MODIFIÉES**
- **Signalées, fidèles.** Q3 modifie D-075 pt 1 et reprend D-062 pt 2 (Q3, A §8). B revient sur un avis de Juridique (« Je déconseille le lien public », testflight-juridique 1.5), qui n'est pas une décision, et il le dit.
- **Non signalée, ni par Q3, ni par A, ni par B.** D-075 pt 2 suspend la règle des heures « jusqu'à la sortie », parce qu'« il n'y a pas encore de joueurs dont la révélation serait à protéger ». Le guide reprend cette raison (règle 3), et la suspension figure aussi dans CLAUDE.md. Avec des proches avant la sortie, la raison tombe. Correction : un QCM au porteur, à poser avec la suite de Q3 :
  - « Les heures (rien de 15h à 19h ni le dimanche) reviennent dès le premier proche (Recommandé) » : c'est le but de D-043 pt 2, protéger leur 18h ;
  - « La suspension tient jusqu'à la sortie » : risque accepté sur leurs révélations.
  La parenthèse de la règle 3 suit ensuite la réponse.

**CONTRADICTIONS**
- **A1.** A §7 dit « Une nouvelle version est donc nécessaire », et B « Il faut donc une nouvelle version ». Or le point du matin, partie 3, dit que la ligne « est posée et relue avant la fabrication ». Remplacer dans les deux : « La ligne entre dans la première fabrication si son circuit finit avant l'accord d'Apple (1.9) ; sinon, dans la version suivante, avec votre « allez-y » (règle 3). »
- **A2.** A montre la ligne selon l'installation : dans TestFlight, porteur et relecteur compris ; jamais dans l'App Store ni sur `/confidentialite`. La partie 2.1, elle, la pose sur un état global : « [Si d'autres personnes que le porteur testent des versions à venir par TestFlight] ». A §6 n'y voit qu'une « question de forme ». C'est un changement de portée, à nommer ainsi dans A §8 et dans la question à Juridique. Exemple : un joueur de l'App Store invité plus tard ne lit la ligne qu'après avoir installé TestFlight ; l'information préalable repose alors sur le message de B (geste 12).
- **A3.** Q3 dit : « L'envoi à l'App Store n'attend ni cette relecture ni vos proches » et « la sortie ne bouge pas ». Or A §5 dit que le relecteur de l'App Store « peut voir la ligne », et juridique.md (Limites, risque 4) juge le risque de la règle 2.2 « nulle si la partie 2.4 est faite ». A rouvre donc un risque de refus de la 1.0 que Q3 n'annonçait pas. Avant d'appliquer, il faut la réponse de Juridique (A §6). Si elle n'est pas « A. Acceptable », le porteur l'apprend avant la fabrication : la suite B ajoute un geste par envoi, la suite C va contre echeances.md (ligne TestFlight).
- **A4.** Dans une installation TestFlight, la partie « Où, et chez qui » de N6 dit « Elenchos s'installe depuis l'App Store […] des chiffres d'ensemble, sans nom ». Plus bas, la ligne TestFlight dit « pour chaque testeur, l'installation, les ouvertures et les plantages ». À joindre à la question de Juridique.
- **B1.** Q3 dit : « L'équipe la demande dès que le jeu est dans TestFlight. » Dans B, au geste 8, c'est vous qui touchez **Submit Review**. Et l'encadré ▲ du début du pas-à-pas App Store dit : « L'équipe n'a pas accès à App Store Connect. » Garder B ; l'entrée du journal pour Q3 écrit : « L'équipe vous dit quand la demander ; c'est vous qui la demandez (5.6, geste 8). »
- **B2.** Même phrase de Q3. B attend 5.3 (« votre cercle existe ») avant toute relecture, alors que seuls les gestes 12 et 13 ont besoin du cercle. Nouveau titre : « (après 5.2, dès que l'équipe vous écrit « La ligne TestFlight est dans TestFlight » ; environ 25 minutes, 0 €) ». La condition « votre cercle existe (5.3) » passe juste avant le geste 12.
- **B3 (bloquant).** B, geste 3 : « L'équipe vous les envoie prêtes, lien de relecture compris. » L'équipe ne peut pas fabriquer ce lien : la commande tourne sur le serveur réel (D-048) et c'est vous qui la lancez (pas-à-pas App Store, partie 2 : `scalingo run`, 15 min, coût non vérifié ▲, D-063). Sa règle 1 interdit aussi toute capture qui montre « le lien du relecteur ». Remplacer par : « L'équipe vous envoie les notes prêtes, sans le lien. Vous le fabriquez (pas-à-pas App Store, partie 2), puis le collez à la place de {REVIEW_LINK}. Ne nous l'envoyez jamais. » « Ce que ça coûte » devient : « 0 €, sauf la commande du lien chez Scalingo, dont le coût vous est dit avant (D-063) ». La durée prend 15 minutes de plus.
- **B4 (bloquant).** Pas-à-pas App Store, 3.2 : « Tout effacer […] Votre pseudo, vos réponses et votre cercle partent. » Son en-tête parle de « votre premier cercle, encore vide », et juridique.md (Limites, risque 2, document relu) donne la même parade. Après 5.6, ce cercle est celui de vos proches. À régler avant d'insérer 5.6, et à dire au porteur : soit la vidéo se tourne avant le geste 12, soit la partie 3 est refaite (UX, Juridique).
- **B5 (bloquant).** Le guide, partie 6, dit : « Jusqu'à la sortie seulement, nous vous demandons parfois un extrait du journal […] il n'y a pas encore d'autres joueurs que vous et le relecteur ». B en tire la conséquence (« L'équipe ne vous demande plus d'extrait »), sans corriger ce qui en demande :
  - la règle 1 (codes `42501`, `C31`) ;
  - 5.2, geste 6 (capture des lignes) ;
  - la partie 6 (« manquants », codes, « jeton refuse »).

  Ce qui est compatible avec D-048 et D-052 pt 3 : la première solution de B (5.2 et 5.5 finies avant le geste 12). Dans la partie 6, remplacer « Jusqu'à la sortie seulement » par « Jusqu'à l'entrée de votre premier proche (5.6) seulement ». Ce que la partie 6 pourra demander ensuite (un code lu par vous, ou rien) est une lecture de D-048 à faire trancher par Juridique.
- **B6.** B : « Deviner commence quand le cercle compte trois joueurs : vous et deux proches. » Or onboarding.md (parcours de Thomas) dit : « À deux : il devine à son tour les trois réponses de Marie » (D-006 ; D-058 pt 3). Remplacer par : « Les manches de Deviner commencent quand le cercle compte trois membres : vous et deux proches. Avant, vous devinez les trois réponses d'entrée de votre premier proche. »
- **B7.** B : « la carte d'accord, puis trois textes où ils devinent vos réponses ». Or onboarding.md (Marie, étape 4) : l'invitée répond, puis devine. Remplacer par : « … puis trois textes : à chacun, ils répondent, puis devinent votre réponse. »

**LIGNES ROUGES (§9)** : aucune touchée, passées une à une. Pour « rien ne sort du cercle » : B (geste 7) et la ligne de N6 déconseillent d'envoyer par TestFlight des captures qui montrent des réponses. Les chiffres par testeur ne vont pas aux agents (B, « Ce que vous ne faites jamais » ; testflight-juridique 1.4).

**STATUTS** : exacts pour D-077 pt 2 (« à ratifier »), D-076 (décidé), D-054, et l'avis de Juridique présenté comme un avis. À ajouter : B suppose « Créer mon cercle » (5.3), qui relève de D-077 pt 1, encore à ratifier (Q2 du même matin).

**VOCABULAIRE**
- « Carte d'accord » : c'est le mot du journal depuis D-075 et D-077 pt 9 (D-006, D-061 et onboarding.md disent « carte de consentement »). A et B suivent le plus récent : rien à corriger.
- « Qui, durée, droits » : le nom ne varie pas (Q3, guide 5.2 geste 7, juridique.md 2.1) : rien à corriger.
- Un glissement dans le message du geste 12 : « tu devines celui des autres ». La promesse (D-002) et la carte parlent de deviner « qui a répondu quoi ». Remplacer par : « Tu donnes ton avis ; le lendemain, tu devines qui, dans le cercle, a répondu quoi. »
- Écrire « trois membres » au lieu de « trois joueurs » (§3).

**HORS SOURCES** : les hypothèses raisonnables sont marquées (écrans d'Apple ▲, le nom `sandboxReceipt`, la note TN2413, les testeurs qui gardent le jeu une fois le lien coupé ▲). Une seule est mal marquée : B, geste 3, « L'aide d'Apple refuse un numéro sans le + », alors que l'en-tête range le contact parmi ce qui est « de mémoire ». Ajouter ▲. Aucune invention.

**CE QUI MANQUE POUR LE PASSAGE DE TESTFLIGHT À L'APP STORE** (point ouvert 4 de B)
- **Un message du porteur à ses proches, à la sortie** : installer Elenchos depuis l'App Store. Sinon ils restent testeurs, avec la ligne TestFlight et leurs chiffres par testeur chez Apple. Qu'ils gardent leur compte est une hypothèse (même serveur, même connexion Apple ou Google), à vérifier sur un vrai iPhone. Le pas-à-pas App Store, 6.1 (« vous envoyez Elenchos à ceux que vous voulez voir jouer »), doit les nommer.
- **Le rangement chez Apple** : retirer du groupe `Proches` ceux qui sont passés à l'App Store, et fixer combien de temps on garde leurs retours TestFlight. testflight-juridique 1.4 et 1.6 voulaient les « effacer à la fin du test » ; la partie 2.1 n'en dit plus rien. C'est à Juridique.
- **L'accord** : si la carte de la version TestFlight est celle de l'App Store, aucun nouvel accord n'est demandé au passage (lecture de P-34). B peut le dire aux proches.
- **Les heures** : elles reviennent à la sortie (D-075 pt 2), ou plus tôt selon le QCM ci-dessus.

**Décisions antérieures touchées** : D-075 pt 1 et D-062 pt 2 (signalés par Q3) ; D-075 pt 2 (non signalé, d'où le QCM ci-dessus).

**Limites** : aucun écran d'Apple n'a été vu. Le pas-à-pas App Store est encore proposé, non relu. À essayer avec un vrai proche : l'installation en deux temps (TestFlight, puis l'invitation Elenchos), et le passage à l'App Store sans perte du compte.
