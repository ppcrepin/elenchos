<!-- Rapport du Vérificateur (le guide pour allumer la version Chrome), recopié mot pour mot par l'orchestrateur (23 décembre 2026). -->

# Vérificateur : le guide pour allumer la version Chrome

*23 décembre 2026. Relu : `/home/user/elenchos/.claude/worktrees/agent-af0b18a1040e285f5/docs/etape-6/sortie/porte-web-allumer.md` (commit `dcf31d7`). Aucun fichier modifié, rien ouvert sous `a-ne-pas-ouvrir`. Modèle : le modèle de relecture.*

## 1. Réponse au brief

**VERDICT : OK avec corrections.** Les gestes et les mots sont justes face au code, mais le guide contredit la page des clés sur le cas « "nombre":0 », et l'étape 7 laisse le porteur inviter son père sans attendre deux conditions bloquantes de Juridique.

**NOTE DE CLARTÉ : 7/10.** Les gestes sont nets et courts ; le point 2 de « Avant de commencer » et le geste 1 de « Ce que votre père verra » sont trop denses, et l'ensemble est long pour un seul message.

Les corrections 1 et 2 sont à faire avant l'envoi. Rien ne demande un retour aux spécialistes, sauf la relecture par UX du message au père (correction 12).

### Contrôle 1. Exactitude

Vérifié contre le code du worktree, conforme :
- **Page des clés** (`jeu/src/serveur/preparer-message.ts`) : titre « Préparer le message dans le navigateur », boutons « Créer les deux clés » et « Copier les deux lignes », « Copié », « Sélectionnez les deux lignes et copiez-les à la main », « Ce navigateur n'a pas pu créer les clés. », 87 et 43 signes, noms `VAPID_CLE_PUBLIQUE` et `VAPID_CLE_PRIVEE`.
- **Journal** (`principal.ts`, `config.ts`, `planificateur.ts`) : « porte web » avec `nombre` 0 ou 1, « reglages incomplets » qui nomme les deux clés, « porte web impossible » avec `erreur`, « pret », « creneau web » avec `statut`, « abonnement web retire », « soir web fini » avec `nombre`.
- **Mots du jeu** (`web/textes-web.js`, `public/textes/`) : tous ceux que cite le guide, y compris « J'ai déjà un compte », « Le Cercle », « Le message de 18h », « Ajouter », « Ce lien a déjà servi », « Ce lien ne marche plus ».
- **Connexion Google** : même adresse de retour que l'iPhone, et le pas-à-pas 5.5 publie déjà l'application Google « En production ». Le père n'a pas à être ajouté comme testeur.

Divergences :
- **Cas « "nombre":0 » à l'étape 4.** La page dit : « n'en créez pas d'autres : prévenez l'équipe ». Le guide dit de supprimer, redémarrer et recréer des clés. Le porteur a les deux sous les yeux, et la ligne suivante du tableau dit « Ne créez pas d'autres clés ». Le redémarrage demandé est en plus inutile : la page reste servie tant que les clés ne sont pas lues (en-tête de `preparer-message.ts`). La cause la plus probable est un collage tronqué, que le fichier de secours suffit à réparer (correction 1).
- **Ordre des lignes à l'étape 1.** Le serveur écrit « reglages incomplets », puis « porte web », puis « pret » (`principal.ts`, lignes 99, 189, 231). Le guide les liste dans un autre ordre (correction 5).
- **« Chaque redémarrage coupe le jeu une minute ou deux »** est écrit comme un fait. `chemin-app-store.md`, limite 8, dit que ce n'est pas vérifié (correction 4).
- **« Les trois choix faits pour cette version »** : ils sont quatre depuis D-099 (correction 6).
- **Premier soir.** Si le père donne son accord après 18h, je n'ai trouvé aucun envoi de rattrapage ce soir-là dans `planificateur.ts`, que je n'ai lu qu'en partie. Le porteur chercherait en vain « creneau web » (correction 9, à confirmer par Back-end).

Laissé tel quel : le guide dit « Chrome ou Edge », la page ajoute Firefox. Sans effet.

### Contrôle 2. Décisions modifiées

