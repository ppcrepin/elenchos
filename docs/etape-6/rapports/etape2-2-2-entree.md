## Rapport 2-2 : l'entrée (le lien, la carte, le défi)

**État.** Le travail 2-2 est construit, côté serveur et côté écrans, avec ses tests : les six routes, la carte de consentement rangée au démarrage, l'outil du lien de créateur, le défi d'un invité, d'un créateur et d'un joueur déjà inscrit. Je n'ai rien commité. Une autre session a déjà inclus mes fichiers dans ses commits, avec la mention « travaux en cours, non relus ». Je n'ai lu aucun texte du lot.

### Ce qui est fait, fichier par fichier

**Mes fichiers**
- **`jeu/src/serveur/routes/entree.ts`** :
  - Les six routes : `POST /api/lien`, `GET /api/accord`, `POST /api/accord`, `GET /api/entree`, `POST /api/entree/repondre`, `GET /api/entree/bilan`.
  - La partie `parcoursProvisoire` de `GET /api/etat` : `entree` (mode, invitant, textes faits) ou `entree_finie`, dès l'accord.
  - Deux aides pour 2-3 : `defiEnCours` (pour `Etat.defi`) et `finirLeDefi` (à Rejoindre).
  - Ce que tiennent les routes :
    - ouvrir un lien n'écrit rien (P-29) ;
    - l'accord crée le joueur provisoire, son accord daté avec la version de la carte (P-34) et sa session de 7 jours au plus (jamais au-delà de la fin du test) ;
    - la première réponse lie le lien et fait naître le score du défi sur le lien, à 0 (c'est ce que lit 2-4) ;
    - la réponse et le pari arrivent ensemble, et la réponse de l'invitant n'existe que dans la réponse à ce POST ;
    - une devinette est juste au bon côté (D-011) ; « 2 sur 3 » ou les surprises (E10), d'après le moteur ;
    - le bilan donne les curseurs des tensions touchées, dans l'ordre de Moi, en millièmes entiers, et la barre.
  - Un refus après une écriture lève une exception, qui annule toute la transaction : un essai refusé ne lie jamais le lien.
- **`jeu/src/serveur/accord.ts`** (nouveau) :
  - le texte de la carte (N5, D-061 point 1), au mot près, composé avec le nom du responsable ;
  - son empreinte : SHA-256 du JSON `[titre, paragraphes…]`, textes typographiés ;
  - `enregistrerLaCarte`, au nom du propriétaire, une seule fois même si deux serveurs démarrent ensemble ;
  - `carteDuJour`, la carte servie.
- **`jeu/src/base/migrations/0007-defi.sql`** (nouvelle) :
  - la table `defi_en_cours`, une ligne par joueur. Elle garde l'empreinte du jeton, jamais le jeton, et pour un compte le nombre de textes déjà devinés. Cloisonnement : la sienne seulement ;
  - la fonction `cloison_etat_lien`, qui rend l'état d'un lien pour qui en tient le jeton : inconnu, à moi, servi, échu, déjà membre, complet, ouvert. Elle ne rend que cet état, la sorte du lien, le pseudo de l'invitant et, au seul membre du cercle, le numéro de ce cercle.
- **`jeu/outils/lien-createur.ts`** (nouveau) : l'outil du lien de créateur (P-42). Il range le seul hachage du jeton, valable 7 jours, et affiche le lien une fois. Il ne lit rien et ne montre rien d'autre.
- **`jeu/public/ecrans/entree.js`** :
  - les écrans 1.2 (N16), la carte 1.3 (N5) au premier toucher sur une position, « Non merci », 1.4, 1.5, 1.6, et le bilan (1.7, N16, celui d'un joueur inscrit) ;
  - la réponse reprise d'un joueur inscrit (mots 4 b) ;
  - les issues du lien : N12 (déjà membre, trois cercles), N13 (échu ou servi, avec ou sans invitant ; illisible), N15 (premier moment), le compte qui ouvre un lien de créateur ;
  - « Un défi à la fois » (mots 4 e) ;
  - la carte d'une session dont l'accord n'est plus à jour ;
  - pour 2-3 : `ouvrirLeDefi`, `defiInscrit` et `oublierLeDefi`.
- **`jeu/public/textes/entree.js`** : les mots de `mots-etape2.md`, parties 1 à 4 et 10, branchés (voir les `A_ECRIRE` plus bas).
- **Tests** :
  - `jeu/tests/socle/entree.test.ts` : 13 tests sur une base d'essai, avec le lot inventé (`lotInvente` et `importerLot`), par le vrai serveur ;
  - `jeu/tests/navigateur/entree.test.ts` : 17 tests dans Chromium. L'invité aux deux tailles et dans les trois palettes, puis le créateur, le joueur inscrit, les issues du lien, « Non merci » et un envoi sans réseau.

**Fichiers communs touchés, chaque fois au plus petit**
- `src/contrat.ts` : un champ, `EnvoiReponseEntree.jeton` (voir les lectures, point 3).
- `CONTRAT.md` (2.3, 2.4, partie 9 point 11) : le champ, la carte et l'endroit où vit le lien.
- `src/serveur/config.ts` : le réglage `RESPONSABLE` (le « [Prénom Nom] » de la carte), lu sans être signalé comme manquant.
- `src/serveur/routes/commun.ts` : `responsable` passé aux routes.
- `src/serveur/principal.ts` : la carte rangée au démarrage. Sans `RESPONSABLE`, le journal le dit par le nom du réglage.
- `src/base/carte.ts`, `src/base/roles.ts`, `src/base/LISEZMOI.md` : la table nouvelle, ses droits, la fonction.
- `src/base/menage.ts` : le défi d'un compte part 7 jours après la liaison de son lien (clé `defis` du bilan).
- `public/app.js` et `public/ecrans/type.js` : deux gestes, `oublierLien` (l'écran « lien » rend le lien à l'application) et `rangerJeton` (ranger la session provisoire dans le trousseau).
- Les tests d'autres travaux, adaptés au plus petit :
  - `tests/socle/menage.test.ts` : `defis: 0` dans le bilan attendu ;
  - `tests/socle/aides.ts` (`peupler`) : un défi en cours pour Hugo, sur un lien de « Seul ». Le test de la carte exige que chaque table ait une ligne ;
  - `tests/socle/lectures.test.ts` : la carte rangée comme au démarrage, sinon `GET /api/accord` n'a rien à servir.
- **Numéro de migration** : j'ai pris **0007**, que le brief réservait à 2-10. Les numéros se suivent sans trou (`lireMigrations` refuse un trou), donc 0008 était impossible tant que 0007 n'existait pas. **2-10 prend 0008** (LISEZMOI mis à jour).
- `journal.ts` : non touché.

### Résultats exacts des tests
- `npx tsc -p tsconfig.json` : OK. `npx tsc -p tsconfig.interface.json` : OK.
- `npm run -s controle` : OK, code de sortie 0. Il décrit le lot provisoire de Contenu (« ÉCHEC, 22 constats bloquants ») : sans effet sur le contrôle du code.
- `npm test`, avec `IGNORER_HORAIRES=oui` (dimanche) et `BASE_DE_TEST_URL` : **588 sur 588, 0 échec**, dont les 13 tests du socle et les 17 du navigateur de 2-2.
- Un premier passage complet avait donné 8 échecs, venus d'autres travaux en cours : 7 dans les écrans de Deviner (2-5, pendant qu'ils les écrivaient), et 1 dans le test du lien universel de 2-11, à cause du nom de mon écran pendant l'attente. Les 7 de Deviner sont tombés quand 2-5 a fini ses fichiers. Pour celui de 2-11, j'ai corrigé mon écran : il garde `data-ecran="lien"` tant que le lien n'est pas ouvert. Le second passage est entier.
- La passe WebKit n'a pas tourné (elle demande macOS).

### Les `A_ECRIRE` restants (mots d'UX)
- `entree.carte.apresRefusAvecSession` : « Non merci » touché par un joueur qui a déjà une session. C'est le cas d'une nouvelle version de la carte, ou du compte du porteur sans accord.
- `entree.carte.droitsAVenir` : la feuille « Qui, durée, droits », en attendant N6 (2-9).
- `entree.createurDejaInscrit.titre` et `.texte` : un joueur qui a déjà un compte ouvre un lien de créateur.
- J'utilise aussi `commun.boutons.fermer` (le voile de la feuille), qui est à 2-0.

### Lectures tranchées en construisant, à faire relire
1. **Où vit le lien entre l'accord et la première réponse** (CONTRAT 9.11) : dans `defi_en_cours`, l'empreinte seulement. La ligne part à la première réponse : le lien est alors lié au joueur, et ses réponses disent où il en est.
2. **La carte** :
   - le nom vient du réglage `RESPONSABLE` (2-9 y ajoutera le prénom et le contact) ;
   - chaque version nouvelle de la carte demande un nouvel accord, puisque le nom fait partie du texte consenti ;
   - en ligne, sans `RESPONSABLE`, la carte n'est pas servie (`erreur_serveur`). En local, le nom vaut « [Prénom Nom] ».
3. **Le contrat s'enrichit d'un champ**, `EnvoiReponseEntree.jeton`. Un joueur déjà inscrit ne passe pas par la carte : sans ce champ, rien ne disait au serveur quel lien sa première réponse doit lier. Il vaut null pour un joueur provisoire, qui a donné son lien avec l'accord.
4. **Un joueur provisoire dont le lien a disparu** (son invitant est parti ou a tout effacé) est `dehors` : l'application montre N1, qui dit « Touche son lien ». S'il touche un lien, il revoit la carte, et `POST /api/accord` (sa session, ce jeton) lui rattache ce défi.
5. **Un lien qu'un autre appareil a lié pendant ce temps** : le joueur provisoire reçoit `lien_deja_servi` à sa première réponse, puis il est `dehors`. Sa ligne de défi reste jusqu'à son effacement, à 7 jours.
6. **Un compte qui ouvre un lien de créateur** reçoit `ouvert`, `createur`, `dejaInscrit`. Rien n'est lié, et l'écran est à écrire.
7. **« Déjà membre » passe avant « servi »** quand le lien n'a servi qu'à soi : Marie qui retouche son propre lien lit « Tu es déjà dans Famille ».
8. **Un cercle qui se remplit après l'ouverture du lien** : le défi continue jusqu'au bout (règle 2), et N15 vient ensuite, avec le compte (2-3).
9. **N13 sert à « échu » et à « déjà servi »**. Ses mots, plus récents (D-061), couvrent 5.14.
10. **N15, premier moment** : un bouton « Continuer », mot existant. Aucun mot ne disait comment quitter l'écran.
11. **1.6** :
    - le vote se lit comme à 18h (mots, partie 10) : l'étiquette « L'Assemblée » (j'ai retiré les deux-points du mot existant), puis « Texte adopté. » et la ligne datée ;
    - pour le créateur, sans pari, le titre de l'écran est le vote.
12. **La barre n'est pas sur 1.7** : `produit.md` dit « si elle y prend place », et sa place reste à dessiner. Le serveur la sert.
13. **Le bilan d'un joueur inscrit** :
    - le serveur sert ses curseurs (son portrait entier), mais l'écran ne les montre pas (mots 4 d, à confirmer par Game design) ;
    - « Continuer » mène à Rejoindre (2-3).
14. **« Un défi à la fois »** reste à l'écran jusqu'au premier geste : l'écran se redessine souvent.
15. **Un envoi sans réseau** : « Pas encore envoyé », le choix gardé ; le toucher suivant renvoie. Le serveur ne compte jamais deux fois (`deja_repondu`, puis le texte suivant). **Le renvoi automatique au retour du réseau (CONTRAT 1.7) n'est pas fait** pour le défi.
16. **Un lien échu que le ménage a effacé** rend `inconnu`, donc N13 « Ce lien ne marche pas ». C'est plus doux que « ne marche plus », mais inexact.

### Ce que les travaux suivants doivent savoir
- **2-3** :
  - **Après « Créer mon compte »**, mon module dessine `provisoire(vue, g, { nom: 'compte' })` (étape `suite`, `dessinerLeDefi`). Après « Continuer » du bilan d'un joueur inscrit, il dessine `{ nom: 'rejoindre' }`. Il suffit de remplacer ces appels par vos écrans.
  - **`Etat.defi`** : `compte.defi` peut appeler `defiEnCours(c, ctx)` (routes/entree.ts).
  - **Le compte d'un invité** : le lien est déjà lié au joueur provisoire, avec son score du défi. Il ne lui reste aucune ligne `defi_en_cours`.
  - **Rejoindre** : le lien est lié au compte, avec son score. Dans la transaction, après `insererPlace` et `arrivee.noter`, appeler `finirLeDefi(c, joueur)`.
  - **La fusion** (un joueur provisoire retrouvé dans un compte) : relier l'invitation au compte, puis créer pour lui une ligne `defi_en_cours`, avec `faits` égal au nombre de ses réponses d'entrée.
  - **La ligne « Défi de {pseudo} à finir › »** : `ouvrirLeDefi(vue, g)`, puis dessiner `defiInscrit`. Ensuite, `oublierLeDefi()`.
  - **Une session neuve** : `g.rangerJeton(jeton)` existe désormais.
- **2-4** : `POST /api/cercle` devrait refuser un créateur qui n'a pas ses trois réponses d'entrée. C'est le cas du compte du porteur ouvert par `COMPTE_PORTEUR`. Sinon, la première réponse de ses invités échoue (`erreur_serveur` : la réponse de l'invitant manque).
- **2-9** : `GET /api/droits` peut lire `config.responsable` (`RESPONSABLE`). « Effacer mes réponses » : la ligne `defi_en_cours` part avec le joueur.
- **2-10** :
  - la migration prend **0008** ;
  - un lien de relecture serait une sorte nouvelle de lien : `cloison_etat_lien`, `lireLeLien` et `POST /api/lien` sont à étendre.
- **2-11** : l'écran du lien porte `data-ecran="lien"` tant que le lien n'est pas ouvert, et quand le serveur ne répond pas. Le test de 2-11 passe.
- **Le pas-à-pas du porteur** :
  - le réglage `RESPONSABLE` (« Prénom Nom ») doit être saisi avant toute carte en ligne, donc avant qu'il joue dans un cercle de démonstration ;
  - l'outil du lien de créateur se lance chez l'hébergeur : `node outils/lien-createur.ts`.
- **Documents à mettre à jour, qui ne sont pas à moi** :
  - la carte des données (`docs/etape-6/donnees.md`), pour `defi_en_cours` et la fonction (`carte.ts` fait foi) ;
  - DECISIONS-TECHNIQUES 1.17, pour le réglage `RESPONSABLE`.
- **Captures** des écrans, pour juger le rendu : `/tmp/claude-0/-home-user-elenchos/aab25699-b440-58aa-ae88-65e053f9256b/scratchpad/entree-captures/`.

### Décisions antérieures touchées
Aucune décision du porteur n'est modifiée. Le travail applique D-006, D-011, D-061 (point 1), D-065 (point 2) et la règle 15. Il précise trois propositions : CONTRAT 2.3 et 2.4, et la partie 9, point 11.
