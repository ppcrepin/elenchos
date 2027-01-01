<!-- Game design, 1er janvier 2027 : le septième texte d'une commission (interne), recopié mot pour mot par l'orchestrateur (1er janvier 2027). -->

**Verdict : ne pas confirmer le septième texte. Ne prendre le repli simple qu'en dernier recours. Garder la version 4 en inversant ses jours 32 et 33 : le candidat avancé va au jour 33, le candidat du jour 33 au jour 32.**

Pourquoi aucun septième texte :
- **D-074 point 3 est une décision du porteur.** Elle permet un septième texte par commission « seulement si le plafond de six bloque une des quatre grandes tensions ». Ici, le plafond bloque un texte de EM, qui est une petite tension.
- **Désigner un autre texte ne tient pas.** On pourrait désigner comme « septième », dans `confirmations.json`, un autre texte de la fenêtre qui porte une grande tension. Ce serait un tour de forme : le texte que le plafond empêche vraiment reste celui de EM. Le confirmer reviendrait à modifier D-074 point 3, donc à poser un QCM au porteur pour un seul soir. Ça ne vaut pas le coût. Il n'y a donc aucun texte à désigner.
- **La condition de l'outil tombe aussi.** L'outil exige que la commission ne puisse pas revenir à six. Elle le peut, par l'inversion ci-dessous.

Pourquoi l'inversion marche (recompté sur `table.md`) :
- Dans la fenêtre de 28 jours qui finit au jour 32, la commission a déjà 6 textes. Tout texte de cette commission posé au jour 32 fait 7.
- Dans la fenêtre qui finit au jour 33, elle n'en a que 5, car le plus ancien des six en sort. Le candidat avancé, posé au jour 33, la laisse à 6.
- Les deux cases ont la même sorte : amendement adopté, sans suppression.
- Aucune tension ne tombe deux jours de suite. Les comptes sur 56 jours ne bougent pas.
- Le premier soir vide reste au jour 34, comme avec la version 4. Le retour de EM au milieu de son long creux est gardé, avec son écart de sens qui baisse de 2 à 1.
- Le repli simple, lui, met le premier soir vide au jour 33 et perd ce retour de EM.

Conditions :
- **(a) La commission du candidat du jour 33.** Tout dépend de la commission sous laquelle il sera écrit. La table lui donne une autre commission, d'où l'absence de constat sur le repli. Mais Contenu parle d'un « second texte du même budget au jour 33 ». S'il s'écrit finalement sous la même commission que le candidat avancé, aucun texte de cette commission ne peut aller au jour 32. Ni l'inversion ni le repli simple ne tiennent alors. Il faut revenir à la table d'avant la version 4 (premier soir vide au jour 32) et le dire à l'orchestrateur. Contenu tranche ce point tout de suite, sans attendre l'échéance.
- **(b) L'échéance du 14 ou du 15 janvier** vaut désormais pour le candidat avancé au jour 33 : son sort final et ses quatre vérifications. S'il échoue, on passe au repli simple, sous la même réserve de commission.
- **(c) Mes conditions précédentes tiennent.** Si les deux textes viennent du même budget, la condition (b) de mon rapport précédent s'applique aux soirs 32 et 33. La condition (d) aussi : les paires des jours 39 et 41, puis 50 et 52.
- **(d) Un coût accepté.** Avec l'inversion comme avec le repli, une grande tension revient trois fois en sept jours, tous les trois jours. C'est la limite haute, déjà atteinte dans les deux premières semaines.
- **(e) Le fichier de repli est à refaire.** Il a été construit sur la table d'avant la version 4. Il faut refaire l'inversion à la main sur la table appliquée, puis relancer `construire.py`.

Décisions touchées : aucune. L'inversion respecte D-074 point 3. Elle déplace des cases d'un rang, ce qui relève de la lecture d'un rang de D-097 point 3. E9, D-074 point 5 et D-196 point 1 tiennent.

Limites :
- Je n'ai pas lu les fiches. Tout le verdict repose sur la commission réelle du candidat du jour 33 (condition a).
- Je suppose que C25 compte ses fenêtres par textes consécutifs, textes d'entrée avant le jour 1. C'est ce qu'écrit `FORMAT.md`, et le compte de `table.md` pour la première fenêtre le confirme. Aucun soir vide ne tombe avant le jour 33, donc compter en jours ou en textes donne le même résultat ici.

Fichier lu : `jeu/textes/a-ne-pas-ouvrir/notes/d196/version-4-appliquee-contenu.md` (avec `table.md`, déjà lu pour comparer).
