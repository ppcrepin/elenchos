# Le compte de test du porteur dans son cercle

*Rapport de Game design, 23 décembre 2026 au soir. Recopié par l'orchestrateur.*

**En bref.** Je recommande d'effacer le compte de test avant d'envoyer le lien à votre père. Un double du porteur fausse le jeu de votre père, et ce que la vérification de demain apporterait reste modeste. Autre raison : tant que vous n'êtes que deux, vous et votre père vous devinez l'un l'autre dès ce soir.

**Hypothèse de départ (non vérifiée).** Votre cercle compte vous et ce compte, personne d'autre. Rien dans le dépôt ne dit qu'un autre proche y est entré. Le proche sur iPhone invité plus tôt ne pouvait rien installer.

## Ce qui décide

1. **Le défi dans les deux sens n'existe qu'à deux.** En entrant, votre père devine vos trois premières réponses. Si vous n'êtes que deux à ce moment-là, le jeu vous prévient et vous propose de deviner les siennes (« À ton tour de deviner… »). S'il arrive en troisième, cette annonce et ce tour n'existent pas. Je l'ai vérifié dans le code du serveur : le tour n'est prévu que pour le créateur du cercle, quand le cercle compte deux membres.
2. **Un double n'est pas un troisième joueur.** Le jeu demande « qui, dans ton cercle, a pensé ça ». Le double ne pense rien : soit il recopie vos réponses, soit il en invente.
3. **Un retrait se voit.** Si le compte part après l'arrivée de votre père, le cercle repasse de trois à deux. Votre père lirait d'abord « Vous êtes trois : le cercle est lancé. », puis plus tard « Il faut trois joueurs pour deviner. ». C'est un pas en arrière, sans explication.

## Ce que fausserait un double, s'il joue

- **Les révélations.** Si le double recopie vos réponses, ses cartes sont identiques aux vôtres. Comme deux réponses identiques valent toutes deux juste, votre père gagne à coup sûr. S'il invente, votre père devine une opinion que personne n'a. S'il ne joue pas, son visage reste quand même proposé, et le choisir compte faux.
- **L'avis du cercle.** Il s'affiche dès trois réponses. Avec le double, deux voix sur trois seraient les vôtres. « Ton cercle, lui, l'aurait adopté » voudrait dire en fait « tu l'aurais adopté ».
- **Les points.** Vous connaissez les réponses du double, et le double connaît les vôtres : ce sont des points sûrs.
- **Les titres du dimanche 27.** Le Devin irait presque sûrement à vous ou au double. Si c'est le double, le titre reste pour toujours dans l'historique du cercle, sous « un ancien membre », même après l'effacement.
- **Le portrait.** Le vôtre et celui de votre père ne dépendent que de vos propres réponses : rien n'est faussé. En revanche, Le Cercle montrerait une troisième marque sur chaque tension.
- **Les réponses inattendues.** Cette règle ne joue qu'à partir de cinq membres, donc rien ne change à trois. Plus tard, le double la ferait démarrer avec un vrai proche de moins. Il prendrait aussi à un vrai proche une des trois cartes du jour.

## La vérification de demain à 18h

Elle ajoute peu à ce qui est déjà prévu. Les journaux de Scalingo disent si le message est parti et si Google l'a accepté. Votre père dira s'il l'a reçu (guide, étape 8). Le téléphone de test n'apporte que deux choses :
- vous voyez le message de vos yeux ;
- s'il n'arrive pas chez votre père, ce téléphone dit si la panne vient de son téléphone ou du jeu.

L'option 2 garde cet avantage.

## Les options

### 1. Effacer, puis inviter (Recommandé)

**Ce que vit votre père.**
- Ce soir : la carte d'accord, puis trois textes. À chacun, il répond et devine votre réponse. Ensuite, vous devinez les siennes. Puis vient le texte du jour.
- Demain à 18h, s'il a répondu ce soir : « 18h. Le vote de l'Assemblée t'attend, et la question d'aujourd'hui. » Il découvre le vote et les auteurs, sans cartes.
- Les jours suivants : il répond, lit sa phrase du jour, voit son portrait se dessiner. Deviner lui dit : « Rien à deviner pour l'instant. Réponds : dès que vous serez trois, ton cercle pourra te deviner. »
- Le lendemain de l'arrivée d'un troisième vrai proche, il devine pour de vrai.
- Dans trois mois : il ne reste aucune trace du test.

**Ce que vous faites.**
1. Sur le téléphone Android, et seulement sur lui : ouvrez les Réglages, vérifiez que le pseudo affiché est celui du compte de test, puis touchez « Tout effacer ».
2. Ensuite seulement, envoyez l'invitation depuis votre iPhone.
3. Dites à votre père : « Les devinettes du soir commencent quand un troisième proche nous rejoint, dans quelques jours. » Demandez-lui de ne pas inviter quelqu'un lui-même pour l'instant. L'écran le lui proposera, mais un deuxième proche dans Chrome doit attendre la mise à jour du serveur.
4. Demain vers 18h05 : regardez les journaux, puis posez-lui la question 3 du guide.

Si votre père n'ouvre le lien que demain soir, prenez plutôt l'option 2 : elle ne coûte alors rien.

**Pourquoi.** Le cercle de votre père ne contient jamais quelqu'un qui n'existe pas, il n'y aura rien à retirer, et le défi dans les deux sens n'existe qu'à deux.

