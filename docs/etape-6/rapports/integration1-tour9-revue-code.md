<!-- Rapport de la revue de code (relecture sur un autre modèle), recopié mot pour mot par l'orchestrateur (24 décembre 2026). -->

# Intégration 1, neuvième tour : la revue de code

## Verdict

**OK.** Aucun constat à corriger avant la fusion. Quatre remarques peuvent attendre.

Relu : `05f73eb`, branche `integration-1-porte-web`, trois commits depuis `ec8e005` (`979b5bf`, `dc48e04`, `05f73eb`).

## Les vérifications (sur `05f73eb`, base jetable au port 55041)

| Vérification | Résultat |
|---|---|
| `tsc -p tsconfig.json`, `tsc -p tsconfig.interface.json` | code 0, code 0 |
| `npm run -s controle` (sortie dans un fichier, code lu directement) | code 0, « Contrôle : OK » |
| `npm run -s build` | code 0 ; « Horaires : règle suspendue… » ; 203 sur 203 |
| Tests de l'interface | 43 sur 43 |
| Socle, base jetable | 697 sur 697, en 161 s |
| Navigateur, en trois parts | 445 sur 445 (132 en 160 s, 157 en 137 s, 156 en 218 s) |
| La copie après la revue | tête `05f73eb`, `git diff` vide, `git status` ne montre que `jeu/node_modules` |

Node est en 22.23.5 (le projet demande 22.24.0). La machine était chargée, autour de 6.

## 1. La boucle du compte et de Rejoindre

**Elle est finie.** Je n'ai trouvé aucun chemin qui redemande sans geste. Mesuré dans Chromium, contre le faux serveur :

