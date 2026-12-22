<!-- Rapport de Cohérence (prochaines étapes de la famille), recopié mot pour mot par l'orchestrateur (22 décembre 2026). -->

# Prochaines étapes de la famille (Cohérence)

## Verdict

**Compatible avec réserves.** Trois écarts bloquants (1 à 3) : une étape manque, deux sont dans le mauvais ordre, et une voie déconseillée par le guide est présentée comme la voie normale. Aucune ligne rouge touchée.

Les chiffres sont fidèles aux sources : 45 min puis 5 min (plan B, coffre déjà créé), 30 min (relecture), 10 min par proche, 17h30 à 18h30, 25 à 40 min (Google), 10 min (clés), 26 € par mois, « vers 23h » (8 essais de 25 min depuis 19h45).

Le message respecte la règle des messages en français courant (D-082), sauf deux endroits repris dans l'écart 2 : « Ce lien », qui ne renvoie à rien, et « la coupure du jeu », jamais expliquée.

## Écarts

**1. Étape manquante : les trois clés du serveur (bloquant).**
Le premier pas-à-pas (`pas-a-pas-etape1.md`, 5.2 et 5.3) place avant l'installation : la date du premier jour, les trois clés, le redémarrage, puis la page « Qui, durée, droits », vérifiée sur l'ordinateur. Le guide 5.6 en fait sa première condition (« le serveur a ses clés »). De plus, 5.3 ne fait pas « se connecter » : le porteur crée son compte par « Créer mon cercle ».

Passage :
> - Vous : installer Elenchos depuis TestFlight, vous connecter, et vérifier que la page « Qui, durée, droits » s'affiche.
> - Vous : créer votre cercle. C'est de lui que partent les invitations.

Remplacement :
> - Vous, sur votre ordinateur : écrire chez Scalingo la date du premier jour, que je vous donnerai, puis créer les trois clés du serveur et les y poser. Vérifier ensuite que la page « Qui, durée, droits » s'affiche. Environ 15 minutes, guidées.
> - Vous, sur votre iPhone : installer Elenchos depuis TestFlight et créer votre cercle. Environ 20 minutes.

**2. Mauvais ordre : le lien du relecteur vient avant la vidéo, et la demande de relecture n'attend pas l'étape 3 (bloquant).**
- La vidéo s'ouvre avec le lien du relecteur (`pas-a-pas-app-store.md`, 3.1 geste 3 et 3.3). La commande chez Scalingo vient donc avant elle, pas à l'étape 4.
- Le guide 5.6 ne demande que 5.2 pour les gestes 1 à 8. Les quatre autres conditions ne valent qu'avant le geste 12. Placer la demande après la vidéo retarde la seule attente sans délai connu.
- La vidéo efface le cercle de l'étape 2. Le porteur le refait à la fin (3.7).

Passage : les étapes 3 et 4 jusqu'à « Apple n'annonce aucun délai. »

Remplacement :
> **3. Demander la relecture d'Apple, dès l'étape 2 faite** (c'est l'attente la plus longue)
> - Vous : fabriquer le lien d'entrée du relecteur d'Apple, par une commande chez Scalingo. Je vous en dirai le prix avant.
> - Vous : remplir les informations de test dans App Store Connect, puis demander à Apple de relire la version de test, quand je vous envoie les notes. Environ 30 minutes, lien compris.
> - Attente : la relecture d'Apple. Apple n'annonce aucun délai.
>
> **4. Avant la première invitation**
> - Vous : tourner la vidéo pour le relecteur d'Apple, environ 1 heure en deux fois, avant 17h puis après 18h. Elle se sert du lien de l'étape 3. Elle efface deux fois votre compte, et vous refaites votre cercle à la fin : il faut donc la tourner avant que vos proches y entrent.
> - Vous : lire la page « Si les données fuient », puis répondre à sa question.
> - Vous et moi : essayer une fois d'arrêter le jeu puis de le rallumer, le geste d'urgence de cette page. Sur votre « allez-y », jamais entre 17h30 et 18h30.

Les étapes suivantes deviennent 5, 6 et 7. Dans « Limites et doutes », point 3, « l'étape 3 » devient « l'étape 4 ».

**3. Décision modifiée sans le dire : l'invitation par e-mail (bloquant).**
Le guide 5.6 recommande le lien public, accepté par Juridique aux conditions des gestes 10 et 11. L'e-mail est le repli : il demande d'abord l'accord de chaque proche, puisque son adresse est donnée à Apple.

Passage :
> - Vous : inviter chaque proche par son e-mail dans TestFlight, environ 2 minutes par personne. Chacun installe TestFlight puis Elenchos, environ 10 minutes de son côté.

