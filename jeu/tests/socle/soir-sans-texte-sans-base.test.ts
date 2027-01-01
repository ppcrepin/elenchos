// Le soir sans texte, tour par tour (D-197 point 4 ; D-198 points 1 à 3 ; planificateur.ts, en tête), sans base : une
// fausse base des abonnements et de leurs verrous, deux faux envoyeurs (Apple et le web), une fausse lecture du
// calendrier et de ce qui attend chaque joueur. Aucun texte d'un lot.
//
// Ce qui est vérifié :
// - un soir sans texte, chacun reçoit le texte de ce qui se révèle pour lui, par Apple comme par le web, et à qui rien
//   ne se révèle, rien ne part, sans verrou, et il n'est pas relu au réveil suivant ; le joueur en pause suit la même
//   règle ; le dimanche, les titres ;
// - plusieurs soirs vides de suite : chaque soir a sa ligne au journal, et sa liste de « rien à révéler » ;
// - la lecture de ce qui attend un joueur qui échoue : un soir sans texte, rien ne part (et le réveil suivant relit) ;
//   un soir ordinaire, la forme la plus neutre, comme avant ;
// - la lecture du calendrier : au premier réveil du jour, puis de 17h45 à 18h, relue à 18h ; si celle de 18h échoue, la
//   dernière réussie du jour ; sans elle, rien ne part, aucun verrou, « soir inconnu » une fois, et le réveil suivant
//   relit ; un serveur redémarré n'a plus sa copie en mémoire, et relit.

import assert from 'node:assert/strict';
import { test } from 'node:test';
import type pg from 'pg';
import { MESSAGES_18H, MESSAGES_18H_SANS_TEXTE } from '../../src/contrat.ts';
import type { EnvoyeurApns } from '../../src/serveur/apns.ts';
import { horlogeReglable, instantParis } from '../../src/serveur/horloge.ts';
import { creerJournal } from '../../src/serveur/journal.ts';
import type { EnvoyeurWeb } from '../../src/serveur/message-web.ts';
import { creerPlanificateur, type Attente } from '../../src/serveur/planificateur.ts';

const ADRESSE = 'https://elenchos.exemple.invalid';
const joueur = (i: number) => `00000000-0000-4000-8000-${String(i).padStart(12, '0')}`;

/** Une fausse base : `n` joueurs, chacun avec un appareil (`a{i}`, jeton `j{i}`) et un navigateur (`w{i}`) abonnés ;
 *  `memeAppareil` : les joueurs dont l'abonnement porte le jeton (et le chemin de navigateur) du joueur 0, comme deux
 *  comptes sur un même iPhone. Elle rejoue ce que font les deux requêtes : les abonnements écartés (`$3`), puis un seul
 *  par appareil (`DISTINCT ON`, le plus petit identifiant), sans un appareil qui a déjà son verrou du soir. Elle vérifie
 *  que la clause qui écarte (`a.id <> ALL($3::uuid[])`) est bien dans le texte des deux requêtes. */
