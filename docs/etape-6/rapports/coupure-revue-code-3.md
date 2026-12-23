<!-- Recopié par l'orchestrateur depuis le rapport rendu par la revue (23 décembre 2026, au soir). -->

# Troisième revue de code : la coupure

## Verdict

**OK avec corrections.** Aucun constat ne bloque la mise en ligne. Les corrections A à G font ce qu'elles disent. Il reste trois constats faibles, dont un que la correction C a élargi.

Objet revu : `f0a9caf` à `27715ff`, worktree `/home/user/elenchos/.claude/worktrees/agent-a34609761a0e70fdb`. Rien n'a été modifié, commité ni poussé. Le worktree est propre, à `27715ff`.

## Ce qui a tourné

Sorties sous `/tmp/claude-0/-home-user-elenchos/aab25699-b440-58aa-ae88-65e053f9256b/scratchpad/revue-coupure-3/`.

| Vérification | Résultat | Fichier |
|---|---|---|
| `tsc` serveur | code 0 | `tsc-serveur.txt` |
| `tsc` interface | code 0 | `tsc-interface.txt` |
| `controle` | OK, code 0 | `controle.txt` |
| `build` | 199/199 | `build.txt` |
| Socle `coupure`, `coupure-sans-base`, `planificateur`, `planificateur-sans-base`, `droits`, `cloisonnement`, PostgreSQL 16 jetable | 83/83 | `socle-coupure.txt` |
| `tests/navigateur/coupure.test.ts` | 6/6 | `navigateur-coupure.txt` |
| `tests/navigateur/porte-web.test.ts` (en plus, pour `43b340f`) | 39/39 | `navigateur-porte-web.txt` |
| Essais sans base : corps lent, geste lent, file des relectures | 3/3, voir constats 1 et 2 | `essai-sans-base.test.ts`, `essai-sans-base.txt` |
| Essais sur vraie base : reprise des envois retenus, transaction | 3/3 | `essai-base.test.ts`, `essai-base.txt` |
| Essai sur vraie base : la connexion d'un geste échoué | 1/1 | `essai-base-bis.txt` |
| `git merge-tree` avec la branche de travail | 0 conflit | `merge-tree.txt` |

La base jetable (`/tmp/pg-revue-coupure-3`, port 54911) est arrêtée et effacée.

## Ce qui tient

Chemins relatifs à `jeu/`.

### C, la transaction (`src/serveur/coupure.ts`, lignes 240 à 255)

- **Vraie transaction.** `BEGIN`, `SET LOCAL statement_timeout = 3000`, l'écriture, `COMMIT`, sur une même connexion prise au pool. Le délai ne déborde pas : après deux gestes réussis, la connexion rendue affiche `statement_timeout` à 0.
- **Code 57014.** Ligne tenue par une autre transaction : échec en 3 005 ms, code 57014. Rien ne s'applique une fois la ligne libérée.
- **Connexion fermée après une erreur.** `client.release(erreur)` la retire du pool. Le processus de la base qui portait l'écriture annulée a disparu, et aucune session ne reste en transaction.
- **Validation dont la réponse se perd.** Essayé sur vraie base, avec un `COMMIT` réellement joué puis une erreur côté client. Le geste est rejeté, la base est coupée, et ce serveur se sait coupé 5 ms après. La page, rechargée, montrera le vrai état.

### B et A, le planificateur (`src/serveur/planificateur.ts`)

Essai sur vraie base, sous le vrai rôle de l'envoi, coupé pendant l'envoi de 18h : 3 messages partis, 5 retenus.

| Cas, avant la réouverture à 18h20 | Résultat |
|---|---|
| Abonnement supprimé | rien ne part |
| Joueur qui a coupé le message | rien ne part |
| Jeton d'appareil changé | part au nouveau jeton, pas à l'ancien |
| Les autres | tous reçus, 0 doublon, 0 retenu en mémoire |

