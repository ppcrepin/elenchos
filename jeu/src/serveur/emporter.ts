// « Emporter mes données » (RGPD, articles 15 et 20 ; P-36 ; CONTRAT.md, 2.12 et partie 9, point 11). Étape 2, travail
// 2-9. Le serveur fait le fichier lui-même, sous la seule session du joueur : personne d'autre n'ouvre la base (P-42).
//
// Ce que le fichier contient : tout ce que la base garde sous son identifiant (la carte des données, src/base/carte.ts ;
// donnees.md, P-36) : son compte (pseudo, voie, date), ses accords, ses cercles et sa place, ses réponses (ouvertes avec
// la clé des réponses), ses devinettes, ses titres, ses tempéraments, les tensions que sa phrase de la semaine a déjà annoncées, son portrait recalculé (une
// donnée tirée de ses réponses : article 15 seulement), ses comptes de la semaine, les liens qu'il a envoyés, son défi en
// cours, ses « déjà vu », ses réglages (message, refus des mesures), ses appareils et leurs envois du message encore
// gardés, ses verrous de mesure encore gardés, ses départs encore au journal des départs (35 jours ; lot 7).
// Un départ s'écrit sans le numéro ni le nom du cercle (Juridique : le nom a pu disparaître, et dire si le cercle existe
// encore apprendrait le départ des autres), ni le numéro de la place quittée : son jour, et deux phrases qui disent ce
// que le journal garde (le cercle, la place ; Juridique, docs/etape-6/rapports/heure-du-depart-juridique.md).
//
// Ce qu'il ne contient jamais (P-36, P-27, P-26) :
// - rien d'un autre joueur : ni sa réponse, ni son pseudo, ni l'auteur d'une carte. Une devinette dit ce que le joueur a
//   fait (un visage posé, une raison devinée, passée) et, après 18h seulement, si c'était juste ; jamais sur qui. Un
//   « jumeau » s'y lit « juste », comme le compte la règle 11 (D-024) : le fichier ne dit pas qu'un proche avait la même
//   réponse ;
// - rien qui ne soit pas encore révélé : ni vote, ni auteur, ni verdict avant 18h ;
// - aucune empreinte, aucun identifiant de la base, aucun jeton : ce sont des outils de sécurité, sans sens pour le
//   joueur, et des clés pour qui volerait le fichier. Le fichier dit qu'ils existent (« une empreinte »), pas leur valeur.
// Les mots du fichier (clés et phrases d'en-tête) sont en français, pour qu'il soit lisible sans outil (article 12.1) ; la
// forme JSON le rend aussi lisible par une machine (article 20.1). Les instants sont en temps universel (ISO 8601).

import type pg from 'pg';
import { TENSIONS, type CodeTension, type FichierDonnees, type Voie } from '../contrat.ts';
import { ordreMoi, portrait, barre as barreDuPortrait } from '../regles/portrait.ts';
import type { Verdict } from '../regles/revelation.ts';
import type { Niveau, RangRaison, ReponseDatee, ReponseMoteur } from '../regles/types.ts';
import { dechiffrerPourquoi, dechiffrerReponse } from './crypto.ts';
import { dimancheDeLaSemaine, fermetureDuJour, jourDeJeu, partiesParis } from './horloge.ts';
import { typographier } from './phrases.ts';
import { apportDeLaManche } from './routes/deviner.ts';
import { curseurAffiche } from './routes/entree.ts';
import { lireTextes, raisonsAffichees, texteMoteur } from './textes.ts';

