# Deux messages au porteur, soir du 23 décembre (version D-102), et deux entrées proposées

*Brouillon de l'orchestrateur, à relire par Cohérence puis par le Vérificateur. Sources : `rapports/premier-jour-message-ux-2.md` (UX), `rapports/porte-web-message-allumage-ux-2.md` (UX, après D-102), `rapports/premier-jour-revue-3.md` (revue de code : OK).*

## Message A : vos remarques sur la première partie (information, sans question)

Changements de l'orchestrateur par rapport à la version d'UX : la question des curseurs devient une décision par délégation (D-102 point 1), la position d'UX est retenue, le désaccord est nommé et attribué ; corrections 5 et 6 de Cohérence (`rapports/messages-23-soir-coherence.md`) appliquées. **Condition d'envoi (correction 3)** : le commit qui passe `VARIANTE_DE_MOI` à `'touches'` est relu avant l'envoi, et son numéro inscrit dans D-104.

**Vos remarques sur votre première partie : ce qui change avec la mise à jour prévue jeudi**

Après votre première partie, vous avez relevé plusieurs gênes. Voici ce qui est construit pour chacune. Vous le verrez sur votre iPhone avec la mise à jour prévue jeudi.

**« Aujourd'hui, Le Cercle et Moi, c'est très bas »**
- La barre des onglets n'était à la bonne hauteur que sur certains écrans, comme Moi.
- Elle est maintenant à cette hauteur partout.

**« Petit 1 deviner, petit 2 répondre… ça fait du texte »**
- Les deux lignes écrites, que vous aviez choisies en octobre, disparaissent.
- À leur place, il y a un chemin de trois ronds, avec un seul mot sous chacun : Deviner, Répondre, 18h.
- L'étape à faire est entourée de doré, et son mot est en gras.
- Une étape faite prend une coche à la place de son chiffre.
- Quand il n'y a rien à deviner, le premier rond est en pointillé.

**« Inciter visuellement à répondre si ce n'est pas fait »**
- Depuis Le Cercle ou Moi, un petit point sur l'onglet Aujourd'hui signale qu'une étape attend.
- Il disparaît dès que c'est fait. Il ne porte aucun chiffre, et rien ne s'affiche sur l'icône d'Elenchos.

**« Quand je clique sur Moi, je pensais avoir mes propres tensions »**
- Moi montre maintenant votre portrait, et plus seulement les réglages.
- En haut, la barre « Ton portrait se dessine » avance d'un cran à chaque réponse.
- Elle n'a aucun chiffre. Vous êtes le seul à la voir.
- Dessous viennent vos curseurs, dessinés comme à la fin de l'entrée. Je devais vous proposer leur dessin avec cet écran : ce sera juste après, à part.
- Les réglages passent en haut à droite, avec le mot « Réglages » écrit en clair.
- Après votre réponse du jour, « Voir mon portrait › » mène à Moi.
- À la fin de l'entrée, « Tu verras ton portrait en entier avec une mise à jour. » devient « Tu les retrouves dans Moi. »

**« Après les trois questions, on ne sait pas trop quoi faire »**
- Sur l'écran qui propose d'inviter un proche, « Plus tard » et « Retour » mènent maintenant au texte du jour, et non plus au Cercle.
- Une seule fois, une ligne y dit « Ton cercle Famille est créé. », avec le nom de votre cercle.
- Une fois la réponse donnée, l'écran dit « C'est fait pour aujourd'hui. », puis le temps qui reste avant 18h.
- Tant que le cercle a moins de trois joueurs, une ligne dit pourquoi inviter : « Invite un proche : il essaiera de deviner tes 3 premières réponses. »

**Aussi dans cette mise à jour**
- La version pour Chrome de votre père part avec elle, encore éteinte : le message suivant en parle.
- Un proche qui ouvre votre invitation sans avoir l'application n'est plus envoyé chercher Elenchos dans l'App Store.
- La page lui dit qu'Elenchos y arrive bientôt. Elle rappelle que le lien vaut 7 jours.
- Les relectures ont aussi trouvé un défaut ancien, maintenant corrigé. Sur un iPhone partagé, après une déconnexion, la personne suivante pouvait voir l'avis pas encore validé ou la révélation ouverte de la précédente.

