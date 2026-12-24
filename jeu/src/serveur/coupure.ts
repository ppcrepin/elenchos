// La coupure en un geste (D-102, 23 décembre 2026 ; docs/etape-6/rapports/coupure-en-un-geste.md, piste (a) ;
// CONTRAT.md, partie 13 ; migration 0013). En cas de fuite des données, le porteur touche un lien qu'il s'est envoyé par
// e-mail, `https://<adresse du jeu>/coupure#<jeton>`, puis le bouton « Couper le jeu maintenant ».
//
// Le lien. Le jeton (256 bits, tiré par `outils/lien-coupure.ts`) est après « # » : le navigateur ne l'envoie jamais
// dans l'adresse, ni le routeur de Scalingo ni le journal ne le voient. La page `/coupure` est fixe ; son script
// (pages/coupure.js) retire le jeton de la barre d'adresse et ne l'envoie que dans le corps de `POST /coupure`, à la
// même adresse. Un aperçu de lien dans une messagerie ne coupe rien : rien ne se passe sans le bouton.
//
// L'empreinte. La base ne garde que l'empreinte SHA-256 du jeton, sans clé du serveur : changer SECRET_SESSION pendant
// une fuite ne casse pas le lien. Elle est relue en base à chaque `POST /coupure` (un lien retiré ne vaut plus, sur
// aucun serveur) et comparée à temps constant. Un seul lien vaut à la fois. Le serveur garde aussi en mémoire la
// dernière empreinte lue (`lienConnu`) : un jeton qui y répond n'est jamais retenu par le limiteur (serveur.ts ; revue de
// code de la coupure, constat 2), et une avalanche de faux jetons ne peut pas empêcher la coupure.
//
// L'état. Une ligne en base (`coupure.coupe_depuis`) : un redémarrage, une installation (deux conteneurs tournent
// ensemble un moment) ou un plantage ne rouvrent jamais le jeu. Le serveur la lit avant d'écouter (principal.ts : s'il
// ne peut pas la lire, il ne démarre pas), puis toutes les 10 secondes ; si la base ne répond pas, le dernier état
// connu tient. Avant la première lecture réussie, le jeu compte pour coupé. Les lectures et les changements d'un même
// serveur passent l'un après l'autre (`enFile`) : une relecture partie avant un changement ne peut pas le défaire.
// Le module des comptes, que le serveur tient déjà ouvert, lit la ligne et n'en change que l'instant : aucune connexion
// de plus à la petite base.
//
// Pendant la coupure (serveur.ts), tout ce qui lit ou écrit une donnée de joueur répond 503, en texte nu, avec
// `Retry-After` : `/api/…` (la demande préalable de l'application comprise, sans `Access-Control-Allow-Origin` : son
// échange échoue, et elle montre « Elenchos ne répond pas. Réessaie dans un moment. ») et `/dev/…`. Le retour de Google mène
// seulement à l'application (ou à la page de la porte web), sans lire ni écrire la base. Les pages fixes, qui ne
// contiennent aucune donnée de joueur, restent servies, et cette page aussi. Le planificateur s'arrête ; il repart à
// la réouverture comme après un redémarrage : le message de 18h est rattrapé jusqu'à 18h30, le ménage tourne au
// créneau suivant (planificateur.ts).
//
// Le journal ne reçoit que des mots de sa liste fermée : « jeu coupe » et « jeu rouvert », à chaque changement que ce
// serveur voit (un par serveur), et « lien de coupure refuse » sur la ligne de la demande refusée. Jamais le jeton, ni
// son empreinte, ni une adresse internet.

import { createHash, timingSafeEqual } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import type pg from 'pg';
import { partiesParis, type Horloge } from './horloge.ts';
import { typeErreur, type Journal } from './journal.ts';
import { CSP_INVITATION, echapper, type PageServie } from './pages.ts';
import { MOIS, typographier } from './phrases.ts';
import type { Minuteur, Planificateur } from './planificateur.ts';
import { DOSSIER_PAGES } from './preparation.ts';

/** Tous les combien chaque serveur relit l'état en base : deux serveurs qui tournent ensemble se coupent tous les deux
 *  en moins de 10 secondes. */
export const PERIODE_RELECTURE_MS = 10_000;
/** Le temps qu'attend chacune des trois requêtes de la coupure (revue de code de la coupure, constat 4). Au-delà, la
 *  requête échoue, sa connexion est fermée, et la file passe à la suite : une base qui pend ne bloque ni les gestes ni
 *  les relectures. La page, elle, attend 15 secondes en tout avant de dire « Ce lien n'a pas marché. » (pages/coupure.js). */