/** Les cinq positions, avec les mots du jeu (contrat.ts, `Position`). */
export const POSITIONS = ['Très défavorable', 'Défavorable', 'Neutre', 'Favorable', 'Très favorable'] as const;
const VOIES: Record<Voie, string> = { apple: 'Apple', google: 'Google', email: 'Code par e-mail' };
const TITRES: Record<string, string> = {
  devin: 'Le Devin', mystere: 'Le Mystère', fidele: 'Le Fidèle', sans_faute: 'Le Sans-Faute', pas_de_cote: 'Le Pas de Côté',
};
const TEMPERAMENTS: Record<string, string> = { original: 'L’Original', pont: 'Le Pont', mesure: 'Le Mesuré', tranche: 'Le Tranché' };
/** Le verdict tel que le joueur le lit dans son fichier : « jumeau » compte « juste » (règle 11, D-024). */
const VERDICTS: Record<string, string> = {
  juste: 'juste', jumeau: 'juste', juste_et_raison: 'juste, et la raison trouvée', jumeau_et_raison: 'juste, et la raison trouvée',
  faux: 'faux', passe: 'passée',
};
// Un objet que cette version ne connaît pas s'écrit tel quel (`VUS[v.objet] ?? v.objet`) : le fichier d'un serveur plus
// ancien que la base ne bute jamais sur un objet ajouté depuis (ainsi `cercle_quitte`, ajouté par la migration de « Quitter »).
// `cercle_quitte` (lot 7, « Quitter un cercle ») : la marque qu'il a quitté au moins un cercle, sans dire lequel ni quand
// (posée au départ du dernier cercle, effacée dès qu'il est de nouveau dans un cercle).
const VUS: Record<string, string> = {
  revelation: 'la révélation de ce jour', arrivee: 'l’annonce d’une arrivée', cercle_lance: '« le cercle est lancé »',
  annonces: 'les annonces d’arrivée', barre_pleine: 'la barre du portrait pleine', fin_du_test: '« Elenchos s’arrête »',
  // Les mots du lot 7 (revue de code du lot 7, constat 3), corrigés par Juridique : « le jeu ne garde ni lequel ni quand »
  // était faux dès que le journal des départs existe, qui garde lequel et quand pendant 35 jours ; la marque, elle, ne
  // dit ni l'un ni l'autre (docs/etape-6/rapports/message-18h-refus-carte-juridique.md, partie séparée, point 3 ;
  // D-115, point 13).
  cercle_quitte: 'tu as quitté au moins un cercle (cette marque ne dit ni lequel ni quand)',
  // La carte refusée (lot 7, troisième tour), mots de Juridique, confirmés
  // (docs/etape-6/rapports/carte-refusee-compte-sans-accord-juridique.md).
  carte: 'une nouvelle carte d’accord, montrée sans être acceptée',
};
const ENTETE = [
  'Ce fichier contient ce qu’Elenchos garde de toi, préparé à ta demande.',
  'Il ne contient rien de tes proches : ni leurs réponses, ni leurs pseudos.',
  'Ton adresse e-mail et ton identifiant Apple ou Google ne sont pas gardés : seulement une empreinte, qui sert à te reconnaître.',
  'Les heures sont en temps universel (UTC), au format ISO 8601.',
  // Pas « tous les comptes » : `textes_repondus` est tenu à chaque réponse et donné tel quel (il ne dit rien des autres ;
  // voir plus bas). La phrase le dit, pour rester vraie.
  'Les comptes de la semaine s’arrêtent à la dernière révélation de 18h, sauf « textes_repondus », à jour à chaque réponse. Les devinettes faites depuis, les tiennes comme celles des autres sur tes réponses, y entreront à la prochaine.',
  // Des clés qui dépendent d'une règle du jeu, qu'aucun nom ne porte seul (Juridique, 24 décembre, mot pour mot,
  // noms-export-d122-juridique-suite.md ; RGPD, art. 12.1 et 15.3 ; règle 18, D-122).
  '« tensions_deja_annoncees » donne les tensions sur lesquelles ta phrase de la semaine a déjà dit « tu choisis le plus souvent… », encore nettes au « dimanche » indiqué. « tensions_annoncees_avant_ce_dimanche » : parmi elles, celles dites avant ce dimanche-là. Le jeu les garde pour ne pas le redire.',
  // Le journal des départs (lot 7), mots de Juridique, mot pour mot : la place quittée y entre, et le fichier dit qu'il
  // ne recopie pas les identifiants (docs/etape-6/rapports/lot7-tour3-mots-juridique.md, point 2).
  'Quand tu quittes un cercle, le jeu note aussi, à part, lequel, quelle place tu y avais et quel jour (« departs_gardes_35_jours »). Ta place est ton entrée dans ce cercle, pas un rang. Le cercle et la place sont notés sous des identifiants que ce fichier ne recopie pas. Le jeu garde cette note 35 jours : si une copie de secours sert après une panne, ton départ est refait.',
  // Le défi en cours, puis son score, puis le miroir (lot 7, neuvième tour), mots de Juridique, mot pour mot
  // (docs/etape-6/rapports/score-defi-emporter-juridique.md, questions 3 b et 2 ;
  // docs/etape-6/rapports/restauration-choix-miroir-juridique.md, partie 3).
  '« defi_en_cours » : dans le défi que tu relèves pour entrer dans un cercle, combien de textes tu as déjà devinés. Il sert à reprendre où tu en étais. Il est effacé quand tu rejoins ce cercle. Sinon, 7 jours après ta première réponse au défi, tu ne peux plus le reprendre, et il est effacé au nettoyage suivant, chaque jour à partir de 4h, heure de Paris.',
  '« score_de_ton_defi » : combien de réponses de la personne qui t’invite tu as trouvées pendant ton défi. Il sert à te montrer ton résultat à la fin, puis, si tu rejoins son cercle, à lui annoncer ton arrivée. Il est effacé dès qu’elle a vu cette annonce. Sinon, 7 jours après ta première réponse au défi, elle ne peut plus le voir, et il est effacé au nettoyage suivant, chaque jour à partir de 4h, heure de Paris.',
  '« miroir » : dans un cercle que tu as créé, quand tu devines à ton tour les trois premières réponses de la personne que tu as invitée, combien tu en as devinées (« textes_devines ») et combien tu en as trouvées (« trouvees »). Il ne sert qu’à reprendre où tu en étais, puis à te montrer ton résultat. Il est effacé quand tu reviens au cercle, après ton résultat. Sinon, 7 jours après sa première réponse à ton défi, tu ne peux plus la deviner, et il est effacé au nettoyage suivant, chaque jour à partir de 4h, heure de Paris. Il est aussi effacé si l’un de vous deux quitte le cercle.',
].map(typographier);
/** Un départ du journal, dans le fichier : le cercle et la place décrits, jamais donnés (mots de Juridique). */
const CERCLE_QUITTE = 'un cercle que tu as quitté, noté sous un identifiant, sans son nom';
const PLACE_QUITTEE = 'ta place dans ce cercle, notée sous un identifiant';

