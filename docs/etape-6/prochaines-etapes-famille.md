# Les prochaines étapes avant que la famille joue

*22 décembre 2026, au soir. Réponse à la question du porteur : « peux-tu me lister en bullet points toutes les prochaines étapes avant que je puisse faire jouer ma famille en test ? ». Sources : `docs/etape-6/sortie/testflight-proches-gestes.md` (5.6), `docs/etape-6/envoi-apple-refus.md`, `docs/etape-6/android-construction.md`, `docs/etape-6/pas-a-pas-etape1.md` (5.2, 5.3, 5.5), `docs/etape-6/pas-a-pas-app-store.md` (parties 2 et 3), `docs/etape-6/plan-b-signature.md`, `docs/etape-6/sortie/si-les-donnees-fuient.md`, D-078, D-083, D-092, D-094. Relu par Cohérence (`rapports/prochaines-etapes-coherence.md`, compatible avec réserves, 7 écarts) et par le Vérificateur (`rapports/prochaines-etapes-verification.md`, OK avec corrections, 10 corrections), en parallèle pour aller plus vite ; tout est fusionné ; dernière passe du Vérificateur sur le message fusionné (`rapports/prochaines-etapes-verification-finale.md`) : OK avec corrections mineures, faites.*

*Réaligné le 23 décembre 2026 sur D-098. Ce message faisait passer trois à cinq proches sur iPhone par TestFlight, avant la sortie (D-083 point 2). Le porteur a choisi l'inverse le 23 décembre : ses proches sur iPhone installent Elenchos depuis l'App Store, à la sortie, et personne d'autre que lui n'utilise TestFlight. Changés : les étapes 3 à 7, les renvois, les limites 1, 3 et 5. Les étapes 1 et 2 sont laissées telles quelles, mais elles sont faites depuis le 23 décembre : le message ne repart pas tel quel, il sera refait (`chemin-app-store.md`, partie 5, ligne 17). Sources de l'alignement : `proches-avant-ou-a-la-sortie.md`, `chemin-app-store.md` (réaligné le même jour), `sortie/lien-relecteur-seul.md`. Réalignement relu par Cohérence et par le Vérificateur ; le message reste à refaire.*

## Le message au porteur

