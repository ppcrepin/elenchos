-- Migration 0022 : la marque durable du relecteur d'Apple (P-19 a ; CONTRAT.md, 2.16 ; DECISIONS-TECHNIQUES 1.16 ;
-- src/serveur/demonstration.ts, `effacerLesRelecteurs`). 25 décembre 2026.
--
-- LE DÉFAUT. Le relecteur n'était retrouvé que par sa place dans un cercle de démonstration, ou par le lien de ce
-- cercle lié à lui (migration 0009). Quand il le quitte (« Quitter »), il n'y reste plus aucune vraie personne : le
-- rangement (`demonstration_ranger`) emporte le cercle, sa marque et ses membres inventés. Son compte, lui, reste, avec
-- ses réponses d'entrée, et plus rien ne dit qu'il est celui d'un relecteur : ni l'outil du porteur (`--effacer`), ni le
-- module du matin (30 jours) ne l'effaçaient plus. La promesse faite à Apple (« erased automatically within 30 days »)
-- ne tenait pas pour lui.
--
-- 1. LA MARQUE (`demonstration_relecteur`) : le joueur, et la naissance de son premier cercle de démonstration. Posée à
--    cette naissance, dans sa transaction, par un déclencheur sur `demonstration_cercle` : `demonstration_naitre`
--    (migration 0009) est le seul chemin qui y écrit, pour le seul joueur provisoire déclaré qui a accepté la carte avec
--    le lien de relecture. La marque ne se pose donc, elle aussi, que par ce lien (P-19 a). Le joueur provisoire devenu
--    compte garde son numéro (src/serveur/connexion.ts) : la marque le suit. Fondu dans un compte qui existait (le
--    porteur qui essaie le lien sur un autre téléphone, puis retrouve son compte), il est effacé : sa marque part avec
--    lui, et le compte retrouvé n'est jamais marqué (la fusion ne recopie que les réponses et l'accord, routes/compte.ts,
--    et ne passe jamais le lien d'un cercle de démonstration, migration 0009, point 7). Un compte n'est jamais marqué :
--    le déclencheur ne marque qu'un joueur provisoire.
-- 2. SA VIE : tant que le compte existe ; elle part avec lui (clé étrangère), par l'outil du porteur, le module du matin à
--    30 jours, « Tout effacer », ou le joueur provisoire effacé à 7 jours. Un compte créé par le lien de relecture part
--    donc à 30 jours quoi qu'il fasse ensuite (« Quitter », son propre cercle, un autre cercle rejoint). Rien d'autre ne
--    l'écrit, ne la change ni ne l'efface, sauf le geste manuel du propriétaire écrit dans src/base/LISEZMOI.md (« Retirer
--    la marque d'un relecteur »). Après une restauration, le rejeu des effacements efface le joueur, et sa marque avec
--    lui (P-32).
-- 3. QUI LA LIT : le ménage (`effacerLesRelecteurs`), et la base elle-même (`demonstration_joueur_courant`, point 5) ;
--    aucun autre module n'en voit rien. Un droit nouveau en mode « roles » (roles.ts : SELECT pour le ménage) ; en mode
--    « repli », la règle de lecture ci-dessous.
-- 4. LES RELECTEURS DÉJÀ EN PLACE : marqués ici, avec la naissance de leur premier cercle de démonstration, qu'ils en
--    soient membres ou joueur provisoire lié à son lien (les deux chemins de `effacerLesRelecteurs`). Un relecteur qui a
--    déjà quitté son cercle avant cette migration ne peut plus être retrouvé : rien ne le distingue d'un autre joueur.
-- 5. RIEN DU RELECTEUR N'ENTRE DANS UN TOTAL, MÊME APRÈS « QUITTER » (P-19 a ; revue de code de cette migration, constat
--    1). `totaux_refuses` (migrations 0003 et 0009) traite comme un refus qui est dans un cercle de démonstration ou en
--    train d'y entrer (`demonstration_joueur_courant`, migration 0009). Après « Quitter », il n'y était plus : ses gestes
--    étaient comptés. La fonction est redéfinie ici, avec le même corps et une condition de plus : le joueur déclaré
--    porte la marque. Seule `totaux_refuses` l'appelle, sous les fonctions des totaux ; rien d'autre ne change.
--
-- Une table nouvelle : un ancien serveur qui redémarre pendant que le nouveau tourne retire, en mode « roles », au ménage
-- son droit sur elle ; le module du matin du nouveau et l'outil échouent alors (42501), sans rien effacer à moitié (une
-- transaction), jusqu'à son propre redémarrage (DECISIONS-TECHNIQUES.md, 6.4). En mode « repli » (en ligne), rien ne
-- casse. Un ancien serveur ne lit pas la marque, et ne l'écrit pas : la base, si. Le déclencheur la pose toujours, et
-- `demonstration_joueur_courant`, redéfinie dans la base, la lit toujours : seul l'effacement d'un relecteur parti de
-- son cercle attend le retour du nouveau code, qui rattrape alors tous les marqués.

