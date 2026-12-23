<!-- *Recopié par l'orchestrateur.*, recopié mot pour mot par l'orchestrateur (23 décembre 2026). -->

# Vérificateur : le message sur le compte de test

**VERDICT : OK avec corrections.** Les gestes et les mots sont exacts contre le code, mais le message ne dit pas que le troisième proche ne peut pas entrer tout de suite. C'est le vrai coût de l'option recommandée.

**NOTE DE CLARTÉ : 8/10.** Court, concret, conseil en tête ; deux formules restent du jargon (« a accepté le message de 18h », la ligne de renvois).

## 1. Exactitude

Tout ce qui suit est lu dans l'arbre de travail, rien n'a été exécuté.

- **Moi, puis « Réglages », en haut à droite** : exact (`moi.js`, `enTete`, l. 195-200).
- **Le pseudo affiché** : exact, rubrique « Compte » (`reglages.js`, l. 424-426). Le contrôle distingue bien les deux comptes : deux pseudos semblables sont interdits dans un même cercle.
- **« Tout effacer » tout en bas, puis « Tout effacer », puis « C'est effacé. »** : exact (`reglages.js`, l. 448 et 576-609 ; `textes/reglages.js`, l. 116-118). Une seule petite ligne grise suit le lien : « tout en bas » tient.
- **L'échec silencieux** (session morte, retour à l'accueil sans effacement, `reglages.js` l. 292) : couvert par l'étape 4.
- **L'échange à deux** : exact. `aDeviner = l.avant === 1 && l.createur` (`cercles.ts`, l. 585). En troisième, le père devine toujours, le score est effacé et aucun tour n'est créé (l. 581-584).
- **« Au 18h qui suit son arrivée »** : exact d'après `deviner.ts`, l. 161-162, et `horloge.ts` (le jour de jeu bascule à 18h).
- **L'effacement retire la place du cercle** : exact (`routes/reglages.ts`, l. 175-182).
- **Le lien d'invitation ne sert qu'une fois** (guide `sortie/porte-web-allumer.md`, l. 171 et 188). Le message ne le rappelle pas : correction 3.
- **« Pour voir ce message arriver »** : affirmé, alors que le rapport de Game design dit ne pas l'avoir vérifié pour un compte qui ne joue pas (inconnue 5) : correction 4.
- **« Voit son portrait se dessiner »** : vrai dans l'arbre de travail. `moi.js` est le seul fichier qui diffère de la version en ligne : à confirmer par l'orchestrateur (correction 8).

## 2. Décisions modifiées

Aucune.
- D-102 point 3 est tenu : l'invitation et l'effacement restent au porteur, par QCM.
- D-108 point 5 et D-109 point 3 sont tenus : le père reste seul dans Chrome, et l'option 3 dit sa réserve.
- D-110 n'est pas touchée, mais son point 4 pèse sur le choix (correction 1).
- D-002 et D-011 sont respectées.

## 3. Décisions écartées réintroduites

Rien à signaler.

## 4. Lignes rouges (§9)

Rien à signaler, une par une : ni chiffre, ni classement, ni taux d'accord, ni désaccord mis en scène, et rien ne sort du cercle.

## 5. Sur-promesses et inventions

- « Pour voir ce message arriver sur Android » : correction 4.
- Le guide fait dire au père « Chaque soir à 18h, on découvre qui avait dit quoi ». À deux, c'est faux : il verra le vote. Le message n'en dit rien, et la phrase que Game design conseillait de dire au père a disparu : correction 2.

## 6. Clarté pour un lecteur neuf

- « Si ce compte a accepté le message de 18h » ne se comprend pas sans le projet : correction 4.
- Le pas-à-pas arrive avant la question, comme si le choix était fait : correction 6.
- La ligne de renvois (« règles 1, 4 et 5… D-011… ») n'apporte rien au porteur : correction 7.

## 7. Format

Conforme à D-082 : le corps n'a pas de code, le message part seul, le QCM suit.
- L'en-tête « Compte test » fait 11 caractères.
- Il y a trois options, la recommandée en premier et marquée, avec une ligne chacune.
- Le « vous » est tenu partout.
- L'option 1 ne dit pas son coût : correction 1.

## 8. Niveau d'exigence

