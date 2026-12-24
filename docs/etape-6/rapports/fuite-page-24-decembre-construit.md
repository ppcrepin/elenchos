# La page « Si les données fuient », mise à jour du 24 décembre : ce qui est écrit

*Recopié par l'orchestrateur, d'après le rapport de l'auteur (Juridique, avec Back-end) du 24 décembre 2026. Travaux en cours, non relus.*

Juridique, avec Back-end pour l'exactitude. Page modifiée en place : `docs/etape-6/sortie/si-les-donnees-fuient.md`. Rien n'est commité. Non relu : la page repasse par Cohérence puis le Vérificateur, sur le modèle de relecture (D-071).

## 0. Où était la phrase

« Le message de 18h continue. » est bien dans la page, mot pour mot. Elle est à un seul endroit : partie 2, geste 6, tableau, ligne `SECRET_SESSION`, colonne « Ce qui casse ». Aucun passage de remplacement à chercher.

## 1. Le diff en clair

**a. En-tête en italique**, ajout en fin de ligne :
- Avant : « … Partie 2 mise à jour le 23 décembre, pour la coupure par le lien. »
- Après : « … Partie 2 mise à jour le 23 décembre, pour la coupure par le lien. Mise à jour le 24 décembre (supprimer les sessions), non encore relue. »

**b. Ligne `SECRET_SESSION`, colonne « Comment »**, ajout après « Jeu coupé, rien ne presse. » :
- Après : « **Puis supprimez les sessions**, avant de rouvrir le jeu. Sinon, elles restent en base jusqu'à 30 jours, et le message de 18h part encore vers les anciens appareils. C'est votre décision : elle efface les abonnements au message de 18h de tous les joueurs. Aucune commande ne le fait encore : l'équipe l'écrit, vous la lancez. À vérifier : par où elle passera, et son coût. »

**c. Ligne `SECRET_SESSION`, colonne « Ce qui casse »** :
- Avant : « Le message de 18h continue. »
- Après : « Sessions supprimées, plus personne ne reçoit le message de 18h avant de s'être reconnecté. Cela vaut aussi pour l'avis aux joueurs de la partie 4. »

**d. Partie 4, « Par où », point 2** :
- Avant : « Ce message n'atteint que ceux qui ont accepté le message de 18h ; »
- Après : « Ce message n'atteint que ceux qui ont accepté le message de 18h. Si les sessions ont été supprimées (partie 2, `SECRET_SESSION`), il n'atteint que ceux qui se sont reconnectés depuis ; »

**e. Paragraphe « Limites »**, dans « jamais essayés sur le vrai jeu » :
- Avant : « … le changement de `SECRET_SESSION` (lu dans le code par Back-end) ; »
- Après : « … le changement de `SECRET_SESSION` (lu dans le code par Back-end), la suppression des sessions (aucune commande encore) ; »

**f. Note d'équipe (à ne pas coller)**, une phrase ajoutée à la fin : « Le 24 décembre, Juridique, avec Back-end, ajoute l'étape « supprimer les sessions » (ligne `SECRET_SESSION`, partie 4 point 2, limites), d'après D-126 (« À aligner ») et `rapports/lot7-serveur-tour10-construit.md`, partie 5 : à relire par Cohérence et le Vérificateur, sur le modèle de D-071. »

Aucun code de décision nouveau dans le corps. Seul le corps gagne « À vérifier ».

## 2. Chaque fait et sa source

