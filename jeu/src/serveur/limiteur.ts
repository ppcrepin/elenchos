// Le limiteur des demandes (CONTRAT.md, 1.7). Corrections de la revue de code du 21 décembre 2026 (A4, I2, I4 ;
// docs/etape-6/rapports/sortie-revue-code.md).
//
// Avant : un seul compteur pour toutes les demandes sans session ; une personne qui en envoyait 300 par quart d'heure
// bloquait l'entrée de tous les nouveaux venus, et chaque demande refusée comptait encore, ce qui prolongeait le blocage.
// Maintenant :
// - chaque client a son compteur. Un client, c'est son adresse internet, ramenée à une empreinte tirée au hasard au
//   démarrage (`cleDuClient`) : l'adresse elle-même n'est gardée nulle part, ni en mémoire ni au journal (P-07), et
//   l'empreinte ne vit qu'en mémoire, un quart d'heure au plus après la dernière demande comptée (D-077, point 8) ;
// - une limite haute, commune à tous, reste en plus, contre l'emballement (des milliers d'adresses à la fois) ;
// - un refus ne compte pas : celui qui insiste retrouve sa limite au bout d'un quart d'heure, jamais plus tard ;
// - la mémoire est bornée : au-delà de `clesMax` clients, les seaux les plus pleins sont oubliés d'abord (un seau plein
//   vaut un seau absent), et ceux des clients proches de leur limite restent ;
// - l'oubli est tenu dans le temps : toutes les 30 secondes (`PAS_DE_L_OUBLI_MS`, serveur.ts), chaque compteur oublie
//   les clients dont la dernière demande comptée date de 14 min 30 s ou plus (`oublier`). Aucune empreinte ne reste
//   donc en mémoire plus d'un quart d'heure après la dernière demande comptée, même quand plus personne ne vient.
//   Un seau oublié à 14 min 30 s est plein aux 29 trentièmes au moins : l'oublier ne rend presque rien au client.
//
// Chaque compteur est un seau : il contient `maximum` demandes et se remplit au rythme de `maximum` par quart d'heure.
// Une demande permise en retire une. Un seau vide refuse ; il est de nouveau plein un quart d'heure après, au plus tard :
// le message fixe « réessaie dans un quart d'heure » reste vrai (partie 6).
//
// L'adresse du client (`adresseDuClient`). Chez Scalingo, la connexion arrive du routeur, pas du téléphone ; le routeur
// écrit l'adresse de celui qui s'est connecté à lui dans l'en-tête `X-Forwarded-For`, en l'ajoutant au bout de ce que le
// client a pu y mettre lui-même (documentation de Scalingo, « Routing » : les proxys de façade « ajoutent ou mettent à
// jour » `X-Forwarded-For` et `X-Real-IP`). On lit donc cette liste DE DROITE À GAUCHE et on garde la première adresse
// publique : celle qu'a écrite le routeur. Les adresses internes (10/8, 172.16/12, 192.168/16, etc.) qu'un saut de
// Scalingo ajouterait sont sautées. Ce qu'un client écrit lui-même dans l'en-tête est à gauche de cette adresse : on ne
// le lit jamais. Hors de Scalingo (en local, aux tests), l'en-tête est ignoré : c'est l'adresse de la connexion qui
// compte. Une adresse IPv6 compte pour son préfixe /64 (celui d'un abonné : un téléphone en change souvent la fin).

import { createHmac, randomBytes } from 'node:crypto';
import type { IncomingMessage } from 'node:http';
import { BlockList, isIP } from 'node:net';
import type { Horloge } from './horloge.ts';

/** La durée d'un seau : vide, il est de nouveau plein au bout d'un quart d'heure. */
export const FENETRE_MS = 15 * 60_000;

/** Combien de clients un compteur suit au plus avant de faire de la place (environ 150 octets chacun). */
export const CLES_MAX = 20_000;

/** Tous les combien le serveur fait oublier les clients d'il y a un quart d'heure (`oublier`, serveur.ts). */
export const PAS_DE_L_OUBLI_MS = 30_000;

