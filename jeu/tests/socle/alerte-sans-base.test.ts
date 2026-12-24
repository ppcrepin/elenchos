// L'alerte au porteur d'un jour sans ménage, sans base (src/serveur/alerte.ts ; D-126 point 8 ; plan de Back-end,
// docs/etape-6/rapports/alerte-porteur-menage-backend.md, partie 6, tests 13, 15 et 17 en partie, 18 pour l'outil) :
// - le texte : celui d'UX, mot pour mot, seul de sa liste fermée, sans rien de personnel, dans les bornes du service
//   worker ; le message pour Apple a la forme de celui de 18h ;
// - chez Chrome : 8 heures de vie pour l'alerte, 30 minutes sans l'option ; chiffré, l'alerte a la taille du message
//   de 18h, et le navigateur la lit ;
// - le réglage ALERTE_PORTEUR : la forme que donne « Emporter mes données », et rien d'autre ; absent, il n'est pas
//   signalé par les réglages (principal.ts le nomme) ; illisible, il l'est, par son nom ;
// - le journal : ses mots dans les listes fermées ; la règle de Juridique dans le commentaire de `typeErreur` ;
// - l'outil d'essai : il ne se lance qu'à partir de 18h30, heure de Paris, aussi les jours de changement d'heure ;
//   avant, il ne lit rien ; ses phrases ne portent ni pseudo, ni numéro, ni date ; une erreur à la fermeture des
//   connexions, l'essai fini, ne change pas sa phrase ;
// - le démarrage : principal.ts branche l'alerte, avec le réglage du porteur, l'envoyeur d'Apple et la porte web, et
//   le planificateur l'appelle (lu dans le fichier).
// Joué aussi au moment de la construction chez Scalingo (`npm run build`) : ni base, ni réseau.

import assert from 'node:assert/strict';
import { randomUUID } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { test } from 'node:test';
import type pg from 'pg';
import { chezScalingo, essaiPuisFermeture, heureDeLEssai, lancerLEssai, MARQUES_DE_SCALINGO, PHRASES_ESSAI, phraseDeLEssai } from '../../outils/alerte-porteur.ts';
import { MESSAGES_18H, MESSAGES_ALERTE } from '../../src/contrat.ts';
import { ALERTE_DEBUT_MINUTES, DUREE_DE_VIE_ALERTE_S, messageDeLAlerte, REGLAGE_ALERTE } from '../../src/serveur/alerte.ts';
import { instantDuCompte, lireConfig } from '../../src/serveur/config.ts';
import { horlogeReglable, instantParis } from '../../src/serveur/horloge.ts';
import { assainir, type Detail } from '../../src/serveur/journal.ts';
import { creerEnvoyeurWeb, DUREE_DE_VIE_WEB_S, lireClesVapid, messageWeb, tirerClesVapid } from '../../src/serveur/message-web.ts';
import { messageDu18h } from '../../src/serveur/planificateur.ts';
import { DOSSIER_WEB } from '../../src/serveur/porte-web.ts';
import { dechiffrer, fauxNavigateur, fauxServiceWeb } from './aides-porte-web.ts';
import { ADRESSE_PUBLIQUE, envDeTest } from './aides-serveur.ts';

const TEXTE = 'Le nettoyage du jeu n\u2019est pas pass\u00e9 cette nuit, sauf si c\u2019est ton essai. \u00c9cris \u00e0 l\u2019\u00e9quipe dans la journ\u00e9e.';
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;

