<!-- *Recopié par l'orchestrateur.*, recopié mot pour mot par l'orchestrateur (23 décembre 2026). -->

# Deuxième revue de code : D-109, les corrections

## Verdict

**OK avec corrections.** Les sept constats sont traités, et aucune correction ne casse ce que j'ai essayé ; l'iPhone ne change pas. Trois choses restent à faire avant un deuxième joueur dans Chrome :
- stabiliser un test ajouté, qui échoue une fois sur quatre sur cette machine chargée (constat A) ;
- écrire D-113 (constat B) ;
- retoucher deux phrases de C6 (constat C).

Rien ne retient le père seul.

## Ce qui a tourné

Deux copies détachées de `294dbc3`, `/tmp/revue-d109-2` et `/tmp/revue-d109-2b`, retirées à la fin. Toutes les sorties sont dans `(scratchpad de la session) revue-d109-2/`.

| Vérification | Résultat | Fichier |
|---|---|---|
| `tsc` serveur | code 0 | `tsc-serveur.txt` |
| `tsc` interface | code 0 | `tsc-interface.txt` |
| `npm run -s controle` | OK, code 0 | `controle.txt` |
| `npm run -s build` | 201 sur 201 | `build.txt` |
| `tests/interface` | 42 sur 42 | `interface.txt` |
| `tests/navigateur/porte-web.test.ts` seul | 57 sur 57 | `porte-web.txt` |
| Suite navigateur complète, PostgreSQL 16 jetable (port 54994) | 312 sur 312, aucun sauté | `navigateur-complet.txt` |
| Contre-épreuves de l'auteur rejouées (6) | toutes échouent comme annoncé | `contre-epreuve-C1.txt`, `-C4`, `-C5a`, `-C5b`, `-C5c`, `-S1` |
| Les quatre ceintures retirées une par une | aucun test n'échoue à cause d'elles | `contre-epreuve-Z1.txt` à `-Z4.txt` |
| Retrait de mon cru : l'écouteur ne relit plus le stockage | 3 tests échouent, plus le test instable | `contre-epreuve-C5d.txt` |
| `deuxPages` sans `sourdeAuStockage` | 5 tests échouent, tous sur un ordre ou un compte | `contre-epreuve-H.txt` |
| Quatre essais de mon cru, hors dépôt | 4 passent | `sondes.ts.txt`, `sondes-sortie.txt` |
| Le test P2 seul, 8 fois | 2 échecs | `p2-repete.txt`, `sonde-p2-sortie.txt` |
| Le test P2 avec ma correction, 12 fois | 12 passent | `p2-corrige-repete.txt` |

Détail des contre-épreuves de l'auteur :
- **C1**, sans l'effacement du jeton mort : 3 tests échouent.
- **C4**, sans la seconde fermeture : 3 tests échouent.
- **C5a**, sans l'écouteur : 3 tests échouent.
- **C5b**, sans la garde du jeton de la page : 1 test échoue.
- **C5c**, sans le filtre de la clé : 1 test échoue.
- **S1**, sans `memoire.jetons += 1` : 1 test échoue.

La base est arrêtée et son dossier effacé. Rien n'est modifié, commité ni poussé ; la branche est à `294dbc3`, arbre propre.

## Réponses aux questions

### 1. Les sept constats

| Constat | État | Ce qui le montre |
|---|---|---|
| 1. Session disparue lue par l'état | Corrigé | Code, test P3, C6 et C7 ; C1 fait échouer 3 tests |
| 2. La phrase de D-109 point 1 | En partie | C6 écrit la règle et l'écart ; l'entrée de journal reste due (constat B) |
| 3. Gardes sans épreuve | Corrigé, avec une réserve | `memoire.jetons += 1` est prouvée (S1) ; P1, P2 et P5 sont des tests ; P2 est instable (constat A) |
| 4. Seconde fermeture au serveur | Corrigé | C4 fait échouer 3 tests |
| 5. Deux pages visibles | Corrigé | C5a, C5b et C5c échouent comme annoncé |
| 6. Connexion pendant le retrait | Corrigé par écrit | Limite dans C6, dite « vue dans le code, pas jouée » |
| 7. Deux limites | Corrigé par écrit | Deux limites dans C6, deux tests prolongés |

