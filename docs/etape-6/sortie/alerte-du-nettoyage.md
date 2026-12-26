# L'alerte du nettoyage : la poser, l'essayer

*À jour pour la version en ligne depuis le 25 décembre 2026, et pour celles du dimanche 27 et du lundi 28 : les écrans et les lignes du journal de ce guide n'y changent pas.*

**Le lundi 28 décembre au matin, vous posez aussi avec ce guide un second réglage : la version minimale.** Il se pose dans la même liste, au geste 4 bis de la partie 2. Le redémarrage du geste 5 vaut pour les deux : un seul suffit. Les mêmes heures valent pour lui. Il a une condition : la version 25 de l'application installée sur votre iPhone. Si elle ne l'est pas encore ce matin-là, posez l'alerte seule, et la version minimale le premier matin où la 25, ou une version plus récente, est installée. Ce qu'il change, et comment revenir en arrière : partie « La version minimale », à la fin. Ce lundi, si une mise en ligne part le matin, faites ce guide après son contrôle : le serveur redémarre alors deux fois, et le redémarrage du geste 5 est le second. Si vous nous demandez d'attendre le lundi 18h30 pour elle, faites ce guide le matin comme prévu.

Chaque nuit, le jeu fait son nettoyage : il efface ce qui a fait son temps. Un jour où ce nettoyage n'est pas passé, le serveur vous envoie un message, à vous seul. Pour reconnaître votre compte, il lit un réglage que vous posez chez Scalingo : l'instant exact où votre compte a été créé.

Ce réglage n'est pas un secret. Il ne va pourtant qu'à Scalingo : ni à nous, ni ailleurs.

**Quand.** La version qui porte l'alerte est en ligne depuis le 25 décembre au soir. Un matin, vous posez le réglage. Le soir même, après 18h30, vous l'essayez.
- Le réglage ne compte qu'après un redémarrage du serveur.
- Un redémarrage peut retarder d'une minute ou deux le message de 18h de vos proches.
- Donc jamais entre 17h30 et 18h30. Ni pendant la relecture d'Apple : entre l'envoi à Apple et sa réponse, on ne change aucun réglage.

**Ce que ça coûte.** Les deux réglages, et la page du contrôle (partie 2, geste 6 bis) : 0 €. Chaque lancement de l'essai est une commande ponctuelle chez Scalingo, comme celle du lien de coupure. Un lancement refusé compte aussi.
- Pendant la période gratuite de Scalingo, jusque vers le 20 janvier 2027 : 0 €.
- Ensuite, Scalingo la facture à la minute : environ 0,0004 € la minute, TVA comprise. Un essai de quelques minutes coûte moins d'un centime.
- Au pire, si la commande reste bloquée, Scalingo l'arrête d'office au bout d'une heure : environ 2 centimes.

Ne lancez pas l'essai avant de nous avoir écrit votre accord : nous vous le demanderons à part.

**Ce que vous ne faites jamais.**
- Nous envoyer la valeur du réglage.
- Envoyer le fichier de vos données, à nous ou à quiconque.
- Envoyer une capture de ce fichier, ou de l'onglet **Environment** ▲ de Scalingo.
- Coller ce fichier dans un assistant d'intelligence artificielle, même pour trouver la ligne.

Ce fichier contient vos réponses au jeu, donc vos opinions.

---

**Le signe ▲** marque un mot d'écran que l'équipe n'a pas pu vérifier, chez Scalingo ou sur l'iPhone. Si votre écran dit autre chose au même endroit, suivez l'écran. S'il n'y a rien de ressemblant, arrêtez-vous et écrivez-nous en quelques mots ce que vous voyez. Sans capture, et sans la valeur.

## 1. Le matin, sur votre iPhone : lire la valeur

Gardez votre PC à côté : vous y recopierez la valeur, à la partie 2.

1. Dans Elenchos, touchez Moi, puis Réglages, puis « Emporter mes données ». Si cette ligne n'y est pas, touchez d'abord « Tes données ». Touchez ensuite « Préparer le fichier ».
2. La feuille de partage de l'iPhone s'ouvre ▲. Touchez « Enregistrer dans Fichiers » ▲, choisissez « Sur mon iPhone » ▲, puis « Enregistrer » ▲. Ne touchez aucune autre voie : ni Messages, ni Mail, ni AirDrop.
3. Ouvrez l'app Fichiers ▲, puis le fichier dont le nom commence par `elenchos-mes-donnees-`. Son texte s'affiche ▲.
4. Le fichier commence par un long texte d'explication. Juste après, trouvez `"compte"`. Sous lui, après la ligne de votre pseudo, vient la ligne qui commence par `"cree_le"`. Elle ressemble à cet exemple inventé :
   ```
   "cree_le": "2026-10-16T17:42:13.512Z",
   ```
   La valeur est entre les deux guillemets : 24 signes, qui finissent par `Z`. La virgule qui suit n'en fait pas partie.
   - Ne la confondez pas avec `"prepare_le"`, tout en haut. Elle a la même forme, mais c'est l'heure du fichier.
   - Si le texte du fichier ne s'affiche pas, arrêtez-vous. Écrivez-nous : « Le fichier ne s'ouvre pas. »

## 2. Le matin, sur votre PC : poser le réglage