- **Après 18h30.** Rouvert à 18h31 : 0 envoi, et les retenus quittent la mémoire.
- **Un autre soir.** Rouvert le lendemain à 18h05 : 23 envois pour 23 appareils, 0 doublon, rien de la veille.
- **Double envoi : aucune voie trouvée.** La confirmation ajoute une attente entre la lecture des retenus et leur remise à zéro. Aucun autre tour ne peut y écrire pendant ce temps : `envoiEnCours` et `envoiWeb` interdisent deux files à la fois. Coupé et rouvert pendant cette attente, les retenus confirmés sont retenus de nouveau par les ouvriers.
- **A.** La génération est revue juste après le verrou, avant la lecture de ce qui attend le joueur.

### D, le corps borné à 10 s (`src/serveur/serveur.ts`, lignes 162 à 175 et 396)

Essai avec le délai abaissé à 1 s :
- un corps en deux morceaux, le second à 700 ms : 200 ;
- le second morceau après le délai : 400, `Connection: close`, connexion fermée ;
- connexion gardée ouverte : 200, puis 200 après le délai de la première demande. Le minuteur est bien annulé ;
- aucun rejet hors promesse.

**Personne n'est coupé à tort.** Le corps fait une centaine d'octets et part avec les en-têtes. Le délai court après la réception des en-têtes. Un 400 n'efface pas le jeton de la page.

### E, le compte rendu (`src/serveur/serveur.ts`, lignes 405 à 412)

Pas de fausse remise. `traiter` ne lève jamais après avoir jugé le jeton : un refus rend 403 sans lever, et le compte reste. Seule une panne lève. Réserve : constat 2.

### G, la page (`pages/coupure.js`, ligne 75)

