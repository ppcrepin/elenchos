# Lot 7 écrans, phase 15 : ce qui est construit

*Recopié par l'orchestrateur, d'après le rapport du lot 7 écrans du 24 décembre 2026. Travaux en cours, non relus.*

Copie `(copie du lot 7 écrans)`, branche `lot-7-ecrans`, au-dessus de `18cf883`. Rien n'est poussé, rien n'est fusionné, aucun commit n'est réécrit. Je n'ai touché ni `(copie de l’intégration 3)` ni `(copie du lot de la barre)`.

## Le commit

| Commit | Sujet |
|---|---|
| `6e461ac` | La liste des cercles vide dit « Tu n'es plus dans aucun cercle. », avec « Continuer » ; le titre reste visible sous le bandeau ; les tests |

Un seul commit, parce que les points 1 à 3 forment un seul sujet : l'avis d'UX sur la liste vide.

| Fichier | Lignes ajoutées | Lignes retirées |
|---|---|---|
| `jeu/public/ecrans/cercles.js` | 27 | 18 |
| `jeu/public/textes/cercles.js` | 5 | 0 |
| `jeu/tests/navigateur/reglages.test.ts` | 58 | 12 |

## 1. Le texte de la liste vide

**L'écran.** Quand la liste des cercles revient vide, l'écran montre :
- le titre « Tu n’es plus dans aucun cercle. », avec l'apostrophe typographique ;
- le bouton « Continuer ».

**La phrase.** C'est un texte nouveau, `CERCLES.nommer.plusAucunCercle`, rangé dans `jeu/public/textes/cercles.js`, juste après `apresQuitter`, dont il reprend les premiers mots. Son commentaire renvoie à l'avis d'UX du 24 décembre 2026, avec le chemin du fichier.

**Le bouton.** C'est le libellé qui existait déjà, `commun.boutons.continuer`. Je n'en ai pas créé de second.

**Le geste ne change pas.** Le bouton appelle toujours `g.actualiser()`.

**Le code.** Dans `cercles.js`, la panne n'est plus une simple phrase. Elle porte trois choses :
- sa phrase ;
- le libellé de son bouton ;
- `systeme` : vrai pour une panne du système, faux pour la liste vide.

`noterLaPanne('plus_de_cercle')` note la liste vide. `plus_de_cercle` est un code propre à ce module, que le serveur n'envoie jamais ; le commentaire de `noterLaPanne` le dit. `enPanne` reçoit la panne entière.

**Les autres pannes** gardent leurs phrases (« Elenchos ne répond pas… », « Elenchos reçoit trop de demandes… ») et « Réessayer ».

## 2. Le titre reste visible sous le bandeau du réseau

`cache-a-l-oeil` ne se pose plus sur le titre que pour une panne du système. Pour la liste vide, le titre reste visible : le bandeau ne dit pas la même chose. Pour les vraies pannes, rien ne change.

## 3. Les tests

Ils sont dans `reglages.test.ts`.

**Les trois tests de la liste vide, mis à jour :**
- **Famille à l'écran, une relecture dont la liste revient vide.**
  - On voit la phrase, puis « Continuer ». La main est sur le titre. Le titre n'est pas caché, et « Réessayer » n'apparaît pas.
  - Aucune relecture de l'état ne part avant « Continuer », et une seule après.
  - L'état relu mène à « nommer un cercle ».
- **« Tes cercles » ouverte, la même relecture.** On voit la phrase, avec la main sur le titre et « Continuer », mais pas la feuille.
- **Famille à l'écran, la dernière lecture en échec, puis la liste ancienne vide.** Famille reste, et aucun « Continuer » n'apparaît. Une vérification est ajoutée pour ce dernier point.

**Les deux tests nouveaux :**
- **La liste vide, puis le réseau perdu.** Le test coupe le réseau du navigateur, ce qui déclenche l'événement `offline`. Le bandeau apparaît. La phrase reste visible, avec « Continuer ».
- **Une vraie panne.** Le joueur choisit Amis, et la lecture est coupée. L'écran montre « Elenchos ne répond pas pour l'instant. Réessaie dans quelques minutes. » et « Réessayer », sans « Continuer ». Sous le bandeau, ce titre est caché à l'œil.

**Les contre-épreuves.** Elles portent sur les 21 tests de Le Cercle de `reglages.test.ts` : les lectures croisées, la liste vide, les deux nouveaux, et le test plus ancien du cercle choisi en échec. Après chaque variante, `cmp` a confirmé que `cercles.js` était rendu identique.

