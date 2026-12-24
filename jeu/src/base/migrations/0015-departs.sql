-- Les départs : ce que « Quitter un cercle » demande encore à la base (lot 7, src/serveur/routes/quitter.ts), après la
-- migration de « Quitter » (`…-quitter.sql`). Une partie par sujet.
--
-- 1. LE JOURNAL DES DÉPARTS : refaire « Quitter » après la restauration d'une sauvegarde (P-32 de
-- docs/etape-6/donnees.md, élargi aux départs par Juridique : docs/etape-6/rapports/qui-duree-droits-forme-juridique.md,
-- partie 1.4, point 3). Sur le modèle du journal des effacements (table `effacement`, migration des tables).
--
-- Pourquoi. Après un départ, les copies de secours de l'hébergeur gardent l'état d'avant pendant quatre semaines
-- environ : la place du joueur dans ce cercle, son Pas de Côté, ses tempéraments de ce cercle, le lien entre ses titres
-- et son compte. Si l'une d'elles est restaurée, il reviendrait dans le cercle qu'il a quitté (RGPD, art. 17). Le
-- journal des effacements ne garde que les comptes effacés en entier ; celui-ci garde de quoi refaire chaque départ.
--
-- Ce qu'il garde, par départ : la place quittée (l'identifiant de sa ligne de `membre`), le joueur, le cercle, et le
-- jour du départ (jour civil à Paris). Des identifiants tirés au hasard, sans pseudo ni nom de cercle. Aucune clé
-- étrangère : la ligne survit à la place, et au cercle effacé quand son dernier membre part, qu'une restauration
-- ramènerait eux aussi.
-- Pourquoi la place (Juridique, docs/etape-6/rapports/heure-du-depart-juridique.md ; revue de code du lot 7, second
-- tour, constat 1) : chaque entrée dans un cercle crée une place neuve, sous un identifiant tiré au hasard
-- (`insererPlace`, src/serveur/routes/cercles.ts). Le rejeu ne retire que la place notée, et seulement si la copie
-- restaurée la contient : un joueur parti puis revenu par un lien, le même jour ou un autre, a une autre place, que le
-- rejeu laisse ; un joueur entré puis parti, la copie prise entre les deux, voit sa place retirée. Sans comparer
-- d'heures. Le jour ne sert qu'à effacer la ligne à son terme.
-- Durée : la plus longue rotation des sauvegardes, plus 5 jours, comme le journal des effacements (P-32) ; le ménage
-- de chaque jour l'efface à son terme (src/base/menage.ts). « Tout effacer » efface aussitôt les lignes du joueur : le
-- journal des effacements, qui le fera effacer en entier après une restauration, les remplace (src/base/effacement.ts).
-- Il n'est lu qu'avant une restauration (src/base/LISEZMOI.md, « Restaurer une sauvegarde »).
-- La marque `cercle_quitte` reste à part, sans cercle ni date : le journal a un autre but et une vie courte (Juridique,
-- même avis, point 3). Sa vie à elle est la partie 2.
--
-- Qui fait quoi :
-- - le jeu écrit la ligne du partant, au nom de celui-ci, dans la transaction de son départ ; il ne la change pas, ne
--   l'efface pas ; il ne lit que les lignes du joueur de la session, pour « Emporter mes données » (RGPD, art. 15 :
--   Juridique, docs/etape-6/rapports/message-18h-refus-carte-juridique.md, partie séparée, point 1). roles.ts : SELECT
--   et INSERT ; la règle de lecture ne montre que ses lignes ;
-- - le ménage l'efface à son terme ou avec le joueur, et la remet après une restauration ;
-- - le propriétaire seul la lit en entier, avant une restauration ;
-- - aucun autre module n'en voit rien.
-- Une table nouvelle : un ancien serveur qui redémarre pendant que le nouveau tourne retire aux modules leurs droits sur
-- elle. Le ménage du jour du nouveau échoue alors en entier, son « Tout effacer » reste à moitié fait, son « Quitter »
-- et son « Emporter mes données » sont refusés, jusqu'à son propre redémarrage (DECISIONS-TECHNIQUES.md, 6.4).

CREATE TABLE depart (
  membre_id uuid PRIMARY KEY,
  joueur_id uuid NOT NULL,
  cercle_id uuid NOT NULL,
  parti_le date NOT NULL
);

