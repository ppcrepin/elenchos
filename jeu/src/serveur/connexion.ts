// La connexion et la création du compte (CONTRAT.md, 2.5 ; DECISIONS-TECHNIQUES 1.14). Étape 1, travail D (16 octobre
// 2026) pour Apple ; étape 2, travail 2-3 (20 décembre 2026) pour Google, l'e-mail, le compte d'un invité et la fusion.
// Routes : `POST /api/connexion/debut`, `/apple`, `/echanger`, `POST /api/compte/email`, `/code` (servies par le module
// « compte », routes/compte.ts) ; la navigation `POST /connexion/google/retour` (serveur.ts).
//
// LE VÉRIFICATEUR (CONTRAT.md, 2.5) suit exactement la méthode « S256 » de PKCE (RFC 7636, 4.1 et 4.2) : l'application
// tire 32 octets au hasard et les écrit en base64url sans remplissage (43 caractères) : c'est le vérificateur ; le défi
// est le SHA-256 de ces 43 caractères ASCII, écrit en base64url (43 caractères). Elle envoie le défi au début, le
// vérificateur à la fin. Un jeton d'Apple, ou un code de retour de Google, volé ne sert à rien sans la mémoire de
// l'application.
//
// LES TROIS VOIES, ET LA MÊME FIN :
// - Apple, en natif : la feuille d'Apple rend un jeton signé. Le serveur 1. vérifie le jeton (apple.ts) ; un jeton
//   refusé rend `connexion_echouee`, et la connexion reste ouverte ; 2. retrouve et CONSOMME la connexion en cours par
//   son nonce (une fois) ; absente ou échue (10 minutes) : `connexion_expiree` ; 3. compare le vérificateur au défi ;
//   faux : `connexion_echouee` (la connexion est déjà consommée) ; 4. la fin.
// - Google, par la feuille du système (google.ts) : au retour de Google (`POST /connexion/google/retour`, par
//   formulaire), le serveur consomme la connexion en cours par son état, échange le code de Google, vérifie le jeton,
//   refuse un compte d'organisation (P-41), puis range sous un code de retour (une minute, une fois, empreinte
//   seulement) l'empreinte de l'identité, ou un refus, et mène la feuille à `elenchos://connexion#code=…`. L'application
//   envoie ce code avec son vérificateur (`POST /api/connexion/echanger`) : comparé au défi, il ouvre la fin. LECTURE
//   TRANCHÉE (proposée ; CONTRAT.md, 2.5, disait « crée ou retrouve le compte » au retour) : le compte n'est créé ou
//   retrouvé qu'à l'échange, après le vérificateur, comme pour Apple (migration 0008). Un retour qui n'atteint pas
//   l'application (feuille fermée au dernier moment, réseau coupé), ou une page de Google ouverte par un autre, ne crée
//   donc aucun compte, n'entre dans aucun cercle et n'annonce aucune arrivée.
// - L'e-mail (email.ts), ÉTEINT tant que le porteur ne l'allume pas avec le domaine : un code à six chiffres, 15 minutes,
//   une fois, 5 essais, 3 codes par adresse et par quart d'heure (P-41). Personne ne peut savoir si une adresse a un
//   compte : en connexion, une adresse inconnue reçoit la même réponse, au même moment (l'envoi part après la
//   réponse), aucun e-mail ne part, et tout code est faux. L'adresse n'est jamais gardée : la base n'en a que
//   l'empreinte. L'application renvoie l'adresse avec le code (`POST /api/compte/code`, champ ajouté au contrat par 2-3) :
//   elle l'a gardée dans sa mémoire, le temps de l'écran (P-11), et rien d'autre ne lie le code à qui l'a demandé quand
//   il n'y a pas de session.
//
// LA FIN (`terminer`), la même pour les trois voies, par l'empreinte de l'identité (CLE_IDENTITES : jamais l'identifiant
// ni l'adresse eux-mêmes, P-01), selon le joueur, à la lettre du contrat :
// - un compte retrouvé, sans joueur provisoire : une session ; c'est « Retrouver ton compte » ;
// - un compte retrouvé, avec un joueur provisoire : celui-ci se FOND dans le compte (routes/compte.ts, `fondre` ;
//   migration 0008). Ses réponses aux textes que le compte n'avait pas donnés sont gardées ; la réponse du compte, plus
//   ancienne, reste définitive (règle 7). Son lien d'invitation, avec son score, devient le défi en cours du compte, qui
//   le finit par l'écran Rejoindre. Puis le joueur provisoire est effacé ;
// - aucun compte, en connexion : `compte_inconnu` (rien n'est créé) ;
// - un joueur provisoire au bout de son défi (`creation`, pseudo choisi) devient un compte : c'est la même ligne de
//   joueur (option B), avec son accord (sa date d'origine, P-34), ses réponses d'entrée et son lien déjà lié. Un
//   CRÉATEUR : rien d'autre ; il nommera son cercle. Un INVITÉ : il entre dans le cercle de son lien (son rond, le
//   cercle complet, le pseudo pris), et son arrivée s'annonce à l'invitant (2.7, routes/cercles.ts). Sa session
//   provisoire est remplacée par celle du compte.
//
// LA CRÉATION DU COMPTE D'UN INVITÉ, ET CE QUI EN TIENT LIEU DE TRANSACTION UNIQUE. Le contrat dit « une transaction » ;
// elle touche deux modules de la base, qui ont chacun leurs connexions et leurs droits (DECISIONS-TECHNIQUES 1.6) :
// les comptes (l'identité, l'état du joueur, les sessions) et le jeu (la place dans le cercle, l'annonce). La base
// refuse qu'un joueur provisoire entre dans un cercle (EL006) : l'état « compte » passe donc en premier. L'ordre :
// 1. les comptes : l'identité, puis l'état « compte » ; 2. le jeu : la place dans le cercle et l'annonce, en une
// transaction ; un refus de la base (cercle complet EL001, pseudo pris EL003) ou une panne : 3. les comptes défont
// l'étape 1 (l'identité retirée, le joueur de nouveau provisoire), et le refus est rendu (`cercle_complet`, N15 ;
// `pseudo_pris`, retour à 1.8) ; 4. sinon, les comptes remplacent les sessions du joueur par celle du compte ; 5. le
// message d'arrivée part, après tout le reste. Une panne de la machine entre 1 et 3 laisserait un compte sans cercle,
// avec sa session provisoire encore valable : le joueur relance la connexion, qui le retrouve. C'est dit dans le
// rapport du travail 2-3 (limites).
//
// LE COMPTE DU PORTEUR, À L'ÉTAPE 1 (D-068 ; CONTRAT.md, 2.5). Le réglage COMPTE_PORTEUR (un pseudo) ouvre, TANT
// QU'AUCUN COMPTE N'EXISTE DANS LA BASE, le compte du porteur à sa première connexion Apple sans joueur provisoire,
// d'une identité inconnue, sans défi ni carte. Dès qu'un compte existe, le réglage n'a plus d'effet ; le porteur le
// retire chez Scalingo après sa première connexion. Ce compte n'a ni accord, ni réponse, ni cercle.
//
// LA PORTE WEB (D-094 ; CONTRAT.md, partie 12, C5 et C6), réglage VOIE_WEB allumé : la page du navigateur passe par
// Google ou l'e-mail, jamais Apple (`indisponible`). Une connexion par Google commencée sur la porte web s'écrit avec
// `porte = 'web'` (migration 0012), et son état commence par « web- » : au retour, même si la connexion est perdue, le
// serveur sait où mener le navigateur, la page `/jouer/connexion` de l'adresse publique, avec le code après « # »
// (jamais envoyé au serveur) ou sans code, au lieu de `elenchos://connexion`. La suite est la même : la page envoie le
// code avec son vérificateur (`POST /api/connexion/echanger`). Réglage éteint, rien de cela n'existe : un état « web- »
// est traité comme un autre, et ne retrouve jamais de connexion (aucune n'a été écrite avec lui).

