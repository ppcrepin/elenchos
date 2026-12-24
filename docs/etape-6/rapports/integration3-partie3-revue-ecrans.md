# Intégration 3, troisième partie, écrans : la revue de code

*Recopié par l'orchestrateur, d'après le rapport de la revue de code (relecture sur un autre modèle) du 24 décembre 2026.*

Relu sur `a60aed4` (copie `(copie de sonde de la revue)`), diffs lus depuis `78be31b`. Périmètre : `jeu/public/`, `jeu/tests/navigateur/`, et les fichiers non relus jusqu'ici.

## Verdict

**OK avec corrections.** Aucun constat bloquant. Les six points à juger en premier tiennent. Trois constats mineurs, dont un seul touche un comportement visible (constat 1).

## Les six points

1. **« Qui, durée, droits » en pages.**
   - **La garde : oui.** `feuilleN6EnPages` (`public/ecrans/entree.js`, l. 785-787) repose `memoire.carteOuverteA` à la fermeture. Les trois sorties passent par ce même `fermer` : le bouton « Fermer », le voile, et Échap (qui clique le voile, `app.js` l. 154-160). « J'accepte » et « Non merci » sont grisés 0,6 s, et les liens du corps sont arrêtés. Contre-épreuve jouée : sans la ligne, le test « en pages, tel qu'il part » tombe sur « gris à la fermeture ».
   - **Clavier et VoiceOver : pas de piège trouvé à la lecture.** Le reste de l'écran est inerte sous la feuille. L'ordre de tabulation dans la feuille est : voile, retour, « Fermer », lignes, « ← Retour », « Suivant › ». Après un tour de page, la main va à la première ligne ; revenu au sommaire, au titre de la partie lue. Je ne l'ai pas joué avec un vrai VoiceOver (voir Limites).
   - **Erreurs du serveur : gérées.** Sans réponse : « Elenchos ne répond pas », `aria-busy` à faux, « Fermer » en haut. En erreur (429 et 500 compris) : la phrase de N6. Rouverte, la feuille redemande. Même chose dans les Réglages, où l'on revient par « ← Tes données ».
2. **« Tout effacer ? »** : `REGLAGES.effacer.texte` est mot pour mot D-139 point 3, apostrophe U+2019 comprise (comparaison par programme avec `docs/decisions.md`). La ligne de « Quitter » de la page (D-139 point 1) et l'ajout de « Tes droits » (point 2) aussi. `effacer.pasDeCote` n'est plus lu nulle part dans `public/`, `tests/navigateur`, `tests/interface` ni `outils` ; les `pasDeCote` restants sont ceux de la révélation et du moteur.
3. **`Elenchos-Ecrans`** : `public/` n'a qu'un seul `fetch`, dans `appeler` (`client.js` l. 137). L'en-tête part donc sur chaque échange de la page dès que `porte === 'web'`, y compris avec `o.jeton`. Le service worker (`POST /api/recu`) et la page d'invitation ne l'envoient pas : ils ne reçoivent ni `defi_arrete` ni la révélation. Les tests le vérifient sur chaque demande reçue (`porte-web.test.ts` l. 256, `porte-web-serveur.test.ts` l. 89).
4. **La croix en 320 × 568** : rien de cassé.
   - Mode sombre et clair : la pastille prend `var(--screen)`, le même fond que `.ecran`, dans les trois palettes.
   - Lueur de la lampe (palette du soir, `style.css` l. 66) : elle s'arrête à 60 % du rayon, et la croix est toujours au-delà, quelle que soit la taille de l'écran (calcul : le coin du haut est à 72 % au moins du rayon). La pastille ne se voit pas au repos.
   - Contraste : `--ink` sur `--screen`, inchangé. Zone de toucher : 44 × 44, inchangée. L'anneau de focus n'est pas touché.
5. **« Un défi à la fois »** et **le cercle qui ne se charge pas** : les deux corrections font ce qu'elles disent, tests verts. Une limite sur `jetonRelu`, en remarque b.
6. **Fichiers non relus** : deux défauts réels, petits (constats 2 et 3). Rien dans `defi-arrete.js`, `aujourdhui.js`, `ecrans-video.ts` ni les règles de style lues.