function fausseBase(n: number, memeAppareil: readonly number[] = []) {
  const verrous = { apple: new Map<string, string>(), web: new Map<string, string>() };
  const rendre = (rows: unknown[]) => ({ rows, rowCount: rows.length }) as unknown as pg.QueryResult;
  const client = { query: async () => rendre([]), release() {} };
  const appareil = (i: number) => (memeAppareil.includes(i) ? 0 : i);
  const apple = Array.from({ length: n }, (_, i) => ({ id: `a${i}`, jeton: `j${appareil(i)}`, joueur_id: joueur(i) }));
  const web = Array.from({ length: n }, (_, i) => ({
    id: `w${i}`, jeton_web: `https://push.exemple.invalid/${appareil(i)}`, p256dh: 'p', auth: 'a', joueur_id: joueur(i),
  }));
  const cleApple = (id: string) => apple.find((a) => a.id === id)?.jeton;
  const cleWeb = (id: string) => web.find((a) => a.id === id)?.jeton_web;
  function choisir<T extends { id: string }>(lignes: T[], cle: (a: T) => string, verrou: Map<string, string>, jour: unknown, sauf: unknown) {
    const ecartes = new Set(sauf as string[]);
    const verrouilles = new Set([...verrou.keys()].filter((k) => k.endsWith(`|${String(jour)}`)).map((k) => k.split('|')[0]));
    const un = new Map<string, T>();
    for (const a of [...lignes].sort((x, y) => x.id.localeCompare(y.id))) {
      if (ecartes.has(a.id) || verrouilles.has(cle(a)) || un.has(cle(a))) continue;
      un.set(cle(a), a);
    }
    return [...un.values()];
  }
  const pool = {
    query: async (texte: string, v: unknown[] = []) => {
      if (texte.includes('a.id = ANY($1)')) return rendre([]);
      // La clause que la fausse base rejoue doit être dans la requête, pas seulement son paramètre (revue de code 2, E).
      const choix = texte.includes('FROM abonnement a') ? 'apple' : texte.includes('FROM abonnement_web a') ? 'web' : null;
      if (choix !== null) assert.ok(texte.includes('a.id <> ALL($3::uuid[])'), `la requête ${choix} n’écarte plus les abonnements ($3)`);
      if (choix === 'apple') return rendre(choisir(apple, (a) => a.jeton, verrous.apple, v[0], v[2]));
      if (choix === 'web') return rendre(choisir(web, (a) => a.jeton_web, verrous.web, v[0], v[2]));
      const sorte = texte.startsWith('INSERT INTO envoi_web ') ? 'web' : texte.startsWith('INSERT INTO envoi ') ? 'apple' : null;
      if (sorte === null) throw new Error(`requête inattendue : ${texte.slice(0, 40)}`);
      // Le verrou est pris par appareil dans cette fausse base (la vraie le prend par abonnement, et la requête regarde
      // l'appareil) : le même effet pour ces tests.
      const k = `${String(sorte === 'apple' ? cleApple(v[1] as string) : cleWeb(v[1] as string))}|${String(v[2])}`;
      if (verrous[sorte].has(k)) return rendre([]);
      verrous[sorte].set(k, v[0] as string);
      return rendre([{ id: v[0] }]);
    },
    connect: async () => client,
  } as unknown as pg.Pool;
  return { pool, verrous };
}

const RIEN: Attente = { avaitDesCartes: false, avaitReponduAuTexteRevele: false, titresCeSoir: false };
const CARTES: Attente = { ...RIEN, avaitDesCartes: true };
const VOTE: Attente = { ...RIEN, avaitReponduAuTexteRevele: true };

/** Le planificateur, à l'heure donnée. `attentes` : ce qui attend chaque joueur (par son numéro ; absent : rien) ;
 *  `calendrier` : la lecture du calendrier (un texte s'ouvre-t-il ce jour civil ?). Compte les lectures. */
function planificateur(o: {
  a: Date; joueurs: number; memeAppareil?: readonly number[]; attentes?: (i: number, jour: string) => Attente | Promise<Attente>;
  calendrier?: (jour: string) => Promise<boolean>;
}) {
  const base = fausseBase(o.joueurs, o.memeAppareil);
  const horloge = horlogeReglable(o.a);
  const lignes: string[] = [];
  const partis = { apple: [] as { appareil: string; texte: string }[], web: [] as { appareil: string; texte: string }[] };
  const lectures = { calendrier: 0, attente: 0 };
  const apple: EnvoyeurApns = {
    async envoyer(appareil, m) { partis.apple.push({ appareil, texte: m.aps.alert.body }); return { statut: 200, raison: null, retirer: false }; },
    fermer() {},
  };
  const web: EnvoyeurWeb = {
    async envoyer(a, m) { partis.web.push({ appareil: a.jetonWeb, texte: m.notification.body }); return { statut: 201, raison: null, retirer: false }; },
  };
  const p = creerPlanificateur({
    pools: { envoi: base.pool, menage: base.pool }, envoyeur: apple, web: { envoyeur: web, adressePublique: ADRESSE },
    horloge, journal: creerJournal((t) => lignes.push(t)),
    ceQuiAttend: async (j, jour) => {
      lectures.attente += 1;
      return o.attentes ? o.attentes(Number(j.slice(-12)), jour) : RIEN;
    },
    ...(o.calendrier ? {
      texteCeSoir: async (jour: string) => { lectures.calendrier += 1; return o.calendrier!(jour); },
    } : {}),
  });
  const journal = () => lignes.map((l) => JSON.parse(l) as Record<string, unknown>);
  const details = (d: string) => journal().filter((l) => l.detail === d);
  const tour = async () => { await p.tic(); await p.attendreLeWeb(); };
  return { p, base, partis, lectures, horloge, journal, details, tour };
}

