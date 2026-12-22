// Le certificat du jour (.github/workflows/app-testflight.yml, signature_export « certificat-du-jour ») : un certificat
// Apple Distribution et deux profils App Store, faits pour une seule exécution par la clé d'API d'App Store Connect
// (clé d'équipe, rôle Admin), puis retirés si rien n'est parti chez Apple avec eux. La clé privée naît sur la machine
// de GitHub (openssl, dans le workflow) et n'en sort jamais. Aucune bibliothèque : fetch et node:crypto.
//
// Usage :
//   node outils/fabrication/certificat-du-jour.ts creer <demande.pem> <dossier>
//     écrit dans <dossier> : certificat.cer (DER), profil-application.mobileprovision,
//     profil-extension.mobileprovision, et etat.json (les identifiants d'Apple de ces trois pièces)
//   node outils/fabrication/certificat-du-jour.ts retirer <dossier>
//     retire les deux profils, puis révoque le certificat (d'après etat.json)
// Environnement : ASC_CLE_ID, ASC_EMETTEUR_ID, ASC_CLE_P8_CHEMIN (le fichier .p8), APPLICATION, NUMERO, GITHUB_RUN_ID.
//
// Ce qui est écrit : « juste », « réussi », « à voir » ou « échoué », jamais un nom ni le contenu d'un certificat ; le
// workflow fait encore passer cette sortie par masquer.pl. etat.json est réécrit à chaque pièce créée : un échec au
// milieu laisse de quoi tout retirer.

import { createPrivateKey, sign } from 'node:crypto';
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const API = 'https://api.appstoreconnect.apple.com/v1';

interface Etat {
  certificat: string;
  profils: string[];
}

function jeton(): string {
  const cle = createPrivateKey(readFileSync(process.env.ASC_CLE_P8_CHEMIN ?? ''));
  const b64 = (objet: object): string => Buffer.from(JSON.stringify(objet)).toString('base64url');
  const maintenant = Math.floor(Date.now() / 1000);
  const entete = b64({ alg: 'ES256', kid: process.env.ASC_CLE_ID, typ: 'JWT' });
  const corps = b64({ iss: process.env.ASC_EMETTEUR_ID, iat: maintenant, exp: maintenant + 15 * 60, aud: 'appstoreconnect-v1' });
  const signature = sign('sha256', Buffer.from(`${entete}.${corps}`), { key: cle, dsaEncoding: 'ieee-p1363' });
  return `${entete}.${corps}.${signature.toString('base64url')}`;
}

async function appel(methode: string, chemin: string, corps?: object): Promise<any> {
  const reponse = await fetch(API + chemin, {
    method: methode,
    headers: { Authorization: `Bearer ${jeton()}`, 'Content-Type': 'application/json' },
    body: corps === undefined ? undefined : JSON.stringify(corps),
    signal: AbortSignal.timeout(60_000),
  });
  const texte = await reponse.text();
  if (!reponse.ok) {
    // Le code, le titre et le détail de l'erreur d'Apple (le détail dit, par exemple, qu'il y a déjà trop de
    // certificats) ; jamais la réponse entière.
    let resume = `HTTP ${reponse.status}`;
    try {
      const e = JSON.parse(texte).errors?.[0];
      if (e) resume += ` ${e.code ?? ''} ; ${e.title ?? ''} ; ${e.detail ?? ''}`;
    } catch {
      // pas de corps JSON : le code HTTP suffit
    }
    throw new Error(`${methode} ${chemin.split('?')[0]} : ${resume}`);
  }
  return texte ? JSON.parse(texte) : {};
}

async function idPaquet(identifiant: string): Promise<string> {
  const r = await appel('GET', `/bundleIds?filter[identifier]=${encodeURIComponent(identifiant)}&limit=200`);
  let trouves: any[] = (r.data ?? []).filter((b: any) => b.attributes?.identifier === identifiant);
  if (trouves.length > 1) trouves = trouves.filter((b) => b.attributes?.platform !== 'MAC_OS');
  const seul = trouves.length === 1 ? trouves[0] : undefined;
  if (!seul) throw new Error(`l'identifiant ${identifiant} est ${trouves.length} fois dans le compte (attendu : une)`);
  return String(seul.id);
}

