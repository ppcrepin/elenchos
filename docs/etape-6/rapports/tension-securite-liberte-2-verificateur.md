<!-- Verdict du Vérificateur, recopié mot pour mot par l'orchestrateur (27 décembre 2026). -->

# Le second message sur la tension sécurité et liberté : le verdict du Vérificateur

**VERDICT : OK avec corrections.** Le message répond d'abord et franchement à l'objection. Mais le QCM retire l'option qu'il a lui-même demandée (couper en deux), et une phrase sur le pluriel est contredite par la loi citée trois paragraphes plus haut.

**NOTE DE CLARTÉ : 7/10** pour le brouillon (première phrase de méta-commentaire, « je » et « nous » mêlés, « paire » et « tension » mêlés). Environ 8,5/10 pour la version resserrée ci-dessous.

Livrable relu : `docs/etape-6/message-tension-securite-liberte-2.md`.

## 1. Exactitude

Ce qui tient :
- **La phrase du jour citée.** « Aujourd'hui, tu as fait passer la sécurité avant les libertés. » est bien ce que produirait le gabarit de `jeu/src/regles/phrases.ts` (ligne 18) avec « les libertés » comme second mot.
- **« Ni le calcul ni vos réponses ».** Exact : le changement touche `aPole` et `sansArticle` dans `jeu/src/regles/tensions.ts`, pas le calcul.
- **« individuelle » déjà pris.** Exact : « la responsabilité individuelle » (`tensions.ts`, ligne 18).
- **L'article de loi.** La formulation correspond à ce que je connais de l'article L. 111-1 du code de la sécurité intérieure. C'est de mémoire, sans Légifrance : à confronter avant l'envoi.
- **La limite du pluriel.** « Votre liberté de circuler est elle-même une des libertés que la sécurité protège » reprend Contenu presque mot pour mot (`tension-securite-liberte-contenu-2.md`).

Divergences :
- **« Le pluriel désigne celles qu'une mesure peut restreindre » est trop affirmatif.** La loi citée emploie « des libertés », au pluriel, pour celles que la sécurité rend possibles. Le lecteur attentif verra la contradiction. Écrire « on y entend mieux », et non « désigne ».
- **« Couper la tension en deux n'est pas possible »** généralise. Contenu a essayé trois découpages précis (`tension-securite-liberte-contenu.md`). Aucun n'oppose « autre chose à la liberté », ce que le porteur proposait. Écrire « nous avons essayé plusieurs découpages ».
- **« Son curseur ne se préciserait jamais »** : Contenu dit « ni pour que son curseur devienne net ». Retirer « jamais ».
- **Durée de la relecture de contrôle** : « une demi-journée » chez Game design, « deux à trois heures » chez Contenu. Les notes d'équipe prennent Contenu. Sans effet sur le message.

## 2. Décisions modifiées

Le changement de mot touche la règle 16 et D-053 point 3 : c'est dit dans les renvois, et le QCM le fait trancher.

**Un trou à combler.** Le premier message proposait une phrase d'explication près des curseurs, pour toutes les tensions. Le second « remplace » la question, et la phrase n'apparaît plus que dans l'option 3. Si le porteur choisit l'option 1, la phrase est-elle abandonnée ? Le message ne le dit pas. Le troisième tour de Game design non plus. À faire confirmer par Game design en une ligne avant l'envoi.

## 3. Décisions écartées réintroduites

Rien à signaler dans le brouillon. L'option 4 que je propose rouvrirait la liste des tensions (§5), comme l'option 3 du premier QCM : présentée comme une étude, non recommandée, c'est acceptable.

## 4. Lignes rouges

Rien à signaler.

**Rien ne laisse deviner un texte, un jour ou un nombre.** « Trop peu de textes » reste qualitatif et ne nomme pas la moitié concernée. L'exemple des caméras est dit inventé. Je n'ai pas pu vérifier moi-même qu'il ne recoupe aucun texte (dossiers interdits) : cela repose sur Contenu.

## 5. Sur-promesses et inventions

