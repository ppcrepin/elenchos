-- BROUILLON de la migration 0023 : la raison écrite (D-142 ; D-153 ; D-154 ; D-157 et la lecture de Juridique,
-- docs/etape-6/rapports/raison-ecrite-avis-avocats-juridique.md ; plan : docs/etape-6/rapports/raison-ecrite-plan-backend.md,
-- 1.2 à 1.4, 2.4 et 2.5). Lot 3 de la raison écrite (26 décembre 2026).
--
-- CE FICHIER N'EST PAS UNE MIGRATION EN SERVICE. Il est rangé dans src/base/brouillons, et le lanceur
-- (src/base/migrations.ts, `lireMigrations`) ne lit que les fichiers du dossier src/base/migrations, sans ses
-- sous-dossiers : il ne le jouera jamais. Seuls les tests le jouent, explicitement (tests/socle/aides-raison-ecrite.ts).
-- Il entre au dossier des migrations après la revue de code, en une seule migration (D-153 point 1 ; consigne de
-- l'orchestrateur après D-157), sous le numéro que fixe le gardien des numéros (LISEZMOI) : 0023 est provisoire. Ce qui
-- l'accompagne en TypeScript (droits, carte des données, ménage, restauration) est dans src/base/brouillons/raison-ecrite.ts,
-- qui dit en tête où chaque morceau va à la fusion.
--
-- Ce que contient le brouillon :
-- 1. LES RÈGLES D'ÉCRITURE ET LEUR ACCEPTATION (D-154 point 9). `regles_ecrite` : une version par texte de l'étape
--    « Avant d'écrire » ; sa version et son empreinte couvrent les deux textes, les cinq règles et la phrase sous le champ
--    (lecture de Juridique, 3 a). `regles_ecrite_acceptee` : la version acceptée par le joueur, et le jour.
-- 2. LA MARQUE (`raison_ecrite`), sans texte, gardée comme la réponse : « cette réponse a une raison écrite ». Les verdicts
--    lisent la marque, pas la phrase (D-154 point 1). LA PHRASE (`raison_ecrite_texte`), chiffrée par le programme
--    (351 octets, src/serveur/crypto.ts), lue par son auteur, et par ses proches de 18h le jour du texte à 18h deux jours
--    plus tard. Gardée tant que le compte existe (D-157 ; Juridique, partie 2) ; la garde courte reste possible, éteinte
--    (`GARDE_DE_LA_PHRASE`, raison-ecrite.ts).
-- 3. L'ÉCRITURE, par une seule fonction (`cloison_ecrire_raison`) : la marque, la phrase et la ligne de la trace, dans la
--    même transaction que la réponse. Aucun rôle n'écrit ces tables directement.
-- 4. LA TRACE D'UN AN (`trace_ecrite` ; D-158 point 2 ; Juridique, 1 b, 1 d et partie 4) : une ligne par phrase montrée
--    au cercle, à part, chiffrée, sans lien avec le joueur dans la base. Ni « Tout effacer », ni le retrait, ni « Effacer
--    ma phrase » ne l'atteignent. Aucun rôle applicatif ne la lit. Le ménage l'efface au bout d'un an. Elle attend le
--    choix du porteur (D-158 point 8) : elle tient d'un bloc, à la fin du fichier, marquée « [TRACE] », pour partir
--    d'un geste s'il dit non.
-- 5. LE BLOCAGE : « Ne plus voir les raisons écrites de… » (`ecrite_masquee`) et l'interrupteur « Afficher les raisons
--    écrites », éteint (`ecrites_cachees`) (D-154 points 4 et 5). La base ne montre jamais une phrase masquée ou cachée.
-- 6. LE RETRAIT (`cloison_retirer_ecrite`, depuis « Signaler » ; D-142 point 6, D-154 points 2 et 3) et « EFFACER MA
--    PHRASE » (`cloison_effacer_ma_phrase` ; D-158 point 5), deux portes d'un même cœur (`cloison_retrait_de_phrase`) :
--    la phrase est effacée sans être lue, la marque datée avec qui l'a fait partir (`retiree_par` : un lecteur, ou son
--    auteur avant ou après la révélation), une ligne écrite au journal des retraits (`retrait_ecrite`). Le retrait sur
--    signalement compte vers la suspension (`ecriture_suspendue`) : le seuil, la fenêtre et la durée sont des réglages,
--    passés à chaque appel et bornés ici. « Effacer ma phrase » ne compte pas, ne donne pas d'annonce, et ne permet pas
--    d'écrire une autre phrase pour ce texte.
-- 7. LE JOURNAL DES RETRAITS, rejoué après une restauration (`cloison_rejouer_retrait`) : à sens unique.
-- 8. LE CERCLE DE DÉMONSTRATION (`demonstration_ecrire`) : un joueur inventé écrit une phrase, sans trace ni suspension.
--
-- Ce qui n'y est pas, et pourquoi :
-- - pas de colonne « motif » : le motif d'un retrait est toujours le même (Juridique, 2 d) ;
-- - aucune lecture possible d'une phrase avant son effacement (Juridique, 2 b) : la phrase part dans la transaction du
--   retrait, sans état intermédiaire, et le ménage n'a de droit que sur ses deux clés, jamais sur son chiffré ;
-- - le nom de qui a signalé n'est gardé nulle part (D-154 point 3).
--
-- L'ordre des verrous (src/base/effacement.ts, « L'ORDRE DES VERROUS ») : une seule clé nouvelle, « ecrite: » suivie du
-- joueur auteur. Le retrait la prend en premier, avant toute ligne, puis prend la ligne de l'auteur en partage (clé
-- étrangère de sa ligne au journal), puis sa marque. « Tout effacer » prend la ligne du joueur d'abord, puis, par les
-- clés étrangères, sa marque : même ordre, sans cycle. L'écriture d'une marque prend la clé après la réponse ; aucune
-- transaction ne prend d'autre verrou consultatif après elle, sauf la clé « carte: », qu'aucune transaction qui tient
-- « carte: » ne fait suivre de « ecrite: » (l'accord est écrit dans d'autres transactions que la réponse du jour).
--
-- Tous les refus ont un code « EL06x » et un message fixe, sans aucune valeur (P-07) : ni la phrase, ni un identifiant.

-- ---------------------------------------------------------------------------------------------------------------
-- 1. Les règles d'écriture et leur acceptation.

-- Rangées au démarrage du serveur par le propriétaire, comme la carte d'accord (src/serveur/accord.ts).
CREATE TABLE regles_ecrite (
  version smallint PRIMARY KEY CHECK (version > 0),
  empreinte text NOT NULL CHECK (empreinte ~ '^[0-9a-f]{64}$')
);

-- La preuve de l'accord donné à l'étape « Avant d'écrire » (RGPD, art. 7.1) : la version et le jour, rien d'autre.
CREATE TABLE regles_ecrite_acceptee (
  joueur_id uuid NOT NULL REFERENCES joueur (id) ON DELETE CASCADE,
  version smallint NOT NULL REFERENCES regles_ecrite (version),
  acceptee_le date NOT NULL,
  PRIMARY KEY (joueur_id, version)
);

-- ---------------------------------------------------------------------------------------------------------------
-- 2. La marque et la phrase.

