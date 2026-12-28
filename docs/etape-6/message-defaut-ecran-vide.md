# Message au porteur : un défaut du jeu, l'écran vide après 18h

*Deux versions. Une seule part : la version A au réveil si les six conditions de D-188 (point 3) sont vertes à 7h00 ; sinon la version B, en fin de matinée, après la version 26 et avant 17h30. Le message part seul ; la question suit son « J'ai lu » (D-082). Après sa réponse, quelle qu'elle soit, il reçoit « Pour vos proches » (en bas). Version B : « ce soir » suppose qu'il a joué dimanche soir avec la version 25 et que la version 26 est sur son iPhone avant midi ; sinon, « ce soir » devient « mardi 29 » dans le message et dans la question, et l'option 2 se récrit. Ce qui est en italique, et les crochets, ne part pas.*

---

## Version A, au réveil

**Avant « Je suis prêt. » : un défaut du jeu, et sa correction**

Nous avons trouvé un défaut dans le jeu. Il est déjà dans Chrome et dans la version 25.

Après 18h, l'écran Aujourd'hui peut rester vide : en haut, le titre et le nom du cercle ; au milieu, ni carte, ni bouton, ni message. Le joueur ne peut alors ni deviner, ni répondre au texte du jour. Aller sur Le Cercle puis revenir, ou sortir du jeu un instant, n'y change rien. Il faut quitter le jeu pour de bon, ou recharger la page dans Chrome. Sans ce geste, il peut perdre sa réponse du jour.

Nous avons essayé de recharger la page, sur un ordinateur. Quitter le jeu pour de bon, nous l'avons seulement imité sur un ordinateur : nous ne l'avons pas fait sur un vrai iPhone.

Nous avons reproduit le défaut dans un essai, avec un joueur inventé : trois cercles qui ont des proches en commun, le jeu ouvert à 18h, et des proches qui répondent juste avant 18h. Nous ne savons pas à quelle fréquence cela arrive à de vrais joueurs.

La correction est écrite et testée sur ordinateur. Nous l'avons relue trois fois cette nuit : les deux premières relectures ont chacune trouvé un défaut, corrigé depuis ; la troisième n'a rien trouvé. Avec la correction, aller sur Le Cercle puis revenir a débloqué le joueur dans notre essai. L'écran, lui, ne dit toujours rien. Elle ne couvre pas un cas voisin : d'après les règles du jeu, il ne peut pas arriver avant février, et nous le corrigerons avant. D'après nos relectures, le jeu ne change pas tant qu'il marche normalement. La correction ne change ni les mots à l'écran, ni la base, ni vos gestes de ce matin, ni la date de l'envoi.

Une limite : personne ne l'aura vue sur un iPhone, car nous ne savons pas y provoquer cette panne. Sur le vôtre, vous ne verrez que le jeu habituel.

Nous recommandons de l'ajouter à la version de ce matin. Elle partirait avec la mise en ligne et la nouvelle application, donc chez Apple. Sinon, elle attendrait la première mise à jour après la relecture d'Apple. D'ici là, l'application et Chrome garderaient ce défaut.

Quand vous aurez lu, une question suivra. C'est votre réponse qui décide de l'ajout. « Je suis prêt. » vient après, comme prévu.

### Le complément (avant la question ; parti seul vers 7h47, le porteur n'ayant pas encore dit « J'ai lu »)

