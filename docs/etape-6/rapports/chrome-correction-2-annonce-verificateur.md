<!-- Rapport du Vérificateur, recopié mot pour mot par l'orchestrateur (24 décembre 2026). -->

# La correction de Chrome, l'annonce au porteur : le rapport du Vérificateur

## Verdict

**OK avec corrections mineures.** Le message est exact, court et lisible sans connaître le projet. Deux phrases affirment plus que les sources ne permettent : l'état de la relecture d'Apple (correction 1) et le chiffre (correction 2).

**Note de clarté : 8/10.** Une lecture suffit ; seul « redémarre, une minute ou deux » peut se lire comme une panne.

## Ce que j'ai rejoué au shell

| Vérification | Résultat |
|---|---|
| `git diff --stat ec8e005 05f73eb -- jeu/` | 3 fichiers : `compte.js` (+21), `entree.js` (+16, un commentaire seul), `entree.test.ts` (+213). Rien dans `jeu/src/`, aucune migration |
| `git diff 05f73eb 614370e -- jeu/` | vide |
| `git diff b2ca1f0 ec8e005 -- jeu/` | vide |
| `git merge-base --is-ancestor b2ca1f0 614370e` | oui : l'avance rapide est possible |
| `origin/mise-en-ligne` | `b2ca1f0` |
| `origin/main` | `a8014fe`, descendant de `614370e` ; `jeu/` y est identique (seul le rapport de Cohérence s'ajoute) |
| Les trois commits et la fusion | `979b5bf`, `dc48e04`, `05f73eb`, fusionnés en `614370e` |
| Les mots de l'écran | `jeu/public/textes/commun.js`, l. 95 et 98, mot pour mot, apostrophe courbe comprise |
| « L'iPhone garde ce défaut » | Vrai : les deux lignes fautives sont déjà dans `d3215ef` (première version) et dans `38fffe7` |
| L'heure | 12h22 à Paris à ma lecture, loin de 17h30 |

## Corrections

**1. « Aucune n'est en relecture aujourd'hui » : l'équipe ne peut pas l'affirmer.**
- Texte actuel (message) : « Aucune n'est en relecture aujourd'hui. »
- Texte proposé : « À notre connaissance, aucune ne l'est : rien n'a été envoyé à Apple. »
- Texte actuel (QCM, option recommandée) : « À choisir si personne ne joue dans Chrome en ce moment. Elle est relue et ne touche ni la base ni les données. »
- Texte proposé : « À choisir si personne ne joue dans Chrome en ce moment et si Apple ne relit aucune version. Elle est relue et ne touche ni la base ni les données. »
- Texte actuel (renvois) : « L'envoi à Apple n'a pas eu lieu (D-102 point 3). »
- Texte proposé : « L'envoi à Apple revient au porteur (D-102 point 3) ; le journal n'en porte aucun. »
- Raison : l'envoi à Apple est le geste du porteur, sur un compte que l'équipe ne voit pas (D-102 point 3, D-048). D-102 point 3 ne dit pas qu'il n'a pas eu lieu. La formule proposée pour le QCM est celle que le porteur a validée ce matin (D-127). C'était la correction 2 de Cohérence, appliquée à moitié.

**2. Le chiffre : la source citée n'est pas la bonne, et un essai est sous deux cents.**
- Texte actuel : « Ils redemandaient sans arrêt, plus de deux cents fois en une seconde dans nos essais. »
- Texte proposé : « Ils redemandaient sans arrêt, environ deux cents fois par seconde dans nos essais. »
- Raison : 246 et 241 viennent de la revue du lot 7, une autre branche. Les mesures de cette correction sont dans la revue du neuvième tour, partie 2 : 282, 247, 220 et 199 demandes, dans des tests qui attendent une seconde (`pause(1000)`). Les commentaires des tests disent 571, 543 et 439 en deux secondes. La fourchette va donc de 199 à 285 par seconde : « environ deux cents » tient partout, « plus de deux cents » non.

**3. « Redémarre, une minute ou deux » se lit comme une panne.**
- Texte actuel : « Le serveur redémarre quand même, une minute ou deux. »
- Texte proposé : « Le serveur redémarre quand même. Ce matin, cela a pris une minute. »
- Raison : D-127 point 6 donne une seule mesure, 11h33 à 11h34, et les deux conteneurs se chevauchent sans arrêt du jeu. La phrase proposée dit le fait mesuré, sans promettre une durée.

**4. Temps du verbe.**
- Texte actuel : « Deux écrans pouvaient s'emballer quand le serveur ne répond pas »
- Texte proposé : « Deux écrans pouvaient s'emballer quand le serveur ne répondait pas »
- Raison : concordance ; la phrase décrit l'ancien comportement.

**5. Les renvois : dire ce qui part.**
- Texte actuel : « fusionnés dans `main` en `614370e` ; `jeu/` y est identique à `05f73eb`. »
- Texte proposé : « fusionnés dans `main` en `614370e` ; `jeu/` y est identique à `05f73eb`. `mise-en-ligne` avance de `b2ca1f0` jusqu'au dernier commit de `main`, en avance rapide : depuis `614370e`, seuls des documents s'ajoutent. »
- Raison : `main` a déjà dépassé `614370e` et avancera encore avec ce rapport. Ce matin, c'est le dernier commit de `main` qui est parti (D-127 point 1). Si vous poussez `614370e` lui-même, écrivez-le à la place. Dans les deux cas, revérifiez `git diff 614370e <commit poussé> -- jeu/` juste avant.

**6. Apostrophes.** Le QCM porte « d’ici » en courbe, le corps du message des apostrophes droites. À unifier, sauf dans la phrase citée de l'écran, qui garde la sienne.

## Ce qui est correct, à ne pas retoucher

- Les règles sont tenues et dites : version sur `main`, relue, annoncée avant, accord écrit du jour demandé (D-127 point 2 l'exige pour toute autre version), avance rapide, les trois conditions du moment.
- Le message part seul, le QCM suit ; pas de code ni de sigle dans le corps ; renvois à la fin.
- Le QCM : en-tête de 9 signes, libellés de 2 mots, recommandée en premier avec sa justification, question lisible seule.
- Les deux aveux (pas de vrai téléphone, le lecteur d'écran) : fidèles à la revue, limites et remarque 1.
- « Seuls ces deux écrans changent », « Rien ne repart avant que le joueur le touche », « repli, puis pret », « les pages déjà ouvertes » : exacts.
- Rien ne manque au porteur pour dire oui. Rien n'est de trop.

## Limites

- Je n'ai pas lu `docs/decisions.md` ni `docs/projet.md` en entier : seulement D-075, D-082, D-098, D-102, D-125, D-127, la revue, la note, et les lignes citées du lot 7. « Le journal ne porte aucun envoi à Apple » repose sur une recherche par mots dans le journal, pas sur une lecture complète.
- Je n'ai rien exécuté : ni tests, ni construction. La construction reste à vérifier avant la poussée, comme ce matin.
- « À corriger ensuite » pour le lecteur d'écran engage un peu plus que la revue, qui dit « à faire juger par UX ». Je le laisse : c'est une lecture raisonnable.
- Je n'ai pas vérifié si une page lancée depuis l'icône garde l'ancienne version plus longtemps qu'une page de Chrome : la phrase reprend la note telle quelle.
- Rien ouvert sous `jeu/textes/`, `docs/essai/` ni `a-ne-pas-ouvrir`. Rien modifié, commité ni poussé. Aucun processus détaché.
- Second regard, pas regard indépendant.

Fichiers : `(scratchpad de la session) message-chrome-2.md` ; `docs/etape-6/rapports/chrome-correction-2-annonce-coherence.md` ; `docs/etape-6/rapports/integration1-tour9-revue-code.md` ; `docs/etape-6/rapports/lot7-ecrans-phase8-revue-code.md` ; `docs/etape-6/sortie/note-mise-en-ligne.md` ; `docs/decisions.md` ; `jeu/public/ecrans/compte.js` ; `jeu/public/textes/commun.js`.