-- La marque. La clé étrangère vers l'acceptation tient la règle « pas de phrase sans les règles acceptées » ; le
-- déclencheur exige en plus la dernière version. `retiree_par` dit qui a fait partir la phrase (D-158 point 5) : un
-- lecteur, par « Signaler » ; son auteur, par « Effacer ma phrase », avant ou après la révélation (18h le lendemain du
-- texte). Effacée par lui avant la révélation, sa réponse comptera comme une réponse sans phrase pour le jumeau, et sa
-- carte ne sera jamais échangée : le moteur lira cette colonne (lot 1, à reprendre). Jamais qui a signalé.
CREATE TABLE raison_ecrite (
  joueur_id uuid NOT NULL,
  texte_id text NOT NULL,
  regles_version smallint NOT NULL,
  retiree_le date,                              -- le jour du retrait ou de « Effacer ma phrase »
  retiree_par text CHECK (retiree_par IN ('lecteur', 'auteur_avant_revelation', 'auteur_apres_revelation')),
  retrait_vu boolean NOT NULL DEFAULT false,     -- l'auteur a vu l'annonce du retrait (D-154 point 3)
  PRIMARY KEY (joueur_id, texte_id),
  FOREIGN KEY (joueur_id, texte_id) REFERENCES reponse (joueur_id, texte_id) ON DELETE CASCADE,
  FOREIGN KEY (joueur_id, regles_version) REFERENCES regles_ecrite_acceptee (joueur_id, version) ON DELETE CASCADE,
  CHECK ((retiree_le IS NULL) = (retiree_par IS NULL)),
  CHECK (retiree_le IS NOT NULL OR NOT retrait_vu)
);

-- La phrase, chiffrée par le programme : 351 octets, toujours (src/serveur/crypto.ts, `chiffrerEcrite`). Jamais modifiée.
CREATE TABLE raison_ecrite_texte (
  joueur_id uuid NOT NULL,
  texte_id text NOT NULL,
  chiffre bytea NOT NULL CHECK (octet_length(chiffre) = 351),
  PRIMARY KEY (joueur_id, texte_id),
  FOREIGN KEY (joueur_id, texte_id) REFERENCES raison_ecrite (joueur_id, texte_id) ON DELETE CASCADE
);


-- ---------------------------------------------------------------------------------------------------------------
-- 5. Le blocage.

-- « Ne plus voir les raisons écrites de… » : on masque une personne, pas une place (P-03 a). Lu et écrit par celui qui
-- masque, seulement ; l'auteur ne voit jamais la ligne.
CREATE TABLE ecrite_masquee (
  joueur_id uuid NOT NULL REFERENCES joueur (id) ON DELETE CASCADE,
  auteur_id uuid NOT NULL REFERENCES joueur (id) ON DELETE CASCADE,
  PRIMARY KEY (joueur_id, auteur_id),
  CHECK (joueur_id <> auteur_id)
);
CREATE INDEX ecrite_masquee_auteur ON ecrite_masquee (auteur_id);

-- L'interrupteur « Afficher les raisons écrites », éteint : la ligne existe tant qu'il est éteint (forme de message_coupe).
CREATE TABLE ecrites_cachees (
  joueur_id uuid PRIMARY KEY REFERENCES joueur (id) ON DELETE CASCADE
);

-- ---------------------------------------------------------------------------------------------------------------
-- 6 et 7. La suspension et le journal des retraits.

-- Écrite par le retrait seul. Le joueur réécrit à partir du jour `jusqu_au` ; le ménage efface la ligne ce jour-là.
CREATE TABLE ecriture_suspendue (
  joueur_id uuid PRIMARY KEY REFERENCES joueur (id) ON DELETE CASCADE,
  jusqu_au date NOT NULL
);

-- Le journal des retraits : compter les retraits sur signalement, et rejouer après une restauration. Une ligne par
-- marque retirée : le compte porte donc sur des textes différents (D-154 point 2) et traverse les cercles.
-- - `suspension_le` : le jour de la suspension à laquelle ce retrait a compté. Le compte ne lit que les lignes sans
--   suspension : il repart de zéro après chaque suspension (D-154 point 2).
-- - `retiree_par` : comme sur la marque, pour la refaire à l'identique. « Effacer ma phrase » ne compte jamais.
CREATE TABLE retrait_ecrite (
  joueur_id uuid NOT NULL REFERENCES joueur (id) ON DELETE CASCADE,
  texte_id text NOT NULL REFERENCES texte (id),
  retiree_le date NOT NULL,
  suspension_le date,
  retiree_par text NOT NULL CHECK (retiree_par IN ('lecteur', 'auteur_avant_revelation', 'auteur_apres_revelation')),
  PRIMARY KEY (joueur_id, texte_id),
  CHECK (suspension_le IS NULL OR (suspension_le >= retiree_le AND retiree_par = 'lecteur'))
);
CREATE INDEX retrait_ecrite_retiree_le ON retrait_ecrite (retiree_le);

-- ---------------------------------------------------------------------------------------------------------------
-- Le module de l'appelant, vu de l'intérieur d'une fonction SECURITY DEFINER. Là, `current_user` est le propriétaire,
-- et `module_courant()` ne lit plus que le réglage `elenchos.module` (vide en mode « roles ») ; le réglage `role`, lui,
-- garde le rôle de la connexion (vérifié sur PostgreSQL 16). Même table que `module_courant()` (migration de
-- cloisonnement). Les fonctions qui ne servent qu'à un module le vérifient ainsi en entrée, dans les deux modes ; en
-- mode « roles », le droit d'exécuter le tient déjà.
CREATE FUNCTION raison_ecrite_appelant() RETURNS text LANGUAGE sql STABLE AS $$
  SELECT CASE current_setting('role', true)
    WHEN 'elenchos_jeu' THEN 'jeu'
    WHEN 'elenchos_comptes' THEN 'comptes'
    WHEN 'elenchos_envoi' THEN 'envoi'
    WHEN 'elenchos_menage' THEN 'menage'
    WHEN 'elenchos_mesures' THEN 'mesures'
    ELSE coalesce(nullif(current_setting('elenchos.module', true), ''), 'aucun')
  END
$$;

-- ---------------------------------------------------------------------------------------------------------------
-- Les déclencheurs.