- D-094 point 2 (aperçu sans « sur iPhone ») et D-099 sont signalées dans « Décisions touchées ». Elles ne sont pas encore posées au porteur : voir « QCM avant l'allez-y ».
- **Non signalé.** D-094 point 3 et `android-juridique.md`, « Ce qui bloque », posent trois conditions avant l'accord du père. Google au registre est encore « à faire », et la ligne du jeton reste à relire par Juridique. Le guide le dit dans « Pour l'équipe », mais l'étape 7 ne donne au porteur que trois préalables : il peut inviter avant (correction 2).

### Contrôle 3. Décisions écartées réintroduites

Rien à signaler.

### Contrôle 4. Lignes rouges (§9)

Passées une par une : aucune franchie. « Rien ne sort du cercle » est tenu par « sans son pseudo. Rien de ce qu'il a répondu dans le jeu » et par « Aidez-le pour les gestes, pas pour ses réponses ».

### Contrôle 5. Sur-promesses et inventions

- « Votre père n'aurait qu'à rouvrir le jeu une fois » et « jusqu'à ce qu'il rouvre le jeu » viennent du code seul, jamais d'un vrai Android (limite 2 du guide). À nuancer (correction 10).
- « Rien n'est cassé : le jeu marche pour l'iPhone » et « le serveur refait exactement ce qu'il faisait avant » sont couverts par des tests : à laisser.
- « Coût : 0 € » est fidèle à D-063 : aucun geste ne lance de dépense.

### Contrôle 6. Clarté pour un lecteur neuf

- **« Avant de commencer », point 2** : une liste dans une liste, un « avant ce message » qui parle de l'envoi du guide, et la phrase orpheline « Allumer le réglage, c'est ouvrir la version navigateur. » (correction 6).
- **Étape 7, « Ce que votre père verra », geste 1** : sept phrases et trois cas dans un seul geste (correction 11).
- **Longueur** : les étapes 7 et 8 se font « plus tard », après trois préalables. Les envoyer dans un second message raccourcit le premier d'un tiers (correction 13, conseillée).
- **L'heure** : 30 minutes et deux redémarrages, mais aucune heure limite pour commencer. Parti à 17h10, le porteur redémarre à 17h35 (correction 3).
- **Scalingo qui redémarre seul** à chaque enregistrement : le cas est prévu à l'étape 1, pas à l'étape 3, où il arriverait deux fois (correction 7). Je n'ai pas vu l'écran : hypothèse.

### Contrôle 7. Format

- Vouvoiement tenu ; aucun code de décision dans le corps ; renvois à la fin. Conforme à D-082.
- Seule la partie « Le guide » part au porteur ; le chapeau et les trois sections de fin restent à l'équipe.
- Le guide ne pose aucune question, ce qui est juste. Les questions sont dues à part.

**QCM à poser avant l'« allez-y »** : message court seul d'abord, QCM quand le porteur a dit qu'il a lu.
1. **Les trois choix de l'équipe pour cette version** (D-094 point 3) : entrée par invitation seulement ; les conditions de `android-pere.md`, partie 3 ; le domaine n'est pas un préalable.
2. **Les autres navigateurs d'Android arrêtés** (D-099).
3. **Le moment d'allumer**, qui porte l'aperçu sans « sur iPhone » (D-094 point 2) : avant l'envoi à Apple, après sa réponse, ou garder « sur iPhone » au prix d'une retouche du code. L'ordre recommandé reste à fixer avec Front-end, avec sa ligne de justification. D-094 point 2 dit « Tout ce que demande Apple passe avant » : si le 26 est serré, « après la réponse d'Apple » est l'option prudente.
4. **Les deux autres questions de l'intégration** : les lignes de confidentialité dans le navigateur seul ; la page publique qui garde « sur iPhone ».
5. **L'« allez-y » lui-même**, en dernier, en disant qu'il couvre la mise en ligne par l'équipe et l'allumage par le porteur.

Cela fait plus de quatre questions : deux QCM. D-078 reste dû, avec son propre QCM, avant l'invitation du père.

### Contrôle 8. Niveau d'exigence et circuit

