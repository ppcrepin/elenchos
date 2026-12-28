<!-- Deux lectures de l'interface confirmées par Front-end, recopié mot pour mot par l'orchestrateur (28 décembre 2026). -->

# Les premières secondes après 18h : deux lectures de l'interface confirmées par Front-end

Les deux lectures sont vraies. La seconde est plus grave que ce que Back-end a écrit : un refus par `etape_incorrecte` ne fait pas que « ne pas renvoyer », il laisse l'écran de Deviner vide pour le reste de la journée.

Tous les fichiers sont sous `jeu/public/`, sauf mention contraire.

## 1. Lecture d'UX : l'ouverture part seule, vers 18h00:01. VRAI, dans l'application et dans Chrome

**La chaîne, sans aucun geste :**

1. Sur « En attendant », le compte à rebours se met à jour chaque seconde et appelle `aZero` une fois à zéro (`composants.js:538-549`, l'appel à la ligne 542).
2. `aZero` relit l'état, une seule fois par bascule (`ecrans/repondre.js:566-572`, posé à la ligne 594).
3. `actualiser` demande l'état, puis ce que l'écran montre (`app.js:355-400` ; `charger` à la ligne 399).
4. Si l'état dit « jeu », onglet Aujourd'hui, Aujourd'hui est redemandé (`ecrans.js:58`, `ecrans/aujourdhui.js:117-119`).
5. Si l'étape rendue est « deviner », Deviner se dessine (`ecrans/aujourdhui.js:271`).
6. Si la manche n'est pas ouverte, le dessin envoie lui-même `POST /api/deviner/ouvrir` (`ecrans/deviner.js:640-650`, l'envoi à la ligne 649 ; en-tête du fichier, lignes 10-11 ; contrat : `jeu/CONTRAT.md:359`).

