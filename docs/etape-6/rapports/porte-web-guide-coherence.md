<!-- Rapport de Cohérence (le guide pour allumer la version Chrome), recopié mot pour mot par l'orchestrateur (23 décembre 2026). -->

# Cohérence : le guide pour allumer la version Chrome

*23 décembre 2026. Relu : `/home/user/elenchos/.claude/worktrees/agent-af0b18a1040e285f5/docs/etape-6/sortie/porte-web-allumer.md`. Aucun fichier modifié, rien ouvert sous `a-ne-pas-ouvrir`. Modèle : le modèle de relecture.*

## 1. Réponse au brief

**VERDICT : Compatible avec réserves.**

Aucune ligne rouge n'est franchie, aucune dépense n'est engagée, aucun secret n'est demandé au porteur. Six réserves sont à corriger avant l'envoi (corrections 1 à 6). La plus lourde : le guide ne reprend pas la règle « rien chez Scalingo pendant la relecture d'Apple », et la question de l'aperçu du lien n'est posée au porteur nulle part dans la partie qu'il lit.

### Décisions modifiées

**Non signalées par le livrable**

- **L'aperçu du lien touche D-094 point 2.** Le guide écrit « Aucune n'est modifiée ». Or D-094 point 2 dit : « Les mots de l'iPhone ne changent pas ». La revue de la fusion le dit en clair : « D-094 dit que les mots de l'iPhone ne changent pas : c'est au porteur de choisir d'allumer avant ou après la relecture d'Apple ». Le changement était annoncé dans `android-pere.md`, partie 3, mais D-094 point 3 ne le range que parmi des arbitrages « à ratifier ».
- **Les autres navigateurs d'Android sont arrêtés.** C'est un arbitrage nouveau, absent du journal. Le message lu par le porteur avant D-094 disait seulement : « avec un autre navigateur, comme celui de Samsung, le message de 18h n'est pas prévu ». Le guide le présente comme acquis (étape 7, limite 3). Il applique D-094 point 1 (« joue dans Chrome ») et l'avis de Juridique : lecture raisonnable, mais à dire au porteur et à inscrire comme arbitrage d'équipe, renversable.
- **La durée annoncée change.** Guide : « Environ 30 minutes ». Message lu par le porteur (`android-pere.md`, partie 4) : « une dizaine de minutes » ; `chemin-app-store.md` : « 10 + 15 min ». Ce n'est pas une décision, mais c'est une promesse faite. À dire en une phrase.

**Signalées par le livrable** : aucune.

### Corrections exactes, une par ligne

