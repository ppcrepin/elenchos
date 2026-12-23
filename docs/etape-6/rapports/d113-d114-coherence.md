<!-- *Recopié par l'orchestrateur.*, recopié mot pour mot par l'orchestrateur (23 décembre 2026). -->

# Cohérence : D-113 et D-114

Sources relues : `docs/decisions.md` en entier, `docs/projet.md`, `docs/produit.md`, `docs/onboarding.md`, `docs/vision.md` (recherche ciblée), les cinq rapports cités et `jeu/CONTRAT.md` (C6, C7). Aucun dossier « a-ne-pas-ouvrir » ouvert.

## Verdicts

- **D-113 : compatible avec réserves.** Fidèle au texte proposé par la seconde revue de code. Le partage par délégation est juste. Cinq corrections, dont une de statut (« Règle écrite dans C6 » n'est pas vrai dans le dépôt que j'ai lu).
- **D-114 : compatible avec réserves.** Aucune règle du jeu ni la promesse ne bougent, donc la délégation tient. Mais l'entrée tait une décision du porteur qu'elle élargit (D-022) et une condition posée par sa propre source pour le défi d'entrée (UX et Juridique sur la carte d'accord). Son titre dit aussi plus que ce qui est décidé.

Lignes rouges (§9) : aucune touchée, ni par l'une ni par l'autre.

---

## D-113 : corrections

**1. « Précise » est trop faible : l'entrée restreint D-109 point 1, et précise aussi le point 2.**
- Livrable : « **Précise D-109 point 1.** »
- Source : seconde revue, question 3 : « La première moitié, « jamais », devient fausse » ; et en fin de rapport : « D-113 préciserait D-109 points 1 et 2 ».
- Texte corrigé : « **Modifie D-109 point 1, pour son « jamais », et précise son point 2.** Le « jamais » de la phrase « un événement sans geste […] ne touche jamais à la session vivante d'une autre page » ne vaut plus que pour le jeton rangé par le navigateur : […]. Au point 2, « Elle reste si le navigateur garde la session d'une autre page » se lit de même. »

**2. Le coût pour le joueur a disparu (point 3).**
- Source : « Le coût : un joueur renvoyé à l'accueil sans explication, qui se reconnecte par Google. »
- Livrable : garde seulement le remède (« Une connexion par Google rend le jeu et le message »).
- Texte corrigé, à ajouter au point 3 : « Le coût : le joueur de l'autre page est renvoyé à l'accueil sans explication. »

**3. Statut inexact au point 5 : « Règle écrite dans `jeu/CONTRAT.md`, C6, qui renvoie à cette entrée. »**
- Dans la copie de travail que j'ai lue, C6 (ligne 955 et suivantes) ne cite ni D-113 ni D-109. Il dit encore « Une page qui n'a plus de jeton n'en efface aucun ».
- La revue a tourné sur une copie détachée de `294dbc3`. Je n'ai pas pu vérifier si elle est fusionnée ailleurs.
- La revue demande en plus deux retouches de C6 (constats B et C), présentées comme restant à faire.
- Texte corrigé : « **Règle à porter dans `jeu/CONTRAT.md`, C6**, à la fusion de la version relue (`294dbc3`) : la phrase « le journal la précisera » devient un renvoi à cette entrée, et « ou tout de suite si elles sont visibles » devient « ou tout de suite si elles entendent le changement », aux deux endroits (seconde revue, constats B et C). »
- Si la fusion est déjà faite sur une autre branche, garder la phrase actuelle et nommer le commit.

**4. Limites de la source omises.**
- Source : « Rien sur un vrai Chrome Android : ni l'événement `storage` entre un onglet et la fenêtre de l'icône, ni les pages gelées » ; trois choses « à faire avant un deuxième joueur dans Chrome ».
- Texte corrigé, point nouveau : « **Limites.** Vu dans Chromium seulement, jamais sur un vrai Chrome Android. Restent dus avant un deuxième joueur dans le navigateur (D-109 point 3) : stabiliser le test des deux pages qui reviennent ensemble, et jouer en test le cas normal de l'icône et de Chrome sur le même jeton (seconde revue, constats A et D). Rien ne retient le père seul. »

