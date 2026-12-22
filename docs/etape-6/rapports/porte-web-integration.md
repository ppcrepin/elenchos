<!-- Rapport d'intégration (la porte web), recopié mot pour mot par l'orchestrateur (22 décembre 2026). -->

# La porte web, intégrée

Les deux côtés sont réunis sur la branche locale `integration-porte-web`, dans l'arbre `/home/user/elenchos/.claude/worktrees/integration`. Les tests de la porte web tournent dans Chromium contre le vrai serveur, de bout en bout : de l'invitation au message de 18h, chiffré, déchiffré, affiché et compté. Toutes les vérifications passent.

Rien n'a été poussé. Aucune autre branche ni aucun autre arbre n'a été touché. La base d'essai (port 54331) est arrêtée.

**À trancher par vous :**
- **Les lignes de confidentialité** ne s'affichent que dans le navigateur. Les mots de l'iPhone ne changent donc pas, et `/confidentialite` non plus. Est-ce le bon choix ?
- **L'aperçu du lien sans « sur iPhone »** : réglage allumé, un destinataire sur iPhone le voit aussi. C'est inévitable si l'on garde ce mot d'UX.
- **La page publique `/`** garde « sur iPhone », alors qu'UX demandait aussi de le retirer là.

## Ce qui change, fichier par fichier

**Serveur**
- `jeu/src/serveur/pages.ts` :
  - C10 : réglage allumé, l'invitation porte `<script src="/pages/porte-web.js"></script>` dans l'en-tête, avant `invitation.js` et sans `defer`.
  - `/pages/porte-web.js` n'est servi que réglage allumé. Éteint, il répond 404 et la page est identique octet pour octet.
  - La balise `<meta name="elenchos-porte-web">` est retirée.
  - L'invitation prend les mots de la porte web (`WEB.pages`) : l'aperçu sans « sur iPhone », et N2 d'un ordinateur (« Elenchos se joue sur un téléphone. » / « Ouvre ce lien sur le tien. », sans « tu ne peux pas jouer »).
  - Nouveaux : `lireLesMotsDuNavigateur` (un mot manquant arrête le démarrage) et le type `MotsDuNavigateur`.

**Interface**
- `jeu/public/app.js` : les deux transtypages sont retirés. `cleWeb` lit `etat.message.cleWeb ?? null`, et `client.appeler('POST /api/abonnement/web', …)` est appelé directement.
- `jeu/public/ecrans/type.js` : `AbonnementWeb` devient le type `EnvoiAbonnementWeb` du contrat.
- `jeu/public/textes/web.js` :
  - nouvelle clé `WEB.n6` : « ton iPhone » devient « ton téléphone », et deux lignes s'ajoutent ;
  - le commentaire de `pages` est corrigé (la page publique `/` ne change pas).
- `jeu/public/ecrans/reglages.js` : `texteDeN6(d, niveau, web)` et `partiesDeN6(web)`. `dessinerDroits` passe `g.web !== undefined`.
- `jeu/public/ecrans/entree.js` : `feuilleN6` fait de même.
- `jeu/web/sw.js` : commentaire seulement. Il décrit le vrai `MessageWeb` (`navigate` est une adresse entière ; bornes de 80 et 300 signes).

**Documentation**
- `jeu/CONTRAT.md`, partie 12 :
  - C10 réécrit (le script, les mots, la balise retirée) ;
  - C8 complété (ce que lit `sw.js`, le repli, `navigate`) ;
  - la liste « Ce qui n'est pas prouvé ici » est mise à jour.
- `jeu/DECISIONS-TECHNIQUES.md`, 6.2 : la ligne de `pages.ts`.
- `docs/etape-6/sortie/juridique.md`, 2.1 : un bloc « Dans un navigateur », sur le modèle du bloc de l'e-mail.

**Harnais et tests**
- `jeu/tests/navigateur/harnais.ts` :
  - La page, ses fichiers et l'invitation sont désormais servis par les modules du vrai serveur (`creerPorteWeb`, `creerPages`), avec les en-têtes de `serveur.ts`. Les fausses versions sont supprimées.
  - Un mode au vrai serveur : `porte: 'web'` avec `api: { serveur }`.
  - La fausse page de Google lit l'adresse faite par le serveur et poste son formulaire au vrai serveur.
  - `PushManager.subscribe` peut rendre de vraies clés P-256 et garde la clé envoyée par la page.
  - `livrerMessage` accepte le texte déchiffré tel quel.
