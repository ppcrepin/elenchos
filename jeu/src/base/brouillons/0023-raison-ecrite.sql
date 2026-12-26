-- [BROUILLON] Ce bloc, jusqu'à la ligne de signes égal, part quand le fichier entre au dossier des migrations.
-- Le fichier est rangé dans src/base/brouillons : le lanceur (src/base/migrations.ts, `lireMigrations`) ne lit que
-- src/base/migrations, sans ses sous-dossiers, et ne le jouera jamais. Seuls les tests le jouent, explicitement
-- (tests/socle/aides-raison-ecrite.ts). Il entre au dossier des migrations, en une seule migration, avec la version qui
-- met la raison écrite en service : une migration jouée est figée par son empreinte. Son numéro est alors celui que
-- donne le gardien des numéros (LISEZMOI) ; 0023 est provisoire. Ce qui l'accompagne en TypeScript est dans
-- src/base/brouillons/raison-ecrite.ts, qui dit en tête où chaque morceau va à la fusion.
-- Condition de sortie du brouillon : la forme de la trace (69 octets, partie 4) n'est que proposée. Le chiffrement de
-- la trace (serveur, lot 7) est construit d'abord, la longueur de sa contrainte confirmée par lui, et le commentaire de
-- la table réécrit (« forme proposée » part) ; les tests envoient alors de vraies lignes au lieu de 69 octets au hasard
-- (D-158 point 2).
-- ===============================================================================================================

