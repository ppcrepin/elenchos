<!-- Rapport de la revue de code (relecture sur un autre modèle), recopié mot pour mot par l'orchestrateur (24 décembre 2026). -->

# Lot 7 serveur, dixième tour : la revue de code

Copie `(copie du lot 7)`, de `a51b9ac` (exclu) à `fb49c1b`, six commits. Je n'ai rien modifié, commité ni poussé. L'arbre est identique à `fb49c1b` : `git status` ne montre que `jeu/node_modules`, `git diff` est vide.

## Verdict

**OK avec corrections.** Rien ne bloque la fusion : aucun outil n'appelle encore ces gestes.

- Les constats 1 et 2 et le point 4 de la revue du neuvième tour sont traités dans le code, et tenus par des tests qui mordent.
- Le code ne rétablit que des refus et des coupures. Je n'ai trouvé ni course, ni donnée recréée.
- Les corrections restantes portent sur le LISEZMOI (constats 1 et 2), sur le droit nouveau du ménage (constat 3) et sur la lettre de D-120 (constat 4).

## Les vérifications

| Vérification | Résultat |
|---|---|
| `npx tsc -p tsconfig.json`, puis `tsconfig.interface.json` | 0 et 0 |
| `npm run -s controle`, sortie dans un fichier, lue | 0, « Contrôle : OK » |
| `npm run -s build` | 0 ; 202 tests sur 202, 13 suites |
| Socle entier, PostgreSQL 16 jetable, port 55037, les deux modes | 951 sur 951, code 0, en deux parts (395 en 2 min 20, 556 en 2 min 09) |
| restauration-choix, restauration-liens et droits, seuls | 39 sur 39 |
| Empreinte de `0015-departs.sql` | `a7e0ce33e5b0866b67f74862a32d3dfd4aeda8138c481654de5c9f9b41e8ea11`, comme attendu |
| Nettoyage | base arrêtée, `(base jetable de la revue)` effacé, mes fichiers de travail effacés |

Un incident de ma part : ma dernière série de contre-épreuves a été passée en arrière-plan par l'outil, à l'arrivée du message du coordinateur. Je ne l'ai pas relancée ; elle s'est terminée seule, code 0, fichier rendu identique.

## Réponses aux huit points

**1. La carte rangée avant le rejeu.**
- `enregistrerLaCarte` (`jeu/src/serveur/accord.ts`, l. 64 à 76) fait ce que l'auteur dit. Elle lit la dernière version ; si l'empreinte est la même, elle rend la version sans écrire ; sinon elle insère la version suivante, « nouvel accord », trois essais au plus. Rien d'autre.
- L'ordre est sûr si le rejeu échoue au milieu. La carte rangée, la base est dans l'état d'un redémarrage. Le rejeu des choix se rejoue. La vérification compte alors le refus qui manque et rend `ok` faux.
- Les quatre refus de `rangerLaCarteEnService` sont testés : autre module, liste fausse, pas de responsable, carte différente.
- Non joué : ranger la carte avant le rejeu des départs. Le code n'impose pas cet ordre, seul le LISEZMOI le donne.

**2. Les trois scènes d'un seul appareil.** Chaque garde est gardée : voir les contre-épreuves A1 à A4. Chaque scène isole bien son cas ; la vérification y compte 1 pour ce cas et 0 pour les autres.

**3. Les liens servis refermés.**
- **Un seul sens : oui.** `lireLesLiens` est en lecture seule, sous le ménage. `rejouerLesLiens` (`restauration.ts`, l. 797 à 812) ne contient que deux écritures : fermer un lien de la liste encore ouvert, effacer un score absent de la liste. Aucune insertion, aucune remise à vide de l'heure de liaison, aucun invité désigné.
- **« Rétablir une coupure », jamais « recréer » : oui.** La contrainte de la table (`0001-tables.sql`, l. 199) garantit qu'un lien ouvert ne désigne personne. Le lien fermé reste donc sans invité.
- **La liste ne porte que des numéros : oui**, pour la liste des liens. Le test la compare aux empreintes des liens, aux joueurs et aux cercles.
- **Le droit nouveau n'est pas le plus petit possible** : constat 3.
- **Les scènes.** Marie, Léa et Nadia testent ce qu'elles disent, par le vrai serveur. Deux écarts sur la scène de Thomas, Nina et Hugo : remarque 1.

**4. Le LISEZMOI.** Lu en entier.
- **Une impasse reste** : constat 2.
- **Le changement de procédure est juste au regard de D-120.** Sa condition 8 ne prévoit le repli que « si la liste manque ». Le repli reste une décision du porteur, et le texte le dit. Une justification est inexacte : remarque 2.
- **Le porteur ne peut pas le suivre seul**, et le texte le dit lui-même (l. 3 et 112 : « la référence pour un développeur »). C'est conforme à D-120 point 2 : le pas-à-pas vient avec l'outil. Les gestes chez l'hébergeur sont bien écrits comme les siens (l. 143).
- **Il décide à sa place d'appeler un développeur** : constat 1.

