-- Migration 0011 : « Créer mon cercle », à l'accueil de l'application (CONTRAT.md, 2.2, `POST /api/creer` ; revue de
-- code du 21 décembre 2026, A1 ; D-075 : l'application est publique, sur l'App Store). Corrections de la revue
-- (21 décembre 2026).
--
-- Jusqu'ici, un lien de créateur ne naissait que de l'outil du porteur (outils/lien-createur.ts), au nom du
-- propriétaire de la base (`invitation_proprietaire`, migration 0002). Quelqu'un qui installe Elenchos sans invitation
-- doit pouvoir créer son cercle : le module du jeu peut désormais ranger lui-même un lien de créateur, et rien d'autre
-- que ce que fait l'outil : la sorte « createur », sans cercle ni invitant (contrainte de la table), jamais lié ni
-- désigné à sa naissance, sans score, et une échéance de 7 jours au plus. Le jeton n'est jamais en base : seule son
-- empreinte (P-29). Le reste du parcours est celui de tout créateur (la carte, les trois textes, le compte, le nom du
-- cercle), sans une ligne de plus ailleurs ; le ménage efface ces liens à leur échéance, comme ceux de l'outil.
--
-- La cadence (combien de liens par client et en tout, par quart d'heure) est tenue par le serveur (limiteur.ts) : la
-- base ne la connaît pas.

CREATE POLICY invitation_jeu_createur ON invitation FOR INSERT WITH CHECK (module_courant() = 'jeu' AND sorte = 'createur'
  AND lie_le IS NULL AND invite_joueur_id IS NULL AND score_entree IS NULL
  AND expire_le <= instant_du_jeu() + interval '7 days');
