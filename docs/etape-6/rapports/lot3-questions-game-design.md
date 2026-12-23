<!-- *Recopié par l'orchestrateur.*, recopié mot pour mot par l'orchestrateur (23 décembre 2026). -->

# Game design : trois questions du lot 3

Sources lues : mon fichier de rôle, CLAUDE.md, D-115 (points 1 à 24), les règles 1, 5, 12, 14 et 18, la revue et le rapport du lot 3. Je n'ai pas d'accès à git. J'ai donc lu le code dans ``, dont la branche pointe sur `2653901` : `revelation.ts` (l. 594 à 698), `badges.ts` (en-tête), `ecrans/revelation.js` et `textes/revelation.js`. Je n'ai modifié aucun fichier.

## C. Pas de révélation, donc pas de phrase de la semaine

**Recommandation.** Garder la règle : la phrase accompagne le rendez-vous de 18h, elle ne le crée pas. Une condition : une phrase qu'il n'a pas reçue ne doit rien lui faire perdre. Sa prochaine phrase compare son portrait à la dernière lecture gardée, et non au dimanche d'avant recalculé.

- **Qui est concerné.** Seulement un joueur dont tous les cercles dorment ou ont moins de trois membres (pas de titres, règles 1 et 5), et qui n'a pas répondu au texte du samedi. Dans un cercle éveillé, les titres font presque toujours une révélation, et la phrase vient avec.
- **Pourquoi garder.** Le compte à rebours dit « Révélation » ou « Nouveau texte » (D-115 point 5). Si la phrase faisait une révélation à elle seule, il promettrait « Révélation à 18h » pour une phrase sur soi. Il ne pourrait même pas le savoir à 17h55 : la phrase dépend des réponses jusqu'à 18h10. À 90 secondes, le joueur ne perd rien qu'il attendait, puisque rien ne lui promet la phrase d'avance.
- **La condition.** D'après le commentaire de `badges.ts` (l. 27 à 34, lu, pas essayé), sans ligne du dimanche précédent, le calcul est refait à D − 7. Une tension devenue nette pendant la semaine sans phrase n'est alors jamais dite. C'est le premier « tu choisis le plus souvent… » du portrait, la récompense des trois mois : elle ne doit pas se perdre. La forme 1 ne dit pas « cette semaine », donc elle reste vraie dite plus tard.
- **Exemple, fictif.** Léa est dans « Amis », trois membres dont deux en pause : le cercle dort. Elle répond cinq jours, pas le samedi. Le dimanche, rien ne tombe pour elle, et son compte à rebours disait « Nouveau texte ». Sa tension précaution / innovation est devenue nette cette semaine. Avec la condition, sa prochaine phrase le lui dira.
- **Touche** la règle 18 (D-052 ; R2, D-030), qu'elle précise : « depuis la lecture du dimanche précédent » se lit « depuis la dernière lecture gardée, sinon depuis l'arrivée ». Tient E1 (D-030) et D-115 point 5.

## E. « Sept jours sans erreur, sans rien passer. »

**Recommandation.** Ces mots sont faux pour une partie des titulaires. Je propose : **« Une semaine sans erreur, sans rien passer. »**

- **Quand ils sont faux.**
  - Pour tout titulaire qui a eu des cartes cinq ou six jours seulement (règle 14, R7).
  - Pour tous les titulaires, une semaine où un jour sans texte retire une manche (D-077 point 3).
