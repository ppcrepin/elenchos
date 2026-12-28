# Un seul réglage aujourd'hui : la version minimale (10 minutes)

**L'alerte du nettoyage attend.** Arrêtez-la là où vous en êtes : rien n'est cassé. Nous cherchons une façon plus simple de la poser. Elle se posera avant l'envoi à Apple, ou après sa réponse : entre les deux, on ne change rien chez Scalingo. L'essai de l'alerte prévu ce soir n'a donc pas lieu. D'ici là, comme aujourd'hui, rien ne vous prévient un jour où le nettoyage ne passe pas.

- Si vous avez déjà enregistré le fichier de vos données sur l'iPhone, effacez-le : dans Fichiers, appui long sur le fichier, « Supprimer », puis effacez-le aussi dans « Supprimés récemment ».
- Si vous avez déjà commencé à écrire le réglage de l'alerte chez Scalingo, laissez-le tel quel : il ne gêne rien.

**Le réglage du jour.** La version minimale est la plus ancienne version de l'application que le serveur laisse jouer. Elle passe à 25. La version 24 dit encore, à tort, que personne d'autre que vous ne voit votre portrait : elle ne doit plus jouer.

**Quand.** Maintenant, ou demain matin. Toujours avant l'envoi à Apple. Jamais entre 17h et 18h30. Ni si vous savez que quelqu'un joue dans Chrome à ce moment-là, votre père par exemple.

## Les gestes

Si un écran ne ressemble pas à ce qui est écrit, arrêtez-vous et écrivez-nous ce que vous voyez, en quelques mots.

1. **Sur votre iPhone**, ouvrez **TestFlight**, puis **Elenchos**. Vous devez lire `1.0 (25)`, ou un nombre plus grand, et un bouton « Ouvrir ». Sinon, arrêtez-vous et écrivez-nous « TestFlight : », suivi du numéro et du mot du bouton.
2. **Sur votre PC**, tapez `https://dashboard.scalingo.com`, ouvrez l'application `elenchos`, puis l'onglet **Environment**. Trouvez la ligne `FABRICATION_MINIMALE`. Avec le crayon de sa ligne, mettez la valeur `25` : deux chiffres, rien d'autre. Enregistrez.
   - Si la ligne n'existe pas, ajoutez-la : nom `FABRICATION_MINIMALE`, valeur `25`.
   - Ne touchez à aucune autre ligne.
3. Cliquez sur **Restart**. Notez l'heure.
4. Attendez deux minutes. Dans un nouvel onglet, tapez `https://elenchos.osc-fr1.scalingo.io/api/etat`. Une ligne de texte s'affiche. Vous devez y lire `"fabricationMinimale":25`. Les mots `false` et `origine_refusee` sont normaux.
   - Vous lisez `0` : rechargez la page chaque minute, pendant cinq minutes. Toujours `0` : écrivez-nous « Version minimale à 0 après le redémarrage. »
   - Vous lisez un autre nombre : corrigez la valeur chez Scalingo, `25` exactement, puis refaites les gestes 3 et 4.
   - La page montre autre chose : écrivez-nous « La page ne montre pas la ligne attendue. »
5. Un dernier contrôle, pour l'envoi à Apple : le serveur lit-il bien ses deux clés d'Apple ? S'il ne les lit pas, il écrit leur nom au démarrage. Revenez chez Scalingo, onglet **Logs**. Cherchez dans la page (Ctrl+F) `CLE_CONNEXION`. Regardez l'heure au début des lignes trouvées.
   - Une ligne trouvée date d'après votre Restart : notez « oui ».
   - Aucune ligne, ou seulement des lignes plus anciennes : notez « non ».
6. **Sur votre iPhone**, quittez Elenchos, puis rouvrez-le. Le jeu doit s'afficher comme d'habitude.
   - S'il affiche « Une nouvelle version t’attend » : chez Scalingo, remettez `FABRICATION_MINIMALE` à `0`, puis **Restart**. Deux minutes plus tard, quittez Elenchos et rouvrez-le : le jeu revient, rien n'est perdu. Écrivez-nous « iPhone bloqué. Version minimale remise à 0. »

Écrivez-nous alors une seule ligne, par exemple : « Clés Apple nommées : non. Version minimale lue : 25. iPhone : normal. Fichier : pas essayé. Alerte : pas enregistrée. »
- « Clés Apple nommées : oui » si le geste 5 a trouvé une ligne.
- Pour le fichier de vos données : « Fichier : lu » si son texte s'est affiché sur l'iPhone ; « Fichier : bloqué » s'il ne s'est pas enregistré ou pas ouvert ; « Fichier : pas essayé » si vous n'êtes pas allé jusque-là.
- Pour le réglage de l'alerte chez Scalingo : « Alerte : enregistrée » si vous l'aviez enregistré, « Alerte : pas enregistrée » sinon. Jamais sa valeur.

## Ce que vous ne faites jamais

- Nous envoyer une capture de Scalingo, de ses Logs ou du fichier de vos données.
- Nous écrire la valeur d'un autre réglage. Le 25 est le seul nombre que vous nous écrivez.

---

*Renvois. Ce guide remplace, pour ce lundi, la partie 2 de `alerte-du-nettoyage.md` : il en garde les gestes 4 bis, 5, 6 (les clés Apple) et 6 bis, et le retour en arrière, en plus court. L'alerte (`ALERTE_PORTEUR`) est reportée, décidé par délégation (D-102 point 1) parce que le porteur a trouvé sa lecture sur l'iPhone trop compliquée ; aucune source ne l'exige avant l'envoi ni avant la sortie (D-125 point 2, D-126 point 8, `rapports/alerte-porteur-menage-juridique.md` : « non bloquant »). Sans elle, ou à moitié écrite, le serveur démarre et joue normalement (`jeu/src/serveur/config.ts`, `principal.ts` : une ligne « reglages incomplets », rien d'autre ; une valeur illisible vaut une absence, `alerte.ts`). Touche D-145 e, D-146 point 3 et D-143 J5 (la livraison du fichier « Emporter mes données » sur l'iPhone, d'où la ligne « Fichier ») ; `chemin-app-store.md`, parties 1 et 6, à mettre à jour. La version minimale, condition de Juridique avant l'envoi : `chemin-app-store.md` partie 3.1 ; sa condition (la 25 ou plus sur l'iPhone) et son retour en arrière : `alerte-du-nettoyage.md`, partie « La version minimale ». Le contrôle par la page `/api/etat` suffit pour la valeur : une valeur illisible y lit `0`. Les deux noms de réglage d'Apple restent demandés avant l'envoi (D-143, point J4) ; `CLE_CONNEXION` les trouve tous deux. Les captures et les valeurs : D-048, D-120. Les heures : D-125, D-126 point 8 ; 17h plutôt que 17h30, pour qu'un retour en arrière ne tombe pas dans la plage. Modifie D-145 e, D-145 f (les phrases à écrire), D-163 (précisé le 27 décembre), `chemin-app-store.md` (parties 0, 1 et 6) et `pas-a-pas-app-store.md` : D-189. Relu par le Vérificateur (`rapports/version-minimale-seule-verificateur.md`, OK avec corrections mineures, toutes appliquées) et par Cohérence (`rapports/version-minimale-seule-coherence.md`, compatible avec réserves, corrections appliquées ; la borne de 17h, plus stricte que la sienne, vient du Vérificateur).*
