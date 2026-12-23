<!-- Rapport de Cohérence (le guide de la relecture d'Apple pour les proches), recopié mot pour mot par l'orchestrateur (23 décembre 2026). -->

# Cohérence : le guide de la relecture d'Apple pour les proches

**VERDICT : compatible avec réserves.** Aucune décision du porteur n'est modifiée. Trois réserves sont à corriger avant l'envoi (constats 1 à 3) ; les autres sont mineures.

Fichier relu : `/home/user/elenchos/docs/etape-6/sortie/etape3-relecture-apple.md`. Je n'ai modifié aucun fichier ni ouvert les dossiers interdits. Rien n'a été exécuté : les faits techniques sont recoupés par lecture du code, pas par un essai.

## Réponse à la question de l'« allez-y »

**Non, demander cette relecture ne demande pas d'« allez-y » au sens de D-075 et de `CLAUDE.md`.** La lecture de l'équipe tient.

- `CLAUDE.md` (D-054, D-075) attache l'« allez-y » à une poussée sur `mise-en-ligne`. Il n'y en a aucune ici.
- D-075 point 2 parle d'« une mise en ligne ou un envoi à Apple ». Le journal l'a toujours appliqué à un envoi fait par l'équipe (D-082 point 1, D-087, D-092, D-096), et à l'envoi à l'App Store (pas-à-pas App Store, règle 2 et 1.9).
- D-083 point 2 a déjà tranché ce geste : c'est le porteur qui demande la relecture d'essai. Le brouillon 5.6 (« Pour l'équipe », point 1) le confirme, sans « allez-y », alors qu'il en exige un pour l'essai de la coupure.

Deux précisions :
- Le seul accord écrit requis est celui du prix (D-063), que le QCM recueille.
- La lettre de D-075 (« un envoi à Apple ») peut se lire plus large. Je recommande de consigner cette lecture dans l'entrée du journal qui enregistrera la réponse au QCM, comme lecture de l'équipe, renversable, sans question de plus au porteur.
- Un refus d'Apple, lui, demanderait une nouvelle fabrication, donc un « allez-y » : le guide le dit (« avec votre accord »).

## Constats

### 1. Le prix est présenté au porteur comme un fait, alors qu'il n'est pas vérifié à la source (réserve)
- **Endroit** : message, « Ce que ça coûte » ; QCM, option 1.
- **Problème** : le message dit « c'est 0 € » et « ce serait moins d'un centime », sans réserve. Or la partie 4 et la limite 1 du même fichier disent qu'aucune page de Scalingo n'a été ouverte (« Recherche, non ouvert »).
- **Source** : D-063 (« présentée avec son montant ») ; socle commun (« ce qui n'est pas dans les sources est une hypothèse, présentée comme telle ») ; `chemin-app-store.md`, 7.8.
- **Correction** : ajouter une phrase au message et à l'option 1, par exemple : « Je n'ai pas pu ouvrir moi-même la page des prix de Scalingo : ce prix vient de ce qu'un moteur de recherche en rapporte. Si votre facture disait autre chose, écrivez-le-moi. » Le reste de la règle est tenu : prix dit avant, rien lancé sans accord (« Avant de commencer », geste 7).

### 2. Le QCM fait accepter une commande dont le message ne parle pas (réserve)
- **Endroit** : partie 6, option 1 (« ces commandes », « celle qui efface les comptes des relecteurs ») et phrase finale.
- **Problème** : le message ne décrit que la commande du lien et ses reprises. La commande d'effacement n'apparaît que dans le QCM. Le porteur validerait une chose qu'il n'a pas lue. La question dit aussi « une commande », l'option « ces commandes ».
- **Source** : D-082 point 2 (ne pas valider avant d'avoir lu) ; D-063 ; pas-à-pas App Store, 1.8 (un seul « oui » pour les parties 2 et 6, donc le regroupement lui-même est fidèle).
- **Correction** : ajouter dans « Ce que ça coûte » : « La même commande servira une fois de plus après la sortie, pour effacer les comptes des relecteurs, au même prix. » Aligner la question sur le pluriel. Dire aussi si `--retirer` est couvert : la partie 4 lui donne le même prix, le QCM l'oublie.

### 3. « On ne touche plus aux réglages pendant la relecture » étend une règle et contredit le calendrier (réserve)
- **Endroit** : message, « Avant de commencer », premier point (interdit sans nuance) ; partie 4, « Pendant l'attente » (« sans m'en parler ») ; partie 7, point 1.
- **Problème** :
  - Contradiction interne : un interdit ferme d'un côté, « sans m'en parler » de l'autre.
  - La règle source vaut pour la relecture de l'App Store, pas pour celle de la version d'essai. L'extension n'est pas signalée.
  - `chemin-app-store.md` place pendant cette attente, les 24 et 25 décembre : la mise en ligne du serveur avec redémarrage, l'essai de la coupure (`web` à 0), `VOIE_WEB` et les clés de Chrome. D-094 veut la version navigateur « tout de suite ».
- **Source** : pas-à-pas App Store, 5.3 ; `chemin-app-store.md`, parties 1 et 4.4 ; brouillon 5.6 (coupure avant le geste 12) ; D-094.
- **Correction** : une seule formule aux deux endroits, par exemple : « Pendant la relecture, vous ne changez rien chez Scalingo de vous-même : seulement quand je vous le demande. » Garder la raison propre à Google (les notes disent qu'il est proposé). Dire dans « Décisions touchées » que c'est une prudence de l'équipe, étendue de 5.3. L'orchestrateur doit aussi décider si l'essai de la coupure peut se faire pendant cette relecture : le relecteur joue sur le vrai serveur.

### 4. D-078 point 1 est cité sans son statut
- **Endroit** : « Décisions touchées » (« D-078 point 1 : la seule exception… ») ; renvois du message.
- **Problème** : D-078 est « arbitré par l'équipe, à ratifier ». Le guide le présente comme acquis. La page « Si les données fuient » n'est pas encore remise au porteur (`chemin-app-store.md`, partie 2, ligne 1.7).
- **Source** : D-078 ; pas-à-pas App Store, 5.3 (« D-078, point 1, à ratifier »).
- **Correction** : écrire « D-078 point 1 (à ratifier) » aux deux endroits. Dans le message, ajouter après l'exception : « Je vous enverrai la page qui l'explique. »

### 5. Avant la première invitation, le message ne nomme que la vidéo
- **Endroit** : partie 4, « Si Apple accepte » ; « Votre proche, en attendant » ; limite 7.
- **Problème** :
  - Deux autres préalables manquent : la page « Si les données fuient » lue, et la coupure essayée.
  - Le message affirme que la vidéo « efface deux fois votre compte ». Or `chemin-app-store.md`, 4.2, propose de soumettre au porteur une variante qui ne l'efface pas. La limite 7 (« son invitation ne servira pas ») présuppose aussi la vidéo standard ; `chemin-app-store.md`, limite 6, dit l'inverse avec la variante.
- **Source** : D-083 point 2 ; brouillon 5.6 (quatre conditions avant le geste 12) ; `prochaines-etapes-famille.md`, étape 4.
- **Correction** : « N'envoyez encore rien à vos proches : il reste trois choses à faire avant, dont la vidéo pour Apple. Je vous enverrai le guide. » Retirer du message la description de la vidéo, ou la donner au conditionnel. Nuancer la limite 7.

### 6. Le désaccord sur la version à faire relire est déjà corrigé ailleurs
- **Endroit** : partie 5, « Désaccord nommé » ; « Documents d'équipe touchés », premier point ; rapport de l'auteur.
- **Problème** : le guide cite `premier-jour-propositions.md`, point 4, comme disant « c'est cette version qui part » et le déclare « à corriger ». Le fichier dit aujourd'hui l'inverse : « La relecture d'Apple pour les testeurs externes ne l'attend pas : elle part avec la version déjà dans TestFlight ». La même mention périmée est dans `chemin-app-store.md`, 4.1.
- **Source** : `/home/user/elenchos/docs/etape-6/premier-jour-propositions.md`, « Après les réponses », point 4.
- **Correction** : écrire « corrigé le 23 décembre » aux trois endroits. Le désaccord avec `rapports/premier-jour-ux.md`, limite 3, reste nommé : c'est exact.

### 7. Les durées diffèrent entre les documents
- **Endroit** : message, « environ 35 minutes ».
- **Problème** : `prochaines-etapes-famille.md` (déjà lu par le porteur) dit « environ 30 minutes, lien compris ». Le brouillon 5.6 et `chemin-app-store.md` disent aussi 30.
- **Correction** : garder 35 si c'est le compte juste, et l'aligner dans `chemin-app-store.md` avant qu'il parte au porteur.

### 8. Le nom de l'application est supposé
- **Endroit** : « Avant de commencer » (adresse `/confidentialite`) ; geste 7 (début du lien) ; geste 15 (Privacy Policy URL).
- **Problème** : l'adresse suppose le nom `elenchos`. Le cas d'un autre nom n'est traité qu'au geste 7, dans « Si ça bloque ».
- **Source** : `pas-a-pas-etape1.md`, 3.4 (« pris ? `elenchos-jeu` ») ; `allumer-le-serveur-23-decembre.md`. Le dépôt ne dit pas le nom réel.
- **Correction** : une fois, dans « Avant de commencer » : « Si votre application porte un autre nom chez Scalingo, remplacez "elenchos" partout dans ce guide. »

### 9. Le lien peut contenir des tirets
- **Endroit** : geste 7 (« une quarantaine de lettres et de chiffres ») ; geste 8.
- **Problème** : le jeton fait 43 signes et peut contenir `-` et `_`, y compris en dernier. Une sélection à la souris peut s'arrêter avant.
- **Source** : `jeu/src/serveur/crypto.ts`, `jetonAuHasard` (32 octets en base64url).
- **Correction** : « suivi de 43 signes : lettres, chiffres, parfois un tiret ou un tiret bas. Prenez-les tous, jusqu'au dernier. » Détail : le lien fait 96 signes, pas 97 (partie 2).

### 10. « Rien de lui n'atteint le serveur » est trop fort
- **Endroit** : limite 7.
- **Problème** : le proche a ouvert la page d'invitation, que le serveur lui a servie.
- **Source** : brouillon 5.6, tableau (« Ouvrir la page n'a pas usé le lien », P-29) ; D-077 point 8.
- **Correction** : « ni réponse ni compte de lui n'existent sur le serveur ».

### 11. D-082 : la forme du message
- **Tenu** : aucun code de décision ni numéro de règle dans le corps ; renvois à la fin ; « vous » au porteur, « tu » dans les textes A et B ; le message part seul et annonce la question après « j'ai lu ».
- **Écarts mineurs** :
  - « la vidéo » apparaît au geste 9 sans avoir été présentée. Ajouter : « la vidéo que vous tournerez pour Apple, plus tard ».
  - Redites qui allongent : l'accord sur le prix est dit quatre fois ; « Apple n'annonce aucun délai » deux fois ; la condition Google deux fois (« Avant de commencer », chapeau du texte C).
  - Phrases à plusieurs idées : la note du geste 21 (« Et Apple relit en entier… ; les suivantes peuvent s'en passer ») ; « La vidéo pour Apple vient d'abord : elle efface… et vous refaites… ».
- La longueur d'ensemble relève du Vérificateur. Le message est long parce qu'il porte tous les gestes et les trois textes.

### 12. Le format du QCM
- **Tenu** : deux options, la recommandée en premier et marquée, une justification chacune, en-tête de 12 signes, posé après « j'ai lu ».
- **À corriger** : voir constats 1 et 2. La borne « elle ne vaut pour aucune autre dépense » est bonne.

### 13. La date du rapport de l'auteur
- **Endroit** : `/home/user/elenchos/docs/etape-6/rapports/etape3-relecture-apple-auteur.md`, ligne 1 (« 22 décembre 2026 »).
- **Problème** : le travail est du 23 décembre.
- **Correction** : corriger la date.

## Ce qui est fidèle

- **La commande** : identique au pas-à-pas App Store, 2.3 ; `PROJECT_DIR=jeu`, région `osc-fr1`. La phrase affichée, la forme du lien et les deux messages d'erreur sont mot pour mot ceux de `jeu/outils/lien-relecture.ts`.
- **Le lien refusé sur un compte ouvert** : `routes/entree.ts`, ligne 390, puis « Ce lien ne marche pas » (`textes/entree.js`).
- **Google** : sans `GOOGLE_ID_CLIENT` et `GOOGLE_SECRET_CLIENT`, `config.google` est nul et le bouton n'est pas proposé (`config.ts`, `ecrans/compte.js`). La condition posée sur « (Google is also offered) » est juste, et suit le brouillon 5.6 et `chemin-app-store.md`, 3.4.
- **`/confidentialite`** : « Service indisponible. » est le mot exact (`pages.ts`).
- **Les notes (texte C)** : identiques à `sortie/juridique.md`, partie 5, moins les deux phrases retirées, ce que le guide signale (D-077 point 2 non modifié). Recoupés dans le code : le nom du cercle de démonstration et ses quatre membres, les 30 jours, « Créer mon cercle », « Signaler un problème », « Tout effacer », le pseudo de 24 signes. Aucun mot d'Android (D-094 point 2), aucune citation de la règle 5.1.1 (ix) (D-077 point 6).
- **Les textes A et B** : mot pour mot ceux du brouillon 5.6.
- **D-048 et les interdits** : ni clé, ni code, ni capture d'Environment, ni lien, ni téléphone (D-076 point 3), ni capture d'une réponse. La capture permise s'arrête avant le bloc de la relecture. Le fichier texte des clés est nommé, ce qui correspond à l'état réel du porteur.
- **Lignes rouges (§9)** : aucune n'est touchée.
- **Vocabulaire** : pas de glissement. « Version d'essai » est le mot de D-083.

## Limites et doutes

1. **L'outil n'a jamais tourné chez Scalingo**, et rien n'a été exécuté ici. Que la commande démarre dans le dossier `jeu` est une hypothèse reprise du pas-à-pas.
2. **Je n'ai pas relu `contrat.ts` ni `routes/cercles.ts`** (dix membres, nom de cercle de 40 signes) : je me fie au contrôle de l'auteur.
3. **`docs/decisions.md` est lu de D-042 à D-096, `docs/projet.md` au §9 seulement.** Le reste n'a pas été relu pour cette passe.
4. **Les mots d'écran d'Apple et de Windows, et le prix de Scalingo**, ne sont pas vérifiables depuis le dépôt.
5. **Le modèle** : ma session indique le modèle de relecture, mais je ne peux pas vérifier qu'il diffère de celui des auteurs (D-071, D-088).
6. **À essayer avec de vraies personnes** : les gestes de Windows par le porteur ; la lecture des textes A et B par les proches dans TestFlight.
7. **À inscrire au journal avec la réponse au QCM** : l'accord sur le prix (D-063), la lecture « pas d'allez-y », et le fait qu'une invitation est partie avant les préalables de D-083 point 2.