// Le jeudi 24 décembre 2026 : aucun texte ne s'ouvre à 18h (l'exemple d'UX). Le dimanche 27 aussi, dans un autre test.
const JEUDI = '2026-12-24';
const sansTexte = async () => false;

test('un soir sans texte : le texte de ce qui se révèle, par Apple et par le web ; à qui rien ne se révèle, rien, sans verrou, et il n’est pas relu', async () => {
  // Joueur 0 : des cartes ; 1 : le vote ; 2 : des cartes et le vote ; 3 : en pause, il a deviné (des cartes, pas de
  // vote) ; 4 et 5 : rien ne se révèle.
  const quoi = [CARTES, VOTE, { ...CARTES, avaitReponduAuTexteRevele: true }, CARTES, RIEN, RIEN];
  const s = planificateur({ a: instantParis(JEUDI, 18, 0), joueurs: 6, attentes: (i) => quoi[i]!, calendrier: sansTexte });
  await s.tour();
  for (const sorte of ['apple', 'web'] as const) {
    const recu = new Map(s.partis[sorte].map((x) => [x.appareil, x.texte]));
    const appareil = (i: number) => (sorte === 'apple' ? `j${i}` : `https://push.exemple.invalid/${i}`);
    assert.equal(recu.get(appareil(0)), MESSAGES_18H_SANS_TEXTE[0], `${sorte} : des cartes`);
    assert.equal(recu.get(appareil(1)), MESSAGES_18H_SANS_TEXTE[1], `${sorte} : le vote`);
    assert.equal(recu.get(appareil(2)), MESSAGES_18H_SANS_TEXTE[0], `${sorte} : les cartes d’abord`);
    assert.equal(recu.get(appareil(3)), MESSAGES_18H_SANS_TEXTE[0], `${sorte} : en pause, il a deviné`);
    assert.equal(s.partis[sorte].length, 4, `${sorte} : rien pour les deux autres`);
    assert.equal(s.base.verrous[sorte].size, 4, `${sorte} : aucun verrou pour qui ne reçoit rien`);
  }
  assert.deepEqual(s.details('aucun texte ce soir'), [{ evenement: 'planificateur', detail: 'aucun texte ce soir' }]);
  assert.deepEqual(s.details('rien a reveler'), [{ evenement: 'planificateur', detail: 'rien a reveler', nombre: 2 }]);
  assert.deepEqual(s.details('rien a reveler web'), [{ evenement: 'planificateur', detail: 'rien a reveler web', nombre: 2 }]);
  assert.equal(s.lectures.attente, 12, 'une lecture par abonnement');
  // Le réveil suivant : ni message, ni verrou, ni lecture de plus ; une seule ligne au journal pour le soir.
  s.horloge.avancer(15_000);
  await s.tour();
  assert.deepEqual([s.partis.apple.length, s.partis.web.length, s.lectures.attente], [4, 4, 12]);
  assert.equal(s.details('aucun texte ce soir').length, 1);
  assert.equal(s.details('rien a reveler').length, 1);
  // Aucun des cinq textes ne promet la question d'aujourd'hui.
  for (const x of [...s.partis.apple, ...s.partis.web]) assert.ok(!x.texte.includes('question'));
});

test('deux comptes sur un même appareil, un soir sans texte : celui qui n’a rien ne masque pas l’autre, par Apple et par le web (revue de code, constat 1)', async () => {
  // Joueurs 0 et 1 sur le même iPhone et le même navigateur : 0 (le plus petit identifiant) n'a rien, 1 a des cartes.
  const s = planificateur({
    a: instantParis(JEUDI, 18, 0), joueurs: 2, memeAppareil: [1], calendrier: sansTexte, attentes: (i) => (i === 0 ? RIEN : CARTES),
  });
  await s.tour();
  // Au premier réveil, 0 est lu et écarté ; le second réveil choisit 1.
  s.horloge.avancer(15_000);
  await s.tour();
  assert.deepEqual(s.partis.apple, [{ appareil: 'j0', texte: MESSAGES_18H_SANS_TEXTE[0] }]);
  assert.deepEqual(s.partis.web, [{ appareil: 'https://push.exemple.invalid/0', texte: MESSAGES_18H_SANS_TEXTE[0] }]);
  // Jamais deux fois : l'appareil a son verrou.
  s.horloge.avancer(15_000);
  await s.tour();
  assert.deepEqual([s.partis.apple.length, s.partis.web.length, s.lectures.attente], [1, 1, 4]);
});

