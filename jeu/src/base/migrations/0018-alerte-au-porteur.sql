-- L'alerte au porteur d'un jour sans ménage réussi (D-125 point 2 ; D-126 point 8 ; plan de Back-end,
-- docs/etape-6/rapports/alerte-porteur-menage-backend.md, partie 5 ; lot 7, douzième tour ; décidé par délégation).
--
-- Pourquoi. Un jour où le ménage n'a pas réussi, le serveur envoie un texte fixe aux seuls appareils du compte du
-- porteur (src/serveur/alerte.ts), une seule fois ce jour-là, même avec deux serveurs ou après un redémarrage. Le verrou
-- suit celui du ménage : une ligne de `tache_du_jour`, prise avant l'envoi, dans une courte transaction qui attend la
-- fin d'un ménage en cours, 4 secondes au plus (`poserLaMarque`), et seulement s'il n'y a ce jour-là ni ménage réussi
-- ni marque de l'alerte (revue de code du lot 7, douzième tour, constat 1). Le contrôle de la table n'acceptait que
-- « menage ».
--
-- Ce que fait cette migration : le contrôle de `tache_du_jour.tache` accepte aussi « alerte_menage », et rien d'autre.
-- La marque ne porte aucune donnée de joueur : un mot et un jour. Elle part avec les autres lignes de la table, au
-- ménage qui suit ses 7 jours (src/base/menage.ts, `menageDuJour`) ; si le ménage échoue plusieurs jours, elle attend
-- le premier qui réussit. Ni table, ni colonne, ni droit nouveau : le rôle du ménage lit et écrit déjà la table
-- (src/base/roles.ts), et la règle de la table ne laisse personne d'autre la lire.
-- Le compte du porteur n'est pas en base : il est désigné par un réglage chez l'hébergeur (ALERTE_PORTEUR, l'instant
-- de création de son compte ; src/serveur/config.ts).
-- La ligne « jours bientot epuises » du planificateur n'a pas de marque ici : son alerte n'est pas décidée (D-126,
-- « Ne décide pas »).
-- Un ancien serveur qui redémarre pendant que le nouveau tourne n'écrit jamais « alerte_menage », et son ménage efface
-- les vieilles lignes de toutes les tâches : il ne gêne pas la marque.

ALTER TABLE tache_du_jour DROP CONSTRAINT tache_du_jour_tache_check;
ALTER TABLE tache_du_jour ADD CONSTRAINT tache_du_jour_tache_check CHECK (tache IN ('menage', 'alerte_menage'));
