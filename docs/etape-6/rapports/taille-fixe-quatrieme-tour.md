<!-- Rapport de l'auteur, recopié mot pour mot par l'orchestrateur (26 décembre 2026). -->

# La taille fixe, le quatrième tour : les corrections de la revue, le rapport de l'auteur

Les neuf points de la revue sont faits. Ils tiennent en six commits sur la branche `worktree-agent-a39ff93a2d5b8ae1d`, après 810a19d5. Rien n'est poussé. Migration : non. `0015-departs.sql` n'a pas changé. Rien n'a changé sous `jeu/textes/` ni sous `docs/essai/`. Le calcul du portrait et les mots n'ont pas changé.

## Les commits

1. **d17f6b25, les refus d'avant le limiteur partent nus (point 5).**
   - Ces refus sont : une autre origine, « ? », une porte mal dite, un numéro de fabrication mal formé ou trop petit, une adresse inconnue.
   - Ils partent en `application/json` et `no-store`, sans espaces. Leur taille ne dépend d'aucune donnée de joueur.
   - Le 401, le 429, un corps illisible et une panne restent bourrés.
   - Le test avec base vérifie les deux côtés. Le 429 est obtenu par 31 jetons inconnus, à la toute fin du test.
2. **dbb3edfd, `GET /api/etat` entre dans la liste, à 3 Kio (point 1).**
   - La plus grande réponse fait 2 948 octets : trois annonces, la plus longue phrase de chaque score, tous les champs facultatifs compris (`Required<Etat>`).
   - J'ai vérifié son chemin particulier : il ne saute que le contrôle de la version minimale, et sa réponse passe par `envoyer` avec sa route, comme toutes les autres.
   - Dans le test avec base, Léa entre maintenant dans un deuxième cercle de Marie, où elle est la deuxième membre. L'annonce change de longueur selon son score ; la réponse, non.
   - Trois tests lisaient le type ou l'en-tête de l'état et ont été réparés : `porte-web-eteinte.test.ts` (ses 200 ; ses 403 restent nus), `serveur-http.test.ts`, et la fin de `taille-fixe.test.ts`, qui prend maintenant `GET /api/accord` comme route hors liste.
3. **23c7b6f9, deux listes sans fin (points 2 et 3).**
   - `POST /api/cercle/titres` : 35 Kio, soit 35 274 octets pour quatre semaines. C'est la même règle que ses voisines.
   - `GET /api/reglages/donnees` : un pas de 64 Kio, sans plus grande réponse. Le fichier va au multiple qui le contient.
   - Les deux routes sont mesurées dans le test avec base.
4. **e3c8854c, chaque route est décidée, et le calcul prend les vraies bornes (points 4 et 6).**
   - Le test parcourt les 57 routes de `ROUTES_PAR_MODULE`. Chacune doit être soit dans `TAILLES_FIXES`, soit dans la liste fermée `HORS_TAILLE_FIXE` (35 routes, une raison en une ligne chacune).
   - De même, chaque `POST` doit être soit dans `TAILLES_DES_DEMANDES`, soit dans `HORS_DEMANDES`.
   - J'ai vérifié que le test attrape un oubli : en retirant une entrée, il échoue en nommant la route.
   - Les bornes des fiches sont exportées de `controles-textes.ts` sous le nom `LONGUEURS_MAX`, que les contrôles emploient eux-mêmes. Le comportement ne change pas : le contrôle des textes est OK.
   - Les bornes du pseudo et du nom de cercle sont vérifiées contre les vraies fonctions (`pseudoAcceptable`, `normaliserNom`). Le nombre de cartes vient de `REGLES.cartesMax`.
   - La phrase du dimanche vient de la vraie `phraseDimanche`, dans ses quatre cas (nette, la semaine, l'égalité, le portrait flou), avec chaque cas vérifié. Les tailles ne bougent pas : 55 637 octets pour la révélation, comme avant. Les gabarits recopiés étaient donc justes.
5. **98506883, la documentation (points 8 et 9).**
   - CONTRAT 1.7 : `no-store, no-transform` sur les réponses de taille fixe, et la demi-phrase « peut finir par des espaces, que le serveur accepte toujours ».
   - Section 1.18 : une nouvelle partie « Les restes assumés ».
     - La durée : Deviner fait zéro à trois écritures selon le verdict. Elle peut dire si le joueur a deviné juste, jamais ce que son proche a répondu. La phrase publique ne parle que de « ce qu'elle a répondu ».
     - Les listes sans fin : à long terme, elles disent à peu près leur longueur.
   - La 1.18 décrit aussi tout le reste de ce tour.
6. **00790381, le client : `POST /api/revelation/etape` part à 1 Kio (point 7).**
   - Le plus grand corps fait 96 octets.
   - Il se retire seul : l'entrée de `HORS_DEMANDES` revient avec lui, et la phrase sur ce point dans l'en-tête de la 1.18 est dans ce commit-là.
   - Un point précisé en route : l'identifiant d'une étape ne dit pas seulement sa sorte. Pour un badge ou un titre, il dit lequel (`b-…-devin`, `t-…-sans_faute`). Je l'ai écrit tel quel.

## Contrôles

J'ai fait deux passes : l'une avant le commit du client, l'autre après.
- **tsc ×2 et controle :** OK. La sortie est dans `(scratchpad) backend-taille-controle.txt`.
- **Tests sans base, règles et interface :** 450 sur 450 (447 avant ce tour, plus 3 nouveaux).
- **Suite avec base complète :** 1 092 sur 1 092, deux fois, chaque fois sur une base neuve : un dossier temporaire, port 54371 vérifié libre.
- **Commits intermédiaires :** ils n'ont eu que les tests ciblés.
- **Navigateur :** 229 sur 229. Fichiers joués : revelation, bout-en-bout, porte-web-serveur, porte-web, cercles, reglages, droits-sans-cercle, defi-arrete, cercle-vu.
- **Mutations :** retirer l'étape côté client ou l'état côté serveur fait échouer le test sans base. J'ai remis les fichiers et vérifié qu'ils sont identiques (`cmp`).
- **Nettoyage :** la base est arrêtée et effacée. Le lien `node_modules` est retiré. Aucun processus détaché.

## Limites

- **Le test de couverture ne voit que les routes, pas les champs.** Un champ facultatif ajouté à une réponse déjà dans la liste échappe encore au calcul. Seul l'état est typé `Required<Etat>` ; les autres constructeurs ne le sont pas, et `Required` ne descend pas dans les objets imbriqués.
- **Les raisons de `HORS_TAILLE_FIXE` sont mon jugement.** Je les ai relues route par route, mais aucune n'a eu de second regard. Le cas le plus discutable est `GET /api/moi/historique`. Les positions y sont en chiffres, mais la longueur (la somme des titres) peut dire à quels textes le joueur a répondu, jamais ce qu'il a répondu.
- **`GET /api/reglages/donnees` n'a pas de plus grande réponse.** Le pas de 64 Kio est un choix, pas un calcul.
- **Les deux restes assumés ne sont pas construits** (la durée de Deviner, les listes sans fin) : ils sont seulement écrits.
- **La phrase publique « ce qu'elle a répondu » est citée d'après votre brief.** Je ne l'ai trouvée ni dans `docs/decisions.md` ni dans le dépôt.
- **L'iPhone attend une nouvelle fabrication** pour l'étape de la révélation, comme pour les cinq autres demandes. D'ici là, ses demandes partent nues, et le serveur les accepte.
- **Le routeur de Scalingo n'a pas été vu.** Rien de ce tour ne change l'hypothèse sur la compression.
