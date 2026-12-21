// « Emporter mes données » (RGPD, articles 15 et 20 ; P-36 ; CONTRAT.md, 2.12 et partie 9, point 11). Étape 2, travail
// 2-9. Le serveur fait le fichier lui-même, sous la seule session du joueur : personne d'autre n'ouvre la base (P-42).
//
// Ce que le fichier contient : tout ce que la base garde sous son identifiant (la carte des données, src/base/carte.ts ;
// donnees.md, P-36) : son compte (pseudo, voie, date), ses accords, ses cercles et sa place, ses réponses (ouvertes avec
// la clé des réponses), ses devinettes, ses titres, ses tempéraments, ses tensions nettes, son portrait recalculé (une
// donnée tirée de ses réponses : article 15 seulement), ses comptes de la semaine, les liens qu'il a envoyés, son défi en
// cours, ses « déjà vu », ses réglages (message, refus des mesures), ses appareils et leurs envois du message encore
// gardés, ses verrous de mesure encore gardés.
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
import type { ReponseDatee } from '../regles/types.ts';
import { dechiffrerPourquoi, dechiffrerReponse } from './crypto.ts';
import { fermetureDuJour, partiesParis } from './horloge.ts';
import { typographier } from './phrases.ts';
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
const VUS: Record<string, string> = {
  revelation: 'la révélation de ce jour', arrivee: 'l’annonce d’une arrivée', cercle_lance: '« le cercle est lancé »',
  annonces: 'les annonces d’arrivée', barre_pleine: 'la barre du portrait pleine', fin_du_test: '« le test se termine »',
};
const ENTETE = [
  'Ce fichier contient ce qu’Elenchos garde de toi, préparé à ta demande.',
  'Il ne contient rien de tes proches : ni leurs réponses, ni leurs pseudos.',
  'Ton adresse e-mail et ton identifiant Apple ou Google ne sont pas gardés : seulement une empreinte, qui sert à te reconnaître.',
  'Les heures sont en temps universel (UTC), au format ISO 8601.',
].map(typographier);

