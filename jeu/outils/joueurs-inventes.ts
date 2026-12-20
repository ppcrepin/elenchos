// L'outil des joueurs inventés, pour la base LOCALE seulement (étape 2, travail 2-0 ; CONTRAT.md, partie 5 ; P-19).
// Il remplit une base de développement de proches inventés, qui ont un compte, un cercle et des réponses, pour jouer
// seul dans Chromium (le harnais, tests/navigateur/), faire des captures, et plus tard jouer trois mois accélérés
// (étape 3, « un cercle vieux de trois mois »). Il ne sert jamais en ligne : le cercle de démonstration du relecteur
// d'Apple est un autre module, limité aux cercles marqués (CONTRAT.md, 2.16 ; travail 2-10).
//
// Ce qu'il crée, dans les règles de la base (chaque écriture sous le module qui en a le droit, au nom du joueur qui
// la fait, comme le serveur) :
// - des joueurs au compte ouvert, chacun avec un pseudo (des prénoms des maquettes), son accord (la dernière version
//   de la carte), et une identité d'essai : l'empreinte de `essai:{code}` sous la voie « email » (dev.ts,
//   `empreinteEssai`), pour que `POST /dev/connexion { code }` les fasse jouer ;
// - un cercle, créé par le premier, rejoint par les autres par un lien d'invitation, comme le ferait un invité ;
// - leurs trois réponses d'entrée, et leurs réponses aux textes du calendrier jusqu'au jour donné (environ 85 %
//   des textes, positions et raisons tirées d'une graine : la même graine redonne les mêmes réponses).
// Deviner viendra avec le travail 2-5 : l'outil appellera alors le même code que les routes, pour que les proches
// inventés devinent aussi.
//
// Trois verrous, pour qu'il ne touche jamais une base réelle (P-19, D-048) :
// 1. il refuse de tourner chez Scalingo ou sur GitHub (marqueurs de garde-horaires.ts) ;
// 2. il refuse une adresse de base qui n'est pas sur cette machine (localhost, 127.0.0.1, ::1) ;
// 3. il n'écrit dans aucun journal, et n'affiche que des codes et des pseudos inventés.
//
// Usage (les clés sont celles du serveur local, pour que le serveur lise ce que l'outil écrit) :
//   DATABASE_URL=postgresql://…@127.0.0.1:…/… CLE_REPONSES=… CLE_IDENTITES=… \
//     node outils/joueurs-inventes.ts --graine essai-local-0001 --joueurs 4 --cercle Famille --jusqua 2026-12-24
// Il affiche la ligne `CODES_ESSAI_LOCAUX=…` à donner au serveur local. Il demande que la base ait déjà des textes, un
// calendrier et une carte de consentement (l'import des textes vient avec 2-1 ; la carte, avec 2-2).

import { createHash, randomBytes, randomUUID } from 'node:crypto';
import { fileURLToPath } from 'node:url';
import type pg from 'pg';
import { creerPoolModule, enTransaction } from '../src/base/connexion.ts';
import { creerTirage } from '../src/regles/tirage.ts';
import { pseudoComparaison } from '../src/regles/cercle.ts';
import { lireConfig } from '../src/serveur/config.ts';
import { chiffrerReponse, deB64url, type Position, type Raison } from '../src/serveur/crypto.ts';
import { empreinteEssai, VOIE_ESSAI } from '../src/serveur/dev.ts';
import { environnementProtege } from '../src/serveur/garde-horaires.ts';
import { ouvertureDuJour } from '../src/serveur/horloge.ts';

/** Des prénoms des maquettes finales (D-014) : des proches inventés, jamais des personnes. */
export const PSEUDOS_INVENTES = ['Thomas', 'Marie', 'Hugo', 'Paul', 'Inès', 'Lou', 'Sam', 'Nora', 'Léa', 'Malo'] as const;

