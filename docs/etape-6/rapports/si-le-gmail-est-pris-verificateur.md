<!-- Vérificateur, si le Gmail est pris, le texte assemblé, recopié mot pour mot par l'orchestrateur (28 décembre 2026). -->

# Si le Gmail est pris, le texte assemblé : le Vérificateur

**VERDICT : OK avec corrections.** Le fond est juste et les corrections des deux relectures sont appliquées. Mais deux consignes pour l'équipe sont fausses (la reprise de 7.3, le morceau A renvoyé « inchangé »), le geste de déconnexion de 6.3 bis est moins gardé que celui de 6.1, et « à coup sûr » promet trop.

**NOTE DE CLARTÉ : 8/10.** Les messages 1 à 3 se lisent d'une traite ; l'aiguillage de 6.3 bis ne dit pas clairement quelle suite vaut pour quel cas.

Objet relu : `docs/etape-6/sortie/si-le-gmail-est-pris.md`, D-194 (`docs/decisions.md`, l. 4684-4691), et la ligne 250 de `docs/etape-6/sortie/morceaux-mardi-29.md`.

## Les corrections des deux relectures

- **Vérificateur 1, 4, 5, 6, 7, 9, 10 : appliquées.** La condition du point 10 est remplie par Back-end (même jour de jeu), et le message 1 dit ce que le père perd.
- **Vérificateur 2 et 3 : rejet justifié.** La feuille de Google est privée (Back-end, « Une découverte utile pour UX »), donc « Utiliser un autre compte » n'apparaîtra sans doute pas. Les phrases d'UX les remplacent mot pour mot.
- **Cohérence 3, 4, 6, 7, 8, 9, 10 : appliquées.** La réserve 5 (« les devinettes s'arrêtent ») est levée par Back-end : au 18h suivant, le cercle s'endort.

## Corrections

**1. Remplacement 9, la reprise de 7.3 est fausse.** Après la fusion par erreur, le joueur provisoire de l'iPad est effacé et le cercle de démonstration rangé (Back-end, partie 1). Refaire le seul geste 5 mènerait à l'accueil, sans rien à lier.
- Remplacer : « puis le geste 8 de 7.2, ou le geste 5 de 7.3, refait avec le nouveau Gmail. »
- Par : « puis, pour le premier, le geste 8 de 7.2 refait avec le nouveau Gmail ; pour le second, 7.3 repris au geste 2 (le lien, puis le parcours), le geste 4 sauté, le geste 5 fait avec le nouveau Gmail. »

**2. Remplacement 9, le morceau A ne peut pas repartir « inchangé » mardi.** Il dit « au film de demain » et « Demain, vous les taperez ».
- Remplacer : « Lui renvoyer le morceau A de `si-le-gmail-est-pris.md`, inchangé, avant 16h15 »
- Par : « Lui renvoyer le morceau A de `si-le-gmail-est-pris.md` avant 16h15, avec « au film d'aujourd'hui » et « Tout à l'heure, vous les taperez » à la place de « de demain » et « Demain » »
- Même retouche si A est retenté mercredi matin après un report.

**3. Morceau 6.3 bis, geste 3 : la même garde qu'en 6.1.** « Quitter » est juste sous « Me déconnecter » (6.1, geste 7), et ici il sortirait le compte de test du vrai cercle.
- Remplacer : « touchez **Me déconnecter**, à droite. L'écran « Te déconnecter ? » s'ouvre : touchez **Me déconnecter**. Ne touchez ni « Quitter » ni « Tout effacer ». »
- Par : « touchez **Me déconnecter**, à droite. « Quitter » est juste en dessous : n'y touchez pas, ni à « Tout effacer ». Le nouvel écran doit dire « Te déconnecter ? » : alors seulement, touchez **Me déconnecter**. S'il dit autre chose, touchez **Annuler**, et écrivez-nous. »

**4. Morceau 6.3 bis, geste 4 : couvrir « Apple ».** Si le porteur est dans son vrai compte, la ligne dit « Connexion : Apple ».
- Remplacer : « Si « Pseudo » montre autre chose, le pseudo de la vidéo par exemple : »
- Par : « Si « Pseudo » montre autre chose, le pseudo de la vidéo ou le vôtre par exemple, ou si « Connexion » dit Apple : »

**5. Morceau 6.3 bis, titre et note d'équipe : trois entrées, une seule suite écrite.** Le titre dit « seulement après « Ce n'est pas le Cercle de démonstration. » », alors que le remplacement 9 y envoie aussi deux autres phrases. La note « Refaites le morceau 6.2… » ne vaut que pour 6.3.
- Titre : « (demain, après « Ce n'est pas le Cercle de démonstration. », « Le geste 8 montre mon cercle. » ou « iPad : ce n'est pas le Cercle de démonstration. ») »
- Note : faire commencer par « Venu de 6.3 : après « Déconnecté du compte de test. », avant 16h30 : … », et ajouter à la fin « Venu de 7.2 ou de 7.3 : la suite est dans l'aiguillage des tâches 5 à 9. »

**6. « À coup sûr » promet trop (3 endroits).** Le film dépend aussi du lien, de l'heure et du reste. Seul l'obstacle du Gmail est levé.
- QCM 2 : « La vidéo marche à coup sûr ; mais c'est définitif… » devient « Votre Gmail habituel sert à la vidéo ; mais c'est définitif… »
- Message 3 : « la vidéo se fait alors demain, à coup sûr. » devient « votre Gmail habituel sert alors à la vidéo, demain. »
- QCM 3 : « La vidéo se fait demain, à coup sûr ; c'est définitif… » devient « Votre Gmail habituel sert à la vidéo, demain ; c'est définitif… »

**7. Message 2, la phrase sur le téléphone.** Elle affirme, puis se dédit.
- Remplacer : « Sur un téléphone, Google ne demande pas toujours de numéro. Nous n'en sommes pas sûrs. »
- Par : « Sur un téléphone, Google ne demandera peut-être pas de numéro. Nous n'en sommes pas sûrs. »

**8. Message 2, la pause : coller à la règle 5.** `docs/produit.md` dit « aucun des sept derniers textes », pas sept jours.
- Remplacer : « le jeu le mettra en pause après sept jours sans réponse. »
- Par : « le jeu le mettra en pause après sept textes sans réponse. »
- Le « si » est juste et doit rester : personne ne sait si ce compte a répondu.

**9. Remplacement 6, la ligne ajoutée en 7.2.** Vers 18h45, le compte de test ouvrira peut-être sa révélation, pas un cercle (Back-end, conduite, point 2).
- Remplacer : « Le geste 8 montre un cercle, le vôtre : vous avez pris votre Gmail habituel. »
- Par : « Le geste 8 montre un cercle, le vôtre, ou une révélation : vous avez pris votre Gmail habituel. »
- La notation « / - » est à écrire comme une vraie ligne « > - » dans le morceau.

**10. Morceaux A, A sur l'iPhone et B : « Jamais entre 17h30 et 18h30. »** Posée seule après « Ne nous écrivez jamais… », la phrase ne dit pas ce qui est interdit.
- Remplacer par : « Ne faites pas ces gestes entre 17h30 et 18h30. »

**11. Morceau A sur l'iPhone, geste 5 : le mot de passe proposé.** Safari peut proposer un mot de passe fort, que le porteur ne connaîtrait pas et ne pourrait pas noter (hypothèse, écran non vérifié).
- Ajouter à la fin du geste 5 : « Si l'iPhone propose un mot de passe fort ▲, refusez-le, et tapez le vôtre. »

**12. D-194, point 1 : deux hypothèses écrites comme des faits.** Back-end dit « sans doute aucun compte » et pose le clavier comme hypothèse. Tout vient d'une lecture du code, sans exécution, et suppose une version de l'application qui contient la feuille privée.
- Remplacer : « Google n'y propose aucun compte ; seul le clavier d'iOS peut proposer le Gmail habituel. »
- Par : « Google n'y proposera sans doute aucun compte ; hypothèse : seul le clavier d'iOS peut proposer le Gmail habituel. Lu dans le code, rien d'exécuté (limites de Back-end). »
- D-194 cite déjà `si-le-gmail-est-pris-coherence.md` et `si-le-gmail-est-pris-verificateur.md` comme relectures faites. À ne garder que si les deux rapports existent au commit. L'en-tête du texte assemblé ne cite que le second : aligner.

## Ce qui est juste (ne pas retoucher)

- **Les remplacements 1 à 5, 7 et 8, lus en place.** Les anciens textes sont mot pour mot ceux des lignes 380, 389, 426, 613, 619, 637 et des cinq pieds de page (444, 596, 623, 643, 659). Les gestes obtenus sont justes. Le contrôle du Cercle ajouté au geste 5 de 7.3 comble bien le trou relevé par Cohérence.
- **6.3 bis contre les sources.** « Me déconnecter » à droite de « Connexion : Google » et « Te déconnecter ? » : conformes à `jeu/public/textes/reglages.js` (l. 46-53). « Votre père ne voit rien », le même lien et le même pseudo, le cercle rangé seul, le message de 18h : conformes à Back-end.
- **Morceau B.** Les mots d'écran sont conformes à `reglages.js` (`effacer`). Le geste 2 vérifie le compte avant d'effacer.
- **Message 1.** Les conséquences de B (points du père, 18h suivant, sans message) sont celles de Back-end, partie 2.
- **Format.** « Vous », aucun code dans le corps, renvois à part. En-tête « Gmail vidéo » : 11 signes. Libellés de 3 à 5 mots, recommandé en premier avec sa raison.
- **« Mercredi est le dernier jour sûr ».** Interprétation raisonnable de D-182 point 1 (mercredi 30, date prudente). Je la laisse.
- **La recommandation du message 3** (effacer plutôt que reporter) : argumentée, et le choix reste au porteur.
- **La ligne 250 de `morceaux-mardi-29.md`** : juste.

## Limites

- **L'écran qui s'ouvre avant les onglets.** 6.3 bis dit « n'y jouez rien », sans dire comment le fermer. Back-end écrit que Front-end doit donner le bouton ; je ne l'ai pas trouvé. À demander à Front-end avant mardi 16h. Sans cela, le geste 2 de 6.3 bis peut être infaisable.
- **Hypothèse de Back-end non levée.** Si le trio d'entrée a changé depuis l'entrée du compte de test, la fusion y recopierait trois réponses, visibles dans son portrait. « Rien n'y a changé » serait alors faux.
- **Écrans de Google, de Safari et du clavier d'iOS** : aucun n'est vérifié. Réessayer sur l'iPhone avec le même numéro reste un pari, dit comme tel.
- **Sources.** Je n'ai pas lu en entier `docs/decisions.md`, `docs/projet.md` ni `docs/vision.md`. J'ai lu D-194, D-182 point 1, la règle 5, les morceaux 6.1 à 7.4, les deux relectures, `gmail-refus-numero-ux.md` et `fusion-et-effacement-compte-de-test-backend.md`. Je n'ai lu ni `gmail-compte-de-test-ux.md`, ni `avant-les-onglets-backend.md`, ni D-111 et D-193 dans leur lettre. « A précise D-193 point 3 » (D-194 point 4) n'est donc pas vérifié.
- **Le script `orch-phrases-A.py`** n'est pas relu.
- **Lignes rouges du §9** : non relues une par une. Le texte ne touche aucune règle du jeu.
- **À tester avec une vraie personne** : le geste 2 de 6.3 et le morceau 6.3 bis, à l'aveugle.
- **Décisions touchées par mes corrections** : aucune.
- Second regard sur un autre modèle, pas un regard indépendant.
