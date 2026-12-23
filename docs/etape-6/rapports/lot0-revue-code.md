<!-- *Recopié par l'orchestrateur.*, recopié mot pour mot par l'orchestrateur (23 décembre 2026). -->

# Revue de code : lot 0, le socle

## Verdict

**OK avec corrections.** Le code et les tests sont justes : rien de ce que sert la version en ligne ne change, et tout repasse. Aucune correction ne bloque le démarrage des lots 1 à 7. Trois sont à faire avant la première fusion d'un lot : les constats 1, 2 et 3. Une des quatre lectures prudentes doit monter au porteur.

## Ce qui a tourné

Copie détachée de `2734213` dans `/tmp/revue-lot0-wt`, retirée à la fin. Base PostgreSQL 16 jetable sur le port 54995, arrêtée, `/tmp/pg-revue-lot0` effacé. Rien n'est modifié, commité ni poussé dans le dépôt.

Sorties dans `/tmp/claude-0/-home-user-elenchos/aab25699-b440-58aa-ae88-65e053f9256b/scratchpad/revue-lot0/`.

| Vérification | Résultat | Fichier |
|---|---|---|
| `tsc -p tsconfig.json` | OK | `tsc-serveur.txt` |
| `tsc -p tsconfig.interface.json` | OK | `tsc-interface.txt` |
| `npm run -s controle` | OK | `controle.txt` |
| `npm run -s build` | 179/179 | `build.txt` |
| Tous les tests socle (`npm run -s test:socle`) | 656/656, 2 min 32 s | `socle.txt` |
| Contre-épreuve 1 de l'auteur : `proche` sert sa route, la ligne reste | échec attendu (test neuf et test du journal) | `ce1-proche-servie-ligne-restee.txt` |
| Contre-épreuve 4 de l'auteur : `quitter.premierCercle` rend faux | échec attendu (test de `GET /api/etat`) | `ce2-premier-cercle-faux.txt` |
| Contre-épreuve 2 de l'auteur : ligne retirée, route pas servie | échec attendu (test neuf) | `ce3-ligne-retiree-sans-route.txt` |
| Inventée A : coquille qui lève `PasEncoreConstruit`, ligne retirée | **23/23, rien ne le voit** (constat 1) | `ceA-coquille-pas-encore-construit.txt`, `ceA-tsc.txt` |
| Inventée B : `moi.ts` sert encore `POST /api/cercle/titres` | refusé deux fois : `tsc`, puis l'assemblage au démarrage | `ceB-tsc.txt`, `ceB-titres-servis-par-moi.txt` |
| Inventée C : un fichier 0014 sans 0013 | refus, « numérotation trouée ou en double » | `ceC-migration-0014-sans-0013.txt` |

- Les contre-épreuves tournent sur `serveur-http.test.ts` et `routes-sans-base.test.ts` ; les fichiers sont remis par `git checkout` après chacune.
- Dans la contre-épreuve 1, ma coquille répond elle-même `introuvable`. Le test des 404 passe donc, là où l'auteur le voyait échouer. Ce n'est pas un écart.
- Node est en 22.23.5 sur cette machine, alors que `package.json` demande 22.24.0.
- Les tests navigateur ne sont pas lancés : aucun fichier d'interface n'est touché.

## Constats

### 1. Une route « servie » par une coquille passe les trois tests — moyenne
- **Lieu** : `jeu/tests/socle/serveur-http.test.ts`, test neuf (vers la ligne 120).
- **Vu** : « servie » y veut dire « présente dans la table ». Une route dont le traitement lève `PasEncoreConstruit`, ligne retirée de la liste, donne 23/23 et `tsc` propre. Elle répond pourtant toujours `introuvable`. Ce motif existe déjà dans le code (`vu.ts`, `aujourdhui.ts`, `deviner.ts`).
- **Correction** : écrire cette limite dans le commentaire de `PAS_ENCORE_SERVIES` et au point 14 du contrat. Demander à la revue de chaque lot un test socle qui obtient une vraie réponse de la route (statut 200 avec des données). Un test générique ne le verrait pas : sans session, la route répond `non_connecte` avant son traitement.

