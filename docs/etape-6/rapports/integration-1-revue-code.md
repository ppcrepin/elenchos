# Revue de code de l'intégration 1

*Recopié par l'orchestrateur, à la main (le script de recopie a échoué), d'après le rapport du 24 décembre 2026. Les chemins de la machine sont retirés.*

**Verdict : OK avec corrections.** Je n'ai trouvé aucun défaut de code qui retienne la mise en ligne. Les corrections portent surtout sur la note de mise en ligne, incomplète pour ce déploiement précis, et sur un trou de tests de la coupure.

Branche `integration-1-porte-web`, tête `69591f4`, comparée à `origin/mise-en-ligne` (`38fffe7`).

## Ce que j'ai fait tourner (sur `69591f4`, base jetable au port 55009)

| Vérification | Résultat |
|---|---|
| `tsc -p tsconfig.json` | code 0, aucune ligne |
| `tsc -p tsconfig.interface.json` | code 0, aucune ligne |
| `npm run -s controle` (sortie dans un fichier, code lu directement) | « Contrôle : OK », code 0 |
| `npm run -s build` | 201 sur 201 |
| Socle entier (`test:socle`, les deux modes joués par les tests eux-mêmes) | 689 sur 689, aucun sauté |
| `tests/interface` | 43 sur 43 |
| Navigateur : `coupure`, `porte-web`, `porte-web-serveur`, `entree` | 113 sur 113 |

Node est en 22.23.5, pour 22.24.0 demandé.

## Les contre-épreuves (dans une copie jetable, remise à l'identique puis effacée)

| Ce que j'ai retiré | Les tests le voient ? |
|---|---|
| Coupure : la garde du retour de Google (`serveur.ts`) | Oui, 1 échec |
| Coupure : la garde juste avant l'envoi web (`planificateur.ts`) | Oui, 2 échecs |
| Coupure : `/dev/` sorti du 503 | Oui, 1 échec |
| Coupure : la demande préalable (OPTIONS) sortie du 503 | Oui, 1 échec |
| Coupure : `estCoupe` faux avant la première lecture | Oui, 1 échec |
| **Coupure : les quatre gardes du ménage, des jours et de la démonstration** | **Non : 46 sur 46** (constat 3) |
| D-113 : l'effacement du jeton mort rangé (`app.js`) | Oui, 4 échecs |
| D-109 : « une page sans jeton ne bouge pas » | Oui, 1 échec |
| D-113 : le jeton mort lâché de la mémoire de la page | Oui, 2 échecs |
| Entrée : `g.oublierLien()` dans `finirRejoindre` | Oui, 2 échecs |

## Réponses aux sept points

