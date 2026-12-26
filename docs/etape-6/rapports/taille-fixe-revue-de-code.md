<!-- Rapport de la revue de code, recopié mot pour mot par l'orchestrateur (26 décembre 2026). -->

# La taille fixe des réponses et des demandes : la revue de code

**Verdict : prêt après corrections.** La mécanique est juste et bien prouvée, mais la liste des routes est incomplète : trois routes hors liste portent encore un score ou une réponse dans leur taille. La plus sérieuse est `GET /api/etat`. Tant qu'elle n'est pas corrigée, la phrase « jamais ce qu'elle a répondu » n'est pas tenue pour les paris du défi.

Revue faite sur `810a19d5`, dans `.claude/worktrees/agent-a39ff93a2d5b8ae1d/`. Je n'ai rien écrit dans le dépôt ni rien commité.

## Ce que j'ai vérifié moi-même

- **Tests sans base, règles et interface :** 433 sur 435, sur une copie de `jeu/` extraite du commit. Les deux échecs viennent de ma copie, qui n'avait pas `docs/` (`tests/interface/textes.test.ts` et `tests/regles/comparaison-essai.test.ts`). `taille-fixe-sans-base.test.ts` passe à 8 sur 8, et son relevé redonne les dix-neuf tailles du rapport.
- **Les refus, par un serveur monté sans base** avec une fausse table de routes : 200, 409, 500, 400 (« ? », numéro de fabrication mal formé, corps illisible, corps sans type, corps de 17 Kio, lecture refusée), 403 (origine), 426 et 429 rendent tous la taille de la route. Tous portent `Content-Length`, le type `application/vnd.elenchos+json` et `no-store, no-transform`, jamais d'envoi par morceaux.
- **Les contournements :** `HEAD` donne 404 sans corps, `OPTIONS` donne 204. `Accept-Encoding: gzip` ne change rien à la sortie du serveur.
- **Les demandes :** un corps complété à 1 024 ou à 16 384 octets est lu comme un corps nu.
- **Je n'ai pas lancé** la suite avec base ni les tests du navigateur.

## Les défauts

