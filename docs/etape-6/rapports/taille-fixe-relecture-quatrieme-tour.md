<!-- Rapport de la revue de code, recopié mot pour mot par l'orchestrateur (26 décembre 2026). -->

# La taille fixe : relecture courte du quatrième tour

**Verdict : prêt après corrections.** Une seule correction touche le code (le 429 doit partir nu), plus trois raisons à réécrire. Les fuites de la revue sont fermées, et aucune des 35 routes hors liste n'y est à tort.

Relu sur `00790381`, dans le worktree `agent-a39ff93a2d5b8ae1d`. Je n'ai rien écrit dans le dépôt ni commité ; `git status` est vide après retrait du lien.

## Ce que j'ai vérifié moi-même

- **`tsc` deux fois :** OK.
- **Tests sans base, règles et interface :** 450 sur 450.
- **Serveur monté sans base, fausse table de routes :** les tailles du tableau ci-dessous sont mesurées.
- **Non lancés :** la suite avec base et les tests du navigateur. J'ai seulement lu le diff de `tests/socle/taille-fixe.test.ts`.

| Demande | Statut | Octets | Type |
|---|---|---|---|
| `GET /api/etat` | 200 | 3 072 | taille fixe |
| `GET /api/etat`, fabrication trop petite | 200 | 3 072 | taille fixe |
| Autre origine, ou sans origine | 403 | 161 | nu |
| « ? », ou fabrication mal formée | 400 | 162 | nu |
| Fabrication trop petite | 426 | 165 | nu |
| Adresse inconnue, `/dev/` protégé | 404 | 157 | nu |
| `POST /api/repondre` : refus de route, panne, corps illisible | 409, 500, 400 | 8 192 | taille fixe |
| `GET /api/revelation` après la limite | 429 | 56 320 | taille fixe |

## 1. Les points de la revue

Je reprends les numéros de la revue (dix défauts).

