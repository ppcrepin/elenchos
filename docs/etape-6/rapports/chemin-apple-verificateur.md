<!-- Rapport du Vérificateur, recopié mot pour mot par l'orchestrateur (25 décembre 2026). -->

# Le chemin vers l'App Store et le guide, version du 25 décembre : le rapport du Vérificateur

## Verdict

**OK avec corrections.** Les règles de mise en ligne sont tenues et les libellés vérifiés sont justes. Mais l'« En bref » promet une date de sortie sans ses deux conditions, et le chemin entier est trop long pour partir tel quel au porteur.

**Note de clarté :**
- Chemin, comme document d'équipe : 7/10.
- Chemin, comme message au porteur : 4/10. Il fait dix parties et 330 lignes, avec des renvois internes.
- Guide : 7/10. Les gestes sont nets, mais il s'ouvre sur deux paragraphes d'historique.

Aucune correction ne demande un retour aux spécialistes, sauf la correction 5, déjà attribuée à UX et Juridique.

## Ce que j'ai vérifié

**Les libellés, contre `jeu/public/textes/` et `jeu/public/ecrans/` : quinze justes, aucun faux.**
- « Donner mon avis » (aussi dans le défi d'entrée, `ecrans/entree.js` ligne 719), « Ton avis ? », « Qu'est-ce qui a le plus pesé ? ».
- « Créer mon cercle », « J'ai déjà un compte », « Se connecter avec Apple », « Continuer avec Apple », « Continuer avec Google ».
- « Tu as rejoint {nom}. », « Connexion : Apple », « Me déconnecter », « Te déconnecter ? ».
- « Tout effacer ? », la phrase « Apple va te demander de confirmer », « C'est effacé. », la phrase sur Google, « Tu peux aussi supprimer l'application », « Fermer ».
- « Recevoir le message de 18h », « ⚙ Réglages » en haut à droite de Moi, l'onglet « Le Cercle », « Quitter », « Nomme ton cercle » avec sa ligne Réglages, « Ce lien ne marche plus ».
- La phrase de 1.4 (`reglages.js` ligne 277) et Le Fidèle (`revelation.js` ligne 93).

**Les numéros, contre `jeu/DECISIONS-TECHNIQUES.md` 1.10 : fidèle.**
- Les deux numéros valent `null` sur `main`. Ils s'écrivent dans la version même que l'on fabrique.
- Un numéro trop grand ne fait que retarder les deux écrans.
- `app-testflight.yml` ne se lance qu'à la main (`workflow_dispatch`). Aucune poussée ne consomme donc le numéro 25 par accident.

**Le plan face aux cinq règles : tenu.**
- Rien de 17h30 à 18h30.
- Rien pendant la relecture d'Apple.
- La fenêtre du dimanche, avec la réserve ajoutée par Cohérence.
- « La version que vous avez jouée, et aucune autre ».
- Une seule fabrication.
- Deux trous pratiques restent : corrections 3 et 4.

**Les calculs : justes.**
- Dates d'ouverture : jour 27 le 17 janvier, jour 28 le 18, jours 21 et 23 les 11 et 13 janvier.
- Le tableau des textes manquants.
- Les 14 jours, qui tiennent jusqu'au 3 ou au 4 janvier.
- Les durées : lundi environ 2 h 50, total environ 3 h 45.

**Ce qui est réservé au porteur : tenu.**
- L'envoi, la publication, les réglages, les commandes, les invitations et les dépenses sont ses gestes, prix dits d'abord.
- Aucune clé, aucun lien, aucune capture des Logs ou d'une réponse n'est demandé.
- Le guide demande encore des captures des pages d'App Store Connect et l'identifiant numérique de l'app (4.1). Ces demandes datent du 22 décembre et portent sur des valeurs publiques. Je les laisse ; à vous de dire si l'interdit du brief les vise.

## Corrections

### 1. La date de sortie de l'« En bref » perd ses deux conditions
- **Actuel**, chemin, partie 0 :
  - ligne 4 : « Le plus probable : l'envoi le mardi 29 ou le mercredi 30 » ;
  - ligne 5 : « au plus tôt le mercredi 30 décembre, plus probablement entre le 31 décembre et le lundi 4 janvier ».
- **Proposé**, ligne 5 : « Avec un envoi le 28 et un accord d'Apple du premier coup, la sortie tombe au plus tôt le mercredi 30 décembre, plus probablement entre le 31 décembre et le lundi 4 janvier. Avec un envoi le 29 ou le 30, comptez un ou deux jours de plus. Si Apple demande une correction, deux à quatre jours de plus. Ce n'est pas un engagement. »
- **Raison** : le guide 5.2 donne cette fourchette « pour un envoi le lundi 28 » et « si Apple accepte du premier coup ». Le chemin juge lui-même l'envoi du 28 moins probable que le 29 ou le 30. La fourchette sans conditions est une sur-promesse.

### 2. Le texte du jour 28 : statut dépassé, et les textes du repli passés sous silence
- **Actuel** :
  - partie 0, ligne 6 : « il manque un texte. Il est écrit et en vérification » ;
  - le même statut au samedi, au dimanche (« s'il a passé sa vérification »), au repli, en partie 2, en partie 5 ligne 12 ;
  - « Après la sortie », la ligne de la case à pourvoir ;
  - partie 9, point 2.
- **Proposé**, ligne 6 : « Le texte du jour 28 a passé ses cinq vérifications. Il entre au lot après quatre retouches de mots, et doit être en ligne avant l'envoi, au mieux avec la version du dimanche. Il suffit pour un envoi le 28. Un envoi le 29 demande un texte de plus, un envoi le 30 deux de plus : ils sont en écriture, sans garantie. »
- **Proposé**, ailleurs :
  - aligner le statut partout ;
  - retirer « le texte du jour 28 ne passe pas sa dernière vérification » de la liste des retards ;
  - retirer la ligne « case à pourvoir » d'« Après la sortie », ou la garder comme « sans objet depuis le 25 décembre ».
- **Raison** : c'est le fait récent du brief. Surtout, le scénario jugé le plus probable (29 ou 30) dépend de textes non écrits, et l'« En bref » ne le dit pas.

### 3. Dimanche : rien ne dit au porteur d'attendre la nouvelle version pour répondre
- **Actuel** : geste 6, « Dimanche 27, avant 18h : jouer avec la nouvelle version : répondre au texte du jour ». Le samedi dit : « Il joue comme d'habitude. »
- **Proposé**, geste 3 du chemin et guide 1.3 : « Ce dimanche, ne répondez pas au texte du jour avant d'avoir installé la nouvelle version : nous vous écrivons vers 17h. Si vous avez déjà répondu, dites-le-nous : le soir de jeu passe au lundi. »
- **Raison** : s'il répond le matin avec la version 24, il n'a plus rien à répondre à 17h. Le soir ne compte pas, et l'envoi recule d'un jour sans qu'il sache pourquoi.

### 4. Partie 4, « Ce que cela coûte » : « rien avant 17h30 » est faux
- **Actuel** : « Rien si le serveur est à jour le dimanche avant 17h30. »
- **Proposé** : « Rien si le serveur est à jour avant 15h. Entre 15h et 17h30, la version est en ligne, mais l'application arrive trop tard pour votre réponse d'avant 18h : vous la jouez lundi, et l'envoi part mardi 29. Après 17h30, le serveur attend le lundi 18h30, et l'envoi part au plus tôt le mercredi 30. »
- **Raison** : la fabrication prend 15 à 20 minutes, et Apple 10 à 30. Un serveur à jour à 17h20 ne donne pas l'application avant 18h. La partie 1 le dit déjà (« si la version n'est pas dans TestFlight vers 17h… »).

### 5. L'essai sur un vrai appareil : bloquant avant l'envoi, mais sans ligne ni date
- **Actuel** :
  - partie 3.2 : « Proposition, non appliquée au guide […] À trancher par UX et Juridique » ;
  - rien au samedi, rien en partie 5 ;
  - le lundi suit l'ancien geste, effacer depuis Moi.
- **Proposé** :
  - une ligne au samedi et en partie 5 : « L'essai de "Quitter" puis "Tout effacer" sans cercle, sur l'iPhone du porteur : UX et Juridique décident du geste, le guide 3.5 est corrigé et relu. Pour samedi 26. » ;
  - dans le geste 11, « selon le guide corrigé ».
- **Raison** : les renvois le disent bloquant avant l'envoi (D-117 point 4 d). Un pas bloquant sans responsable ni date glisse.
- **Circuit** : c'est un changement de parcours, qui passe par UX. Même remarque, plus légère, pour le geste neuf de 3.3 geste 9 (le portrait de Camille). Le guide ne sait pas s'il sera vide. L'équipe le lit dans le code avant lundi.

### 6. Partie 7 : « avec une nouvelle relecture d'Apple pour la fiche » est affirmé sans réserve
- **Actuel** : « l'ajouter juste après la sortie, par le seul serveur, avec une nouvelle relecture d'Apple pour la fiche ».
- **Proposé** : « …par le seul serveur. La page "Confidentialité de l'app" devra gagner son sixième type le même jour. Savoir si Apple demande alors une nouvelle relecture est à vérifier à la source avant la question. »
- **Raison** : de mémoire, Apple laisse modifier cette page sans envoyer de version. Je ne peux pas le vérifier. L'argument pèse sur le choix du porteur : il doit être sûr, ou dit incertain.

### 7. Partie 3.4 : la limite d'Apple et le « refus probable » sont donnés comme des faits
- **Actuel** : « Apple en accepte 4 000 » ; « sans lesquelles un refus est probable ».
- **Proposé** : « Apple en accepte 4 000, de mémoire : octets ou signes, à vérifier, car la version resserrée n'a que 100 de marge » ; « sans lesquelles, d'après Juridique, un refus est probable ».
- **Raison** : le guide marque cette limite « de mémoire ▲ ». Le chemin doit en faire autant.

### 8. Geste 9 : « Trois vérifications » ne dit pas lesquelles
- **Actuel** : « Trois vérifications, puis récupérer les quatre images de la fiche ».
- **Proposé** : « Récupérer les quatre images de la fiche et les regarder, noter le numéro de la version, ouvrir la page de confidentialité (guide, 1.2 à 1.4) ».
- **Raison** : un geste remis au porteur doit se comprendre seul.

### 9. « Une règle recommandée par Juridique s'ajoute » : elle n'est pas décidée
- **Actuel**, fin de « La sortie » : « Une règle recommandée par Juridique s'ajoute : […] ».
- **Proposé** : « Juridique recommande d'ajouter une règle : […]. Elle sera inscrite au journal avant la sortie, par délégation, et vous sera dite en une ligne. »
- **Raison** : le journal ne la porte pas, et « s'ajoute » la donne pour acquise.

### 10. Le numéro `1.0 (25)` donné comme certain dans les tableaux
- **Actuel**, dimanche et geste 5 : « lire son numéro, `1.0 (25)` ».
- **Proposé** : « sans doute `1.0 (25)` ».
- **Raison** : la partie 3.1 dit elle-même qu'il peut être plus grand.

### 11. Guide : trois restes de l'ancienne version
- **Tête de la partie 4.**
  - Actuel : « Les pages 4.1 à 4.4 […] vous pouvez les remplir avant le jour de l'envoi ».
  - Proposé : « Les pages 4.1 à 4.3 […] ; la 4.4 aussi, une fois votre réponse donnée sur l'e-mail ».
- **4.4, point 3.**
  - Actuel : « la connexion par e-mail n'existe pas encore ».
  - Proposé : « la connexion par e-mail est éteinte ».
- **5.2 et le chemin.**
  - Actuel : « un à deux jours » dans le guide, « un à trois jours » dans le chemin.
  - Proposé : « un à trois jours » aux deux endroits.
- **Raison** : ces trois passages contredisent les avertissements ajoutés le 25.

### 12. Guide : l'historique en tête
- **Actuel** : deux paragraphes d'historique des relectures avant la première ligne utile.
- **Proposé** : les déplacer à la fin, sous « Historique des relectures », au-dessus de « Renvois ». En tête, une seule ligne : « Mis à jour le 25 décembre pour la nouvelle version. »
- **Raison** : le porteur lit ce guide le jour de l'envoi. Ces paragraphes sont du commentaire d'équipe, avec des codes de décision.

## Les questions de la partie 8

**Le classement est juste.**
- Les trois questions reviennent bien au porteur : l'e-mail et le premier passage (D-110 point 3), le lien de coupure avec son coût (D-101 point 2), l'essai de l'alerte (D-063, D-102 point 3).
- « Ce qui n'est pas une question » est juste aussi.

**Il manque l'option recommandée de chaque QCM.** Les trois QCM, une fois écrits, repassent par le circuit.

**Question 1, ma recommandation : « L'e-mail avant l'envoi (Recommandé) ».**
- **Sa justification, en une ligne** : « C'est ce que vous avez demandé le 23 décembre : tout avant la sortie. Coût : le domaine, X € par an, environ une heure de vos gestes, et un à deux jours de plus avant l'envoi. »
- **L'autre option** : « L'envoi sans l'e-mail : un à deux jours plus tôt chez Apple, aucune dépense maintenant. Mais c'est un premier passage avant la version complète : l'e-mail arrive après la sortie. »
- **Pourquoi** :
  - D-110 point 1 est sa parole la plus récente, et elle nomme la connexion par e-mail.
  - D-110 point 3 réserve au porteur seul le choix d'un premier passage. L'équipe ne peut donc pas recommander l'option qui défait sa décision sans fait nouveau fort. Un ou deux jours n'en sont pas un.
  - Le coût est faible : 6 à 10 € par an.
- **Trois conditions** :
  - Le prix du domaine et celui du service d'envoi sont lus à la source avant le QCM. D-063 veut le montant, pas « à confirmer ».
  - Le renouvellement annuel est dit.
  - Si le service s'avère payant, ou si la mise en route demande plus de deux jours, la recommandation est à revoir.
- **Ce qui plaide pour l'autre option, à dire franchement dans la ligne** : l'e-mail est un chemin jamais essayé, que le relecteur d'Apple peut emprunter.

**Questions 2 et 3, mes suggestions : « Oui, avant l'envoi » et « Oui ».**
- Elles coûtent 0 € pendant la période gratuite.
- Sans elles, la coupure en un geste et l'alerte restent sans preuve pendant toute la relecture.
- Je n'ai pas lu la page du lien de coupure : ce sont des suggestions.

**La raison écrite reste sans réponse.** Les trois questions peuvent partir quand même, car elles conditionnent le travail du samedi. Le message doit alors dire que le calendrier en dépend.

## Ce qui part au porteur

**Ni le chemin entier, ni l'« En bref » tel quel.** Un message court, qui répond d'abord à sa question (« quand ? »), puis donne ses journées. Le chemin reste la référence de l'équipe, cité à la fin. Le QCM suit quand il a dit avoir lu.

> **Quand Elenchos sera sur l'App Store**
>
> Au plus tôt le mercredi 30 décembre, si tout passe du premier coup. Plus probablement entre le 31 décembre et le lundi 4 janvier, et quelques jours de plus si Apple demande une correction. Ce n'est pas un engagement : Apple ne garantit aucun délai, et les fêtes peuvent l'allonger.
>
> **Pourquoi pas plus tôt.** Le jeu complet tourne dans Chrome depuis ce soir. L'iPhone a besoin d'une nouvelle version de l'application. C'est elle qui partira chez Apple, et vous la jouez un soir avant.
>
> **Ce que nous visons.** C'est une proposition : le jour de l'envoi reste votre choix.
> - **Samedi 26.** Nous finissons et relisons la nouvelle version. Vous recevez trois questions (5 minutes). Si le lien du relecteur d'Apple n'est pas encore fabriqué, c'est le moment (15 minutes, jamais de 17h30 à 18h30).
> - **Dimanche 27.** Nous mettons le serveur à jour avant 15h, et nous vous écrivons vers 17h. Vous installez la nouvelle version, vous répondez au texte du jour avant 18h, puis vous regardez la révélation. Ce jour-là, attendez notre message pour répondre. Environ 30 minutes.
> - **Lundi 28.** Deux réglages le matin, la vidéo pour Apple avant 17h puis après 18h, et l'envoi le soir. Environ trois heures, en quatre fois, avec le guide.
> - **Ensuite.** Apple relit. Vous n'avez rien à faire, et vous jouez comme d'habitude.
> - **Le jour où Apple dit oui, un matin de semaine.** Vous publiez, puis vous invitez vos proches sur iPhone. 20 minutes.
>
> **Ce qui peut faire reculer.** Chaque pas manqué recule l'envoi d'un jour. Le plus probable est un envoi le mardi 29 ou le mercredi 30. Chaque jour de retard demande aussi un texte d'avance de plus : ils sont en écriture, sans garantie.
>
> **Trois choses à savoir.**
> - Trois questions vous arrivent demain, chacune avec son prix : la connexion par e-mail, le lien qui coupe le jeu en cas de fuite, et l'essai de l'alerte du nettoyage.
> - Ce calendrier suppose que la raison écrite par le joueur arrive après la sortie. Si vous la voulez dans la première version, il change.
> - Nous réparons un défaut trouvé en relisant le code : un relecteur d'Apple qui quittait le cercle de démonstration n'était jamais effacé. Aucune donnée d'un vrai joueur n'est en cause.
>
> Le détail : `docs/etape-6/chemin-app-store.md`. Vos gestes : `docs/etape-6/pas-a-pas-app-store.md`.

Le guide n'est pas renvoyé en entier maintenant. Il sert le dimanche (1.3) et le lundi.

## Ce qui est correct, à ne pas retoucher

- Le tableau des textes et le compte au jour d'ouverture.
- L'ordre serveur puis application, et la précaution sur l'outil de fabrication.
- La partie 4, hors correction 4 : la prudence est dite comme une conduite de l'équipe, que le porteur peut lever.
- La partie 9 : elle dit franchement ce qui n'est pas atteignable.
- Les avertissements du guide en 4.4, 4.5 c, 4.5 i et 6.3.
- Les règles 1 à 4 du guide et la liste « jamais ».

## Limites

1. **Je n'ai pas relu `docs/decisions.md`, `docs/projet.md` ni `docs/vision.md` en entier**, contre ma règle. J'ai lu D-063, D-101, D-102, D-110, D-140, D-141 et le début de D-142. Pour les lignes rouges, je me fie à Cohérence, qui n'en voit aucune touchée. Pour D-126 points 5 e et 8, je me fie au résumé de `CLAUDE.md` et au guide de l'alerte.
2. **Les libellés sont vérifiés dans les fichiers de mots, pas à l'écran.** Trois points ne sont pas lus dans le code :
   - l'ordre exact du défi (la carte qui s'ouvre au premier toucher d'une position) ;
   - le contenu des Réglages depuis « Nomme ton cercle » ;
   - le portrait des membres inventés.
3. **Rien sur Apple n'est vérifiable ici** : délais, limite de 4 000, relecture après un changement de la page de confidentialité, numéro 1.0.1, certificats. Tout est de mémoire, chez l'auteur comme chez moi.
4. **Le moment où le texte du jour s'ouvre** fonde la correction 3. Je le déduis du guide 1.1, je ne l'ai pas lu dans le contrat.
5. **Le compte des textes** repose sur les faits du brief. Je n'ai rien ouvert sous `jeu/textes/` ni sous `docs/essai/`.
6. **La recommandation sur l'e-mail suppose les prix confirmés à la source.** Elle ne pèse pas le risque technique du service d'envoi, que je n'ai pas étudié.
7. **Le message proposé est un livrable.** Une fois les prix et les statuts mis à jour, il lui faut sa propre relecture courte.
8. **À voir sur un vrai téléphone, avec le porteur** : que le dimanche tienne en 30 minutes, et que le lundi tienne en quatre fois sans chevaucher 17h30.

Fichiers relus :
- `docs/etape-6/chemin-app-store.md`
- `docs/etape-6/pas-a-pas-app-store.md`
- `docs/etape-6/rapports/chemin-apple-construit.md`
- `docs/etape-6/rapports/chemin-apple-coherence.md`
- `jeu/DECISIONS-TECHNIQUES.md` (1.10)
- `.github/workflows/app-testflight.yml` (déclencheur)
- `docs/etape-6/sortie/alerte-du-nettoyage.md` (heures et coût)
