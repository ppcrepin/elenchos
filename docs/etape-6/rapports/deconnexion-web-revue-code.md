<!-- *Recopié par l'orchestrateur.*, recopié mot pour mot par l'orchestrateur (23 décembre 2026). -->

# Revue de code : D-109 construite

## Verdict

**OK avec corrections.** Le commit `d80f6d8` fait ce que D-109 point 3 demande, et l'iPhone ne change pas. Aucune correction ne bloque le père seul. Deux sont à faire avant un deuxième joueur dans Chrome : le constat 1 (un chemin sans message de 18h, non écrit dans C6) et le constat 2 (la phrase de D-109 que la limite 1 contredit).

## Ce qui a tourné

Copie détachée de `d80f6d8` dans `/tmp/revue-d109`, retirée à la fin. Sorties dans `/tmp/claude-0/-home-user-elenchos/aab25699-b440-58aa-ae88-65e053f9256b/scratchpad/revue-d109/`.

| Vérification | Résultat | Fichier |
|---|---|---|
| `tsc` serveur | code 0 | `tsc-serveur.txt` |
| `tsc` interface | code 0 | `tsc-interface.txt` |
| `npm run -s controle` | OK, code 0 | `controle.txt` |
| `npm run -s build` | 201 sur 201 | `build.txt` |
| `tests/navigateur/porte-web.test.ts` | 49 sur 49 | `porte-web.txt` |
| `tests/interface` | 42 sur 42 | `interface.txt` |
| Suite navigateur complète, PostgreSQL 16 jetable (port 54990) | 304 sur 304, aucun sauté | `navigateur-complet.txt` |
| Contre-épreuves rejouées : M1, M4, M5, M6, M7 | toutes échouent comme annoncé (2, 5, 1, 1 et 4 tests) | `contre-epreuve-M*.txt` |
| Six retraits de mon cru (S1 à S6) | un seul fait échouer un test (S4) | `contre-epreuve-S*.txt` |
| Cinq essais de mon cru (P1 à P5), hors dépôt | 4 passent ; P3 montre le constat 1 | `sondes-sortie.txt`, `sondes.ts.txt` |

La base est arrêtée et son dossier effacé. Les deux copies de travail dans `/tmp` sont retirées. Rien n'est modifié, commité ni poussé ; la branche est toujours à `d80f6d8`, arbre propre.

## Réponses aux questions

1. **Le jeu visible pour une page déconnectée : non, dans les cas construits.** Au retour, le jeton est lâché et l'écran redessiné dans le même tour, avant toute attente. Sans réseau, c'est l'écran du réseau. Une erreur de lecture, un stockage absent ou une valeur mal formée ne déconnectent pas (lu et rejoué, M5 et M6). Je n'ai trouvé aucun moment où une page tient un jeton devant un stockage vide par sa propre faute : `changerJeton` écrit le stockage avant la mémoire, les trois effacements vident la mémoire avant le stockage. Reste le constat 5.
2. **L'iPhone : inchangé.** `app.js:456` garde `actualiser`. `client.oublierJeton` efface le trousseau dans tous les cas hors porte web. L'option `jeton` de `appeler` n'est donnée que par `suivreLaDeconnexion`, que seul le navigateur atteint. Le témoin iPhone passe : un effacement, aucune lecture.
3. **Le message de 18h.** Après le geste, l'abonnement et la marque partent toujours (M1 rejouée). Après reconnexion, l'abonnement repart sans geste, y compris dans la page qui a suivi (essai P5). Un chemin hors des limites de C6 existe : constat 1.
4. **Les courses.**
   - Deux pages qui reviennent ensemble : chacune ferme sa session, aucun retrait, aucune erreur (P2).
   - `visibilitychange` puis `pageshow` : une seule fermeture, l'accueil (P1).
   - Une lecture de l'état en vol, puis le retour : l'accueil, aucun retrait (P4).
   - La fermeture qui échoue : `appeler` ne lève jamais ; la session reste au serveur jusqu'à son terme, son jeton n'est nulle part (limite 3 du rapport, exacte).
5. **La limite 1 : acceptable, pas un défaut à corriger.** Voir le constat 2.
6. **Les tests** : solides sur les neuf corrections. Voir le constat 3.
7. **« Tout effacer », session morte : le constat du rapport est exact.** `routes/reglages.ts:162` répond `non_connecte` avant tout effacement. `reglages.js:295` oublie le jeton, puis relit l'état : l'accueil, sans message. `entree.js:499` suit le même chemin pour « Effacer mes réponses ».

## Constats

**1. Une session disparue, lue par l'état, laisse une autre page connectée sans message de 18h.** Gravité : faible par sa fréquence, mais c'est le chemin que la question 3 interdit. Antérieur à ce commit, non écrit dans C6.
- Lieu : `jeu/public/app.js`, `actualiser` (branche « disparue ») et `retirerApresDisparition` ; `jeu/CONTRAT.md`, C6, « Limites, dites ».
- Vu (essai P3) : deux sessions vivantes, celle de l'icône est rangée. Elle meurt. L'icône relit l'état : le serveur répond `ok` avec `session: 'aucune'`, pas un 401. Le jeton mort **reste** rangé, et l'icône retire l'abonnement du navigateur (1 retrait). L'onglet revient : le stockage n'est pas vide, donc il ne suit pas. Il reste dans le jeu, session vivante, sans abonnement, jusqu'à sa prochaine ouverture à froid.
- C6 ne décrit que le refus `non_connecte` sur une route, qui vide le stockage. Le cas courant, la relecture de l'état au retour, ne le vide pas.
- Correction : dans la branche « disparue », sur la porte web seulement, effacer le jeton rangé s'il est encore celui de la page (la règle du 401). L'autre page suit alors à son retour, et retrouve le message en se reconnectant. Ajouter le test, et la phrase dans C6. À défaut, l'écrire comme limite dans C6.