export const DELAI_REQUETE_COUPURE_MS = 5_000;
/** Le temps que la base elle-même accorde à chacune des deux écritures, « couper » et « rouvrir » (`statement_timeout`,
 *  attente d'un verrou comprise ; seconde revue de code de la coupure, constat C). Il est plus court que celui du client :
 *  une écriture que la base n'a pas faite à temps, elle l'annule elle-même, et elle ne s'applique jamais après l'échec
 *  affiché. Reste un cas : la base valide, puis sa réponse se perd. Une relecture part alors aussitôt après l'échec. */
export const DELAI_ECRITURE_COUPURE_MS = 3_000;
/** L'échéance d'ensemble d'un geste, « couper » ou « rouvrir », prise à son arrivée (troisième revue de code de la
 *  coupure, constat 1). Chaque requête a son délai, mais un geste en fait cinq (la lecture, `BEGIN`, `SET LOCAL`,
 *  l'écriture, `COMMIT`) : une base lente sans être muette le faisait aboutir après les 15 secondes de la page. L'attente
 *  dans la file et celle d'une connexion du pool comptent. Passée avant `COMMIT`, le geste est annulé et lève ; validé
 *  avant, il a encore 5 secondes au plus pour répondre : 13 secondes en tout, ce qui laisse 2 secondes de réseau avant
 *  que la page abandonne (quatrième revue, constat 1). */
export const DELAI_GESTE_COUPURE_MS = 8_000;
/** L'adresse de la page et de son échange. */
export const CHEMIN_COUPURE = '/coupure';
/** La forme d'un jeton : 32 octets en base64url (`jetonAuHasard`, crypto.ts). */
export const FORME_JETON_COUPURE = /^[A-Za-z0-9_-]{43}$/;

/** Les mots de la page, écrits par UX (`docs/etape-6/rapports/coupure-mots-ux.md`, réponses 1 et 2). Ils vivent ici,
 *  pas dans l'application : la page n'est pas dans l'application, et rien de `public/` ne change (règle 0). Le script
 *  de la page n'en écrit aucun : il montre ou cache ceux-ci, et recopie « Un instant… » dans le bouton touché. */
export const MOTS_COUPURE = {
  titre: 'Couper Elenchos',
  /** À l'ouverture, jusqu'à ce qu'un état arrive ; et à la place du texte du bouton touché, le temps de la réponse. */
  attente: 'Un instant…',
  ouvert: 'Le jeu est ouvert.',
  couper: 'Couper le jeu maintenant',
  // La phrase citée est celle de l'application (public/textes/commun.js, `injoignable` ; D-118 point 10 a).
  ouvertSuite: 'Les joueurs liront « Elenchos ne répond pas. Réessaie dans un moment. » Rien n\'est effacé.',
  coupe: 'Le jeu est coupé depuis {heure}.',
  /** Au-dessus du lien : une condition se lit avant le geste qu'elle encadre. */
  coupeSuite: 'Rouvrez seulement avec l\'équipe, une fois la cause de la fuite réparée.',
  rouvrir: 'Rouvrir le jeu',
  /** La confirmation de « Rouvrir le jeu », dans la page, à la place du lien. « Couper » n'en a pas. */
  rouvrirQuestion: 'Rouvrir le jeu pour tous les joueurs ?',
  rouvrirOui: 'Oui, rouvrir le jeu',
  rouvrirNon: 'Non, le laisser coupé',
  /** L'erreur, sur trois lignes : l'essai a échoué, sans accuser le lien ; quoi faire ; le geste de secours. */
  refuse: 'Ce lien n\'a pas marché.',
  refuseReessayer: 'Vérifiez votre connexion, puis touchez de nouveau le lien de votre e-mail.',
  refuseSecours: 'S\'il ne marche toujours pas, coupez par Scalingo, avec l\'équipe.',
} as const;

/** L'empreinte d'un jeton de coupure : SHA-256, en hexadécimal, sans clé (migration 0013). */
export function empreinteDuLienDeCoupure(jeton: string): string {
  return createHash('sha256').update(jeton, 'utf8').digest('hex');
}

