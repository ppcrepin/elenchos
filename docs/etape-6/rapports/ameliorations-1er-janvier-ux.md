<!-- UX, 1er janvier 2027 : les améliorations à préparer pendant la relecture d'Apple, recopié mot pour mot par l'orchestrateur (1er janvier 2027). -->

**1. Les améliorations**

Elles sont classées par priorité. Fil conducteur : à la sortie, le porteur sera le seul créateur, et presque chaque nouveau joueur sur iPhone arrivera par une de ses invitations. Le moment qui décide de tout est donc celui où son cercle passe de un à trois.

---

**1. Le proche qui doit d'abord installer Elenchos, puis revenir au lien** (priorité la plus haute)

- **Ce qu'il vit aujourd'hui.** Il touche le lien du porteur et tombe sur la page « D'abord, installe Elenchos », en trois gestes : installer, revenir dans la conversation, toucher le lien une seconde fois. Une fois l'installation finie, le geste naturel est de toucher « Ouvrir » dans l'App Store. Il arrive alors sur l'accueil, dont le gros bouton est « Créer mon cercle ». L'aide qui le concerne est en petit, sous ce bouton : « Tu as reçu une invitation ? Touche son lien dans ton message. » S'il touche le bouton, il crée un cercle où il est seul. S'il touche le lien plus tard, il se retrouve avec deux cercles, dont un vide, qui passe en premier chaque jour (règle 3, règle 15). Deux autres pièges :
  - le porteur pose un seul lien dans le groupe de la famille : il ne sert qu'une fois (règle 2) ;
  - le lien s'ouvre dans Safari alors qu'Elenchos est installé. Cela arrive par exemple quand une messagerie réécrit l'adresse (Back-end, cause 4, de mémoire d'iOS). La page redit alors « installe Elenchos » et n'offre aucune issue.
- **Ce qui change, en trois parties.**
  - *(a) Sans nouvelle version, tout de suite après la réponse d'Apple : un message prêt pour le porteur.* D'abord un mot au groupe de la famille, sans lien. Par exemple : « Elenchos est sur l'App Store. C'est un jeu entre nous : chaque jour, on vote sur une vraie proposition politique, et le lendemain on devine qui a voté quoi. Je vous envoie à chacun un lien perso, en message privé. Installez d'abord Elenchos, puis touchez le lien. Il faut être trois pour commencer. » Puis une invitation par proche, en conversation privée, par SMS, iMessage ou WhatsApp plutôt que par e-mail (hypothèse à vérifier). Chaque lien vaut 7 jours. Les proches sur Android passent par le guide de la version Chrome ; l'application, elle, ne nomme jamais Android (D-094 point 2).
  - *(b) La page d'invitation, par une mise à jour du serveur seul, sans envoi à Apple.* Le geste 2 devient « Inutile d'ouvrir Elenchos : reviens dans la conversation où tu as reçu ce lien. ». Une ligne s'ajoute à la fin : « Elenchos est déjà installé ? Touche longuement le lien, puis « Ouvrir dans Elenchos ». » Le libellé exact du menu d'iOS est à vérifier. Dans la même mise à jour, on retire `chercher` et `invitationTestflight`, comme prévu dans `invitation-avant-sortie-ux.md`.
  - *(c) L'accueil, dans la version suivante de l'application.* La ligne de l'invitation monte au-dessus de « Créer mon cercle », en taille normale, et dit ce qui se passe ensuite :
    ```
    Elenchos
    [promesse, inchangée]
    [phrase de l'accueil, inchangée]

    Un proche t'a envoyé un lien ?
    Touche-le dans ton message : tu rejoindras son cercle.

    [ Créer mon cercle ]
    Tu réponds d'abord à 3 textes, puis tu invites tes proches.
    J'ai déjà un compte
    ```
    Options :
    - **la ligne déplacée seule (Recommandé)** : la plus légère, sans friction pour un vrai créateur ;
    - **une garde après « Créer mon cercle »** : plus sûre, mais elle ajoute un écran au parcours du créateur, et ce parcours a été validé ;
    - **« Coller mon invitation »** : la page copierait le lien, et l'application le proposerait à la première ouverture. C'est la seule façon de supprimer l'aller-retour sans service tiers, mais il faut du code natif, l'avis de Juridique sur la lecture du presse-papiers, et Apple regarde ce point de près. À garder pour plus tard.
- **Pourquoi c'est prioritaire.** Chaque proche perdu ici est un cercle qui n'atteint pas trois. C'est l'indicateur des invités qui finissent les 3 textes (§7).
- **Sources.** `invitation-avant-sortie-ux.md` (les retraits à faire « à la première mise à jour du serveur après la sortie ») ; `si-le-lien-ouvre-safari-backend.md` ; `prochaines-etapes-famille-2.md` ; les textes `pages.js`, `accueil.js` et `cercles.js` ; D-098.
- **Règle du jeu ou promesse.** Non. Les mots de l'accueil ont été validés par le porteur (D-180 point 2, D-183) : c'est à lui dire. La variante de la garde lui revient.
- **Mesure.** Le compteur `iphone_sans_application` comparé aux entrées. La part des comptes créés par « Créer mon cercle » qui rejoignent un autre cercle dans les 7 jours.

