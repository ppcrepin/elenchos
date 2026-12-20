-- Migration 0008 : le compte (écrans 1.8, 1.9, N15 second moment, Rejoindre ; CONTRAT.md, 2.5 et partie 9, point 11).
-- Étape 2, travail 2-3 (20 décembre 2026). Ce numéro était annoncé pour la marque « démonstration » des cercles
-- (2-10) ; les numéros se suivant sans trou (`lireMigrations`), 2-10 prend le suivant (LISEZMOI.md).
--
-- 1. LE CODE DE RETOUR DE GOOGLE GARDE L'IDENTITÉ, PAS LE COMPTE. Le compte n'est créé ou retrouvé qu'à l'échange
--    du code (`POST /api/connexion/echanger`), une fois le vérificateur de l'application comparé, comme pour Apple
--    (connexion.ts). Ainsi rien de durable n'arrive tant que l'application qui a commencé n'a pas fini : un retour
--    de Google qui n'atteint pas l'application (feuille fermée au dernier moment, réseau coupé), ou une page de Google
--    ouverte par quelqu'un d'autre, ne crée aucun compte, n'entre dans aucun cercle et n'annonce aucune arrivée.
--    Le code de retour porte donc, une minute : l'empreinte de l'identité Google (avec CLE_IDENTITES, jamais
--    l'identifiant lui-même), le but de la connexion, et le joueur provisoire qui l'a commencée (`joueur_id`, qui
--    désignait jusqu'ici le compte trouvé ou créé) ; ou un refus d'une liste fermée, sans identité ni joueur.
--
-- 2. CE QUE LE JEU NE PEUT PAS LIRE LUI-MÊME, AVANT D'ENTRER (`cloison_entree_du_lien`). Avant d'entrer, un invité ne
--    voit pas les membres du cercle (P-25 : par le lien, seulement l'invitant). Or l'écran du compte doit savoir si le
--    cercle s'est rempli pendant l'entrée (N15, second moment), et dire tout de suite qu'un pseudo est déjà pris dans
--    ce cercle (E7), sur 1.8 comme sur Rejoindre. La fonction ne rend que deux oui ou non, pour un lien lié au joueur
--    déclaré depuis moins de 7 jours : jamais un nombre, un pseudo ni un membre. Limite dite franchement : répondre
--    « pris » à un pseudo essayé dit qu'un membre de ce cercle le porte ; c'est le refus que E7 impose de toute façon
--    à l'entrée (EL003, migration 0002), et le limiteur de chaque session le borne.
--
-- 3. LA FUSION D'UN JOUEUR PROVISOIRE DANS UN COMPTE RETROUVÉ (`cloison_reprendre_le_lien`). Un joueur qui a déjà un
--    compte relève un défi sans être connecté (réinstallation, nouvel iPhone), puis se connecte : le joueur provisoire
--    se fond dans le compte (CONTRAT.md, 2.5). Les règles de cloisonnement interdisent de déplacer un lien d'un joueur
--    à l'autre : la ligne de liaison ne laisse écrire que son propre identifiant (migration 0002). Cette fonction passe
--    au compte déclaré le lien d'invitation lié au joueur provisoire depuis moins de 7 jours, avec son score du défi,
--    et rien d'autre. Les réponses ne se déplacent pas ici : chiffrées et liées à leur joueur, elles sont rouvertes puis
--    rechiffrées par le serveur, et écrites au nom du compte (routes/compte.ts). La protection vaut contre l'oubli, pas
--    contre un code fautif (LISEZMOI.md) : la fonction exige un compte déclaré et un joueur encore provisoire, et n'est
--    appelée qu'à un endroit, après la vérification d'Apple, de Google ou du code e-mail.

ALTER TABLE code_retour DROP CONSTRAINT code_retour_check;
ALTER TABLE code_retour
  ADD COLUMN identite text CHECK (identite ~ '^[0-9a-f]{64}$'),
  ADD COLUMN but text CHECK (but IN ('creation', 'connexion')),
  ADD CONSTRAINT code_retour_identite_et_but CHECK ((identite IS NULL) = (but IS NULL)),
  ADD CONSTRAINT code_retour_refus_seul CHECK (refus IS NULL OR (identite IS NULL AND joueur_id IS NULL));

-- Pour un lien lié au joueur déclaré depuis moins de 7 jours : son cercle a-t-il dix membres (le joueur non compté),
-- et un autre membre a-t-il ce pseudo (sa forme de comparaison, E7) ? Aucune ligne si le lien n'est pas à lui.
CREATE FUNCTION cloison_entree_du_lien(p_empreinte text, p_comparaison text)
RETURNS TABLE (complet boolean, pseudo_pris boolean)
LANGUAGE plpgsql STABLE SECURITY DEFINER SET search_path FROM CURRENT AS $$
DECLARE ancien text := current_setting('elenchos.module', true); le_cercle uuid;
BEGIN
  IF joueur_courant() IS NULL OR p_empreinte IS NULL OR p_empreinte !~ '^[0-9a-f]{64}$' THEN RETURN; END IF;
  PERFORM set_config('elenchos.module', 'cloison', true);
  SELECT i.cercle_id INTO le_cercle FROM invitation i
   WHERE i.empreinte_jeton = p_empreinte AND i.sorte = 'invite' AND i.invite_joueur_id = joueur_courant()
     AND i.lie_le > instant_du_jeu() - interval '7 days';
  IF le_cercle IS NOT NULL THEN
    RETURN QUERY SELECT
      (SELECT count(*) FROM membre m WHERE m.cercle_id = le_cercle AND m.joueur_id <> joueur_courant()) >= 10,
      p_comparaison IS NOT NULL AND EXISTS (
        SELECT 1 FROM membre m JOIN joueur j ON j.id = m.joueur_id
         WHERE m.cercle_id = le_cercle AND m.joueur_id <> joueur_courant() AND j.pseudo_comparaison = p_comparaison);
  END IF;
  PERFORM set_config('elenchos.module', coalesce(ancien, ''), true);
END $$;

-- Passe au compte déclaré le lien d'invitation lié depuis moins de 7 jours au joueur provisoire `p_provisoire`. Rend
-- l'empreinte du jeton de ce lien, ou null s'il n'y en a pas (ou si les deux joueurs ne sont pas ce qu'il faut).
CREATE FUNCTION cloison_reprendre_le_lien(p_provisoire uuid) RETURNS text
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
                    ORDER BY x.lie_le DESC LIMIT 1)
    RETURNING i.empreinte_jeton INTO h;
  END IF;
  PERFORM set_config('elenchos.module', coalesce(ancien, ''), true);
  RETURN h;
END $$;

REVOKE ALL ON FUNCTION cloison_entree_du_lien(text, text), cloison_reprendre_le_lien(uuid) FROM PUBLIC;
