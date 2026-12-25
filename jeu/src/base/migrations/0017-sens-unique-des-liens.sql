-- Le sens unique du ménage sur les liens, tenu aussi par la base (Juridique,
-- docs/etape-6/rapports/liens-servis-restauration-juridique.md, partie 3, ajout A, et partie 4, point 2 ; revue de code
-- du lot 7, dixième tour, constat 3 ; décidé par délégation).
--
-- Pourquoi. Pour fermer comme servi un lien que la copie restaurée a rouvert, le ménage a reçu le droit d'écrire
-- l'heure de liaison d'un lien, à côté de celui d'écrire son score (src/base/roles.ts ; src/serveur/restauration.ts,
-- `rejouerLesLiens`). Ces deux droits vont dans les deux sens : remettre une heure de liaison à vide rouvrirait un lien
-- dont l'invité est parti ou s'est effacé, et qui en garde l'adresse lirait les trois réponses de l'invitant ; donner un
-- score ferait revenir une annonce et un miroir. Pour les appareils, le droit du ménage ne sait que retirer ; pour les
-- liens, seul le code tenait le sens. Or le ménage tourne tous les jours, pas seulement pendant une restauration. En
-- mode « repli », chaque module est le propriétaire, et les droits ne restreignent rien : le ménage pourrait aussi
-- créer un lien, ou effacer un lien servi puis le recréer ouvert (revue de code du lot 7, onzième tour, constat 1).
--
-- Ce que fait cette migration : un déclencheur, avant chaque création et chaque modification d'un lien, qui refuse au
-- seul module du ménage, dans les deux modes, toute création d'un lien, et toute modification autre que :
-- - l'heure de liaison, de vide à la valeur fixe du 1er janvier 1970 (`timestamptz 'epoch'`) : fermer comme servi ;
-- - le score du défi, vers vide : l'effacer ;
-- - l'invité, vers vide : la base l'écrit d'elle-même quand le joueur qu'il désigne est effacé (« Tout effacer », le
--   ménage des joueurs provisoires ; clé étrangère `ON DELETE SET NULL`). Le lien reste servi, et ne désigne personne.
-- Toute autre colonne reste telle quelle. Effacer un lien reste permis : le ménage efface chaque jour les liens échus
-- (src/base/menage.ts, « liens »). Effacer puis recréer ouvert est donc refusé à la recréation. En mode « rôles », le
-- ménage n'a de toute façon aucun droit de créer un lien (src/base/roles.ts). Les autres modules ne changent pas : le
-- jeu crée et lie un lien, et compte le score ; la cloison referme le lien d'un partant (`membre_avant_depart`, sous
-- son propre module). Les deux messages du refus sont fixes, sans valeur. Ni table, ni colonne, ni droit nouveau ; le
-- droit du ménage sur les deux colonnes reste, borné par ce déclencheur.
-- Un ancien serveur qui redémarre pendant que le nouveau tourne ne retire pas ce déclencheur, et son ménage n'écrit que
-- ce qu'il accepte : le score, vers vide (src/base/menage.ts, « scores »).

CREATE FUNCTION invitation_sens_unique_du_menage() RETURNS trigger LANGUAGE plpgsql AS $$
BEGIN
  IF module_courant() IS DISTINCT FROM 'menage' THEN
    RETURN NEW;
  END IF;
  IF TG_OP = 'INSERT' THEN
    RAISE EXCEPTION 'sens unique : le ménage ne crée aucun lien' USING ERRCODE = '42501';
  END IF;
  IF (NEW.lie_le IS DISTINCT FROM OLD.lie_le AND NOT (OLD.lie_le IS NULL AND NEW.lie_le = timestamptz 'epoch'))
     OR (NEW.score_entree IS DISTINCT FROM OLD.score_entree AND NEW.score_entree IS NOT NULL)
     OR (NEW.invite_joueur_id IS DISTINCT FROM OLD.invite_joueur_id AND NEW.invite_joueur_id IS NOT NULL)
     OR (NEW.id, NEW.sorte, NEW.empreinte_jeton, NEW.cercle_id, NEW.invitant_membre_id, NEW.accord_invitant_version,
         NEW.accord_invitant_le, NEW.expire_le)
        IS DISTINCT FROM
        (OLD.id, OLD.sorte, OLD.empreinte_jeton, OLD.cercle_id, OLD.invitant_membre_id, OLD.accord_invitant_version,
         OLD.accord_invitant_le, OLD.expire_le) THEN
    RAISE EXCEPTION 'sens unique : le ménage ne fait que fermer un lien et effacer son score' USING ERRCODE = '42501';
  END IF;
  RETURN NEW;
END $$;
REVOKE ALL ON FUNCTION invitation_sens_unique_du_menage() FROM PUBLIC;
CREATE TRIGGER invitation_sens_unique_du_menage BEFORE INSERT OR UPDATE ON invitation
  FOR EACH ROW EXECUTE FUNCTION invitation_sens_unique_du_menage();
