// Les rôles des modules et leurs droits (P-22 ; DECISIONS-TECHNIQUES 1.6). En mode « roles » seulement.
//
// Cinq rôles sans mot de passe (NOLOGIN) : elenchos_jeu, elenchos_comptes, elenchos_envoi, elenchos_menage,
// elenchos_mesures. Aucun ne possède de table : les règles de cloisonnement s'appliquent à eux. Les connexions s'ouvrent
// au nom du propriétaire (l'adresse de Scalingo) et prennent le rôle de leur module dès l'ouverture (connexion.ts).
// Le propriétaire doit donc pouvoir créer ces rôles (CREATEROLE) : c'est ce qui reste à vérifier chez Scalingo. Sinon,
// le mode « repli » (LISEZMOI.md).
//
// DROITS est la seule source : la préparation l'applique, et un test compare les droits réels de la base à cette
// liste (un droit en trop fait échouer, P-22).

import type pg from 'pg';
import { MODULES, nomRole, type Module } from './connexion.ts';

/** Un droit sur une table ou une vue : « SELECT », « INSERT », « DELETE », « UPDATE », ou « UPDATE(col, col) ». */
export type Droit = string;

export type DroitsModule = {
  tables: Record<string, Droit[]>;
  fonctions: string[]; // signatures, ex. « compter_reponse(text, boolean) »
};

/** Les fonctions que les règles de cloisonnement appellent : tout rôle qui touche une table cloisonnée doit pouvoir
 *  les exécuter (PostgreSQL vérifie ce droit même pour une règle qui ne s'applique pas à lui). Elles ne rendent que ce
 *  qui concerne le joueur déclaré. */
const FONCTIONS_DES_REGLES = [
  'module_courant()', 'joueur_courant()', 'jeton_courant()', 'instant_du_jeu()', 'fin_du_jour_de_jeu(date)',
  'cloison_mes_cercles()', 'cloison_mes_membres()',
  'cloison_mes_proches()', 'cloison_mes_invitations()', 'cloison_cercles_invitation()', 'cloison_invitants_membres()',
  'cloison_invitants_joueurs()', 'cloison_reponses_offertes()', 'cloison_peut_entrer(uuid)',
];