### 2. Vérifier demain, puis inviter

Le compte de test reste jusqu'à demain 18h05, sans jouer : ni réponse, ni Deviner. Vous regardez le message arriver sur le téléphone Android, vous le touchez, et la révélation doit s'ouvrir. Ensuite, « Tout effacer » sur ce téléphone, puis l'invitation.

**Ce que vit votre père.** La même chose que dans l'option 1, avec un jour de retard : il entre demain soir et reçoit son premier message le 25.

**Ce que vous faites.** D'ici demain, rien avec le compte de test. Demain, dans cet ordre : regarder le message, effacer le compte, inviter votre père. Cette option n'a de sens que si le compte de test a accepté le message de 18h.

**Pourquoi.** Le premier soir de votre père aura déjà été vérifié sur un vrai Chrome, au prix d'un jour d'attente.

### 3. Le garder avec votre père (déconseillé)

Le compte reste jusqu'à l'arrivée d'un troisième vrai proche, puis il est effacé. Le cercle ne repasse jamais sous trois. Je le décris dans sa forme la moins mauvaise : le double ne répond jamais et ne devine jamais.

**Ce que vit votre père.**
- Il entre dans un cercle de trois, avec un visage inconnu, ou qu'il sait être vous.
- Vous ne devinez pas ses réponses d'entrée.
- Demain : une seule carte, la vôtre, et deux visages, le vôtre et celui du double. Le « qui » est évident, ou c'est un piège. Seul le « pourquoi » se devine vraiment.
- Le jour où le double part, son visage disparaît sans un mot.
- Si aucun vrai proche n'arrive dans les sept textes à venir, le double est mis en pause vers le 29, et le cercle s'endort quand même.

**Ce que vous faites.** Ne jamais inviter depuis le compte de test : votre père devinerait alors le double. Ne jamais jouer avec lui. L'effacer le soir où le troisième vrai proche entre, après la révélation de 18h.

**Pourquoi.** Votre père devine dès demain, mais ses premières devinettes portent sur quelqu'un qui n'existe pas, et vous perdez votre tour au défi d'entrée.

## Décisions antérieures touchées

- **Options 1 et 2 : aucune.** Elles appliquent les règles du produit : 1 (la partie démarre à trois), 4 (départ, « un ancien membre »), 5 (pause après sept textes, sommeil sous trois), 8, 10, 11, 12 et 15, ainsi que D-006, D-011 (annonce d'arrivée et tour du créateur), D-024, D-025, D-045 point 2 et D-052. Le code du tour du créateur est dans `jeu/src/serveur/routes/cercles.ts`, fonction `noter`, et la pause dans `jeu/src/regles/cercle.ts`.
- **D-102 point 3** : le choix touche une invitation et un effacement définitif. Il revient donc au porteur et ne se décide pas par délégation.
- **D-108 point 5, D-109 point 3, D-105 point 3** : les options 1 et 2 gardent votre père seul dans Chrome, la configuration que les revues ont jugée sans blocage. L'option 3 met deux comptes dans Chrome en même temps pendant plusieurs jours. Si elle est choisie, Front-end et Juridique doivent confirmer que c'est acceptable.
- **Guide** `docs/etape-6/sortie/porte-web-allumer.md`, étape 7 : il disait « au plus tôt jeudi 24 vers 19h30 », et D-108 point 4 fait suivre l'invitation du message « Vous pouvez inviter votre père ». L'option 1 « ce soir » suppose que l'orchestrateur a envoyé ce message.

## Ce que je ne sais pas

1. **Qui est dans le cercle.** C'est l'hypothèse du début. Si un autre proche y est déjà, tout change.
2. **Qui a créé le cercle et d'où partira le lien.** Le tour au défi d'entrée suppose que vous êtes le créateur et que vous invitez depuis votre iPhone.
3. **Ce qu'a fait le compte de test** : a-t-il répondu au texte du jour, deviné, accepté le message ? S'il n'a pas accepté le message, l'option 2 ne vérifie rien.
4. **À qui est le téléphone Android.** Si c'est celui de votre père, il faut effacer le compte avant qu'il touche son lien, quelle que soit l'option. Deux joueurs sur un même téléphone Android reste une question ouverte (D-109 point 5).
5. **L'envoi de 18h au compte de test.** La forme du message (règle E1, `formeMessage18h`) dit qu'il en reçoit un même sans jouer. Je n'ai pas relu le code qui l'envoie.
6. **Si votre père tient un à trois jours sans Deviner.** Seul un vrai test le dira : rouvre-t-il le jeu seul le deuxième et le troisième jour ? C'est la question 4 du guide. Si le troisième proche tarde au-delà d'une semaine, il faudra revoir ce choix.
7. **Un témoin Android durable, si l'équipe en veut un.** Créez un cercle « Essai » depuis l'iPhone (Le Cercle › nom du cercle › « + Créer un cercle ») et invitez-y un compte de test. Les cercles sont étanches : la famille n'en voit rien. Le coût : ce cercle reste dans votre compte tant que « Quitter un cercle » n'existe pas, avec une manche vide chaque jour. On ne sait pas encore si le même compte Google peut se réinscrire juste après « Tout effacer » : c'est à Back-end de le vérifier.
