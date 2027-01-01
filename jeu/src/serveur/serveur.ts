// Le serveur HTTP du jeu (CONTRAT.md, parties 1, 4 et 6 ; DECISIONS-TECHNIQUES 1.8 et 1.10). Étape 1, travail D
// (16 octobre 2026). Origine : test-18h/src/serveur.ts (12 octobre 2026), adapté. Repris : `node:http` sans cadre web,
// le corps lu jusqu'à 16 Kio, les en-têtes de sécurité, « rien dans les adresses » (P-08), la redirection vers https
// derrière le routeur de Scalingo, le journal à listes fermées (P-07), un limiteur sans aucune adresse internet gardée
// (limiteur.ts : seule une empreinte, en mémoire, un quart d'heure au plus).
// Changé pour l'application :
// - plus de cookie ni de contrôle d'origine par cookie : la session est un jeton dans `Authorization: Bearer`
//   (sessions.ts) ;
// - CORS pour la seule origine de l'application, `capacitor://localhost` : `GET` et `POST`, et les trois en-têtes
//   `Authorization`, `Content-Type`, `Elenchos-Fabrication`, sans identifiants de navigateur. Une demande venue d'une
//   autre origine reçoit `origine_refusee` ; nos propres pages (l'adresse publique) sont acceptées. Une demande SANS
//   origine n'est acceptée que sur `POST /api/recu`, que l'extension envoie (les navigateurs donnent toujours une
//   origine à une demande d'une autre adresse, et à tout `POST`) ;
// - la version minimale : `fabricationMinimale` dans chaque enveloppe, et `mise_a_jour_requise` (426) à toute demande
//   dont l'en-tête `Elenchos-Fabrication` porte un numéro plus petit, jamais à `GET /api/etat` ;
// - l'enveloppe `Reponse<T>` du contrat, et le routeur typé contre `Routes` (routeur.ts) ;
// - le limiteur (limiteur.ts ; revue de code du 21 décembre 2026, A4, I1, I2, I4) : un compteur par session ; sans
//   session, un par client (son adresse, ramenée à une empreinte) et une limite haute commune ; les jetons de session
//   inconnus, comptés par client AVANT de chercher la session en base ; `POST /api/creer` et l'accord sans session, qui
//   crée un joueur provisoire, partagent les leurs, par client et en tout (revue de code, seconde passe, F2), et l'accord
//   a en plus le sien, par lien ; `POST /api/recu`, à part. Un refus ne compte jamais. Tout seau vide est de nouveau
//   plein au bout d'un quart d'heure (le message fixe « réessaie dans un quart d'heure » reste vrai).
// Non repris : les pages et la page de résultats du test, le code d'accès du porteur, les codes d'essai.
// La porte web (D-094, 22 décembre 2026 ; CONTRAT.md, partie 12), seulement si VOIE_WEB vaut « oui » (`config.voieWeb`).
// Réglage éteint, rien de ce qui suit n'existe, et le serveur répond octet pour octet comme avant (règle 0 du cahier,
// docs/etape-6/android-construction.md) : `/jouer/…` et `/preparer-message` comme une adresse inconnue,
// `POST /api/abonnement/web` comme une route inconnue, l'en-tête `Elenchos-Porte` ignoré. Allumée :
// - C2 : les adresses de la porte web (porte-web.ts) ;
// - C3 : une demande qui porte `Elenchos-Porte: web`, venue de l'adresse publique, est de la porte web
//   (`Contexte.porte`) ; toute autre valeur de cet en-tête est refusée (`requete_invalide`). L'application ne peut pas
//   l'envoyer : il n'est pas dans les en-têtes permis de sa demande préalable ;
// - C4 : une demande sans `Origin`, mais avec `Sec-Fetch-Site: same-origin`, vaut l'adresse publique. Chrome n'écrit pas
//   `Origin` sur un `GET` de la même adresse ; `Sec-Fetch-Site` est posé par le navigateur, aucune page ne peut le
//   changer, et une demande hors navigateur peut de toute façon écrire l'en-tête `Origin` qu'elle veut ;
// - C6 : le retour de Google d'une connexion de la porte web mène à sa page (connexion.ts) ; avant même de lire la
//   connexion, son état (« web- ») suffit pour ne jamais mener un navigateur à `elenchos://`.
// La coupure en un geste (D-102, 23 décembre 2026 ; CONTRAT.md, partie 13 ; coupure.ts), si elle est montée
// (principal.ts la monte toujours) : sa page `/coupure`, ses deux fichiers et `POST /coupure` sont toujours servis. Jeu
// coupé, avant tout aiguillage : `/api/…` et `/dev/…` répondent 503 en texte nu, avec `Retry-After`, sans
// `Access-Control-Allow-Origin` (la demande préalable de l'application comprise) et sans rien lire de la demande ; le
// retour de Google mène à l'application (ou à la page de la porte web) sans appeler la base. Le reste est servi comme
// d'habitude : les pages fixes, le fichier d'association, les fichiers de la porte web. Jeu ouvert, rien ne change
// (règle 0) : le contrôle ne lit qu'un état en mémoire.

