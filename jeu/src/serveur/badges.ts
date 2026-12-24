// Le Pas de Côté et la phrase de la semaine, branchés sur la base (règles 14 et 18 ; CONTRAT.md, 2.9, étapes 4 et 6 ;
// R2, R11, R12 ; D-052 ; D-066, point 1). Lot 3 du jeu entier (docs/etape-6/plan-jeu-entier-avant-sortie.md, partie A).
// Le moteur des règles fait les calculs (`pasDeCote`, `phraseDimanche`, `portrait`, src/regles/portrait.ts et
// phrases.ts) ; ce module lit ce qu'il leur faut, dans la transaction que la route a ouverte au nom du joueur, et écrit
// ce qui se fige. Le Sans-Faute, lui, se calcule et se fige avec les titres du dimanche (routes/revelation.ts).
//
// Lectures tranchées ici (proposées par le constructeur, à faire relire par Game design) :
// - LE MOMENT D'UNE RÉPONSE. La base ne garde aucune heure de réponse (rien qui forme un journal des habitudes,
//   D-066 point 4 et migration 0001). Une réponse se date donc par le jour de son texte (`calendrier.jour`). L'entrée
//   vient avant tout : on y répond avant d'entrer dans un cercle, donc avant tout texte du jour. « Juste avant » une
//   réponse (Le Pas de Côté, règle 14), c'est l'entrée et les textes des jours d'avant. Un seul écart possible : une
//   réponse en retard au texte de la veille (de 18h à 18h10, règle 6), donnée après une réponse au texte du jour
//   ouvert à 18h. Elle compte ici avant lui. Le cas tient en dix minutes, et ne peut que retirer un Pas de Côté.
// - « TEL QU'IL ÉTAIT », pour un texte sorti des portraits. Un calcul daté d'un jour J ne voit un texte sorti des
//   portraits (règle 20) que si ce retrait date de J ou d'avant (`texte.retire_des_portraits_le` ; il se fait à 10h,
//   jamais de 15h à 19h). Refait plus tard, un calcul rend donc le même résultat malgré ce retrait : le Pas de Côté
//   d'un soir, la phrase d'un dimanche, les tensions nettes du dimanche d'avant. C'est la lecture de J10 (regles.md) :
//   « Les points de la manche sur N, l'avis du cercle sur N et Le Fidèle de la semaine 13 ne changent pas. »
//   Limite acceptée (revue du lot 3, second tour, constat 7) : cela ne tient pas pour une correction d'étiquette
//   (règle 20, erratum « etiquette »). Elle change `sens` et `pole` sur place, sans date, et un calcul refait après
//   elle la voit, même pour un jour d'avant elle. Deux effets possibles. Faite un lundi à 10h, elle peut changer la
//   phrase du dimanche, relue avant 18h. Et le rattrapage du planificateur (chaque jour, la dernière révélation et les
//   trois d'avant) recalcule Le Pas de Côté des cercles où rien n'est écrit : il peut en écrire un que la révélation
//   n'a jamais annoncé. La fermer demanderait de dater aussi les corrections d'étiquette.
// - LE PAS DE CÔTÉ D'UN CERCLE, à la révélation du texte X (le texte du jour d − 1, révélé à la fin du jour d). Il se
//   calcule pour les membres actuels du cercle qui l'étaient déjà à la fermeture de X et y ont répondu : « un texte se
//   répond, se devine et se révèle entre les mêmes personnes » (CONTRAT.md, partie 3), comme l'avis du cercle. Il
//   s'annonce dans chacun des cercles du titulaire (règle 14, « dans chacun de ses cercles »), endormis compris : la
//   règle ne fait pas d'exception, et la révélation du texte a lieu même dans un cercle endormi. Il s'écrit dans
//   `titre` (sorte `pas_de_cote`, jour d, le texte X) à la première lecture qui fige, puis se relit tel quel. Rien ne
//   s'écrit quand personne ne le décroche : le calcul, refait, rend le même vide (« tel qu'il était »), sauf une
//   correction d'étiquette entre-temps (plus haut).
// - LA PHRASE DU DIMANCHE D (règle 18). Le portrait « à cet instant (réponse du dimanche comprise) », c'est l'entrée et
//   les textes des jours jusqu'à D, à 18h10 au plus tard : une réponse au texte du lundi, ouvert à 18h, n'y entre pas,
//   pour que la révélation reste la même jusqu'au lundi 18h. La semaine : les textes des jours D − 6 à D, ceux du
//   Fidèle (regles.md, « La semaine »). « Depuis la lecture du dimanche précédent » se lit « depuis la dernière lecture
//   gardée, sinon depuis l'arrivée » (Game design, 23 décembre, lot3-questions-game-design.md, partie C) : une phrase
//   que le joueur n'a pas reçue (pas de révélation ce dimanche-là) ne lui fait rien perdre, et une tension devenue
//   nette cette semaine-là lui est dite le dimanche suivant. La lecture gardée : la ligne de `portrait_dimanche`, si
//   elle porte un dimanche d'avant D ; sinon l'entrée seule (« depuis l'arrivée »). Jamais le dimanche D − 7 recalculé.
//   Une ligne par joueur, remplacée le dimanche suivant où il ouvre la révélation, sinon gardée jusqu'à l'effacement du
//   compte ; la lecture comparée ne sert que jusqu'au lundi 18h, et part avec la ligne (Juridique, 23 décembre,
//   lecture-d-avant-juridique.md : les mots de la carte des données, docs/etape-6/donnees.md, à l'intégration). La
//   première lecture qui montre la révélation de D, dès 18h, même avant 18h11, phrase ou non, fait de la ligne celle du
//   dimanche D, et garde la lecture à laquelle la phrase s'est comparée (`nettes_avant`, migration 0013 ; dans l'export,
//   `tensions_la_fois_d_avant`). Les lectures suivantes du même dimanche mettent à jour `nettes` seulement, jamais
//   `nettes_avant` (Game design, 23 décembre, lecture-du-dimanche-game-design.md ; revue du lot 3, second tour,
//   constat 1). Relue jusqu'au lundi 18h, la phrase se refait donc sur la même lecture d'avant et reste la même, sauf
//   une réponse en retard du joueur lui-même entre-temps (jusqu'à 18h10). Une réponse en retard donnée après sa
//   dernière lecture n'est pas perdue : la tension qu'elle rend nette n'est pas dans `nettes`, et se dit le dimanche
//   suivant. Garder dès 18h évite une redite : avant, rien ne se gardait avant 18h11, et qui lisait
//   tôt sans rouvrir recevait la même phrase le dimanche suivant. Limite (Game design) : qui referme la révélation
//   avant la phrase et ne la rouvre pas a sa lecture gardée, et perd la phrase « devenue nette ».
// - LE CURSEUR DE LA PHRASE : celui du portrait du dimanche, sur la tension de la phrase. Le portrait encore flou
//   (règle 18, forme 3) ne parle d'aucune tension : pas de curseur (`curseur: null`, changement du contrat proposé).

