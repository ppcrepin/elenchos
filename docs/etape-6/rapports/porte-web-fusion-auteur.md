<!-- Rapport de Front-end et Back-end (porte web : fusion et guide), recopié mot pour mot par l'orchestrateur (23 décembre 2026). -->

# Porte web : fusion et guide pour l'allumer (Front-end et Back-end)

La fusion est faite, sans aucun conflit, et toutes les vérifications passent. Avec `VOIE_WEB` absent, le serveur répond comme avant : c'est prouvé, et un test durable le garde. Le guide du porteur est écrit. Il n'est pas encore relu par Cohérence ni par le Vérificateur. Rien n'est poussé.

## Branche et commits
- **Branche :** `worktree-agent-af0b18a1040e285f5`, dans `/home/user/elenchos/.claude/worktrees/agent-af0b18a1040e285f5`.
- **Point de départ :** ce64baf, la tête de `claude/elenchos-project-clarification-pov5du`.
- **e82c921 :** `git merge --no-ff integration-porte-web` (9a8e1f3).
- **cc8fc85 :** mon dernier commit, avec le test, le guide et deux renvois. Les deux commits ont les deux lignes de fin demandées.
- `jeu/node_modules` est le lien symbolique demandé. Il n'est pas commité.

## Conflits
- **Aucun conflit.** Git a fusionné `jeu/DECISIONS-TECHNIQUES.md` tout seul, sans que les ajouts se chevauchent.
- **Correctif de la barre d'onglets :** `jeu/public/style.css` est identique à celui de ce64baf, donc 3af7a85 et b34e901 sont intacts.
- **Garde-fous vérifiés :**
  - `jeu/public/natif.js`, `public/index.html` et `pages/invitation.js` sont inchangés.
  - La migration 0012 ne fait qu'ajouter.
  - `jeu/web/` est hors de `webDir: public`.
- **Dépendances :** aucune ajoutée. `package.json` et le fichier de verrouillage sont inchangés, donc rien n'a été installé.

## Vérifications (dans `jeu/`)
- **`tsc` sur les deux configurations, puis `controle` :** code 0. J'ai lu le fichier en entier : « Contrôle : OK (types, secrets dans les fichiers et l'historique, … textes) ». J'ai relancé après cc8fc85 : toujours code 0.
- **Tests unitaires et de routes** (socle, regles, interface), sur un PostgreSQL jetable au port 54343 : **771/771**, 110 suites, code 0. C'est 768 plus les 3 tests nouveaux.
- **Suite du navigateur** (`npm run build`) : **174/174**, code 0. Elle comprend les deux tests de la barre d'onglets et ceux de la porte web.
- **Passe WebKit**, essai à blanc dans Chromium : 13/13. WebKit n'est pas installé ici.
- **Un chiffre à vérifier :** avant le résumé de contexte, mes notes donnaient 180/180 sur 35 suites pour la suite du navigateur. Les 174 ci-dessus sont lus dans le journal de `npm run build`. Je n'ai pas tiré l'écart au clair.
- **PostgreSQL jetable :** arrêté et supprimé. Le port 54343 est libre.

## Preuve que, sans VOIE_WEB, rien ne change
1. **Nouveau test durable `jeu/tests/socle/porte-web-eteinte.test.ts` (3 tests).** Il compare le serveur au code d'avant (ce64baf), avec des valeurs écrites en clair :
   - **les routes :** les 62 routes d'avant sont servies sous leur nom ; les 4 routes web répondent 404 ;
   - **la page d'invitation :** `/invitation` est identique octet pour octet à celle d'avant. Elle garde « sur iPhone » et « Sinon, tu ne peux pas jouer. », et son seul script est `invitation.js`. `/pages/porte-web.js` répond 404 ;
   - **les en-têtes de sécurité,** pour chaque sorte de réponse, en local et en ligne : CSP, nosniff, no-referrer, noindex, CORS, HSTS.
   
   Il passe sur ce64baf (3/3) et sur la fusion (3/3). Avec `VOIE_WEB=oui`, il échoue (0/3) : il fait donc bien la différence.
2. **Comparaison ancien et nouveau code sur la même base** (scripts du scratchpad) : 725 requêtes, 5 variantes du réglage, 2 modes, et **0 différence** dans les réponses comme dans le journal. Les 5 variantes : absent, porte montée quand même, `non` avec les clés, vide, `OUI`. S'y ajoutent 360 comparaisons de pages identiques.
3. **Vrai démarrage par `principal.ts`, ancien contre nouveau :** 76 requêtes × 2 cas, 0 différence. Seul écart au journal : 12 migrations jouées au lieu de 11.
4. **Une seule différence existe, et seulement si les tables web ont des lignes :** « Emporter mes données » liste aussi les envois par Chrome. Elle ne touche que le joueur web lui-même, une fois le réglage éteint. Le guide le dit.

