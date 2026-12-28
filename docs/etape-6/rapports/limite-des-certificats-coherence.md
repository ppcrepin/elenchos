<!-- Cohérence, la limite des certificats, recopié mot pour mot par l'orchestrateur (28 décembre 2026). -->

# La limite des certificats : Cohérence

**VERDICT : compatible avec réserves.** Le code et les trois rapports de Back-end ne contredisent aucune décision tant que l'outil reste en mode observer. Les réserves portent sur l'entrée du journal (D-188 point 11), qui fond deux accords en un et donne pour acquise une modification que seul le porteur peut accorder, et sur trois oublis dans les « décisions touchées ».

## 1. Les décisions touchées : ce qui est exact, ce qui manque

**Exact.**
- D-096 point 1, « il est gardé sinon » : cité mot pour mot. Il n'est modifié qu'une fois la révocation allumée, et la reprise le dit ainsi.
- D-102 point 2, D-163 et D-181 point 6 pour « rien pendant la relecture d'Apple » : fidèles.
- D-102 point 3 pour la révocation automatique (« tout geste sur ses comptes ») : fidèle.

**`chemin-app-store.md`, partie 9 point 4 : confirmé touché, mais seulement par la révocation allumée.**
- Le texte : « Chaque version envoyée garde le sien. La limite peut être atteinte dans les premiers jours ; il faudra alors retirer un ancien certificat, par un geste séparé. »
- En mode observer, les deux phrases restent vraies.
- Une fois allumé, « garde le sien » et « par un geste séparé » deviennent inexacts.
- Est touchée aussi la ligne 16 du tableau de la partie 5 : « un geste écrit d'avance pour retirer un ancien certificat […] avant l'accord d'Apple ».
- « Lu par le porteur d'après D-146 » est une lecture raisonnable, pas la lettre : D-146 parle de sa lecture de la partie 8, et D-163 dit le chemin lu le 26 décembre.
- Ce qu'il a lu et suivi à coup sûr, c'est le guide du 28 : « nous vous redemanderons ce geste, ou nous vous proposerons une solution durable ». « Proposerons » confirme que la révocation automatique est une proposition.

**Manque, ou mal fondé.**
- **a. Le fondement du premier accord.** La reprise s'appuie sur « une correction du code demande un nouvel accord » (D-096). Cette clause borne l'accord du 23 décembre. D-102 point 2, postérieur, couvre par défaut toute version relue et annoncée, et D-105 point 4 a mis en ligne du code éteint sous cet accord par défaut. Le fondement solide est ailleurs : D-096 point 1, « et rien de plus », avec D-102 point 3. L'outil lit désormais, sur le compte Apple du porteur, ses fabrications et l'état de ses versions, et l'écrit dans un journal que l'équipe lit. Ce code n'est pas éteint.
- **b. Après la sortie, D-102 point 2 et la suspension de D-075 tombent.** « Après la réponse d'Apple » peut tomber après la sortie. S'appliquent alors le feu vert écrit la veille, et jamais de 15h à 19h ni le dimanche (D-054 ; `CLAUDE.md` ; chemin, partie 1 : « Dès la sortie, les règles de mise en ligne reviennent »). Aucun rapport ne le dit.
- **c. D-102 point 3 dit « sans exception ».** Un accord donné une fois pour des révocations répétées est une exception que seul le porteur peut ouvrir. L'entrée qui inscrira sa réponse devra dire qu'elle précise D-102 point 3 pour ce seul geste.
- **d. La ligne 16 du chemin contredit « le guide est à récrire le jour où il resservira »** (reprise, point 11). En mode observer, c'est le guide manuel qui lève le blocage : il doit être prêt avant.

## 2. Les accords : deux, dans cet ordre

Deux accords sont nécessaires. Le second ne peut pas être demandé honnêtement avant un journal réel, et ce journal n'existe qu'après la mise en ligne que couvre le premier.

1. **Pendant la relecture d'Apple** : rien ne part. On corrige l'entrée et les rapports, et on remet le guide manuel à jour (ligne 16).
2. **Premier accord, après la réponse d'Apple : mettre en ligne le mode observer.**
   - Pas de QCM à part : un paragraphe dans l'annonce de la version qui le porte, puis l'« allez-y » écrit du porteur (D-075, D-096 ; après la sortie, le feu vert la veille).
   - Ce choix ne change rien de durable sur son compte ; lui poser un QCM serait lui faire trancher un détail.
   - Le paragraphe dit trois choses : l'outil lit aussi l'état de ses versions chez Apple et l'écrit au journal de fabrication ; il ne retire rien ; il ne lève pas le blocage.
   - L'accord par défaut seul ne suffit pas : D-188 point 11 écrit « accord écrit ».