CREATE TABLE demonstration_relecteur (
  joueur_id uuid PRIMARY KEY REFERENCES joueur (id) ON DELETE CASCADE,
  nait_le timestamptz NOT NULL
);

ALTER TABLE demonstration_relecteur ENABLE ROW LEVEL SECURITY;
ALTER TABLE demonstration_relecteur FORCE ROW LEVEL SECURITY;
REVOKE ALL ON TABLE demonstration_relecteur FROM PUBLIC;
CREATE POLICY demonstration_relecteur_demonstration ON demonstration_relecteur FOR ALL
  USING (module_courant() = 'demonstration') WITH CHECK (module_courant() = 'demonstration');
CREATE POLICY demonstration_relecteur_menage ON demonstration_relecteur FOR SELECT USING (module_courant() = 'menage');

-- 1. La marque, à la naissance d'un cercle de démonstration : le joueur déclaré, s'il est provisoire. Une seule par
-- joueur : la première naissance garde sa date (le compte part 30 jours après son premier cercle, comme avant).
CREATE FUNCTION demonstration_marquer_relecteur() RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path FROM CURRENT AS $$
DECLARE ancien text := current_setting('elenchos.module', true);
BEGIN
  IF joueur_courant() IS NULL THEN RETURN NULL; END IF;
  PERFORM set_config('elenchos.module', 'demonstration', true);
  INSERT INTO demonstration_relecteur (joueur_id, nait_le)
    SELECT j.id, NEW.nait_le FROM joueur j WHERE j.id = joueur_courant() AND j.etat = 'provisoire'
    ON CONFLICT (joueur_id) DO NOTHING;
  PERFORM set_config('elenchos.module', coalesce(ancien, ''), true);
  RETURN NULL;
END $$;
REVOKE ALL ON FUNCTION demonstration_marquer_relecteur() FROM PUBLIC;
CREATE TRIGGER demonstration_marquer_relecteur AFTER INSERT ON demonstration_cercle FOR EACH ROW
  EXECUTE FUNCTION demonstration_marquer_relecteur();

-- 4. Les relecteurs déjà en place : les vraies personnes des cercles de démonstration (membres qui ne sont pas des
-- joueurs inventés, joueurs liés à leurs liens), avec la naissance de leur premier cercle. Sous le module de la
-- démonstration, le temps de cette écriture, comme les fonctions de la migration 0009.
DO $$
DECLARE ancien text := current_setting('elenchos.module', true);
BEGIN
  PERFORM set_config('elenchos.module', 'demonstration', true);
  INSERT INTO demonstration_relecteur (joueur_id, nait_le)
    SELECT x.joueur, min(x.nait) FROM (
      SELECT m.joueur_id AS joueur, k.nait_le AS nait FROM membre m JOIN demonstration_cercle k ON k.cercle_id = m.cercle_id
       WHERE NOT EXISTS (SELECT 1 FROM demonstration_joueur i WHERE i.joueur_id = m.joueur_id)
      UNION ALL
      SELECT v.invite_joueur_id, k.nait_le FROM invitation v JOIN demonstration_cercle k ON k.cercle_id = v.cercle_id
       WHERE v.invite_joueur_id IS NOT NULL) x
    GROUP BY x.joueur
    ON CONFLICT (joueur_id) DO NOTHING;
  PERFORM set_config('elenchos.module', coalesce(ancien, ''), true);
END $$;

-- 5. Rien du relecteur n'entre dans un total, même après « Quitter ». Le corps est celui de la migration 0009, avec une
-- condition de plus, la dernière.
CREATE OR REPLACE FUNCTION demonstration_joueur_courant() RETURNS boolean
LANGUAGE plpgsql STABLE SECURITY DEFINER SET search_path FROM CURRENT AS $$
DECLARE ancien text := current_setting('elenchos.module', true); r boolean;
BEGIN
  IF joueur_courant() IS NULL THEN RETURN false; END IF;
  PERFORM set_config('elenchos.module', 'demonstration', true);
  SELECT EXISTS (SELECT 1 FROM demonstration_joueur d WHERE d.joueur_id = joueur_courant())
      OR EXISTS (SELECT 1 FROM membre m JOIN demonstration_cercle d ON d.cercle_id = m.cercle_id WHERE m.joueur_id = joueur_courant())
      OR EXISTS (SELECT 1 FROM invitation i JOIN demonstration_cercle d ON d.cercle_id = i.cercle_id
                  WHERE i.invite_joueur_id = joueur_courant())
      OR EXISTS (SELECT 1 FROM defi_en_cours e JOIN invitation i ON i.empreinte_jeton = e.empreinte_jeton
                  WHERE e.joueur_id = joueur_courant() AND i.sorte = 'relecture')
      OR EXISTS (SELECT 1 FROM demonstration_relecteur x WHERE x.joueur_id = joueur_courant())
    INTO r;
  PERFORM set_config('elenchos.module', coalesce(ancien, ''), true);
  RETURN r;
END $$;
REVOKE ALL ON FUNCTION demonstration_joueur_courant() FROM PUBLIC;