import { createHash, randomUUID, timingSafeEqual } from 'node:crypto';
import type pg from 'pg';
import type {
  DebutConnexion, EnvoiConnexionApple, EnvoiDebutConnexion, EnvoiEchangeConnexion, RefusConnexion, ResultatConnexion, Voie,
  Voies,
} from '../contrat.ts';
import { enTransaction } from '../base/connexion.ts';
import { pseudoComparaison } from '../regles/cercle.ts';
import type { VerificateurApple, JetonApple } from './apple.ts';
import { JetonAppleRefuse } from './apple.ts';
import type { Config } from './config.ts';
import { b64url, empreinte, empreinteIdentite, jetonAuHasard } from './crypto.ts';
import {
  CODES_PAR_QUART_D_HEURE, creerEnvoyeurEmail, DUREE_CODE_MS, ESSAIS_PAR_CODE, normaliserAdresse, QUART_D_HEURE_MS,
  tirerUnCode, type EnvoyeurEmail,
} from './email.ts';
import { creerClientGoogle, RefusGoogle, type ClientGoogle } from './google.ts';
import type { Journal } from './journal.ts';
import { b64urlDe, champsExacts, type Contexte, type Resultat, type RouteServie } from './routeur.ts';
import { echeanceCompte, ouvrirSession } from './sessions.ts';

/** Une connexion commencée vaut 10 minutes (CONTRAT.md, 2.5). */
export const DUREE_CONNEXION_MS = 10 * 60_000;
/** Le code de retour de Google vaut une minute, une fois (CONTRAT.md, 2.5). */
export const DUREE_CODE_RETOUR_MS = 60_000;
/** Le verrou qui empêche deux ouvertures du compte du porteur en même temps (un nombre fixe, propre à ce verrou). */
const VERROU_PORTEUR = 6_202_613; // un nombre fixe, propre à ce verrou (6 202 612 : témoin des clés)
/** L'adresse où la feuille du système revient quand il n'y a rien à rendre (un état inconnu) : l'application y lit
 *  un échec, sans code (natif.js, `codeDuRetourGoogle`). */
export const RETOUR_SANS_CODE = 'elenchos://connexion';
/** Le début de l'état d'une connexion par Google commencée sur la porte web (en tête). */
export const PREFIXE_ETAT_WEB = 'web-';
/** Vrai si cet état (`state`, au retour de Google) est celui d'une connexion de la porte web. */
export function estUnEtatWeb(etat: string | null): boolean {
  return etat !== null && etat.startsWith(PREFIXE_ETAT_WEB);
}
/** La page de la porte web où mène le retour de Google (C6), sans code. */
export function retourWebSansCode(adressePublique: string): string {
  return `${adressePublique}/jouer/connexion`;
}

export type DependancesConnexion = {
  pools: { jeu: pg.Pool; comptes: pg.Pool };
  config: Pick<Config, 'secretSession' | 'cleIdentites' | 'apple' | 'comptePorteur' | 'finDuTest' | 'google' | 'email' | 'adressePublique'
    | 'voieWeb'>;
  verificateur: VerificateurApple | null;
  journal: Journal;
  /** Les appels vers Google et vers le service d'e-mails : `fetch`, remplaçable par les tests (de faux services). */
  fetchExterne?: typeof fetch;
};

