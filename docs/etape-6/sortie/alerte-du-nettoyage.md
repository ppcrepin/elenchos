# L'alerte du nettoyage : la poser, l'essayer

*Brouillon du 24 décembre 2026, relu par Cohérence ; pas encore par le Vérificateur. Il ne part pas avant cette relecture, ni avant la mise en ligne de la version de l'alerte.*

Chaque nuit, le jeu fait son nettoyage : il efface ce qui a fait son temps. Un jour où ce nettoyage n'est pas passé, le serveur vous envoie un message, à vous seul. Pour reconnaître votre compte, il lit un réglage que vous posez chez Scalingo : l'instant exact où votre compte a été créé.

Ce réglage n'est pas un secret. Il ne va pourtant qu'à Scalingo : ni à nous, ni ailleurs.

**Quand.** Le jour où nous vous écrirons que la version qui porte l'alerte est en ligne. Un matin, vous posez le réglage. Le soir même, après 18h30, vous l'essayez.
- Le réglage ne compte qu'après un redémarrage du serveur.
- Un redémarrage peut retarder d'une minute ou deux le message de 18h de vos proches.
- Donc jamais entre 17h30 et 18h30. Ni pendant la relecture d'Apple : entre l'envoi à Apple et sa réponse, on ne change aucun réglage.

**Ce que ça coûte.** Le réglage : 0 €. Chaque essai est une commande chez Scalingo, comme celle du lien de coupure : 0 € pendant la période gratuite de Scalingo, moins d'un centime ensuite. Ne lancez pas l'essai avant de nous avoir écrit votre accord : nous vous le demanderons à part.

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

1. Dans Elenchos, touchez Moi, puis Réglages, puis « Emporter mes données ». Touchez « Préparer le fichier ».
2. La feuille de partage de l'iPhone s'ouvre ▲. Touchez « Enregistrer dans Fichiers » ▲, choisissez « Sur mon iPhone » ▲, puis « Enregistrer » ▲. Ne touchez aucune autre voie : ni Messages, ni Mail, ni AirDrop.
3. Ouvrez l'app Fichiers ▲, puis le fichier dont le nom commence par `elenchos-mes-donnees-`. Son texte s'affiche ▲.
4. Près du début, sous `"compte"`, trouvez la ligne qui commence par `"cree_le"`. La valeur est entre les guillemets qui suivent. Elle fait 24 signes et finit par `Z`, comme cet exemple inventé : `2026-10-16T17:42:13.512Z`.
   - Ne la confondez pas avec `"prepare_le"`, plus haut. Elle a la même forme, mais c'est l'heure du fichier.
   - Si le texte du fichier ne s'affiche pas, arrêtez-vous. Écrivez-nous : « Le fichier ne s'ouvre pas. »

## 2. Le matin, sur votre PC : poser le réglage

1. Tapez à la main `https://dashboard.scalingo.com`, connectez-vous, puis ouvrez votre application `elenchos`. Ouvrez l'onglet **Environment** ▲.
2. Cliquez sur le bouton qui ajoute un réglage (« Add variable », ou un « + » ▲). Deux cases apparaissent : le nom et la valeur.
3. Nom : `ALERTE_PORTEUR`. Valeur : recopiez les 24 signes lus sur l'iPhone, sans guillemets ni virgule. Validez, puis enregistrez si Scalingo vous le demande.
4. Relisez la valeur signe par signe, face à l'iPhone. Un seul signe faux, et l'alerte ne trouve pas votre compte.
5. Cliquez sur le bouton **Restart** de l'application ▲. Le serveur ne lit ses réglages qu'en démarrant : enregistrer ne suffit pas. Si Scalingo redémarre de lui-même, laissez-le faire.
6. Attendez deux minutes, puis ouvrez l'onglet **Logs** ▲. Cherchez dans la page (Ctrl+F) `ALERTE_PORTEUR`. Chaque ligne commence par son heure ▲. Aucune ligne écrite après votre redémarrage ne doit contenir ce mot.
   - Une ligne plus ancienne le contient peut-être, avec « reglages incomplets ». Elle date d'avant votre réglage : c'est normal.
   - Une ligne écrite après le redémarrage le contient : le serveur ne lit pas votre réglage. Corrigez son nom ou sa valeur dans **Environment** ▲, puis refaites les gestes 4 à 6.
7. Sur l'iPhone, effacez le fichier. Dans Fichiers, appuyez longuement dessus, puis touchez « Supprimer » ▲. Effacez-le ensuite dans « Supprimés récemment » ▲.

## 3. Le soir, après 18h30 : l'essai

L'essai vous envoie le vrai message, comme un jour de panne. C'est de lui que parle le message, avec « sauf si c'est ton essai ». Il se lance entre 18h30 et minuit.

