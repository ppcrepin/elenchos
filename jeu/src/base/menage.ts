// Le ménage quotidien (P-31) : il tient chaque durée de la carte des données (carte.ts) en effaçant ce qui est échu.
// Juridique l'exige avant la première vraie invitation (relecture du schéma, 16 octobre 2026, correction 1) : sans lui,
// aucune durée promise par « Qui, durée, droits » n'est tenue (art. 5.1.e). Il tourne sous le rôle du ménage, en une
// transaction, avec l'heure du serveur déclarée (`elenchos.instant`, comme toute transaction du jeu). Le planificateur
// (src/serveur/planificateur.ts, étape 1, travail D) l'appelle chaque jour à 4 h, heure de Paris, ou dès que possible
// avant 17 h 30 s'il était arrêté, jamais entre 17 h 30 et 18 h 30 (P-31, proposé), par `menageDuJour` : une ligne de
// `tache_du_jour` (migration 0004), prise au début de la transaction, fait qu'il ne tourne jamais deux fois en même
// temps, ni deux fois le même jour. Il peut aussi être relancé à la main : une seconde passe à la même heure n'efface
// rien de plus.
//
// Ce qu'il efface, et pourquoi (la durée de la carte entre parenthèses) :
// - les joueurs provisoires créés il y a 7 jours ou plus, comme « Tout effacer » (DECISIONS-TECHNIQUES, partie 3 ;
//   N6, N15 : « effacées au bout de 7 jours »), avec leur ligne au journal des effacements (P-32) ;
// - les liens échus jamais servis, et les liens de créateur échus (servis ou non) ; un lien d'invitation servi reste,
//   sans plus désigner personne s'il le faut (carte.ts, « invitation ») ;
// - les scores d'entrée, 7 jours après la liaison du lien (la base ne garde pas la date du compte, qui la suit de
//   peu) ;
// - les connexions en cours et les codes de retour échus ; les codes e-mail de plus de 24 heures ; les sessions
//   échues (avec leur abonnement au message) ;
// - « déjà vu » d'une révélation et la reprise de la révélation, au 18h qui suit la révélation ; la note « écran
//   Répondre affiché », à 18h10 le jour où le texte se ferme ;
// - les comptes de la semaine, au-delà de la semaine en cours et de la précédente ; les comptes d'attributions par
//   texte, au lundi 18h qui suit leur semaine, quand la surprise de la semaine est figée dans les titres (Juridique ;
//   arbitrage de l'équipe du 16 octobre 2026) ;
// - les envois du message de plus de 7 jours, par Apple et par les navigateurs (les totaux du jour sont déjà comptés,
//   D-066, point 4) ;
// - les verrous des joueurs distincts (apport_mesure) d'une période close ;
// - le défi en cours d'un compte (migration 0007), 7 jours après la liaison de son lien, comme ce que le lien laisse
//   lire (étape 2, travail 2-2) ;
// - le journal des départs (« Quitter », lot 7), 35 jours après le départ : la plus longue rotation des sauvegardes
//   écrite dans P-32 (30 jours, la copie chez Scaleway ; environ quatre semaines chez Scalingo), plus 5 jours. Si une
//   rotation s'allonge, ce nombre la suit ;
// - en dernier, un cercle resté sans aucun membre, avec son histoire (CONTRAT.md, 2.6 ; règle proposée, D-102,
//   point 3), sous le verrou du cercle, pris au début de la passe avec ceux des joueurs échus, avant toute écriture de
//   la passe (l'ordre des verrous du lot 3, src/base/effacement.ts) : il rattrape le second temps de « Quitter » ou de « Tout effacer », s'il a
//   échoué ou si le serveur s'est arrêté entre les deux (src/base/effacement.ts, `effacerLesCerclesVides`). Seulement
//   l'interrupteur des cercles vides allumé (effacement.ts, `EFFACER_LES_CERCLES_VIDES` : allumé avec la mise en ligne
//   de « Quitter », D-121 point 2). À part du reste, sous un point de reprise : s'il échoue, la passe garde tout le reste,
//   le journal le dit après la passe (« cercles vides non effaces »), et le ménage suivant réessaie (revue de code du
//   lot 7, second tour, note 5 : sinon, un cercle qui ne s'efface pas ferait échouer toute la passe, chaque jour).
//   S'il réussit, le journal en donne le nombre, sur sa ligne (« cercles vides effaces »).
//
// Ce qu'il ne fait pas : l'effacement après 12 mois d'inactivité (D-045, point 1 ; P-30) et la rotation du journal des
// effacements (P-32) : à construire avant la première échéance, douze mois après le premier compte (D-077, point 7, à
// ratifier ; D-075), dates dans docs/etape-6/sortie/echeances.md.