Le jeton est pris à l'envoi et comparé à la réponse, dans les trois sorties : succès, erreur, et remise des boutons. Une réponse de l'ancien lien n'efface rien, ne change pas l'écran et ne rend pas les boutons. La demande partie avec le nouveau lien les rend. Le bord non corrigé (un 403 de refus d'origine efface le jeton) est dit dans les décisions techniques.

### F, l'outil

Tout échec du retrait donne la phrase à part. Rien à signaler.

### La règle 0

- Jeu ouvert, le planificateur ne fait aucune requête de plus : sans envoi retenu, la confirmation rend la main sans lire la base, et la purge de `demarrer()` ne retire rien.
- Les tests « octet pour octet », jeu ouvert et porte web éteinte, passent.
- `web/` est identique à la branche de travail. `public/` en diffère d'un signe : constat 3.

### Les commits de documents

Les affirmations techniques du contrat et des décisions techniques sont vraies, sauf la phrase du constat 1. La réponse `{ deconnecte: true }` du harnais est bien celle de la vraie route (`src/serveur/routes/reglages.ts`, ligne 212).

## Constats

Tous faibles. Aucun ne bloque.

### 1. Une base lente, sans être muette, applique le geste après l'abandon de la page
- **Gravité** : faible. Élargi par C.
- **Où** : `src/serveur/coupure.ts`, lignes 240 à 255 et 328 à 341 ; `CONTRAT.md`, ligne 1044.
- **Quoi** : le geste fait maintenant cinq allers-retours (la lecture, `BEGIN`, `SET LOCAL`, l'écriture, `COMMIT`), chacun borné à 5 s, sans borne d'ensemble. La page abandonne à 15 s. Avant C, il y en avait deux.
- **Preuve** : `essai-sans-base.txt`. À 3,5 s par aller-retour, « rouvrir » répond 200 au bout de 16,9 s. La page a déjà dit « Ce lien ne marche pas », et le jeu se rouvre.
- **Aggravant** : l'attente d'une connexion (10 s, `src/base/connexion.ts`, ligne 47) s'ajoute, sur un pool de deux connexions partagé avec les comptes.
- **Portée** : pour « couper », l'erreur va du bon côté. Pour « rouvrir », c'est une réouverture non annoncée, équipe présente. La page rechargée montre le vrai état.
- **Correction** : une échéance d'ensemble, prise à l'arrivée du geste. Avant `COMMIT`, si plus de 8 s ont passé, annuler et lever. À défaut, corriger le contrat : « un geste donné pour échoué ne s'applique pas ensuite » a deux exceptions, pas une.

### 2. Chaque geste échoué met sa propre relecture en file
- **Gravité** : faible.
- **Où** : `src/serveur/coupure.ts`, ligne 345 ; `src/serveur/serveur.ts`, ligne 409.
- **Quoi** : la relecture part pour tout échec de « couper » ou « rouvrir », même quand c'est la lecture initiale qui a échoué, et même pour un faux jeton. Depuis E, une panne rend le compte du limiteur : base en panne, les faux jetons ne sont plus bornés que par 30 demandes en vol par client.
- **Preuve** : `essai-sans-base.txt`. 30 faux « couper », base en panne : 60 requêtes en file devant un vrai geste.
- **Portée** : seulement quand la base ne répond pas, donc quand le lien ne marche déjà plus. Avec une base qui pend 5 s par requête, la file double.
- **Correction** : ne relire que si l'échec vient de l'écriture, et garder une seule relecture en attente à la fois.

### 3. `public/client.js` diffère d'un signe de la version en ligne
- **Gravité** : très faible. À dire, pas à corriger.
- **Où** : `public/client.js`, ligne 12 (`b96ade2`) : « (C7) » devient « (C6) », dans un commentaire.
- **Quoi** : porte web éteinte, ce fichier n'est pas servi, et la règle 0 tient. Porte web allumée, `/jouer/client.js` change d'un signe, sans effet sur le code.
- **Correction** : aucune. Ne plus écrire « aucun fichier de `public/` n'a changé » pour cette livraison.

## La fusion

Avec `claude/elenchos-project-clarification-pov5du`, à sa tête de ce moment, `95298e2` :

- **Aucun conflit** (`git merge-tree`, code 0).
- La branche de travail contient bien `12276fd`, et `92af6e4` est ancêtre des deux côtés.
- **Les deux résolutions sont gardées.** Dans l'arbre fusionné, `tests/socle/droits.test.ts` et `DECISIONS-TECHNIQUES.md` sont ceux de la branche de la coupure : les deux tests avec leur `});`, la puce puis la partie 7.
- Le dossier `jeu/` de l'arbre fusionné est identique à celui de `27715ff` (même empreinte d'arbre, `8a62a76`). Tout ce qui a tourné ici vaut donc pour l'arbre fusionné.
- La branche de travail n'apporte que deux documents : `docs/decisions.md` et `docs/etape-6/rapports/coupure-corrections-2.md`.

La branche `mise-en-ligne` est à `38fffe7`. Elle contient déjà la fusion des constats du 24.

*Note de l'orchestrateur : depuis, la branche de travail a reçu la fusion des curseurs (`f370b1e`). Elle ne touche aucun fichier de la coupure (`git merge-tree`, sans conflit).*

## Mes limites

- **Scalingo et WebKit** : rien vu. Ni deux vrais conteneurs, ni Safari sur l'iPhone.
- **Constat 1** : prouvé sur une fausse base ralentie, pas sur une vraie base lente.
- **Réseau mobile** : le corps lent est essayé en local, par morceaux. Aucun vrai réseau.
- **Suites complètes** : je n'ai relancé ni le socle complet ni la suite navigateur complète. Seulement les fichiers demandés, plus `porte-web`.
- **Constat 3** : je n'ai pas cherché si un cache du navigateur dépend du contenu de `client.js`.
- **Node** : la machine a la 22.23.5, le dépôt demande la 22.24.0.
- **Documents** : lus pour leurs affirmations techniques, pas pour leur ton ni leur cohérence avec les décisions.
- **`a-ne-pas-ouvrir`** : je n'y ai rien ouvert. L'outil `controle` lit lui-même le lot qui s'y trouve.
- **Traces** : `git merge-tree` a écrit des objets non référencés dans le dépôt, sans effet.
- **Second regard, pas regard indépendant** : je partage une partie des angles morts de l'auteur et des deux premières revues.