const iso = (d: Date | null): string | null => (d === null ? null : d.toISOString());

// --- Les comptes de la semaine, tels qu'à la dernière révélation (revue de code du 21 décembre 2026, B1) ------------
//
// `compte_semaine` est tenu au geste (Deviner, 2-5) : un visage posé à 10h y change tout de suite les points, les raisons
// trouvées et les erreurs du joueur qui devine, et les tentatives et erreurs subies de l'auteur de la carte. Donnés tels
// quels, ces comptes feraient du fichier un oracle avant 18h : poser un visage, demander le fichier, voir si `points` a
// monté (preuve : tests/socle/fuite-export.test.ts). Le fichier les donne donc tels qu'ils étaient à la dernière
// révélation : on retire de chaque ligne de la semaine en cours l'apport des manches du jour de jeu en cours, les seules
// qui ne sont pas encore révélées (une manche du jour d se révèle à 18h, fin du jour d). L'apport est calculé par la même
// fonction que Deviner (`apportDeLaManche`), sur les mêmes cartes (une carte dont la réponse manque n'est pas dans la
// manche) et avec le même ordre d'arrivée : ce qui est retiré est exactement ce que les gestes du jour ont ajouté.
//
// Pourquoi une soustraction, et pas la somme des seules cartes révélées : une carte révélée dont l'auteur part après 18h
// part avec lui, mais ses points restent à la semaine (règle 4, « scores figés »). Le compte tenu au geste les garde.
//
// `textes_repondus` ne compte que les réponses du joueur lui-même : il ne dit rien des autres, et reste tel quel.
//
// Tout se lit en UNE requête : une seule photographie de la base. Lus en deux fois, un geste arrivé entre les deux se
// lirait dans la différence.

const COMPTES = ['points', 'raisons_trouvees', 'tentatives_subies', 'erreurs_subies', 'jours_avec_cartes', 'erreurs_faites',
  'passes_faites', 'textes_repondus'] as const;
type LigneDeLaSemaine = { cercle: string; semaine: string } & Record<(typeof COMPTES)[number], number>;
type CarteDuJour = { manche: string; cercle: string; devineur: string; texte: string; auteur: string; visage: string | null; verdict: string | null; videe: boolean };

