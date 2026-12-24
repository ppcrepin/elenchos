<!-- Avis de Juridique, recopié mot pour mot par l'orchestrateur (24 décembre 2026). -->

# LISEZMOI de la base, l. 188 : l'avis de Juridique

## Réponse

**Les deux retouches ne changent pas le sens juridique de mon texte. Elles le rendent exact. Je les accepte toutes les deux, et je demande un court ajout à la correction A.**

**1. « Trois modifications », et non deux (Cohérence).** D'accord, sans réserve.
- Ce qui comptait dans mon texte est l'interdit : la base ne rouvre jamais un lien, et ne rend jamais un score. Cet interdit est intact, mot pour mot.
- La troisième modification (l'invité, vers vide) va dans le même sens : elle retire une personne d'un lien, elle n'en ouvre aucun. Elle sert l'effacement d'un joueur (RGPD, art. 17).
- La mention « son texte en comptait deux, précisé ici d'après la migration » est honnête et me convient.

**2. « Les liens échus jamais servis, et les liens de créateur échus » (Vérificateur, correction A).** D'accord, et c'est la plus utile des deux.
- Je l'ai vérifiée dans `menage.ts`, l. 14 et 15, et l. 62 : le ménage n'efface que ces deux sortes de liens. Un lien d'invitation servi reste.
- La phrase actuelle, « le ménage efface chaque jour les liens échus », est fausse sur ce point. Elle laisse croire qu'un lien servi part à son échéance. C'est justement la durée que D-126 (« Ne décide pas ») laisse à l'avocat. Une phrase qui annonce une durée plus courte que la réalité est le vrai risque : elle se recopierait telle quelle dans le registre ou dans l'information des joueurs (RGPD, art. 5.1.e et 13.2.a).
- La correction A ne tranche rien : elle dit ce que le ménage efface, pas combien de temps un lien servi doit rester. La question de l'avocat reste entière.

**3. Faut-il une autre formulation ? Oui, un ajout d'une phrase.** La correction A est exacte, mais elle se tait sur le lien servi. Le lecteur doit le déduire. Or la l. 188 dit elle-même qu'un rejeu ferme des liens « comme servis » : ces liens-là restent aussi. Je propose de le dire, et de marquer la durée comme non décidée.

Texte proposé, à la place de « Effacer un lien reste permis : le ménage efface chaque jour les liens échus. » :

> Effacer un lien reste permis : le ménage efface chaque jour les liens échus jamais servis, et les liens de créateur échus. Un lien d'invitation servi, ou fermé comme servi, n'est pas effacé par le ménage : il reste. Cette durée de garde n'est pas décidée : c'est une question pour l'avocat (D-126, « Ne décide pas »).

J'écris « il reste » sans donner de borne, exprès. La l. 196 dit « aussi longtemps que son invitant dans le cercle » ; le commentaire de `menage.ts` dit seulement « reste ». Je n'ai pas vérifié dans le code ce qui efface finalement un lien servi. Si Back-end confirme la borne de la l. 196, on peut la reprendre ici, mot pour mot.

**Niveau de blocage.** Non bloquant pour ce lot : c'est une retouche de texte, sans effet sur le code ni sur la migration. La durée elle-même reste à traiter avant le lancement, avec l'avocat.

## Décisions antérieures touchées

Aucune.
- D-126 point 4 d (le ménage ne peut que fermer un lien et effacer un score) tient.
- D-126, « Ne décide pas » (la durée de garde d'un lien servi, question pour l'avocat) est respecté. Mon ajout le cite et ne le tranche pas.

## Limites

- **Confirmation courte, sources lues en partie.** J'ai lu ma définition, les l. 176 à 203 du LISEZMOI, les deux rapports, `menage.ts` (l. 13 à 17 et l. 62) et, dans `docs/decisions.md`, la seule ligne de D-126 qui nomme les trois questions pour l'avocat (l. 3315). Je n'ai relu en entier ni `docs/decisions.md`, ni `docs/projet.md`, ni `docs/vision.md`, ni mon propre avis d'origine, ni la migration 0017.
- **Rien n'est joué.** L'exactitude de la correction A repose sur ma lecture d'une requête et d'un commentaire, et sur le rapport du Vérificateur.
- **La borne réelle d'un lien servi** (jusqu'au départ de l'invitant, jusqu'à l'effacement du cercle, ou autre) n'est pas vérifiée. À confirmer par Back-end avant de l'écrire où que ce soit, et avant de la donner à l'avocat.
- **Je ne suis pas avocat.** Les articles du RGPD sont cités de mémoire, sans le web, à la date du 24 décembre 2026.
- **Rien à tester avec de vraies personnes** : ce texte est une référence pour un développeur, pas pour un joueur ni pour le porteur.

Fichiers :
- (copie du lot 7 serveur)/jeu/src/base/LISEZMOI.md (l. 188)
- (copie du lot 7 serveur)/jeu/src/base/menage.ts (l. 14, 15 et 62)
- docs/etape-6/rapports/lot7-lisezmoi-alerte-coherence.md
- docs/etape-6/rapports/lot7-lisezmoi-alerte-verificateur.md
- docs/decisions.md (l. 3315)
