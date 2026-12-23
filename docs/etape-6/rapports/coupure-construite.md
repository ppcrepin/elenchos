<!-- *Recopié par l'orchestrateur.*, recopié mot pour mot par l'orchestrateur (23 décembre 2026). -->

# Coupure en un geste : construite (Back-end)

La coupure est construite et testée, rien n'est poussé. Jeu ouvert, rien ne change pour un joueur : aucun fichier de `jeu/public/` ni de `jeu/web/` n'a bougé. Il reste trois choses à faire. Les trois documents doivent passer par le circuit de relecture. Il faut une entrée au journal des décisions. Après la mise en ligne, le porteur doit taper une ligne chez Scalingo.

**Branche et commit.** Branche `worktree-agent-a34609761a0e70fdb`. Fusion de la porte web : `f5b6d1d`. Commit de la coupure : `542b721`, 23 fichiers.

## Ce qui est fait

Le code de la coupure :
- **Base** (`jeu/src/base/migrations/0013-coupure.sql`) : une table d'une seule ligne, avec l'heure de la coupure et l'empreinte du lien.
  - Le module des comptes lit la ligne et ne change que l'heure : droit de colonne en mode « roles », déclencheur `EL013` en mode « repli ».
  - Seul le propriétaire range l'empreinte. Aucun autre module n'y a accès.
  - Fichiers mis à jour avec : `carte.ts`, `roles.ts` et `LISEZMOI.md` (0013 est pris).
- **Coupure** (`jeu/src/serveur/coupure.ts`) :
  - l'état est relu toutes les 10 s ;
  - avant la première lecture, le jeu compte comme coupé ;
  - lectures et gestes passent l'un après l'autre ;
  - le jeton est haché en SHA-256, sans `SECRET_SESSION`, et comparé à temps constant ;
  - couper deux fois garde la première heure ;
  - la page `/coupure` est fixe, avec `jeu/pages/coupure.js` et `coupure.css`.
- **Serveur** (`serveur.ts`) : jeu coupé, tout `/api/` et `/dev/` répond 503 en texte nu, avec `Retry-After: 300`. C'est le cas aussi pour la demande préalable, pour `POST /api/recu` et pour la porte web.
  - Ces réponses n'ont pas d'en-tête `Access-Control-Allow-Origin` et ne lisent rien de la base.
  - Le retour de Google ne lit plus la base.
  - Les pages fixes, le fichier d'association et les pages de la porte web restent servis.
  - `POST /coupure` refuse toute autre origine, et le limiteur s'applique.
- **Planificateur** : un numéro de génération arrête aussi la file d'envoi en cours. Je l'ai vérifié : l'envoyeur d'Apple se reconnecte bien après `fermer()`.
- **Démarrage** (`principal.ts`) : l'état est lu avant d'écouter, et un échec arrête le démarrage. Le planificateur ne démarre que si le jeu est ouvert.
- **Journal** : les seuls détails nouveaux sont `jeu coupe`, `jeu rouvert` et `lien de coupure refuse`. Ni le jeton ni son empreinte n'y entrent jamais.
- **Outil** (`jeu/outils/lien-coupure.ts`) : il fabrique le lien et retire l'ancien. Il le vérifie sous le module des comptes. `--retirer` n'en laisse aucun.

Les documents :
- `jeu/CONTRAT.md` : une ligne dans « En bref », une ligne dans le tableau de 2.14 et une nouvelle partie 13.
- `jeu/DECISIONS-TECHNIQUES.md` : une nouvelle section 7.
- `docs/etape-6/sortie/si-les-donnees-fuient.md` :
  - partie 2, geste 3 : le lien devient le premier geste, et les conteneurs à 0 le second, avec l'équipe ;
  - « Il n'existe aucun mode maintenance » est remplacé ;
  - geste 6 : coupé par le lien, le jeu reste coupé après un redémarrage ;
  - ligne de `SECRET_SESSION` : le lien de coupure marche encore ;
  - partie 6 : « ne transférez jamais le lien… » ;
  - limites et décisions touchées mises à jour ;
  - l'en-tête dit que la page est à relire.
- `docs/etape-6/sortie/lien-coupure.md` (nouveau) : la ligne à taper chez Scalingo, environ 3 minutes, l'e-mail à soi-même et le coût (0 € pendant l'essai gratuit, moins d'un centime après).

## Tests (sorties dans des fichiers)