1. Tapez à la main `https://dashboard.scalingo.com`, connectez-vous, puis ouvrez votre application `elenchos`. Ouvrez l'onglet **Environment** ▲.
2. Cliquez sur le bouton qui ajoute un réglage (« Add variable », ou un « + » ▲). Deux cases apparaissent : le nom et la valeur.
3. Nom : `ALERTE_PORTEUR`. Valeur : recopiez les 24 signes lus sur l'iPhone, sans les guillemets ni la virgule. Avec la virgule, le serveur ne lit pas la valeur : le geste 6 et l'essai vous le diraient. Validez, puis enregistrez si Scalingo vous le demande.
   - Dans la même liste, cherchez un réglage nommé `COMPTE_PORTEUR`. S'il y est, supprimez-le : il ne sert plus. Ne nous écrivez jamais sa valeur.
4. Relisez la valeur signe par signe, face à l'iPhone. Un seul signe faux, et l'alerte ne trouve pas votre compte.

4 bis. **Le lundi 28, ou le premier matin où la version 25, ou une version plus récente, est sur votre iPhone : la version minimale.** Les autres matins, sautez ce geste.
   - D'abord, sur votre iPhone, ouvrez **TestFlight**, puis touchez **Elenchos** ▲. La version s'affiche sous la forme `1.0 (N)` ▲. N doit valoir 25 ou plus, et le bouton dire « Ouvrir » ▲ : la version 25 est alors installée.
   - Sinon, sautez ce geste et le geste 6 bis. Écrivez-nous « TestFlight : », suivi du numéro et du mot du bouton. Lisez ensuite « Si la version 25 n'est pas sur votre iPhone », à la fin.
   - Dans la liste de **Environment** ▲, trouvez `FABRICATION_MINIMALE`. Sa valeur est sans doute `0`. Si elle vaut déjà `25`, n'y touchez pas : passez au geste 5.
   - Changez sa valeur, par le bouton qui modifie sa ligne (un crayon ▲) : `25`. Deux chiffres, rien d'autre : ni espace, ni « 1.0 », ni parenthèses. Validez, puis enregistrez si Scalingo vous le demande.
   - S'il n'est pas dans la liste, ajoutez-le comme au geste 2 : nom `FABRICATION_MINIMALE`, valeur `25`.
   - Ce n'est pas un secret. Ne touchez à aucun autre réglage.
   - Ne redémarrez pas encore : le geste 5 redémarre le serveur pour les deux réglages. Si vous savez que votre père joue dans Chrome en ce moment, attendez qu'il ait fini avant le geste 5.

5. Cliquez sur le bouton **Restart** de l'application ▲. Le serveur ne lit ses réglages qu'en démarrant : enregistrer ne suffit pas. Si Scalingo redémarre de lui-même, laissez-le faire.
6. Attendez deux minutes, puis ouvrez l'onglet **Logs** ▲. Chaque ligne commence par son heure ▲.
   - Cherchez d'abord dans la page (Ctrl+F) `"pret"`, guillemets compris. La ligne trouvée la plus basse doit dater d'après votre redémarrage. Sinon, attendez une minute et cherchez de nouveau. Toujours rien après cinq minutes : écrivez-nous « Pas de pret après le redémarrage. »
   - Cherchez ensuite `ALERTE_PORTEUR`. Le serveur écrit ses lignes de démarrage à la suite, et `"pret"` vient à la fin. Regardez donc juste au-dessus de cette ligne `"pret"`, à la même minute : aucune ne doit contenir `ALERTE_PORTEUR`.
   - Une ligne plus ancienne le contient peut-être, avec « reglages incomplets ». Elle date d'avant votre réglage : c'est normal.
   - Une ligne écrite après le redémarrage le contient : le serveur ne lit pas votre réglage. Corrigez son nom ou sa valeur dans **Environment** ▲, puis refaites les gestes 4 à 6.
   - Si vous ne nous avez pas encore écrit « Clés Apple nommées », cherchez enfin `APPLE_ID_CLE_CONNEXION`, puis `APPLE_CLE_CONNEXION`. Ce sont deux noms de réglage d'Apple, pas des secrets. Regardez les mêmes lignes : juste au-dessus de la ligne `"pret"`, à la même minute.
   - Écrivez-nous seulement « Clés Apple nommées : oui » si l'une de ces lignes contient l'un des deux noms, ou « Clés Apple nommées : non » sinon. Rien d'autre de la ligne. Ne touchez pas à ces deux réglages.
   - Si vous avez posé ou trouvé `25` au geste 4 bis, cherchez aussi `FABRICATION_MINIMALE`, dans les mêmes lignes. Aucune ne doit le contenir.
   - Une ligne écrite après le redémarrage le contient : le serveur ne lit pas la valeur. Il laisse alors jouer toutes les versions, comme avant : rien n'est cassé. Corrigez la valeur dans **Environment** ▲, `25` exactement, puis refaites les gestes 5 et 6. Si la ligne revient après cette seconde fois, arrêtez-vous : écrivez-nous seulement « Version minimale nommée : oui », puis faites « Revenir en arrière », plus bas.
   - Une fois ces lignes justes, écrivez-nous seulement « Version minimale nommée : non ».

