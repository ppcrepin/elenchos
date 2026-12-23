<!-- *Recopié par l'orchestrateur.*, recopié mot pour mot par l'orchestrateur (23 décembre 2026). -->

# Couper le jeu en un geste, sans essai du porteur (Back-end, Juridique)

## 1. Réponse au brief

**Recommandation : la piste (a), un lien de coupure servi par le serveur et vérifié par des tests automatiques, livré dans la mise à jour de demain.** C'est la seule piste qui tient en deux touches, qui se vérifie sans couper le vrai jeu et qui ne range aucune clé de la base hors de chez Scalingo.

Le déclenchement ne peut pas être automatique. Une fuite ne se voit presque jamais depuis le serveur : les données sont copiées ailleurs, ou c'est un joueur qui la signale. Une coupure qui se lancerait seule sur des signaux couperait souvent à tort. Le reste est automatique : la vérification, la survie de la coupure aux redémarrages, l'arrêt du message de 18h.

### Ce que l'application iPhone affiche pendant la coupure (sans nouvelle fabrication)

J'ai vérifié dans le code. L'application traite comme « pas de réponse » toute réponse qui n'a pas la forme habituelle du contrat (`public/client.js` : `estEnveloppe`, puis `appeler` rend `joint: false`). Elle le fait depuis la version du 21 décembre, que contiennent toutes les fabrications installées depuis.

En mode coupé, le serveur répond 503, en texte nu, sans cette forme et sans en-tête CORS. Les demandes de l'application passent toutes par une vérification préalable (elles portent l'en-tête `Elenchos-Fabrication`), qui échoue alors. C'est ce que l'application reçoit aujourd'hui avec 0 conteneur. Ce que voit le joueur :
- à l'ouverture de l'application, l'écran entier « Elenchos ne répond pas pour l'instant. Réessaie dans quelques minutes. », avec un bouton « Réessayer » (`ecrans/socle.js`, `injoignable`) ;
- si la partie est déjà ouverte, le dernier écran reste affiché sous un bandeau qui porte la même phrase (`composants.js`). Un geste fait pendant la coupure ne passe pas, et la même phrase s'affiche sous le bouton (`app.js`) ;
- la version pour Chrome utilise le même client. La page est à la même adresse que le serveur, donc la réponse en texte nu fait échouer la lecture, et la même phrase s'affiche ;
- aucun message de 18h ne part.

Le lien `/coupure` s'ouvre dans Safari, pas dans l'application : le fichier d'association ne donne à l'application que `/invitation` (`association.ts`).

### Les trois pistes côte à côte

