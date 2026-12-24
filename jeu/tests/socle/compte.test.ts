// Le compte : pseudo, Apple, Google, e-mail, Rejoindre (travail 2-3 ; CONTRAT.md, 2.5 ; src/serveur/connexion.ts,
// google.ts, email.ts, routes/compte.ts ; migration 0008), sur une base d'essai, par le vrai serveur HTTP, avec un lot
// inventé (`lotInvente`, `importerLot`), de faux jetons d'Apple, un faux Google et un faux service d'e-mails :
// - l'écran du compte (1.8, N15 second moment, « Retrouver ton compte ») ; le pseudo comparé sans majuscules, accents ni
//   lettres qui imitent, dans le cercle de l'invitant (E7) ;
// - la création du compte d'un invité, en une suite qui se défait au refus : l'entrée dans le cercle, l'annonce
//   d'arrivée, le miroir ; le cercle rempli et le pseudo pris pendant la connexion ;
// - Google : l'adresse (l'identifiant seul, form_post, state, nonce, PKCE), le retour par formulaire et sa redirection,
//   le code de retour d'une minute et d'une fois, le vérificateur, le compte d'organisation, le refus chez Google ; rien
//   n'est créé avant l'échange ;
// - l'e-mail, éteint par réglage, puis allumé contre un faux service : code faux, échu, six essais, trop de codes ;
//   personne ne peut savoir si une adresse a un compte ; aucune adresse gardée ;
// - aucun refus d'échéance ne repose sur l'absence d'une ligne (Back-end, echeance-ou-menage-backend.md) : sans ménage,
//   une seconde après l'échéance, le code à six chiffres, la connexion en cours (Apple, Google) et le code de retour de
//   Google sont refusés, leur ligne encore en base ; à la seconde d'avant, ils aboutissent ;
// - la fusion d'un joueur provisoire dans un compte retrouvé : la réponse la plus ancienne reste (règle 7), l'accord
//   gardé avec sa date, le lien devenu le défi en cours, fini par Rejoindre ;
// - Rejoindre : pseudo gardé ou changé, pris dans ce cercle ou dans un des siens, obstacles, lien échu ;
// - la ligne rouge (rien d'un autre cercle, rien d'un autre membre que l'invitant) ; rien avant 18h (les réponses du jour
//   inversées ne changent rien, 17:59:59 contre 18:00:00) ; les lectures ne changent rien ; listes fermées ; le journal.
// Joué dans les deux modes de la base.

import assert from 'node:assert/strict';
import { generateKeyPairSync, randomBytes, randomUUID, sign } from 'node:crypto';
import { after, before, describe, test } from 'node:test';
import { lotInvente } from '../../outils/lot-invente.ts';
import { enTransaction } from '../../src/base/connexion.ts';
import { passerLeMenage } from '../../src/base/menage.ts';
import type { ModeRoles } from '../../src/serveur/config.ts';
import { composerLaCarte, enregistrerLaCarte } from '../../src/serveur/accord.ts';
import { b64url, chiffrerReponse, dechiffrerReponse, empreinteIdentite } from '../../src/serveur/crypto.ts';
import { messageDuCode, normaliserAdresse } from '../../src/serveur/email.ts';
import { instantParis } from '../../src/serveur/horloge.ts';
import { ouvrirSession } from '../../src/serveur/sessions.ts';
import { importerLot, textesDEntree, texteDuJour } from '../../src/serveur/textes.ts';
import { contenuJuste, jetonApple } from './aides-apple.ts';
import {
  baseDeTest, CLE_REPONSES_TEST, commeJoueur, creerCercle, entrer, inviter, nouveauJoueur, repondre, toutLeContenu,
  type BaseDeTest, type Cercle, type Joueur,
} from './aides.ts';
import { lecturesSansEffet, TABLES_DU_JEU } from './aides-lectures.ts';
import { CLE_APPLE, serveurDeTest, verificateurEtDefi, type ServeurDeTest } from './aides-serveur.ts';

const P = '2027-02-08';
const MERCREDI_11H = instantParis('2027-02-10', 11, 0);
const RESPONSABLE = 'Prénom Testeur-C3';
const ID_GOOGLE = 'client-google-de-test.apps.googleusercontent.com';
const ADRESSE_EMAIL = 'Marie.Trace3@exemple.invalid';
const cles = (o: object) => Object.keys(o).sort();

/** Un faux Google (le point d'échange des codes) et un faux service d'e-mails de Scaleway, derrière un seul `fetch`. */
function fauxServices(horloge: () => Date) {
  const { privateKey } = generateKeyPairSync('rsa', { modulusLength: 2048 });
  const codes = new Map<string, Record<string, unknown>>();
  const appels: { url: string; entetes: Record<string, string>; corps: string }[] = [];
  const jeton = (rev: Record<string, unknown>) => {
    const t = Math.floor(horloge().getTime() / 1000);
    const contenu = { iss: 'https://accounts.google.com', aud: ID_GOOGLE, iat: t, exp: t + 600, ...rev };
    const m = `${b64url(Buffer.from(JSON.stringify({ alg: 'RS256', kid: 'g1', typ: 'JWT' })))}.${b64url(Buffer.from(JSON.stringify(contenu)))}`;
    return `${m}.${b64url(sign('sha256', Buffer.from(m), privateKey))}`;
  };
  const faux: typeof fetch = async (entree, init) => {
    const url = entree instanceof Request ? entree.url : String(entree);
    const corps = init?.body === undefined || init.body === null ? '' : String(init.body);
    appels.push({ url, entetes: Object.fromEntries(new Headers(init?.headers).entries()), corps });
    if (url === 'https://oauth2.googleapis.com/token') {
      const rev = codes.get(new URLSearchParams(corps).get('code') ?? '');
      if (!rev) return new Response(JSON.stringify({ error: 'invalid_grant' }), { status: 400, headers: { 'content-type': 'application/json' } });
      return new Response(JSON.stringify({ access_token: 'a', token_type: 'Bearer', expires_in: 3600, id_token: jeton(rev) }),
        { status: 200, headers: { 'content-type': 'application/json' } });
    }
    if (url.startsWith('https://api.scaleway.com/')) return new Response('{"emails":[]}', { status: 200, headers: { 'content-type': 'application/json' } });
    return new Response('', { status: 404 });
  };
  return {
    fetch: faux, appels,
    /** Google rendra ce jeton pour ce code. */
    preparer: (code: string, rev: Record<string, unknown>) => codes.set(code, rev),
    emails: () => appels.filter((a) => a.url.startsWith('https://api.scaleway.com/')),
  };
}