import { randomBytes } from 'node:crypto';
import { createServer, type IncomingMessage, type Server, type ServerResponse } from 'node:http';
import type pg from 'pg';
import type { CodeErreur, Horloge as HorlogeContrat, Reponse } from '../contrat.ts';
import { CHEMIN_ASSOCIATION, fichierAssociation } from './association.ts';
import type { Config } from './config.ts';
import { fermetureDuJour, jourDeJeu, type Horloge } from './horloge.ts';
import { ROUTES, typeErreur, type Detail, type Journal, type Route } from './journal.ts';
import { CORPS_INDISPONIBLE, type Pages } from './pages.ts';
import { estUnEtatWeb, retourWebSansCode } from './connexion.ts';
import { CHEMIN_COUPURE, type Coupure, type ReponseCoupure } from './coupure.ts';
import type { PorteWeb } from './porte-web.ts';
import { PasEncoreConstruit, STATUTS, type Contexte, type NomRoute, type RouteServie, type TableDesRoutes } from './routeur.ts';
import { estUneLecture } from './routes/index.ts';
import { adresseDuClient, creerCompteur, creerEmpreinteMemoire, FENETRE_MS, PAS_DE_L_OUBLI_MS, passer, type Compteur } from './limiteur.ts';
import { jetonDeLEntete, lireSession, type SessionLue } from './sessions.ts';

/** L'origine de l'interface embarquée (Capacitor, iOS). */
export const ORIGINE_APPLICATION = 'capacitor://localhost';
const ENTETES_PERMIS = ['authorization', 'content-type', 'elenchos-fabrication'];
const TAILLE_MAX_CORPS = 16_384;
/** Jeu coupé : dans combien de secondes réessayer (`Retry-After`), comme le dit l'application (« Réessaie dans quelques
 *  minutes »). */
export const ATTENTE_COUPURE_S = 300;

/** Le limiteur (CONTRAT.md, 1.7 ; limiteur.ts) : combien de demandes par quart d'heure. */
export const LIMITES = {
  fenetreMs: FENETRE_MS,
  parSession: 600,
  /** Sans session, pour un même client (une adresse internet, ou le préfixe /64 d'une IPv6). */
  sansSession: 300,
  /** Sans session, tous les clients ensemble : la limite haute, contre l'emballement. */
  sansSessionEnTout: 30_000,
  /** Les jetons de session inconnus d'un même client (I2) : chacun coûte une lecture de la base. Au-delà, ce client
   *  ne fait plus chercher de session, jusqu'à ce que son seau se remplisse. */
  jetonsInconnus: 30,
  /** `POST /api/creer` (un lien de créateur tiré par l'application) et `POST /api/accord` sans session (un joueur
   *  provisoire créé, F2), ensemble : par client, et en tout. Un créateur en dépense deux, un invité un. */
  creer: 10,
  creerEnTout: 300,
  /** `POST /api/accord` sans session, pour un même lien (I4) : chaque accord crée un joueur provisoire. */
  accordParLien: 3,
  recu: 3000,
  /** `POST /coupure` : les refus du lien (faux jeton, lien retiré, corps sans lien), par client et en tout. Seuls les
   *  refus comptent, dans des seaux à eux : le jeton juste n'y passe pas (il est reconnu d'abord, en mémoire :
   *  coupure.ts, `lienConnu`), et rien de la coupure ne puise dans les seaux des joueurs (revue de code de la coupure,
   *  constat 2). Une panne de la base n'est pas un refus : le compte pris d'avance est rendu (seconde revue, constat E). */
  coupureRefus: 30,
  coupureRefusEnTout: 300,
  /** `POST /coupure` : le temps de lire le corps. Il est lu avant le limiteur, qui a besoin du jeton ; passé ce délai, la
   *  demande est refusée et sa connexion fermée (seconde revue de code de la coupure, constat D). */
  coupureCorpsMs: 10_000,
};

/**
 * La taille fixe des réponses (DECISIONS-TECHNIQUES.md, 1.18 ; audit de Back-end du 26 décembre 2026,
 * docs/etape-6/rapports/taille-des-reponses-audit-backend.md, partie 3). Le journal de l'hébergeur note la taille de
 * chaque réponse, et tout réseau la voit malgré le chiffrement : sans bourrage, la phrase du jour, « Ta raison… », la
 * fiche, le portrait trahissent une part de la réponse. Pour ces routes, et pour elles seules, toute enveloppe (succès
 * ou refus, sauf les refus d'avant le limiteur et le 429 : `api`) est complétée par des espaces jusqu'à la taille de la route,
 * ou, au-delà, jusqu'à son multiple suivant. Les
 * espaces après le JSON sont du JSON valide (RFC 8259) : `reponse.json()` les accepte, le contrat ne change pas. Chaque
 * taille est la réponse la plus grande que permettent les bornes du contrat, arrondie au Kio supérieur ; le calcul est
 * fait, et vérifié, par tests/socle/taille-fixe-sans-base.test.ts. `moi/titres`, `cercle/titres` et l'écran d'un
 * proche ont une liste sans fin (les semaines, les surprises) : leur taille couvre quatre semaines, dix surprises, et la
 * suite va au multiple suivant. Le fichier des données (`reglages/donnees`) n'a pas de plus grande réponse : un pas de
 * 64 Kio, et le multiple qui le contient. Les routes du défi et du miroir y sont aussi : elles trahissent la réponse de l'entrant, sa raison,
 * le verdict d'un pari. Toute réponse de ces routes porte le type `TYPE_TAILLE_FIXE`. Liste fermée : une route ajoutée
 * ici l'est par une décision écrite.
 */