**Les curseurs de Moi : choisi selon votre accord**
- Moi montre seulement les curseurs de vos réponses : les trois de votre entrée, puis un de plus chaque fois qu'un texte touche une nouvelle tension.
- Sous la liste, une ligne dit : « Les prochains textes en ajouteront d'autres. »
- L'autre version montrait les huit dès le premier jour, presque tous pareils.
- L'équipe était partagée. Les spécialistes des règles du jeu et du visuel préféraient les huit, comme sur l'écran que vous aviez validé. Le spécialiste des écrans préférait les vôtres seulement. Il juge ce choix plus proche de ce que vous cherchiez en ouvrant Moi. Je l'ai suivi : ce choix s'écarte donc de l'écran validé.
- Vous pouvez revenir aux huit : il suffit de me le dire. Il faudra alors une nouvelle version sur votre iPhone.

Vous n'avez rien à décider pour cette mise à jour. Les captures sont faites sur ordinateur, avec des noms et des textes inventés.

*Renvois : chemin du jour, D-038 (remplacé), D-014 (écrans 1.7, 1.12, 1.13, 2.1, 2.3, 2.4, 2.5, 5.8, 5.12) et D-022 ; point sur l'onglet, D-010 point 3 et D-029 (respectés) ; barre, D-026 ; phrase de fin d'entrée, D-077 point 9 ; dessin des curseurs, D-085 point 2 ; retour vers le texte du jour, `docs/onboarding.md`, étape 6 ; page d'invitation, D-098 ; mise à jour de jeudi, D-100 ; défaut corrigé, `docs/etape-6/rapports/premier-jour-revue-fusion.md`, constat 1 ; accord par défaut, D-102 point 1 ; curseurs de Moi, D-104.*

Captures à joindre (worktree `agent-adefecc82404ae7d7`, `docs/etape-6/captures/premier-jour/`) : `repondre-rien-a-deviner-avant.png`, `repondre-rien-a-deviner-apres.png`, `cercle-point-onglet-apres.png`, `moi-avant.png`, `moi-touches.png`, `creation-plus-tard-apres.png`, `attente-cercle-incomplet-apres.png`, `invitation-apres.png`.

## Message B : votre père dans Chrome (une question après « j'ai lu »)

Version d'UX après D-102 (`rapports/porte-web-message-allumage-ux-2.md`), retouchée par l'orchestrateur : corrections 1, 2 et 7 de Cohérence, puis 1 à 4 du Vérificateur (`rapports/messages-23-soir-verificateur.md`) ; le moment d'allumer sort de la liste « décidé » et devient la question (D-102 point 3) ; la date au plus tôt du père vient de `rapports/pere-plus-tot-video-sans-effacer.md` (gestes en relecture).