- **Ce qui manque le plus.** Avec l'option recommandée, le père joue sans devinettes jusqu'à un troisième proche. Or ce proche ne peut pas entrer aujourd'hui : sur iPhone il attend la sortie sur l'App Store (D-098, D-110 point 4), et dans Chrome la prochaine mise à jour (D-108 point 5, D-109 point 3). D-110 vient de repousser la sortie. Game design le signalait (inconnue 6 : au-delà d'une semaine, revoir le choix). Le porteur doit le savoir avant de répondre.
- **Risque pour le père.** On ne sait pas à qui est le téléphone Android ni quel compte Google a servi (Game design, inconnues 4 et 7 ; le guide, l. 111, proposait d'essayer sur « celui de votre père »). Une réinscription du même compte Google juste après « Tout effacer » n'est pas vérifiée : correction 5.
- **Circuit.** Le message décrit un parcours d'écrans sans être passé par UX. Ce n'est pas bloquant ici : Cohérence et moi avons vérifié chaque geste contre le code.

## CORRECTIONS PROPOSÉES

1. **Dire le coût de l'option recommandée.** Après « …au 18h qui suit son arrivée. », ajouter :
   « Ce troisième proche ne peut pas entrer tout de suite. Sur iPhone, il attend la sortie sur l'App Store. Sur Android, il attend la prochaine mise à jour. D'ici là, votre père joue sans devinettes. »
   Si l'équipe a une date pour cette mise à jour, la donner ; sinon ne rien ajouter.
   Option 1 du QCM : « votre père entre dans un vrai cercle à deux, avec l'échange des premières réponses ; les devinettes attendent un troisième proche. »

2. **Ce que le père doit savoir.** Remplacer la seconde précaution par :
   « - Prévenez votre père : « Les devinettes du soir commencent quand un troisième proche nous rejoint. » Le message d'invitation prévu lui annonce qu'on découvre chaque soir qui avait dit quoi. À deux, il verra seulement le vote de l'Assemblée.
   - Demandez-lui de ne pas inviter quelqu'un lui-même pour l'instant. Un deuxième proche dans Chrome attend la prochaine mise à jour. »

3. **Étape 5** : « 5. Ensuite seulement, invitez votre père depuis votre iPhone, comme prévu, avec une nouvelle invitation. Un lien qui a déjà servi ne marche plus. »

4. **L'autre voie.** Remplacer le paragraphe par :
   « Une autre voie existe, si vous avez touché « Recevoir le message de 18h », puis « Autoriser », sur ce compte. Vous le gardez jusqu'à demain 18h, sans jouer avec, pour voir si ce message arrive sur Android. Je n'ai pas encore vérifié qu'un compte qui ne joue pas le reçoit. Votre père entre alors un jour plus tard. »
   Option 2 du QCM : « si vous y avez autorisé le message de 18h, vous voyez s'il arrive sur Android ; votre père entre un jour plus tard. »

5. **Une précaution de plus**, en tête des précautions :
   « - Si ce téléphone Android est celui de votre père, ou si le compte de test utilise son compte Google, dites-le-moi avant de l'inviter. »

6. **Avant le pas-à-pas** : remplacer « Pour effacer le compte de test : » par « Si vous êtes d'accord, voici les gestes. L'effacement est définitif. »

7. **Renvois** : sortir la ligne « Renvois, pour l'équipe… » de la partie « Le message » et la garder dans le fichier, hors de l'envoi.

8. **À confirmer avant l'envoi, par l'orchestrateur** : la version en ligne de `moi.js` montre bien le portrait. Sinon, écrire « À deux, votre père répond chaque jour. »

## CE QUI EST CORRECT

- Le conseil en première ligne, et les trois raisons.
- Les étapes 1 à 4, mot pour mot, dont « il ne doit rester que vous » et « dites-le-moi ».
- « S'il arrive en troisième, il devine toujours les vôtres, mais vous ne devinez pas les siennes. »
- « Au 18h qui suit son arrivée », et « le vote de l'Assemblée et les auteurs des textes ».
- La précaution « Si votre père est déjà entré dans le cercle, n'effacez rien ».
- L'en-tête, la question, l'ordre des options et le texte de l'option 3.

## Décisions antérieures touchées

Aucune.

## Limites et doutes

- Le code est lu dans l'arbre de travail ; rien n'a été lancé ni vu dans un vrai Chrome.
- Je n'ai pas relu `docs/decisions.md` ni `docs/projet.md` en entier : seulement les sept décisions demandées, D-103 à D-106, le §9 et le §10. Je n'ai pas ouvert `docs/vision.md`.
- La correction 3 suppose que le compte de test est entré par un lien d'invitation.
- Seul un vrai essai dira si le père rouvre le jeu plusieurs jours sans devinettes.

Fichiers : `/home/user/elenchos/docs/etape-6/message-compte-test.md` ; `/home/user/elenchos/docs/etape-6/rapports/compte-test-cercle-game-design.md` ; `/home/user/elenchos/docs/etape-6/rapports/compte-test-coherence.md` ; `/home/user/elenchos/docs/etape-6/sortie/porte-web-allumer.md` ; `/home/user/elenchos/jeu/public/ecrans/moi.js` ; `/home/user/elenchos/jeu/public/ecrans/reglages.js` ; `/home/user/elenchos/jeu/public/textes/reglages.js` ; `/home/user/elenchos/jeu/src/serveur/routes/cercles.ts` ; `/home/user/elenchos/jeu/src/serveur/routes/deviner.ts` ; `/home/user/elenchos/jeu/src/serveur/routes/reglages.ts`.