Code lu par `git -C (copie de l’intégration 3) show 11e8f21:…` (tête de l'intégration 3), sauf mention contraire.

1. **Changer `SECRET_SESSION` ne supprime pas les sessions.** Elles restent en base avec leurs abonnements jusqu'à leur échéance. Le message de 18h part encore vers ces appareils, car l'envoi ne lit ni la session ni le secret. Source : `jeu/src/serveur/sessions.ts`, l. 6 à 11. Relevé dans `rapports/lot7-serveur-tour10-construit.md`, partie 5. La revue juge cette note « exacte » (`rapports/lot7-serveur-tour10-revue-code.md`, point 5).
2. **L'étape est `toutDeconnecter`.** Elle supprime toutes les sessions, et les abonnements partent avec elles. Plus personne ne reçoit le message de 18h avant de s'être reconnecté. Sources : `jeu/src/serveur/restauration.ts`, l. 900 à 913 (`DELETE FROM session`, sous le module du ménage) ; `jeu/src/base/LISEZMOI.md`, l. 197 ; `sessions.ts`, l. 9 à 11.
3. **Les abonnements dépendent de la session.** Une clé étrangère `ON DELETE CASCADE` les lie : abonnements d'Apple (`migrations/0001-tables.sql`, l. 411 à 417) et des navigateurs (`migrations/0012-porte-web.sql`, l. 31 à 40).
4. **« Jusqu'à 30 jours ».** Une session de compte dure 30 jours, prolongés à chaque ouverture (`sessions.ts`, l. 13 et 23). Le ménage efface chaque jour les sessions échues (`jeu/DECISIONS-TECHNIQUES.md`, table des rôles, ligne `menage`). Après le changement, un ancien jeton n'ouvre plus rien, donc plus rien ne prolonge. C'est ma déduction, pas un essai.
5. **Aucune commande n'existe.** Le LISEZMOI, l. 116 : « Aucune commande n'existe encore : chaque geste est une fonction de `src/serveur/restauration.ts`, appelée par un développeur. » Ni `package.json` ni `jeu/outils/` n'ont de commande pour cela. Sur la version en ligne, `restauration.ts` n'existe même pas : absent de `origin/mise-en-ligne` (`077b7c0`) et de `origin/main` (vérifié par `git cat-file`). D-126 point 4 c le dit aussi : « ni en ligne, ni porté par un outil ».
6. **C'est la décision du porteur.** Supprimer un abonnement « serait effacer pour de bon une donnée de joueur, ce qui reviendrait au porteur (D-102 point 3) » (D-117 point 7 a). « Tout déconnecter » en relève s'il supprime les abonnements : « C'est donc la décision du porteur » (D-120, « Lecture de l'équipe »).
7. **« L'équipe l'écrit, vous la lancez. »** D-120 point 2 : pour la restauration, le porteur lance chaque pas, jamais un agent (D-048, D-043 point 3). J'applique la même règle ici, par analogie. Aucune décision ne le dit pour la fuite.
8. **« Avant de rouvrir le jeu ».** Jeu coupé, aucune session neuve ne s'ouvre : chaque échange de `/api/` répond 503 (`jeu/CONTRAT.md`, partie 13, l. 44). Ce moment ne touche donc que les anciennes sessions. Plus tard, l'étape supprimerait aussi les sessions ouvertes depuis la réouverture. C'est ma lecture.
9. **L'avis de la partie 4 passe par le message de 18h** : la page le dit (partie 4, point 2). Avec le fait 2, il n'atteint donc que les joueurs reconnectés.
10. **`DECISIONS-TECHNIQUES.md`, « l. 154 ».** À `11e8f21`, la phrase est l. 177 : « Le changer déconnecte tout le monde, sans perdre aucun compte. » L'étape n'y est toujours pas. Ce fichier n'est pas à moi : il reste dans la liste « À aligner » de D-126.

**Décisions touchées** : aucune modifiée. La page applique D-117 point 7 a et D-120 (lecture de D-102 point 3).

## 3. La phrase prête pour la mise en ligne

Elle va dans la partie 2, geste 3, deuxième sous-puce. Ne la poser que le jour où la version qui porte la phrase courte est en ligne.

- Avant : « Les joueurs lisent « Elenchos ne répond pas pour l'instant. Réessaie dans quelques minutes. » Ni message de 18h, ni ménage, ni « Tout effacer ». »
- Après : « Les joueurs lisent « Elenchos ne répond pas. Réessaie dans un moment. » Ni message de 18h, ni ménage, ni « Tout effacer ». »

Le texte exact à coller entre les guillemets : `Elenchos ne répond pas. Réessaie dans un moment.`

Sources :
- D-118 point 10 a ; D-119 point 5 e (« vaut partout ») ;
- `jeu/public/textes/commun.js`, l. 107 (`injoignable`) ;
- `jeu/tests/navigateur/coupure.test.ts`, l. 103 : c'est la phrase que montre le jeu coupé, avec « Réessayer » ;
- `rapports/integration3-partie1-construit.md`, partie 3, point 5.

