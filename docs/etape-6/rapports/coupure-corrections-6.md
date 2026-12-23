<!-- *Recopié par l'orchestrateur.*, recopié mot pour mot par l'orchestrateur (23 décembre 2026). -->

# Coupure : corrections de la sixième revue

Les quatre constats sont corrigés, un commit chacun, par-dessus `a426f1d`, dans le worktree `/home/user/elenchos/.claude/worktrees/agent-a34609761a0e70fdb` (branche `worktree-agent-a34609761a0e70fdb`). Toutes les vérifications passent. Rien n'est poussé ni fusionné, et l'historique n'est pas réécrit. Le dossier de travail est propre.

## Les commits

### 1. La marge passe de 24 à 40 px — `20eddbe`
- **La marge** : `jeu/pages/coupure.css` met 40 px sous la question.
- **La phrase sur Safari** (`jeu/DECISIONS-TECHNIQUES.md`, 7.2) dit maintenant ceci : la demi-seconde ne couvre que deux touchers à moins d'une demi-seconde d'écart ; au-delà, seule la marge protège. Cette marge n'est prouvée que pour l'ajustement du toucher par Chromium. Le contrat, l'en-tête de `coupure.js` et 7.3 suivent.
- **Le test, Chromium seulement, aux deux tailles** (375 × 667 et 320 × 568) :
  - deux touchers de rayon 20 px, à 600 ms d'écart ;
  - sur chaque pixel, du bas du lien au haut de « Oui » ;
  - en quatre colonnes : à gauche du lien, en son milieu, à sa droite, et plus loin à droite (232 points) ;
  - résultat attendu : aucun « rouvrir », jamais.
- **Le contrôle géométrique** demande désormais au moins 39,5 px entre le lien et « Oui » (avant : 20).
- **Contre-épreuve à 24 px** : le jeu se rouvre en (59, 251), aux deux tailles.
- **La page tient sans défiler** aux deux tailles : le test existant qui vérifie que « Oui » est à l'écran passe.

### 2. La relecture attend le geste plus récent — `163e732`
- **Ce qui change** : tant qu'une demande plus récente est en route, la page note seulement « à relire ». La dernière demande affiche sa propre réponse, puis l'état est relu une fois.
- **« En route » compte aussi les lectures**, pas seulement les gestes. Sans cela, une relecture pourrait dépasser une lecture, qui serait ignorée.
- **Un ajout, nécessaire pour le cas A** : une relecture lancée par la page qui échoue garde la dernière réponse du serveur. Seule exception, un refus du lien (403). Sans cet ajout, le cas A finissait encore sur « Ce lien n'a pas marché. », à son étape 6.
- **Le test rejoue le cas A**, demande par demande. Le second « couper » garde « Un instant… », et aucune relecture ne le dépasse. Sa réponse « coupé » s'affiche. Sa relecture échoue, et l'écran reste « coupé » : les états vus sont attente, ouvert, coupé, jamais l'erreur.
- **Contre-épreuves**, toutes en échec comme attendu :
  - l'ancien script, et une relecture lancée tout de suite : une relecture part pendant le second « couper » ;
  - une relecture dont l'échec affiche l'erreur : l'écran finit sur « Ce lien n'a pas marché. ».

### 3. Le focus — `037c9b2`
- **Ce qui change** : la relecture d'un geste dépassé donne le focus à la phrase de l'état, comme le geste l'aurait fait. Les lectures de l'ouverture et du lien touché de nouveau ne le donnent toujours pas.
- **Tests** :
  - le cas B est rejoué : la question rouverte a le focus, puis « Le jeu est ouvert. » le prend ;
  - le test des suites d'un « couper » dépassé vérifie le focus sur « Le jeu est coupé depuis… » ou sur « Le jeu est ouvert. ».
- **Contre-épreuve sans le focus** : les deux tests échouent, sans élément focalisé.

### 4. Le retour par le cache — `bd332f8`
- **Ce qui change** : à `pageshow` avec `persisted`, la page relit l'état comme à l'ouverture, avec le jeton en mémoire.
- **Chromium permet le test, mais pas tel quel**, et j'ai trouvé pourquoi la revue avait vu un rechargement. Chromium refusait son cache pour trois raisons :
  - Playwright lance Chromium avec `--disable-back-forward-cache` ;
  - la coquille sans tête de Chromium éteint aussi ce cache ;
  - la page et ses réponses disent `no-store`.
- **Le test, Chromium seulement**, contourne ces trois points : il prend le Chromium entier, sans ce réglage, et retire `no-store` des réponses par une interception. Déroulé : le jeu coupé, la question ouverte, le jeu rouvert ailleurs, une autre page, puis le retour.
- **Ce qu'il vérifie** :
  - la marque laissée dans la page est encore là, et `persisted` est vrai : la page a bien été rendue par le cache ;
  - l'état est relu une fois ;
  - la page dit « Le jeu est ouvert. », sans question.
- **Stabilité et contre-épreuve** : rejoué trois fois, toujours vert. Sans l'écouteur, « Le jeu est ouvert. » ne vient jamais.
- **Ce que cela veut dire en vrai** :
  - dans Chromium tel quel, la page `no-store` n'est jamais gardée en cache : elle est rechargée, et elle était donc déjà juste ;
  - **je n'ai pas vérifié** si Safari garde la page malgré `no-store`. Dans les deux cas, la page relit maintenant l'état.
- 7.3 le dit.

## Vérifications

Toutes les sorties sont dans `/tmp/claude-0/-home-user-elenchos/aab25699-b440-58aa-ae88-65e053f9256b/scratchpad/`.

| Vérification | Résultat | Fichier |
|---|---|---|
| `tsc` du serveur | 0 erreur | `backend-r6-final-tsc-serveur.txt` |
| `tsc` de l'interface | 0 erreur | `backend-r6-final-tsc-interface.txt` |
| `controle` | OK | `backend-r6-final-controle.txt` |
| `build` | 201 sur 201 | `backend-r6-final-build.txt` |
| socle `coupure` et `coupure-sans-base`, sur une base jetable | 31 sur 31 | `backend-r6-final-socle.txt` |
| `coupure.test.ts` | 20 sur 20 | `backend-r6-final-navigateur-coupure.txt` |

- **La base jetable** était dans `/tmp/pg-backend-coupure-6`, port 54977. Elle est arrêtée et effacée, et le port est libre.
- **Les contre-épreuves** sont dans les fichiers `backend-r6-contre-*.txt`, et les sondes du cache dans `backend-r6-sonde-cache-*.txt`.

## Nombre de tests de `coupure.test.ts`, pour la passe WebKit
- **Chromium : 20** (15 avant).
- **WebKit : 16** (14 avant). Les deux nouveaux tests y comptent : le cas A et le cas B.
- **Les quatre tests propres à Chromium sont absents de WebKit** : la porte web, le toucher large aux deux tailles, et le retour par le cache.
- Je l'ai compté à la lecture du fichier : WebKit n'est pas installé ici.

## Limites
- **Rien n'a tourné dans WebKit ni sur un iPhone.** Le toucher large passe par le protocole de Chromium, et l'ajustement du toucher par Safari reste inconnu.
- **Ce qui reste du constat 2** : une lecture demandée par le porteur (le lien touché de nouveau) rend encore les boutons pendant qu'un geste dépassé est en route. Un second « couper » peut alors partir ; il ne change rien en base. 7.2 le dit.