- **Défaut de circuit.** Le message au père, les cinq questions des trois soirs et la variante `sansMessage` sont de Front-end, pas d'UX (limites 3 et 11 du guide). Le message au père est un texte du parcours que le porteur recopiera (correction 12).
- Le reste est au niveau : secrets jamais demandés, copie de secours, presse-papiers, vérification par quatre signes, tableau de pannes.

### Contrôles du brief

- **Secrets** : aucun demandé. Les captures de la page des clés, de l'onglet Environment et du fichier sont interdites. Les lignes de journal à recopier ne portent aucune valeur. Conforme à D-048.
- **Heures** : 17h30 à 18h30, la relecture d'Apple, puis 15h à 19h et le dimanche après la sortie, tout y est, y compris pour éteindre. Il manque l'heure limite pour commencer (correction 3).
- **D-063** : respectée.

## Corrections exactes, une par ligne

1. **Tableau des pannes, ligne « À l'étape 4, la ligne « porte web » dit encore « "nombre":0 »… »**, colonne de droite. Remplacer par : « Une clé a sans doute été mal collée. Ne créez pas d'autres clés. Ouvrez votre fichier `elenchos-message-navigateur.txt` dans le Bloc-notes. Chez Scalingo, supprimez les deux réglages `VAPID_…`, puis refaites l'étape 3 à partir de ce fichier, et l'étape 4. Si la ligne dit encore « "nombre":0 », écrivez-le-moi. »
2. **Étape 7, « Quand. Après trois choses »**. Écrire « Après quatre choses » et ajouter en tête de liste : « - mon message : « Vous pouvez inviter votre père. » L'équipe a encore deux vérifications à finir avant ; ». Sources : D-094 point 3 ; `android-juridique.md`, « Ce qui bloque ».
3. **« Avant de commencer », point 3**. Ajouter en première phrase : « Commencez au plus tard à 16h45, ou après 18h30. »
4. **Même point**. Remplacer « chaque redémarrage coupe le jeu une minute ou deux » par « chaque redémarrage peut couper le jeu une minute ou deux ».
5. **Étape 1, geste 5**. Mettre les trois puces dans l'ordre de l'écran : d'abord « reglages incomplets », puis « porte web » et « "nombre":0 », puis « pret ». Remplacer « plus bas, la ligne » par « plus bas encore, la ligne ».
6. **« Avant de commencer », point 2**. Remplacer tout le point par : « **Vous avez reçu mon message : « La version navigateur est en ligne, encore éteinte. »** Il vient après vos réponses à deux séries de questions (les choix de l'équipe pour cette version, et le moment d'allumer), puis votre « allez-y » écrit. Cet « allez-y » couvre la mise en ligne par l'équipe et vos gestes de ce guide. Une fois Elenchos sur l'App Store, il se donne la veille. » Supprimer « Allumer le réglage, c'est ouvrir la version navigateur. »
7. **Étape 3, après le geste 5**. Ajouter : « Si Scalingo redémarre l'application de lui-même à chaque enregistrement ▲, laissez-le faire et continuez. »
8. **Chapeau**. Remplacer « Le Vérificateur passe avant l'envoi. » par « Vérificateur : OK avec corrections (23 décembre). »
9. **Étape 8, sous « Vers 18h05 »**. Ajouter : « Si votre père a accepté le message après 18h, regardez à partir du lendemain. » À confirmer par Back-end avant l'envoi.
10. **Étape 2, dernière phrase**. Remplacer « et votre père n'aurait qu'à rouvrir le jeu une fois » par « et, d'après nos essais sur ordinateur, votre père n'aurait qu'à rouvrir le jeu une fois ».
11. **Étape 7, « Ce que votre père verra », geste 1**. Remplacer par : « Il touche le lien. Chrome ouvre le jeu. Si le jeu affiche « Ouvre cette page dans Chrome », le lien s'est ouvert ailleurs. Le jeu lui dit quoi faire : » suivi de trois puces : « - dans sa messagerie : les trois points ⋮ en haut à droite, puis **Ouvrir dans Chrome** ▲ ; », « - si ce choix manque : **Copier le lien** ▲, puis le coller dans Chrome ; », « - dans un autre navigateur (Samsung Internet, Firefox…) : copier l'adresse de la page, puis la coller dans Chrome. », puis « Son invitation n'est pas perdue. »
12. **Étape 7, le message à recopier, et étape 8, les cinq questions**. Les faire relire par UX avant l'envoi de ces deux étapes. Mettre à jour la limite 11 avec son avis.
13. **Conseillé : envoyer en deux messages.** D'abord « Ce que vous allez faire » jusqu'à l'étape 6, avec « Si quelque chose ne va pas » et « Ce que vous ne faites jamais ». Les étapes 7 et 8 partent le jour où l'équipe écrit « Vous pouvez inviter votre père ». Dans « Durée », remplacer alors « Plus tard, 5 minutes pour inviter votre père, puis 2 minutes les trois premiers soirs. » par « L'invitation de votre père viendra dans un second message. »