| Vérification | Résultat |
|---|---|
| Les deux vérifications de types, `npm run -s controle`, `npm run build` | OK |
| Suites sans base | 191/191, dont 12 nouveaux (`coupure-sans-base.test.ts`, lancé par `build`) |
| Socle complet, PostgreSQL 16 jetable hors du dépôt | 653/653 |
| Suite navigateur complète | 192/192 |
| `passe-webkit.ts --chromium` (essai à blanc) | 16 tests, réussi |

- **Avec base** (`jeu/tests/socle/coupure.test.ts`, 6 tests) :
  - l'outil, en mode « roles » et en mode « repli » ;
  - le vrai `principal.ts` : coupé, il le reste après un redémarrage, sans planificateur ;
  - deux serveurs sur la même base se coupent et se rouvrent ensemble en moins de 10 s ;
  - 18h, coupé avant : rien ne part ; rouvert à 18h10 : le message part, une fois par appareil ;
  - coupé pendant l'envoi : au plus 8 envois partent, puis le reste à la réouverture ;
  - rouvert à 18h31 : rien ne part.
- **Droits et cloisonnement** : un test ajouté dans `cloisonnement.test.ts` (deux modes) et un dans `droits.test.ts`.
- **`porte-web-eteinte.test.ts`** : ses serveurs de test sont montés sans coupure, donc `GET /coupure` et `POST /coupure` y sont des adresses inconnues. Le test les traite ainsi, et le compte de 62 routes reste vrai.
- **Navigateur** (`jeu/tests/navigateur/coupure.test.ts`, contre le vrai serveur sans base) :
  - l'application ouverte jeu coupé montre l'écran « Elenchos ne répond pas pour l'instant », puis l'accueil après réouverture et « Réessayer » ;
  - coupée pendant la partie, elle montre le bandeau ;
  - la porte web montre le même écran (Chromium seulement).
  - Les deux tests de l'application sont ajoutés à `passe-webkit.ts`.
- PostgreSQL arrêté et supprimé, copie de travail effacée.

**Contre-tests : 15 sur 15.** Retirer chacun de ces garde-fous fait échouer son test :
- la réponse 503 ;
- le retour de Google sans base ;
- le contrôle de l'origine ;
- la file des gestes ;
- la génération de la relecture ;
- « le doute coupe » ;
- l'arrêt et la relance du planificateur ;
- la génération de la boucle du planificateur ;
- la comparaison du jeton ;
- l'arrêt de la file d'envoi pendant 18h ;
- le déclencheur `EL013` ;
- le droit de colonne ;
- la lecture de l'état avant d'écouter ;
- le démarrage du planificateur par la coupure.

## Écarts au brief, et le choix le plus sûr

- **L'heure de la coupure** : les mots « depuis {heure} » seraient faux le lendemain. La page écrit donc « 21 h 04 » le jour même et « le 23 décembre à 21 h 04 » un autre jour.
- **Le jeton est gardé le temps de l'onglet** (`sessionStorage`), pour qu'un rechargement marche, après l'avoir retiré de la barre d'adresse.
- **« Rouvrir le jeu » n'a pas de confirmation**, car les mots n'en prévoyaient pas. UX doit le revoir.
- **Base injoignable** : la page dit « Ce lien ne marche pas. », ce qui mène au second geste, les conteneurs à 0.

## Limites

- Rien n'a été vu chez Scalingo : ni la ligne à taper, ni deux vrais conteneurs. WebKit n'a pas tourné ici ; sa passe se lance sur macOS.
- Un second conteneur se coupe jusqu'à 10 s après le geste.
- Qui a le lien peut couper et rouvrir le jeu, sans lire aucune donnée.
- Un geste de joueur fait pendant la coupure n'est retenté qu'une fois par l'application, puis le joueur le refait à la main. Rien n'est perdu côté serveur.

## À faire par l'orchestrateur

- Faire relire par Cohérence et le Vérificateur : `si-les-donnees-fuient.md`, `lien-coupure.md` et `CONTRAT.md` partie 13.
- Ajouter l'entrée au journal des décisions. Elle dit que le lien est le premier geste, ce qui modifie D-078 point 3 et D-101 point 2. Elle dit aussi que le « mode maintenance » est construit côté serveur, ce qui touche D-075 point 1.
- Après la mise en ligne, faire taper la ligne de `lien-coupure.md` par le porteur.