> **Votre père dans Chrome : ce qui est décidé, et votre geste**
>
> Vous m'avez donné votre accord par défaut. J'ai donc tranché ce qui suit, comme je le recommandais. Vous pouvez revenir sur chaque point : il suffit de me le dire.
>
> **Ce qui est décidé**
> - Dans Chrome, on entre par une invitation. Le jeu n'y propose pas de créer un cercle.
> - Sur son téléphone, le message de 18h n'arrive que dans Chrome. Si le lien s'ouvre ailleurs, le jeu lui dit comment y passer.
> - Si le message ne peut pas lui arriver, le jeu le lui dit et le laisse jouer.
> - Dans le cercle, rien ne montre qu'il joue dans Chrome.
> - Quand le jeu aura sa propre adresse internet, il refera trois gestes : se reconnecter, redire oui au message, remettre l'icône.
> - Une fois la version allumée, le petit texte sous le lien d'invitation perd « sur iPhone », pour tout le monde. Sinon, votre père le lirait avant même d'ouvrir le lien.
> - Une fois allumée aussi, la page de l'invitation ouverte sur un ordinateur dit « Elenchos se joue sur un téléphone. »
> - Rien d'autre ne change pour vos proches sur iPhone : ni l'application, ni la page d'accueil du site, ni la page sur la vie privée. Votre père, lui, lit deux lignes de plus sur ses données, propres à Chrome.
>
> **Ce que je fais.** Jeudi, je mets en ligne la version pour Chrome, encore éteinte, avec la mise à jour du jour. Rien ne change tant qu'elle n'est pas allumée.
>
> **Ce qui reste à vous : allumer.** C'est votre geste, chez Scalingo, avec vos clés. Comptez environ 30 minutes sur votre PC, guidé, jamais entre 17h30 et 18h30. C'est plus que la dizaine de minutes annoncée : une copie de secours et des vérifications s'y ajoutent.
>
> **Quand.** Je recommande d'allumer avant l'envoi à Apple : jeudi soir après 18h30, ou vendredi. Votre père n'attend donc pas la réponse d'Apple. Ce moment a un risque : si quelque chose cloche pour lui pendant la relecture d'Apple, on ne pourra le réparer qu'après. L'application que relit Apple, elle, ne change pas. Si ce n'est pas fait vendredi soir, on attend la réponse d'Apple.
>
> **Votre père.** Si vous allumez jeudi à 18h30, il pourra entrer le soir même, vers 19h30 au plus tôt. Si vous allumez vendredi avant 16h45, il entre vendredi en fin d'après-midi. Dans les deux cas, son premier message de 18h arrive vendredi, s'il est entré avant 18h. Jeudi est le soir du réveillon : vendredi convient aussi bien. Pour la vidéo destinée à Apple, vous n'aurez plus à effacer votre compte : votre père n'a donc pas à attendre samedi.
>
> Attendez mon message « Vous pouvez inviter votre père » avant de lui envoyer son lien. Avant l'allumage, son téléphone afficherait que le jeu ne marche que sur iPhone.
>
> Quand vous l'aurez lu, je vous poserai une seule question : quand allumer. Votre « allez-y » sera dans la réponse.
>
> *Renvois : accord par défaut, D-102 (points 1 et 3) ; D-105 ; D-094 (points 2 et 3), D-099 ; le guide `docs/etape-6/sortie/porte-web-allumer.md` ; `docs/etape-6/rapports/porte-web-integration.md` ; `docs/etape-6/rapports/pere-plus-tot-video-sans-effacer.md`.*

### La question, après « j'ai lu »

- En-tête : `Allumer`
- Question : « Quand allumez-vous la version Chrome de votre père ? Répondre « Allez-y » vaut accord écrit. »
- Options :
  1. **Avant Apple : allez-y (Recommandé)** : « Jeudi après 18h30, ou vendredi. Je vous envoie le guide dès que la version est en ligne ; votre père n'attend pas Apple. »
  2. **Après la réponse d'Apple** : « Rien ne bouge pendant la relecture ; votre père attend plus longtemps, et je vous redemande à ce moment-là. »

## Entrée proposée D-104 — Écrans de la mise à jour du 24 : quatre choix par délégation · Décidé par délégation (D-102), 23 décembre 2026, renversable