import type pg from 'pg';
import { partiesParis } from '../serveur/horloge.ts';
import { typeErreur, type Journal } from '../serveur/journal.ts';
import { cerclesDe, cerclesSansMembre, cerclesVidesEffaces, effacerJoueurs, effacerLesCerclesVides, verrouillerLesCercles } from './effacement.ts';

export type BilanMenage = {
  provisoires: number; liens: number; scores: number; connexions: number; codesRetour: number; codesEmail: number;
  sessions: number; revelationsVues: number; reprises: number; repondreOuvert: number; comptesSemaine: number;
  comptesTexte: number; envois: number; verrous: number; defis: number; departs: number; cerclesVides: number;
};

/** Le dimanche qui clôt la semaine d'un jour de jeu, en SQL (règle 12 : « semaine » = le dimanche qui la clôt). */
const DIMANCHE = (d: string) => `(${d} + ((7 - extract(isodow FROM ${d})::int) % 7))`;

/** Les effacements d'échéance, chacun une requête sans valeur venue de l'extérieur : l'heure est celle déclarée. */
const ECHEANCES: [Exclude<keyof BilanMenage, 'provisoires' | 'cerclesVides'>, string][] = [
  ['liens', `DELETE FROM invitation WHERE expire_le <= instant_du_jeu() AND (lie_le IS NULL OR sorte = 'createur')`],
  ['scores', `UPDATE invitation SET score_entree = NULL
               WHERE score_entree IS NOT NULL AND lie_le <= instant_du_jeu() - interval '7 days'`],
  ['connexions', 'DELETE FROM connexion_en_cours WHERE expire_le <= instant_du_jeu()'],
  ['codesRetour', 'DELETE FROM code_retour WHERE expire_le <= instant_du_jeu()'],
  ['codesEmail', `DELETE FROM code_email WHERE cree_le <= instant_du_jeu() - interval '24 hours'`],
  ['sessions', 'DELETE FROM session WHERE expire_le <= instant_du_jeu()'],
  // `jour` est le jour de jeu de la manche révélée : révélée à 18h à sa fin, gardée jusqu'au 18h suivant.
  ['revelationsVues', `DELETE FROM vu WHERE objet = 'revelation' AND fin_du_jour_de_jeu(jour + 1) <= instant_du_jeu()`],
  ['reprises', 'DELETE FROM reprise_revelation WHERE fin_du_jour_de_jeu(jour + 1) <= instant_du_jeu()'],
  ['repondreOuvert', `DELETE FROM repondre_ouvert r USING calendrier c
                       WHERE c.texte_id = r.texte_id AND fin_du_jour_de_jeu(c.jour) + interval '10 minutes' <= instant_du_jeu()`],
  // Gardés : la semaine en cours et la précédente. Une ligne part quand la semaine qui suit la sienne est finie.
  ['comptesSemaine', 'DELETE FROM compte_semaine WHERE fin_du_jour_de_jeu(semaine + 7) <= instant_du_jeu()'],
  // Gardés jusqu'au lundi 18h qui suit la semaine où le texte se devine (calendrier.jour + 1) : le dimanche 18h, les
  // titres et la surprise de la semaine tombent, et s'écrivent à leur première lecture (R6). Le calcul des titres doit
  // donc se faire avant le lundi 18h, même si personne n'ouvre le jeu : à garantir par le serveur de l'étape 2.
  ['comptesTexte', `DELETE FROM compte_texte_cercle t USING calendrier c
                     WHERE c.texte_id = t.texte_id AND fin_du_jour_de_jeu(${DIMANCHE('(c.jour + 1)')} + 1) <= instant_du_jeu()`],
  // Ceux d'Apple et ceux des navigateurs (la porte web, migration 0012), comptés ensemble.
  ['envois', `WITH apple AS (DELETE FROM envoi WHERE envoye_a <= instant_du_jeu() - interval '7 days' RETURNING 1),
                   web AS (DELETE FROM envoi_web WHERE envoye_a <= instant_du_jeu() - interval '7 days' RETURNING 1)
              SELECT 1 FROM apple UNION ALL SELECT 1 FROM web`],
  ['verrous', 'DELETE FROM apport_mesure WHERE fin_du_jour_de_jeu(periode) <= instant_du_jeu()'],
  // Le défi d'un compte (règle 15) ne se lit que 7 jours après la liaison de son lien (migration 0002) : il part alors.
  ['defis', `DELETE FROM defi_en_cours d USING invitation i
              WHERE i.empreinte_jeton = d.empreinte_jeton AND i.lie_le <= instant_du_jeu() - interval '7 days'`],
  // Le jour du départ est un jour civil à Paris : la ligne part le 35e jour qui le suit.
  ['departs', `DELETE FROM depart WHERE parti_le <= (instant_du_jeu() AT TIME ZONE 'Europe/Paris')::date - 35`],
];

