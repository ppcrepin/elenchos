<!-- Rapport de Front-end et Back-end (porte web : corrections après la revue), recopié mot pour mot par l'orchestrateur (23 décembre 2026). -->

# Porte web : corrections après la revue (Front-end et Back-end)

**Branche** `worktree-agent-af0b18a1040e285f5` (worktree `/home/user/elenchos/.claude/worktrees/agent-af0b18a1040e285f5`). **Dernier commit** a3c8d26 « Porte web : corrections après la revue de la fusion », posé sur cc8fc85. Il finit par les deux lignes habituelles. Rien n'est poussé. Le lien `jeu/node_modules`, non suivi, n'a pas été ajouté.

## Les constats et leurs corrections

**1. Repli au démarrage** (`jeu/src/serveur/principal.ts`)
- `creerPorteWeb` et `creerPages({ porteWeb: true })` sont dans le même `try`.
- En cas d'échec : le journal écrit « porte web impossible », puis `porteWeb = null`, `voieWeb: false`, `vapid: null`, et les pages sont refaites sans la marque.
- `lireReglagesPages` est maintenant lu avant ce bloc.
- Un vrai test de démarrage le prouve : il réussit sur la branche et échoue avec le `principal.ts` de cc8fc85.

**2. Règle 0 (le réglage éteint ne change rien)**
- Nouveau fichier `jeu/tests/socle/porte-web-eteinte-sans-base.test.ts`, lancé aussi par `npm run build`, donc chez Scalingo :
  - il couvre 11 adresses : `/`, `/confidentialite`, `/invitation`, `pages.css`, `invitation.js`, les 3 polices, les 2 licences et le fichier d'association d'Apple ;
  - pour chacune : route au journal, statut, en-têtes complets, et empreinte SHA-256 écrite en clair. Les valeurs ont été relevées sur ce64baf ;
  - il vérifie aussi les adresses de la porte en 404 (simples, et avec un agent Android) ;
  - valeurs testées : absent, `non`, vide, `OUI`, en local et en ligne, porte montée ou non ;
  - il passe tel quel sur ce64baf et sur la branche ;
  - un témoin avec `VOIE_WEB=oui` le fait échouer, sur `/invitation` (copie temporaire, effacée).
- ` oui ` allume la porte, comme `oui `, ` oui` et `\toui\n` : c'est vérifié dans `porte-web-sans-base.test.ts`.
- `jeu/tests/socle/porte-web-eteinte.test.ts` (avec base) ne garde que les 62 routes et les en-têtes des échanges. Il ajoute deux tests :
  - **Le vrai démarrage** : `node src/serveur/principal.ts` sur une base neuve, réglage absent.
    - Le journal ne contient aucune ligne du web.
    - Aucune clé `VAPID_` n'est nommée.
    - Les 7 adresses de la porte répondent 404 et s'écrivent « (autre) ».
    - `/invitation` répond sans la marque.
    - Le témoin `oui` donne « porte web » avec `nombre` 0, nomme les deux clés VAPID, répond 200 et porte la marque.
  - **Le repli** : un crochet de chargement rend `web/textes-web.js` illisible. Le journal dit « porte web impossible », le serveur est prêt, la porte répond 404 et l'invitation est celle de l'iPhone.
  - Sur ce64baf : 3 tests passent, et le test du repli est sauté (pas de porte dans ce code).
- Constat en passant : `HEAD /.well-known/apple-app-site-association` répond 404, avant comme après, car seul `GET` est servi. Ce n'est pas un recul, et le test le dit.

**3. Envois par le web.** La file web n'est donnée au planificateur que porte allumée. `envoyerParLeWeb` ne part pas si le réglage est éteint (`routes/cercles.ts`). Un test le vérifie dans `porte-web.test.ts`.

**4. Fichiers indispensables.** Sans `natif-web.js`, `textes-web.js`, `sw.js` ou le manifeste dans `jeu/web/`, il n'y a pas de porte : `PorteWebImpossible`, puis le repli du constat 1.

**6. Mots du navigateur hors de l'application : fait.**
- Il y avait peu à changer et sans risque, donc c'est fait. Il n'y a pas d'écart à écrire au journal.
- `public/textes/web.js` devient `jeu/web/textes-web.js` (`git mv`).
- Une seconde entrée de la table d'import fait servir `/jouer/textes/web.js` par `/jouer/textes-web.js`. Son empreinte passe dans `script-src`, comme avant.
- Dans l'application, `public/textes/web.js` n'est plus qu'un module vide, figé et typé.
- Pourquoi c'est sûr :
  - l'application ne lit ces mots que sur la porte (`g.web`), ce qui n'arrive jamais dans l'application ;
  - un test vérifie que le `WEB` de l'application est vide et qu'aucun mot de l'application ne nomme Chrome, Android, Firefox ou « navigateur » ;
  - la suite du navigateur montre que la porte reçoit bien ses mots ;
  - `pages.ts` lit les mots depuis `web/textes-web.js`.
- Ce qui reste dans `public/` :
  - la valeur de code `'android'` dans `ecran.js`, jamais affichée ;
  - une ligne de type ;
  - un commentaire dans le module vide.