1. **Moi montre le portrait dès cette version** (la barre, puis les curseurs ; les Réglages en haut à droite). **Modifie D-075 point 1** (le portrait devait venir par une mise à jour après la sortie) et **D-077 point 9** : la phrase « Tu verras ton portrait en entier avec une mise à jour. » part, remplacée par « Tu les retrouves dans Moi. » ; la phrase de « Qui, durée, droits » suit (texte de Juridique). D-014 : maquettes 1.7 et 2.5 (« Voir mon portrait › » revient). `docs/onboarding.md`, étape 6, appliquée : « Plus tard » et « Retour » mènent au texte du jour.
2. **Le chemin du jour en trois ronds (Deviner, Répondre, 18h) remplace les deux lignes de D-038**, à la demande du porteur (« plus visuelle », « ça fait du texte »). Modifie D-038 et élargit l'exception de D-022 ; écrans de D-014 touchés : 1.12, 1.13, 2.1, 2.3, 2.4, 2.5, 5.8, 5.12. Désaccords nommés : Game design préférait cacher le repère quand il n'y a rien à deviner ; UX et la Direction artistique, les trois ronds ; l'orchestrateur suit ces deux derniers. Chiffres dans les ronds : la Direction artistique pour, UX contre ; gardés.
3. **Un point sans chiffre sur l'onglet Aujourd'hui** quand une étape attend ; rien sur l'icône. D-010 point 3 et D-029 respectés. Proposé par UX et la Direction artistique ; Game design ne se prononce pas sur le point et écarte toute pastille sur l'icône.
4. **Moi montre seulement les curseurs touchés** (variante `touches`, commit [à inscrire après sa relecture]) : les trois de l'entrée, puis un de plus à chaque nouvelle tension. Désaccord nommé : Game design et la Direction artistique préféraient les huit (l'écran validé) ; UX, les seuls touchés ; l'orchestrateur suit UX, qui juge ce choix plus proche de ce que le porteur cherchait en ouvrant Moi. **Modifie D-014 (5.11), `docs/produit.md` §5 (« huit curseurs larges et flous » pour le portrait pas encore formé) et le contrat 2.11.** Le portrait reste fait de huit tensions (`projet.md` §5, règle 16) ; seul l'affichage dans Moi change, tant qu'une tension n'a reçu aucune réponse. Touche aussi `projet.md` §5 et la règle 17 (« un curseur par tension »), et la règle 18 (« Moi montre alors les curseurs tels qu'ils sont »). Une ligne neuve s'ajoute sous la liste, hors maquette : « Les prochains textes en ajouteront d'autres. » (mot d'UX). La règle 19 tient : rien ne change pour ce que voit le cercle. **Modifie D-085 point 2 pour le moment** : la question du dessin des curseurs vient après cette mise à jour, et non avec elle. **D-081 point 5 et D-097 point 5** étaient dus « avant la mise à jour qui apporte le portrait » : la question des sept ou huit tensions reste au porteur (elle touche `projet.md` §5, D-102 point 3) et n'est pas tranchée ici ; d'après UX, la tension sans texte n'apparaît pas dans Moi avec cette variante. La resimulation du portrait (D-097 point 5) reste due ; Contenu la fait avant la fabrication du 24.

## Entrée proposée D-105 — Version Chrome : arbitrages ratifiés par délégation ; le moment d'allumer reste posé au porteur · Décidé par délégation (D-102), 23 décembre 2026, renversable

1. **D-094 point 3 et D-099 (point 2 modifié compris) ratifiés.**
2. **L'aperçu du lien d'invitation perd « sur iPhone », pour tous** (« Un jeu entre proches : chaque jour… »). **Modifie D-094 point 2** (« les mots de l'iPhone ne changent pas ») pour ce texte et pour la page d'invitation ouverte sur un ordinateur (« Elenchos se joue sur un téléphone. » ; touche `produit.md` §5 et D-054).
3. **Les deux lignes de confidentialité propres à Chrome restent dans la version navigateur seule** ; la page publique garde « sur iPhone ». Juridique (`rapports/porte-web-juridique-pere.md`) : non bloquant pour le père, à corriger hors de la relecture d'Apple, avant un deuxième proche dans le navigateur.
4. **Le moment d'allumer reste au porteur** (D-102 point 3 : geste sur son compte Scalingo ; D-100 point 2). L'équipe recommande avant l'envoi à Apple, jeudi 24 après 18h30 ou vendredi 25 ; au-delà de vendredi soir, on attend la réponse d'Apple. La réponse au QCM vaut « allez-y » ou report. La mise en ligne du code, éteint, est couverte par D-102 point 2.
5. **La vidéo pour le relecteur n'est plus due avant la première invitation du père** ; elle reste due avant l'envoi à Apple. Le porteur se déconnecte et filme avec un compte de passage, sans effacer son compte (`rapports/pere-plus-tot-video-sans-effacer.md`). **Modifie D-098 point 1** pour la vidéo. Tombe aussi une précaution de l'équipe : l'essai de « Tout effacer » face au vrai service d'Apple avant l'envoi. Condition : les gestes réécrits de la partie 3 du pas-à-pas App Store passent Cohérence et le Vérificateur avant l'envoi du message B.
