<!-- *Recopié par l'orchestrateur.*, recopié mot pour mot par l'orchestrateur (23 décembre 2026). -->

# Vérificateur : D-113 et D-114

## Verdicts

- **D-113 : OK avec corrections.** L'entrée est fidèle à sa source et la délégation est juste. Mais la ligne pour le porteur décrit au présent un comportement qui n'est pas encore en ligne, et affirme une rareté qui n'est qu'un raisonnement.
- **D-114 : OK avec corrections.** Pas de QCM avant la construction du défi : je rejoins Cohérence. Deux conditions manquent pourtant : l'avis d'UX sur le défi lui-même, et le moment où le porteur voit les captures.

Notes de clarté : D-113, 7/10 (dense, mais chaque point dit une chose). D-114, 6,5/10 (neuf points bien rangés ; un mot ambigu, un objet non défini).

Lignes rouges (§9) et décisions écartées (§10) : rien à signaler pour les deux entrées.

---

## Réponses aux cinq questions

**1. Les corrections de Cohérence.** Les quinze sont faites, et bien faites. Un seul écart, qui est une amélioration : la ligne au porteur dit « On se reconnecte » au lieu de « Votre père se reconnecte ». C'est plus exact, car le porteur a lui-même un compte dans Chrome (D-111).

**2. Exactitude.**
- D-113 suit la seconde revue de code. Quatre écarts, tous mineurs (corrections 1 à 4).
- D-114 suit le rapport de Game design. J'ai vérifié la rangée dans la maquette (section 1.5) et le découpage du défi dans l'audit (section 3.4). Aucune affirmation fausse.
- Sur-promesses : « C'est très rare » dans la ligne au porteur (D-113 point 8). Rien dans D-114 : l'hypothèse de Game design y est dite comme telle.

**3. Le partage.**
- D-113 : comportement technique, rien d'effacé pour de bon, ni règle ni promesse. La délégation tient.
- D-114, Deviner et Répondre : la délégation tient. La maquette d'UX et de la Direction artistique et Game design recommandent tous le chemin fixe ; seul l'audit diverge. Aucune règle du jeu ne bouge, et `docs/vision.md` ne décrit pas ce parcours.
- D-114, le défi : pas de QCM préalable, pour trois raisons.
  - Sur un petit écran, l'audit coupe déjà le défi en « lire » puis « ton avis ». D-114 n'ajoute que les grands écrans.
  - `docs/produit.md` §5 dit du texte d'entrée : « le même écran que pour répondre chaque jour. On apprend en jouant. » Si Répondre passe à trois écrans, c'est le défi laissé tel quel qui s'écarterait d'une phrase validée.
  - Le porteur a demandé l'autonomie le jour même (D-102).
- Réserve : pour le défi, la délégation repose sur un seul avis. UX a écrit que les écrans de l'entrée ne sont « pas touchés » et ne les a pas mesurés. C'est un défaut de circuit, que la correction 6 lève sans QCM.
- D-022 est élargie par délégation pour la quatrième fois. Cela reste acceptable si l'écart est dit en clair au porteur, avec des captures, avant l'envoi à Apple (correction 7).

**4. Clarté pour un agent dans une semaine.**
- D-113 : lisible. Le point 7 mêle trois sujets (le contrat, ce qui ne change pas, la numérotation) ; c'est tolérable.
- D-114 : deux obstacles. « L'entrée est reprise » (point 2) se confond avec le défi d'entrée. « La rangée des réponses » n'est pas décrite (corrections 8 et 9).

**5. La ligne pour le porteur (D-113 point 8).** Elle est courte et sans code. Elle a quatre défauts.
- Elle est au présent, alors que la règle n'est pas dans `jeu/CONTRAT.md` : le point 7 de l'entrée dit qu'elle y entrera « à la fusion ».
- « Fenêtre » ne dit rien sur un téléphone. La ligne de D-109 disait « par l'icône et dans Chrome ».
- « C'est très rare » est affirmé, alors que le point 5 de l'entrée dit « raisonnement, pas mesure ».
- Elle ne dit pas que c'est un choix de l'équipe, ni qu'il peut y revenir.

---

## Corrections

### D-113

