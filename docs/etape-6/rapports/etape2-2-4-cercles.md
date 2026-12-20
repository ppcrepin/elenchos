## Rapport 2-4 : les cercles, l'invitation, l'annonce d'arrivée, le miroir

**État.** Le travail 2-4 est construit, côté serveur et côté écrans, avec ses tests. Toute la vérification demandée passe : 475 tests sur 475. Je n'ai rien commité. Une autre session a déjà inclus mes fichiers dans ses commits f370404 et 09754e4, avec la mention « travaux en cours, non relus ».

### Ce qui est fait, fichier par fichier

**Mes fichiers**
- **`jeu/src/serveur/routes/cercles.ts`**
  - Les 7 routes : `GET /api/cercles`, `POST /api/cercle`, `POST /api/cercle/voir`, `POST /api/inviter/voir`, `POST /api/inviter`, `GET /api/miroir`, `POST /api/miroir/parier`.
  - Les parties fournies aux autres modules :
    - `annonces`, pour `GET /api/etat` : le texte avec le score, et `aDeviner` ;
    - `journee`, pour `GET /api/aujourdhui` : le bandeau `cercle_incomplet` et « Tu as rejoint {nom}. » ;
    - `vu` : les objets `arrivee` et `cercle_lance` ; et `annonces`, qui efface les scores du défi.
  - L'accroche pour 2-3, `arrivee.noter` puis `arrivee.envoyer` : elle décide si l'arrivée s'annonce, prépare le miroir, et envoie le message `MESSAGES_ARRIVEE`, sans le score.
  - Des aides réutilisables : `maPlace`, `trioDEntree`, `insererPlace`, `candidatsRond`, `rondLibre`, `normaliserNom`, `texteAnnonce`.
  - Les textes sont lus par les fonctions de 2-1 (`textes.ts`) : une seule source pour l'ordre des raisons et la typographie des titres.
- **`jeu/src/base/migrations/0006-miroir.sql`** (nouvelle) :
  - la table `miroir` garde seulement combien de textes le créateur a devinés et combien il en a trouvés, jamais ses paris ;
  - un déclencheur l'efface avec le score du défi : à la lecture de l'annonce, au ménage à 7 jours, au départ ou à l'effacement de l'invité ;
  - les règles de cloisonnement suivent celles des autres tables.
- **`jeu/public/ecrans/cercles.js`** :
  - les écrans 5.1, 5.6, 4.2 (version de l'étape 2), 1.15, 5.13, 1.14 (feuille de partage, et le message copié s'il n'y en a pas), 1.10, puis 1.11 jusqu'au bilan ;
  - trois fonctions pour Aujourd'hui : `ouvrirInviter`, `bandeauArrivee`, `bandeauIncomplet`.
- **`jeu/public/textes/cercles.js`** : les mots ajoutés, voir la liste plus bas.
- **Tests** :
  - `jeu/tests/socle/cercles.test.ts` : 17 tests sur une base d'essai, dont la ligne rouge (un membre d'un autre cercle ne reçoit rien) pour chaque route, et le traceur ;
  - `jeu/tests/navigateur/cercles.test.ts` : 15 tests dans Chromium, aux tailles iPhone 15 et iPhone SE, en clair, en sombre et en palette du soir.

**Fichiers communs touchés, chaque fois au plus petit**
- `src/base/carte.ts` (la table `miroir`), `src/base/roles.ts` (ses droits), `src/base/LISEZMOI.md` (la migration 0006 notée).
- **Numéro de migration** : j'ai pris **0006**, que le plan réservait à la marque « démonstration » de 2-10. 2-10 prend donc **0007**. Le plan ne prévoyait aucun endroit où garder le miroir, et sans table il ne peut pas fonctionner.
- `src/serveur/routes/commun.ts` : `cleReponses` et `adressePublique` ajoutés à `config`, plus un `envoyeur?` facultatif.
- `src/serveur/principal.ts` : passe l'`envoyeur` aux routes.
- `public/ecrans.js` : une ligne, pour charger l'onglet Le Cercle.
- `tests/socle/serveur-http.test.ts` : `POST /api/vu` est maintenant montée. Dans le test des routes pas encore construites, je l'ai remplacée par `POST /api/fiche`.
- `contrat.ts` et `journal.ts` : non touchés.

### Résultats exacts des tests
- `npx tsc -p tsconfig.json` : OK. `npx tsc -p tsconfig.interface.json` : OK.
- `npm run -s controle` : OK, code de sortie 0. Il affiche « lot-test.json (provisoire) : ÉCHEC, 19 constats bloquants » : c'est le lot de 2-1 et de Contenu, sans effet sur le contrôle du code.
- `npm test`, avec `IGNORER_HORAIRES=oui` (dimanche) : **475 sur 475, 0 échec**.
- La passe WebKit n'a pas tourné (elle demande macOS).

