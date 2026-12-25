# L'alerte du nettoyage : la poser, l'essayer

*À jour pour la version en ligne depuis le 25 décembre 2026.*

Chaque nuit, le jeu fait son nettoyage : il efface ce qui a fait son temps. Un jour où ce nettoyage n'est pas passé, le serveur vous envoie un message, à vous seul. Pour reconnaître votre compte, il lit un réglage que vous posez chez Scalingo : l'instant exact où votre compte a été créé.

Ce réglage n'est pas un secret. Il ne va pourtant qu'à Scalingo : ni à nous, ni ailleurs.

**Quand.** La version qui porte l'alerte est en ligne depuis le 25 décembre au soir. Un matin, vous posez le réglage. Le soir même, après 18h30, vous l'essayez.
- Le réglage ne compte qu'après un redémarrage du serveur.
- Un redémarrage peut retarder d'une minute ou deux le message de 18h de vos proches.
- Donc jamais entre 17h30 et 18h30. Ni pendant la relecture d'Apple : entre l'envoi à Apple et sa réponse, on ne change aucun réglage.

**Ce que ça coûte.** Le réglage : 0 €. Chaque lancement de l'essai est une commande ponctuelle chez Scalingo, comme celle du lien de coupure. Un lancement refusé compte aussi.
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
5. Cliquez sur le bouton **Restart** de l'application ▲. Le serveur ne lit ses réglages qu'en démarrant : enregistrer ne suffit pas. Si Scalingo redémarre de lui-même, laissez-le faire.
6. Attendez deux minutes, puis ouvrez l'onglet **Logs** ▲. Chaque ligne commence par son heure ▲.
   - Cherchez d'abord dans la page (Ctrl+F) `"pret"`, guillemets compris. La ligne trouvée la plus basse doit dater d'après votre redémarrage. Sinon, attendez une minute et cherchez de nouveau. Toujours rien après cinq minutes : écrivez-nous « Pas de pret après le redémarrage. »
   - Cherchez ensuite `ALERTE_PORTEUR`. Le serveur écrit ses lignes de démarrage à la suite, et `"pret"` vient à la fin. Regardez donc juste au-dessus de cette ligne `"pret"`, à la même minute : aucune ne doit contenir `ALERTE_PORTEUR`.
   - Une ligne plus ancienne le contient peut-être, avec « reglages incomplets ». Elle date d'avant votre réglage : c'est normal.
   - Une ligne écrite après le redémarrage le contient : le serveur ne lit pas votre réglage. Corrigez son nom ou sa valeur dans **Environment** ▲, puis refaites les gestes 4 à 6.
   - Cherchez enfin `APPLE_ID_CLE_CONNEXION`, puis `APPLE_CLE_CONNEXION`. Ce sont deux noms de réglage d'Apple, pas des secrets. Regardez les mêmes lignes : juste au-dessus de la ligne `"pret"`, à la même minute.
   - Écrivez-nous seulement « Clés Apple nommées : oui » si l'une de ces lignes contient l'un des deux noms, ou « Clés Apple nommées : non » sinon. Rien d'autre de la ligne. Ne touchez pas à ces deux réglages.
7. Sur l'iPhone, effacez le fichier. Dans Fichiers, appuyez longuement dessus, puis touchez « Supprimer » ▲. Effacez-le ensuite dans « Supprimés récemment » ▲.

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

Ce que vous nous écrivez ne contient jamais la valeur, ni le fichier, ni une capture de l'un, de l'onglet **Environment** ▲ ou de l'onglet **Logs** ▲, ni mot de passe, ni code de connexion.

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

---

## Renvois

*Pour l'équipe, à ne pas coller.*