**5. Les remarques.** La table nomme 0014, 0015 et 0016, et le paragraphe des numéros aussi. Les trois lignes disent ce que font les fichiers. La note de `sessions.ts` (l. 7 à 12) est exacte : `toutDeconnecter` supprime les sessions, et les abonnements partent avec elles.

**6. Les défauts nouveaux.** Aucune donnée rétablie qui ne soit un refus ou une coupure. Aucune course : les serveurs sont arrêtés, et chaque geste se rejoue sans effet. Un droit trop large : constat 3.

**7. Les contre-épreuves** : plus bas.

**8. La migration 0015** : inchangée.

## Les constats

### Bloquant

Aucun.

### À corriger

**1. Le LISEZMOI décide pour le porteur d'appeler un développeur.**
- Lieu : `jeu/src/base/LISEZMOI.md`, huit fois « on s'arrête […] et on appelle un développeur » : lignes 133, 134, 138, 146, 150, 166, 190 et 205. Plus la ligne 131 : « fait revoir le seuil avec un développeur ».
- Trois sont de ce tour : la ligne 133 (réécrite), les lignes 134 et 190 (nouvelles). Les cinq autres existaient déjà à `a51b9ac`.
- Ce qui casse : D-120 point 2 dit qu'un développeur ne vient que si le porteur en appelle un, et que c'est une dépense, prix d'abord. Le projet n'a pas de développeur. Un porteur qui suit le texte un soir de panne lit une consigne qu'il ne peut pas exécuter et qu'il n'a pas décidée.
- Correction proposée, aux huit lignes : « on s'arrête, serveurs arrêtés, et la suite se décide avec le porteur ». Ligne 131 : « fait revoir le seuil, sur décision du porteur ».
- La ligne 133 dit déjà, juste après, « Restaurer quand même se décide avec le porteur » : la phrase corrigée s'y enchaîne sans rien changer d'autre.

**2. Une liste abîmée après la restauration : l'arrêt n'a pas d'issue écrite.**
- Lieu : `jeu/src/base/LISEZMOI.md`, lignes 150 et 190.
- Le scénario : la copie est restaurée, la base perdue n'existe plus. Le contrôle des listes refuse la liste des choix ou celle des liens, parce que le fichier est abîmé (« ne correspond plus à son empreinte »). La ligne 150 dit « tout autre refus : on s'arrête ». La ligne 190 dit que, les cinq lectures présentes, le repli « ne sert pas ». Aucune des deux ne dit la suite.
- Or une liste qui ne se relit plus vaut une liste qui manque. L'issue existe : la branche « avec les journaux, sans la liste », où le repli se décide. C'est le sens de la condition 8 de D-120.
- Le texte n'écrit ce passage que pour l'écart de deux heures (l. 131 et 148).
- Correction proposée : à la ligne 150, ajouter un cas. « Une liste des choix, des liens ou « en service » refusée comme coupée ou retouchée, que l'on ne peut plus relire : elle vaut une liste qui manque. La branche « avec les journaux, sans la liste » se décide avec le porteur. » À la ligne 190, écrire « présentes et acceptées » au lieu de « présentes ».