**7. Android hors de Chrome.**
- `natif-web.js` reconnaît Android avec `; wv)` (la fenêtre intégrée d'une messagerie) ou `Firefox/`. Le jeu montre alors N2 avec :
  - titre « Ouvre ce lien dans Chrome » ;
  - texte « Ici, tu ne pourrais pas tout faire : te connecter ou recevoir le message de 18h. »
- Ces mots sont dans `jeu/web/textes-web.js`, clé `horsDeChrome`, sans marque `A_ECRIRE`. UX doit les relire.
- Il n'y a aucun échange, hormis le compteur de visites. Le lien reste dans l'adresse, pour suivre dans Chrome.
- Deux tests du navigateur couvrent ces cas (fenêtre intégrée, Firefox), par `/jouer/` et par `/invitation`.
- **Choix à confirmer par UX :** Firefox est arrêté lui aussi, car le message de 18h n'y part pas.

**8. Déconnexion.** `desabonner()` abandonne au bout de 5 secondes, sans erreur.

**9. Page des clés.** `/preparer-message` dit maintenant :
- un fichier texte « elenchos-message-navigateur.txt », dans le Bloc-notes, dans un dossier ni partagé ni dans le nuage ;
- la copie sur clé USB ;
- les deux réglages, l'heure du redémarrage, et le presse-papiers à vider.

Elle ne parle plus de gestionnaire de mots de passe. La consigne « suivez ce guide, pas la liste de la page » est retirée du guide.

**10. Commentaire de `VOIE_WEB`.** Le commentaire de `config.ts` dit que les espaces autour sont retirés. Le test est celui du constat 2.

**5 et 11 : rien à coder.** Ils sont écrits dans les limites du guide (points 12 et 13) :
- 5 : la porte tient à l'écran, pas au serveur. À dire tel quel à Juridique. Les limites de création par client bornent l'abus.
- 11 : la file web et celle d'Apple partagent la même réserve de connexions à la base. Sans effet pour un seul joueur.

**Documents mis à jour**
- Le guide `docs/etape-6/sortie/porte-web-allumer.md` :
  - le père qui voit « Ouvre ce lien dans Chrome » ;
  - la limite 3 ;
  - le chemin des mots ;
  - le repli au démarrage ;
  - les tests de la règle 0 ;
  - l'écart à D-094, point 2, levé.
- `jeu/CONTRAT.md` et `jeu/DECISIONS-TECHNIQUES.md` : le repli élargi et `horsDeChrome`.

## Fichiers de `jeu/public/` touchés, et pourquoi
- `textes/web.js` devient le module vide : c'est le constat 6 lui-même.
- `ecrans/socle.js` choisit les mots de N2 (constat 7). Sur iPhone, la branche affichée est inchangée.
- `ecrans/type.js` reçoit une ligne de type (`horsDeChrome`).

Rien d'autre dans `public/`.

## Vérifications (toutes en code 0, sauf mention)
- `tsc` sur les deux configurations, puis `controle` : OK.
- Socle, règles et interface, avec base jetable : 775/775 sur 110 suites.
- `npm run build` (la suite sans base, celle de Scalingo) : 177/177.
- **Suite du navigateur** (`npm run test:navigateur`, Chromium) : 182/182 sur 35 suites.
  - Le premier passage a donné 181/182 : une attente dépassée dans `entree.test.ts`, au test « le joueur inscrit… » (écran `rejoindre`).
  - Ce test lâche par intermittence, et c'était déjà le cas avant ces corrections. La même suite a échoué 2 fois sur 6 avec le code de cc8fc85. Sur la branche : 1 échec sur 3 passages, puis 0 sur 6.
  - Ce test fragile mériterait une tâche à part.
- Essai à blanc de la passe WebKit dans Chromium : 13/13.
- La base jetable est arrêtée et effacée (`/tmp/pg-fusion-pw-54343`). Les extraits de ce64baf et cc8fc85 sont effacés.

## Corrections de mon premier rapport
- « `/invitation` identique octet pour octet à celle d'avant » allait trop loin. Le test comparait la page au `pageInvitation` d'aujourd'hui, pas à ce64baf. Ma comparaison à part contre ce64baf donnait 0 écart, mais elle n'était pas dans le test. Elle y est maintenant : les empreintes de ce64baf sont écrites en clair.
- « Suite du navigateur (npm run build) : 174/174 » était mal nommé. 174 était le compte de la suite sans base. La suite du navigateur faisait alors 180/180.

## Limites
- En local, le serveur ne crée jamais l'envoyeur web. L'absence de « soir web fini » et de « creneau web » au vrai démarrage ne prouve donc rien. Seuls « porte web », les clés nommées et les 404 tranchent, et le témoin montre que le test les voit.
- Le vrai démarrage n'est testé qu'en local. En ligne, le serveur lit le vrai lot, qu'on ne doit pas ouvrir.
- Ce test et celui du repli exigent une base. Rien d'automatique ne les lance. La partie sans base, elle, tourne à chaque installation chez Scalingo.
- Pas reconnus :
  - une messagerie qui cache `; wv)` : le père y verra le refus de Google ;
  - Samsung Internet : le message de 18h n'y est pas vérifié.
- Les visites hors de Chrome se comptent comme `ordinateur`.
- Rien n'est vu sur un vrai téléphone Android.