### 1. Important : `GET /api/etat` dit le score de l'invité par sa taille
- **Où :** `jeu/src/serveur/routes/cercles.ts`, `texteAnnonce` (lignes 170 à 190), servie par `annonces` (680 à 699) dans `Etat.annonces[].texte`. La route est absente de `TAILLES_FIXES` (`jeu/src/serveur/serveur.ts`, 113 à 135).
- **Ce qui fuit :** la phrase change de forme selon le score. Avec le pseudo « Marie », j'ai mesuré 37 octets pour « Marie a trouvé 2 de tes 3 réponses. », 44 pour « … deux fois. » et 45 pour « … trois fois. ». La taille dit donc si l'invité a trouvé 0, 1, ou au moins 2 réponses du créateur.
- **Pourquoi c'est sérieux :** c'est l'information que le troisième tour a voulu cacher en ajoutant `GET /api/miroir`, et que `GET /api/entree/bilan` cache déjà. Or `GET /api/etat` est la route la plus appelée, et l'annonce y reste sept jours.
- **Correction :** ajouter `'GET /api/etat'` à la liste, avec son calcul (trois annonces au plus, donc environ 2 Kio). Vérifier que le chemin particulier de cette route passe bien par `envoyer` avec sa route, et que le type ne gêne aucun test qui lit le type de `/api/etat` (le rapport dit qu'il y en a).

### 2. Moyen : `GET /api/reglages/donnees` porte toutes les réponses en toutes lettres
- **Où :** `jeu/src/serveur/emporter.ts`, lignes 38, 46, 293 à 317. Route hors liste.
- **Ce qui fuit :** les positions sont écrites en mots de 6 à 16 lettres (« Neutre », « Très défavorable »), les raisons en entier, les verdicts en mots. Pour un joueur qui a peu répondu, la taille du fichier donne presque sa position. Pour un ancien, c'est un agrégat peu lisible.
- **Correction :** l'ajouter comme liste sans fin, par exemple à des multiples de 64 Kio. Sinon, l'écrire comme exception assumée dans la 1.18 et la faire relire par Juridique avant la phrase publique.

### 3. Mineur : `POST /api/cercle/titres` fuit comme `moi/titres` et `cercle/voir`
- **Où :** `jeu/src/serveur/routes/cercles.ts`, lignes 520 à 533.
- **Ce qui fuit :** les titres (5 à 11 lettres), le nombre de titulaires, `aucun` / `un` / `plusieurs`. Ce sont des issues de devinettes, à l'échelle d'un cercle.
- **Correction :** l'ajouter comme liste sans fin, par cohérence : les deux routes voisines sont dans la liste pour cette raison.

### 4. Moyen : rien n'oblige à décider pour une route nouvelle
- **Où :** `jeu/tests/socle/taille-fixe-sans-base.test.ts`, ligne 323. Le test compare la liste à elle-même, pas au contrat.
- **Conséquence :** les défauts 1 à 3 sont passés ainsi. La route de la raison écrite (lot 4) passera de la même façon si on l'oublie. Un champ facultatif ajouté au contrat échappe aussi au calcul.
- **Correction :** un test qui exige que chaque route de `Routes` soit dans `TAILLES_FIXES` ou dans une liste « hors taille fixe » avec sa raison en une ligne. Même chose pour `TAILLES_DES_DEMANDES` côté `POST`.

### 5. Moyen, hors du diff : la durée reste dans le journal de l'hébergeur
- **Où :** `jeu/src/serveur/routes/deviner.ts`, `ajouterLaDifference` (342 à 374) : zéro à trois écritures selon le verdict.
- **Conséquence :** l'audit de Back-end dit que le journal de Scalingo note aussi la durée. La phrase publique tient pour « ce qu'elle a répondu », pas pour « si elle a deviné juste ». L'auteur le signale ; ce n'est pas construit.
- **Correction :** le même nombre de requêtes quel que soit le verdict, ou borner la phrase publique aux réponses.

### 6. Mineur, sûreté : des refus non limités rendent jusqu'à 55 Kio
- **Où :** `jeu/src/serveur/serveur.ts`, ligne 620, avec les refus levés avant le limiteur (lignes 354 à 372 : origine, « ? », fabrication).
- **Conséquence :** `GET /api/revelation?x`, sans session et sans limite de débit, coûte maintenant 55 Kio de sortie par demande d'une centaine d'octets.
- **Correction :** laisser nus les refus levés avant le limiteur. Leur taille est constante et ne dépend d'aucune donnée de joueur. Le 401 et le 429, eux, sont plafonnés par le limiteur.

### 7. Mineur : les bornes sont recopiées en dur dans le test
- **Où :** `taille-fixe-sans-base.test.ts`, lignes 63 à 70 (60, 90, 110, 320, erratum 400) et 113 à 125 (les gabarits de la phrase du dimanche).
- **Conséquence :** si une borne de `controles-textes.ts` change, le test ne le voit pas. Les marges sont minces : 18 octets pour l'écran d'un proche, 83 pour Répondre.
- **Correction :** exporter les bornes de `controles-textes.ts` et appeler la vraie `phraseDimanche`.

### 8. Mineur : les listes sans fin disent leur longueur à long terme
- **Où :** `POST /api/proche` (les surprises) et `GET /api/moi/titres` (les semaines).
- **Conséquence :** au passage d'un multiple, la taille dit environ combien de fois ce proche a surpris le joueur. D'après mes estimations, cela demande une trentaine de surprises réelles.
- **Correction :** plafonner la liste servie ou la servir par pages. Sinon, l'accepter par écrit.

### 9. Mineur : `POST /api/revelation/etape` part nue
- **Où :** `jeu/public/ecrans/revelation.js`, ligne 271.
- **Conséquence :** la longueur de l'identifiant d'étape dit son type à un réseau (`vote`, `b-…-sans_faute`, `t-…-devin`). C'est une information de cercle, pas une réponse. Le journal de Scalingo ne la voit pas.
- **Correction :** l'ajouter à `TAILLES_DES_DEMANDES` à la prochaine fabrication.

### 10. Mineur : deux phrases de `CONTRAT.md` 1.7 à mettre à jour
- « `Cache-Control: no-store` sur toute réponse » : c'est `no-store, no-transform` sur les routes de la liste.
- Rien ne dit que le serveur doit continuer d'accepter des espaces en fin de corps. L'auteur le signale aussi.

## Réponses aux cinq questions

1. **La promesse :** elle tient pour les dix-neuf routes, refus et en-têtes compris. Aucun `ETag`, aucun cookie, aucun en-tête ne varie avec le contenu. Elle ne tient pas pour les défauts 1 à 3, ni pour la durée (défaut 5).
2. **Le type :** rien ne casse.
   - `client.js` ne lit aucun en-tête.
   - `web/sw.js` n'a pas d'écouteur de demandes.
   - `CapacitorHttp` est éteint.
   - Le code Swift n'appelle que `/api/recu`.
   - Les outils de capture imitent ces routes, ils ne les lisent pas.
   - Que le routeur ne compresse pas ce type repose sur la page de Scalingo, pas sur une observation. Une demande réelle après la mise en ligne reste nécessaire avant de publier la phrase.
3. **Les demandes :** le serveur accepte l'ancien et le nouveau client. La limite de 16 Kio, le limiteur (qui compte des demandes) et le journal (qui n'écrit aucun corps) ne sont pas touchés. Les routes qui lisent le corps autrement (`/api/recu`, `/coupure`, le retour de Google) ne sont pas bourrées. `810a19d5` est le dernier commit et ne touche pas au serveur : il se retire seul.
4. **Les bornes :** ce sont bien des maximums.
   - Les longueurs sont comptées en points de code, et le lot passe les contrôles au chargement.
   - Les ronds sont en ASCII.
   - La typographie remplace des espaces, elle n'en ajoute pas.
   - L'erratum à 400 signes et la raison écrite du lot 4 sont notés comme à refaire, dans la 1.18 et en tête du test. Aucun garde exécutable ne les rattrape (défauts 4 et 7).
5. **Régression, performance, sûreté :** aucune régression trouvée. Le coût de 300 Kio par joueur et par jour est acceptable. Seul point de sûreté : le défaut 6.

## Limites

- Je n'ai pas lancé la suite avec base ni les tests du navigateur : je me fie aux 1 092 et 256 de l'auteur.
- Le routeur de Scalingo n'est pas observé. Je ne sais pas si `bytes` compte les en-têtes ni s'il est mesuré avant ou après compression.
- Mon script des refus, `(scratchpad) revue-taille-refus.ts`, dépend d'une copie de `jeu/` que j'ai effacée : il ne se relance pas tel quel. La sortie des tests est dans `(scratchpad) revue-taille-sans-base.txt`.
- Je n'ai pas relu `docs/decisions.md` ni `docs/projet.md` en entier. Je n'ai rien ouvert sous `jeu/textes/` ni `docs/essai/`.
- Les gravités supposent un lecteur du journal qui connaît le code et le texte du jour. Je n'ai mesuré que la fuite du défaut 1 ; les autres sont lues dans le code.
- Je n'ai pas relu une à une les routes de compte, de connexion et de réglages au-delà de leurs types : elles ne portent ni réponse ni score d'après le contrat.