- **Ce que ça coûte.** Le badge est lu par tout le cercle, sur une personne nommée. Le titulaire sait que la phrase est fausse. Or ce badge est rare (hors d'atteinte dès cinq membres, d'après la simulation) : il se lirait comme une erreur du jeu au seul moment où il paraît. La phrase se confond aussi avec Le Fidèle, qui suit (« a répondu les sept jours ») et ne parle pas des mêmes jours.
- **Pourquoi ces mots.** Deux mots changent et le rythme validé reste. La phrase est vraie au singulier comme au pluriel. Elle rejoint le §4 (« une semaine complète sans erreur d'attribution »). J'écarte « Toute la semaine… », qui laisse croire qu'il a joué chaque jour.
- **Touche** la lettre de D-014 (écran 3.2), au profit de R7 (D-030). La règle 14 ne change pas.

## D. « Famille · 1 sur 2 » et les quatre clés nouvelles

**Recommandation.** Garder « Famille · 1 sur 2 » : ce n'est pas un total que le jeu doit éviter. Il ne mesure personne. Il compte les écrans d'avis du soir, comme « Amis · 2 sur 2 » sur Deviner (maquette 5.8, D-014) : même repère, même sens.

- **Une précision sur l'argument de la revue.** Le total est le nombre de cercles dont l'avis se montre ce soir (`e.avis.length`), pas le nombre de cercles du joueur. La conclusion de la revue tient, son argument est à corriger. Le joueur n'apprend rien de plus : un cercle sans avis, il le voit déjà à l'absence de son écran.
- **Un risque, à faire voir par UX.** Le repère est posé juste au-dessus d'un graphique sans chiffre. « 1 sur 2 » peut s'y lire comme un décompte du cercle (« 1 sur 2 l'aurait adopté »). Il doit se lire comme le repère de Deviner.
- **Touche** la lettre de D-115 point 6 (« seul le texte des droits porte « 1 sur 2 » »), qui est déjà inexacte à cause de Deviner (5.8). Le fond du point 6 tient : le repère « ne compte rien du jeu ». D-025 est tenue : un graphique par cercle, jamais additionnés.

**Les quatre clés, avis de jeu** (UX relit les mots ensuite) :
- **`avisDuCercle`** : bonne, pour les raisons ci-dessus.
- **`badge.etiquetteDuCercle`** (« Badge rare · {nom} ») : nécessaire. Le Pas de Côté s'annonce dans chacun des cercles de son titulaire (règle 14), et Le Sans-Faute se gagne cercle par cercle. Avec deux cercles, le même badge de Hugo peut passer deux fois, et le nom du cercle est le seul repère. C'est la forme de « Les titres de la semaine · {nom} » (3.3a). Touche la lettre de l'écran 3.2 (D-014).
- **`badge.decrochentPlusieurs`** : bonne. Elle célèbre un rôle partagé, sans rang entre les titulaires, tant que les noms suivent l'ordre d'arrivée et jamais une mesure. C'est le cas : `titulaires` suit l'ordre des membres.
- **`badge.pasDeCotePlusieurs`** : acceptable, avec une réserve. Plusieurs Pas de Côté d'un même soir portent sur le même texte, et peuvent aller en sens contraires. « leur penchant habituel » peut se lire comme un penchant commun, qui range les titulaires en bloc. Le besoin de jeu : chaque geste reste à son auteur. Une piste pour UX : « Chacun, une réponse nettement contre son penchant habituel. »

## Décisions touchées
- Règle 18 (D-052 ; R2, D-030) : précisée (C).
- D-014, écran 3.2 : lettre modifiée par la ligne du Sans-Faute (E) et par l'étiquette (D, déjà construite).
- D-115 point 6 : lettre à aligner (D).
- Tenues : E1 (D-030), D-115 points 5 et 22, D-025, R7 (D-030), règle 14.
- Aucune ne touche la promesse ni ce que D-102 point 3 réserve au porteur : ce sont des choix courants (D-102 point 1), à lui dire après coup.

## Limites et doutes
- **Le même défaut, hors de la question.** Le Fidèle dit « a répondu les sept jours » (`titres.fidele`, maquette 3.3c). Depuis D-115 point 21, c'est faux une semaine qui a un jour sans texte. Piste pour UX : « a répondu à tous les textes de la semaine », les mots de D-115 point 21.
- **C, ce que je n'ai pas essayé.** Ma lecture de `badges.ts` vient de son commentaire. Si la révélation est refermée avant la phrase, la lecture est gardée quand même : la phrase reste visible par « Finir la révélation › » jusqu'au lundi 18h, puis elle est perdue. J'accepte ce cas.
- **C, à observer en bêta.** Les cercles de trois s'endorment souvent : 53 % au moins une fois en douze semaines, dans la simulation. Si des joueurs de ces cercles disent ne jamais recevoir leur phrase, il faudra revoir la règle.
- **E, à tester avec de vraies personnes.** Un titulaire qui a eu des cartes cinq jours trouve-t-il « Une semaine sans erreur » juste ?
- **D, une hypothèse.** La lecture de « 1 sur 2 » comme un décompte du cercle reste à tester avec de vraies personnes.
- **D, un effet de la règle 14 à observer.** Marie, qui est dans les deux cercles de Hugo, voit son Pas de Côté deux fois le même soir.

Fichiers lus :
- `docs/etape-6/rapports/lot3-revue-code.md`
- `docs/etape-6/rapports/lot3-construit.md`
- `jeu/src/serveur/routes/revelation.ts`
- `jeu/src/serveur/badges.ts`
- `jeu/public/textes/revelation.js`
- `jeu/public/ecrans/revelation.js`
- `jeu/public/textes/deviner.js`
