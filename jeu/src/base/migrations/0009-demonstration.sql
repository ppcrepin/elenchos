-- Migration 0009 : le lien de relecture et le cercle de démonstration, pour la personne d'Apple qui relit le jeu
-- (CONTRAT.md, 2.16 ; DECISIONS-TECHNIQUES 1.16 ; docs/etape-6/donnees.md, P-19 a ; D-065, point 3 ; arbitrage A de
-- docs/etape-6/plan-etape2.md, 2-10). Étape 2, travail 2-10 (20 décembre 2026).
--
-- 1. LE LIEN DE RELECTURE est un lien d'une sorte nouvelle, « relecture » : sans cercle ni invitant, comme un lien de
--    créateur ; fabriqué par l'outil du porteur seul (outils/lien-relecture.ts, au nom du propriétaire) ; valable 30
--    jours. Il sert plusieurs fois, et pour cela n'est JAMAIS lié à personne (contrainte ci-dessous) : la liaison qui
--    rend un lien ordinaire « servi » (P-29) ne le touche jamais. Le ménage l'efface à son échéance, comme tout lien
--    jamais lié (« liens », menage.ts). Le joueur provisoire qui l'accepte le garde dans son défi en cours (migration
--    0007), jusqu'à sa première réponse.
-- 2. LA NAISSANCE D'UN CERCLE DE DÉMONSTRATION (`demonstration_naitre`), à cette première réponse et seulement par elle :
--    ouvrir un lien n'écrit rien (P-29), et la marque ne se pose que par ce lien (P-19 a). Dans la transaction de cette
--    réponse : un cercle neuf, marqué ; quatre joueurs inventés, marqués, au compte ouvert sans identité, sans session
--    ni abonnement, chacun avec son accord et sa place ; arrivés à l'ouverture du texte de la veille, donc présents
--    avant sa fermeture (arbitrage A : sinon D-052, point 1, les retirerait des visages proposés et D-065, point 4, de
--    l'avis du cercle) ; enfin un lien d'invitation ordinaire, du premier d'entre eux, déjà lié au joueur provisoire,
--    avec son score du défi à 0. La suite est celle de tout invité (le défi, le compte, l'entrée dans le cercle), sans
--    une ligne de plus dans les autres travaux. Deux ouvertures du lien donnent deux cercles : un relecteur ne partage
--    jamais un cercle (P-19 a).
-- 3. LES RÉPONSES INVENTÉES (`demonstration_repondre`), chiffrées par le serveur comme toutes les réponses (P-02) :
--    écrites seulement pour un joueur inventé, à un texte d'entrée ou à un texte du jour déjà ouvert. Un accord est
--    marqué parce que son joueur l'est : il ne compte jamais comme preuve (P-34). `demonstration_a_repondre` dit qui
--    n'a pas encore répondu au texte du jour (le module du matin, src/serveur/demonstration.ts).
-- 4. RIEN N'ENTRE DANS UN TOTAL (P-19 a ; P-22, P-23, P-39) : `totaux_refuses` (migration 0003) traite qui est dans un
--    cercle de démonstration, ou en train d'y entrer, comme un joueur qui a refusé qu'on compte ses gestes. Les
--    membres inventés, eux, ne font aucun geste.
-- 5. LE RANGEMENT (`demonstration_ranger`) : quand il ne reste plus aucune vraie personne dans un cercle de
--    démonstration, ni membre ni joueur provisoire lié à son lien (« Tout effacer », « Effacer mes réponses », le joueur
--    provisoire effacé à 7 jours, l'outil du porteur, un départ), le cercle part avec son histoire, et ses joueurs
--    inventés avec leurs réponses. Les marques ne servent qu'à cela et à ce qui précède.
-- 6. L'ÉTAT D'UN LIEN (`cloison_etat_lien`, migration 0007) est remplacé, avec le même corps pour les autres sortes :
--    un lien de relecture est « ouvert » ou « échu » ; pour qui est déjà dans un cercle de démonstration, « déjà
--    membre » de ce cercle (N12).
-- 7. LA FUSION (`cloison_reprendre_le_lien`, migration 0008) est remplacée : elle ne passe jamais le lien d'un cercle de
--    démonstration à un compte qui existait déjà. Seul le relecteur, nouveau venu, entre dans ce cercle : l'arbitrage B,
--    qui y ferait entrer le compte du porteur, attend sa ratification (plan-etape2.md, 2-10 ; src/serveur/demonstration.ts,
--    `DEMONSTRATION_POUR_UN_COMPTE`).
--
-- Les fonctions travaillent sous un module interne, « demonstration », que seules elles posent (comme « cloison » et
-- « totaux », migrations 0002 et 0003 ; ce que le mode « repli » perd : LISEZMOI.md).

-- ---------------------------------------------------------------------------------------------------------------
-- 1. Le lien de relecture.

ALTER TABLE invitation DROP CONSTRAINT invitation_sorte_check;
ALTER TABLE invitation DROP CONSTRAINT invitation_check;
ALTER TABLE invitation
  ADD CONSTRAINT invitation_sorte_check CHECK (sorte IN ('createur', 'invite', 'relecture')),
  ADD CONSTRAINT invitation_check CHECK (CASE sorte
    WHEN 'invite' THEN cercle_id IS NOT NULL AND invitant_membre_id IS NOT NULL AND accord_invitant_version IS NOT NULL
      AND accord_invitant_le IS NOT NULL
    ELSE cercle_id IS NULL AND invitant_membre_id IS NULL AND accord_invitant_version IS NULL AND accord_invitant_le IS NULL END),
  ADD CONSTRAINT invitation_relecture_jamais_liee CHECK (sorte <> 'relecture'
    OR (lie_le IS NULL AND invite_joueur_id IS NULL AND score_entree IS NULL));

-- L'outil du porteur (au nom du propriétaire) : fabriquer un lien de relecture, voir les siens, les retirer.
CREATE POLICY invitation_proprietaire_relecture ON invitation FOR INSERT
  WITH CHECK (module_courant() = 'proprietaire' AND sorte = 'relecture');
CREATE POLICY invitation_proprietaire_relecture_lecture ON invitation FOR SELECT
  USING (module_courant() = 'proprietaire' AND sorte = 'relecture');
CREATE POLICY invitation_proprietaire_relecture_retrait ON invitation FOR DELETE
  USING (module_courant() = 'proprietaire' AND sorte = 'relecture');

-- ---------------------------------------------------------------------------------------------------------------
-- 2. Les marques.

-- Un cercle de démonstration, et l'heure de sa naissance (le compte du relecteur part au plus 30 jours après : P-19 a ;
-- src/serveur/demonstration.ts).
CREATE TABLE demonstration_cercle (
  cercle_id uuid PRIMARY KEY REFERENCES cercle (id) ON DELETE CASCADE,
  nait_le timestamptz NOT NULL
);

-- Un joueur inventé, son cercle et son rang (1 à 4 : le personnage dont il tient les réponses, demonstration.ts). Le
-- cercle n'est pas une clé étrangère : la marque doit survivre à l'effacement du cercle, le temps que le rangement
-- efface le joueur inventé (elle part alors avec lui).
CREATE TABLE demonstration_joueur (
  joueur_id uuid PRIMARY KEY REFERENCES joueur (id) ON DELETE CASCADE,
  cercle_id uuid NOT NULL,
  rang smallint NOT NULL CHECK (rang BETWEEN 1 AND 4),
  UNIQUE (cercle_id, rang)
);

DO $$
DECLARE t text;
BEGIN
  FOREACH t IN ARRAY ARRAY['demonstration_cercle', 'demonstration_joueur']
  LOOP
    EXECUTE format('ALTER TABLE %I ENABLE ROW LEVEL SECURITY', t);
    EXECUTE format('ALTER TABLE %I FORCE ROW LEVEL SECURITY', t);
    EXECUTE format('REVOKE ALL ON TABLE %I FROM PUBLIC', t);
    EXECUTE format('CREATE POLICY %I ON %I FOR ALL USING (module_courant() = ''demonstration'') WITH CHECK (module_courant() = ''demonstration'')',
      t || '_demonstration', t);
    EXECUTE format('CREATE POLICY %I ON %I FOR SELECT USING (module_courant() IN (''cloison'', ''menage''))', t || '_lecture', t);
  END LOOP;
END $$;

-- Le jeu sait si un de SES cercles est un cercle de démonstration (l'écran Inviter, `POST /api/inviter` : CONTRAT.md,
-- 2.16), et rien d'autre.
CREATE POLICY demonstration_cercle_jeu ON demonstration_cercle FOR SELECT
  USING (module_courant() = 'jeu' AND ARRAY[cercle_id] <@ (SELECT cloison_mes_cercles()));

-- Ce que les fonctions ci-dessous lisent et écrivent sous le module « demonstration ». Pas de sous-requête dans ces
-- règles : PostgreSQL vérifierait les droits de chaque rôle sur la table lue, même quand la règle ne s'applique pas à
-- lui ; ce sont les fonctions qui choisissent les lignes.
CREATE POLICY texte_demonstration ON texte FOR SELECT USING (module_courant() = 'demonstration');
CREATE POLICY calendrier_demonstration ON calendrier FOR SELECT USING (module_courant() = 'demonstration');
CREATE POLICY carte_accord_demonstration ON carte_accord FOR SELECT USING (module_courant() = 'demonstration');
CREATE POLICY joueur_demonstration_lecture ON joueur FOR SELECT USING (module_courant() = 'demonstration');
CREATE POLICY joueur_demonstration_creation ON joueur FOR INSERT WITH CHECK (module_courant() = 'demonstration' AND etat = 'compte');
CREATE POLICY joueur_demonstration_effacement ON joueur FOR DELETE USING (module_courant() = 'demonstration');
CREATE POLICY consentement_demonstration_lecture ON consentement FOR SELECT USING (module_courant() = 'demonstration');
CREATE POLICY consentement_demonstration_creation ON consentement FOR INSERT WITH CHECK (module_courant() = 'demonstration');
CREATE POLICY cercle_demonstration_lecture ON cercle FOR SELECT USING (module_courant() = 'demonstration');
CREATE POLICY cercle_demonstration_creation ON cercle FOR INSERT WITH CHECK (module_courant() = 'demonstration');
CREATE POLICY cercle_demonstration_effacement ON cercle FOR DELETE USING (module_courant() = 'demonstration');
CREATE POLICY membre_demonstration_lecture ON membre FOR SELECT USING (module_courant() = 'demonstration');
CREATE POLICY membre_demonstration_creation ON membre FOR INSERT WITH CHECK (module_courant() = 'demonstration');
CREATE POLICY invitation_demonstration_lecture ON invitation FOR SELECT USING (module_courant() = 'demonstration');
CREATE POLICY invitation_demonstration_creation ON invitation FOR INSERT
  WITH CHECK (module_courant() = 'demonstration' AND sorte = 'invite');
CREATE POLICY reponse_demonstration_lecture ON reponse FOR SELECT USING (module_courant() = 'demonstration');
CREATE POLICY reponse_demonstration_creation ON reponse FOR INSERT WITH CHECK (module_courant() = 'demonstration');
CREATE POLICY defi_en_cours_demonstration ON defi_en_cours FOR SELECT USING (module_courant() = 'demonstration');

-- ---------------------------------------------------------------------------------------------------------------
-- 3. La naissance, et les réponses inventées.

-- La naissance d'un cercle de démonstration, à la première réponse du joueur déclaré (provisoire), qui a accepté la
-- carte avec ce lien de relecture, encore valable : son défi en cours le porte (migration 0007). `p_naissance` porte
-- ce que le serveur a tiré ou calculé (identifiants, empreinte du lien neuf, nom du cercle, trio d'entrée, pseudos,
-- formes de comparaison, ronds, heures d'arrivée) ; la base vérifie le reste par ses contraintes et ses déclencheurs
-- (pseudo, rond, dix membres, trois cercles). Rend faux, sans rien écrire, si le joueur ou le lien ne conviennent pas.
-- Forme de `p_naissance` :
--   { "cercle": uuid, "intitule": texte, "entree": [3 numéros de texte], "accord_invitant": entier,
--     "invitation": uuid, "empreinte": 64 hexadécimaux,
--     "membres": [4 × { "joueur": uuid, "membre": uuid, "consentement": uuid, "pseudo": texte, "comparaison": texte,
--                       "rond": texte, "arrivee": instant }] }
-- Le premier membre crée le cercle et invite ; le lien neuf vaut 7 jours, comme tout lien (règle 2).
CREATE FUNCTION demonstration_naitre(p_relecture text, p_naissance jsonb) RETURNS boolean
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path FROM CURRENT AS $$
DECLARE ancien text := current_setting('elenchos.module', true); v_membre jsonb; v_rang integer := 0; v_version smallint;
  v_cercle uuid; v_createur uuid; v_arrivee_createur timestamptz;
BEGIN
  IF joueur_courant() IS NULL OR p_relecture IS NULL OR p_relecture !~ '^[0-9a-f]{64}$' OR p_naissance IS NULL
     OR jsonb_typeof(p_naissance -> 'membres') IS DISTINCT FROM 'array' OR jsonb_array_length(p_naissance -> 'membres') <> 4
     OR jsonb_typeof(p_naissance -> 'entree') IS DISTINCT FROM 'array' OR jsonb_array_length(p_naissance -> 'entree') <> 3 THEN
    RETURN false;
  END IF;
  PERFORM set_config('elenchos.module', 'demonstration', true);
  -- Deux premières réponses du même joueur en même temps (un renvoi) : la seconde attend la fin de la première, puis ne
  -- trouve plus le défi en cours (la première l'a fini) et ne fait rien naître.
  PERFORM pg_advisory_xact_lock(hashtextextended('demonstration:' || joueur_courant()::text, 0));
  IF NOT EXISTS (SELECT 1 FROM joueur j WHERE j.id = joueur_courant() AND j.etat = 'provisoire')
     OR NOT EXISTS (SELECT 1 FROM defi_en_cours d JOIN invitation r ON r.empreinte_jeton = d.empreinte_jeton
                     WHERE d.joueur_id = joueur_courant() AND d.empreinte_jeton = p_relecture AND r.sorte = 'relecture'
                       AND r.expire_le > instant_du_jeu()) THEN
    PERFORM set_config('elenchos.module', coalesce(ancien, ''), true);
    RETURN false;
  END IF;
  v_cercle := (p_naissance ->> 'cercle')::uuid;
  SELECT max(a.version) INTO v_version FROM carte_accord a;
  INSERT INTO cercle (id, intitule, entree_1, entree_2, entree_3)
    VALUES (v_cercle, p_naissance ->> 'intitule', p_naissance -> 'entree' ->> 0, p_naissance -> 'entree' ->> 1,
      p_naissance -> 'entree' ->> 2);
  INSERT INTO demonstration_cercle (cercle_id, nait_le) VALUES (v_cercle, instant_du_jeu());
  FOR v_membre IN SELECT x FROM jsonb_array_elements(p_naissance -> 'membres') AS x LOOP
    v_rang := v_rang + 1;
    INSERT INTO joueur (id, etat, pseudo, pseudo_comparaison, cree_le)
      VALUES ((v_membre ->> 'joueur')::uuid, 'compte', v_membre ->> 'pseudo', v_membre ->> 'comparaison',
        (v_membre ->> 'arrivee')::timestamptz);
    INSERT INTO demonstration_joueur (joueur_id, cercle_id, rang) VALUES ((v_membre ->> 'joueur')::uuid, v_cercle, v_rang);
    INSERT INTO consentement (id, joueur_id, version, donne_le, quinze_ans_et_plus)
      VALUES ((v_membre ->> 'consentement')::uuid, (v_membre ->> 'joueur')::uuid, v_version, (v_membre ->> 'arrivee')::timestamptz, true);
    INSERT INTO membre (id, cercle_id, joueur_id, rond, createur, arrive_le)
      VALUES ((v_membre ->> 'membre')::uuid, v_cercle, (v_membre ->> 'joueur')::uuid, v_membre ->> 'rond', v_rang = 1,
        (v_membre ->> 'arrivee')::timestamptz);
    IF v_rang = 1 THEN
      v_createur := (v_membre ->> 'membre')::uuid;
      v_arrivee_createur := (v_membre ->> 'arrivee')::timestamptz;
    END IF;
  END LOOP;
  INSERT INTO invitation (id, sorte, empreinte_jeton, cercle_id, invitant_membre_id, accord_invitant_version,
      accord_invitant_le, expire_le, lie_le, invite_joueur_id, score_entree)
    VALUES ((p_naissance ->> 'invitation')::uuid, 'invite', p_naissance ->> 'empreinte', v_cercle, v_createur,
      (p_naissance ->> 'accord_invitant')::smallint, v_arrivee_createur, instant_du_jeu() + interval '7 days',
      instant_du_jeu(), joueur_courant(), 0);
  PERFORM set_config('elenchos.module', coalesce(ancien, ''), true);
  RETURN true;
END $$;

-- Une réponse d'un joueur inventé : à un texte d'entrée, ou à un texte du jour déjà ouvert (18h la veille de son jour
-- de jeu). Liée à son dernier accord à jour ; s'il n'en a pas (une carte « nouvel accord » est venue depuis), un accord
-- neuf, marqué comme lui. Rend vrai si la réponse est nouvelle ; une réponse déjà là ne change pas (règle 7).
CREATE FUNCTION demonstration_repondre(p_joueur uuid, p_texte text, p_moment text, p_chiffre bytea) RETURNS boolean
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path FROM CURRENT AS $$
DECLARE ancien text := current_setting('elenchos.module', true); v_accord uuid; v_requise smallint; n integer := 0;
BEGIN
  PERFORM set_config('elenchos.module', 'demonstration', true);
  IF EXISTS (SELECT 1 FROM demonstration_joueur d WHERE d.joueur_id = p_joueur)
     AND ((p_moment = 'entree' AND EXISTS (SELECT 1 FROM texte t WHERE t.id = p_texte AND t.role = 'entree'))
       OR (p_moment = 'jour' AND EXISTS (SELECT 1 FROM calendrier c WHERE c.texte_id = p_texte
             AND fin_du_jour_de_jeu(c.jour - 1) <= instant_du_jeu()))) THEN
    v_requise := coalesce((SELECT max(a.version) FROM carte_accord a WHERE a.nouvel_accord), 0);
    SELECT c.id INTO v_accord FROM consentement c
     WHERE c.joueur_id = p_joueur AND c.version >= v_requise AND c.donne_le <= instant_du_jeu()
     ORDER BY c.version DESC, c.donne_le DESC LIMIT 1;
    IF v_accord IS NULL THEN
      v_accord := gen_random_uuid();
      INSERT INTO consentement (id, joueur_id, version, donne_le, quinze_ans_et_plus)
        VALUES (v_accord, p_joueur, (SELECT max(a.version) FROM carte_accord a), instant_du_jeu(), true);
    END IF;
    INSERT INTO reponse (joueur_id, texte_id, moment, chiffre, consentement_id)
      VALUES (p_joueur, p_texte, p_moment, p_chiffre, v_accord)
      ON CONFLICT (joueur_id, texte_id) DO NOTHING;
    GET DIAGNOSTICS n = ROW_COUNT;
  END IF;
  PERFORM set_config('elenchos.module', coalesce(ancien, ''), true);
  RETURN n = 1;
END $$;

-- Les joueurs inventés qui n'ont pas encore répondu à ce texte, avec leur cercle et leur rang (le module du matin).
CREATE FUNCTION demonstration_a_repondre(p_texte text) RETURNS TABLE (o_joueur uuid, o_cercle uuid, o_rang smallint)
LANGUAGE plpgsql STABLE SECURITY DEFINER SET search_path FROM CURRENT AS $$
DECLARE ancien text := current_setting('elenchos.module', true);
BEGIN
  PERFORM set_config('elenchos.module', 'demonstration', true);
  RETURN QUERY SELECT d.joueur_id, d.cercle_id, d.rang FROM demonstration_joueur d
    WHERE EXISTS (SELECT 1 FROM demonstration_cercle x WHERE x.cercle_id = d.cercle_id)
      AND NOT EXISTS (SELECT 1 FROM reponse r WHERE r.joueur_id = d.joueur_id AND r.texte_id = p_texte)
    ORDER BY d.cercle_id, d.rang;
  PERFORM set_config('elenchos.module', coalesce(ancien, ''), true);
END $$;

-- ---------------------------------------------------------------------------------------------------------------
-- 4. Rien d'un cercle de démonstration n'entre dans un total.

-- Le joueur déclaré est-il un joueur inventé, un membre d'un cercle de démonstration, le joueur provisoire lié à son
-- lien, ou un joueur provisoire qui a accepté la carte avec un lien de relecture ?
CREATE FUNCTION demonstration_joueur_courant() RETURNS boolean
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
    INTO r;
  PERFORM set_config('elenchos.module', coalesce(ancien, ''), true);
  RETURN r;
END $$;

-- La fonction de la migration 0003, élargie : un joueur d'un cercle de démonstration compte comme un refus.
CREATE OR REPLACE FUNCTION totaux_refuses() RETURNS boolean LANGUAGE sql STABLE AS $$
  SELECT joueur_courant() IS NOT NULL AND (
    EXISTS (SELECT 1 FROM mesures_refusees r WHERE r.joueur_id = joueur_courant()) OR demonstration_joueur_courant())
$$;

-- ---------------------------------------------------------------------------------------------------------------
-- 5. Le rangement.

-- Un cercle de démonstration sans plus aucune vraie personne (ni membre qui ne soit pas inventé, ni joueur lié à un de
-- ses liens) part avec son histoire (clés étrangères), puis ses joueurs inventés avec leurs réponses et leurs accords.
-- Une seule fois par transaction et par passage : le rangement lui-même fait partir des membres, ce qui le rappellerait.
CREATE FUNCTION demonstration_ranger(p_cercle uuid) RETURNS void
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path FROM CURRENT AS $$
DECLARE ancien text := current_setting('elenchos.module', true); v_inventes uuid[];
BEGIN
  IF p_cercle IS NULL OR current_setting('elenchos.rangement', true) = 'en_cours' THEN RETURN; END IF;
  PERFORM set_config('elenchos.module', 'demonstration', true);
  IF EXISTS (SELECT 1 FROM demonstration_cercle d WHERE d.cercle_id = p_cercle)
     AND NOT EXISTS (SELECT 1 FROM membre m WHERE m.cercle_id = p_cercle
                      AND NOT EXISTS (SELECT 1 FROM demonstration_joueur x WHERE x.joueur_id = m.joueur_id))
     AND NOT EXISTS (SELECT 1 FROM invitation i WHERE i.cercle_id = p_cercle AND i.invite_joueur_id IS NOT NULL) THEN
    PERFORM set_config('elenchos.rangement', 'en_cours', true);
    SELECT coalesce(array_agg(x.joueur_id), '{}') INTO v_inventes FROM demonstration_joueur x WHERE x.cercle_id = p_cercle;
    DELETE FROM cercle c WHERE c.id = p_cercle;
    DELETE FROM joueur j WHERE j.id = ANY (v_inventes);
    PERFORM set_config('elenchos.rangement', '', true);
  END IF;
  PERFORM set_config('elenchos.module', coalesce(ancien, ''), true);
END $$;

-- Après le départ d'un membre (Quitter, Tout effacer, un joueur effacé), et après qu'un lien ne désigne plus personne
-- (son joueur provisoire effacé : la clé étrangère le vide ; son invité parti : membre_avant_depart le vide).
CREATE FUNCTION demonstration_apres_depart() RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path FROM CURRENT AS $$
BEGIN
  PERFORM demonstration_ranger(OLD.cercle_id);
  RETURN NULL;
END $$;
CREATE TRIGGER demonstration_apres_depart AFTER DELETE ON membre FOR EACH ROW EXECUTE FUNCTION demonstration_apres_depart();

CREATE FUNCTION demonstration_apres_lien() RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path FROM CURRENT AS $$
BEGIN
  PERFORM demonstration_ranger(NEW.cercle_id);
  RETURN NULL;
END $$;
CREATE TRIGGER demonstration_apres_lien AFTER UPDATE OF invite_joueur_id ON invitation FOR EACH ROW
  WHEN (OLD.invite_joueur_id IS NOT NULL AND NEW.invite_joueur_id IS NULL AND NEW.cercle_id IS NOT NULL)
  EXECUTE FUNCTION demonstration_apres_lien();

-- ---------------------------------------------------------------------------------------------------------------
-- 6. L'état d'un lien (migration 0007), avec le lien de relecture. Pour les autres sortes, le corps est celui de 0007,
-- inchangé. Un lien de relecture n'est jamais servi ni complet : il est « ouvert » ou « échu », sans invitant ; à qui
-- est déjà membre d'un cercle de démonstration, il dit « déjà membre » de ce cercle (le premier, par son arrivée).

CREATE OR REPLACE FUNCTION cloison_etat_lien(p_empreinte text)
RETURNS TABLE (etat text, sorte text, invitant text, cercle uuid)
LANGUAGE plpgsql STABLE SECURITY DEFINER SET search_path FROM CURRENT AS $$
DECLARE ancien text := current_setting('elenchos.module', true); l record; membres integer; membre_du_cercle boolean;
  le_demo uuid;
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
  IF l.sorte = 'relecture' THEN
    SELECT m.cercle_id INTO le_demo FROM membre m JOIN demonstration_cercle d ON d.cercle_id = m.cercle_id
     WHERE joueur_courant() IS NOT NULL AND m.joueur_id = joueur_courant() ORDER BY m.arrive_le, m.id LIMIT 1;
    PERFORM set_config('elenchos.module', coalesce(ancien, ''), true);
    RETURN QUERY SELECT
      CASE WHEN le_demo IS NOT NULL THEN 'deja_membre' WHEN l.expire_le <= instant_du_jeu() THEN 'expire' ELSE 'ouvert' END,
      'relecture'::text, NULL::text, le_demo;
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

-- ---------------------------------------------------------------------------------------------------------------
-- 7. La fusion (migration 0008), sans le lien d'un cercle de démonstration. Le corps est celui de 0008, avec une
-- condition de plus.

CREATE OR REPLACE FUNCTION cloison_reprendre_le_lien(p_provisoire uuid) RETURNS text
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path FROM CURRENT AS $$
DECLARE ancien text := current_setting('elenchos.module', true); h text;
BEGIN
  IF joueur_courant() IS NULL OR p_provisoire IS NULL OR p_provisoire = joueur_courant() THEN RETURN NULL; END IF;
  PERFORM set_config('elenchos.module', 'cloison', true);
  IF EXISTS (SELECT 1 FROM joueur j WHERE j.id = joueur_courant() AND j.etat = 'compte')
     AND EXISTS (SELECT 1 FROM joueur j WHERE j.id = p_provisoire AND j.etat = 'provisoire') THEN
    UPDATE invitation i SET invite_joueur_id = joueur_courant()
     WHERE i.id = (SELECT x.id FROM invitation x
                    WHERE x.invite_joueur_id = p_provisoire AND x.sorte = 'invite'
                      AND x.lie_le > instant_du_jeu() - interval '7 days'
                      AND NOT EXISTS (SELECT 1 FROM demonstration_cercle d WHERE d.cercle_id = x.cercle_id)
                    ORDER BY x.lie_le DESC LIMIT 1)
    RETURNING i.empreinte_jeton INTO h;
  END IF;
  PERFORM set_config('elenchos.module', coalesce(ancien, ''), true);
  RETURN h;
END $$;

REVOKE ALL ON FUNCTION demonstration_naitre(text, jsonb), demonstration_repondre(uuid, text, text, bytea),
  demonstration_a_repondre(text), demonstration_joueur_courant(), demonstration_ranger(uuid), demonstration_apres_depart(),
  demonstration_apres_lien() FROM PUBLIC;
