<!-- Rapport de Back-end, recopié mot pour mot par l'orchestrateur (27 décembre 2026). -->

# Les tests avec base sur la fusion du 26 décembre, le rapport de Back-end

J'ai lancé les tests sur le commit `71955bcc` (« Fusion : les quatre lignes « Qui, durée, droits » »), vérifié avec `git log -1` dans mon worktree. **Aucun test n'échoue et aucun n'est annulé.** Un seul test est sauté par conception dans la passe complète ; je l'ai relancé à part et il passe.

## L'environnement

- **La base :** une base PostgreSQL 16.16 jetable, dans un dossier temporaire, sur le port 54401. Je n'ai pas pu utiliser `ss`, qui n'est pas installé. J'ai vérifié autrement que le port était libre, avec `lsof` et `/proc/net/tcp` : les deux étaient vides.
- **Le démarrage :** `pg_ctl ... -w start`, lancé sous l'utilisateur `postgres`, sans aucun processus détaché.
- **Le reste :** Node 22.24.0, Chromium de `/opt/pw-browsers`. Les `node_modules` liés sont ceux du dépôt principal ; leur `package-lock.json` est identique à celui du commit.
- **Les variables :** `BASE_DE_TEST_URL` était réglée. Je n'ai pas mis `IGNORER_HORAIRES` : il était dimanche 0h06 à Paris, et la garde des horaires n'a fait échouer aucun test.

## Résultats par commande

| Commande | Réussis | Échoués | Annulés | Sautés | Durée |
|---|---|---|---|---|---|
| `tests/navigateur/porte-web-serveur.test.ts` | 6 | 0 | 0 | 0 | 21 s |
| `tests/socle/*.test.ts`, lot 1 (fichiers 1 à 30) | 484 | 0 | 0 | 0 | 188 s |
| `tests/socle/*.test.ts`, lot 2 (fichiers 31 à 60) | 521 | 0 | 0 | 1 | 151 s |
| `tests/socle/*.test.ts`, lot 3 (fichiers 61 à 83) | 457 | 0 | 0 | 0 | 115 s |
| **Total du socle (83 fichiers)** | **1 462** | **0** | **0** | **1** | **454 s** |

**Pourquoi trois lots :** une passe précédente du socle entier avait pris 556 s, soit plus de neuf minutes. J'ai donc découpé d'emblée, par ordre alphabétique. J'ai vérifié que les trois listes couvrent exactement les 83 fichiers du motif.

**Le test sauté :** « le journal de PostgreSQL ne garde ni la phrase, ni aucun chiffré de phrase, en hexadécimal », dans `raison-ecrite-base.test.ts`. Il est sauté exprès quand `JOURNAL_DE_POSTGRES` n'est pas donnée.

## Deux passes en plus

- **Le test sauté, relancé :** `raison-ecrite-base.test.ts` seul, avec `JOURNAL_DE_POSTGRES` réglée sur le journal de ma base. 55 réussis, 0 échoué, 0 sauté. Le test du journal passe donc : ni la phrase ni ses chiffrés n'y figurent.
- **Les tests sans base, seuls :** `tests/socle/*-sans-base.test.ts`, lancés sans `BASE_DE_TEST_URL`, au cas où « avec et sans base » voulait dire deux passes. 306 réussis, 0 échoué, 0 annulé (23 s).

## Rangement

- **La base :** arrêtée avec `pg_ctl -m fast stop` (« server stopped »), et son dossier un dossier temporaire est effacé.
- **Le lien `node_modules` :** retiré.
- **Les processus :** il ne reste aucun processus de l'utilisateur postgres (`pgrep -u postgres` est vide), et rien n'écoute sur 54401.
- **Le dépôt :** `git status` est vide, le worktree est toujours sur `71955bcc`. Rien n'a été modifié, commité ni poussé.

Les sorties complètes sont dans le scratchpad :
- `(scratchpad) backend-fusion4-porte-web-serveur.txt`
- `(scratchpad) backend-fusion4-socle-lot1.txt`
- `(scratchpad) backend-fusion4-socle-lot2.txt`
- `(scratchpad) backend-fusion4-socle-lot3.txt`
- `(scratchpad) backend-fusion4-raison-ecrite-journal.txt`
- `(scratchpad) backend-fusion4-socle-sans-base-seuls.txt`
- les listes des lots : `(scratchpad) backend-fusion4-lot1-liste.txt`, `(scratchpad) backend-fusion4-lot2-liste.txt` et `(scratchpad) backend-fusion4-lot3-liste.txt`

## Limites

- **Le socle n'a pas tourné d'un seul bloc, mais en trois lots.** Chaque fichier tourne de toute façon dans son propre processus, avec son propre schéma. Le découpage ne devrait donc rien changer au résultat, mais ce n'est pas exactement la commande du brief.
- **Un avertissement de la bibliothèque `pg` apparaît dans le lot 3 :** `DeprecationWarning: Calling client.query() when the client is already executing a query is deprecated and will be removed in pg@9.0`. Il sort pendant la suite « l'import des textes, mode « roles » ». Il n'est pas nouveau : on le trouve déjà dans deux passes antérieures de ce jour (`backend-lot3-socle.txt`, `backend-taille-base.txt`). Il ne fait échouer aucun test, mais il faudra le traiter avant de passer à la version 9 de `pg`. Je n'ai pas cherché la ligne fautive, puisque je ne corrige rien.
- **Seul le test de la porte web a tourné, côté navigateur.** Les autres tests de `tests/navigateur/` n'étaient pas demandés et n'ont pas tourné, ni le passage WebKit.
- **La base de test n'est pas celle de Scalingo :** PostgreSQL 16.16 local, réglages du journal par défaut. Les points encore ouverts chez l'hébergeur restent ouverts : le droit de créer des rôles, l'absence de PgBouncer, les réglages du journal de la base.
- **Les tests ont tourné à une seule heure réelle,** dimanche vers minuit à Paris. Ceux qui dépendent de l'horloge fixent leurs instants eux-mêmes, mais un défaut qui ne se montrerait qu'à une autre heure réelle ne serait pas vu ici.