**5. Options écartées et circuit absents ; la ligne au porteur n'est pas écrite.**
- L'usage du journal (D-109 point 1) nomme l'option écartée. D-102 point 1 demande le circuit et une ligne dite après coup. D-109 point 4 donnait sa ligne.
- Texte corrigé, à ajouter :
  - « Écartés : une marque qui distinguerait un stockage vidé par un geste (elle changerait « Qui, durée, droits ») ; laisser l'autre page reprendre sa session (cela annulerait aussi un vrai « Me déconnecter »). »
  - « Relu par Cohérence et par le Vérificateur (rapports à nommer). »
  - « Ferme l'annonce de numérotation de D-110 point 5, D-111 point 5 et D-112 point 5. »
- Ligne proposée pour le porteur, mots à faire relire par UX : « Dans Chrome, si le jeu se déconnecte tout seul dans une fenêtre, il se ferme aussi dans les autres. Votre père se reconnecte avec Google et retrouve tout. C'est très rare. »

**Fidèle, à laisser.** Les points 2 et 4 reprennent le texte proposé mot pour mot. « (raisonnement, pas mesure) » est un ajout exact. « Ne change pas : l'iPhone, D-108, D-109 points 3 à 5 » est exact : la ligne dite au porteur par D-109 point 4 reste vraie.

**Vocabulaire.** Rien à signaler : jeton, session, marque, abonnement sont ceux de D-109.

---

## D-114 : corrections

**6. Le titre dit plus que la décision.**
- Livrable : « Deviner montre d'avance toutes les réponses ».
- Point 2 de l'entrée et source : la rangée montre « la position de chaque réponse » ; les raisons se lisent une par une.
- Texte corrigé : « D-114 — Deviner et Répondre : le même chemin chaque jour, et Deviner montre d'avance la position de chaque réponse ».

**7. D-022 n'est pas citée, alors que l'entrée l'élargit, entrée comprise.**
- D-022 (décision du porteur) : « Les maquettes de la journée et de l'entrée (D-011, D-014) restent telles quelles. »
- Les entrées voisines le disent : D-104 point 2 « élargit l'exception de D-022 », D-106 point 1 aussi. Le rapport d'UX le dit pour cette maquette : « D-022 (choix du porteur) : l'exception s'élargit encore ».
- Texte corrigé, au point 6 : « **Élargit l'exception à D-022** pour le chemin de Deviner, de Répondre et du défi d'entrée, après D-038, D-104 et D-106 ; D-112, demande du porteur, l'impose pour les petits écrans, pas pour les grands. »

**8. « Touche » D-112 point 2 : c'est une modification, à dire avec ce mot.**
- D-112 point 2 : « Pour y arriver, dans cet ordre : resserrer […] ; couper des mots […] ; répartir ».
- L'entrée explique bien l'écart. Seul le mot est en dessous.
- Texte corrigé : « **Modifie D-112 point 2 pour Deviner, Répondre et le défi** : la répartition n'y est plus le dernier recours, elle vaut aussi sur les grands écrans […] ».

