<!-- Inventaire, 1er janvier 2027 : les badges et les chantiers en attente, recopié mot pour mot par l'orchestrateur (1er janvier 2027). -->

**1. Les badges**

**Construits, en ligne et dans l'application 28 : oui, tous ceux que décrit `docs/produit.md`.**
- `git diff --stat ff139639 origin/main -- jeu/` ne renvoie rien. Le code du jeu sur `main` est donc exactement celui de la version en ligne (`mise-en-ligne` = `ff139639`).
- L'application 28 a été fabriquée sur ce même arbre. C'est l'orchestrateur qui l'a constaté (`docs/decisions.md` l. 4652, D-193) ; je ne l'ai pas revérifié. L'application embarque les écrans (`jeu/capacitor.config.json`, `webDir: public`), et le serveur fait les calculs.
- Attention : la référence locale `main` date du 26 décembre (`6c6a6766`). La commande `git diff ff139639 main` du brief affiche donc 9 757 lignes supprimées, fausses. Il faut comparer avec `origin/main` (`4c43874f`).

Ce qui est construit, et où :
- **Titres du dimanche** (Le Devin, Le Mystère, Le Fidèle, la surprise de la semaine) : `jeu/src/regles/titres.ts` (`titresDuDimanche`), figés par `jeu/src/serveur/routes/revelation.ts` l. 366-405.
- **Badges rares** :
  - Le Sans-Faute se calcule et se fige avec les titres (revelation.ts l. 383, 404).
  - Le Pas de Côté est dans `jeu/src/serveur/badges.ts`.
  - Les deux ne comptent qu'un soir où le serveur tournait déjà sous cette version (garde `badgesDuJour`, D-140 point 4).