export const DROITS: Record<Module, DroitsModule> = {
  jeu: {
    tables: {
      texte: ['SELECT'],
      calendrier: ['SELECT'],
      // Les versions remplacées d'un texte ouvert (la migration des versions) : les calculs datés les lisent
      // (badges.ts, `texteAu`).
      texte_version: ['SELECT'],
      carte_accord: ['SELECT'],
      joueur: ['SELECT', 'INSERT', 'UPDATE(pseudo, pseudo_comparaison)'],
      consentement: ['SELECT', 'INSERT'],
      cercle: ['SELECT', 'INSERT', 'UPDATE(intitule)'],
      membre: ['SELECT', 'INSERT', 'DELETE'],
      invitation: ['SELECT', 'INSERT', 'UPDATE(invite_joueur_id, lie_le, score_entree)'],
      // Le miroir (1.11, migration 0006) : créé à 0 par l'entrée de l'invité, avancé par le créateur ; il s'efface avec
      // le score du défi, par la base (déclencheur), jamais par le jeu.
      miroir: ['SELECT', 'INSERT', 'UPDATE(faits, trouves)'],
      // Le défi en cours (migration 0007, travail 2-2) : le sien seulement.
      defi_en_cours: ['SELECT', 'INSERT', 'UPDATE(faits)', 'DELETE'],
      // La marque des cercles de démonstration (migration 0009, travail 2-10) : de ses cercles seulement (l'écran Inviter).
      demonstration_cercle: ['SELECT'],
      reponse: ['SELECT', 'INSERT'],
      manche: ['SELECT', 'INSERT', 'UPDATE(validee, cercle_regarde)'],
      carte: ['SELECT', 'INSERT', 'UPDATE(visage_membre_id, pourquoi, passee, videe_par_depart, verdict)'],
      journee_cercle: ['SELECT', 'INSERT', 'UPDATE(eveille, titres_calcules)'],
      compte_semaine: ['SELECT', 'INSERT', 'UPDATE(points, raisons_trouvees, tentatives_subies, erreurs_subies, jours_avec_cartes, erreurs_faites, passes_faites, textes_repondus)'],
      compte_texte_cercle: ['SELECT', 'INSERT', 'UPDATE(attributions, fausses)'],
      titre: ['SELECT', 'INSERT'],
      // Les jours des badges rares (la migration des jours des badges ; badges.ts, `badgesDuJour`) : lus seulement.
      jour_des_badges: ['SELECT'],
      temperament: ['SELECT', 'INSERT', 'UPDATE(depuis)', 'DELETE'],
      // Une ligne par joueur, réécrite à chaque révélation du dimanche qu'il ouvre : les tensions que sa phrase de la
      // semaine lui a annoncées (nettes), et celles d'entre elles annoncées avant ce dimanche (nettes_avant, la
      // migration de la lecture d'avant ; règle 18, D-122).
      portrait_dimanche: ['SELECT', 'INSERT', 'UPDATE(jour, nettes, nettes_avant)'],
      vu: ['SELECT', 'INSERT'],
      // La marque de l'écran Répondre ; « consommée » une fois (sa date devient celle de la fermeture du texte) par la
      // durée de la raison ou par un refus après 18h, pour les compter une fois par joueur et par texte (2-6).
      repondre_ouvert: ['SELECT', 'INSERT', 'UPDATE(ouvert_le)'],
      reprise_revelation: ['SELECT', 'INSERT', 'UPDATE(etape)'],
      // Le jeton d'appareil se remplace sans effacer la ligne, ni donc l'envoi du soir qui la verrouille (routes.ts).
      // Le jeu n'efface jamais un abonnement : il part avec sa session ou son joueur (clé étrangère, au nom du
      // propriétaire de la table), ou par l'envoi et le ménage (revue de code de l'intégration du 24 décembre 2026,
      // constat 2).
      abonnement: ['SELECT', 'INSERT', 'UPDATE(jeton)'],
      // L'abonnement d'un navigateur (la porte web, migration 0012) : de même, il se remplace sans effacer la ligne.
      abonnement_web: ['SELECT', 'INSERT', 'UPDATE(jeton_web, cle_publique, cle_auth)'],
      message_coupe: ['SELECT', 'INSERT', 'DELETE'],
      mesures_refusees: ['SELECT', 'INSERT', 'DELETE'], // le refus des mesures, posé et retiré par le joueur (D-066)
      // Le journal des départs (la migration des départs, `…-departs.sql`, lot 7) : la ligne du partant, écrite au départ ;
      // relue seulement par son joueur, pour « Emporter mes données » (la règle de lecture ne montre que les siennes).
      depart: ['SELECT', 'INSERT'],
    },
    fonctions: [
      ...FONCTIONS_DES_REGLES,
      'compter_reponse(text, boolean)', 'ajouter_compteur(text, date)', 'ajouter_histogramme(date, smallint)',
      'ajouter_mesure(date, text, bigint, bigint)', 'oublier_scores(uuid)', 'cloison_ont_repondu(text)',
      'cloison_etat_lien(text)', // l'état d'un lien (migration 0007) : N12, N13, N15
      // Le compte (migration 0008, travail 2-3) : le cercle complet et le pseudo pris avant d'entrer ; la fusion d'un
      // joueur provisoire dans un compte retrouvé.
      'cloison_entree_du_lien(text, text)', 'cloison_reprendre_le_lien(uuid)',
      // « Emporter mes données » (migration 0010, travail 2-9) : ses verrous de mesure, sorte et période (P-36).
      'cloison_mes_verrous()',
      // « Emporter mes données », encore (migration du score du défi, lot 7) : le score de ses défis et l'heure de liaison,
      // tant qu'ils sont en base ; rien d'autre du lien.
      'cloison_mes_scores_de_defi()',
      // Le cercle de démonstration (migration 0009, travail 2-10) : sa naissance à la première réponse d'un lien de
      // relecture, les réponses de ses membres inventés, et ceux qui n'ont pas encore répondu au texte du jour.
      'demonstration_naitre(text, jsonb)', 'demonstration_repondre(uuid, text, text, bytea)', 'demonstration_a_repondre(text)',
    ],
  },
  comptes: {
    tables: {
      joueur: ['SELECT(id, etat)', 'UPDATE(etat)', 'DELETE'],
      identite: ['SELECT', 'INSERT', 'DELETE'],
      session: ['SELECT', 'INSERT', 'UPDATE(expire_le)', 'DELETE'],
      connexion_en_cours: ['SELECT', 'INSERT', 'DELETE'],
      code_retour: ['SELECT', 'INSERT', 'DELETE'],
      code_email: ['SELECT', 'INSERT', 'UPDATE(essais)', 'DELETE'],
      // La coupure en un geste (migration 0013 ; coupure.ts) : le serveur lit la seule ligne de l'état, et n'en change
      // que l'instant de la coupure. L'empreinte du lien ne se change que par le propriétaire (outils/lien-coupure.ts).
      coupure: ['SELECT', 'UPDATE(coupe_depuis)'],
    },
    fonctions: [...FONCTIONS_DES_REGLES],
  },
  envoi: {
    tables: {
      abonnement: ['SELECT', 'DELETE'],
      message_coupe: ['SELECT'],
      envoi: ['SELECT', 'INSERT', 'UPDATE(reponse_code, recu_a)'],
      // La porte web (migration 0012) : les mêmes droits, pour les navigateurs.
      abonnement_web: ['SELECT', 'DELETE'],
      envoi_web: ['SELECT', 'INSERT', 'UPDATE(reponse_code, recu_a)'],
    },
    // « message envoyé » et « message reçu », comptés au moment de l'envoi et de la réception (D-066, point 4). Le
    // message du soir, seulement à qui a un cercle (lot 7, migration des départs, partie 4), et pas à qui a vu la
    // nouvelle carte d'accord sans l'accepter (partie 5) : oui ou non, rien d'autre.
    fonctions: [...FONCTIONS_DES_REGLES, 'ajouter_compteur(text, date)', 'cloison_a_un_cercle(uuid)',
      'cloison_carte_refusee(uuid, timestamptz)'],
  },
  menage: {
    tables: {
      texte: ['SELECT'],
      calendrier: ['SELECT'],
      carte_accord: ['SELECT'],
      ...Object.fromEntries(['joueur', 'identite', 'session', 'connexion_en_cours', 'code_retour', 'code_email',
        'consentement', 'cercle', 'membre', 'miroir', 'defi_en_cours', 'reponse', 'manche', 'carte', 'journee_cercle', 'compte_semaine',
        'compte_texte_cercle', 'titre', 'temperament', 'portrait_dimanche', 'vu', 'repondre_ouvert',
        'reprise_revelation', 'abonnement', 'message_coupe', 'mesures_refusees', 'envoi', 'apport_mesure',
        'abonnement_web', 'envoi_web']
        .map((t) => [t, ['SELECT', 'DELETE']])),
      // Le score du défi, effacé à son terme ; l'heure de liaison, pour fermer comme servi un lien que la copie restaurée
      // a rouvert (src/serveur/restauration.ts, `rejouerLesLiens` ; lot 7). Ces droits vont dans les deux sens : un
      // déclencheur de la base les borne au seul sens permis, dans les deux modes (migration du sens unique des liens) :
      // l'heure, de vide au 1er janvier 1970 ; le score, vers vide ; rien d'autre. Le même déclencheur refuse au ménage
      // toute création d'un lien : ici, aucun droit ne la donne ; en mode « repli », il est le seul à la refuser.
      invitation: ['SELECT', 'DELETE', 'UPDATE(score_entree, lie_le)'],
      effacement: ['SELECT', 'INSERT', 'DELETE'],
      // Le journal des départs : effacé à son terme ou avec le joueur, remis après une restauration (lot 7).
      depart: ['SELECT', 'INSERT', 'DELETE'],
      // La tâche du jour : le ménage ne tourne qu'une fois par jour (migration 0004, menage.ts).
      tache_du_jour: ['SELECT', 'INSERT', 'DELETE'],
      // Les jours des badges rares : le planificateur note, après 18h, le jour dont ce serveur sert la révélation
      // (badges.ts, `creerNoteDuJourDesBadges`). Jamais changés ni effacés.
      jour_des_badges: ['SELECT', 'INSERT'],
      // Les cercles de démonstration (migration 0009, travail 2-10) : trouver les vrais joueurs à effacer au bout de
      // 30 jours ou à la fin d'une relecture ; le rangement efface ensuite le cercle et ses joueurs inventés.
      demonstration_cercle: ['SELECT'],
      demonstration_joueur: ['SELECT'],
      // La marque du relecteur (migration 0022) : le retrouver aussi après qu'il a quitté son cercle de démonstration.
      demonstration_relecteur: ['SELECT'],
    },
    fonctions: [...FONCTIONS_DES_REGLES],
  },
  mesures: {
    tables: {
      mesure_aucune: ['SELECT'],
      mesure_totaux: ['SELECT'],
      mesure_compteurs: ['SELECT'],
      mesure_histogramme: ['SELECT'],
    },
    // Les fonctions d'une vue s'exécutent avec les droits de qui la lit : la vue de « aucune » juge l'heure de la
    // révélation avec elles.
    fonctions: ['module_courant()', 'instant_du_jeu()', 'fin_du_jour_de_jeu(date)'],
  },
};