1. **« Avant de commencer », point 3 (l'heure).** Ajouter : « Pas non plus pendant la relecture d'Apple : entre l'envoi à Apple et sa réponse, on ne change aucun réglage et on ne redémarre pas. » Source : `pas-a-pas-app-store.md` 5.3 (« ne changez aucun réglage chez Scalingo et ne redémarrez pas le serveur ») ; `chemin-app-store.md` 4.4 (« Allumer `VOIE_WEB` ou poser les clés […] en est un. Pour le père, c'est donc avant l'envoi ou après la réponse ») ; D-078 point 1 reconnaît cette règle.
2. **Étape 7, « Votre père n'a pas besoin d'attendre la relecture d'Apple. »** Remplacer par : « Si la version navigateur a été allumée avant l'envoi à Apple, votre père peut jouer sans attendre sa réponse. Sinon, on allume après. » Même source que la correction 1.
3. **« Pour tout éteindre, à tout moment ».** Remplacer « à tout moment » par : « aux mêmes heures que pour allumer. Seule exception : une fuite de données, qui se traite à toute heure (page « Si les données fuient ») ». Contredit le point 3 de « Avant de commencer » et, après la sortie, D-043 point 2 ; l'exception à toute heure ne vaut que pour une fuite (D-078 point 1).
4. **« Avant de commencer », point 2.** « votre réponse à une question sur trois choix » est incomplet. Écrire : « vos réponses à deux séries de questions : les trois choix faits pour cette version, et trois points sur les mots, dont le moment d'allumer ». Source : `chemin-app-store.md`, ligne du 25 (« D-094, point 3, et les trois questions de l'intégration ») ; `rapports/porte-web-integration.md`, « À trancher par vous » (lignes de confidentialité dans le navigateur seul ; aperçu sans « sur iPhone » ; page publique qui garde « sur iPhone »).
5. **Limite 6, « allumer avant ou après la fin de la relecture d'Apple ».** Remplacer par : « allumer avant l'envoi à Apple, ou après sa réponse ; jamais entre les deux ». La formule actuelle laisse croire qu'on peut allumer pendant la relecture.
6. **« Décisions touchées », première ligne.** Remplacer « Aucune n'est modifiée. » par : « Une est touchée : D-094 point 2 (« les mots de l'iPhone ne changent pas »). Allumé, l'aperçu du lien d'invitation perd « sur iPhone » pour tous, iPhone compris. Prévu dans `android-pere.md`, partie 3, mais à faire trancher par le porteur. »
7. **« Décisions touchées », ligne D-083.** Remplacer « D-083, point 2 : les conditions d'avant la première invitation valent pour le père » par « D-098, point 1 (qui modifie D-083 point 2) : la page « Si les données fuient », l'essai de la coupure et la vidéo restent dus avant la première invitation du père ; D-078, encore à ratifier ».
8. **« Avant de commencer », point 2, sur l'« allez-y ».** Ajouter : « Une fois Elenchos sur l'App Store, cet accord se donne la veille. » Source : D-094 point 2 (« feu vert la veille après la sortie »), D-075 point 2.
9. **« Ce que vous allez faire », « Personne d'autre ne la voit, pas même l'équipe. »** Promesse trop large : Scalingo garde la clé. Écrire : « L'équipe ne la voit jamais. Elle n'existe que chez vous et chez Scalingo. » Source : D-048.
10. **« Ce que vous allez faire », durée.** Ajouter : « C'est plus long que la dizaine de minutes annoncée : la copie de secours et les vérifications s'y ajoutent. »
11. **Étape 5, « Sur votre iPhone. Rien n'a changé ».** Vrai pour l'application seulement. Ajouter : « Une seule chose change pour tous : l'aperçu du lien d'invitation, dans un message, ne dit plus « sur iPhone ». » Source : `jeu/web/textes-web.js`, `pages.description`.
12. **Étape 8, « Écrivez-moi ses réponses, sans son pseudo. »** « Ses réponses » peut se lire comme ses réponses dans le jeu. Écrire : « Écrivez-moi ce qu'il vous a dit sur ces cinq points, sans son pseudo. Rien de ce qu'il a répondu dans le jeu. » Source : §9 (« Rien ne sort du cercle »), D-048.
13. **Étape 7, « Choisissez un moment où vous pouvez l'aider au téléphone ».** Ajouter : « Aidez-le pour les gestes, pas pour ses réponses : il devine les vôtres. » Source : `android-pere.md`, partie 3 (« ne pas […] répondre pour lui ») ; l'accord de la carte doit être le sien (Juridique).
14. **Étape 8, question 5.** « Le jeu t'a-t-il demandé d'ouvrir Chrome ? Y es-tu arrivé seul ? » est en « tu », les quatre autres en « il ». Écrire : « Le jeu lui a-t-il demandé d'ouvrir Chrome ? Y est-il arrivé seul ? »
15. **Étape 4, « sans date ni numéro ».** Le guide demande ailleurs des nombres (« "nombre":1 », « Écrivez-moi ce nombre »). Écrire : « sans la date ni ce qui la suit en début de ligne ».
16. **Étape 7, « vous sortiriez de son cercle ».** C'est le cercle du porteur. Écrire : « votre père resterait dans un cercle que vous auriez quitté, et vos réponses y seraient effacées ». À faire confirmer par Back-end ; la source dit seulement « il faut donc la tourner avant que vos proches y entrent » (`prochaines-etapes-famille.md`, étape 4).
17. **Signe ▲.** Il n'est expliqué que dans le chapeau, hors du guide. Ajouter en tête de « Ce que vous allez faire » : « Le signe ▲ marque un mot que je n'ai pas vu sur votre écran : il peut différer un peu. » Source : D-082 (se lit sans connaître le projet).
18. **« Avant de commencer », point 1, « celle que vous faites aujourd'hui ».** Fait non établi : `proches-iphone-navigateur.md` dit qu'elle « tourne encore en rond chez le porteur (à confirmer) ». Écrire : « prévue aujourd'hui ».
19. **« Pour l'équipe ».** Ajouter une ligne qui dit l'état des trois conditions bloquantes de Juridique avant l'accord du père : les deux lignes dans « Qui, durée, droits » (présentes dans `textes-web.js`), Google au registre (encore « à faire » dans `chemin-app-store.md`, ligne 39), rien de Google chargé avant un toucher. Source : `android-juridique.md`, « Ce qui bloque » ; D-094 point 3.
20. **« Pour l'équipe » ou limite 3.** Ajouter : « Arrêter les autres navigateurs d'Android est un arbitrage d'équipe, pas encore au journal ; à inscrire et à dire au porteur. »

