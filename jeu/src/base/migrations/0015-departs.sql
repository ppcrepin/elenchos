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
-- même avis, point 3).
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