-- La marque : à l'écriture, une réponse à un texte du jour (D-006), née dans la même transaction (filet de la règle 7 :
-- on n'ajoute pas une phrase après coup), les règles de la dernière version, acceptées, aucune suspension en cours.
-- Ces contrôles passent AVANT les clés et les contraintes : un refus de clé ou de contrainte recopierait les
-- identifiants dans son détail (même règle que `reponse_avant_ecriture`, migration de cloisonnement). En
-- modification, sens unique : `retiree_le` passe une fois de vide à une date, par le retrait seul ; `retrait_vu` de faux
-- à vrai ; rien d'autre.
-- Le filet compare la naissance de la réponse (`xmin`) à la transaction en cours : une réponse écrite dans un point de
-- sauvegarde (SAVEPOINT) a son propre numéro, et la marque est alors refusée. Le sens sûr ; la route écrit la réponse
-- et la raison sans point de sauvegarde (vérifié sur PostgreSQL 16).
CREATE FUNCTION raison_ecrite_avant_ecriture() RETURNS trigger
LANGUAGE plpgsql SECURITY DEFINER SET search_path FROM CURRENT AS $$
DECLARE ancien text := current_setting('elenchos.module', true); v_moment text; v_meme boolean;
BEGIN
  IF TG_OP = 'UPDATE' THEN
    IF NEW.joueur_id <> OLD.joueur_id OR NEW.texte_id <> OLD.texte_id OR NEW.regles_version <> OLD.regles_version
       OR (OLD.retiree_le IS NOT NULL AND (NEW.retiree_le IS DISTINCT FROM OLD.retiree_le OR NEW.retiree_par IS DISTINCT FROM OLD.retiree_par))
       OR ((NEW.retiree_le IS NULL) <> (NEW.retiree_par IS NULL))
       OR (OLD.retiree_le IS NULL AND NEW.retiree_le IS NOT NULL AND coalesce(ancien, '') <> 'cloison')
       OR (OLD.retrait_vu AND NOT NEW.retrait_vu) OR (NEW.retrait_vu AND NEW.retiree_le IS NULL) THEN
      RAISE EXCEPTION USING ERRCODE = 'EL061', MESSAGE = 'raison ecrite : sens unique';
    END IF;
    RETURN NEW;
  END IF;
  IF NEW.retiree_le IS NOT NULL OR NEW.retiree_par IS NOT NULL OR NEW.retrait_vu THEN
    RAISE EXCEPTION USING ERRCODE = 'EL061', MESSAGE = 'raison ecrite : sens unique';
  END IF;
  PERFORM set_config('elenchos.module', 'cloison', true);
  PERFORM pg_advisory_xact_lock(hashtextextended('ecrite:' || NEW.joueur_id::text, 0));
  SELECT r.moment, r.xmin = pg_current_xact_id()::xid INTO v_moment, v_meme
    FROM reponse r WHERE r.joueur_id = NEW.joueur_id AND r.texte_id = NEW.texte_id;
  IF v_moment IS DISTINCT FROM 'jour' THEN
    RAISE EXCEPTION USING ERRCODE = 'EL062', MESSAGE = 'raison ecrite : seulement a un texte du jour (D-006)';
  END IF;
  IF NOT v_meme OR EXISTS (SELECT 1 FROM raison_ecrite e WHERE e.joueur_id = NEW.joueur_id AND e.texte_id = NEW.texte_id) THEN
    RAISE EXCEPTION USING ERRCODE = 'EL063', MESSAGE = 'raison ecrite : avec sa reponse, dans la meme transaction (regle 7)';
  END IF;
  IF NEW.regles_version IS DISTINCT FROM (SELECT max(g.version) FROM regles_ecrite g)
     OR NOT EXISTS (SELECT 1 FROM regles_ecrite_acceptee a WHERE a.joueur_id = NEW.joueur_id AND a.version = NEW.regles_version) THEN
    RAISE EXCEPTION USING ERRCODE = 'EL064', MESSAGE = 'raison ecrite : regles d''ecriture pas acceptees, ou pas a jour';
  END IF;
  IF EXISTS (SELECT 1 FROM ecriture_suspendue s WHERE s.joueur_id = NEW.joueur_id
              AND s.jusqu_au > (instant_du_jeu() AT TIME ZONE 'Europe/Paris')::date) THEN
    RAISE EXCEPTION USING ERRCODE = 'EL065', MESSAGE = 'raison ecrite : ecriture suspendue';
  END IF;
  PERFORM set_config('elenchos.module', coalesce(ancien, ''), true);
  RETURN NEW;
END $$;
CREATE TRIGGER raison_ecrite_avant_ecriture BEFORE INSERT OR UPDATE ON raison_ecrite
  FOR EACH ROW EXECUTE FUNCTION raison_ecrite_avant_ecriture();

-- La phrase : jamais modifiée ; écrite seulement avec sa marque, née dans la même transaction, pas retirée. Sans ce
-- contrôle, une phrase retirée pourrait revenir sous l'ancienne marque.
CREATE FUNCTION raison_ecrite_texte_avant_ecriture() RETURNS trigger
LANGUAGE plpgsql SECURITY DEFINER SET search_path FROM CURRENT AS $$
DECLARE ancien text := current_setting('elenchos.module', true); v_ok boolean;
BEGIN
  IF TG_OP = 'UPDATE' THEN
    RAISE EXCEPTION USING ERRCODE = 'EL066', MESSAGE = 'raison ecrite : la phrase ne se modifie pas';
  END IF;
  PERFORM set_config('elenchos.module', 'cloison', true);
  SELECT e.xmin = pg_current_xact_id()::xid AND e.retiree_le IS NULL INTO v_ok
    FROM raison_ecrite e WHERE e.joueur_id = NEW.joueur_id AND e.texte_id = NEW.texte_id;
  IF v_ok IS NOT TRUE THEN
    RAISE EXCEPTION USING ERRCODE = 'EL063', MESSAGE = 'raison ecrite : avec sa reponse, dans la meme transaction (regle 7)';
  END IF;
  PERFORM set_config('elenchos.module', coalesce(ancien, ''), true);
  RETURN NEW;
END $$;
CREATE TRIGGER raison_ecrite_texte_avant_ecriture BEFORE INSERT OR UPDATE ON raison_ecrite_texte
  FOR EACH ROW EXECUTE FUNCTION raison_ecrite_texte_avant_ecriture();

-- Le journal : seule la marque de la suspension se pose, une fois, de vide à une date (le retrait, son rejeu).
CREATE FUNCTION retrait_ecrite_sens_unique() RETURNS trigger LANGUAGE plpgsql AS $$
BEGIN
  IF NEW.joueur_id <> OLD.joueur_id OR NEW.texte_id <> OLD.texte_id OR NEW.retiree_le <> OLD.retiree_le
     OR NEW.retiree_par <> OLD.retiree_par OR (OLD.suspension_le IS NOT NULL AND NEW.suspension_le IS DISTINCT FROM OLD.suspension_le) THEN
    RAISE EXCEPTION USING ERRCODE = 'EL061', MESSAGE = 'raison ecrite : sens unique';
  END IF;
  RETURN NEW;
END $$;
CREATE TRIGGER retrait_ecrite_sens_unique BEFORE UPDATE ON retrait_ecrite
  FOR EACH ROW EXECUTE FUNCTION retrait_ecrite_sens_unique();

-- ---------------------------------------------------------------------------------------------------------------
-- 3. L'écriture : la marque, la phrase et la trace, sous le module du jeu, au nom du joueur déclaré, dans la
-- transaction de sa réponse (les déclencheurs le vérifient). La trace s'écrit sauf pour une réponse en retard, que
-- personne ne lira, et pour qui joue dans un cercle de démonstration (D-158 point 2). `p_numero` et `p_trace` : tirés
-- et chiffrés par le serveur ; ignorés quand la trace ne s'écrit pas. Rend vrai.
CREATE FUNCTION cloison_ecrire_raison(p_texte text, p_regles smallint, p_chiffre bytea, p_numero uuid, p_trace bytea)
RETURNS boolean LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path FROM CURRENT AS $$
DECLARE ancien text := current_setting('elenchos.module', true); v_moi uuid := joueur_courant(); v_retard boolean;
  v_demonstration boolean;