import type pg from 'pg';
import type { CurseurAffiche } from '../contrat.ts';
import {
  ORDRE_TENSIONS, classer, pasDeCote, phraseDimanche, portrait, type CodeTension, type Niveau, type Portrait, type RangRaison,
  type ReponseDatee, type ReponseMoteur, type TexteMoteur,
} from '../regles/index.ts';
import { dechiffrerReponse } from './crypto.ts';
import { ajouterJours, fermetureDuJour, jourDeDateISO } from './horloge.ts';
import { curseurAffiche } from './routes/entree.ts';
import { lireTextes, texteMoteur, type TexteGarde } from './textes.ts';

// --- Les réponses datées -------------------------------------------------------------------------------------------

/** Une réponse lue : son texte, son jour (null pour l'entrée), la réponse déchiffrée. */
type ReponseLue = {
  readonly joueur: string;
  readonly texte: TexteGarde;
  /** Le jour du texte (« AAAA-MM-JJ ») ; null pour un texte d'entrée. */
  readonly jour: string | null;
  readonly reponse: ReponseMoteur;
};

const reponseMoteur = (r: { position: number; raison: number }): ReponseMoteur => ({
  niveau: r.position as Niveau, raison: r.raison === 0 ? 'aucune' : (r.raison as RangRaison),
});

/** Les réponses des joueurs donnés, l'entrée et les textes des jours jusqu'à `jusquAu` compris ; seulement sur une
 *  tension si elle est dite. La base ne rend celles d'un proche qu'une fois leur texte fermé (P-26, migration 0002). */