**2. La limite 1 contredit une phrase de D-109 point 1.** Gravité : faible ; c'est le journal qui est à corriger, pas le code.
- La phrase : « Un événement sans geste […] ne touche jamais à la session vivante d'une autre page. » Avec ce commit, un refus dans une page fait quitter sa session à une autre.
- Mon avis : garder le comportement. La page refusée retire l'abonnement du navigateur dans tous les cas. Si l'autre page restait, elle jouerait sans message de 18h et sans le savoir ; en suivant, elle montre l'accueil, et la reconnexion rend le message. C'est le moindre mal tant qu'il n'y a qu'un abonnement par navigateur.
- Le cas est très rare pour un seul joueur : il faut deux connexions séparées, et que la plus récente meure seule. Il devient plausible avec deux joueurs sur un téléphone, question déjà ouverte.
- Correction : une entrée au journal qui précise D-109 point 1, après Cohérence. Elle traite ce cas et le constat 1 ensemble.

**3. Deux gardes sans épreuve.** Gravité : faible.
- Lieu : `app.js`, `suivreLaDeconnexion`.
- Vu : retirer `memoire.jetons += 1` (S1) ne fait échouer aucun test. Cette ligne écarte une réponse de l'état partie avec l'ancien jeton. Mon essai P4 passe à la tête ; je ne l'ai pas rejoué sans la ligne, donc je ne sais pas s'il la prouve.
- Quatre autres retraits ne font rien échouer : la garde `o.jeton === undefined` de `client.js`, la remise à zéro de l'abonnement envoyé, `oublierLaSession`, le `rendre()` immédiat. Les trois derniers sont doublés par `actualiser` ou `changerJeton` ; la première est une ceinture.
- Aucun test ne joue le double événement, ni deux pages ensemble, ni la reconnexion dans la page qui a suivi.
- Correction : ajouter P1, P2 et P5 (`sondes.ts.txt`) ; écrire une épreuve qui échoue sans la ligne de S1, ou dire en commentaire que ces lignes sont des ceintures.

**4. Le geste ne ferme pas au serveur la session dont il efface le jeton.** Gravité : faible.
- Lieu : `app.js`, `oublierJeton` ; `reglages.js`, `seDeconnecter`.
- Vu : une page qui a perdu son jeton envoie la demande sans jeton, puis efface celui d'une autre session, qui reste ouverte au serveur avec sa ligne d'abonnement. Si le retrait du navigateur échoue (5 secondes, erreurs avalées) et que l'autre page ne revient pas, le message de 18h peut encore arriver.
- Correction : avec `toutLeNavigateur`, lire le jeton rangé avant de l'effacer ; s'il diffère de celui de la page, envoyer une seconde fermeture avec l'option `jeton`, déjà construite.

**5. Deux pages visibles en même temps ne se suivent pas.** Gravité : faible.
- Lieu : `natif-web.js`, `surRetourPremierPlan`.
- Vu : sans changement de visibilité, rien ne relit le stockage (écran partagé d'Android, deux fenêtres sur un ordinateur). `online` et le toucher du message appellent `actualiser` sans cette relecture.
- Correction : écouter aussi l'événement `storage` sur la clé du jeton, ou l'écrire dans C6.

**6. Une course entre deux pages, non écrite.** Gravité : très faible.
- Vu, dans le code seulement : pendant le retrait du geste (5 secondes au plus), une autre page qui finit une connexion peut envoyer un abonnement que le retrait emporte ensuite. La protection `memoire.retrait` ne vaut que dans une même page.
- Correction : une ligne dans les limites de C6.

**7. Vu en passant, non corrigé ici.** Gravité : très faible.
- Une page à l'accueil ne reprend pas le jeton qu'une autre vient de ranger : à son retour, elle montre l'accueil alors que le navigateur est connecté (P5).
- C6 ne dit pas que, si le stockage refuse l'effacement, l'autre page reste connectée sans message (limite 4 du rapport).

## Limites

- Tout a tourné dans le Chromium préinstallé, deux pages côte à côte. Rien sur un vrai Chrome Android : ni les événements de retour, ni le rechargement d'une page retirée de la mémoire.
- Le faux abonnement du harnais est propre à chaque page. Dans le constat 1, que l'onglet perde vraiment le message se déduit du code, pas d'un essai.
- J'ai rejoué cinq des neuf contre-épreuves, pas M2, M3, M8 ni M9.
- Les fréquences des constats 1 et 2 sont un raisonnement sur la durée des sessions, pas une mesure.
- Les contre-épreuves et les essais ont tourné pendant la suite complète, sur la même machine. Aucun échec parasite vu.
- Le rapport de l'auteur est dans le dépôt principal, pas dans la branche relue.
- Node installé : 22.23.5, pour 22.24.0 demandé par `package.json`.
- Je n'ai rien ouvert dans les dossiers « a-ne-pas-ouvrir » ; `controle` lit le lot lui-même.

**Décisions antérieures touchées** : aucune modifiée. Le constat 2 demande de préciser D-109 point 1.