-- La raison écrite : la phrase qu'un joueur peut écrire avec sa réponse du jour (D-142 ; D-153 ; D-154 ; D-157 ;
-- D-158 ; D-161 ; plan : docs/etape-6/rapports/raison-ecrite-plan-backend.md, 1.2 à 1.4, 2.4 et 2.5).
--
-- 1. LES RÈGLES D'ÉCRITURE ET LEUR ACCEPTATION (D-154 point 9 ; D-158 point 4). `regles_ecrite` : une version par texte
--    de l'étape « Avant d'écrire » ; sa version et son empreinte couvrent les deux textes, les cinq règles et la phrase
--    sous le champ. `regles_ecrite_acceptee` : la version acceptée par le joueur, et le jour.
-- 2. LA MARQUE (`raison_ecrite`), sans texte, gardée comme la réponse et lue comme elle : « cette réponse a une raison
--    écrite ». Les verdicts lisent la marque, pas la phrase (D-154 point 1). Elle dit aussi si son auteur a effacé la
--    phrase avant la révélation : la réponse compte alors comme une réponse sans phrase pour le jumeau, et sa carte
--    n'est jamais échangée (D-158 point 5). La marque ne se pose que sur une phrase qu'une autre vraie personne peut
--    lire, celle qui a sa ligne de trace : une phrase écrite sans ligne (`jamais_montree`) n'a pas de marque, et sa
--    réponse compte pour le jeu, et se lit chez le proche, comme une réponse sans phrase (D-169 point 2 ; un
--    déclencheur le tient, EL073). LE RETRAIT DE LA PHRASE (`raison_ecrite_retiree`) : le jour, qui l'a fait partir,
--    et si l'auteur a vu l'annonce ; lu par l'auteur seul, pour qu'un proche ne compte pas ses retraits (D-154
--    point 2). LA PHRASE (`raison_ecrite_texte`), chiffrée par le programme (351 octets, src/serveur/crypto.ts), lue
--    par son auteur, et par ses proches de 18h le jour du texte à 18h deux jours plus tard ; gardée tant que le compte
--    existe (D-157 ; la garde courte reste possible, éteinte : `GARDE_DE_LA_PHRASE`, raison-ecrite.ts). La phrase et
--    son retrait tiennent à la réponse, pas à la marque.
-- 3. L'ÉCRITURE, par une seule fonction (`cloison_ecrire_raison`) : la phrase, et, si elle a sa ligne de trace, la marque
--    et la ligne, dans la même transaction que la réponse, sans point de sauvegarde. Aucun rôle n'écrit ces tables
--    directement.
-- 4. LA TRACE D'UN AN (`trace_ecrite` ; D-158 point 2 ; D-161 ; D-167) : une ligne par phrase d'une vraie personne
--    montrée à une autre vraie personne, à part, chiffrée. Aucune colonne ne désigne le joueur, le texte, le cercle ni
--    la position. Ni « Tout effacer », ni le retrait, ni « Effacer ma phrase » ne l'atteignent. Aucun rôle applicatif
--    ne la lit. Le ménage l'efface au bout d'un an. L'exception vise le cercle, jamais le compte : la ligne est due si,
--    au moment d'écrire, l'auteur est membre d'au moins un vrai cercle (pas de démonstration), relecteur compris ; une
--    réponse vaut pour tous les cercles de son auteur, la phrase aussi, et un seul vrai cercle suffit. Pas de ligne pour
--    une réponse en retard, ni pour une phrase écrite sans aucun vrai cercle (le relecteur seul dans son cercle de
--    démonstration, ou sans aucun cercle), ni pour un joueur inventé (`demonstration_ecrire`). Une phrase d'une vraie
--    personne écrite sans ligne le dit (`raison_ecrite_texte.jamais_montree`) et n'est jamais montrée à un proche, même
--    si son auteur quitte ensuite son cercle de démonstration et entre, pendant sa fenêtre de lecture, dans un vrai
--    cercle (D-167 point 3) : la règle de lecture le tient, et la ligne ne s'écrit jamais après coup. La trace tient
--    sans la garde du cercle de démonstration (aucune invitation n'en part, aucun compte existant n'y entre) : un vrai
--    joueur qui y entrerait ne lirait pas la phrase du relecteur, et ne verrait pas de marque (un test le joue). La
--    garde reste due pour les réponses : un vrai joueur dans le cercle d'un relecteur y lirait ses positions, qu'on lui
--    dit vues par des membres inventés ; si elle est levée, D-167 se relit pour les réponses et pour ce qu'on dit au
--    relecteur, et la borne « jamais partagé avec une autre personne réelle » se garde (D-169 point 6).
-- 5. LE BLOCAGE : « Ne plus voir les raisons écrites de… » (`ecrite_masquee`) et l'interrupteur « Afficher les raisons
--    écrites », éteint (`ecrites_cachees`) (D-154 points 4 et 5). La base ne montre jamais une phrase masquée ou cachée.
--    Rejoués après une restauration (`cloison_rejouer_masque`, `cloison_rejouer_cache`).
-- 6. LE RETRAIT (`cloison_retirer_ecrite`, depuis « Signaler » ; D-142 point 6, D-154 points 2 et 3) et « EFFACER MA
--    PHRASE » (`cloison_effacer_ma_phrase`, à toute heure ; D-158 point 5), deux portes d'un même cœur
--    (`cloison_retrait_de_phrase`) : la phrase est effacée sans être lue, son retrait écrit avec qui l'a
--    fait partir (`retiree_par` : un lecteur, sans dire lequel, ou son auteur, avant ou après la révélation, 18h le
--    lendemain du texte), une ligne au journal des retraits (`retrait_ecrite`). Le retrait sur signalement compte vers
--    la suspension (`ecriture_suspendue`) : le seuil, la fenêtre et la durée sont des réglages, passés à chaque appel et
--    bornés ici. « Effacer ma phrase » ne compte pas, ne donne pas d'annonce, et ne permet pas d'écrire une autre phrase
--    pour ce texte. LE TOTAL ANNUEL (`total_retrait_ecrite`, D-158 point 3) : par année, sans personne, les retraits
--    sur signalement, les suspensions, et les retraits faits sur un journal divergent.
--    UN JOURNAL ABÎMÉ NE BLOQUE PAS UN RETRAIT (D-169 point 4) : les deux portes cherchent la phrase d'abord ; si elle
--    est là alors que le journal porte déjà une ligne pour ce texte et cet auteur, ou qu'un retrait existe déjà pour
--    elle, quelle que soit son origine, elles l'effacent quand même, sans la lire, pour tout le monde. La ligne déjà
--    là n'est pas réécrite ; le retrait s'écrit s'il manque. Ce retrait ne compte pas vers la suspension (le doute
--    profite à l'auteur) ; venu de « Signaler », il compte dans le total annuel des retraits ; venu de « Effacer ma
--    phrase », non.
--    LE COMPTE NE CROIT QU'UNE LIGNE CONFIRMÉE : une ligne « un lecteur » ne compte vers la suspension que si le
--    retrait de sa phrase dit la même origine et le même jour. Une ligne que le retrait contredit (un autre « qui », un
--    autre jour), ou qui n'a pas de retrait, ne compte jamais, ni maintenant ni plus tard. Deux cas restent hors de
--    cette règle, et elle ne s'en cache pas : (a) une ligne « un lecteur » datée du jour que le cœur donne au retrait
--    (le jour même où un lecteur signale la phrase, ou un jour à venir si c'est la dernière ligne de l'auteur), ou un
--    retrait « un lecteur » de ce jour-là déjà là sans ligne, dit exactement ce que le cœur aurait écrit ; rien ne la
--    distingue d'une vraie, et elle compte une fois, comme ce signalement l'aurait fait ; (b) après la restauration
--    d'une copie plus ancienne que le retrait, la ligne revient seule, sans le retrait qui la contredisait ; le rejeu
--    écrit un retrait qui lui ressemble, et elle compte. Le cas (b) est l'une des raisons pour lesquelles l'anomalie se
--    corrige avant toute nouvelle restauration. Couvrir les deux demanderait que le journal et son fichier portent
--    eux-mêmes une marque « ne compte pas » : une colonne à sens unique, posée sur la ligne déjà là (une retouche de la
--    ligne, que D-169 point 4 exclut aujourd'hui), avec le format du fichier, le rejeu et sa vérification à reprendre.
--    LE MOTIF : le cœur l'écrit, fixe, sans identifiant ni phrase, par deux canaux. Le total `journal_divergent` de
--    l'année, que le porteur lit avec les autres totaux (D-052 point 3 : l'équipe l'apprend par son rapport). Et un
--    avertissement de PostgreSQL (« raison ecrite : journal des retraits divergent, phrase retiree quand meme »), pour
--    le porteur en cas d'incident (D-048) : aux réglages par défaut, le journal de PostgreSQL en garde le message,
--    daté, mais pas le code EL072, et que le porteur lise ce journal chez l'hébergeur n'est pas établi ; le serveur du
--    jeu le reçoit aussi, avec son code, et le reprend dans son propre journal (obligation du lot 4, ci-dessous).
--    L'anomalie se corrige avant toute nouvelle restauration : le rejeu effacerait encore la phrase (partie 7), mais
--    les comptes resteraient faux. Reste accepté (D-169 point 4) : si un retrait de la phrase existait déjà, il n'est
--    pas réécrit, et l'auteur peut ne rien recevoir de nouveau (pas de nouvelle annonce ; D-158 point 3, à poser aux
--    avocats, D-158 point 9).
-- 7. LE JOURNAL DES RETRAITS, rejoué après une restauration (`cloison_rejouer_retrait`) : à sens unique. Une ligne qui
--    diverge de la base (une autre origine, ou un autre jour) fait comme le cœur : la phrase part, la ligne et le
--    retrait s'écrivent s'ils manquent, et rien d'autre (D-169 point 5, ci-dessous).
-- 8. LE CERCLE DE DÉMONSTRATION (`demonstration_ecrire`) : un joueur inventé écrit une phrase, sans trace ni suspension.
--
-- Ce qui n'y est pas, et pourquoi :
-- - pas de colonne « motif » : le motif d'un retrait est toujours le même (D-158 point 3) ;
-- - aucune lecture possible d'une phrase avant son effacement (D-158 point 3) : la phrase part dans la transaction du
--   retrait, sans état intermédiaire ;
-- - le nom de qui a signalé n'est gardé nulle part (D-154 point 3).
--
-- L'ordre des verrous (src/base/effacement.ts, « L'ORDRE DES VERROUS ») : une seule clé nouvelle, « ecrite: » suivie du
-- joueur auteur. Le retrait la prend en premier, avant toute ligne, puis prend la ligne de l'auteur en partage (clé
-- étrangère de sa ligne au journal), puis sa phrase. « Tout effacer » prend la ligne du joueur d'abord, puis, par les
-- clés étrangères, sa réponse, sa phrase et sa marque, et ne prend jamais la clé : pas de cycle. L'écriture d'une
-- phrase prend la clé après la réponse. Le total annuel : un retrait sur signalement, ou sur un journal divergent,
-- tient les lignes de l'année qu'il change jusqu'à la fin de sa transaction ; il les prend après la clé de l'auteur,
-- toujours dans le même ordre (le motif, le retrait, la suspension), et entre elles ne touche que les lignes de cet
-- auteur, que sa clé protège : deux retraits ne font pas de cycle. Le rejeu tient en une transaction les clés de
-- plusieurs auteurs et ces lignes : il tourne le jeu fermé (procédure) ; sinon, croisé avec un retrait, PostgreSQL
-- lèverait un interblocage et annulerait l'un des deux, sans rien laisser à moitié. Pour les routes (lot 4) : la
-- route de réponse ne prend aucun verrou après la phrase, et la route « Signaler » n'appelle la fonction en tenant
-- aucun verrou de cercle ni la clé « carte: ».
--
-- `raison_ecrite_appelant()` recopie la table des rôles de `module_courant()` (migration de cloisonnement) : un rôle
-- ajouté l'est aux deux endroits.
--
-- Tous les refus ont un code de EL061 à EL071, ou EL073, et un message fixe, sans aucune valeur (P-07) : ni la phrase,
-- ni un identifiant. EL072 n'est plus un refus : c'est l'avertissement d'un journal divergent (partie 6). Les refus
-- passent avant les clés et les contraintes, dont le détail recopierait les identifiants ; là où une clé étrangère
-- peut encore manquer (un joueur effacé pendant un retrait, une ligne du journal sans son joueur ou son texte au
-- rejeu), son erreur est attrapée et devient un refus fixe, ou un « introuvable ».
--
-- Pour les routes du lot 4, six obligations (les écrans de l'auteur n'existent pas encore ; D-169 points 2 et 7) :
-- - toute lecture de la phrase pour un autre que son auteur passe par la règle de lignes, sous le module du jeu, au nom
--   du lecteur ; une fonction qui la lirait sous le module interne revérifie `jamais_montree` (et le masque, l'affichage
--   coupé, la fenêtre, le retard) ;
-- - les écrans de l'auteur (sa fiche, sa révélation, « Effacer ma phrase », « Emporter mes données ») lisent sa phrase
--   et son retrait, jamais la marque : une phrase jamais montrée n'en a pas, et son auteur doit la voir (le relecteur
--   aussi, D-154 point 7). Dans la base, c'est déjà vrai : sa règle de lecture et « Effacer ma phrase » ne passent pas
--   par la marque ;
-- - rien d'autre que le moteur ne lit la marque d'une phrase jamais montrée (il n'y en a pas) : aucune route ne
--   déduit « phrase écrite » de la marque ; aucun écran ne dit « retirée » ni « effacée » d'une phrase parce qu'elle
--   n'est pas montrée (si son auteur l'efface lui-même, son retrait le dit) ;
-- - la colonne `jamais_montree` ne part jamais telle quelle vers l'écran : ce qu'on en dit à l'auteur, et avec quels
--   mots, se décide avec UX (rien pour le relecteur dans son cercle de démonstration) ; « Emporter mes données » dit
--   en mots simples qu'une telle phrase n'a été lue par aucun proche (mots à UX) ;
-- - « Signaler » et « Effacer ma phrase » sur un journal divergent : la route montre la confirmation habituelle (elle
--   est vraie : la phrase est partie) ;
-- - l'avertissement d'un journal divergent arrive aussi au serveur du jeu (un « notice » de PostgreSQL) : la route le
--   reprend dans le journal du jeu, par un détail fixe de sa liste fermée, sans aucune valeur (src/serveur/journal.ts).
--
-- Pour la procédure de restauration (src/base/LISEZMOI.md, à la fusion) :
-- - le rejeu efface la phrase même quand sa ligne diverge de la base (D-169 point 5 : la voie retenue, la plus sûre,
--   parce qu'elle ne dépend pas de la discipline de la procédure) ; le programme compte ces lignes (`divergents`), par
--   leur nombre, jamais leurs identifiants. La procédure garde aussi l'autre barrière : le jeu ne rouvre qu'après le
--   rejeu et sa vérification (`verifierLesRetraits`, aucune phrase revenue). Des lignes divergentes ne bloquent pas la
--   réouverture (leurs phrases sont parties), mais on les examine avant toute nouvelle restauration : la copie et le
--   journal ne viennent pas de la même base, ou l'un des deux a été retouché ;
-- - le total annuel revient avec la copie ; le rejeu y remet les retraits sur signalement et les suspensions qu'il
--   refait, mais pas ceux dont la ligne n'est pas rejouée : un joueur né ou effacé depuis la copie, ou une réponse
--   écrite depuis la copie (la copie ne l'a pas). Le total d'après une restauration peut en manquer quelques-uns, et
--   la procédure le note ;
-- - le rejeu tourne le jeu fermé (ordre des verrous, plus haut) ;
-- - la liste des choix de blocage (`lireLesChoixEcrits`) dit « qui masque qui » : son fichier se détruit dès la
--   restauration vérifiée, comme ceux des journaux ;
-- - le rejeu des choix ne fait qu'ajouter : un masque levé, ou un affichage rallumé, depuis la copie revient avec elle,
--   sans que le joueur le sache ; il le lève de nouveau. Effacer ce qui manque à la liste retirerait une protection si
--   la liste, lue sur une base en panne, était incomplète.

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
-- 2. La marque, son retrait et la phrase.

-- La marque. La clé étrangère vers l'acceptation tient la règle « pas de phrase sans les règles acceptées » ; le
-- déclencheur exige en plus la dernière version. `effacee_avant_revelation` passe une fois de faux à vrai, par
-- « Effacer ma phrase » avant 18h le lendemain du texte : le moteur la lit (D-158 point 5).
CREATE TABLE raison_ecrite (
  joueur_id uuid NOT NULL,
  texte_id text NOT NULL,
  regles_version smallint NOT NULL,
  effacee_avant_revelation boolean NOT NULL DEFAULT false,
  PRIMARY KEY (joueur_id, texte_id),
  FOREIGN KEY (joueur_id, texte_id) REFERENCES reponse (joueur_id, texte_id) ON DELETE CASCADE,
  FOREIGN KEY (joueur_id, regles_version) REFERENCES regles_ecrite_acceptee (joueur_id, version) ON DELETE CASCADE
);

-- Le retrait de la phrase, une ligne par phrase partie. Lu par l'auteur seul (sa fiche, l'annonce du retrait) : un
-- proche voit la marque, et que la phrase manque, jamais qui l'a fait partir ni quand. `retrait_vu` : l'auteur a vu
-- l'annonce (D-154 point 3) ; vrai dès l'écriture pour « Effacer ma phrase », qui n'en a pas. Il tient à la réponse,
-- comme la phrase : une phrase jamais montrée, sans marque, que son auteur efface, a le sien (D-169 point 2).
CREATE TABLE raison_ecrite_retiree (
  joueur_id uuid NOT NULL,
  texte_id text NOT NULL,
  retiree_le date NOT NULL,
  retiree_par text NOT NULL CHECK (retiree_par IN ('lecteur', 'auteur_avant_revelation', 'auteur_apres_revelation')),
  retrait_vu boolean NOT NULL DEFAULT false,
  PRIMARY KEY (joueur_id, texte_id),
  FOREIGN KEY (joueur_id, texte_id) REFERENCES reponse (joueur_id, texte_id) ON DELETE CASCADE
);

-- La phrase, chiffrée par le programme : 351 octets, toujours (src/serveur/crypto.ts, `chiffrerEcrite`). Jamais modifiée.
-- `jamais_montree` : vraie pour la phrase d'une vraie personne écrite sans ligne de trace (en retard, ou sans aucun
-- vrai cercle ; D-167), qu'aucun proche ne lit alors jamais, et qui n'a pas de marque (D-169 point 2). Fausse pour une
-- phrase qui a sa ligne, et pour celle d'un joueur inventé, qui se montre au relecteur ; ces deux-là ont leur marque.
-- Sans valeur par défaut : chaque écriture la donne en toutes lettres. La phrase tient à la réponse, pas à la marque.
CREATE TABLE raison_ecrite_texte (
  joueur_id uuid NOT NULL,
  texte_id text NOT NULL,
  chiffre bytea NOT NULL CHECK (octet_length(chiffre) = 351),
  jamais_montree boolean NOT NULL,
  PRIMARY KEY (joueur_id, texte_id),
  FOREIGN KEY (joueur_id, texte_id) REFERENCES reponse (joueur_id, texte_id) ON DELETE CASCADE
);