| Cas | Demandes de l'écran | Ce que montre l'écran |
|---|---|---|
| Compte, serveur muet, 1,5 s | 1 | La phrase et « Réessayer » |
| Compte, page 503 en HTML (une vraie page d'hébergeur), 1,5 s | 1 | Pareil |
| Compte, page 200 en HTML, 1,5 s | 1 | Pareil |
| Rejoindre, serveur muet, 1,5 s | 1 | Pareil |
| Puis trois retours du réseau | toujours 1 (l'état est relu 3 fois) | Inchangé |
| Puis trois « Réessayer » refusés | 4, soit 1 par toucher | Inchangé |
| Puis « Réessayer », le serveur revenu | 1 de plus | L'écran du compte, ou Rejoindre |
| Compte, vraie erreur d'Elenchos (500, 429, session perdue, étape changée), 2 s, puis trois retours du réseau | 1 | L'attente et l'avis, sans bouton |
| Rejoindre, les quatre mêmes erreurs, 2,5 s, puis trois retours du réseau | 1 | Aujourd'hui, avec « Défi de Thomas à finir › » |

- **La page HTML** n'était pas simulée par l'auteur. Je l'ai jouée : elle suit le même chemin que le serveur muet.
- **Un changement d'écran pendant l'attente** (la session disparaît, la réponse revient coupée ensuite) : aucune boucle. Au défi suivant, l'écran du compte se charge normalement, car un lien reçu sans session remet tout à zéro.
- **Le retour du réseau ne recharge pas ces deux écrans** : seul « Réessayer » le fait. C'est ce que dit le rapport.

## 2. Les tests des gardes mordent

Sept contre-épreuves, chacune seule, sur 32 tests visés (les sondes du huitième tour, les quatre tests du compte, les trois des gardes). Sans mutation : 32 sur 32. Les fichiers ont été remis après chaque essai.

| Ce que j'ai cassé | Résultat |
|---|---|
| L'ancien « à charger » remis dans `chargerLeCompte` | 2 échecs, les deux tests du compte : 282 et 247 demandes au lieu de 1 |
| L'ancien « à charger » remis dans `chargerRejoindre` | 2 échecs, les deux tests de Rejoindre : 220 et 199 demandes |
| La descente de `relectures` retirée | 1 échec : le nouveau test, « Réessayer » apparaît au texte 3 |
| L'avis laissé par `rechargePasse` | 2 échecs : les deux nouveaux tests (« l'avis du refus est parti ») |
| `rechargePasse` retiré du chargement du texte | 6 échecs : B à B5, et le nouveau test du texte |
| `rechargePasse` retiré du chargement du bilan | 2 échecs : l'ancien test du bilan et le nouveau |
| « Réessayer » du compte ne remet rien à charger | 4 échecs : les quatre tests du compte et de Rejoindre |

Les chiffres du rapport de l'auteur sont confirmés. Les deux mutations qui passaient 18 sur 18 au huitième tour tombent maintenant.

## 3. Le commentaire d'`aRecharger` dit vrai

Comparé au code de `jeu/public/ecrans/entree.js` (l. 118-129), point par point :
- **Les trois causes** : c'est `refusDuChargement` (l. 289-293).
- **« Réessayer » redemande toujours** : c'est `recharger` (l. 933).
- **Un état relu ne redemande que si l'écran attend encore** : c'est `entree.charger` (l. 1044-1051) pour le texte oublié, et `finEntree.charger` (l. 1063-1067) pour le bilan.
- **Le texte suivant refusé garde l'ancien texte à l'étape « révélé »** : `apresRevele` (l. 532) ne change pas l'étape, et `entree.charger` s'arrête là.
- **Ce qui efface la marque** : `oublierLeDefi` et `rechargePasse`.

## 4. Rien ne change ailleurs sans le dire

- Le diff touche trois fichiers : `compte.js`, `entree.js` (le commentaire seul) et `entree.test.ts`. Rien dans `jeu/src/`.
- Tout ce qui change dans `compte.js` est dans le rapport.
- Aucun mot nouveau : la phrase et « Réessayer » sont dans `textes/commun.js` (l. 95 et 98).
- L'écran nouveau tient d'un bloc : 0 pixel à défiler, mesuré à la taille par défaut.

## Constats

Aucun.

## Remarques

1. **La phrase n'est plus annoncée d'elle-même.** Avant, elle était dans un avis à `role="status"`. Elle est maintenant dans un titre qui ne reçoit pas la main. Correction possible : appeler `focaliserTitre()` quand l'état passe à « injoignable » et quand « Réessayer » réussit. À faire juger par UX avec le constat 2 du huitième tour.
2. **L'écran du compte reste sans bouton après une vraie erreur d'Elenchos** (`compte.js`, l. 236). Pour le 429, l'écran dit « Réessaie dans un quart d'heure » sans geste pour le faire. Correction possible : le même écran « Réessayer », avec l'avis du serveur.
3. **Une marque « injoignable » peut survivre à son défi**, pour un joueur inscrit : un autre lien touché pendant l'attente de Rejoindre, puis la réponse revenue coupée. Rejoindre montrerait alors « Réessayer » sans avoir redemandé. Un toucher suffit. Lu, pas joué.
4. **Les quatre tests tournent dans le harnais de l'application**, pas dans celui de la porte web. Le code est le même pour les deux. Un test sur la porte web, avec le bouton de Google, fermerait l'écart.

## Les deux limites du rapport

- **La phrase ne prend pas la main : vraie, mesurée.** À l'arrivée de l'écran, après un « Réessayer » refusé et après un « Réessayer » réussi, la main est sur `BODY`, pour le compte comme pour Rejoindre. **Ne bloque pas** : la phrase et le bouton sont à l'écran et se trouvent en explorant. Voir la remarque 1.
- **L'écran du compte en attente, sans bouton, après une vraie erreur d'Elenchos : vraie, mesurée** pour 500, 429, session perdue et étape changée. Une seule demande, pas de boucle. **Ne bloque pas** : les mêmes lignes sont dans la version en ligne, et dans Chrome recharger la page en sort. Voir la remarque 2. Rejoindre n'a pas ce défaut.

## Peut partir pour Chrome : oui

Le code est prêt. Il manque trois choses, aucune dans le code : la fusion dans `main` (la branche n'y est pas, et `mise-en-ligne` ne reçoit que des versions de `main`), la relecture de cette fusion avec le lot 7, puis l'annonce au porteur et son accord écrit.

Ce qui changerait en ligne est exactement ce tour. J'ai vérifié que `jeu/` est identique entre `b2ca1f0` (en ligne) et `ec8e005` : le diff est vide.

## Migration : non

Le tour ne touche ni `jeu/src/` ni les migrations.

## Limites

- Tout a tourné contre le faux serveur, dans Chromium, sans délai de réseau. Ni vrai Chrome sur Android, ni TalkBack, ni VoiceOver, ni WebKit, ni Scalingo.
- Ce que l'hébergeur répond vraiment quand le serveur est à zéro n'est pas vu. J'ai joué une page 503 en HTML inventée.
- Les contre-épreuves ont porté sur 32 tests, pas sur les 445.
- L'état de `main` n'est pas vérifié : la branche `main` locale de la copie est ancienne. Je m'appuie sur D-127 pour dire que `b2ca1f0` est en ligne.
- La fusion avec le lot 7 n'est pas relue : elle n'existe pas encore.
- La remarque 3 est lue, pas jouée. Les corrections proposées ne sont pas essayées.
- C'est un second regard, pas un regard indépendant.

**État laissé.** La base du port 55041 est arrêtée et `(base jetable de la revue)` effacé. La copie de sonde `(copie de sonde de la revue)` est retirée. Rien n'est commité ni poussé, rien n'est changé dans `(copie de l'intégration 1)`. Aucun processus détaché. Rien ouvert sous `jeu/textes/`, sous `docs/essai/`, ni dans un dossier `a-ne-pas-ouvrir`. Mes sondes et mes sorties sont dans `(scratchpad de la session) rev41/` (les sondes : `(scratchpad de la session) rev41/sondes.ts`).

Décisions antérieures touchées par cette revue : aucune.
