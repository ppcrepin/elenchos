<!-- UX, 1er janvier 2027 : la phrase du refus du message un soir sans texte, recopié mot pour mot par l'orchestrateur (1er janvier 2027). -->

Il n'y a donc qu'un cas à écrire : le second.

## 2. Les mots quand rien n'attend

Je coupe la phrase fausse et je n'ajoute rien. C'est le même geste que « C'est fait. » sans « À 18h. » (`abonneSansRendezVous`).

**`jeu/public/textes/repondre.js`**
- `REPONDRE.message.refuseSansRendezVous: 'Pas de message, c’est noté. Pour changer d’avis : Réglages de l’iPhone › Notifications › Elenchos.'`

**`jeu/web/textes-web.js`**
- `WEB.message.refuseSansRendezVous: 'Pas de message, c’est noté. Pour changer d’avis : dans Chrome, touche l’icône à gauche de l’adresse, puis Notifications.'`
- `WEB.message.refuseIconeSansRendezVous: 'Pas de message, c’est noté. Pour changer d’avis : garde le doigt sur l’icône Elenchos, touche ⓘ, puis Notifications.'`
- `WEB.message.impossibleSansRendezVous: 'Ici, le message de 18h ne peut pas arriver : il ne marche que dans Chrome. Tu peux jouer quand même.'`

Les noms de clés sont une proposition, calquée sur `abonneSansRendezVous` ; Front-end choisit.

**Condition.** Exactement celle de `abonneSansRendezVous` : la carte montre « Pas de nouveau texte à 18h. » seule. Une seule condition pour les quatre lignes possibles après le toucher.

**Pourquoi couper plutôt que réécrire.**
- Aucune phrase de remplacement n'est vraie partout. « Ouvre Elenchos demain après 18h » est fausse dans une série de soirs vides. « Les soirs de révélation » demande une définition.
- Le joueur ne perd rien. Dès le lendemain, la carte redit le rendez-vous avec son compte à rebours.
- Chaque chaîne raccourcit d'environ 45 signes, donc rien ne grandit à l'écran. À confirmer par la mesure de Front-end.

**Repli pour `impossible`.** Si « Tu peux jouer quand même. » gêne sous « Rien à répondre pour l'instant. », prendre la forme courte des Réglages, qui existe déjà : « Ici, le message de 18h ne peut pas arriver : il ne marche que dans Chrome. » (`WEB.reglages.messageImpossible`). Je recommande de garder « Tu peux jouer quand même. » : c'est la phrase qui rassure, et elle dit ce que le joueur peut faire, pas ce qui l'attend ce soir.

**Rien d'autre à toucher.**
- Les Réglages ont déjà leurs formes courtes sans cette phrase (`REGLAGES.messageRefuse`, `WEB.reglages.*`).
- La ligne « Rien ne s'est affiché ? » ne la porte pas.

**Ce que le serveur apporte.** Les trois chaînes de `textes-web.js` arrivent dans Chrome par le serveur. Celle de `repondre.js` attend une nouvelle version de l'application iPhone (D-198 point 6).

## 3. Le point 4 du rapport (la fin quand le serveur répond « rien à révéler »)

Back-end doit ajouter le champ. L'écran ne peut pas reprendre « Pas de nouveau texte après cette révélation. », car aucune révélation n'a été montrée (`memoire.etat = 'rien'` affiche la fin seule). Je propose « Pas de nouveau texte pour l'instant. » avec « Continuer ». Ce sont des mots nouveaux, à passer par le circuit.

## 4. Décisions antérieures touchées

- **D-198 point 5** : trois à quatre phrases s'ajoutent à la liste des phrases corrigées un soir sans texte. Même statut : par délégation, à inscrire au journal.
- **D-198 point 6** : la chaîne iPhone attend une version relue par Apple.
- **D-117 point 2 a** : tenue. Les Réglages ne changent pas.
- **D-094 point 2** : tenue. La phrase iPhone ne nomme ni Chrome ni Android.
- **D-014 (maquette 2.7f)** : touchée seulement si la proposition du point 3 est retenue.
- **À aligner** : `docs/etape-6/contenu-test.md` l. 258 cite la phrase du refus. Les tests navigateur qui vérifient ces chaînes sont à compléter.

## 5. Limites et doutes

- **Je n'ai pas relu en entier `docs/decisions.md`, `docs/projet.md` ni `docs/vision.md`**, à cause du délai de 8 minutes. J'ai lu D-197 à D-203, les deux rapports, les deux fichiers de chaînes et `blocMessage`. Cohérence doit relire contre le journal entier.
- **Le dimanche avec des titres seuls** (texte 5 du message). Je ne sais pas ce que la carte affiche ce soir-là. Si c'est « Pas de nouveau texte à 18h. » seule, mes quatre phrases restent vraies, puisqu'elles ne promettent rien. Mais « C'est fait. » sans « À 18h. » sous-promet alors qu'un message part. À vérifier par Front-end ; cela concerne `abonneSansRendezVous`, pas ces chaînes.
- **Le vote sans cartes.** Je suppose que la carte dit alors « Révélation à 18h, dans … », comme un soir ordinaire. La phrase actuelle y reste donc aussi juste qu'aujourd'hui. Non vérifié dans le code de la carte.
- **Le code lu est celui de la branche principale**, pas de l'arbre `wt-soir-ecrans`, que je n'ai pas trouvé sur le disque. La condition exacte de `abonneSansRendezVous` dans le code construit est à confirmer par Front-end.
- **À tester avec de vraies personnes** : après un refus un soir vide, le joueur sait-il qu'il devra ouvrir le jeu de lui-même les soirs suivants ? La phrase coupée ne le dit plus ce soir-là. Le cas est rare (un refus donné précisément un soir où rien ne l'attend), et je l'accepte.
- « Tu peux jouer quand même. » le samedi d'une série vide, sous « Rien à répondre pour l'instant. » : vrai, mais à relire par le Vérificateur ; le repli est donné.
