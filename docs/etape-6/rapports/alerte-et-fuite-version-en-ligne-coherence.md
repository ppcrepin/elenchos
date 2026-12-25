<!-- Rapport de Cohérence, recopié mot pour mot par l'orchestrateur (25 décembre 2026). -->

# Le guide de l'alerte et la page des fuites, version en ligne : le rapport de Cohérence

Pages relues :
- `docs/etape-6/sortie/alerte-du-nettoyage.md`
- `docs/etape-6/sortie/si-les-donnees-fuient.md`

Rapport de l'auteur : `docs/etape-6/rapports/alerte-et-fuite-version-en-ligne-construit.md`.

## Verdict

**Compatible avec réserves**, pour les deux pages.

- Aucune décision n'est modifiée sans le dire. Aucune ligne rouge n'est touchée.
- Le guide de l'alerte n'a aucun écart bloquant. L'accord écrit pour la dépense de l'essai reste à obtenir avant que le porteur ne lance quoi que ce soit : le guide le dit déjà.
- La page des fuites a deux écarts à corriger avant l'envoi (écarts 1 et 2) et trois petits (écarts 3 à 5).
- La contradiction sur la capture des Logs n'est pas dans ces deux pages. Elle est dans le journal (D-141 point 5) et dans `note-mise-en-ligne.md`, ligne 78 (écart 6).

## Les trois points du brief

**Une dépense sans prix dit d'abord (D-063) : non.**
- Guide : le prix est dit en tête, pour chaque essai, avec le pire cas (environ 2 centimes). La phrase « Ne lancez pas l'essai avant de nous avoir écrit votre accord » est là.
- Le calcul tient : 14,40 € hors taxes pour 30 jours font environ 0,0004 € TTC la minute, et 0,024 € l'heure.
- Page des fuites : la commande du lien de coupure a son prix (partie 6), celle du lien du relecteur dit « coût dit avant », l'avocat dit « aucune dépense sans votre accord écrit ».
- À dire dans le QCM d'accord, pas dans le guide : un essai refusé (« Rien n'a été envoyé. ») est aussi une commande facturée. L'accord doit couvrir chaque lancement, réussi ou non, et le pire cas.