- **« La loi elle-même vous donne raison »** va trop loin. La loi dit « l'une des conditions ». Elle ne dit pas que les deux ne s'opposent jamais, ce que le porteur avance aussi. Écrire « La loi le dit aussi ».
- **L'effet du pluriel n'est pas testé.** Game design le dit dans ses limites, le message non. Une phrase suffit.
- **Le ton « plus juridique »** du mot, relevé par Contenu, est absent du message et du QCM. À mettre dans l'option 1.
- « Jamais » et « tous » dans la phrase sur les textes viennent de la phrase sûre de Contenu : à garder.

## 6. Clarté pour un lecteur neuf

- **La réponse arrive en deuxième phrase.** « Nous avons tout repris avec les textes déjà prêts » est du méta-commentaire : commencer par « Votre objection est juste ».
- **« Je » et « nous » mêlés** (« mon premier message », « je vous la poserai », « nous proposons »). Le premier message disait « nous » partout.
- **« Le pluriel montre mieux ce qui se joue, sans faire disparaître votre lecture »** est abstrait et redit la phrase d'avant. À retirer.
- « Vous », aucun code ni sigle dans le corps, renvois à la fin : conforme à D-082.

## 7. Format

- En-tête « Tension » (7 signes), trois options, la recommandée en premier et marquée, libellés de 3 à 4 mots : conforme.
- **« Sécurité ou libertés »** : le « ou » ramène la lecture « pour l'un, donc contre l'autre », que le premier message combattait. Le jeu écrit « Entre sécurité et libertés ». Écrire « et ».
- **Options déséquilibrées** : l'option 1 n'a que des avantages, les deux autres ont un « mais ».
- **« Paire »** dans l'option 2, « tension » partout ailleurs.
- **Option manquante.** Il a écrit « la couper en deux ». Le premier QCM offrait « Étudier une division en deux ». Le second ne lui laisse aucun moyen de la maintenir. Quatre options sont permises : la remettre, non recommandée, avec son coût.

## 8. Niveau d'exigence

Le fond est de bon niveau : l'objection est prise au sérieux, et la limite est dite. Deux défauts de circuit :
- **Cohérence n'apparaît pas** dans les sources de ce second message. Le circuit l'exige avant moi.
- **UX n'a pas vu le mot**, alors que Contenu renvoyait « individuelle » à UX. À faire avant toute mise en ligne, pas avant l'envoi.

## CORRECTIONS PROPOSÉES

### Le message final, mot pour mot

