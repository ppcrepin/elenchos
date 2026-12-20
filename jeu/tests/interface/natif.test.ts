// La porte vers iOS (public/natif.js ; étape 2, travail 2-11), sans navigateur : natif.js parle au faux pont de
// Capacitor (tests/navigateur/faux-pont.js), qui répond comme ElenchosNatif.swift. On vérifie ici ce que l'interface
// tire de chaque feuille (Google, Apple pour « Tout effacer », partage), le lien universel gardé jusqu'à son écoute, et
// que le module Swift, le faux pont, natif.js et le projet iOS disent la même chose (mêmes méthodes, même schéma de
// retour, aucun schéma déclaré dans Info.plist, le droit des liens universels tiré de l'adresse du serveur).
// Sans Mac, le Swift lui-même ne se compile qu'au passage de « App - simulateur » sur GitHub.

import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { describe, test } from 'node:test';
import { interfaceJs, PUBLIC } from './aides.ts';

const RACINE = join(PUBLIC, '..');
const IOS = join(RACINE, 'ios', 'App');
const lire = (chemin: string) => readFileSync(chemin, 'utf8');

type Issue<T> = T | { issue: 'annule' } | { issue: 'echec' };
type FauxPont = {
  appels: string[];
  emettre(module: string, evenement: string, donnees: unknown): void;
  regler(r: Record<string, unknown>): void;
  partages(): string[];
};

const LIEN_AU_LANCEMENT = `https://elenchos.exemple.invalid/invitation#lien=${'L'.repeat(43)}`;
const g = globalThis as unknown as { __fauxPontReglages?: object; __fauxPont: FauxPont };
g.__fauxPontReglages = { adresseAuLancement: LIEN_AU_LANCEMENT };
await import(pathToFileURL(join(RACINE, 'tests', 'navigateur', 'faux-pont.js')).href);
const pont = g.__fauxPont;

const natif = await interfaceJs<{
  connexionGoogle(adresse: string, o?: { privee?: boolean }): Promise<Issue<{ issue: 'code'; code: string }>>;
  autorisationApple(): Promise<Issue<{ issue: 'code'; codeAutorisation: string }>>;
  partager(texte: string): Promise<'partage' | 'annule' | 'echec'>;
  surAdresseRecue(rappel: (adresse: string) => void): void;
}>('natif.js');

const PAGE_GOOGLE = 'https://accounts.google.com/o/oauth2/v2/auth?client_id=x&response_type=code&response_mode=form_post&state=s';
const CODE = 'C'.repeat(43);
const appelsDe = (methode: string) => pont.appels.filter((a) => a === `ElenchosNatif.${methode}`).length;

describe('la connexion avec Google, par la feuille du système', () => {
  test('le retour elenchos://connexion#code=… rend le code, et seulement lui', async () => {
    pont.regler({ google: { issue: 'retour', adresseRetour: `elenchos://connexion#code=${CODE}` } });
    assert.deepEqual(await natif.connexionGoogle(PAGE_GOOGLE), { issue: 'code', code: CODE });
  });

  test('un retour d’une autre forme est un échec, jamais un code', async () => {
    for (const adresseRetour of [
      `elenchos://autre#code=${CODE}`, `https://accounts.google.com/#code=${CODE}`, `elenchos://connexion?code=${CODE}`,
      'elenchos://connexion#code=court', `elenchos://connexion#code=${CODE}&x=1`,
    ]) {
      pont.regler({ google: { issue: 'retour', adresseRetour } });
      assert.deepEqual(await natif.connexionGoogle(PAGE_GOOGLE), { issue: 'echec' }, adresseRetour);
    }
  });

  test('feuille fermée : annule ; feuille en échec : echec', async () => {
    pont.regler({ google: { issue: 'annule' } });
    assert.deepEqual(await natif.connexionGoogle(PAGE_GOOGLE), { issue: 'annule' });
    pont.regler({ google: { issue: 'echec' } });
    assert.deepEqual(await natif.connexionGoogle(PAGE_GOOGLE), { issue: 'echec' });
  });

  test('une adresse qui n’est pas la page de Google n’ouvre rien', async () => {
    pont.regler({ google: { issue: 'retour', adresseRetour: `elenchos://connexion#code=${CODE}` } });
    const avant = appelsDe('connexionGoogle');
    for (const adresse of [
      'http://accounts.google.com/o/oauth2/v2/auth', 'https://accounts.google.com.exemple.invalid/auth',
      'https://elenchos.exemple.invalid/connexion', 'https://accounts.google.com/auth#x', 'javascript:alert(1)', '',
    ]) {
      assert.deepEqual(await natif.connexionGoogle(adresse), { issue: 'echec' }, adresse);
    }
    assert.equal(appelsDe('connexionGoogle'), avant, 'le module natif n’est jamais appelé');
  });
});

describe('« Tout effacer » : la feuille d’Apple rend un code d’autorisation', () => {
  test('le code, tel quel', async () => {
    const codeAutorisation = 'c0a1b2.0.mrqz.Xy-Z_9';
    pont.regler({ autorisation: { issue: 'code', codeAutorisation } });
    assert.deepEqual(await natif.autorisationApple(), { issue: 'code', codeAutorisation });
  });

  test('feuille fermée ou en échec : jamais de code (l’interface envoie alors apple: null)', async () => {
    pont.regler({ autorisation: { issue: 'annule' } });
    assert.deepEqual(await natif.autorisationApple(), { issue: 'annule' });
    pont.regler({ autorisation: { issue: 'echec' } });
    assert.deepEqual(await natif.autorisationApple(), { issue: 'echec' });
    for (const codeAutorisation of ['', 'avec espace', 'x'.repeat(2049), 'é']) {
      pont.regler({ autorisation: { issue: 'code', codeAutorisation } });
      assert.deepEqual(await natif.autorisationApple(), { issue: 'echec' }, JSON.stringify(codeAutorisation));
    }
  });
});