function identifiant(nom: string): string {
  if (!/^[a-z_][a-z0-9_]{0,62}$/.test(nom)) throw new Error('identifiant illisible');
  return `"${nom}"`;
}

/** Crée les rôles qui manquent et permet au propriétaire de les prendre (SET), sans hériter de leurs droits. */
export async function creerRoles(client: pg.ClientBase): Promise<void> {
  const version = Number((await client.query<{ v: string }>("SELECT current_setting('server_version_num') AS v")).rows[0]?.v);
  for (const module of MODULES) {
    const role = nomRole(module);
    const existe = await client.query('SELECT 1 FROM pg_roles WHERE rolname = $1', [role]);
    if (existe.rowCount === 0) await client.query(`CREATE ROLE ${identifiant(role)} NOLOGIN NOINHERIT`);
    // PostgreSQL 16 distingue « prendre le rôle » (SET) et « hériter de ses droits » (INHERIT) ; avant, l'appartenance
    // suffit. Le propriétaire n'hérite de rien : il a déjà tout sur ses tables.
    await client.query(version >= 160000
      ? `GRANT ${identifiant(role)} TO CURRENT_USER WITH SET TRUE, INHERIT FALSE`
      : `GRANT ${identifiant(role)} TO CURRENT_USER`);
  }
}

