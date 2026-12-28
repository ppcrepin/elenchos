<!-- Back-end, le témoin des refus et la somme de C, recopié mot pour mot par l'orchestrateur (28 décembre 2026). -->

# Le critère : le témoin des refus et la somme de C

C n'est pas lancé. C n'a pas changé, et le calcul du portrait non plus. Il n'existe aucun chiffre de C.

## 1. Le témoin du chemin des refus
- **Le chiffre 1 de V1 sur les 150 familles est-il non nul ? Oui.**
- La somme dont il vient est celle qui avait été vérifiée (« rejeu complet »).
- Je n'ai lu que ce oui ou ce non, par une commande qui n'affichait rien d'autre. Aucun autre chiffre de V1 n'a été lu.
- Selon le quatrième ajout, on peut donc écrire « V1 prise sur les 150 familles ».

## 2. Deux vérifications de plus dans la somme
- **Sans réponse en vol ni tardive, pour C :**
  - chaque famille doit rendre exactement les journées de la référence ;
  - le total doit valoir exactement 356 802 ;
  - sinon la somme échoue et ne somme rien, par exemple avec le message « C sans réponse en vol ni tardive : 356803 journées, exactement 356802 attendues ».
- **Sur tous les mondes, pour C :**
  - si le total sort de la fourchette 18 678 336 à 40 000 000, la somme écrit un avertissement en tête : « ATTENTION : le rejeu de C rend … journées. Il est attendu entre 18678336 et 40000000 journées (V1 : 30213972). Hors de cette fourchette, Back-end explique l'écart avant de lire un chiffre du critère. »
  - Elle somme quand même, sans erreur.
- **Le test ajouté vérifie que :**
  - sans réponse en vol, un total juste passe, et un total de 356 803 est refusé ;
  - sur tous les mondes, un total au plancher ou au double passe sans avertissement ;
  - au triple (56 035 008), il y a un avertissement et aucune erreur ;
  - V1 n'est jamais averti ;
  - par la vraie commande `--somme`, l'avertissement sort en tête, puis la somme, et la commande se termine sans erreur.

## 3. Deux lignes pour le septième ajout (lues dans le code, rien n'a été joué)

**(1) Sous C, après 18h00:21, une lecture d'Aujourd'hui écrit-elle les places ou la marque ? Oui, les deux.**
- Hors du délai, `GET /api/aujourdhui` ouvre une courte transaction d'écriture avant sa lecture (`jeu/src/serveur/routes/aujourdhui.ts`, l.124 à 128 : `if (eveil || !dansLeDelaiDesPlaces(ctx.maintenant))` puis `await parties.places(c, ctx)`).
- Cette transaction écrit les places qui manquent (`jeu/src/serveur/routes/deviner.ts`, l.937 à 939, puis l.514).
- Puis elle écrit la marque : `const marquer = !dansLeDelai(j) && !j.fixee && j.moteur !== null` (l.548), puis `INSERT INTO journee_fixee` (l.565).
- Le délai est de 21 000 ms, à partir de 18h00:21,000 inclus (l.387 à 393).
- Pendant le délai, la lecture n'écrit rien : la transaction n'est pas ouverte, sauf l'éveil, à partir de 18h11. Aux deux instants que joue H7, 18h00:01 et 18h00:07, l'ordre entre la lecture neuve et l'ouverture ne change donc pas ce que le serveur écrit. Après 18h00:21, il peut le changer.

**(2) Dans Chromium, le second ordre a bien été joué, par un retard imposé.**
- Le second ordre, c'est la lecture de « Continuer » revenue après la relecture du refus. Je l'ai imposé : l'ouverture a été refusée sur-le-champ, et la lecture d'Aujourd'hui arrivée la première après « Continuer » a été retardée de 900 ms.
- Le journal, gardé tel quel, montre l'ordre obtenu :
  1. le refus ;
  2. deux lectures de l'état ;
  3. la lecture d'Aujourd'hui retardée, qui part ;
  4. la seconde lecture d'Aujourd'hui, qui part puis revient ;
  5. enfin la lecture retardée, qui revient.
- Ce qui reste de ma lecture du journal : le relevé ne marquait pas de quelle demande venait chaque lecture. Que la lecture retardée soit celle de « Continuer » se déduit du code :
  - « Continuer » lance sa lecture dans le même tour que l'ouverture (`deviner.js`, `dessinerFerme`, puis `app.js`, `actualiser`) ;
  - la relecture ne part qu'une fois le refus reçu (`deviner.js`, l.283 à 293) ;
  - le journal montre la lecture de l'état de « Continuer » revenue avant que celle de la relecture ne parte.
- Le code de l'interface corrigée écarte de toute façon la lecture tardive : il ne range que la réponse de la dernière lecture d'Aujourd'hui envoyée (`aujourdhui.js`, `demander` et `chargerAujourdhui`, l.75 à 125 : `if (!derniere || !ranger(r)) return;`). Une lecture de « Continuer » revenue après la relecture ne peut donc pas lever le frein. Cela rejoint ce que Front-end retire.
- Les fichiers de l'interface corrigée sous `.claude/worktrees/orch-l28/` n'ont pas changé depuis l'essai : leur dernière modification date de 3h05 et 3h17, et l'essai a eu lieu à 7h29.

## Vérifications, sur l'arbre du commit
- Les deux vérifications de types passent, et le contrôle passe.
- Suite sans base : 568 tests, 0 échec, 2 à faire, 118 s.
- Suite avec base : 1 652 tests, 0 échec, 1 sauté, 1 à faire, 507 s.

## Commit et migration
- Le commit est `69cf1759`, au-dessus de `c8665881`, dans ma copie isolée. Rien n'est poussé.
- Il ne touche que des tests :
  - `jeu/tests/socle/critere-lanceur.ts` ;
  - `jeu/tests/socle/critere-rejeu.ts` ;
  - `jeu/tests/socle/critere-lanceur-sans-base.test.ts`.
- **Migration : non.**

Je n'ai rien ouvert sous `jeu/textes/` ni sous `docs/essai/`, ni aucun rapport `tension-t-*`. La base de test n'a été ni démarrée ni arrêtée. Je m'arrête ici. C attend la signature de Game design sur le sixième cas.