1. Sur votre PC, connectez-vous à Scalingo dans PowerShell. Si vous avez déjà fait le lien pour couper le jeu, suivez les gestes 1 et 2 de son guide. Sinon, suivez les gestes 3 à 6 du guide « Le lien pour la personne d'Apple ».
2. Tapez cette ligne, guillemets compris, puis Entrée :
   ```
   .\scalingo.exe --region osc-fr1 --app elenchos run "node outils/alerte-porteur.ts --essai"
   ```
   Quelques lignes de Scalingo défilent ▲. La dernière doit être « Essai envoyé à 1 appareil. »
   - Le nombre compte vos appareils qui reçoivent les messages du jeu.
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
- **« Essai impossible : l’outil n’a pas reconnu Scalingo. … »** Votre réglage est bon : ne le refaites pas. Le défaut est de notre côté. Écrivez-nous : « Scalingo pas reconnu. » Ne relancez pas l'essai avant notre réponse.
- **« Essai envoyé », mais rien sur l'iPhone au bout de dix minutes.** Écrivez-nous : « Essai envoyé, rien reçu. »
- **Toute autre phrase.** Recopiez-la-nous, à la main. Si elle contient une adresse, un mot de passe ou votre valeur, ne la recopiez pas : écrivez-nous seulement « une autre phrase ».

Ce que vous nous écrivez ne contient jamais la valeur, ni le fichier, ni une capture de l'un, de l'onglet **Environment** ▲ ou de l'onglet **Logs** ▲, ni mot de passe, ni code de connexion.

## Le jour d'un vrai message

Il part entre 9h et 17h30, une fois dans la journée. Il vous arrive même si vous avez coupé le message de 18h. Le toucher ouvre le jeu, qui n'en dit pas plus. Un message reçu avant 18h30 est toujours une vraie panne : l'essai ne part qu'après. Le soir, c'est une vraie panne si vous n'avez lancé aucun essai ce soir-là : votre iPhone, éteint dans la journée, l'a reçu tard.

Le jeu réessaie seul jusqu'à 17h30. Si nous réparons avant, le nettoyage du jour passe : d'où « dans la journée ».

1. **Trouvez le mot.** Chez Scalingo, onglet **Logs** ▲, cherchez (Ctrl+F) `"menage","erreur"`. Dans le journal, le nettoyage s'appelle `menage`. Prenez la ligne trouvée la plus basse. Le mot est celui qui suit `"erreur":`, entre guillemets.
   - Exemple : dans `{"evenement":"menage","erreur":"ECONNREFUSED"}`, le mot est `ECONNREFUSED`.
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
- le jeu est coupé toute la journée ;
- la base de données ne répond pas de 9h à 17h30. Pendant ce temps, le jeu ne répond à personne : la panne se voit ;
- le service d'Apple ou celui de Google est en panne à la minute de l'envoi. Le message est perdu ; le suivant ne part que le lendemain, si le nettoyage échoue encore ;
- le nettoyage ne fait qu'une partie de son travail. Pour l'alerte, il est passé.

L'absence de message ne prouve donc pas que le nettoyage est passé.

---

## Renvois

*Pour l'équipe, à ne pas coller.*

- **Le message et son principe** : D-125 point 2 ; D-126 point 8 (a, le texte ; b, les conditions de Juridique ; c, la ligne du registre ; d, l'essai après 18h30 ; « Ce que l'alerte ne voit pas »). Avis : `docs/etape-6/rapports/alerte-porteur-menage-texte-ux.md` (partie 1, le texte ; partie 3, les gestes du porteur), `alerte-porteur-menage-juridique.md` (parties 2 et 4), `alerte-porteur-menage-backend.md` (partie 2, le réglage et l'essai ; « Limites et doutes », les cinq cas).
- **Le code**, lu au commit `11e8f21` de l'intégration 3 (pas encore en ligne) : `jeu/src/serveur/alerte.ts` ; `jeu/outils/alerte-porteur.ts` (`PHRASES_ESSAI`, `heureDeLEssai`) ; `jeu/src/serveur/config.ts` (`instantDuCompte`, guillemets tolérés) ; `jeu/src/serveur/principal.ts` (« reglages incomplets ») ; `jeu/src/serveur/planificateur.ts` (9h à 17h30, la ligne d'échec du ménage) ; `jeu/src/serveur/journal.ts` (forme des lignes, `typeErreur`) ; `jeu/src/serveur/emporter.ts` (`cree_le`, nom du fichier) ; `jeu/public/textes/reglages.js` (mots de l'écran) ; `jeu/src/contrat.ts` (`MESSAGES_ALERTE`) ; `jeu/CONTRAT.md`, 2.13.
- **Le moment** : D-126 point 8 (le matin, jamais de 17h30 à 18h30) ; D-102 point 2 (ni pendant la relecture d'Apple) ; `note-mise-en-ligne.md`, règle 1 (un démarrage retarde le message de 18h). Le redémarrage nécessaire : `porte-web-allumer.md`, étape 1, geste 4.
- **Le geste sur son compte** : D-102 point 3, D-048 (l'équipe ne voit ni la base ni la valeur) ; D-120 point 2 (seul un code passe à l'équipe) ; D-120 point 3 (le registre).
- **Avant d'envoyer** : l'essai est une commande `scalingo run`, donc une dépense ; prix dit d'abord et accord écrit du porteur, comme pour `lien-coupure.md` (D-063 ; D-102 point 3). La version qui porte l'alerte doit être en ligne. Les « À vérifier » sont dans le rapport de rédaction.
- **Forme** : D-082 ; `lien-coupure.md` et `porte-web-allumer.md` pour les gestes chez Scalingo.