> **Les étapes avant que votre famille joue**
>
> Pour chaque étape, je dis qui la fait : vous, moi, ou une attente.
>
> **1. Faire arriver l'application dans TestFlight** (c'est le blocage d'aujourd'hui)
> - Attente : l'application se fabrique sur un Mac prêté par GitHub. Ce soir, aucun n'est libre. Je relance toutes les dix minutes, jusque vers 23h.
> - Attente : Apple doit accepter la signature. Elle l'a refusée deux fois. Si elle la refuse encore, je lis d'abord ce qu'Apple reproche. Il faudra sans doute le plan B.
> - Vous, seulement en cas de plan B : fabriquer vous-même la signature sur votre PC, environ 45 minutes, puis 5 minutes un autre jour, sans rien payer. Le guide est écrit, mais personne ne l'a encore essayé.
> - Si Apple refuse encore, ou si une correction est nécessaire, il me faudra un nouvel « allez-y » de votre part. Le plan B en demande deux : un pour un essai sans envoi, un pour l'envoi.
>
> **2. Le serveur, puis votre propre essai**
> - Vous, sur votre ordinateur, dès que je vous écris « Elenchos est dans TestFlight » : écrire chez Scalingo la date du premier jour, que je vous donnerai, puis y poser les trois clés du serveur. Vous vérifiez ensuite que la page « Qui, durée, droits » s'affiche. Environ 15 minutes, guidées.
> - Vous, sur votre iPhone : installer Elenchos depuis TestFlight et créer votre cercle. Environ 20 minutes.
>
> **3. Le lien pour la personne d'Apple qui relit le jeu** (l'envoi à l'App Store en a besoin)
> - Moi : vous envoyer le guide de cette étape.
> - Vous : fabriquer ce lien, par une commande chez Scalingo. Environ 15 minutes. Vous avez accepté son prix : 0 € pendant l'essai gratuit, moins d'un centime après.
>
> **4. Avant l'envoi à l'App Store, et avant d'inviter votre père**
> - Vous : tourner la vidéo pour le relecteur d'Apple, environ 1 heure en deux fois, avant 17h puis après 18h. Elle se sert du lien de l'étape 3. Elle efface deux fois votre compte, et vous refaites votre cercle à la fin : il faut donc la tourner avant que votre père y entre.
> - Vous : lire la page « Si les données fuient », puis répondre à sa question.
> - Vous, guidé par moi : essayer une fois d'arrêter le jeu puis de le rallumer, le geste d'urgence de cette page. Sur votre « allez-y », jamais entre 17h30 et 18h30.
>
> **5. Vos proches sur iPhone, à la sortie sur l'App Store**
> - Vous : envoyer Elenchos à Apple pour l'App Store, une fois l'étape 4 faite. Je vous guiderai pas à pas.
> - Attente : la relecture d'Apple. Apple n'annonce aucun délai. La sortie tombe au plus tôt le 28 décembre, plus probablement entre le 29 et le 31, et début janvier si Apple demande une correction.
> - Vous : publier Elenchos, poser son adresse chez Scalingo (10 minutes, guidé), puis envoyer à chaque proche son invitation Elenchos. Une invitation par proche : chacune ne sert qu'une fois, pendant 7 jours.
> - Chaque proche : installer Elenchos depuis l'App Store, puis toucher son invitation. Il lui faut un iPhone et 15 ans ou plus.
> - Moi : vous dire s'il faut renvoyer une invitation à votre proche déjà invité. Il attend la sortie.
>
> **6. Votre père, dans Chrome**
> - Moi : finir la version navigateur, puis la faire relire. Le travail est en cours.
> - Vous : poser chez Scalingo deux clés et le réglage qui allume la version navigateur ; je vous guiderai pas à pas.
> - Vous : vérifier que la connexion avec Google est faite. Sinon, comptez 25 à 40 minutes. Elle est due de toute façon avant l'App Store.
> - Vous : répondre à une question sur trois choix que j'ai faits pour cette version. Par exemple : dans le navigateur, on entre seulement par invitation.
> - Vous : votre « allez-y » pour la mise en ligne.
> - Vous : lui envoyer son invitation Elenchos, une fois l'étape 4 faite. Il lui faut un compte Google personnel. Il n'attend pas l'App Store : il pourrait donc jouer avant vos proches sur iPhone.
> - Rien n'a encore été essayé sur un vrai téléphone Android : le sien sera le premier.
>
> **7. Les dépenses à venir**
> - Vous avez donné votre accord pour les commandes chez Scalingo du lien du relecteur.
> - Je vous demanderai le vôtre avant la suite de l'hébergement, après l'essai gratuit : environ 26 € par mois.
>
> *Renvois : `docs/etape-6/prochaines-etapes-famille.md` ; `sortie/lien-relecteur-seul.md` ; `proches-avant-ou-a-la-sortie.md` ; `pas-a-pas-etape1.md` (5.2, 5.3, 5.5) ; `pas-a-pas-app-store.md` (parties 2 à 6) ; `plan-b-signature.md` ; `sortie/si-les-donnees-fuient.md` ; D-055, D-063, D-078 (à ratifier), D-083, D-092, D-094 (point 3 à ratifier), D-098.*

## Limites et doutes

1. **La date de la sortie est une estimation** (`chemin-app-store.md`), pas un engagement. Elle dépend de la relecture d'Apple pour l'App Store, sans délai publié ; un refus repousse tout (D-098).
2. **« Jusque vers 23h »** : la boucle de relance fait huit essais au plus, un toutes les dix minutes après chaque essai de quinze minutes environ. Elle a commencé à 19h45, heure de Paris.
3. **Le père avant les proches sur iPhone** : vrai si la version navigateur est prête et allumée avant la sortie sur l'App Store. Les conditions de l'étape 4 valent pour lui, puisqu'il est un vrai joueur (D-098).
4. **Le réglage `VOIE_WEB`** : le cahier ne dit pas encore qui le pose chez Scalingo. Les agents n'ont pas accès aux réglages de Scalingo : c'est donc au porteur, avec les deux clés.
5. **Le prix de la commande pour le lien du relecteur** est vérifié à la source le 23 décembre (`sortie/etape3-relecture-apple.md`, partie 4), et accepté par le porteur le même jour (D-098).
6. **L'heure de fin de l'essai gratuit de Scalingo** n'est pas connue de l'équipe. La règle est de redemander au porteur au moins une semaine avant (D-055, D-063).
7. **Le jeu ne commence pas forcément le soir de l'entrée** : la première révélation et les manches de Deviner dépendent du jour d'arrivée et du nombre de membres (Vérificateur, limite 4 ; UX). Non dit dans le message, pour ne pas l'allonger.
8. **La ratification de D-094 point 3 avant la mise en ligne du navigateur** : l'orchestrateur la met au programme (Cohérence, écart 6), ce que le journal ne rendait pas obligatoire.