**1. Point 8, la ligne pour le porteur.** Remplacer par :
> « Un autre choix pour le jeu dans Chrome. Il arrivera avec une prochaine mise à jour. Si le jeu se déconnecte tout seul, il se ferme partout sur le téléphone : dans l'icône et dans Chrome. On se reconnecte avec Google et on retrouve tout. Cela ne devrait presque jamais arriver. Vous pouvez me demander de revenir dessus. »

Ajouter après la ligne : « Dite avec l'annonce de la mise en ligne qui porte ce comportement (D-102 point 2), pas avant. » Les mots restent à relire par UX.

**2. Point 5, la rareté.** Ajouter à la fin :
> « À vérifier par l'équipe avant l'invitation du père (D-111 point 2) : si le compte de test du porteur a été ouvert dans le Chrome du téléphone du père, le cas n'est plus rare pour ce cercle, et la question de D-109 point 5 se pose tout de suite. »

Les sources ne disent pas sur quel téléphone ce compte a été ouvert. « Rien ne retient le père seul » (point 6) en dépend.

**3. Point 6, les limites.** La revue liste comme dus avant un deuxième joueur les constats A, B et C ; elle classe D comme « faible », sans échéance. Écrire :
> « […] stabiliser le test des deux pages qui reviennent ensemble (seconde revue, constat A), et, par prudence de l'équipe, jouer en test le cas normal de l'icône et de Chrome sur le même jeton (constat D). »

**4. Point 7, le contrat.** La revue demande aussi une ligne dans les limites de C6 (constat F). Ajouter après « (seconde revue, constats B et C) » :
> « ; une ligne s'ajoute aux limites de C6 : si « Tout effacer » est en vol quand une autre page se déconnecte, rien n'est effacé et rien ne le dit (constat F, vu dans le code seulement, à côté du cas déjà signalé à Juridique). »

**5. En-tête.** Remplacer « Vérificateur à nommer » par le nom du fichier où ce rapport sera recopié, suivi de « OK avec corrections, appliquées ». Même correction dans l'en-tête de D-114.

### D-114

**6. Point 6, la condition.** Remplacer la phrase « UX et Juridique disent sur quel écran s'ouvre la carte d'accord, avant la construction du défi. » par :
> « **Conditions, avant la construction du défi** : UX donne son avis sur le chemin fixe du défi, qu'il n'a ni dessiné ni mesuré ; UX et Juridique disent sur quel écran s'ouvre la carte d'accord, question qui se pose déjà sur petit écran, où l'audit coupe le défi. Si UX ne recommande pas le chemin fixe du défi, l'équipe n'a pas de recommandation commune : le défi ne se coupe alors que sur petit écran (D-112), ou la question va au porteur. »

La suite du point (le texte de la carte, D-061 point 1, D-075) ne change pas.

**7. Point 7, D-011 et le moment.** Remplacer « tenu par des captures montrées au porteur et par le retour offert, comme pour D-106 » par :
> « tenu par des captures montrées au porteur et par le retour offert, comme pour D-106. Le message part dès que Répondre en trois écrans et la rangée de Deviner sont dessinés, avant le début de la construction du défi, sans attendre sa réponse (D-102), et en tout cas avant l'envoi à Apple. »

Raison : la rangée n'est « ni dessinée ni mesurée », donc aucune capture n'existe encore. D-106 posait aussi comme condition que le porteur voie les captures avant l'envoi à Apple.

**8. Point 2, mot ambigu.** Remplacer « UX le dit et l'entrée est reprise » par « UX le dit et cette décision est reprise ».