**Une demande de valeur, de clé, de lien ou de capture (D-048, D-120) : non.**
- Guide : chaque message demandé au porteur est une phrase fixe ou un mot seul (« Essai reçu. », « Pas de pret après le redémarrage. », « Scalingo pas reconnu. », « Aucun appareil. », « Essai manqué. », le mot d'erreur). C'est ce que D-120 point 2 permet.
- `COMPTE_PORTEUR` : sa valeur est un pseudo (`jeu/src/serveur/config.ts`, l. 27). « Ne nous écrivez jamais sa valeur » est donc juste.
- Page des fuites : rien n'est demandé. « Ne l'envoyez jamais, ni à nous ni ailleurs » pour `ALERTE_PORTEUR` est fidèle à D-126 point 8.

**Mes corrections 1 à 6 du 24 décembre : elles tiennent toutes.**
- 1 et 2 : « Chaque essai », la phrase de l'accord et « période gratuite » sont là.
- 3, 4, 5 et 6 : les textes proposés y sont mot pour mot.
- 7 (facultative) : l'auteur est allé plus loin que ma proposition. Je disais « n'y touchez pas » ; le guide dit « S'il y est, supprimez-le ». C'est fidèle à D-068 (« il est retiré du serveur après usage »), conditionnel, et placé avant le redémarrage. Je l'accepte : ce n'est pas un écart.

## Écarts

### 1. Page des fuites, partie 6 : « ni une sauvegarde restaurée sans l'équipe » (à corriger)

- **Actuel** : « **Effacer une trace** : ni journaux, ni e-mails reçus, ni l'application ou la base chez Scalingo, ni « Tout effacer » sur votre compte, ni une sauvegarde restaurée sans l'équipe. »
- **Source** : D-120 point 2. « Jamais un agent, ni directement, ni par le porteur. » Et : « La conduite sûre […] tant que l'outil et son pas-à-pas n'existent pas : couper le jeu, arrêter les serveurs, ne pas restaurer. » Le LISEZMOI de la base le dit encore à la version en ligne (`jeu/src/base/LISEZMOI.md`, l. 117 : « Aucune commande n'existe encore »).
- **Défaut** : « sans l'équipe » laisse croire qu'avec l'équipe, on restaure. La décision dit qu'aujourd'hui on ne restaure pas, et que l'équipe ne touche jamais la base.
- **Proposé** : « …, ni une sauvegarde restaurée. Aujourd'hui, on ne restaure pas : l'outil pour le faire sans risque n'existe pas encore. Si la base est abîmée, laissez le jeu coupé et écrivez-nous d'abord. »
- Je n'ajoute pas « appeler un développeur » : c'est une dépense, et sa question n'est pas encore posée au porteur (D-120 point 2).

### 2. Page des fuites, partie 2, geste 3 : « Le jeu reste coupé, même si Scalingo redémarre le serveur. » (à corriger)

- **Actuel** : la phrase, sans réserve.
- **Source** : `jeu/CONTRAT.md`, l. 1150. « Couper le jeu avant de restaurer ne le garde pas coupé : la copie, prise d'ordinaire jeu ouvert, le rouvre à la relecture suivante. »
- **Défaut** : vraie pour un redémarrage, fausse après une restauration. Dans une fuite, le porteur peut penser à restaurer.
- **Proposé** : garder la phrase, et ajouter : « Seule une sauvegarde restaurée le rouvrirait : n'en restaurez pas (partie 6). »
- Les écarts 1 et 2 se corrigent ensemble : la partie 6 donne l'interdit, le geste 3 donne la raison.

### 3. Page des fuites, partie 3 : le journal des effacements manque (à corriger, mots à Juridique)

- **Actuel** : la liste « Ce sont les réponses chiffrées […] les départs des cercles […] » ne le nomme pas.
- **Source** : la table existe depuis la première migration, donc en ligne (`jeu/src/base/migrations/0001-tables.sql`, l. 509-512 : un numéro de joueur et la date de l'effacement). `docs/etape-6/donnees.md`, l. 339, la décrit comme « l'identifiant tiré au hasard du journal des effacements (P-32 […] si l'avocat l'admet) ».
- **Défaut** : la liste commence par « Ce sont », elle se présente comme complète. La page vient d'y ajouter les départs, table de même nature. L'oubli devient visible.
- **Proposé**, à faire valider par Juridique : après les départs, « le journal des effacements (pour chaque compte effacé, un numéro tiré au hasard et la date ; ni pseudo, ni réponse) ».
- Je ne donne pas de durée : je ne l'ai pas lue. Juridique la reprend de P-32.

### 4. Page des fuites, geste 3 : « ménage » à côté de « nettoyage » (vocabulaire)

- **Actuel** : « Ni message de 18h, ni ménage, ni « Tout effacer ». » et « une demande d'un joueur, un ménage ». La partie 1 et la ligne `APPLE_CLE_MESSAGES` disent maintenant « nettoyage ».
- **Source** : D-126 point 8 a. « Nettoyage » est le mot retenu pour le porteur ; « ménage » est écarté pour son double sens. Le guide de l'alerte dit : « Dans le journal, le nettoyage s'appelle `menage`. »
- **Défaut** : deux mots pour la même chose dans la même page, depuis la mise à jour.
- **Proposé** : « ni nettoyage » et « un nettoyage », aux deux endroits.

### 5. Page des fuites, partie 1 : « Ce qui n'est pas une fuite » sans son statut (léger)

- **Actuel** : « **Ce qui n'est pas une fuite** : le message « Le nettoyage du jeu n'est pas passé cette nuit… ». »
- **Source** : D-126 point 8 c. « Lecture de Juridique, à confirmer par l'avocat. »
- **Défaut** : dans le guide, j'avais laissé passer : il donne un geste. Ici, c'est la page de droit. L'en-tête dit « Juridique n'est pas avocat », ce qui couvre en partie.
- **Proposé**, facultatif : « **Ce qui n'est pas une fuite, d'après Juridique** : … ». À laisser tel quel si le Vérificateur juge l'en-tête suffisant.

### 6. La capture des Logs de D-141 point 5 (à corriger hors des deux pages)

- **Actuel** : D-141 point 5, « Le contrôle est fait (capture de l'onglet Logs envoyée par le porteur, vers 18h40) ». Les deux pages interdisent cette capture.
- **Source** : D-052 point 3, « aucun journal ne va aux agents » ; l'option « aussi des extraits de journaux » y est écartée. D-048 : « en cas d'incident, c'est le porteur qui regarde ». D-120 point 2 : « ni une capture d'écran ».
- **Où est la contradiction** : pas dans les deux pages, qui appliquent la règle. Elle est à deux endroits.
  - Le journal consigne la capture sans dire qu'elle s'écarte de D-052 point 3.
  - `docs/etape-6/sortie/note-mise-en-ligne.md`, l. 78, l'admet : « Si vous nous envoyez une capture du journal, que cette ligne n'y soit pas. » Sa ligne 39 dit le contraire : « Ni le lien, ni une capture du journal. » Le porteur a suivi une note qui se contredit.
- **Proposé** :
  1. Ne rien changer aux deux pages.
  2. Un complément daté sous D-141 (l'entrée ne se réécrit pas) : la capture a été reçue contre D-052 point 3 et D-048 ; ce qui en a été lu ; aucun nombre de la vraie base consigné ; la règle tient.
  3. `note-mise-en-ligne.md`, l. 78 : remplacer la dernière phrase par « Ne nous envoyez aucune capture du journal : les mots suffisent. »
  4. Une ligne au porteur, sans reproche : pour la suite, les mots suffisent, jamais de capture.
  5. À Juridique de dire si cela mérite une ligne au registre. La page des fuites, partie 3, y range « un doute écarté, avec sa raison ». Je ne tranche pas.

## Les quatre points signalés par l'auteur

| Point | Faut-il corriger ? | Comment |
|---|---|---|
| « Quitter » refusé, jeu coupé | Non | La page ne dit rien de faux : les joueurs lisent « Elenchos ne répond pas ». Ne pas allonger la page d'urgence. |
| Une sauvegarde restaurée rouvre le jeu | Oui | Écart 2. |
| « ni une sauvegarde restaurée sans l'équipe » | Oui | Écart 1. |
| Le journal des effacements absent de la liste | Oui | Écart 3, mots à Juridique. |

Deux autres points de l'auteur :
- **Ligne `VAPID_…`** : la ligne `APPLE_CLE_MESSAGES` dit « sur l'iPhone », ce qui annonce un pendant. Ajout proposé, par cohérence interne : « Pas de message de 18h, ni d'alerte du nettoyage, dans Chrome avant les clés neuves. » Petit.
- **`COMPTE_PORTEUR` dans la page des fuites** : rien à ajouter. Le guide de l'alerte le fait retirer, c'est le bon endroit.

## Le reste du format

- **Décisions modifiées** : aucune de neuve. Les exceptions déjà listées en fin de page des fuites sont inchangées.
- **Contradictions internes** : écarts 2 et 4. Rien dans le guide.
- **Contradictions entre les deux pages** : aucune. « Période gratuite » (guide) et « essai gratuit » (page des fuites, partie 6) : écart voulu, à laisser.
- **Lignes rouges** : non touchées. L'alerte ne va qu'au porteur (D-125 point 2).
- **Statuts** : écart 5. Les deux en-têtes disent « pas encore relu » : à mettre à jour après cette passe et celle du Vérificateur.
- **Fidèles, vérifiés** :
  - la phrase du jeu coupé, mot pour mot (D-118 point 10 a), avec l'ancienne phrase pour l'application d'essai ;
  - le texte de l'alerte et la ligne du registre (D-126 point 8 a et c) ;
  - « en ligne depuis le 25 décembre au soir » (D-141 points 4 et 5) ;
  - `ALERTE_PORTEUR` dit manquant au démarrage (D-141 point 5), que le guide annonce comme normal ;
  - « un message exceptionnel », « ratifié par vous » (D-078, D-101).
- **Forme (D-082)** : aucun code de décision dans le corps des deux pages ; les renvois sont à la fin.
- **Hors sources, hypothèses raisonnables, à laisser** : le contrôle par `"pret"` ; les messages courts « Aucun appareil. », « Essai manqué. », « Pas de pret après le redémarrage. » ; la sous-puce `cercles vides` ; la phrase sur l'application d'essai plus ancienne ; « un essai réussi ne dit rien de ces jours-là ».
- **Inventions** : aucune relevée.

## Décisions antérieures touchées

Aucune n'est modifiée par les deux pages. Les écarts 1 et 2 appliquent D-120 point 2. L'écart 4 applique D-126 point 8 a. L'écart 6 applique D-052 point 3 et D-048, et demande un complément sous D-141.

## Limites

- **Le diff n'a pas été lu.** Je n'ai pas d'outil pour lancer `git`. J'ai lu les deux pages en entier dans leur état actuel, et le tableau des changements de l'auteur.
- **Lecture partielle des sources.** Lus dans `docs/decisions.md` : D-048, D-052, D-063, D-068, D-078, D-101, D-102, D-125, D-141, D-120 (en-tête, points 1 à 3), D-118 point 10 a, D-126 point 8 (a à c). Non lus : le reste du journal, `docs/projet.md`, `docs/vision.md`. Vingt minutes visées.
- **Le code est peu lu.** J'ai vérifié quatre faits : la table `effacement` (migration 0001), la table `depart` (0015), la valeur de `COMPTE_PORTEUR` (un pseudo), les lignes 20 et 1150-1152 de `jeu/CONTRAT.md`, et la ligne 117 du LISEZMOI de la base. Pour tout le reste (phrases de l'outil, numéros de ligne, heures), je me fie au rapport de l'auteur.
- **Non vérifié** : « gardez votre ligne telle quelle » (guide, « Ensuite ») renvoie à `alerte-puis-nettoyage-juridique.md`, que je n'ai pas ouvert, et que je n'ai pas trouvé cité dans le journal. La phrase ne change pas la ligne du registre de D-126 : je la laisse.
- **Non vérifié** : la note d'équipe de la page des fuites dit encore « D-107 n'est que proposée tant que le porteur n'a pas répondu ». Je n'ai pas relu D-107 ; à contrôler par l'orchestrateur.
- **Écart 3** : la durée de garde du journal des effacements et l'avis de l'avocat (« si l'avocat l'admet ») ne sont pas lus. Les mots sont une proposition.
- **Écart 6** : je ne sais pas ce que l'équipe a écrit au porteur en lui envoyant le contrôle, ni ce que montrait la capture. Je juge sur le journal et sur la note seuls.
- **Le prix** vient des pages de Scalingo lues le 23 décembre ; la fin de la période gratuite est « vers le 20 janvier 2027 ».
- **À essayer avec le porteur** : le guide en entier, un matin et un soir ; et la lecture de la partie 6 corrigée : comprend-il qu'on ne restaure pas, même avec l'équipe ?
- Aucune recherche n'a porté sur `docs/` ou `jeu/` en entier. Rien n'a été ouvert sous `a-ne-pas-ouvrir`, `jeu/textes/` ni `docs/essai/`.