async function lireReponsesDatees(c: pg.ClientBase, cle: Buffer, joueurs: readonly string[],
  o: { readonly jusquAu: string; readonly tension?: CodeTension }): Promise<ReponseLue[]> {
  if (joueurs.length === 0) return [];
  const lignes = (await c.query<{ joueur: string; texte: string; chiffre: Buffer; jour: string | null }>(
    `SELECT r.joueur_id AS joueur, r.texte_id AS texte, r.chiffre, CASE WHEN r.moment = 'jour' THEN k.jour::text END AS jour
       FROM reponse r JOIN texte t ON t.id = r.texte_id LEFT JOIN calendrier k ON k.texte_id = r.texte_id
      WHERE r.joueur_id = ANY ($1::uuid[]) AND (r.moment = 'entree' OR k.jour <= $2::date)
        AND ($3::text IS NULL OR t.tension = $3::text)`,
    [joueurs, o.jusquAu, o.tension ?? null])).rows;
  const textes = await lireTextes(c, [...new Set(lignes.map((l) => l.texte))]);
  return lignes.map((l) => {
    const t = textes.get(l.texte);
    const x = dechiffrerReponse(cle, l.joueur, l.texte, l.chiffre);
    if (t === undefined || x === null) throw new Error('badges : une réponse ne s’ouvre pas');
    return { joueur: l.joueur, texte: t, jour: l.jour, reponse: reponseMoteur(x) };
  });
}

/** Le texte pour le moteur, sorti des portraits seulement si ce retrait date du jour `au` ou d'avant (en tête : « tel
 *  qu'il était »). Ses étiquettes, elles, sont celles d'aujourd'hui : une correction d'étiquette n'a pas de date. */
function texteAu(t: TexteGarde, au: string): TexteMoteur {
  const { retireDesPortraits: _r, ...texte } = texteMoteur(t);
  return t.retireDesPortraitsLe !== null && t.retireDesPortraitsLe <= au ? { ...texte, retireDesPortraits: true } : texte;
}

/** La réponse pour le moteur, telle qu'elle était au soir du jour `au`. Son instant : 0 pour l'entrée, le jour de son
 *  texte sinon (en tête : « le moment d'une réponse »). */
function dateeAu(r: ReponseLue, au: string): ReponseDatee {
  const jour = r.jour === null ? 0 : jourDeDateISO(r.jour);
  return { texte: texteAu(r.texte, au), reponse: r.reponse, entree: r.jour === null, jour, instant: jour };
}

/** Le portrait au soir du jour `au` : l'entrée et les textes des jours jusqu'à `au`, tels qu'ils étaient ce soir-là. */
const portraitAu = (reponses: readonly ReponseLue[], au: string): Portrait =>
  portrait(reponses.filter((r) => r.jour === null || r.jour <= au).map((r) => dateeAu(r, au)));

/** Les tensions nettes d'un portrait, en huit bits, dans l'ordre des tensions (`portrait_dimanche.nettes` ; la même
 *  lecture que « Emporter mes données », emporter.ts). */
const enBits = (nettes: readonly CodeTension[]): number => nettes.reduce((b, t) => b | (1 << ORDRE_TENSIONS.indexOf(t)), 0);
const depuisBits = (b: number): CodeTension[] => ORDRE_TENSIONS.filter((_t, i) => ((b >> i) & 1) === 1);
const nettesDe = (p: Portrait): CodeTension[] => ORDRE_TENSIONS.filter((t) => p[t].net);

// --- Le Pas de Côté ------------------------------------------------------------------------------------------------

/** Le verrou du cercle (`pg_advisory_xact_lock`, sa clé exacte : celle du déclencheur d'entrée, de « Quitter » et du
 *  figeage des tempéraments, temperaments.ts, garantie 5). Pris avant toute ligne qui désigne un membre du cercle : un
 *  départ qui le tient attend la fin de l'écriture, ou l'écriture attend le départ, puis relit. Il se reprend sans
 *  attendre dans la même transaction. Sa place dans l'ordre complet (routes/revelation.ts, « L'ORDRE DES VERROUS ») :
 *  1. joueurs, classe 1811 ; 2. cercles, en ordre croissant, sur la clé canonique
 *  `hashtextextended('cercle:' || $1::uuid::text, 0)` ; 3. la clé `'joueur:'` du déclencheur d'entrée ; 4. les lignes. */
export async function verrouillerLeCercle(c: pg.ClientBase, cercle: string): Promise<void> {
  await c.query("SELECT pg_advisory_xact_lock(hashtextextended('cercle:' || $1::uuid::text, 0))", [cercle]);
}

/** Un membre, tel que la révélation le lit. */
export type MembreDuBadge = { readonly membre: string; readonly joueur: string; readonly arrive: Date };