/** Les comptes de la semaine du joueur, sans la part des manches du jour de jeu `jourEnCours`, pas encore révélées. */
export async function comptesReveles(c: pg.ClientBase, cle: Buffer, joueur: string, membres: readonly string[], cercles: readonly string[],
  jourEnCours: string): Promise<LigneDeLaSemaine[]> {
  const l = (await c.query<{
    semaines: (LigneDeLaSemaine & { membre: string })[]; cartes: CarteDuJour[];
    membres: { membre: string; cercle: string; joueur: string }[]; reponses: { joueur: string; texte: string; chiffre: string }[];
  }>(
    `SELECT
       (SELECT coalesce(json_agg(json_build_object('membre', membre_id, 'cercle', cercle_id, 'semaine', semaine::text, 'points', points,
                 'raisons_trouvees', raisons_trouvees, 'tentatives_subies', tentatives_subies, 'erreurs_subies', erreurs_subies,
                 'jours_avec_cartes', jours_avec_cartes, 'erreurs_faites', erreurs_faites, 'passes_faites', passes_faites,
                 'textes_repondus', textes_repondus) ORDER BY semaine, cercle_id), '[]'::json)
          FROM compte_semaine WHERE membre_id = ANY ($1::uuid[])) AS semaines,
       (SELECT coalesce(json_agg(json_build_object('manche', m.id, 'cercle', m.cercle_id, 'devineur', m.devineur_membre_id,
                 'texte', m.texte_id, 'auteur', k.auteur_membre_id, 'visage', k.visage_membre_id, 'verdict', k.verdict,
                 'videe', k.videe_par_depart) ORDER BY m.id, k.ordre), '[]'::json)
          FROM manche m JOIN carte k ON k.manche_id = m.id WHERE m.cercle_id = ANY ($2::uuid[]) AND m.jour = $3::date) AS cartes,
       (SELECT coalesce(json_agg(json_build_object('membre', id, 'cercle', cercle_id, 'joueur', joueur_id) ORDER BY arrive_le, id), '[]'::json)
          FROM membre WHERE cercle_id = ANY ($2::uuid[])) AS membres,
       (SELECT coalesce(json_agg(json_build_object('joueur', r.joueur_id, 'texte', r.texte_id, 'chiffre', encode(r.chiffre, 'base64'))), '[]'::json)
          FROM reponse r
         WHERE r.texte_id IN (SELECT texte_id FROM manche WHERE cercle_id = ANY ($2::uuid[]) AND jour = $3::date)
           AND r.joueur_id IN (SELECT joueur_id FROM membre WHERE cercle_id = ANY ($2::uuid[]))) AS reponses`,
    [membres, cercles, jourEnCours])).rows[0];
  if (l === undefined) throw new Error('emporter : comptes illisibles');
  const semaineEnCours = dimancheDeLaSemaine(jourEnCours);
  const mien = new Map<string, string>(); // cercle → mon membre
  for (const m of l.membres) if (m.joueur === joueur) mien.set(m.cercle, m.membre);
  const reponses = new Map<string, ReponseMoteur>(); // « joueur:texte » → réponse
  for (const r of l.reponses) {
    const x = dechiffrerReponse(cle, r.joueur, r.texte, Buffer.from(r.chiffre, 'base64'));
    if (x === null) throw new Error('emporter : réponse illisible');
    reponses.set(`${r.joueur}:${r.texte}`, { niveau: x.position as Niveau, raison: x.raison === 0 ? 'aucune' : (x.raison as RangRaison) });
  }
  // Ce que les manches du jour ont ajouté, par membre (le mien, dans chacun de mes cercles).
  const aRetirer = new Map<string, Partial<Record<(typeof COMPTES)[number], number>>>();
  const retirer = (membre: string, champ: (typeof COMPTES)[number], n: number) => {
    if (n === 0) return;
    const x = aRetirer.get(membre) ?? {};
    x[champ] = (x[champ] ?? 0) + n;
    aRetirer.set(membre, x);
  };
  for (const manche of new Set(l.cartes.map((k) => k.manche))) {
    const ici = l.cartes.filter((k) => k.manche === manche);
    const premiere = ici[0] as CarteDuJour;
    const moi = mien.get(premiere.cercle);
    if (moi === undefined) continue;
    const joueurDe = new Map(l.membres.filter((m) => m.cercle === premiere.cercle).map((m) => [m.membre, m.joueur]));
    const ordre = l.membres.filter((m) => m.cercle === premiere.cercle).map((m) => m.joueur);
    const cartes: Parameters<typeof apportDeLaManche>[0][number][] = ici.flatMap((k) => {
      const auteur = joueurDe.get(k.auteur);
      const reponse = auteur === undefined ? undefined : reponses.get(`${auteur}:${k.texte}`);
      if (auteur === undefined || reponse === undefined) return [];
      return [{ auteur, reponse, designe: k.visage === null ? null : (joueurDe.get(k.visage) ?? null), verdict: k.verdict as Verdict | null, videe: k.videe }];
    });
    const a = apportDeLaManche(cartes, ordre);
    if (premiere.devineur === moi) {
      retirer(moi, 'points', a.points);
      retirer(moi, 'raisons_trouvees', a.raisons);
      retirer(moi, 'erreurs_faites', a.erreurs);
      retirer(moi, 'passes_faites', a.passes);
      retirer(moi, 'jours_avec_cartes', a.jours);
    } else {
      const subi = a.auteurs.get(joueur);
      if (subi !== undefined) {
        retirer(moi, 'tentatives_subies', subi.tentatives);
        retirer(moi, 'erreurs_subies', subi.erreurs);
      }
    }
  }
  return l.semaines.flatMap(({ membre, ...ligne }) => {
    if (ligne.semaine !== semaineEnCours) return [ligne];
    const x = aRetirer.get(membre) ?? {};
    const r = { ...ligne };
    for (const champ of COMPTES) r[champ] = Math.max(0, r[champ] - (x[champ] ?? 0));
    // Une ligne née d'un geste du jour (le premier visage posé sur une carte de Paul crée la ligne de Paul, et elle reste,
    // à zéro, si le visage est retiré) dirait, par sa seule présence, qu'on a deviné sur lui : vide, elle ne s'écrit pas.
    return COMPTES.every((champ) => r[champ] === 0) ? [] : [r];
  });
}
const tension = (code: CodeTension) => typographier(`entre ${TENSIONS[code].pole0} et ${TENSIONS[code].pole1}`);