*Ajouté le 28 décembre vers 7h45 (UX, `rapports/defaut-ecran-vide-complement-ux.md`, d'après Front-end, `rapports/defaut-ecran-vide-h7-front-end.md`, et le Vérificateur, `rapports/defaut-ecran-vide-h7-verificateur.md`). Part seul ; la question suit son second « J'ai lu ». Les deux autres causes que Front-end cite (le passage de 18h00:21, une lecture qui écrit les places) n'existent que dans la règle prévue après Apple, absente de la version qui part : constaté par l'orchestrateur (aucune table des places ni délai sur la branche principale, migrations jusqu'à 0022). Si le cas est reproduit avant l'envoi : « devrait le débloquer » devient « l'a débloqué dans notre essai », « Nous l'avons seulement lu dans le code, sans l'essayer » devient « Nous l'avons reproduit dans un essai, sur ordinateur », et « devrait débloquer » devient « a débloqué » dans l'option 1. Relu par Cohérence (`rapports/defaut-ecran-vide-complement-coherence.md`, compatible avec réserves) et le Vérificateur (`rapports/defaut-ecran-vide-complement-verificateur.md`, OK avec corrections mineures), corrections appliquées. Vérifié aussi par le Vérificateur : migrations jusqu'à 0022 ; le réveil d'un cercle ne distingue pas la lecture de l'ouverture avant 18h11 (lecture partielle de `routes/deviner.ts`). Le compte de Back-end tourne en parallèle ; s'il n'est pas à zéro sans réponse tardive, une ligne part au porteur avant « Je suis prêt. »*

Un complément, avant la question.

En vérifiant encore la correction ce matin, nous avons trouvé un cas où elle fait elle-même apparaître l'écran vide.

Ce cas commence de deux façons. Soit un joueur devine encore quand 18h passe : le jeu ferme la manche en cours, et il touche « Continuer ». Soit il est allé sur Le Cercle ou sur Moi avant 18h, et il revient sur Aujourd'hui après 18h.

Dans les deux cas, d'après notre lecture, il faut aussi que la réponse d'un proche, envoyée juste avant 18h, arrive à ce même instant, à une fraction de seconde près.

Sans la correction, le jeu continue normalement. Avec elle, l'écran Aujourd'hui peut rester vide. Aller sur Le Cercle puis revenir devrait le débloquer.

Nous l'avons seulement lu dans le code, sans l'essayer. Nous ne savons pas à quelle fréquence cela arrive. Nous ne savons pas non plus lequel arrive le plus souvent : ce cas, ou le défaut que la correction répare.

Nous avions écrit que le jeu ne change pas tant qu'il marche normalement. C'était trop large : ce cas fait exception.

Notre recommandation ne change pas. Ce cas devrait se débloquer en allant sur Le Cercle puis en revenant. Le défaut corrigé, lui, oblige à quitter le jeu pour de bon.

Quand vous aurez lu, la question suivra.

### La question (après son « J'ai lu »)

- **En-tête** : Correction
- **Question** : Ajoutons-nous ce matin, à la version qui part chez Apple, la correction de l'écran vide après 18h ?
  1. **L'ajouter ce matin (Recommandé)** : l'application part corrigée, à la même date ; dans le cas du complément, aller sur Le Cercle puis revenir devrait débloquer le joueur.
  2. **Garder la version annoncée** : rien de neuf ce matin ; l'application et Chrome gardent le défaut jusqu'à une mise à jour après Apple.

*Après sa réponse, quelle qu'elle soit : « Pour vos proches » (en bas). Même corrigée, une page Chrome déjà ouverte garde l'ancien code jusqu'à son rechargement, et son iPhone la version 25 jusqu'à la 26.*

---

## Version B, en fin de matinée

**Avant l'envoi à Apple : un défaut connu**

Nous avons trouvé un défaut dans le jeu. Il était déjà dans Chrome et dans la version 25. La version 26 ne le corrige pas.

Après 18h, l'écran Aujourd'hui peut rester vide : en haut, le titre et le nom du cercle ; au milieu, ni carte, ni bouton, ni message. Le joueur ne peut alors ni deviner, ni répondre au texte du jour. Aller sur Le Cercle puis revenir, ou sortir du jeu un instant, n'y change rien.

Ce qui débloque : sur iPhone, quitter le jeu pour de bon (le balayer vers le haut dans la liste des applications ouvertes), puis le rouvrir. Dans Chrome, recharger la page. Sans ce geste, le joueur peut rester bloqué jusqu'au lendemain à 18h, et perdre sa réponse du jour.

Nous avons essayé de recharger la page, sur un ordinateur. Quitter le jeu pour de bon, nous l'avons seulement imité sur un ordinateur : nous ne l'avons pas fait sur un vrai iPhone.

Nous avons reproduit le défaut dans un essai, avec un joueur inventé : trois cercles qui ont des proches en commun, le jeu ouvert à 18h, et des proches qui répondent juste avant 18h. Nous ne savons pas à quelle fréquence cela arrive à de vrais joueurs.

La correction est écrite, mais elle n'a pas passé toutes ses vérifications à temps. Nous ne l'avons donc pas mise dans la version 26.

Nous recommandons d'envoyer ce soir, comme prévu. Sur l'App Store, l'application sortirait alors avec ce défaut. La correction suivrait dans la première mise à jour, qui repasse par Apple. D'ici là, le défaut reste aussi dans Chrome : nous ne mettons rien en ligne pendant la relecture d'Apple.

Vous pouvez aussi attendre la correction. L'envoi passerait au mardi 29 au plus tôt, après une nouvelle annonce et votre accord. Le mercredi 30 reste la dernière date prudente.

Quand vous aurez lu, une question suivra : envoyer ce soir, ou attendre la correction.

### La question (après son « J'ai lu »)

- **En-tête** : Envoi Apple
- **Question** : Ce soir, envoyez-vous l'application à Apple avec le défaut de l'écran vide après 18h ?
  1. **Envoyer ce soir (Recommandé)** : un geste devrait débloquer le joueur ; la correction suit dans la première mise à jour, une fois vérifiée.
  2. **Attendre la correction** : l'application part corrigée, mardi 29 au plus tôt, après une nouvelle annonce ; le mercredi 30 reste la dernière date prudente.

---

## Pour vos proches (après sa réponse, dans les deux versions)

Vos proches : nous vous conseillons de ne pas les prévenir d'avance, pour ne pas inquiéter tout le monde. Le revers : un proche bloqué qui ne vous dit rien peut perdre sa réponse du jour. [Après « L'ajouter ce matin » seulement :] Même avec la correction, une page du jeu déjà ouverte dans Chrome garde l'ancienne version jusqu'à ce qu'on la recharge. Si l'un d'eux vous parle d'un écran vide, voici une phrase prête :

> Si, après 18h, l'écran Aujourd'hui reste vide : ferme complètement le jeu, puis rouvre-le. Dans Chrome, recharge la page du jeu. Tu devrais pouvoir de nouveau deviner et répondre.

---

## La puce pour l'annonce du lundi (version A seulement)

*À placer dans « Ce qui change sans se voir » de `sortie/annonce-lundi-28.md`, avant la dernière puce (« La base ne reçoit aucun changement… »), seulement si le porteur choisit « L'ajouter ce matin ». Elle met le fichier à jour pour la trace, sans nouvel envoi : le message de ce matin est l'annonce de ce contenu (D-102 point 2). Un renvoi s'ajoute en bas de l'annonce.*

- Une correction, ajoutée sur votre réponse de ce matin. Après 18h, l'écran Aujourd'hui pouvait rester vide : le joueur ne pouvait plus ni deviner, ni répondre, tant qu'il ne quittait pas le jeu pour de bon ou ne rechargeait pas la page. Avec elle, aller sur Le Cercle puis revenir a débloqué le joueur dans notre essai. L'écran ne dit toujours rien. Juste après 18h, un cas étroit peut faire apparaître l'écran vide là où l'ancienne version n'en montrait pas ; le même geste devrait le lever. Un cas voisin reste à corriger, avant février. Elle ne change ni les mots, ni la base, ni votre contrôle. Chrome la reçoit quand on recharge la page ; l'iPhone, avec la nouvelle application, celle qui part chez Apple.

---

*Renvois. D-188 ; D-082, D-102 points 2 et 3, D-110 point 3, D-182 point 1, D-183 point 2. Rapports : `rapports/ouverture-refusee-defaut-et-correction.md`, `-repondre-accessible.md`, `-geste-et-seconde-correction.md`, `-revue-de-code.md`, `-revue-de-code-2.md`, `-revue-de-code-3.md`, `plan-de-lundi-defaut-repondre-verificateur.md` et `-2.md`. Mots : UX (`rapports/defaut-ecran-vide-message-ux.md`) ; relu par Cohérence (`rapports/defaut-ecran-vide-message-coherence.md`). La version A applique D-188 point 3 ; la version B, son point 4 ; « Pour vos proches » suit sa réponse dans les deux versions (D-188 point 5). « Trois fois » : les trois revues de code, sur trois états successifs ; la troisième, sur l'état final, ne laisse rien à corriger et confirme que le parcours sans refus est celui de `main` à l'identique ; c'est d'elle que vient « le jeu ne change pas tant qu'il marche normalement ». La phrase sur la personne d'Apple est retirée : non vérifiée (Cohérence, correction 4). Cette phrase était trop large : le complément du 28 décembre la corrige (un cas où la correction fait elle-même apparaître l'écran vide ; `rapports/defaut-ecran-vide-h7-front-end.md`).*

*Écrit le 28 décembre 2026, la nuit. Mots d'UX ; choisis et complétés par l'orchestrateur. Relu par Cohérence (compatible avec réserves ; corrections 1 à 9 appliquées) ; par le Vérificateur : OK avec corrections (`rapports/defaut-ecran-vide-message-verificateur.md`, corrections 1 à 7 appliquées).*