**3. Le droit nouveau du ménage permet aussi de rouvrir un lien.**
- Lieu : `jeu/src/base/roles.ts`, l. 138, `UPDATE(score_entree, lie_le)` ; `0002-cloisonnement.sql`, l. 352, la règle du ménage, sans condition sur les colonnes.
- Le scénario : un code du ménage fautif écrit une heure de liaison vide sur un lien fermé sans invité. Le lien redevient ouvert, et qui en garde l'adresse lit les trois réponses de l'invitant. Avant ce tour, le rôle du ménage ne pouvait pas écrire cette colonne. Lu dans les droits, non joué.
- C'est le plus petit droit que `roles.ts` sait exprimer, pas le plus petit possible. Aucun code actuel ne rouvre.
- Correction proposée, au choix de Back-end : une fonction de base qui ne fait que fermer (les liens d'une liste encore ouverts, au 1er janvier 1970), donnée au seul ménage, à la place du droit sur la colonne. Ou un déclencheur qui refuse au ménage toute heure de liaison autre que cette valeur. Les deux demandent une migration nouvelle. Sinon, l'écrire comme limite assumée dans le LISEZMOI.

**4. La liste des choix ne porte plus « que des numéros de lignes ».**
- Lieu : `jeu/src/serveur/restauration.ts`, l. 270 à 274, la partie `carte`.
- Elle garde maintenant l'empreinte de la carte d'accord. C'est un texte public, le même pour tous, et le test le vérifie. Mais la condition 1 de D-120 dit « ne porte que des numéros de lignes ».
- Rien ne casse. C'est un écart à la lettre d'une condition de Juridique.
- Correction proposée : le faire confirmer par Juridique, avec la fermeture des liens que l'auteur lui soumet déjà, et l'acter dans les décisions.

### Remarques

1. **La scène de Thomas, Nina et Hugo** (`restauration-liens.test.ts`, l. 195 à 232). Le titre dit que Thomas « joue son miroir ». Le test n'envoie que la lecture des annonces. Et les arrivées de Nina et de Hugo sont posées par des écritures directes en base, pas par le serveur. Le résultat testé est le bon (score effacé, miroir parti, Hugo gardé). Le titre promet plus que la scène.
2. **Ligne 190 du LISEZMOI** : « `ok` resterait faux, les refus de la liste n'étant pas remis ». Ce n'est vrai que s'il y a des refus à remettre. La raison qui vaut toujours : `ok` reste faux pour la cause même du refus (un rejeu pas fait, la carte pas rangée).
3. **Ligne 205** : « `ok` faux : on s'arrête ». La ligne 190 dit pourtant de faire le pas oublié. À accorder : ce que la vérification compte dit le pas oublié ; on le fait, puis on vérifie de nouveau.
4. **Ligne 207** : « demande un autre lien à l'invitant ». Un lien de créateur n'a pas d'invitant. L'auteur le dit non joué. Et « hors des deux journaux et de la liste des choix » oublie la liste des liens.
5. **Une perte non nommée au pas 5.** Une invitée a fini son défi avant la copie, puis elle est entrée et son annonce a été lue après. Restaurée, elle est liée sans être entrée, et son score est effacé. Quand elle entre de nouveau, l'invitant n'est pas prévenu, et son propre fichier ne donne plus son score. Lu, non joué.
6. **Une carte revenue à un texte ancien.** Si la carte de la base perdue a la même empreinte qu'une carte déjà dans la copie, rien n'est rangé, et un joueur qui l'avait vue sans l'accepter paraît à jour. Cas très rare ; à noter dans les limites.
7. **L'en-tête de `restauration.ts`**, l. 23 à 26 : deux lignes dépassent largeur et lisibilité depuis l'ajout des liens et de la carte. Sans effet.
8. **D-120 point 1** dit encore le repli « parade d'attente, tant que ce pas n'est pas construit ». Il est construit : à mettre à jour par l'orchestrateur.

## Les contre-épreuves

14 jouées, chacune seule, sur `restauration.ts`. Les 14 mordent. Le fichier est rendu à l'identique après chacune (comparé octet par octet). Les échecs comptent les deux modes.

| Garde cassée | Échecs | Tests qui tombent |
|---|---|---|
| **Liens.** L1 : fermer aussi les liens déjà servis | 8 | les quatre scènes |
| L2 : effacer tous les scores, sans la liste | 2 | Thomas, Nina, Hugo |
| L3 : fermer à l'heure du geste, pas au 1er janvier 1970 | 4 | Marie et Léa ; Nadia |
| L4 : liste des liens non vérifiée par les gardes communes | 2 | la liste coupée, échangée |
| L5 : `lireLesLiens` sans exiger le ménage | 2 | la même |
| L6 : `scoresDejaLus` compte aussi les scores de la liste | 2 | Thomas, Nina, Hugo |
| **Carte.** C1 : rejeu des choix sans la garde de la carte | 4 | Olga ; les trois refus |
| C2 : ranger la carte sans vérifier la liste des choix | 4 | les mêmes |
| C3 : ranger sans comparer à la carte de la base perdue | 4 | les mêmes |
| C4 : une carte quelconque suffit à `carteEnService` | 4 | les mêmes |
| **Appareils.** A1 : abonnements des navigateurs non comptés | 2 | scène du navigateur |
| A2 : `ok` ignore les sessions | 2 | scène de la session seule |
| A3 : `ok` ignore les abonnements | 4 | scènes d'Apple et du navigateur |
| A4 : ne plus supprimer les abonnements des navigateurs | 2 | scène du navigateur |

L1, L3, L5, L6, C2 et C4 ne sont pas dans la liste de l'auteur. Dans C1 à C4, le test des trois refus tombe à la suite de celui d'Olga, dont il reprend l'état.

## Migration : non

Aucun fichier de migration nouveau ni changé. Le seul changement de droits vient de `roles.ts`, posé par `npm run migrer` et par chaque démarrage. La 0015 n'a pas bougé. La correction du constat 3, si elle est retenue, demanderait une migration nouvelle.

## Ce que je n'ai pas pu vérifier

- Les six commits un par un : seul l'état final a tourné.
- La suite du navigateur : non relancée. Ce tour ne touche aucun écran.
- Rien chez l'hébergeur, rien sur un vrai iPhone.
- Le constat 3 et les remarques 5 et 6 : lus dans le code et les droits, non joués par une sonde.
- Ranger la carte avant le rejeu des départs : non joué.
- Les liens de créateur fermés par le rejeu : aucune scène, ni de l'auteur ni de moi.
- L'avis de Juridique sur la fermeture des liens et sur l'empreinte de la carte dans la liste : il n'existe pas encore.
- Dans `docs/`, je n'ai lu que les deux rapports demandés et D-119 point 1, D-120 et D-121.
- Second regard, pas regard indépendant.
