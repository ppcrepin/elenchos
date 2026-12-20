## Rapport 2-3 : le compte (pseudo, Apple, Google, e-mail, Rejoindre)

*20 décembre 2026. Back-end et Front-end. Non relu (Cohérence, puis Vérificateur). Rien n'est commité par moi ; une autre session a déjà inclus une partie de mes fichiers dans ses commits « travaux en cours ». Je n'ai lu aucun texte du lot.*

**État.** Le travail 2-3 est construit, côté serveur et côté écrans, avec ses tests : 17 tests sur une base d'essai, joués dans les deux modes de la base (34), et 15 dans Chromium. La voie e-mail est construite et testée contre un faux service, et **éteinte par réglage** : elle ne s'allume qu'avec le domaine (`VOIE_EMAIL=allumee`).

### Ce qui est fait, fichier par fichier

**Mes fichiers**
- **`jeu/src/serveur/connexion.ts`** (repris de l'étape 1, étendu) :
  - les trois voies, qui finissent toutes par la même fonction (`terminer`), par l'empreinte de l'identité :
    - Apple : inchangée jusqu'au vérificateur ;
    - Google : `POST /api/connexion/debut` rend l'adresse de Google ; le retour par formulaire (`retourGoogle`) consomme la connexion par son état, échange le code de Google, vérifie le jeton, refuse un compte d'organisation, range un code de retour d'une minute, puis mène la feuille à `elenchos://connexion#code=…` ; `POST /api/connexion/echanger` compare le vérificateur, puis finit ;
    - l'e-mail : `POST /api/compte/email` et `POST /api/compte/code` ;
  - la fin : un compte retrouvé (avec la fusion d'un joueur provisoire), `compte_inconnu`, le créateur fait compte, l'invité fait compte et entre dans le cercle de son lien ;
  - `voiesOffertes` : les voies d'après les réglages, la même source pour `Etat.voies` et l'écran du compte ;
  - le compte du porteur de l'étape 1 (`COMPTE_PORTEUR`) est gardé tel quel.
- **`jeu/src/serveur/google.ts`** (nouveau) : le client Google, repris de `test-18h/src/connexion.ts` (oauth4webapi). Portée `openid` seule ; `form_post` ; `state`, `nonce`, PKCE S256 ; l'heure du serveur pour juger le jeton (`clockSkew`) ; un compte d'organisation reconnu à la revendication `hd`.
- **`jeu/src/serveur/email.ts`** (nouveau) : l'adresse normalisée, le code à six chiffres, l'e-mail du code (mots de N7), l'envoi par Scaleway (`fetch`, remplaçable par les tests). L'API de Scaleway est écrite **de mémoire** : à vérifier avant d'allumer.
- **`jeu/src/serveur/routes/compte.ts`** :
  - `GET /api/compte` : 1.8, N15 (`cercleComplet`), ou « Retrouver ton compte » ;
  - `POST /api/compte/pseudo` : E7, comparé dans le cercle de l'invitant, qu'il ne voit pas encore ;
  - `GET /api/rejoindre`, `POST /api/rejoindre` : le pseudo gardé ou changé (il vaut alors pour tous ses cercles), et les obstacles ;
  - les deux crochets que la connexion demande au jeu : l'entrée d'un invité dans le cercle (`insererPlace`, `arrivee.noter`, puis `arrivee.envoyer`), et la fusion ;
  - `pseudoPropre`, pour « Changer de pseudo » (2-9).
- **`jeu/src/base/migrations/0008-compte.sql`** (nouvelle) :
  - le code de retour de Google garde l'empreinte de l'identité, le but et le joueur provisoire, ou un refus ; le compte se fait à l'échange ;
  - `cloison_entree_du_lien` : pour un lien lié au joueur, deux oui ou non (le cercle a dix membres ; ce pseudo y est pris), jamais un nombre ni un pseudo ;
  - `cloison_reprendre_le_lien` : la fusion passe au compte le lien lié au joueur provisoire, avec son score.
- **`jeu/public/ecrans/compte.js`** (nouveau) : 1.8 (N7, avec « Pourquoi Elenchos ? » sous un filet), l'adresse et 1.9, N15 (second moment), « Effacer mes réponses » et sa confirmation, « Retrouver ton compte », Rejoindre et ses obstacles, la ligne « Défi de {pseudo} à finir › » et le défi qu'elle rouvre.
- **`jeu/public/textes/compte.js`** : les mots de `mots-etape2.md` (parties 1 b, 2 b, 5, 6, 7, 8, 11, 18), de N7 et de la maquette 1.8.
- **Tests** :
  - `jeu/tests/socle/compte.test.ts` (17 tests, deux modes) : le pseudo (E7), le compte d'un invité et son annonce, le miroir, Google de bout en bout (code d'une minute et d'une fois, vérificateur, organisation, refus, état inconnu, rien de créé avant l'échange), le cercle rempli et le pseudo pris pendant la connexion, l'e-mail éteint puis allumé, « personne ne peut savoir si une adresse a un compte », trois fusions, Rejoindre et ses obstacles, la ligne rouge, rien avant 18h, les lectures, le journal ;
  - `jeu/tests/navigateur/compte.test.ts` (15 tests, Chromium) : 1.8 aux deux tailles et dans les trois palettes, puis Apple ; le pseudo pris ; Google avec la feuille privée et ses refus ; l'e-mail ; N15 et l'effacement ; la fusion vers Rejoindre ; Rejoindre et ses obstacles depuis la ligne d'Aujourd'hui ; N1 et « Retrouver ton compte » ;
  - `jeu/tests/socle/connexion-apple.test.ts` : le test de l'invité, qui attendait `introuvable`, attend maintenant son compte et sa place dans le cercle.

**Fichiers communs touchés, chaque fois au plus petit**
- `src/contrat.ts` : `EnvoiCodeEmail` (`POST /api/compte/code` reçoit `{ code, adresse }`). Lecture 4 ci-dessous.
- `src/serveur/journal.ts` : un détail, `compte organisation`.
- `src/serveur/crypto.ts` : un usage de clé, `code-retour`.
- `src/serveur/config.ts` : la voie e-mail (`VOIE_EMAIL`, `SCALEWAY_CLE_SECRETE`, `SCALEWAY_ID_PROJET`, `EMAIL_EXPEDITEUR`, `SCALEWAY_REGION`). Éteinte, rien n'est signalé ; allumée sans tous ses réglages, leurs noms le sont.
- `src/serveur/routes.ts` : le compte reçoit `cercles.arrivee` ; l'assemblage rend `retourGoogle`.
- `src/serveur/routes/etat.ts` : `voies` vient de `voiesOffertes`.
- `src/serveur/serveur.ts` : la navigation `POST /connexion/google/retour` (303, toujours, même en cas d'erreur).
- `src/serveur/principal.ts` : `retourGoogle` passé au serveur (deux lignes ; 2-7 y écrivait en même temps, sans conflit).
- `src/base/roles.ts`, `src/base/carte.ts`, `src/base/LISEZMOI.md` : les deux fonctions, les deux colonnes, la migration et les numéros.
- `jeu/CONTRAT.md` : 2.5 (Google, l'e-mail), partie 9, points 7 et 11.
- `public/ecrans/entree.js` (2-2) : l'étape « suite » dessine mes écrans ; « Me connecter » passe par `meConnecter`.
- `public/ecrans/socle.js` (2-0) : N1 prend son bouton et « Retrouver ton compte » chez moi.
- `public/ecrans/aujourdhui.js` (2-0, modifié aussi par 2-7) : la ligne du défi et le défi ouvert, deux appels.
- `tests/socle/aides-serveur.ts` : un faux `fetch` facultatif, et `retourGoogle` câblé.
- **Numéro de migration : j'ai pris 0008, pas 0009.** `lireMigrations` refuse un trou : 0009 sans 0008 aurait empêché le serveur de démarrer, et fait échouer tous les tests avec base, ceux des travaux qui tournaient en même temps compris. 0008 n'existait pas, et 2-10 n'a pas commencé. **2-10 prend 0009** (LISEZMOI mis à jour).
- `journal.ts` et `contrat.ts` : seulement ce qui est dit ci-dessus.

### Résultats exacts des tests
- `npx tsc -p tsconfig.json` : OK. `npx tsc -p tsconfig.interface.json` : OK.
- `npm run -s controle` : OK (« Contrôle : OK »). Un passage plus tôt échouait sur deux fichiers de `jeu/textes/a-ne-pas-ouvrir/` (« outil de mesure extérieur ») ; je ne les ai pas ouverts ; une autre session a corrigé depuis.
- Mes fichiers : `tests/socle/compte.test.ts` et `connexion-apple.test.ts`, **50 sur 50** ; `tests/navigateur/compte.test.ts`, **15 sur 15** ; avec `entree`, `natif` du navigateur et les tests de l'interface, **69 sur 69**.
- `npm test` complet, avec `IGNORER_HORAIRES=oui` (dimanche) et `BASE_DE_TEST_URL` : **668 sur 668, 0 échec** (107 suites), code de sortie 0. Un premier passage, avant les écrans, avait donné 653 sur 653.
- Non joués : la passe WebKit (macOS) ; aucun vrai Google, aucun vrai Scaleway.

### Les `A_ECRIRE` restants
- `compte.adresse.invalide` : `adresse_invalide`, sous le champ de l'adresse. À écrire avant d'allumer la voie e-mail.
- Remplis avec les mots d'UX : Rejoindre et ses obstacles, la ligne du défi, la place de « Pourquoi Elenchos ? », « Effacer mes réponses », les refus de Google, `compte_inconnu` à deux voies, `pseudo_invalide`. Retiré : `feuilleGoogle` (UX : aucun mot, une feuille privée).

### Lectures tranchées en construisant, à faire relire
1. **Google : le compte se fait à l'échange, après le vérificateur.** CONTRAT 2.5 disait « crée ou retrouve le compte » au retour de Google. Sinon, un retour qui n'atteint pas l'application créerait un compte, ferait entrer dans le cercle et annoncerait l'arrivée à l'invitant, et la session provisoire deviendrait celle d'un compte. Une page de Google ouverte par quelqu'un d'autre pourrait aussi lier son identité au défi d'un autre. D'où la migration 0008. CONTRAT mis à jour.
2. **Le compte d'un invité, en quatre temps.** Le contrat dit « une transaction », mais elle touche deux modules aux droits séparés, et la base refuse qu'un joueur provisoire entre dans un cercle (EL006). L'ordre :
   1. les comptes : l'identité, puis l'état « compte » ;
   2. le jeu : la place dans le cercle et l'annonce ;
   3. sur un refus (cercle complet, pseudo pris) ou une panne, les comptes défont le premier temps ;
   4. les sessions.

   Le message d'arrivée part en dernier. Il n'y a ni changement de rôle en cours de transaction, ni nouveau droit.
3. **La fusion** :
   - la réponse du compte, plus ancienne, reste (règle 7) ; les réponses du joueur provisoire aux textes que le compte n'avait pas sont rouvertes puis rechiffrées pour le compte ;
   - son accord passe au compte, avec sa date d'origine, si le compte n'en a pas d'aussi récent. C'est le cas du compte du porteur de l'étape 1, qui n'a pas d'accord ;
   - son lien et son score deviennent le défi en cours du compte. Un défi à la fois : celui qu'il vient de jouer remplace un autre ;
   - un défi pas encore commencé (accord sans réponse) n'est pas repris ;
   - le joueur provisoire est effacé, sans ligne au journal des effacements : ses données vivent dans le compte.
4. **L'e-mail** :
   - l'application renvoie l'adresse avec le code (champ ajouté au contrat) : sans session, rien d'autre ne lie le code à qui l'a demandé. Si iOS ferme l'application pendant le passage par Mail, le joueur retape l'adresse : la phrase « Code envoyé » sans adresse du contrat tombe ;
   - trois codes par adresse et par quart d'heure ;
   - chaque code encore valable est accepté (un e-mail peut arriver après un autre). Un essai faux compte pour tous, 5 en tout, le sixième est refusé. Un code juste les consomme tous ;
   - en connexion, une adresse sans compte reçoit la même réponse, et une ligne au code tiré au hasard, jamais envoyé. L'envoi part après la réponse, pour que la durée ne dise rien.
5. **Déjà membre** (une fusion dans un compte qui était déjà dans ce cercle) :
   - `Etat.defi` reste nul (`defiEnCours` de 2-2) ;
   - l'application montre Rejoindre tout de suite après la connexion, avec l'obstacle (mots 1 b) ;
   - « Continuer » envoie `POST /api/rejoindre`, qui rend le cercle, arrête le défi et efface le score, sans annonce.
6. **Trois cercles, cercle complet** : le défi reste en cours, 7 jours au plus après la liaison (le ménage). C'est la réponse à la question d'UX (`mots-etape2.md`, limites) : la ligne « quitte d'abord un de tes cercles » pourra s'ajouter quand « Quitter » existera.
7. **N1** garde son seul bouton « Se connecter avec Apple » tant qu'Apple est la seule voie (le relecteur d'Apple, plan 2-3). Avec Google ou l'e-mail, il montre « Me connecter » (le mot de N13), qui mène à « Retrouver ton compte ». Sans cela, un compte Google ne se retrouverait pas sur un iPhone neuf. Même chose pour « Me connecter » de N13. **À confirmer par UX.**
8. **1.8** : la phrase d'entrée est le titre de l'écran, écrit comme un paragraphe (maquette 1.8). Les voies sont dans le corps, et pas fixées en bas, pour que « Pourquoi Elenchos ? » reste dessous. Sur un iPhone SE, « Continuer avec Apple » se voit sans défiler (testé).
9. **La voie e-mail** :
   - avant le code, le champ « E-mail » et « Recevoir mon code », mots de la maquette 1.8 ;
   - 1.9 sans « Plus tard » (D-058) ;
   - « ← Retour » sur l'adresse, le code et « Retrouver ton compte ».
10. **N15, second moment**, n'a pas de bouton du bas (aucun mot) : seulement « Les effacer maintenant ».
11. **« Effacer mes réponses »** appelle `POST /api/tout-effacer`, qui est à 2-9 et pas encore construite. D'ici là, un message neutre. Ensuite, le jeton part du trousseau.
12. **Google** :
    - portée `openid` seule. Si le jeton d'un compte d'organisation n'avait pas `hd` sans la portée de l'adresse, il faudrait choisir : demander l'adresse sans la garder (D-035 le permet), ou renoncer à ce refus (P-41). À trancher par l'équipe après l'essai sur un vrai compte ;
    - la feuille est privée (UX) ;
    - la redirection 303 porte aussi une page de repli (`meta refresh`), au cas où la feuille ne suivrait pas une redirection après un formulaire (2-11).
13. **`GET /api/compte`** avec une session de compte rend la forme « connexion » : la route n'a pas d'erreur dans le contrat.
14. **Le pseudo** : le serveur le normalise (forme NFC, espaces resserrés). Répondre « pris » à un pseudo essayé dit qu'un membre du cercle le porte : c'est le refus que E7 impose à l'entrée, borné par le limiteur.

### Ce que les travaux suivants doivent savoir
- **2-9** :
  - « Effacer mes réponses » envoie `{ confirmation: 'tout-effacer', apple: null }` en session provisoire et attend `ToutEfface` ;
  - après l'effacement, j'efface le trousseau (`natif.effacerJeton`), mais `client.js` garde le jeton en mémoire jusqu'au redémarrage. Il envoie alors un jeton mort, sans effet. Un geste `oublierJeton` dans app.js serait plus propre ;
  - « Changer de pseudo » : `pseudoPropre` (routes/compte.ts), et la base refuse un pseudo pris dans un de ses cercles (EL003) ;
  - la voie du compte : `identite.voie`.
- **2-10** :
  - la migration prend **0009** ;
  - un lien de relecture devra entrer par le même crochet d'entrée (`entrer`, routes/compte.ts, `lienLie` ne prend que la sorte « invite »), et ses fonctions de base ;
  - les pages web se branchent à côté de `POST /connexion/google/retour`, dans `serveur.ts`.
- **2-4** : un compte sans cercle (le compte du porteur) dont le défi est en cours arrive sur 5.1 s'il rouvre l'application avant Rejoindre. La ligne du défi n'y est pas : à poser aussi sur 5.1 ? (`avecLaLigneDuDefi`, ecrans/compte.js).
- **2-11 et le porteur** :
  - le client Google est de type « Application Web » ; son adresse de retour autorisée est `{ADRESSE_PUBLIQUE}/connexion/google/retour`, exactement ;
  - l'écran d'accord de Google est publié avec la seule portée `openid` ;
  - à prouver sur l'iPhone : la feuille suit le 303 vers `elenchos://` après le formulaire ; la feuille privée n'a pas l'alerte d'iOS ; `hd` est dans le jeton d'un compte d'organisation ;
  - le commentaire de `natif.js` dit encore « partagée par défaut ».
- **Le gardien du contrat (2-0)**, documents à mettre à jour, qui ne sont pas à moi :
  - DECISIONS-TECHNIQUES 1.14 : l'ordre de Google, l'e-mail ;
  - DECISIONS-TECHNIQUES 1.17 : `VOIE_EMAIL`, `SCALEWAY_CLE_SECRETE`, `SCALEWAY_ID_PROJET`, `EMAIL_EXPEDITEUR`, `SCALEWAY_REGION` (par défaut `fr-par`), et l'adresse de retour de Google ;
  - `docs/etape-6/donnees.md` : les colonnes `code_retour.identite` et `but`, les deux fonctions (`carte.ts` fait foi).
- **UX** :
  - `adresse_invalide` ;
  - confirmer N1 avec « Me connecter », 1.8 sans titre visuel, N15 sans bouton du bas.
- **Juridique** : la durée du journal d'envoi de Scaleway, à vérifier avant d'allumer la voie (déjà noté dans `donnees.md`).

### Décisions antérieures touchées
Aucune décision du porteur n'est modifiée.
- Le travail applique D-006, D-011, D-035 (trois voies, l'e-mail allumé avec le domaine, avant les amis : D-060, point 2), D-049, D-061 (l'identifiant seul), D-068 et la règle 15.
- Il précise trois propositions : CONTRAT 2.5 (l'ordre de Google, l'e-mail), le contrat enrichi d'un champ, et la lecture de N1.

### Limites
- La création du compte d'un invité n'est pas atomique (lecture 2). Une panne de la machine au mauvais moment laisserait un compte sans cercle, que la connexion suivante retrouve.
- La fusion fait confiance au serveur : la fonction exige un compte déclaré et un joueur encore provisoire. Elle protège contre l'oubli, pas contre un code fautif (LISEZMOI).
- Ni Google, ni Scaleway, ni la feuille du système n'ont été essayés pour de vrai.
