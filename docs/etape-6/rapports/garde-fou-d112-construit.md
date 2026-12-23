<!-- *Recopié par l'orchestrateur.*, recopié mot pour mot par l'orchestrateur (23 décembre 2026). -->

# Le garde-fou de D-112 : construit

**En bref.** La règle et le test d'acceptation sont faits. Le garde-fou mesure 54 états d'écran à quatre tailles, soit 206 mesures, et passe au vert. Les mesures sont reproductibles d'un passage à l'autre. Un commit, rien de poussé.

Deux points à trancher avant l'intégration :
- **la taille de l'iPhone SE**, qui fera échouer 29 tests le jour où on la corrige ;
- **la marge de 24 px**, qui ne suffira plus quand le bloc A arrivera.

## Ce qui est fait

- **La règle**, dans `jeu/tests/navigateur/verifier-ecran.js`.
  - En 375 × 667, ni `section.ecran > .corps` ni `.feuille-defile` ne défilent, à 1 px près.
  - Le message donne le nom de l'écran et ses pixels cachés. Exemple : `défilement : « en_attendant » cache 71 px sous le pli (.corps : 654 px pour 583 visibles)`.
- **La mesure dans la page** : `jeu/tests/navigateur/mesurer-defilement.js` (fichier neuf, vérifié par `tsconfig.interface.json`).
- **Le test d'acceptation** : `jeu/tests/navigateur/sans-defilement.test.ts`.
  - Il couvre les écrans du tableau de la partie 2 de l'audit, à quatre tailles :
    - l'iPhone SE (375 × 667, barre d'état de 20 px) ;
    - Chrome en 375 × 667 ;
    - l'iPhone 15 (393 × 852, zones sûres de 59 et 34 px) ;
    - Android en 360 × 780.
  - Les données sont inventées : titre de 52 signes, lignes de 85 à 87, raisons de 67 à 72. Un test vérifie ces longueurs.
  - Chaque budget garde une marge de 24 px pour une ligne d'avis.
  - Chaque scène vérifie aussi :
    - que la fenêtre a bien la taille voulue et que les zones sûres sont posées ;
    - aucune erreur de page ;
    - que la règle de `verifier-ecran.js` donne le même résultat que la mesure ;
    - qu'aucune zone ne perd son défilement de secours (`overflow-y`).
  - `ECARTS_CONNUS` compte 67 lignes, chacune avec son écran, sa taille et ses pixels.
    - Le test échoue si un écran dépasse plus que sa ligne ne le permet, si un écran absent de la liste dépasse, ou si un écran de la liste tient désormais (la liste ne peut que rétrécir).
  - `EXCEPTIONS` contient les deux cas de la partie 3.7 : « Qui, durée, droits » (`03-defi-droits`, `73-droits`) et le texte agrandi. Chacun a sa raison et `valideeParLePorteur: false`. Leurs écrans sont mesurés, jamais jugés.
  - Le cas de la marge : « Et Thomas ? » sur l'iPhone SE, puis « Voir sa réponse » échoue, avec deux pannes (erreur du serveur, pas de réponse).
  - L'en-tête dit en 5 lignes comment un lot ajoute un écran.
- **Écart avec l'audit.** L'audit dit l'annonce d'arrivée (`64-annonce`) et le miroir (`65-miroir`) propres à l'iPhone. Je les mesure aussi dans Chrome : un proche dans Chrome invite, et le serveur lui sert les annonces (`src/serveur/routes/etat.ts`).
  - D'où une ligne de plus : `65-miroir` dans Chrome 375, 42 px.
- **Deux instabilités trouvées et corrigées dans mon test.**
  - **La règle de chargement de la page.** `page.waitForFunction` avec une condition écrite en texte se fait refuser par la page dès qu'elle est lente. Ça faisait échouer le cas de la marge dans la suite complète. Je l'ai remplacé par une attente menée depuis le test.
  - **Un visage perdu.** Un visage touché pendant l'envoi du précédent est ignoré, sans erreur. Ça a faussé une mesure une fois (`31-deviner-poses` sur Android : 675 au lieu de 727). La scène attend maintenant que chaque visage soit posé.

## Le commit

`c8bfd78` « Le garde-fou de D-112 : aucun écran ne défile en 375 × 667 », dans la copie de travail seulement.
- Il contient 5 fichiers : `harnais.ts`, `porte-web.test.ts`, `verifier-ecran.js`, `mesurer-defilement.js`, `sans-defilement.test.ts`.
- `jeu/node_modules`, un lien symbolique que git ne fait pas ignorer, n'y est pas.

## Les vérifications

