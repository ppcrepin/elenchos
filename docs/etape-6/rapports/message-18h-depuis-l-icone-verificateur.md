<!-- *Recopié par l'orchestrateur.*, recopié mot pour mot par l'orchestrateur (23 décembre 2026). -->

# Vérificateur : le message de 18h depuis l'icône

**VERDICT : OK avec corrections mineures.** Les phrases construites sont meilleures que celles en ligne et tiennent les décisions citées. Six corrections sont à faire avant la mise en ligne, dont la version d'Android du téléphone du père à relever.

**NOTE DE CLARTÉ : 8/10.** Un geste par étape, dans l'ordre de l'écran. Seul doute : « l'icône Elenchos » n'est pas visible quand on est dans le jeu.

Lu : les trois rapports, et dans le journal D-010, D-094, D-111 à D-113, D-116 point 2 g, D-117 point 2 a. Je n'ai lu ni le journal en entier, ni `projet.md`, ni le code, sauf les quatre phrases de `jeu/web/textes-web.js`.

## 1. Exactitude

- **`refuseIcone` et `rienAfficheIcone`** sont vraies sur Android 13 et plus, d'après la recherche (1.2).
- **Elles sont fausses dans l'icône sur Android 10 à 12** (recherche, partie 2) : ⓘ y mène à un interrupteur déjà allumé. Comme la version n'est pas lue, elles s'y afficheront quand même.
- **Ce n'est pas un recul.** La phrase en ligne est fausse dans l'icône sur toutes les versions.
- **D-117 point 2 a n'est pas encore tenu** : « la version d'Android du téléphone du père est à relever d'abord ». Elle ne l'est pas.
- **`message.explication`** est vraie dans tous les cas (recherche, partie 2, « Une phrase voisine »).
- **Le choix par `display-mode: standalone`** est le bon critère (recherche, 1.5). Avec « Créer un raccourci », l'icône ouvre un onglet et garde les phrases de l'onglet, qui y sont justes.
- **Point 4** est conforme à ce que la recherche décrit (partie 3, point 2).

## 2. Décisions modifiées

- **D-116 point 2 g : tenu.** La phrase du point 3 est la sienne, mot pour mot.
- **Le repli modifie D-116 point 2 g.** Il retire « te » d'une phrase fixée « mot pour mot » et rompt le parallèle avec l'iPhone.
- **Faut-il le refuser ? Non, mais il ne doit pas se décider seul.**
  - D-112, décision du porteur, l'emporte sur D-116, pris par délégation. Couper des mots est son deuxième levier, et le sens ne perd rien.
  - D-116 accepte déjà deux lignes (« environ 20 px de plus »). Deux lignes ne suffisent donc pas à le déclencher : il faut que l'écran déborde.
  - La nouvelle phrase fait 56 signes contre 112 en ligne. Si l'écran déborde avec elle, la cause est sans doute ailleurs, et la construction doit le signaler plutôt que changer la phrase.
  - S'il est pris, il vaut partout dans le navigateur, fixé à la construction, et il est inscrit comme une modification (texte plus bas).
- **D-117 point 2 a : tenu.** Corriger la phrase longue des Réglages en ligne est le correctif qu'il annonce. La forme courte n'est pas construite, comme il le demande.
- **D-010 point 3 : tenu.** Le bouton qui revient n'ouvre rien sans un toucher.
- **D-094 point 2 : tenu pour les mots.** Aucun ne nomme Android, « Infos sur l'appli » compris. Sa dernière phrase reste due : l'« allez-y » écrit du porteur avant la mise en ligne.
- **D-112 : tenu d'après l'estimation seulement.** `refuseIcone` a 4 signes de moins, `rienAfficheIcone` 9 de plus (deux lignes dans les deux cas), l'explication est plus courte. Rien n'est mesuré.

## 3. Décisions écartées réintroduites

Rien à signaler.

