# Mise à jour du jeu dans Chrome, sur Android : ce qu'elle contient

Elle part quand vous aurez lu et répondu à ma question sur le moment. La note « Mise en ligne » est jointe.

**Ce qui change pour les joueurs**

- Pendant les trois premiers textes, quand le serveur refuse, le jeu ne redemande plus sans fin. L'écran propose « Réessayer ».
- Un effacement raté ne passe plus pour fait. L'écran dit, par exemple, « Rien n'a été effacé. », puis quoi faire.
- Si on a refusé le message de 18h et qu'on ouvre le jeu par l'icône, la phrase pour changer d'avis est corrigée. D'après le code de Chrome, elle est juste sur Android 13 ou plus, et reste fausse sur Android 12 ou moins. Personne ne l'a encore vue sur un téléphone.
- Si on laisse passer la demande d'autorisation sans répondre, le bouton du message de 18h revient.
- Les curseurs du portrait prennent le dessin de la vidéo.
- Après « Rejoindre », on arrive sur Aujourd'hui, et non plus sur « Tu es déjà dans… ».

Le reste ne se voit pas, ou à peine : des cas rares réglés, deux phrases retouchées.

Si vous le pouvez, essayez ce chemin sur votre téléphone Android, avant votre père : gardez le doigt sur l'icône Elenchos, touchez ⓘ, puis Notifications. Dites-moi si vous y arrivez. La version d'Android des deux téléphones me sert aussi, si vous la connaissez.

**La déconnexion, deux choix faits pour vous**

« Me déconnecter » arrête le jeu partout sur le téléphone, dans l'icône comme dans Chrome.

Si le jeu se déconnecte tout seul, il revient aussi à l'accueil partout. Sans cela, une autre fenêtre jouerait sans message de 18h, et rien ne le dirait. On se reconnecte avec Google et on retrouve tout. Cela ne devrait presque jamais arriver. Vous pouvez me demander de revenir dessus.

**Ce qui reste**

- Le serveur sait maintenant couper le jeu par un lien, en cas de fuite. Ce lien n'existe pas encore : je vous le proposerai à part. D'ici là, on coupe comme avant, avec moi.
- Le même défaut de demandes sans fin reste sur deux écrans, la création du compte et « Rejoindre », quand le serveur ne répond pas. Il est déjà en ligne ; il sera corrigé dans une prochaine version.
- Sur iPhone, les écrans ne changent pas avant une nouvelle version de l'application.

**Le moment**

Jamais de 17h30 à 18h30, ni pendant une relecture d'Apple, ni quand quelqu'un joue dans Chrome. Aujourd'hui, je l'envoie donc avant 16h45, pour que l'installation et votre contrôle finissent avant 17h30, ou après 18h30. Je vous poserai la question du moment quand vous aurez lu.

**Votre contrôle**

Après l'installation, un contrôle vous attend dans Scalingo, onglet Logs, comme le 23 décembre. Je vous envoie ses gestes avec mon message d'envoi.

Dites-moi quand vous avez lu.

---

*Renvois.* Annonce avant la mise en ligne, avec tout ce qu'elle contient : D-102 point 2, D-124 point 2. La phrase de l'icône : D-118 point 6 c, D-124 point 1. La déconnexion : D-109 (premier choix), D-113 point 8 (second). Les curseurs : D-106. Le lien de coupure : D-101 point 2. Le moment : D-100 point 3, D-102 point 2, D-124 point 2. Le contrôle : `docs/etape-6/sortie/note-mise-en-ligne.md`, « Le contrôle après chaque mise en ligne » et « Cette mise en ligne (intégration 1) ». En ligne aujourd'hui : `38fffe7`. Part : `4b35d26` (fusion de `ec8e005`, intégration 1).

---

# Hors message

*Rédigé par UX ; v4 de l'orchestrateur, après le Vérificateur (`rapports/annonce-chrome-24-verificateur.md`, OK avec corrections : 1 à 9 faites ; le contrôle part avec le message d'envoi, `controle-chrome-24.md`, mot pour mot du Vérificateur, correction 2) ; v3, après Cohérence (`rapports/annonce-chrome-24-coherence.md`, corrections 1 à 7 faites ; le contrôle passe par l'onglet Logs, déjà suivi par le porteur le 23 décembre avec `porte-web-allumer.md`, la ligne PowerShell de la note restant le repli) ; v2 : le moment (« aujourd'hui, avant 17h30 », la note jointe), et le contrôle réécrit pour ne plus supposer le guide « Le lien pour couper le jeu » ni un message « c'est en ligne » que l'équipe ne peut pas vérifier. Ni Cohérence ni le Vérificateur ne l'ont relu : le circuit reste à faire avant l'envoi.*