6 bis. **Si vous avez posé ou trouvé `25` au geste 4 bis : deux contrôles** (2 minutes).
   - **Sur votre PC.** Dans un nouvel onglet, tapez `https://elenchos.osc-fr1.scalingo.io/api/etat`. Si votre application Scalingo porte un autre nom, remplacez « elenchos » par ce nom. La page montre une ligne de texte ▲, qui commence par `{"ok":false,"fabricationMinimale":`. Le nombre qui suit doit être `25`. Si votre navigateur range ce texte en tableau ▲, cherchez la ligne `fabricationMinimale`.
     - Les mots `false` et `origine_refusee` sont normaux : le serveur ne répond pas à une adresse tapée à la main, mais il donne quand même sa version minimale. Rien d'autre sur cette page ne vous concerne.
     - Vous lisez `0` : l'ancien serveur répond peut-être encore. Attendez une minute, puis rechargez la page (F5). Toujours `0` au bout de cinq minutes : regardez dans **Environment** ▲ si la valeur est bien `25`. Si elle ne l'est pas, corrigez-la, puis refaites les gestes 5, 6 et 6 bis. Si elle l'est, écrivez-nous « Version minimale à 0 après le redémarrage. »
     - Vous lisez un autre nombre : corrigez la valeur dans **Environment** ▲, `25` exactement, puis refaites les gestes 5, 6 et 6 bis.
     - La page montre autre chose : écrivez-nous seulement « La page ne montre pas la ligne attendue. » Sans capture.
   - **Sur votre iPhone.** Quittez Elenchos vers l'écran d'accueil, puis rouvrez-le. Le jeu doit s'afficher comme d'habitude.
     - S'il affiche « Une nouvelle version t’attend », revenez tout de suite en arrière (partie « La version minimale », à la fin). Puis écrivez-nous « iPhone bloqué ».
   - Si les deux vont bien, écrivez-nous seulement : « Version minimale lue : 25. iPhone : normal. »

7. Sur l'iPhone, effacez le fichier. Dans Fichiers, appuyez longuement dessus, puis touchez « Supprimer » ▲. Effacez-le ensuite dans « Supprimés récemment » ▲.

**Le lundi 28, ou le premier matin où la version 25, ou une version plus récente, est sur votre iPhone, votre message tient en une ligne**, avec vos vraies réponses. Par exemple : « Clés Apple nommées : non. Version minimale nommée : non. Version minimale lue : 25. iPhone : normal. » Ni capture, ni valeur d'`ALERTE_PORTEUR`.
- Le lundi, si ni la version 25 ni une plus récente n'est sur votre iPhone : à la place des mots de la version minimale, « TestFlight : », suivi du numéro et du mot du bouton (geste 4 bis).
- Le matin où vous posez la version minimale seule : sans la réponse sur les clés Apple, si vous nous l'avez déjà écrite.

## 3. Le soir, après 18h30 : l'essai

L'essai vous envoie le vrai message, comme un jour de panne. C'est de lui que parle le message, avec « sauf si c'est ton essai ». Il se lance entre 18h30 et minuit. Le soir de la vidéo pour Apple, faites-le en dernier, une fois revenu dans votre compte : le message va aux appareils de votre compte.

1. Sur votre PC, connectez-vous à Scalingo dans PowerShell. Si vous avez déjà fait le lien pour couper le jeu, suivez les gestes 1 et 2 de son guide. Sinon, suivez les gestes 3 à 6 du guide « Le lien pour la personne d'Apple » ; si l'outil de Scalingo n'est pas encore sur votre PC, commencez à son geste 1.
2. Tapez cette ligne, guillemets compris, puis Entrée :
   ```
   .\scalingo.exe --region osc-fr1 --app elenchos run "node outils/alerte-porteur.ts --essai"
   ```
   Quelques lignes de Scalingo défilent ▲. La dernière doit être « Essai envoyé à 1 appareil. »
   - Le nombre compte ceux de vos appareils pour lesquels l'envoi a été accepté.
   - Il dépasse 1 si vous les recevez aussi ailleurs, par exemple dans Chrome. Chacun doit alors recevoir le message.
3. Sur votre iPhone, le message arrive. Son titre est « Elenchos », son texte :
   > Le nettoyage du jeu n’est pas passé cette nuit, sauf si c’est ton essai. Écris à l’équipe dans la journée.

   C'est votre essai : rien à écrire dans votre registre.
4. Tapez `.\scalingo.exe logout`, puis Entrée. Fermez la fenêtre.

**Quand c'est fait**, écrivez-nous seulement : « Essai reçu. » Surtout pas la valeur.

**Refaites l'essai** dans deux cas, car l'alerte peut alors se taire sans que rien ne vous le dise :
- après un « Tout effacer » de votre compte. Votre nouveau compte aura un autre instant de création : refaites tout, depuis la partie 1 ;
- après une restauration, c'est-à-dire la base remise depuis une sauvegarde.

### Si l'essai bloque