**9. Le défi d'entrée : désaccord et condition de la source omis ; parcours validé non cité.**
- Livrable, point 1 : « Le défi d'entrée suit le même chemin ».
- Source (Game design) : « La maquette laisse l'entrée telle quelle, et l'audit la coupe seulement si besoin » ; « Si le défi suit : cela touche aussi le parcours d'entrée validé (`onboarding.md`). La carte d'accord, qui s'ouvre au premier toucher (1.3), arriverait sur l'écran de l'avis : à vérifier par UX et Juridique. »
- Rapport d'UX : « Les écrans de l'entrée qui reprennent Répondre : pas touchés. » Seul Game design recommande ce point.
- Le point 6 ne cite `docs/onboarding.md` que pour « la dernière se déduit ».
- Textes corrigés :
  - au point 4 : « Pour le défi, seul Game design recommande le chemin fixe : la maquette d'Aujourd'hui n'y touche pas, l'audit ne le coupe que sur petit écran. »
  - au point 6 : « `docs/onboarding.md`, étapes 2 et 3 (D-006), et `docs/produit.md` §5 : le premier texte et les cinq positions ne sont plus sur le même écran. **Condition** : UX et Juridique disent sur quel écran s'ouvre la carte d'accord, avant la construction du défi. Le texte de la carte (D-061 point 1, D-075) ne change pas ; s'il devait changer, la question irait au porteur. »

**10. Statuts : une hypothèse écrite comme un fait, une rangée non mesurée.**
- Livrable, point 3 : « Deviner se joue par déduction sur la forme de la manche ».
- Source : « Rien ne prouve encore que les joueurs comparent les cartes » ; « La place des positions dans la rangée n'est pas mesurée […] Si la rangée ne tient pas, UX le dit » ; « Mots et dessin : UX et Direction artistique » ; la maquette de Deviner « n'est pas encore validée ».
- Textes corrigés :
  - point 3 : « **Raison (hypothèse de Game design, jamais vue avec de vrais joueurs).** D'après Game design, Deviner se joue […] ».
  - point 2 : « La rangée avec les positions n'est ni dessinée ni mesurée : mots et dessin à UX et à la Direction artistique, qui n'ont pas encore vu cet ajout, dans la règle de D-012 (aucune couleur ne distingue une position). Si elle ne tient pas sur l'iPhone SE, UX le dit et l'entrée est reprise. »

**11. Une imprécision de fidélité au point 4.**
- Livrable : « sa première page, sur iPhone SE, cache déjà la carte suivante ».
- Source : « sa première page ne montre pas la carte 3 ». La page 1 de l'audit montre les cartes 1 et 2.
- Texte corrigé : « sa première page, sur iPhone SE, ne montre déjà pas la troisième carte ».

**12. La liste des écrans de D-014 est incomplète, et N16 n'en fait pas partie.**
- Livrable : « D-014 (écrans 2.1, 2.3, 1.2 et N16) ».
- Audit 3.4 : Répondre touche 2.3, 1.12 et 5.12 ; Deviner touche 2.1 et 5.8. N16 est un écran de l'annexe de `docs/etape-6/contenu-test.md`, hors des 51 maquettes.
- Texte corrigé : « D-014 (écrans 2.1 et 5.8 ; 2.3, 1.12 et 5.12 ; 1.2) et l'écran N16 (entrée du créateur, hors maquettes) ».

**13. Vocabulaire.**
- « l'avis » (point 1, deux fois) pour l'écran des cinq niveaux, puis « position » au point 2. Le mot du projet est *position* ; « l'avis » seul se confond avec « l'avis du cercle » (D-025), cité dans la même entrée. Texte corrigé : « le texte, puis la position (écran « Ton avis ? »), puis la raison ».
- « Une rangée » : D-011 emploie « cinq rangées » pour la liste des positions. Écrire « la rangée des réponses » à la première mention, mot du rapport d'UX.
- « réponse », « carte », « manche », « proche posé » : conformes.

**14. Le coût et `projet.md` §2.**
- `projet.md` §2 (validé) : « Deux écrans successifs, ~90 secondes ». `docs/produit.md` §1 et §3 : « environ 90 secondes », « Une minute trente en tout ». Game design le cite (« tenue, avec trois touchers de plus par jour »). L'entrée ne le cite pas.
- Les deux touchers de Deviner valent par manche : un joueur de trois cercles en fait jusqu'à six. C'est ma lecture, les sources ne le chiffrent pas.
- Texte corrigé, au point 5 : « […] deux par manche de trois réponses sur Deviner, donc davantage avec plusieurs cercles. `projet.md` §2 (« ~90 secondes ») : tenu d'après Game design, non mesuré. »