/** Le travail d'une passe, dans une transaction déjà ouverte, l'instant déjà déclaré. `pannes` reçoit le type de
 *  l'erreur de l'effacement des cercles vides, s'il a échoué : le journal ne l'écrit qu'après la passe validée. */
async function passe(client: pg.ClientBase, instant: Date, pannes: string[]): Promise<BilanMenage> {
  const echus = (await client.query<{ id: string }>(
    `SELECT id FROM joueur WHERE etat = 'provisoire' AND cree_le <= instant_du_jeu() - interval '7 days'`)).rows.map((l) => l.id);
  // L'ordre des verrous (lot 3 ; « L'ORDRE DES VERROUS », effacement.ts) : les cercles que la passe peut faire partir,
  // ceux des joueurs échus et ceux restés sans membre, tous en ordre croissant, avant sa première écriture. Tenus
  // jusqu'à la fin de la passe ; un cercle resté vide n'a personne qui l'attende.
  // Les cercles des joueurs échus sont lus une fois, ici, et passés à `effacerJoueurs`, qui ne les relit ni ne les
  // reprend (revue de code du lot 7, second tour, constat 6) : aucun cercle n'est verrouillé après un plus grand.
  const vides = cerclesVidesEffaces() ? await cerclesSansMembre(client) : [];
  const desEchus = await cerclesDe(client, echus);
  await verrouillerLesCercles(client, [...desEchus, ...vides]);
  const { effaces } = await effacerJoueurs(client, echus, partiesParis(instant).dateISO, [], desEchus);
  const bilan = { provisoires: effaces.length } as BilanMenage;
  for (const [cle, sql] of ECHEANCES) bilan[cle] = (await client.query(sql)).rowCount ?? 0;
  // En dernier, ceux qui étaient vides au début de la passe : un cercle vidé depuis, son verrou pas encore pris, attend
  // le ménage suivant (ou le second temps de « Quitter », qui le prend lui-même).
  bilan.cerclesVides = 0;
  if (cerclesVidesEffaces()) {
    await client.query('SAVEPOINT cercles_vides');
    try {
      bilan.cerclesVides = await effacerLesCerclesVides(client, vides);
      await client.query('RELEASE SAVEPOINT cercles_vides');
    } catch (e) {
      await client.query('ROLLBACK TO SAVEPOINT cercles_vides');
      pannes.push(typeErreur(e));
    }
  }
  return bilan;
}