## Constats

### Mineurs

**1. La feuille de la carte peut se rouvrir sur une partie, pas sur l'ouverture.**
- Fichier : `jeu/public/ecrans/entree.js`, l. 771 (`lectureN6`), l. 223 (`oublierLeDefi`), l. 489 (`accepter`), l. 815-821 (`ouvrirDroits`).
- Ce qui casse : `lectureN6` n'est remise à zéro que dans `fermer`. Deux chemins ferment la feuille sans passer par lui : `oublierLeDefi` (un autre lien prend l'écran) et la fin d'un accord (`memoire.droits = false`, l. 489). Le commentaire de la l. 769 dit « repartie de l'ouverture à chaque ouverture de la feuille » : ce n'est pas tenu.
- Scénario : Thomas lit « Tes droits », écran 2, dans la feuille de sa carte. Il touche le lien de Léa dans sa messagerie. Sur la carte de Léa, « Qui, durée, droits » s'ouvre sur « Tes droits », écran 2, avec la coupe mesurée avant, au lieu de l'« En bref » et du sommaire. Second chemin : « J'accepte » touché sur un réseau lent, puis la feuille ouverte sur une partie pendant l'envoi ; la carte suivante (`accord_requis`) rouvre sur cette partie.
- Gravité : aucune partie n'est perdue (« ← Qui, durée, droits » ramène au sommaire), mais l'« En bref » n'est plus le premier écran lu avant un accord.
- Correction : `lectureN6 = nouvelleLecture()` dans `ouvrirDroits`, avant `memoire.droits = true`. Un test : la sonde I ou N, jouée en pages.
- Lu dans le code, non joué.

**2. L'échec de `GET /api/droits` peut s'écrire sur un autre écran des Réglages.**
- Fichier : `jeu/public/ecrans/reglages.js`, l. 347-353 (`chargerDroits`).
- Ce qui casse : l'échec pose `memoire.avis` sans vérifier que l'écran qui a demandé est encore là. Seul le changement de compte est gardé (`generation`).
- Scénario : serveur muet. Le joueur ouvre « Qui, durée, droits », revient à « Tes données » puis aux Réglages avant les 15 secondes du délai. « Elenchos ne répond pas. » apparaît alors sous les rangées des Réglages, sans rien qui l'explique. Même chose avec « Signaler un problème » fermé avant la réponse.
- Correction : ne poser l'avis que si `memoire.ou === 'droits'` ou si la feuille « Signaler » est ouverte.

**3. « Signaler un problème » ne redemande jamais après « indisponible ».**
- Fichier : `jeu/public/ecrans/reglages.js`, l. 806-810.
- Ce qui casse : la feuille ne redemande que si `memoire.droits === null`. Or `lireDroits` rend `indisponible` pour tout refus, 429 et 500 compris. La feuille de la carte, elle, redemande dans ce cas (`entree.js` l. 818-820).
- Scénario : « Trop de demandes » au premier essai. La feuille « Signaler » montre la phrase de N6 à chaque ouverture, jusqu'à ce que le joueur ouvre « Qui, durée, droits » ou change de session. L'adresse de contact ne revient pas.
- Correction : la même condition que la carte, `=== null || === 'indisponible'`.

## Remarques mineures

a. **La pastille en pixels, la croix en `rem`** (`style.css` l. 97-98). La croix mesure 1,4 rem, la pastille 8 px fixes. Dans un navigateur réglé sur une police de base de 32 px, le dessin atteint le bord de la pastille. Proposition : `circle 0.36em, var(--screen) 0.31em, transparent 0.36em`.

b. **`jetonRelu` peut rester posé** (`entree.js` l. 196, 294, 329). Il n'est effacé qu'à la prochaine ouverture d'un lien. Si la relecture ne rouvre aucun lien, il attend. Cas où cela se voit : dans Chrome, deux onglets partagent la session ; l'onglet 1 a relu le défi A sans le rouvrir, l'onglet 2 commence le défi B, l'onglet 1 retouche le lien A : pas de bandeau, alors que c'est un autre défi. Très rare. Proposition : l'effacer à la fin de `relire` si aucun lien n'est à rouvrir.