BEGIN
  IF raison_ecrite_appelant() <> 'jeu' OR v_moi IS NULL THEN
    RAISE EXCEPTION USING ERRCODE = 'EL068', MESSAGE = 'raison ecrite : sous le module du jeu, au nom du joueur';
  END IF;
  IF octet_length(p_chiffre) IS DISTINCT FROM 351 THEN
    RAISE EXCEPTION USING ERRCODE = 'EL070', MESSAGE = 'raison ecrite : chiffre de mauvaise longueur';
  END IF;
  PERFORM set_config('elenchos.module', 'cloison', true);
  INSERT INTO raison_ecrite (joueur_id, texte_id, regles_version) VALUES (v_moi, p_texte, p_regles);
  INSERT INTO raison_ecrite_texte (joueur_id, texte_id, chiffre) VALUES (v_moi, p_texte, p_chiffre);
  -- [TRACE] début : sans la trace, ces lignes partent (`v_retard`, `v_demonstration`, `p_numero` et `p_trace` restent
  -- sans objet).
  v_demonstration := demonstration_joueur_courant();
  SELECT r.en_retard INTO v_retard FROM reponse r WHERE r.joueur_id = v_moi AND r.texte_id = p_texte;
  IF NOT v_retard AND NOT v_demonstration THEN
    PERFORM cloison_tracer_la_phrase(p_numero, p_trace);
  END IF;
  -- [TRACE] fin.
  PERFORM set_config('elenchos.module', coalesce(ancien, ''), true);
  RETURN true;
END $$;

-- ---------------------------------------------------------------------------------------------------------------
-- 6. Le retrait, en deux portes et un cœur.

-- Le cœur, appelé seulement par les deux portes, qui ont déjà pris la clé « ecrite: » de l'auteur et vérifié la marque
-- et la phrase. Dans l'ordre : la ligne au journal d'abord (sa clé étrangère prend en partage la ligne de l'auteur,
-- avant sa marque : l'ordre de « Tout effacer ») ; la phrase effacée, sans être lue ; la marque datée ; puis, pour un
-- retrait sur signalement d'un vrai joueur, le compte et la suspension. « Effacer ma phrase » marque l'annonce comme
-- vue : il n'y en a pas. Rend faux si l'auteur vient d'être effacé (rien n'est écrit).
CREATE FUNCTION cloison_retrait_de_phrase(p_auteur uuid, p_texte text, p_par text, p_seuil integer,
  p_fenetre integer, p_suspension integer) RETURNS boolean
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path FROM CURRENT AS $$
DECLARE ancien text := current_setting('elenchos.module', true);
  v_aujourdhui date := (instant_du_jeu() AT TIME ZONE 'Europe/Paris')::date; v_n integer;
BEGIN
  PERFORM set_config('elenchos.module', 'cloison', true);
  BEGIN
    INSERT INTO retrait_ecrite (joueur_id, texte_id, retiree_le, retiree_par) VALUES (p_auteur, p_texte, v_aujourdhui, p_par)
      ON CONFLICT (joueur_id, texte_id) DO NOTHING;
  EXCEPTION WHEN foreign_key_violation THEN
    PERFORM set_config('elenchos.module', coalesce(ancien, ''), true);
    RETURN false;
  END;
  DELETE FROM raison_ecrite_texte p WHERE p.joueur_id = p_auteur AND p.texte_id = p_texte;
  UPDATE raison_ecrite e SET retiree_le = v_aujourdhui, retiree_par = p_par, retrait_vu = (p_par <> 'lecteur')
   WHERE e.joueur_id = p_auteur AND e.texte_id = p_texte AND e.retiree_le IS NULL;
  IF p_par = 'lecteur' AND NOT EXISTS (SELECT 1 FROM demonstration_joueur d WHERE d.joueur_id = p_auteur) THEN
    SELECT count(*) INTO v_n FROM retrait_ecrite t
     WHERE t.joueur_id = p_auteur AND t.retiree_par = 'lecteur' AND t.suspension_le IS NULL AND t.retiree_le > v_aujourdhui - p_fenetre;
    IF v_n >= p_seuil THEN
      UPDATE retrait_ecrite t SET suspension_le = v_aujourdhui
       WHERE t.joueur_id = p_auteur AND t.retiree_par = 'lecteur' AND t.suspension_le IS NULL AND t.retiree_le > v_aujourdhui - p_fenetre;
      INSERT INTO ecriture_suspendue (joueur_id, jusqu_au) VALUES (p_auteur, v_aujourdhui + p_suspension)
        ON CONFLICT (joueur_id) DO UPDATE SET jusqu_au = greatest(ecriture_suspendue.jusqu_au, EXCLUDED.jusqu_au);
    END IF;
  END IF;
  PERFORM set_config('elenchos.module', coalesce(ancien, ''), true);
  RETURN true;
END $$;

-- Les bornes des trois réglages des retraits (raison-ecrite.ts, `BORNES_DES_RETRAITS`, les mêmes).
CREATE FUNCTION raison_ecrite_reglages_lisibles(p_seuil integer, p_fenetre integer, p_suspension integer) RETURNS boolean
LANGUAGE sql IMMUTABLE AS $$
  SELECT coalesce(p_seuil BETWEEN 1 AND 20 AND p_fenetre BETWEEN 1 AND 3650 AND p_suspension BETWEEN 1 AND 365, false)
$$;