export type Compteur = {
  /** Vrai s'il reste au moins une demande dans le seau de `cle`. Ne compte rien. */
  permis(cle: string): boolean;
  /** Retire une demande du seau de `cle`. À n'appeler qu'après `permis`, pour une demande acceptée. */
  compter(cle: string): void;
  /** Rend au seau de `cle` une demande comptée d'avance, que la route a finalement refusée. */
  rendre(cle: string): void;
  /** Oublie les clients dont la dernière demande comptée date de la fenêtre moins un pas d'oubli, ou plus (14 min 30 s
   *  pour un quart d'heure). Appelé tous les `PAS_DE_L_OUBLI_MS` par le serveur : aucune empreinte ne reste en mémoire
   *  plus d'une fenêtre après la dernière demande comptée. */
  oublier(): void;
  /** Le nombre de clients suivis (pour les tests). */
  taille(): number;
};

type Seau = { reste: number; le: number };

export function creerCompteur(horloge: Horloge, maximum: number, o: { clesMax?: number; fenetreMs?: number } = {}): Compteur {
  const clesMax = o.clesMax ?? CLES_MAX;
  const fenetre = o.fenetreMs ?? FENETRE_MS;
  const debit = maximum / fenetre;
  const ageDeLOubli = Math.max(0, fenetre - PAS_DE_L_OUBLI_MS);
  const seaux = new Map<string, Seau>();
  const reste = (s: Seau | undefined, t: number): number =>
    s === undefined ? maximum : Math.min(maximum, s.reste + Math.max(0, t - s.le) * debit);

  /** Ramène le compteur à 90 % de `clesMax`, en oubliant d'abord les seaux les plus pleins (un seau plein vaut un seau
   *  absent) : ceux qu'on garde sont ceux des clients qui approchent de leur limite. Un client bloqué ne se libère donc
   *  pas en faisant défiler d'autres adresses. À égalité, les plus anciens partent les premiers. */
  function faireDeLaPlace(t: number): void {
    const cible = Math.floor(clesMax * 0.9);
    const parReste = [...seaux].map(([k, s]) => [k, reste(s, t)] as const).sort((x, y) => y[1] - x[1]);
    for (const [k] of parReste) {
      if (seaux.size <= cible) break;
      seaux.delete(k);
    }
  }

  return {
    permis(cle) {
      return reste(seaux.get(cle), horloge.maintenant().getTime()) >= 1;
    },
    compter(cle) {
      const t = horloge.maintenant().getTime();
      const r = reste(seaux.get(cle), t) - 1;
      seaux.delete(cle);
      seaux.set(cle, { reste: Math.max(0, r), le: t });
      if (seaux.size > clesMax) faireDeLaPlace(t);
    },
    rendre(cle) {
      const s = seaux.get(cle);
      if (s !== undefined) s.reste = Math.min(maximum, s.reste + 1);
    },
    oublier() {
      const t = horloge.maintenant().getTime();
      // `compter` remet chaque seau au bout : la Map est rangée par dernière demande comptée, la plus ancienne d'abord
      // (`rendre` et `faireDeLaPlace` ne changent pas cet ordre). On s'arrête au premier seau trop récent.
      for (const [k, s] of seaux) {
        if (t - s.le < ageDeLOubli) break;
        seaux.delete(k);
      }
    },
    taille: () => seaux.size,
  };
}

/** Un groupe de compteurs qui jugent ensemble une demande : elle passe si TOUS la permettent, et alors seulement elle
 *  est comptée dans chacun. Rend vrai si la demande passe. */
export function passer(regles: readonly (readonly [Compteur, string])[]): boolean {
  if (!regles.every(([c, k]) => c.permis(k))) return false;
  for (const [c, k] of regles) c.compter(k);
  return true;
}

// --- L'adresse du client ----------------------------------------------------------------------------------------------

