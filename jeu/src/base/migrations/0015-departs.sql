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
-- Ce qu'il garde, par départ : le joueur, le cercle, et le jour du départ (jour civil à Paris). Des identifiants tirés
-- au hasard, sans pseudo ni nom de cercle. Aucune clé étrangère : la ligne survit au cercle effacé quand son dernier
-- membre part, cercle qu'une restauration ramènerait lui aussi.
-- Durée : la plus longue rotation des sauvegardes, plus 5 jours, comme le journal des effacements (P-32) ; le ménage
-- de chaque jour l'efface à son terme (src/base/menage.ts). « Tout effacer » efface aussitôt les lignes du joueur : le
-- journal des effacements, qui le fera effacer en entier après une restauration, les remplace (src/base/effacement.ts).
-- Il n'est lu qu'avant une restauration (src/base/LISEZMOI.md, « Restaurer une sauvegarde »).
-- La marque `cercle_quitte` reste à part, sans cercle ni date : le journal a un autre but et une vie courte (Juridique,
-- même avis, point 3). Sa vie à elle est la partie 2.
--
-- Qui fait quoi :
-- - le jeu écrit la ligne du partant, au nom de celui-ci, dans la transaction de son départ ; il ne la lit pas, ne la
--   change pas, ne l'efface pas (roles.ts : INSERT seulement ; « ON CONFLICT DO NOTHING » sans cible n'y demande pas
--   de lire) ;
-- - le ménage l'efface à son terme ou avec le joueur, et la remet après une restauration ;
-- - le propriétaire seul la lit, avant une restauration ;
-- - aucun autre module n'en voit rien.

CREATE TABLE depart (
  joueur_id uuid NOT NULL,
  cercle_id uuid NOT NULL,
  parti_le date NOT NULL,
  PRIMARY KEY (joueur_id, cercle_id, parti_le)
);

ALTER TABLE depart ENABLE ROW LEVEL SECURITY;
ALTER TABLE depart FORCE ROW LEVEL SECURITY;
REVOKE ALL ON TABLE depart FROM PUBLIC;
CREATE POLICY depart_menage ON depart FOR ALL
  USING (module_courant() = 'menage') WITH CHECK (module_courant() = 'menage');
CREATE POLICY depart_proprietaire ON depart FOR SELECT USING (module_courant() = 'proprietaire');
CREATE POLICY depart_jeu_depart ON depart FOR INSERT
  WITH CHECK (module_courant() = 'jeu' AND joueur_id = joueur_courant());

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