## Le guide
**`/home/user/elenchos/.claude/worktrees/agent-af0b18a1040e285f5/docs/etape-6/sortie/porte-web-allumer.md`**

Il prend modèle sur le guide « allumer le serveur » du 23 décembre : environ 30 minutes de gestes, 0 €, 24 mots d'écran marqués ▲. Il couvre, dans l'ordre :
- **Les préalables :** la connexion avec Google (5.5), le message « en ligne, encore éteinte », la question sur les trois choix, et un « allez-y » qui couvre aussi l'allumage. Jamais entre 17h30 et 18h30 ; après la sortie, jamais de 15h à 19h ni le dimanche.
- **Le presse-papiers de Windows :** éteindre l'historique et la synchronisation avant de copier, puis vider le presse-papiers.
- **Les réglages :** `VOIE_WEB=oui`, puis un premier redémarrage. Les journaux doivent montrer « porte web » avec `"nombre":0`, « reglages incomplets » avec les deux noms de clés, et « pret ».
- **Les clés :**
  - Elles sont tirées dans son navigateur, sur `/preparer-message`. La page n'envoie rien, donc l'équipe ne les voit jamais.
  - On lui dit d'ignorer la mention du gestionnaire de mots de passe sur la page.
  - Elles vont dans le fichier `elenchos-message-navigateur.txt`, dans un dossier ni partagé ni dans le nuage, puis sur sa clé USB.
  - Elles sont posées chez Scalingo une à une : Maj+Fin, attention au retour automatique à la ligne, comparaison des 4 derniers signes.
- **Le second redémarrage :** les journaux doivent montrer `"nombre":1`, et `/preparer-message` répond 404.
- **Les vérifications :**
  - sur le PC, `/jouer/` affiche « Elenchos se joue sur un téléphone » ;
  - sur l'iPhone, rien ne change ;
  - sur Android dans Chrome, l'accueil s'affiche sans « Créer mon cercle ».
- **L'invitation du père :** après la vidéo pour le relecteur d'Apple, la page « Si les données fuient » et l'essai d'arrêt. Il lui faut Chrome et un compte Google personnel. Le guide donne le message à lui envoyer et ce qu'il verra à chaque écran.
- **Ses trois premiers soirs :** les lignes de journal à lire, `"statut":201` puis « soir web fini », et quatre questions à lui poser.
- **Les dépannages et la manière d'éteindre.** S'y ajoutent les sections « Limites et doutes » et « Décisions touchées » : aucune décision n'est modifiée.

Deux renvois mis à jour : `docs/etape-6/porte-web-cles-pas-a-pas.md` porte en tête « Remplacé… ne pas l'envoyer », et `jeu/CONTRAT.md`, au point C9, renvoie au nouveau guide.

## Limites
- **Pas encore relu :** Cohérence et le Vérificateur doivent passer, sur le modèle de relecture, avant l'envoi au porteur.
- **Écrans non vus :** ceux de Scalingo, de Windows et de Chrome sont donnés de mémoire et marqués ▲.
- **Rien n'a tourné sur un vrai Android ni contre le vrai service de Google.** La forme des adresses d'abonnement de Chrome est écrite de mémoire. Un statut autre que 201 n'est pas expliqué au porteur : il nous l'écrit.
- **Un choix à faire avant l'« allez-y » :** allumer change aussi l'aperçu du lien pour les iPhone, qui perd « sur iPhone ». La page d'invitation sur un ordinateur change aussi. Il faut décider d'allumer avant ou après la fin de la relecture d'Apple.
- **Les mots de la page des clés ne sont pas modifiés :** `/preparer-message` parle toujours d'un « gestionnaire de mots de passe ». Le guide demande au porteur de l'ignorer.
- **Le message au père et la notification :** le message proposé au père doit être relu par UX. La notification sans l'icône du jeu reste à confirmer avec UX.
- **La sécurité du fichier :** un fichier texte non chiffré, plus une clé USB, ne vaut pas un gestionnaire de mots de passe. Perdre ces deux clés-là est sans gravité : on en crée d'autres, et le père rouvre le jeu une fois.