/** Ce que la fin d'une connexion demande au jeu (routes/compte.ts), dans ses propres transactions : l'entrée d'un invité
 *  devenu compte dans le cercle de son lien, et la fusion d'un joueur provisoire dans un compte retrouvé. */
export type CrochetsCompte = {
  /** L'entrée dans le cercle, au nom du joueur, une transaction du jeu. `apres` : le message d'arrivée, à envoyer une
   *  fois tout fini ; un refus de la base est rendu, sans rien écrire. */
  entrer(ctx: Contexte, joueur: string): Promise<{ readonly apres: () => Promise<void> } | { readonly refus: 'cercle_complet' | 'pseudo_pris' | 'etape' }>;
  /** La fusion, côté jeu : réponses, accord, lien et défi en cours passent du joueur provisoire au compte. */
  fondre(ctx: Contexte, provisoire: string, compte: string): Promise<void>;
};

/** Les voies offertes (`Etat.voies`, `EcranCompte.voies`), d'après les réglages : Apple avec l'identifiant de
 *  l'application ; Google avec son client (GOOGLE_ID_CLIENT, GOOGLE_SECRET_CLIENT) ; l'e-mail seulement allumé
 *  (VOIE_EMAIL=allumee, avec le domaine). Les trois clés du serveur, sans lesquelles il ne démarre pas, en plus. */
export function voiesOffertes(d: Pick<DependancesConnexion, 'config' | 'verificateur'>, porte?: 'web'): Voies {
  const secrets = d.config.secretSession !== null && d.config.cleIdentites !== null;
  return {
    // Sur la porte web, jamais Apple : sa connexion passe par l'application (CONTRAT.md, partie 12, C5).
    apple: porte !== 'web' && d.config.apple !== null && d.verificateur !== null,
    google: d.config.google !== null && secrets,
    email: d.config.email !== null && secrets,
  };
}

/** Le défi d'un vérificateur : base64url(SHA-256(ASCII(vérificateur))), comme PKCE « S256 » (RFC 7636, 4.2). */
export function defiDe(verificateur: string): string {
  return b64url(createHash('sha256').update(verificateur, 'ascii').digest());
}

/** Comparaison à temps constant de deux textes ASCII de même nature (défis, empreintes). */
function egaux(a: string, b: string): boolean {
  const x = Buffer.from(a, 'ascii');
  const y = Buffer.from(b, 'ascii');
  return x.length === y.length && timingSafeEqual(x, y);
}

/** Ce qu'il faut savoir d'un joueur provisoire pour le faire compte : son défi fini, son pseudo, son lien. */
type EtatProvisoire = { faits: number; pseudo: boolean; sorte: 'createur' | 'invite' | null };

/** Ce qu'une voie a établi, et qui finit la connexion. */
type Fin = { readonly voie: Voie; readonly identite: string; readonly provisoire: string | null; readonly but: 'creation' | 'connexion' };

class EtapeIncorrecte extends Error {
  override name = 'Error';
}