1. **Migrations.** Une seule entre la production et cette tête : `0013-coupure.sql`. Les fichiers 0001 à 0012 sont identiques.
   - Elle ne fait qu'ajouter une table, dans une transaction, sous verrou : sûre pendant que l'ancien code tourne.
   - Si le nouveau conteneur ne démarre pas, l'ancien continue sans dommage : la liste des droits du nouveau contient celle de l'ancien.
   - L'ancien code qui redémarre après le nouveau : dangereux en mode « roles », comme la note le dit. Voir les constats 1 et 2.
   - Entre `38fffe7` et `8989a5e` (la version essayée par l'intégrateur), seuls `public/`, `tests/` et `outils/` diffèrent. Son essai vaut donc pour le serveur en production.
2. **Coupure.** Les seuls chemins qui partent encore après la coupure sont ceux que le contrat annonce, plus le message d'arrivée (constat 4).
3. **Porte web.** La règle de D-113 est dans le code et dans C6 du contrat, et les tests la tiennent.
   - `porte-web.ts` et `sw.js` n'ont pas changé depuis la production.
   - Le service worker ne met rien en cache et n'intercepte aucune demande. Les fichiers partent en `no-cache` avec empreinte : aucune ancienne page n'est resservie après un rechargement.
   - Aucun cookie. Les en-têtes de sécurité sont inchangés.
   - Restent les pages déjà ouvertes et le chevauchement (constats 2 et 6).
4. **Entrée.** Le lien ne peut pas servir deux fois : le jeton ne part qu'avec la première réponse, et `finirRejoindre` l'oublie à chaque sortie. Oublié trop tôt : seulement dans une course étroite (constat 5).
5. **Fusions.** `059ebc6` et `9891558` n'ont aucune résolution à la main (`git show --cc` vide). `059ebc6` n'apporte que de la documentation. `9891558` apporte exactement les deux fichiers du correctif. Aucun test perdu.
6. **iOS.** Liste plus bas.
7. **Tests.** Forts sur la porte web et l'entrée. Un trou sur la coupure (constat 3).

## Constats

### 1. Moyen — La panne décrite par la note est silencieuse, et rien ne la vérifie après une mise en ligne

- **Où :** `docs/etape-6/sortie/note-mise-en-ligne.md`, « Le signe de la panne » ; `jeu/src/serveur/coupure.ts`, `relecture` (le `catch`).
- **Ce qui arrive :** si l'ancien conteneur redémarre après le nouveau en mode « roles », le nouveau perd ses droits sur `coupure`.
  - Ses relectures échouent, le dernier état tient : le jeu reste ouvert.
  - Le journal n'écrit qu'une ligne (`coupure` avec `erreur`).
  - Le seul signe pour le porteur est « Ce lien n'a pas marché. », le jour d'une fuite.
- **Correction proposée :** ajouter à la note un contrôle après chaque mise en ligne, une fois l'ancien conteneur arrêté.
  - Au journal : aucune ligne `coupure` avec `erreur` après le dernier « roles prets ».
  - Dès que le lien existe : le toucher sans rien toucher d'autre, et lire « Le jeu est ouvert. ».
  - Si l'un des deux manque : redémarrer la nouvelle version.

### 2. Moyen — La note est inexacte sur deux points et incomplète pour ce déploiement

- **Où :** `docs/etape-6/sortie/note-mise-en-ligne.md`.
- **Inexact :**
  - Elle nomme `8989a5e` comme version de retour. La production est `38fffe7`. À écrire : « la version en ligne avant celle-ci (`38fffe7`) ».
  - Elle liste trois signes de panne. La migration 0012 est déjà en production : `roles.ts` ne gagne que `coupure`. Pour cette mise en ligne, seul le premier signe (le lien) peut se produire. Le ménage et « Emporter mes données » ne casseront pas.
- **Manque :**
  - Le lien de coupure n'existe pas tant que le porteur n'a pas lancé `outils/lien-coupure.ts` après la mise en ligne. D'ici là, la seule coupure reste 0 conteneur.
  - Les pages déjà ouvertes dans Chrome gardent l'ancien code jusqu'à leur rechargement. Elles ne suivent donc pas un « Me déconnecter » fait ailleurs.
  - Pendant le chevauchement, l'ancien conteneur répond encore, même jeu coupé.
  - La ligne pour le porteur de D-113 point 8 doit partir avec l'annonce de cette mise en ligne.
  - Les outils lancés par `scalingo run` ignorent la coupure.
  - Aucune nouvelle version iOS n'est forcée : `src/contrat.ts` est inchangé.
- **Correction proposée :** un paragraphe « Cette mise en ligne (intégration 1) » avec ces six lignes.

### 3. Moyen — Les gardes de la coupure autour du ménage ne sont tenues par aucun test

- **Où :** `jeu/src/serveur/planificateur.ts`, lignes 434, 447, 458 et 470.
- **Ce qui arrive :** je les ai retirées toutes les quatre. Les quatre fichiers `coupure-sans-base`, `coupure`, `planificateur-sans-base` et `planificateur` passent encore, 46 sur 46.
  - Une régression laisserait un ménage commencer après la coupure, par exemple coupé pendant le calcul des titres vers 4h. Or le ménage efface des données.
  - La promesse « rien de neuf ne commence après » n'est donc prouvée que pour les envois.
- **Correction proposée :** un test dans `coupure-sans-base.test.ts`. Un `titresEnAttente` retenu, `arreter()` pendant qu'il attend, puis vérifier que ni le ménage, ni `joursAServir`, ni `demonstration` ne sont appelés. Le même test avec `arreter()` pendant `joursAServir`.

### 4. Mineur — Le message d'arrivée peut partir après la coupure

- **Où :** `jeu/src/serveur/routes/cercles.ts`, lignes 599 à 656 (`envoyer`, `envoyerAApple`, `envoyerParLeWeb`) ; lancé sans être attendu par `routes/compte.ts:354`, et par `apres` en `:179`.
- **Ce qui arrive :** une entrée dans un cercle validée juste avant la coupure lance ensuite ses envois. Ils lisent la base, écrivent `envoi`, puis parlent à Apple ou à Chrome, un appareil après l'autre, sans revoir l'état de la coupure.
  - C'est borné : les appareils d'un seul invitant.
  - Le contrat (partie 13) ne le nomme pas parmi « ce qui va au bout ».
- **Correction proposée, au choix :**
  - passer `estCoupe` aux routes et le revoir avant chaque envoi d'arrivée ;
  - ou l'écrire dans le contrat et dans `si-les-donnees-fuient.md` comme un cas « déjà commencé ».
- Je recommande le premier.

### 5. Mineur — `finirRejoindre` oublie le lien sans regarder lequel

- **Où :** `jeu/public/ecrans/compte.js`, lignes 461 à 466 ; `jeu/public/app.js`, `oublierLien` (ligne 314).
- **Ce qui arrive :** si un second lien d'invitation est touché pendant que « Rejoindre » est en route, `finirRejoindre` l'efface avant qu'il soit ouvert. Le joueur doit le toucher de nouveau.
  - La fenêtre est d'une demande. Le même motif existait déjà dans `entree.js:210`.
  - Hors de cette course, je n'ai trouvé aucun chemin où le lien est oublié trop tôt.
- **Correction proposée (facultative) :** n'oublier le lien que s'il est celui du défi fini, par exemple en donnant à `oublierLien` le jeton attendu.

### 6. Mineur — Pendant le chevauchement, une page peut mêler deux versions

- **Où :** `jeu/public/app.js`, ligne 516 (`web.surJetonRetire(…)`) ; `jeu/web/natif-web.js`.
- **Ce qui arrive :** les fichiers de `/jouer/` ne sont pas liés entre eux par une version. Si le nouveau `app.js` se charge avec l'ancien `natif-web.js`, le démarrage lève et le jeu ne s'affiche pas. Un rechargement répare.
  - C'est la première mise en ligne qui change ce qu'`app.js` attend de `natif-web.js` depuis que Chrome est allumé.
- **Correction proposée :** rien dans le code. Mettre en ligne quand personne ne joue dans Chrome, et l'écrire dans la note.

### 7. Observation, non vérifiée — `relire` garde le lien d'un joueur inscrit

- **Où :** `jeu/public/ecrans/entree.js`, `relire` (vers la ligne 192).
- **Ce qui arriverait, à la lecture :** sur `etape_incorrecte` en cours de défi, le lien gardé est rouvert. Si le défi a été fini sur un autre appareil, le joueur lirait « Tu es déjà dans… Il n'a pas servi ». C'est la même famille que le bug corrigé.
- Je ne l'ai pas joué. À faire regarder par Front-end, hors de cette mise en ligne.

## Les changements de `jeu/public/` qui demandent une nouvelle version pour l'App Store

L'application embarque `jeu/public/`. Treize fichiers ont changé depuis la production. Rien dans `jeu/ios/`.

| Changement | Fichiers | Se voit dans l'application ? |
|---|---|---|
| Le dessin des curseurs du portrait (D-106) | `composants.js`, `ecrans/moi.js`, `style.css`, `textes/moi.js`, `ecrans/entree.js` (bilan) | Oui |
| Le correctif de l'entrée | `ecrans/compte.js` | Oui : sans lui, « Tu es déjà dans… » après « Rejoindre » |
| « Rien n'a été effacé » | `ecrans/entree.js`, `ecrans/compte.js`, `ecrans/reglages.js`, `ecrans.js`, `textes/compte.js`, `textes/reglages.js`, `app.js` | Oui |
| D-109 et D-113 | `app.js`, `client.js`, `ecrans/type.js` | Non : embarqué mais inerte |

L'ancienne application continue de marcher avec le nouveau serveur.

## Ce que je n'ai pas vérifié

- Rien dans WebKit, sur un iPhone, dans un vrai Chrome Android ni chez Scalingo.
- Je n'ai pas rejoué l'essai de l'ancien code. Le refus 42501 vient du rapport de l'intégrateur et de la lecture d'`appliquerDroits`.
- Le mode de la base en production (`roles` ou `repli`) : je ne le connais pas. En « repli », le danger des constats 1 et 2 n'existe pas.
- La suite du navigateur entière : je n'ai lancé que les quatre fichiers demandés. La passe WebKit à blanc non plus.
- `pages/coupure.js` et `outils/lien-coupure.ts` : survolés seulement, ils ont eu six revues.
- Les branches fusionnées ne sont pas relues ligne à ligne, comme demandé.
- C'est un second regard, pas un regard indépendant.

## Deux écarts de ma part, à savoir

- J'ai listé une fois les noms d'un dossier interdit aux non-Contenu (trois noms, sans rien ouvrir).
- Ma copie jetable, faite par `git archive`, contenait le dossier des lots cachés. Je l'ai effacé sans l'ouvrir, avant tout test.

## État laissé

- Ma base (port 55009) est arrêtée et son dossier effacé.
- Ma copie de travail jetable est retirée, avec son lien `node_modules`.
- La copie de l'intégration 1 et la base du port 55111 sont intactes ; celle-ci répond encore.
- Rien n'est commité ni poussé. Aucun processus à moi ne reste.
- Les sorties sont dans le scratchpad de la session.

Décisions antérieures touchées : aucune.