async function creer(demande: string, dossier: string): Promise<void> {
  const application = process.env.APPLICATION ?? '';
  const etiquette = `Elenchos ${process.env.NUMERO ?? ''} ${process.env.GITHUB_RUN_ID ?? String(Date.now())}-${process.env.GITHUB_RUN_ATTEMPT ?? '1'}`;
  const etat: Etat = { certificat: '', profils: [] };
  const garder = (): void => writeFileSync(join(dossier, 'etat.json'), JSON.stringify(etat));
  garder();
  const paquets: Record<string, string> = {
    application: await idPaquet(application),
    extension: await idPaquet(`${application}.reception`),
  };
  const c = await appel('POST', '/certificates', {
    data: { type: 'certificates', attributes: { certificateType: 'DISTRIBUTION', csrContent: readFileSync(demande, 'utf8') } },
  });
  etat.certificat = String(c.data.id);
  garder();
  writeFileSync(join(dossier, 'certificat.cer'), Buffer.from(String(c.data.attributes.certificateContent), 'base64'));
  console.log('réussi : certificat Apple Distribution du jour créé');
  for (const role of ['application', 'extension']) {
    const p = await appel('POST', '/profiles', {
      data: {
        type: 'profiles',
        attributes: { name: `${etiquette} ${role}`, profileType: 'IOS_APP_STORE' },
        relationships: {
          bundleId: { data: { type: 'bundleIds', id: paquets[role] } },
          certificates: { data: [{ type: 'certificates', id: etat.certificat }] },
        },
      },
    });
    etat.profils.push(String(p.data.id));
    garder();
    writeFileSync(join(dossier, `profil-${role}.mobileprovision`), Buffer.from(String(p.data.attributes.profileContent), 'base64'));
    console.log(`réussi : profil App Store du jour créé (${role})`);
  }
}

async function retirer(dossier: string): Promise<void> {
  const chemin = join(dossier, 'etat.json');
  if (!existsSync(chemin)) {
    console.log('juste : rien à retirer');
    return;
  }
  const etat = JSON.parse(readFileSync(chemin, 'utf8')) as Etat;
  let restes = 0;
  for (const id of etat.profils) {
    try {
      await appel('DELETE', `/profiles/${id}`);
      console.log('réussi : profil du jour retiré');
    } catch (e) {
      restes += 1;
      console.log(`à voir : un profil du jour n'a pas pu être retiré (${e instanceof Error ? e.message : String(e)})`);
    }
  }
  if (etat.certificat) {
    try {
      await appel('DELETE', `/certificates/${etat.certificat}`);
      console.log('réussi : certificat du jour révoqué');
    } catch (e) {
      restes += 1;
      console.log(`à voir : le certificat du jour n'a pas pu être révoqué (${e instanceof Error ? e.message : String(e)})`);
    }
  }
  if (restes > 0) {
    console.log(
      `à voir : à retirer à la main dans Certificates, Identifiers & Profiles : les profils « Elenchos ${process.env.NUMERO ?? ''} … » et le seul certificat de distribution créé pendant cette exécution ; ne toucher à aucun autre certificat (ceux des fabrications déjà envoyées doivent rester)`,
    );
  }
}

const [action, a, b] = process.argv.slice(2);
try {
  if (action === 'creer' && a && b) await creer(a, b);
  else if (action === 'retirer' && a) await retirer(a);
  else throw new Error('usage : creer <demande.pem> <dossier> | retirer <dossier>');
} catch (e) {
  console.log(`échoué : ${e instanceof Error ? e.message : String(e)}`);
  process.exit(1);
}