**15. Circuit, D-011 et périmètre.**
- D-011 : le porteur choisit le design. D-106 l'a tenu « par les captures avant et après et par le retour offert ». D-114 change deux écrans validés sans dire comment D-011 est tenu.
- L'entrée ne dit pas ce qu'elle laisse hors d'elle. La maquette d'Aujourd'hui porte d'autres choix qui touchent des décisions et n'ont pas d'entrée : la frise qui quitte l'écran de la raison (D-104 point 2), « À qui est cette réponse ? » (D-014, `docs/produit.md` §5), un écran par cercle au vote, « Passer » en tête de carte.
- Texte corrigé, point nouveau : « **Ne décide pas** les autres choix de la maquette d'Aujourd'hui (la frise sur l'écran de la raison, D-104 point 2 ; les mots de Deviner ; un écran par cercle au vote) : ils auront leur entrée. **D-011** : tenu par des captures montrées au porteur et par le retour offert, comme pour D-106. Relu par Cohérence et par le Vérificateur (rapports à nommer). »
- Au point 7, la source ajoute une mesure utile : « la part des passes sur la dernière carte (D-038), qui peut monter quand cette carte a son propre écran ».

**Fidèle, à laisser.** La forme mixte, la priorité aux positions pas encore posées, « – » pour une réponse passée, le coût du point 5, « préservé par les positions », D-038 et D-052 inchangées, les règles 7 à 9 inchangées. D-024 « sous la première réponse seulement » suit le rapport d'UX. Game design écrivait « inchangée » : la lecture d'UX est la plus exacte, la garder.

**Contradictions internes.** Une seule, le titre contre le point 2 (correction 6).

---

## Questions du brief, en bref

1. **Fidélité.** D-113 : oui, sauf le coût et les limites (corrections 2 et 4). D-114 : oui pour le cœur ; manquent la condition sur le défi, le statut d'hypothèse et la rangée non mesurée (corrections 9 et 10).
2. **Décisions modifiées sans le dire.**
   - D-113 : D-109 point 1 est modifiée sous le mot « précise » (correction 1).
   - D-114 : D-022 n'est pas citée (correction 7) ; le parcours d'entrée validé ne l'est que pour une phrase (correction 9).
   - D-112 point 2 et D-014 sont dites.
   - D-024 est dite, et sa règle de jeu ne change pas.
3. **Partage.**
   - D-113 : comportement technique, rien d'effacé pour de bon, ni règle ni promesse. La délégation est juste.
   - D-114 : aucune règle ne bouge (règles 7 à 9 et 11, jumeau, ordre de D-038, « Valider »). La rangée montre moins que la maquette validée 2.1, qui montrait d'un coup positions et raisons : C-006 (on ne sait rien pendant qu'on devine) n'est pas touchée. Ni D-102 point 3 ni D-110 point 3 ne s'appliquent.
   - Réserve : c'est la troisième entrée déléguée de suite qui élargit D-022, un choix du porteur, et celle-ci atteint l'entrée. La délégation tient si l'écart est dit en clair et le retour offert.