**9. Point 2, la rangée.** À la première mention, écrire :
> « La rangée des réponses (dans la maquette d'Aujourd'hui : un rond par réponse, à côté de « À qui est cette réponse ? », qui porte l'initiale du proche posé ou le numéro de la réponse) montre **sur chaque écran la position de chaque réponse** […] »

Retirer « en tête » : la maquette place la rangée à droite de la question.

**10. Point 1, le défi.** Remplacer « (le texte, puis la position) » par « (le texte, puis la position ; la raison, « Et Thomas ? » et la révélation immédiate ne changent pas) ». Sans cela, un agent peut croire que le défi perd la raison (`docs/onboarding.md`, étape 4).

**11. Point 2, « Valider ».** Ajouter une phrase tirée des deux sources : « « Réponse suivante » mène d'un écran à l'autre ; « Valider » et sa ligne (D-052) sont sur la dernière réponse. »

**12. Point 7, le QCM de Game design.** Son option recommandée dit « Deviner montre d'avance toutes les réponses à deviner », formule que Cohérence a fait retirer du titre, et il ne parle pas du défi. Écrire :
> « le QCM de Game design (trois options) est prêt s'il veut choisir lui-même, une fois son option recommandée alignée sur le titre de cette entrée (« la position de chaque réponse ») ; il ne couvre pas le défi. »

---

## Ce qui monte au porteur, et quand

Aucun QCM préalable. Trois messages lui sont dus, plus une question conditionnelle.

1. **D-114, un message avec captures.** Il part dès que les écrans sont dessinés, avant le début de la construction du défi et avant l'envoi à Apple, sans attendre sa réponse. Il dit quatre faits en mots courants :
   - Répondre passe de deux écrans à trois, et Deviner montre une réponse par écran, même sur un grand téléphone où ce n'était pas nécessaire pour ne plus défiler ;
   - cela fait environ trois touchers de plus par jour ;
   - le défi d'entrée suit le même chemin ;
   - c'est un choix de l'équipe, sur des écrans qu'il avait choisi de garder en octobre, et il peut revenir en arrière ou demander à choisir lui-même.

   Ce message passe par le circuit complet (UX, Cohérence, Vérificateur).
2. **D-113, la ligne de la correction 1.** Elle part avec l'annonce de la mise en ligne qui porte ce comportement.
3. **D-114, le défi, si une condition tombe.** Un QCM, seulement si UX ne recommande pas le chemin fixe du défi, ou si UX ou Juridique demandent de changer le texte ou le moment de la carte d'accord au-delà d'un déplacement d'écran.
4. **Deux joueurs sur un même téléphone (D-109 point 5).** Un QCM, seulement si la vérification de la correction 2 montre que le compte de test et le compte du père passent par le même Chrome. C'est alors à poser avant l'invitation du père.

---

## Ce qui est correct, à ne pas retoucher

- D-113 : les points 1 à 4, dont « Modifie D-109 point 1, pour son « jamais » », le coût dit au point 3 et les options écartées.
- D-114 : le titre ; le point 3 et son statut d'hypothèse ; les désaccords nommés au point 4 ; le coût du point 5 (« tenu d'après Game design, non mesuré ») ; le point 6 sur D-112, D-022, D-014 et N16 ; « Ne décide pas » ; les points 8 et 9.

## Décisions antérieures touchées par ce rapport

Aucune. Les corrections 6 et 7 durcissent les conditions de D-114 sans changer ce qu'elle décide.

## Limites et doutes

- Je n'ai pas lu l'historique git. « La règle n'est pas dans le contrat » vaut pour la copie de travail : la phrase « le journal la précisera » n'y figure pas dans `jeu/CONTRAT.md`.
- Je n'ai pas relu la première revue de code (`deconnexion-web-revue-code.md`). Dans l'audit, je n'ai lu que la section 3.4 ; dans la maquette d'Aujourd'hui, les sections 1.5, 2 et 3. Je n'ai pas vérifié N16 dans `docs/etape-6/contenu-test.md`.
- Ma lecture du défi s'appuie sur la phrase de `docs/produit.md` §5. C'est une interprétation, pas un arbitrage du porteur.
- Second regard, pas regard indépendant : même limite que celle écrite dans `CLAUDE.md`.
- À tester avec de vraies personnes, comme le disent les deux rapports : cinq joueurs neufs dans un cercle fictif de quatre. Regardent-ils la rangée avant le premier visage ? Lisent-ils la carte d'accord quand elle arrive sur l'écran de la position ?

Fichiers :
- `docs/decisions.md` (lignes 1023 à 1053)
- `docs/etape-6/rapports/d113-d114-coherence.md`
- `docs/etape-6/rapports/deconnexion-web-revue-code-2.md`
- `docs/etape-6/rapports/deviner-repondre-sans-defilement-game-design.md`
- `docs/etape-6/rapports/aujourdhui-revu-ux-da-2.md` (1.5, 2, 3)
- `docs/etape-6/rapports/ecrans-qui-defilent-audit.md` (3.4)
- `docs/onboarding.md` (étapes 2 à 4)
- `docs/produit.md` (§5, « L'entrée »)
- `jeu/CONTRAT.md` (C6)