### 2. Ce que les corrections pourraient casser

- **L'iPhone : inchangé.**
  - Dans `oublierJeton`, la lecture du jeton rangé est sous `toutLeNavigateur && gestes.web`.
  - La seconde fermeture est dans le bloc `if (gestes.web)`.
  - `retirerApresDisparition`, `surJetonRetire` et `suivreLaDeconnexion` ne sont atteints que par le navigateur.
  - `client.js` ne gagne qu'un commentaire.
  - Les témoins iPhone passent.
- **Une page sans jeton : ne bouge pas.** La garde `client.jetonActuel() !== null` tient (C5b). Avec le geste, elle ferme bien la session du jeton rangé (test « page qui a perdu son jeton »).
- **Deux pages qui se connectent ensemble : rien de cassé.** Les deux arrivent au jeu, aucune fermeture, aucun retrait (essai B). Le faux serveur donne le même jeton aux deux : l'essai ne distingue donc pas deux sessions.
- **L'événement `storage` déclenché par le jeu lui-même : aucun.** Le navigateur ne le donne pas à la page qui écrit, et la page qui suit ne touche pas au stockage.
- **Une boucle : aucune.** Trois pages visibles, dont deux sur le même jeton, et la session meurt : chacune arrive à l'accueil, puis plus aucune demande au repos (essai A). Deux « Me déconnecter » confirmés en même temps : deux fermetures, zéro session restante, aucune demande au repos (essai D).
- **La seconde `POST /api/deconnexion` : elle ferme la bonne session.** Elle porte le jeton lu juste avant l'effacement, donc celui que le geste efface. `lireJeton` ne rend qu'une valeur à la forme d'un jeton. Si une autre page range un jeton neuf entre la lecture et l'effacement, ce jeton part du stockage sans être fermé par le geste. Sa page le ferme elle-même en suivant.
- **Un jeton dans une adresse ou un journal : non.** Il ne part que dans l'en-tête `Authorization`, par l'option `jeton` d'`appeler`. `controle` passe.

### 3. La règle de C6 et D-109 point 1

**En quoi elle le contredit.** D-109 point 1 dit : « Un événement sans geste […] ne touche jamais à la session vivante d'une autre page : si le navigateur range le jeton d'une autre session, ni ce jeton, ni l'abonnement, ni la marque ne partent. »
- La seconde moitié reste vraie : sans geste, une page n'efface jamais le jeton rangé d'une autre session.
- La première moitié, « jamais », devient fausse. Une page efface son propre jeton mort, celui que range le navigateur. Une autre page, qui tient en mémoire une autre session vivante, la quitte alors et la **ferme au serveur**.
- Depuis `d4fd96c`, cela arrive tout de suite si elle entend l'événement, plus seulement à son retour.
- Le point 2 est touché de la même façon : « Elle reste si le navigateur garde la session d'une autre page » ne vaut que pour le jeton rangé.

**C'est le moindre mal.**
- La page qui suit ne sait pas distinguer un stockage vidé par un geste d'un stockage vidé sans geste. Une marque nouvelle le permettrait, mais elle changerait le texte « Qui, durée, droits ».
- Laisser le jeton mort rangé ramène au premier constat de la première revue : l'autre page joue sans message de 18h, sans le savoir.
- Faire reprendre sa session à l'autre page annulerait aussi un vrai « Me déconnecter », donc la promesse de l'écran.
- Le coût : un joueur renvoyé à l'accueil sans explication, qui se reconnecte par Google. Rien n'est effacé.
- Le cas demande deux connexions séparées, dont la plus récente meurt seule. Pour un joueur seul, c'est très rare ; c'est un raisonnement, pas une mesure.

Le texte de D-113 est plus bas.