/** Retire tous les droits des rôles des modules sur le schéma courant, puis donne exactement ceux de DROITS.
 *  `liste` : DROITS, sauf dans un test qui imite un serveur plus ancien (tests/socle/quitter.test.ts). */
export async function appliquerDroits(client: pg.ClientBase, liste: Record<Module, DroitsModule> = DROITS): Promise<void> {
  const schema = (await client.query<{ s: string }>('SELECT current_schema() AS s')).rows[0]?.s;
  if (!schema) throw new Error('schéma courant introuvable');
  const roles = MODULES.map((m) => identifiant(nomRole(m))).join(', ');
  const s = identifiant(schema);
  await client.query(`REVOKE ALL ON ALL TABLES IN SCHEMA ${s} FROM PUBLIC, ${roles}`);
  await client.query(`REVOKE ALL ON ALL FUNCTIONS IN SCHEMA ${s} FROM PUBLIC, ${roles}`);
  await client.query(`REVOKE ALL ON SCHEMA ${s} FROM ${roles}`);
  // Les droits par colonne survivent à « REVOKE ALL ON ALL TABLES » : on les retire table par table.
  const colonnes = await client.query<{ table_name: string; column_name: string }>(
    `SELECT table_name, column_name FROM information_schema.columns WHERE table_schema = $1`, [schema]);
  const parTable = new Map<string, string[]>();
  for (const c of colonnes.rows) parTable.set(c.table_name, [...(parTable.get(c.table_name) ?? []), c.column_name]);
  for (const [table, cols] of parTable) {
    await client.query(`REVOKE ALL (${cols.map(identifiant).join(', ')}) ON ${identifiant(table)} FROM ${roles}`);
  }
  for (const module of MODULES) {
    const role = identifiant(nomRole(module));
    await client.query(`GRANT USAGE ON SCHEMA ${s} TO ${role}`);
    for (const [table, droits] of Object.entries(liste[module].tables)) {
      for (const droit of droits) {
        const m = /^(SELECT|INSERT|UPDATE|DELETE)(?:\(([a-z_, ]+)\))?$/.exec(droit);
        if (!m) throw new Error('droit illisible');
        const cols = m[2] ? `(${m[2].split(',').map((c) => identifiant(c.trim())).join(', ')})` : '';
        await client.query(`GRANT ${m[1]} ${cols} ON ${identifiant(table)} TO ${role}`);
      }
    }
    for (const f of liste[module].fonctions) {
      const m = /^([a-z_]+)\(([a-z, ]*)\)$/.exec(f);
      if (!m || !m[1]) throw new Error('fonction illisible');
      await client.query(`GRANT EXECUTE ON FUNCTION ${identifiant(m[1])}(${m[2] ?? ''}) TO ${role}`);
    }
  }
}