## Ce qui est correct, à ne pas retoucher

- Les étapes 2 et 3 : les deux lignes, Maj+Fin, le retour à la ligne, les quatre derniers signes.
- L'étape 6 et « Ce que vous ne faites jamais ».
- Les lignes de journal citées et tous les mots du jeu.
- Le signe ▲ et son explication en tête.
- « Pour tout éteindre », avec l'exception d'une fuite.
- La phrase sur la vidéo et le cercle recréé (étape 7), conforme au fait vérifié par Front-end.
- Les sections « Pour l'équipe », « Limites et doutes » et « Décisions touchées ».

## 2. Décisions antérieures touchées

- **D-094 point 2** (aperçu) et **D-099** : signalées par le guide, à faire trancher par QCM avant l'« allez-y ».
- **D-094 point 3** : conditions de Juridique non tenues à ce jour (Google au registre) ; le guide ne les oppose pas au porteur (correction 2).
- **D-043 point 2, D-075 point 2, D-078 point 1, D-048, D-063, D-082, D-098 point 1** : respectées.
- Aucune autre.

## 3. Limites et doutes

- **Je n'ai pas tout relu.** `docs/decisions.md` : D-075 à D-099 en entier, pas le début. `docs/projet.md` : §9 et le début du §10 seulement. `docs/vision.md` : non ouvert.
- **Code non lu** : `natif-web.js`, `porte-web.ts` et les fichiers d'écran. Je n'ai donc vérifié ni « ce geste ne crée rien » (étape 5, sur Android), ni l'ordre des écrans du père, ni le réabonnement après un changement de clés.
- **Sources du brief non ouvertes** : `porte-web-hors-chrome-ux.md`, `porte-web-hors-chrome-frontend.md`, `android-pere.md`. `porte-web-revue-corrections.md` : une seule ligne lue.
- **Scalingo, Windows, Chrome** : je n'ai vu aucun de ces écrans. La correction 7 est une hypothèse.
- **Correction 9** : fondée sur une lecture partielle de `planificateur.ts`.
- **À voir avec de vraies personnes** : le porteur tient-il les 30 minutes sans aide ; trouve-t-il « Restart » et « Logs » ; le père comprend-il « Ouvre cette page dans Chrome » ; le message de 18h arrive-t-il sur un vrai Android.

Fichiers utiles :
- `/home/user/elenchos/.claude/worktrees/agent-af0b18a1040e285f5/docs/etape-6/sortie/porte-web-allumer.md`
- `/home/user/elenchos/.claude/worktrees/agent-af0b18a1040e285f5/jeu/src/serveur/preparer-message.ts` (point 4 de la page, contredit par le guide)
- `/home/user/elenchos/.claude/worktrees/agent-af0b18a1040e285f5/jeu/src/serveur/principal.ts` (lignes 99, 189, 231)
- `/home/user/elenchos/.claude/worktrees/agent-af0b18a1040e285f5/jeu/src/serveur/planificateur.ts` (lignes 225 à 281)
- `/home/user/elenchos/.claude/worktrees/agent-af0b18a1040e285f5/jeu/web/textes-web.js`
- `/home/user/elenchos/docs/etape-6/chemin-app-store.md` (4.4, limite 8)
- `/home/user/elenchos/docs/etape-6/rapports/android-juridique.md` (« Ce qui bloque »)
- `/home/user/elenchos/docs/etape-6/rapports/porte-web-guide-coherence.md`
- `/home/user/elenchos/docs/decisions.md` (D-094, D-099)