| | (a) Lien de coupure dans le serveur | (b) Bouton GitHub (workflow + jeton Scalingo) | (c) Scalingo à la main, tel quel |
|---|---|---|---|
| **Qui déclenche, comment** | Le porteur ouvre son e-mail « Elenchos : couper le jeu », touche le lien, puis « Couper le jeu ». **2 touches**, sur l'iPhone ou le PC, sans se connecter à aucun compte | Le porteur, sur github.com (connecté, double vérification) : Actions › « Couper le jeu » › Run workflow › Run workflow. **4 à 5 gestes** ; dans l'application GitHub pour iPhone ▲ | Le porteur, plutôt sur PC : `dashboard.scalingo.com` tapé à la main, e-mail, mot de passe, code à 6 chiffres, `elenchos` › Resources › `web` de 1 à 0 › confirmer ▲. **7 à 8 gestes**, 3 à 5 minutes |
| **Préparation, une fois** | Une ligne dans PowerShell, comme pour le lien du relecteur (environ 3 min), puis le lien envoyé par e-mail à soi-même | Créer un jeton chez Scalingo, puis le coller dans les secrets de GitHub. Environ 15 min, deux écrans techniques, et un secret tout-puissant dans le presse-papiers | Aucune |
| **La base** | Reste allumée | Reste allumée | Reste allumée |
| **Message de 18h** | Arrêté, comme le ménage, les titres, le cercle de démonstration et « Tout effacer » | Arrêté (plus aucun conteneur) | Arrêté |
| **Pages publiques** | Toujours servies : accueil, « Qui, durée, droits » (l'adresse de confidentialité que lit Apple), invitation, fichier d'association | Remplacées par la page « application arrêtée » de Scalingo (code HTTP ▲) | Comme (b) |
| **Vérifiée sans essai du porteur** | Tests automatiques à chaque mise à jour, dont ceux sans base qui tournent chez Scalingo à l'installation ▲. La commande vérifie aussi le lien contre la vraie base, sans couper | Seulement la validité du jeton, par une lecture sans effet. L'appel qui coupe ne s'essaie pas sans couper | Ce qui suit la coupure est déjà testé (l'application sans réponse ; l'arrêt et le redémarrage à chaque installation). Le geste lui-même ne l'est pas. L'équipe ne peut pas le faire (D-048) |
| **Coût** | 0 €. La commande : 0 € pendant l'essai gratuit, moins d'un centime ensuite (environ 0,0004 € la minute, D-098) | 0 € (Actions gratuit sur un dépôt public, API de Scalingo gratuite) | 0 € |
| **Travail** | Environ 12 h d'agents, soit environ 5 h de temps écoulé en parallèle, revue comprise. Tient dans la mise à jour de demain si l'on commence ce soir | Environ 2 h, plus 15 min du porteur ; pas de mise à jour du serveur | Environ 30 min (la page) |
| **Sécurité** | Le lien n'ouvre aucune donnée. S'il est volé, on peut couper ou rouvrir le jeu, rien de plus | Le jeton ouvre aussi la base (voir plus bas) | Rien de neuf ; reste la lenteur sous stress |
| **RGPD** | Aucune donnée personnelle nouvelle. La coupure plus rapide et testée à chaque mise à jour renforce l'art. 32 (32.1.d : tester régulièrement les mesures) | Une clé qui ouvre des opinions politiques (art. 9) rangée chez un prestataire américain, lisible par tout workflow du dépôt : contraire à D-043 point 3 et, dans les faits, à D-048 | Neutre |
| **Apple** | Rien à dire. Pendant la relecture, il n'y a rien à toucher : couper ne change aucun réglage et ne redémarre rien. Le code doit être installé avant l'envoi | Si l'on coupe pendant la relecture, l'application et l'adresse de confidentialité tombent. Rouvrir revient à redémarrer | Comme (b) |

### Piste (a) en détail

**Le déclencheur.** J'ai écarté quatre autres moyens :
- **un bouton dans l'application** : il faudrait une nouvelle fabrication et une relecture d'Apple, et on ne pourrait plus rouvrir depuis une application coupée ;
- **un réglage chez Scalingo** : il faut redémarrer et faire plusieurs gestes ;
- **un favori dans le navigateur** : il ne suit pas d'un appareil à l'autre ;
- **une coupure qui se déclenche seule** : elle couperait à tort, pour les raisons dites plus haut.

Je retiens **un lien dans un e-mail que le porteur s'envoie**. Il le retrouve sur l'iPhone comme sur le PC.

**Le fonctionnement** (proposé) :
- **Le lien** a la forme `https://<adresse du jeu>/coupure#<jeton>`, avec un jeton de 256 bits tiré au hasard. Il est placé après « # » : le navigateur ne l'envoie jamais dans l'adresse, donc ni le routeur de Scalingo ni notre journal ne le voient.
- **La page `/coupure`** est fixe. Son petit script retire le jeton de la barre d'adresse et ne l'envoie que dans le corps d'un `POST /coupure`, à la même adresse. C'est le modèle de la page d'invitation : règle de chargement `script-src 'self'`, `connect-src 'self'`, contrôle de l'origine. Un aperçu de lien dans une messagerie ne déclenche rien, puisque rien ne se passe sans le bouton.
- **L'empreinte.** Le serveur ne garde qu'une empreinte SHA-256 du jeton, en base, **sans `SECRET_SESSION`**. Changer `SECRET_SESSION` pendant une fuite ne casse donc pas le lien (le lien du relecteur, lui, en dépend). La comparaison se fait à temps constant.
- **L'état « coupé »** est une ligne en base. Un redémarrage, une installation (deux conteneurs tournent ensemble un moment) ou un plantage ne rouvrent jamais le jeu. Le serveur relit l'état toutes les 10 secondes ; si la base ne répond pas, le dernier état connu tient. Il n'ouvre pas de nouvelle connexion à la base : un module existant reçoit le seul droit de lire et d'écrire cette ligne (nombre de connexions de la petite base ▲).
- **Ce qui est bloqué pendant la coupure.** Tout ce qui lit ou écrit une donnée de joueur répond 503, en texte nu, avec `Retry-After` : `/api/…`, `/dev/…`, les routes de la version pour Chrome. Le retour de Google renvoie seulement vers l'application (303 vers `elenchos://connexion`), pour ne pas laisser la feuille de connexion ouverte. Le planificateur s'arrête (`planificateur.arreter()` existe déjà).
- **Ce qui reste servi.** Les pages fixes, qui ne contiennent aucune donnée de joueur.
- **Rouvrir.** On utilise la même page et le bouton « Rouvrir le jeu », avec l'équipe. Le planificateur repart comme après un redémarrage : le message de 18h est rattrapé jusqu'à 18h30, et le ménage tourne au créneau suivant (`planificateur.ts`).
- **Le journal** ne reçoit que des mots de sa liste fermée : « jeu coupe », « jeu rouvert », « lien de coupure refuse ». Jamais d'adresse internet ni de jeton.
- **L'outil `node outils/lien-coupure.ts`** se lance chez Scalingo, comme `lien-relecture.ts`. Il fabrique le lien et remplace l'ancien : un seul lien vaut à la fois. Avant d'afficher le lien, une seule fois, il vérifie sous le rôle du serveur que le lien serait accepté et que l'état se lit. Il affiche alors « Lien prêt. Le jeu est ouvert. ». Avec `--retirer`, plus aucun lien ne vaut.

**Les mots de la page** (proposés, à écrire par UX) :
- titre : « Couper Elenchos » ;
- jeu ouvert : « Le jeu est ouvert. », bouton « Couper le jeu maintenant », et dessous : « Les joueurs liront « Elenchos ne répond pas pour l'instant ». Rien n'est effacé. » ;
- jeu coupé : « Le jeu est coupé depuis 21 h 04. » (heure de Paris, à recopier dans la note datée), bouton secondaire « Rouvrir le jeu », et dessous : « Seulement avec l'équipe, une fois le trou fermé. » ;
- lien faux ou retiré : « Ce lien ne marche pas. »

**La vérification, sans essai du porteur ni de l'équipe :**
1. **Tests sans base** (`tests/socle/coupure-sans-base.test.ts`). Ils sont joués à chaque installation chez Scalingo par le script `build`. Ils vérifient que :
   - une fois coupé, chaque route répond 503 sans la forme du contrat ;
   - les pages fixes restent servies ;
   - un faux jeton est refusé et le jeton n'apparaît jamais au journal ;
   - une fois rouvert, tout redevient normal.
   S'ils échouent, l'installation échoue et l'ancienne version continue (d'après la conception, ▲).