---

**2. Le cercle à deux : rendre le troisième membre facile à inviter**

- **Ce qu'il vit aujourd'hui.** Le premier proche arrive : ils sont deux. Chaque jour, il lit « Rien à deviner pour l'instant. Réponds : dès que vous serez trois, ton cercle pourra te deviner. ». À 18h, la révélation commence au vote, sans cartes. « + Inviter » n'existe que dans Le Cercle, et rien ne lui dit qu'il peut inviter lui aussi, alors que la règle 2 le permet. Ses premiers jours sont les plus pauvres du jeu (d'après `produit.md` §5 ; à vérifier dans le code).
- **Ce qui change.** Sur « En attendant 18h », tant que le cercle compte moins de trois membres, une ligne : « Il faut être trois pour deviner. Inviter un proche › ». Elle ouvre l'écran Inviter qui existe déjà et disparaît à trois. Le compte se fait sur le nombre de membres, jamais sur les membres actifs : sinon, la ligne trahirait une pause (règle 5, « on ne dit jamais qui a arrêté »). Aucune notification (D-010 point 3). La hauteur de l'écran est à mesurer (D-112).
- **Pourquoi c'est prioritaire.** Aujourd'hui, le porteur est seul à pouvoir faire passer son cercle de deux à trois.
- **Sources.** `produit.md` §5 (« Cercle incomplet », « Quand il n'y a rien à montrer ») et son indicateur « part des cercles qui atteignent trois membres ».
- **Règle du jeu ou promesse.** Non : c'est une action existante placée où le besoin se fait sentir. Le parcours d'entrée gagne un accès à Inviter : à signaler au porteur, sans QCM.
- **Mesure.** La part des cercles qui atteignent trois membres. Le délai entre le 2e et le 3e membre. La part des invitations envoyées par un autre membre que le créateur.

---

**3. L'écran Deviner vide, sans un mot** (à faire avant février)

- **Ce qu'il vit aujourd'hui.** Dans des cas rares, Deviner reste vide. Avec la correction de la version 28, un geste le débloque (aller sur Le Cercle, puis revenir), mais rien ne le dit au joueur. Il y a aussi un troisième cas, côté serveur : il bloque Répondre même avec la correction, et il devient possible avec les premiers curseurs nets, en février. Dans ce cas, la réponse du jour est perdue pour de bon.
- **Ce qui change.**
  - *(a) Des mots.* Quand Deviner n'a ni carte ni message : « Rien ne s'affiche ? Touche Le Cercle, puis reviens sur Aujourd'hui. » Front-end définit la condition.
  - *(b) La correction du troisième cas, côté serveur, avant février.* Elle part par une mise à jour du serveur, sans envoi à Apple.
  - Options :
    - **les mots seuls (Recommandé)** : aucune décision touchée ;
    - **un bouton « Passer à Répondre › » dans ce seul état de panne** : plus sûr, mais il touche D-114, « le même chemin chaque jour », qui a été décidée par délégation.
- **Pourquoi c'est prioritaire.** Une réponse perdue ne se rattrape pas, l'échéance est fixe, et plus il y a de cercles et de départs, plus le cas risque d'arriver.
- **Sources.** D-188 points 1, 7, 8 (« ce que l'écran vide devrait dire […] (UX, après Apple) ») et 10.
- **Règle du jeu ou promesse.** Non, sauf la variante du bouton, qui touche D-114.

---

**4. Après une connexion, revenir sur Aujourd'hui ; dire « Tu as rejoint… » aussi sur Deviner** (petit, à mettre dans la même version que 1 c)

- **Ce qu'il vit aujourd'hui.** Un proche qui change de téléphone ou se reconnecte par « J'ai déjà un compte » revient sur le dernier onglet gardé en mémoire, par exemple Moi, au lieu du jeu du jour. Un nouveau venu dont la première étape est Deviner ne voit pas « Tu as rejoint {nom}. » avant d'arriver sur Répondre. Pour une première installation, l'onglet est sans doute Aujourd'hui : c'est une hypothèse, à vérifier.
- **Ce qui change.** Après toute connexion, l'application ouvre Aujourd'hui. La phrase d'arrivée s'affiche aussi sur Deviner, au-dessus de la ligne de la question ; la place est à mesurer (D-112).
- **Sources.** D-193 point 4 (« à reprendre après l'envoi ») ; `ecran-apres-connexion-frontend.md`.
- **Règle du jeu ou promesse.** Non.

---

**5. Retirer un membre, et annuler une invitation pas encore utilisée** (revient au porteur)

- **Ce qu'il vit aujourd'hui.** Si un lien transféré dans un groupe fait entrer la mauvaise personne, personne ne peut la faire sortir : seule elle-même peut quitter le cercle.
- **Ce qui change.** La forme est déjà écrite par UX (`retirer-et-contribution-ux.md`, partie 1) :
  - le geste « Retirer » se trouve dans les Réglages, à côté de « Quitter » ;
  - une confirmation sur un écran seul ;
  - la personne retirée voit un écran, une seule fois, sans nom ni raison ;
  - pour les autres, le retrait ressemble trait pour trait à un départ.
  Pour l'avancer, il faut les réponses de Game design (ses cinq questions) et de Juridique (un effacement fait par le geste d'un tiers), puis les trois QCM au porteur. « Annuler une invitation pas encore utilisée », plus léger, éviterait la plupart des retraits.
- **Pourquoi en dernier.** Le porteur le veut, et c'est une protection, mais rien ne part sans ses décisions.
- **Sources.** D-174 ; `retirer-et-contribution-ux.md`.
- **Règle du jeu ou promesse.** Oui, une règle du jeu (D-174 point 2, D-110 point 3 ; règle 4, D-121, D-102 point 3). Annuler une invitation ajoute un geste à la règle 2 : c'est aussi au porteur.

---

**Écartés, et pourquoi**
- L'annonce d'arrivée au-delà de 7 jours (D-118 point 3, en attente du porteur) : elle ne pèse que si le créateur n'ouvre pas le jeu pendant une semaine, et le porteur joue chaque jour.
- La raison écrite et la connexion par e-mail (D-142, D-147) : déjà prévues pour fin janvier, donc pas dans cette liste.
- Le moment où l'on demande l'accord pour le message de 18h (D-005, D-043 point 1) : il faut d'abord mesurer la part des joueurs qui l'acceptent.

**2. Décisions antérieures touchées**
- **Améliorations 1 b, 2, 3 a et 4 :** aucune n'est modifiée.
  - Elles appliquent D-098, D-188 point 8 et D-193 point 4, et tiennent la règle 5, D-010 point 3 et D-011.
  - Les mesures de hauteur sont dues (D-112).
- **Amélioration 1 c :** elle touche les mots de l'accueil validés par le porteur (D-180 point 2, D-183). La promesse et la phrase de l'accueil ne changent pas. La variante de la garde modifierait le parcours du créateur de `docs/onboarding.md` (D-006, D-077 point 1).
- **Amélioration 3, variante du bouton :** elle touche D-114.
- **Amélioration 5 :** D-174, règle 4, D-121, D-102 point 3 ; et la règle 2 pour l'annulation.
- **Calendrier :**
  - 1 c, 3 a et 4 demandent une nouvelle version de l'application, donc un envoi à Apple, qui est le geste du porteur (D-102 point 3).
  - 1 b et 3 b ne demandent qu'une mise à jour du serveur. Elle part après la réponse d'Apple (D-163), avec l'« allez-y » écrit du porteur. Après la sortie, les règles d'heures et le feu vert de la veille reviennent (D-054, D-043, fin de la suspension de D-075).

**3. Limites et doutes**
- **Sources lues en partie.** D-110 à D-194 par recherche ; D-187 à D-194, D-118 point 3, D-174, D-175 et D-098 en entier ; `produit.md` §1 à §5 ; les rapports cités. Je n'ai lu en entier ni `projet.md`, ni `vision.md`, ni `onboarding.md`. Une décision non lue pourrait toucher ces points.
- **Comportements déduits, pas vus.** Ce que voit un invité à deux, l'onglet à la première installation, l'accueil après « Ouvrir » dans l'App Store : je les ai déduits des documents, sans regarder l'écran. Front-end doit confirmer.
- **Comportements d'iOS cités de mémoire.** Le lien qui ouvre l'application après l'installation, le menu de l'appui long, les messageries qui réécrivent les liens : à vérifier sur un vrai iPhone.
- **Une limite franche.** Sans service tiers, l'aller-retour après l'installation ne disparaît pas : on peut seulement le rendre clair. Seule la variante du presse-papiers le supprime, et elle coûte cher.
- **À tester avec de vraies personnes : les premiers proches sont le test.**
  - Donner la page d'invitation à un proche qui n'a pas l'application. Demander : « Que fais-tu maintenant ? Et une fois installé ? ». Regarder s'il touche « Ouvrir ».
  - À deux, demander : « Que faut-il pour deviner demain ? ».
- Aucun fichier écrit. Rien n'a été ouvert sous `jeu/textes/` ni sous `docs/essai/`, ni aucun fichier `tension-t-*` ou `a-ne-pas-ouvrir`.

**Fichiers utiles :**
- docs/decisions.md
- docs/produit.md
- docs/etape-6/rapports/invitation-avant-sortie-ux.md
- docs/etape-6/rapports/ecran-apres-connexion-frontend.md
- docs/etape-6/rapports/retirer-et-contribution-ux.md
- docs/etape-6/rapports/si-le-lien-ouvre-safari-backend.md
- docs/etape-6/prochaines-etapes-famille-2.md
- jeu/public/textes/pages.js
- jeu/public/textes/accueil.js
- jeu/public/textes/cercles.js