**L'heure.** Le zéro est calculé sur l'horloge du serveur, pas sur celle du téléphone (`composants.js:517-520`). Il tombe donc après 18h00:00 du serveur, de 0 à 1 seconde (le battement), plus le temps de trois échanges à la suite (état, Aujourd'hui, ouverture). « Vers 18h00:01 » est juste ; sur un réseau lent, 18h00:02 ou 18h00:03.

**Ce que voit le joueur.** « Révélation à 18h, dans 0 h 01 », puis l'écran d'attente de Deviner, sans mot : en-tête, frise, nom du cercle, une zone vide (`ecrans/deviner.js:651-656`). Puis la première réponse à deviner.

**Dans Chrome (porte web) : même code, même résultat.** Le démarrage du navigateur branche les mêmes relectures (`app.js:741-752`) ; Deviner et le compte à rebours sont les mêmes fichiers. Seul le retour au premier plan diffère : `visibilitychange` au lieu du réveil de l'application (`jeu/web/natif-web.js:514-516`, `app.js:829-831`).

**Quatre conditions, que la phrase d'UX ne dit pas toutes :**

- **Pas de révélation à ouvrir.** Sinon la révélation prend l'écran avant le jeu (`ecran.js:126`). UX l'a dit.
- **Ni « fin du test », ni annonce d'arrivée.** Elles passent aussi avant le jeu (`ecran.js:127-129`). UX ne l'a pas dit. Sans effet sur la conclusion.
- **L'écran allumé à 18h.** Je n'ai trouvé aucun maintien de l'écran allumé dans `jeu/` (recherche de `idleTimer`, `wakeLock`). Si le téléphone se verrouille avant 18h, les minuteries s'arrêtent. L'ouverture part alors au déverrouillage, toujours sans geste dans le jeu (`app.js:695`, `natif.js:251-253`). « Sans qu'il touche rien » est donc vrai si l'écran est encore allumé à 18h, ou dès qu'il le rallume.
- **Le serveur rend « deviner », manche non ouverte.** Cela dépend du serveur, que je n'ai pas lu.

## 2. Lecture de Back-end : l'abandon à 15 s et le refus. VRAI, avec une aggravation

**a. L'abandon à 15 s : vrai.** `client.js:34` (`DELAI_MS = 15000`), coupure à `client.js:167-168`, rendue comme « rien n'est revenu » à `client.js:183-184`.

**Ce que voit le joueur si l'ouverture est abandonnée à 15 s** (`ecrans/deviner.js:250-257`, `316-329`) :

| Moment | À l'écran |
|---|---|
| 0 à 15 s | L'écran d'attente de Deviner, vide, sans mot. |
| 15 à 30 s | Le même, avec « Pas encore envoyé. Garde Elenchos ouvert : il réessaie. » (`textes/commun.js:101`). |
| 30 s | **Renvoi automatique, une seule fois** (`RENVOI_MS`, `ecrans/deviner.js:54` et `328`). L'écran redevient vide. |
| Si le renvoi aboutit | La manche s'affiche. Soit environ 30 s après l'arrivée, au mieux. |
| Si le renvoi est abandonné aussi (45 s) | « Pas encore envoyé. Réessaie quand le réseau revient. » (`textes/commun.js:102`), et **aucun bouton** : l'écran d'attente n'en a pas. |

Après ce second échec, rien ne repart seul. L'ouverture repart au premier dessin qui suit un nouveau chargement d'Aujourd'hui : retour au premier plan, réseau revenu, aller-retour d'onglet (`ecrans/deviner.js:255`, `303-306`, `644-646`). Le joueur qui lit « Réessaie » n'a rien à toucher sur cet écran ; il doit changer d'onglet et revenir, ou quitter et rouvrir.

Aucun bandeau de réseau ne s'ajoute : un geste sans réponse ne change pas l'état du réseau, seul `actualiser` le fait (`app.js:390-392`).

Conséquence pour la construction B de Back-end : sa phrase « mène à "pas envoyé" et au renvoi » est exacte. Une attente côté serveur de plus de 15 s donne, pour le joueur le plus assidu, 15 s de vide puis 15 s de « Pas encore envoyé », un soir sans panne.

**b. Le refus `etape_incorrecte` fait relire sans renvoyer : vrai, et c'est pire.** `ecrans/deviner.js:222-223` (la liste), `284-288` (la relecture).

- La marque « ouverture partie » est posée à la ligne 647. Elle n'est retirée que par `ouvertureRatee` (lignes 255 et 291), que la branche « à relire » n'appelle pas.
- Donc, si Aujourd'hui relu dit encore « manche non ouverte », la condition de la ligne 646 est fausse : rien ne repart. **Ni au retour au premier plan, ni au retour du réseau, ni après un aller-retour d'onglet.**
- Ce que voit le joueur : l'écran d'attente de Deviner, vide, sans mot, sans bouton. Le Cercle et Moi restent accessibles.
- Ce qui le débloque : fermer et rouvrir l'application (la marque est dans la mémoire du script, `ecrans/deviner.js:65`), un changement de session (ligne 143), ou le 18h suivant (la clé porte le jour du serveur, lignes 310-314 et 643).

La conclusion de Back-end tient donc, en plus fort : un refus du serveur pendant le délai n'est pas une protection pour les applications déjà installées. Il bloque Deviner pour la journée.

**c. Deux autres refus, pour mémoire** (`ecrans/deviner.js:278-291`) :

- `manche_fermee` sur une ouverture : l'écran « La manche s'est fermée à 18h… » avec « Continuer ». Phrase fausse dans ce cas.
- Tout autre code (par exemple `trop_de_demandes`) : un message d'erreur dans la ligne d'avis, sans bouton ; l'ouverture repart au prochain chargement d'Aujourd'hui. C'est le seul refus après lequel l'interface réessaie.

## Décisions antérieures touchées

Aucune. D-187 point 9 n'est pas modifié : ses deux appuis côté interface sont confirmés. Le blocage du point 2 b est un constat sur le code existant, pas une proposition ; s'il faut le corriger, c'est une nouvelle fabrication de l'application.

## Limites

- **Lecture seule, rien lancé.** Tout vient du code lu. Aucun des scénarios n'a été joué dans un navigateur ni sur un iPhone. Le blocage du point 2 b mérite un essai avant d'être tenu pour acquis : je n'ai pas cherché de test qui le couvre.
- **Lecture partielle, en 10 minutes.** Je n'ai lu en entier ni `docs/decisions.md`, ni `docs/projet.md`, ni `docs/vision.md`. Lus en entier : `client.js`, `ecran.js`, `ecrans.js`, `ecrans/aujourdhui.js`. Par extraits : `ecrans/deviner.js` (lignes 1-390, 560-747), `app.js`, `composants.js`, `ecrans/repondre.js`, `textes/commun.js` (quatre lignes, par recherche).
- **Je n'ai pas lu le serveur.** En dépendent : ce que rendent l'état et Aujourd'hui à 18h00:00, ce que fait le serveur d'une ouverture dont l'interface a coupé la demande à 15 s, et ce qu'il répond au renvoi.
- **Le verrouillage de l'écran.** L'absence de maintien de l'écran allumé vient d'une recherche de mots, pas d'une lecture du projet iOS. Le comportement des minuteries d'un iPhone verrouillé est ma connaissance du système, pas un fait du dépôt.
- **Fréquence non mesurée.** Combien de joueurs ont le jeu ouvert et l'écran allumé à 18h : inconnu.
- **À tester avec de vraies personnes** : ce que fait un joueur devant « Réessaie quand le réseau revient. » sans bouton.
- Rien ouvert sous `jeu/textes/`, `docs/essai/`, ni les rapports `tension-t-*`. Rien modifié.

Fichiers cités :
- jeu/public/client.js
- jeu/public/app.js
- jeu/public/ecran.js
- jeu/public/ecrans.js
- jeu/public/composants.js
- jeu/public/natif.js
- jeu/public/ecrans/aujourdhui.js
- jeu/public/ecrans/deviner.js
- jeu/public/ecrans/repondre.js
- jeu/public/textes/commun.js
- jeu/web/natif-web.js
- jeu/CONTRAT.md
- docs/etape-6/rapports/depart-en-journee-18h-pile-ux.md
- docs/etape-6/rapports/depart-en-journee-seconde-revue-corrigee.md