/** Vrai si `jeton` est celui dont la base garde l'empreinte. À temps constant ; faux sans empreinte. */
export function lienDeCoupureValable(jeton: string, empreinte: string | null): boolean {
  if (empreinte === null || !/^[0-9a-f]{64}$/.test(empreinte) || !FORME_JETON_COUPURE.test(jeton)) return false;
  return timingSafeEqual(createHash('sha256').update(jeton, 'utf8').digest(), Buffer.from(empreinte, 'hex'));
}

/** L'heure de la coupure, à Paris, telle que la page la dit : « 21 h 04 » le jour même ; « le 23 décembre à 21 h 04 »
 *  un autre jour (l'année en plus si elle n'est pas la même). Le porteur la recopie dans sa note datée. */
export function heureDeLaCoupure(depuis: Date, maintenant: Date): string {
  const p = partiesParis(depuis);
  const heure = `${p.heure} h ${String(p.minute).padStart(2, '0')}`;
  const aujourdhui = partiesParis(maintenant).dateISO;
  if (p.dateISO === aujourdhui) return heure;
  const [annee, mois, jour] = p.dateISO.split('-').map(Number) as [number, number, number];
  const an = p.dateISO.slice(0, 4) === aujourdhui.slice(0, 4) ? '' : ` ${annee}`;
  return `le ${jour === 1 ? '1er' : String(jour)} ${MOIS[mois - 1] as string}${an} à ${heure}`;
}

/** La phrase de l'état coupé, typographiée : « Le jeu est coupé depuis 21 h 04. ». */
export function phraseDeLaCoupure(depuis: Date, maintenant: Date): string {
  return typographier(MOTS_COUPURE.coupe.replace('{heure}', heureDeLaCoupure(depuis, maintenant)));
}

export type ActionCoupure = 'lire' | 'couper' | 'rouvrir';
/** La réponse de `POST /coupure` : l'état, ou le refus du lien. */
export type ReponseCoupure =
  | { statut: 200; corps: { etat: 'ouvert' } | { etat: 'coupe'; phrase: string } }
  | { statut: 403; corps: { etat: 'refuse' } };

export type Coupure = {
  /** Vrai si le jeu est coupé, selon le dernier état connu ; vrai aussi tant qu'aucune lecture n'a réussi. */
  estCoupe(): boolean;
  /** Vrai si `jeton` répond à la dernière empreinte lue en base (à temps constant). Ne lit pas la base : c'est le tri du
   *  limiteur, pas la décision, que `traiter` prend toujours sur l'empreinte relue. */
  lienConnu(jeton: unknown): boolean;
  /** La première lecture, avant d'écouter. Lève si la base ne répond pas : le serveur ne démarre pas. */
  lire(): Promise<void>;
  /** Une relecture : le dernier état connu tient si la base ne répond pas. Ne lève jamais. */
  relire(): Promise<void>;
  /** Lance la relecture toutes les `periodeMs`, et le planificateur si le jeu est ouvert. */
  demarrer(): void;
  /** Arrête la relecture (pas le planificateur : principal.ts l'arrête à part, à l'arrêt du serveur). */
  arreter(): void;
  /** `POST /coupure` : le corps JSON de la demande, déjà lu. */
  traiter(corps: unknown): Promise<ReponseCoupure>;
  /** `GET /coupure` et les deux fichiers de la page. null pour toute autre adresse. */
  servir(methode: string, chemin: string): PageServie | null;
};

export type DependancesCoupure = {
  /** Le module des comptes (migration 0013 : il lit la ligne et n'en change que l'instant). `connect` : les deux
   *  écritures passent dans une transaction courte, pour porter leur délai côté base. */
  pool: Pick<pg.Pool, 'query' | 'connect'>;
  journal: Journal;
  horloge: Horloge;
  /** Arrêté à la coupure, relancé à la réouverture. Absent : rien. */
  planificateur?: Pick<Planificateur, 'demarrer' | 'arreter'>;
  periodeMs?: number;
  /** L'échéance d'un geste (`DELAI_GESTE_COUPURE_MS`), abaissée par les tests. */
  delaiGesteMs?: number;
  minuteur?: Minuteur;
};

const minuteurSysteme: Minuteur = {
  attendre(ms, suite) {
    const t = setTimeout(suite, ms);
    t.unref(); // le serveur tient le processus en vie ; un test qui oublie `arreter` ne reste pas bloqué
    return { annuler: () => clearTimeout(t) };
  },
};

const LIRE = 'SELECT coupe_depuis, empreinte_lien FROM coupure';
const COUPER = 'UPDATE coupure SET coupe_depuis = coalesce(coupe_depuis, $1) WHERE empreinte_lien = $2 RETURNING coupe_depuis';
const ROUVRIR = 'UPDATE coupure SET coupe_depuis = NULL WHERE empreinte_lien = $1 RETURNING coupe_depuis';

