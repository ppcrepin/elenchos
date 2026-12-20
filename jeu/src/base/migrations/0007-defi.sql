-- Migration 0007 : le défi en cours, et l'état d'un lien (écrans 1.2 à 1.7, N12, N13, N15, 5.14 ; CONTRAT.md, 2.2 à
-- 2.4 et partie 9, point 11). Étape 2, travail 2-2 (20 décembre 2026). Ce numéro était réservé à la marque
-- « démonstration » des cercles (2-10) ; les numéros se suivant sans trou (`lireMigrations`), 2-10 prend le suivant
-- (LISEZMOI.md).
--
-- 1. LE DÉFI EN COURS. Deux choses n'avaient pas de place :
--    a. le lien d'un joueur provisoire entre son accord et sa première réponse. Le lien ne se lie qu'à la première
--       réponse (P-29) ; d'ici là, `GET /api/etat` doit pourtant dire son mode et son invitant (CONTRAT.md, partie 9,
--       point 11), par exemple après une fermeture de l'application entre la carte et le premier « Valider » ;
--    b. où en est un joueur déjà inscrit qui relève le défi d'un autre cercle (règle 15) : ses réponses aux textes
--       d'entrée sont souvent reprises (pendant le test, toujours : D-065, point 2), et rien d'autre ne dit combien de
--       textes il a déjà devinés (`Etat.defi.faits`).
--    Une ligne par joueur, un seul défi à la fois (mots d'UX : « Un défi à la fois : tu reprends celui qui est en
--    cours. ») : l'empreinte du jeton du lien (jamais le jeton, P-29), et, pour un compte, combien de textes du défi
--    il a déjà devinés. Pour un joueur provisoire, la ligne part à sa première réponse : le lien est alors lié à lui,
--    et ses réponses d'entrée disent où il en est. Pour un compte, elle vit jusqu'à Rejoindre (travail 2-3), et
--    7 jours au plus après la liaison du lien (ménage), comme ce que le lien laisse lire (migration 0002).
--    Elle ne garde ni pari, ni réponse, ni score : le score du défi reste sur le lien (`invitation.score_entree`).
--    Garder l'empreinte plutôt que le numéro du lien : le serveur la déclare (`elenchos.jeton`), et la base laisse
--    alors lire le lien exactement comme à qui tient le jeton (règles de la migration 0002), sans règle nouvelle.
--
-- 2. L'ÉTAT D'UN LIEN (`cloison_etat_lien`). Ce que le jeu ne peut pas lire lui-même, et que N13, N15 et N12 doivent
--    dire : qu'un lien a déjà servi (il n'est plus lisible qu'à son invité), que son cercle a dix membres (un invité
--    ne voit pas les membres, P-25), que le joueur en est déjà membre. La fonction ne rend qu'un état d'une liste
--    fermée, la sorte du lien, le pseudo de l'invitant (que celui qui tient le lien connaît : c'est lui qui le lui a
--    envoyé) et, au seul membre du cercle, son numéro ; jamais une réponse, un autre membre ni un nombre.

CREATE TABLE defi_en_cours (
  joueur_id uuid PRIMARY KEY REFERENCES joueur (id) ON DELETE CASCADE,
  empreinte_jeton text NOT NULL REFERENCES invitation (empreinte_jeton) ON DELETE CASCADE
    CHECK (empreinte_jeton ~ '^[0-9a-f]{64}$'),
  faits smallint NOT NULL DEFAULT 0 CHECK (faits BETWEEN 0 AND 3)
);
CREATE INDEX defi_en_cours_lien ON defi_en_cours (empreinte_jeton);

ALTER TABLE defi_en_cours ENABLE ROW LEVEL SECURITY;
ALTER TABLE defi_en_cours FORCE ROW LEVEL SECURITY;
REVOKE ALL ON TABLE defi_en_cours FROM PUBLIC;

-- Le sien seulement ; le ménage voit et efface tout.
CREATE POLICY defi_en_cours_jeu ON defi_en_cours FOR ALL USING (module_courant() = 'jeu' AND joueur_id = joueur_courant())
  WITH CHECK (module_courant() = 'jeu' AND joueur_id = joueur_courant());
