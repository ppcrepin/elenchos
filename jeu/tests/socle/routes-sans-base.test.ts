// Le socle de l'étape 2 (travail 2-0), sans base : le registre des routes (chaque route du contrat a un module, et un
// seul), l'assemblage qui refuse une route servie par un autre module ou servie deux fois, les lectures, les parties
// pas encore construites, l'assemblage d'Aujourd'hui, et l'horloge du développement local.

import assert from 'node:assert/strict';
import { test } from 'node:test';
import type { EtapeDeviner, EtapeEnAttendant, EtapeRepondre } from '../../src/contrat.ts';
import { instantDuSaut } from '../../src/serveur/dev.ts';
import { horlogeReglable, horlogeSautable } from '../../src/serveur/horloge.ts';
import { ROUTES } from '../../src/serveur/journal.ts';
import { AssemblageFautif, assembler } from '../../src/serveur/routes.ts';
import { annonceDuSoirVide, assemblerAujourdhui, jourAffiche, type ResultatDeviner } from '../../src/serveur/routes/aujourdhui.ts';
import { estAConstruire, partieAConstruire } from '../../src/serveur/routes/commun.ts';
import {
  estUneLecture, LECTURES_PAR_POST, MODULES_DE_ROUTES, ROUTES_PAR_MODULE, routesDuModule, TRAVAIL_DU_MODULE, type NomModule,
} from '../../src/serveur/routes/index.ts';
import { rien } from '../../src/serveur/routeur.ts';

const DU_CONTRAT = ROUTES.filter((r) => r.includes(' /api/') || r.includes(' /dev/')).filter((r) => r !== 'POST /api/recu');
const vide = () => Object.fromEntries(MODULES_DE_ROUTES.map((m) => [m, {}])) as Record<NomModule, object>;
const servie = { lire: rien, traiter: async () => ({ donnees: null }) };

test('le registre nomme chaque route du contrat, une fois, et chaque module a son travail', () => {
  assert.deepEqual(Object.keys(ROUTES_PAR_MODULE).sort(), [...DU_CONTRAT].sort());
  for (const m of MODULES_DE_ROUTES) assert.ok(TRAVAIL_DU_MODULE[m], m);
  const toutes = MODULES_DE_ROUTES.flatMap((m) => routesDuModule(m));
  assert.equal(toutes.length, new Set(toutes).size);
  assert.equal(toutes.length, DU_CONTRAT.length);
  // Quelques attributions que le plan fixe (plan-etape2.md, 4.2).
  assert.equal(ROUTES_PAR_MODULE['POST /api/lien'], 'entree');
  assert.equal(ROUTES_PAR_MODULE['POST /api/deviner/poser'], 'deviner');
  assert.equal(ROUTES_PAR_MODULE['POST /api/duree-raison'], 'repondre');
  assert.equal(ROUTES_PAR_MODULE['POST /api/tout-effacer'], 'reglages');
  assert.equal(ROUTES_PAR_MODULE['POST /dev/horloge'], 'dev');
});

test('les lectures : tout GET, et les six lectures par POST de CONTRAT.md, 1.3 ; aucun geste n’en est une', () => {
  for (const r of DU_CONTRAT) if (r.startsWith('GET ')) assert.ok(estUneLecture(r as never), r);
  assert.deepEqual([...LECTURES_PAR_POST].sort(), ['POST /api/cercle/titres', 'POST /api/cercle/voir', 'POST /api/fiche',
    'POST /api/inviter/voir', 'POST /api/lien', 'POST /api/proche']);
  for (const r of ['POST /api/vu', 'POST /api/repondre', 'POST /api/deviner/ouvrir', 'POST /api/repondre/ouvrir', 'POST /api/accord',
    'POST /api/revelation/etape', 'POST /api/geste', 'POST /dev/horloge'] as const) {
    assert.equal(estUneLecture(r), false, r);
  }
});

test('l’assemblage refuse une route servie par un module qui n’en est pas l’auteur, ou servie deux fois', () => {
  const t = vide();
  t.entree = { 'POST /api/lien': servie };
  t.deviner = { 'POST /api/deviner/poser': servie };
  const table = assembler(t);
  assert.deepEqual(Object.keys(table).sort(), ['POST /api/deviner/poser', 'POST /api/lien']);
  const intrus = vide();
  intrus.cercles = { 'POST /api/lien': servie };
  assert.throws(() => assembler(intrus), AssemblageFautif);
  const inconnue = vide();
  inconnue.web = { 'GET /api/inventee': servie };
  assert.throws(() => assembler(inconnue), AssemblageFautif);
  // Le message ne porte que des noms de routes et de modules.
  try { assembler(intrus); } catch (e) { assert.match((e as Error).message, /POST \/api\/lien servie par « cercles »/); }
});