- **« L’essai se lance après 18h30, heure de Paris, et avant minuit. Rien n’a été envoyé. »** Relancez la ligne entre 18h30 et minuit.
- **« Essai impossible : le réglage ALERTE_PORTEUR manque, ou ne se lit pas. Rien n’a été envoyé. »** Le nom du réglage est faux, ou la forme de la valeur.
- **« Essai impossible : aucun compte, ou plus d’un, n’a été créé à l’instant que donne ALERTE_PORTEUR. Rien n’a été envoyé. »** La valeur a la bonne forme, mais un signe est faux.
- Pour ces deux phrases : refaites les parties 1 et 2 un autre matin, en corrigeant le réglage déjà posé au lieu d'en ajouter un. Puis refaites l'essai le soir.
- **« Essai impossible : l’outil n’a pas reconnu Scalingo. Le réglage ALERTE_PORTEUR est bon. Rien n’a été envoyé. Écrivez à l’équipe : « Scalingo pas reconnu. » »** Le défaut est de notre côté : ne refaites pas votre réglage. Écrivez-nous « Scalingo pas reconnu. », comme le dit la phrase. Ne relancez pas l'essai avant notre réponse.
- **Une phrase qui commence par « Essai impossible : ce compte n’a aucun appareil », ou par « Essai manqué ».** Votre réglage est bon : ne le refaites pas. Écrivez-nous « Aucun appareil. » ou « Essai manqué. » Ne relancez pas l'essai avant notre réponse.
- **« Essai envoyé », mais rien sur l'iPhone au bout de dix minutes.** Écrivez-nous : « Essai envoyé, rien reçu. » Ne relancez pas l'essai avant notre réponse.
- **Toute autre phrase.** Recopiez-la-nous, à la main. Si elle contient une adresse, un mot de passe ou votre valeur, ne la recopiez pas : écrivez-nous seulement « une autre phrase ». Ne relancez pas l'essai avant notre réponse.

Ce que vous nous écrivez ne contient jamais la valeur, ni le fichier, ni une capture de l'un, de l'onglet **Environment** ▲, de l'onglet **Logs** ▲ ou de la page du contrôle (partie 2, geste 6 bis), ni mot de passe, ni code de connexion.

## Le jour d'un vrai message

Il part entre 9h et 17h30, une fois dans la journée. Il vous arrive même si vous avez coupé le message de 18h. Le toucher ouvre le jeu, qui n'en dit pas plus.

Est-ce un vrai message, ou votre essai ?
- Reçu entre 9h et 18h30 : c'est un vrai message. L'essai ne part qu'après 18h30.
- Reçu le soir ou la nuit, sans essai lancé ce soir-là : c'est un vrai message. Votre iPhone, éteint dans la journée, l'a reçu tard.
- Reçu tôt le matin, avant 9h, après un essai lancé la veille au soir : c'est cet essai, arrivé tard.

Le jeu réessaie seul jusqu'à 17h30. Si nous réparons avant, le nettoyage du jour passe : d'où « dans la journée ».

1. **Trouvez le mot.** Chez Scalingo, onglet **Logs** ▲, cherchez (Ctrl+F) `"menage","erreur"`. Dans le journal, le nettoyage s'appelle `menage`. Prenez la ligne trouvée la plus basse. Le mot est celui qui suit `"erreur":`, entre guillemets.
   - Exemple : dans `{"evenement":"menage","erreur":"ECONNREFUSED"}`, le mot est `ECONNREFUSED`.
   - Ne prenez pas une ligne qui contient aussi `cercles vides` : elle parle d'une autre panne, plus petite. Prenez la plus basse des autres.
   - L'alerte écrit aussi des lignes avec `"erreur"`, qui commencent par `{"evenement":"alerte"`. La recherche les laisse de côté : c'est voulu. Le mot à envoyer est celui de la ligne `menage`.
   - Si vous ne trouvez aucune ligne, le mot est « aucune ligne ».
2. **Notez la ligne du registre.** Votre registre, c'est la note datée que vous tenez chez vous pour les fuites. Écrivez-y cette ligne, avec la date et le mot :
   > (date) — Le nettoyage du jeu n'est pas passé. Mot envoyé à l'équipe : (le mot). Des données sont restées plus longtemps que prévu. Ce n'est pas une fuite : rien ne montre que quelqu'un a vu ce qui aurait dû partir.

   Ni nom, ni pseudo.
3. **Écrivez-nous, dans la journée, ce mot seul.** Ni capture, ni ligne entière.

Ensuite :
- Si le nettoyage passe plus tard ce jour-là, parce que nous avons réparé ou que le jeu a réessayé seul, gardez votre ligne telle quelle. N'en ajoutez pas : un jour de message, une ligne.
- Ne coupez pas le jeu pour ce message : coupé, il ne nettoie plus.
- Si le message revient le lendemain, la panne dure : refaites les trois gestes. Une ligne par jour de message : leur nombre dit la durée.
- Si un joueur vous dit avoir vu ce qui aurait dû partir, ce n'est plus seulement un retard. Suivez la page « Si les données fuient ».

## Ce que l'alerte ne voit pas

Dans cinq cas, le nettoyage n'est pas passé, ou pas en entier, et aucun message ne vous arrive :
- le serveur est arrêté, ou n'a plus de réseau ;
- le jeu est coupé toute la journée. L'essai, lui, part même jeu coupé : un essai réussi ne dit donc rien de ces jours-là ;
- la base de données ne répond pas de 9h à 17h30. Pendant ce temps, le jeu ne répond à personne : la panne se voit ;
- le service d'Apple ou celui de Google est en panne à la minute de l'envoi. Le message est perdu ; le suivant ne part que le lendemain, si le nettoyage échoue encore ;
- le nettoyage ne fait qu'une partie de son travail. Pour l'alerte, il est passé.