export type SourcesDuFichier = {
  readonly pools: { jeu: pg.Pool; comptes: pg.Pool; envoi: pg.Pool };
  readonly cleReponses: Buffer;
  /** Une transaction en lecture seule au nom du joueur, dans le pool donné (transaction.ts, `commeLeJoueur`). */
  readonly lire: <T>(pool: pg.Pool, travail: (c: pg.PoolClient) => Promise<T>) => Promise<T>;
};

/** Le fichier du joueur, à l'instant `maintenant`. */
export async function fichierDuJoueur(s: SourcesDuFichier, joueur: string, maintenant: Date): Promise<FichierDonnees> {
  const cle = s.cleReponses;
  const revele = (jourDeJeu: string) => fermetureDuJour(jourDeJeu) <= maintenant;

  const jeu = await s.lire(s.pools.jeu, async (c) => {
    const q = async <T extends pg.QueryResultRow>(sql: string, v: unknown[] = [joueur]) => (await c.query<T>(sql, v)).rows;
    const moi = (await q<{ pseudo: string | null; cree_le: Date }>('SELECT pseudo, cree_le FROM joueur WHERE id = $1'))[0];
    const accords = await q<{ version: number; donne_le: Date; quinze: boolean }>(
      'SELECT version, donne_le, quinze_ans_et_plus AS quinze FROM consentement WHERE joueur_id = $1 ORDER BY donne_le');
    const places = await q<{ membre: string; cercle: string; nom: string | null; rond: string; createur: boolean; arrive: Date }>(
      `SELECT m.id AS membre, m.cercle_id AS cercle, c.intitule AS nom, m.rond, m.createur, m.arrive_le AS arrive
         FROM membre m JOIN cercle c ON c.id = m.cercle_id WHERE m.joueur_id = $1 ORDER BY m.arrive_le, m.id`);
    const membres = places.map((p) => p.membre);
    const reponses = await q<{ texte: string; moment: 'entree' | 'jour'; chiffre: Buffer; en_retard: boolean }>(
      'SELECT texte_id AS texte, moment, chiffre, en_retard FROM reponse WHERE joueur_id = $1 ORDER BY texte_id');
    const manches = await q<{ id: string; cercle: string; jour: string; texte: string; validee: boolean }>(
      `SELECT id, cercle_id AS cercle, jour::text AS jour, texte_id AS texte, validee FROM manche
        WHERE devineur_membre_id = ANY ($1::uuid[]) ORDER BY jour, cercle_id`, [membres]);
    const cartes = await q<{ id: string; manche: string; ordre: number; pose: boolean; pourquoi: Buffer | null; passee: boolean; videe: boolean; verdict: string | null }>(
      `SELECT id, manche_id AS manche, ordre, visage_membre_id IS NOT NULL AS pose, pourquoi, passee, videe_par_depart AS videe, verdict
         FROM carte WHERE manche_id = ANY ($1::uuid[]) ORDER BY manche_id, ordre`, [manches.map((m) => m.id)]);
    const titres = await q<{ sorte: string; jour: string; cercle: string; texte: string | null }>(
      `SELECT sorte, jour::text AS jour, cercle_id AS cercle, texte_id AS texte FROM titre
        WHERE membre_id = ANY ($1::uuid[]) ORDER BY jour, sorte`, [membres]);
    const temperaments = await q<{ sorte: string; cercle: string | null; depuis: string }>(
      `SELECT sorte, cercle_id AS cercle, depuis::text AS depuis FROM temperament
        WHERE joueur_id = $1 OR membre_id = ANY ($2::uuid[]) ORDER BY depuis, sorte`, [joueur, membres]);
    const nettes = (await q<{ jour: string; nettes: number; avant: number | null }>(
      'SELECT jour::text AS jour, nettes, nettes_avant AS avant FROM portrait_dimanche WHERE joueur_id = $1'))[0] ?? null;
    const semaines = await comptesReveles(c, cle, joueur, membres, places.map((p) => p.cercle), jourDeJeu(maintenant));
    const liens = await q<{ cercle: string; version: number; le: Date; echeance: Date; servi: boolean }>(
      `SELECT cercle_id AS cercle, accord_invitant_version AS version, accord_invitant_le AS le, expire_le AS echeance,
              lie_le IS NOT NULL AS servi
         FROM invitation WHERE invitant_membre_id = ANY ($1::uuid[]) ORDER BY accord_invitant_le`, [membres]);
    // Les scores de ses défis, tant qu'ils sont en base, qu'il ait rejoint le cercle ou non, et aussi passé les 7 jours
    // où le lien se lit : par la lecture à part réservée à ce fichier (migration du score du défi ; Juridique,
    // docs/etape-6/rapports/score-defi-emporter-juridique.md, question 1). Le score et l'heure de liaison, rien d'autre.
    const scores = await q<{ score: number; lie_le: Date }>('SELECT score, lie_le FROM cloison_mes_scores_de_defi()', []);
    const defi = (await q<{ faits: number }>('SELECT faits FROM defi_en_cours WHERE joueur_id = $1'))[0] ?? null;
    const miroirs = await q<{ cercle: string; faits: number; trouves: number }>(
      'SELECT cercle_id AS cercle, faits, trouves FROM miroir WHERE devineur_membre_id = ANY ($1::uuid[])', [membres]);
    const vus = await q<{ objet: string; jour: string | null; cercle: string | null }>(
      'SELECT objet, jour::text AS jour, cercle_id AS cercle FROM vu WHERE joueur_id = $1 ORDER BY objet, jour');
    const ouverts = await q<{ texte: string; le: Date }>('SELECT texte_id AS texte, ouvert_le AS le FROM repondre_ouvert WHERE joueur_id = $1');
    const reprises = await q<{ jour: string }>('SELECT jour::text AS jour FROM reprise_revelation WHERE joueur_id = $1');
    const coupe = (await q('SELECT 1 FROM message_coupe WHERE joueur_id = $1')).length > 0;
    const refus = (await q('SELECT 1 FROM mesures_refusees WHERE joueur_id = $1')).length > 0;
    // Les appareils abonnés : par Apple, et par un navigateur (la porte web, migration 0012).
    const abonnements = await q<{ session: string }>(
      'SELECT session_id AS session FROM abonnement WHERE joueur_id = $1 UNION ALL SELECT session_id FROM abonnement_web WHERE joueur_id = $1');
    const verrous = await q<{ periode: string; sorte: string }>('SELECT periode::text AS periode, sorte FROM cloison_mes_verrous()', []);
    // Ses départs encore au journal (lot 7) : la règle de lecture ne montre que les siens ; la condition le redit.
    const departs = await q<{ jour: string }>('SELECT parti_le::text AS jour FROM depart WHERE joueur_id = $1 ORDER BY parti_le');
    const ids = [...new Set([...reponses.map((r) => r.texte), ...manches.map((m) => m.texte), ...titres.flatMap((t) => (t.texte ? [t.texte] : [])),
      ...ouverts.map((o) => o.texte)])];
    const textes = await lireTextes(c, ids);
    const jours = new Map((await c.query<{ texte: string; jour: string }>(
      'SELECT texte_id AS texte, jour::text AS jour FROM calendrier WHERE texte_id = ANY ($1)', [ids])).rows.map((l) => [l.texte, l.jour]));
    return { moi, accords, places, reponses, manches, cartes, titres, temperaments, nettes, semaines, liens, scores, defi, miroirs, vus,
      ouverts, reprises, coupe, refus, abonnements, verrous, departs, textes, jours };
  });

  const comptes = await s.lire(s.pools.comptes, async (c) => ({
    voies: (await c.query<{ voie: Voie }>('SELECT voie FROM identite WHERE joueur_id = $1 ORDER BY voie', [joueur])).rows.map((l) => l.voie),
    sessions: (await c.query<{ id: string; expire: Date }>('SELECT id, expire_le AS expire FROM session WHERE joueur_id = $1 ORDER BY expire_le', [joueur])).rows,
  }));
  const envois = await s.lire(s.pools.envoi, async (c) => (await c.query<{ jour: string; sorte: string; envoye: Date; recu: Date | null }>(
    `SELECT jour, sorte, envoye, recu FROM (
       SELECT e.jour::text AS jour, e.sorte, e.envoye_a AS envoye, e.recu_a AS recu FROM envoi e JOIN abonnement a ON a.id = e.abonnement_id
        WHERE a.joueur_id = $1
       UNION ALL
       SELECT e.jour::text, e.sorte, e.envoye_a, e.recu_a FROM envoi_web e JOIN abonnement_web a ON a.id = e.abonnement_web_id
        WHERE a.joueur_id = $1) t
      ORDER BY envoye`, [joueur])).rows);

  const nomDuCercle = new Map(jeu.places.map((p) => [p.cercle, typographier(p.nom ?? '')]));
  const cercle = (id: string | null) => (id === null ? null : nomDuCercle.get(id) ?? null);
  const titreDu = (id: string) => { const t = jeu.textes.get(id); return t ? typographier(t.titre) : id; };

  // Les réponses, ouvertes ; et le portrait que le moteur en tire (src/regles/portrait.ts), comme le bilan d'entrée.
  const pourLeMoteur: ReponseDatee[] = [];
  const reponses = jeu.reponses.map((r) => {
    const t = jeu.textes.get(r.texte);
    const claire = dechiffrerReponse(cle, joueur, r.texte, r.chiffre);
    if (t === undefined || claire === null) throw new Error('emporter : réponse illisible');
    pourLeMoteur.push({ texte: texteMoteur(t), reponse: { niveau: claire.position, raison: claire.raison === 0 ? 'aucune' : claire.raison },
      entree: r.moment === 'entree', jour: 0, instant: 0 });
    const raison = claire.raison === 0 ? 'aucune des quatre' : raisonsAffichees(t)[claire.raison - 1]?.texte ?? null;
    return {
      texte: titreDu(r.texte), moment: r.moment === 'entree' ? 'pour commencer' : 'texte du jour', jour: jeu.jours.get(r.texte) ?? null,
      position: POSITIONS[claire.position - 1], raison, en_retard: r.en_retard,
    };
  });
  const p = portrait(pourLeMoteur);
  const curseurs = ordreMoi(p).map((x) => {
    const a = curseurAffiche(x, p[x]);
    return { tension: tension(x), 'de_0_à_1000': typographier(`0 = ${TENSIONS[x].pole0}, 1000 = ${TENSIONS[x].pole1}`), centre: a.centre, largeur: a.largeur, net: a.net };
  });
  const b = barreDuPortrait(jeu.reponses.length);

  const devinettes = jeu.manches.map((m) => {
    const t = jeu.textes.get(m.texte);
    return {
      cercle: cercle(m.cercle), jour: m.jour, texte: titreDu(m.texte), validee: m.validee, revelee: revele(m.jour),
      cartes: jeu.cartes.filter((k) => k.manche === m.id).map((k) => {
        const rang = k.pourquoi === null ? null : dechiffrerPourquoi(cle, k.id, k.pourquoi);
        return {
          carte: k.ordre,
          pari: k.videe ? 'vidée par un départ' : k.pose ? 'un visage posé' : k.passee ? 'passée' : 'laissée vide',
          raison_devinee: rang === null || t === undefined ? null : raisonsAffichees(t)[rang - 1]?.texte ?? null,
          // Après 18h seulement (P-26) : avant, le verdict dirait qui était l'auteur.
          verdict: revele(m.jour) && k.verdict !== null ? VERDICTS[k.verdict] ?? null : null,
        };
      }),
    };
  });

  const tensionsDes = (bits: number): string[] => (Object.keys(TENSIONS) as CodeTension[]).filter((_x, i) => (bits >> i) & 1).map(tension);
  // La lecture gardée de la phrase de la semaine (règle 18, D-122 ; badges.ts), copiée telle quelle (Juridique, 24
  // décembre, noms-export-d122-juridique.md et sa suite) : `tensions_deja_annoncees`, la colonne `nettes`, les tensions
  // que la phrase a déjà annoncées, encore nettes au dimanche de la ligne ; `tensions_annoncees_avant_ce_dimanche`, la
  // colonne `nettes_avant` (la migration de la lecture d'avant), celles d'entre elles annoncées avant ce dimanche ;
  // null pour une ligne écrite sans elle. L'en-tête les explique.
  const phraseDeLaSemaine = jeu.nettes === null ? null : {
    dimanche: jeu.nettes.jour,
    tensions_deja_annoncees: tensionsDes(jeu.nettes.nettes),
    tensions_annoncees_avant_ce_dimanche: jeu.nettes.avant === null ? null : tensionsDes(jeu.nettes.avant),
  };
  const abonnees = new Set(jeu.abonnements.map((a) => a.session));
  const dateDuFichier = partiesParis(maintenant).dateISO;

  const fichier = {
    format: 'elenchos-mes-donnees/1',
    prepare_le: iso(maintenant),
    lire_ce_fichier: ENTETE,
    compte: {
      pseudo: jeu.moi?.pseudo ?? null,
      cree_le: iso(jeu.moi?.cree_le ?? null),
      connexion: comptes.voies.map((v) => VOIES[v]),
      identite: 'une empreinte, jamais l’identifiant ni l’adresse',
    },
    accords: jeu.accords.map((a) => ({ version_de_la_carte: a.version, donne_le: iso(a.donne_le), quinze_ans_ou_plus: a.quinze })),
    cercles: jeu.places.map((pl) => ({
      nom: typographier(pl.nom ?? ''), rond: pl.rond, createur: pl.createur, arrive_le: iso(pl.arrive),
      liens_envoyes: jeu.liens.filter((l) => l.cercle === pl.cercle).map((l) => ({
        accord_d_invitant: { version: l.version, donne_le: iso(l.le) }, valable_jusqu_au: iso(l.echeance), servi: l.servi,
      })),
    })),
    departs_gardes_35_jours: jeu.departs.map((dp) => ({ jour: dp.jour, cercle: CERCLE_QUITTE, place: PLACE_QUITTEE })),
    reponses,
    devinettes,
    miroir: jeu.miroirs.map((mi) => ({ cercle: cercle(mi.cercle), textes_devines: mi.faits, trouvees: mi.trouves })),
    titres: jeu.titres.filter((ti) => ti.sorte in TITRES).map((ti) => ({
      titre: TITRES[ti.sorte], semaine_du_dimanche: ti.jour, cercle: cercle(ti.cercle), texte: ti.texte === null ? null : titreDu(ti.texte),
    })),
    temperaments: jeu.temperaments.map((te) => ({ temperament: TEMPERAMENTS[te.sorte] ?? te.sorte, cercle: cercle(te.cercle), depuis: te.depuis })),
    portrait: { curseurs, barre: { crans: b.crans, sur: b.sur } },
    phrase_de_la_semaine: phraseDeLaSemaine,
    comptes_de_la_semaine: jeu.semaines.map(({ cercle: id, ...reste }) => ({ cercle: cercle(id), ...reste })),
    defi_en_cours: jeu.defi === null ? null : { textes_devines: jeu.defi.faits },
    // Chaque score une fois, en un seul endroit, qu'il ait rejoint le cercle ou non (Juridique, condition 4).
    score_de_ton_defi: jeu.scores.map((sc) => ({ trouvees: sc.score, premiere_reponse_au_defi_le: iso(sc.lie_le) })),
    deja_vu: jeu.vus.map((v) => ({ quoi: VUS[v.objet] ?? v.objet, jour: v.jour, cercle: cercle(v.cercle) })),
    en_cours: {
      ecrans_repondre_ouverts: jeu.ouverts.map((o) => ({ texte: titreDu(o.texte), le: iso(o.le) })),
      revelations_a_reprendre: jeu.reprises.map((r) => r.jour),
    },
    reglages: { message_de_18h: !jeu.coupe, compter_mes_gestes: !jeu.refus },
    appareils: comptes.sessions.map((se) => ({ session_valable_jusqu_au: iso(se.expire), message_de_18h_abonne: abonnees.has(se.id) })),
    envois_du_message: envois.map((e) => ({ jour: e.jour, sorte: e.sorte === 'soir' ? 'message de 18h' : 'annonce d’arrivée', envoye_le: iso(e.envoye), recu_le: iso(e.recu) })),
    verrous_des_totaux: jeu.verrous.map((v) => ({ periode: v.periode, mesure: v.sorte })),
  };
  return { nom: `elenchos-mes-donnees-${dateDuFichier}.json`, contenu: JSON.stringify(fichier, null, 2) };
}