## Longueur

- **Corps : 395 mots** au compte de `wc -w` (du « Elle part » au « Dites-moi quand vous avez lu. », titre et renvois exclus, guillemets et puces retirés). 410 si l'on compte à part les mots élidés (« l'écran », « d'Apple »).
- **La cible de 350 n'est pas tenue.** Je n'y arrive pas sans perdre un point que le brief rend obligatoire : sept changements visibles, la phrase de l'icône et ses limites, les deux choix de la déconnexion, deux restes, le moment et sa question, quatre gestes.
- Déjà retirés du premier jet (624 mots), et gardés ici pour l'orchestrateur :
  - « Une page déjà ouverte garde l'ancienne version jusqu'à ce qu'on la recharge. » (note, « Les pages déjà ouvertes »). À remettre en premier si la place le permet : c'est le seul fait de la note qui touche le père après la mise en ligne.
  - « Pendant l'installation, une page qui s'ouvre peut ne pas s'afficher : la recharger suffit. » (note, « Le moment »).
  - « Il vérifie que l'ancienne version n'a pas redémarré après la nouvelle. Sinon, la coupure ne marcherait pas le jour venu. » (note, « La règle »).
  - « Le lien pour couper reste à fabriquer. D'ici là, on coupe comme avant, avec moi. » Le lien est dit au contrôle ; la façon de couper aujourd'hui est dans la page « si les données fuient ».
  - La phrase même de l'icône (« garde le doigt sur l'icône Elenchos, touche ⓘ, puis Notifications »), et « Elle parlait d'une barre d'adresse que cette fenêtre n'a pas. ».
  - Les deux phrases retouchées, nommées : la ligne au-dessus du bouton du message, et « Les prochains textes en ajouteront d'autres. ».
- Si l'orchestrateur doit encore couper : « Avant, un cas rare y échappait. » (6 mots), puis « dans l'icône comme dans Chrome » (6 mots). Ne pas couper : la limite d'Android 12, « Personne ne l'a encore vue sur un téléphone », la seconde boucle, la question du moment.

## Vérification de la version

- `jeu/` est identique à `8483413` (dernier tour relu), à `ec8e005` et à `4b35d26` : `git diff --stat 8483413 ec8e005 -- jeu` et `git diff --stat ec8e005 4b35d26 -- jeu` sont vides.
- `git log 38fffe7..4b35d26 -- jeu` : 116 commits ; `git diff --stat` : 63 fichiers. Y entre aussi le dessin des curseurs (`bec0ea2`, `89bf4dd`, fusion `f370b1e`), absent de `38fffe7` (vérifié par `git merge-base --is-ancestor`). L'intégration du 24 (`b190481`) et les constats du 24 (`12276fd`) sont déjà en ligne.

## Sources, point par point

1. **La boucle corrigée.** Commit `f62e1f7`. Dans `jeu/public/ecrans/entree.js` à `4b35d26` : `etapeChangee` l. 272, `refusDuChargement` l. 281-285, appelée l. 340 (texte) et l. 359 (bilan), l'écran « Réessayer » `dessinerARecharger` l. 916-921. À `38fffe7`, l. 200 et 216 : `if (!r.reponse.ok) { await relire(g); return; }`, la boucle. Rapports : `integration1-tour7-revue-code.md`, constat 1 (sonde B : 182 refus et 182 états relus en 2 s) ; `integration1-tour8-construit.md`, constat 1 ; `integration1-tour8-revue-code.md` : « La boucle du texte suivant et du bilan est finie. »
   - Non vérifié : contre le vrai serveur ; tout a tourné contre le faux. Elle touchait aussi un joueur inscrit qui relève le défi d'un autre cercle : « les trois premiers textes » le couvre, puisque ce défi a les mêmes trois textes.