const iso = (d: Date | null): string | null => (d === null ? null : d.toISOString());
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
    const nettes = (await q<{ jour: string; nettes: number }>('SELECT jour::text AS jour, nettes FROM portrait_dimanche WHERE joueur_id = $1'))[0] ?? null;
    const semaines = await q<Record<string, number | string>>(
      `SELECT cercle_id AS cercle, semaine::text AS semaine, points, raisons_trouvees, tentatives_subies, erreurs_subies,
              jours_avec_cartes, erreurs_faites, passes_faites, textes_repondus
         FROM compte_semaine WHERE membre_id = ANY ($1::uuid[]) ORDER BY semaine, cercle_id`, [membres]);
    const liens = await q<{ cercle: string; version: number; le: Date; echeance: Date; servi: boolean }>(
      `SELECT cercle_id AS cercle, accord_invitant_version AS version, accord_invitant_le AS le, expire_le AS echeance,
              lie_le IS NOT NULL AS servi
         FROM invitation WHERE invitant_membre_id = ANY ($1::uuid[]) ORDER BY accord_invitant_le`, [membres]);
    const scores = await q<{ cercle: string | null; score: number }>(
      'SELECT cercle_id AS cercle, score_entree AS score FROM invitation WHERE invite_joueur_id = $1 AND score_entree IS NOT NULL');
    const defi = (await q<{ faits: number }>('SELECT faits FROM defi_en_cours WHERE joueur_id = $1'))[0] ?? null;
    const miroirs = await q<{ cercle: string; faits: number; trouves: number }>(
      'SELECT cercle_id AS cercle, faits, trouves FROM miroir WHERE devineur_membre_id = ANY ($1::uuid[])', [membres]);
    const vus = await q<{ objet: string; jour: string | null; cercle: string | null }>(
      'SELECT objet, jour::text AS jour, cercle_id AS cercle FROM vu WHERE joueur_id = $1 ORDER BY objet, jour');
    const ouverts = await q<{ texte: string; le: Date }>('SELECT texte_id AS texte, ouvert_le AS le FROM repondre_ouvert WHERE joueur_id = $1');
    const reprises = await q<{ jour: string }>('SELECT jour::text AS jour FROM reprise_revelation WHERE joueur_id = $1');
    const coupe = (await q('SELECT 1 FROM message_coupe WHERE joueur_id = $1')).length > 0;
    const refus = (await q('SELECT 1 FROM mesures_refusees WHERE joueur_id = $1')).length > 0;
    const abonnements = await q<{ session: string }>('SELECT session_id AS session FROM abonnement WHERE joueur_id = $1');
    const verrous = await q<{ periode: string; sorte: string }>('SELECT periode::text AS periode, sorte FROM cloison_mes_verrous()', []);
    const ids = [...new Set([...reponses.map((r) => r.texte), ...manches.map((m) => m.texte), ...titres.flatMap((t) => (t.texte ? [t.texte] : [])),
      ...ouverts.map((o) => o.texte)])];
    const textes = await lireTextes(c, ids);
    const jours = new Map((await c.query<{ texte: string; jour: string }>(
      'SELECT texte_id AS texte, jour::text AS jour FROM calendrier WHERE texte_id = ANY ($1)', [ids])).rows.map((l) => [l.texte, l.jour]));
    return { moi, accords, places, reponses, manches, cartes, titres, temperaments, nettes, semaines, liens, scores, defi, miroirs, vus,
      ouverts, reprises, coupe, refus, abonnements, verrous, textes, jours };
  });

  const comptes = await s.lire(s.pools.comptes, async (c) => ({
    voies: (await c.query<{ voie: Voie }>('SELECT voie FROM identite WHERE joueur_id = $1 ORDER BY voie', [joueur])).rows.map((l) => l.voie),
    sessions: (await c.query<{ id: string; expire: Date }>('SELECT id, expire_le AS expire FROM session WHERE joueur_id = $1 ORDER BY expire_le', [joueur])).rows,
  }));
  const envois = await s.lire(s.pools.envoi, async (c) => (await c.query<{ jour: string; sorte: string; envoye: Date; recu: Date | null }>(
    `SELECT e.jour::text AS jour, e.sorte, e.envoye_a AS envoye, e.recu_a AS recu FROM envoi e JOIN abonnement a ON a.id = e.abonnement_id
      WHERE a.joueur_id = $1 ORDER BY e.envoye_a`, [joueur])).rows);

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

  const nettesDuDimanche = jeu.nettes === null ? null : {
    dimanche: jeu.nettes.jour,
    tensions: (Object.keys(TENSIONS) as CodeTension[]).filter((_x, i) => ((jeu.nettes?.nettes ?? 0) >> i) & 1).map(tension),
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
      score_de_ton_defi: jeu.scores.find((sc) => sc.cercle === pl.cercle)?.score ?? null,
    })),
    reponses,
    devinettes,
    miroir: jeu.miroirs.map((mi) => ({ cercle: cercle(mi.cercle), textes_devines: mi.faits, trouvees: mi.trouves })),
    titres: jeu.titres.filter((ti) => ti.sorte in TITRES).map((ti) => ({
      titre: TITRES[ti.sorte], semaine_du_dimanche: ti.jour, cercle: cercle(ti.cercle), texte: ti.texte === null ? null : titreDu(ti.texte),
    })),
    temperaments: jeu.temperaments.map((te) => ({ temperament: TEMPERAMENTS[te.sorte] ?? te.sorte, cercle: cercle(te.cercle), depuis: te.depuis })),
    portrait: { curseurs, barre: { crans: b.crans, sur: b.sur } },
    tensions_nettes_au_dernier_dimanche: nettesDuDimanche,
    comptes_de_la_semaine: jeu.semaines.map(({ cercle: id, ...reste }) => ({ cercle: cercle(String(id)), ...reste })),
    defi_en_cours: jeu.defi === null ? null : { textes_devines: jeu.defi.faits },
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