test('un dimanche sans texte : les titres, avec ou sans cartes et vote, et les titres seuls (textes 3, 4 et 5)', async () => {
  const titres = (a: Attente): Attente => ({ ...a, titresCeSoir: true });
  const quoi = [titres(CARTES), titres(VOTE), titres(RIEN), RIEN];
  const s = planificateur({ a: instantParis('2026-12-27', 18, 0), joueurs: 4, attentes: (i) => quoi[i]!, calendrier: sansTexte });
  await s.tour();
  assert.deepEqual(s.partis.apple.map((x) => x.texte).sort(), [MESSAGES_18H_SANS_TEXTE[2], MESSAGES_18H_SANS_TEXTE[3], MESSAGES_18H_SANS_TEXTE[4]].sort());
  assert.equal(s.partis.web.length, 3);
});

test('plusieurs soirs vides de suite : chaque soir sa ligne, et sa propre liste de « rien à révéler »', async () => {
  // Joueur 0 n'a rien le jeudi, et des cartes le vendredi (il a deviné le vendredi, sur le texte du jeudi).
  const s = planificateur({
    a: instantParis(JEUDI, 18, 0), joueurs: 1, calendrier: sansTexte,
    attentes: (_i, jour) => (jour === JEUDI ? RIEN : CARTES),
  });
  await s.tour();
  assert.equal(s.partis.apple.length, 0);
  s.horloge.regler(instantParis('2026-12-25', 18, 0));
  await s.tour();
  assert.deepEqual(s.partis.apple.map((x) => x.texte), [MESSAGES_18H_SANS_TEXTE[0]]);
  assert.equal(s.details('aucun texte ce soir').length, 2, 'une ligne par soir');
});

test('un soir sans texte, la lecture de ce qui attend qui échoue : rien ne part, aucun verrou ; le réveil suivant relit', async () => {
  let panne = true;
  const s = planificateur({
    a: instantParis(JEUDI, 18, 0), joueurs: 2, calendrier: sansTexte,
    attentes: () => { if (panne) throw new Error('base muette'); return CARTES; },
  });
  await s.tour();
  assert.deepEqual([s.partis.apple.length, s.partis.web.length, s.base.verrous.apple.size, s.base.verrous.web.size], [0, 0, 0, 0]);
  s.horloge.avancer(15_000);
  await s.tour();
  // Deux réveils, deux abonnements par file : une ligne d'erreur par soir et par file (revue de code, constat 8).
  assert.deepEqual([s.details('creneau').length, s.details('creneau web').length], [1, 1]);
  // Ni « soir fini » à chaque réveil : rien n'est parti, personne n'est entré dans la liste « rien » (revue de code 2, G).
  assert.deepEqual([s.details('soir fini').length, s.details('soir web fini').length], [0, 0]);
  assert.ok(s.journal().every((l) => !('texte' in l) && !('joueur' in l)), 'le journal dit l’erreur, sans rien du joueur');
  panne = false;
  s.horloge.avancer(15_000);
  await s.tour();
  assert.deepEqual(s.partis.apple.map((x) => x.texte), [MESSAGES_18H_SANS_TEXTE[0], MESSAGES_18H_SANS_TEXTE[0]]);
  assert.equal(s.partis.web.length, 2);
  assert.deepEqual(s.details('soir fini').map((l) => l.nombre), [2], 'le tour qui envoie écrit sa ligne');
  assert.deepEqual(s.details('soir web fini').map((l) => l.nombre), [2]);
});

test('un soir ordinaire, rien ne change : la lecture qui échoue après le verrou donne la forme la plus neutre', async () => {
  const s = planificateur({
    a: instantParis(JEUDI, 18, 0), joueurs: 2, calendrier: async () => true,
    attentes: (i) => { if (i === 1) throw new Error('base muette'); return CARTES; },
  });
  await s.tour();
  const recu = new Map(s.partis.apple.map((x) => [x.appareil, x.texte]));
  assert.equal(recu.get('j0'), MESSAGES_18H[0]);
  assert.equal(recu.get('j1'), '18h. La question d’aujourd’hui t’attend.');
  assert.equal(s.details('aucun texte ce soir').length, 0);
});

