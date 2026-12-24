# Intégration 1, huitième tour : la boucle de demandes, la règle 1, les gardes sans test, deux effacements en route, la main au premier texte

*Recopié par l'orchestrateur, d'après le rapport de l'intégration 1 du 24 décembre 2026. Travaux en cours, non relus.*

Branche `integration-1-porte-web`, de `1f64526` à `8483413`. Six commits, un par sujet. Rien n'est poussé, aucun historique réécrit.

**Migration : non.**

**`jeu/public/` est touché** (`jeu/public/ecrans/entree.js`) : il faut une nouvelle version de l'application iPhone pour que ces corrections y arrivent. Dans Chrome, elles arrivent au rechargement de la page.

## En bref

- La boucle de demandes est corrigée. Un texte suivant ou un bilan refusé ne relit l'état que si l'étape a changé, et jamais pendant une relecture. Sinon : l'avis, et « Réessayer ».
- La règle 1 de la note suit le second texte de la revue. Les deux remarques sur la note sont faites.
- Les sondes G et M sont des tests.
- Deux envois d'« Effacer mes réponses » en route : le refus faute de session dit maintenant « C'est effacé, ou ça le sera. ».
- À l'ouverture d'un lien, le titre du premier texte reçoit la main.
- Toutes les vérifications sont vertes. Chaque garde retirée fait échouer ses tests, et eux seuls.
- Un défaut de forme, dans le premier commit : son message n'a pas de ligne vide après le titre (voir « Un défaut de forme »).

## Les commits

| Commit | Sujet |
|---|---|
| `f62e1f7` | Constat 1 : un texte suivant ou un bilan refusé ne relit plus l'état en boucle |
| `c19727c` | Constat 2, remarques 4 et 5 : la note de mise en ligne |
| `0b469c3` | Constat 3 : les tests des sondes G et M |
| `5742c87` | Remarque 1 : le commentaire de `relire` |
| `19c61c1` | Constat 4 : deux envois d'« Effacer mes réponses » en route |
| `8483413` | Remarque 2 : la main au titre du premier texte, à l'ouverture d'un lien |

## Constat 1 : la boucle de demandes (`f62e1f7`)

**Ce qui est fait**, dans `jeu/public/ecrans/entree.js` :
- `chargerLeTexte` et `chargerLeBilan` ne relisent l'état que pour les trois refus qui disent que l'étape a changé : `etape_incorrecte`, `non_connecte`, `mise_a_jour_requise`. C'est la règle d'`accepter` et d'`envoyer`. Les quatre la partagent maintenant (`etapeChangee`).
- Pour tout autre refus (une erreur du serveur, trop de demandes) : l'avis du refus, et « Réessayer », à la place de l'attente. L'écran garde son nom (`entree_texte` ou `entree_bilan`).
- « Réessayer » redemande le même chargement. Passé, le texte, ou le bilan, arrive, et son titre reçoit la main. Refusé ou sans réponse, l'écran reste, avec son avis.
- Une relecture lancée pendant une relecture ne repart pas. Un compte des relectures en route le dit (`relectures`). Le même refus, revenu pendant la relecture, laisse l'avis et « Réessayer ».
- Rien ne redemande en boucle. Un état relu plus tard (au retour au premier plan, par exemple) peut redemander le texte une fois, si l'écran l'attend encore.

**Le test**, sur le modèle de la sonde B : chaque cas compte les demandes pendant une seconde, puis réessaie.