### Les `A_ECRIRE` restants
- `cercles.nommer.nomRefuse` : le nom de cercle refusé.
- `cercles.inviter.complet` : le cercle est complet, plus aucun lien ne part.
- `cercles.inviter.copie` : pas de feuille de partage, le message a été copié.
- `cercles.nommer.apresQuitter` : étape 3, quand « Quitter » existera.
- `cercles.inviter.demonstration` : pour 2-10.
- J'utilise aussi `commun.boutons.fermer` (voile de la feuille 5.6), qui est à 2-0.
- Ajouté, pris tel quel de la maquette validée 1.12 : « Tu as rejoint {nom}. ».
- À regarder par UX : à zéro, la phrase validée donne « … a trouvé 0 de tes 3 réponses. ».

### Lectures tranchées en construisant, à faire relire
1. **L'annonce part pour le 2e et le 3e membre**, jamais à partir du 4e. C'est la lettre de CONTRAT 2.7 (« un cercle de moins de trois membres »), et le second texte de `MESSAGES_ARRIVEE` ne servirait sinon jamais. Or `produit.md` dit « dès trois membres, il ne reste que le message de 18h » : à confirmer par Game design et UX.
2. Elle va à **l'invitant**, puisque le score porte sur ses réponses, et pas forcément au créateur. Un message coupé dans les Réglages coupe aussi ce message.
3. « Vous êtes trois : le cercle est lancé. » ne s'affiche qu'à trois membres exactement : jamais une phrase fausse.
4. **Le numéro d'un cercle est `cercle.id`.** `contrat.ts` dit « jamais l'identifiant du cercle en base », mais la base n'a pas d'autre numéro. À trancher par le gardien du contrat ; `maPlace` est le seul endroit qui le lit.
5. Renvoyer `POST /api/cercle` avec le même nom rend le même cercle, sans doublon (CONTRAT 1.7).
6. À l'étape 2, les barres, les tempéraments et les titres passés sont rendus vides, comme le plan le propose.

### Ce que 2-3 doit savoir
- **Dans la transaction d'entrée d'un invité**, au nom de l'invité, une fois le lien lié et le score posé par 2-2 :
  1. `insererPlace(c, { cercle, joueur, pseudo, createur: false })`. Avant d'entrer, l'invité ne voit pas les ronds des membres (P-25) : la fonction essaie les ronds dans l'ordre, et la base refuse celui qui est pris. Les codes EL001, EL002 et EL003 remontent tels quels, pour `cercle_complet`, `trois_cercles` et `pseudo_pris`.
  2. `cercles.arrivee.noter(c, ctx, { invitation, membre })`.
  3. Après la transaction : `void cercles.arrivee.envoyer(annonce, maintenant)`.
- **Même chose pour Rejoindre.** Le pseudo doit être définitif avant `noter`, car il part dans le message.
- **Le câblage** : il faut passer `cercles.arrivee` à `creerCompte` dans `routes.ts` (fichier de 2-0). `d.envoyeur` est disponible.
- **Sans `score_entree` écrit par 2-2, aucune annonce ni aucun miroir.**
- Le jeton d'un lien se hache par `empreinte(secretSession, 'jeton-invitation', jeton)` : c'est aussi à 2-2 pour `POST /api/lien`.

### Ce que 2-5 doit savoir
- Le Cercle envoie `POST /api/geste { geste: 'cercle_pendant_deviner' }` à chacun de ses chargements. Le serveur ne doit compter que si une manche est ouverte et pas encore validée.
- `IdCercle` = `cercle.id`, `IdMembre` = `membre.id` ; les membres sont rangés par `arrive_le`. À l'étape 2, « actif » veut dire « membre » : la pause et le sommeil viennent avec 2-13.
- Ma partie `journee` est construite : Aujourd'hui sera servi dès que les parties de 2-5, 2-6 et 2-7 le seront.
- Les écrans d'Aujourd'hui (2-5, 2-6) placent `bandeauArrivee` et `bandeauIncomplet`. « Inviter un proche » (1.13, 5.10) appelle `ouvrirInviter(g, null, 'aujourdhui')`.

### Pour les autres travaux
- **2-10** : sa migration prend le n° 0007. Le refus `introuvable` de `POST /api/inviter` sur un cercle de démonstration est à ajouter dans `cercles.ts`.
- **2-7** :
  - un titre doit être rangé sous le jour de jeu à la fin duquel il s'annonce (`fenetreDesTitres`) ;
  - la surprise de la semaine doit mener à la fiche, qui n'existe pas encore ;
  - les mots « Texte suivant » et le bilan du miroir sont pris dans `textes/entree.js`.
- **2-11** :
  - prouver sur l'iPhone que la feuille de partage (`navigator.share` dans l'application) fonctionne, ou bien ajouter un partage natif ;
  - prouver aussi l'arrivée réelle du message d'arrivée.
- **Juridique** relit toujours `MESSAGES_ARRIVEE`, inchangé.

Les captures d'écran prises pour juger le rendu sont dans `/tmp/claude-0/-home-user-elenchos/aab25699-b440-58aa-ae88-65e053f9256b/scratchpad/frontend-captures/`.