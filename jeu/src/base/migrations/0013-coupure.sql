-- Migration 0013 : la coupure en un geste (D-102, 23 décembre 2026 ; docs/etape-6/rapports/coupure-en-un-geste.md,
-- piste (a) ; jeu/CONTRAT.md, partie 13 ; src/serveur/coupure.ts).
--
-- En cas de fuite des données, le porteur touche un lien qu'il s'est envoyé par e-mail (`/coupure#<jeton>`), puis le
-- bouton « Couper le jeu maintenant ». Tant que le jeu est coupé, le serveur ne lit ni n'écrit plus aucune donnée de
-- joueur : il répond 503 à tout échange, et le planificateur s'arrête. Rien n'est effacé.
--
-- Une table d'une seule ligne, sans aucune donnée de joueur :
-- - `coupe_depuis` : l'instant de la coupure ; vide, le jeu est ouvert. C'est une ligne en base, et non un réglage en
--   mémoire : un redémarrage, une installation (deux conteneurs tournent ensemble un moment) ou un plantage ne rouvrent
--   jamais le jeu. Chaque serveur la relit toutes les 10 secondes ;
-- - `empreinte_lien` : l'empreinte SHA-256 du jeton du lien (64 chiffres hexadécimaux), sans clé du serveur : changer
--   SECRET_SESSION pendant une fuite ne casse pas le lien. Vide, aucun lien ne vaut. Un seul lien vaut à la fois.
--
-- Qui fait quoi :
-- - le propriétaire seul range ou retire l'empreinte du lien (`node outils/lien-coupure.ts`, chez l'hébergeur) ;
-- - le module des comptes, que le serveur tient déjà ouvert avant d'aiguiller chaque demande (aucune connexion de plus
--   à la petite base), lit la ligne et ne change que `coupe_depuis`. Ses droits de table le disent (roles.ts) ; le
--   déclencheur ci-dessous le tient aussi en mode « repli », où les droits de table ne départagent pas les modules ;
-- - aucun autre module n'y a de droit ni de règle : il n'en voit rien.
-- La ligne est posée ici et ne s'efface jamais : personne n'a le droit d'en ajouter ni d'en retirer.

CREATE TABLE coupure (
  ligne boolean PRIMARY KEY DEFAULT true CHECK (ligne),
  coupe_depuis timestamptz,
  empreinte_lien text CHECK (empreinte_lien ~ '^[0-9a-f]{64}$')
);
INSERT INTO coupure (ligne) VALUES (true);

ALTER TABLE coupure ENABLE ROW LEVEL SECURITY;
ALTER TABLE coupure FORCE ROW LEVEL SECURITY;
REVOKE ALL ON TABLE coupure FROM PUBLIC;
CREATE POLICY coupure_proprietaire ON coupure FOR ALL
  USING (module_courant() = 'proprietaire') WITH CHECK (module_courant() = 'proprietaire');
CREATE POLICY coupure_comptes_lecture ON coupure FOR SELECT USING (module_courant() = 'comptes');
CREATE POLICY coupure_comptes_etat ON coupure FOR UPDATE
  USING (module_courant() = 'comptes') WITH CHECK (module_courant() = 'comptes');

-- L'empreinte du lien ne change que par le propriétaire, quel que soit le mode. Le déclencheur passe après l'écriture
-- de la ligne : une valeur mal formée est refusée d'abord par la contrainte de forme, comme partout ailleurs.
CREATE FUNCTION coupure_apres_changement() RETURNS trigger LANGUAGE plpgsql AS $$
BEGIN
  IF module_courant() <> 'proprietaire' THEN
    RAISE EXCEPTION USING ERRCODE = 'EL013', MESSAGE = 'seul le proprietaire change le lien de coupure';
  END IF;
  RETURN NULL;
END $$;
REVOKE ALL ON FUNCTION coupure_apres_changement() FROM PUBLIC;
CREATE TRIGGER coupure_apres_changement AFTER UPDATE OF empreinte_lien ON coupure FOR EACH ROW
  WHEN (NEW.empreinte_lien IS DISTINCT FROM OLD.empreinte_lien) EXECUTE FUNCTION coupure_apres_changement();