### Le point ouvert : l'aperçu du lien

- Il ne peut pas rester dans « Limites et doutes » : la partie « Le guide » ne le dit pas au porteur.
- Il se pose en QCM cliquable, après un message court qui part seul (D-082), et avant l'« allez-y » (D-094 point 2). Le guide lui-même n'a pas à porter la question.
- Forme proposée, à faire relire par UX :
  - **« Avant l'envoi à Apple (Recommandé) »** : votre père joue plus tôt ; l'aperçu du lien perd « sur iPhone » dès maintenant, y compris pour le relecteur d'Apple.
  - **« Après la réponse d'Apple »** : rien ne change pendant la relecture ; votre père attend quelques jours.
  - **« Garder « sur iPhone » dans l'aperçu »** : demande une retouche du code et une nouvelle relecture.
- Réserve : l'ordre recommandé est une hypothèse de ma part. `chemin-app-store.md` dit « avant l'envoi du 26, sinon après la réponse d'Apple » sans recommander. L'orchestrateur tranche l'ordre avec Front-end.
- Les deux autres questions de l'intégration (lignes de confidentialité, page publique) se posent dans le même QCM.

### Contradictions internes

- « Pour tout éteindre, à tout moment » contre « Pas entre 17h30 et 18h30 » (correction 3).
- « sans date ni numéro » contre « Écrivez-moi ce nombre » (correction 15).
- « Rien n'a changé » sur iPhone contre la limite 6 (correction 11).
- « Votre père n'a pas besoin d'attendre la relecture d'Apple » contre la limite 6, qui laisse le moment ouvert (correction 2).

### Lignes rouges (§9)

Passées une par une : aucune franchie. Une vigilance : « Rien ne sort du cercle » (corrections 12 et 13).

### Statuts inexacts

- **D-094 point 3** : fidèle. Le guide dit bien que les trois choix attendent la réponse du porteur. L'étape 5 écrit « dans Chrome, on n'entre que par une invitation » comme un fait ; acceptable, puisque le point 2 de « Avant de commencer » subordonne tout à la réponse.
- **D-078** : fidèle (« votre réponse à sa question »). L'essai de la coupure demande son propre « allez-y » (D-078 point 3) ; le guide ne le rappelle pas, l'autre guide le porte. À laisser.
- **« La version pour Chrome est déjà dans le serveur, mais éteinte »** : faux aujourd'hui, vrai au moment où le guide sert (point 2). À laisser.

### Fidèle, vérifié

- **D-063** : « Coût : 0 € » est fidèle (`android-pere.md`, tableau ; aucun compte à ouvrir). Aucun geste ne lance de dépense.
- **Secrets** : aucun n'est demandé ; la liste « jamais » l'interdit ; la clé naît chez le porteur (D-048). Les journaux sont lus par le porteur, pas par l'équipe (D-048).
- **Heures** : 17h30 à 18h30 est la prudence de l'équipe (`chemin-app-store.md` 4.4), bien présentée comme telle ; « jamais de 15h à 19h, ni le dimanche » après la sortie est fidèle (D-043 point 2, D-075 point 2).
- **D-098 point 1** : les trois préalables de l'invitation sont là, dans le bon ordre.
- **D-094 point 5** : les quatre gestes promis y sont. Point 3 : l'accord pour le message puis l'icône à la fin de la première révélation, fidèle.
- **Mots du jeu** : « Elenchos se joue sur un téléphone », « Ouvre ce lien sur le tien. », « Tu as reçu une invitation ? Touche son lien dans ton message. », « Ouvre cette page dans Chrome », « Recevoir le message de 18h », « Envoyer une invitation », « Envoyer une autre invitation », « + Inviter », « Continuer avec Google », « Créer mon compte » : conformes aux fichiers de textes du worktree.
- **Lien de 7 jours, usage unique** (D-006, D-052) ; **« J'ai 15 ans ou plus, j'accepte »** (D-061) ; **compte du travail refusé** (P-41) : fidèles.