export const TAILLES_FIXES: Readonly<Partial<Record<Route, number>>> = Object.freeze({
  // Route : sa taille, puis, en commentaire, la réponse la plus grande calculée (octets).
  'GET /api/etat': 3 * 1024, // 2 948, avec trois annonces d'arrivée
  'GET /api/aujourdhui': 8 * 1024, // 8 059 (7 956 avant les champs du soir sans texte, D-198)
  // 8 212 : les champs du soir sans texte (D-198, 103 octets au plus) passent les 8 Kio (8 109 avant) ; ils valent la même
  // chose pour tous les joueurs ce jour-là (le calendrier, et l'arrivée dans un cercle pour « pas de texte hier »).
  'POST /api/repondre': 9 * 1024,
  'POST /api/deviner/ouvrir': 8 * 1024, // 8 059, comme Aujourd'hui, que chaque geste rend
  'POST /api/deviner/poser': 8 * 1024, // 8 059
  'POST /api/deviner/pourquoi': 8 * 1024, // 8 059
  'POST /api/deviner/passer': 8 * 1024, // 8 059
  'POST /api/deviner/valider': 8 * 1024, // 8 059
  'GET /api/revelation': 55 * 1024, // 55 684
  'POST /api/fiche': 10 * 1024, // 9 352
  'GET /api/moi': 3 * 1024, // 2 532
  'POST /api/proche': 11 * 1024, // 11 246, avec dix surprises
  'POST /api/cercle/voir': 10 * 1024, // 9 502
  'GET /api/moi/titres': 14 * 1024, // 14 099, avec quatre semaines
  'POST /api/cercle/titres': 35 * 1024, // 35 274, avec quatre semaines
  // Le fichier des données : sans fin, toutes les réponses en toutes lettres ; un pas de 64 Kio, sans plus grande réponse.
  'GET /api/reglages/donnees': 64 * 1024,
  // Le défi et le miroir (ajoutés le 26 décembre 2026).
  'POST /api/lien': 5 * 1024, // 4 123
  'GET /api/entree': 5 * 1024, // 4 104
  'POST /api/entree/repondre': 4 * 1024, // 3 339
  'GET /api/entree/bilan': 1024, // 904
  'GET /api/miroir': 1024, // 852
  'POST /api/miroir/parier': 1024, // 708
});

/** Le type des réponses de taille fixe : du JSON, sous un nom que le routeur de Scalingo ne compresse pas. Il compresse
 *  `application/json` pour tout client qui accepte gzip, et la page ne dit pas qu'il respecte `no-transform` ; or une
 *  compression réduirait les espaces à presque rien, et la longueur dépendrait de nouveau du contenu (DECISIONS-TECHNIQUES.md,
 *  1.18, « La compression chez Scalingo », avec la page lue et sa date). L'application lit la réponse par
 *  `reponse.json()`, qui ignore le type : aucune nouvelle fabrication. */
export const TYPE_TAILLE_FIXE = 'application/vnd.elenchos+json; charset=utf-8';

/** Le corps d'une réponse de taille fixe : le JSON, puis des espaces jusqu'à `taille`, ou jusqu'au plus petit multiple
 *  de `taille` qui le contient. */
export function bourrer(json: string, taille: number): Buffer {
  const octets = Buffer.byteLength(json, 'utf8');
  const corps = Buffer.alloc(Math.max(1, Math.ceil(octets / taille)) * taille, 0x20);
  corps.write(json, 0, 'utf8');
  return corps;
}

export type DependancesServeur = {
  /** `voieWeb` : absent vaut faux (la porte web éteinte). */
  config: Pick<Config, 'enLigne' | 'protege' | 'adressePublique' | 'secretSession' | 'fabricationMinimale' | 'association'>
    & Partial<Pick<Config, 'voieWeb'>>;
  pools: { comptes: pg.Pool };
  horloge: Horloge;
  /** 1 en ligne ; plus en local, horloge accélérée (CONTRAT.md, partie 5). */
  vitesse: number;
  journal: Journal;
  table: TableDesRoutes;
  recu(corps: unknown, maintenant: Date): Promise<void>;
  /** Le retour de Google (travail 2-3 ; connexion.ts) : l'adresse où mener la feuille du système. Absent : 404. */
  retourGoogle?: (parametres: URLSearchParams, maintenant: Date) => Promise<string>;
  /** Les pages web et leurs fichiers (travail 2-10 ; pages.ts). Absentes : 404. */
  pages?: Pages;
  /** La porte web (porte-web.ts) : servie seulement si `config.voieWeb`. Absente : 404. */
  porteWeb?: PorteWeb | null;
  /** La coupure en un geste (coupure.ts). Absente : jamais coupé, et `/coupure` est une adresse inconnue. */
  coupure?: Coupure | null;
  /** Vrai derrière le routeur de Scalingo : l'adresse du client se lit alors dans `X-Forwarded-For` (limiteur.ts).
   *  Par défaut, `config.enLigne`. */
  derriereLeRouteur?: boolean;
};

/** Ce que le journal dira d'une demande : sa route (liste fermée) et, s'il y a lieu, un détail (liste fermée). */
/** `tailleFixe` : vrai dès que la demande a passé les refus d'avant le limiteur (origine, « ? », porte, fabrication,
 *  adresse inconnue). Un refus levé ensuite garde la taille fixe de sa route ; un refus d'avant part nu (voir `api`). */
type Suivi = { route: Route; detail?: Detail; tailleFixe?: boolean };

class ErreurDemande extends Error {
  override name = 'Error';
  readonly code: CodeErreur;
  constructor(code: CodeErreur) {
    super(code);
    this.code = code;
  }
}

async function lireCorps(req: IncomingMessage): Promise<string> {
  const morceaux: Buffer[] = [];
  let taille = 0;
  for await (const m of req) {
    const b = m as Buffer;
    taille += b.length;
    if (taille > TAILLE_MAX_CORPS) throw new ErreurDemande('requete_invalide');
    morceaux.push(b);
  }
  return Buffer.concat(morceaux).toString('utf8');
}

/** Le corps JSON d'un POST : un objet ; null si le corps est vide (une route sans envoi, comme
 *  `POST /api/deconnexion`, accepte un corps vide ou `{}`). Tout autre corps exige `Content-Type: application/json`. */