describe('le partage de l’invitation', () => {
  const MESSAGE = 'Un message d’invitation, avec son lien : https://elenchos.exemple.invalid/invitation#lien=abc';

  test('les trois issues de la feuille ; le message passé tel quel', async () => {
    for (const partage of ['partage', 'annule', 'echec'] as const) {
      pont.regler({ partage });
      assert.equal(await natif.partager(MESSAGE), partage);
    }
    assert.deepEqual(pont.partages(), [MESSAGE]);
  });

  test('un texte vide ou trop long n’ouvre rien', async () => {
    pont.regler({ partage: 'partage' });
    const avant = appelsDe('partager');
    assert.equal(await natif.partager(''), 'echec');
    assert.equal(await natif.partager('x'.repeat(4001)), 'echec');
    assert.equal(appelsDe('partager'), avant);
  });
});

describe('le lien universel reçu d’iOS', () => {
  test('le lien qui a lancé l’application est gardé jusqu’à l’écoute, puis donné une fois ; les suivants arrivent aussi', async () => {
    const recues: string[] = [];
    natif.surAdresseRecue((a) => recues.push(a));
    await new Promise((r) => setTimeout(r, 10));
    assert.deepEqual(recues, [LIEN_AU_LANCEMENT]);
    const suivant = `https://elenchos.exemple.invalid/invitation#lien=${'M'.repeat(43)}`;
    pont.emettre('App', 'appUrlOpen', { url: suivant });
    pont.emettre('App', 'appUrlOpen', { url: 42 });
    pont.emettre('App', 'appUrlOpen', null);
    pont.emettre('App', 'appUrlOpen', { url: `https://x.invalid/${'y'.repeat(2100)}` });
    assert.deepEqual(recues, [LIEN_AU_LANCEMENT, suivant]);
  });
});

describe('le module Swift, le faux pont, natif.js et le projet iOS disent la même chose', () => {
  const swift = lire(join(IOS, 'App', 'ElenchosNatif.swift'));
  const fauxPont = lire(join(RACINE, 'tests', 'navigateur', 'faux-pont.js'));
  const porte = lire(join(PUBLIC, 'natif.js'));

  test('les mêmes méthodes, des deux côtés du pont', () => {
    const duSwift = [...swift.matchAll(/CAPPluginMethod\(name: "([A-Za-z]+)"/g)].map((m) => m[1]).sort();
    const declarees = [...swift.matchAll(/@objc func ([A-Za-z]+)\(_ call: CAPPluginCall\)/g)].map((m) => m[1]).sort();
    const appelees = [...new Set([...porte.matchAll(/appeler\(MODULE, '([A-Za-z]+)'/g)].map((m) => m[1]))].sort();
    const simulees = [...fauxPont.matchAll(/'ElenchosNatif\.([A-Za-z]+)'/g)].map((m) => m[1]).sort();
    assert.deepEqual(declarees, duSwift, 'chaque méthode Swift est déclarée au pont, et seulement elles');
    assert.deepEqual(appelees, duSwift, 'natif.js appelle chaque méthode Swift, et rien d’autre');
    assert.deepEqual(simulees, duSwift, 'le faux pont répond à chaque méthode Swift, et rien d’autre');
    assert.deepEqual(duSwift, [
      'appareil', 'autorisationApple', 'connexionApple', 'connexionGoogle', 'ecrireJeton', 'effacerJeton', 'lireJeton', 'partager',
      'verificateur',
    ]);
  });

  test('le retour de Google : le schéma elenchos, que l’application ne déclare pas (seule la feuille le reçoit)', () => {
    assert.match(swift, /static let schemaRetour = "elenchos"/);
    assert.match(lire(join(RACINE, 'src', 'contrat.ts')), /readonly schemaRetour: 'elenchos'/);
    const infos = lire(join(IOS, 'App', 'Info.plist'));
    assert.doesNotMatch(infos, /CFBundleURLTypes|CFBundleURLSchemes/);
    assert.match(swift, /composants\.host == "accounts\.google\.com"/);
  });

  test('les liens universels : le droit applinks tiré de l’adresse du serveur, vérifié à chaque fabrication', () => {
    const droits = lire(join(IOS, 'App', 'App.entitlements'));
    assert.match(droits, /<key>com\.apple\.developer\.associated-domains<\/key>\s*<array>\s*<string>applinks:\$\(ELENCHOS_HOTE\)<\/string>\s*<\/array>/);
    const projet = lire(join(IOS, 'App.xcodeproj', 'project.pbxproj'));
    assert.equal(projet.split('ELENCHOS_HOTE = "$(ELENCHOS_SERVEUR:file)";').length - 1, 2, 'Debug et Release');
    const script = lire(join(IOS, 'fixer-adresse.sh'));
    assert.match(script, /if \[ "\$\{ELENCHOS_HOTE:-\}" != "\$\{adresse#\*:\/\/\}" \]; then/);
  });
});