## 4. Lignes rouges

Rien à signaler dans ce que j'ai lu.

## 5. Sur-promesses et inventions

- Rien n'a été vu sur un téléphone, et les trois rapports le disent.
- Le message au porteur doit le dire aussi, en une phrase.
- **« c'est noté » peut être faux.** Chrome bloque le site sept jours après deux bandeaux ignorés. Le jeu affiche alors la phrase de refus alors que le joueur n'a rien refusé. Le bouton qui revient rend ce cas plus facile à atteindre. C'est mieux que l'impasse actuelle, mais c'est à surveiller.

## 6. Clarté

- Les deux phrases se lisent en une fois.
- Je laisse le choix d'UX de ne pas ajouter « sur ton écran d'accueil » : il est raisonnable, et l'essai 1 le vérifie.

## 7. Format

- « Tu » partout, en français.
- **Le nom de ⓘ pour la lecture d'écran doit être posé correctement** (correction 1). Un simple `aria-label` sur un `span` n'est pas lu de façon fiable.

## 8. Niveau d'exigence et circuit

- Circuit tenu : recherche, UX, Cohérence, Vérificateur.
- Front-end doit porter le balisage de ⓘ.
- Un expert ne mettrait pas ces phrases devant le père sans les avoir vues une fois sur un vrai Android. Le porteur en a un, avec le compte de test.

## Les corrections de Cohérence

| Correction | Statut | Quand |
|---|---|---|
| R4, le repli modifie D-116 | à dire si le repli est pris | avant la mise en ligne |
| R9, rappel de l'« allez-y » écrit | à faire | avant la mise en ligne |
| Relever la version d'Android du père (ses limites) | à faire | avant la mise en ligne |
| Nouvelle entrée au journal, par délégation | à faire | avec le commit |
| R5, citation de D-005 | à ne pas recopier dans l'entrée du journal | avec le commit |
| R6, rien d'« icône » dans les nouveaux Réglages | respectée par ce qui est construit | fait |
| R3, forme courte des Réglages | plus tard | avec les nouveaux Réglages, mots à valider par UX |
| R1, R2, la ligne « Avec l'icône… » | plus tard | si l'essai 3 confirme la perte du oui |
| R7, R8, R10, les essais | plus tard | avant d'envoyer les essais au porteur |
| Trace de l'abonnement à montrer à Juridique | plus tard | avant de construire le point 3 |

## Risques pour le père

- **Aucun risque nouveau grave.** Il ne voit ces phrases qu'après un refus ou une fenêtre qui n'apparaît pas.
- **Android 10 à 12** : les deux phrases le mènent à un interrupteur déjà allumé. Le bouton qui revient est son seul filet.
- **Le signe ⓘ** : si la police du jeu ne l'a pas, il lit « touche , puis Notifications ». Jamais vérifié.
- **Le retour dans le jeu** : après avoir allumé l'interrupteur, s'il revient par la liste des applis ouvertes, le jeu peut encore afficher le refus. « Puis rouvre Elenchos. » n'est pas construite, et c'est l'essai 1 qui le dira.
- **Le risque principal reste entier, il n'est pas nouveau** : son « oui » donné dans Chrome peut se perdre quand il pose l'icône (déduit du code). Le bouton reviendrait, sans la ligne qui explique pourquoi, et il peut rater un 18h sans le savoir. À dire au porteur : faire l'essai 3 sur son propre téléphone avant que son père pose l'icône.

## CORRECTIONS PROPOSÉES (avant la mise en ligne)

1. **Balisage de ⓘ**, dans les deux phrases : `<span role="img" aria-label="Infos sur l’appli">ⓘ</span>`.
   - Vérifier que la comparaison de `app.js`, qui efface la ligne posée au bout de 5 secondes, marche encore avec ce balisage.
   - Elle doit comparer à la phrase vraiment posée, icône ou onglet.
