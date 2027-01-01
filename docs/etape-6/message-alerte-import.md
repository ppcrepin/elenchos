# Une alerte si le jeu refuse de nouveaux textes

Quand nous mettons de nouveaux textes en ligne, le jeu les vérifie. S'il y trouve un défaut, il les refuse. Il garde alors les anciens, sans rien dire, ni à vous ni à nous. Si personne ne le voit, des soirs peuvent rester sans texte.

Cela comptera plus après le 21 janvier : de nouveaux textes arriveront chaque semaine, avec peu d'avance.

## Le coup d'œil, dans tous les cas

Après chaque mise en ligne de textes, nous vous demanderons un coup d'œil chez votre hébergeur. Vous nous écrirez seulement « Les textes sont importés. », ou le court code d'erreur affiché. Nous vous guiderons la première fois. Vous pouvez revenir dessus.

## L'alerte, en plus

Si le jeu refuse des textes, votre téléphone recevrait ce message :

> **Elenchos**
> Le jeu a refusé ses nouveaux textes. Il garde les anciens. Écris à l’équipe dès que tu peux.

Il n'irait qu'à vous. Aucun joueur ne recevrait rien de plus. Vous n'aviez permis un message à vous seul que pour l'alerte du nettoyage : c'est pourquoi la question vous revient.

Il passerait par le même chemin que l'alerte du nettoyage, avec le même réglage chez votre hébergeur. Vous nous avez dit que ce réglage est là, mais il n'a jamais été essayé. L'essai de l'alerte du nettoyage, qui reste à faire, vérifierait les deux d'un coup.

## Ses limites

- Le jeu ne vérifie ses textes qu'en redémarrant, le plus souvent juste après une mise en ligne. L'alerte ne part qu'à ce moment-là, une fois par jour au plus. Elle peut donc arriver à toute heure.
- Ne rien recevoir ne prouve pas que tout va bien. Par exemple, si le réglage est faux, aucune des deux alertes ne part.
- Elle ne dit pas pourquoi. Un défaut dans les textes et une fausse manœuvre de notre part, comme des textes pas encore prêts mis en ligne par mégarde, donnent le même message.
- Le coup d'œil reste donc nécessaire.

## Ce qu'elle demande

- À nous : environ une demi-journée de construction, avec un petit changement dans la base de données. Puis les relectures et l'avis de notre spécialiste du droit.
- À vous : rien à payer pour l'alerte, aucun réglage nouveau. Seulement votre « allez-y » pour la mise en ligne.
- Elle serait mise en ligne après la réponse d'Apple. Les premiers nouveaux textes ne l'attendront pas : pour eux, seul le coup d'œil comptera.

## Une seconde alerte, que nous ne recommandons pas

Le jeu sait aussi quand il lui reste moins d'une semaine de textes. Un message pourrait vous le dire, le jour où cela arrive :

> **Elenchos**
> Le jeu va bientôt manquer de textes. Écris à l’équipe dans la journée.

Mais nous savons déjà que les textes manquent à partir du 21 janvier. Ce message vous redirait ce que nous vous aurons déjà dit, sauf si une mise en ligne avait échoué sans que personne le voie.

Un autre filet est en préparation : la veille d'un soir sans texte, le jeu l'annoncera. Cette annonce arrivera d'abord dans Chrome, puis sur iPhone avec la prochaine version de l'application.

Deux questions suivront quand vous aurez lu ce message.

*Renvois : le refus sans bruit (D-166 point 3, D-052 point 3) ; le coup d'œil (D-185 point 5) ; l'alerte proposée, ses limites et son travail (D-185 point 6 ; `rapports/c21-registre-sans-premier-jour-corrections-backend.md`) ; l'alerte du nettoyage, son réglage et son essai (D-125 point 2, D-126 point 8, D-146 point 3, D-189 points 2 et 9, D-194 point 5) ; la liste des messages (P-05, D-014) ; rien en ligne pendant la relecture (D-163, D-181 point 6) ; les premiers nouveaux textes (D-185 points 6 et 7) ; la seconde alerte (D-126, « Ne décide pas ») ; les textes après le 21 janvier et le soir sans texte (D-197 ; `rapports/soir-sans-texte-frontend.md`). Texte : UX (`rapports/alerte-import-ux.md`) ; relu par Cohérence (compatible avec réserves) et le Vérificateur (OK avec corrections), corrections appliquées.*

---

## Brouillon du QCM (après « J'ai lu »)

**Q1 · Alerte refus** — « Quand le jeu refuse de nouveaux textes, faut-il vous envoyer un message, à vous seul ? »
- **Oui, l'alerte (Recommandé)** : un refus vous est en principe signalé dans les minutes qui suivent, avant même le coup d'œil ; mais une demi-journée de construction plus les relectures, un message de plus dans la liste que vous avez validée, il peut arriver à toute heure, et le coup d'œil reste à faire.
- **Non, coup d'œil seul** : rien à construire, la liste des messages ne change pas ; mais un refus ne se voit qu'au coup d'œil : tant que vous ne nous avez pas écrit, nous ne savons pas si les textes sont en ligne.

**Q2 · Bientôt vide** — « Quand il reste au jeu moins d'une semaine de textes, faut-il vous envoyer un message, à vous seul ? »
- **Non, pas maintenant (Recommandé)** : pas de message qui redit ce que nous vous aurons déjà dit, et vous pourrez le demander plus tard ; mais un oubli de notre part se verrait au mieux la veille, par l'annonce du soir sans texte, une fois celle-ci en ligne.
- **Oui, une fois** : un message le jour où le jeu passe sous une semaine de textes, qui peut rattraper un oubli ; mais tant que les textes arrivent avec peu d'avance, le jeu restera sous ce seuil, et il ne partirait qu'une fois ; c'est aussi un message de plus dans la liste, et un peu de construction.

*Note pour l'orchestrateur, hors message : l'inventaire du 1er janvier dit le réglage « pas posé » ; le porteur l'a dit « présent » le 29 décembre (D-194 point 5) : l'inventaire est à corriger. Avant un « oui » à Q1, Back-end dit si l'alerte peut attendre 9h, comme celle du nettoyage ; si oui, « il peut arriver à toute heure » tombe. Le numéro de migration est à fixer avec les deux brouillons déjà numérotés 0023.*