ALTER TABLE depart ENABLE ROW LEVEL SECURITY;
ALTER TABLE depart FORCE ROW LEVEL SECURITY;
REVOKE ALL ON TABLE depart FROM PUBLIC;
CREATE POLICY depart_menage ON depart FOR ALL
  USING (module_courant() = 'menage') WITH CHECK (module_courant() = 'menage');
CREATE POLICY depart_proprietaire ON depart FOR SELECT USING (module_courant() = 'proprietaire');
CREATE POLICY depart_jeu_depart ON depart FOR INSERT
  WITH CHECK (module_courant() = 'jeu' AND joueur_id = joueur_courant());
CREATE POLICY depart_jeu_lecture ON depart FOR SELECT USING (module_courant() = 'jeu' AND joueur_id = joueur_courant());

-- 2. LA MARQUE « A QUITTÉ UN CERCLE » PART DÈS QUE LE JOUEUR EST DE NOUVEAU DANS UN CERCLE (demande du coordinateur,
-- tâche 3 ; relecture de D-115, correction 1). Elle ne sert qu'à choisir les mots de 5.1 pour un compte sans aucun
-- cercle (`premierCercle`, src/serveur/routes/quitter.ts) : « Quitter » ne la pose plus qu'au départ qui le laisse sans
-- cercle, et la base l'efface ici, à toute entrée dans un cercle (le sien qu'il crée, ou celui d'un autre), par quelque
-- chemin que ce soit. Le prochain départ qui le laisse sans cercle la repose. Ainsi aucun joueur qui a un cercle ne la
-- porte : « Elle part dès que tu es de nouveau dans un cercle » est vrai pour tous.
-- Après l'entrée (AFTER), donc après les refus de membre_avant_entree, sous ses verrous du cercle et du joueur : une
-- entrée refusée ne l'efface pas, et un départ au même instant passe avant ou après, jamais entre les deux.
-- Sous le module interne de la cloison, comme membre_avant_depart (migration de cloisonnement) : la règle
-- `vu_cloison_depart` lui permet d'effacer ; aucun droit nouveau.
CREATE FUNCTION membre_apres_entree() RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path FROM CURRENT AS $$
DECLARE ancien text := current_setting('elenchos.module', true);
BEGIN
  PERFORM set_config('elenchos.module', 'cloison', true);
  DELETE FROM vu v WHERE v.joueur_id = NEW.joueur_id AND v.objet = 'cercle_quitte';
  PERFORM set_config('elenchos.module', coalesce(ancien, ''), true);
  RETURN NULL;
END $$;
REVOKE ALL ON FUNCTION membre_apres_entree() FROM PUBLIC;
CREATE TRIGGER membre_apres_entree AFTER INSERT ON membre FOR EACH ROW EXECUTE FUNCTION membre_apres_entree();

-- 3. LE LIEN QUI AVAIT FAIT ENTRER LE PARTANT PERD SON HEURE (Juridique, docs/etape-6/rapports/
-- quitter-lien-cascades-juridique.md, constat 4, point 2 ; minimisation, RGPD art. 5.1.c et 25). Au départ, le
-- déclencheur membre_avant_depart (migration de cloisonnement, point 5) ne lui retirait que l'invité et le score :
-- l'heure de la liaison restait, face à la date de création du compte. Elle prend maintenant une même valeur fixe pour
-- tous les liens quittés, le 1er janvier 1970 à 0 h UTC (`timestamptz 'epoch'`), qui ne dit que « servi » : ni l'heure,
-- ni le jour (avec peu d'inscriptions par jour, le jour suffirait à rapprocher).
-- Les états du lien ne bougent pas. Tout ce qui les lit ne regarde que si `lie_le` est vide ou non (cloison_etat_lien,
-- migrations du défi et de la démonstration : « servi », « à moi » ; la liaison et le ménage des liens : vide
-- seulement), ou bien `lie_le` avec l'invité, que le départ vide déjà (les règles de lecture des liens, le compte, le
-- miroir). Le lien reste donc servi, ne se rouvre jamais (P-29), et le ménage ne l'efface pas : sa ligne prouve
-- encore l'accord de l'invitant (art. 7.1). Limite que Juridique dit lui-même : `accord_invitant_le` et `expire_le`
-- restent, et laissent une fenêtre de sept jours.
-- Le corps est celui de la migration de cloisonnement, à cette seule colonne près ; le déclencheur ne change pas.
CREATE OR REPLACE FUNCTION membre_avant_depart() RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path FROM CURRENT AS $$
DECLARE ancien text := current_setting('elenchos.module', true);
BEGIN
  PERFORM set_config('elenchos.module', 'cloison', true);
  UPDATE carte k SET visage_membre_id = NULL, pourquoi = NULL, passee = false, verdict = NULL, videe_par_depart = true
    FROM manche m
   WHERE k.visage_membre_id = OLD.id AND m.id = k.manche_id AND fin_du_jour_de_jeu(m.jour) > instant_du_jeu();
  UPDATE carte k SET verdict = CASE k.verdict WHEN 'jumeau' THEN 'juste' ELSE 'juste_et_raison' END
    FROM manche m
   WHERE k.visage_membre_id = OLD.id AND m.id = k.manche_id AND fin_du_jour_de_jeu(m.jour) <= instant_du_jeu()
     AND k.verdict IN ('jumeau', 'jumeau_et_raison');
  DELETE FROM titre t WHERE t.membre_id = OLD.id AND t.sorte = 'pas_de_cote';
  DELETE FROM vu v WHERE v.joueur_id = OLD.joueur_id AND v.cercle_id = OLD.cercle_id;
  UPDATE invitation i SET invite_joueur_id = NULL, score_entree = NULL, lie_le = timestamptz 'epoch'
   WHERE i.cercle_id = OLD.cercle_id AND i.invite_joueur_id = OLD.joueur_id;
  PERFORM set_config('elenchos.module', coalesce(ancien, ''), true);
  RETURN OLD;