| Cas | Demandes du texte | Demandes de l'état | À l'écran |
|---|---|---|---|
| Sonde B : le texte refusé (trop de demandes), l'état servi | 1 | 0 | « Elenchos reçoit trop de demandes… », « Réessayer » |
| B2 : le texte et l'état refusés (trop de demandes) | 1 | 0 | le même avis |
| B3 : le texte et l'état refusés (erreur du serveur) | 1 | 0 | « Ça n'a pas marché », « Réessayer » |
| B4 : le texte refusé (l'étape a changé), l'état refusé (erreur du serveur) | 2 | 1 | « Ça n'a pas marché », « Réessayer » |
| B5 : le texte refusé (l'étape a changé), l'état servi | 2 | 1 | le même avis |
| Le bilan refusé (erreur du serveur), après le texte 3 | 1 bilan | 1, la relecture habituelle d'après le texte 3 | « Ça n'a pas marché », « Réessayer » |

Dans chaque cas, « Réessayer », le serveur revenu, mène au texte 2 (ou au bilan). La sonde B et le bilan vérifient aussi que le titre a la main.

B4 et B5 sont les cas de « une relecture lancée par une relecture ne repart pas ». Avec l'état refusé et un autre code (B2, B3), l'état n'est même plus demandé.

**Le même motif ailleurs dans `jeu/public/ecrans/`.** Je cherchais un chargement qui relit l'état sur un refus, et que l'état relu relance. Seul `entree.js` l'avait (`chargerLeTexte`, `chargerLeBilan`). La version en ligne (`38fffe7`) porte les deux mêmes lignes : lu, pas joué. Ailleurs :
- `cercles.js` (`chargerCercle`, `chargerInviter`) et `revelation.js` (`chargerRevelation`) : seul un refus faute de session relit l'état. La session est alors oubliée, et l'état relu sort de ces écrans. Dans `cercles.js`, les commentaires le disent : relire sur un autre refus « relancerait ce chargement, en boucle ».
- `reglages.js` (`chargerReglages`) : relit l'état pour « l'étape a changé » ou « faute de session », une fois. Le chargement est marqué fait avant : l'état relu ne le relance pas.
- `repondre.js` (`signaler`) : relit l'état pour quatre codes, une fois par texte. Le signalement n'est jamais renvoyé pour le même texte.
- `compte.js` (`chargerRejoindre`) : tout refus finit le défi (`finirRejoindre`), puis relit l'état, une fois. Rejoindre ne se recharge qu'après un nouveau geste : pas de boucle. Mais un refus passager (trop de demandes) sort le joueur de Rejoindre. Lu, pas joué, pas changé.
- `moi.js` (`lire`) et `aujourdhui.js` (`chargerAujourdhui`) : relisent l'état pour « l'étape a changé » ou « faute de session » seulement. Pour tout autre refus : un avis, ou rien. Ils n'ont pas la garde d'une relecture dans une relecture. Une boucle n'y viendrait que si le serveur refusait encore « l'étape a changé » alors que son état dit le contraire. J'ai lu les deux routes du vrai serveur : elles refusent « l'étape a changé » quand la session n'est pas celle d'un compte. Je n'ai pas lu comment l'état choisit son écran. Pas changé, pas joué.
- Ce n'est donc pas le même défaut ailleurs : rien d'autre n'est corrigé.

## Constat 2 : la note, règle 1, et les remarques 4 et 5 (`c19727c`)

**Ce qui est fait**, dans `docs/etape-6/sortie/note-mise-en-ligne.md` :
- La règle 1 suit le second texte de la revue (point 5) : la troisième puce coupée en deux, et la règle des heures après. Ce texte ne touche pas la lettre de D-119.
- Remarque 5 : la parenthèse vient après « coupez le jeu ».
- Remarque 4 : « marche parfois. Dans ce cas, elle peut ne pas suivre un « Me déconnecter » fait ailleurs, jusqu'à ce qu'on la recharge. »
- Les renvois citent la revue du septième tour.

**La règle 1, en entier :**

> 1. **Après un retour en arrière, il reste toujours un geste à faire. Et jamais de retour en arrière entre 17h30 et 18h30.** Revenir en arrière, c'est remettre en ligne la version d'avant (`38fffe7`). Pendant le chevauchement, elle démarre alors après la nouvelle.
>    - Si la nouvelle tourne encore après (le retour a échoué, ou a été annulé), elle a perdu ses droits sur la coupure : redémarrez-la tout de suite, puis faites le contrôle.
>    - Si le retour est allé au bout, seule l'ancienne tourne, et elle ignore la coupure. Remettez la nouvelle avec nous dès que possible, puis faites le contrôle.
>    - Sachez qu'après ce retour, s'il va au bout, la coupure ne tient plus : un jeu coupé se rouvre, et le lien ne coupe plus rien. Pour couper, il reste la mise à zéro du serveur, avec nous.
>    - Entre 17h30 et 18h30, ne revenez jamais en arrière : chaque démarrage peut retarder d'une minute ou deux le message de 18h.
>    - En cas de fuite de données, coupez le jeu (par le lien, ou, s'il n'existe pas ou ne coupe plus, par la mise à zéro du serveur, avec nous) : c'est permis à toute heure.

**La puce « Les pages déjà ouvertes dans Chrome », en entier :**

> - **Les pages déjà ouvertes dans Chrome** gardent l'ancienne version jusqu'à ce qu'on les recharge. D'ici là, elles ne suivent pas un « Me déconnecter » fait dans une autre page. Une page ouverte pendant le chevauchement, avec un morceau de chaque version, marche parfois. Dans ce cas, elle peut ne pas suivre un « Me déconnecter » fait ailleurs, jusqu'à ce qu'on la recharge.

**La contre-épreuve**, par un script sur la note :
- les mots de D-119 point 2 a à e y sont chacun une fois ;
- la phrase de 2 b est, à elle seule, la troisième puce de la règle 1 ;
- « sauf fuite » n'y est plus.

## Constat 3 : les tests des sondes G et M (`0b469c3`)

- **Sonde G.** La relecture de `relire` est en route (l'état retenu). Le lien de Léa s'ouvre, puis sa carte, puis sa feuille « Qui, durée, droits », et « Fermer » a la main. L'état revient. Le test vérifie deux choses : la feuille reste ouverte, et le titre de la carte, derrière elle, n'a pas la main.
- **Sonde M.** Un envoi d'« Effacer mes réponses » efface au serveur, puis sa réponse se perd. Ensuite, le lien de Léa, et son accord, qui range une nouvelle session. Celle-ci disparaît au serveur : la réponse suivante demande la carte. L'effacement est refusé faute de session. L'écran dit « Rien n'a été effacé. », et pas « C'est effacé, ou ça le sera. ».
- Les écrans de fin attendus se lisent par leur nom (`ecranDeFin`) : un échec dit lequel s'est montré.

## Remarque 1 : la garde du numéro dans `relire` (`5742c87`)

- **Correction du rapport du septième tour.** Il disait que l'effet de cette garde « ne se voit pas ». C'est faux. Sans elle, la main va au titre de l'écran d'un autre défi : le titre de la carte de Léa, derrière sa feuille ouverte (sonde G), ou le titre de son texte (sonde G2 de la revue).
- Le commentaire de `relire` le dit maintenant. Commentaire seul.

## Constat 4 : deux envois d'« Effacer mes réponses » en route (`19c61c1`)

- Les envois en route sont comptés pour la session (`envoisEnRoute`).
- Un refus faute de session, revenu pendant qu'un autre envoi est en route, dit « C'est effacé, ou ça le sera. ». Cet autre envoi a pu effacer, et sa réponse peut encore venir.
- Le compte repart de zéro avec une nouvelle session. Un envoi de l'ancienne session, revenu ensuite, ne le décompte pas.
- **Le test, sonde D.** Le premier envoi efface, et sa réponse tarde. Le lien de Léa s'ouvre ; le joueur refuse sa carte, puis efface de nouveau. Le second envoi est refusé faute de session : « C'est effacé, ou ça le sera. ». Quand le premier se perd, l'écran reste, sans avis.

## Remarque 2 : la main au titre du premier texte (`8483413`)

- `ouvrirLeLien` donne la main au titre quand le premier texte arrive. Ce texte remplace l'attente sous le même choix (« lien »), et l'application ne donne la main qu'au changement de choix.
- C'est après la garde du numéro : un lien plus récent, touché pendant l'échange, garde la main.
- **Le test, sonde L** : à froid, par un lien, le titre du premier texte a la main.

## Les vérifications

Elles ont tourné sur `8483413`, au premier plan. La base jetable était au port 55111 ; elle est arrêtée, et son dossier effacé.

| Vérification | Résultat |
|---|---|
| Les types (`tsconfig.json`, `tsconfig.interface.json`) | 0 erreur, 0 erreur |
| `controle` | code 0, « Contrôle : OK » |
| `npm run build` | 203 sur 203 (13 suites) |
| Les tests de l'interface | 43 sur 43 (8 suites) |
| Le socle, avec la base | 697 sur 697 (78 suites), 179 s |
| Le navigateur, en entier, avec la base, en deux moitiés | 438 sur 438 : 186 (40 suites, 223 s), puis 252 (42 suites, 321 s) |

Le navigateur compte 10 tests de plus qu'au septième tour (428) : B, B2 à B5, le bilan, G, L, M et D.

Pendant le travail, les tests de l'entrée et de « Rien n'a été effacé » ont aussi tourné sur la version finale : 125 sur 125 (25 suites, 144 s).

## Les contre-épreuves

Chaque garde a été retirée seule, sur la version finale. Les tests de l'entrée et de « Rien n'a été effacé » (125) ont tourné à chaque fois. Le fichier a été remis après chaque essai, puis comparé à la version finale.

| Ce que j'ai retiré | Résultat |
|---|---|
| La règle des trois codes : tout refus relit l'état, comme avant (texte et bilan) | 6 échecs : B, B2, B3, B4, B5 et le bilan. En une seconde : 95, 97 et 99 demandes du texte au lieu d'une ; 99 et 136 au lieu de deux ; 153 demandes du bilan au lieu d'une |
| La garde d'une relecture dans une relecture (`relectures`) | 2 échecs : B4 et B5, avec 172 et 173 demandes du texte au lieu de deux |
| La règle, dans `chargerLeBilan` seul | 1 échec : le bilan, avec 94 demandes au lieu d'une |
| La garde du numéro dans `relire` | 1 échec : la sonde G. Le titre de la carte, derrière la feuille, a la main |
| L'oubli de la marque à une nouvelle session | 1 échec : la sonde M |
| Le compte des envois en route | 1 échec : la sonde D |
| La main au titre dans `ouvrirLeLien` | 1 échec : la sonde L |

Deux précisions :
- **Les tests de la boucle comptent avant d'attendre « Réessayer ».** Une première version attendait le bouton d'abord : contre l'ancien code, elle échouait au bout de 30 secondes, sans dire le compte. Elle est reprise : ils échouent maintenant sur le compte.
- **Les sondes M et D.** Seules, leurs contre-épreuves ont fait échouer leur test, et lui seul (124 sur 125). L'échec était alors l'attente de l'écran attendu. Les deux tests lisent maintenant le nom de l'écran de fin. Rejoués avec les deux gardes retirées ensemble, ils disent l'écran qui s'est montré à la place : « incertain » au lieu de « rien effacé » pour M, l'inverse pour D.

## Un défaut de forme

- Le message du commit `f62e1f7` n'a pas de ligne vide après son titre.
- Conséquence : `git log --oneline` montre tout le message sur une ligne. Le contenu est entier.
- Je ne l'ai pas repris : ce serait réécrire l'historique, que le brief interdit. Les cinq commits suivants ont la ligne vide.
- Si vous voulez le reprendre, c'est à décider avant toute poussée.

## Ce qui n'a pas été vérifié

- **Remarque 3 : `relire` attend toute la relecture avant de donner la main**, envoi de l'abonnement compris. Rien n'est construit. Lu, pas joué.
- **Remarque 6 : la relecture lancée par `relire` redessine l'écran d'un autre défi.** Une feuille ouverte y perd la main : après le retour de l'état, la main n'est plus sur rien (sonde G de la revue ; je ne l'ai pas mesuré moi-même). C'est le dessin de l'application, ancien, hors de portée du module. Rien n'est construit. Le test de la sonde G vérifie seulement que la main ne va pas au titre derrière la feuille.
- **Le vrai serveur.** Tout a tourné contre le faux serveur des tests. La boucle et sa correction n'ont été essayées ni contre le vrai serveur, ni sur la version en ligne.
- **VoiceOver.** L'écran « Réessayer » n'a pas de titre : seul l'avis parle, et il naît avec l'écran. Que VoiceOver le lise à son arrivée n'est pas vérifié. Pour la main au titre, je n'ai mesuré que l'élément qui a la main dans Chromium. Un avis d'UX serait utile sur ces deux points.
- **Le texte suivant sans réponse du réseau, sans changement.** Ce n'est pas un refus, donc hors du constat. Après « Texte suivant », l'écran montre de nouveau le texte 1 sous « Elenchos ne répond pas pour l'instant. », sans « Réessayer ». Au premier chargement, c'est l'attente avec cet avis, sans bouton. Lu, pas joué.
- **Les autres écrans du lien** (ses issues, son écran « injoignable ») : la même règle de la main au titre s'y appliquerait. Pas changé, pas mesuré.
- **`compte.js`, Rejoindre** : un refus passager sort le joueur de Rejoindre (voir constat 1). Pas joué.
- **`moi.js` et `aujourdhui.js`** : la boucle n'y viendrait que d'un serveur incohérent (voir constat 1). Pas joué.
- **Les durées.** Les tests de la boucle comptent pendant une seconde ; les vérifications négatives attendent 300 millisecondes. Je n'ai pas mesuré leur tenue sous une charge connue.
- **La note.** Ses nouveaux mots n'ont pas été relus par Cohérence.
- **Les appareils.** Rien sur un vrai téléphone, ni dans WebKit, ni chez Scalingo.
- Ces vérifications et ces contre-épreuves sont celles de l'auteur. La revue du tour reste à faire.

## État laissé

- La branche `integration-1-porte-web` est à `8483413`, dans la copie de travail de l'intégration. Rien n'est poussé.
- L'arbre est propre, sauf `jeu/node_modules`, jamais ajouté.
- La base jetable du port 55111 est arrêtée, son dossier effacé. Je n'ai touché à aucune autre base, à aucun autre processus.
- Je n'ai rien ouvert sous `jeu/textes/`, sous `docs/essai/`, ni dans aucun dossier `a-ne-pas-ouvrir`. Je n'ai lancé aucun processus détaché.