const INTERNES = new BlockList();
for (const [a, n] of [['0.0.0.0', 8], ['10.0.0.0', 8], ['100.64.0.0', 10], ['127.0.0.0', 8], ['169.254.0.0', 16],
  ['172.16.0.0', 12], ['192.168.0.0', 16]] as const) INTERNES.addSubnet(a, n, 'ipv4');
for (const [a, n] of [['::', 128], ['::1', 128], ['fc00::', 7], ['fe80::', 10]] as const) INTERNES.addSubnet(a, n, 'ipv6');

/** Une adresse lue dans un en-tête ou sur la connexion, mise sous une seule forme : sans crochets, sans port, sans
 *  zone ; une IPv4 écrite à la manière d'IPv6 (`::ffff:1.2.3.4`) redevient IPv4. null si ce n'est pas une adresse. */
export function adresseNormale(brute: string): string | null {
  let a = brute.trim();
  const crochets = /^\[([^\]]+)\](?::[0-9]+)?$/.exec(a);
  if (crochets) a = crochets[1] as string;
  else if (/^[0-9.]+:[0-9]+$/.test(a)) a = a.slice(0, a.lastIndexOf(':'));
  const zone = a.indexOf('%');
  if (zone >= 0) a = a.slice(0, zone);
  const v4 = /^::ffff:([0-9.]+)$/i.exec(a);
  if (v4) a = v4[1] as string;
  return isIP(a) === 0 ? null : a.toLowerCase();
}

function estInterne(a: string): boolean {
  return INTERNES.check(a, isIP(a) === 6 ? 'ipv6' : 'ipv4');
}

/** Les quatre premiers groupes d'une adresse IPv6 valide (son préfixe /64). */
function prefixe64(a: string): string {
  const groupes = (s: string): string[] => (s === '' ? [] : s.split(':')).flatMap((g) => {
    if (!g.includes('.')) return [g];
    const [p, q, r, u] = g.split('.').map(Number) as [number, number, number, number];
    return [((p << 8) | q).toString(16), ((r << 8) | u).toString(16)];
  });
  const i = a.indexOf('::');
  const tete = groupes(i >= 0 ? a.slice(0, i) : a);
  const queue = i >= 0 ? groupes(a.slice(i + 2)) : [];
  const tous = i >= 0 ? [...tete, ...Array<string>(8 - tete.length - queue.length).fill('0'), ...queue] : tete;
  return `${tous.slice(0, 4).map((g) => parseInt(g, 16).toString(16)).join(':')}::/64`;
}

/** L'adresse d'un client, telle que le limiteur la compte (une IPv4, ou le préfixe /64 d'une IPv6). Derrière le
 *  routeur de Scalingo : la première adresse publique de `X-Forwarded-For`, lue de droite à gauche ; sinon, ou si
 *  l'en-tête n'en donne aucune, l'adresse de la connexion. */
export function adresseDuClient(req: IncomingMessage, derriereLeRouteur: boolean): string {
  let a: string | null = null;
  const xff = req.headers['x-forwarded-for'];
  if (derriereLeRouteur && xff !== undefined) {
    const liste = (Array.isArray(xff) ? xff.join(',') : xff).split(',');
    for (let i = liste.length - 1; i >= 0; i -= 1) {
      const x = adresseNormale(liste[i] as string);
      if (x === null) break; // le routeur écrit toujours une adresse : ce qui suit vient du client
      if (!estInterne(x)) { a = x; break; }
    }
  }
  a ??= adresseNormale(req.socket.remoteAddress ?? '') ?? 'inconnue';
  return isIP(a) === 6 ? prefixe64(a) : a;
}

/** L'empreinte d'une adresse (ou d'un jeton) pour le limiteur : un HMAC tiré d'un secret au hasard, propre à ce
 *  processus et jamais écrit. Elle ne permet pas de retrouver l'adresse, et ne veut plus rien dire après un
 *  redémarrage. */
export function creerEmpreinteMemoire(): (valeur: string) => string {
  const secret = randomBytes(32);
  return (valeur) => createHmac('sha256', secret).update(valeur).digest('base64url').slice(0, 22);
}