type Ligne = { coupe_depuis: Date | null; empreinte_lien: string | null };
/** Une requête de la coupure, avec son délai (`query_timeout`, lu par pg à chaque requête). */
const requete = (text: string, values: unknown[] = []) => ({ text, values, query_timeout: DELAI_REQUETE_COUPURE_MS });

function lireDemande(corps: unknown): { jeton: string; action: ActionCoupure } | null {
  if (!corps || typeof corps !== 'object' || Array.isArray(corps)) return null;
  const { jeton, action } = corps as Record<string, unknown>;
  if (typeof jeton !== 'string' || !FORME_JETON_COUPURE.test(jeton)) return null;
  if (action !== 'lire' && action !== 'couper' && action !== 'rouvrir') return null;
  return { jeton, action };
}

/** La page, faite une fois : fixe, sans aucune donnée. « Un instant… » se voit d'abord ; les trois états sont cachés, le
 *  script montre le bon. Les états sont dans une zone annoncée par VoiceOver (`aria-live`). La police grasse est
 *  préchargée : sinon, demandée à l'apparition de la question seulement, elle faisait sauter « Oui » sous le doigt
 *  (cinquième revue de code de la coupure, constat 2). */
export function pageDeCoupure(): Buffer {
  const m = (s: string) => echapper(typographier(s));
  return Buffer.from(`<!doctype html>
<html lang="fr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="referrer" content="no-referrer">
<meta name="robots" content="noindex, nofollow">
<meta name="color-scheme" content="light dark">
<title>${m(MOTS_COUPURE.titre)}</title>
<link rel="stylesheet" href="/pages/pages.css">
<link rel="stylesheet" href="/pages/coupure.css">
<link rel="preload" href="/polices/alegreya-sans-700.woff2" as="font" type="font/woff2" crossorigin>
<script src="/pages/coupure.js" defer></script>
</head>
<body>
<main class="page">
<h1>${m(MOTS_COUPURE.titre)}</h1>
<div id="etats" aria-live="polite">
<div id="attente">
<p class="chapeau" id="mot-attente">${m(MOTS_COUPURE.attente)}</p>
</div>
<div id="ouvert" hidden>
<p class="chapeau" id="phrase-ouvert" tabindex="-1">${m(MOTS_COUPURE.ouvert)}</p>
<button type="button" class="btn1" id="couper">${m(MOTS_COUPURE.couper)}</button>
<p>${m(MOTS_COUPURE.ouvertSuite)}</p>
</div>
<div id="coupe" hidden>
<p class="chapeau" id="depuis" tabindex="-1"></p>
<p>${m(MOTS_COUPURE.coupeSuite)}</p>
<button type="button" class="lien" id="rouvrir">${m(MOTS_COUPURE.rouvrir)}</button>
<div id="confirmation" hidden>
<p class="question" id="question" tabindex="-1">${m(MOTS_COUPURE.rouvrirQuestion)}</p>
<button type="button" class="btn1" id="oui">${m(MOTS_COUPURE.rouvrirOui)}</button>
<button type="button" class="lien" id="non">${m(MOTS_COUPURE.rouvrirNon)}</button>
</div>
</div>
<div id="refuse" hidden>
<p class="chapeau" id="phrase-refuse" tabindex="-1">${m(MOTS_COUPURE.refuse)}</p>
<p>${m(MOTS_COUPURE.refuseReessayer)}</p>
<p>${m(MOTS_COUPURE.refuseSecours)}</p>
</div>
</div>
</main>
</body>
</html>
`, 'utf8');
}

/** Les fichiers de la page : sa feuille de style (les boutons, sur la feuille des pages, inchangée) et son script. */
const FICHIERS_COUPURE: Readonly<Record<string, { fichier: string; type: string }>> = {
  '/pages/coupure.css': { fichier: 'coupure.css', type: 'text/css; charset=utf-8' },
  '/pages/coupure.js': { fichier: 'coupure.js', type: 'text/javascript; charset=utf-8' },
};
const CSP_FICHIER = "default-src 'none'; frame-ancestors 'none'; base-uri 'none'";