### 2. Un lot ne peut pas travailler sous son numéro réservé — moyenne
- **Lieu** : `jeu/DECISIONS-TECHNIQUES.md`, section de tête.
- **Vu** : la section dit quand une migration fusionne, pas comment un lot travaille avant. Un fichier 0014 sans 0013 fait refuser `lireMigrations` : aucun test avec base ne tourne dans la copie de ce lot. Or 0013 appartient à la coupure, qui n'est pas sur `main`. L'historique du gardien montre le même glissement quatre fois (0006 à 0009, `src/base/LISEZMOI.md`, ligne 119).
- **Correction** : ajouter trois règles à la section.
  - Un lot écrit sa migration sous le premier numéro libre de sa copie, et le gardien la renumérote à la fusion.
  - Le numéro ne s'écrit nulle part ailleurs (code, tests, commentaires). Un test lit déjà un fichier par son nom : `porte-web-sans-base.test.ts`, ligne 79.
  - Chaque lot dit « migration : oui ou non » dans son rapport, dès qu'il le sait. Sinon un numéro « seulement si besoin » bloque les suivants.

### 3. Le contrat écrit « 0014 » en trois endroits, et « décidé » pour une proposition — moyenne
- **Lieu** : `jeu/CONTRAT.md`, 2.6 (Quitter), partie 9 point 11 (`premierCercle`), point 14.
- **Vu** :
  - Si la coupure glisse ou tombe, 0014 devient 0013, et le contrat est faux en trois endroits, plus l'en-tête de `quitter.ts`.
  - Le point 11 dit la marque « décidée par le plan du jeu entier ». Le point 14 la dit « à trancher par le lot 7 », et 2.6 « proposé par le lot 0 ». Le plan lui-même n'est relu ni par Cohérence ni par le Vérificateur.
- **Correction** : écrire dans le contrat « la migration de Quitter (numéro : `DECISIONS-TECHNIQUES.md`, en tête) ». Au point 11, remplacer « décidé par le plan » par « proposé par le plan, à trancher par le lot 7 ».

### 4. Le contrat ne connaît pas D-112 — mineure
- **Lieu** : `jeu/CONTRAT.md`, 2.6 (titres passés), 2.10 (« Voir tout »), 2.11 (historique).
- **Vu** : D-112 (aucune page ne défile, une liste longue se montre par pages) est arrivé une heure après le commit. Les types rendent toute la liste, sans page : le découpage reste donc à l'application. Rien n'est contredit, mais rien n'est dit.
- **Correction** : une ligne dans chaque section : « par pages, dans l'application (D-112) ; le serveur rend toute la liste ».

### 5. `cercles.ts`, lignes 5 et 6, dit faux depuis le lot 0 — mineure
- **Lieu** : `jeu/src/serveur/routes/cercles.ts`, en-tête.
- **Vu** : « `POST /api/cercle/titres`, `/quitter` et `POST /api/proche` sont au module « moi » ». L'auteur signale les lignes 34 à 36, pas celles-ci.
- **Correction** : à joindre à la correction du lot 4 (question 5).

### 6. Sept tensions toucheraient aussi la base — mineure
- **Lieu** : `jeu/CONTRAT.md`, point 14, dernière puce.
- **Vu** : la puce cite trois listes et `TENSIONS`. Elle oublie `portrait_dimanche.nettes`, tenu « en huit bits » (migration 0001, ligne 361).
- **Correction** : l'ajouter à la puce.

### 7. Le test du journal dépend du test d'avant — mineure, déjà là avant le lot
- **Lieu** : `serveur-http.test.ts`, dernier test.
- **Vu** : il cherche dans le journal les lignes produites par le test des 404. Lancé seul, il échouerait.
- **Correction** : aucune d'exigée ; une ligne de commentaire suffit.

## Réponses aux cinq questions