async function lireJson(req: IncomingMessage): Promise<Record<string, unknown> | null> {
  const texte = await lireCorps(req);
  if (texte === '') return null;
  if (!/^application\/json(;|$)/.test(req.headers['content-type'] ?? '')) throw new ErreurDemande('requete_invalide');
  try {
    const v: unknown = JSON.parse(texte);
    if (v && typeof v === 'object' && !Array.isArray(v)) return v as Record<string, unknown>;
  } catch { /* plus bas */ }
  throw new ErreurDemande('requete_invalide');
}

/** Le corps JSON d'un POST, lu en `ms` au plus ; passé ce délai, `requete_invalide`, et la connexion est fermée après
 *  la réponse (la lecture en cours échoue alors d'elle-même). */
async function lireJsonAvant(req: IncomingMessage, res: ServerResponse, ms: number): Promise<Record<string, unknown> | null> {
  let minuteur: NodeJS.Timeout | undefined;
  const delai = new Promise<never>((_, rejeter) => {
    minuteur = setTimeout(() => {
      res.setHeader('Connection', 'close');
      rejeter(new ErreurDemande('requete_invalide'));
    }, ms);
  });
  try {
    return await Promise.race([lireJson(req), delai]);
  } finally {
    clearTimeout(minuteur);
  }
}

/** Vide le corps d'une demande qu'on ne lit pas, sans le garder. */
async function ignorerCorps(req: IncomingMessage): Promise<void> {
  let taille = 0;
  for await (const m of req) {
    taille += (m as Buffer).length;
    if (taille > TAILLE_MAX_CORPS) throw new ErreurDemande('requete_invalide');
  }
}