export function creerCoupure(d: DependancesCoupure): Coupure {
  const periode = d.periodeMs ?? PERIODE_RELECTURE_MS;
  const delaiGeste = d.delaiGesteMs ?? DELAI_GESTE_COUPURE_MS;
  const minuteur = d.minuteur ?? minuteurSysteme;
  let etat: 'inconnu' | 'ouvert' | 'coupe' = 'inconnu';
  let enMarche = false;
  let generation = 0;
  let attente: { annuler(): void } | null = null;
  let enPanne = false;
  let empreinteConnue: string | null = null;
  let file: Promise<unknown> = Promise.resolve();
  /** Vrai tant qu'une relecture demandée après une écriture échouée attend son tour (troisième revue, constat 2). */
  let relectureEnAttente = false;

  // La page et ses fichiers, faits une fois : un fichier manquant arrête le démarrage.
  const pages = new Map<string, PageServie>([
    [CHEMIN_COUPURE, { route: 'GET /coupure', statut: 200, type: 'text/html; charset=utf-8', csp: CSP_INVITATION, corps: pageDeCoupure() }],
    ...Object.entries(FICHIERS_COUPURE).map(([chemin, f]): [string, PageServie] => [chemin, {
      route: 'GET (fichier)', statut: 200, type: f.type, csp: CSP_FICHIER, corps: readFileSync(join(DOSSIER_PAGES, f.fichier)),
    }]),
  ]);

  /** Une lecture ou un changement à la fois, dans l'ordre d'arrivée. */
  function enFile<T>(travail: () => Promise<T>): Promise<T> {
    const suite = file.then(travail, travail);
    file = suite.catch(() => undefined);
    return suite;
  }

  /** Une connexion du pool, avant l'échéance du geste. Arrivée trop tard, elle est rendue au pool dès qu'elle vient. */
  async function connexionAvant(echeance: number): Promise<pg.PoolClient> {
    const reste = echeance - performance.now();
    if (reste <= 0) throw new Error('coupure: geste hors délai');
    const attendue = d.pool.connect();
    let minuterie: ReturnType<typeof setTimeout> | undefined;
    const delai = new Promise<never>((_, rejeter) => {
      minuterie = setTimeout(() => rejeter(new Error('coupure: geste hors délai')), reste);
    });
    try {
      return await Promise.race([attendue, delai]);
    } catch (e) {
      attendue.then((c) => c.release(), () => undefined);
      throw e;
    } finally {
      clearTimeout(minuterie);
    }
  }

  /** Une écriture, dans sa transaction, sous le délai de la base et avant l'échéance du geste. Après une erreur, la
   *  connexion est fermée et non rendue au pool : la base annule tout ce qui n'est pas validé. Une fois `BEGIN` parti,
   *  un échec demande une relecture : la base a pu valider. La connexion est prise hors du `try` : une échéance passée
   *  avant, ou une connexion qui ne vient pas, n'en demande pas, puisque rien n'a pu être validé (quatrième revue,
   *  constat 2). Une échéance passée juste avant `COMMIT` lève dans le `try`, et demande donc une relecture alors que
   *  rien n'a pu être validé : une lecture de trop, sur une base déjà lente, sans effet sur l'état ; laissée telle
   *  quelle, pour garder un seul chemin d'échec après `BEGIN` (cinquième revue, constat 5). */
  async function ecrire(text: string, values: unknown[], echeance: number): Promise<Ligne[]> {
    const client = await connexionAvant(echeance);
    let casse: Error | undefined;
    try {
      await client.query(requete('BEGIN'));
      await client.query(requete(`SET LOCAL statement_timeout = ${DELAI_ECRITURE_COUPURE_MS}`));
      const r = await client.query<Ligne>(requete(text, values));
      // Échéance passée : la page a peut-être déjà dit « Ce lien n'a pas marché. ». Rien n'est validé.
      if (performance.now() > echeance) throw new Error('coupure: geste hors délai');
      await client.query(requete('COMMIT'));
      return r.rows;
    } catch (e) {
      casse = e instanceof Error ? e : new Error('coupure: écriture interrompue');
      // Si la base a validé et que sa réponse s'est perdue, ce serveur le voit tout de suite, sans attendre la relecture
      // des 10 secondes (troisième revue, constat 2 : une seule attend à la fois).
      relireApresEchec();
      throw e;
    } finally {
      client.release(casse);
    }
  }

  async function lireLaLigne(): Promise<Ligne> {
    const r = await d.pool.query<Ligne>(requete(LIRE));
    const l = r.rows[0];
    if (r.rows.length !== 1 || l === undefined) throw new Error('coupure: ligne absente');
    return l;
  }

  /** Prend l'état lu ou écrit en base. Un changement s'écrit au journal et arrête ou relance le planificateur. */
  function appliquer(depuis: Date | null, empreinte?: string | null): void {
    if (empreinte !== undefined) empreinteConnue = empreinte;
    const avant = etat;
    const apres = depuis === null ? 'ouvert' : 'coupe';
    etat = apres;
    if (avant === apres) return;
    if (apres === 'coupe') {
      d.journal.ecrire({ evenement: 'coupure', detail: 'jeu coupe' });
      d.planificateur?.arreter();
      return;
    }
    if (avant === 'coupe') d.journal.ecrire({ evenement: 'coupure', detail: 'jeu rouvert' });
    if (enMarche) d.planificateur?.demarrer();
  }

  async function relecture(): Promise<void> {
    try {
      const l = await lireLaLigne();
      enPanne = false;
      appliquer(l.coupe_depuis, l.empreinte_lien);
    } catch (e) {
      // Le dernier état connu tient. Une seule ligne au journal par panne, pas une toutes les 10 secondes.
      if (!enPanne) d.journal.ecrire({ evenement: 'coupure', erreur: typeErreur(e) });
      enPanne = true;
    }
  }

  function relire(): Promise<void> {
    return enFile(relecture);
  }

  /** Après une écriture échouée : une relecture en file, sauf s'il y en a déjà une qui attend son tour. */
  function relireApresEchec(): void {
    if (relectureEnAttente) return;
    relectureEnAttente = true;
    void enFile(async () => {
      relectureEnAttente = false;
      await relecture();
    });
  }

  function boucle(g: number): void {
    if (!enMarche || g !== generation) return;
    attente = minuteur.attendre(periode, () => { void relire().finally(() => boucle(g)); });
  }

  const reponse = (depuis: Date | null): ReponseCoupure => depuis === null
    ? { statut: 200, corps: { etat: 'ouvert' } }
    : { statut: 200, corps: { etat: 'coupe', phrase: phraseDeLaCoupure(depuis, d.horloge.maintenant()) } };
  const refus: ReponseCoupure = { statut: 403, corps: { etat: 'refuse' } };

  return {
    estCoupe: () => etat !== 'ouvert',
    lienConnu: (jeton) => typeof jeton === 'string' && lienDeCoupureValable(jeton, empreinteConnue),
    lire: () => enFile(async () => {
      const l = await lireLaLigne();
      appliquer(l.coupe_depuis, l.empreinte_lien);
    }),
    relire,
    demarrer() {
      if (enMarche) return;
      enMarche = true;
      generation += 1;
      boucle(generation);
      if (etat === 'ouvert') d.planificateur?.demarrer();
    },
    arreter() {
      enMarche = false;
      generation += 1;
      attente?.annuler();
      attente = null;
    },
    traiter(corps) {
      const demande = lireDemande(corps);
      if (demande === null) return Promise.resolve(refus);
      // L'échéance est prise à l'arrivée : l'attente dans la file compte.
      const echeance = performance.now() + delaiGeste;
      return enFile(async () => {
        // Un geste déjà hors délai à son tour ne lit même pas la ligne (quatrième revue, constat 2).
        if (demande.action !== 'lire' && performance.now() > echeance) throw new Error('coupure: geste hors délai');
        const l = await lireLaLigne();
        appliquer(l.coupe_depuis, l.empreinte_lien);
        if (!lienDeCoupureValable(demande.jeton, l.empreinte_lien)) return refus;
        if (demande.action === 'lire') return reponse(l.coupe_depuis);
        // L'empreinte est redite dans le changement : un lien retiré entre-temps ne change rien.
        const empreinte = l.empreinte_lien as string;
        // Un échec avant l'écriture (la lecture, un lien faux, la connexion) ne demande pas de relecture (troisième revue,
        // constat 2) ; après `BEGIN`, `ecrire` la demande.
        const lignes = demande.action === 'couper'
          ? await ecrire(COUPER, [d.horloge.maintenant(), empreinte], echeance)
          : await ecrire(ROUVRIR, [empreinte], echeance);
        const ecrite = lignes[0];
        if (lignes.length !== 1 || ecrite === undefined) return refus;
        appliquer(ecrite.coupe_depuis);
        return reponse(ecrite.coupe_depuis);
      });
    },
    servir(methode, chemin) {
      if (methode !== 'GET' && methode !== 'HEAD') return null;
      return pages.get(chemin) ?? null;
    },
  };
}