2. **Le repli.** Consigne à la construction : « Le repli ne se prend que si l'écran déborde en 360 × 640, pas si la phrase passe seulement sur deux lignes. S'il déborde, le signaler avant de changer la phrase. »
   - S'il est pris, entrée au journal : « Modifie D-116 point 2 g, pour les mots de Chrome seulement : « Pas de relance. Ton téléphone va demander ton accord. » (« te » retiré, pour tenir D-112). La phrase de l'iPhone ne change pas. Par délégation, renversable, à dire au porteur après coup. »
3. **La version d'Android du père**, dans le message qui demande l'« allez-y » : « Avant la mise en ligne, une vérification : la version d'Android du téléphone de votre père (Paramètres, puis « À propos du téléphone »). Sur Android 12 ou moins, le nouveau chemin ne marche pas depuis l'icône. »
   - QCM, premier choix : « Je regarde d'abord (Recommandé) » — une minute, et on sait si la phrase est vraie pour lui.
   - Deuxième choix : « Mettez en ligne sans attendre » — la phrase actuelle est fausse de toute façon ; la nouvelle l'est seulement sur Android 12 ou moins.
4. **Une phrase d'honnêteté**, dans le même message : « Ces phrases viennent de la lecture du code de Chrome. Personne ne les a encore vues sur un téléphone. »
5. **Un essai sur le téléphone Android du porteur**, avant que le père ne voie la version : ouvrir depuis l'icône, refuser, lire la phrase.
   - Le signe ⓘ s'affiche-t-il ?
   - L'appui long sur l'icône montre-t-il ⓘ, puis « Notifications » ?
6. **Mesure au harnais**, en 360 × 640, fenêtre de l'icône simulée : les deux phrases aux trois endroits (attente, Réglages en ligne, avis).
   - Un test doit garder les phrases de l'onglet, mot pour mot, quand la fenêtre n'est pas celle de l'icône.
7. **Entrée au journal**, par délégation.
   - Elle cite pour « après un toucher » le contrat 2.13, D-094 point 3 et D-116 point 2 g, pas D-005 condition 1.
   - Elle dit ce qui n'est pas construit, et que D-117 point 2 a reste dû pour la forme courte.

## CE QUI EST CORRECT

- Les deux phrases « icône », mot pour mot.
- Le choix par `display-mode: standalone`, et non par `icone.installee()`.
- « Pas de relance. Ton téléphone va te demander ton accord. »
- Le bouton qui revient sur « à demander », sans mot nouveau.
- Ne rien construire pour Android 10 à 12 avant de connaître les versions.
- Ne pas construire « Avec l'icône, il faut redonner ton accord. » avant l'essai 3.
- Ne rien mettre d'« icône » dans les nouveaux Réglages.

## Décisions antérieures touchées

- D-116 point 2 g, seulement si le repli est pris.
- D-117 point 2 a : la phrase en ligne est corrigée, la version du père reste à relever.
- D-094 point 2 et D-075 : l'« allez-y » écrit reste dû.

## Limites et doutes

- **Hypothèse non vérifiée** : la branche garde l'écran en ligne, avec le titre « Le message de 18h » au-dessus de la nouvelle explication. Si ce titre n'y est plus, rien ne change à mon verdict.
- Je ne sais pas si le jeu refait l'abonnement tout seul quand l'interrupteur d'Android est rallumé. L'essai 1, étape 12, le dira.
- À voir avec de vraies personnes : le père quitte-t-il le jeu seul pour trouver l'icône ?

Fichiers :
- `docs/etape-6/rapports/message-18h-depuis-l-icone-ux.md`
- `docs/etape-6/rapports/chrome-depuis-l-icone-notifications.md`
- `docs/etape-6/rapports/message-18h-depuis-l-icone-coherence.md`
- `docs/decisions.md`
- `jeu/web/textes-web.js` (lignes 56 à 59)

Aucun fichier modifié.