### Vocabulaire

Rien ne glisse : *cercle*, *texte*, *révélation*, *répondre*, *deviner*, *message de 18h* sont tenus. « Version navigateur », « version pour Chrome » et « porte web » (mot des journaux) cohabitent : acceptable, le troisième n'apparaît que cité.

### D-082 (forme)

- Aucun code de décision ni numéro de règle dans le corps ; les renvois sont à la fin. Conforme.
- Aucun QCM dans le guide, aucune question ouverte. Conforme.
- Écarts : le signe ▲ non expliqué (correction 17) ; « l'étape 5.5 du premier pas-à-pas » est un renvoi dans le corps, tolérable car c'est le nom que le porteur connaît.
- Les sections « Pour l'équipe », « Limites et doutes » et « Décisions touchées » ne partent pas au porteur : elles portent des codes, à juste titre.

### Hors sources

**Hypothèses raisonnables, à laisser** : le message proposé au père (à relire par UX, limite 11) ; le presse-papiers de Windows ; la comparaison des quatre derniers signes ; l'essai sur un Android prêté, qui ne crée rien ; la cinquième question des trois soirs (UX).

**À compléter, sans obligation** : les trois observations de Juridique sur le père (lit-il la carte, sait-il que son navigateur le garde connecté, prête-t-il son téléphone) ne sont pas dans les cinq questions.

**Inventions** : aucune relevée.

## 2. Décisions antérieures touchées

- **D-094 point 2** : touché par l'aperçu du lien, non signalé (correction 6).
- **D-094 point 3**, **D-078** : encore à ratifier ; le guide le respecte.
- **D-098 point 1** : appliqué ; mal cité (correction 7).
- **D-043 point 2, D-075 point 2, D-078 point 1** : la règle des heures et celle de la relecture d'Apple (corrections 1, 3, 8).
- **D-048, D-063, D-082** : respectées, sous les corrections 9 et 17.
- **Hors journal** : l'arrêt des autres navigateurs d'Android (correction 20).

## 3. Limites et doutes

- **Je n'ai pas tout relu.** `docs/decisions.md` : lu des lignes 380 à 560 et 640 à la fin, plus D-071 ; ni le début ni D-067 à D-074. `docs/projet.md` : seul le §9. `docs/vision.md`, `docs/produit.md` : non ouverts. Une contradiction avec une décision ancienne a pu m'échapper.
- **`chemin-app-store.md` n'existe pas dans le worktree** : je l'ai lu dans l'arbre principal. La règle « rien pendant la relecture d'Apple » vient de lui et de `pas-a-pas-app-store.md` 5.3.
- **Je n'ai pas lu le code**, sauf quelques fichiers de textes par recherche. Les lignes de journal citées par le guide ne sont pas vérifiées par moi.
- **L'ordre des options du QCM** proposé plus haut n'est pas le mien à fixer.
- **À voir avec de vraies personnes** : le père lit-il la carte d'accord seul ; comprend-il « Ouvre cette page dans Chrome » ; le porteur tient-il les 30 minutes d'une traite.

Fichiers utiles :
- `/home/user/elenchos/.claude/worktrees/agent-af0b18a1040e285f5/docs/etape-6/sortie/porte-web-allumer.md`
- `/home/user/elenchos/docs/decisions.md` (D-043, D-048, D-063, D-075, D-078, D-082, D-094, D-098)
- `/home/user/elenchos/docs/etape-6/chemin-app-store.md` (4.4, ligne du 25 décembre)
- `/home/user/elenchos/docs/etape-6/pas-a-pas-app-store.md` (5.3)
- `/home/user/elenchos/docs/etape-6/rapports/porte-web-integration.md` (« À trancher par vous »)
- `/home/user/elenchos/docs/etape-6/rapports/porte-web-revue-fusion.md` (« À trancher avant l'allez-y »)
- `/home/user/elenchos/docs/etape-6/rapports/android-juridique.md` (« Ce qui bloque »)
- `/home/user/elenchos/docs/etape-6/android-pere.md` (parties 3 et 4)