À signaler à l'équipe, pas dans la page : deux textes de `11e8f21` citent encore l'ancienne phrase. Ce sont `CONTRAT.md` partie 13, l. 44, et le commentaire de `coupure.test.ts`, l. 4.

## 4. Les autres phrases que la version suivante rend fausses ou incomplètes

Aucune n'est changée dans la page. Classées par gravité.

**Fausses, ou en écart avec une décision**

1. **Partie 6, « ni une sauvegarde restaurée sans l'équipe ».** Ce texte laisse croire que l'équipe peut restaurer. Or, D-120 point 2 dit : « Jamais un agent ». D'après ce même point, la conduite sûre d'aujourd'hui est de ne pas restaurer : couper le jeu, arrêter les serveurs, puis appeler un humain sous contrat ou le support de l'hébergeur. Le LISEZMOI de `11e8f21` le redit (l. 116). L'écart existait avant cette version, et la version ne le corrige pas.
   - Texte proposé, à relire : « ni une sauvegarde restaurée : tant que l'outil n'existe pas, on ne restaure pas ; parlez-en d'abord avec l'équipe. »
2. **Partie 2, geste 3, « Le jeu reste coupé, même si Scalingo redémarre le serveur. »** C'est vrai pour un redémarrage, mais faux pour une sauvegarde restaurée. La copie ramène sa propre ligne de coupure, prise d'ordinaire quand le jeu était ouvert, et le jeu se rouvre (`CONTRAT.md`, partie 13, l. 42, nouveau à `11e8f21` ; LISEZMOI, pas 0).
   - Ajout proposé : « Une sauvegarde restaurée, elle, rouvre le jeu (partie 6). »

**Incomplètes avec l'alerte du nettoyage** (seulement une fois le réglage `ALERTE_PORTEUR` posé)

3. **Tableau, ligne `APPLE_CLE_MESSAGES`, « Pas de message de 18h avant la clé neuve. »** L'alerte passe aussi par Apple (`jeu/src/serveur/alerte.ts`, en-tête). Il n'y a donc pas non plus d'alerte sur l'iPhone.
   - Proposé : « Pas de message de 18h, ni d'alerte du nettoyage sur l'iPhone, avant la clé neuve. »
4. **Ligne `SECRET_SESSION`, ma phrase nouvelle.** Supprimer les sessions retire aussi les appareils du porteur. L'alerte ne part que vers « ceux de ce compte » (`alerte.ts`), et se tait donc jusqu'à sa reconnexion. D-126 point 8 b demande de refaire l'essai après un arrêt sans bruit. Je lis cette suppression comme l'un de ces arrêts.
   - Proposé : « Reconnectez-vous aussitôt, puis refaites l'essai de l'alerte. » À vérifier dans le guide de l'alerte, pas encore écrit.
5. **« À laisser tels quels, ce ne sont pas des secrets : … »** Le réglage `ALERTE_PORTEUR` est nouveau (`config.ts` à `11e8f21`). Il n'est ni dans cette liste ni dans le tableau. Sa valeur ne va ni au dépôt, ni à l'équipe (D-126 point 8).
   - Proposé : l'ajouter à la liste, avec « jamais envoyé ». À vérifier par Back-end : n'ouvre-t-il vraiment rien ?
6. **Partie 1, les signes.** L'alerte est un signal nouveau, qui n'est pas une fuite en soi (D-126 point 8 c).
   - Puce proposée : « **Une alerte « Le nettoyage du jeu n'est pas passé »** : ce n'est pas une fuite, une ligne au registre suffit. Si un joueur dit avoir vu ce qui aurait dû partir, suivez cette page. »