### 4. Les quatre ceintures : les garder

Retirées une par une, aucune ne fait échouer un test. Le premier tour de Z1 a montré un échec, qui est le test instable du constat A ; rejoué, 57 sur 57.

- **`o.jeton === undefined`** (`client.js`) : elle tient la promesse écrite de l'option, « un refus ne touche ni à la page, ni au stockage ». Un test d'interface de quelques lignes la prouverait.
- **La remise à zéro de l'abonnement envoyé** : même geste que les trois autres sorties de session. À garder par symétrie.
- **`oublierLaSession({ parcours: true })`** : rien de l'ancien joueur ne reste en mémoire avant le premier toucher. C'est la plus utile des quatre, pour un téléphone prêté.
- **Le `rendre()` immédiat** : `actualiser` redessine dans le même tour, donc aucune image ne sépare les deux. Elle protège « jamais le jeu » si `actualiser` change.

Les commentaires disent honnêtement ce qu'elles sont.

### 5. `sourdeAuStockage` ne cache aucun défaut que j'aie trouvé

Sans l'option, 5 tests échouent. Tous échouent sur une attente d'ordre ou de compte : la page suit avant le retour que le test allait jouer. Aucun ne montre un mauvais comportement.

L'option a deux effets de bord :
- elle rend le test P2 instable (constat A) ;
- le mode réel, où les pages entendent, n'est joué que par trois tests, et jamais dans le cas normal de l'icône et de Chrome sur le même jeton (constat D).

## Constats

**A. Le test P2 est instable.** Gravité : moyenne, pour la suite de tests ; nulle pour le joueur.
- Lieu : `jeu/tests/navigateur/porte-web.test.ts`, ligne 1321, « deux pages qui reviennent ensemble sur un stockage vidé ».
- Vu :
  - seul, il échoue 2 fois sur 8 ;
  - dans le fichier entier, il échoue 2 fois sur 12 (premier tour de Z1, et C5d) ;
  - la charge de la machine était alors entre 15 et 25.
- Cause : l'icône vide le stockage, et le test joue le retour de l'onglet aussitôt. Dans Chromium, l'autre page lit encore l'ancien stockage pendant un court instant. L'onglet, sourd, relit donc l'état avec son jeton vivant et reste dans le jeu (`sonde-p2-sortie.txt`).
- Dans un vrai navigateur, l'événement `storage` arrive ensuite et la page suit ; un joueur met de toute façon bien plus longtemps à changer de page.
- Correction : avant le `Promise.all`, attendre que l'onglet lise le stockage vide.
  ```
  await attendre(async () => (await range(d.onglet.page)) === null);
  ```
  Avec cette ligne, 12 passages sur 12.

**B. D-113 reste à écrire.** Gravité : faible ; c'est le journal qui est en retard, pas le code.
- Lieu : `docs/decisions.md` ; `jeu/CONTRAT.md`, C6, qui dit « le journal la précisera ».
- Correction : l'entrée proposée ci-dessous, après Cohérence. Remplacer ensuite cette phrase de C6 par un renvoi à D-113.

**C. Deux phrases de C6 sont inexactes depuis l'événement `storage`.** Gravité : très faible.
- Lieu : `jeu/CONTRAT.md`, C6.
- Vu :
  - « ou tout de suite si elles sont visibles » : le navigateur donne l'événement à toute page ouverte qu'il n'a pas gelée, visible ou non. Le commentaire de `surJetonRetire` le dit mieux : « quand cette page peut encore l'entendre ».
  - « celle d'une troisième page se ferme à son retour » : ou tout de suite, pour la même raison.
- Correction : écrire « ou tout de suite si elles entendent le changement » aux deux endroits.

**D. Le cas normal n'est pas joué en mode réel.** Gravité : faible.
- Vu : aucun test ne joue l'icône et un onglet sur le même jeton, les deux entendant l'événement, quand la session meurt. Mon essai A le joue et passe.
- Correction : ajouter l'essai A comme test (`sondes.ts.txt`).