-- ---------------------------------------------------------------------------------------------------------------
-- 4. La trace d'un an (D-158 point 2 ; D-161). Aucune colonne ne désigne le joueur, le texte, le cercle ni la position :
-- seule la ligne chiffrée relie, pour la justice, une phrase à un compte. Tant que le compte existe, qui lit la base
-- peut encore rapprocher une ligne de la marque écrite dans la même transaction ; après « Tout effacer », plus rien.
-- - `numero` : tiré au hasard par le serveur, sans lien avec le texte du jour ; il entre dans les données associées du
--   chiffrement, pour qu'un chiffré recopié sur une autre ligne ne s'ouvre pas.
-- - `jour` : le jour de Paris de l'écriture, en clair, pour le seul ménage (un an).
-- - `chiffre` : chiffré par le serveur (lot 7), forme proposée, à confirmer avec lui : AES-256-GCM comme `crypto.ts`
--   (1 octet de version de clé, 12 d'IV, 16 d'étiquette) sur 40 octets en clair : l'empreinte d'identifiant déjà
--   gardée (`identite.empreinte`, 32 octets) et l'heure de l'écriture, à la seconde (8 octets). Soit 69 octets,
--   toujours. Ni le texte, ni la position, ni le cercle, ni l'adresse IP.
CREATE TABLE trace_ecrite (
  numero uuid PRIMARY KEY,
  jour date NOT NULL,
  chiffre bytea NOT NULL CHECK (octet_length(chiffre) = 69)
);
CREATE INDEX trace_ecrite_jour ON trace_ecrite (jour);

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
-- phrase partie : le compte porte donc sur des textes différents (D-154 point 2) et traverse les cercles. Une ligne
-- « lecteur » ne compte que si le retrait de sa phrase dit la même origine et le même jour (D-169 point 4).
-- - `suspension_le` : le jour de la suspension à laquelle ce retrait a compté. Le compte ne lit que les lignes sans
--   suspension : il repart de zéro après chaque suspension (D-154 point 2).
-- - `retiree_par` : comme sur le retrait de la phrase, pour le refaire à l'identique. Seul `lecteur` compte.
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

