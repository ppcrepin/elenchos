// La voie e-mail : l'adresse, le code à six chiffres et son envoi par le service d'e-mails de Scaleway (CONTRAT.md, 2.5 ;
// DECISIONS-TECHNIQUES 1.14 ; P-41). Étape 2, travail 2-3 (20 décembre 2026). Seulement `node:crypto` et `fetch` : aucune
// bibliothèque.
//
// ÉTEINTE tant que le porteur ne l'allume pas (VOIE_EMAIL=allumee et les réglages de Scaleway, config.ts) : elle
// n'arrive qu'avec le domaine (D-060, point 2), qui donne l'adresse d'expédition. Avant, `Etat.voies.email` est faux, le
// bouton n'apparaît pas, et `POST /api/compte/email` répond `indisponible` : c'est ce que voit le relecteur d'Apple
// (plan-etape2.md, 2-3). Elle est écrite et testée dès l'étape 2, contre un faux service.
//
// Ce qui ne sort jamais d'ici : l'adresse n'est gardée nulle part (ni en base, ni dans le journal) ; elle n'existe que
// le temps de l'envoi, puis seule son empreinte reste (connexion.ts). Le code non plus : la base n'en garde que
// l'empreinte. Le journal ne dit que l'issue de l'envoi, par un code HTTP.
//
// L'API de Scaleway (Transactional Email, version v1alpha1), écrite DE MÉMOIRE, à vérifier avant d'allumer la voie :
// `POST https://api.scaleway.com/transactional-email/v1alpha1/regions/{région}/emails`, en-tête `X-Auth-Token` (la clé
// secrète d'une clé d'API du projet), corps JSON `{ from: { email, name }, to: [{ email }], subject, text, project_id }`.
// Le domaine d'expédition doit être vérifié chez Scaleway (enregistrements SPF et DKIM du domaine).

import { randomInt } from 'node:crypto';
import type { Config } from './config.ts';
import { typographier } from './phrases.ts';

/** Un code vaut 15 minutes, une seule fois, avec 5 essais au plus (P-41). */
export const DUREE_CODE_MS = 15 * 60_000;
export const ESSAIS_PAR_CODE = 5;
/** Codes demandés pour une même adresse, par quart d'heure (P-41 ; message fixe « Réessaie dans un quart d'heure »). */
export const CODES_PAR_QUART_D_HEURE = 3;
export const QUART_D_HEURE_MS = 15 * 60_000;

/** Une adresse telle qu'on la compare : sans espaces autour, en minuscules, normalisée (NFC). Rend null si ce n'est pas
 *  une adresse : 254 caractères au plus, une partie locale de 64 au plus, un domaine à deux morceaux au moins. On ne
 *  devine rien de plus (les points d'une adresse Gmail, par exemple, restent) : deux écritures différentes sont deux
 *  adresses, et le joueur garde celle qu'il a tapée la première fois. */
export function normaliserAdresse(brut: string): string | null {
  if (typeof brut !== 'string' || brut.length > 320) return null;
  const a = brut.trim().normalize('NFC').toLowerCase();
  if (a.length < 6 || a.length > 254) return null;
  const m = /^([^\s@<>()[\]\\,;:"]{1,64})@([\p{L}\p{N}-]{1,63}(?:\.[\p{L}\p{N}-]{1,63})+)$/u.exec(a);
  if (!m) return null;
  const domaine = m[2] as string;
  if (domaine.split('.').some((x) => x.startsWith('-') || x.endsWith('-'))) return null;
  return a;
}

/** Un code à six chiffres, tiré au hasard (zéros de tête compris). */
export function tirerUnCode(): string {
  return String(randomInt(0, 1_000_000)).padStart(6, '0');
}

/** L'e-mail du code (mots d'UX, CONTRAT.md, partie 11 ; N7), typographié. */
export function messageDuCode(code: string): { objet: string; texte: string } {
  return {
    objet: typographier(`Ton code Elenchos : ${code}`),
    texte: typographier(`Ton code : ${code}. Il est valable 15 minutes, une seule fois. Tu n’as rien demandé ? Ignore ce message.`),
  };
}

/** L'envoi d'un code. Rend le code HTTP du service, null si la demande n'a pas abouti. Ne lève jamais. */
export type EnvoyeurEmail = { envoyer(adresse: string, code: string): Promise<number | null> };

export function adresseScaleway(region: string): string {
  return `https://api.scaleway.com/transactional-email/v1alpha1/regions/${region}/emails`;
}

/** L'envoyeur de Scaleway, d'après les réglages (null : la voie est éteinte). `fetch` : remplaçable par les tests. */
export function creerEnvoyeurEmail(reglages: Config['email'], fetchImpl: typeof fetch = fetch): EnvoyeurEmail | null {
  if (reglages === null) return null;
  return {
    async envoyer(adresse, code) {
      const m = messageDuCode(code);
      try {
        const r = await fetchImpl(adresseScaleway(reglages.region), {
          method: 'POST',
          headers: { 'X-Auth-Token': reglages.cle, 'Content-Type': 'application/json' },
          body: JSON.stringify({
            from: { email: reglages.expediteur, name: 'Elenchos' },
            to: [{ email: adresse }],
            subject: m.objet,
            text: m.texte,
            project_id: reglages.projet,
          }),
          redirect: 'error',
          signal: AbortSignal.timeout(15_000),
        });
        await r.body?.cancel().catch(() => undefined);
        return r.status;
      } catch {
        return null;
      }
    },
  };
}
