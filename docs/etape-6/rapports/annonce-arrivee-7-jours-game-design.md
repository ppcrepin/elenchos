<!-- *Recopié par l'orchestrateur.*, recopié mot pour mot par l'orchestrateur (24 décembre 2026). -->

# Game design : l'annonce d'arrivée passé 7 jours

J'ai lu mon fichier de rôle, CLAUDE.md, D-006, D-011, D-061 et D-117 point 7. J'ai lu aussi l'avis de Juridique, le constat 2 de la revue, `CONTRAT.md` 2.4 et 2.7, `MESSAGES_ARRIVEE` (`jeu/src/contrat.ts`), et les passages sur l'arrivée dans `onboarding.md` et `produit.md`. Je n'ai modifié aucun fichier.

## 1. Réponse

**D'abord une correction au brief.** Pendant ces 7 jours, les deux ne jouent pas ensemble.
- Thomas ne joue pas du tout. La carte passe avant le reste : il ne peut ni répondre ni deviner (D-117 point 7 a).
- Si Marie est sa première invitée, ils ne sont que deux. Or un cercle ne démarre qu'à trois (D-006 point 2). Personne ne devine donc personne : Aujourd'hui affiche « Rien à deviner pour l'instant… dès que vous serez trois » (D-011). À deux, le miroir est le seul jeu entre eux.

**Question 1 : la perte compte à deux. À trois ou plus, presque pas.**
- Elle tombe au moment où Thomas revient, après au moins une semaine sans jouer. C'est le moment où un joueur repart le plus facilement. « Ton proche a relevé ton défi, à toi de le deviner » est la meilleure raison de rester qu'on puisse lui donner.
- Le score seul pèse peu. Huit jours après, « Marie a trouvé 2 de tes 3 réponses » fait plaisir, sans plus. D-006 a choisi de ne pas garder le score : je ne demande pas de le garder plus longtemps.
- Le miroir, lui, compte. À deux, c'est la seule fois où Thomas devine Marie avant qu'un troisième arrive.
  - Dans les 90 premières secondes : trois paris et trois révélations, au lieu de la carte suivie d'un écran d'attente.
  - Sur une semaine : un premier échange entre eux, et une raison d'inviter un troisième. Sans le miroir, chacun répond de son côté.
  - À trois mois : aucun effet mesurable. Le cas est rare : il faut une nouvelle carte, une semaine sans l'accepter, et une arrivée pendant cette semaine.
- À trois ou plus, Marie apparaît dans Deviner et dans la révélation de 18h dès le lendemain. La perte est faible.

**Question 2 : oui, il doit l'apprendre, et presque tout existe déjà.**
- L'information est déjà à l'écran : le visage de Marie dans le cercle. À trois ou plus, cela suffit.
- À deux, ce qui manque, c'est le moment, pas l'information. Le plus simple : passé 7 jours, l'annonce reste à l'écran, sans le score. Elle prend le texte qui existe déjà pour le message : « Marie a relevé ton défi. À ton tour de deviner Marie. », ou « Marie a relevé ton défi. » quand Thomas n'a pas à la deviner. Le miroir suit, comme d'habitude. Une seule règle pour les deux textes, c'est plus simple qu'une exception.
- Cela n'ajoute aucun texte et ne renvoie aucun message. Le score n'est pas gardé plus longtemps. Il reste en base l'arrivée elle-même (qui, dans quel cercle, pour qui) jusqu'à ce que Thomas l'ait vue. Ce n'est pas une opinion, mais c'est à Juridique de confirmer.
- J'écarte une marque « nouveau » sur le visage : ce serait un état de plus pour dire ce que l'annonce dit déjà.

**Question 3, ma recommandation.** Gardez l'annonce à l'écran au-delà de 7 jours, sans le score et avec le texte du message qui existe déjà, pour que le miroir ne parte pas avec le score ; si Back-end juge que cela coûte plus qu'un petit changement avant la sortie, acceptez la perte en la déclarant comme une exception à D-006, et écrivez la limite des 7 jours dans le contrat.

## 2. Décisions antérieures touchées

- **Ma recommandation** tient D-006 : Thomas est prévenu de chaque arrivée tant qu'ils sont moins de trois, il devine Marie quand ils sont deux, et le score n'est pas conservé. Elle tient aussi D-061 et l'avis de Juridique : aucun message renvoyé, aucun score dans un message. Elle touche D-011 et D-014 dans ce seul cas, puisque le texte à l'écran n'a pas de score. `CONTRAT.md` 2.4 et 2.7 sont à compléter.
- **Accepter la perte** crée, dans ce cas, une exception de fait à D-006 point 4 et à la règle du miroir (D-006, D-011). C'est une décision validée par le porteur : il faut l'annoncer, pas la laisser dans le code.

## 3. Limites et doutes

- Je n'ai pas lu le code du serveur. Je ne sais pas ce que coûte un miroir qui ne dépend plus du score. La revue dit seulement qu'il disparaît avec lui.
- Non vérifié : si un troisième membre arrive pendant ces 7 jours, le miroir est-il encore proposé ? D-006 le limite à « quand ils sont deux ».
- Un écart à montrer à Cohérence : la revue fait partir les 7 jours de la liaison du lien, `CONTRAT.md` 2.4 de la création du compte.
- À tester avec de vraies personnes :
  - un invitant qui revient après une semaine remarque-t-il seul le nouveau visage ?
  - « a relevé ton défi », huit jours après, se lit-il comme une bonne nouvelle ou comme un retard ?

Fichiers cités :
- docs/etape-6/rapports/message-arrivee-carte-refusee-juridique.md
- docs/etape-6/rapports/lot7-serveur-tour4-revue-code.md
- jeu/CONTRAT.md
- jeu/src/contrat.ts
- docs/decisions.md