END $$;

-- 4. LE MESSAGE DU SOIR NE PART QU'À UN JOUEUR QUI A AU MOINS UN CERCLE (demande du coordinateur, lot 7). Après avoir
-- quitté son dernier cercle, un joueur recevait chaque soir l'annonce d'une révélation et d'une question qu'il ne peut
-- ni voir ni jouer : sans cercle, le jeu ne lui ouvre que « nommer un cercle » (routes/etat.ts). Ni produit.md ni
-- regles.md ne disent ce qu'il reçoit ; c'est la lecture prudente, à faire ratifier (D-029 ne la touche pas : un joueur
-- en pause a encore son cercle). Le planificateur (src/serveur/planificateur.ts) ne garde donc que les abonnements de
-- joueurs qui ont une place, pour Apple et pour le web. Son module (envoi) ne lit rien des cercles : cette
-- fonction lui dit seulement oui ou non, pour un joueur, sous le module interne « cloison » (comme les fonctions de la
-- migration de cloisonnement), sans rien rendre d'autre. L'abonnement reste : rentré dans un cercle, le joueur retrouve
-- le message sans redonner son accord. Le jeu ne la voit pas : elle n'est donnée qu'au module de l'envoi (roles.ts).
CREATE FUNCTION cloison_a_un_cercle(p_joueur uuid) RETURNS boolean LANGUAGE plpgsql SECURITY DEFINER SET search_path FROM CURRENT AS $$
DECLARE
  ancien text := current_setting('elenchos.module', true);
  oui boolean;
BEGIN
  PERFORM set_config('elenchos.module', 'cloison', true);
  oui := EXISTS (SELECT 1 FROM membre m WHERE m.joueur_id = p_joueur);
  PERFORM set_config('elenchos.module', coalesce(ancien, ''), true);
  RETURN oui;
END $$;
REVOKE ALL ON FUNCTION cloison_a_un_cercle(uuid) FROM PUBLIC;