### 1. Le registre et le branchement
**Rien de ce qui est servi ne change.**
- `GET /api/etat` : `etat.ts` n'est pas touché. La partie `premierCercle` a la même signature et rend toujours vrai. Les cinq tests qui attendent `{ etape: 'nommer_cercle', premierCercle: true }` passent. La contre-épreuve 2 prouve que l'état passe bien par `quitter`.
- `POST /api/cercle/titres` : elle n'était pas servie et ne l'est toujours pas. Même 404, même `introuvable`, même mention au journal. La liste des routes du journal (`journal.ts`) et celle des lectures par POST ne changent pas.
- L'ordre des modules ne change que l'ordre des clés de la table, sans effet.

**Les formes suffisent, sans enfermer.**
- Lot 4, `creerProche(d)` : il écrit aussi `cercles.ts` et peut en importer ce qu'il veut. La clé des réponses et les connexions viennent par `d`. Le test de garde « avant 18h » et celui des lectures prendront la route d'office : ils suivent le registre.
- Lot 7, `creerQuitter(d, { avantDepart })` : l'accroche accepte bien la liste des cercles en quatrième paramètre (`deviner.ts`, ligne 832). Le ménage vient par `d.pools.menage`. `POST /api/vu` refuse tout objet hors `OBJETS_VU` : la marque ne peut pas venir de l'application.
- Seule contrainte : tout paramètre de plus passe par l'intégration. C'est voulu ; il faut seulement que le gardien réponde vite.

### 2. La liste `PAS_ENCORE_SERVIES`
- **Route oubliée** (dans le contrat, ni servie ni listée) : vue par le test neuf.
- **Ligne oubliée** (route servie, ligne restée) : vue.
- **Route servie deux fois, ou par l'ancien module** : refusée par `tsc`, puis par l'assemblage, qui empêche le serveur de démarrer (contre-épreuve B). Un test sans base le couvre déjà.
- **Ce qui passe** :
  - la coquille du constat 1 ;
  - une route servie seulement sous un autre réglage, limite que l'auteur écrit lui-même ;
  - ce qui reste à servir dans des routes déjà servies (barres, `titresPasses`, étapes `badge` et `phrase_semaine`, « actif »). Aucun test ne le suit ; la troisième puce du point 14 est la seule liste. L'intégration doit s'en servir comme liste de contrôle.
- J'ai cherché une seconde liste cachée et n'en ai pas trouvé. `lectures.test.ts` et `garde-avant-18h.test.ts` suivent le registre.

### 3. Le contrat
**Fidèle à `contrat.ts`.** J'ai comparé type par type : `Distinction`, `BarreTension`, `Cercle`, `LigneTitrePasse`, `TitresPasses`, `SurpriseProche`, `Proche`, les étapes `badge` et `phrase_semaine`, `TemperamentAffiche`, `MesTitres`, `LigneHistorique`, et les erreurs des cinq routes. Aucun écart.

**Aucune contradiction trouvée** avec le journal ni avec `docs/produit.md`.
- Règles 4, 13, 14, 18, 19 et 20, D-045 point 2, D-066 point 1, D-104 point 4 et D-106 point 2 sont repris fidèlement.
- « Tant que les conditions d'âge et de nombre de réponses restent remplies » vient bien de `docs/etape-6/regles.md` (règle 13).
- La date du 21 février 2027 est cohérente avec un premier texte le 22 décembre.
- Les écrans `badge` et `phrase_semaine` sont bien aiguillés depuis le 20 décembre (commit `2b8b1d6`).
- Deux réserves : le statut du constat 3, et D-112 (constat 4).

**Les quatre lectures prudentes**

| Lecture | Avis | À qui |
|---|---|---|
| 1. Sur les barres du Cercle, ton curseur est celui que voit le cercle | **Sûre.** `regles.md` (règle 19, « Le Cercle ») et le moteur le disent déjà. Effet à connaître : pendant un ou deux jours, on peut être net dans Moi et « Encore flou » dans le Cercle | Game design confirme ; UX est prévenu |
| 2. `POST /api/proche` sur soi-même répond `introuvable` | **Sûre.** L'application ouvre Moi et n'appelle jamais la route. L'erreur est déjà dans le type | Front-end (lot 5) vérifie que cet `introuvable` ne renvoie pas à la liste des cercles |
| 3. La marque de `premierCercle` est dans `vu`, hors `ObjetVu` | **Sûre.** `vu.ts` refuse tout objet hors liste. C'est une donnée gardée de plus (« a quitté un cercle ») | Back-end (lot 7) tranche avec la migration ; Juridique pour la carte des données et « Emporter mes données » |
| 4. Mes titres ne montre plus les titres d'un cercle quitté | **Doit monter au porteur.** | Game design et Juridique d'abord, UX pour les mots de 5.7 |