Remplacement :
> - Vous : créer le lien TestFlight, limité au nombre de proches invités, puis l'envoyer à chacun dans une conversation privée, jamais dans un groupe. Environ 8 minutes, puis 2 par proche. Chacun installe TestFlight puis Elenchos, environ 10 minutes de son côté.
> - Vous : couper ce lien quand tous sont entrés, au plus tard 7 jours après.

**4. « Le lien de votre cercle » : il n'existe pas de lien unique.**
Guide 5.6, geste 13 : « Chaque lien ne sert qu'une fois, pendant 7 jours : une invitation par proche. »

Passage :
> - Vous : leur envoyer le lien d'invitation de votre cercle.

Remplacement :
> - Vous : quand un proche vous écrit « c'est fait », lui envoyer son invitation Elenchos. Une invitation par proche : chaque lien ne sert qu'une fois, pendant 7 jours.

**5. Les « allez-y » : le refus et le plan B manquent.**
D-092, point 2 : « toute correction demande […] un nouvel « allez-y » ; un envoi refusé aussi ». Le guide du plan B (1.11 bis.10) en demande deux.

Passage :
> - Si une correction est nécessaire, il me faudra un nouvel « allez-y » de votre part.

Remplacement :
> - Si Apple refuse encore, ou si une correction est nécessaire, il me faudra un nouvel « allez-y » de votre part. Le plan B en demande deux : un pour un essai sans envoi, un pour l'envoi.

**6. Le père : deux conditions absentes, et un statut passé sous silence.**
- Il lui faut un compte Google personnel (`android-pere.md`, condition commune).
- Les conditions d'avant la première invitation valent pour lui. Le livrable le dit dans ses limites, pas dans le message.
- D-094, point 3, reste « à ratifier par le porteur » : entrée par invitation seulement, deux lignes dans « Qui, durée, droits », domaine non préalable. Le journal ne dit pas que cette ratification bloque la mise en ligne. C'est à l'orchestrateur de décider si la puce ajoutée ci-dessous reste.

Passage :
> - Vous : lui envoyer le lien de votre cercle. Il n'a pas besoin de la relecture d'Apple : il pourrait donc jouer avant vos proches sur iPhone.

Remplacement :
> - Vous : répondre à une question sur trois choix de l'équipe pour cette version. Par exemple : dans le navigateur, on entre seulement par invitation.
> - Vous : lui envoyer son invitation Elenchos, une fois l'étape 4 faite. Il lui faut un compte Google personnel. Il n'a pas besoin de la relecture d'Apple : il pourrait donc jouer avant vos proches sur iPhone.

**7. En-tête et renvois (mineur).**
Les sources citées oublient le plan B, la page « Si les données fuient » et les deux pas-à-pas, dont le message dépend. Le statut de D-078 n'est pas dit.

Passage :
> *Renvois : `docs/etape-6/prochaines-etapes-famille.md` ; guide 5.6 (`docs/etape-6/sortie/testflight-proches-gestes.md`) ; D-078, D-083, D-092, D-094.*

Remplacement :
> *Renvois : `docs/etape-6/prochaines-etapes-famille.md` ; guide 5.6 (`docs/etape-6/sortie/testflight-proches-gestes.md`) ; `pas-a-pas-etape1.md` (5.2, 5.3, 5.5) ; `pas-a-pas-app-store.md` (parties 2 et 3) ; `plan-b-signature.md` ; `sortie/si-les-donnees-fuient.md` ; D-055, D-063, D-078 (à ratifier), D-083, D-092, D-094 (point 3 à ratifier).*

## Limites et doutes

- **Lecture partielle du journal.** Je n'ai lu que les entrées demandées, plus D-087 et les passages utiles des deux pas-à-pas. Je n'ai lu ni `docs/projet.md` ni le journal entier.
- **5.2 supposée non faite.** Je le déduis de D-077, point 4, et du guide : elle attend TestFlight. Si le porteur l'a déjà faite, l'écart 1 tombe pour les clés, pas pour la durée ni pour « vous connecter ».
- **Faits de ce soir non vérifiables ici** : aucune machine libre, début à 19h45, huit essais.
- **Relectures en parallèle.** L'en-tête les annonce ainsi. Le circuit de `CLAUDE.md` met Cohérence avant le Vérificateur. Le Vérificateur doit donc voir la version corrigée, surtout les étapes renumérotées.
- **« Environ 8 minutes »** (écart 3) additionne les 3 et 5 minutes du guide. Les écrans d'Apple n'ont jamais été vus (▲).
- **« Environ 10 minutes » pour les clés du père** : la source compte les deux clés, l'« allez-y » et le lien, sans le réglage qui allume la version navigateur. Le livrable le signale lui-même (limite 4).
- **Le guide du plan B n'a jamais été essayé** (`envoi-apple-refus.md`). Ses 45 minutes sont une estimation.

Fichier relu : `/home/user/elenchos/docs/etape-6/prochaines-etapes-famille.md`