-- 5. LA NOUVELLE CARTE D'ACCORD, MONTRÉE ET PAS ACCEPTÉE : PAS DE MESSAGE DU SOIR (Juridique,
-- docs/etape-6/rapports/message-18h-refus-carte-juridique.md, point 3, et carte-refusee-compte-sans-accord-juridique.md ;
-- décidé par délégation). Un compte dont l'accord n'est plus à jour ne peut plus répondre (P-34) ; le message de 18h le
-- ramenait chaque soir devant une demande qu'il a refusée. Avant qu'on lui montre la carte, le message part comme avant.
-- - La marque : un objet de plus pour « déjà vu » (`vu.objet`), `carte`, sans jour, sans cercle, sans version. Posée par
--   `POST /api/vu { objet: 'carte' }` quand l'écran montre la carte (src/serveur/routes/reglages.ts), seulement pour un
--   compte qui a déjà un accord, qui n'est plus à jour : jamais sans accord antérieur. Seul le joueur la voit (`vu_jeu`).
-- - Elle part à l'accord, dans sa transaction : le déclencheur ci-dessous, après toute ligne d'accord qui le met à jour,
--   par quelque chemin que ce soit (l'accord de 2.3, l'accord repris à Rejoindre, compte.ts). Avec le compte, par la clé
--   étrangère. Sous la clé « carte: » du joueur, que le geste prend aussi : jamais de marque restée après l'accord.
--   L'ordre des verrous (« L'ORDRE DES VERROUS », src/base/effacement.ts) : cette clé se prend en dernier, après les
--   cercles et la clé « joueur: » qu'une transaction tiendrait déjà, et aucun verrou ne se prend après elle, sauf à la
--   naissance d'un cercle de démonstration, sur des joueurs et un cercle neufs, que personne d'autre ne peut tenir.
-- - Le message ne part pas tant que la marque est là ET que l'accord n'est pas à jour : `cloison_carte_refusee`, sous le
--   module interne « cloison », dit seulement oui ou non au module de l'envoi, pour un joueur, à l'heure du tour
--   (le planificateur n'a pas d'heure de la base : elle lui est passée). L'abonnement reste ; le soir de l'accord, le
--   message revient de lui-même. Un autre compte sur le même téléphone reçoit toujours le sien (le planificateur filtre
--   chaque abonnement avant d'en garder un par appareil).
-- - Le message d'arrivée (src/serveur/routes/cercles.ts, `envoyer`) suit le même filtre, par Apple comme par le web
--   (Juridique, docs/etape-6/rapports/message-arrivee-carte-refusee-juridique.md ; décidé par délégation) : il n'est
--   pas renvoyé après l'accord ; l'annonce, elle, reste à l'écran.
-- Une fonction et un droit nouveaux (roles.ts, module de l'envoi). Un ancien serveur ne pose jamais la marque
-- (`POST /api/vu` refuse un objet qu'il ne connaît pas) et ne la lit pas : son message part comme avant. S'il
-- redémarre pendant que le nouveau tourne, il retire ce droit, et celui de `cloison_a_un_cercle` : le nouveau n'envoie
-- plus aucun message, jusqu'à son propre redémarrage (DECISIONS-TECHNIQUES.md, 6.4).
ALTER TABLE vu DROP CONSTRAINT vu_objet_check;
ALTER TABLE vu ADD CONSTRAINT vu_objet_check
  CHECK (objet IN ('revelation', 'arrivee', 'cercle_lance', 'annonces', 'barre_pleine', 'fin_du_test', 'cercle_quitte', 'carte'));
ALTER TABLE vu ADD CONSTRAINT vu_carte_sans_jour_ni_cercle CHECK (objet <> 'carte' OR (jour IS NULL AND cercle_id IS NULL));

CREATE FUNCTION consentement_apres_accord() RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path FROM CURRENT AS $$
DECLARE ancien text := current_setting('elenchos.module', true);
BEGIN
  PERFORM set_config('elenchos.module', 'cloison', true);
  PERFORM pg_advisory_xact_lock(hashtextextended('carte:' || NEW.joueur_id::text, 0));
  IF NEW.version >= coalesce((SELECT max(a.version) FROM carte_accord a WHERE a.nouvel_accord), 0) THEN
    DELETE FROM vu v WHERE v.joueur_id = NEW.joueur_id AND v.objet = 'carte';
  END IF;
  PERFORM set_config('elenchos.module', coalesce(ancien, ''), true);
  RETURN NULL;
END $$;
REVOKE ALL ON FUNCTION consentement_apres_accord() FROM PUBLIC;
CREATE TRIGGER consentement_apres_accord AFTER INSERT ON consentement FOR EACH ROW EXECUTE FUNCTION consentement_apres_accord();

CREATE FUNCTION cloison_carte_refusee(p_joueur uuid, p_instant timestamptz) RETURNS boolean LANGUAGE plpgsql SECURITY DEFINER
  SET search_path FROM CURRENT AS $$
DECLARE
  ancien text := current_setting('elenchos.module', true);
  oui boolean;
BEGIN
  PERFORM set_config('elenchos.module', 'cloison', true);
  oui := EXISTS (SELECT 1 FROM vu v WHERE v.joueur_id = p_joueur AND v.objet = 'carte')
    AND NOT EXISTS (SELECT 1 FROM consentement c WHERE c.joueur_id = p_joueur AND c.donne_le <= p_instant
                     AND c.version >= coalesce((SELECT max(a.version) FROM carte_accord a WHERE a.nouvel_accord), 0));
  PERFORM set_config('elenchos.module', coalesce(ancien, ''), true);
  RETURN oui;
END $$;
REVOKE ALL ON FUNCTION cloison_carte_refusee(uuid, timestamptz) FROM PUBLIC;
