-- Migration 0006 : le miroir, où le créateur devine à son tour son premier invité (écran 1.11 ; D-006, arbitrage 4 ;
-- D-011 : « À ton tour de deviner Marie ») ; CONTRAT.md, 2.7. Étape 2, travail 2-4 (20 décembre 2026). Rien ne gardait
-- encore où en est ce défi : sans cette table, `GET /api/miroir` ne pouvait pas dire quel texte vient ensuite, ni le
-- bilan. Ce numéro était réservé à la marque « démonstration » des cercles (2-10), qui prend le suivant (LISEZMOI.md).
--
-- Une ligne par défi en miroir : le lien qui a fait entrer l'invité (son invitation), le cercle, le créateur qui
-- devine, combien de textes il a devinés (0 à 3) et combien il en a trouvés, jugés sur le côté (D-011). Jamais ses
-- paris, ni les réponses de l'invité : elles restent dans `reponse`, chiffrées.
--
-- Qui l'écrit :
-- - l'entrée de l'invité dans le cercle (le compte d'un invité, ou Rejoindre : travail 2-3) la crée, à 0, quand le
--   créateur doit le deviner : son premier invité, quand ils sont deux (`noterArrivee`, src/serveur/routes/cercles.ts).
--   C'est la seule écriture que la règle laisse à l'invité, et seulement sur son propre lien ;
-- - le créateur la fait avancer, pari après pari (`POST /api/miroir/parier`).
--
-- « Non conservé » (D-006) : elle vit exactement aussi longtemps que l'annonce d'arrivée qu'elle suit, c'est-à-dire que
-- le score du défi gardé sur le lien. Quand ce score s'efface (l'invitant a vu l'annonce, `oublier_scores` ; 7 jours
-- après la liaison, ménage ; départ ou effacement de l'invité, `membre_avant_depart` et effacement.ts), le déclencheur
-- ci-dessous efface la ligne. Le départ du créateur l'emporte aussi (clé étrangère).
--
-- Dérivé en clair, comme le score du défi (carte des données) : `trouves` dit combien des trois réponses d'entrée de
-- l'invité le créateur a trouvées, par leur côté.

-- La clé étrangère du miroir vers « ce lien, et son invitant » : le créateur qui devine est bien celui qui a invité.
ALTER TABLE invitation ADD CONSTRAINT invitation_lien_et_invitant UNIQUE (id, invitant_membre_id);

CREATE TABLE miroir (
  invitation_id uuid PRIMARY KEY,
  cercle_id uuid NOT NULL,
  devineur_membre_id uuid NOT NULL,
  faits smallint NOT NULL DEFAULT 0 CHECK (faits BETWEEN 0 AND 3),
  trouves smallint NOT NULL DEFAULT 0 CHECK (trouves BETWEEN 0 AND 3),
  CHECK (trouves <= faits),
  FOREIGN KEY (invitation_id, devineur_membre_id) REFERENCES invitation (id, invitant_membre_id) ON DELETE CASCADE,
  FOREIGN KEY (devineur_membre_id, cercle_id) REFERENCES membre (id, cercle_id) ON DELETE CASCADE
);
CREATE INDEX miroir_devineur ON miroir (devineur_membre_id);

ALTER TABLE miroir ENABLE ROW LEVEL SECURITY;
ALTER TABLE miroir FORCE ROW LEVEL SECURITY;
REVOKE ALL ON TABLE miroir FROM PUBLIC;

-- Le créateur voit et fait avancer le sien ; l'invité, au moment d'entrer, le crée à 0 sur son propre lien, lié à lui
-- depuis moins de 7 jours (la règle de lecture des liens, migration 0002) ; il ne le lit jamais.
CREATE POLICY miroir_jeu_lecture ON miroir FOR SELECT USING (module_courant() = 'jeu'
  AND ARRAY[devineur_membre_id] <@ (SELECT cloison_mes_membres()));
CREATE POLICY miroir_jeu_creation ON miroir FOR INSERT WITH CHECK (module_courant() = 'jeu' AND faits = 0 AND trouves = 0
  AND EXISTS (SELECT 1 FROM invitation i WHERE i.id = invitation_id AND i.invite_joueur_id = joueur_courant()
                AND i.lie_le > instant_du_jeu() - interval '7 days'));
CREATE POLICY miroir_jeu_maj ON miroir FOR UPDATE USING (module_courant() = 'jeu'
  AND ARRAY[devineur_membre_id] <@ (SELECT cloison_mes_membres()))
  WITH CHECK (module_courant() = 'jeu' AND ARRAY[devineur_membre_id] <@ (SELECT cloison_mes_membres()));
CREATE POLICY miroir_menage ON miroir FOR ALL USING (module_courant() = 'menage') WITH CHECK (module_courant() = 'menage');
-- L'effacement par le déclencheur ci-dessous (le score oublié, un départ, un effacement) : il lit la ligne, puis l'efface.
CREATE POLICY miroir_cloison ON miroir FOR SELECT USING (module_courant() = 'cloison');
CREATE POLICY miroir_cloison_efface ON miroir FOR DELETE USING (module_courant() = 'cloison');

-- Le score du défi s'efface : le miroir qu'il portait part avec lui.
CREATE FUNCTION miroir_apres_score() RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path FROM CURRENT AS $$
DECLARE ancien text := current_setting('elenchos.module', true);
BEGIN
  PERFORM set_config('elenchos.module', 'cloison', true);
  DELETE FROM miroir WHERE invitation_id = NEW.id;
  PERFORM set_config('elenchos.module', coalesce(ancien, ''), true);
  RETURN NEW;
END $$;
CREATE TRIGGER miroir_apres_score AFTER UPDATE OF score_entree ON invitation
  FOR EACH ROW WHEN (NEW.score_entree IS NULL) EXECUTE FUNCTION miroir_apres_score();
REVOKE ALL ON FUNCTION miroir_apres_score() FROM PUBLIC;