/** Trois nombres, jamais un identifiant : les joueurs provisoires effacés, les cercles restés vides effacés, puis
 *  tout le reste. Les cercles vides ont leur ligne (revue de code de l'intégration 3, partie 3, constat 1) : le premier
 *  passage après la mise en ligne efface pour de bon les cercles déjà vides, et le porteur doit pouvoir lire combien
 *  dans le journal. Interrupteur éteint, la ligne dit 0 ; si leur effacement a échoué, elle laisse la place à
 *  « cercles vides non effaces ». */
function journaliser(bilan: BilanMenage, pannes: readonly string[], journal?: Journal): void {
  journal?.ecrire({ evenement: 'menage', detail: 'provisoire efface', nombre: bilan.provisoires });
  for (const erreur of pannes) journal?.ecrire({ evenement: 'menage', detail: 'cercles vides non effaces', erreur });
  if (pannes.length === 0) journal?.ecrire({ evenement: 'menage', detail: 'cercles vides effaces', nombre: bilan.cerclesVides });
  journal?.ecrire({
    evenement: 'menage', detail: 'echeances effacees',
    nombre: ECHEANCES.reduce((n, [cle]) => n + bilan[cle], 0),
  });
}

/** Une transaction du module du ménage, l'instant déclaré. */
async function enTransactionMenage<T>(pool: pg.Pool, instant: Date, travail: (c: pg.PoolClient) => Promise<T>): Promise<T> {
  const client = await pool.connect();
  try {
    await client.query('BEGIN');
    await client.query("SELECT set_config('elenchos.instant', $1, true)", [instant.toISOString()]);
    const r = await travail(client);
    await client.query('COMMIT');
    return r;
  } catch (e) {
    await client.query('ROLLBACK').catch(() => undefined);
    throw e;
  } finally {
    client.release();
  }
}

/** Une passe du ménage. `pool` : le module du ménage. `instant` : l'heure de l'horloge du serveur (horloge.ts). */
export async function passerLeMenage(pool: pg.Pool, instant: Date, journal?: Journal): Promise<BilanMenage> {
  const pannes: string[] = [];
  const bilan = await enTransactionMenage(pool, instant, (c) => passe(c, instant, pannes));
  journaliser(bilan, pannes, journal);
  return bilan;
}

/** Le ménage du jour `jour` (« AAAA-MM-JJ », jour civil à Paris), une fois : la ligne de `tache_du_jour` est prise au
 *  début de la transaction. Un second appel le même jour, d'ici ou d'un autre serveur, attend que le premier finisse,
 *  puis rend null sans rien faire ; si le premier a échoué, sa ligne est partie avec lui, et le second fait le ménage.
 *  Les lignes de plus de 7 jours partent au passage. */
export async function menageDuJour(pool: pg.Pool, instant: Date, jour: string, journal?: Journal): Promise<BilanMenage | null> {
  const pannes: string[] = [];
  const bilan = await enTransactionMenage(pool, instant, async (c) => {
    const pris = await c.query(
      "INSERT INTO tache_du_jour (tache, jour) VALUES ('menage', $1) ON CONFLICT (tache, jour) DO NOTHING RETURNING jour", [jour]);
    if (pris.rowCount !== 1) return null;
    const b = await passe(c, instant, pannes);
    await c.query("DELETE FROM tache_du_jour WHERE jour < $1::date - 7", [jour]);
    return b;
  });
  if (bilan === null) journal?.ecrire({ evenement: 'menage', detail: 'menage deja passe' });
  else journaliser(bilan, pannes, journal);
  return bilan;
}
