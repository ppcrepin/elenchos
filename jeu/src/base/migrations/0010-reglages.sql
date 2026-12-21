-- Migration 0010 : les Réglages, les droits, l'effacement (CONTRAT.md, 2.12 ; partie 9, point 11). Étape 2, travail
-- 2-9 (20 décembre 2026).
--
-- 1. « LE TEST SE TERMINE LE … », VU UNE FOIS : un objet de plus pour « déjà vu » (`vu.objet`, `OBJETS_VU` de
--    contrat.ts), `fin_du_test`, sans jour ni cercle. L'écran se montre pendant la dernière semaine du test, tant que la
--    ligne n'existe pas (src/serveur/routes/reglages.ts). Elle vit tant que le compte existe, comme « barre pleine »,
--    et part avec lui (clé étrangère).
-- 2. « EMPORTER MES DONNÉES » LIT SES VERROUS DE MESURE (P-36 : « ses verrous de mesure encore gardés, sorte et
--    période ») : `cloison_mes_verrous()` rend, pour le seul joueur déclaré, la période et la sorte de chacun de ses
--    verrous des joueurs distincts (`apport_mesure`, migration 0003), sans heure ni valeur. Aucun module ne lit cette
--    table ; la fonction la lit sous le module « totaux », le seul qui y ait une règle (comme `ajouter_mesure`), puis
--    rend le module d'avant. Elle n'écrit rien : la route qui l'appelle est une lecture (CONTRAT.md, 1.5).

-- ---------------------------------------------------------------------------------------------------------------
-- 1. L'objet « fin_du_test ».

ALTER TABLE vu DROP CONSTRAINT vu_objet_check;
ALTER TABLE vu ADD CONSTRAINT vu_objet_check
  CHECK (objet IN ('revelation', 'arrivee', 'cercle_lance', 'annonces', 'barre_pleine', 'fin_du_test'));

-- ---------------------------------------------------------------------------------------------------------------
-- 2. Les verrous de mesure du joueur déclaré.

CREATE FUNCTION cloison_mes_verrous() RETURNS TABLE (periode date, sorte text)
LANGUAGE plpgsql SECURITY DEFINER SET search_path FROM CURRENT AS $$
DECLARE ancien text := current_setting('elenchos.module', true);
BEGIN
  PERFORM set_config('elenchos.module', 'totaux', true);
  RETURN QUERY SELECT a.periode, a.sorte FROM apport_mesure a
    WHERE joueur_courant() IS NOT NULL AND a.joueur_id = joueur_courant() ORDER BY a.periode, a.sorte;
  PERFORM set_config('elenchos.module', coalesce(ancien, ''), true);
END $$;

REVOKE ALL ON FUNCTION cloison_mes_verrous() FROM PUBLIC;