-- La porte de « Signaler » (D-142 point 6) : sous le module du jeu, au nom du joueur déclaré, qui devine cette carte.
-- Elle ne lit que ce qu'il voit : la carte d'une de ses manches (le cloisonnement lui montre aussi celles des autres
-- devineurs de ses cercles : d'où le contrôle du devineur), dans la fenêtre de lecture (18h le jour J à 18h J+2), d'un
-- auteur qu'il n'a pas masqué, l'affichage allumé. Puis, sous la clé de l'auteur, la marque. Rend `retiree`,
-- `deja_retiree` (la même confirmation à l'écran, D-154 point 3) ou `introuvable`. Rejouée, elle n'a pas d'effet :
-- deux signalements simultanés font un seul retrait. Elle ne garde pas qui a signalé.
CREATE FUNCTION cloison_retirer_ecrite(p_carte uuid, p_seuil integer, p_fenetre integer, p_suspension integer) RETURNS text
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path FROM CURRENT AS $$
DECLARE ancien text := current_setting('elenchos.module', true); v_moi uuid := joueur_courant();
  v_auteur uuid; v_texte text; v_jour date; v_retiree date; v_marque boolean; v_r text;
BEGIN
  IF NOT raison_ecrite_reglages_lisibles(p_seuil, p_fenetre, p_suspension) THEN
    RAISE EXCEPTION USING ERRCODE = 'EL067', MESSAGE = 'raison ecrite : reglage des retraits hors bornes';
  END IF;
  IF raison_ecrite_appelant() <> 'jeu' OR v_moi IS NULL THEN RETURN 'introuvable'; END IF;
  -- Ce que le joueur voit : les règles du module du jeu, posées ici (le propriétaire y est soumis, FORCE).
  PERFORM set_config('elenchos.module', 'jeu', true);
  SELECT a.joueur_id, m.texte_id, c.jour INTO v_auteur, v_texte, v_jour
    FROM carte k
    JOIN manche m ON m.id = k.manche_id AND m.cercle_id = k.cercle_id
    JOIN membre d ON d.id = m.devineur_membre_id
    JOIN membre a ON a.id = k.auteur_membre_id
    JOIN calendrier c ON c.texte_id = m.texte_id
   WHERE k.id = p_carte AND d.joueur_id = v_moi;
  IF v_auteur IS NULL OR v_auteur = v_moi
     OR NOT (fin_du_jour_de_jeu(v_jour) <= instant_du_jeu() AND instant_du_jeu() < fin_du_jour_de_jeu(v_jour + 2))
     OR EXISTS (SELECT 1 FROM ecrites_cachees h WHERE h.joueur_id = v_moi)
     OR EXISTS (SELECT 1 FROM ecrite_masquee x WHERE x.joueur_id = v_moi AND x.auteur_id = v_auteur) THEN
    v_r := 'introuvable';
  ELSE
    PERFORM pg_advisory_xact_lock(hashtextextended('ecrite:' || v_auteur::text, 0));
    SELECT e.retiree_le, true INTO v_retiree, v_marque FROM raison_ecrite e WHERE e.joueur_id = v_auteur AND e.texte_id = v_texte;
    IF v_marque IS NULL THEN
      v_r := 'introuvable';
    ELSIF v_retiree IS NOT NULL THEN
      v_r := 'deja_retiree';
    -- Sa phrase, telle que la règle de lecture la lui montre (sans la lire) : absente, en retard, hors fenêtre.
    ELSIF NOT EXISTS (SELECT 1 FROM raison_ecrite_texte p WHERE p.joueur_id = v_auteur AND p.texte_id = v_texte) THEN
      v_r := 'introuvable';
    ELSIF NOT cloison_retrait_de_phrase(v_auteur, v_texte, 'lecteur', p_seuil, p_fenetre, p_suspension) THEN
      v_r := 'introuvable';
    ELSE
      v_r := 'retiree';
    END IF;
  END IF;
  PERFORM set_config('elenchos.module', coalesce(ancien, ''), true);
  RETURN v_r;
END $$;

-- La porte de « Effacer ma phrase » (D-158 point 5 ; Juridique, 3 c) : sous le module du jeu, l'auteur déclaré, sa phrase à ce texte.
-- Même effet qu'un retrait pour l'affichage, même journal pour la restauration, sans compter vers la suspension ni
-- donner d'annonce (D-158 point 5). La marque garde qu'il l'a effacée, et si c'était avant la révélation (18h le
-- lendemain du texte). Elle reste : il n'écrit pas d'autre phrase pour ce texte. `p_borne` : `toujours`, le choix de
-- Game design (D-158 point 5 : « à toute heure »), ou `apres_revelation` (seulement après 18h le lendemain du texte),
-- gardé tant que D-158 est en relecture ; à retirer à la revue s'il ne sert plus. Rend `effacee`, `deja_retiree`,
-- `trop_tot` ou `introuvable`.
CREATE FUNCTION cloison_effacer_ma_phrase(p_texte text, p_borne text) RETURNS text
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path FROM CURRENT AS $$
DECLARE ancien text := current_setting('elenchos.module', true); v_moi uuid := joueur_courant();
  v_retiree date; v_jour date; v_marque boolean; v_r text;
BEGIN
  IF p_borne IS NULL OR p_borne NOT IN ('toujours', 'apres_revelation') THEN
    RAISE EXCEPTION USING ERRCODE = 'EL067', MESSAGE = 'raison ecrite : borne de l''effacement illisible';
  END IF;
  IF raison_ecrite_appelant() <> 'jeu' OR v_moi IS NULL THEN RETURN 'introuvable'; END IF;
  PERFORM set_config('elenchos.module', 'jeu', true);
  PERFORM pg_advisory_xact_lock(hashtextextended('ecrite:' || v_moi::text, 0));
  SELECT e.retiree_le, c.jour, true INTO v_retiree, v_jour, v_marque
    FROM raison_ecrite e JOIN calendrier c ON c.texte_id = e.texte_id
   WHERE e.joueur_id = v_moi AND e.texte_id = p_texte;
  IF v_marque IS NULL THEN
    v_r := 'introuvable';
  ELSIF v_retiree IS NOT NULL THEN
    v_r := 'deja_retiree';
  ELSIF NOT EXISTS (SELECT 1 FROM raison_ecrite_texte p WHERE p.joueur_id = v_moi AND p.texte_id = p_texte) THEN
    v_r := 'introuvable';
  ELSIF p_borne = 'apres_revelation' AND instant_du_jeu() < fin_du_jour_de_jeu(v_jour + 1) THEN
    v_r := 'trop_tot';
  ELSIF NOT cloison_retrait_de_phrase(v_moi, p_texte,
          CASE WHEN instant_du_jeu() < fin_du_jour_de_jeu(v_jour + 1) THEN 'auteur_avant_revelation' ELSE 'auteur_apres_revelation' END,
          NULL, NULL, NULL) THEN
    v_r := 'introuvable';
  ELSE
    v_r := 'effacee';
  END IF;
  PERFORM set_config('elenchos.module', coalesce(ancien, ''), true);
  RETURN v_r;
END $$;

-- ---------------------------------------------------------------------------------------------------------------
-- 7. Le rejeu d'une ligne du journal des retraits, après une restauration (src/base/brouillons/raison-ecrite.ts,
-- `rejouerLesRetraits`), sous le module du ménage. À sens unique : la ligne remise avec ses dates d'origine (ou sa
-- marque de suspension posée), la phrase effacée, la marque datée avec qui l'a fait partir (et, pour « Effacer ma
-- phrase », l'annonce vue), la
-- suspension remise si elle court encore (`p_suspension` : la durée réglée, en jours). Rien pour un joueur effacé. Rend
-- vrai si quelque chose a changé.
CREATE FUNCTION cloison_rejouer_retrait(p_joueur uuid, p_texte text, p_retiree_le date, p_suspension_le date,
  p_par text, p_suspension integer) RETURNS boolean
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path FROM CURRENT AS $$
DECLARE ancien text := current_setting('elenchos.module', true);
  v_aujourdhui date := (instant_du_jeu() AT TIME ZONE 'Europe/Paris')::date; n integer; fait boolean := false;
