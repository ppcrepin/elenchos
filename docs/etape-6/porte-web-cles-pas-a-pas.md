# Le message de 18h dans le navigateur : poser les deux clés

> **Remplacé le 23 décembre 2026** par `docs/etape-6/sortie/porte-web-allumer.md` : ce pas-à-pas suppose un gestionnaire de mots de passe que le porteur n'a pas. Gardé pour mémoire ; ne pas l'envoyer.

*Pas-à-pas pour vous, sur votre PC Windows. Écrit par Back-end le 22 décembre 2026. Durée : 15 minutes. Coût : 0 €. Rien à installer, rien à créer chez Google.*

## Ce que vous allez faire

Votre père jouera dans Chrome, sur son téléphone. Pour que le message de 18h lui arrive, le serveur a besoin de deux clés.

Une page du serveur les crée pour vous, dans votre navigateur. Elle n'envoie rien, ni au serveur ni à l'équipe, et ne garde rien. Vous recopiez ensuite les deux lignes chez Scalingo, comme vous l'avez fait pour les trois clés du serveur.

La deuxième clé est un secret. Personne d'autre que vous ne la voit, pas même l'équipe.

## Avant de commencer

- L'équipe vous a écrit que la version « navigateur » est en ligne. Sinon, attendez ce message.
- Choisissez un moment hors de 17h45 à 18h45 : un redémarrage à ce moment-là retarderait le message de 18h de vos proches. Une fois Elenchos sorti sur l'App Store, faites-le avant 15h, et pas un dimanche.
- Votre gestionnaire de mots de passe est ouvert sur le PC. S'il n'est que sur l'iPhone, ne vous envoyez pas les lignes par e-mail ni par message : arrêtez-vous et écrivez-nous « gestionnaire sur iPhone seulement ».

## Les gestes

1. **Allumer le navigateur.** Ouvrez `https://dashboard.scalingo.com` en tapant l'adresse à la main, et connectez-vous (mot de passe, puis code à six chiffres). Application `elenchos`, onglet **Environment**. Ajoutez la ligne suivante (le nom avant le « = », la valeur après). Ce n'est pas un secret.
   ```
   VOIE_WEB=oui
   ```
   Enregistrez.
2. **Redémarrer.** Bouton **Restart** de l'application ▲. Le serveur ne lit ses réglages qu'en démarrant. Si Scalingo vous propose lui-même de redémarrer, acceptez : cela revient au même.
3. **Vérifier.** Deux minutes plus tard, onglet **Logs** ▲. Deux lignes sont attendues à ce stade :
   - une ligne qui contient « porte web » et « "nombre":0 » : le jeu marche dans un navigateur, encore sans message ;
   - une ligne « reglages incomplets » qui nomme `VAPID_CLE_PUBLIQUE` et `VAPID_CLE_PRIVEE` : ce sont les deux clés qui manquent.
   Si une ligne contient « porte web impossible », arrêtez-vous et écrivez-nous le mot qui suit « erreur ».
4. **Ouvrir la page des clés.** Sur votre PC, dans Chrome ou Edge, ouvrez `https://elenchos.osc-fr1.scalingo.io/preparer-message` (avec le nom choisi pour l'application, comme pour la page `/preparer`). La page « Préparer le message dans le navigateur » s'affiche.
5. **Créer les clés.** Cliquez sur **Créer les deux clés**, puis sur **Copier les deux lignes**. Ne rechargez pas la page avant le geste 9 : elle créerait d'autres clés.
6. **Les garder.** Collez les deux lignes dans une nouvelle fiche de votre gestionnaire de mots de passe, « Elenchos message navigateur ».
7. **Les poser.** Chez Scalingo, onglet **Environment** : ajoutez les deux lignes, une par réglage, en bloc ou une par une (le nom avant le « = », la valeur après) ▲. Enregistrez.
8. **Redémarrer**, comme au geste 2.
9. **Vérifier.** Deux minutes plus tard :
   - rechargez la page des clés : elle ne doit plus s'afficher (Chrome montre une erreur 404). C'est le signe attendu ;
   - onglet **Logs** : la dernière ligne qui contient « porte web » contient maintenant « "nombre":1 », et aucune ligne « reglages incomplets » ne nomme plus `VAPID_CLE_PUBLIQUE` ni `VAPID_CLE_PRIVEE`.
10. **Nous écrire** :
    > Clés du message navigateur posées, « "nombre":1 » dans les Logs.

## Si quelque chose ne va pas

- **La page des clés ne s'affiche pas au geste 4** (erreur 404) : le geste 1 n'a pas été pris en compte. Vérifiez la ligne `VOIE_WEB=oui`, sans espace, redémarrez, puis rouvrez la page. Si elle ne s'affiche toujours pas, écrivez-le-nous.
- **Au geste 9, la page s'affiche encore** au bout de dix minutes : le nouveau serveur n'a pas démarré. Regardez l'onglet **Logs**, et écrivez-nous les mots de la dernière ligne qui contient « demarrage », sans valeur.
- **Au geste 9, une clé est encore nommée**, ou la ligne dit « "nombre":0 » : les deux lignes ont été mal recopiées, ou ne viennent pas du même clic. Le serveur vérifie que les deux clés vont ensemble. Effacez les deux lignes chez Scalingo, enregistrez, redémarrez, puis reprenez au geste 4 : la page des clés revient, et vous en créez une paire neuve. Tant que les clés n'ont jamais été acceptées, recommencer ne coûte rien.
- **La page dit que ce navigateur n'a pas pu créer les clés** : ouvrez-la dans Chrome ou Edge, à jour.

## Ce que vous ne faites jamais

- Nous envoyer une des deux clés, ou une capture de la page des clés, de votre gestionnaire ou de l'onglet **Environment**.
- Créer d'autres clés une fois les premières acceptées (« "nombre":1 »). Les navigateurs déjà abonnés ne recevraient plus le message, jusqu'à ce que chacun rouvre le jeu.

---

*Les ▲ marquent un libellé de Scalingo décrit de mémoire, que l'équipe n'a pas pu voir : si l'écran dit autre chose, suivez le sens du geste, et dites-nous ce que l'écran montrait.*

*Pour l'équipe. Contrat : `jeu/CONTRAT.md`, partie 12, C9 ; choix techniques : `jeu/DECISIONS-TECHNIQUES.md`, partie 6. La page est `src/serveur/preparer-message.ts` ; l'autre chemin, pour qui a Node, est `node outils/cles-message-web.ts` (la même paire, sans réseau). Chemin écarté pour le porteur : `scalingo run` sur le serveur, qui demande l'outil de Scalingo en ligne de commande et afficherait la clé privée dans PowerShell. Cahier de construction : `docs/etape-6/android-construction.md`, C9. Décisions : D-094 ; la clé privée n'est jamais vue de l'équipe (D-048) ; les heures de redémarrage suivent D-043 et D-075.*