export type OptionsInventes = {
  /** 16 caractères ASCII au moins, sans « | » (src/regles/tirage.ts). */
  readonly graine: string;
  /** 2 à 10 (un cercle compte dix membres au plus, règle 1). */
  readonly joueurs: number;
  readonly cercle: string;
  /** Le dernier jour de jeu dont les textes ont leurs réponses (« AAAA-MM-JJ ») ; null : aucun texte du jour. */
  readonly jusqua: string | null;
  /** L'heure déclarée à la base pour ces écritures (celle de l'horloge du serveur local). */
  readonly instant: Date;
};

export type JoueursInventes = {
  readonly cercle: string;
  readonly joueurs: readonly { readonly id: string; readonly pseudo: string; readonly code: string }[];
  /** La ligne à donner au serveur local. */
  readonly reglage: string;
};

/** Le code d'essai d'un joueur inventé : 8 à 40 caractères [a-z0-9] (config.ts, `CODES_ESSAI_LOCAUX`). */
export function codeEssai(graine: string, rang: number): string {
  return `essai${String(rang + 1).padStart(2, '0')}${createHash('sha256').update(`${graine}|${rang}`).digest('hex').slice(0, 8)}`;
}

/** Le rond d'un membre (E7) : l'initiale, ou deux lettres si l'initiale est déjà prise dans le cercle. */
function rondLibre(pseudo: string, pris: Set<string>): string {
  const lettres = Array.from(pseudo).filter((c) => /\p{L}/u.test(c));
  const un = (lettres[0] ?? 'X').toUpperCase();
  const rond = pris.has(un) ? un + (lettres[1] ?? 'x').toLowerCase() : un;
  pris.add(rond);
  return rond;
}

