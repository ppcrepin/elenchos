<!-- Avis de Back-end, recopié mot pour mot par l'orchestrateur (24 décembre 2026). -->

# Refusé à l'échéance ou au ménage : l'avis de Back-end

## 1. La réponse courte

Le lien d'invitation est refusé **dès l'échéance**, par une comparaison d'heure. Le ménage n'y joue aucun rôle. Un ménage en retard ne laisse pas le lien ouvert, et les trois réponses de l'invitant ne sortent pas. Même chose pour le code à six chiffres, la connexion en cours, le code de retour de Google et la session. Je n'ai trouvé **aucun trou de confidentialité**.

Il reste deux comportements qui dépendent de l'heure du ménage, sans réponse d'un proche en jeu (partie 3).

## 2. Donnée par donnée

| Donnée | Refusée à l'échéance ? | Où |
|---|---|---|
| Lien d'invitation jamais servi : à l'ouverture | **Oui.** La base rend « expiré » dès que l'échéance est passée, même si la ligne existe encore. | `0009-demonstration.sql:349` (`WHEN l.expire_le <= instant_du_jeu() THEN 'expire'`), lu par `entree.ts:393` et rendu par `entree.ts:397` |
| Même lien : à l'accord | **Oui.** | `entree.ts:485-486`, appliqué aux lignes 501-502 (session déjà ouverte) et 515-516 (premier accord) |
| Même lien : accord donné avant l'échéance, première réponse après | **Oui.** La liaison exige `expire_le > instant_du_jeu()`. En cas d'échec, tout est annulé, réponse comprise. | `entree.ts:353`, puis 356 et le `Refus` (70-79) ; pour un compte, `entree.ts:614-616` |
| Les trois réponses de l'invitant | **Oui, et c'est le verrou principal.** La base ne les rend que par un lien **lié** à ce joueur depuis moins de 7 jours. Un lien seulement ouvert n'en montre aucune. | `0002-cloisonnement.sql:135-145` (`cloison_reponses_offertes`) et 437 (règle de lecture de `reponse`) ; lues seulement dans `reveler`, après la liaison (`entree.ts:332-333`) |
| Lien servi : les 7 jours après la liaison | **Oui.** Toutes les lectures comparent `lie_le` à l'instant. | `0002-cloisonnement.sql:111, 145, 159, 415, 421` |
| Score du défi (7 jours après la liaison) | **Oui.** | `cercles.ts:423, 657` ; `compte.ts:91, 131` ; `0006-miroir.sql:49` ; `0008-compte.sql:50, 74` |
| Défi en cours d'un compte | **Oui.** Il passe par la lecture du lien, soumise aux 7 jours. | `entree.ts:242-243`, avec `0002-cloisonnement.sql:415` |
| Lien de créateur jamais servi | **Oui.** Même état « expiré », même condition de liaison. | `0009-demonstration.sql:349` ; `entree.ts:353` |
| Lien de relecture (30 jours) | **Oui.** | `0009-demonstration.sql:336` et 157 |
| Code à six chiffres (15 minutes) | **Oui.** Les codes de plus de 24 heures sont ignorés. Le ménage ne les efface qu'à 24 heures, exprès : ils servent à compter « 3 codes par quart d'heure ». | `connexion.ts:617-620` (comptage : 569) ; `menage.ts:67` |
| Connexion en cours (10 minutes) | **Oui.** Elle est consommée (effacée puis lue), puis l'heure est comparée. | `connexion.ts:447-450` (Apple), 474-487 (Google) |
| Code de retour de Google (une minute) | **Oui.** Consommé, puis comparé. | `connexion.ts:520-522` |
| Session | **Oui.** | `sessions.ts:72` (`s.expire_le > $2`) |

Le ménage ne peut pas non plus repousser une échéance. La base lui interdit de modifier `expire_le` (`0017-sens-unique-des-liens.sql:40-45`).

## 3. Ce qui dépend vraiment de l'heure du ménage