test('la lecture du calendrier : au premier réveil du jour, puis de 17h45 à 18h, et relue à 18h ; celle de 18h qui échoue prend la dernière réussie du jour', async () => {
  let panne = false;
  let ouvre = true;
  const s = planificateur({
    a: instantParis(JEUDI, 17, 40), joueurs: 1, attentes: () => CARTES,
    calendrier: async () => { if (panne) throw new Error('base muette'); return ouvre; },
  });
  await s.tour();
  assert.equal(s.lectures.calendrier, 1, 'le premier réveil du jour lit');
  s.horloge.regler(instantParis(JEUDI, 17, 44));
  await s.tour();
  assert.equal(s.lectures.calendrier, 1, 'avant 17h45, une lecture du jour suffit');
  ouvre = false; // le calendrier dit « sans texte » (le gel l'a figé depuis la veille)
  s.horloge.regler(instantParis(JEUDI, 17, 45));
  await s.tour();
  s.horloge.regler(instantParis(JEUDI, 17, 59));
  await s.tour();
  assert.equal(s.lectures.calendrier, 3, 'de 17h45 à 18h, chaque réveil relit');
  assert.equal(s.partis.apple.length, 0, 'rien ne part avant 18h');
  // À 18h, la lecture échoue : la dernière réussie du jour dit « sans texte ».
  panne = true;
  s.horloge.regler(instantParis(JEUDI, 18, 0));
  await s.tour();
  assert.deepEqual(s.partis.apple.map((x) => x.texte), [MESSAGES_18H_SANS_TEXTE[0]]);
  assert.equal(s.details('soir inconnu').length, 0);
});

test('aucune lecture réussie du jour, et celle de 18h échoue : rien ne part, aucun verrou, « soir inconnu » une fois ; le réveil suivant relit (un serveur redémarré)', async () => {
  let panne = true;
  // Un serveur (re)démarré à 18h05 : aucune copie en mémoire.
  const s = planificateur({
    a: instantParis(JEUDI, 18, 5), joueurs: 1, attentes: () => CARTES,
    calendrier: async () => { if (panne) throw new Error('base muette'); return true; },
  });
  await s.tour();
  s.horloge.avancer(15_000);
  await s.tour();
  assert.deepEqual([s.partis.apple.length, s.partis.web.length, s.base.verrous.apple.size, s.base.verrous.web.size], [0, 0, 0, 0]);
  assert.deepEqual(s.details('soir inconnu'), [{ evenement: 'planificateur', detail: 'soir inconnu' }]);
  assert.equal(s.details('creneau').length, 1, 'l’erreur de lecture du calendrier, une fois par soir');
  assert.equal(s.lectures.attente, 0, 'ce qui attend les joueurs ne se lit pas');
  assert.equal(s.lectures.calendrier, 2, 'chaque réveil du créneau relit');
  // Le calendrier se lit de nouveau : le message habituel part, par Apple et par le web.
  panne = false;
  s.horloge.avancer(15_000);
  await s.tour();
  assert.deepEqual(s.partis.apple.map((x) => x.texte), [MESSAGES_18H[0]]);
  assert.deepEqual(s.partis.web.map((x) => x.texte), [MESSAGES_18H[0]]);
  // Après 18h30, plus rien.
  panne = true;
  s.horloge.regler(instantParis(JEUDI, 18, 30));
  await s.tour();
  assert.equal(s.lectures.calendrier, 3, 'hors du créneau, et après 18h, aucune lecture');
});

test('sans lecture du calendrier branchée (en local, ou avant l’étape 2), chaque soir a un texte : le message habituel', async () => {
  const s = planificateur({ a: instantParis(JEUDI, 18, 0), joueurs: 1, attentes: () => VOTE });
  await s.tour();
  assert.deepEqual(s.partis.apple.map((x) => x.texte), [MESSAGES_18H[1]]);
  assert.equal(s.details('aucun texte ce soir').length + s.details('soir inconnu').length, 0);
});