- `jeu/tests/navigateur/porte-web-serveur.test.ts`, nouveau, 6 tests contre le vrai serveur :
  - **1 et 2, aux deux tailles :** l'invitation mène au jeu (visite comptée « android »), puis la carte, les 3 textes et le bilan. Viennent ensuite le compte par Google (aller-retour par le serveur), le texte du jour, l'accord et l'abonnement (vérifié en base, clé VAPID vérifiée). Puis le message de 18h : vrai planificateur, vrai envoyeur, faux service de Chrome, déchiffrement, `sw.js` l'affiche, réception comptée en base. Enfin le toucher, « Qui, durée, droits » avec les lignes du navigateur, et la déconnexion (l'abonnement disparaît de la base).
  - **3 :** un ordinateur devant l'invitation.
  - **4 :** un iPhone devant l'invitation.
  - **5 :** un compte Google inconnu (sans « Créer mon cercle »), un refus chez Google, une connexion perdue.
  - **6 :** un serveur sans clés VAPID, qui ne propose pas le message.
- `jeu/tests/navigateur/porte-web.test.ts` : les commentaires « simulé » sont retirés, et le message livré est fait par `messageWeb`.
- `jeu/tests/socle/aides-serveur.ts` (ajouts seulement) : option `port`, `porteWeb.dossierWeb` facultatif (sans lui, le vrai `jeu/web/`), et `portLibre()`.
- `jeu/tests/socle/aides-porte-web.ts` : ajout de `fauxGoogle`.
- `jeu/tests/socle/porte-web-sans-base.test.ts` :
  - le test C10 est étendu (le script, ses mots, le fichier servi seulement allumé) ;
  - nouveau test C2 sur le vrai `jeu/web/` (types, règle de `sw.js`, icônes du manifeste) ;
  - nouveau test C8 : chaque message possible tient dans ce que lit `sw.js`.
- `jeu/tests/socle/porte-web.test.ts` : ajouts seulement (le script absent et 404, réglage éteint ; servi, réglage allumé).
- `jeu/tests/interface/textes.test.ts` : 2 tests ajoutés (la confidentialité du navigateur ; aucun mot affiché ne nomme Android).

## Les choix

- **C10, un script plutôt qu'une balise.** `invitation.js` ne peut pas changer, et ne peut lire ni `location` ni `hash`. La balise ne servait donc à personne. Le script de Front-end est la seule voie. Le garder comme unique marque évite du code mort, et un seul test suffit.
- **C8 : rien à changer dans le code.** Les deux formats concordaient déjà, `sw.js` ramenant l'adresse entière à `/jouer/`. Seuls le commentaire et le contrat sont corrigés, et deux tests le prouvent : le test C8 et le test de bout en bout.
- **C2 : déjà conforme côté serveur.** Les `.webmanifest` et `.png` étaient servis, et la règle de `sw.js` était déjà `default-src 'none'; connect-src 'self'`. Un test sur le vrai dossier le prouve désormais.
- **`POST /api/recu` venant de `sw.js`** (en-tête `Elenchos-Porte: web`, sans session) : le serveur l'accepte. La route est traitée avant les contrôles de porte et de fabrication. Le test le confirme : 204, `recu_a` posé, « message reçu » compté une fois.
- **Confidentialité : dans le navigateur seulement**, comme vous l'aviez demandé en cas de doute.
  - La ligne du message reprend mot pour mot la phrase de Juridique : « Le message de 18h passe dans un navigateur, par le service de ce navigateur (Google pour Chrome), chiffré. »
  - La ligne du jeton est écrite par moi, Juridique n'ayant donné que son objet : « Un jeton de connexion est gardé dans le navigateur, pour que tu restes connecté. « Me déconnecter » et « Tout effacer » l'en retirent. » C'est vérifié dans le code : les deux gestes passent par `oublierJeton`, qui retire aussi l'abonnement.
  - **Dans l'application iPhone, rien ne change** : les 67 lignes et le test existant sont intacts. `/confidentialite` ne change pas non plus.

## Vérifications

| Vérification | Résultat |
|---|---|
| Base de départ, code fusionné non modifié : `npm test` | 936 / 936, code 0 |
| `tsc -p tsconfig.json` | 0 |
| `tsc -p tsconfig.interface.json` | 0 |
| `npm run build` | 174 / 174, code 0 |
| `npm test` complet, avec la base et les navigateurs | **946 / 946**, code 0 |
| Tests du navigateur seuls, iPhone compris | 178 / 178, code 0 (dont 14 de la porte web avec répondeur, 6 contre le vrai serveur) |
| `npm run -s controle`, sortie dans un fichier | code 0 (« Contrôle : OK ») |
| `passe-webkit.ts --chromium`, essai à blanc | code 0, 13 tests |
| Passe WebKit réelle | **Non lancée** : WebKit n'est pas installé ici (seul Chromium est dans `/opt/pw-browsers`) |

Les journaux sont dans le dossier de travail `/tmp/claude-0/-home-user-elenchos/aab25699-b440-58aa-ae88-65e053f9256b/scratchpad/` : `integration-fin-test.log`, `integration-fin-controle.log`, `integration-fin-navigateur.log`, `integration-fin-build.log`, `integration-fin-passe-chromium.log`, `integration-base-test.log`.

**Dernier commit, local :** `def9587abd42ba7f95adff6dde7443f10a2192ae` sur `integration-porte-web`. Il couvre 18 fichiers. Le lien `jeu/node_modules` n'est pas suivi par git, et n'est pas commité.

## Limites et doutes

- **Les deux comptes rendus du dépôt ne sont pas les vrais.** `docs/etape-6/rapports/porte-web-backend.md` et `porte-web-frontend.md` sont des résumés écrits avant le travail, pas les comptes rendus finaux. J'ai travaillé sur les vrais, retrouvés dans les transcriptions :
  - `/tmp/claude-0/-home-user-elenchos/aab25699-b440-58aa-ae88-65e053f9256b/scratchpad/integration-rapport-agent-a9e877c0a53e55306.md` (Back-end) ;
  - `/tmp/claude-0/-home-user-elenchos/aab25699-b440-58aa-ae88-65e053f9256b/scratchpad/integration-rapport-agent-a0232b2511b38193b.md` (Front-end).

  Je n'ai pas corrigé les fichiers du dépôt.
- **L'aperçu du lien et la page publique** : ce sont les deux premières questions à trancher, en tête.
- **La confidentialité** : la ligne du jeton est à relire par Juridique. `/confidentialite`, que lit Apple, garde la version iPhone : un joueur du navigateur y lirait « ton iPhone ». C'est à vous de décider.
- **Les autres points bloquants de Juridique** ne sont pas du code : inscrire Google au registre des prestataires reste à faire. « Rien de Google chargé avant un toucher » est appuyé par les tests : aucune demande vers une autre adresse, à part la page de Google après le geste.
- **Les mots proposés par Front-end** (la mise à jour, les phrases de connexion, « retire l'icône ») attendent toujours la relecture d'UX. Je n'y ai pas touché.
- **Ce qui reste joué**, faute de vrais services ici :
  - l'abonnement de Chrome, la page de Google et la fenêtre d'accord ;
  - la livraison par le service de Chrome : le message passe par le vrai envoyeur, puis par un faux service.

  Rien n'a tourné sur un vrai Chrome pour Android.
- **L'en-tête `Sec-Fetch-Site` ne se lit pas dans Playwright.** La preuve de C4 est que le vrai serveur n'a refusé aucune demande : pas de 403 ni de 400 au journal.
- **Les 14 tests avec répondeur** gardent une fausse API, pour les états que le serveur ne donne pas sur commande. Leur page et leurs fichiers sont désormais ceux du vrai serveur.
- **Deux détails du harnais :**
  - pour ranger un jeton d'avance, il ouvre l'icône PNG comme une page, et n'écoute la console qu'après, à cause de la règle de chargement du serveur ;
  - `fauxGoogle` existe en deux copies : `porte-web.test.ts` garde la sienne, la règle « ajouter seulement » m'interdisant de la retirer.
- **Les limites de Back-end tiennent toujours :**
  - la forme des adresses de Chrome est écrite de mémoire ;
  - les fichiers sont lus au démarrage ;
  - le cas « porte web impossible » n'est pas testé ;
  - les libellés de Scalingo sont écrits de mémoire.

  Autre point : `principal.ts` ne crée l'envoyeur web qu'en ligne. Mes tests montent le planificateur eux-mêmes, et ce branchement n'est donc pas éprouvé.