7. **Partie 2, geste 3, « Ni message de 18h, ni ménage, ni « Tout effacer ». »** La phrase reste vraie. Jeu coupé, il n'y a pas non plus d'alerte, et la coupure ne la déclenche pas (D-126 point 8, « ce que l'alerte ne voit pas » ; `alerte.ts`).
   - Facultatif, à relire : « Aucune alerte du nettoyage ne vous le dit : notez les jours de coupure dans votre note. »

**Incomplètes avec le départ d'un cercle** (« Quitter », servi à `11e8f21`)

8. **Geste 3, même phrase.** Jeu coupé, « Quitter » est refusé lui aussi (503 sur tout `/api/`).
   - Facultatif : « …, ni « Tout effacer », ni « Quitter ». »
9. **Partie 3, contenu de la notification, la liste des données.** Le journal des départs entre dans la base. Il garde des identifiants de joueurs, de places et de cercles, et des jours (LISEZMOI, l. 124). Il fait partie des données du joueur (D-117 point 7).
   - Proposé : ajouter « les départs des cercles » à la liste. À vérifier : le journal des effacements est-il déjà en ligne ? S'il l'est, il manque aussi à la liste.

**Effacement des cercles vides** : aucune phrase touchée. L'interrupteur reste éteint (`EFFACER_LES_CERCLES_VIDES = false`, `src/base/effacement.ts` l. 170), et c'est une constante du code, pas un réglage. Les cercles vidés par un départ restent en base, ce que « les cercles et leurs membres » couvre déjà.

**Restauration, sans autre phrase fausse.** Le LISEZMOI renvoie à cette page dans deux cas (l. 227 et 231). La partie 3 (« perdue sans droit, bug compris ») couvre une panne réparée par une copie.

## Limites

- **Rien n'est relu.** La page doit passer par Cohérence puis le Vérificateur, sur le modèle de D-071.
- **Comment lancer la suppression des sessions n'est pas connu.** Aucune commande n'existe, et le code n'est pas en ligne. Pour qu'une commande lancée chez Scalingo la fasse, il faudrait sans doute une mise en ligne. Je ne l'ai pas vérifié : la page dit « À vérifier ». Tant que cette commande n'existe pas, une fuite de `SECRET_SESSION` laisse le choix entre deux voies. Première voie : garder le jeu coupé jusqu'à ce que la commande soit prête. Seconde voie : rouvrir sans supprimer les sessions, avec l'effet d'avant. Aucun texte ne tranche ce choix.
- **L'ordre entre deux gestes n'est pas décidé** : supprimer les sessions, ou envoyer l'avis aux joueurs par le message de 18h (partie 4). Le premier prive le second de presque tous ses destinataires. Mon avis de Juridique, non décidé : supprimer les sessions, et compter sur les points 1 et 3 de la partie 4 (messages privés, communication publique), que l'art. 34.3.c admet. La page ne dit que le fait. Elle laisse l'ordre à l'équipe et au porteur.
- **Non vérifié** :
  - qu'un iPhone se réabonne de lui-même au message de 18h quand le joueur se reconnecte. Le code dit seulement « avant de s'être reconnecté » ;
  - qu'un appareil reconnecté sans suppression des sessions reçoive deux messages par soir, l'ancien abonnement et le nouveau. Le schéma n'a pas de contrainte d'unicité sur le jeton d'Apple, mais je n'ai pas lu l'envoi.
- **Hors du brief, à vérifier par Back-end.** Le code en ligne lit deux secrets que le tableau ne nomme pas : `VAPID_CLE_PRIVEE` (la porte web, si `VOIE_WEB=oui`) et `SCALEWAY_CLE_SECRETE` (la voie e-mail, éteinte avant le domaine). La porte web est en ligne pour Chrome depuis le 24 décembre (D-127). Si `VOIE_WEB` est posé chez Scalingo, il manque au tableau une ligne pour `VAPID_CLE_PRIVEE`.
- **Les numéros de ligne** sont ceux de `11e8f21`. Ils peuvent bouger d'ici la mise en ligne.
- **Règles tenues.**
  - Je n'ai ouvert aucun fichier interdit.
  - Dans `docs/`, mes recherches ont visé des fichiers nommés : le journal et trois rapports. Aucune n'a porté sur un dossier entier.
  - Je n'ai rien cherché ni listé sous `jeu/textes/`.
  - Dans `(copie de l’intégration 3)`, je n'ai fait que des `git show`.
  - Dans le dépôt, j'ai lu sans rien écrire : `git show` et `git cat-file` sur `origin/mise-en-ligne` et `origin/main`, `git branch`, `git diff` de la page.