Pour la lecture 4 :
- Côté serveur, elle est forcée. Au départ, la base coupe le lien entre le titre et la personne (`titre.membre_id`, `ON DELETE SET NULL`). Le garder referait le lien que D-045 point 2 efface.
- Mais le joueur le voit, et la règle 14 dit sans réserve que Le Sans-Faute vit « dans Mes titres ». La lecture restreint donc la lettre d'une règle : D-110 point 3 la réserve au porteur.
- Si Game design et Juridique sont d'accord, une ligne après coup suffit (D-102 point 1). S'ils divergent, c'est un QCM.
- La confirmation de Quitter doit le dire. « Tes titres passés y restent » ne dit pas qu'ils quittent Mes titres.

### 4. Les migrations réservées
**La règle « aucun trou » tient**, parce que le chargeur la fait respecter bruyamment.
- Un trou empêche le serveur de démarrer et fait échouer tous les tests avec base (contre-épreuve C). Il ne peut pas arriver sur `main` sans être vu.
- Un fichier renuméroté après avoir été joué fait aussi refuser le démarrage (« migration déjà jouée, modifiée depuis »). La condition « tant qu'aucune n'a été jouée en ligne » est donc la bonne.
- Ce qui manque est pratique, pas logique : c'est le constat 2. Le premier cas réel sera 0013 : si la coupure tarde, Quitter attend ou change de numéro.

### 5. Les quatre corrections hors lot
Les quatre sont justes.

| Correction | Juste ? | Qui |
|---|---|---|
| `routes/etat.ts`, ligne 9 : `premierCercle  moi.ts (2-14)` | Oui | **Le lot 0 lui-même**, avec ses corrections. `etat.ts` est un fichier d'assemblage du socle, et le commentaire contredit `routes.ts` depuis son propre commit. À défaut, l'intégration |
| `routes/moi.ts` : `premierCercle` qui ne sert plus (lignes 11, 12, 57 et 105), en-tête qui cite trois routes parties (lignes 5 et 6) | Oui | Lot 6, seul auteur. À faire tôt : ce `premierCercle` mort invite à le rebrancher |
| `routes/cercles.ts`, lignes 34 à 36 | Oui, et les lignes 5 et 6 en plus (constat 5) | Lot 4, après les deux lignes du lot 2 |
| `src/base/LISEZMOI.md`, ligne 119 : l'ancien numéro de `premierCercle` | Oui | Lot 7, après la coupure, qui touche le même fichier. Le paragraphe doit renvoyer à la réservation, sans recopier de numéro |

## Limites

- Je n'ai pas lu `docs/decisions.md` ni `docs/projet.md` en entier. J'ai lu D-045, D-066, D-067, D-081, D-097, D-102, D-104, D-106 et D-109 à D-112, la partie 4 de `docs/produit.md`, et les règles 13 et 19 de `regles.md`. Une contradiction avec une autre décision a pu m'échapper : la relecture de Cohérence sur le contrat reste due.
- Je n'ai pas comparé les maquettes (4.2, 4.3, 5.2, 5.3, 5.5, 5.7) au contrat.
- Je n'ai pas vérifié que la fabrication minimale acceptée contient les écrans `badge` et `phrase_semaine`. L'auteur le laisse au lot 3.
- Je n'ai pas vérifié qu'« Emporter mes données » accepte une marque nouvelle dans `vu`. Le plan le laisse au lot 7.
- La branche du lot 0 n'est pas encore dans la branche de travail : je n'ai pas essayé la fusion avec les chantiers en cours (`CONTRAT.md` surtout).
- Le dossier `jeu/textes/a-ne-pas-ouvrir/` n'a pas été ouvert. `controle` en affiche seulement des comptes.