2. **Tests avec base** (suite de l'équipe, sur une base jetable). Ils vérifient que :
   - l'état coupé survit à un redémarrage ;
   - deux serveurs qui tournent ensemble se coupent tous les deux en moins de 10 secondes ;
   - avec l'horloge accélérée, aucun message ne part à 18h, puis le message est rattrapé à une réouverture avant 18h30 ;
   - le cloisonnement des droits de la base tient.
3. **Test dans le navigateur WebKit**, celui de l'iPhone : l'interface face au serveur coupé montre la phrase en plein écran au démarrage, et en bandeau pendant la partie.
4. **Sur le vrai serveur, sans couper** : la commande qui fabrique le lien le vérifie contre la vraie base.

L'équipe ne détient jamais le lien et ne coupe jamais le vrai jeu (D-048).

**Ce que la piste ne couvre pas.** Elle n'éteint pas la base. Elle n'arrête pas un intrus qui serait dans le serveur lui-même ou dans le compte Scalingo. Elle n'empêche pas un code poussé par un intrus de s'installer : le geste 4 de la page (couper l'installation automatique) tient. Dans ces cas, on met les conteneurs à 0 chez Scalingo, avec l'équipe en direct. C'est la coupure la plus forte, et un lien volé ne peut pas rouvrir un jeu coupé de cette façon.

**Le travail**, en heures d'agents :
- base : la ligne d'état, l'empreinte du lien et les droits, avec les tests du cloisonnement mis à jour (1,5 h) ;
- serveur : le contrôle avant l'aiguillage des demandes, la page, la route, la relecture de l'état, le planificateur et le journal (3 h) ;
- l'outil (1 h) ;
- les tests (3 h) ;
- les mots, la page « si les données fuient » et le guide (1,5 h) ;
- la revue de code, Cohérence et le Vérificateur sur le modèle de D-071, puis les corrections (2 h).

Il faut aussi l'accorder avec la porte web, qui touche aussi `serveur.ts`. La coupure doit couvrir ses routes. L'installation se fait hors de 17h30–18h30. Le porteur tape la ligne ensuite, jeudi soir ou vendredi, de préférence dans la même séance PowerShell que les clés de la version pour Chrome, et dans tous les cas avant l'envoi de samedi. Si la revue n'est pas finie à temps pour demain, l'ajout part vendredi, après un nouvel « allez-y » d'une ligne. Rien ne part pendant la relecture d'Apple.

### Piste (b) : pourquoi je l'écarte

- **Le jeton ouvre la base.** D'après la documentation de Scalingo (résultats de recherche ; le site lui-même est bloqué ici ▲), un jeton d'API a tous les droits de son auteur, sans portée réduite. Le rôle « Collaborator » voit la valeur des réglages, donc `SCALINGO_POSTGRESQL_URL` et le mot de passe de la base, et il accède au tableau de bord de la base. Le rôle « Limited Collaborator » ne peut pas arrêter une application, et rien ne dit qu'il peut changer le nombre de conteneurs ▲. Même un compte dédié, limité à l'application, ouvrirait donc la base.
- **Si GitHub est compromis**, ou si un workflow est modifié, le jeton peut être sorti, encodé pour échapper au masquage, puis la base copiée. Or l'application GitHub de l'équipe pousse sur `main`, et peut-être sur les workflows ▲. La garantie « les agents n'accèdent jamais à la base » (D-048) ne tiendrait plus que par une règle, plus par la technique. Une clé qui ouvre des données de l'art. 9 serait aussi rangée chez un prestataire américain (D-043 point 3).
- **Le bouton est entre de mauvaises mains au pire moment** : quand GitHub est en doute (geste 4 de la page), il est justement aux mains du suspect.
- Un environnement GitHub avec approbation obligatoire réduit ce risque sans le supprimer, et ajoute un geste.

### Piste (c) : ce qu'elle devient

Elle reste la coupure de secours, la plus forte. Elle ne demande aucun essai : le porteur la fait seulement en cas de vraie fuite, guidé en direct. Une coupure de la page par l'équipe est exclue : l'équipe n'a aucun accès à Scalingo, et un accès à Scalingo ouvre la base (D-048). Un test automatique ne peut pas couvrir le geste dans le tableau de bord. Il couvre déjà ce qui suit (`tests/navigateur/pages.test.ts`, « le serveur ne répond pas » ; l'arrêt et le redémarrage reviennent à chaque installation). La piste (c) seule est jouable, mais lente et jamais essayée, au moment où le porteur sera le plus pressé.

### Ce qu'il faut dire à Apple

Rien. La page de coupure n'est pas dans l'application, et elle ne collecte aucune donnée. L'étiquette de confidentialité ne change pas. Si l'on coupe pendant la relecture, le relecteur verra « Elenchos ne répond pas pour l'instant », et un refus est probable : c'est un risque accepté (D-078, D-101). Une fois le jeu rouvert, l'équipe rédige une réponse factuelle dans App Store Connect (« indisponibilité temporaire »), sans rien dire de public avant la notification à la CNIL (page, partie 6).

### Le message au porteur (part seul ; le QCM suit après « J'ai lu »)

> **Couper le jeu en cas de fuite, sans essai**
>
> Vous ne voulez pas d'essai. Voici une coupure qui n'en demande pas.
>
> Vous vous envoyez un e-mail qui contient un lien « Couper Elenchos ». En cas de fuite, vous touchez ce lien, puis le bouton « Couper le jeu ». Cela marche sur l'iPhone comme sur le PC.
>
> Les joueurs lisent alors : « Elenchos ne répond pas pour l'instant. Réessaie dans quelques minutes. » L'application a déjà ce message. Il n'y a pas de nouvelle version à envoyer à Apple.
>
> Le jeu et le message de 18h s'arrêtent. Rien n'est effacé. Les pages d'information restent en ligne.
>
> Le geste reste le vôtre : une fuite ne se voit presque jamais depuis le serveur. Le reste est automatique. À chaque mise à jour, des tests coupent puis rouvrent une copie du jeu. S'ils échouent, la nouvelle version ne s'installe pas.
>
> Vous faites une seule chose, une seule fois : taper une ligne, comme pour le lien du relecteur d'Apple. Cela prend environ 3 minutes. Cette ligne fabrique le lien et vérifie qu'il marche, sans couper le jeu. Coût : 0 € pendant l'essai gratuit de Scalingo, moins d'un centime ensuite.
>
> Le lien n'éteint pas la base des joueurs. Si quelqu'un a pu entrer chez Scalingo, on coupe aussi chez Scalingo, avec l'équipe en direct.
>
> Une limite, franchement : le vrai jeu n'aura jamais été coupé avant une vraie fuite. Les tests passent par le même code, mais ce n'est pas tout à fait pareil.
>
> J'écarte un bouton sur GitHub. Il faudrait y ranger une clé de Scalingo, et cette clé ouvrirait aussi la base des joueurs.
>
> Dites-moi quand vous avez lu : une question suivra.
>
> *Renvois : page « Si les données fuient », partie 2 ; décisions D-078 point 3, D-101 point 2, D-100.*

### Le QCM (une question)

- **En-tête** : « Coupure »
- **Question** : « Comment couper le jeu en cas de fuite ? »
  1. **« Le lien, dès demain (Recommandé) »** : « Deux touches, vérifiées par des tests à chaque mise à jour, prêtes avant l'envoi à Apple. Votre réponse vaut « allez-y » pour l'ajouter à la mise à jour de demain, et accord pour la ligne à taper (0 € pendant l'essai gratuit, moins d'un centime ensuite). »
  2. **« Le lien, après Apple »** : « Le même lien, ajouté après la réponse d'Apple et avant la sortie. La mise à jour de demain reste plus légère, mais d'ici là, seule la coupure par Scalingo existe. »
  3. **« Un bouton sur GitHub »** : « Quatre ou cinq gestes, mais la clé de Scalingo rangée chez GitHub ouvrirait aussi la base des joueurs. »
  4. **« Scalingo seul »** : « Rien à construire, mais sept ou huit gestes sur le PC, jamais essayés, au moment où vous serez le plus pressé. »

## 2. Décisions antérieures touchées

- **D-078 point 3 et D-101 point 2** (« la coupure à la main reste le geste de la page ») : modifiés par les options 1 et 2. Le lien devient le premier geste. Les conteneurs à 0 deviennent le second, avec l'équipe en direct, quand Scalingo ou le serveur lui-même sont en cause.
- **D-078, « Proposés, non construits : … un mode maintenance »** (les poser dans la 1.0 toucherait D-075 point 1 et D-014) :
  - le mode est construit dans la 1.0, côté serveur seulement ;
  - il touche D-075 point 1 (le contenu de la première version) par une fonction que les joueurs ne voient pas ;
  - D-014 n'est pas touché : aucun écran de joueur n'est ajouté, et la phrase affichée est celle de N18, déjà validée ;
  - l'avis aux joueurs réglable reste non construit.
- **D-101 point 2 et D-098 point 1** : la condition « essai de la coupure » avant l'envoi à Apple et avant la première invitation du père dans Chrome est à remplacer. Avec l'option 1, elle devient « lien fabriqué et vérifié par la commande ». Avec l'option 2, l'entrée du journal devra dire ce qui la remplace jusqu'à la sortie.
- **D-100** : l'option 1 étend sa portée (la réponse vaut « allez-y » pour cet ajout). D-100 point 3 tient.
- **D-063** : la commande, avec son prix dit avant ; l'accord passe par le QCM, comme en D-098 point 2.
- **D-048 et D-043 point 3** : respectés par (a) ; (b) les contredirait dans les faits.
- **D-075 point 2 et D-054** : inchangés.
- **La page « si les données fuient »** est à réécrire, puis à repasser par le circuit :
  - partie 2, geste 3 : « Il n'existe aucun mode maintenance » deviendrait faux ;
  - partie 6 : ajouter « ne transférez jamais le lien, ne nous l'envoyez jamais » ;
  - « Limites » : à mettre à jour.
- **Le guide, 3.6** (ne pas toucher aux conteneurs hors fuite) : inchangé.

## 3. Limites et doutes

- **Jamais essayé en vrai.** Le vrai jeu n'aura jamais été coupé avant un incident. La confiance vient de trois choses : les tests passent par le même code, ils sont rejoués à chaque installation, et la commande vérifie le lien contre la vraie base.
- **Non vérifié chez Scalingo** (▲ ; `doc.scalingo.com` est bloqué depuis cet environnement, je n'ai lu que des résultats de recherche) :
  - la portée des jetons d'API ;
  - le droit du « Limited Collaborator » de changer le nombre de conteneurs ;
  - le code HTTP de la page « application arrêtée » ;
  - le fait qu'un script `build` en échec bloque l'installation (noté « non revérifié » dans `DECISIONS-TECHNIQUES.md`) ;
  - le nombre de connexions de la petite base ;
  - les écrans du tableau de bord.
  Le journal de la prochaine installation dira si `build` tourne.
- **Lien volé.** Le voleur peut couper le jeu ou le rouvrir pendant un incident, sans lire aucune donnée. Les parades : refaire la ligne remplace le lien ; `--retirer` les annule tous ; les conteneurs à 0 l'emportent sur tout. Scalingo garde aussi une copie de ce que la commande affiche (onglet Activity), lisible par qui tient le compte, qui peut de toute façon faire bien pire.
- **Coupure longue.** « Réessaie dans quelques minutes » devient faux. La page d'incident et le message exceptionnel (D-078 point 2) restent à construire. Avec (a), le serveur reste allumé : une mise à jour future pourrait servir cette page à `/` pendant la coupure, et pas seulement à la réouverture.
- **Gestes perdus.** Un geste de joueur fait pendant la coupure ne passe pas. Je n'ai pas vérifié s'il repart tout seul après la réouverture, réseau présent : à regarder en écrivant les tests.
- **Estimation** à confiance moyenne : elle dépend de la fusion avec la porte web (même fichier `serveur.ts`).
- **Juridique.** Je ne suis pas avocat. L'art. 32.1.d est cité de mémoire (texte stable depuis 2018).
- **À essayer avec de vraies personnes** : la page de coupure est-elle comprise par le porteur sous stress ? La phrase des joueurs, lors d'une longue coupure, inquiète-t-elle ?

Sources (recherche du 23 décembre 2026) : [Understanding Roles](https://doc.scalingo.com/platform/user-management/teamwork/roles), [Best Practices](https://doc.scalingo.com/platform/user-management/teamwork/best-practices), [Limited collaborator launch](https://scalingo.com/blog/limited-collaborator-launch), [Token attributes](https://developers.scalingo.com/tokens), [Custom Error and Maintenance Pages](https://doc.scalingo.com/platform/app/custom-error-page), [Router error codes](https://doc.scalingo.com/platform/internals/router-error-codes).

Fichiers lus : `/home/user/elenchos/jeu/src/serveur/principal.ts`, `serveur.ts`, `routeur.ts`, `planificateur.ts`, `pages.ts`, `association.ts`, `/home/user/elenchos/jeu/outils/lien-relecture.ts`, `/home/user/elenchos/jeu/public/client.js`, `app.js`, `ecran.js`, `ecrans/socle.js`, `textes/commun.js`, `/home/user/elenchos/jeu/CONTRAT.md`, `/home/user/elenchos/docs/etape-6/sortie/si-les-donnees-fuient.md`, `/home/user/elenchos/docs/etape-6/pas-a-pas-app-store.md`. Aucun fichier du dépôt n'a été modifié.
