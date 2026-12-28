# Un seul réglage aujourd'hui : la version minimale (10 minutes)

**L'alerte du nettoyage attend.** Arrêtez-la là où vous en êtes : rien n'est cassé. Nous vous proposerons plus tard une façon plus simple de la poser.

- Si vous avez déjà enregistré le fichier de vos données sur l'iPhone, effacez-le : dans Fichiers, appui long sur le fichier, « Supprimer », puis effacez-le aussi dans « Supprimés récemment ».
- Si vous avez déjà commencé à écrire le réglage de l'alerte chez Scalingo, laissez-le tel quel : il ne gêne rien.

**Le réglage du jour.** La version minimale est la plus ancienne version de l'application que le serveur laisse jouer. Elle passe à 25. La version 24 dit encore, à tort, que personne d'autre que vous ne voit votre portrait : elle ne doit plus jouer.

**Quand.** Maintenant, ou demain matin. Jamais entre 17h30 et 18h30. Ni si vous savez que votre père joue dans Chrome à ce moment-là.

## Les gestes

1. **Sur votre iPhone**, ouvrez **TestFlight**, puis **Elenchos**. Vous devez lire `1.0 (25)` et un bouton « Ouvrir ». Sinon, arrêtez-vous et écrivez-nous « TestFlight : », suivi du numéro et du mot du bouton.
2. **Sur votre PC**, tapez `https://dashboard.scalingo.com`, ouvrez l'application `elenchos`, puis l'onglet **Environment**. Trouvez la ligne `FABRICATION_MINIMALE`. Avec le crayon de sa ligne, mettez la valeur `25` : deux chiffres, rien d'autre. Enregistrez.
   - Si la ligne n'existe pas, ajoutez-la : nom `FABRICATION_MINIMALE`, valeur `25`.
   - Ne touchez à aucune autre ligne.
3. Cliquez sur **Restart**. Notez l'heure.
4. Attendez deux minutes. Dans un nouvel onglet, tapez `https://elenchos.osc-fr1.scalingo.io/api/etat`. Une ligne de texte s'affiche. Vous devez y lire `"fabricationMinimale":25`. Les mots `false` et `origine_refusee` sont normaux.
   - Vous lisez `0` : rechargez la page chaque minute, pendant cinq minutes. Toujours `0` : écrivez-nous « Version minimale à 0. »
5. Revenez chez Scalingo, onglet **Logs**. Cherchez dans la page (Ctrl+F) `CLE_CONNEXION`. Regardez l'heure au début des lignes trouvées.
   - Une ligne trouvée date d'après votre Restart : notez « oui ».
   - Aucune ligne, ou seulement des lignes plus anciennes : notez « non ».
6. **Sur votre iPhone**, quittez Elenchos, puis rouvrez-le. Le jeu doit s'afficher comme d'habitude.
   - S'il affiche « Une nouvelle version t’attend » : chez Scalingo, remettez `FABRICATION_MINIMALE` à `0`, puis **Restart**. Le jeu revient, rien n'est perdu. Écrivez-nous « iPhone bloqué ».

Écrivez-nous alors une seule ligne : « Version minimale : 25. Clés Apple : non. iPhone : normal. » Avec « oui » au lieu de « non » si le geste 5 a trouvé une ligne.

## Ce que vous ne faites jamais

- Nous envoyer une capture de Scalingo, de ses Logs ou du fichier de vos données.
- Nous écrire la valeur d'un réglage.

---

*Renvois. Ce guide remplace, pour ce lundi, la partie 2 de `alerte-du-nettoyage.md` : il en garde les gestes 4 bis, 5, 6 bis et le retour en arrière, en plus court. L'alerte (`ALERTE_PORTEUR`) est reportée, décidé par délégation (D-102 point 1) parce que le porteur a trouvé sa lecture sur l'iPhone trop compliquée ; sans elle, le serveur démarre et joue normalement (`jeu/src/serveur/config.ts`, `principal.ts` l. 119 : une ligne « reglages incomplets », rien d'autre ; une valeur illisible vaut une absence, `alerte.ts`). La version minimale, condition de Juridique avant l'envoi : `chemin-app-store.md` partie 3.1 ; sa condition (la 25 sur l'iPhone) et son retour en arrière : `alerte-du-nettoyage.md`, partie « La version minimale ». Le contrôle par la page `/api/etat` suffit pour la valeur : une valeur illisible y lit `0` (`alerte-du-nettoyage.md`, geste 6). Les deux noms de réglage d'Apple restent demandés avant l'envoi (D-143, point J4) ; `CLE_CONNEXION` les trouve tous deux. Les captures et les valeurs : D-048, D-120. Les heures : D-125, D-126 point 8.*