-- Le total annuel des retraits et des suspensions, sans personne (D-158 point 3 ; première revue, 7.7) : par année de
-- Paris, les phrases retirées sur signalement (`retrait_sur_signalement`), les suspensions posées (`suspension`), et
-- les retraits faits sur un journal divergent (`journal_divergent`, D-169 point 4 : le motif). Ni joueur, ni texte,
-- ni cercle : « Tout effacer » ne le touche pas, et le refus des mesures non plus (ce n'est pas une mesure). Un joueur
-- inventé ne compte ni dans les retraits ni dans les suspensions. Écrit par le cœur du retrait et son rejeu ; lu par
-- le propriétaire.
CREATE TABLE total_retrait_ecrite (
  annee smallint NOT NULL CHECK (annee BETWEEN 2026 AND 2200),
  sorte text NOT NULL CHECK (sorte IN ('retrait_sur_signalement', 'suspension', 'journal_divergent')),
  nombre integer NOT NULL CHECK (nombre > 0),
  PRIMARY KEY (annee, sorte)
);

-- ---------------------------------------------------------------------------------------------------------------
-- Deux aides.

-- Le module de l'appelant, vu de l'intérieur d'une fonction SECURITY DEFINER. Là, `current_user` est le propriétaire,
-- et `module_courant()` ne lit plus que le réglage `elenchos.module` (vide en mode « roles ») ; le réglage `role`, lui,
-- garde le rôle de la connexion (vérifié sur PostgreSQL 16). Les fonctions qui ne servent qu'à un module le vérifient
-- ainsi en entrée, dans les deux modes ; en mode « roles », le droit d'exécuter le tient déjà.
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

-- Une ligne née dans un point de sauvegarde (SAVEPOINT) de la transaction en cours : son numéro n'est pas celui de la
-- transaction, il le suit, et il est encore « en cours » (une ligne d'une autre transaction en cours n'est jamais
-- visible). Vérifié sur PostgreSQL 16, point de sauvegarde relâché ou non. Le numéro de la ligne n'a que 32 bits : on
-- lui rend son époque, celle de la transaction, ou la suivante s'il la suit après un tour du compteur. Un numéro qui
-- tomberait dans l'avenir (une ligne très ancienne) : faux, et le refus reste, avec le message général. Joué par un
-- test (raison-ecrite-base.test.ts, « le point de sauvegarde ») : la ligne de la transaction, celle d'un point de
-- sauvegarde, une ligne ancienne, un numéro très ancien, un numéro dans l'avenir. Le tour du compteur lui-même
-- (plus de quatre milliards de transactions) n'est pas joué : vérifié à la main, à la lecture.
CREATE FUNCTION raison_ecrite_point_de_sauvegarde(p_xmin xid) RETURNS boolean LANGUAGE plpgsql STABLE AS $$
DECLARE v_haut bigint := pg_current_xact_id()::text::bigint; v bigint;
BEGIN
  IF p_xmin = pg_current_xact_id()::xid THEN RETURN false; END IF;
  v := ((v_haut >> 32) << 32) | p_xmin::text::bigint;
  IF v < v_haut THEN v := v + 4294967296; END IF;
  RETURN coalesce(pg_xact_status(v::text::xid8) = 'in progress', false);
EXCEPTION WHEN invalid_parameter_value THEN
  RETURN false;
END $$;

-- Un de plus au total annuel, l'année de Paris du jour donné, sous le module interne que l'appelant (le cœur du
-- retrait, le rejeu) a posé.
CREATE FUNCTION raison_ecrite_au_total(p_sorte text, p_jour date) RETURNS void LANGUAGE sql AS $$
  INSERT INTO total_retrait_ecrite (annee, sorte, nombre) VALUES (extract(year FROM p_jour)::smallint, p_sorte, 1)
    ON CONFLICT (annee, sorte) DO UPDATE SET nombre = total_retrait_ecrite.nombre + 1
$$;

-- ---------------------------------------------------------------------------------------------------------------
-- Les déclencheurs.

-- La marque : posée seulement sur une phrase qu'une autre vraie personne peut lire (D-169 point 2) : sa phrase, née
-- dans la même transaction (filet de la règle 7 : on n'ajoute pas une marque après coup), pas « jamais montrée »
-- (EL073) ; les règles de la dernière version, acceptées. La réponse et la suspension : la phrase, écrite avant
-- elle, les a vérifiées. Une phrase écrite dans un point de sauvegarde est refusée ici, avec son propre message
-- (EL071). En modification, sens unique : seul `effacee_avant_revelation` passe, une fois, de faux à vrai, sous le
-- module interne. En tête, comme pour la phrase : tout appelant qui n'est ni le module interne ni la démonstration est
-- refusé (EL068) avant toute lecture. Sans cela, en mode « repli », une écriture directe au nom d'un autre joueur
-- dirait, par son refus, s'il a répondu au texte du jour (revue 4, D3).
CREATE FUNCTION raison_ecrite_avant_ecriture() RETURNS trigger
LANGUAGE plpgsql SECURITY DEFINER SET search_path FROM CURRENT AS $$
DECLARE ancien text := current_setting('elenchos.module', true); v_xmin xid; v_jamais boolean;
BEGIN
  IF coalesce(ancien, '') NOT IN ('cloison', 'demonstration') THEN
    RAISE EXCEPTION USING ERRCODE = 'EL068', MESSAGE = 'raison ecrite : ecrite par ses fonctions seulement';
  END IF;
  IF TG_OP = 'UPDATE' THEN
    IF (NEW.joueur_id, NEW.texte_id, NEW.regles_version) IS DISTINCT FROM (OLD.joueur_id, OLD.texte_id, OLD.regles_version)
       OR NEW.effacee_avant_revelation IS NULL OR (OLD.effacee_avant_revelation AND NOT NEW.effacee_avant_revelation)
       OR (NEW.effacee_avant_revelation AND NOT OLD.effacee_avant_revelation AND coalesce(ancien, '') <> 'cloison') THEN
      RAISE EXCEPTION USING ERRCODE = 'EL061', MESSAGE = 'raison ecrite : sens unique';
    END IF;
    RETURN NEW;
  END IF;
  IF NEW.effacee_avant_revelation THEN
    RAISE EXCEPTION USING ERRCODE = 'EL061', MESSAGE = 'raison ecrite : sens unique';
  END IF;
  PERFORM set_config('elenchos.module', 'cloison', true);
  PERFORM pg_advisory_xact_lock(hashtextextended('ecrite:' || NEW.joueur_id::text, 0));
  SELECT p.xmin, p.jamais_montree INTO v_xmin, v_jamais
    FROM raison_ecrite_texte p WHERE p.joueur_id = NEW.joueur_id AND p.texte_id = NEW.texte_id;
  IF v_xmin IS NOT NULL AND v_xmin <> pg_current_xact_id()::xid AND raison_ecrite_point_de_sauvegarde(v_xmin) THEN
    RAISE EXCEPTION USING ERRCODE = 'EL071', MESSAGE = 'raison ecrite : sans point de sauvegarde (SAVEPOINT)';
  END IF;
  IF v_xmin IS DISTINCT FROM pg_current_xact_id()::xid
     OR EXISTS (SELECT 1 FROM raison_ecrite e WHERE e.joueur_id = NEW.joueur_id AND e.texte_id = NEW.texte_id) THEN
    RAISE EXCEPTION USING ERRCODE = 'EL063', MESSAGE = 'raison ecrite : avec sa reponse, dans la meme transaction (regle 7)';
  END IF;
  IF v_jamais THEN
    RAISE EXCEPTION USING ERRCODE = 'EL073', MESSAGE = 'raison ecrite : pas de marque pour une phrase jamais montree';
  END IF;
  IF NEW.regles_version IS DISTINCT FROM (SELECT max(g.version) FROM regles_ecrite g)
     OR NOT EXISTS (SELECT 1 FROM regles_ecrite_acceptee a WHERE a.joueur_id = NEW.joueur_id AND a.version = NEW.regles_version) THEN
    RAISE EXCEPTION USING ERRCODE = 'EL064', MESSAGE = 'raison ecrite : regles d''ecriture pas acceptees, ou pas a jour';
  END IF;
  PERFORM set_config('elenchos.module', coalesce(ancien, ''), true);
  RETURN NEW;
END $$;
CREATE TRIGGER raison_ecrite_avant_ecriture BEFORE INSERT OR UPDATE ON raison_ecrite
  FOR EACH ROW EXECUTE FUNCTION raison_ecrite_avant_ecriture();

-- Le retrait de la phrase : seule l'annonce passe, une fois, de « pas vue » à « vue ».
CREATE FUNCTION raison_ecrite_retiree_sens_unique() RETURNS trigger LANGUAGE plpgsql AS $$
BEGIN
  IF (NEW.joueur_id, NEW.texte_id, NEW.retiree_le, NEW.retiree_par) IS DISTINCT FROM (OLD.joueur_id, OLD.texte_id, OLD.retiree_le, OLD.retiree_par)
     OR NEW.retrait_vu IS NULL OR (OLD.retrait_vu AND NOT NEW.retrait_vu) THEN
    RAISE EXCEPTION USING ERRCODE = 'EL061', MESSAGE = 'raison ecrite : sens unique';
  END IF;
  RETURN NEW;
END $$;
CREATE TRIGGER raison_ecrite_retiree_sens_unique BEFORE UPDATE ON raison_ecrite_retiree
  FOR EACH ROW EXECUTE FUNCTION raison_ecrite_retiree_sens_unique();

-- La phrase : jamais modifiée. À l'écriture, une réponse à un texte du jour (D-006), née dans la même transaction (filet
-- de la règle 7 : on n'ajoute pas une phrase après coup), sans phrase, marque ni retrait déjà là (une phrase retirée ne
-- revient pas), les règles de la dernière version acceptées, aucune suspension en cours. Le filet compare la naissance
-- de la réponse (`xmin`) à la transaction en cours ; une réponse écrite dans un point de sauvegarde est refusée, avec
-- son propre message (EL071). La phrase elle-même, écrite dans un point de sauvegarde après une réponse qui n'y est
-- pas, passe : rien ne compare sa naissance, et sa marque, s'il en faut une, est refusée (EL071) ; sans marque, elle
-- reste dans la transaction de sa réponse, ce que la règle 7 demande. En tête, EL068 pour tout appelant qui n'est ni
-- le module interne ni la démonstration (revue 4, D3).
CREATE FUNCTION raison_ecrite_texte_avant_ecriture() RETURNS trigger
LANGUAGE plpgsql SECURITY DEFINER SET search_path FROM CURRENT AS $$
DECLARE ancien text := current_setting('elenchos.module', true); v_moment text; v_xmin xid;
BEGIN
  IF coalesce(ancien, '') NOT IN ('cloison', 'demonstration') THEN
    RAISE EXCEPTION USING ERRCODE = 'EL068', MESSAGE = 'raison ecrite : ecrite par ses fonctions seulement';
  END IF;
  IF TG_OP = 'UPDATE' THEN
    RAISE EXCEPTION USING ERRCODE = 'EL066', MESSAGE = 'raison ecrite : la phrase ne se modifie pas';
  END IF;
  PERFORM set_config('elenchos.module', 'cloison', true);
  PERFORM pg_advisory_xact_lock(hashtextextended('ecrite:' || NEW.joueur_id::text, 0));
  SELECT r.moment, r.xmin INTO v_moment, v_xmin FROM reponse r WHERE r.joueur_id = NEW.joueur_id AND r.texte_id = NEW.texte_id;
  IF v_moment IS DISTINCT FROM 'jour' THEN
    RAISE EXCEPTION USING ERRCODE = 'EL062', MESSAGE = 'raison ecrite : seulement a un texte du jour (D-006)';
  END IF;
  IF v_xmin <> pg_current_xact_id()::xid AND raison_ecrite_point_de_sauvegarde(v_xmin) THEN
    RAISE EXCEPTION USING ERRCODE = 'EL071', MESSAGE = 'raison ecrite : sans point de sauvegarde (SAVEPOINT)';
  END IF;
  IF v_xmin <> pg_current_xact_id()::xid
     OR EXISTS (SELECT 1 FROM raison_ecrite_texte p WHERE p.joueur_id = NEW.joueur_id AND p.texte_id = NEW.texte_id)
     OR EXISTS (SELECT 1 FROM raison_ecrite e WHERE e.joueur_id = NEW.joueur_id AND e.texte_id = NEW.texte_id)
     OR EXISTS (SELECT 1 FROM raison_ecrite_retiree t WHERE t.joueur_id = NEW.joueur_id AND t.texte_id = NEW.texte_id) THEN
    RAISE EXCEPTION USING ERRCODE = 'EL063', MESSAGE = 'raison ecrite : avec sa reponse, dans la meme transaction (regle 7)';
  END IF;
  IF NOT EXISTS (SELECT 1 FROM regles_ecrite_acceptee a WHERE a.joueur_id = NEW.joueur_id
                  AND a.version = (SELECT max(g.version) FROM regles_ecrite g)) THEN
    RAISE EXCEPTION USING ERRCODE = 'EL064', MESSAGE = 'raison ecrite : regles d''ecriture pas acceptees, ou pas a jour';
  END IF;
  IF EXISTS (SELECT 1 FROM ecriture_suspendue s WHERE s.joueur_id = NEW.joueur_id
              AND s.jusqu_au > (instant_du_jeu() AT TIME ZONE 'Europe/Paris')::date) THEN
    RAISE EXCEPTION USING ERRCODE = 'EL065', MESSAGE = 'raison ecrite : ecriture suspendue';
  END IF;
  PERFORM set_config('elenchos.module', coalesce(ancien, ''), true);
  RETURN NEW;
END $$;
CREATE TRIGGER raison_ecrite_texte_avant_ecriture BEFORE INSERT OR UPDATE ON raison_ecrite_texte
  FOR EACH ROW EXECUTE FUNCTION raison_ecrite_texte_avant_ecriture();

-- La trace : jamais modifiée.
CREATE FUNCTION trace_ecrite_jamais_modifiee() RETURNS trigger LANGUAGE plpgsql AS $$
BEGIN
  RAISE EXCEPTION USING ERRCODE = 'EL066', MESSAGE = 'raison ecrite : la trace ne se modifie pas';
END $$;
CREATE TRIGGER trace_ecrite_jamais_modifiee BEFORE UPDATE ON trace_ecrite
  FOR EACH ROW EXECUTE FUNCTION trace_ecrite_jamais_modifiee();

-- Le journal : seule la marque de la suspension se pose, une fois, de vide à une date (le retrait, son rejeu).
CREATE FUNCTION retrait_ecrite_sens_unique() RETURNS trigger LANGUAGE plpgsql AS $$
BEGIN
  IF (NEW.joueur_id, NEW.texte_id, NEW.retiree_le, NEW.retiree_par) IS DISTINCT FROM (OLD.joueur_id, OLD.texte_id, OLD.retiree_le, OLD.retiree_par)
     OR (OLD.suspension_le IS NOT NULL AND NEW.suspension_le IS DISTINCT FROM OLD.suspension_le)
     OR (NEW.suspension_le IS NOT NULL AND (NEW.suspension_le < NEW.retiree_le OR NEW.retiree_par <> 'lecteur')) THEN
    RAISE EXCEPTION USING ERRCODE = 'EL061', MESSAGE = 'raison ecrite : sens unique';
  END IF;
  RETURN NEW;
END $$;
CREATE TRIGGER retrait_ecrite_sens_unique BEFORE UPDATE ON retrait_ecrite
  FOR EACH ROW EXECUTE FUNCTION retrait_ecrite_sens_unique();

-- ---------------------------------------------------------------------------------------------------------------
-- 3. L'écriture : la phrase, puis, si elle a sa ligne de trace, la marque et la ligne, sous le module du jeu, au nom du
-- joueur déclaré, dans la transaction de sa réponse (les déclencheurs le vérifient). Toute phrase écrite ici est celle
-- d'une vraie personne, relecteur compris. La ligne de trace s'écrit si l'auteur est, à cet instant, membre d'au moins
-- un cercle qui n'est pas de démonstration, et si la réponse n'est pas en retard ; sinon la phrase est écrite
-- `jamais_montree`, sans marque ni ligne : aucun proche ne la lira, et sa réponse compte comme une réponse sans phrase
-- (D-158 point 2 ; D-161 point 1 ; D-167 ; D-169 point 2). Un cercle rejoint dans une transaction concurrente ne
-- change rien : la phrase reste sans trace, donc cachée. Le serveur tire et chiffre toujours `p_numero` et `p_trace` ;
-- la base les ignore quand la ligne n'est pas due. Rend vrai.
CREATE FUNCTION cloison_ecrire_raison(p_texte text, p_regles smallint, p_chiffre bytea, p_numero uuid, p_trace bytea)
RETURNS boolean LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path FROM CURRENT AS $$
DECLARE ancien text := current_setting('elenchos.module', true); v_moi uuid := joueur_courant(); v_tracee boolean;
BEGIN
  IF raison_ecrite_appelant() <> 'jeu' OR v_moi IS NULL THEN
    RAISE EXCEPTION USING ERRCODE = 'EL068', MESSAGE = 'raison ecrite : sous le module du jeu, au nom du joueur';
  END IF;
  IF octet_length(p_chiffre) IS DISTINCT FROM 351 OR (p_trace IS NOT NULL AND octet_length(p_trace) <> 69) THEN
    RAISE EXCEPTION USING ERRCODE = 'EL070', MESSAGE = 'raison ecrite : chiffre de mauvaise longueur';
  END IF;
  PERFORM set_config('elenchos.module', 'cloison', true);
  -- La version montrée à l'écran est la dernière : la phrase n'a pas de colonne pour la dire, la marque si.
  IF p_regles IS DISTINCT FROM (SELECT max(g.version) FROM regles_ecrite g) THEN
    RAISE EXCEPTION USING ERRCODE = 'EL064', MESSAGE = 'raison ecrite : regles d''ecriture pas acceptees, ou pas a jour';
  END IF;
  SELECT NOT r.en_retard AND EXISTS (SELECT 1 FROM membre m WHERE m.joueur_id = v_moi
           AND NOT EXISTS (SELECT 1 FROM demonstration_cercle d WHERE d.cercle_id = m.cercle_id))
    INTO v_tracee FROM reponse r WHERE r.joueur_id = v_moi AND r.texte_id = p_texte;
  v_tracee := coalesce(v_tracee, false);
  INSERT INTO raison_ecrite_texte (joueur_id, texte_id, chiffre, jamais_montree) VALUES (v_moi, p_texte, p_chiffre, NOT v_tracee);
  IF v_tracee THEN
    INSERT INTO raison_ecrite (joueur_id, texte_id, regles_version) VALUES (v_moi, p_texte, p_regles);
    IF p_numero IS NULL OR p_trace IS NULL THEN
      RAISE EXCEPTION USING ERRCODE = 'EL069', MESSAGE = 'raison ecrite : la trace manque';
    END IF;
    INSERT INTO trace_ecrite (numero, jour, chiffre)
      VALUES (p_numero, (instant_du_jeu() AT TIME ZONE 'Europe/Paris')::date, p_trace);
  END IF;
  PERFORM set_config('elenchos.module', coalesce(ancien, ''), true);
  RETURN true;
END $$;

-- ---------------------------------------------------------------------------------------------------------------
-- 6. Le retrait, en deux portes et un cœur.

-- Le cœur, appelé seulement par les deux portes, qui ont déjà pris la clé « ecrite: » de l'auteur, vérifié la phrase
-- (et, pour « Signaler », la marque), et posé le module interne juste avant l'appel : tout autre appelant est refusé
-- (EL068), en mode « repli » comme en mode « roles », où personne n'a le droit de l'exécuter. Le jour du retrait ne
-- recule jamais pour un auteur : sous sa clé, c'est le plus tardif d'aujourd'hui et de son dernier retrait (deux
-- signalements autour de minuit peuvent passer dans le désordre ; sans cela, la suspension daterait une ligne d'avant
-- elle). Dans l'ordre : la ligne au journal d'abord (sa clé étrangère prend en partage la ligne de l'auteur, avant sa
-- phrase : l'ordre de « Tout effacer ») ; la phrase effacée, sans être lue ; son retrait ; pour « Effacer ma phrase »
-- avant la révélation, la marque le dit (s'il y en a une) ; puis, pour un retrait sur signalement d'un vrai joueur, le
-- total de l'année, le compte et la suspension. Un journal divergent (une ligne déjà là, ou un retrait déjà là, quelle
-- que soit son origine, alors que la phrase est encore là) ne bloque rien (D-169 point 4, en tête) : la ligne n'est
-- pas réécrite, la phrase part quand même, le retrait s'écrit s'il manque, et le cœur passe le compte et la
-- suspension ; il écrit le motif. Rend faux si l'auteur vient d'être effacé (rien n'est écrit).
CREATE FUNCTION cloison_retrait_de_phrase(p_auteur uuid, p_texte text, p_par text, p_seuil integer,
  p_fenetre integer, p_suspension integer) RETURNS boolean
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path FROM CURRENT AS $$
DECLARE ancien text := current_setting('elenchos.module', true); v_aujourdhui date; v_n integer; v_nouvelle integer;
  v_divergent boolean; v_vrai boolean := NOT EXISTS (SELECT 1 FROM demonstration_joueur d WHERE d.joueur_id = p_auteur);
BEGIN
  IF coalesce(ancien, '') <> 'cloison' OR p_par IS NULL
     OR p_par NOT IN ('lecteur', 'auteur_avant_revelation', 'auteur_apres_revelation') THEN
    RAISE EXCEPTION USING ERRCODE = 'EL068', MESSAGE = 'raison ecrite : le retrait passe par Signaler ou Effacer ma phrase';
  END IF;
  SELECT greatest((instant_du_jeu() AT TIME ZONE 'Europe/Paris')::date, max(t.retiree_le)) INTO v_aujourdhui
    FROM retrait_ecrite t WHERE t.joueur_id = p_auteur;
  -- La phrase est encore là (les portes l'ont vérifié) : une ligne au journal, ou un retrait, déjà là pour elle, quelle
  -- que soit son origine, dit le contraire. Les comptes sont douteux (revue 4, D1).
  v_divergent := EXISTS (SELECT 1 FROM retrait_ecrite t WHERE t.joueur_id = p_auteur AND t.texte_id = p_texte)
              OR EXISTS (SELECT 1 FROM raison_ecrite_retiree t WHERE t.joueur_id = p_auteur AND t.texte_id = p_texte);
  BEGIN
    INSERT INTO retrait_ecrite (joueur_id, texte_id, retiree_le, retiree_par) VALUES (p_auteur, p_texte, v_aujourdhui, p_par)
      ON CONFLICT (joueur_id, texte_id) DO NOTHING;
    GET DIAGNOSTICS v_nouvelle = ROW_COUNT;
  EXCEPTION WHEN foreign_key_violation THEN
    RETURN false;
  END;
  DELETE FROM raison_ecrite_texte p WHERE p.joueur_id = p_auteur AND p.texte_id = p_texte;
  -- Sans ligne nouvelle au journal, rien n'a pris la ligne de l'auteur en partage : un « Tout effacer » simultané peut
  -- emporter sa réponse ; sa clé étrangère est attrapée.
  BEGIN
    INSERT INTO raison_ecrite_retiree (joueur_id, texte_id, retiree_le, retiree_par, retrait_vu)
      VALUES (p_auteur, p_texte, v_aujourdhui, p_par, p_par <> 'lecteur') ON CONFLICT (joueur_id, texte_id) DO NOTHING;
  EXCEPTION WHEN foreign_key_violation THEN
    RETURN false;
  END;
  IF p_par = 'auteur_avant_revelation' THEN
    UPDATE raison_ecrite e SET effacee_avant_revelation = true
     WHERE e.joueur_id = p_auteur AND e.texte_id = p_texte AND NOT e.effacee_avant_revelation;
  END IF;
  IF v_divergent THEN
    PERFORM raison_ecrite_au_total('journal_divergent', v_aujourdhui);
    RAISE WARNING USING ERRCODE = 'EL072', MESSAGE = 'raison ecrite : journal des retraits divergent, phrase retiree quand meme';
  END IF;
  IF p_par = 'lecteur' AND v_vrai THEN
    IF v_nouvelle > 0 OR v_divergent THEN PERFORM raison_ecrite_au_total('retrait_sur_signalement', v_aujourdhui); END IF;
    IF NOT v_divergent THEN
      -- Une ligne « un lecteur » ne compte que si le retrait de sa phrase dit la même chose, le même jour : une ligne
      -- d'une autre origine, trouvée sur un journal divergent, ne compte jamais (D-169 point 4 ; revue 4, D5).
      SELECT count(*) INTO v_n FROM retrait_ecrite t
       WHERE t.joueur_id = p_auteur AND t.retiree_par = 'lecteur' AND t.suspension_le IS NULL AND t.retiree_le > v_aujourdhui - p_fenetre
         AND EXISTS (SELECT 1 FROM raison_ecrite_retiree r WHERE r.joueur_id = t.joueur_id AND r.texte_id = t.texte_id
                      AND r.retiree_par = 'lecteur' AND r.retiree_le = t.retiree_le);
      IF v_n >= p_seuil THEN
        UPDATE retrait_ecrite t SET suspension_le = v_aujourdhui
         WHERE t.joueur_id = p_auteur AND t.retiree_par = 'lecteur' AND t.suspension_le IS NULL AND t.retiree_le > v_aujourdhui - p_fenetre
           AND EXISTS (SELECT 1 FROM raison_ecrite_retiree r WHERE r.joueur_id = t.joueur_id AND r.texte_id = t.texte_id
                        AND r.retiree_par = 'lecteur' AND r.retiree_le = t.retiree_le);
        INSERT INTO ecriture_suspendue (joueur_id, jusqu_au) VALUES (p_auteur, v_aujourdhui + p_suspension)
          ON CONFLICT (joueur_id) DO UPDATE SET jusqu_au = greatest(ecriture_suspendue.jusqu_au, EXCLUDED.jusqu_au);
        PERFORM raison_ecrite_au_total('suspension', v_aujourdhui);
      END IF;
    END IF;
  END IF;
  RETURN true;
END $$;

-- Les bornes des trois réglages des retraits (raison-ecrite.ts, `BORNES_DES_RETRAITS`, les mêmes).
CREATE FUNCTION raison_ecrite_reglages_lisibles(p_seuil integer, p_fenetre integer, p_suspension integer) RETURNS boolean
LANGUAGE sql IMMUTABLE AS $$
  SELECT coalesce(p_seuil BETWEEN 1 AND 20 AND p_fenetre BETWEEN 1 AND 3650 AND p_suspension BETWEEN 1 AND 365, false)
$$;

-- La porte de « Signaler » (D-142 point 6) : sous le module du jeu, au nom du joueur déclaré, qui devine cette carte.
-- Elle ne lit que ce qu'il voit, sous la règle du module du jeu, posée ici (le propriétaire y est soumis) : la carte
-- d'une de ses manches (le cloisonnement lui montre aussi celles des autres devineurs de ses cercles : d'où le contrôle
-- du devineur), dans la fenêtre de lecture (18h le jour J à 18h J+2), d'un auteur qu'il n'a pas masqué, l'affichage
-- allumé ; puis, sous la clé de l'auteur, la marque, et sa phrase. Seul le retrait de la phrase, que le lecteur ne voit
-- pas, se lit sous le module interne. Rend `retiree`, `deja_retiree` (la même confirmation à l'écran, D-154 point 3)
-- ou `introuvable`. Rejouée, elle n'a pas d'effet : deux signalements simultanés font un seul retrait. Elle ne garde
-- pas qui a signalé.
CREATE FUNCTION cloison_retirer_ecrite(p_carte uuid, p_seuil integer, p_fenetre integer, p_suspension integer) RETURNS text
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path FROM CURRENT AS $$
DECLARE ancien text := current_setting('elenchos.module', true); v_moi uuid := joueur_courant();
  v_auteur uuid; v_texte text; v_jour date; v_marque boolean; v_retiree boolean; v_r text;
BEGIN
  IF NOT raison_ecrite_reglages_lisibles(p_seuil, p_fenetre, p_suspension) THEN
    RAISE EXCEPTION USING ERRCODE = 'EL067', MESSAGE = 'raison ecrite : reglage des retraits hors bornes';
  END IF;
  IF raison_ecrite_appelant() <> 'jeu' OR v_moi IS NULL THEN RETURN 'introuvable'; END IF;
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
    SELECT true INTO v_marque FROM raison_ecrite e WHERE e.joueur_id = v_auteur AND e.texte_id = v_texte;
    PERFORM set_config('elenchos.module', 'cloison', true);
    v_retiree := EXISTS (SELECT 1 FROM raison_ecrite_retiree t WHERE t.joueur_id = v_auteur AND t.texte_id = v_texte);
    PERFORM set_config('elenchos.module', 'jeu', true);
    -- La phrase d'abord, telle que la règle de lecture la lui montre (sans la lire) : absente, en retard, hors fenêtre.
    -- Si elle est là, elle part, même si un retrait existe déjà (le cœur y voit un journal divergent ; revue 4, D1).
    IF v_marque IS NULL THEN
      v_r := 'introuvable';
    ELSIF NOT EXISTS (SELECT 1 FROM raison_ecrite_texte p WHERE p.joueur_id = v_auteur AND p.texte_id = v_texte) THEN
      v_r := CASE WHEN v_retiree THEN 'deja_retiree' ELSE 'introuvable' END;
    ELSE
      PERFORM set_config('elenchos.module', 'cloison', true);
      v_r := CASE WHEN cloison_retrait_de_phrase(v_auteur, v_texte, 'lecteur', p_seuil, p_fenetre, p_suspension)
                  THEN 'retiree' ELSE 'introuvable' END;
    END IF;
  END IF;
  PERFORM set_config('elenchos.module', coalesce(ancien, ''), true);
  RETURN v_r;
END $$;

-- La porte de « Effacer ma phrase » (D-158 point 5) : sous le module du jeu, l'auteur déclaré, sa phrase à ce texte, à
-- toute heure. Même effet qu'un retrait pour l'affichage, même journal pour la restauration, sans compter vers la
-- suspension ni donner d'annonce. Elle lit la réponse et la phrase, jamais la marque : une phrase jamais montrée n'en
-- a pas, et s'efface de même (D-169 point 2). Son retrait dit que c'est lui, et si c'était avant la révélation (18h le
-- lendemain du texte) ; la marque, s'il y en a une, le dit aussi dans ce cas. Le retrait reste : il n'écrit pas d'autre
-- phrase pour ce texte. Rend `effacee`, `deja_retiree` ou `introuvable`.
CREATE FUNCTION cloison_effacer_ma_phrase(p_texte text) RETURNS text
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path FROM CURRENT AS $$
DECLARE ancien text := current_setting('elenchos.module', true); v_moi uuid := joueur_courant();
  v_jour date; v_retiree boolean; v_r text;
BEGIN
  IF raison_ecrite_appelant() <> 'jeu' OR v_moi IS NULL THEN RETURN 'introuvable'; END IF;
  PERFORM set_config('elenchos.module', 'jeu', true);
  PERFORM pg_advisory_xact_lock(hashtextextended('ecrite:' || v_moi::text, 0));
  SELECT c.jour, EXISTS (SELECT 1 FROM raison_ecrite_retiree t WHERE t.joueur_id = r.joueur_id AND t.texte_id = r.texte_id)
    INTO v_jour, v_retiree
    FROM reponse r JOIN calendrier c ON c.texte_id = r.texte_id
   WHERE r.joueur_id = v_moi AND r.texte_id = p_texte AND r.moment = 'jour';
  -- La phrase d'abord : si elle est là, elle part, même si un retrait existe déjà (revue 4, D1).
  IF v_jour IS NULL THEN
    v_r := 'introuvable';
  ELSIF NOT EXISTS (SELECT 1 FROM raison_ecrite_texte p WHERE p.joueur_id = v_moi AND p.texte_id = p_texte) THEN
    v_r := CASE WHEN v_retiree THEN 'deja_retiree' ELSE 'introuvable' END;
  ELSE
    PERFORM set_config('elenchos.module', 'cloison', true);
    v_r := CASE WHEN cloison_retrait_de_phrase(v_moi, p_texte,
                  CASE WHEN instant_du_jeu() < fin_du_jour_de_jeu(v_jour + 1) THEN 'auteur_avant_revelation' ELSE 'auteur_apres_revelation' END,
                  NULL, NULL, NULL)
                THEN 'effacee' ELSE 'introuvable' END;
  END IF;
  PERFORM set_config('elenchos.module', coalesce(ancien, ''), true);
  RETURN v_r;
END $$;

-- ---------------------------------------------------------------------------------------------------------------
-- 7. Le rejeu d'une ligne du journal des retraits, après une restauration (raison-ecrite.ts,
-- `rejouerLesRetraits`), sous le module du ménage. À sens unique, et seulement là où la copie a la réponse (la phrase et
-- son retrait y tiennent, avec ou sans marque) : la ligne remise avec ses dates d'origine (ou sa marque de suspension
-- posée), la phrase effacée, son retrait écrit (et, pour « Effacer ma phrase », l'annonce vue ; avant la révélation, la
-- marque, s'il y en a une, le dit), la suspension remise si elle court encore (`p_suspension` : la durée réglée, en
-- jours), le total de l'année pour ce qu'il refait. Rien pour un joueur effacé, ni pour une réponse que la copie n'a
-- pas : sa ligne ne revient pas sans elle. Une ligne déjà là, ou un retrait, qui dit un autre `retiree_par` ou un
-- autre jour (D-169 point 5 ; revue 4, D2) : comme au cœur, la phrase part, la ligne et le retrait s'écrivent s'ils
-- manquent (avec la marque d'un effacement avant la révélation), et rien d'autre : une ligne déjà là et la suspension
-- ne changent pas (le doute profite à l'auteur) ; le total de l'année compte le motif si quelque chose a changé.
-- Rend `refait` si quelque chose a changé, `inchange`, ou `divergent`.
CREATE FUNCTION cloison_rejouer_retrait(p_joueur uuid, p_texte text, p_retiree_le date, p_suspension_le date,
  p_par text, p_suspension integer) RETURNS text
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path FROM CURRENT AS $$
DECLARE ancien text := current_setting('elenchos.module', true);
  v_aujourdhui date := (instant_du_jeu() AT TIME ZONE 'Europe/Paris')::date; n integer; fait boolean := false;
  v_nouvelle boolean; v_vrai boolean := NOT EXISTS (SELECT 1 FROM demonstration_joueur d WHERE d.joueur_id = p_joueur);
  v_r text := 'inchange';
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
  END IF;
  IF EXISTS (SELECT 1 FROM reponse r WHERE r.joueur_id = p_joueur AND r.texte_id = p_texte) THEN
    -- Divergente : une ligne ou un retrait de la base qui dit une autre origine, ou un autre jour, ou une ligne déjà
    -- marquée d'une autre suspension (revue 4, D2). Sans cela, la marque d'une suspension d'avant le jour de la ligne
    -- serait refusée, et tout le rejeu avec elle.
    IF EXISTS (SELECT 1 FROM retrait_ecrite t WHERE t.joueur_id = p_joueur AND t.texte_id = p_texte
                AND (t.retiree_par <> p_par OR t.retiree_le <> p_retiree_le OR t.suspension_le <> p_suspension_le))
       OR EXISTS (SELECT 1 FROM raison_ecrite_retiree t WHERE t.joueur_id = p_joueur AND t.texte_id = p_texte
                   AND (t.retiree_par <> p_par OR t.retiree_le <> p_retiree_le)) THEN
      -- Comme le cœur (revue 4, D4) : la phrase part, la ligne et le retrait s'écrivent s'ils manquent (l'auteur voit
      -- pourquoi sa phrase manque), et la marque le dit pour un effacement avant la révélation ; une ligne déjà là et
      -- la suspension ne changent pas.
      -- La ligne d'abord, si elle manque, comme le cœur : elle contredit le retrait déjà là, et ne compte donc jamais.
      INSERT INTO retrait_ecrite (joueur_id, texte_id, retiree_le, retiree_par)
        VALUES (p_joueur, p_texte, p_retiree_le, p_par) ON CONFLICT (joueur_id, texte_id) DO NOTHING;
      GET DIAGNOSTICS n = ROW_COUNT; fait := n > 0;
      DELETE FROM raison_ecrite_texte p WHERE p.joueur_id = p_joueur AND p.texte_id = p_texte;
      GET DIAGNOSTICS n = ROW_COUNT; fait := fait OR n > 0;
      INSERT INTO raison_ecrite_retiree (joueur_id, texte_id, retiree_le, retiree_par, retrait_vu)
        VALUES (p_joueur, p_texte, p_retiree_le, p_par, p_par <> 'lecteur') ON CONFLICT (joueur_id, texte_id) DO NOTHING;
      GET DIAGNOSTICS n = ROW_COUNT; v_nouvelle := n > 0; fait := fait OR n > 0;
      IF p_par = 'auteur_avant_revelation' THEN
        UPDATE raison_ecrite e SET effacee_avant_revelation = true
         WHERE e.joueur_id = p_joueur AND e.texte_id = p_texte AND NOT e.effacee_avant_revelation;
        GET DIAGNOSTICS n = ROW_COUNT; fait := fait OR n > 0;
      END IF;
      -- Les totaux dans l'ordre du cœur : le motif, puis le retrait.
      IF fait THEN PERFORM raison_ecrite_au_total('journal_divergent', v_aujourdhui); END IF;
      IF v_nouvelle AND p_par = 'lecteur' AND v_vrai THEN
        PERFORM raison_ecrite_au_total('retrait_sur_signalement', p_retiree_le);
      END IF;
      v_r := 'divergent';
    ELSE
      BEGIN
        INSERT INTO retrait_ecrite AS t (joueur_id, texte_id, retiree_le, suspension_le, retiree_par)
          VALUES (p_joueur, p_texte, p_retiree_le, p_suspension_le, p_par)
          ON CONFLICT (joueur_id, texte_id) DO UPDATE SET suspension_le = EXCLUDED.suspension_le
          WHERE t.suspension_le IS NULL AND EXCLUDED.suspension_le IS NOT NULL
          RETURNING t.xmax = 0 INTO v_nouvelle;
        GET DIAGNOSTICS n = ROW_COUNT; fait := n > 0;
      EXCEPTION WHEN foreign_key_violation THEN
        RAISE EXCEPTION USING ERRCODE = 'EL067', MESSAGE = 'raison ecrite : ligne du journal des retraits sans son joueur ou son texte';
      END;
      -- Le total de l'année : un retrait sur signalement dont la ligne revient, une suspension dont la première ligne
      -- reçoit sa marque.
      IF fait AND v_vrai THEN
        IF v_nouvelle AND p_par = 'lecteur' THEN PERFORM raison_ecrite_au_total('retrait_sur_signalement', p_retiree_le); END IF;
        IF p_suspension_le IS NOT NULL AND NOT EXISTS (SELECT 1 FROM retrait_ecrite t WHERE t.joueur_id = p_joueur
             AND t.texte_id <> p_texte AND t.suspension_le = p_suspension_le) THEN
          PERFORM raison_ecrite_au_total('suspension', p_suspension_le);
        END IF;
      END IF;
      DELETE FROM raison_ecrite_texte p WHERE p.joueur_id = p_joueur AND p.texte_id = p_texte;
      GET DIAGNOSTICS n = ROW_COUNT; fait := fait OR n > 0;
      INSERT INTO raison_ecrite_retiree (joueur_id, texte_id, retiree_le, retiree_par, retrait_vu)
        VALUES (p_joueur, p_texte, p_retiree_le, p_par, p_par <> 'lecteur') ON CONFLICT (joueur_id, texte_id) DO NOTHING;
      GET DIAGNOSTICS n = ROW_COUNT; fait := fait OR n > 0;
      IF p_par = 'auteur_avant_revelation' THEN
        UPDATE raison_ecrite e SET effacee_avant_revelation = true
         WHERE e.joueur_id = p_joueur AND e.texte_id = p_texte AND NOT e.effacee_avant_revelation;
        GET DIAGNOSTICS n = ROW_COUNT; fait := fait OR n > 0;
      END IF;
      IF p_suspension_le IS NOT NULL AND p_suspension_le + p_suspension > v_aujourdhui AND v_vrai THEN
        INSERT INTO ecriture_suspendue AS s (joueur_id, jusqu_au) VALUES (p_joueur, p_suspension_le + p_suspension)
          ON CONFLICT (joueur_id) DO UPDATE SET jusqu_au = EXCLUDED.jusqu_au WHERE s.jusqu_au < EXCLUDED.jusqu_au;
        GET DIAGNOSTICS n = ROW_COUNT; fait := fait OR n > 0;
      END IF;
      IF fait THEN v_r := 'refait'; END IF;
    END IF;
  END IF;
  PERFORM set_config('elenchos.module', coalesce(ancien, ''), true);
  RETURN v_r;
END $$;

-- 5, encore. Le rejeu des choix de blocage après une restauration (raison-ecrite.ts, `rejouerLesChoixEcrits`), sous le
-- module du ménage : un masque, ou l'affichage coupé, posé depuis la copie revient. Dans le seul sens qui protège,
-- comme les refus des choix (src/serveur/restauration.ts) : un masque levé depuis la copie revient avec elle, et le
-- joueur le lève de nouveau. Rien pour un joueur qui n'est plus là. Rend vrai si la ligne est remise.
CREATE FUNCTION cloison_rejouer_masque(p_joueur uuid, p_auteur uuid) RETURNS boolean
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path FROM CURRENT AS $$
DECLARE ancien text := current_setting('elenchos.module', true); n integer;
BEGIN
  IF raison_ecrite_appelant() <> 'menage' THEN
    RAISE EXCEPTION USING ERRCODE = 'EL068', MESSAGE = 'raison ecrite : le rejeu des choix se fait sous le module du menage';
  END IF;
  IF p_joueur IS NULL OR p_auteur IS NULL OR p_joueur = p_auteur THEN
    RAISE EXCEPTION USING ERRCODE = 'EL067', MESSAGE = 'raison ecrite : masque illisible';
  END IF;
  PERFORM set_config('elenchos.module', 'cloison', true);
  INSERT INTO ecrite_masquee (joueur_id, auteur_id)
    SELECT p_joueur, p_auteur WHERE EXISTS (SELECT 1 FROM joueur j WHERE j.id = p_joueur)
      AND EXISTS (SELECT 1 FROM joueur j WHERE j.id = p_auteur)
    ON CONFLICT DO NOTHING;
  GET DIAGNOSTICS n = ROW_COUNT;
  PERFORM set_config('elenchos.module', coalesce(ancien, ''), true);
  RETURN n > 0;
END $$;

CREATE FUNCTION cloison_rejouer_cache(p_joueur uuid) RETURNS boolean
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path FROM CURRENT AS $$
DECLARE ancien text := current_setting('elenchos.module', true); n integer;
BEGIN
  IF raison_ecrite_appelant() <> 'menage' THEN
    RAISE EXCEPTION USING ERRCODE = 'EL068', MESSAGE = 'raison ecrite : le rejeu des choix se fait sous le module du menage';
  END IF;
  PERFORM set_config('elenchos.module', 'cloison', true);
  INSERT INTO ecrites_cachees (joueur_id) SELECT p_joueur WHERE EXISTS (SELECT 1 FROM joueur j WHERE j.id = p_joueur)
    ON CONFLICT DO NOTHING;
  GET DIAGNOSTICS n = ROW_COUNT;
  PERFORM set_config('elenchos.module', coalesce(ancien, ''), true);
  RETURN n > 0;
END $$;

-- 4, encore. La purge de la trace, sous le module du ménage : les lignes de plus d'un an, et elles seules (la règle de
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

-- ---------------------------------------------------------------------------------------------------------------
-- 8. La phrase d'un joueur inventé du cercle de démonstration (D-154 point 7 ; plan, 2.9), sous le module du jeu, dans
-- la transaction de sa réponse (`demonstration_repondre`, migration 0009), au texte du jour : son acceptation des
-- règles, sa phrase et sa marque (elle se montre au relecteur), sans trace (personne n'a écrit). Rend vrai si la
-- phrase est nouvelle. Un joueur inventé n'est jamais suspendu (le cœur du retrait).
CREATE FUNCTION demonstration_ecrire(p_joueur uuid, p_texte text, p_chiffre bytea) RETURNS boolean
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path FROM CURRENT AS $$
DECLARE ancien text := current_setting('elenchos.module', true); v_version smallint; n boolean := false;
BEGIN
  IF raison_ecrite_appelant() <> 'jeu' THEN
    RAISE EXCEPTION USING ERRCODE = 'EL068', MESSAGE = 'raison ecrite : sous le module du jeu, au nom du joueur';
  END IF;
  IF octet_length(p_chiffre) IS DISTINCT FROM 351 THEN
    RAISE EXCEPTION USING ERRCODE = 'EL070', MESSAGE = 'raison ecrite : chiffre de mauvaise longueur';
  END IF;
  PERFORM set_config('elenchos.module', 'demonstration', true);
  v_version := (SELECT max(g.version) FROM regles_ecrite g);
  IF v_version IS NOT NULL AND EXISTS (SELECT 1 FROM demonstration_joueur d WHERE d.joueur_id = p_joueur)
     AND EXISTS (SELECT 1 FROM reponse r WHERE r.joueur_id = p_joueur AND r.texte_id = p_texte AND r.moment = 'jour'
                  AND r.xmin = pg_current_xact_id()::xid)
     AND NOT EXISTS (SELECT 1 FROM raison_ecrite e WHERE e.joueur_id = p_joueur AND e.texte_id = p_texte)
     AND NOT EXISTS (SELECT 1 FROM raison_ecrite_retiree t WHERE t.joueur_id = p_joueur AND t.texte_id = p_texte) THEN
    INSERT INTO regles_ecrite_acceptee (joueur_id, version, acceptee_le)
      VALUES (p_joueur, v_version, (instant_du_jeu() AT TIME ZONE 'Europe/Paris')::date) ON CONFLICT DO NOTHING;
    INSERT INTO raison_ecrite_texte (joueur_id, texte_id, chiffre, jamais_montree) VALUES (p_joueur, p_texte, p_chiffre, false);
    INSERT INTO raison_ecrite (joueur_id, texte_id, regles_version) VALUES (p_joueur, p_texte, v_version);
    n := true;
  END IF;
  PERFORM set_config('elenchos.module', coalesce(ancien, ''), true);
  RETURN n;
END $$;

REVOKE ALL ON FUNCTION raison_ecrite_appelant(), raison_ecrite_point_de_sauvegarde(xid), raison_ecrite_au_total(text, date),
  raison_ecrite_avant_ecriture(),
  raison_ecrite_retiree_sens_unique(), raison_ecrite_texte_avant_ecriture(), trace_ecrite_jamais_modifiee(),
  retrait_ecrite_sens_unique(), cloison_ecrire_raison(text, smallint, bytea, uuid, bytea),
  cloison_retrait_de_phrase(uuid, text, text, integer, integer, integer),
  raison_ecrite_reglages_lisibles(integer, integer, integer), cloison_retirer_ecrite(uuid, integer, integer, integer),
  cloison_effacer_ma_phrase(text), cloison_rejouer_retrait(uuid, text, date, date, text, integer),
  cloison_rejouer_masque(uuid, uuid), cloison_rejouer_cache(uuid), cloison_purger_les_traces(),
  demonstration_ecrire(uuid, text, bytea) FROM PUBLIC;

-- ---------------------------------------------------------------------------------------------------------------
-- Le cloisonnement. Les droits de chaque rôle disent ensuite quelles commandes (raison-ecrite.ts,
-- `droitsDeLaRaisonEcrite`). En ligne, le mode est « repli » (migration 0022) : seules ces règles tiennent ; ce que les
-- droits de colonne ajoutent en mode « roles » est dit à chaque table.

DO $$
DECLARE t text;
BEGIN
  FOREACH t IN ARRAY ARRAY['regles_ecrite', 'regles_ecrite_acceptee', 'raison_ecrite', 'raison_ecrite_retiree',
    'raison_ecrite_texte', 'trace_ecrite', 'ecrite_masquee', 'ecrites_cachees', 'ecriture_suspendue', 'retrait_ecrite',
    'total_retrait_ecrite']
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
-- quatre lecteurs », verrou 3 ; une marque cachée ressemblerait à « pas de marque »). Aucun module du jeu ne la change.
CREATE POLICY raison_ecrite_jeu_lecture ON raison_ecrite FOR SELECT USING (module_courant() = 'jeu' AND (
  joueur_id = joueur_courant()
  OR (ARRAY[joueur_id] <@ (SELECT cloison_mes_proches()) AND EXISTS (
    SELECT 1 FROM calendrier c WHERE c.texte_id = raison_ecrite.texte_id AND fin_du_jour_de_jeu(c.jour) <= instant_du_jeu()))));
CREATE POLICY raison_ecrite_lecture ON raison_ecrite FOR SELECT USING (module_courant() IN ('cloison', 'menage', 'demonstration'));
CREATE POLICY raison_ecrite_cloison_creation ON raison_ecrite FOR INSERT WITH CHECK (module_courant() IN ('cloison', 'demonstration'));
CREATE POLICY raison_ecrite_cloison_maj ON raison_ecrite FOR UPDATE
  USING (module_courant() = 'cloison') WITH CHECK (module_courant() = 'cloison');

-- Le retrait de la phrase : l'auteur seul, qui ne change que `retrait_vu` (droit de colonne en mode « roles » ; le
-- déclencheur dans les deux modes) ; écrit par le module interne ; lu par le ménage (ce qui reste d'un joueur).
CREATE POLICY raison_ecrite_retiree_jeu ON raison_ecrite_retiree FOR SELECT
  USING (module_courant() = 'jeu' AND joueur_id = joueur_courant());
CREATE POLICY raison_ecrite_retiree_jeu_vu ON raison_ecrite_retiree FOR UPDATE
  USING (module_courant() = 'jeu' AND joueur_id = joueur_courant()) WITH CHECK (module_courant() = 'jeu' AND joueur_id = joueur_courant());
CREATE POLICY raison_ecrite_retiree_cloison ON raison_ecrite_retiree FOR ALL
  USING (module_courant() = 'cloison') WITH CHECK (module_courant() = 'cloison');
CREATE POLICY raison_ecrite_retiree_menage ON raison_ecrite_retiree FOR SELECT USING (module_courant() = 'menage');

-- La phrase : l'auteur toujours ; un proche de 18h le jour du texte à 18h deux jours plus tard (le jour dans
-- `calendrier`, l'heure du jeu), pas pour une réponse en retard (D-154 point 6), jamais pour une phrase `jamais_montree`
-- (D-167), jamais si ce proche a masqué l'auteur ou coupé l'affichage (D-154 point 4). Le module interne et le ménage voient les lignes (compter, effacer). En mode
-- « roles », le ménage n'a de droit que sur les deux clés, jamais sur le chiffré, et n'efface pas (garde courte
-- éteinte) ; en mode « repli », la règle seule tient, et elle lui laisse lire et effacer la ligne.
CREATE POLICY raison_ecrite_texte_jeu_lecture ON raison_ecrite_texte FOR SELECT USING (module_courant() = 'jeu' AND (
  joueur_id = joueur_courant()
  OR (ARRAY[joueur_id] <@ (SELECT cloison_mes_proches()) AND NOT jamais_montree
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

-- La trace : aucun module du jeu ne la voit. Le module interne l'écrit (datée du jour) et ne voit, pour la purge, que
-- les lignes de plus d'un an. Le propriétaire la lit, sur demande de la justice ou d'une autorité que la loi désigne
-- seulement (D-161 point 1 ; page « Si la justice demande… »).
CREATE POLICY trace_ecrite_creation ON trace_ecrite FOR INSERT
  WITH CHECK (module_courant() = 'cloison' AND jour = (instant_du_jeu() AT TIME ZONE 'Europe/Paris')::date);
CREATE POLICY trace_ecrite_purge_lecture ON trace_ecrite FOR SELECT
  USING (module_courant() = 'cloison' AND jour <= ((instant_du_jeu() AT TIME ZONE 'Europe/Paris')::date - interval '1 year')::date);
CREATE POLICY trace_ecrite_purge ON trace_ecrite FOR DELETE
  USING (module_courant() = 'cloison' AND jour <= ((instant_du_jeu() AT TIME ZONE 'Europe/Paris')::date - interval '1 year')::date);
CREATE POLICY trace_ecrite_proprietaire ON trace_ecrite FOR SELECT USING (module_courant() = 'proprietaire');

-- Le masquage : celui qui masque, seulement ; il ne masque qu'un proche, jamais lui-même (refusé par la règle, avant la
-- contrainte, qui recopierait la ligne). Masquer deux fois : la route écrit « ON CONFLICT DO NOTHING » (la clé
-- recopierait les identifiants) ; de même pour l'affichage coupé et l'acceptation des règles. Le module interne les
-- remet après une restauration.
CREATE POLICY ecrite_masquee_jeu ON ecrite_masquee FOR SELECT USING (module_courant() = 'jeu' AND joueur_id = joueur_courant());
CREATE POLICY ecrite_masquee_jeu_creation ON ecrite_masquee FOR INSERT
  WITH CHECK (module_courant() = 'jeu' AND joueur_id = joueur_courant() AND auteur_id <> joueur_courant()
    AND ARRAY[auteur_id] <@ (SELECT cloison_mes_proches()));
CREATE POLICY ecrite_masquee_jeu_retrait ON ecrite_masquee FOR DELETE USING (module_courant() = 'jeu' AND joueur_id = joueur_courant());
CREATE POLICY ecrite_masquee_lecture ON ecrite_masquee FOR SELECT USING (module_courant() IN ('cloison', 'menage'));
CREATE POLICY ecrite_masquee_rejeu ON ecrite_masquee FOR INSERT WITH CHECK (module_courant() = 'cloison');

-- L'affichage coupé : le joueur lui-même ; le module interne, après une restauration.
CREATE POLICY ecrites_cachees_jeu ON ecrites_cachees FOR ALL
  USING (module_courant() = 'jeu' AND joueur_id = joueur_courant()) WITH CHECK (module_courant() = 'jeu' AND joueur_id = joueur_courant());
CREATE POLICY ecrites_cachees_lecture ON ecrites_cachees FOR SELECT USING (module_courant() IN ('cloison', 'menage'));
CREATE POLICY ecrites_cachees_rejeu ON ecrites_cachees FOR INSERT WITH CHECK (module_courant() = 'cloison');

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

-- Le total annuel : écrit par le module interne (le cœur du retrait, le rejeu) ; lu par le propriétaire, qui en tire le
-- total annuel et le motif d'un journal divergent.
CREATE POLICY total_retrait_ecrite_cloison ON total_retrait_ecrite FOR ALL
  USING (module_courant() = 'cloison') WITH CHECK (module_courant() = 'cloison');
CREATE POLICY total_retrait_ecrite_proprietaire ON total_retrait_ecrite FOR SELECT USING (module_courant() = 'proprietaire');