test('le texte de l’alerte : celui d’UX, mot pour mot, seul de sa liste, sans rien de personnel, dans les bornes du service worker', () => {
  assert.deepEqual([...MESSAGES_ALERTE], [TEXTE]);
  assert.equal(TEXTE.normalize('NFC'), TEXTE, 'é et É précomposés');
  assert.ok(!/['{}0-9]/.test(TEXTE), 'ni apostrophe droite, ni accolade, ni chiffre');
  assert.ok(TEXTE.length <= 300);
  const sw = readFileSync(join(DOSSIER_WEB, 'sw.js'), 'utf8');
  assert.match(sw, /corps = texte\(n\.body, 300, TEXTE\);/);
  // Pour Apple : la forme du message de 18h, le texte de l'alerte, un numéro d'envoi de même forme.
  const envoi = randomUUID();
  const alerte = messageDeLAlerte(envoi);
  const soir = messageDu18h(MESSAGES_18H[0], envoi);
  assert.deepEqual(alerte, { ...soir, aps: { ...soir.aps, alert: { title: 'Elenchos', body: TEXTE } } });
  assert.match(alerte.envoi, UUID);
});

test('chez Chrome : 8 heures de vie pour l’alerte, 30 minutes sans l’option ; chiffrée, l’alerte a la taille du message de 18h', async () => {
  assert.equal(DUREE_DE_VIE_ALERTE_S, 8 * 3600);
  assert.equal(DUREE_DE_VIE_WEB_S, 30 * 60);
  const p = tirerClesVapid();
  const vapid = lireClesVapid(p.publique, p.privee);
  assert.ok(vapid);
  const horloge = horlogeReglable(new Date('2026-11-03T08:00:00Z'));
  const nav = fauxNavigateur('AlerteK12');
  const envoi = randomUUID();
  const tailles: number[] = [];
  for (const [texte, options, ttl] of [
    [TEXTE, { dureeDeVieS: DUREE_DE_VIE_ALERTE_S }, String(8 * 3600)],
    [MESSAGES_18H[0], undefined, String(30 * 60)],
  ] as const) {
    const service = fauxServiceWeb();
    const r = await creerEnvoyeurWeb({ vapid, adressePublique: ADRESSE_PUBLIQUE, horloge, fetch: service.fetch })
      .envoyer({ jetonWeb: nav.chemin, ...nav.cles }, messageWeb(texte, envoi, ADRESSE_PUBLIQUE), options);
    assert.equal(r.statut, 201);
    const d = service.demandes[0];
    assert.ok(d);
    assert.equal(d.entetes.ttl, ttl, texte);
    tailles.push(d.corps.length);
    assert.equal(JSON.parse(dechiffrer(d.corps, nav)).notification.body, texte);
  }
  assert.deepEqual(tailles, [86 + 1024 + 16, 86 + 1024 + 16]);
});

test('ALERTE_PORTEUR : la forme d’« Emporter mes données », guillemets tolérés ; absent, pas signalé ; illisible, nommé, jamais sa valeur', () => {
  const vrai = '2026-10-16T17:42:13.512Z';
  // Un guillemet seul, d'un côté, aussi : la valeur est entière, il vient d'une copie un peu large.
  for (const ecrit of [vrai, ` ${vrai} `, `"${vrai}"`, `'${vrai}'`, `“${vrai}”`, `" ${vrai} "`, `"${vrai}`, `${vrai}"`]) {
    assert.equal(instantDuCompte(ecrit)?.toISOString(), vrai, ecrit);
    const c = lireConfig(envDeTest({ ALERTE_PORTEUR: ecrit }));
    assert.equal(c.alertePorteur?.toISOString(), vrai, ecrit);
    assert.ok(!c.manquants.includes(REGLAGE_ALERTE), ecrit);
  }
  const absent = lireConfig(envDeTest());
  assert.equal(absent.alertePorteur, null);
  assert.ok(!absent.manquants.includes(REGLAGE_ALERTE), 'absent : principal.ts le nomme, pas les réglages');
  assert.equal(lireConfig(envDeTest({ ALERTE_PORTEUR: '   ' })).alertePorteur, null);
  for (const faux of ['2026-10-16', '2026-10-16T17:42:13Z', '2026-10-16T17:42:13.51Z', '2026-10-16T17:42:13.5123Z',
    '2026-10-16T17:42:13.512+00:00', '2026-02-30T17:42:13.512Z', '2026-10-16T24:42:13.512Z', '2026-10-16 17:42:13.512Z',
    'Marie-K12', '2026-10-16T17:42:13.512Z,', '""2026-10-16T17:42:13.512Z""', '2026-10-16T17:42:13.512Z 2026-10-16T17:42:13.512Z']) {
    assert.equal(instantDuCompte(faux), null, faux);
    const c = lireConfig(envDeTest({ ALERTE_PORTEUR: faux }));
    assert.equal(c.alertePorteur, null, faux);
    assert.ok(c.manquants.includes(REGLAGE_ALERTE), faux);
    assert.ok(c.manquants.every((n) => !n.includes('2026') && !n.includes('Marie')), 'jamais la valeur');
  }
});

test('le journal : les mots de l’alerte dans ses listes fermées ; la règle de Juridique dans le commentaire de `typeErreur`', () => {
  for (const detail of ['alerte envoyee', 'alerte sans compte', 'alerte sans envoyeur', 'alerte sans appareil', 'abonnement retire', 'abonnement web retire',
    'service refuse', 'envoi interrompu'] as const satisfies readonly Detail[]) {
    assert.deepEqual(assainir({ evenement: 'alerte', detail, manquants: [REGLAGE_ALERTE] }),
      { evenement: 'alerte', detail, manquants: [REGLAGE_ALERTE] }, detail);
  }
  const source = readFileSync(join(import.meta.dirname, '..', '..', 'src', 'serveur', 'journal.ts'), 'utf8');
  const avant = source.slice(0, source.indexOf('export function typeErreur('));
  assert.match(avant.slice(avant.lastIndexOf('/**')), /\*\*Jamais une donnée dans le `code` d'une erreur\*\*[\s\S]*Une revue le\s+\*\s+vérifie à chaque changement du ménage/);
  assert.equal(ALERTE_DEBUT_MINUTES, 9 * 60);
});

/** Une connexion qui échoue à toute demande : l'outil ne doit rien lire avant 18h30. */
const enPanne = () => {
  let appels = 0;
  const refuser = () => { appels += 1; return Promise.reject(new Error('base lue')); };
  return { pool: { query: refuser, connect: refuser } as unknown as pg.Pool, appels: () => appels };
};

test('l’outil d’essai : à partir de 18h30, heure de Paris, jusqu’à minuit, les jours de changement d’heure aussi ; avant, il ne lit rien', async () => {
  for (const jour of ['2026-11-03', '2026-10-25', '2027-03-28']) {
    assert.equal(heureDeLEssai(instantParis(jour, 18, 29)), false, `${jour} 18h29`);
    assert.equal(heureDeLEssai(instantParis(jour, 18, 30)), true, `${jour} 18h30`);
    assert.equal(heureDeLEssai(new Date(instantParis(jour, 23, 59).getTime() + 59_000)), true, `${jour} 23h59`);
    assert.equal(heureDeLEssai(instantParis(jour, 0, 0)), false, `${jour} minuit`);
    assert.equal(heureDeLEssai(instantParis(jour, 12, 0)), false, `${jour} midi`);
  }
  const p = enPanne();
  const r = await lancerLEssai({
    config: lireConfig(envDeTest({ ALERTE_PORTEUR: '2026-10-16T17:42:13.512Z' })), env: { APP: 'elenchos' }, maintenant: instantParis('2026-11-03', 18, 29),
    pools: { envoi: p.pool, menage: p.pool }, envoyeur: null, web: null,
  });
  assert.deepEqual(r, { parti: false, phrase: PHRASES_ESSAI.heure });
  assert.equal(p.appels(), 0, 'rien n’est lu avant 18h30');
});

test('l’outil d’essai : ses phrases, au singulier et au pluriel ; ni pseudo, ni numéro, ni date', () => {
  assert.equal(phraseDeLEssai({ envoye: 1 }), 'Essai envoyé à 1 appareil.');
  assert.equal(phraseDeLEssai({ envoye: 3 }), 'Essai envoyé à 3 appareils.');
  for (const echec of ['reglage', 'compte', 'envoi', 'appareil', 'refus'] as const) {
    const phrase = phraseDeLEssai({ echec });
    assert.equal(phrase, PHRASES_ESSAI[echec]);
  }
  for (const phrase of Object.values(PHRASES_ESSAI)) {
    assert.ok(!/'/.test(phrase), `apostrophes typographiques : ${phrase}`);
    assert.ok(!/[0-9]/.test(phrase.replace('18h30', '').replace('{n}', '')), `aucun chiffre : ${phrase}`);
  }
});

test('l’outil d’essai : les marques de Scalingo sont les siennes, CONTAINER, APP et STACK ; pas les autres marques des réglages protégés', () => {
  assert.deepEqual([...MARQUES_DE_SCALINGO], ['CONTAINER', 'APP', 'STACK']);
  for (const nom of MARQUES_DE_SCALINGO) {
    assert.equal(chezScalingo({ [nom]: 'x' }), true, nom);
    assert.equal(chezScalingo({ [nom]: '' }), false, `${nom} vide`);
  }
  for (const nom of ['SCALINGO_POSTGRESQL_URL', 'SOURCE_VERSION', 'CI', 'GITHUB_ACTIONS', 'DATABASE_URL']) {
    assert.equal(chezScalingo({ [nom]: 'x' }), false, nom);
  }
  assert.equal(chezScalingo({}), false);
});

test('l’outil d’essai : une erreur à la fermeture des connexions, l’essai fini, ne change pas sa phrase ; une erreur de l’essai, si', async () => {
  // Sans cela, l'outil afficherait « Essai envoyé à 1 appareil. » puis « Rien n'a été envoyé. » (Cohérence, rapport
  // sur les textes du LISEZMOI et de l'alerte, correction 12).
  const issue = { parti: true, phrase: phraseDeLEssai({ envoye: 1 }) };
  let fermetures = 0;
  assert.deepEqual(await essaiPuisFermeture(async () => issue, async () => { fermetures++; throw new Error('fermeture'); }), issue);
  const panne = new Error('essai');
  await assert.rejects(essaiPuisFermeture(async () => { throw panne; }, async () => { fermetures++; throw new Error('fermeture'); }), panne);
  assert.equal(fermetures, 2, 'les connexions sont fermées dans les deux cas');
  // La ligne de commande passe par elle, et n'a plus rien à faire après la phrase (lu dans le fichier, comme plus bas).
  const source = readFileSync(join(import.meta.dirname, '..', '..', 'outils', 'alerte-porteur.ts'), 'utf8');
  const commande = source.slice(source.indexOf('async function principal('), source.indexOf('if (process.argv[1] ==='));
  assert.match(commande, /const r = await essaiPuisFermeture\(\s*\(\) => lancerLEssai\(\{ config, env: process\.env, maintenant: horlogeSysteme\.maintenant\(\), pools: \{ envoi, menage \} \}\),\s*\(\) => Promise\.all\(\[envoi\.end\(\), menage\.end\(\)\]\),\s*\);/);
  const apres = commande.slice(commande.indexOf('r.phrase'));
  assert.ok(!/\bawait\b|\.end\(|finally/.test(apres), `rien après la phrase : ${apres}`);
});

/** Les arguments d'un appel `nom({ … })` de principal.ts, un par entrée, sans les commentaires, les blancs réduits à un
 *  espace : ce que le démarrage passe vraiment, lu dans le fichier (comme le texte de `typeErreur`, plus haut). */
function argumentsDe(source: string, nom: string): string[][] {
  const appels: string[][] = [];
  for (let i = source.indexOf(`${nom}({`); i !== -1; i = source.indexOf(`${nom}({`, i + 1)) {
    const parts: string[] = [];
    let profondeur = 0;
    let courant = '';
    for (let k = i + nom.length + 1; k < source.length; k++) {
      const car = source[k] as string;
      if (car === '/' && source[k + 1] === '/') { k = source.indexOf('\n', k) - 1; continue; }
      if ('([{'.includes(car)) profondeur++;
      if (')]}'.includes(car)) profondeur--;
      if (profondeur === 0) break;
      if (profondeur === 1 && (car === ',' || car === '{')) {
        if (car === ',') parts.push(courant);
        courant = '';
        continue;
      }
      courant += car;
    }
    parts.push(courant);
    appels.push(parts.map((p) => p.replace(/\s+/g, ' ').trim()).filter((p) => p !== ''));
  }
  return appels;
}

test('le démarrage branche l’alerte : le réglage du porteur, l’envoyeur d’Apple, la porte web, et le planificateur l’appelle', () => {
  // Une alerte débranchée ne se voit que le jour d'une panne ; un démarrage en local n'a pas d'envoyeur d'Apple, il ne
  // verrait pas l'alerte branchée sans lui. On lit donc principal.ts (revue de code du douzième tour, constat 3).
  const source = readFileSync(join(import.meta.dirname, '..', '..', 'src', 'serveur', 'principal.ts'), 'utf8');
  const porteWeb = '...(config.voieWeb && envoyeurWeb ? { web: { envoyeur: envoyeurWeb, adressePublique: config.adressePublique } } : {})';
  assert.match(source, /^import \{ creerAlerte \} from '\.\/alerte\.ts';$/m);
  assert.deepEqual(argumentsDe(source, 'creerAlerte'), [[
    'pools: { envoi: pools.envoi, menage: pools.menage }', 'creeLe: config.alertePorteur', 'envoyeur', 'journal', porteWeb,
  ]], 'l’alerte : le compte du réglage, les mêmes envoyeurs que le soir');
  const planificateur = argumentsDe(source, 'creerPlanificateur');
  assert.equal(planificateur.length, 1);
  for (const attendu of ['alerte: alerte.verifier', 'envoyeur', porteWeb]) {
    assert.ok(planificateur[0]?.includes(attendu), `le planificateur reçoit « ${attendu} »`);
  }
  assert.match(source, /const alerte = creerAlerte\(\{/);
  // L'envoyeur passé à l'alerte est celui d'Apple, le seul nommé `envoyeur`, jamais réaffecté.
  assert.match(source, /^ {2}const envoyeur = config\.apns && config\.enLigne \? creerEnvoyeurApns\(\{ \.\.\.config\.apns, horloge \}\) : null;$/m);
  assert.equal(source.match(/\benvoyeur\s*=[^=>]/g)?.length, 1, 'une seule affectation de `envoyeur`');
});