/**
 * Les Pas de Côté d'un cercle à la révélation du texte X (règle 14 ; en tête) : les membres qui le décrochent, dans
 * l'ordre des membres donnés. Figés : ceux déjà écrits pour ce texte ; sinon calculés, et écrits si `figer`. Deux
 * lectures en même temps n'écrivent qu'une fois : la seconde attend la première (le verrou du cercle, `verrouillerLeCercle`,
 * le même que celui d'une entrée, d'un départ et du figeage des tempéraments), puis relit ce qu'elle a écrit. Un membre
 * parti pendant l'attente n'est pas écrit. Sans `figer`, `besoin` est appelé quand il y aurait à écrire : la révélation
 * prend alors ses verrous dans l'ordre, puis refait le calcul (routes/revelation.ts, « L'ordre des verrous »).
 *
 * `reponsesAuTexte` : les réponses à X, par joueur, déjà lues par la révélation (celles des membres absents manquent).
 */
export async function pasDeCoteDuCercle(c: pg.ClientBase, cle: Buffer, o: {
  readonly cercle: string;
  readonly membres: readonly MembreDuBadge[];
  readonly texte: TexteGarde;
  /** Le jour de X (« AAAA-MM-JJ »). */
  readonly jourTexte: string;
  /** Le jour de la révélation : X se révèle à sa fin (18h). */
  readonly jourRevele: string;
  readonly reponsesAuTexte: ReadonlyMap<string, ReponseMoteur>;
  readonly figer: boolean;
  readonly besoin?: () => void;
}): Promise<string[]> {
  const lireFiges = async (): Promise<Set<string>> => new Set((await c.query<{ membre: string }>(
    `SELECT membre_id AS membre FROM titre
      WHERE cercle_id = $1 AND sorte = 'pas_de_cote' AND jour = $2 AND texte_id = $3 AND membre_id IS NOT NULL`,
    [o.cercle, o.jourRevele, o.texte.id])).rows.map((l) => l.membre));
  const dansLOrdre = (s: ReadonlySet<string>): string[] => o.membres.filter((m) => s.has(m.membre)).map((m) => m.membre);
  const figes = await lireFiges();
  if (figes.size > 0) return dansLOrdre(figes);

  const calcules = await calculerLesPasDeCote(c, cle, o);
  if (calcules.length === 0) return calcules;
  if (!o.figer) {
    o.besoin?.();
    return calcules;
  }
  await verrouillerLeCercle(c, o.cercle);
  const relus = await lireFiges();
  if (relus.size > 0) return dansLOrdre(relus);
  const restes = new Set((await c.query<{ id: string }>('SELECT id FROM membre WHERE id = ANY ($1::uuid[])', [calcules])).rows.map((l) => l.id));
  for (const membre of calcules.filter((m) => restes.has(m))) {
    await c.query(
      `INSERT INTO titre (id, cercle_id, sorte, jour, membre_id, texte_id) VALUES (gen_random_uuid(), $1, 'pas_de_cote', $2, $3, $4)`,
      [o.cercle, o.jourRevele, membre, o.texte.id]);
  }
  return calcules.filter((m) => restes.has(m));
}

async function calculerLesPasDeCote(c: pg.ClientBase, cle: Buffer, o: Parameters<typeof pasDeCoteDuCercle>[2]): Promise<string[]> {
  const fermeture = fermetureDuJour(o.jourTexte).getTime();
  const X = texteAu(o.texte, o.jourRevele);
  if (X.retireDesPortraits === true) return [];
  // Seule une réponse qui fait nettement passer une valeur avant l'autre peut en être un (w = 1) : les autres membres ne
  // sont pas lus plus loin.
  const candidats = o.membres.filter((m) => {
    const r = o.reponsesAuTexte.get(m.joueur);
    return m.arrive.getTime() < fermeture && r !== undefined && classer(X, r).classe === 'arbitrage';
  });
  if (candidats.length === 0) return [];
  const reponses = await lireReponsesDatees(c, cle, candidats.map((m) => m.joueur), { jusquAu: o.jourTexte, tension: o.texte.tension });
  return candidats.filter((m) => {
    const siennes = reponses.filter((r) => r.joueur === m.joueur).map((r) => dateeAu(r, o.jourRevele));
    const surX = siennes.find((r) => r.texte.id === o.texte.id && !r.entree);
    return surX !== undefined && pasDeCote(siennes, surX);
  }).map((m) => m.membre);
}

// --- La phrase de la semaine ------------------------------------------------------------------------------------

/** Une écriture de la lecture gardée : la requête et ses valeurs. */
export type Garde = { readonly texte: string; readonly valeurs: readonly unknown[] };