L'absence de message ne prouve donc pas que le nettoyage est passé.

## La version minimale (le lundi 28, ou le premier matin où la version 25, ou une plus récente, est sur votre iPhone)

**Ce que c'est.** Un nombre que le serveur lit en démarrant : la plus ancienne version de l'application qu'il laisse jouer. Son nom chez Scalingo : `FABRICATION_MINIMALE`. Aujourd'hui, sans doute `0` : toutes. Une fois le réglage posé, `25` : la 25 et les suivantes. Une version plus ancienne doit d'abord se mettre à jour. La 25 joue comme avant, et la suivante aussi : c'est elle que relira Apple. Chrome n'a rien à installer : sa page prend d'elle-même le nouveau nombre quand on la recharge.

**Pourquoi.** Dans la version 24, la page « Qui, durée, droits » dit encore que personne d'autre que vous ne voit votre portrait. C'est faux depuis le 25 décembre : votre cercle le voit. La 25 corrige ce texte. Dès qu'elle est sur votre iPhone, le serveur ne doit plus laisser jouer la 24.

**La condition.** La version 25, ou une plus grande, installée sur votre iPhone. Jamais avant : votre iPhone ne pourrait plus jouer.

**L'heure.** Le matin, avec le redémarrage de l'alerte, ou avec le sien si la 25 arrive plus tard (voir plus bas). Jamais entre 17h30 et 18h30. Ni pendant la relecture d'Apple : entre l'envoi et la réponse, on ne change aucun réglage.
- Et quand personne ne joue dans Chrome, à votre connaissance. Si vous savez que votre père est en train de jouer, attendez qu'il ait fini avant le redémarrage : sinon, un choix qu'il n'a pas encore envoyé serait à refaire.

**Si ni la version 25 ni une plus récente n'est sur votre iPhone le lundi 28.** Le lundi, posez l'alerte seule. La version minimale se pose le premier matin où la 25, ou une version plus récente, est installée, toujours avant l'envoi à Apple, avec son propre redémarrage. Ce matin-là, faites seulement les gestes 1, 4 bis, 5, 6 et 6 bis de la partie 2.
- Au geste 6, sautez les deux tirets des clés Apple si vous nous avez déjà écrit leur réponse.
- Votre message dit alors seulement : « Version minimale nommée : non. Version minimale lue : 25. iPhone : normal. »

**Ce que voit ensuite une application restée à la 24**, sur un iPhone ou un iPad. À sa prochaine ouverture, un seul écran, sans bouton :
> **Une nouvelle version t’attend**
>
> Pour continuer, mets à jour Elenchos depuis l’App Store. Tu ne perds rien de ce que tu as joué.

- Pour vous, la mise à jour vient de TestFlight, pas de l'App Store.
- Ce qui a été joué reste sur le serveur.
- Le message de 18h arrive toujours. Le toucher ouvre ce même écran.
- Sur un iPad, installez depuis TestFlight la version la plus récente avant de vous en servir.

**Ce que voit une page de Chrome restée ouverte**, celle de votre père par exemple. La prochaine fois qu'elle parle au serveur, en général quand on revient sur l'onglet, elle montre un seul écran :
> **Une nouvelle version t’attend**
>
> Pour continuer, recharge la page. Tu ne perds rien de ce que tu as joué.
>
> [Recharger la page]

- Un toucher sur « Recharger la page », et le jeu revient.
- Seule une page ouverte avant le redémarrage le montre, et une seule fois.
- Une réponse déjà envoyée est gardée. Un choix pas encore envoyé est à refaire.
- Pendant la minute du redémarrage, recharger peut ne pas suffire : il suffit de réessayer une minute plus tard.
- Rien à faire de votre côté. Si votre père vous en parle, ce toucher suffit.

**Revenir en arrière.** Dans trois cas seulement : votre iPhone montre « Une nouvelle version t’attend » alors que la page du geste 6 bis lit `25` ; le geste 6 vous y envoie ; ou nous vous le demandons. Jamais entre 17h30 et 18h30, ni pendant la relecture d'Apple.
1. Chez Scalingo, onglet **Environment** ▲ : la valeur de `FABRICATION_MINIMALE` redevient `0`. Ne touchez pas à `ALERTE_PORTEUR`.
2. Cliquez sur **Restart** ▲. Deux minutes plus tard, dans **Logs** ▲, la ligne `"pret"` la plus basse date d'après ce redémarrage.
3. La page du geste 6 bis lit `0`.
4. Sur votre iPhone, quittez Elenchos, puis rouvrez-le : le jeu revient. Rien n'est perdu.
5. Écrivez-nous seulement « Version minimale remise à 0. » La 24 joue alors de nouveau : nous vous disons la suite avant l'envoi à Apple.

Chrome ne voit rien de ce retour : ses pages continuent de jouer, sans rien recharger.

---

## Renvois

*Pour l'équipe, à ne pas coller.*