4. **Vocabulaire et statuts.** Corrections 3, 10 et 13.
5. **Passages à aligner pour D-114** (D-113 n'en demande aucun) :
   - `docs/produit.md` §5, « Deviner » : « Sous « À qui sont ces réponses ? », une ligne dit la règle » ; et « les réponses anonymes de la veille, à poser chacune sur un visage ».
   - `docs/produit.md` §5, « Répondre : le texte du jour, ta position, ta raison. Définitif. » : ajouter les trois écrans.
   - `docs/produit.md` §5, « Texte d'entrée (trois fois) : le même écran que pour répondre chaque jour. » : devient « le même chemin ». D-114 rend cette phrase vraie.
   - `docs/produit.md`, annexe : « 2.1 : la ligne qui dit la règle, sous « À qui sont ces réponses ? » ».
   - `docs/produit.md`, « Questions de fond, tranchées après l'essai », point 1 : « Deux exceptions depuis » n'est plus à jour.
   - `docs/onboarding.md`, étape 2 : « trois lignes et les cinq positions (une liste de cinq rangées, D-011) » ; étape 3 : « Au moment de donner sa position, une carte de consentement ».
   - `docs/onboarding.md`, « À quatre : trois réponses, la dernière se déduit » : reste vrai, rien à changer.

---

## Ce qui doit monter au porteur

**Aucune des deux entrées ne demande un QCM préalable.** Trois choses lui reviennent.

1. **D-114, dit après coup, avec des captures et le retour offert** (D-011, précédent de D-106). Le message doit dire trois faits en mots courants :
   - Deviner et Répondre comptent maintenant plus d'écrans, même sur un grand téléphone, où ce n'était pas nécessaire pour ne plus défiler ;
   - cela fait environ trois touchers de plus par jour ;
   - c'est un choix de l'équipe, qu'il peut renverser. Le QCM de Game design est prêt (trois options) s'il veut choisir lui-même.
2. **D-114, le défi d'entrée** : rien ne monte tant que la carte d'accord garde son texte. Si UX ou Juridique demandent d'en changer les mots ou le moment au-delà d'un déplacement d'écran, la question va au porteur (D-006, D-061 point 1).
3. **D-113, une ligne après coup** (correction 5). La question de deux joueurs sur un même téléphone reste ouverte (D-109 point 5) et lui revient si elle se présente.

**À vérifier par l'orchestrateur, pas par le porteur** : D-111 point 2 demande de vérifier que deux comptes dans Chrome sont acceptables. Les sources ne disent pas si le compte de test du porteur et le compte du père passeront par le même navigateur. Si oui, le « très rare » de D-113 point 4 ne tient plus pour ce cercle, et la question de D-109 point 5 se présente tout de suite.

---

## Décisions antérieures touchées par ce rapport

Aucune. Il propose de nommer celles que les deux entrées touchent : D-109 points 1 et 2 ; D-022, D-112 point 2, D-014, D-006 et `docs/onboarding.md`, D-011, `projet.md` §2.

## Limites et doutes

- **Je n'ai pas pu lire l'historique git.** Le constat de la correction 3 vaut pour la copie de travail lue, pas pour une branche que je ne vois pas.
- **Deux affirmations sont des lectures de ma part, pas des faits des sources** : le coût « par manche » avec plusieurs cercles (correction 14) ; « la rangée montre moins que la maquette 2.1 ».
- **La frontière entre « choix courant » et « choix de design du porteur » n'est pas tranchée par les sources pour D-114.** Je retiens la délégation, avec captures et retour offert. Une lecture plus prudente poserait le QCM de Game design avant de construire le défi d'entrée.
- **À tester avec de vraies personnes**, comme le disent les deux rapports : cinq joueurs neufs, cercle fictif de quatre. Regardent-ils la rangée avant le premier visage ? La carte d'accord est-elle lue quand elle arrive sur l'écran de la position ?

Fichiers concernés :
- `docs/decisions.md` (lignes 1023 à 1043)
- `jeu/CONTRAT.md` (C6, ligne 955)
- `docs/produit.md` (§5, lignes 87, 101, 102 ; annexe, ligne 379)
- `docs/onboarding.md` (lignes 20, 21, 76)
- `docs/etape-6/rapports/deconnexion-web-revue-code-2.md`
- `docs/etape-6/rapports/deviner-repondre-sans-defilement-game-design.md`
- `docs/etape-6/rapports/ecrans-qui-defilent-audit.md`
- `docs/etape-6/rapports/aujourdhui-revu-ux-da-2.md`
