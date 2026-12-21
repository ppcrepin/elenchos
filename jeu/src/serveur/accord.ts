// La carte de consentement (1.3, N5 ; CONTRAT.md, 1.6 et 2.3). Étape 2, travail 2-2 : seul auteur de ce fichier.
//
// Le texte est la version publique de la carte (D-075, point 1 : la carte de test de D-061, point 1, est réécrite pour
// une version publique avant l'envoi à Apple), telle que Juridique l'écrit dans `docs/etape-6/sortie/juridique.md`,
// partie 1.1, relue par Cohérence et par le Vérificateur, au mot près ; seul `{responsable}` est rempli, par le
// réglage RESPONSABLE (config.ts), jamais écrit dans le dépôt. Les boutons (« J'ai 15 ans ou plus, j'accepte », D-076,
// point 1 ; « Non merci » ; « Qui, durée, droits ») sont des mots de l'application
// (public/textes/entree.js). Ce que le cercle verra du portrait, et les totaux sans nom, y sont au futur : ils arrivent
// par mises à jour, et la carte n'aura pas à changer une seconde fois. Le portrait lui-même est au présent : l'esquisse
// d'entrée est dans la 1.0 (D-077, point 9 ; juridique.md, 1.1, « Pourquoi ces changements »).
//
// Ce texte remplace la carte de test du 16 octobre 2026 (« Version de test, tenue par {responsable}. Tout peut être
// effacé à la fin. ») : son empreinte change, une version nouvelle est rangée au démarrage, et chaque joueur redonne
// son accord avant sa réponse suivante (P-34). C'est voulu.
//
// Le serveur sert la carte avec sa version et l'empreinte de son texte exact (P-34) : l'accord enregistré est celui du
// texte réellement lu. La version est un numéro de `carte_accord` (migration 0001), rangé au démarrage par le
// propriétaire (`enregistrerLaCarte`, appelé par principal.ts) : la dernière version si son empreinte est celle du
// texte d'aujourd'hui, sinon une version nouvelle. Toute version nouvelle demande un nouvel accord (`nouvel_accord`) :
// c'est le texte même du consentement, et le nom du responsable en fait partie (lecture de 2-2, proposée : un
// changement de nom ou de mot redemande l'accord de chacun avant sa réponse suivante, P-34).
//
// L'empreinte : SHA-256, en hexadécimal, du JSON du tableau [titre, paragraphe 1, paragraphe 2, paragraphe 3], textes
// typographiés tels qu'ils s'affichent (E10).

import { createHash } from 'node:crypto';
import type pg from 'pg';
import type { CarteAccord } from '../contrat.ts';
import { typographier } from './phrases.ts';

/** La carte publique (juridique.md, 1.1 ; D-075), au mot près. `{responsable}` : « Prénom Nom ». */
export const TEXTE_CARTE = Object.freeze({
  titre: 'Avant ta première réponse',
  paragraphes: Object.freeze([
    'Tes réponses révèlent tes opinions politiques. Elles servent au jeu : le lendemain, ton cercle essaie de deviner qui a répondu quoi. À 18h, il découvre lesquelles étaient de toi. Elles dessinent aussi ton portrait, que ton cercle verra.',
    'Seul ton cercle les voit, et tes trois premières vont aussi aux proches que tu invites. Hors de ton cercle, elles ne serviront qu\'à des totaux sans nom. Elles ne sont jamais vendues, ni confiées à une IA. Tu peux tout effacer, quand tu veux.',
    'Elenchos est publié à titre personnel par {responsable}.',
  ]),
});

/** En local seulement (jamais dans un environnement protégé) : la carte se lit sans le réglage RESPONSABLE, avec la
 *  marque de l'annexe d'UX à sa place. En ligne, sans RESPONSABLE, la carte n'est pas servie (`carteDuJour` rend null). */
export const RESPONSABLE_LOCAL = '[Prénom Nom]';

/** La carte d'aujourd'hui, sans sa version : titre et paragraphes typographiés, et leur empreinte. */
export type TexteDeLaCarte = Omit<CarteAccord, 'version'>;

/** La carte composée avec le nom du responsable. */
export function composerLaCarte(responsable: string): TexteDeLaCarte {
  const titre = typographier(TEXTE_CARTE.titre);
  const paragraphes = TEXTE_CARTE.paragraphes.map((p) => p.split('{responsable}').map(typographier).join(responsable));
  const empreinte = createHash('sha256').update(JSON.stringify([titre, ...paragraphes]), 'utf8').digest('hex');
  return { titre, paragraphes, empreinte };
}

/** Le nom à mettre sur la carte : le réglage, sinon, hors d'un environnement protégé, la marque locale. */
export function responsableDeLaCarte(config: { readonly responsable: string | null; readonly protege: boolean }): string | null {
  return config.responsable ?? (config.protege ? null : RESPONSABLE_LOCAL);
}

/** Range la carte d'aujourd'hui dans `carte_accord`, au nom du propriétaire (`pool` : le module « proprietaire »).
 *  Rend sa version. Relancé sur le même texte, ne change rien ; deux serveurs qui démarrent ensemble rangent la même
 *  version une seule fois (ON CONFLICT, puis relecture). */
export async function enregistrerLaCarte(pool: pg.Pool, carte: TexteDeLaCarte): Promise<number> {
  for (let essai = 0; essai < 3; essai++) {
    const derniere = (await pool.query<{ version: number; empreinte: string }>(
      'SELECT version, empreinte FROM carte_accord ORDER BY version DESC LIMIT 1')).rows[0];
    if (derniere && derniere.empreinte === carte.empreinte) return derniere.version;
    const version = (derniere?.version ?? 0) + 1;
    const r = await pool.query(
      'INSERT INTO carte_accord (version, empreinte, nouvel_accord) VALUES ($1, $2, true) ON CONFLICT (version) DO NOTHING',
      [version, carte.empreinte]);
    if ((r.rowCount ?? 0) === 1) return version;
  }
  throw new Error('carte de consentement : version introuvable');
}

/** La carte servie (`GET /api/accord`) : celle d'aujourd'hui, si elle est la dernière version rangée ; null sinon (pas
 *  de responsable en ligne, ou carte pas encore rangée au démarrage). `c` : une transaction du module du jeu. */
export async function carteDuJour(c: pg.ClientBase, responsable: string | null): Promise<CarteAccord | null> {
  if (responsable === null) return null;
  const carte = composerLaCarte(responsable);
  const derniere = (await c.query<{ version: number; empreinte: string }>(
    'SELECT version, empreinte FROM carte_accord ORDER BY version DESC LIMIT 1')).rows[0];
  if (!derniere || derniere.empreinte !== carte.empreinte) return null;
  return { version: String(derniere.version), ...carte };
}