test('une partie à construire se reconnaît, et lève « pas encore construit » si on l’appelle', async () => {
  const p = partieAConstruire<() => Promise<number>>('essai');
  assert.equal(estAConstruire(p), true);
  assert.equal(estAConstruire(async () => 1), false);
  await assert.rejects(p(), /pas encore construit : essai/);
});

const cercle = { id: 'c1', nom: 'Famille' };
const manche: EtapeDeviner = { type: 'deviner', ouverte: false, cercle, rang: 1, total: 1 };
const repondre: EtapeRepondre = { type: 'repondre', rienADeviner: null, texte: { id: 'T04', titre: 'Un titre', lignes: ['a', 'b', 'c'], raisons: [] } };
const attente: EtapeEnAttendant = { type: 'en_attendant', phraseDuJour: 'Une phrase.', compteARebours: 'revelation', dejaJoue: [] };
const dv = (etape: EtapeDeviner | null, deviner: ResultatDeviner['repere']['deviner']): ResultatDeviner => ({ etape, repere: { deviner, cercles: [] } });
// Le jour de jeu du jeudi 17 décembre 2026 : un texte aujourd'hui, ce soir et demain soir.
const ordinaire = { jourDeJeu: '2026-12-17', aujourdhui: true, ceSoir: true, demain: true };
const commun = { jour: 'jeudi', journee: { bandeau: null, arrivee: null }, revoir: null, soirs: ordinaire };
const repereOrdinaire = { rienARepondre: false, soirSansTexte: false };

test('Aujourd’hui : Deviner, puis Répondre, puis En attendant ; le repère suit (D-038)', () => {
  const a = assemblerAujourdhui({ ...commun, deviner: dv(manche, 'en_cours'), repondre, enAttendant: null });
  assert.equal(a.etape, manche);
  assert.deepEqual(a.repere, { deviner: 'en_cours', repondre: 'a_venir', cercles: [], ...repereOrdinaire });
  const b = assemblerAujourdhui({ ...commun, deviner: dv(null, 'fait'), repondre, enAttendant: null });
  assert.equal(b.etape, repondre);
  assert.deepEqual(b.repere, { deviner: 'fait', repondre: 'en_cours', cercles: [], ...repereOrdinaire });
  const c = assemblerAujourdhui({ ...commun, deviner: dv(null, 'rien'), repondre: null, enAttendant: attente });
  assert.equal(c.etape, attente);
  assert.deepEqual(c.repere, { deviner: 'rien', repondre: 'fait', cercles: [], ...repereOrdinaire });
  // Une réponse déjà donnée reste « faite », même si une manche reste à deviner.
  assert.equal(assemblerAujourdhui({ ...commun, deviner: dv(manche, 'en_cours'), repondre: null, enAttendant: null }).repere.repondre, 'fait');
  assert.deepEqual(Object.keys(a).sort(), ['annonceSansTexte', 'arrivee', 'bandeau', 'etape', 'jour', 'repere', 'revoirRevelation']);
  assert.equal(a.annonceSansTexte, null);
  assert.throws(() => assemblerAujourdhui({ ...commun, deviner: dv(null, 'fait'), repondre: null, enAttendant: null }));
});