- **Défaut 1, `GET /api/etat` : fermé.** 2 948 octets est bien un maximum, et même un majorant large.
  - Le calcul additionne des cas qui s'excluent : session provisoire, étape `entree` avec invitant, trois annonces, un défi, la clé web.
  - Trois annonces au plus : une place par cercle (`DELETE FROM membre` au départ), trois cercles au plus, et une seule annonce par cercle. `noter` efface le score dès le troisième membre, et la requête d'`annonces` ne garde que l'invité précédé d'un seul membre.
  - Phrase, pseudo, date : la vraie `texteAnnonce` sur les quatre scores et les deux formes ; un pseudo de 24 signes à 4 octets (`pseudoAcceptable` refuse les caractères de contrôle) ; le dernier jour pris sur deux ans de dates.
  - Le chemin de l'état passe par `envoyer` avec sa route : mesuré.
  - Au-delà de trois annonces (une course que je n'ai pas su construire), la réponse irait à 6 Kio : elle dirait un nombre d'annonces, pas un score.
- **Défaut 6, les refus nus : fermé pour la vie privée, à moitié pour la sûreté.**
  - Les cinq refus d'avant le limiteur ne lisent que des en-têtes de la demande et un réglage du serveur. La session n'est pas encore lue.
  - Leur taille dépend du code d'erreur seul : 157 à 165 octets.
  - Le 429 reste à corriger : voir la correction 1.
- **Défauts 2 et 3, `reglages/donnees` et `cercle/titres` : fermés.** Le calcul de `titresDuCercleMax` majore bien : cinq lignes, dix titulaires, le titre le plus long, « plusieurs ».
- **Défaut 4, chaque route décidée : fermé.** `ROUTES_PAR_MODULE` est tenu égal à `Routes` par le compilateur, et le test compare dans les deux sens.
- **Défaut 7, les bornes : fermé**, sauf l'erratum, encore à 400 en dur. C'est dit dans le code et dans la 1.18.
- **Défauts 5 et 8, la durée et les listes sans fin : écrits, pas construits.** Le texte de la 1.18 est juste.
- **Défaut 9, l'étape de la révélation : fermé.** 96 octets au plus, 1 Kio.
- **Défaut 10, `CONTRAT.md` 1.7 : fermé.**

## 2. La liste `HORS_TAILLE_FIXE`

J'ai relu les 35 raisons contre les types du contrat. **Aucune route n'y est à tort.** Aucune réponse hors liste ne porte une position, une raison, un pari, un verdict ou un score.

- **`GET /api/moi/historique` reste hors liste.**
  - Chaque ligne porte un titre, une date, une position d'un chiffre, la mention de révélation et `corrige`. Tout sauf la position dépend du texte, pas du joueur.
  - La longueur dit donc quels jours le joueur a répondu, rien d'autre. Le journal de l'hébergeur le dit déjà : une ligne `POST /api/repondre` en 200 par jour répondu.
  - La raison actuelle ne dit pas ce second point : voir la correction 2.
- **`GET /api/compte` et `GET /api/rejoindre` restent hors liste.** Leur longueur dit la longueur du pseudo de l'invitant. C'est un indice faible sur qui a invité, jamais sur ce qu'il a répondu. La raison doit le dire : correction 3.
- **`HORS_DEMANDES` : rien de mal placé.** Une raison est à côté du sujet, celle de `POST /api/duree-raison` : elle parle du rangement, pas de ce que dit la longueur. Correction 4.

## 3. Régression

Aucune trouvée.

- `suivi.tailleFixe` n'est posé qu'après l'aiguillage ; les pages et la coupure ne sont pas touchées.
- Le nouveau type de l'état ne gêne personne : `client.js`, `app.js` et `web/sw.js` ne lisent aucun en-tête de réponse, et les outils de capture imitent l'état sans le lire.
- `LONGUEURS_MAX` reprend les mêmes nombres qu'avant, un par un.

## Corrections

**1. Le 429 part nu (sûreté, mineure, mais la phrase qui la couvre est fausse).**

Le limiteur ne plafonne pas les 429 : il les produit, sans fin. Mesuré : passé la limite, chaque `GET /api/revelation` sans session rend 56 320 octets en 429, autant de fois qu'on demande. Le coût que le défaut 6 voulait fermer reste donc ouvert par ce chemin. Il suffit d'envoyer l'en-tête `Origin: capacitor://localhost`.

Un 429 nu ne dit rien d'un joueur : sa taille est constante, et le statut est déjà dans le journal. Le 401 peut rester bourré : lui est vraiment plafonné, à 300 par client et 30 000 en tout par quart d'heure.

- `jeu/src/serveur/serveur.ts`, lignes 401 à 404, remplacer par :
  ```ts
      const trop = (): never => {
        suivi.detail = 'trop de demandes';
        // Le 429 part nu, comme les refus d'avant le limiteur : sa taille ne dépend d'aucune donnée de joueur, et rien ne
        // plafonne les 429 eux-mêmes (bourré, chacun coûterait jusqu'à 55 Kio de sortie, sans fin).
        suivi.tailleFixe = false;
        throw new ErreurDemande('trop_de_demandes');
      };
  ```
- Même fichier, commentaire des lignes 393 à 396, dernière phrase : « À partir d'ici, tout refus (401, corps illisible, panne) garde la taille de sa route, sauf le 429 (`trop`). »
- `jeu/DECISIONS-TECHNIQUES.md`, ligne 370, remplacer « Le 401 et le 429, eux, restent bourrés : le limiteur les plafonne. » par : « Le 429 part nu lui aussi : rien ne plafonne les 429 eux-mêmes. Le 401 reste bourré : le limiteur le plafonne (300 par client et 30 000 en tout, par quart d'heure). » Dans la puce au-dessus (« Comme tout refus levé à partir du limiteur : le 401 … »), retirer « le 429 (le limiteur), ».
- `jeu/tests/socle/taille-fixe.test.ts`, vers la ligne 418 : le commentaire devient « Le 429 part nu, lui aussi : rien ne plafonne les 429. » et les deux dernières assertions deviennent `nu(refus, 429, 'le limiteur', refus.statut);`.

**2.** `jeu/tests/socle/taille-fixe-sans-base.test.ts`, ligne 527 :
`'GET /api/moi/historique': 'les positions en chiffres, un signe chacune : la longueur dit quels jours le joueur a répondu, ce que le journal dit déjà (POST /api/repondre), jamais ce qu’il a répondu.',`

**3.** Même fichier :
- ligne 507 : `'GET /api/compte': 'le but, les voies, l’invitant, le pseudo déjà accepté : la longueur de deux pseudos, ni réponse ni score.',`
- ligne 514 : `'GET /api/rejoindre': 'l’invitant, le pseudo, un obstacle : la longueur de deux pseudos, ni réponse ni score.',`

**4.** Même fichier, ligne 575 :
`'POST /api/duree-raison': 'une durée en secondes, un à trois chiffres : un ordre de grandeur que l’écart entre deux demandes dit déjà.',`

Les corrections 2 à 4 ne changent que des chaînes : le test « une raison en une ligne » les accepte (une ligne, un point final).

## Limites

- Je n'ai pas lancé la suite avec base ni les tests du navigateur. La correction 1 change une assertion du test avec base, que je n'ai pas pu rejouer.
- Je n'ai pas relu `docs/decisions.md` (près d'un mégaoctet) ni `docs/projet.md` en entier, malgré la consigne de ma fiche : la relecture était bornée à vingt minutes. Je n'ai rien ouvert sous `jeu/textes/` ni `docs/essai/`.
- L'unicité de l'annonce par cercle est lue dans le code (`noter`, la requête d'`annonces`), pas éprouvée contre deux entrées simultanées.
- Je n'ai pas estimé la taille réelle du fichier des données. Je ne sais pas à partir de combien de réponses il franchit 64 Kio.
- Un point hors de ce tour, pour mémoire. Compléter le corps cache le choix à l'intérieur d'une route, pas la route elle-même : la longueur de l'adresse et le journal la disent. « Passer une carte » plutôt que « poser un visage » reste donc lisible. C'est le périmètre accepté depuis l'audit.
- Le routeur de Scalingo n'est toujours pas observé.
- Mes fichiers de travail : `(scratchpad) revue-taille-5-refus.ts` (le montage sans base ; il importe le worktree et demande le lien `node_modules`) et `(scratchpad) revue-taille-5-tests.txt` (la sortie des 450 tests).