- **Le message et son principe** : D-125 point 2 ; D-126 point 8 (a, le texte ; b, les conditions de Juridique ; c, la ligne du registre ; d, l'essai après 18h30 ; « Ce que l'alerte ne voit pas »). Avis : `docs/etape-6/rapports/alerte-porteur-menage-texte-ux.md` (partie 1, le texte ; partie 3, les gestes du porteur), `alerte-porteur-menage-juridique.md` (parties 2 et 4), `alerte-porteur-menage-backend.md` (partie 2, le réglage et l'essai ; « Limites et doutes », les cinq cas) ; `alerte-puis-nettoyage-juridique.md` (la ligne gardée telle quelle) ; `vote-petit-iphone-et-phrase-alerte-ux.md`, partie 2 (la phrase « Scalingo pas reconnu »).
- **Le code**, lu à la version en ligne depuis le 25 décembre à 18h33 (`main` à `5144f10`, dont `jeu/` est identique à `3529ab1` ; D-141 points 3 à 5). Les fichiers cités ici sont identiques dans `079f955`, la version du dimanche, et sur la branche de travail : vérifié par `git diff` le 26 décembre, d'où la ligne de date de l'en-tête ; à revérifier par `git diff` sur la version réellement mise en ligne. Les fichiers : `jeu/outils/alerte-porteur.ts` (`PHRASES_ESSAI`, l. 34-45 ; `MARQUES_DE_SCALINGO`, `chezScalingo`, l. 52-57 ; `heureDeLEssai`, l. 60-63 ; la phrase « pas reconnu Scalingo » après le réglage et le compte, l. 100-108 ; aucun regard sur la coupure) ; `jeu/src/serveur/alerte.ts` (`essai`, l. 217-224 : réglage, compte, envoyeur, appareils, refus ; l'essai envoie sans la garde `encore`) ; `jeu/src/serveur/config.ts` (`instantDuCompte`, l. 168-173 : un guillemet de chaque côté toléré, une virgule non ; l. 291-296) ; `jeu/src/serveur/principal.ts` (l. 119-121, « reglages incomplets » ; l. 275, `"pret"`) ; `jeu/src/serveur/planificateur.ts` (l. 513, la ligne `{"evenement":"menage","erreur":…}` ; l. 529, la ligne `{"evenement":"alerte","erreur":…}` ; l. 520, 9h ; `creneauDuMenage`, 17h30) ; `jeu/src/base/menage.ts` (l. 133, la ligne `menage` avec `erreur` et « cercles vides non effaces », d'un nettoyage passé en partie) ; `jeu/src/serveur/journal.ts` (`assainir`, l. 132-144 : l'ordre des clés, `evenement` puis `erreur` puis `detail`) ; `jeu/src/serveur/emporter.ts` (l. 337-345, `"compte"` après `lire_ce_fichier`, `pseudo` puis `cree_le` ; l. 378, le nom du fichier) ; `jeu/public/textes/reglages.js` (l. 125, 131-136, 223 et 362 : Moi › Réglages › Tes données › Emporter mes données ; l'application d'essai de l'iPhone, plus ancienne, peut ne pas avoir la sous-page) ; `jeu/src/contrat.ts` (`MESSAGES_ALERTE`, l. 1095-1097) ; `jeu/src/serveur/connexion.ts` (l. 217-221 : `COMPTE_PORTEUR` sans effet dès qu'un compte existe) ; `jeu/CONTRAT.md`, 2.13.
- **Le moment** : D-126 point 8 (le matin, jamais de 17h30 à 18h30) ; D-102 point 2 (ni pendant la relecture d'Apple) ; `note-mise-en-ligne.md`, règle 1 (un démarrage retarde le message de 18h). Le redémarrage nécessaire et la ligne `pret` : `porte-web-allumer.md`, étape 1, gestes 4 et 5.
- **Le prix** : `etape3-relecture-apple.md`, partie 4 (pages de Scalingo lues le 23 décembre : conteneur ponctuel de taille M, 14,40 € hors taxes pour 30 jours, facturé à la minute, soit environ 0,0004 € TTC la minute ; 0 € pendant l'essai gratuit ; arrêt d'office après une heure sans sortie, 0,024 € TTC) ; `sortie/echeances.md`, l. 8 (fin de l'essai gratuit vers le 20 janvier 2027, date exacte au tableau de bord). « Période gratuite » plutôt qu'« essai gratuit », pour ne pas confondre avec l'essai de l'alerte (Cohérence, correction 2).
- **`COMPTE_PORTEUR`** : D-068 (« retiré du serveur après usage ») ; `pas-a-pas-etape1.md`, l. 250 (ne pas le poser) ; `fiche-app-store-technique.md`, l. 120 ; `fuite-page-backend.md`, « Limites » (il rouvrirait un compte sur une base vidée).
- **Le geste sur son compte** : D-102 point 3, D-048 (l'équipe ne voit ni la base ni la valeur) ; D-120 point 2 (seul un code passe à l'équipe) ; D-120 point 3 (le registre).
- **Avant d'envoyer** : l'essai est une commande `scalingo run`, donc une dépense ; prix dit d'abord et accord écrit du porteur, comme pour `lien-coupure.md` (D-063 ; D-102 point 3). La version qui porte l'alerte est en ligne (D-141 point 5). Les « À vérifier » sont dans le rapport de rédaction (`alerte-guide-construit.md`, partie 3) ; son point 4 (`CONTAINER`) est réduit : l'outil reconnaît Scalingo à `CONTAINER`, `APP` ou `STACK`, et, s'il n'en trouve aucune, le dit au porteur par sa phrase propre, sans lui faire refaire le réglage.
- **Forme** : D-082 ; `lien-coupure.md` et `porte-web-allumer.md` pour les gestes chez Scalingo.
- **Les deux noms de réglage d'Apple** (partie 2, geste 6) : D-143, point 2, J4. Ils vérifient que le serveur lit la clé de connexion d'Apple, qui sert au retrait d'Elenchos chez Apple au moment de « Tout effacer » (`jeu/src/serveur/config.ts`, `cleApple` : un réglage manquant est signalé par son nom, jamais par sa valeur). Le porteur répond par oui ou par non : ce qu'il écrit reste borné (D-048 ; D-140 point 1).
- **La version minimale** (l'encadré d'en-tête ; partie 2, gestes 4 bis, 6 et 6 bis ; partie « La version minimale ») :
  - **un seul guide, pour un seul redémarrage** : `chemin-app-store.md`, partie 1 (lundi), partie 6 (geste 7) et 3.1. Les gestes existants ne sont pas renumérotés : D-143 et des rapports citent « partie 2, geste 6 ». Au geste 4 bis, une valeur déjà à `25` mène au geste 5, et les contrôles des gestes 6 et 6 bis se font « si vous avez posé ou trouvé `25` » : refaire les gestes 4 à 6 ne les fait plus sauter (`rapports/version-minimale-guide-coherence.md`, écart 3) ;
  - **la condition** : D-141 point 1 ; D-144 f ; `chemin-app-store.md` 3.1 ; `rapports/iphone-actuel-portrait-vu-juridique.md`, partie 3, condition 3 ; le second motif de `jeu/CONTRAT.md` 1.7 (un texte embarqué devenu faux). **La date** : le lundi 28 est une cible, pas une certitude (D-144 f ; `chemin-app-store.md`, 0.3 et 0.4) ; d'où « ou le premier matin où la version 25 est sur votre iPhone » (écart 4). Si la 25 n'est pas installée le lundi : l'alerte seule ce jour-là, puis la version minimale le premier matin de la 25, avec son propre redémarrage, toujours avant l'envoi ; option (a) de l'écart 5, retenue par l'orchestrateur, par délégation. **L'heure** : D-126 point 8, pour le redémarrage commun ; `jeu/CONTRAT.md` 1.7 (« comme une mise en ligne », règle des heures suspendue par D-075 point 2) ; D-102 point 2 (rien pendant la relecture d'Apple) ; « quand personne ne joue dans Chrome », que seul le porteur sait (D-124 point 2 ; D-141 point 2), écrit pour des versions et étendu à ce réglage par l'orchestrateur, par délégation (écart 6), parce qu'il se voit dans Chrome. La fenêtre du dimanche ne vise pas ce réglage, qui ne change aucun code (`chemin-app-store.md`, partie 4 ; D-126 point 5 e) ;
  - **la valeur d'aujourd'hui** : `FABRICATION_MINIMALE=0`, posée à l'étape 1 (`pas-a-pas-etape1.md`, 3.7) ; le 25 décembre, le journal ne le nommait pas parmi les manquants (D-141 point 5) : présent et lisible. Le retour se fait donc à `0` ;
  - **le code**, lu sur la branche de travail ; ces fichiers sont identiques dans `5144f10` (en ligne) et `079f955` (la tête d'`integration-4` ; sa fusion, `462b647`, est la version du dimanche, avec le même code sous `jeu/`), vérifié par `git diff` le 26 décembre ; à revérifier par `git diff` sur la version réellement mise en ligne :
    - le réglage : `jeu/src/serveur/config.ts`, l. 275 à 279 (un entier de 1 à 9 chiffres ; absent ou illisible, il est nommé dans `manquants` et vaut 0, tout est accepté) ; la ligne « reglages incomplets » et sa liste `manquants`, `jeu/src/serveur/principal.ts`, l. 109, puis `pret`, l. 275. Aucune ligne n'écrit la valeur ;
    - le refus : `jeu/src/serveur/serveur.ts`, l. 297 à 306 (`mise_a_jour_requise`, 426, à tout numéro plus petit, jamais sur `GET /api/etat`). Chaque enveloppe porte `fabricationMinimale`, réussie (l. 391) ou refusée (l. 241), `origine_refusee` comprise : une adresse tapée à la main n'a ni `Origin` ni `Sec-Fetch-Site: same-origin` (l. 288 ; `jeu/CONTRAT.md`, C4 ; le refus sans origine est essayé dans `jeu/tests/socle/serveur-http.test.ts`, l. 86 à 99). La page du geste 6 bis ne lit donc rien de la base, et ne montre que ce nombre et l'heure du serveur (`horlogeDe`, l. 220 à 222) ;
    - l'application : `jeu/public/client.js`, l. 123 (l'en-tête) et 155 (la plus récente `fabricationMinimale` retenue) ; `jeu/public/app.js`, `affichage` (l. 190) et `actualiser` (l. 355), relu au retour au premier plan ; `jeu/public/ecran.js`, l. 100 (la règle 2, avant le réseau et l'état) ; `jeu/public/ecrans/socle.js`, l. 35 à 42 ; `jeu/public/textes/commun.js`, l. 119 à 122. Le numéro vient de `CFBundleVersion` (`jeu/ios/App/App/ElenchosNatif.swift`, l. 67), le numéro d'exécution d'`app-testflight.yml` ;
    - la 24 est la fabrication de `38fffe7` (`rapports/numeros-fabrication-25-revue-de-code.md`, point 3) : même règle, même écran, mêmes mots, sans bouton (dans `38fffe7` : `jeu/public/ecran.js`, l. 97 ; `jeu/public/ecrans/socle.js`, l. 41 ; `jeu/public/textes/commun.js`, l. 108 à 111). Le message de 18h ne dépend d'aucun numéro (`jeu/src/serveur/planificateur.ts`) ; l'extension n'envoie pas l'en-tête (`jeu/CONTRAT.md`, 2.13) ;
    - Chrome : `jeu/web/natif-web.js`, l. 90 à 94 (le numéro de la page, lu dans la marque `elenchos-fabrication-web`, écrite au démarrage du serveur : `jeu/src/serveur/porte-web.ts`, l. 135) et l. 547 à 549 (`location.reload()`) ; `jeu/web/textes-web.js`, l. 45 à 48. L'empreinte de la page est faite de son corps (`porte-web.ts`, l. 100 et 189 ; 304 seulement à empreinte égale, l. 224) : le nouveau nombre la change, et le rechargement sert la nouvelle page. Le service worker n'intercepte aucune demande (`jeu/web/sw.js`, l. 11). La version de la porte (`versionDeLaPorte`) ne lit pas ce nombre : le garde-fou du message de 18h ne réessaie pas. L'écran et son bouton sont essayés dans `jeu/tests/navigateur/porte-web.test.ts` (« une nouvelle version (C3) »), contre un faux serveur. Un choix pas encore envoyé n'est que dans la mémoire du script (`jeu/CONTRAT.md`, 1.7, P-11) : le rechargement l'oublie ;
    - le retour à `0` : tout numéro envoyé vaut au moins 0 (`serveur.ts`, l. 302) ; rien ne se voit dans Chrome ;
  - **ce que le porteur écrit** : des noms de réglage par oui ou par non, le nombre réglé, un mot sur l'iPhone, et « La page ne montre pas la ligne attendue. » pour tout autre affichage de la page (écart 2) ; ni capture, de cette page comprise, ni nombre de la vraie base (D-048 ; D-120 point 2 ; D-140 point 1 ; D-141 point 5, complément). Forme : D-082. Non vérifiés, donc marqués ▲ : le crayon de Scalingo, la page en tableau de certains navigateurs, les mots de TestFlight.

*Relu par Cohérence (`rapports/alerte-guide-coherence.md`, puis `rapports/alerte-et-fuite-version-en-ligne-coherence.md`) et par le Vérificateur (`rapports/alerte-et-fuite-version-en-ligne-verificateur.md`, OK avec corrections mineures, faites), le 25 décembre 2026.*

*Complété le 25 décembre 2026, tard le soir, par délégation (D-143, J4 ; `rapports/essai-suppression-et-notes-coherence.md`, écart 13) : la partie 2, geste 6, demande aussi si les lignes du démarrage nomment les deux réglages de la clé de connexion d'Apple, par oui ou par non. À relire par le Vérificateur.*

*Complété le 26 décembre 2026 par Back-end (`rapports/version-minimale-guide-backend.md` ; `chemin-app-store.md`, partie 5, lignes 8 et 9) : la version minimale du lundi 28, posée avec le même redémarrage que l'alerte. Ajouts : l'encadré d'en-tête, le geste 4 bis, trois tirets au geste 6, le geste 6 bis, la ligne du message du lundi, la partie « La version minimale » et ses renvois ; la ligne de date de l'en-tête dit aussi la version du dimanche 27. Aucun geste existant n'est renuméroté. Relu par Cohérence (`rapports/version-minimale-guide-coherence.md`, compatible avec réserves) ; ses écarts 2 à 9 sont appliqués le même jour par Back-end, avec les arbitrages de l'orchestrateur : la date devient « le lundi 28, ou le premier matin où la version 25 est sur votre iPhone » ; une valeur déjà à `25` ne fait plus sauter les contrôles ; la page du contrôle est bornée ; la ligne sur Chrome dans « L'heure » ; un quatrième tiret au geste 6, pour les clés Apple déjà écrites. À relire par le Vérificateur.*

*Complété le 27 décembre 2026 par Back-end, pour D-163, précisé le 27 décembre (la seconde mise en ligne du lundi 28 au matin ; `chemin-app-store.md`, partie 4, « L'ordre du lundi matin ») : une phrase à la fin de l'encadré d'en-tête (le guide après le contrôle de la mise en ligne, deux redémarrages ce matin-là), et la ligne de date. Vérifié par `git diff` de `462b647` à `9cdb6eb` : les fichiers cités dans les renvois sont identiques, sauf `jeu/src/serveur/journal.ts` (un champ `motif` ajouté aux refus d'import), `jeu/src/serveur/serveur.ts` (la taille fixe ; une adresse tapée à la main est refusée avant elle, et reçoit toujours sa ligne `{"ok":false,"fabricationMinimale":…` sans taille fixe), `jeu/public/client.js` (la taille fixe des demandes) et `jeu/public/textes/reglages.js` (les quatre lignes de « Qui, durée, droits ») : leurs lignes citées se décalent, ce qu'elles disent ne change pas. Un seul redémarrage pour les deux réglages tient (D-145 e). À relire par Cohérence et par le Vérificateur.*