**E. Après une session disparue, la page garde son jeton mort en mémoire.** Gravité : très faible ; antérieur à ces commits.
- Lieu : `jeu/public/app.js`, `actualiser`, branche « disparue ».
- Vu (essai A) : à son retour suivant, la page envoie une `POST /api/deconnexion` de plus avec le jeton mort, puis plus rien. D'ici là, ses demandes portent encore ce jeton.
- Correction, facultative : sur la porte web, lâcher le jeton dans `retirerApresDisparition`, là où il est effacé du stockage.

**F. Une course élargie par l'événement, non écrite.** Gravité : très faible ; vue dans le code seulement.
- Vu : une page suit maintenant pendant qu'un de ses propres gestes est en vol. Si « Tout effacer » est en vol quand une autre page se déconnecte, la fermeture peut arriver avant l'effacement. On retombe alors sur le défaut déjà connu : rien n'est effacé, et rien ne le dit.
- Il faut deux gestes dans deux pages au même instant.
- Correction : une ligne dans les limites de C6, à côté du cas « Tout effacer » déjà signalé à Juridique.

## Texte proposé pour D-113

> ### D-113 — Version navigateur : un jeton mort effacé sans geste fait aussi quitter le jeu aux autres pages · Décidé par délégation (D-102 point 1), 23 décembre 2026, renversable
>
> **Précise D-109 point 1.** La phrase « un événement sans geste […] ne touche jamais à la session vivante d'une autre page » ne vaut que pour le jeton rangé : sans geste, une page n'efface jamais le jeton d'une autre session, et ne retire alors ni l'abonnement ni la marque (c'est aussi le sens de « garde » au point 2). En revanche, une page dont la session est morte (un refus `non_connecte`, ou une session que l'état relu ne connaît plus) efface son propre jeton s'il est encore celui que range le navigateur, puis retire l'abonnement et la marque ; toute autre page du jeu quitte alors sa session, même vivante, à son retour au premier plan ou dès qu'elle entend le changement, la ferme au serveur et montre l'accueil. C'est le moindre mal : le navigateur n'a qu'un abonnement, qui part avec le jeton mort ; restée dans le jeu, l'autre page jouerait sans message de 18h sans que rien le dise, alors qu'une connexion par Google rend le jeu et le message, et rien n'est effacé. Le cas demande deux connexions séparées dans le même navigateur, dont la plus récente meurt seule : très rare pour un joueur seul, il rejoint la question ouverte de deux joueurs sur un même téléphone (D-109 point 5), qui ira au porteur si elle se présente. Règle écrite dans `jeu/CONTRAT.md`, C6 ; sources : `rapports/deconnexion-web-revue-code.md` (constats 1 et 2) et la seconde revue de code.

## Limites

- Tout a tourné dans le Chromium préinstallé, plusieurs pages côte à côte. Rien sur un vrai Chrome Android : ni l'événement `storage` entre un onglet et la fenêtre de l'icône, ni les pages gelées.
- Le délai de lecture du stockage entre deux pages (constat A) est observé dans ce Chromium, sous forte charge. Je ne l'ai pas mesuré ailleurs.
- Je n'ai pas rejoué trois contre-épreuves de l'auteur : la M4 et les deux du constat 7.
- Les constats E et F, et les courses de la question 2, viennent de la lecture du code ; seul E est aussi vu en essai.
- Dans l'essai E (un 401 sur « Moi »), `GET /api/moi` est refusé trois fois de suite, puis plus. Je n'ai pas cherché si c'est antérieur.
- La rareté du cas de D-113 est un raisonnement sur la durée des sessions, pas une mesure.
- Node installé : 22.23.5, pour 22.24.0 demandé par `package.json`.
- Je n'ai rien ouvert dans les dossiers « a-ne-pas-ouvrir » ; `controle` lit le lot lui-même.

**Décisions antérieures touchées** : aucune modifiée. D-113 préciserait D-109 points 1 et 2.