- **Tempéraments** (L'Original, Le Pont, Le Mesuré, Le Tranché) : `jeu/src/regles/temperaments.ts` et `jeu/src/serveur/temperaments.ts`.
- **Titres passés et « Mes titres »** : `routes/cercles.ts` l. 435 et `public/ecrans/moi.js` l. 558.
- Le rapport du 23 décembre `rapports/raison-ecrite-badges.md` dit encore « badges rares et tempéraments absents ». C'était vrai ce jour-là. Depuis, D-110 point 1 les a fait entrer avant la sortie.

**Ce qu'il faut pour en voir un.**
- **Titres du dimanche et Sans-Faute** : le cercle doit être éveillé, donc compter au moins 3 membres actifs. En dessous, il dort, et Deviner n'existe plus (eveil.ts l. 33-35 ; produit.md règle 5). Un cercle qui dort n'a aucun titre, Le Fidèle compris (revelation.ts l. 58-59). Les seuils :
  - Le Devin : au moins 1 point ;
  - Le Mystère : au moins 6 tentatives sur ses cartes et 1 erreur ;
  - la surprise : au moins 4 attributions, dont 1 fausse ;
  - Le Sans-Faute : des cartes au moins 5 jours, 0 erreur, 0 passe ;
  - Le Fidèle : répondre à tous les textes de la semaine, en étant arrivé au plus tard le lundi.
  - Source des chiffres : `jeu/src/regles/constantes.ts` l. 49-53 et 69.
- **L'Original et Le Pont** : ils ne comptent que les textes qui ont au moins 3 réponses dans le cercle (constantes.ts l. 58 ; temperaments.ts l. 13-14).
- **Le Mesuré et Le Tranché** : ils valent pour la personne, et se figent chaque dimanche, même si le cercle dort (revelation.ts l. 411-413 ; le planificateur passe sur tous les cercles, l. 1145-1156). Conditions :
  - au moins 20 réponses dans les 56 jours de jeu ;
  - une première réponse à un texte du jour vieille d'au moins 56 jours ;
  - puis Neutre sur au moins un tiers des réponses (Le Mesuré), ou « Très… » sur au moins la moitié (Le Tranché).
  - Source : constantes.ts l. 55-57, 64-65 ; temperaments.ts l. 13-17.
- **Le Pas de Côté** : il faut un curseur net et très penché. D'ordinaire, cela demande au moins dix réponses qui font passer la même valeur avant l'autre sur une tension, puis une réponse franchement contraire (produit.md règle 14). Il s'annonce aussi dans un cercle qui dort (badges.ts l. 56-59).

**Le porteur, seul dans son cercle.**
- **Jamais tant qu'il est seul** : aucun titre du dimanche, pas de Sans-Faute, ni L'Original ni Le Pont. Le compte de test de D-111, s'il est encore là, ne change rien : il faudrait 3 membres actifs.
- **Le Mesuré ou Le Tranché : au plus tôt le dimanche 21 février 2027 à 18h.** Les textes ont commencé le 21 ou le 22 décembre (D-182 point 1). Le 14 février, moins 56 jours, tombe le 20 décembre, avant le premier jour. Le 21 février, moins 56 jours, tombe le 27 décembre.
  - Il faut donc qu'il ait répondu à un texte du 27 décembre ou avant, puis à au moins 20 textes entre le 27 décembre et le 20 février.
  - Et il faut que sa façon de répondre franchisse l'un des deux seuils.
  - Même date chez Game design : `rapports/raison-ecrite-badges.md`, partie 2.
- **Le Pas de Côté** : c'est mon estimation, pas un calcul. Pas avant début mars, et seulement s'il répond toujours du même côté sur une tension avant de changer. L'équipe attend les premiers curseurs nets en février (D-188 point 7).
- Ce que je n'ai pas pu vérifier, faute d'ouvrir la base (c'est interdit) : la date de sa première réponse, qui est dans son cercle (compte de test, père), et si un titre a déjà été donné.

**Décrits mais pas construits** : aucun badge. Les trois étages de `projet.md` §4 sont tous dans le code. Seul le « recalage de mi-bêta » des seuils (produit.md l. 343) attend de vrais joueurs.

**2. Les chantiers**

| Chantier | En une phrase | État | Ce qui bloque | Qui tranche | Source |
|---|---|---|---|---|---|
| **La raison écrite** | Écrire sa propre raison, 80 signes, après « Aucune de ces raisons ». | **Construite en partie, inactive, mais déjà dans la version en ligne.** Sont sur `main` : le moteur (lot 1), l'examen et le chiffrement (lot 2, `serveur/raison-ecrite.ts` l. 3 : « rien ne l'appelle encore »), la base (lot 3, en brouillon dans `src/base/brouillons/0023-raison-ecrite.sql`, pas dans les migrations). Un ajout au moteur reste en correctif non appliqué (`attente/raison-ecrite-moteur/`). **Pas construits** : les routes (lot 4), les écrans (lot 5), la démonstration (lot 6). | À faire avant la mise en service : l'étude des risques (brouillon, `raison-ecrite-analyse-d-impact.md`), la page des règles, le nouvel accord de tous, l'envoi unique des textes de droit, « Effacer ma phrase ». Puis une nouvelle application chez Apple. | L'équipe construit. Le porteur donne l'« allez-y » et fait l'envoi à Apple. Sortie visée fin janvier. | D-142 point 6, D-153 point 1, D-158 points 5 à 7, D-161 point 4, D-163 ; plan : `rapports/raison-ecrite-plan-backend.md` 5.2 |
| Propositions de candidats | Une « question de campagne » par semaine, le mercredi, avec les arguments de quatre candidats. | Rien de fait. | La liste officielle (vers la mi-mars), un avocat (prix d'abord, D-063), l'étude des risques, la règle de choix publiée, la description à Apple. Les avocats de la famille n'en ont pas parlé. | Le porteur (avocat, confirmation) ; l'équipe ensuite. | D-142 points 3 et 6, D-158 point 7 |
| Connexion par e-mail | Se connecter avec un code reçu par e-mail. | La voie est éteinte. Le texte de confidentialité qui l'accompagne est en correctif (`attente/email-n6/`). | Le domaine et la carte chez Scaleway (accord de dépense suspendu, à redemander), limiter la garde des adresses, une revue de code. | Le porteur (dépense), puis l'équipe. Visée fin janvier. | D-147 points 1 à 3 |
| Retirer un membre | Le créateur d'un cercle pourra en retirer quelqu'un. | Étudié : proposition et message prêts (`retirer-un-membre-proposition.md`, `message-retirer-un-membre.md`, « à envoyer après l'envoi à Apple »). Rien de construit. | La correction du départ en journée doit passer avant (D-187 point 7). | Le porteur (QCM de 4 questions). | D-174 |
| Rémunération | Comment financer le jeu à long terme. | Note et message prêts (`remuneration-note.md`, `message-remuneration.md`). | Prévus « après la sortie sur l'App Store ». | Le porteur. | D-178 point 2 |
| Sécurité ↔ liberté | Couper cette tension en deux. | Étudié plus tôt que prévu. Message prêt, pas envoyé (`message-coupe-en-deux.md`) : il conseille de ne pas couper et de revenir à « la sécurité ↔ les libertés ». Une nouvelle étude est lancée le 1er janvier. Rien ne change en ligne. | Trop peu de votes pour chaque moitié, selon Contenu. Se tranche avec la question des sept ou huit tensions. | Le porteur (QCM). | D-184 points 1 à 5 ; D-194 (1er janvier) |
| Sept ou huit tensions | Garder huit tensions, ou passer à sept. | Pas tranché. Le code en garde huit (`regles/tensions.ts` l. 13). Une tension manque au lot de départ, une autre y est presque absente. | — | Le porteur. | D-081 point 5, D-097 point 4, D-104 point 4, D-184 point 3 |
| **Textes au-delà du jour 31** | Le lot s'arrête au jour 31 : il faut des textes pour la suite. | La voie 1 est en cours (Contenu). Le registre lié au serveur est construit et a passé 4 revues ; il reste en correctifs, à fusionner après Apple (`attente/registre-sans-premier-jour/`). | Le QCM sur la voie 2, à poser « après l'envoi à Apple » : il est donc dû. **Le lot du jour 32 doit être en ligne avant le jeudi 21 janvier à 17h30.** La marge de 14 jours casse vers le 8 janvier. | Le porteur (voie 2, « allez-y ») ; l'équipe (voies 1 et 3). | D-181 points 3 et 5, D-185 point 7 |
| Alerte « import refusé » | Un message au porteur si le jeu refuse de nouveaux textes. | Proposée, pas construite. S'y ajoute la demande du coup d'œil aux journaux (point 5). | Un QCM « après l'envoi à Apple », avec la ligne « jours bientôt épuisés » (D-126) : dû. | Le porteur. | D-185 points 5 et 6 |
| Alerte du nettoyage | Prévenir le porteur d'un jour sans nettoyage. | Le code existe (`serveur/alerte.ts`, migration 0018). Le réglage n'est pas posé ; on ne sait pas s'il l'a été. | À poser après la réponse d'Apple, jamais pendant. | Le geste du porteur. | D-189 points 1, 2 et 9 |
| Défaut de D-188 | Répondre inaccessible après une ouverture refusée. | **Corrigé en ligne** (`1a157e7f` à `27214549`, contenus dans `ff139639`). Reste un troisième cas, côté serveur, qui bloque Répondre même avec la correction : rien de construit trouvé. | Il doit être construit par-dessus D-187, **avant février**. Reste aussi ce que doit dire l'écran vide (UX). | L'équipe. | D-188 points 7, 8 et 11 |
| D-186 | Refuser tout texte d'entrée trop long pour l'écran de révélation du défi. | Construit, 4 revues, en correctifs (`attente/c33-ecran-du-defi/`). | Après Apple. La mesure des 4 px de réserve est due avant le prochain texte d'entrée. Une ligne au porteur. | L'équipe (par délégation). | D-186 points 3 et 5 |
| D-187 | Ta journée ne se refait pas quand un proche part. | Construit (migration 0023 `place_du_jour`), en correctifs, pas fusionné (`attente/depart-en-journee-correction/`). La variante C échoue au premier critère du test « aucune certitude nouvelle ». | Le QCM du jour d'une entrée (point 8) et l'adoption de C (point 9), dans `message-depart-en-journee.md`, à envoyer après Apple. | Le porteur, puis l'équipe. | D-187 points 7 à 9 |
| Autres correctifs | Panne de session, test du clavier dans Chrome, limite des certificats, G3 prolongée, relevé prolongé. | En correctifs (`docs/etape-6/attente/`, commit `c802d297`). | Après Apple, avec leurs revues. | L'équipe. | LISEZ-MOI de chaque dossier |
| Après l'accord d'Apple | Publier, et poser le lien de l'App Store chez Scalingo. | Version 28 en publication manuelle (commit `78e46198`). | La réponse d'Apple. | Le geste du porteur. | D-194 |

**3. Écarts**

1. **`docs/produit.md` l. 15 n'est plus à jour.** Il dit que la 1.0 ne contient que les titres du dimanche et que le reste viendra par mises à jour (D-075). Or D-110 point 1 fait entrer dans la 1.0 les tempéraments, les badges rares et les titres passés, et le code les contient.
2. **`docs/etape-6/attente/ouverture-refusee/LISEZ-MOI.md` dit « sans être appliqués ».** La correction est pourtant sur `main` et en ligne (D-188 point 11 ; `git merge-base` le confirme). Un `git am` refait dessus la doublerait.
3. **Deux migrations portent le numéro 0023.** La correction de D-187 prend 0023. Le brouillon de la raison écrite s'appelle encore `0023-raison-ecrite.sql` ; le LISEZ-MOI de D-187 le fait passer à 0024. À régler à la fusion.
4. **Un risque de calendrier.** Le troisième cas de D-188 doit être corrigé avant février, par-dessus D-187. Mais D-187 attend un QCM du porteur qui n'est pas encore parti.
5. **Outillage.** La référence locale `main` est ancienne (voir la partie 1). Une douzaine de branches `worktree-agent-*` n'existent que dans ce conteneur. Leur travail est sauvé sous forme de correctifs dans `docs/etape-6/attente/` ; je n'ai pas vérifié que chacun y est.

Ce que je n'ai pas vérifié : la base (interdit), donc la situation réelle du porteur ; la fabrication de la 28 (je m'appuie sur l'orchestrateur) ; aucun test lancé ; je n'ai pas relu en entier les entrées D-115 à D-141 ni tous les rapports.