3. **Lecture du journal réel.**
4. **Second accord : allumer la révocation. C'est lui qui va en QCM**, après un message seul et son « J'ai lu » (D-082, D-188 point 11).
   - Options du Vérificateur : laisser l'outil retirer seul (Recommandé), ou garder le geste à la main.
   - Le message dit qu'Apple lui écrira à chaque retrait, qu'une ancienne version peut disparaître de TestFlight, et que l'accord se retire à tout moment.
   - L'accord couvre aussi la mise en ligne qui écrit `revoquer` dans le workflow, sinon il en faudrait un troisième.

**Un choix reste ouvert : quel journal suffit.** Les sources disent « un journal réel », sans plus. La ligne « révoquerait » n'apparaît que sur l'exécution refusée, avec trois certificats en place.
- **Attendre le journal qui porte « révoquerait » (Recommandé)** : c'est le seul qui montre un vrai choix de l'outil. Prix : un geste manuel de plus du porteur. Le guide part d'abord, le QCM ensuite, sans urgence.
- **Dès le premier journal** (états et fabrications lus sans doute) : évite le blocage, mais l'accord est donné sans avoir vu l'outil choisir.

À trancher par l'orchestrateur avec le Vérificateur, pas par moi.

## 3. Les contradictions avec D-188 point 11

- **A. Un accord contre deux, et un ordre impossible.** L'entrée écrit un seul accord, permanent, apparemment avant le départ. La reprise (points 8 et 9) et `jeu/DECISIONS-TECHNIQUES.md` 1.15 en posent deux, le permanent après lecture du journal. Voir correction 2.
- **B. « Elle modifie D-096 point 1 », au présent.** D-096 est une décision du porteur, et D-188 n'est que « préparé par délégation ». La délégation ne modifie que des entrées par délégation. Statut inexact : c'est « modifierait, si le porteur l'accorde ».
- **C. « les onze corrections faites ».** Le Vérificateur écrit, pour la 9 : « Non faite, à bon droit : renvoyée à UX », et pour la 10 : « Faite en partie » (achevée depuis).
- **D. « qui sera prévenu qu'Apple lui écrira à chaque révocation »** est attaché au départ. En mode observer, rien n'est révoqué : la phrase va avec le second accord.
- **E. Mineur.** La reprise écrit encore « Les deux commits ensemble » pour `cumul.patch`, alors que l'entrée et les ajouts disent trois.

## Corrections

**1. `docs/decisions.md`, D-188 point 11.**
- Remplacer : « les onze corrections faites, dont un mode qui observe sans révoquer, par défaut »
- Par : « dix des onze corrections faites (la neuvième, le QCM, revient à UX), dont un mode qui observe sans révoquer, par défaut »

**2. Même point.**
- Remplacer : « Elle modifie D-096 point 1 (« il est gardé sinon ») ; l'accord à demander au porteur est permanent (D-102 point 3), en QCM après un message seul. Elle part après la réponse d'Apple, avec l'accord écrit du porteur (D-096, D-102 point 3), qui sera prévenu qu'Apple lui écrira à chaque révocation. »
- Par : « Deux accords, dans cet ordre. **Le premier** : la mise en ligne en mode observer, après la réponse d'Apple (D-102 point 2, D-163, D-181 point 6), annoncée avant, avec l'« allez-y » écrit du porteur. L'outil lit alors sur son compte Apple plus que l'accord du 23 décembre ne couvrait (D-096 point 1, « et rien de plus » ; D-102 point 3) : ses certificats, ses fabrications et l'état de ses versions, écrits au journal de fabrication. Il ne révoque rien et ne modifie aucune décision. Si elle part après la sortie, les règles revenues s'appliquent (feu vert la veille, jamais de 15h à 19h ni le dimanche : D-054, D-075). **Le second** : allumer la révocation, seulement après lecture d'un journal réel, en QCM après un message seul (D-082). Cet accord vaut une fois pour toutes et se retire à tout moment ; il couvre la mise en ligne qui écrit `revoquer`. S'il est donné, il modifiera D-096 point 1 (« il est gardé sinon »), précisera D-102 point 3 pour ce seul geste, et le chemin sera à corriger (partie 9 point 4 ; partie 5, ligne 16). Le porteur sera prévenu qu'Apple lui écrira à chaque révocation. D'ici là, rien de cela n'est modifié. »