export function creerServeur(d: DependancesServeur): Server {
  const { config, journal, horloge } = d;
  const voieWeb = config.voieWeb === true;
  const derriereLeRouteur = d.derriereLeRouteur ?? config.enLigne;
  const empreinteMemoire = creerEmpreinteMemoire();
  const compteurs = {
    session: creerCompteur(horloge, LIMITES.parSession),
    client: creerCompteur(horloge, LIMITES.sansSession),
    tous: creerCompteur(horloge, LIMITES.sansSessionEnTout),
    jetonsInconnus: creerCompteur(horloge, LIMITES.jetonsInconnus),
    creer: creerCompteur(horloge, LIMITES.creer),
    creerEnTout: creerCompteur(horloge, LIMITES.creerEnTout),
    accordParLien: creerCompteur(horloge, LIMITES.accordParLien),
    recu: creerCompteur(horloge, LIMITES.recu),
    coupureRefus: creerCompteur(horloge, LIMITES.coupureRefus),
    coupureRefusEnTout: creerCompteur(horloge, LIMITES.coupureRefusEnTout),
  };
  // L'oubli dans le temps (limiteur.ts) : toutes les 30 secondes, même sans demande ; arrêté avec le serveur.
  const oubli = setInterval(() => { for (const c of Object.values(compteurs)) c.oublier(); }, PAS_DE_L_OUBLI_MS);
  oubli.unref();
  /** L'empreinte du client d'une demande : jamais son adresse (limiteur.ts). */
  const clientDe = (req: IncomingMessage): string => empreinteMemoire(adresseDuClient(req, derriereLeRouteur));
  /** Les compteurs d'une demande sans session : son client, et tous les clients. */
  const sansSession = (client: string): [Compteur, string][] => [[compteurs.client, client], [compteurs.tous, '']];
  const routesDuContrat = new Set<string>(ROUTES);
  /** Ce qui n'existe que porte web allumée : réglage éteint, ces routes et ces pages sont « (autre) », comme une adresse
   *  inconnue. */
  const routesDeLaPorteWeb = new Set<string>(['POST /api/abonnement/web', 'GET /jouer/', 'GET /jouer/connexion', 'GET /preparer-message']);
  const coupure = d.coupure ?? null;
  /** De même, sans la coupure (un serveur de test monté sans elle), sa page et son échange sont « (autre) ». */
  const routesDeLaCoupure = new Set<string>(['GET /coupure', 'POST /coupure']);
  const routeConnue = (cle: string): boolean => routesDuContrat.has(cle) && (voieWeb || !routesDeLaPorteWeb.has(cle))
    && (coupure !== null || !routesDeLaCoupure.has(cle));

  function horlogeDe(maintenant: Date): HorlogeContrat {
    return { instant: maintenant.toISOString(), bascule: fermetureDuJour(jourDeJeu(maintenant)).toISOString(), vitesse: d.vitesse };
  }

  function entetesCommuns(res: ServerResponse, origineApp: boolean): void {
    res.setHeader('Cache-Control', 'no-store');
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Referrer-Policy', 'no-referrer');
    res.setHeader('Content-Security-Policy', "default-src 'none'; frame-ancestors 'none'; base-uri 'none'");
    res.setHeader('X-Robots-Tag', 'noindex, nofollow');
    res.setHeader('Vary', 'Origin');
    if (config.enLigne) res.setHeader('Strict-Transport-Security', 'max-age=31536000');
    if (origineApp) res.setHeader('Access-Control-Allow-Origin', ORIGINE_APPLICATION);
  }

  /** `route` : celle de la demande, si elle est connue. Une route de `TAILLES_FIXES` reçoit sa taille fixe, sa longueur
   *  (`Content-Length`, jamais un envoi par morceaux) et `no-transform`, qui interdit à un intermédiaire de transformer
   *  la réponse (RFC 9111, 5.2.2.6), donc de la compresser ; et son type, `TYPE_TAILLE_FIXE`, hors de la liste de ce que
   *  le routeur de Scalingo compresse. */
  function envoyer(res: ServerResponse, statut: number, corps: Reponse<unknown>, route?: Route): void {
    const taille = route === undefined ? undefined : TAILLES_FIXES[route];
    if (taille === undefined) {
      res.writeHead(statut, { 'Content-Type': 'application/json; charset=utf-8' });
      res.end(JSON.stringify(corps));
      return;
    }
    const octets = bourrer(JSON.stringify(corps), taille);
    res.setHeader('Cache-Control', 'no-store, no-transform');
    res.writeHead(statut, { 'Content-Type': TYPE_TAILLE_FIXE, 'Content-Length': String(octets.length) });
    res.end(octets);
  }

  /** `sansTexte` : ce que porte `rien_a_reveler`, rendu par son gestionnaire (routeur.ts, `ErreurServie`). */
  function erreur(res: ServerResponse, code: CodeErreur, maintenant: Date, route?: Route, sansTexte?: boolean): void {
    envoyer(res, STATUTS[code], {
      ok: false, fabricationMinimale: config.fabricationMinimale, horloge: horlogeDe(maintenant), erreur: code,
      ...(sansTexte !== undefined ? { sansTexte } : {}),
    }, route);
  }

  /** Une route `/api/` ou `/dev/`. Rend la route pour le journal. */
  async function api(req: IncomingMessage, res: ServerResponse, methode: string, chemin: string, requeteAvecQuestion: boolean,
    suivi: Suivi): Promise<Route> {
    const maintenant = horloge.maintenant();
    const origine = req.headers.origin;
    const origineApp = origine === ORIGINE_APPLICATION;
    // C4 (porte web allumée) : sans `Origin`, `Sec-Fetch-Site: same-origin` vaut l'adresse publique.
    const origineAcceptee = origineApp || origine === config.adressePublique
      || (voieWeb && origine === undefined && req.headers['sec-fetch-site'] === 'same-origin');
    entetesCommuns(res, origineApp);
    const cle = `${methode} ${chemin}`;
    const route: Route = routeConnue(cle) ? (cle as Route) : '(autre)';
    suivi.route = route;

    // La demande préalable du navigateur intégré (CORS) : l'application seulement, GET et POST, les trois en-têtes.
    if (methode === 'OPTIONS') {
      const demandee = String(req.headers['access-control-request-method'] ?? '');
      const entetes = String(req.headers['access-control-request-headers'] ?? '').toLowerCase().split(',').map((x) => x.trim()).filter((x) => x);
      if (!origineApp || !['GET', 'POST'].includes(demandee) || !entetes.every((x) => ENTETES_PERMIS.includes(x))) {
        res.removeHeader('Access-Control-Allow-Origin');
        throw new ErreurDemande('origine_refusee');
      }
      res.writeHead(204, {
        'Access-Control-Allow-Methods': 'GET, POST',
        'Access-Control-Allow-Headers': 'Authorization, Content-Type, Elenchos-Fabrication',
        'Access-Control-Max-Age': '600',
      });
      res.end();
      return route;
    }

    // La réception du message, envoyée par l'extension, sans session et sans origine : 204, quoi qu'il arrive.
    if (cle === 'POST /api/recu') {
      if (origine !== undefined && !origineAcceptee) throw new ErreurDemande('origine_refusee');
      let corps: unknown = null;
      try {
        corps = await lireJson(req);
      } catch { /* un corps illisible ne change rien : 204 */ }
      if (passer([[compteurs.recu, '']])) await d.recu(corps, maintenant);
      res.writeHead(204);
      res.end();
      return 'POST /api/recu';
    }

    if (!origineAcceptee) throw new ErreurDemande('origine_refusee');
    if (requeteAvecQuestion) throw new ErreurDemande('requete_invalide'); // P-08 : rien après « ? »
    // C3 (porte web allumée) : la porte de la demande. Jamais pour l'application.
    let porte: 'web' | undefined;
    if (voieWeb && req.headers['elenchos-porte'] !== undefined) {
      if (req.headers['elenchos-porte'] !== 'web' || origineApp) throw new ErreurDemande('requete_invalide');
      porte = 'web';
    }

    // La version minimale (jamais sur GET /api/etat, par laquelle l'application l'apprend).
    if (cle !== 'GET /api/etat') {
      const f = req.headers['elenchos-fabrication'];
      if (f !== undefined) {
        if (typeof f !== 'string' || !/^[0-9]{1,9}$/.test(f)) throw new ErreurDemande('requete_invalide');
        if (Number(f) < config.fabricationMinimale) {
          suivi.detail = 'mise a jour requise';
          throw new ErreurDemande('mise_a_jour_requise');
        }
      }
    }

    // Une route /dev/ dans un environnement protégé (Scalingo, GitHub) : introuvable, avant même de chercher la route
    // (le deuxième des trois verrous de CONTRAT.md, partie 5 ; dev.ts).
    if (chemin.startsWith('/dev/') && config.protege) throw new ErreurDemande('introuvable');
    // Une route du contrat pas encore construite, une adresse inconnue.
    const servie = (d.table as Record<string, RouteServie<NomRoute> | undefined>)[cle];
    if (route === '(autre)' || servie === undefined) {
      if (route !== '(autre)') suivi.detail = 'pas encore construit';
      throw new ErreurDemande('introuvable');
    }

    // Les refus d'avant ce point (origine, « ? », porte, fabrication, adresse inconnue) partent nus : leur taille ne dépend
    // d'aucune donnée de joueur, et aucun limiteur ne les plafonne encore. Bourrés, ils feraient payer jusqu'à 55 Kio de
    // sortie pour une demande d'une centaine d'octets (revue de code de la taille fixe, défaut 6). À partir d'ici, tout
    // refus (401, corps illisible, panne) garde la taille de sa route, sauf le 429 (`trop`).
    suivi.tailleFixe = true;

    // La session, puis le limiteur (un par session ; sans session, par client et en tout). Un jeton bien formé coûte
    // une lecture de la base : celui d'un client qui en a déjà trop envoyé d'inconnus n'est pas cherché (I2).
    const trop = (): never => {
      suivi.detail = 'trop de demandes';
      // Le 429 part nu, comme les refus d'avant le limiteur : sa taille ne dépend d'aucune donnée de joueur, et rien ne
      // plafonne les 429 eux-mêmes (bourré, chacun coûterait jusqu'à 55 Kio de sortie, sans fin).
      suivi.tailleFixe = false;
      throw new ErreurDemande('trop_de_demandes');
    };
    let client: string | null = null;
    const leClient = (): string => (client ??= clientDe(req));
    let session: SessionLue | null = null;
    const jeton = jetonDeLEntete(req.headers.authorization);
    if (jeton !== null && config.secretSession) {
      if (!compteurs.jetonsInconnus.permis(leClient())) trop();
      session = await lireSession(d.pools.comptes, config.secretSession, jeton, maintenant);
      if (session === null) compteurs.jetonsInconnus.compter(leClient());
    }
    const regles: [Compteur, string][] = session ? [[compteurs.session, session.id]] : sansSession(leClient());
    // Un lien de créateur neuf, avec ou sans session (un joueur provisoire sans défi peut en tirer un) : par client, et en
    // tout.
    if (cle === 'POST /api/creer') regles.push([compteurs.creer, leClient()], [compteurs.creerEnTout, '']);
    if (!passer(regles)) trop();

    // Le corps : un GET n'en a pas ; un POST porte du JSON, vérifié champ par champ.
    let corps: Record<string, unknown> | null = null;
    if (methode === 'POST') corps = await lireJson(req);
    else await ignorerCorps(req);
    const envoi = servie.lire(corps);
    if (envoi === undefined) throw new ErreurDemande('requete_invalide');
    // L'accord sans session crée un joueur provisoire : trois par lien et par quart d'heure au plus (I4). L'accord est
    // compté d'avance (deux demandes simultanées ne passent pas ensemble), puis rendu si la route le refuse (carte
    // changée, lien échu…) : seuls comptent les joueurs créés. Le lien n'est gardé que par son empreinte, en mémoire.
    // Il coûte aussi autant qu'un lien de créateur (revue de code du 21 décembre 2026, F2) : il compte dans les mêmes
    // seaux que `POST /api/creer`, par client et en tout. Sans quoi un seul lien jamais lié fabriquerait des joueurs
    // provisoires sans fin, trois par quart d'heure. Les trois seaux jugent ensemble : un refus de l'un n'est compté dans
    // aucun. Sans lien, aucun joueur ne peut naître (la route refuse) : rien n'est compté de plus.
    let accordCompte: [Compteur, string][] = [];
    if (cle === 'POST /api/accord' && session === null) {
      const lien = (envoi as { jeton: string | null }).jeton;
      if (lien !== null) {
        const seaux: [Compteur, string][] = [
          [compteurs.accordParLien, empreinteMemoire(`lien ${lien}`)], [compteurs.creer, leClient()], [compteurs.creerEnTout, ''],
        ];
        if (!passer(seaux)) trop();
        accordCompte = seaux;
      }
    }
    const rendreLAccord = (): void => { for (const [c, k] of accordCompte) c.rendre(k); };

    // Une lecture (tout GET, et les lectures par POST : routes/index.ts) : l'aide des transactions l'ouvre en lecture
    // seule (transaction.ts ; CONTRAT.md, 1.5).
    // Le numéro de fabrication, lu pour toute route, `GET /api/etat` compris (qui ne refuse jamais un numéro trop petit :
    // plus haut) ; mal formé, il n'est pas lu (lot 7, `defi_arrete` : routes/entree.ts).
    const enteteFabrication = req.headers['elenchos-fabrication'];
    const fabrication = typeof enteteFabrication === 'string' && /^[0-9]{1,9}$/.test(enteteFabrication) ? Number(enteteFabrication) : undefined;
    // La génération des écrans de la porte web (C3), lue pour elle seule ; mal formée, elle n'est pas lue, comme le
    // numéro de fabrication : la page est alors une page d'avant (routes/entree.ts, routes/revelation.ts).
    const enteteEcrans = porte === 'web' ? req.headers['elenchos-ecrans'] : undefined;
    const ecrans = typeof enteteEcrans === 'string' && /^[0-9]{1,9}$/.test(enteteEcrans) ? Number(enteteEcrans) : undefined;
    const ctx: Contexte = {
      maintenant, session, lecture: estUneLecture(route as NomRoute),
      ...(porte === 'web' ? { porte } : {}), ...(fabrication !== undefined ? { fabrication } : {}), ...(ecrans !== undefined ? { ecrans } : {}),
    };
    let r: { donnees: unknown } | { erreur: CodeErreur; sansTexte?: boolean };
    try {
      r = await (servie.traiter as (c: Contexte, e: unknown) => Promise<{ donnees: unknown } | { erreur: CodeErreur; sansTexte?: boolean }>)(ctx, envoi);
    } catch (e) {
      rendreLAccord();
      throw e;
    }
    if ('erreur' in r) {
      rendreLAccord();
      erreur(res, r.erreur, maintenant, route, r.sansTexte);
    }
    else envoyer(res, 200, { ok: true, fabricationMinimale: config.fabricationMinimale, horloge: horlogeDe(maintenant), donnees: r.donnees }, route);
    return route;
  }

  /** `POST /coupure` (coupure.ts) : depuis la page de la coupure seulement (l'adresse publique), sans rien après « ? »,
   *  un corps JSON. Rend l'état, ou le refus du lien. Le limiteur : un jeton qui répond à l'empreinte que ce serveur a
   *  lue n'y passe jamais ; tout autre passe par les seaux des refus (`coupureRefus`, par client et en tout), compté
   *  d'avance et rendu si le lien est finalement accepté (un lien refait il y a moins de 10 secondes). */
  async function echangeDeCoupure(c: Coupure, req: IncomingMessage, res: ServerResponse, requeteAvecQuestion: boolean,
    suivi: Suivi): Promise<Route> {
    entetesCommuns(res, false);
    suivi.route = 'POST /coupure';
    if (req.headers.origin !== config.adressePublique) throw new ErreurDemande('origine_refusee');
    if (requeteAvecQuestion) throw new ErreurDemande('requete_invalide');
    const corps = await lireJsonAvant(req, res, LIMITES.coupureCorpsMs);
    const seaux: [Compteur, string][] = [[compteurs.coupureRefus, clientDe(req)], [compteurs.coupureRefusEnTout, '']];
    const connu = c.lienConnu(corps?.jeton);
    if (!connu && !passer(seaux)) {
      suivi.detail = 'trop de demandes';
      throw new ErreurDemande('trop_de_demandes');
    }
    // Compté d'avance s'il était inconnu : rendu s'il est accepté, ou si la base ne répond pas (une panne n'est pas un
    // refus). Connu en mémoire mais refusé par la base (un lien retiré il y a moins de 10 secondes) : compté comme un refus.
    let r: ReponseCoupure;
    try {
      r = await c.traiter(corps);
    } catch (e) {
      if (!connu) for (const [k, cle] of seaux) k.rendre(cle);
      throw e;
    }
    if (!connu && r.statut === 200) for (const [k, cle] of seaux) k.rendre(cle);
    if (connu && r.statut === 403) for (const [k, cle] of seaux) k.compter(cle);
    if (r.statut === 403) suivi.detail = 'lien de coupure refuse';
    res.writeHead(r.statut, { 'Content-Type': 'application/json; charset=utf-8' });
    res.end(JSON.stringify(r.corps));
    return 'POST /coupure';
  }

  async function routeur(req: IncomingMessage, res: ServerResponse, suivi: Suivi): Promise<Route> {
    const methode = req.method ?? 'GET';
    const url = req.url ?? '/';
    const i = url.indexOf('?');
    // P-08 : on ne lit jamais ce qui suit « ? » ; une adresse /api/ qui en porte est refusée.
    const chemin = i >= 0 ? url.slice(0, i) : url;
    // La coupure (coupure.ts) : jeu coupé, plus aucun échange, avant même de lire l'origine, la session ou le corps.
    const coupe = coupure !== null && coupure.estCoupe();
    if (coupe && (chemin.startsWith('/api/') || chemin.startsWith('/dev/'))) {
      const cle = `${methode} ${chemin}`;
      suivi.route = routeConnue(cle) ? (cle as Route) : '(autre)';
      suivi.detail = 'jeu coupe';
      entetesCommuns(res, false);
      res.writeHead(503, { 'Content-Type': 'text/plain; charset=utf-8', 'Retry-After': String(ATTENTE_COUPURE_S) });
      res.end(CORPS_INDISPONIBLE);
      return suivi.route;
    }
    if (chemin.startsWith('/api/') || chemin.startsWith('/dev/')) return api(req, res, methode, chemin, i >= 0, suivi);
    // La page de la coupure et son échange : toujours servis, jeu coupé ou non.
    if (coupure !== null && methode === 'POST' && chemin === CHEMIN_COUPURE) return echangeDeCoupure(coupure, req, res, i >= 0, suivi);
    const pageDeCoupure = coupure?.servir(methode, chemin) ?? null;
    if (pageDeCoupure !== null) {
      entetesCommuns(res, false);
      res.setHeader('Content-Security-Policy', pageDeCoupure.csp);
      res.writeHead(pageDeCoupure.statut, { 'Content-Type': pageDeCoupure.type, 'Content-Length': String(pageDeCoupure.corps.length) });
      res.end(methode === 'HEAD' ? undefined : pageDeCoupure.corps);
      return pageDeCoupure.route;
    }
    // Le fichier d'association des liens universels (travail 2-11 ; association.ts) : sans redirection, en JSON.
    if (methode === 'GET' && chemin === CHEMIN_ASSOCIATION && config.association !== null) {
      entetesCommuns(res, false);
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(fichierAssociation(config.association));
      return 'GET /.well-known/apple-app-site-association';
    }
    // Le retour de Google (travail 2-3 ; CONTRAT.md, 2.5) : un formulaire envoyé par la page de Google, dans la feuille
    // du système de l'iPhone. Ni session, ni contrôle d'origine (il vient de Google), rien lu après « ? ». Quoi qu'il
    // arrive, une redirection (303) vers `elenchos://connexion…`, que la feuille rend à l'application : jamais une page
    // d'erreur qui la laisserait ouverte. Le code de retour ne passe qu'après « # » (P-08), et seulement dans cette
    // réponse ; la page est aussi faite pour mener la feuille, si elle ne suivait pas la redirection (repli de 2-11).
    if (methode === 'POST' && chemin === '/connexion/google/retour' && d.retourGoogle) {
      entetesCommuns(res, false);
      const maintenant = horloge.maintenant();
      let adresse = 'elenchos://connexion';
      try {
        const corps = await lireCorps(req);
        const type = req.headers['content-type'] ?? '';
        const formulaire = /^application\/x-www-form-urlencoded(;|$)/.test(type);
        // C6 : un état de la porte web ne mène jamais à `elenchos://`, même si la suite échoue.
        if (voieWeb && formulaire && estUnEtatWeb(new URLSearchParams(corps).get('state'))) {
          adresse = retourWebSansCode(config.adressePublique);
        }
        // Jeu coupé : rien n'est lu ni écrit en base ; la feuille revient seulement à l'application (ou à la page de la
        // porte web), qui montre « Elenchos ne répond pas. Réessaie dans un moment. ».
        if (coupe) suivi.detail = 'jeu coupe';
        else if (passer(sansSession(clientDe(req))) && formulaire) {
          adresse = await d.retourGoogle(new URLSearchParams(corps), maintenant);
        }
      } catch (e) {
        journal.ecrire({ evenement: 'erreur', route: 'POST /connexion/google/retour', erreur: typeErreur(e) });
      }
      res.writeHead(303, { Location: adresse, 'Content-Type': 'text/html; charset=utf-8' });
      res.end(`<!doctype html><meta charset="utf-8"><meta http-equiv="refresh" content="0;url=${adresse}"><title>Elenchos</title>`);
      return 'POST /connexion/google/retour';
    }
    // La porte web (C1, C2, C9 ; porte-web.ts), allumée seulement : faite au démarrage, sans cookie, avec sa règle de
    // chargement ; aucun corps de demande n'est lu ; une adresse qui porte « ? » n'est pas servie (P-08).
    const web = voieWeb && d.porteWeb
      ? d.porteWeb.servir(methode, chemin, i >= 0, typeof req.headers['if-none-match'] === 'string' ? req.headers['if-none-match'] : undefined)
      : null;
    if (web !== null) {
      entetesCommuns(res, false);
      res.setHeader('Content-Security-Policy', web.csp);
      for (const [nom, valeur] of Object.entries(web.entetes)) res.setHeader(nom, valeur);
      res.writeHead(web.statut, web.type === null ? {} : { 'Content-Type': web.type, 'Content-Length': String(web.corps.length) });
      res.end(methode === 'HEAD' || web.corps.length === 0 ? undefined : web.corps);
      return web.route;
    }
    // Les pages web (la page publique, la confidentialité, l'invitation, et leurs fichiers : CONTRAT.md, 2.14 ; travail
    // 2-10, pages.ts) : faites au démarrage, sans cookie, avec leur règle de chargement ; aucun corps de demande n'est lu.
    const page = d.pages?.servir(methode, chemin) ?? null;
    if (page !== null) {
      entetesCommuns(res, false);
      res.setHeader('Content-Security-Policy', page.csp);
      res.writeHead(page.statut, { 'Content-Type': page.type, 'Content-Length': String(page.corps.length) });
      res.end(methode === 'HEAD' ? undefined : page.corps);
      return page.route;
    }
    // Toute autre adresse : introuvable, sans corps.
    entetesCommuns(res, false);
    res.writeHead(404);
    res.end();
    const nav = `${methode} ${chemin}`;
    return routeConnue(nav) ? (nav as Route) : '(autre)';
  }

  const serveur = createServer((req, res) => {
    const debut = performance.now();
    const requete = randomBytes(4).toString('hex');
    // Chez Scalingo, la connexion chiffrée s'arrête au routeur, qui le dit par X-Forwarded-Proto.
    if (config.enLigne && req.headers['x-forwarded-proto'] !== 'https') {
      const chemin = (req.url ?? '/').split('?')[0] ?? '/';
      if (chemin.startsWith('/api/')) {
        entetesCommuns(res, false);
        erreur(res, 'requete_invalide', horloge.maintenant());
      } else {
        res.writeHead(308, { Location: config.adressePublique + (chemin.startsWith('/') ? chemin : '/') });
        res.end();
      }
      journal.ecrire({ evenement: 'requete', route: '(autre)', statut: res.statusCode, requete });
      return;
    }
    const suivi: Suivi = { route: '(autre)' };
    routeur(req, res, suivi).then(
      // Un détail sur une demande servie : seulement ceux de la coupure (« jeu coupe », « lien de coupure refuse ») ; les
      // autres détails vont avec un refus, plus bas.
      (route) => journal.ecrire({
        evenement: 'requete', route, statut: res.statusCode, duree_ms: performance.now() - debut, requete,
        ...(suivi.detail ? { detail: suivi.detail } : {}),
      }),
      (e: unknown) => {
        const code: CodeErreur = e instanceof ErreurDemande ? e.code : e instanceof PasEncoreConstruit ? 'introuvable' : 'erreur_serveur';
        if (!res.headersSent) {
          if (!res.hasHeader('Cache-Control')) entetesCommuns(res, req.headers.origin === ORIGINE_APPLICATION);
          // Un refus levé après les refus d'avant le limiteur (session, corps, panne ; pas le 429) garde la taille fixe de sa
          // route ; un refus d'avant (origine, « ? », porte, fabrication, adresse inconnue) part nu (`api`).
          erreur(res, code, horloge.maintenant(), suivi.tailleFixe === true ? suivi.route : undefined);
        } else res.end();
        journal.ecrire({
          evenement: code === 'erreur_serveur' ? 'erreur' : 'requete', route: suivi.route, statut: STATUTS[code], requete,
          duree_ms: performance.now() - debut,
          ...(code === 'erreur_serveur' ? { erreur: typeErreur(e) } : {}),
          ...(e instanceof PasEncoreConstruit ? { detail: 'pas encore construit' as const } : suivi.detail ? { detail: suivi.detail } : {}),
        });
      },
    );
  });
  serveur.on('close', () => clearInterval(oubli));
  return serveur;
}