- **Le message et son principe** : D-125 point 2 ; D-126 point 8 (a, le texte ; b, les conditions de Juridique ; c, la ligne du registre ; d, l'essai après 18h30 ; « Ce que l'alerte ne voit pas »). Avis : `docs/etape-6/rapports/alerte-porteur-menage-texte-ux.md` (partie 1, le texte ; partie 3, les gestes du porteur), `alerte-porteur-menage-juridique.md` (parties 2 et 4), `alerte-porteur-menage-backend.md` (partie 2, le réglage et l'essai ; « Limites et doutes », les cinq cas) ; `alerte-puis-nettoyage-juridique.md` (la ligne gardée telle quelle) ; `vote-petit-iphone-et-phrase-alerte-ux.md`, partie 2 (la phrase « Scalingo pas reconnu »).
- **Le code**, lu à la version en ligne depuis le 25 décembre à 18h33 (`main` à `5144f10`, dont `jeu/` est identique à `3529ab1` ; D-141 points 3 à 5), sur la branche de travail, dont `jeu/` est identique : `jeu/outils/alerte-porteur.ts` (`PHRASES_ESSAI`, l. 34-45 ; `MARQUES_DE_SCALINGO`, `chezScalingo`, l. 52-57 ; `heureDeLEssai`, l. 60-63 ; la phrase « pas reconnu Scalingo » après le réglage et le compte, l. 100-108 ; aucun regard sur la coupure) ; `jeu/src/serveur/alerte.ts` (`essai`, l. 217-224 : réglage, compte, envoyeur, appareils, refus ; l'essai envoie sans la garde `encore`) ; `jeu/src/serveur/config.ts` (`instantDuCompte`, l. 168-173 : un guillemet de chaque côté toléré, une virgule non ; l. 291-296) ; `jeu/src/serveur/principal.ts` (l. 119-121, « reglages incomplets » ; l. 275, `"pret"`) ; `jeu/src/serveur/planificateur.ts` (l. 513, la ligne `{"evenement":"menage","erreur":…}` ; l. 529, la ligne `{"evenement":"alerte","erreur":…}` ; l. 520, 9h ; `creneauDuMenage`, 17h30) ; `jeu/src/base/menage.ts` (l. 133, la ligne `menage` avec `erreur` et « cercles vides non effaces », d'un nettoyage passé en partie) ; `jeu/src/serveur/journal.ts` (`assainir`, l. 132-144 : l'ordre des clés, `evenement` puis `erreur` puis `detail`) ; `jeu/src/serveur/emporter.ts` (l. 337-345, `"compte"` après `lire_ce_fichier`, `pseudo` puis `cree_le` ; l. 378, le nom du fichier) ; `jeu/public/textes/reglages.js` (l. 125, 131-136, 223 et 362 : Moi › Réglages › Tes données › Emporter mes données ; l'application d'essai de l'iPhone, plus ancienne, peut ne pas avoir la sous-page) ; `jeu/src/contrat.ts` (`MESSAGES_ALERTE`, l. 1095-1097) ; `jeu/src/serveur/connexion.ts` (l. 217-221 : `COMPTE_PORTEUR` sans effet dès qu'un compte existe) ; `jeu/CONTRAT.md`, 2.13.
- **Le moment** : D-126 point 8 (le matin, jamais de 17h30 à 18h30) ; D-102 point 2 (ni pendant la relecture d'Apple) ; `note-mise-en-ligne.md`, règle 1 (un démarrage retarde le message de 18h). Le redémarrage nécessaire et la ligne `pret` : `porte-web-allumer.md`, étape 1, gestes 4 et 5.
- **Le prix** : `etape3-relecture-apple.md`, partie 4 (pages de Scalingo lues le 23 décembre : conteneur ponctuel de taille M, 14,40 € hors taxes pour 30 jours, facturé à la minute, soit environ 0,0004 € TTC la minute ; 0 € pendant l'essai gratuit ; arrêt d'office après une heure sans sortie, 0,024 € TTC) ; `sortie/echeances.md`, l. 8 (fin de l'essai gratuit vers le 20 janvier 2027, date exacte au tableau de bord). « Période gratuite » plutôt qu'« essai gratuit », pour ne pas confondre avec l'essai de l'alerte (Cohérence, correction 2).
- **`COMPTE_PORTEUR`** : D-068 (« retiré du serveur après usage ») ; `pas-a-pas-etape1.md`, l. 250 (ne pas le poser) ; `fiche-app-store-technique.md`, l. 120 ; `fuite-page-backend.md`, « Limites » (il rouvrirait un compte sur une base vidée).
- **Le geste sur son compte** : D-102 point 3, D-048 (l'équipe ne voit ni la base ni la valeur) ; D-120 point 2 (seul un code passe à l'équipe) ; D-120 point 3 (le registre).
- **Avant d'envoyer** : l'essai est une commande `scalingo run`, donc une dépense ; prix dit d'abord et accord écrit du porteur, comme pour `lien-coupure.md` (D-063 ; D-102 point 3). La version qui porte l'alerte est en ligne (D-141 point 5). Les « À vérifier » sont dans le rapport de rédaction (`alerte-guide-construit.md`, partie 3) ; son point 4 (`CONTAINER`) est réduit : l'outil reconnaît Scalingo à `CONTAINER`, `APP` ou `STACK`, et, s'il n'en trouve aucune, le dit au porteur par sa phrase propre, sans lui faire refaire le réglage.
- **Forme** : D-082 ; `lien-coupure.md` et `porte-web-allumer.md` pour les gestes chez Scalingo.
- **Les deux noms de réglage d'Apple** (partie 2, geste 6) : D-143, point 2, J4. Ils vérifient que le serveur lit la clé de connexion d'Apple, qui sert au retrait d'Elenchos chez Apple au moment de « Tout effacer » (`jeu/src/serveur/config.ts`, `cleApple` : un réglage manquant est signalé par son nom, jamais par sa valeur). Le porteur répond par oui ou par non : ce qu'il écrit reste borné (D-048 ; D-140 point 1).

*Relu par Cohérence (`rapports/alerte-guide-coherence.md`, puis `rapports/alerte-et-fuite-version-en-ligne-coherence.md`) et par le Vérificateur (`rapports/alerte-et-fuite-version-en-ligne-verificateur.md`, OK avec corrections mineures, faites), le 25 décembre 2026.*

*Complété le 25 décembre 2026, tard le soir, par délégation (D-143, J4 ; `rapports/essai-suppression-et-notes-coherence.md`, écart 13) : la partie 2, geste 6, demande aussi si les lignes du démarrage nomment les deux réglages de la clé de connexion d'Apple, par oui ou par non. À relire par le Vérificateur.*