2. **L'effacement raté.** Commits `9f85f79`, `24712ad`, `cc6ae44`, `8eeddb9`, `19c61c1`. Mots : `jeu/public/textes/reglages.js` l. 127-135 (« Rien n'a été effacé. », « On ne sait pas si c'est effacé. ») ; `jeu/public/textes/compte.js` l. 113-120 (« Rien n'a été effacé. », « C'est effacé, ou ça le sera. »). Avant : à `38fffe7`, `ecrans/reglages.js` l. 292, un refus faute de session ramenait à l'accueil sans un mot. Rapport : `tout-effacer-session-morte.md`, partie 2 (« un effacement raté finit sur l'accueil, qui ressemble à « c'est fini » »). « Un effacement » couvre « Tout effacer » et « Effacer mes réponses ».
3. **La phrase depuis l'icône.** Commit `5c16382`. Voir la partie « D-118 et D-124 ».
4. **Le bouton qui revient.** Commit `5c16382` : `rendreLeBoutonDuMessage`, `jeu/public/ecrans/repondre.js` l. 368, appelé par `jeu/public/app.js` l. 545 sur une réponse « à demander ». Avant : l'explication sans bouton, « une impasse » (commentaire, l. 364-367).
5. **Les curseurs.** `jeu/public/composants.js` : `densite` l. 277, `curseur` l. 295 (la bande, plus de perle). D-106 point 5 : « Dans Chrome, le dessin change dès la mise en ligne du serveur qui le porte. » Revue de l'intégration 1, tableau de `jeu/public/` : « Se voit dans l'application ? Oui ».
6. **Rejoindre.** Commit `a951261`, dont le message dit : « Le joueur qui vient d'entrer lisait « Tu es déjà dans Famille… » au lieu d'Aujourd'hui. Présent depuis 06552a0. » `06552a0` est dans `38fffe7` (vérifié). À `4b35d26`, `ecrans/compte.js` l. 463-468 : `finirRejoindre` oublie le lien ; à `38fffe7`, l. 412-416, non. Voisins : `d46a745` (lien rouvert après un défi fini ailleurs), `83bb407`.
7. **La coupure.** `jeu/src/base/migrations/0013-coupure.sql` ; `jeu/src/serveur/coupure.ts` ; `jeu/src/serveur/serveur.ts` l. 427-433 (503 en texte nu, jeu coupé). Le lien n'existe pas encore : note, « Le lien de coupure n'existe pas encore ».
   - Lu dans le code, non joué : `jeu/public/client.js` l. 137-142 tient une réponse qui n'est pas la nôtre pour « injoignable ». Un jeu coupé montrerait donc « Elenchos ne répond pas pour l'instant. » sur la plupart des écrans. Retiré du corps pour la longueur.
8. **Ce qui ne se voit pas, ou à peine.** Les courses de liens touchés deux fois et de réponses tardives (`2b95f44`, `5dba72f`, `9620db8`, `f3bb747`, `5713f5d`, `bc9b243`, `c6e9cee`, `6f0f2dd`, `83544f7`) ; la main donnée au bon titre pour la lecture d'écran (`e281934`, `8483413`, `d607439`) ; le message d'arrivée qui revoit la coupure (`d6d48b6`) ; les gardes du chevauchement (`7b5014b`, `971ce64`) ; le « ? » qui ne passe plus seul à la ligne (`80e67e8`) ; les tests et la passe WebKit.
   - Les deux phrases retouchées : `jeu/web/textes-web.js` l. 67, « Pas de relance. Ton téléphone va te demander ton accord. », sans « Chaque soir à 18h, un message : la révélation t'attend. » devant (D-116 point 2 g ; le repli sans « te » défait par `be851a8`) ; et `jeu/public/ecrans/moi.js` l. 69 et la règle qui suit : « Les prochains textes en ajouteront d'autres. » ne reste que tant que Moi montre les trois curseurs de l'entrée (D-106 point 2). Dans cette version, la première phrase est **au-dessus** du bouton (`blocMessage`, l. 376 : titre, phrase, bouton), pas dessous comme dans le lot A.