test('Aujourd’hui, un soir sans texte (D-198 points 4 et 5) : la station Répondre, le 18h, l’annonce ; toujours envoyés', () => {
  // L'exemple d'UX : aucun texte ne s'ouvre le jeudi 24 décembre 2026 à 18h (pas de ligne pour le jour de jeu du 25).
  // Le jour de jeu du mercredi 23 (de mardi 18h à mercredi 18h) : un texte ce soir, pas demain soir ; l'annonce.
  const mercredi = { jourDeJeu: '2026-12-23', aujourdhui: true, ceSoir: true, demain: false };
  const m = assemblerAujourdhui({ ...commun, soirs: mercredi, deviner: dv(null, 'fait'), repondre, enAttendant: null });
  assert.deepEqual(m.annonceSansTexte, { date: '2026-12-24', jour: 'jeudi' });
  assert.deepEqual([m.repere.rienARepondre, m.repere.soirSansTexte], [false, false]);
  // Le jour de jeu du jeudi : pas de texte à son 18h ; l'annonce est passée.
  const jeudi = { jourDeJeu: '2026-12-24', aujourdhui: true, ceSoir: false, demain: true };
  const j = assemblerAujourdhui({ ...commun, soirs: jeudi, deviner: dv(null, 'rien'), repondre: null, enAttendant: attente });
  assert.deepEqual([j.repere.rienARepondre, j.repere.soirSansTexte, j.annonceSansTexte], [false, true, null]);
  // Le jour de jeu du vendredi : rien à répondre ; la station reste `fait` pour une application d'avant le champ.
  const vendredi = { jourDeJeu: '2026-12-25', aujourdhui: false, ceSoir: true, demain: true };
  const v = assemblerAujourdhui({ ...commun, soirs: vendredi, deviner: dv(manche, 'en_cours'), repondre: null, enAttendant: null });
  assert.deepEqual([v.repere.repondre, v.repere.rienARepondre, v.repere.soirSansTexte, v.annonceSansTexte], ['fait', true, false, null]);
  // Plusieurs soirs vides : l'annonce ne se fait que devant le premier ; ensuite, « Pas de nouveau texte à 18h. » seul.
  const serie = { jourDeJeu: '2026-12-26', aujourdhui: false, ceSoir: false, demain: false };
  const s = assemblerAujourdhui({ ...commun, soirs: serie, deviner: dv(null, 'rien'), repondre: null, enAttendant: attente });
  assert.deepEqual([s.repere.rienARepondre, s.repere.soirSansTexte, s.annonceSansTexte], [true, true, null]);
  // Le dernier texte de la série vide s'ouvre ce soir, le suivant manque : une nouvelle annonce.
  assert.deepEqual(annonceDuSoirVide({ jourDeJeu: '2026-12-27', aujourdhui: false, ceSoir: true, demain: false }), { date: '2026-12-28', jour: 'lundi' });
  // Un an qui change : la date, pas « demain ».
  assert.deepEqual(annonceDuSoirVide({ jourDeJeu: '2026-12-30', aujourdhui: true, ceSoir: true, demain: false }), { date: '2026-12-31', jour: 'jeudi' });
  assert.deepEqual(annonceDuSoirVide({ jourDeJeu: '2026-12-31', aujourdhui: true, ceSoir: true, demain: false }), { date: '2027-01-01', jour: 'vendredi' });
});

test('le jour de l’en-tête est le jour civil à Paris, y compris entre 18h et minuit (CONTRAT.md, partie 9, point 9)', () => {
  assert.equal(jourAffiche(new Date('2026-12-16T16:59:59Z')), 'mercredi'); // 17:59:59 à Paris
  assert.equal(jourAffiche(new Date('2026-12-16T19:00:00Z')), 'mercredi'); // 20h : toujours mercredi
  assert.equal(jourAffiche(new Date('2026-12-16T23:30:00Z')), 'jeudi'); // 0h30 le jeudi
});

test('l’horloge du développement saute au prochain 18h, dix secondes avant, ou au dimanche 18h, puis continue', () => {
  // Mercredi 16 décembre 2026, 10h à Paris (UTC+1).
  const m = new Date('2026-12-16T09:00:00Z');
  assert.equal(instantDuSaut(m, 'bascule').toISOString(), '2026-12-16T17:00:00.000Z');
  assert.equal(instantDuSaut(m, 'dix_secondes_avant').toISOString(), '2026-12-16T16:59:50.000Z');
  assert.equal(instantDuSaut(m, 'dimanche_bascule').toISOString(), '2026-12-20T17:00:00.000Z');
  // À 18h pile, le prochain 18h est celui du lendemain ; le dimanche à 18h, le dimanche suivant.
  assert.equal(instantDuSaut(new Date('2026-12-16T17:00:00Z'), 'bascule').toISOString(), '2026-12-17T17:00:00.000Z');
  assert.equal(instantDuSaut(new Date('2026-12-20T17:00:00Z'), 'dimanche_bascule').toISOString(), '2026-12-27T17:00:00.000Z');
  // L'heure d'été : le 28 mars 2027, 18h à Paris vaut 16h UTC.
  assert.equal(instantDuSaut(new Date('2027-03-28T10:00:00Z'), 'bascule').toISOString(), '2027-03-28T16:00:00.000Z');
  const base = horlogeReglable(m);
  const h = horlogeSautable(base);
  h.regler(new Date('2026-12-16T16:59:50Z'));
  base.avancer(5000);
  assert.equal(h.maintenant().toISOString(), '2026-12-16T16:59:55.000Z');
});