| Vérification | Résultat |
|---|---|
| `tsc -p tsconfig.json` et `tsc -p tsconfig.interface.json` | OK |
| `npm run -s controle` | OK (`…/scratchpad/garde-fou/controle-final.txt`) |
| `npm run -s build` | 179 sur 179 |
| Toute la suite navigateur, base jetable sur le port 55109, avant les deux corrections ci-dessus | 498 tests : 496 passent, 2 échouent. Ce sont les deux pannes du cas de la marge, le refus de la page. Corrigé. |
| État final : le garde-fou avec `pages.test.ts`, `porte-web.test.ts` et `barre-onglets.test.ts`, en parallèle | 264 sur 264. Le garde-fou seul : 212 tests, 67 lignes retirées une à une, 67 écrans nommés |
| Reproductibilité | Trois passages donnent des mesures identiques (202 ou 206 mesures communes). Le seul écart était le visage perdu, corrigé |

La base jetable est arrêtée et son dossier supprimé.

## Les contre-épreuves

Les sorties sont dans `(scratchpad de la session) garde-fou/`.

1. **200 px ajoutés à un écran qui tient** (`26-attente`). Le test échoue et le nomme : « dépasse son budget de 95 px et n'est pas dans ECARTS_CONNUS : cache 71 px… » sur l'iPhone SE, 75 px dans Chrome 375. L'iPhone 15 et Android tiennent encore. Cette contre-épreuve reste dans le test (`contre-epreuve-200px.txt`).
2. **Une ligne retirée d'ECARTS_CONNUS** (`30-deviner`, iPhone SE). Le test échoue : « dépasse son budget de 237 px et n'est pas dans ECARTS_CONNUS » (`contre-epreuve-ligne-retiree.txt`). Le test permanent retire chacune des 67 lignes, une à une.
3. **Une ligne trop petite**, puis une ligne en trop. Le test échoue avec « ECARTS_CONNUS en permet 200 », puis « tient désormais son budget (115 px de reste) : retire sa ligne » (`contre-epreuve-plus-et-tient.txt`).
4. **Sans mes changements** (`harnais.ts` et `verifier-ecran.js` d'avant) :
   - le garde-fou échoue à 3 tailles sur 4 : la règle n'est pas d'accord avec la mesure, et le harnais refuse `ecran` dans Chrome ;
   - le test neuf de `porte-web` échoue (`sans-mes-changements*.txt`).
5. **La marge.** Le cas passe aujourd'hui. Avec la règle du bloc A injectée, il échoue (voir « À trancher »).

## La taille de l'iPhone SE (le défaut que vous avez signalé)

- **Fait.**
  - `iphoneSE3: devices['iPhone SE (3rd gen)']` est ajouté, et le garde-fou s'en sert.
  - `iphoneSE` n'est pas changé. Seul son commentaire l'est, mot pour mot comme demandé.
- **Aucun de mes chiffres n'a été pris en 320 × 568.**
  - En mode application, `ecran` remplaçait déjà la fenêtre et l'écran (`harnais.ts`, `ouvrirPage`).
  - Chaque scène vérifie maintenant `innerWidth` et `innerHeight`.
  - Les mesures prises avec `iphoneSE` plus `ecran` et celles prises avec `iphoneSE3` sont identiques, 202 sur 202.
  - Seule l'identité du navigateur diffère entre les deux profils (iOS 10.3 contre iOS 18.5), et `public/` ne la lit pas.
- **Prévision pour l'intégration.** J'ai fait un essai, puis tout remis en place. Avec `iphoneSE` en 375 × 667, 30 des 215 tests qui l'utilisent échouent.
  - **29 échecs viennent de ma règle.** Ces tests appellent `verifierEcran` sur des écrans qui défilent aujourd'hui :
    - repondre : 7 ;
    - deviner : 5 ;
    - revelation_vote : 4 ;
    - entree_texte : 4 ;
    - reglages : 3 ;
    - entree_carte : 2 ;
    - moi, miroir, en_attendant, compte : 1 chacun.
  - **1 échec n'a rien à voir.** Un délai dépassé dans `entree.test.ts`, « le joueur inscrit : ni carte… », un test qui tourne à la taille par défaut. Il passe seul.
  - La liste est dans `(scratchpad de la session) garde-fou/essai-se3-liste.txt`.
  - Aujourd'hui, ma règle ne joue donc que dans le garde-fou et dans les outils de captures, qui ouvrent en 375 × 667.
- **Ce que l'essai révèle en plus.**
  - Deux des 29 échecs viennent de la feuille « Qui, durée, droits » (6 550 px cachés). C'est l'exception de la partie 3.7, mais la règle de `verifierEcran` ne lit pas `EXCEPTIONS`.
  - Trois états hors du tableau de l'audit défilent en 375 × 667. Le garde-fou ne les couvre pas :
    - Moi avec huit curseurs : 31 px ;
    - Compte, « Code envoyé à … » : 39 px ;
    - un état plus avancé du miroir : 18 px.

## À trancher

- **Quand passer `iphoneSE` en 375 × 667.**
  - Si c'est avant que les lots d'écrans soient fusionnés, 29 tests échouent.
  - Je recommande de faire le changement avec les lots d'écrans. Il faudra aussi que la règle sache ignorer la feuille « Qui, durée, droits » si l'exception est validée.
- **La marge de 24 px (partie 3.6).** Aujourd'hui, elle tient seulement parce que la ligne d'avis vide garde sa place (21 px).
  - « Ça n'a pas marché » ne prend rien au corps de l'écran. « Pas encore envoyé », sur deux lignes, prend 21 px.
  - J'ai injecté la règle du bloc A (`.avis-ligne:empty` sorti du flux) pour essayer. Les deux lignes prennent alors 29 et 50 px, et le cas échoue.
  - Trois remèdes possibles :
    - garder la place pour `.bas .avis-ligne` ;
    - porter la marge à environ 50 px ;
    - raccourcir le message, ce qui relève de l'UX.

## Lignes des fichiers partagés, à fusionner

`jeu/tests/navigateur/harnais.ts`, +11 / −6 :
- **l. 56-59** : le commentaire d'`iphoneSE` (« iPhone SE de première génération, 320 × 568 : plus petit que le plancher de D-112, il peut défiler en secours ») et l'ajout de `iphoneSE3: devices['iPhone SE (3rd gen)']` avec son commentaire ;
- **l. 99-105** : les commentaires de `ecran` (corrigé : il vaut aussi pour Chrome, et les tests s'en servent) et de `echelle` (« Vaut aussi avec `porte: 'web'` ») ;
- **l. 228** : `const HORS_PORTE_WEB = ['remplacer'] as const;` (avant : `['remplacer', 'ecran', 'echelle']`) ;
- **l. 485-486**, dans `ouvrirPorteWeb`, après la ligne `userAgent` :
  - `if (o.ecran) { appareil.viewport = o.ecran; appareil.screen = o.ecran; }`
  - `if (o.echelle !== undefined) appareil.deviceScaleFactor = o.echelle;`

Le risque de conflit avec `sourdeAuStockage` est faible : seul le voisinage textuel dans `OptionsPage` et dans `ouvrirPorteWeb` peut se chevaucher.

`porte-web.test.ts` a aussi changé. Ce n'est pas un fichier partagé, mais mon changement du harnais faisait échouer son test du constat 4 :
- l'en-tête est mis à jour ;
- la liste des options refusées ne contient plus que `remplacer` ;
- un test neuf vérifie que Chrome prend `ecran` et `echelle` (375 × 667, densité 2).

## Contrat, textes

- **`CONTRAT.md`** : aucun changement.
- **`DECISIONS-TECHNIQUES.md`** : une ligne proposée pour la partie 1.11 : « **Le garde-fou de D-112** (`tests/navigateur/sans-defilement.test.ts`) : aucun écran ne défile en 375 × 667 ; `ECARTS_CONNUS` ne fait que rétrécir ».
- **Aucun `A_ECRIRE`** : je n'ai mis aucun mot à l'écran.

## Limites

- **Chromium seulement.** La passe WebKit ne rejoue que `pages.test.ts`.
- **Longueurs.** Ce sont celles des mesures de l'audit, sous les maximums du format (60, 90 et 110 signes). Les pseudos (24 signes) et les noms de cercle (40) ne sont pas testés au maximum.
- **Écrans qui rétrécissent.** Un écran qui rétrécit sans tenir passe sans que sa ligne baisse (par exemple 156 px permis, 104 mesurés). Seul un écran qui tient force le retrait de sa ligne. C'est conforme au brief.
- **Le texte agrandi** n'a pas d'écran mesuré. Seul le défilement de secours est vérifié partout.
- **Les outils de captures** (`captures-premier-jour.ts`, `captures-curseurs.ts`, `captures-moi.ts`) signaleront désormais « défilement » en 375 × 667. Moi tient, donc `captures-moi.ts` ne s'arrête pas.
- **Durée** : 3 à 5 minutes pour le garde-fou seul.
- **Un risque ailleurs.** `barre-onglets.test.ts` (ligne 79) attend lui aussi avec une condition écrite en texte, comme celle qui m'a fait échouer. Il pourrait échouer de même quand la machine est chargée. Ce n'est pas mon fichier, et il a passé à chaque fois.
- **Un fichier laissé par erreur : `/porte-web-final.txt`.** Une de mes commandes a écrit une ligne à la racine de la machine. La protection de l'outil a refusé que je le supprime. Il faut l'effacer à la main.

## Décisions touchées

- **D-112 appliquée** :
  - point 1 : rien ne défile en 375 × 667 ;
  - point 2 : un écran qui dépasse se resserre, jamais d'ajout à la liste ;
  - point 3 : le défilement de secours est vérifié, et les exceptions attendent le porteur.
- **Audit, partie 3.6** : la marge de 24 px est mise en question par le bloc A (voir « À trancher »).
- **Audit, partie 3.7** : les deux exceptions sont inscrites, pas validées.