export async function inventerJoueurs(pools: { jeu: pg.Pool; comptes: pg.Pool }, cles: { reponses: Buffer; identites: Buffer },
  o: OptionsInventes): Promise<JoueursInventes> {
  if (!Number.isInteger(o.joueurs) || o.joueurs < 2 || o.joueurs > PSEUDOS_INVENTES.length) throw new Error('joueurs : de 2 à 10');
  const tirage = creerTirage(o.graine);
  const n = (cle: string, modulo: number) => tirage.t(cle).n % modulo;
  const instant = o.instant;

  // Le contenu public, lu comme le jeu le lit.
  const contenu = await enTransaction(pools.jeu, { instant }, async (c) => {
    const version = (await c.query<{ v: number | null }>('SELECT max(version)::int AS v FROM carte_accord')).rows[0]?.v ?? null;
    const entree = (await c.query<{ id: string }>("SELECT id FROM texte WHERE role = 'entree' ORDER BY id")).rows.map((l) => l.id);
    const jours = o.jusqua === null ? [] : (await c.query<{ jour: string; texte_id: string }>(
      'SELECT jour::text AS jour, texte_id FROM calendrier WHERE jour <= $1 ORDER BY jour', [o.jusqua])).rows;
    return { version, entree, jours };
  });
  if (contenu.version === null) throw new Error('aucune carte de consentement dans la base (elle vient avec 2-2)');
  if (contenu.entree.length < 3) throw new Error('moins de trois textes d’entrée dans la base (l’import vient avec 2-1)');
  const [e1, e2, e3] = contenu.entree as [string, string, string];
  // Les proches inventés sont arrivés avant le premier texte qu'ils ont répondu (règle 8 : un membre arrivé après la
  // fermeture d'un texte n'est pas proposé pour ce texte). Leur arrivée est écrite à cette heure-là, déclarée à la base :
  // le lien d'invitation ne fait entrer que dans les 7 jours qui suivent sa liaison (migration 0002).
  const premier = contenu.jours[0];
  const arrive = premier ? new Date(ouvertureDuJour(premier.jour).getTime() - 3_600_000) : instant;

  const joueurs: { id: string; pseudo: string; code: string; consentement: string }[] = [];
  for (let i = 0; i < o.joueurs; i++) {
    const j = { id: randomUUID(), pseudo: PSEUDOS_INVENTES[i] as string, code: codeEssai(o.graine, i), consentement: randomUUID() };
    // Le jeu inscrit le joueur, son accord et son pseudo ; les comptes lui donnent son identité d'essai.
    await enTransaction(pools.jeu, { joueur: j.id, instant: arrive }, async (c) => {
      await c.query("INSERT INTO joueur (id, etat, cree_le) VALUES ($1, 'provisoire', $2)", [j.id, arrive]);
      await c.query('INSERT INTO consentement (id, joueur_id, version, donne_le, quinze_ans_et_plus) VALUES ($1, $2, $3, $4, true)',
        [j.consentement, j.id, contenu.version, arrive]);
      await c.query('UPDATE joueur SET pseudo = $2, pseudo_comparaison = $3 WHERE id = $1', [j.id, j.pseudo, pseudoComparaison(j.pseudo)]);
    });
    await enTransaction(pools.comptes, { instant: arrive }, async (c) => {
      await c.query('INSERT INTO identite (voie, empreinte, joueur_id) VALUES ($1, $2, $3) ON CONFLICT (voie, empreinte) DO NOTHING',
        [VOIE_ESSAI, empreinteEssai(cles.identites, j.code), j.id]);
      await c.query("UPDATE joueur SET etat = 'compte' WHERE id = $1 AND etat = 'provisoire'", [j.id]);
    });
    joueurs.push(j);
  }

  // Le cercle : le premier le crée ; les autres y entrent par un lien d'invitation lié à eux (P-29, P-35).
  const cercle = randomUUID();
  const ronds = new Set<string>();
  const createur = joueurs[0] as (typeof joueurs)[number];
  const membreCreateur = randomUUID();
  await enTransaction(pools.jeu, { joueur: createur.id, instant: arrive }, async (c) => {
    await c.query('INSERT INTO cercle (id, intitule, entree_1, entree_2, entree_3) VALUES ($1, $2, $3, $4, $5)', [cercle, o.cercle, e1, e2, e3]);
    await c.query(`INSERT INTO membre (id, cercle_id, joueur_id, rond, createur, arrive_le) VALUES ($1, $2, $3, $4, true, $5)
      ON CONFLICT (cercle_id, joueur_id) DO NOTHING`, [membreCreateur, cercle, createur.id, rondLibre(createur.pseudo, ronds), arrive]);
  });
  for (const j of joueurs.slice(1)) {
    const empreinteLien = randomBytes(32).toString('hex');
    await enTransaction(pools.jeu, { joueur: createur.id, instant: arrive }, (c) => c.query(
      `INSERT INTO invitation (id, sorte, empreinte_jeton, cercle_id, invitant_membre_id, accord_invitant_version, accord_invitant_le,
         expire_le) VALUES ($1, 'invite', $2, $3, $4, $5, $6, $7)`,
      [randomUUID(), empreinteLien, cercle, membreCreateur, contenu.version, arrive, new Date(arrive.getTime() + 7 * 86_400_000)]));
    await enTransaction(pools.jeu, { joueur: j.id, jeton: empreinteLien, instant: arrive }, async (c) => {
      await c.query('UPDATE invitation SET invite_joueur_id = $1, lie_le = $3 WHERE empreinte_jeton = $2 AND lie_le IS NULL',
        [j.id, empreinteLien, arrive]);
      await c.query(`INSERT INTO membre (id, cercle_id, joueur_id, rond, createur, arrive_le) VALUES ($1, $2, $3, $4, false, $5)
        ON CONFLICT (cercle_id, joueur_id) DO NOTHING`, [randomUUID(), cercle, j.id, rondLibre(j.pseudo, ronds), arrive]);
    });
  }

  // Les réponses, tirées de la graine : les trois d'entrée, puis environ 85 % des textes du calendrier.
  for (const j of joueurs) {
    await enTransaction(pools.jeu, { joueur: j.id, instant }, async (c) => {
      const repondre = async (texte: string, moment: 'entree' | 'jour') => {
        const cle = `${j.pseudo}|${texte}`;
        const r = { position: (1 + n(`${cle}|position`, 5)) as Position, raison: n(`${cle}|raison`, 5) as Raison };
        await c.query(`INSERT INTO reponse (joueur_id, texte_id, moment, chiffre, consentement_id) VALUES ($1, $2, $3, $4, $5)
          ON CONFLICT (joueur_id, texte_id) DO NOTHING`, [j.id, texte, moment, chiffrerReponse(cles.reponses, j.id, texte, r), j.consentement]);
      };
      for (const t of [e1, e2, e3]) await repondre(t, 'entree');
      for (const l of contenu.jours) if (n(`${j.pseudo}|${l.texte_id}|repond`, 100) < 85) await repondre(l.texte_id, 'jour');
    });
  }

  return {
    cercle,
    joueurs: joueurs.map(({ id, pseudo, code }) => ({ id, pseudo, code })),
    reglage: `CODES_ESSAI_LOCAUX=${joueurs.map((j) => j.code).join(';')}`,
  };
}