for (const mode of ['roles', 'repli'] as ModeRoles[]) {
  describe(`le compte (2-3), mode « ${mode} »`, () => {
    let base: BaseDeTest;
    let s: ServeurDeTest;
    let faux: ReturnType<typeof fauxServices>;
    const J: Record<string, Joueur> = {};
    const sessions = new Map<string, string>();
    let famille: Cercle;
    let amis: Cercle;
    let trio: [string, string, string];
    let duJour = '';
    /** Tout ce que le serveur a répondu aux entrants (sans session, provisoires, Léa avant d'entrer) : pour le traceur. */
    const recu: string[] = [];

    const sessionDe = async (j: Joueur): Promise<string> => {
      const deja = sessions.get(j.id);
      if (deja) return deja;
      const jeton = await enTransaction(base.module('comptes'), {}, (c) =>
        ouvrirSession(c, s.config.secretSession as Buffer, j.id, new Date(MERCREDI_11H.getTime() + 60 * 86_400_000)));
      sessions.set(j.id, jeton);
      return jeton;
    };
    const demande = async (jeton: string | null, methode: 'GET' | 'POST', chemin: string, corps?: unknown) => {
      const r = await s.demande(methode, chemin, { ...(jeton ? { jeton } : {}), ...(corps === undefined ? {} : { corps }) });
      recu.push(r.texte);
      return r;
    };
    const lienDe = async (j: Joueur, cercle: Cercle): Promise<string> => {
      const r = await s.demande('POST', '/api/inviter', { jeton: await sessionDe(j), corps: { cercle: cercle.id, accordVersion: '1' } });
      assert.equal(r.statut, 200, JSON.stringify(r.json));
      return (r.json.donnees.lien as string).split('#lien=')[1] as string;
    };
    /** Un invité : la carte, puis les trois textes du défi (paris : Neutre, donc faux sur Thomas sauf au deuxième). */
    const defiFini = async (lien: string, pseudo?: string): Promise<string> => {
      const carte = (await demande(null, 'GET', '/api/accord')).json.donnees;
      const a = await demande(null, 'POST', '/api/accord', { version: carte.version, empreinte: carte.empreinte, quinzeAnsEtPlus: true, jeton: lien });
      assert.equal(a.statut, 200, JSON.stringify(a.json));
      const jeton = a.json.donnees.jeton as string;
      for (const t of trio) {
        const r = await demande(jeton, 'POST', '/api/entree/repondre', { texte: t, reponse: { position: 4, raison: 1 }, pari: 3, jeton: null });
        assert.equal(r.statut, 200, JSON.stringify(r.json));
      }
      if (pseudo !== undefined) assert.deepEqual((await demande(jeton, 'POST', '/api/compte/pseudo', { pseudo })).json.donnees, { accepte: true });
      return jeton;
    };
    /** Une connexion Apple de bout en bout, comme l'application : le début, la feuille, la fin. */
    const apple = async (jeton: string | null, but: 'creation' | 'connexion', sub: string) => {
      const { verificateur, defi } = verificateurEtDefi();
      const d = await demande(jeton, 'POST', '/api/connexion/debut', { voie: 'apple', but, defi });
      assert.equal(d.statut, 200, JSON.stringify(d.json));
      return demande(jeton, 'POST', '/api/connexion/apple', { jetonIdentite: jetonApple(CLE_APPLE, contenuJuste(s.horloge.maintenant(), d.json.donnees.nonce, sub)), verificateur });
    };
    /** Le retour de Google, par formulaire, depuis la page de Google (son origine), comme la feuille du système. */
    const retourGoogle = (champs: Record<string, string>) => s.demande('POST', '/connexion/google/retour', {
      origine: 'https://accounts.google.com', brut: new URLSearchParams(champs).toString(), type: 'application/x-www-form-urlencoded',
    });
    /** Une connexion Google de bout en bout : le début, la page de Google (son code), le retour, l'échange. */
    const google = async (jeton: string | null, but: 'creation' | 'connexion', rev: Record<string, unknown>, o: { verificateur?: string } = {}) => {
      const { verificateur, defi } = verificateurEtDefi();
      const d = await demande(jeton, 'POST', '/api/connexion/debut', { voie: 'google', but, defi });
      assert.equal(d.statut, 200, JSON.stringify(d.json));
      const adresse = new URL(d.json.donnees.adresse as string);
      const code = `code-google-${randomBytes(6).toString('hex')}`;
      faux.preparer(code, { nonce: adresse.searchParams.get('nonce'), ...rev });
      const r = await retourGoogle({ code, state: adresse.searchParams.get('state') ?? '', scope: 'openid', authuser: '0' });
      assert.equal(r.statut, 303);
      const lieu = r.entetes.location as string;
      const codeRetour = /^elenchos:\/\/connexion#code=([A-Za-z0-9_-]{16,128})$/.exec(lieu)?.[1] as string;
      assert.ok(codeRetour, lieu);
      const fin = await demande(jeton, 'POST', '/api/connexion/echanger', { code: codeRetour, verificateur: o.verificateur ?? verificateur });
      return { fin, codeRetour, verificateur, adresse };
    };
    const codeEnvoye = async (n: number): Promise<string> => {
      for (let i = 0; i < 100 && faux.emails().length < n; i++) await new Promise((r) => setTimeout(r, 10));
      const e = faux.emails()[n - 1];
      assert.ok(e, `le e-mail ${n} n’est pas parti`);
      return /Ton code\u00a0: ([0-9]{6})\./.exec(JSON.parse(e.corps).text)?.[1] as string;
    };

    before(async () => {
      base = await baseDeTest(mode);
      const lot = lotInvente({ premierJour: P });
      const r = await importerLot(base.module('proprietaire'), {
        octets: Buffer.from(JSON.stringify(lot)), confirmations: new Set(), premierJour: P, maintenant: MERCREDI_11H, enLigne: false,
      });
      assert.equal(r.issue, 'importe');
      assert.equal(await enregistrerLaCarte(base.module('proprietaire'), composerLaCarte(RESPONSABLE)), 1);
      let horloge: () => Date = () => MERCREDI_11H;
      faux = fauxServices(() => horloge());
      s = await serveurDeTest(base, MERCREDI_11H, {
        CLE_REPONSES: b64url(CLE_REPONSES_TEST), RESPONSABLE, GOOGLE_ID_CLIENT: ID_GOOGLE, GOOGLE_SECRET_CLIENT: 'secret-google-de-test',
        VOIE_EMAIL: 'allumee', SCALEWAY_CLE_SECRETE: 'cle-scaleway-de-test-0000', SCALEWAY_ID_PROJET: '11111111-2222-3333-4444-555555555555',
        EMAIL_EXPEDITEUR: 'code@exemple.invalid',
      }, { fetch: faux.fetch });
      horloge = () => s.horloge.maintenant();
      for (const [nom, pseudo, rond] of [['thomas', 'Thomas-C3', 'T'], ['paul', 'Paul-Trace3', 'P'], ['lea', 'Lea-C3', 'L'],
        ['ines', 'Ines-Trace3', 'I'], ['hugo', 'Hugo-C3', 'H']] as const) {
        J[nom] = await nouveauJoueur(base, pseudo, rond);
      }
      // Le trio d'entrée, dans l'ordre du défi (textes.ts, 2-1).
      trio = (await enTransaction(base.module('jeu'), {}, (c) => textesDEntree(c))).map((t) => t.id) as [string, string, string];
      assert.equal(trio.length, 3);
      // Les réponses d'entrée de chacun (Thomas : Défavorable, Neutre, Très favorable).
      const reponses: Record<string, [number, number][]> = { thomas: [[2, 1], [3, 0], [5, 2]] };
      for (const [nom, j] of Object.entries(J)) {
        const rs = reponses[nom] ?? [[3, 1], [3, 1], [3, 1]];
        await commeJoueur(base, j.id, async (c) => {
          for (const [i, t] of trio.entries()) {
            const [position, raison] = rs[i] as [number, number];
            await repondre(c, j, t, { position: position as 1, raison: raison as 0 }, 'entree');
          }
        }, undefined, MERCREDI_11H);
      }
      famille = await creerCercle(base, J.thomas as Joueur, 'Famille-C3');
      await entrer(base, famille, await inviter(base, famille, J.thomas as Joueur), J.paul as Joueur);
      amis = await creerCercle(base, J.lea as Joueur, 'Amis-Trace3');
      await entrer(base, amis, await inviter(base, amis, J.lea as Joueur), J.ines as Joueur);
      // Le texte du jour : Thomas y a répondu ce matin. Rien de lui ne doit sortir vers un entrant avant 18h.
      const t = await enTransaction(base.module('jeu'), {}, (c) => texteDuJour(c, '2027-02-10'));
      assert.ok(t);
      duJour = t.id;
      await commeJoueur(base, (J.thomas as Joueur).id, (c) => repondre(c, J.thomas as Joueur, duJour, { position: 1, raison: 4 }, 'jour'),
        undefined, MERCREDI_11H);
      // Les identités Apple des comptes du monde inventé : celles de `nouveauJoueur` (empreintes du traceur) ne
      // correspondent à aucun jeton ; on range celle que les tests utilisent pour Léa.
      await enTransaction(base.module('comptes'), {}, (c) => c.query("INSERT INTO identite (voie, empreinte, joueur_id) VALUES ('apple', $1, $2)",
        [empreinteIdentite(s.config.cleIdentites as Buffer, 'identite', 'apple:000111.lea-c3.0001'), (J.lea as Joueur).id]));
    });
    after(async () => {
      await s?.fin();
      await base?.fin();
    });

    // --- L'écran du compte et le pseudo ----------------------------------------------------------------------------

    let marie = '';
    test('GET /api/compte : sans session, « Retrouver ton compte » ; au bout du défi, la création, l’invitant, rien d’autre', async () => {
      const sans = (await demande(null, 'GET', '/api/compte')).json.donnees;
      assert.deepEqual(sans, { but: 'connexion', pour: null, invitant: null, pseudo: null, voies: { apple: true, google: true, email: true }, cercleComplet: false });
      assert.deepEqual((await demande(null, 'GET', '/api/etat')).json.donnees.voies, { apple: true, google: true, email: true });
      // Au milieu du défi : pas encore la création.
      const carte = (await demande(null, 'GET', '/api/accord')).json.donnees;
      const lien = await lienDe(J.thomas as Joueur, famille);
      const a = await demande(null, 'POST', '/api/accord', { version: carte.version, empreinte: carte.empreinte, quinzeAnsEtPlus: true, jeton: lien });
      marie = a.json.donnees.jeton as string;
      assert.equal((await demande(marie, 'GET', '/api/compte')).json.donnees.but, 'connexion');
      assert.equal((await demande(marie, 'POST', '/api/compte/pseudo', { pseudo: 'Marie-C3' })).json.erreur, 'etape_incorrecte');
      for (const t of trio) await demande(marie, 'POST', '/api/entree/repondre', { texte: t, reponse: { position: 4, raison: 1 }, pari: 1, jeton: null });
      const c = (await demande(marie, 'GET', '/api/compte')).json.donnees;
      assert.deepEqual(cles(c), ['but', 'cercleComplet', 'invitant', 'pour', 'pseudo', 'voies']);
      assert.deepEqual([c.but, c.pour, c.pseudo, c.cercleComplet], ['creation', 'invite', null, false]);
      assert.deepEqual(c.invitant, { id: famille.membres.get((J.thomas as Joueur).id), pseudo: 'Thomas-C3', rond: 'T' });
      // Avec une session de compte : rien à créer.
      assert.equal((await demande(await sessionDe(J.ines as Joueur), 'GET', '/api/compte')).json.donnees.but, 'connexion');
      await lecturesSansEffet(s, base, [['GET', '/api/compte', {}], ['GET', '/api/compte', { jeton: marie }],
        ['GET', '/api/compte', { jeton: await sessionDe(J.lea as Joueur) }]]);
    });

    test('le pseudo (E7) : comparé sans majuscules, accents ni lettres qui imitent, dans le cercle de l’invitant ; refusé s’il ne convient pas', async () => {
      const envoi = (pseudo: unknown) => demande(marie, 'POST', '/api/compte/pseudo', { pseudo });
      for (const p of ['thomas-c3', 'THÔMAS-C3', 'Τhomas-C3', 'paul-trace3']) assert.equal((await envoi(p)).json.erreur, 'pseudo_pris', p);
      for (const p of ['', '   ', 'marie@exemple.invalid', 'a/b', 'x'.repeat(25), '203.0.113.7']) assert.equal((await envoi(p)).json.erreur, 'pseudo_invalide', p);
      assert.equal((await envoi(12)).statut, 400);
      // Un pseudo d'un autre cercle (Inès, dans Amis) est libre ici : la comparaison ne regarde que le cercle de Thomas.
      assert.deepEqual((await envoi('Ines-Trace3')).json.donnees, { accepte: true });
      assert.deepEqual((await envoi('  Marie   C3 ')).json.donnees, { accepte: true });
      assert.equal((await base.admin.query<{ p: string }>("SELECT pseudo AS p FROM joueur WHERE etat = 'provisoire' AND pseudo IS NOT NULL")).rows[0]?.p,
        'Marie C3');
      assert.equal((await demande(marie, 'GET', '/api/compte')).json.donnees.pseudo, 'Marie C3');
      assert.equal((await s.demande('POST', '/api/compte/pseudo', { corps: { pseudo: 'X' } })).json.erreur, 'non_connecte');
      assert.equal((await demande(await sessionDe(J.ines as Joueur), 'POST', '/api/compte/pseudo', { pseudo: 'X' })).json.erreur, 'etape_incorrecte');
    });

    // --- Le compte d'un invité ----------------------------------------------------------------------------------------

    test('Apple : l’invité devient un compte, entre dans le cercle ; troisième, il le lance, sans annonce à Thomas, et son score part ; sa session provisoire est remplacée', async () => {
      const avant = await base.admin.query("SELECT 1 FROM membre WHERE cercle_id = $1", [famille.id]);
      const r = await apple(marie, 'creation', '000222.marie-c3.0002');
      assert.equal(r.statut, 200, JSON.stringify(r.json));
      assert.deepEqual(cles(r.json.donnees), ['etat', 'jeton']);
      assert.equal(r.json.donnees.etat, 'connecte');
      const compte = r.json.donnees.jeton as string;
      assert.equal((await demande(marie, 'GET', '/api/etat')).json.donnees.session, 'aucune', 'la session provisoire est partie');
      const etat = (await demande(compte, 'GET', '/api/etat')).json.donnees;
      assert.deepEqual([etat.session, etat.parcours, etat.accordAJour, etat.defi], ['compte', { etape: 'jeu' }, true, null]);
      assert.equal((await base.admin.query("SELECT 1 FROM membre WHERE cercle_id = $1", [famille.id])).rowCount, (avant.rowCount ?? 0) + 1);
      const id = (await base.admin.query<{ id: string; etat: string; pseudo: string }>(
        "SELECT j.id, j.etat, j.pseudo FROM joueur j JOIN membre m ON m.joueur_id = j.id WHERE m.cercle_id = $1 AND j.pseudo = 'Marie C3'", [famille.id])).rows[0];
      assert.equal(id?.etat, 'compte');
      // Ses réponses d'entrée, son accord (daté de l'accord), une seule identité, en empreinte.
      assert.equal((await base.admin.query('SELECT 1 FROM reponse WHERE joueur_id = $1', [id?.id])).rowCount, 3);
      assert.deepEqual((await base.admin.query<{ v: string }>('SELECT voie AS v FROM identite WHERE joueur_id = $1', [id?.id])).rows, [{ v: 'apple' }]);
      // Thomas : le cercle avait deux membres (Thomas, Paul) ; Marie, la troisième, le lance. Ni annonce ni message, et
      // son score part aussitôt (correction 1 de Game design, etape2-lectures-gd.md ; `produit.md` §5). L'annonce du
      // deuxième membre, par le même crochet d'entrée, est vérifiée au test suivant (Zoé, dans Duo).
      const t = (await s.demande('GET', '/api/etat', { jeton: await sessionDe(J.thomas as Joueur) })).json.donnees;
      assert.deepEqual(t.annonces, []);
      assert.deepEqual((await base.admin.query<{ score: number | null }>(
        'SELECT score_entree AS score FROM invitation WHERE invite_joueur_id = $1', [id?.id])).rows, [{ score: null }]);
    });

    test('le créateur devine son premier invité : le miroir naît à l’entrée (D-006) ; Google crée le compte, à l’échange seulement', async () => {
      const duo = await creerCercle(base, J.hugo as Joueur, 'Duo-C3');
      const zoe = await defiFini(await lienDe(J.hugo as Joueur, duo), 'Zoé-C3');
      const { verificateur, defi } = verificateurEtDefi();
      const d = await demande(zoe, 'POST', '/api/connexion/debut', { voie: 'google', but: 'creation', defi });
      assert.deepEqual(cles(d.json.donnees), ['adresse', 'schemaRetour', 'voie']);
      assert.deepEqual([d.json.donnees.voie, d.json.donnees.schemaRetour], ['google', 'elenchos']);
      const u = new URL(d.json.donnees.adresse);
      assert.equal(u.origin + u.pathname, 'https://accounts.google.com/o/oauth2/v2/auth');
      const q = Object.fromEntries(u.searchParams);
      assert.deepEqual(cles(q), ['client_id', 'code_challenge', 'code_challenge_method', 'nonce', 'redirect_uri', 'response_mode', 'response_type', 'scope', 'state']);
      assert.deepEqual([q.scope, q.response_mode, q.response_type, q.code_challenge_method, q.client_id, q.redirect_uri],
        ['openid', 'form_post', 'code', 'S256', ID_GOOGLE, 'https://elenchos.exemple.invalid/connexion/google/retour']);
      // Le retour : Google poste le formulaire ; le serveur échange le code (avec le vérificateur PKCE) et répond 303.
      const code = 'code-google-zoe';
      faux.preparer(code, { nonce: q.nonce, sub: '1234567890-zoe' });
      const r = await retourGoogle({ code, state: q.state ?? '', scope: 'openid' });
      assert.equal(r.statut, 303);
      const retour = /^elenchos:\/\/connexion#code=([A-Za-z0-9_-]{43})$/.exec(r.entetes.location as string)?.[1] as string;
      assert.ok(retour);
      assert.equal(r.entetes['cache-control'], 'no-store');
      assert.equal(r.entetes['referrer-policy'], 'no-referrer');
      const echange = faux.appels.find((a) => a.url === 'https://oauth2.googleapis.com/token' && a.corps.includes(code));
      assert.ok(echange);
      const p = new URLSearchParams(echange.corps);
      assert.equal(p.get('code_verifier')?.length, 43);
      assert.equal(p.get('redirect_uri'), 'https://elenchos.exemple.invalid/connexion/google/retour');
      // Rien n'est créé avant l'échange : Zoé est encore provisoire, aucun cercle ne la connaît.
      assert.equal((await base.admin.query("SELECT 1 FROM joueur WHERE pseudo = 'Zoé-C3' AND etat = 'provisoire'")).rowCount, 1);
      assert.equal((await base.admin.query('SELECT 1 FROM membre WHERE cercle_id = $1', [duo.id])).rowCount, 1);
      // Un vérificateur faux : le code est consommé, rien n'est créé.
      assert.deepEqual((await demande(zoe, 'POST', '/api/connexion/echanger', { code: retour, verificateur: verificateurEtDefi().verificateur })).json.donnees,
        { etat: 'connexion_echouee' });
      assert.equal((await demande(zoe, 'POST', '/api/connexion/echanger', { code: retour, verificateur })).json.erreur, 'connexion_expiree', 'une fois');
      assert.equal((await base.admin.query('SELECT 1 FROM membre WHERE cercle_id = $1', [duo.id])).rowCount, 1);
      // Puis le bon parcours.
      const g = await google(zoe, 'creation', { sub: '1234567890-zoe' });
      assert.equal(g.fin.json.donnees.etat, 'connecte');
      assert.equal((await base.admin.query('SELECT 1 FROM membre WHERE cercle_id = $1', [duo.id])).rowCount, 2);
      const h = (await s.demande('GET', '/api/etat', { jeton: await sessionDe(J.hugo as Joueur) })).json.donnees;
      const annonce = h.annonces.find((x: { cercle: { id: string } }) => x.cercle.id === duo.id);
      assert.equal(annonce.aDeviner, true, 'son premier invité, quand ils sont deux');
      assert.match(annonce.texte, /À ton tour de deviner Zoé-C3\.$/);
      assert.equal((await base.admin.query('SELECT 1 FROM miroir WHERE cercle_id = $1', [duo.id])).rowCount, 1);
      // Reconnexion : Google retrouve le compte, sans en créer un autre.
      const re = await google(null, 'connexion', { sub: '1234567890-zoe' });
      assert.equal(re.fin.json.donnees.etat, 'connecte');
      assert.equal((await base.admin.query("SELECT 1 FROM identite WHERE voie = 'google'")).rowCount, 1);
    });

    test('Google : code de retour d’une minute ; compte d’organisation, refus chez Google, état inconnu ; aucune vérification d’origine', async () => {
      // Un code de plus d'une minute.
      const { verificateur, defi } = verificateurEtDefi();
      const d = await demande(null, 'POST', '/api/connexion/debut', { voie: 'google', but: 'connexion', defi });
      const u = new URL(d.json.donnees.adresse);
      faux.preparer('code-lent', { nonce: u.searchParams.get('nonce'), sub: '1234567890-zoe' });
      const r = await retourGoogle({ code: 'code-lent', state: u.searchParams.get('state') ?? '' });
      const code = /#code=(.+)$/.exec(r.entetes.location as string)?.[1] as string;
      s.horloge.avancer(61_000);
      assert.equal((await demande(null, 'POST', '/api/connexion/echanger', { code, verificateur })).json.erreur, 'connexion_expiree');
      s.horloge.regler(MERCREDI_11H);
      // Un compte Google d'organisation (le domaine dans `hd`) : refusé (P-41), rien n'est créé.
      const org = await google(null, 'connexion', { sub: '555-org', hd: 'lycee.exemple.invalid' });
      assert.deepEqual(org.fin.json.donnees, { etat: 'compte_organisation' });
      // Le refus chez Google : le formulaire porte une erreur.
      const v2 = verificateurEtDefi();
      const d2 = await demande(null, 'POST', '/api/connexion/debut', { voie: 'google', but: 'connexion', defi: v2.defi });
      const u2 = new URL(d2.json.donnees.adresse);
      const r2 = await retourGoogle({ error: 'access_denied', state: u2.searchParams.get('state') ?? '' });
      const c2 = /#code=(.+)$/.exec(r2.entetes.location as string)?.[1] as string;
      assert.deepEqual((await demande(null, 'POST', '/api/connexion/echanger', { code: c2, verificateur: v2.verificateur })).json.donnees,
        { etat: 'refus_fournisseur' });
      // Un état inconnu, un corps illisible : la feuille revient sans code (l'application y lit un échec).
      assert.equal((await retourGoogle({ code: 'x', state: 'etat-inconnu-0123456789' })).entetes.location, 'elenchos://connexion');
      assert.equal((await s.demande('POST', '/connexion/google/retour', { origine: 'https://accounts.google.com', corps: { a: 1 } })).entetes.location,
        'elenchos://connexion');
      // Un compte inconnu, en connexion.
      assert.deepEqual((await google(null, 'connexion', { sub: '999-inconnu' })).fin.json.donnees, { etat: 'compte_inconnu' });
      assert.equal((await base.admin.query("SELECT 1 FROM identite WHERE voie = 'google'")).rowCount, 1, 'ni l’organisation ni l’inconnu');
      assert.equal((await base.admin.query('SELECT 1 FROM code_retour')).rowCount, 0, 'chaque code consommé');
    });

    test('le cercle se remplit pendant l’entrée : N15 (cercleComplet), puis cercle_complet à la connexion ; le joueur reste provisoire', async () => {
      const plein = await creerCercle(base, J.thomas as Joueur, 'Plein-C3');
      const lien = await lienDe(J.thomas as Joueur, plein);
      const jade = await defiFini(lien, 'Jade-C3');
      // Huit membres de plus : le cercle en a neuf, puis dix pendant que Jade se connecte.
      const autres: Joueur[] = [];
      for (const l of 'ABCDEFGHJ') autres.push(await nouveauJoueur(base, `Rempli-${l}-C3`, l));
      for (const j of autres.slice(0, 8)) await entrer(base, plein, await inviter(base, plein, J.thomas as Joueur), j);
      assert.equal((await demande(jade, 'GET', '/api/compte')).json.donnees.cercleComplet, false);
      await entrer(base, plein, await inviter(base, plein, J.thomas as Joueur), autres[8] as Joueur);
      assert.equal((await demande(jade, 'GET', '/api/compte')).json.donnees.cercleComplet, true);
      const r = await apple(jade, 'creation', '000333.jade-c3.0003');
      assert.deepEqual(r.json.donnees, { etat: 'cercle_complet' });
      const j = (await base.admin.query<{ etat: string; id: string }>("SELECT etat, id FROM joueur WHERE pseudo = 'Jade-C3'")).rows[0];
      assert.equal(j?.etat, 'provisoire');
      assert.equal((await base.admin.query('SELECT 1 FROM identite WHERE joueur_id = $1', [j?.id])).rowCount, 0, 'l’identité est retirée');
      assert.equal((await demande(jade, 'GET', '/api/etat')).json.donnees.session, 'provisoire', 'sa session provisoire reste');
    });

    test('le pseudo pris pendant la connexion : pseudo_pris, retour à 1.8 ; un autre pseudo, et le compte se crée', async () => {
      const lien = await lienDe(J.thomas as Joueur, famille);
      const leo = await defiFini(lien, 'Léo-C3');
      const autre = await nouveauJoueur(base, 'Leo-C3', 'O');
      await entrer(base, famille, await inviter(base, famille, J.thomas as Joueur), autre);
      assert.deepEqual((await apple(leo, 'creation', '000444.leo-c3.0004')).json.donnees, { etat: 'pseudo_pris' });
      assert.equal((await base.admin.query("SELECT 1 FROM joueur WHERE pseudo = 'Léo-C3' AND etat = 'provisoire'")).rowCount, 1);
      assert.equal((await demande(leo, 'POST', '/api/compte/pseudo', { pseudo: 'LEO-c3' })).json.erreur, 'pseudo_pris');
      assert.deepEqual((await demande(leo, 'POST', '/api/compte/pseudo', { pseudo: 'Léo-Bis' })).json.donnees, { accepte: true });
      assert.equal((await apple(leo, 'creation', '000444.leo-c3.0004')).json.donnees.etat, 'connecte', 'la même identité, cette fois');
    });

    // --- L'e-mail ------------------------------------------------------------------------------------------------------

    test('la voie e-mail éteinte par réglage : ni dans les voies, ni servie (indisponible) ; Google aussi sans ses réglages', async () => {
      const eteint = await serveurDeTest(base, MERCREDI_11H, { CLE_REPONSES: b64url(CLE_REPONSES_TEST), RESPONSABLE });
      try {
        assert.deepEqual((await eteint.demande('GET', '/api/etat')).json.donnees.voies, { apple: true, google: false, email: false });
        assert.deepEqual((await eteint.demande('GET', '/api/compte')).json.donnees.voies, { apple: true, google: false, email: false });
        assert.equal((await eteint.demande('POST', '/api/compte/email', { corps: { adresse: ADRESSE_EMAIL } })).json.erreur, 'indisponible');
        assert.equal((await eteint.demande('POST', '/api/compte/code', { corps: { code: '123456', adresse: ADRESSE_EMAIL } })).json.erreur, 'code_faux');
        const { defi } = verificateurEtDefi();
        assert.equal((await eteint.demande('POST', '/api/connexion/debut', { corps: { voie: 'google', but: 'connexion', defi } })).json.erreur, 'indisponible');
        assert.ok(!eteint.config.manquants.includes('VOIE_EMAIL'), 'éteinte n’est pas un manque');
      } finally {
        await eteint.fin();
      }
    });

    test('l’e-mail : le code de 15 minutes, faux, échu, six essais ; un compte créé par l’e-mail ; aucune adresse gardée', async () => {
      const lien = await lienDe(J.thomas as Joueur, famille);
      const nina = await defiFini(lien, 'Nina-C3');
      assert.equal((await demande(nina, 'POST', '/api/compte/email', { adresse: 'pas une adresse' })).json.erreur, 'adresse_invalide');
      const e = await demande(nina, 'POST', '/api/compte/email', { adresse: ADRESSE_EMAIL });
      assert.deepEqual(e.json.donnees, { minutes: 15 });
      const envoye = faux.emails().length;
      const code = await codeEnvoye(envoye);
      const courriel = faux.emails()[envoye - 1];
      assert.equal(courriel?.url, 'https://api.scaleway.com/transactional-email/v1alpha1/regions/fr-par/emails');
      assert.equal(courriel?.entetes['x-auth-token'], 'cle-scaleway-de-test-0000');
      const corps = JSON.parse(courriel?.corps ?? '{}');
      assert.deepEqual(cles(corps), ['from', 'project_id', 'subject', 'text', 'to']);
      assert.deepEqual(corps.to, [{ email: 'marie.trace3@exemple.invalid' }]);
      assert.deepEqual(corps.from, { email: 'code@exemple.invalid', name: 'Elenchos' });
      assert.deepEqual([corps.subject, corps.text], [messageDuCode(code).objet, messageDuCode(code).texte]);
      // Faux, puis bon : le compte se crée par la voie e-mail.
      const faux2 = code === '000000' ? '000001' : '000000';
      assert.equal((await demande(nina, 'POST', '/api/compte/code', { code: faux2, adresse: ADRESSE_EMAIL })).json.erreur, 'code_faux');
      const r = await demande(nina, 'POST', '/api/compte/code', { code, adresse: ` MARIE.trace3@${'EXEMPLE'}.invalid ` });
      assert.equal(r.json.donnees.etat, 'connecte');
      assert.equal((await demande(nina, 'POST', '/api/compte/code', { code, adresse: ADRESSE_EMAIL })).json.erreur, 'code_faux', 'une seule fois');
      const id = (await base.admin.query<{ id: string }>("SELECT id FROM joueur WHERE pseudo = 'Nina-C3' AND etat = 'compte'")).rows[0]?.id;
      assert.deepEqual((await base.admin.query('SELECT voie FROM identite WHERE joueur_id = $1', [id])).rows, [{ voie: 'email' }]);
      // Aucune adresse gardée : ni en base, ni au journal.
      const tout = await toutLeContenu(base, TABLES_DU_JEU);
      assert.ok(!tout.toLowerCase().includes('marie.trace3') && !s.journal.join('').toLowerCase().includes('marie.trace3'));
      // Six essais : le sixième est refusé, même juste ; un code de seize minutes aussi.
      const v = await demande(null, 'POST', '/api/compte/email', { adresse: ADRESSE_EMAIL });
      assert.deepEqual(v.json.donnees, { minutes: 15 });
      const c2 = await codeEnvoye(envoye + 1);
      const mauvais = c2 === '111111' ? '222222' : '111111';
      for (let i = 0; i < 5; i++) assert.equal((await demande(null, 'POST', '/api/compte/code', { code: mauvais, adresse: ADRESSE_EMAIL })).json.erreur, 'code_faux');
      assert.equal((await demande(null, 'POST', '/api/compte/code', { code: c2, adresse: ADRESSE_EMAIL })).json.erreur, 'trop_essais');
      await demande(null, 'POST', '/api/compte/email', { adresse: ADRESSE_EMAIL });
      const c3 = await codeEnvoye(envoye + 2);
      s.horloge.avancer(16 * 60_000);
      assert.equal((await demande(null, 'POST', '/api/compte/code', { code: c3, adresse: ADRESSE_EMAIL })).json.erreur, 'code_expire');
      // Après le quart d'heure, un nouveau code, et la reconnexion.
      await demande(null, 'POST', '/api/compte/email', { adresse: ADRESSE_EMAIL });
      const c4 = await codeEnvoye(envoye + 3);
      const re = await demande(null, 'POST', '/api/compte/code', { code: c4, adresse: ADRESSE_EMAIL });
      assert.equal(re.json.donnees.etat, 'connecte');
      s.horloge.regler(MERCREDI_11H);
    });

    test('personne ne peut savoir si une adresse a un compte : même réponse, aucun e-mail, tout code faux ; trop de codes par quart d’heure', async () => {
      s.horloge.regler(new Date(MERCREDI_11H.getTime() + 3 * 3_600_000));
      const n = faux.emails().length;
      const inconnue = 'personne.trace3@exemple.invalid';
      const a = await demande(null, 'POST', '/api/compte/email', { adresse: inconnue });
      const b = await demande(null, 'POST', '/api/compte/email', { adresse: ADRESSE_EMAIL });
      assert.deepEqual([a.statut, a.json.donnees], [b.statut, b.json.donnees]);
      await codeEnvoye(n + 1);
      await new Promise((r) => setTimeout(r, 50));
      assert.equal(faux.emails().length, n + 1, 'aucun e-mail vers l’adresse inconnue');
      assert.ok(faux.emails().every((x) => !x.corps.includes(inconnue)));
      for (const code of ['000000', '123456', '999999']) {
        assert.equal((await demande(null, 'POST', '/api/compte/code', { code, adresse: inconnue })).json.erreur, 'code_faux');
      }
      // Trois codes par adresse et par quart d'heure ; le quatrième : trop_de_codes, la même chose pour les deux.
      await demande(null, 'POST', '/api/compte/email', { adresse: inconnue });
      await demande(null, 'POST', '/api/compte/email', { adresse: inconnue });
      await demande(null, 'POST', '/api/compte/email', { adresse: ADRESSE_EMAIL });
      await demande(null, 'POST', '/api/compte/email', { adresse: ADRESSE_EMAIL });
      const ta = await demande(null, 'POST', '/api/compte/email', { adresse: inconnue });
      const tb = await demande(null, 'POST', '/api/compte/email', { adresse: ADRESSE_EMAIL });
      assert.deepEqual([ta.statut, ta.json.erreur], [429, 'trop_de_codes']);
      assert.deepEqual([tb.statut, tb.json.erreur], [429, 'trop_de_codes']);
      s.horloge.avancer(15 * 60_000 + 1000);
      assert.deepEqual((await demande(null, 'POST', '/api/compte/email', { adresse: inconnue })).json.donnees, { minutes: 15 });
      assert.equal(normaliserAdresse(`  A.B@${'Exemple'}.Invalid `), 'a.b@exemple.invalid');
      assert.equal(normaliserAdresse('a@b'), null);
      s.horloge.regler(MERCREDI_11H);
    });

    // --- La fusion et Rejoindre ----------------------------------------------------------------------------------------

    // Back-end (echeance-ou-menage-backend.md) : comme pour les liens (entree.test.ts), chaque échéance de la connexion se
    // refuse par une comparaison d'heure. Le ménage ne passe jamais ici : la ligne est encore en base quand le refus tombe,
    // et, à la seconde d'avant, la même démarche aboutit.
    test('aucun refus d’échéance ne repose sur l’absence d’une ligne : sans ménage, une seconde après l’échéance, le code à six chiffres, la connexion en cours (Apple, Google) et le code de retour de Google sont refusés', async () => {
      const T0 = new Date(MERCREDI_11H.getTime() + 5 * 3_600_000);
      const plus = (d: Date, ms: number) => new Date(d.getTime() + ms);
      const compte = async (sql: string, p: unknown[]) => (await base.admin.query(sql, p)).rowCount ?? 0;
      try {
        // Le code à six chiffres : 15 minutes. Un premier code, tapé une seconde après son échéance, est refusé ; un second,
        // tapé une seconde avant la sienne, connecte.
        s.horloge.regler(T0);
        const n = faux.emails().length;
        await demande(null, 'POST', '/api/compte/email', { adresse: ADRESSE_EMAIL });
        const c1 = await codeEnvoye(n + 1);
        const fin1 = (await base.admin.query<{ fin: Date }>('SELECT expire_le AS fin FROM code_email WHERE cree_le = $1', [T0])).rows[0]?.fin as Date;
        assert.equal(fin1.getTime(), T0.getTime() + 15 * 60_000, 'un code vaut 15 minutes');
        s.horloge.regler(plus(fin1, 1_000));
        assert.equal((await demande(null, 'POST', '/api/compte/code', { code: c1, adresse: ADRESSE_EMAIL })).json.erreur, 'code_expire');
        assert.equal(await compte('SELECT 1 FROM code_email WHERE cree_le = $1', [T0]), 1, 'le code échu est encore en base');
        await demande(null, 'POST', '/api/compte/email', { adresse: ADRESSE_EMAIL });
        const c2 = await codeEnvoye(n + 2);
        s.horloge.regler(plus(fin1, 1_000 + 15 * 60_000 - 1_000));
        assert.equal((await demande(null, 'POST', '/api/compte/code', { code: c2, adresse: ADRESSE_EMAIL })).json.donnees.etat, 'connecte',
          'à la seconde d’avant, le code connecte');

        // La connexion en cours, voie Apple : 10 minutes.
        const T1 = plus(T0, 3_600_000);
        s.horloge.regler(T1);
        const apple1 = verificateurEtDefi();
        const d = await demande(null, 'POST', '/api/connexion/debut', { voie: 'apple', but: 'connexion', defi: apple1.defi });
        const nonce = d.json.donnees.nonce as string;
        const finApple = (await base.admin.query<{ fin: Date }>('SELECT expire_le AS fin FROM connexion_en_cours WHERE nonce = $1', [nonce])).rows[0]?.fin as Date;
        assert.equal(finApple.getTime(), T1.getTime() + 10 * 60_000, 'une connexion en cours vaut 10 minutes');
        s.horloge.regler(plus(finApple, 1_000));
        assert.equal(await compte('SELECT 1 FROM connexion_en_cours WHERE nonce = $1', [nonce]), 1, 'la connexion échue est encore en base');
        const marie = '000222.marie-c3.0002';
        const tard = await demande(null, 'POST', '/api/connexion/apple', {
          jetonIdentite: jetonApple(CLE_APPLE, contenuJuste(s.horloge.maintenant(), nonce, marie)), verificateur: apple1.verificateur });
        assert.equal(tard.json.erreur, 'connexion_expiree');
        const apple2 = verificateurEtDefi();
        const d2 = await demande(null, 'POST', '/api/connexion/debut', { voie: 'apple', but: 'connexion', defi: apple2.defi });
        s.horloge.regler(plus(s.horloge.maintenant(), 10 * 60_000 - 1_000));
        assert.equal((await demande(null, 'POST', '/api/connexion/apple', {
          jetonIdentite: jetonApple(CLE_APPLE, contenuJuste(s.horloge.maintenant(), d2.json.donnees.nonce, marie)), verificateur: apple2.verificateur,
        })).json.donnees.etat, 'connecte', 'à la seconde d’avant, la connexion aboutit');

        // La connexion en cours, voie Google : 10 minutes aussi ; le retour de Google, une seconde après, est un refus.
        const T2 = plus(T0, 2 * 3_600_000);
        const zoe = { sub: '1234567890-zoe' };
        const debutGoogle = async () => {
          const v = verificateurEtDefi();
          const g = await demande(null, 'POST', '/api/connexion/debut', { voie: 'google', but: 'connexion', defi: v.defi });
          const adresse = new URL(g.json.donnees.adresse as string);
          return { ...v, etat: adresse.searchParams.get('state') ?? '', nonce: adresse.searchParams.get('nonce') };
        };
        const retour = async (g: Awaited<ReturnType<typeof debutGoogle>>) => {
          const code = `code-google-${randomBytes(6).toString('hex')}`;
          faux.preparer(code, { nonce: g.nonce, ...zoe });
          const r = await retourGoogle({ code, state: g.etat, scope: 'openid', authuser: '0' });
          assert.equal(r.statut, 303);
          return /#code=([A-Za-z0-9_-]{16,128})$/.exec(r.entetes.location as string)?.[1] as string;
        };
        s.horloge.regler(T2);
        const g1 = await debutGoogle();
        const finGoogle = (await base.admin.query<{ fin: Date }>('SELECT expire_le AS fin FROM connexion_en_cours WHERE etat_google = $1', [g1.etat])).rows[0]?.fin as Date;
        assert.equal(finGoogle.getTime(), T2.getTime() + 10 * 60_000);
        s.horloge.regler(plus(finGoogle, 1_000));
        assert.equal(await compte('SELECT 1 FROM connexion_en_cours WHERE etat_google = $1', [g1.etat]), 1, 'la connexion échue est encore en base');
        const codeTard = await retour(g1);
        assert.deepEqual((await demande(null, 'POST', '/api/connexion/echanger', { code: codeTard, verificateur: g1.verificateur })).json.donnees,
          { etat: 'connexion_echouee' });

        // Le code de retour de Google : une minute. Deux codes pris au même instant : l'un, rendu à la seconde d'avant son
        // échéance, connecte ; l'autre, rendu une seconde après, est refusé, sa ligne encore en base.
        const T3 = plus(T0, 3 * 3_600_000);
        s.horloge.regler(T3);
        const g3 = await debutGoogle();
        const codeTardif = await retour(g3);
        const g4 = await debutGoogle();
        const codeAvant = await retour(g4);
        const finRetour = plus(T3, 60_000);
        assert.equal(await compte('SELECT 1 FROM code_retour WHERE expire_le = $1', [finRetour]), 2, 'un code de retour vaut une minute');
        s.horloge.regler(plus(finRetour, -1_000));
        assert.equal((await demande(null, 'POST', '/api/connexion/echanger', { code: codeAvant, verificateur: g4.verificateur })).json.donnees.etat,
          'connecte', 'à la seconde d’avant, le code de retour connecte');
        s.horloge.regler(plus(finRetour, 1_000));
        assert.equal(await compte('SELECT 1 FROM code_retour WHERE expire_le = $1', [finRetour]), 1, 'le code échu est encore en base');
        assert.equal((await demande(null, 'POST', '/api/connexion/echanger', { code: codeTardif, verificateur: g3.verificateur })).json.erreur,
          'connexion_expiree');
      } finally {
        s.horloge.regler(MERCREDI_11H);
      }
    });

    test('la fusion : Léa relève le défi de Thomas sans être connectée, puis retrouve son compte ; sa réponse, plus ancienne, reste', async () => {
      const lea = J.lea as Joueur;
      const lien = await lienDe(J.thomas as Joueur, famille);
      // Sur un iPhone neuf : la carte, puis trois réponses différentes des siennes (règle 7 : les siennes restent).
      const p = await defiFini(lien, 'Lea-Nouveau');
      const pid = (await base.admin.query<{ id: string }>("SELECT id FROM joueur WHERE pseudo = 'Lea-Nouveau'")).rows[0]?.id as string;
      const r = await apple(p, 'creation', '000111.lea-c3.0001');
      assert.equal(r.json.donnees.etat, 'connecte');
      const jeton = r.json.donnees.jeton as string;
      assert.equal((await base.admin.query('SELECT 1 FROM joueur WHERE id = $1', [pid])).rowCount, 0, 'le joueur provisoire est parti');
      for (const t of trio) {
        const l = (await base.admin.query<{ chiffre: Buffer }>('SELECT chiffre FROM reponse WHERE joueur_id = $1 AND texte_id = $2', [lea.id, t])).rows[0];
        assert.deepEqual(dechiffrerReponse(CLE_REPONSES_TEST, lea.id, t, l?.chiffre as Buffer), { position: 3, raison: 1 }, 'sa réponse d’avant');
      }
      // Le défi est le sien : Etat.defi, puis Rejoindre ; elle ne voit de Famille que Thomas.
      const etat = (await demande(jeton, 'GET', '/api/etat')).json.donnees;
      assert.deepEqual([etat.session, etat.parcours, etat.defi],
        ['compte', { etape: 'jeu' }, { invitant: { id: famille.membres.get((J.thomas as Joueur).id), pseudo: 'Thomas-C3', rond: 'T' }, faits: 3 }]);
      const ecran = (await demande(jeton, 'GET', '/api/rejoindre')).json.donnees;
      assert.deepEqual(cles(ecran), ['invitant', 'obstacle', 'pseudo', 'pseudoPris']);
      assert.deepEqual([ecran.pseudo, ecran.pseudoPris, ecran.obstacle], ['Lea-C3', false, null]);
      await lecturesSansEffet(s, base, [['GET', '/api/rejoindre', { jeton }], ['GET', '/api/etat', { jeton }]]);
      // La ligne rouge : un membre d'un autre cercle (Inès, avec Léa dans Amis), ou de celui-ci (Thomas), ne reçoit rien
      // du défi de Léa.
      for (const autre of [J.ines as Joueur, J.thomas as Joueur]) {
        const jt = await sessionDe(autre);
        assert.equal((await s.demande('GET', '/api/rejoindre', { jeton: jt })).json.erreur, 'etape_incorrecte');
        assert.equal((await s.demande('POST', '/api/rejoindre', { jeton: jt, corps: { pseudo: null } })).json.erreur, 'etape_incorrecte');
        assert.equal((await s.demande('GET', '/api/etat', { jeton: jt })).json.donnees.defi, null);
      }
      // Rien avant 18h, rien d'un autre membre : Paul (Famille) et le texte du jour de Thomas n'apparaissent pas.
      for (const x of recu) assert.ok(!x.includes('Paul-Trace3'), 'un autre membre de Famille');
      const j = await demande(jeton, 'POST', '/api/rejoindre', { pseudo: null });
      assert.deepEqual(j.json.donnees, { cercle: { id: famille.id, nom: 'Famille-C3' } });
      assert.equal((await base.admin.query('SELECT 1 FROM membre WHERE cercle_id = $1 AND joueur_id = $2', [famille.id, lea.id])).rowCount, 1);
      assert.equal((await demande(jeton, 'GET', '/api/etat')).json.donnees.defi, null);
      assert.equal((await demande(jeton, 'GET', '/api/rejoindre')).json.erreur, 'etape_incorrecte');
      assert.equal((await base.admin.query('SELECT 1 FROM defi_en_cours WHERE joueur_id = $1', [lea.id])).rowCount, 0);
    });

    test('la fusion dans un compte sans réponse (le compte du porteur) : ses trois réponses gardées, rechiffrées ; l’accord avec sa date', async () => {
      const id = randomUUID();
      await commeJoueur(base, id, (c) => c.query("INSERT INTO joueur (id, etat, pseudo, pseudo_comparaison, cree_le) VALUES ($1, 'provisoire', 'Porteur-C3', 'porteur-c3', now())", [id]));
      await enTransaction(base.module('comptes'), {}, async (c) => {
        await c.query("INSERT INTO identite (voie, empreinte, joueur_id) VALUES ('apple', $1, $2)",
          [empreinteIdentite(s.config.cleIdentites as Buffer, 'identite', 'apple:000555.porteur.0005'), id]);
        await c.query("UPDATE joueur SET etat = 'compte' WHERE id = $1", [id]);
      });
      const p = await defiFini(await lienDe(J.thomas as Joueur, famille), 'Porteur-Bis');
      const pid = (await base.admin.query<{ id: string; donne: Date }>(
        "SELECT j.id, c.donne_le AS donne FROM joueur j JOIN consentement c ON c.joueur_id = j.id WHERE j.pseudo = 'Porteur-Bis'")).rows[0];
      s.horloge.avancer(3_600_000);
      const r = await apple(p, 'creation', '000555.porteur.0005');
      assert.equal(r.json.donnees.etat, 'connecte');
      for (const t of trio) {
        const l = (await base.admin.query<{ chiffre: Buffer }>('SELECT chiffre FROM reponse WHERE joueur_id = $1 AND texte_id = $2', [id, t])).rows[0];
        assert.deepEqual(dechiffrerReponse(CLE_REPONSES_TEST, id, t, l?.chiffre as Buffer), { position: 4, raison: 1 });
      }
      assert.deepEqual((await base.admin.query<{ donne: Date }>('SELECT donne_le AS donne FROM consentement WHERE joueur_id = $1', [id])).rows,
        [{ donne: pid?.donne }]);
      const etat = (await demande(r.json.donnees.jeton, 'GET', '/api/etat')).json.donnees;
      assert.deepEqual([etat.accordAJour, etat.parcours.etape, etat.defi?.faits], [true, 'nommer_cercle', 3]);
      assert.equal((await demande(r.json.donnees.jeton, 'POST', '/api/rejoindre', { pseudo: null })).json.donnees.cercle.id, famille.id);
      s.horloge.regler(MERCREDI_11H);
    });

    test('la fusion dans un compte déjà membre : Rejoindre dit « déjà membre », puis le défi s’arrête et son score part', async () => {
      const p = await defiFini(await lienDe(J.thomas as Joueur, famille), 'Paul-Bis');
      await enTransaction(base.module('comptes'), {}, (c) => c.query("INSERT INTO identite (voie, empreinte, joueur_id) VALUES ('apple', $1, $2)",
        [empreinteIdentite(s.config.cleIdentites as Buffer, 'identite', 'apple:000666.paul.0006'), (J.paul as Joueur).id]));
      const r = await apple(p, 'creation', '000666.paul.0006');
      const jeton = r.json.donnees.jeton as string;
      // Paul est membre de Famille : ses propres demandes ne comptent pas pour le traceur (s.demande).
      assert.equal((await s.demande('GET', '/api/etat', { jeton })).json.donnees.defi, null, 'pas de ligne « à finir » : il est déjà membre');
      assert.equal((await s.demande('GET', '/api/rejoindre', { jeton })).json.donnees.obstacle, 'deja_membre');
      assert.deepEqual((await s.demande('POST', '/api/rejoindre', { jeton, corps: { pseudo: null } })).json.donnees,
        { cercle: { id: famille.id, nom: 'Famille-C3' } });
      assert.equal((await base.admin.query('SELECT 1 FROM defi_en_cours WHERE joueur_id = $1', [(J.paul as Joueur).id])).rowCount, 0);
      assert.equal((await base.admin.query('SELECT 1 FROM invitation WHERE invite_joueur_id = $1 AND score_entree IS NOT NULL', [(J.paul as Joueur).id])).rowCount, 0);
    });

    test('Rejoindre, pour un joueur inscrit (règle 15) : pseudo pris dans ce cercle, ou dans un des siens ; un nouveau pseudo vaut partout', async () => {
      const ines = J.ines as Joueur;
      const jeton = await sessionDe(ines);
      // Un cercle où « Ines-Trace3 » est déjà pris (par Nina, qui l'avait essayé plus haut ? non : par un membre).
      const autre = await creerCercle(base, J.hugo as Joueur, 'Autre-C3');
      const homonyme = await nouveauJoueur(base, 'Inès-Trace3', 'N');
      await entrer(base, autre, await inviter(base, autre, J.hugo as Joueur), homonyme);
      const lien = await lienDe(J.hugo as Joueur, autre);
      const o = (await demande(jeton, 'POST', '/api/lien', { jeton: lien })).json.donnees;
      assert.deepEqual([o.etat, o.dejaInscrit], ['ouvert', true]);
      for (const [i, t] of trio.entries()) {
        const r = await demande(jeton, 'POST', '/api/entree/repondre', { texte: t, reponse: null, pari: 3, jeton: i === 0 ? lien : null });
        assert.equal(r.statut, 200, JSON.stringify(r.json));
      }
      // Inès répond au texte du jour ce matin, avant de rejoindre (pour Le Fidèle, plus bas).
      await commeJoueur(base, ines.id, (c) => repondre(c, ines, duJour, { position: 4, raison: 1 }, 'jour'), undefined, MERCREDI_11H);
      const ecran = (await demande(jeton, 'GET', '/api/rejoindre')).json.donnees;
      assert.deepEqual([ecran.pseudo, ecran.pseudoPris, ecran.obstacle], ['Ines-Trace3', true, null]);
      assert.equal(ecran.invitant.pseudo, 'Hugo-C3');
      assert.equal((await demande(jeton, 'POST', '/api/rejoindre', { pseudo: null })).json.erreur, 'pseudo_pris');
      assert.equal((await demande(jeton, 'POST', '/api/rejoindre', { pseudo: 'a@b' })).json.erreur, 'pseudo_invalide');
      // Pris dans un de ses cercles (Léa, dans Amis) : refusé, rien ne change.
      assert.equal((await demande(jeton, 'POST', '/api/rejoindre', { pseudo: 'lea-c3' })).json.erreur, 'pseudo_pris');
      assert.equal((await base.admin.query<{ p: string }>('SELECT pseudo AS p FROM joueur WHERE id = $1', [ines.id])).rows[0]?.p, 'Ines-Trace3');
      const j = await demande(jeton, 'POST', '/api/rejoindre', { pseudo: 'Ines-Nouvelle' });
      assert.deepEqual(j.json.donnees, { cercle: { id: autre.id, nom: 'Autre-C3' } });
      assert.equal((await base.admin.query<{ p: string }>('SELECT pseudo AS p FROM joueur WHERE id = $1', [ines.id])).rows[0]?.p, 'Ines-Nouvelle');
      // Le cercle avait deux membres (Hugo, l'homonyme) ; Inès, la troisième, le lance : aucune annonce vers Hugo pour ce
      // cercle, et son score part aussitôt (correction 1 de Game design, etape2-lectures-gd.md).
      const h = (await s.demande('GET', '/api/etat', { jeton: await sessionDe(J.hugo as Joueur) })).json.donnees;
      assert.ok(!h.annonces.some((x: { cercle: { id: string } }) => x.cercle.id === autre.id), JSON.stringify(h.annonces));
      assert.deepEqual((await base.admin.query<{ score: number | null }>(
        'SELECT score_entree AS score FROM invitation WHERE invite_joueur_id = $1 AND cercle_id = $2', [ines.id, autre.id])).rows, [{ score: null }]);
      // Le Fidèle (correction 5) : sa réponse du matin, donnée avant d'entrer, compte aussi pour Autre-C3, une fois.
      assert.deepEqual((await base.admin.query<{ n: number }>(
        `SELECT cs.textes_repondus AS n FROM compte_semaine cs JOIN membre m ON m.id = cs.membre_id
          WHERE m.cercle_id = $1 AND m.joueur_id = $2`, [autre.id, ines.id])).rows, [{ n: 1 }]);
    });

    test('Rejoindre : trois cercles pris pendant le défi ; le lien échu après 7 jours ; sans session, ou en provisoire : refusé', async () => {
      const hugo = J.hugo as Joueur;
      const jeton = await sessionDe(hugo);
      assert.equal((await base.admin.query('SELECT 1 FROM membre WHERE joueur_id = $1', [hugo.id])).rowCount, 2, 'Duo et Autre');
      const lienH = await lienDe(J.thomas as Joueur, famille);
      assert.equal((await s.demande('POST', '/api/lien', { jeton, corps: { jeton: lienH } })).json.donnees.etat, 'ouvert');
      for (const [i, t] of trio.entries()) {
        await s.demande('POST', '/api/entree/repondre', { jeton, corps: { texte: t, reponse: null, pari: 3, jeton: i === 0 ? lienH : null } });
      }
      await creerCercle(base, hugo, 'Troisieme-C3');
      assert.equal((await s.demande('GET', '/api/rejoindre', { jeton })).json.donnees.obstacle, 'trois_cercles');
      assert.equal((await s.demande('POST', '/api/rejoindre', { jeton, corps: { pseudo: null } })).json.erreur, 'trois_cercles');
      assert.equal((await s.demande('GET', '/api/etat', { jeton })).json.donnees.defi?.faits, 3, 'le défi reste en cours');
      // À trois cercles, un lien suivant le dit dès son ouverture (règle 15).
      assert.equal((await s.demande('POST', '/api/lien', { jeton, corps: { jeton: await lienDe(J.lea as Joueur, amis) } })).json.donnees.etat,
        'entree_en_cours', 'un défi à la fois');
      assert.equal((await s.demande('GET', '/api/rejoindre')).json.erreur, 'non_connecte');
      assert.equal((await s.demande('POST', '/api/rejoindre', { corps: { pseudo: null } })).json.erreur, 'non_connecte');
      const p = await defiFini(await lienDe(J.thomas as Joueur, famille));
      assert.equal((await demande(p, 'GET', '/api/rejoindre')).json.erreur, 'etape_incorrecte');
      // Un défi de joueur inscrit dont le lien a plus de 7 jours : lien_expire.
      const ines = J.ines as Joueur;
      const jt = await sessionDe(ines);
      const lien = await lienDe(J.thomas as Joueur, famille);
      for (const [i, t] of trio.entries()) await demande(jt, 'POST', '/api/entree/repondre', { texte: t, reponse: null, pari: 3, jeton: i === 0 ? lien : null });
      assert.equal((await demande(jt, 'GET', '/api/rejoindre')).statut, 200);
      s.horloge.avancer(7 * 86_400_000 + 1000);
      assert.equal((await demande(jt, 'POST', '/api/rejoindre', { pseudo: null })).json.erreur, 'lien_expire');
      assert.equal((await demande(jt, 'GET', '/api/rejoindre')).json.erreur, 'etape_incorrecte');
      await passerLeMenage(base.module('menage'), s.horloge.maintenant());
      assert.equal((await base.admin.query('SELECT 1 FROM defi_en_cours WHERE joueur_id = $1', [ines.id])).rowCount, 0, 'le ménage l’efface');
      s.horloge.regler(MERCREDI_11H);
    });

    // --- Les lignes rouges -------------------------------------------------------------------------------------------

    test('rien avant 18h : la réponse du jour de Thomas inversée ne change rien à ce que reçoit un entrant ; 17:59:59 contre 18:00:00', async () => {
      const lien = await lienDe(J.thomas as Joueur, famille);
      const tom = await defiFini(lien, 'Tom-C3');
      const lire = async () => JSON.stringify([(await demande(tom, 'GET', '/api/compte')).json.donnees, (await demande(tom, 'GET', '/api/etat')).json.donnees]);
      const avant = await lire();
      const thomas = J.thomas as Joueur;
      await base.admin.query('UPDATE reponse SET chiffre = $3 WHERE joueur_id = $1 AND texte_id = $2',
        [thomas.id, duJour, chiffrerReponse(CLE_REPONSES_TEST, thomas.id, duJour, { position: 5, raison: 0 })]);
      assert.equal(await lire(), avant);
      s.horloge.regler(new Date(instantParis('2027-02-10', 17, 59).getTime() + 59_000));
      const a = await lire();
      s.horloge.regler(instantParis('2027-02-10', 18, 0));
      assert.equal(await lire(), a);
      s.horloge.regler(MERCREDI_11H);
    });

    test('la ligne rouge : rien d’Amis ni d’un membre de Famille autre que Thomas n’a atteint un entrant ; le journal ne porte rien de personnel', () => {
      const tout = recu.join('\n');
      for (const v of ['Amis-Trace3', 'Paul-Trace3']) assert.ok(!tout.includes(v), v);
      const journal = s.journal.join('');
      for (const v of ['000222.marie-c3', '1234567890-zoe', 'marie.trace3', 'Marie C3', 'Zoé-C3', 'code-google', ID_GOOGLE, 'secret-google']) {
        assert.ok(!journal.toLowerCase().includes(v.toLowerCase()), v);
      }
      assert.ok(s.journal.some((l) => l.includes('"detail":"compte organisation"')));
      assert.ok(s.journal.some((l) => l.includes('"route":"POST /connexion/google/retour"')));
    });
  });
}