9. **« Me déconnecter » partout.** Commits `d80f6d8` (D-109 point 3), `d4fd96c`, `7d2ea61`. `app.js` : `oublierJeton({ toutLeNavigateur })`, `auPremierPlan` l. 600, `suivreLaDeconnexion` l. 614, l'écoute du stockage l. 520 ; `jeu/web/natif-web.js` : `navigateurDeconnecte` l. 184, `surJetonRetire` l. 199. « Avant, un cas rare y échappait » : D-109 point 1 (« une page qui tient une autre session reste connectée »).
   - Non vérifié sur un vrai Chrome Android (D-113 point 6). Une page ouverte avant la mise en ligne ne suit pas avant d'être rechargée (note, « Les pages déjà ouvertes »).
10. **Le second choix (D-113).** Voir « La ligne de D-113 point 8, relue ».
11. **La seconde boucle.** `integration1-tour8-revue-code.md`, constat 1 : `ecrans/compte.js` l. 224 et 234-237 (l'écran du compte, après le bilan), l. 453 et 652-654 (Rejoindre) ; 571, 439 et 543 demandes en 2 s ; « Elle est identique dans la version en ligne (`38fffe7`) » (l. 197, 208, 406, 587 : vérifié) ; « La boucle s'arrête dès que le serveur répond ». « Sa correction viendra avec une prochaine version » vient du brief : aucun rapport lu ne le dit.
    - Lu dans le code, non joué : le jeu coupé répond 503 en texte nu (`serveur.ts` l. 433), que `client.js` lit comme un serveur muet. Pendant une coupure, cette boucle partirait donc aussi sur ces deux écrans, contre notre serveur. La revue ne le dit que pour la page 503 de l'hébergeur. À faire confirmer par Front-end. Le corps dit « quand le serveur ne répond pas », ce qu'un joueur voit dans les deux cas.
12. **L'iPhone.** Note, « Aucune nouvelle version de l'application iPhone n'est obligatoire » ; revue de l'intégration 1 : « L'ancienne application continue de marcher avec le nouveau serveur. »
13. **Le moment.** D-124 point 2, D-102 point 2, D-100 point 3 ; note, « Le moment ». **Aucun envoi à Apple en cours n'est inscrit de D-115 à D-124.** J'y ai cherché « relecture d'Apple », « envoi à Apple », « chez Apple » et « TestFlight » : je n'y trouve que des conditions « avant l'envoi à Apple », et D-119 : « Rien ne part chez Apple ». D-110 point 3 laisse au porteur le moment de l'envoi. Lui seul le sait : d'où la question. « Ce matin » vient du brief.
14. **Le contrôle.** Note, « Le contrôle après chaque mise en ligne », gestes 1, 3 et 4 ; « Quand : l'installation finie, attendez cinq minutes » ; le bouton Restart, « Le geste qui répare ». Le geste 2 ne s'applique pas : « Le lien de coupure, dès qu'il existe » et « Le lien de coupure n'existe pas encore » (note). La commande n'est pas recopiée. Les cas de repli (`--lines 5000`, la ligne « repli », le filtre qui ne trie pas) restent dans la note, au geste 1. La connexion renvoie, par la note, aux gestes 1 et 2 de `lien-coupure.md` : le porteur y tape lui-même son e-mail, son mot de passe et son code, dans sa fenêtre. Le corps ne lui demande que la ligne du journal, qui ne porte aucun secret (exemple de la note : `{"evenement":"coupure","erreur":"42501"}`). « refaites le contrôle » (étape 3) reprend le geste 3 de la note : attendre cinq minutes, puis refaire le geste 1.

## D-118 et D-124 : la phrase part-elle ?

- **Oui.** D-124 vise « la phrase corrigée du message de 18h refusé, depuis l'icône (D-118, phrases de Chrome) ». C'est celle de D-118 point 6 c, construite à l'intégration 1, commit `5c16382`.
  - `jeu/web/textes-web.js` l. 69, `message.refuseIcone` : « Pas de message, c'est noté. Ouvre Elenchos après 18h pour la révélation. Pour changer d'avis : garde le doigt sur l'icône Elenchos, touche ⓘ, puis Notifications. » ; l. 71, `message.rienAfficheIcone`.
  - Elle est choisie par `phrasesDuMessage`, `jeu/public/ecrans/repondre.js` l. 346, d'après `depuisLIcone` (`natif-web.js` l. 576, `display-mode: standalone`), jamais d'après l'icône posée.
  - Elle se pose à trois endroits : l'écran d'attente (`blocMessage`, l. 376), les Réglages (`ecrans/reglages.js` l. 485) et la ligne des 5 secondes (`app.js` l. 539).
  - Elle est dans `4b35d26`, mot pour mot, et a passé les revues des tours suivants (`integration1-corrections-revue-code.md` à `integration1-tour8-revue-code.md`).
- **Ce qui manque, dit franchement :**
  - la forme courte des Réglages, D-118 point 6 b (`WEB.reglages.messageRefuseIcone`, « Pas de message de 18h. Pour changer d'avis : garde le doigt sur l'icône Elenchos, touche ⓘ, puis Notifications. »). Elle n'est pas dans cette version : `git grep messageRefuseIcone 4b35d26` ne trouve rien. Elle viendra avec les Réglages réorganisés du lot 7. D'ici là, les Réglages montrent la phrase longue, corrigée elle aussi, en taille normale ;
  - rien pour Android 10 à 12, où la phrase reste fausse d'après le code de Chrome (D-118 point 6 c, D-124 point 1). Les deux versions d'Android ne sont pas connues ;
  - `message.redonner` (« Avec l'icône, il faut redonner ton accord. ») n'est pas construit : il attend l'essai 3 (D-118 point 6 c) ;
  - personne ne l'a vue sur un téléphone. Le signe ⓘ n'est pas dans la police du jeu : Chromium le dessine avec une police du système (`integration1-corrections-construit.md`). Sur un téléphone, non vérifié.
- **Non repris dans le corps.** D-124 point 2 recommande encore l'essai sur le téléphone Android du porteur, avec le compte de test, avant son père. Il dit aussi les deux nombres utiles. Le brief veut que rien de plus ne soit demandé : ce n'est pas dans le message. L'orchestrateur peut l'ajouter en une ligne, s'il le juge dû.

## La ligne de D-113 point 8, relue

**Telle qu'au journal :** « Un autre choix pour le jeu dans Chrome. Il arrivera avec une prochaine mise à jour. Si le jeu se déconnecte tout seul, il se ferme partout sur le téléphone : dans l'icône et dans Chrome. On se reconnecte avec Google et on retrouve tout. Cela ne devrait presque jamais arriver. Vous pouvez me demander de revenir dessus. »

**Note de clarté : 6/10.** Courte et honnête, mais une phrase est devenue fausse, et un verbe fait imaginer autre chose que ce qui arrive.

**Ce que je change, et pourquoi :**
1. « Il arrivera avec une prochaine mise à jour. » est faux aujourd'hui : le choix part avec cette version. La phrase part ; le titre de la partie dit qu'il s'agit de cette version.
2. « Un autre choix » suppose que le porteur a lu la ligne de D-109 point 4 (« J'ai fait un choix pour le jeu de votre père… »). Rien ne dit qu'elle est partie. Le premier choix est donc redit juste avant, en deux phrases, sous un titre commun : « La déconnexion, deux choix faits pour vous ». « Autre » devient « aussi », qui renvoie à ce premier choix. Cela tient aussi la consigne du brief : dire ce qui se passe à la déconnexion.
3. « il se ferme » fait croire que l'application se ferme. Ce qui arrive : la fenêtre revient à l'accueil, qui propose de se reconnecter (`suivreLaDeconnexion` : « l'écran d'attente, puis l'accueil »). Remplacé par « il revient aussi à l'accueil ».
4. « dans l'icône et dans Chrome » passe dans la phrase du premier choix ; « partout » le reprend.
5. Ajoutée, une phrase, la raison (D-113 point 3) : « Sans cela, une autre fenêtre jouerait sans message de 18h, et rien ne le dirait. » Le porteur peut revenir sur ce choix : sans la raison, il ne peut pas en juger.
6. Gardés tels quels : « On se reconnecte avec Google et on retrouve tout. », « Cela ne devrait presque jamais arriver. » (un raisonnement, pas une mesure : D-113 point 5) et « Vous pouvez me demander de revenir dessus. ».

**Version proposée (celle du corps) :** « Si le jeu se déconnecte tout seul, il revient aussi à l'accueil partout. Sans cela, une autre fenêtre jouerait sans message de 18h, et rien ne le dirait. On se reconnecte avec Google et on retrouve tout. Cela ne devrait presque jamais arriver. Vous pouvez me demander de revenir dessus. » Elle se lit après la phrase du premier choix. Si l'orchestrateur la veut seule : « Un choix fait pour vous, dans cette version : si le jeu se déconnecte tout seul, sans « Me déconnecter », il revient à l'accueil partout sur le téléphone, dans l'icône comme dans Chrome. » Puis les quatre mêmes phrases.

**Le comportement est dans `4b35d26` :**
- la page dont la session est morte efface son jeton s'il est celui que range le navigateur, puis retire l'abonnement et la marque : `app.js`, `retirerApresDisparition(web, jetons, morte)`, l. 572 (commits `caf4a37`, `fbc5880`) ;
- les autres pages quittent leur session et montrent l'accueil, à leur retour au premier plan (`auPremierPlan`, l. 600, par `navigateurDeconnecte`) ou dès qu'elles entendent le changement (l. 520, `surJetonRetire`). Elles la ferment au serveur (`suivreLaDeconnexion`, l. 614, `POST /api/deconnexion`) ;
- la règle est écrite dans `jeu/CONTRAT.md`, C6, avec le renvoi à D-113 (`60c8350`, `17e273d`) ;
- revue de l'intégration 1 : « La règle de D-113 est dans le code et dans C6 du contrat, et les tests la tiennent » ; contre-épreuves : 4 échecs, puis 2.
- **Limite de « partout »** (D-113 point 1). Si, de deux connexions séparées, la plus ancienne meurt seule, sa page n'efface pas le jeton de l'autre. Cette autre page reste dans le jeu, avec sa session vivante : c'est voulu. Le cas est plus rare encore. La phrase reste juste pour ce que le porteur peut rencontrer.
- Vu dans Chromium seulement, jamais sur un vrai Chrome Android (D-113 point 6).

## Ce que je n'ai pas pu vérifier

- Que la note « Mise en ligne » et le guide « Le lien pour couper le jeu » (ses gestes 1 et 2 : la connexion) ont été envoyés au porteur. Le corps y renvoie ; s'il ne les a pas, ils partent avec le message. `integration1-corrections-construit.md` posait déjà la question : « Est-elle envoyée au porteur ? »
- Que l'équipe peut voir, de son côté, que la version est en ligne (« mon message « c'est en ligne » »). La note dit que l'équipe n'a pas accès à Scalingo. Si l'orchestrateur ne peut pas le voir, la phrase devient : « Faites-le cinq minutes après la fin de l'installation chez Scalingo (onglet Deployments, voir la note). »
- Que la ligne de D-109 point 4 est partie au porteur.
- Que la correction de la seconde boucle est en cours : repris du brief.
- Que le père a posé l'icône, ou joue en ce moment.
- Les mots des écrans de Scalingo (marqués ▲ dans la note) et le filtre de la commande, jamais essayé (note).
- Rien n'a été vu sur un vrai téléphone, dans WebKit ni chez Scalingo (toutes les revues le disent).
- La règle 3 de la note (« Une fabrication ratée doit bloquer l'installation : à vérifier ») n'est pas dans le message, puisque le brief limite le contrôle au geste 1. Elle reste à vérifier un jour de fabrication ratée.

## Décisions antérieures touchées

Aucune. La ligne de D-113 point 8 est réécrite, comme ce point le demande (« mots à relire par UX »). Son fond ne change pas, sauf « Il arrivera avec une prochaine mise à jour », devenu faux. Si l'orchestrateur garde la nouvelle lettre, il l'inscrit au journal.

## Limites et doutes

- Lus en entier : `ux.md`, `CLAUDE.md`, la note de mise en ligne, et les rapports de l'intégration 1 des tours 1, 2, 7 et 8, avec leurs revues. Tours 3 à 6 : leur « En bref » et leurs commits seulement.
- Lu dans le journal : l'en-tête, D-082, D-094 à D-114, D-116 point 2 g, D-117 point 2 a, D-118 points 6 et 8, D-119 (le début et le point 2), D-121 à D-124. Je n'ai lu ni le reste du journal, ni `projet.md`, ni `vision.md` : c'est un écart au socle d'UX, dit ici.
- À voir avec le porteur : reconnaît-il « la création du compte » et « Rejoindre » comme deux écrans qu'il a vus ? « deux phrases retouchées » lui suffit-il, ou veut-il les lire ?