export function creerConnexion(d: DependancesConnexion, crochets: CrochetsCompte): {
  debut: RouteServie<'POST /api/connexion/debut'>;
  apple: RouteServie<'POST /api/connexion/apple'>;
  echanger: RouteServie<'POST /api/connexion/echanger'>;
  email: RouteServie<'POST /api/compte/email'>;
  code: RouteServie<'POST /api/compte/code'>;
  /** La navigation `POST /connexion/google/retour` : rend l'adresse où mener la feuille (`elenchos://connexion#…`). */
  retourGoogle(parametres: URLSearchParams, maintenant: Date): Promise<string>;
  voies(porte?: 'web'): Voies;
} {
  const { comptes, jeu } = d.pools;
  const fetchExterne = d.fetchExterne ?? fetch;
  const google: ClientGoogle | null = d.config.google
    ? creerClientGoogle({ ...d.config.google, adressePublique: d.config.adressePublique, fetch: fetchExterne })
    : null;
  const envoyeurEmail: EnvoyeurEmail | null = creerEnvoyeurEmail(d.config.email, fetchExterne);
  const secrets = (): boolean => d.config.secretSession !== null && d.config.cleIdentites !== null;
  const secret = (): Buffer => d.config.secretSession as Buffer;
  const cleIdentites = (): Buffer => d.config.cleIdentites as Buffer;

  const voies = (porte?: 'web'): Voies => voiesOffertes(d, porte);

  async function etatProvisoire(joueur: string, instant: Date): Promise<EtatProvisoire> {
    return enTransaction(jeu, { joueur, instant }, async (c) => {
      const r = await c.query<{ faits: number; pseudo: boolean | null; sorte: 'createur' | 'invite' | null }>(
        `SELECT (SELECT count(*) FROM reponse WHERE joueur_id = $1 AND moment = 'entree')::int AS faits,
                (SELECT pseudo IS NOT NULL FROM joueur WHERE id = $1 AND etat = 'provisoire') AS pseudo,
                (SELECT sorte FROM invitation WHERE invite_joueur_id = $1 ORDER BY lie_le DESC LIMIT 1) AS sorte`, [joueur]);
      const l = r.rows[0];
      return { faits: l?.faits ?? 0, pseudo: l?.pseudo === true, sorte: l?.sorte ?? null };
    }, { lectureSeule: true });
  }

  /** Un joueur provisoire au bout de son défi, pseudo choisi : ce que demande une connexion « creation ». */
  const auBout = (p: EtatProvisoire): boolean => p.faits >= 3 && p.pseudo && p.sorte !== null;

  /** Le but d'une connexion, d'après la session de la demande (Google au début, l'e-mail) : une connexion « creation »
   *  pour un joueur provisoire au bout de son défi ; « connexion » sinon ; refusée avec une session de compte. */
  async function verifierLeDebut(ctx: Contexte, but: 'creation' | 'connexion'): Promise<'etape_incorrecte' | null> {
    const s = ctx.session;
    if (s?.etat === 'compte') return 'etape_incorrecte';
    if (but === 'creation') {
      if (s === null) return 'etape_incorrecte';
      if (!auBout(await etatProvisoire(s.joueur, ctx.maintenant))) return 'etape_incorrecte';
    }
    return null;
  }

  /** Le compte du porteur peut-il encore s'ouvrir ? Le réglage est là, et aucun compte n'existe. */
  async function porteurPossible(): Promise<boolean> {
    if (!d.config.comptePorteur) return false;
    const r = await comptes.query("SELECT 1 FROM joueur WHERE etat = 'compte' LIMIT 1");
    return (r.rowCount ?? 0) === 0;
  }

  async function sessionDuCompte(joueur: string, maintenant: Date): Promise<string> {
    return enTransaction(comptes, { instant: maintenant }, (c) => ouvrirSession(c, secret(), joueur, echeanceCompte(maintenant, d.config.finDuTest)));
  }

  /** Le compte d'une identité, ou null. */
  async function compteDe(voie: Voie, identite: string): Promise<string | null> {
    const r = await comptes.query<{ joueur_id: string }>('SELECT joueur_id FROM identite WHERE voie = $1 AND empreinte = $2', [voie, identite]);
    return r.rows[0]?.joueur_id ?? null;
  }

  /** Le compte du porteur (étape 1) : rend la session, ou null si un compte existe déjà ou si l'identité a été prise
   *  entre-temps. Le joueur est d'abord inscrit provisoire par le jeu (seul module qui crée un joueur), puis fait compte
   *  par les comptes, sous un verrou ; s'il ne devient pas compte, il est effacé aussitôt. */
  async function ouvrirCompteDuPorteur(identite: string, maintenant: Date): Promise<string | null> {
    const pseudo = d.config.comptePorteur?.pseudo;
    if (!pseudo || !(await porteurPossible())) return null;
    const id = randomUUID();
    await enTransaction(jeu, { joueur: id, instant: maintenant }, (c) => c.query(
      "INSERT INTO joueur (id, etat, pseudo, pseudo_comparaison, cree_le) VALUES ($1, 'provisoire', $2, $3, $4)",
      [id, pseudo, pseudoComparaison(pseudo), maintenant]));
    let jeton: string | null = null;
    try {
      jeton = await enTransaction(comptes, { instant: maintenant }, async (c) => {
        await c.query('SELECT pg_advisory_xact_lock($1)', [VERROU_PORTEUR]);
        if (((await c.query("SELECT 1 FROM joueur WHERE etat = 'compte' LIMIT 1")).rowCount ?? 0) > 0) return null;
        const pris = await c.query(
          "INSERT INTO identite (voie, empreinte, joueur_id) VALUES ('apple', $1, $2) ON CONFLICT (voie, empreinte) DO NOTHING RETURNING joueur_id",
          [identite, id]);
        if (pris.rowCount !== 1) return null;
        await c.query("UPDATE joueur SET etat = 'compte' WHERE id = $1 AND etat = 'provisoire'", [id]);
        return ouvrirSession(c, secret(), id, echeanceCompte(maintenant, d.config.finDuTest));
      });
    } finally {
      if (jeton === null) await comptes.query("DELETE FROM joueur WHERE id = $1 AND etat = 'provisoire'", [id]);
    }
    return jeton;
  }

  /** L'identité, puis l'état « compte », d'un joueur provisoire (les comptes). Rend `pris` si l'identité appartient
   *  déjà à un autre compte (deux connexions en même temps), sans rien écrire. */
  async function faireCompte(c: pg.ClientBase, joueur: string, voie: Voie, identite: string): Promise<'pris' | null> {
    const pris = await c.query(
      'INSERT INTO identite (voie, empreinte, joueur_id) VALUES ($1, $2, $3) ON CONFLICT (voie, empreinte) DO NOTHING RETURNING joueur_id',
      [voie, identite, joueur]);
    if (pris.rowCount !== 1) return 'pris';
    const fait = await c.query("UPDATE joueur SET etat = 'compte' WHERE id = $1 AND etat = 'provisoire' RETURNING id", [joueur]);
    if (fait.rowCount !== 1) throw new EtapeIncorrecte();
    return null;
  }

  /** Les sessions du joueur (la provisoire) remplacées par celle du compte. */
  async function remplacerLesSessions(c: pg.ClientBase, joueur: string, maintenant: Date): Promise<string> {
    await c.query('DELETE FROM session WHERE joueur_id = $1', [joueur]);
    return ouvrirSession(c, secret(), joueur, echeanceCompte(maintenant, d.config.finDuTest));
  }

  /** Un créateur au bout de son défi devient un compte, en une transaction des comptes. Rend la session. */
  async function creerCompteDuCreateur(joueur: string, voie: Voie, identite: string, maintenant: Date): Promise<string | 'pris' | 'etape'> {
    return enTransaction(comptes, { instant: maintenant }, async (c) => {
      if ((await faireCompte(c, joueur, voie, identite)) === 'pris') return 'pris' as const;
      return remplacerLesSessions(c, joueur, maintenant);
    }).catch((e: unknown) => {
      if (e instanceof EtapeIncorrecte) return 'etape' as const;
      throw e;
    });
  }

  /** Un invité au bout de son défi devient un compte et entre dans le cercle de son lien (l'ordre est en tête). */
  async function creerCompteDeLInvite(ctx: Contexte, joueur: string, voie: Voie, identite: string)
    : Promise<string | 'pris' | 'etape' | { refus: 'cercle_complet' | 'pseudo_pris' }> {
    const maintenant = ctx.maintenant;
    let premier: 'pris' | null;
    try {
      premier = await enTransaction(comptes, { instant: maintenant }, (c) => faireCompte(c, joueur, voie, identite));
    } catch (e) {
      if (e instanceof EtapeIncorrecte) return 'etape';
      throw e;
    }
    if (premier === 'pris') return 'pris';
    const defaire = () => enTransaction(comptes, { instant: maintenant }, async (c) => {
      await c.query('DELETE FROM identite WHERE voie = $1 AND empreinte = $2 AND joueur_id = $3', [voie, identite, joueur]);
      await c.query("UPDATE joueur SET etat = 'provisoire' WHERE id = $1 AND etat = 'compte'", [joueur]);
    });
    let entree: Awaited<ReturnType<CrochetsCompte['entrer']>>;
    try {
      entree = await crochets.entrer(ctx, joueur);
    } catch (e) {
      await defaire();
      throw e;
    }
    if ('refus' in entree) {
      await defaire();
      return entree.refus === 'etape' ? 'etape' : { refus: entree.refus };
    }
    const jeton = await enTransaction(comptes, { instant: maintenant }, (c) => remplacerLesSessions(c, joueur, maintenant));
    void entree.apres();
    return jeton;
  }

  /** Un compte retrouvé : le joueur provisoire de la connexion s'y fond (et part), puis une session neuve. */
  async function retrouver(ctx: Contexte, f: Fin, compte: string): Promise<Resultat<ResultatConnexion, never>> {
    if (f.provisoire !== null && f.provisoire !== compte) {
      await crochets.fondre(ctx, f.provisoire, compte);
      await comptes.query("DELETE FROM joueur WHERE id = $1 AND etat = 'provisoire'", [f.provisoire]);
    }
    return connecte(await sessionDuCompte(compte, ctx.maintenant));
  }

  function connecte(jeton: string): Resultat<ResultatConnexion, never> {
    d.journal.ecrire({ evenement: 'connexion', detail: 'reussie' });
    return { donnees: { etat: 'connecte', jeton } };
  }

  function inconnu(): Resultat<ResultatConnexion, never> {
    d.journal.ecrire({ evenement: 'connexion', detail: 'compte inconnu' });
    return { donnees: { etat: 'compte_inconnu' } };
  }

  /** La fin, la même pour les trois voies (en tête du fichier). */
  async function terminer(ctx: Contexte, f: Fin): Promise<Resultat<ResultatConnexion, 'etape_incorrecte'>> {
    const trouve = await compteDe(f.voie, f.identite);
    if (trouve !== null) return retrouver(ctx, f, trouve);
    if (f.provisoire === null) {
      if (f.voie === 'apple') {
        const porteur = await ouvrirCompteDuPorteur(f.identite, ctx.maintenant);
        if (porteur !== null) {
          d.journal.ecrire({ evenement: 'connexion', detail: 'compte porteur' });
          return connecte(porteur);
        }
      }
      if (f.but === 'creation') return { erreur: 'etape_incorrecte' };
      return inconnu();
    }
    if (f.but === 'connexion') return inconnu();
    const p = await etatProvisoire(f.provisoire, ctx.maintenant);
    if (!auBout(p)) return { erreur: 'etape_incorrecte' };
    const r = p.sorte === 'createur'
      ? await creerCompteDuCreateur(f.provisoire, f.voie, f.identite, ctx.maintenant)
      : await creerCompteDeLInvite(ctx, f.provisoire, f.voie, f.identite);
    if (r === 'etape') return { erreur: 'etape_incorrecte' };
    if (r === 'pris') {
      // L'identité a été prise entre-temps par un autre compte : c'est un compte retrouvé.
      const t = await compteDe(f.voie, f.identite);
      return t === null ? { erreur: 'etape_incorrecte' } : retrouver(ctx, f, t);
    }
    if (typeof r !== 'string') return { donnees: { etat: r.refus } };
    return connecte(r);
  }

  // --- Les routes ---------------------------------------------------------------------------------------------------

  const debut: RouteServie<'POST /api/connexion/debut'> = {
    lire(corps) {
      if (!champsExacts(corps, ['voie', 'but', 'defi'])) return undefined;
      const { voie, but, defi } = corps;
      if ((voie !== 'apple' && voie !== 'google') || (but !== 'creation' && but !== 'connexion') || !b64urlDe(defi, 43)) return undefined;
      return { voie, but, defi } satisfies EnvoiDebutConnexion;
    },
    async traiter(ctx: Contexte, e): Promise<Resultat<DebutConnexion, 'etape_incorrecte' | 'indisponible'>> {
      if (!secrets()) return { erreur: 'indisponible' };
      const s = ctx.session;
      const expire = new Date(ctx.maintenant.getTime() + DUREE_CONNEXION_MS);
      if (e.voie === 'google') {
        if (google === null) return { erreur: 'indisponible' };
        const refus = await verifierLeDebut(ctx, e.but);
        if (refus !== null) return { erreur: refus };
        const nonce = jetonAuHasard();
        const verificateur = jetonAuHasard();
        if (ctx.porte === 'web') {
          // La porte web (C6) : la connexion s'écrit avec sa porte, et son état le dit au retour.
          const etat = PREFIXE_ETAT_WEB + jetonAuHasard();
          await comptes.query(
            `INSERT INTO connexion_en_cours (id, voie, but, nonce, etat_google, verificateur_google, defi, joueur_id, expire_le, porte)
             VALUES ($1, 'google', $2, $3, $4, $5, $6, $7, $8, 'web')`,
            [randomUUID(), e.but, nonce, etat, verificateur, e.defi, s?.joueur ?? null, expire]);
          return { donnees: { voie: 'google', adresse: await google.adresse({ etat, nonce, verificateur }), schemaRetour: 'elenchos' } };
        }
        const etat = jetonAuHasard();
        await comptes.query(
          `INSERT INTO connexion_en_cours (id, voie, but, nonce, etat_google, verificateur_google, defi, joueur_id, expire_le)
           VALUES ($1, 'google', $2, $3, $4, $5, $6, $7, $8)`,
          [randomUUID(), e.but, nonce, etat, verificateur, e.defi, s?.joueur ?? null, expire]);
        return { donnees: { voie: 'google', adresse: await google.adresse({ etat, nonce, verificateur }), schemaRetour: 'elenchos' } };
      }
      // Apple n'est jamais une voie de la porte web (C5).
      if (!d.config.apple || !d.verificateur || ctx.porte === 'web') return { erreur: 'indisponible' };
      if (s?.etat === 'compte') return { erreur: 'etape_incorrecte' };
      if (e.but === 'creation') {
        if (s === null) {
          if (!(await porteurPossible())) return { erreur: 'etape_incorrecte' };
        } else if (!auBout(await etatProvisoire(s.joueur, ctx.maintenant))) return { erreur: 'etape_incorrecte' };
      }
      const nonce = jetonAuHasard();
      await comptes.query(
        `INSERT INTO connexion_en_cours (id, voie, but, nonce, defi, joueur_id, expire_le)
         VALUES ($1, 'apple', $2, $3, $4, $5, $6)`,
        [randomUUID(), e.but, nonce, e.defi, s?.joueur ?? null, expire]);
      return { donnees: { voie: 'apple', nonce } };
    },
  };

  const apple: RouteServie<'POST /api/connexion/apple'> = {
    lire(corps) {
      if (!champsExacts(corps, ['jetonIdentite', 'verificateur'])) return undefined;
      const { jetonIdentite, verificateur } = corps;
      if (typeof jetonIdentite !== 'string' || jetonIdentite.length === 0 || jetonIdentite.length > 8192 || !b64urlDe(verificateur, 43)) {
        return undefined;
      }
      return { jetonIdentite, verificateur } satisfies EnvoiConnexionApple;
    },
    async traiter(ctx, e): Promise<Resultat<ResultatConnexion, 'connexion_expiree' | 'etape_incorrecte'>> {
      const echouee = { donnees: { etat: 'connexion_echouee' } } as const;
      if (!d.verificateur || !secrets()) return echouee;
      // 1. Le jeton d'Apple.
      let jeton: JetonApple;
      try {
        jeton = await d.verificateur.verifier(e.jetonIdentite);
      } catch (err) {
        const raison = err instanceof JetonAppleRefuse ? err.raison : 'illisible';
        d.journal.ecrire({ evenement: 'connexion', detail: raison === 'cles_injoignables' ? 'cles apple' : 'jeton refuse', erreur: raison });
        return echouee;
      }
      // 2. La connexion en cours, consommée.
      const cx = await comptes.query<{ but: 'creation' | 'connexion'; defi: string; joueur_id: string | null; expire_le: Date }>(
        "DELETE FROM connexion_en_cours WHERE nonce = $1 AND voie = 'apple' RETURNING but, defi, joueur_id, expire_le", [jeton.nonce]);
      const l = cx.rows[0];
      if (!l || l.expire_le <= ctx.maintenant) {
        d.journal.ecrire({ evenement: 'connexion', detail: 'connexion expiree' });
        return { erreur: 'connexion_expiree' };
      }
      // 3. Le vérificateur.
      if (!egaux(l.defi, defiDe(e.verificateur))) {
        d.journal.ecrire({ evenement: 'connexion', detail: 'verificateur faux' });
        return echouee;
      }
      // 4. La fin.
      return terminer(ctx, {
        voie: 'apple', identite: empreinteIdentite(cleIdentites(), 'identite', `apple:${jeton.sub}`), provisoire: l.joueur_id, but: l.but,
      });
    },
  };

  /** Le retour de Google (navigation, en tête) : jamais d'erreur, toujours une adresse où mener la feuille, ou, pour la
   *  porte web, le navigateur. */
  async function retourGoogle(parametres: URLSearchParams, maintenant: Date): Promise<string> {
    const etat = parametres.get('state');
    // La porte web (C6), seulement réglage allumé : sa page, avec ou sans code. La connexion retrouvée dit sa porte ;
    // perdue (échue et effacée, ou déjà servie), son état le dit (« web- »).
    const sansCode = d.config.voieWeb && estUnEtatWeb(etat) ? retourWebSansCode(d.config.adressePublique) : RETOUR_SANS_CODE;
    if (google === null || !secrets() || etat === null || !/^[A-Za-z0-9_-]{16,128}$/.test(etat)) return sansCode;
    const cx = (await comptes.query<{ but: 'creation' | 'connexion'; defi: string; joueur_id: string | null; nonce: string; verificateur: string; expire_le: Date;
      porte: 'web' | null }>(
      `DELETE FROM connexion_en_cours WHERE etat_google = $1 AND voie = 'google'
        RETURNING but, defi, joueur_id, nonce, verificateur_google AS verificateur, expire_le, porte`, [etat])).rows[0];
    if (!cx) {
      d.journal.ecrire({ evenement: 'connexion', detail: 'connexion expiree' });
      return sansCode;
    }
    const web = d.config.voieWeb && cx.porte === 'web';
    let refus: RefusConnexion | null = null;
    let identite: string | null = null;
    if (cx.expire_le <= maintenant) {
      d.journal.ecrire({ evenement: 'connexion', detail: 'connexion expiree' });
      refus = 'connexion_echouee';
    } else {
      try {
        const r = await google.retour(parametres, { etat, nonce: cx.nonce, verificateur: cx.verificateur }, maintenant);
        if (r.organisation) {
          d.journal.ecrire({ evenement: 'connexion', detail: 'compte organisation' });
          refus = 'compte_organisation';
        } else identite = empreinteIdentite(cleIdentites(), 'identite', `google:${r.sub}`);
      } catch (e) {
        const raison = e instanceof RefusGoogle ? e.raison : 'jeton';
        d.journal.ecrire({ evenement: 'connexion', detail: raison === 'refus_fournisseur' ? 'refus fournisseur' : 'jeton refuse', erreur: raison });
        refus = raison === 'refus_fournisseur' ? 'refus_fournisseur' : 'connexion_echouee';
      }
    }
    const code = jetonAuHasard();
    await comptes.query(
      `INSERT INTO code_retour (empreinte, defi, joueur_id, refus, identite, but, expire_le) VALUES ($1, $2, $3, $4, $5, $6, $7)`,
      [empreinte(secret(), 'code-retour', code), cx.defi, identite === null ? null : cx.joueur_id, refus, identite,
        identite === null ? null : cx.but, new Date(maintenant.getTime() + DUREE_CODE_RETOUR_MS)]);
    return web ? `${retourWebSansCode(d.config.adressePublique)}#code=${code}` : `elenchos://connexion#code=${code}`;
  }

  const echanger: RouteServie<'POST /api/connexion/echanger'> = {
    lire(corps) {
      if (!champsExacts(corps, ['code', 'verificateur'])) return undefined;
      const { code, verificateur } = corps;
      if (typeof code !== 'string' || !/^[A-Za-z0-9_-]{16,128}$/.test(code) || !b64urlDe(verificateur, 43)) return undefined;
      return { code, verificateur } satisfies EnvoiEchangeConnexion;
    },
    async traiter(ctx, e): Promise<Resultat<ResultatConnexion, 'connexion_expiree' | 'etape_incorrecte'>> {
      if (!secrets()) return { donnees: { etat: 'connexion_echouee' } };
      const l = (await comptes.query<{ defi: string; joueur_id: string | null; refus: RefusConnexion | null; identite: string | null;
        but: 'creation' | 'connexion' | null; expire_le: Date }>(
        'DELETE FROM code_retour WHERE empreinte = $1 RETURNING defi, joueur_id, refus, identite, but, expire_le',
        [empreinte(secret(), 'code-retour', e.code)])).rows[0];
      if (!l || l.expire_le <= ctx.maintenant) {
        d.journal.ecrire({ evenement: 'connexion', detail: 'connexion expiree' });
        return { erreur: 'connexion_expiree' };
      }
      if (!egaux(l.defi, defiDe(e.verificateur))) {
        d.journal.ecrire({ evenement: 'connexion', detail: 'verificateur faux' });
        return { donnees: { etat: 'connexion_echouee' } };
      }
      if (l.refus !== null) return { donnees: { etat: l.refus } };
      if (l.identite === null || l.but === null) return { donnees: { etat: 'connexion_echouee' } };
      return terminer(ctx, { voie: 'google', identite: l.identite, provisoire: l.joueur_id, but: l.but });
    },
  };

  // --- L'e-mail --------------------------------------------------------------------------------------------------

  /** Le but d'une connexion par e-mail, d'après la session : `creation` pour un joueur provisoire au bout de son défi
   *  et de son pseudo ; `connexion` sans session, ou pour un joueur provisoire qui n'est pas au bout de son défi ; null
   *  (refusée) avec une session de compte, ou un défi fini sans pseudo. */
  async function butDeLEmail(ctx: Contexte): Promise<{ but: 'creation' | 'connexion'; provisoire: string | null } | null> {
    const s = ctx.session;
    if (s === null) return { but: 'connexion', provisoire: null };
    if (s.etat === 'compte') return null;
    const p = await etatProvisoire(s.joueur, ctx.maintenant);
    if (auBout(p)) return { but: 'creation', provisoire: s.joueur };
    if (p.faits >= 3 && p.sorte !== null) return null; // le défi est fini : le pseudo d'abord (1.8)
    return { but: 'connexion', provisoire: s.joueur };
  }

  const empreinteAdresse = (adresse: string): string => empreinte(secret(), 'code-email', `adresse:${adresse}`);
  const empreinteCode = (id: string, code: string): string => empreinte(secret(), 'code-email', `${id}:${code}`);

  const email: RouteServie<'POST /api/compte/email'> = {
    lire(corps) {
      if (!champsExacts(corps, ['adresse']) || typeof corps.adresse !== 'string' || corps.adresse.length > 320) return undefined;
      return { adresse: corps.adresse };
    },
    async traiter(ctx, e) {
      if (envoyeurEmail === null || !secrets()) return { erreur: 'indisponible' };
      const adresse = normaliserAdresse(e.adresse);
      if (adresse === null) return { erreur: 'adresse_invalide' };
      const b = await butDeLEmail(ctx);
      if (b === null) return { erreur: 'etape_incorrecte' };
      const h = empreinteAdresse(adresse);
      const r = await enTransaction(comptes, { instant: ctx.maintenant }, async (c): Promise<{ code: string; envoyer: boolean } | null> => {
        // Deux demandes en même temps pour une même adresse ne dépassent pas la limite.
        await c.query('SELECT pg_advisory_xact_lock(hashtextextended($1, 0))', [`code-email:${h}`]);
        const n = (await c.query<{ n: number }>('SELECT count(*)::int AS n FROM code_email WHERE empreinte_adresse = $1 AND cree_le > $2',
          [h, new Date(ctx.maintenant.getTime() - QUART_D_HEURE_MS)])).rows[0]?.n ?? 0;
        if (n >= CODES_PAR_QUART_D_HEURE) return null;
        // En connexion, une adresse sans compte reçoit la même réponse, mais aucun e-mail : son code ne vaut rien.
        const connu = b.but === 'creation'
          || ((await c.query("SELECT 1 FROM identite WHERE voie = 'email' AND empreinte = $1",
            [empreinteIdentite(cleIdentites(), 'adresse', adresse)])).rowCount ?? 0) > 0;
        const id = randomUUID();
        const code = tirerUnCode();
        await c.query(
          'INSERT INTO code_email (id, empreinte_adresse, empreinte_code, cree_le, expire_le) VALUES ($1, $2, $3, $4, $5)',
          [id, h, empreinteCode(id, connu ? code : jetonAuHasard()), ctx.maintenant, new Date(ctx.maintenant.getTime() + DUREE_CODE_MS)]);
        return { code, envoyer: connu };
      });
      if (r === null) {
        d.journal.ecrire({ evenement: 'connexion', detail: 'trop d essais' });
        return { erreur: 'trop_de_codes' };
      }
      // L'envoi part après la réponse : sa durée ne dit pas si l'adresse a un compte.
      if (r.envoyer) {
        void envoyeurEmail.envoyer(adresse, r.code).then((statut) => {
          d.journal.ecrire({ evenement: 'envoi', statut: statut ?? 0, ...(statut === null || statut >= 300 ? { detail: 'envoi interrompu' as const } : {}) });
        });
      }
      return { donnees: { minutes: DUREE_CODE_MS / 60_000 } };
    },
  };

  const code: RouteServie<'POST /api/compte/code'> = {
    lire(corps) {
      if (!champsExacts(corps, ['code', 'adresse'])) return undefined;
      const { code: c, adresse } = corps;
      if (typeof c !== 'string' || c.length > 16 || typeof adresse !== 'string' || adresse.length > 320) return undefined;
      return { code: c, adresse };
    },
    async traiter(ctx, e): Promise<Resultat<ResultatConnexion, 'code_faux' | 'code_expire' | 'trop_essais' | 'etape_incorrecte'>> {
      const adresse = normaliserAdresse(e.adresse);
      const saisi = e.code.replace(/\s/g, '');
      if (envoyeurEmail === null || !secrets() || adresse === null || !/^[0-9]{6}$/.test(saisi)) return { erreur: 'code_faux' };
      const b = await butDeLEmail(ctx);
      if (b === null) return { erreur: 'etape_incorrecte' };
      const h = empreinteAdresse(adresse);
      // Les codes encore valables de cette adresse (trois au plus par quart d'heure) : le joueur peut taper celui d'un
      // e-mail arrivé après un autre. Un essai faux compte pour chacun : 5 essais en tout, jamais 5 par code (P-41). Un
      // code juste les consomme tous.
      const issue = await enTransaction(comptes, { instant: ctx.maintenant }, async (c): Promise<'bon' | 'faux' | 'expire' | 'trop'> => {
        const lignes = (await c.query<{ id: string; empreinte_code: string; expire_le: Date; essais: number }>(
          `SELECT id, empreinte_code, expire_le, essais FROM code_email WHERE empreinte_adresse = $1 AND cree_le > $2
            ORDER BY cree_le DESC, id FOR UPDATE`, [h, new Date(ctx.maintenant.getTime() - 24 * 3_600_000)])).rows;
        const valables = lignes.filter((l) => l.expire_le > ctx.maintenant);
        const vivants = valables.filter((l) => l.essais < ESSAIS_PAR_CODE);
        if (vivants.length === 0) return valables.length > 0 ? 'trop' : lignes.length > 0 ? 'expire' : 'faux';
        const juste = vivants.find((l) => egaux(l.empreinte_code, empreinteCode(l.id, saisi)));
        if (juste === undefined) {
          await c.query('UPDATE code_email SET essais = essais + 1 WHERE id = ANY ($1::uuid[])', [vivants.map((l) => l.id)]);
          return 'faux';
        }
        await c.query('DELETE FROM code_email WHERE empreinte_adresse = $1', [h]);
        return 'bon';
      });
      if (issue !== 'bon') {
        d.journal.ecrire({ evenement: 'connexion', detail: issue === 'trop' ? 'trop d essais' : 'refus code' });
        return { erreur: issue === 'trop' ? 'trop_essais' : issue === 'expire' ? 'code_expire' : 'code_faux' };
      }
      return terminer(ctx, { voie: 'email', identite: empreinteIdentite(cleIdentites(), 'adresse', adresse), provisoire: b.provisoire, but: b.but });
    },
  };

  return { debut, apple, echanger, email, code, retourGoogle, voies };
}