BEGIN
  IF raison_ecrite_appelant() <> 'menage' THEN
    RAISE EXCEPTION USING ERRCODE = 'EL068', MESSAGE = 'raison ecrite : le rejeu des retraits se fait sous le module du menage';
  END IF;
  IF p_retiree_le IS NULL OR p_par IS NULL OR p_par NOT IN ('lecteur', 'auteur_avant_revelation', 'auteur_apres_revelation')
     OR NOT coalesce(p_suspension BETWEEN 1 AND 365, false)
     OR (p_suspension_le IS NOT NULL AND (p_suspension_le < p_retiree_le OR p_par <> 'lecteur')) THEN
    RAISE EXCEPTION USING ERRCODE = 'EL067', MESSAGE = 'raison ecrite : ligne du journal des retraits illisible';
  END IF;
  PERFORM set_config('elenchos.module', 'cloison', true);
  IF EXISTS (SELECT 1 FROM joueur j WHERE j.id = p_joueur) THEN
    PERFORM pg_advisory_xact_lock(hashtextextended('ecrite:' || p_joueur::text, 0));
    INSERT INTO retrait_ecrite AS t (joueur_id, texte_id, retiree_le, suspension_le, retiree_par)
      VALUES (p_joueur, p_texte, p_retiree_le, p_suspension_le, p_par)
      ON CONFLICT (joueur_id, texte_id) DO UPDATE SET suspension_le = EXCLUDED.suspension_le
      WHERE t.suspension_le IS NULL AND EXCLUDED.suspension_le IS NOT NULL AND t.retiree_par = 'lecteur';
    GET DIAGNOSTICS n = ROW_COUNT; fait := n > 0;
    DELETE FROM raison_ecrite_texte p WHERE p.joueur_id = p_joueur AND p.texte_id = p_texte;
    GET DIAGNOSTICS n = ROW_COUNT; fait := fait OR n > 0;
    UPDATE raison_ecrite e SET retiree_le = p_retiree_le, retiree_par = p_par, retrait_vu = (p_par <> 'lecteur')
     WHERE e.joueur_id = p_joueur AND e.texte_id = p_texte AND e.retiree_le IS NULL;
    GET DIAGNOSTICS n = ROW_COUNT; fait := fait OR n > 0;
    IF p_suspension_le IS NOT NULL AND p_suspension_le + p_suspension > v_aujourdhui
       AND NOT EXISTS (SELECT 1 FROM demonstration_joueur d WHERE d.joueur_id = p_joueur) THEN
      INSERT INTO ecriture_suspendue AS s (joueur_id, jusqu_au) VALUES (p_joueur, p_suspension_le + p_suspension)
        ON CONFLICT (joueur_id) DO UPDATE SET jusqu_au = EXCLUDED.jusqu_au WHERE s.jusqu_au < EXCLUDED.jusqu_au;
      GET DIAGNOSTICS n = ROW_COUNT; fait := fait OR n > 0;
    END IF;
  END IF;
  PERFORM set_config('elenchos.module', coalesce(ancien, ''), true);
  RETURN fait;
END $$;


-- ---------------------------------------------------------------------------------------------------------------
-- 8. La phrase d'un joueur inventé du cercle de démonstration (D-154 point 7 ; plan, 2.9), dans la transaction de sa
-- réponse (`demonstration_repondre`, migration 0009), au texte du jour : son acceptation des règles, sa marque et sa
-- phrase, sans trace. Rend vrai si la phrase est nouvelle. Un joueur inventé n'est jamais suspendu (le cœur du retrait).
CREATE FUNCTION demonstration_ecrire(p_joueur uuid, p_texte text, p_chiffre bytea) RETURNS boolean
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path FROM CURRENT AS $$
DECLARE ancien text := current_setting('elenchos.module', true); v_version smallint; n boolean := false;
BEGIN
  IF octet_length(p_chiffre) IS DISTINCT FROM 351 THEN
    RAISE EXCEPTION USING ERRCODE = 'EL070', MESSAGE = 'raison ecrite : chiffre de mauvaise longueur';
  END IF;
  PERFORM set_config('elenchos.module', 'demonstration', true);
  v_version := (SELECT max(g.version) FROM regles_ecrite g);
  IF v_version IS NOT NULL AND EXISTS (SELECT 1 FROM demonstration_joueur d WHERE d.joueur_id = p_joueur)
     AND EXISTS (SELECT 1 FROM reponse r WHERE r.joueur_id = p_joueur AND r.texte_id = p_texte AND r.moment = 'jour'
                  AND r.xmin = pg_current_xact_id()::xid)
     AND NOT EXISTS (SELECT 1 FROM raison_ecrite e WHERE e.joueur_id = p_joueur AND e.texte_id = p_texte) THEN
    INSERT INTO regles_ecrite_acceptee (joueur_id, version, acceptee_le)
      VALUES (p_joueur, v_version, (instant_du_jeu() AT TIME ZONE 'Europe/Paris')::date) ON CONFLICT DO NOTHING;
    INSERT INTO raison_ecrite (joueur_id, texte_id, regles_version) VALUES (p_joueur, p_texte, v_version);
    INSERT INTO raison_ecrite_texte (joueur_id, texte_id, chiffre) VALUES (p_joueur, p_texte, p_chiffre);
    n := true;
  END IF;
  PERFORM set_config('elenchos.module', coalesce(ancien, ''), true);
  RETURN n;
END $$;

REVOKE ALL ON FUNCTION raison_ecrite_appelant(), raison_ecrite_avant_ecriture(), raison_ecrite_texte_avant_ecriture(), retrait_ecrite_sens_unique(),
  cloison_ecrire_raison(text, smallint, bytea, uuid, bytea),
  cloison_retrait_de_phrase(uuid, text, text, integer, integer, integer),
  raison_ecrite_reglages_lisibles(integer, integer, integer), cloison_retirer_ecrite(uuid, integer, integer, integer),
  cloison_effacer_ma_phrase(text, text), cloison_rejouer_retrait(uuid, text, date, date, text, integer),
  demonstration_ecrire(uuid, text, bytea) FROM PUBLIC;

-- ---------------------------------------------------------------------------------------------------------------
-- Le cloisonnement. Les droits de chaque rôle disent ensuite quelles commandes (raison-ecrite.ts, `DROITS_DE_LA_RAISON_ECRITE`).

DO $$
DECLARE t text;
BEGIN
  FOREACH t IN ARRAY ARRAY['regles_ecrite', 'regles_ecrite_acceptee', 'raison_ecrite', 'raison_ecrite_texte',
    'ecrite_masquee', 'ecrites_cachees', 'ecriture_suspendue', 'retrait_ecrite']
  LOOP
    EXECUTE format('ALTER TABLE %I ENABLE ROW LEVEL SECURITY', t);
    EXECUTE format('ALTER TABLE %I FORCE ROW LEVEL SECURITY', t);
    EXECUTE format('REVOKE ALL ON TABLE %I FROM PUBLIC', t);
  END LOOP;
END $$;

-- Les règles d'écriture : lues par tous ceux qui écrivent ; rangées par le propriétaire.
CREATE POLICY regles_ecrite_lecture ON regles_ecrite FOR SELECT
  USING (module_courant() IN ('jeu', 'cloison', 'demonstration', 'proprietaire'));
CREATE POLICY regles_ecrite_proprietaire ON regles_ecrite FOR ALL
  USING (module_courant() = 'proprietaire') WITH CHECK (module_courant() = 'proprietaire');

-- L'acceptation : par le joueur lui-même, datée du jour (elle ne se date pas après coup).
CREATE POLICY regles_ecrite_acceptee_jeu ON regles_ecrite_acceptee FOR SELECT
  USING (module_courant() = 'jeu' AND joueur_id = joueur_courant());
CREATE POLICY regles_ecrite_acceptee_jeu_creation ON regles_ecrite_acceptee FOR INSERT
  WITH CHECK (module_courant() = 'jeu' AND joueur_id = joueur_courant()
    AND acceptee_le = (instant_du_jeu() AT TIME ZONE 'Europe/Paris')::date);