| Variante de `cercles.js` | Ce qui tombe |
|---|---|
| Témoin, sans changement | Rien : 21 sur 21 |
| Le fichier de la phase 14 (`18cf883`) | La relecture seule, « Tes cercles » ouverte, le réseau perdu |
| La liste vide notée en panne du système | Les trois mêmes |
| « Réessayer » pour la liste vide | Les trois mêmes |
| Le titre toujours caché sous le bandeau | Le réseau perdu |
| Le titre jamais caché sous le bandeau | La vraie panne, et le test ancien du cercle choisi en échec |
| « Continuer » pour une panne du système | La vraie panne, et six tests plus anciens qui touchent « Réessayer » |
| La main pas rendue au titre de la panne | « Tes cercles » ouverte, la vraie panne, le test ancien du cercle choisi en échec |
| Le bouton qui relit Le Cercle sans l'état | La relecture seule, le test ancien du cercle choisi en échec |

Une précision sur la main :
- sans la ligne qui rend la main au titre, le test de la relecture seule passe quand même. Avant la liste vide, la main était déjà sur le titre de Famille, et l'application la rend au nouveau titre ;
- c'est le test « Tes cercles » ouverte qui prouve la règle : la main y part de la feuille.

## 4. Les deux captures

Elles sont dans `(scratchpad de la session) lot7e-captures-phase15/` :
- `liste-vide-375x667-clair.png` ;
- `liste-vide-375x667-sombre.png`.

**Ce qu'elles montrent.** Chaque image fait 375 × 667 pixels (densité 1). On y voit le titre sur deux lignes en haut, « Continuer » au-dessus de la barre des onglets, et rien d'autre. Je les ai regardées : le texte est lisible dans les deux thèmes.

**Rien ne défile (D-112).** Pour chaque thème, j'ai mesuré :
- la fenêtre : 375 × 667 ;
- le corps de l'écran : il ne dépasse pas sa hauteur (0) ;
- la page : elle ne défile pas (0) ;
- la vérification d'écran du harnais : aucun défaut.

Le thème sombre est bien actif : le navigateur dit « sombre », et le fond est sombre.

Le fichier jetable qui a pris les captures est effacé. Il n'a jamais été commité.

## Les vérifications de fin

Toutes au premier plan.

| Vérification | Résultat |
|---|---|
| tsc du serveur, tsc de l'interface | 0 et 0 |
| Le contrôle, sorti dans un fichier, puis lu | 0 ; « Contrôle : OK » |
| build | 181 sur 181 |
| Interface | 47 sur 47 |
| Navigateur, première part, avec les variables de la base | 245 sur 245 (242 s) |
| Navigateur, seconde part, avec les variables de la base | 330 sur 330 (256 s) |

Le navigateur compte 575 tests : les 573 de la phase 14, plus les deux nouveaux.

La base jetable du port 55114 n'a servi qu'au navigateur : la première part contient le test de bout en bout, qui l'exige. Elle est arrêtée, son dossier est effacé, et le port est libre. Le socle n'est pas rejoué, comme demandé : rien ne touche le serveur.

Migration : non.

## Limites

- **« Continuer » peut ne mener nulle part.** UX le signale : si l'état relu dit encore « jeu » et que la liste revient encore vide, le joueur revoit le même écran. Ce n'est pas une boucle : une seule relecture part par toucher. Je n'ai aucune mesure de la fréquence de ce cas.
- **La sortie vers « nommer un cercle » est jouée avec un état que le test fabrique.** Ni le vrai serveur ni deux appareils ne l'ont jouée.
- **Le réseau perdu est joué par l'événement `offline` seul.** Un autre chemin existe : « Continuer » touché quand le serveur ne répond plus. L'état relu échoue alors, puis la lecture de la liste aussi. La panne du système remplace la phrase, et son titre se cache sous le bandeau. Je l'ai lu dans le code, sans le jouer ; ce comportement me paraît juste, puisque le système ne répond vraiment plus.
- **La stabilité est peu éprouvée.** Les deux tests nouveaux ont réussi à chaque passage sur le code corrigé, une dizaine de fois en contre-épreuve et en série. Ils n'ont pas tourné plusieurs à la fois.
- **Le registre des mots n'est pas à jour.** UX demande d'inscrire le texte nouveau « là où le projet tient ses mots ». Il est dans `jeu/public/textes/cercles.js`. Si un document de `docs/` tient aussi la liste des mots, il reste à mettre à jour : je n'ai pas ouvert `docs/`.
- **Une remarque hors du sujet, sur le harnais.** `TAILLES.iphoneSE` (`tests/navigateur/harnais.ts`) prend l'« iPhone SE » de Playwright. Son commentaire dit 375 × 667, mais j'ai mesuré une fenêtre de 320 × 568 : c'est la première génération. Les tests qui emploient cette taille tournent donc sur un écran plus étroit que celui qu'annonce le commentaire. Pour les captures, j'ai fixé la fenêtre à 375 × 667, comme le fait `cercle-vu.test.ts`. Je n'ai rien changé au harnais.
- **Rien sur un vrai téléphone.** Pas de passe WebKit, et VoiceOver n'a pas été écouté.
- **Les remarques 2 à 5 de la revue de la phase 14** ne sont pas traitées : la consigne ne les demandait pas, et la revue n'en demandait aucune correction.