CREATE POLICY defi_en_cours_menage ON defi_en_cours FOR ALL USING (module_courant() = 'menage')
  WITH CHECK (module_courant() = 'menage');

-- L'état d'un lien, pour qui en tient le jeton (son empreinte), dans cet ordre :
--   'inconnu'      aucun lien n'a cette empreinte (lien coupé à la copie, ou effacé par le ménage à son échéance) ;
--   'deja_membre'  le joueur déclaré est déjà membre du cercle du lien, et le lien n'a servi à personne d'autre (avec
--                  le numéro de ce cercle) : Thomas touche le lien qu'il vient d'envoyer, Marie celui qui l'a fait
--                  entrer ;
--   'a_moi'        le lien est déjà lié au joueur déclaré (son défi en cours) ;
--   'servi'        le lien est lié à un autre, ou l'a été (il reste servi après le départ de son invité, P-29) ;
--   'expire'       le lien n'a pas servi et son échéance est passée (règle 2 : 7 jours) ;
--   'complet'      le cercle du lien a dix membres (règle 1) ;
--   'ouvert'       sinon.
-- `invitant` : le pseudo de l'invitant, pour « Demandes-en une nouvelle à {pseudo}. » (N13) et « Tu peux le dire à
-- {pseudo}. » (N15) ; null pour un lien de créateur. `cercle` : seulement pour 'deja_membre'.
CREATE FUNCTION cloison_etat_lien(p_empreinte text)
RETURNS TABLE (etat text, sorte text, invitant text, cercle uuid)
LANGUAGE plpgsql STABLE SECURITY DEFINER SET search_path FROM CURRENT AS $$
DECLARE ancien text := current_setting('elenchos.module', true); l record; membres integer; membre_du_cercle boolean;
BEGIN
  IF p_empreinte IS NULL OR p_empreinte !~ '^[0-9a-f]{64}$' THEN
    RETURN QUERY SELECT 'inconnu'::text, NULL::text, NULL::text, NULL::uuid;
    RETURN;
  END IF;
  PERFORM set_config('elenchos.module', 'cloison', true);
  SELECT i.sorte, i.cercle_id, i.expire_le, i.lie_le, i.invite_joueur_id, j.pseudo
    INTO l
    FROM invitation i LEFT JOIN membre m ON m.id = i.invitant_membre_id LEFT JOIN joueur j ON j.id = m.joueur_id
   WHERE i.empreinte_jeton = p_empreinte;
  IF NOT FOUND THEN
    PERFORM set_config('elenchos.module', coalesce(ancien, ''), true);
    RETURN QUERY SELECT 'inconnu'::text, NULL::text, NULL::text, NULL::uuid;
    RETURN;
  END IF;
  SELECT count(*) INTO membres FROM membre m WHERE m.cercle_id = l.cercle_id;
  membre_du_cercle := l.cercle_id IS NOT NULL AND joueur_courant() IS NOT NULL
    AND (l.lie_le IS NULL OR l.invite_joueur_id = joueur_courant())
    AND EXISTS (SELECT 1 FROM membre m WHERE m.cercle_id = l.cercle_id AND m.joueur_id = joueur_courant());
  RETURN QUERY SELECT
    CASE
      WHEN membre_du_cercle THEN 'deja_membre'
      WHEN l.lie_le IS NOT NULL AND joueur_courant() IS NOT NULL AND l.invite_joueur_id = joueur_courant() THEN 'a_moi'
      WHEN l.lie_le IS NOT NULL THEN 'servi'
      WHEN l.expire_le <= instant_du_jeu() THEN 'expire'
      WHEN membres >= 10 THEN 'complet'
      ELSE 'ouvert'
    END,
    l.sorte::text,
    l.pseudo::text,
    CASE WHEN membre_du_cercle THEN l.cercle_id ELSE NULL END;
  PERFORM set_config('elenchos.module', coalesce(ancien, ''), true);
END $$;
REVOKE ALL ON FUNCTION cloison_etat_lien(text) FROM PUBLIC;