**3. `limite-des-certificats-backend-reprise.md`, point 8, quatrième puce.**
- Remplacer : « Le mode observer ne fait que lire le compte, mais c'est une correction du code : sa mise en ligne demande quand même un nouvel accord (D-096). »
- Par : « Le mode observer ne révoque rien, mais il lit sur le compte Apple du porteur plus que l'accord du 23 décembre ne couvrait (D-096 point 1, « et rien de plus ») : sa mise en ligne demande l'« allez-y » écrit du porteur, sur une annonce qui le dit (D-102 points 2 et 3). Le précédent du code éteint (D-105 point 4) ne vaut pas ici : ce code lit. »

**4. Même rapport, point 8, dernière puce.**
- Remplacer : « `chemin-app-store.md`, partie 9 point 4, est à confirmer par Cohérence. »
- Par : « `chemin-app-store.md`, partie 9 point 4 : confirmé par Cohérence. En mode observer, ses deux phrases restent vraies. Une fois la révocation allumée, « Chaque version envoyée garde le sien » et « par un geste séparé » deviennent inexactes, comme la ligne 16 du tableau de la partie 5 : le chemin se corrige ce jour-là, et le message du second accord le dit. »

**5. Même rapport, point 11.**
- Remplacer : « Le guide est à récrire le jour où il resservira, avec les numéros et les dates du moment. »
- Par : « Le guide est à récrire avant la réponse d'Apple, sur l'état d'aujourd'hui (la 25 et la 28 en place), puis à redater le jour où il sert (chemin, partie 5, ligne 16 : « un geste écrit d'avance ») : en mode observer, c'est lui qui lève le blocage. »

**6. Même rapport, « Calendrier ».**
- Remplacer : « le porteur a donné son accord permanent. »
- Par : « le porteur a donné son accord, une fois pour toutes, qu'il peut retirer à tout moment. »
- Ajouter à la suite : « Après la sortie, toute mise en ligne suit les règles revenues : feu vert écrit la veille, jamais de 15h à 19h ni le dimanche (D-054, D-075). »

**7. Même rapport, « Le commit ».**
- Remplacer : « Les deux commits ensemble »
- Par : « Les trois commits ensemble (depuis les ajouts) »

Le premier rapport de Back-end reste tel quel : c'est l'historique, et la reprise le remplace.

## Décisions antérieures touchées

- **D-096 point 1** : « et rien de plus » fonde le premier accord ; « il est gardé sinon » serait modifié par le second.
- **D-102 point 2** : rien pendant la relecture ; ne vaut que jusqu'à la sortie.
- **D-102 point 3** : serait précisé par le second accord.
- **D-054 et D-075** : les règles reviennent à la sortie.
- **D-082** : message seul, puis QCM.
- **D-105 point 4** : précédent écarté, avec sa raison.
- **D-163 et D-181 point 6** : tiennent.
- **D-146** : la lecture du chemin par le porteur.
- **D-188 point 11** : à corriger (corrections 1 et 2).
- **`chemin-app-store.md`** : partie 9 point 4 et partie 5 ligne 16, à corriger le jour où la révocation s'allume, pas avant.
- **Lignes rouges (§9) et vocabulaire du jeu** : sans objet, c'est de l'outillage.

## Limites

- Je n'ai pas lu `docs/decisions.md` en entier (plus de 4 600 lignes). J'ai lu D-096, D-102, D-146, D-163, D-181, D-188, D-048, et le début de D-054, D-075 et D-082. D-105 point 4 est lu par recherche.
- Je n'ai lu ni `docs/projet.md` ni `docs/vision.md`.
- Du correctif cumulé, je n'ai lu que les en-têtes et les commentaires du deuxième commit. Je n'ai lu ni le code ni les tests.
- Hypothèse à vérifier : si les journaux de fabrication de GitHub sont lisibles hors de l'équipe, l'état des versions du porteur chez Apple le serait aussi. Je ne sais pas si le dépôt est public. Si oui, cela se dit dans l'annonce du premier accord.
- Les mots du paragraphe d'annonce et du QCM reviennent à UX, puis au circuit. Le texte de la correction 2 est une proposition de fond, pas une rédaction finale.
- À éprouver avec le porteur : comprend-il, à la lecture du second message, qu'il autorise un geste répété sur son compte et qu'il peut le retirer ?

Fichiers relus :
- `docs/decisions.md`
- `docs/etape-6/chemin-app-store.md`
- `docs/etape-6/sortie/retirer-un-certificat.md`
- `docs/etape-6/attente/limite-des-certificats/cumul.patch`
- `docs/etape-6/rapports/limite-des-certificats-backend.md`
- `docs/etape-6/rapports/limite-des-certificats-verificateur.md`
- `docs/etape-6/rapports/limite-des-certificats-backend-reprise.md`
- `docs/etape-6/rapports/limite-des-certificats-reprise-verificateur.md`
- `docs/etape-6/rapports/limite-des-certificats-backend-ajouts.md`