export type PhraseDuDimanche = {
  /** null : pas de phrase ce dimanche (règle 18, forme 4) ; l'étape n'existe pas. */
  readonly phrase: string | null;
  /** Le curseur du portrait du dimanche sur la tension de la phrase ; null si elle n'en a pas (portrait encore flou). */
  readonly curseur: CurseurAffiche | null;
  /** Ce que cette lecture écrit pour garder la lecture du dimanche (en tête), si elle la montre ; null : rien ne change. */
  readonly garde: Garde | null;
};

/**
 * La phrase du dimanche `dimanche` pour ce joueur (règle 18 ; en tête), et l'écriture qui garde sa lecture : la ligne
 * de `portrait_dimanche` passe à ce dimanche, avec la lecture à laquelle la phrase s'est comparée ; déjà à ce dimanche,
 * ses `nettes` seules se mettent à jour, si elles ont changé. La route l'écrit, ou non (routes/revelation.ts).
 */
export async function phraseDuDimanche(c: pg.ClientBase, cle: Buffer, joueur: string, dimanche: string): Promise<PhraseDuDimanche> {
  const reponses = await lireReponsesDatees(c, cle, [joueur], { jusquAu: dimanche });
  const p = portraitAu(reponses, dimanche);
  const ligne = (await c.query<{ jour: string; nettes: number; avant: number | null }>(
    'SELECT jour::text AS jour, nettes, nettes_avant AS avant FROM portrait_dimanche WHERE joueur_id = $1', [joueur])).rows[0];
  // L'arrivée : l'entrée seule, telle qu'elle est lue ce dimanche (en tête).
  const aLArrivee = (): CodeTension[] => nettesDe(portrait(reponses.filter((r) => r.jour === null).map((r) => dateeAu(r, dimanche))));
  // La lecture à laquelle cette phrase se compare (en tête) : la dernière gardée avant ce dimanche ; ce dimanche déjà
  // gardé (relu jusqu'au lundi 18h), celle à laquelle elle s'est comparée ; sinon l'arrivée. Une ligne d'un dimanche plus
  // récent (l'horloge ne recule pas en ligne) ne dit rien de ce qui précédait celui-ci : l'arrivée.
  const nettesAuparavant = ligne === undefined || ligne.jour > dimanche ? aLArrivee()
    : ligne.jour < dimanche ? depuisBits(ligne.nettes)
    : ligne.avant === null ? aLArrivee() : depuisBits(ligne.avant);
  const debut = ajouterJours(dimanche, -6);
  const r = phraseDimanche({
    portrait: p,
    nettesAuparavant,
    reponsesSemaine: reponses.filter((x) => x.jour !== null && x.jour >= debut && x.jour <= dimanche).map((x) => dateeAu(x, dimanche)),
  });
  // Trois écritures, chacune sans effet si une lecture en même temps l'a déjà faite. Celle du même dimanche ne nomme pas
  // `nettes_avant` : jamais réécrite, et pas besoin de son droit (revue du lot 3, second tour, constat 2). Limite
  // (troisième tour, E) : deux premières lectures au même instant, de part et d'autre d'une réponse en retard du joueur ;
  // celle qui l'a vue ne trouve plus de ligne d'avant et n'écrit rien. Ses `nettes` attendent la lecture suivante ; sans
  // elle, la tension est redite le dimanche suivant.
  const nettes = enBits(r.nettes);
  const garde: Garde | null = ligne === undefined
    ? { texte: `INSERT INTO portrait_dimanche (joueur_id, jour, nettes, nettes_avant) VALUES ($1, $2, $3, $4)
                ON CONFLICT (joueur_id) DO NOTHING`, valeurs: [joueur, dimanche, nettes, enBits(nettesAuparavant)] }
    : ligne.jour < dimanche
      ? { texte: 'UPDATE portrait_dimanche SET jour = $2, nettes = $3, nettes_avant = $4 WHERE joueur_id = $1 AND jour < $2',
          valeurs: [joueur, dimanche, nettes, enBits(nettesAuparavant)] }
      : ligne.jour === dimanche && ligne.nettes !== nettes
        ? { texte: 'UPDATE portrait_dimanche SET nettes = $3 WHERE joueur_id = $1 AND jour = $2', valeurs: [joueur, dimanche, nettes] }
        : null;
  return { phrase: r.phrase, curseur: r.tension === null ? null : curseurAffiche(r.tension, p[r.tension]), garde };
}