c. **`derniere` n'est jamais vidée** (`droits-pages.js` l. 161, 270-278). Après la fermeture de la feuille, un changement de taille de fenêtre avec une autre feuille ouverte (toute feuille a `.feuille-defile`) redessine l'écran pour rien. Sans effet visible aujourd'hui : aucune feuille ne porte de champ de saisie.

d. **Le commentaire de `textes/reglages.js` l. 184-185** dit « les mêmes mots que la page (« Tes droits », 1re ligne) ». Ce n'est vrai que pour « sous « un ancien membre », tant que quelqu'un y est encore ». À resserrer.

e. **Mise en ligne à cheval** (hors de mon périmètre, pour le relecteur du serveur). Les fichiers partent en `no-cache` avec empreinte. Pendant le chevauchement de deux versions, une page peut prendre le `client.js` nouveau, qui annonce la génération 1, avec des écrans d'avant. Le commentaire de `refusDuNavigateur` (`reglages.js`) admet déjà ce chevauchement pour `natif-web.js`.

f. **L'ouverture en 360 × 640** ne tient pas la marge de 24 px : l'auteur le dit, et le laisse à UX et DA. Ce n'est pas un défaut de code, mais c'est à trancher avant que la page parte.

## Ce que j'ai lancé

Base jetable sur le port 55068, `IGNORER_HORAIRES=oui`, fichier par fichier.

| Fichier | Résultat |
|---|---|
| `droits-pages.test.ts` | 19/19 |
| `reglages.test.ts` | 53/53 |
| `droits-sans-cercle.test.ts` | 24/24 |
| `porte-web.test.ts` | 70/70 |
| `porte-web-serveur.test.ts` | 6/6 |
| `entree.test.ts` | 107/107 |
| `avis-du-cercle.test.ts` | 14/15, 1 sauté (les captures) |
| `cercles.test.ts` | 20/20 |
| `quitter.test.ts` | 23/23 |
| `defi-arrete.test.ts` | 8/8 |
| `defi-arrete-lien.test.ts` | 51/51 |

- `npx tsc -p tsconfig.interface.json` : 0.
- `node outils/video/ecrans-video.ts` vers le scratchpad : 0, les douze écrans gardés.
- **Contre-épreuve de la garde** : `memoire.carteOuverteA = performance.now();` retiré de `feuilleN6EnPages`, le test « en pages, tel qu'il part » tombe (« gris à la fermeture »). Fichier remis, comparé octet pour octet à `a60aed4` : identique.
- Base arrêtée et effacée. Aucun processus laissé. Fichiers de travail du scratchpad retirés.

## Limites

- **Trente minutes.** J'ai lu en entier `droits-pages.js`, `reglages.js`, `defi-arrete.js`, `aujourdhui.js`, `client.js` et le diff de `public/`. De `entree.js`, `app.js` et `style.css`, seulement les parties concernées. De `ecrans-video.ts`, la moitié, plus une exécution.
- **Les tests du navigateur** : je ne les ai pas relus ligne à ligne, sauf le test de la garde et celui des en-têtes. Je n'ai pas joué les autres fichiers de la série (`moi`, `deviner`, `revelation`, `repondre`, etc.) : l'auteur annonce 1 009 verts.
- **Les constats 1 à 3 sont lus dans le code**, sans test écrit pour les montrer.
- **VoiceOver et le clavier** sont jugés à la lecture de `app.js` et de `poserLaMain`, dans Chromium. Rien n'a été joué sur un iPhone ni sous WebKit.
- **La croix** : je n'ai regardé aucune capture. L'invisibilité de la pastille au repos repose sur mon calcul de la lueur et sur le test de l'auteur.
- **Les parties de `style.css` « touchées par les lots 7 et barre »** : je n'ai pas isolé ces commits. J'ai lu les règles de N6, de la barre des onglets et de la croix.
- **Second regard, pas regard indépendant** : je partage une partie des angles morts des auteurs.