CREATE POLICY regles_ecrite_acceptee_lecture ON regles_ecrite_acceptee FOR SELECT
  USING (module_courant() IN ('cloison', 'menage', 'demonstration'));
CREATE POLICY regles_ecrite_acceptee_demonstration ON regles_ecrite_acceptee FOR INSERT
  WITH CHECK (module_courant() = 'demonstration');

-- La marque : le joueur lui-même, et ses proches comme sa réponse du jour (texte fermé, `reponse_jeu_lecture`) ; le
-- module interne, le ménage et la démonstration, comme la réponse. Ni le masque, ni l'affichage coupé, ni le retrait
-- ne la cachent : partout où la réponse du jour se lit, sa marque se lit (revue du lot 1, « Fermer le risque des
-- quatre lecteurs », verrou 3 ; une marque cachée ressemblerait à « pas de marque »). Le joueur ne change que
-- `retrait_vu` (droit de colonne, et le déclencheur dans les deux modes).
CREATE POLICY raison_ecrite_jeu_lecture ON raison_ecrite FOR SELECT USING (module_courant() = 'jeu' AND (
  joueur_id = joueur_courant()
  OR (ARRAY[joueur_id] <@ (SELECT cloison_mes_proches()) AND EXISTS (
    SELECT 1 FROM calendrier c WHERE c.texte_id = raison_ecrite.texte_id AND fin_du_jour_de_jeu(c.jour) <= instant_du_jeu()))));
CREATE POLICY raison_ecrite_jeu_vu ON raison_ecrite FOR UPDATE
  USING (module_courant() = 'jeu' AND joueur_id = joueur_courant()) WITH CHECK (module_courant() = 'jeu' AND joueur_id = joueur_courant());
CREATE POLICY raison_ecrite_lecture ON raison_ecrite FOR SELECT USING (module_courant() IN ('cloison', 'menage', 'demonstration'));
CREATE POLICY raison_ecrite_cloison_creation ON raison_ecrite FOR INSERT WITH CHECK (module_courant() IN ('cloison', 'demonstration'));
CREATE POLICY raison_ecrite_cloison_retrait ON raison_ecrite FOR UPDATE
  USING (module_courant() = 'cloison') WITH CHECK (module_courant() = 'cloison');

-- La phrase : l'auteur toujours ; un proche de 18h le jour du texte à 18h deux jours plus tard (le jour dans
-- `calendrier`, l'heure du jeu), pas pour une réponse en retard (D-154 point 6), jamais si ce proche a masqué l'auteur
-- ou coupé l'affichage (D-154 point 4). Le ménage et le module interne la voient (pour compter, effacer), et n'en lisent
-- jamais le chiffré : le ménage n'a de droit que sur les deux clés.
CREATE POLICY raison_ecrite_texte_jeu_lecture ON raison_ecrite_texte FOR SELECT USING (module_courant() = 'jeu' AND (
  joueur_id = joueur_courant()
  OR (ARRAY[joueur_id] <@ (SELECT cloison_mes_proches())
    AND EXISTS (SELECT 1 FROM calendrier c WHERE c.texte_id = raison_ecrite_texte.texte_id
                 AND fin_du_jour_de_jeu(c.jour) <= instant_du_jeu() AND instant_du_jeu() < fin_du_jour_de_jeu(c.jour + 2))
    AND EXISTS (SELECT 1 FROM reponse r WHERE r.joueur_id = raison_ecrite_texte.joueur_id
                 AND r.texte_id = raison_ecrite_texte.texte_id AND NOT r.en_retard)
    AND NOT EXISTS (SELECT 1 FROM ecrites_cachees h WHERE h.joueur_id = joueur_courant())
    AND NOT EXISTS (SELECT 1 FROM ecrite_masquee x WHERE x.joueur_id = joueur_courant()
                     AND x.auteur_id = raison_ecrite_texte.joueur_id))));
CREATE POLICY raison_ecrite_texte_lecture ON raison_ecrite_texte FOR SELECT USING (module_courant() IN ('cloison', 'menage'));
CREATE POLICY raison_ecrite_texte_effacement ON raison_ecrite_texte FOR DELETE USING (module_courant() IN ('cloison', 'menage'));
CREATE POLICY raison_ecrite_texte_creation ON raison_ecrite_texte FOR INSERT WITH CHECK (module_courant() IN ('cloison', 'demonstration'));


-- Le masquage : celui qui masque, seulement ; il ne masque qu'un proche, jamais lui-même (refusé par la règle, avant la
-- contrainte, qui recopierait la ligne). Masquer deux fois : la route écrit « ON CONFLICT DO NOTHING » (la clé
-- recopierait les identifiants) ; de même pour l'affichage coupé et l'acceptation des règles.
CREATE POLICY ecrite_masquee_jeu ON ecrite_masquee FOR SELECT USING (module_courant() = 'jeu' AND joueur_id = joueur_courant());
CREATE POLICY ecrite_masquee_jeu_creation ON ecrite_masquee FOR INSERT
  WITH CHECK (module_courant() = 'jeu' AND joueur_id = joueur_courant() AND auteur_id <> joueur_courant()
    AND ARRAY[auteur_id] <@ (SELECT cloison_mes_proches()));
CREATE POLICY ecrite_masquee_jeu_retrait ON ecrite_masquee FOR DELETE USING (module_courant() = 'jeu' AND joueur_id = joueur_courant());
CREATE POLICY ecrite_masquee_lecture ON ecrite_masquee FOR SELECT USING (module_courant() IN ('cloison', 'menage'));

-- L'affichage coupé : le joueur lui-même.
CREATE POLICY ecrites_cachees_jeu ON ecrites_cachees FOR ALL
  USING (module_courant() = 'jeu' AND joueur_id = joueur_courant()) WITH CHECK (module_courant() = 'jeu' AND joueur_id = joueur_courant());
CREATE POLICY ecrites_cachees_lecture ON ecrites_cachees FOR SELECT USING (module_courant() IN ('cloison', 'menage'));

-- La suspension : lue par le joueur lui-même ; écrite par le retrait ; effacée par le ménage le jour où elle finit.
CREATE POLICY ecriture_suspendue_jeu ON ecriture_suspendue FOR SELECT USING (module_courant() = 'jeu' AND joueur_id = joueur_courant());
CREATE POLICY ecriture_suspendue_cloison ON ecriture_suspendue FOR ALL
  USING (module_courant() = 'cloison') WITH CHECK (module_courant() = 'cloison');
CREATE POLICY ecriture_suspendue_menage ON ecriture_suspendue FOR SELECT USING (module_courant() = 'menage');
CREATE POLICY ecriture_suspendue_menage_echue ON ecriture_suspendue FOR DELETE
  USING (module_courant() = 'menage' AND jusqu_au <= (instant_du_jeu() AT TIME ZONE 'Europe/Paris')::date);