/** Une adresse de base sur cette machine seulement (deuxième verrou). */
export function baseLocale(url: string): boolean {
  try {
    return ['localhost', '127.0.0.1', '[::1]', '::1'].includes(new URL(url).hostname);
  } catch {
    return false;
  }
}

function lireArguments(argv: readonly string[]): Record<string, string> {
  const a: Record<string, string> = {};
  for (let i = 0; i < argv.length; i += 2) {
    const cle = argv[i];
    const valeur = argv[i + 1];
    if (!cle?.startsWith('--') || valeur === undefined) throw new Error('arguments : --graine … --joueurs … --cercle … --jusqua …');
    a[cle.slice(2)] = valeur;
  }
  return a;
}

async function principal(): Promise<void> {
  if (environnementProtege(process.env)) throw new Error('refusé : cet outil ne tourne qu’en local, jamais chez l’hébergeur ni sur GitHub (P-19)');
  const url = process.env.DATABASE_URL;
  if (!url || !baseLocale(url)) throw new Error('refusé : DATABASE_URL doit viser une base de cette machine (localhost)');
  const reponses = process.env.CLE_REPONSES ? deB64url(process.env.CLE_REPONSES) : null;
  const identites = process.env.CLE_IDENTITES ? deB64url(process.env.CLE_IDENTITES) : null;
  if (reponses?.length !== 32 || identites?.length !== 32) throw new Error('CLE_REPONSES et CLE_IDENTITES : celles du serveur local (32 octets)');
  const a = lireArguments(process.argv.slice(2));
  const config = lireConfig({ ...process.env });
  const pools = { jeu: creerPoolModule(url, 'jeu', config.modeRoles, { max: 1 }), comptes: creerPoolModule(url, 'comptes', config.modeRoles, { max: 1 }) };
  try {
    const r = await inventerJoueurs(pools, { reponses, identites }, {
      graine: a.graine ?? '', joueurs: Number(a.joueurs ?? '4'), cercle: a.cercle ?? 'Famille', jusqua: a.jusqua ?? null, instant: new Date(),
    });
    process.stdout.write(`${r.joueurs.map((j) => `${j.pseudo} : ${j.code}`).join('\n')}\n${r.reglage}\n`);
  } finally {
    await Promise.all([pools.jeu.end(), pools.comptes.end()]);
  }
}

if (process.argv[1] !== undefined && fileURLToPath(import.meta.url) === process.argv[1]) {
  principal().catch((e: unknown) => {
    process.stderr.write(`${e instanceof Error ? e.message : 'échec'}\n`);
    process.exit(1);
  });
}
