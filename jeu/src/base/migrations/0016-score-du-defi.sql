-- Le score de son défi, dans « Emporter mes données », tant qu'il est en base (Juridique,
-- docs/etape-6/rapports/score-defi-emporter-juridique.md, question 1 ; revue de code du lot 7, huitième tour,
-- constat 2 ; décidé par délégation).
--
-- Pourquoi. Le score d'un défi (`invitation.score_entree`) est écrit à la fin du défi de l'invité, et le lien est lié à
-- lui dès sa première réponse (`lie_le`). Il reste en base jusqu'à la lecture de l'annonce par l'invitant, sinon
-- jusqu'au premier passage du ménage qui suit les 7 jours après la liaison (src/base/menage.ts, « scores »). La règle
-- de lecture du lien ne montre plus la ligne à l'invité 7 jours après la liaison, s'il n'est pas dans le cercle : un
-- compte qui n'a pas rejoint ne la lit donc plus, et entre ces 7 jours et le passage du ménage, son fichier ne pouvait
-- pas donner un score que la base garde encore (RGPD, art. 15.1 et 15.3).
--
-- Ce que fait cette migration : une lecture à part, en lecture seule, réservée au fichier, `cloison_mes_scores_de_defi`.
-- Pour le seul joueur déclaré, sur les seules lignes où il est l'invité et dont le score est encore là, elle rend deux
-- choses : le score et l'heure de liaison. Jamais l'invitant, son accord, l'empreinte du lien ni le cercle (Juridique,
-- condition 1). Elle lit sous le module interne « cloison », puis rend le module d'avant, comme `cloison_mes_verrous`.
-- La règle de lecture du lien ne change pas (condition 2) : la borne des 7 jours tient toujours tout ce que le lien
-- fait lire. Un seul module la reçoit, celui du jeu (roles.ts), et un seul fichier l'appelle,
-- src/serveur/emporter.ts (tests/socle/score-defi-emporter.test.ts le vérifie).
-- Une fonction et un droit nouveaux : un ancien serveur ne l'appelle pas ; s'il redémarre pendant que le nouveau
-- tourne, il retire ce droit, et le fichier du nouveau est refusé jusqu'à son propre redémarrage
-- (DECISIONS-TECHNIQUES.md, 6.4).

CREATE FUNCTION cloison_mes_scores_de_defi() RETURNS TABLE (score smallint, lie_le timestamptz)
LANGUAGE plpgsql STABLE SECURITY DEFINER SET search_path FROM CURRENT AS $$
DECLARE ancien text := current_setting('elenchos.module', true);
BEGIN
  PERFORM set_config('elenchos.module', 'cloison', true);
  RETURN QUERY SELECT i.score_entree, i.lie_le FROM invitation i
    WHERE joueur_courant() IS NOT NULL AND i.invite_joueur_id = joueur_courant() AND i.score_entree IS NOT NULL
    ORDER BY i.lie_le, i.id;
  PERFORM set_config('elenchos.module', coalesce(ancien, ''), true);
END $$;

REVOKE ALL ON FUNCTION cloison_mes_scores_de_defi() FROM PUBLIC;