-- Le journal des retraits : ses lignes à lui, pour « Emporter mes données » ; le retrait et son rejeu ; le ménage ;
-- le propriétaire, avant une restauration (comme `depart`, migration des départs).
CREATE POLICY retrait_ecrite_jeu ON retrait_ecrite FOR SELECT USING (module_courant() = 'jeu' AND joueur_id = joueur_courant());
CREATE POLICY retrait_ecrite_cloison ON retrait_ecrite FOR ALL USING (module_courant() = 'cloison') WITH CHECK (module_courant() = 'cloison');
CREATE POLICY retrait_ecrite_menage ON retrait_ecrite FOR SELECT USING (module_courant() = 'menage');
CREATE POLICY retrait_ecrite_menage_purge ON retrait_ecrite FOR DELETE USING (module_courant() = 'menage');
CREATE POLICY retrait_ecrite_proprietaire ON retrait_ecrite FOR SELECT USING (module_courant() = 'proprietaire');

-- ===============================================================================================================
-- [TRACE] LA PARTIE DE LA TRACE D'UN AN (D-158 points 2 et 8). Elle tient d'un bloc, ici, jusqu'à la fin du fichier,
-- pour se retirer d'un geste si le porteur dit non (D-158 point 8) : supprimer cette partie, les lignes entre les deux
-- marques « [TRACE] » de `cloison_ecrire_raison` (ses deux derniers paramètres deviennent sans objet : les garder, ou
-- changer sa signature et son droit), et, dans raison-ecrite.ts, les morceaux marqués de même (la carte, le ménage, le
-- droit du ménage). Rien d'autre ne lit ni n'écrit la trace.
-- ===============================================================================================================

-- 4. La trace d'un an (Juridique, partie 4). Une ligne par phrase montrée au cercle. Aucune colonne ne désigne le
-- joueur, le texte, le cercle ni la position : seule la ligne chiffrée relie, pour la justice, une phrase à un compte.
-- - `numero` : tiré au hasard par le serveur, sans lien avec le texte du jour ; il entre dans les données associées du
--   chiffrement, pour qu'un chiffré recopié sur une autre ligne ne s'ouvre pas.
-- - `jour` : le jour de Paris de l'écriture, en clair, pour le seul ménage (un an).
-- - `chiffre` : chiffré par le serveur (lot 7), forme proposée, à confirmer avant que le brouillon entre au dossier :
--   AES-256-GCM comme `crypto.ts` (1 octet de version de clé, 12 d'IV, 16 d'étiquette) sur 40 octets en clair :
--   l'empreinte d'identifiant déjà gardée (`identite.empreinte`, 32 octets) et l'heure de l'écriture, à la seconde
--   (8 octets). Soit 69 octets, toujours. Ni le texte, ni la position, ni le cercle, ni l'adresse IP.
CREATE TABLE trace_ecrite (
  numero uuid PRIMARY KEY,
  jour date NOT NULL,
  chiffre bytea NOT NULL CHECK (octet_length(chiffre) = 69)
);
CREATE INDEX trace_ecrite_jour ON trace_ecrite (jour);

-- La trace : jamais modifiée.
CREATE FUNCTION trace_ecrite_jamais_modifiee() RETURNS trigger LANGUAGE plpgsql AS $$
BEGIN
  RAISE EXCEPTION USING ERRCODE = 'EL066', MESSAGE = 'raison ecrite : la trace ne se modifie pas';
END $$;
CREATE TRIGGER trace_ecrite_jamais_modifiee BEFORE UPDATE ON trace_ecrite
  FOR EACH ROW EXECUTE FUNCTION trace_ecrite_jamais_modifiee();

-- L'écriture de la ligne, appelée seulement par `cloison_ecrire_raison` (aucun droit pour un rôle), dans la transaction
-- de la phrase. Datée du jour par la règle. La longueur est vérifiée avant la contrainte, qui recopierait la ligne.
CREATE FUNCTION cloison_tracer_la_phrase(p_numero uuid, p_trace bytea) RETURNS void
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path FROM CURRENT AS $$
DECLARE ancien text := current_setting('elenchos.module', true);
BEGIN
  IF p_numero IS NULL OR p_trace IS NULL THEN
    RAISE EXCEPTION USING ERRCODE = 'EL069', MESSAGE = 'raison ecrite : la trace manque';
  END IF;
  IF octet_length(p_trace) <> 69 THEN
    RAISE EXCEPTION USING ERRCODE = 'EL070', MESSAGE = 'raison ecrite : chiffre de mauvaise longueur';
  END IF;
  PERFORM set_config('elenchos.module', 'cloison', true);
  INSERT INTO trace_ecrite (numero, jour, chiffre) VALUES (p_numero, (instant_du_jeu() AT TIME ZONE 'Europe/Paris')::date, p_trace);
  PERFORM set_config('elenchos.module', coalesce(ancien, ''), true);
END $$;

-- La purge, sous le module du ménage : les lignes de plus d'un an, et elles seules (la règle de
-- la trace ne montre au module interne que celles-là). Rend leur nombre.
CREATE FUNCTION cloison_purger_les_traces() RETURNS integer
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path FROM CURRENT AS $$
DECLARE ancien text := current_setting('elenchos.module', true); n integer;
BEGIN
  IF raison_ecrite_appelant() <> 'menage' THEN
    RAISE EXCEPTION USING ERRCODE = 'EL068', MESSAGE = 'raison ecrite : la purge de la trace se fait sous le module du menage';
  END IF;
  PERFORM set_config('elenchos.module', 'cloison', true);
  DELETE FROM trace_ecrite t WHERE t.jour <= ((instant_du_jeu() AT TIME ZONE 'Europe/Paris')::date - interval '1 year')::date;
  GET DIAGNOSTICS n = ROW_COUNT;
  PERFORM set_config('elenchos.module', coalesce(ancien, ''), true);
  RETURN n;
END $$;

ALTER TABLE trace_ecrite ENABLE ROW LEVEL SECURITY;
ALTER TABLE trace_ecrite FORCE ROW LEVEL SECURITY;
REVOKE ALL ON TABLE trace_ecrite FROM PUBLIC;
REVOKE ALL ON FUNCTION trace_ecrite_jamais_modifiee(), cloison_tracer_la_phrase(uuid, bytea), cloison_purger_les_traces() FROM PUBLIC;

-- La trace : aucun module du jeu ne la voit. Le module interne l'écrit (datée du jour) et ne voit, pour la purge, que
-- les lignes de plus d'un an. Le propriétaire la lit, sur demande de la justice seulement (page du porteur, à écrire).
CREATE POLICY trace_ecrite_creation ON trace_ecrite FOR INSERT
  WITH CHECK (module_courant() = 'cloison' AND jour = (instant_du_jeu() AT TIME ZONE 'Europe/Paris')::date);
CREATE POLICY trace_ecrite_purge_lecture ON trace_ecrite FOR SELECT
  USING (module_courant() = 'cloison' AND jour <= ((instant_du_jeu() AT TIME ZONE 'Europe/Paris')::date - interval '1 year')::date);
CREATE POLICY trace_ecrite_purge ON trace_ecrite FOR DELETE
  USING (module_courant() = 'cloison' AND jour <= ((instant_du_jeu() AT TIME ZONE 'Europe/Paris')::date - interval '1 year')::date);
CREATE POLICY trace_ecrite_proprietaire ON trace_ecrite FOR SELECT USING (module_courant() = 'proprietaire');