> Votre objection est juste. La loi le dit aussi : la sécurité est « l'une des conditions de l'exercice des libertés ».
>
> Le mot qui gêne, c'est « la liberté », au singulier. On y entend « ma liberté », celle que la sécurité rend possible : circuler tranquille dans la rue. Celle-là va avec la sécurité.
>
> Mais les textes de cette tension ne demandent jamais si la sécurité rend libre. Ils demandent tous jusqu'où restreindre une liberté pour protéger quelqu'un.
>
> Un exemple inventé : des caméras dans la rue. La rue est plus sûre, et vous y circulez plus tranquille. Mais vous y êtes filmé.
>
> Nous avons essayé de couper la tension en deux, de plusieurs façons. Aucune ne tient avec les textes déjà prêts. À chaque fois, une moitié aurait trop peu de textes, et son curseur resterait flou.
>
> Nous proposons d'écrire « les libertés », au pluriel. On y entend mieux les libertés une par une, celles qu'une mesure peut restreindre. La phrase du jour deviendrait : « Aujourd'hui, tu as fait passer la sécurité avant les libertés. »
>
> Franchement, ce n'est qu'un pas. Votre liberté de circuler reste une des libertés que la sécurité protège. Et nous n'avons pas encore testé ce mot sur des lecteurs.
>
> Ce changement ne touche ni le calcul ni vos réponses. Il viendrait avec une mise à jour, après la sortie sur l'App Store, une fois vérifié que les textes se lisent bien avec ce mot.
>
> [Si Game design confirme : « La phrase d'explication près des curseurs, proposée dans notre premier message, reste proposée quel que soit votre choix. »]
>
> Cette question remplace celle de notre premier message : quels mots pour cette tension ? Nous vous la poserons quand vous nous aurez dit que vous avez lu.
>
> *Renvois : un mot par valeur, aucun mot partagé entre deux paires (règle 16, E2 ; D-053 point 3) ; calcul inchangé (règle 17) ; qui décide (D-110 point 3 ; D-102 point 3 pour l'exemple de la présentation du jeu) ; rien pendant la relecture d'Apple (D-163, D-102 point 2) ; la loi : code de la sécurité intérieure, article L. 111-1 (« La sécurité est un droit fondamental et l'une des conditions de l'exercice des libertés individuelles et collectives »). Exemple inventé, vérifié par Contenu.*

### Le QCM, mot pour mot

En-tête « Tension ». Question : « Quels mots pour la tension entre sécurité et liberté ? »

1. **« Sécurité et libertés (Recommandé) »** : aucun texte à réécrire, calcul et réponses intacts ; mais ce n'est qu'un pas, et le mot sonne plus juridique.
2. **« Sécurité et libertés individuelles »** : plus explicite, sans réécriture non plus ; mais « individuelle » est déjà le mot d'une autre tension, et la phrase s'allonge.
3. **« Garder les deux mots »** : rien à changer, hors la phrase d'explication près des curseurs ; mais le mot qui vous gêne reste.
4. **« Étudier une coupe en deux »** : étude après la sortie, rien ne change d'ici là ; nos découpages ne tiennent pas avec les textes prêts, il faudrait de nouveaux textes et un curseur de plus.

Dans l'option 4, « de nouveaux textes et un curseur de plus » est mon interprétation de Contenu (« textes à remplacer », « une neuvième tension demande du code »). À faire valider par Contenu ou Game design.

### Notes de l'équipe, à ajouter

- Après la sortie, la mise en ligne suit à nouveau D-054 et D-043 (note présente au premier message, absente ici).
- UX relit le mot retenu à l'écran avant toute mise en ligne.

## CE QUI EST CORRECT

- L'ordre : objection reconnue, explication, exemple, coupe en deux, proposition, limite, calendrier.
- Le paragraphe « Le mot qui gêne », et la phrase sûre de Contenu sur ce que demandent les textes.
- L'exemple des caméras : trois phrases, et il reprend sa propre image de la rue.
- « Franchement, ce n'est qu'un pas » et la phrase sur la liberté de circuler.
- Le silence sur « la protection », jamais écrite au porteur.
- La citation tronquée dans le corps, complète dans les renvois.
- La dernière ligne, qui annonce le QCM sans le poser.

## Décisions antérieures touchées

Règle 16 (E2) et D-053 point 3, par le changement de mot : dit dans les renvois et tranché par le QCM. L'option 4 toucherait le §5, les règles 16 et 17 et D-004, à titre d'étude seulement. `docs/vision.md` (D-004) est à reprendre avec le porteur si le mot change : c'est dans les notes d'équipe.

## Limites

- **Lecture partielle, pour tenir le temps.** Je n'ai lu ni `docs/decisions.md`, ni `docs/projet.md`, ni `docs/vision.md`. Les numéros des renvois (D-110, D-102, D-163, D-053) ne sont pas vérifiés. Les contrôles 3 et 4 reposent sur les rapports cités.
- **L'article L. 111-1 de mémoire.** La formulation me paraît exacte, mais je n'ai pas la version en vigueur sous les yeux. À confronter à Légifrance avant l'envoi. À défaut, garder la citation et retirer le numéro d'article serait plus prudent.
- **L'exemple des caméras** : je n'ai pas pu vérifier qu'il ne recoupe aucun texte. Dire « inventé » apprend aussi au porteur que ce thème n'y est pas : fuite minime, que je juge acceptable.
- **Le sort de la phrase d'explication** n'est pas tranché dans les sources. La phrase entre crochets et le libellé de l'option 3 dépendent de la réponse de Game design.
- **Le diagnostic « c'est le singulier qui gêne »** est une lecture de l'équipe. Son objection est peut-être de fond, pas de mot. L'option 4 couvre ce cas.
- **À tester avec de vraies personnes** : si « les libertés » se lit bien comme « celles qu'on restreint », et si « sécurité avant les libertés » ne sonne pas comme un reproche.
- Second regard, pas regard indépendant : je partage une partie des angles morts des auteurs.