**a. Le prénom de l'invitant sur un lien expiré.** Entre l'échéance et le ménage, le lien affiche « expiré » avec le pseudo de l'invitant (`entree.ts:397`). Après le ménage, il affiche « lien inconnu » (`entree.ts:395`). C'est seulement le pseudo, déjà connu de qui tient le lien. Ni réponse, ni cercle. Cela reste dans la règle de la carte des données : la donnée part au premier ménage qui suit l'échéance. Pas de correction.

**b. Le lien de créateur déjà servi.** Le ménage l'efface à son échéance, même servi (`menage.ts:62`). Or la base le laisse lire 7 jours après sa liaison. C'est donc le ménage qui arrête le défi du créateur, et non l'échéance (`entree.ts:216-223` ; commentaire de `entree.ts:309-310`, « un lien de créateur est échu »). Un ménage en retard prolonge ce défi, mais le créateur ne voit que ses propres réponses, sur des textes publics. Ce n'est pas un trou de confidentialité : c'est un comportement qui varie selon l'heure du ménage.
- Correction la plus petite, si l'équipe veut un comportement fixe : dans `defiProvisoire`, traiter un lien de créateur dont `expire_le <= instant_du_jeu()` comme absent. Le défi s'arrête alors à l'échéance exacte.
- Test qui la garderait : un créateur lié au jour 6 rouvre le jeu au jour 7, une minute après l'échéance, sans ménage. Il reçoit « défi arrêté ».
- C'est un choix de produit, pas de sécurité : je ne le tranche pas.

**Test à ajouter, même sans trou.** Il n'existe peut-être pas encore : je n'ai pas lu les tests. Principe : se placer à « échéance + 1 minute » et ne jamais lancer le ménage. Vérifier alors :
- l'ouverture du lien rend `expire` ;
- l'accord rend `lien_expire` ;
- une première réponse avec un accord donné avant l'échéance rend `lien_expire`, sans réponse de l'invitant dans le corps, et sans ligne écrite dans `reponse` ;
- à « liaison + 7 jours + 1 minute », lire la réponse de l'invitant au nom de l'invité ne rend rien ;
- les codes et les connexions, une seconde après leur échéance, sont refusés.

Ce test protège la règle « aucun refus d'échéance ne repose sur l'absence d'une ligne ». C'est elle qui rend le retard du ménage sans danger.

## Décisions antérieures touchées

Aucune. La correction facultative du point 3 b changerait le moment où le défi d'un créateur s'arrête. La carte des données dit qu'un lien de créateur part « à son échéance » (`0001-tables.sql:180`). Juridique et Game design devraient la voir avant tout changement.

## Limites

- **J'ai lu au-delà de votre liste.** Les vérifications du code, de la connexion et de la session ne sont pas dans les routes. Elles sont dans `jeu/src/serveur/connexion.ts` et `jeu/src/serveur/sessions.ts`, que j'ai ouverts. J'ai aussi fait trois recherches qui nomment des fichiers hors des trois dossiers permis : `connexion.ts`, `email.ts` et `google.ts`, sous `jeu/src/serveur/`. C'est un écart à la consigne « toute recherche nomme l'un de ces dossiers ». Rien lu sous `jeu/textes/` ni sous `docs/essai/`.
- **À vérifier, hors de mon périmètre : le message de 18h.** D'après le commentaire de `sessions.ts:8-12`, l'envoi ne lit pas la session. Si c'est vrai, un appareil dont la session a expiré reçoit encore le message de 18h jusqu'au ménage, soit environ un jour de plus, un jour et demi en cas de retard. Ce message ne contient aucune réponse. Il faudrait lire le code d'envoi pour confirmer.
- Je n'ai pas lu tous les lecteurs de « déjà vu », de la reprise de la révélation et de la note « écran Répondre affiché ». Je ne garantis donc pas qu'ils comparent l'heure plutôt que de compter sur le ménage.
- Faute de temps (6 minutes), je n'ai pas relu `docs/decisions.md` ni `docs/projet.md`. Les renvois viennent des commentaires du code et de l'avis de Juridique.
- Lecture seule, rien exécuté : les comportements décrits sont lus, pas observés. Le test proposé ci-dessus les observerait.
- Rien à tester avec de vraies personnes sur ce point. C'est une question de code.
