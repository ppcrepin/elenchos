// Deviner (travail 2-5 ; public/ecrans/deviner.js), dans Chromium, avec un répondeur à la place du serveur : 2.1 aux
// deux tailles et dans les trois palettes ; l'ouverture de la manche au moment où l'écran la montre (R10) ; poser,
// retirer, un visage grisé ailleurs ; la carte « qui et pourquoi » et sa feuille 2.2 ; passer ; « Relire » ; Valider
// puis l'étape suivante ; deux cercles (5.8) et « Rien à deviner dans … aujourd'hui » ; le refus après 18h ; un geste qui
// ne part pas (N18), renvoyé une fois. Chaque écran passe les vérifications communes (rien ne déborde, le geste
// principal se voit, 44 px, un nom pour chaque bouton, aucun « % ») ; rien ne part ailleurs que vers le serveur ; les
// mots sont ceux de textes/ ; rien à l'écran ne dit qui a répondu ni si un choix est juste.

import assert from 'node:assert/strict';
import { after, describe, test } from 'node:test';
import type { Aujourdhui, CarteADeviner, EtapeDeviner, Etat, Visage } from '../../src/contrat.ts';
import {
  attendreEcran, enveloppe, erreur, fermerLesNavigateurs, lireFrise, ouvrirPage, verifierEcran, type Demande, type PageOuverte, type Taille,
  type Theme,
} from './harnais.ts';
import { verifierLaFeuilleModale, verifierSansFeuille } from './arbre-ax.ts';

after(fermerLesNavigateurs);

const ETAT: Etat = {
  session: 'compte', parcours: { etape: 'jeu' }, accordAJour: true, revelationAOuvrir: false, annonces: [], defi: null,
  voies: { apple: true, google: false, email: false }, message: { disponible: true },
};
const FAMILLE = { id: 'c-famille', nom: 'Famille' };
const AMIS = { id: 'c-amis', nom: 'Amis' };
const v = (id: string, pseudo: string, rond: string): Visage => ({ id, pseudo, rond });
const THOMAS = v('m-thomas', 'Thomas', 'T');
const HUGO = v('m-hugo', 'Hugo', 'H');
const PAUL = v('m-paul', 'Paul', 'P');
const INES = v('m-ines', 'Inès', 'I');
const RAISONS = [
  { rang: 1, texte: 'Aucun enfant ne devrait sauter le déjeuner.' }, { rang: 2, texte: 'Ça coûte trop cher.' },
  { rang: 3, texte: 'Les familles aisées n’en ont pas besoin.' }, { rang: 4, texte: 'Les communes doivent décider seules.' },
] as const;
const HIER = { id: 'T04', titre: 'Cantine gratuite en primaire', lignes: ['La cantine serait gratuite en primaire.', 'L’État paierait.', 'La mesure serait évaluée en trois ans.'] as const };

const cartes = (): CarteADeviner[] => [
  { id: 'k1', position: 2, raison: RAISONS[1], pose: null, pourquoi: null, passee: false },
  { id: 'k2', position: 3, raison: 'aucune', pose: null, pourquoi: null, passee: false },
  { id: 'k3', position: 5, raison: 'cachee', pose: null, pourquoi: null, passee: false },
];
const manche = (o: Partial<Extract<EtapeDeviner, { ouverte: true }>> = {}): Extract<EtapeDeviner, { ouverte: true }> => ({
  type: 'deviner', ouverte: true, cercle: FAMILLE, rang: 1, total: 1, texteHier: HIER, cartes: cartes(),
  proposes: [THOMAS, HUGO, INES, PAUL], raisonsHier: [...RAISONS], ...o,
});
const aujourdhui = (etape: EtapeDeviner | Aujourdhui['etape'], o: Partial<Aujourdhui> = {}): Aujourdhui => ({
  jour: 'jeudi', repere: { deviner: 'en_cours', repondre: 'a_venir', cercles: [] }, bandeau: null, arrivee: null, revoirRevelation: null,
  etape, ...o,
});
const fini = aujourdhui({ type: 'en_attendant', phraseDuJour: null, compteARebours: 'revelation', dejaJoue: [] },
  { repere: { deviner: 'fait', repondre: 'fait', cercles: [] } });

/** Un serveur joué par le test : il tient la manche, applique les gestes comme le serveur (un visage une fois ;
 *  changer de visage garde le « pourquoi », retirer ou passer l'efface), et note ce qu'il a reçu. */
function serveur(o: { avant: Aujourdhui; ouverte?: Extract<EtapeDeviner, { ouverte: true }>; apresValider?: Aujourdhui; geste?: (n: number, route: string) => { statut: number; corps: unknown } | null | undefined; etat?: Etat;
  /** La prochaine bascule du serveur (son jour de jeu), si le test la fait avancer. */ bascule?: () => string }) {
  const recus: { route: string; corps: unknown }[] = [];
  const env = <T,>(x: T) => enveloppe(x, o.bascule ? { bascule: o.bascule() } : {});
  let courant = o.avant;
  let n = 0;
  const m = (): Extract<EtapeDeviner, { ouverte: true }> => courant.etape as Extract<EtapeDeviner, { ouverte: true }>;
  const changer = (id: string, f: (k: CarteADeviner) => CarteADeviner) => {
    courant = { ...courant, etape: { ...m(), cartes: m().cartes.map((k) => (k.id === id ? f(k) : k)) } };
  };
  const repondre = (d: Demande) => {
    recus.push({ route: d.route, corps: d.corps });
    const c = (d.corps ?? {}) as Record<string, any>;
    if (d.route.startsWith('POST /api/deviner/')) {
      n += 1;
      const force = o.geste?.(n, d.route);
      if (force !== undefined) return force;
    }
    switch (d.route) {
      case 'GET /api/etat': return enveloppe(o.etat ?? ETAT);
      case 'GET /api/aujourdhui': return env(courant);
      case 'POST /api/deviner/ouvrir':
        courant = { ...courant, etape: o.ouverte ?? manche() };
        return env(courant);
      case 'POST /api/deviner/poser': {
        if (c.visage !== null && m().cartes.some((k) => k.id !== c.carte && k.pose === c.visage)) return erreur('visage_deja_pose', 409);
        changer(c.carte, (k) => ({ ...k, pose: c.visage, passee: false, pourquoi: c.visage === null ? null : k.pourquoi }));
        return enveloppe(courant);
      }
      case 'POST /api/deviner/pourquoi': changer(c.carte, (k) => ({ ...k, pourquoi: c.raison })); return enveloppe(courant);
      case 'POST /api/deviner/passer': changer(c.carte, (k) => ({ ...k, pose: null, pourquoi: null, passee: true })); return enveloppe(courant);
      case 'POST /api/deviner/valider':
        courant = o.apresValider ?? fini;
        return enveloppe(courant);
      case 'POST /api/geste': return enveloppe({ note: true });
      default: return erreur('introuvable', 404);
    }
  };
  return { repondre, recus, corpsDe: (route: string) => recus.filter((x) => x.route === route).map((x) => x.corps),
    /** Le serveur passe à un autre Aujourd'hui (un autre jour). */ remettre: (a: Aujourdhui) => { courant = a; } };
}

const texte = async (page: import('playwright-core').Page) => (await page.locator('#application').innerText()).replace(/\s+/g, ' ');
/** La garde après une feuille qui monte du bas : 0,6 s pendant lesquelles l'écran ignore les touchers (app.js ;
 *  deux-touchers-choisir-ux.md). Un test qui touche juste après en attend la fin. */
const apresLaFeuille = (page: import('playwright-core').Page) => page.waitForTimeout(650);
async function attendre(condition: () => Promise<boolean>, delaiMs = 5000): Promise<void> {
  const fin = Date.now() + delaiMs;
  while (!(await condition())) {
    if (Date.now() > fin) throw new Error('condition jamais remplie');
    await new Promise((r) => setTimeout(r, 50));
  }
}
const carteNo = (page: import('playwright-core').Page, id: string) => page.locator(`.guess[data-carte="${id}"]`);
const un = (x: string) => x.replace(/\s+/g, ' ').trim();
/** La rangée des réponses (D-114, point 2) : pour chaque réponse, ce qui est dessiné (la position, puis le rond), ce
 *  que VoiceOver lit, et laquelle est montrée. */
async function lireRangee(page: import('playwright-core').Page) {
  const pages = page.locator('nav.rangee > button.page');
  return {
    positions: (await pages.locator('.pos-page').allInnerTexts()).map(un),
    ronds: (await pages.locator('.rond-page').allInnerTexts()).map(un),
    lu: (await pages.evaluateAll((l) => l.map((e) => e.getAttribute('aria-label') ?? ''))).map(un),
    courante: await pages.evaluateAll((l) => l.findIndex((e) => e.getAttribute('aria-current') === 'step')),
  };
}
/** Aller à une réponse par la rangée. */
const allerA = async (page: import('playwright-core').Page, n: number) => {
  await page.locator('nav.rangee > button.page').nth(n - 1).click();
  await attendre(async () => (await lireRangee(page)).courante === n - 1);
};

describe('Deviner (2.1, 2.2, 5.8)', () => {
  for (const taille of ['iphone15', 'iphoneSE'] as Taille[]) {
    for (const theme of ['clair', 'sombre', 'soir'] as Theme[]) {
      test(`2.1, ${taille}, ${theme} : la manche s’ouvre en s’affichant ; une réponse par écran, la rangée, la règle, Valider sur la dernière`, async () => {
        const srv = serveur({ avant: aujourdhui({ type: 'deviner', ouverte: false, cercle: FAMILLE, rang: 1, total: 1 }) });
        const o = await ouvrirPage({ taille, theme, pont: { jeton: 'j'.repeat(43) }, api: srv.repondre });
        try {
          await attendreEcran(o.page, 'deviner');
          await o.page.waitForSelector('.guess');
          assert.deepEqual(srv.corpsDe('POST /api/deviner/ouvrir'), [{ cercle: FAMILLE.id }], 'une ouverture, une seule');
          assert.deepEqual(await verifierEcran(o.page), []);
          const tout = await texte(o.page);
          // Le cercle et le texte d'hier sur une ligne (seconde maquette, partie 1.5).
          assert.equal(un(await o.page.locator('section.ecran .corps > .hier > span').first().innerText()), 'Famille · Hier : Cantine gratuite en primaire');
          // La première réponse seule : sa position en tête, « Passer » à droite, la raison dessous, les visages ; la règle
          // dessous ; « Réponse suivante » en bas, pas encore « Valider ».
          for (const mot of ['Aujourd’hui · jeudi', 'Relire', 'À qui est cette réponse ?',
            'Un proche par réponse, chacun une fois. Si deux ont donné la même, l’un ou l’autre est juste.',
            '« Ça coûte trop cher. »', 'Thomas', 'Hugo', 'Inès', 'Paul', 'Passer', 'Réponse suivante']) {
            assert.ok(tout.includes(mot), `${mot} dans « ${tout} »`);
          }
          for (const mot of ['aucune des quatre raisons', 'raison cachée', 'Valider', 'Une fois validé']) assert.ok(!tout.includes(mot), `${mot} pas sur la première`);
          assert.equal(await o.page.locator('.guess').count(), 1, 'une réponse par écran');
          assert.deepEqual((await o.page.locator('.guess .tete-reponse > *').allInnerTexts()).map(un), ['Défavorable', 'Passer']);
          // VoiceOver lit la ligne entière sur la rangée des visages.
          assert.equal(un(await o.page.locator('.guess .faces').getAttribute('aria-label') ?? ''), 'Défavorable · « Ça coûte trop cher. »');
          // La rangée : la position de chaque réponse, dès la première (D-114, point 2), puis son numéro tant que rien
          // n'est posé ; la première est montrée.
          assert.deepEqual(await lireRangee(o.page), {
            positions: ['Défavorable', 'Neutre', 'Très favorable'], ronds: ['', '', ''],
            lu: ['Réponse 1 sur 3 : Défavorable, personne encore', 'Réponse 2 sur 3 : Neutre, personne encore', 'Réponse 3 sur 3 : Très favorable, personne encore'],
            courante: 0,
          });
          // La deuxième : « Neutre », sans citation ; la règle ne se répète pas.
          await o.page.getByRole('button', { name: 'Réponse suivante' }).click();
          await attendre(async () => (await lireRangee(o.page)).courante === 1);
          assert.deepEqual(await verifierEcran(o.page), []);
          const t2 = await texte(o.page);
          assert.ok(t2.includes('aucune des quatre raisons') && !t2.includes('Un proche par réponse'), t2);
          assert.equal(un(await o.page.locator('.guess .faces').getAttribute('aria-label') ?? ''), 'Neutre · aucune des quatre raisons');
          // La dernière : « qui et pourquoi », puis « Valider » et sa ligne.
          await o.page.getByRole('button', { name: 'Réponse suivante' }).click();
          await attendre(async () => (await lireRangee(o.page)).courante === 2);
          assert.deepEqual(await verifierEcran(o.page), []);
          const t3 = await texte(o.page);
          for (const mot of ['Très favorable', 'raison cachée', 'Valider', 'Une fois validé, tu ne peux plus changer.']) assert.ok(t3.includes(mot), `${mot} dans « ${t3} »`);
          assert.equal(await o.page.getByRole('button', { name: 'Réponse suivante' }).count(), 0);
          // Ni verdict, ni auteur, ni pause, ni réponse « inattendue » (maquette 2.1) : tout tombe à 18h.
          for (const mot of ['Tu connais ton monde', 'Ça alors', 'C’était', 'pause', 'inattendu']) assert.ok(!tout.includes(mot), mot);
          // La frise du jour (23 décembre 2026) : Deviner allumé, le verbe seul sous chaque rond, lue par VoiceOver en une
          // phrase ; jamais touchable. Depuis le 24 décembre (lot A), « 18h » dans le troisième rond, « Révélation » dessous.
          assert.deepEqual(await lireFrise(o.page), {
            stations: ['station en_cours', 'station a_venir', 'station soir'], ronds: ['1', '2', '18h'],
            lu: 'Ta journée. Deviner : en cours. Répondre : à venir. Révélation à 18h.',
          });
          assert.deepEqual(await o.page.locator('.frise .verbe').allInnerTexts(), ['Deviner', 'Répondre', 'Révélation']);
          assert.equal(await o.page.locator('.frise .objet').count(), 0);
          assert.equal(await o.page.locator('.frise :is(button, a, [tabindex])').count(), 0);
          // « Devine aussi pourquoi » attend un visage (D-038).
          assert.equal(await o.page.getByRole('button', { name: 'Devine aussi pourquoi' }).count(), 0);
          assert.deepEqual(o.refusees, []);
          assert.deepEqual(o.erreurs, []);
        } finally {
          await o.fermer();
        }
      });
    }
  }

  test('poser, retirer ; un visage posé se grise ailleurs ; la rangée le dit ; la carte « qui et pourquoi » et sa feuille ; passer ; Valider', async () => {
    const srv = serveur({ avant: aujourdhui(manche()) });
    const o = await ouvrirPage({ taille: 'iphoneSE', pont: { jeton: 'j'.repeat(43) }, api: srv.repondre });
    try {
      await attendreEcran(o.page, 'deviner');
      await carteNo(o.page, 'k1').getByRole('button', { name: 'Hugo' }).click();
      await attendre(async () => (await carteNo(o.page, 'k1').getByRole('button', { name: 'Hugo' }).getAttribute('aria-pressed')) === 'true');
      assert.deepEqual(srv.corpsDe('POST /api/deviner/poser'), [{ carte: 'k1', visage: HUGO.id }]);
      // La rangée : la position, puis l'initiale du proche posé ; VoiceOver lit « Réponse 1 sur 3 : Défavorable, Hugo ».
      const r1 = await lireRangee(o.page);
      assert.deepEqual([r1.positions, r1.ronds, r1.lu[0]], [['Défavorable', 'Neutre', 'Très favorable'], ['H', '', ''], 'Réponse 1 sur 3 : Défavorable, Hugo']);
      // Poser ne change pas de réponse : « Réponse suivante » y mène.
      assert.equal(r1.courante, 0);
      await o.page.getByRole('button', { name: 'Réponse suivante' }).click();
      await attendre(async () => (await lireRangee(o.page)).courante === 1);
      assert.equal(await carteNo(o.page, 'k2').getByRole('button', { name: 'Hugo' }).getAttribute('aria-disabled'), 'true', 'une personne par réponse');
      // Le retoucher le retire : la rangée ramène à la première.
      await allerA(o.page, 1);
      await carteNo(o.page, 'k1').getByRole('button', { name: 'Hugo' }).click();
      await attendre(async () => (await carteNo(o.page, 'k1').getByRole('button', { name: 'Hugo' }).getAttribute('aria-pressed')) === 'false');
      assert.deepEqual(srv.corpsDe('POST /api/deviner/poser').at(-1), { carte: 'k1', visage: null });
      assert.deepEqual((await lireRangee(o.page)).ronds, ['', '', '']);
      // La carte cachée : un visage, puis « Devine aussi pourquoi » et la feuille 2.2.
      await allerA(o.page, 3);
      await carteNo(o.page, 'k3').getByRole('button', { name: 'Paul' }).click();
      await o.page.getByRole('button', { name: 'Devine aussi pourquoi' }).click();
      await o.page.waitForSelector('.feuille');
      assert.deepEqual(await verifierEcran(o.page), []);
      // Feuille ouverte : seuls la feuille et son voile se lisent, le reste de l'écran est inerte (revue de code du
      // quatrième tour du lot A, constat 3) ; partie, plus rien d'inerte.
      assert.deepEqual(await verifierLaFeuilleModale(o.page, { nom: 'Pourquoi, d’après toi ?', voile: 'Fermer' }),
        ['Fermer', ...RAISONS.map((r) => `« ${r.texte} »`), 'Choisir']);
      assert.equal((await o.page.locator('.feuille h2').innerText()).replace(/\s+/g, ' '), 'Pourquoi, d’après toi ?');
      assert.deepEqual((await o.page.locator('.feuille .opt').allInnerTexts()).map((x) => x.replace(/\s+/g, ' ')), RAISONS.map((r) => `« ${r.texte} »`));
      assert.equal(await o.page.getByRole('button', { name: 'Choisir' }).getAttribute('aria-disabled'), 'true');
      await o.page.locator('.feuille .opt').nth(0).click();
      await o.page.getByRole('button', { name: 'Choisir' }).click();
      await attendre(async () => (await o.page.locator('.feuille').count()) === 0);
      await verifierSansFeuille(o.page, 'Le Cercle');
      assert.deepEqual(srv.corpsDe('POST /api/deviner/pourquoi'), [{ carte: 'k3', raison: 1 }]);
      await attendre(async () => (await texte(o.page)).includes('Ta devinette : « Aucun enfant ne devrait sauter le déjeuner. »'));
      // La devinette sur une ligne, et « Changer », qui rouvre la feuille avec la raison choisie.
      assert.deepEqual((await o.page.locator('.guess .why-ligne > *').allInnerTexts()).map(un), ['Ta devinette : « Aucun enfant ne devrait sauter le déjeuner. »', 'Changer']);
      assert.equal(await o.page.getByRole('button', { name: 'Devine aussi pourquoi' }).count(), 0);
      await apresLaFeuille(o.page);
      await o.page.locator('.guess .why-ligne > .link').click();
      await o.page.waitForSelector('.feuille');
      assert.equal(await o.page.locator('.feuille .opt').nth(0).getAttribute('aria-pressed'), 'true');
      await o.page.locator('.voile').click({ position: { x: 20, y: 20 } });
      await attendre(async () => (await o.page.locator('.feuille').count()) === 0);
      await apresLaFeuille(o.page);
      // Passer la deuxième carte : l'écran reste sur elle, « Passée » prend la place de « Passer », la rangée dit « – »
      // (passer-reste-sur-la-carte-ux.md).
      await allerA(o.page, 2);
      await carteNo(o.page, 'k2').getByRole('button', { name: 'Passer' }).click();
      await attendre(async () => (await lireRangee(o.page)).ronds[1] === '–');
      assert.equal((await lireRangee(o.page)).courante, 1);
      assert.deepEqual((await lireRangee(o.page)).lu, ['Réponse 1 sur 3 : Défavorable, personne encore', 'Réponse 2 sur 3 : Neutre, passée', 'Réponse 3 sur 3 : Très favorable, Paul']);
      assert.ok((await carteNo(o.page, 'k2').getAttribute('class'))?.includes('passee'));
      assert.ok((await carteNo(o.page, 'k2').innerText()).includes('Passée'));
      assert.deepEqual(await verifierEcran(o.page), []);
      // Valider, sur la dernière : l'étape suivante (ici, En attendant), l'état relu.
      await allerA(o.page, 3);
      await o.page.getByRole('button', { name: 'Valider' }).click();
      await attendre(async () => (await o.page.locator('section.ecran[data-ecran="deviner"]').count()) === 0);
      assert.deepEqual(srv.corpsDe('POST /api/deviner/valider'), [{ cercle: FAMILLE.id }]);
      assert.ok(srv.recus.filter((x) => x.route === 'GET /api/aujourdhui').length >= 2, 'Aujourd’hui relu après la dernière manche');
      assert.deepEqual(o.refusees, []);
      assert.deepEqual(o.erreurs, []);
    } finally {
      await o.fermer();
    }
  });

  // « Tu as rejoint {nom}. » attend Répondre ou l'attente (lotA-revue-reponses-ux.md, 2 c) : sur Deviner, ni affiché ni
  // noté vu ; le serveur le redonne, Répondre l'affiche et le note.
  test('« Tu as rejoint Amis. » ne s’affiche pas sur Deviner, n’y est pas noté vu ; Répondre l’affiche et le note', async () => {
    const TEXTE_DU_JOUR = { id: 'T05', titre: 'Des bancs dans chaque parc', lignes: ['Une ligne.', 'Une autre.', 'Une dernière.'] as const,
      raisons: RAISONS.map((r) => ({ ...r })) };
    const repondreEnsuite = aujourdhui({ type: 'repondre', rienADeviner: null, texte: TEXTE_DU_JOUR }, { arrivee: { cercle: AMIS } });
    const srv = serveur({ avant: aujourdhui(manche(), { arrivee: { cercle: AMIS } }), apresValider: repondreEnsuite });
    const o = await ouvrirPage({ pont: { jeton: 'j'.repeat(43) }, api: srv.repondre });
    try {
      await attendreEcran(o.page, 'deviner');
      await o.page.waitForSelector('.guess');
      await o.page.waitForTimeout(200);
      assert.ok(!(await texte(o.page)).includes('Tu as rejoint'), 'pas sur Deviner');
      assert.deepEqual(srv.corpsDe('POST /api/vu'), [], 'pas noté vu');
      await allerA(o.page, 3);
      await o.page.getByRole('button', { name: 'Valider' }).click();
      await attendreEcran(o.page, 'repondre');
      await attendre(async () => (await texte(o.page)).includes('Tu as rejoint Amis.'));
      await attendre(async () => srv.corpsDe('POST /api/vu').length === 1);
      assert.deepEqual(srv.corpsDe('POST /api/vu'), [{ objet: 'arrivee', cercle: AMIS.id }]);
    } finally {
      await o.fermer();
    }
  });

  // Une passe se reprend jusqu'à « Valider » (règle 9 ; garde-passer-game-design.md, point 1).
  test('passer, puis poser un visage sur la carte passée : elle est reprise, et part devinée à « Valider »', async () => {
    const srv = serveur({ avant: aujourdhui(manche()) });
    const o = await ouvrirPage({ pont: { jeton: 'j'.repeat(43) }, api: srv.repondre });
    try {
      await attendreEcran(o.page, 'deviner');
      await carteNo(o.page, 'k1').getByRole('button', { name: 'Passer' }).click();
      await attendre(async () => (await lireRangee(o.page)).ronds[0] === '–');
      assert.equal((await lireRangee(o.page)).courante, 0, 'l’écran reste sur la réponse passée');
      assert.ok((await carteNo(o.page, 'k1').getAttribute('class'))?.includes('passee'));
      // Les visages d'une carte passée se touchent.
      await carteNo(o.page, 'k1').getByRole('button', { name: 'Hugo' }).click();
      await attendre(async () => (await lireRangee(o.page)).ronds[0] === 'H');
      assert.ok(!(await carteNo(o.page, 'k1').getAttribute('class'))?.includes('passee'), 'la carte n’est plus passée');
      assert.ok(!(await carteNo(o.page, 'k1').innerText()).includes('Passée'));
      assert.equal(await carteNo(o.page, 'k1').getByRole('button', { name: 'Passer' }).count(), 1, '« Passer » revient');
      assert.equal((await lireRangee(o.page)).lu[0], 'Réponse 1 sur 3 : Défavorable, Hugo');
      await allerA(o.page, 3);
      await o.page.getByRole('button', { name: 'Valider' }).click();
      await attendre(async () => srv.corpsDe('POST /api/deviner/valider').length === 1);
      assert.deepEqual(srv.corpsDe('POST /api/deviner/passer'), [{ carte: 'k1' }]);
      assert.deepEqual(srv.corpsDe('POST /api/deviner/poser'), [{ carte: 'k1', visage: HUGO.id }]);
    } finally {
      await o.fermer();
    }
  });

  test('« Relire » montre le texte d’hier dans une feuille, qui se referme', async () => {
    const srv = serveur({ avant: aujourdhui(manche()) });
    const o = await ouvrirPage({ pont: { jeton: 'j'.repeat(43) }, api: srv.repondre });
    try {
      await attendreEcran(o.page, 'deviner');
      await o.page.getByRole('button', { name: 'Relire' }).click();
      await o.page.waitForSelector('.feuille');
      const f = (await o.page.locator('.feuille').textContent() ?? '').replace(/\s+/g, ' ');
      for (const mot of ['Cantine gratuite en primaire', 'La cantine serait gratuite en primaire.', 'Une vraie proposition']) assert.ok(f.includes(mot), mot);
      // Feuille ouverte : seuls la feuille et son voile se lisent, le reste de l'écran est inerte (revue de code du
      // quatrième tour du lot A, constat 3) ; partie, plus rien d'inerte.
      assert.deepEqual(await verifierLaFeuilleModale(o.page, { nom: 'Cantine gratuite en primaire', voile: 'Fermer' }), ['Fermer']);
      await o.page.locator('.voile').click();
      await attendre(async () => (await o.page.locator('.feuille').count()) === 0);
      await verifierSansFeuille(o.page, 'Le Cercle');
    } finally {
      await o.fermer();
    }
  });

  test('5.8 : deux cercles ; « Amis · 2 sur 2 », la ligne des cercles ; une manche vidée par R8 se dit', async () => {
    const deux = aujourdhui(manche({ cercle: AMIS, rang: 2, total: 2, proposes: [v('m-lea', 'Léa', 'L'), v('m-sam', 'Sam', 'S')],
      cartes: cartes().slice(1) }), {
      repere: { deviner: 'en_cours', repondre: 'a_venir', cercles: [{ nom: 'Famille', etat: 'fait' }, { nom: 'Amis', etat: 'en_cours' }, { nom: 'Club', etat: 'rien' }] },
    });
    const srv = serveur({ avant: deux });
    const o = await ouvrirPage({ taille: 'iphoneSE', pont: { jeton: 'j'.repeat(43) }, api: srv.repondre });
    try {
      await attendreEcran(o.page, 'deviner');
      const tout = await texte(o.page);
      assert.equal(un(await o.page.locator('section.ecran .corps > .hier > span').first().innerText()), 'Amis · 2 sur 2 · Hier : Cantine gratuite en primaire');
      for (const mot of ['Rien à deviner dans Club aujourd’hui.', 'Léa', 'Sam']) assert.ok(tout.includes(mot), `${mot} dans « ${tout} »`);
      // La ligne des cercles reste sous la frise, hors de son image (revue de code du 23 décembre 2026, constat 7) ; sur
      // Deviner, elle ne se montre plus depuis le 24 décembre : « Amis · 2 sur 2 » le dit (seconde maquette, 1.5).
      assert.equal(await o.page.locator('.frise > .steps').count(), 1);
      assert.equal(await o.page.locator('.frise [role="img"] .steps').count(), 0);
      assert.equal(await o.page.evaluate("getComputedStyle(document.querySelector('.frise > .steps')).display"), 'none');
      assert.ok(!tout.includes('Famille ✓'), tout);
      // Deux réponses dans cette manche : la rangée en a deux.
      assert.deepEqual((await lireRangee(o.page)).positions, ['Neutre', 'Très favorable']);
      assert.deepEqual(await verifierEcran(o.page), []);
    } finally {
      await o.fermer();
    }
  });

  test('le refus après 18h : « La manche s’est fermée à 18h, telle qu’elle était. », puis « Continuer » relit l’état', async () => {
    const srv = serveur({ avant: aujourdhui(manche()), geste: (_n, route) => (route === 'POST /api/deviner/poser' ? erreur('manche_fermee', 409) : undefined) });
    const o = await ouvrirPage({ pont: { jeton: 'j'.repeat(43) }, api: srv.repondre });
    try {
      await attendreEcran(o.page, 'deviner');
      const etats = srv.recus.filter((x) => x.route === 'GET /api/etat').length;
      await carteNo(o.page, 'k1').getByRole('button', { name: 'Thomas' }).click();
      await attendreEcran(o.page, 'manche_fermee');
      assert.equal((await o.page.locator('#application h1').innerText()).replace(/\s+/g, ' '), 'La manche s’est fermée à 18h, telle qu’elle était.');
      assert.deepEqual(await verifierEcran(o.page), []);
      await o.page.getByRole('button', { name: 'Continuer' }).click();
      await attendre(async () => srv.recus.filter((x) => x.route === 'GET /api/etat').length > etats);
    } finally {
      await o.fermer();
    }
  });

  test('un geste qui ne part pas (N18) : « Pas encore envoyé », puis renvoyé une fois, tel quel, au retour du réseau', async () => {
    const srv = serveur({ avant: aujourdhui(manche()), geste: (n) => (n === 1 ? null : undefined) });
    const o = await ouvrirPage({ pont: { jeton: 'j'.repeat(43) }, api: srv.repondre });
    try {
      await attendreEcran(o.page, 'deviner');
      await carteNo(o.page, 'k1').getByRole('button', { name: 'Inès' }).click();
      await attendre(async () => (await texte(o.page)).includes('Pas encore envoyé'));
      await o.page.evaluate("window.dispatchEvent(new Event('online'))");
      await attendre(async () => (await carteNo(o.page, 'k1').getByRole('button', { name: 'Inès' }).getAttribute('aria-pressed')) === 'true');
      assert.deepEqual(srv.corpsDe('POST /api/deviner/poser'), [{ carte: 'k1', visage: INES.id }, { carte: 'k1', visage: INES.id }]);
      assert.ok(!(await texte(o.page)).includes('Pas encore envoyé'));
    } finally {
      await o.fermer();
    }
  });

  test('le renvoi échoue aussi : « Pas encore envoyé. Réessaie quand le réseau revient. », et la manche se touche de nouveau', async () => {
    const srv = serveur({ avant: aujourdhui(manche()), geste: (n) => (n <= 2 ? null : undefined) });
    const o = await ouvrirPage({ pont: { jeton: 'j'.repeat(43) }, api: srv.repondre });
    try {
      await attendreEcran(o.page, 'deviner');
      await carteNo(o.page, 'k1').getByRole('button', { name: 'Inès' }).click();
      await attendre(async () => (await texte(o.page)).includes('Pas encore envoyé. Garde Elenchos ouvert : il réessaie.'));
      // Jusqu'au renvoi, la manche est figée : un toucher ne part pas.
      await carteNo(o.page, 'k1').getByRole('button', { name: 'Inès' }).click();
      assert.equal(srv.corpsDe('POST /api/deviner/poser').length, 1);
      await o.page.evaluate("window.dispatchEvent(new Event('online'))");
      await attendre(async () => (await texte(o.page)).includes('Pas encore envoyé. Réessaie quand le réseau revient.'));
      assert.ok(!(await texte(o.page)).includes('il réessaie'), 'plus de promesse d’un renvoi');
      assert.deepEqual(await verifierEcran(o.page), []);
      assert.equal(srv.corpsDe('POST /api/deviner/poser').length, 2);
      await carteNo(o.page, 'k1').getByRole('button', { name: 'Inès' }).click();
      await attendre(async () => (await carteNo(o.page, 'k1').getByRole('button', { name: 'Inès' }).getAttribute('aria-pressed')) === 'true');
      assert.equal(srv.corpsDe('POST /api/deviner/poser').length, 3);
      assert.ok(!(await texte(o.page)).includes('Pas encore envoyé'));
    } finally {
      await o.fermer();
    }
  });
});

describe('l’ouverture de la manche : par jour du serveur, et de nouveau après un échec (revue des tours 2 et 3, constat 1)', () => {
  const FERMEE = aujourdhui({ type: 'deviner', ouverte: false, cercle: FAMILLE, rang: 1, total: 1 });
  const ligne = async (page: import('playwright-core').Page) => page.evaluate(`document.querySelector('section.ecran .avis-ligne')?.textContent ?? ''`) as Promise<string>;

  test('coupée, puis son renvoi coupé : « Réessaie quand le réseau revient. », rien ne repart seul ; le réseau revenu, elle repart et la manche s’ouvre', async () => {
    let coupe = true;
    const srv = serveur({ avant: FERMEE });
    const ouvertures = () => srv.recus.filter((x) => x.route === 'POST /api/deviner/ouvrir').length;
    // L'ouverture ne répond pas ; dès qu'elle est partie, plus rien ne répond (le réseau coupé), jusqu'à `coupe = false`.
    const api = (d: Demande) => {
      if (coupe && (d.route === 'POST /api/deviner/ouvrir' || ouvertures() > 0)) { srv.recus.push({ route: d.route, corps: d.corps }); return null; }
      return srv.repondre(d);
    };
    const o = await ouvrirPage({ pont: { jeton: 'j'.repeat(43) }, api });
    try {
      await attendreEcran(o.page, 'deviner');
      await attendre(async () => ouvertures() === 1 && (await ligne(o.page)).startsWith('Pas encore envoyé. Garde'));
      // Le renvoi, au retour annoncé du réseau, qui ne répond toujours pas ; Aujourd'hui non plus.
      await o.page.evaluate(`window.dispatchEvent(new Event('online'))`);
      await attendre(async () => ouvertures() === 2 && (await ligne(o.page)) === 'Pas encore envoyé. Réessaie quand le réseau revient.');
      // Ni le redessin, ni un retour au premier plan sans réseau ne la renvoient : pas de boucle.
      await o.page.evaluate(`globalThis.__fauxPont.emettre('App', 'resume', {})`);
      await o.page.waitForTimeout(600);
      assert.equal(ouvertures(), 2);
      // Le réseau revenu : Aujourd'hui rechargé, l'ouverture repart, la manche s'ouvre.
      coupe = false;
      await o.page.evaluate(`window.dispatchEvent(new Event('online'))`);
      await o.page.locator('section.ecran .guess').first().waitFor({ timeout: 5000 });
      assert.equal(ouvertures(), 3);
      assert.equal(await ligne(o.page), '');
    } finally {
      await o.fermer();
    }
  });

  test('refusée (`etape_incorrecte`), Aujourd’hui relu la présentant encore : rien ne repart au redessin ; elle repart, une fois, à chaque chargement suivant, et la manche s’ouvre', async () => {
    // Le serveur refuse les deux premières ouvertures, et Aujourd'hui relu présente toujours la même manche, pas encore
    // ouverte : une étape qui a changé, puis est revenue, entre deux lectures (premières secondes après 18h).
    const srv = serveur({ avant: FERMEE, geste: (n, route) => (route === 'POST /api/deviner/ouvrir' && n <= 2 ? erreur('etape_incorrecte', 409) : undefined) });
    const ouvertures = () => srv.corpsDe('POST /api/deviner/ouvrir').length;
    const aujourdhuis = () => srv.corpsDe('GET /api/aujourdhui').length;
    const o = await ouvrirPage({ pont: { jeton: 'j'.repeat(43) }, api: srv.repondre });
    try {
      await attendreEcran(o.page, 'deviner');
      const avant = await texte(o.page);
      // Le refus fait relire l'état et Aujourd'hui, une fois ; ni cette relecture ni le redessin ne la renvoient : pas
      // de boucle. L'écran ne change pas : aucun mot, aucun bouton.
      await attendre(async () => ouvertures() === 1 && aujourdhuis() >= 2);
      await o.page.waitForTimeout(600);
      assert.equal(ouvertures(), 1);
      assert.equal(aujourdhuis(), 2);
      assert.equal(await ligne(o.page), '');
      assert.equal(await texte(o.page), avant);
      // Le retour au premier plan recharge Aujourd'hui : elle repart, une fois ; refusée de nouveau, elle attend le
      // chargement suivant.
      await o.page.evaluate(`globalThis.__fauxPont.emettre('App', 'resume', {})`);
      await attendre(async () => aujourdhuis() >= 3);
      await attendre(async () => ouvertures() === 2);
      await o.page.waitForTimeout(600);
      assert.equal(ouvertures(), 2);
      assert.equal(await ligne(o.page), '');
      assert.equal(await texte(o.page), avant);
      // Au chargement suivant, le serveur l'accepte : la manche s'ouvre.
      await o.page.evaluate(`globalThis.__fauxPont.emettre('App', 'resume', {})`);
      await o.page.locator('section.ecran .guess').first().waitFor({ timeout: 5000 });
      assert.equal(ouvertures(), 3);
      assert.deepEqual(srv.corpsDe('POST /api/deviner/ouvrir'), [{ cercle: FAMILLE.id }, { cercle: FAMILLE.id }, { cercle: FAMILLE.id }]);
      assert.deepEqual(o.erreurs, []);
    } finally {
      await o.fermer();
    }
  });

  test('refusée (`etape_incorrecte`), Aujourd’hui relu passé à autre chose, puis la manche revient, pas encore ouverte : elle repart', async () => {
    // L'étape change entre la lecture et l'ouverture (En attendant), puis revient à la même manche, au chargement suivant.
    let rendre = (_a: Aujourdhui) => {};
    const srv = serveur({ avant: FERMEE, geste: (n, route) => {
      if (route !== 'POST /api/deviner/ouvrir' || n > 1) return undefined;
      rendre(fini);
      return erreur('etape_incorrecte', 409);
    } });
    rendre = srv.remettre;
    const ouvertures = () => srv.corpsDe('POST /api/deviner/ouvrir').length;
    const o = await ouvrirPage({ pont: { jeton: 'j'.repeat(43) }, api: srv.repondre });
    try {
      await attendreEcran(o.page, 'en_attendant');
      assert.equal(ouvertures(), 1);
      srv.remettre(FERMEE);
      await o.page.evaluate(`globalThis.__fauxPont.emettre('App', 'resume', {})`);
      await o.page.locator('section.ecran .guess').first().waitFor({ timeout: 5000 });
      assert.equal(ouvertures(), 2);
      assert.deepEqual(o.erreurs, []);
    } finally {
      await o.fermer();
    }
  });

  test('Famille refusée, Amis ouverte et validée ; la réponse de « Valider » présente Famille, pas encore ouverte : elle s’ouvre sans rechargement', async () => {
    // Seconde revue de code, constat 1 : l'Aujourd'hui rendu par un geste réussi compte comme un chargement neuf.
    const A = aujourdhui({ type: 'deviner', ouverte: false, cercle: FAMILLE, rang: 1, total: 2 });
    const B = aujourdhui({ type: 'deviner', ouverte: false, cercle: AMIS, rang: 1, total: 1 });
    let rendre = (_a: Aujourdhui) => {};
    let ouverteA: Aujourdhui | null = null;
    const srv = serveur({ avant: A, ouverte: manche({ cercle: AMIS }), apresValider: A, geste: (n, route) => {
      if (route !== 'POST /api/deviner/ouvrir') return undefined;
      if (n === 1) { rendre(B); return erreur('etape_incorrecte', 409); }
      if (n === 2) return undefined;
      ouverteA = aujourdhui(manche({ cercle: FAMILLE, rang: 1, total: 2 }));
      rendre(ouverteA);
      return enveloppe(ouverteA);
    } });
    rendre = srv.remettre;
    const cercles = () => srv.corpsDe('POST /api/deviner/ouvrir').map((c) => (c as { cercle: string }).cercle);
    const aujourdhuis = () => srv.corpsDe('GET /api/aujourdhui').length;
    const o = await ouvrirPage({ pont: { jeton: 'j'.repeat(43) }, api: srv.repondre });
    try {
      // Famille refusée ; Amis présentée, s'ouvre ; le joueur la joue jusqu'à « Valider ».
      await o.page.locator('section.ecran .guess').first().waitFor({ timeout: 5000 });
      assert.deepEqual(cercles(), [FAMILLE.id, AMIS.id]);
      for (let i = 1; i <= 2; i += 1) {
        await o.page.getByRole('button', { name: 'Réponse suivante' }).click();
        await attendre(async () => (await lireRangee(o.page)).courante === i);
      }
      const valider = o.page.getByRole('button', { name: 'Valider' });
      await attendre(async () => (await valider.getAttribute('aria-disabled')) === null);
      const lectures = aujourdhuis();
      await valider.click();
      // La réponse de « Valider » présente Famille, pas encore ouverte : elle s'ouvre, sans nouvelle lecture d'Aujourd'hui.
      await attendre(async () => cercles().length === 3);
      assert.deepEqual(cercles(), [FAMILLE.id, AMIS.id, FAMILLE.id]);
      await o.page.locator('section.ecran .guess').first().waitFor({ timeout: 5000 });
      assert.equal(await o.page.locator('section.ecran .hier-cercle').innerText(), FAMILLE.nom);
      await o.page.waitForTimeout(600);
      assert.equal(cercles().length, 3);
      assert.equal(aujourdhuis(), lectures);
      assert.deepEqual(o.erreurs, []);
    } finally {
      await o.fermer();
    }
  });

  test('la même, puis Famille refusée de nouveau (`trop_de_demandes`) après « Valider » : pas de boucle ; elle repart au chargement suivant', async () => {
    // Le frein porte l'heure du dernier Aujourd'hui reçu, chargé ou rendu par un geste : sans cela, l'Aujourd'hui de
    // « Valider », plus récent que le frein, relancerait l'ouverture après chaque refus, sans fin.
    const A = aujourdhui({ type: 'deviner', ouverte: false, cercle: FAMILLE, rang: 1, total: 2 });
    const B = aujourdhui({ type: 'deviner', ouverte: false, cercle: AMIS, rang: 1, total: 1 });
    let rendre = (_a: Aujourdhui) => {};
    const srv = serveur({ avant: A, ouverte: manche({ cercle: AMIS }), apresValider: A, geste: (n, route) => {
      if (route !== 'POST /api/deviner/ouvrir') return undefined;
      if (n === 1) { rendre(B); return erreur('etape_incorrecte', 409); }
      if (n === 2) return undefined;
      if (n === 4) return erreur('trop_de_demandes', 429);
      const ouverteA = aujourdhui(manche({ cercle: FAMILLE, rang: 1, total: 2 }));
      rendre(ouverteA);
      return enveloppe(ouverteA);
    } });
    rendre = srv.remettre;
    const cercles = () => srv.corpsDe('POST /api/deviner/ouvrir').map((c) => (c as { cercle: string }).cercle);
    const o = await ouvrirPage({ pont: { jeton: 'j'.repeat(43) }, api: srv.repondre });
    try {
      await o.page.locator('section.ecran .guess').first().waitFor({ timeout: 5000 });
      for (let i = 1; i <= 2; i += 1) {
        await o.page.getByRole('button', { name: 'Réponse suivante' }).click();
        await attendre(async () => (await lireRangee(o.page)).courante === i);
      }
      const valider = o.page.getByRole('button', { name: 'Valider' });
      await attendre(async () => (await valider.getAttribute('aria-disabled')) === null);
      await valider.click();
      await attendre(async () => cercles().length === 3 && (await ligne(o.page)) !== '');
      await o.page.waitForTimeout(800);
      assert.deepEqual(cercles(), [FAMILLE.id, AMIS.id, FAMILLE.id]);
      // Un retour au premier plan : elle repart, une fois, et s'ouvre.
      await o.page.evaluate(`globalThis.__fauxPont.emettre('App', 'resume', {})`);
      await o.page.locator('section.ecran .hier-cercle', { hasText: FAMILLE.nom }).waitFor({ timeout: 5000 });
      assert.deepEqual(cercles(), [FAMILLE.id, AMIS.id, FAMILLE.id, FAMILLE.id]);
      assert.deepEqual(o.erreurs, []);
    } finally {
      await o.fermer();
    }
  });

  test('deux cercles refusés tour à tour (`etape_incorrecte`) : un refus ne lève pas le frein de l’autre ; une ouverture par chargement, puis la manche s’ouvre', async () => {
    // À chaque refus, le serveur passe à l'autre cercle : Famille, puis Amis, puis Famille… (revue de code, constat 5).
    const A = aujourdhui({ type: 'deviner', ouverte: false, cercle: FAMILLE, rang: 1, total: 1 });
    const B = aujourdhui({ type: 'deviner', ouverte: false, cercle: AMIS, rang: 1, total: 1 });
    let surA = true;
    let rendre = (_a: Aujourdhui) => {};
    const srv = serveur({ avant: A, ouverte: manche({ cercle: AMIS }), geste: (n, route) => {
      if (route !== 'POST /api/deviner/ouvrir' || n > 3) return undefined;
      surA = !surA;
      rendre(surA ? A : B);
      return erreur('etape_incorrecte', 409);
    } });
    rendre = srv.remettre;
    const cercles = () => srv.corpsDe('POST /api/deviner/ouvrir').map((c) => (c as { cercle: string }).cercle);
    const aujourdhuis = () => srv.corpsDe('GET /api/aujourdhui').length;
    const o = await ouvrirPage({ pont: { jeton: 'j'.repeat(43) }, api: srv.repondre });
    try {
      // Famille refusée, Amis présenté : Amis, jamais essayé, part ; refusé, Famille revient, freinée : rien ne repart.
      await attendre(async () => cercles().length === 2 && aujourdhuis() >= 3);
      await o.page.waitForTimeout(600);
      assert.deepEqual(cercles(), [FAMILLE.id, AMIS.id]);
      // Un retour au premier plan : Famille repart, une fois ; refusée, Amis revient, freiné à son tour.
      await o.page.evaluate(`globalThis.__fauxPont.emettre('App', 'resume', {})`);
      await attendre(async () => cercles().length === 3);
      await o.page.waitForTimeout(600);
      assert.deepEqual(cercles(), [FAMILLE.id, AMIS.id, FAMILLE.id]);
      // Le suivant : Amis repart, le serveur l'accepte, la manche s'ouvre.
      await o.page.evaluate(`globalThis.__fauxPont.emettre('App', 'resume', {})`);
      await o.page.locator('section.ecran .guess').first().waitFor({ timeout: 5000 });
      assert.deepEqual(cercles(), [FAMILLE.id, AMIS.id, FAMILLE.id, AMIS.id]);
      assert.deepEqual(o.erreurs, []);
    } finally {
      await o.fermer();
    }
  });

  test('la session change pendant la relecture d’un refus : l’échec de l’ancienne ne touche pas l’ouverture de la nouvelle', async () => {
    // Le refus fait relire ; pendant que la relecture d'Aujourd'hui est en route, Deviner oublie la session, comme le fait
    // `oublierLaSession` (ecrans.js). L'ouverture de la nouvelle session part, sans réponse : sa marque doit tenir, et un
    // retour au premier plan ne la renvoie pas avant son unique renvoi (revue de code, constat 8 : sans la garde de
    // session, l'échec de l'ancienne retirait cette marque, et une deuxième ouverture partait).
    const srv = serveur({ avant: FERMEE, geste: (n, route) => (route === 'POST /api/deviner/ouvrir' && n === 1 ? erreur('etape_incorrecte', 409) : undefined) });
    const ouvertures = () => srv.corpsDe('POST /api/deviner/ouvrir').length;
    const aujourdhuis = () => srv.corpsDe('GET /api/aujourdhui').length;
    let page: import('playwright-core').Page | null = null;
    let lacher = () => {};
    const retenue = new Promise<void>((r) => { lacher = r; });
    // La relecture du refus : la première lecture d'Aujourd'hui demandée après la réponse au refus, quel que soit le
    // nombre de lectures du démarrage (seconde revue, constat 8).
    let refusRendu = false;
    let oublie = false;
    const api = async (d: Demande) => {
      const ouverture = d.route === 'POST /api/deviner/ouvrir';
      // Les ouvertures de la nouvelle session ne répondent pas, et le serveur ne les applique pas : la manche reste à
      // ouvrir.
      if (ouverture && ouvertures() > 0) { srv.recus.push({ route: d.route, corps: d.corps }); return null; }
      const r = srv.repondre(d);
      if (ouverture) { await retenue; refusRendu = true; return r; }
      if (d.route === 'GET /api/aujourdhui' && refusRendu && !oublie && page !== null) {
        oublie = true;
        await page.evaluate(`import(new URL('ecrans/deviner.js', location.href).href).then((m) => { m.oublierDeviner(); })`);
      }
      return r;
    };
    const o = await ouvrirPage({ pont: { jeton: 'j'.repeat(43) }, api });
    page = o.page;
    try {
      await attendre(async () => ouvertures() === 1);
      lacher();
      await attendre(async () => ouvertures() === 2 && (await ligne(o.page)).startsWith('Pas encore envoyé. Garde'));
      assert.equal(oublie, true);
      const avant = aujourdhuis();
      await o.page.evaluate(`globalThis.__fauxPont.emettre('App', 'resume', {})`);
      await attendre(async () => aujourdhuis() > avant);
      await o.page.waitForTimeout(600);
      assert.equal(ouvertures(), 2);
      // La seule erreur de la console : l'ouverture coupée, voulue.
      assert.deepEqual(o.erreurs.filter((x) => !x.includes('ERR_CONNECTION_FAILED')), []);
    } finally {
      await o.fermer();
    }
  });

  test('refusée, Aujourd’hui relu la présentant encore : Répondre ne s’atteint qu’à travers Deviner ; un aller-retour d’onglet relance l’ouverture, Valider mène à Répondre, et la réponse du jour part', async (t) => {
    // Tant qu'une manche reste à deviner, l'étape d'Aujourd'hui est Deviner (aujourdhui.ts, `assemblerAujourdhui`) :
    // Répondre ne vient qu'après « Valider » (ouverture-refusee-cote-serveur.md, « Un effet plus grave »).
    const TEXTE = {
      id: 'T05', titre: 'Caméras intelligentes dans les gares',
      lignes: ['Les caméras des gares pourraient repérer seules un bagage abandonné.', 'Un agent vérifierait chaque alerte.', 'L’essai durerait deux ans.'],
      raisons: [
        { rang: 1, texte: 'Une alerte plus rapide peut éviter un drame.' }, { rang: 2, texte: 'Les agents ne peuvent pas tout voir.' },
        { rang: 3, texte: 'Être filmé en permanence change la façon de se comporter.' }, { rang: 4, texte: 'L’essai coûterait cher.' },
      ],
    } as const;
    const A_REPONDRE = aujourdhui({ type: 'repondre', rienADeviner: null, texte: TEXTE }, { repere: { deviner: 'fait', repondre: 'en_cours', cercles: [] } });
    const srv = serveur({ avant: FERMEE, apresValider: A_REPONDRE, geste: (n, route) => (route === 'POST /api/deviner/ouvrir' && n === 1 ? erreur('etape_incorrecte', 409) : undefined) });
    const api = (d: Demande) => {
      switch (d.route) {
        case 'POST /api/repondre/ouvrir': case 'POST /api/duree-raison': case 'POST /api/vu':
          srv.recus.push({ route: d.route, corps: d.corps });
          return enveloppe({ note: true });
        case 'POST /api/repondre':
          srv.recus.push({ route: d.route, corps: d.corps });
          srv.remettre(fini);
          return enveloppe({ aujourdhui: fini, enRetard: null });
        default: return srv.repondre(d);
      }
    };
    const ouvertures = () => srv.corpsDe('POST /api/deviner/ouvrir').length;
    const aujourdhuis = () => srv.corpsDe('GET /api/aujourdhui').length;
    const o = await ouvrirPage({ pont: { jeton: 'j'.repeat(43) }, api });
    try {
      await attendre(async () => ouvertures() === 1 && aujourdhuis() >= 2);
      await o.page.waitForTimeout(600);
      // L'écran après le refus : ce qu'il dit, et ce que VoiceOver y trouve.
      t.diagnostic(`écran après le refus : « ${await texte(o.page)} »`);
      t.diagnostic(`arbre d’accessibilité :\n${await o.page.locator('#application').ariaSnapshot()}`);
      assert.equal(await ligne(o.page), '');
      assert.equal(await o.page.locator('section.ecran[data-ecran="deviner"] .corps button, section.ecran[data-ecran="deviner"] .bas button').count(), 0, 'aucun bouton sur l’écran vide');
      // Ce que le joueur peut essayer : Le Cercle, puis Aujourd'hui.
      const avant = aujourdhuis();
      await o.page.getByRole('button', { name: 'Le Cercle' }).click();
      await o.page.waitForSelector('section[data-ecran]:not([data-ecran="deviner"])');
      await o.page.getByRole('button', { name: 'Aujourd’hui' }).click();
      await attendre(async () => aujourdhuis() > avant);
      await o.page.waitForTimeout(600);
      t.diagnostic(`après l’aller-retour d’onglet : ${ouvertures()} ouverture(s), ${aujourdhuis()} lectures d’Aujourd’hui, écran ${await o.page.locator('section.ecran').getAttribute('data-ecran')}`);
      // La manche s'ouvre, « Valider » sur la dernière réponse ; Répondre vient, et la réponse part.
      await o.page.locator('section.ecran .guess').first().waitFor({ timeout: 5000 });
      assert.equal(ouvertures(), 2);
      // La rangée et la garde de « Valider » attendues sur leur état, pas sur un délai (seconde revue, constat 7).
      for (let i = 1; i <= 2; i += 1) {
        await o.page.getByRole('button', { name: 'Réponse suivante' }).click();
        await attendre(async () => (await lireRangee(o.page)).courante === i);
      }
      const valider = o.page.getByRole('button', { name: 'Valider' });
      await attendre(async () => (await valider.getAttribute('aria-disabled')) === null);
      await valider.click();
      await attendreEcran(o.page, 'repondre');
      await o.page.getByRole('button', { name: 'Donner mon avis' }).click();
      await attendreEcran(o.page, 'avis');
      await o.page.getByRole('button', { name: 'Favorable', exact: true }).click();
      await o.page.getByRole('button', { name: 'Suivant' }).click();
      await attendreEcran(o.page, 'raison');
      await o.page.getByRole('button', { name: '« Les agents ne peuvent pas tout voir. »' }).click();
      await o.page.getByRole('button', { name: 'Valider' }).click();
      await attendre(async () => srv.corpsDe('POST /api/repondre').length === 1);
      assert.equal(srv.corpsDe('POST /api/deviner/valider').length, 1);
    } finally {
      await o.fermer();
    }
  });

  /** Le scénario bloqué du test précédent, pour essayer le geste qui débloque : les `refus` premières ouvertures sont
   *  refusées (`etape_incorrecte`), Aujourd'hui présentant toujours la même manche ; Valider mène à Répondre. */
  const bloque = (refus: number) => {
    const TEXTE = {
      id: 'T05', titre: 'Caméras intelligentes dans les gares',
      lignes: ['Les caméras des gares pourraient repérer seules un bagage abandonné.', 'Un agent vérifierait chaque alerte.', 'L’essai durerait deux ans.'],
      raisons: [
        { rang: 1, texte: 'Une alerte plus rapide peut éviter un drame.' }, { rang: 2, texte: 'Les agents ne peuvent pas tout voir.' },
        { rang: 3, texte: 'Être filmé en permanence change la façon de se comporter.' }, { rang: 4, texte: 'L’essai coûterait cher.' },
      ],
    } as const;
    const A_REPONDRE = aujourdhui({ type: 'repondre', rienADeviner: null, texte: TEXTE }, { repere: { deviner: 'fait', repondre: 'en_cours', cercles: [] } });
    const srv = serveur({ avant: FERMEE, apresValider: A_REPONDRE, geste: (n, route) => (route === 'POST /api/deviner/ouvrir' && n <= refus ? erreur('etape_incorrecte', 409) : undefined) });
    const api = (d: Demande) => {
      switch (d.route) {
        case 'POST /api/repondre/ouvrir': case 'POST /api/duree-raison': case 'POST /api/vu':
          srv.recus.push({ route: d.route, corps: d.corps });
          return enveloppe({ note: true });
        case 'POST /api/repondre':
          srv.recus.push({ route: d.route, corps: d.corps });
          srv.remettre(fini);
          return enveloppe({ aujourdhui: fini, enRetard: null });
        default: return srv.repondre(d);
      }
    };
    return { srv, api, ouvertures: () => srv.corpsDe('POST /api/deviner/ouvrir').length, aujourdhuis: () => srv.corpsDe('GET /api/aujourdhui').length };
  };
  /** La manche ouverte : « Valider » sur la dernière réponse, puis Répondre jusqu'à la réponse envoyée. */
  const devinerPuisRepondre = async (page: import('playwright-core').Page, srv: ReturnType<typeof bloque>['srv']) => {
    await page.locator('section.ecran .guess').first().waitFor({ timeout: 5000 });
    for (let i = 1; i <= 2; i += 1) {
      await page.getByRole('button', { name: 'Réponse suivante' }).click();
      await attendre(async () => (await lireRangee(page)).courante === i);
    }
    const valider = page.getByRole('button', { name: 'Valider' });
    await attendre(async () => (await valider.getAttribute('aria-disabled')) === null);
    await valider.click();
    await attendreEcran(page, 'repondre');
    await page.getByRole('button', { name: 'Donner mon avis' }).click();
    await attendreEcran(page, 'avis');
    await page.getByRole('button', { name: 'Favorable', exact: true }).click();
    await page.getByRole('button', { name: 'Suivant' }).click();
    await attendreEcran(page, 'raison');
    await page.getByRole('button', { name: '« Les agents ne peuvent pas tout voir. »' }).click();
    await page.getByRole('button', { name: 'Valider' }).click();
    await attendre(async () => srv.corpsDe('POST /api/repondre').length === 1);
  };

  test('bloqué, puis la page rechargée (Chrome) : l’ouverture repart, la manche s’ouvre, Répondre vient, la réponse part', async () => {
    const b = bloque(1);
    const o = await ouvrirPage({ porte: 'web', api: b.api, web: { jeton: 'C'.repeat(43), notifications: 'accordees' } });
    try {
      await attendre(async () => b.ouvertures() === 1 && b.aujourdhuis() >= 2);
      await o.page.waitForTimeout(600);
      assert.equal(b.ouvertures(), 1);
      await o.page.reload({ waitUntil: 'load' });
      await attendre(async () => b.ouvertures() === 2);
      await devinerPuisRepondre(o.page, b.srv);
      assert.equal(b.ouvertures(), 2);
    } finally {
      await o.fermer();
    }
  });

  test('bloqué, puis l’application quittée pour de bon et rouverte (le jeton gardé) : l’ouverture repart, la manche s’ouvre, Répondre vient, la réponse part', async () => {
    const b = bloque(1);
    const o = await ouvrirPage({ pont: { jeton: 'j'.repeat(43) }, api: b.api });
    try {
      await attendre(async () => b.ouvertures() === 1 && b.aujourdhuis() >= 2);
      await o.page.waitForTimeout(600);
      assert.equal(b.ouvertures(), 1);
      // Quittée : la page se ferme, la mémoire du script avec elle. Rouverte : une page neuve, le même faux pont et le
      // même jeton dans le trousseau.
      await o.page.close();
      const p = await o.contexte.newPage();
      await p.goto(`${o.adresse}/index.html`, { waitUntil: 'load' });
      await attendre(async () => b.ouvertures() === 2);
      await devinerPuisRepondre(p, b.srv);
      assert.equal(b.ouvertures(), 2);
    } finally {
      await o.fermer();
    }
  });

  test('bloqué, puis l’application rouverte, et le serveur refuse encore : le même écran vide, sans mot ni bouton, et rien ne repart', async (t) => {
    const b = bloque(2);
    const o = await ouvrirPage({ pont: { jeton: 'j'.repeat(43) }, api: b.api });
    try {
      await attendre(async () => b.ouvertures() === 1 && b.aujourdhuis() >= 2);
      await o.page.waitForTimeout(600);
      const avant = await texte(o.page);
      await o.page.close();
      const p = await o.contexte.newPage();
      await p.goto(`${o.adresse}/index.html`, { waitUntil: 'load' });
      await attendre(async () => b.ouvertures() === 2 && b.aujourdhuis() >= 4);
      await p.waitForTimeout(600);
      assert.equal(b.ouvertures(), 2);
      t.diagnostic(`écran après le second refus : « ${await texte(p)} »`);
      t.diagnostic(`arbre d’accessibilité :\n${await p.locator('#application').ariaSnapshot()}`);
      assert.equal(await p.locator('section.ecran').getAttribute('data-ecran'), 'deviner');
      assert.equal(await ligne(p), '');
      assert.equal(await p.locator('section.ecran[data-ecran="deviner"] .corps button, section.ecran[data-ecran="deviner"] .bas button').count(), 0, 'aucun bouton sur l’écran vide');
      assert.equal(await texte(p), avant);
    } finally {
      await o.fermer();
    }
  });

  /** La version minimale relevée chez l'hébergeur pendant que le joueur est sur Deviner : l'ouverture, première demande
   *  après le relèvement, reçoit `mise_a_jour_requise` (426, serveur.ts), et toute enveloppe d'après porte la nouvelle
   *  `fabricationMinimale` (2), au-dessus de celle de la page (1). */
  const releve = () => {
    let monte = false;
    const srv = serveur({ avant: FERMEE, geste: (n, route) => {
      if (route !== 'POST /api/deviner/ouvrir' || n !== 1) return undefined;
      monte = true;
      const r = erreur('mise_a_jour_requise', 426);
      return { statut: r.statut, corps: { ...r.corps, fabricationMinimale: 2 } };
    } });
    const fabrications: (string | undefined)[] = [];
    const api = (d: Demande) => {
      if (d.route === 'POST /api/deviner/ouvrir') fabrications.push(d.entetes?.['elenchos-fabrication']);
      const r = srv.repondre(d);
      return monte && r !== null && r !== undefined ? { statut: r.statut, corps: { ...(r.corps as object), fabricationMinimale: 2 } } : r;
    };
    return { srv, api, fabrications, ouvertures: () => srv.corpsDe('POST /api/deviner/ouvrir').length };
  };

  test('l’ouverture refusée (`mise_a_jour_requise`), dans l’application : l’écran de mise à jour, sans boucle, même au retour au premier plan', async (t) => {
    const b = releve();
    const o = await ouvrirPage({ pont: { jeton: 'j'.repeat(43), fabrication: 1 }, api: b.api });
    try {
      await attendreEcran(o.page, 'mise_a_jour');
      await o.page.waitForTimeout(800);
      t.diagnostic(`écran : « ${await texte(o.page)} »`);
      assert.equal(await o.page.locator('section.ecran h1').innerText(), 'Une nouvelle version t’attend');
      assert.match(await texte(o.page), /mets à jour Elenchos depuis l’App Store\. Tu ne perds rien de ce que tu as joué\./);
      assert.equal(b.ouvertures(), 1);
      await o.page.evaluate(`globalThis.__fauxPont.emettre('App', 'resume', {})`);
      await o.page.waitForTimeout(800);
      assert.equal(await o.page.locator('section.ecran').getAttribute('data-ecran'), 'mise_a_jour');
      assert.equal(b.ouvertures(), 1);
      assert.deepEqual(o.erreurs, []);
    } finally {
      await o.fermer();
    }
  });

  test('l’ouverture refusée (`mise_a_jour_requise`), dans Chrome : l’écran de mise à jour et son bouton « Recharger la page », sans boucle', async (t) => {
    const b = releve();
    const o = await ouvrirPage({ porte: 'web', api: b.api, web: { jeton: 'C'.repeat(43), notifications: 'accordees', fabrication: 1 } });
    try {
      await attendreEcran(o.page, 'mise_a_jour');
      await o.page.waitForTimeout(800);
      t.diagnostic(`écran : « ${await texte(o.page)} »`);
      assert.deepEqual(b.fabrications, ['1'], 'la page envoie sa fabrication, que le serveur compare à la minimale');
      assert.equal(await o.page.locator('section.ecran h1').innerText(), 'Une nouvelle version t’attend');
      assert.match(await texte(o.page), /recharge la page\. Tu ne perds rien de ce que tu as joué\./);
      assert.equal(await o.page.getByRole('button', { name: 'Recharger la page' }).count(), 1);
      assert.equal(b.ouvertures(), 1);
      assert.deepEqual(o.erreurs, []);
    } finally {
      await o.fermer();
    }
  });

  test('le même jour de la semaine, une semaine après, l’application jamais fermée : la manche neuve s’ouvre', async () => {
    let bascule = '2026-12-17T17:00:00.000Z';
    const srv = serveur({ avant: FERMEE, bascule: () => bascule });
    const o = await ouvrirPage({ pont: { jeton: 'j'.repeat(43) }, api: srv.repondre });
    const ouvertures = () => srv.corpsDe('POST /api/deviner/ouvrir').length;
    try {
      await attendreEcran(o.page, 'deviner');
      await o.page.locator('section.ecran .guess').first().waitFor();
      assert.equal(ouvertures(), 1);
      // Le jeudi suivant : une manche neuve, pas encore ouverte, du même cercle.
      bascule = '2026-12-24T17:00:00.000Z';
      srv.remettre(FERMEE);
      await o.page.evaluate(`globalThis.__fauxPont.emettre('App', 'resume', {})`);
      await attendre(async () => ouvertures() === 2);
      await o.page.locator('section.ecran .guess').first().waitFor();
      assert.deepEqual(o.erreurs, []);
    } finally {
      await o.fermer();
    }
  });
});

describe('deux touchers rapides sur une feuille qui monte du bas : le second ne tombe sur rien (deux-touchers-choisir-ux.md)', () => {
  // Revue des tours 2 et 3, remarque 7. Pendant 0,3 s après la fermeture d'une feuille, l'écran entier ignore les
  // touchers ; la main revient au bouton qui l'a ouverte. « Valider », découvert, reprend sa garde de 0,6 s, grisé
  // (lotA-garde-arrivee-serveur-muet-ux.md, partie 1).
  const CACHEE = aujourdhui(manche({ cartes: cartes().map((k) => (k.id === 'k3' ? { ...k, pose: 'm-paul' } : k)) }));
  const centre = async (l: import('playwright-core').Locator) => {
    const b = await l.boundingBox();
    if (b === null) throw new Error('pas de boîte');
    return { x: b.x + b.width / 2, y: b.y + b.height / 2 };
  };
  const sous = (page: import('playwright-core').Page, p: { x: number; y: number }) =>
    page.evaluate(`(() => { const e = document.elementFromPoint(${p.x}, ${p.y}); return e === null ? '' : (e.closest('.tabbar') ? 'onglets' : e.closest('.voile') ? 'voile' : e.closest('.feuille') ? 'feuille' : e.closest('button')?.textContent.trim() ?? e.tagName); })()`) as Promise<string>;
  const main = (page: import('playwright-core').Page) => page.evaluate(`(document.activeElement?.closest('.tabbar') ? 'onglets : ' : '') + (document.activeElement?.textContent ?? '').trim()`) as Promise<string>;
  const ouvrirLaFeuille = async (o: PageOuverte) => {
    await attendreEcran(o.page, 'deviner');
    await allerA(o.page, 3);
    await o.page.getByRole('button', { name: 'Devine aussi pourquoi' }).click();
    await o.page.waitForSelector('.feuille');
  };

  test('iPhone SE : deux touchers rapides sur « Choisir » ; l’onglet ne change pas, la main revient à « Devine aussi pourquoi », puis à « Changer »', async () => {
    const srv = serveur({ avant: CACHEE });
    const o = await ouvrirPage({ taille: 'iphoneSE', pont: { jeton: 'j'.repeat(43) }, api: srv.repondre });
    try {
      await ouvrirLaFeuille(o);
      await o.page.locator('.feuille .opt').nth(0).click();
      const p = await centre(o.page.getByRole('button', { name: 'Choisir' }));
      await o.page.mouse.click(p.x, p.y);
      await o.page.mouse.click(p.x, p.y);
      await attendre(async () => (await o.page.locator('.feuille').count()) === 0);
      // Le second toucher tombait sur la barre des onglets : il n'agit pas.
      assert.equal(await sous(o.page, p), 'onglets');
      await o.page.waitForTimeout(300);
      assert.equal(await o.page.locator('section.ecran').getAttribute('data-ecran'), 'deviner');
      assert.equal(await o.page.locator('.tabbar [aria-current="page"]').getAttribute('data-onglet'), 'aujourdhui');
      assert.deepEqual(srv.corpsDe('POST /api/deviner/pourquoi'), [{ carte: 'k3', raison: 1 }]);
      // La main : sur le bouton qui a ouvert la feuille, puis, la devinette écrite, sur « Changer » ; jamais sur un onglet.
      await attendre(async () => (await texte(o.page)).includes('Ta devinette'));
      assert.equal(await main(o.page), 'Changer');
      assert.deepEqual(o.erreurs, []);
    } finally {
      await o.fermer();
    }
  });

  test('393 × 852 : deux touchers rapides sur le voile ; aucun visage n’est posé, « Passer » n’est pas touché ; la main revient au bouton qui a ouvert', async () => {
    // En 375 × 667, la feuille couvre les visages ; sur un écran plus haut, le voile en couvre.
    const srv = serveur({ avant: CACHEE });
    const o = await ouvrirPage({ taille: 'iphone15', ecran: { width: 393, height: 852 }, pont: { jeton: 'j'.repeat(43) }, api: srv.repondre });
    try {
      // Sur « Passer », puis sur un visage que le voile couvre (la feuille couvre la rangée du bas).
      for (const cible of ['Passer', 'visage']) {
        await ouvrirLaFeuille(o);
        let p = await centre(carteNo(o.page, 'k3').getByRole('button', { name: 'Passer' }));
        if (cible === 'visage') {
          const faces = carteNo(o.page, 'k3').locator('.face');
          const places = await Promise.all((await faces.all()).map((f) => centre(f)));
          const libres = [];
          for (const x of places) if ((await sous(o.page, x)) === 'voile') libres.push(x);
          assert.ok(libres.length > 0, `aucun visage sous le voile : ${JSON.stringify(places)}`);
          p = libres[0] ?? p;
        }
        assert.equal(await sous(o.page, p), 'voile', cible);
        const gestes = srv.recus.filter((x) => x.route.startsWith('POST /api/deviner/')).length;
        await o.page.mouse.click(p.x, p.y);
        await o.page.mouse.click(p.x, p.y);
        await attendre(async () => (await o.page.locator('.feuille').count()) === 0);
        assert.notEqual(await sous(o.page, p), 'voile', cible);
        await o.page.waitForTimeout(300);
        assert.equal(srv.recus.filter((x) => x.route.startsWith('POST /api/deviner/')).length, gestes, cible);
        assert.equal(await main(o.page), 'Devine aussi pourquoi', cible);
        await o.page.waitForTimeout(400);
      }
      assert.ok(!(await carteNo(o.page, 'k3').getAttribute('class'))?.includes('passee'));
      assert.deepEqual(o.erreurs, []);
    } finally {
      await o.fermer();
    }
  });

  test('« Passer », touché 450 ms après la fermeture de « Relire », marche ; « Relire » fermé, la main revient à « Relire »', async () => {
    // Un geste voulu : avant 0,3 s, on ne peut pas viser ce que la feuille vient de découvrir ; après, on le peut (la
    // revue a mesuré un toucher perdu à 450 et 580 ms avec l'ancienne garde de 0,6 s).
    const srv = serveur({ avant: CACHEE });
    const o = await ouvrirPage({ taille: 'iphoneSE', pont: { jeton: 'j'.repeat(43) }, api: srv.repondre });
    try {
      await attendreEcran(o.page, 'deviner');
      await allerA(o.page, 3);
      await o.page.getByRole('button', { name: 'Relire' }).click();
      await o.page.waitForSelector('.feuille');
      const passer = await centre(carteNo(o.page, 'k3').getByRole('button', { name: 'Passer' }));
      const t0 = Date.now();
      await o.page.locator('.voile').click({ position: { x: 20, y: 20 } });
      await attendre(async () => (await o.page.locator('.feuille').count()) === 0);
      assert.equal(await main(o.page), 'Relire');
      await o.page.waitForTimeout(Math.max(0, 450 - (Date.now() - t0)));
      await o.page.mouse.click(passer.x, passer.y);
      const ecart = Date.now() - t0;
      assert.ok(ecart < 560, `le toucher est venu à ${ecart} ms`);
      await attendre(async () => srv.corpsDe('POST /api/deviner/passer').length === 1, 2000);
      assert.deepEqual(o.erreurs, []);
    } finally {
      await o.fermer();
    }
  });

  test('un toucher commencé pendant la garde, le doigt levé après elle, est arrêté en entier ; le suivant marche', async () => {
    const srv = serveur({ avant: CACHEE });
    const o = await ouvrirPage({ taille: 'iphoneSE', pont: { jeton: 'j'.repeat(43) }, api: srv.repondre });
    try {
      await attendreEcran(o.page, 'deviner');
      await allerA(o.page, 3);
      await o.page.getByRole('button', { name: 'Relire' }).click();
      await o.page.waitForSelector('.feuille');
      const passer = await centre(carteNo(o.page, 'k3').getByRole('button', { name: 'Passer' }));
      const t0 = Date.now();
      await o.page.locator('.voile').click({ position: { x: 20, y: 20 } });
      await attendre(async () => (await o.page.locator('.feuille').count()) === 0);
      // Le doigt se pose à 150 ms, pendant la garde, et se lève à 400 ms, après elle.
      await o.page.mouse.move(passer.x, passer.y);
      await o.page.waitForTimeout(Math.max(0, 150 - (Date.now() - t0)));
      await o.page.mouse.down();
      assert.ok(Date.now() - t0 < 290, `posé à ${Date.now() - t0} ms`);
      await o.page.waitForTimeout(Math.max(0, 400 - (Date.now() - t0)));
      await o.page.mouse.up();
      await o.page.waitForTimeout(200);
      assert.deepEqual(srv.corpsDe('POST /api/deviner/passer'), [], 'le toucher commencé pendant la garde ne passe rien');
      await o.page.mouse.click(passer.x, passer.y);
      await attendre(async () => srv.corpsDe('POST /api/deviner/passer').length === 1, 2000);
      assert.deepEqual(o.erreurs, []);
    } finally {
      await o.fermer();
    }
  });

  // La borne basse de la garde (revue de code du cinquième tour du lot A, remarque 5) : un toucher vers 250 ms, après
  // 0,2 s mais avant 0,3 s, est encore arrêté. Les heures sont lues dans la page, celle du clic sur le voile et celle du
  // toucher ; un essai qui tombe hors de 205 à 290 ms ne compte pas, et se refait sur une page neuve (trois au plus).
  test('la borne basse de la garde : un toucher 250 ms après la fermeture de « Relire » est arrêté', async () => {
    const ecarts: number[] = [];
    for (let essai = 0; essai < 3; essai++) {
      const srv = serveur({ avant: CACHEE });
      const o = await ouvrirPage({ taille: 'iphoneSE', pont: { jeton: 'j'.repeat(43) }, api: srv.repondre });
      try {
        await attendreEcran(o.page, 'deviner');
        await allerA(o.page, 3);
        await o.page.getByRole('button', { name: 'Relire' }).click();
        await o.page.waitForSelector('.feuille');
        const passer = await centre(carteNo(o.page, 'k3').getByRole('button', { name: 'Passer' }));
        await o.page.evaluate("window.__clics = []; window.addEventListener('click', () => window.__clics.push(performance.now()), true)");
        await o.page.locator('.voile').click({ position: { x: 20, y: 20 } });
        const t0 = await o.page.evaluate('window.__clics[0]') as number;
        while ((await o.page.evaluate('performance.now()') as number) - t0 < 238) await new Promise((r) => setTimeout(r, 4));
        await o.page.mouse.click(passer.x, passer.y);
        const ecart = Math.round((await o.page.evaluate('window.__clics[1]') as number) - t0);
        ecarts.push(ecart);
        if (ecart < 205 || ecart > 290) continue;
        await o.page.waitForTimeout(250);
        assert.deepEqual(srv.corpsDe('POST /api/deviner/passer'), [], `le toucher à ${ecart} ms est arrêté`);
        assert.deepEqual(o.erreurs, []);
        return;
      } finally {
        await o.fermer();
      }
    }
    assert.fail(`aucun toucher entre 205 et 290 ms : ${ecarts.join(', ')} ms`);
  });

  // Un doigt posé sur « Passer » pendant la garde, puis parti en défilement (son toucher annulé) : un clic au clavier,
  // la garde passée, dans la seconde qui suit, marche (revue de code du cinquième tour du lot A, remarque 10). Le toucher
  // est un vrai toucher de Chromium (début, puis annulation), non un événement écrit par la page.
  // Les heures sont lues dans la page, sans borne sur l'horloge du test (revue de code du sixième tour, remarque 7) : le
  // doigt posé moins de 300 ms après le clic du voile (pendant la garde), le clic au clavier au moins 300 ms après lui
  // (la garde passée) et moins de 1000 ms après le doigt (sa marque aurait encore duré). Un essai qui n'y tombe pas, sur
  // une machine chargée, ne compte pas, et se refait sur une page neuve, trois fois au plus ; trois essais manqués font
  // échouer le test, en le disant.
  test('un doigt parti en défilement pendant la garde n’avale pas le clic au clavier qui suit', async () => {
    const essais: string[] = [];
    for (let essai = 0; essai < 3; essai++) {
      const srv = serveur({ avant: CACHEE });
      const o = await ouvrirPage({ taille: 'iphoneSE', pont: { jeton: 'j'.repeat(43) }, api: srv.repondre });
      try {
        await attendreEcran(o.page, 'deviner');
        await allerA(o.page, 3);
        await o.page.getByRole('button', { name: 'Relire' }).click();
        await o.page.waitForSelector('.feuille');
        const bouton = carteNo(o.page, 'k3').getByRole('button', { name: 'Passer' });
        const passer = await centre(bouton);
        const cdp = await o.contexte.newCDPSession(o.page);
        await o.page.evaluate(`window.__h = { clics: [], poses: [], annules: [] };
          window.addEventListener('click', () => window.__h.clics.push(performance.now()), true);
          window.addEventListener('pointerdown', () => window.__h.poses.push(performance.now()), true);
          window.addEventListener('pointercancel', () => window.__h.annules.push(performance.now()), true);`);
        await o.page.locator('.voile').click({ position: { x: 20, y: 20 } });
        await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x: passer.x, y: passer.y }] });
        await cdp.send('Input.dispatchTouchEvent', { type: 'touchCancel', touchPoints: [] });
        const h0 = await o.page.evaluate('window.__h') as { clics: number[]; poses: number[]; annules: number[] };
        assert.equal(h0.annules.length, 1, 'le toucher est annulé');
        const ferme = h0.clics[0] as number;
        const pose = h0.poses.at(-1) as number;
        // Le clic au clavier, la garde passée : 450 ms après le voile, lus dans la page.
        while ((await o.page.evaluate('performance.now()') as number) - ferme < 450) await new Promise((r) => setTimeout(r, 10));
        await bouton.focus();
        await o.page.keyboard.press('Enter');
        const h1 = await o.page.evaluate('window.__h') as { clics: number[] };
        const clavier = h1.clics.at(-1) as number;
        const vu = `doigt à ${Math.round(pose - ferme)} ms, clavier à ${Math.round(clavier - ferme)} ms du voile`;
        essais.push(vu);
        await cdp.detach();
        if (!(pose - ferme < 300 && clavier - ferme >= 300 && clavier - pose < 1000)) continue;
        await attendre(async () => srv.corpsDe('POST /api/deviner/passer').length === 1, 2000).catch(() => {
          throw new Error(`le clic au clavier est avalé (${vu})`);
        });
        assert.deepEqual(o.erreurs, []);
        return;
      } finally {
        await o.fermer();
      }
    }
    assert.fail(`aucun essai dans les temps : ${essais.join(' ; ')}`);
  });

  // Échap ferme la feuille, comme son voile (revue de code du cinquième tour du lot A, constat 2) : la main revient au
  // bouton qui a ouvert, et la garde de 0,3 s s'applique, puisque c'est le voile qui est actionné.
  test('Échap ferme « Relire », comme le voile : la main revient à « Relire » ; un toucher aussitôt est arrêté, le suivant marche', async () => {
    const srv = serveur({ avant: CACHEE });
    const o = await ouvrirPage({ taille: 'iphoneSE', pont: { jeton: 'j'.repeat(43) }, api: srv.repondre });
    try {
      await attendreEcran(o.page, 'deviner');
      await allerA(o.page, 3);
      await o.page.getByRole('button', { name: 'Relire' }).click();
      await o.page.waitForSelector('.feuille');
      const passer = await centre(carteNo(o.page, 'k3').getByRole('button', { name: 'Passer' }));
      await o.page.keyboard.press('Escape');
      await attendre(async () => (await o.page.locator('.feuille').count()) === 0, 1000);
      assert.equal(await main(o.page), 'Relire');
      assert.equal(await o.page.locator('[inert]').count(), 0);
      await o.page.mouse.click(passer.x, passer.y);
      await o.page.waitForTimeout(150);
      assert.deepEqual(srv.corpsDe('POST /api/deviner/passer'), [], 'pendant la garde, rien ne part');
      await o.page.waitForTimeout(250);
      await o.page.mouse.click(passer.x, passer.y);
      await attendre(async () => srv.corpsDe('POST /api/deviner/passer').length === 1, 2000);
      // Sans feuille, Échap ne fait rien.
      await o.page.keyboard.press('Escape');
      await o.page.waitForTimeout(200);
      assert.equal(await o.page.locator('section.ecran').getAttribute('data-ecran'), 'deviner');
      assert.deepEqual(o.erreurs, []);
    } finally {
      await o.fermer();
    }
  });

  test('deux touchers sur « Choisir », sur la dernière réponse : « Valider », découvert, reste gris et sans effet 0,6 s, puis répond', async () => {
    const srv = serveur({ avant: CACHEE });
    const o = await ouvrirPage({ taille: 'iphoneSE', pont: { jeton: 'j'.repeat(43) }, api: srv.repondre });
    const valider = () => o.page.locator('section.ecran .bas').getByRole('button', { name: 'Valider' });
    try {
      await ouvrirLaFeuille(o);
      await o.page.waitForTimeout(700);
      await o.page.locator('.feuille .opt').nth(0).click();
      const p = await centre(o.page.getByRole('button', { name: 'Choisir' }));
      const t0 = Date.now();
      await o.page.mouse.click(p.x, p.y);
      await o.page.mouse.click(p.x, p.y);
      await attendre(async () => (await o.page.locator('.feuille').count()) === 0);
      await attendre(async () => srv.corpsDe('POST /api/deviner/pourquoi').length === 1);
      // Le second toucher, puis un toucher sur « Valider » lui-même, après la garde de l'écran : gris, rien ne part.
      await valider().waitFor();
      assert.equal(await valider().getAttribute('aria-disabled'), 'true', 'gris');
      await o.page.waitForTimeout(Math.max(0, 420 - (Date.now() - t0)));
      const v = await centre(valider());
      await o.page.mouse.click(v.x, v.y);
      assert.ok(Date.now() - t0 < 560, `le toucher sur « Valider » est venu à ${Date.now() - t0} ms`);
      assert.equal(await valider().getAttribute('aria-disabled'), 'true', 'encore gris');
      await o.page.waitForTimeout(150);
      assert.deepEqual(srv.corpsDe('POST /api/deviner/valider'), [], 'rien ne part');
      // Sa garde finie, il se lève sur place et répond.
      await attendre(async () => (await valider().getAttribute('aria-disabled')) === null, 2000);
      assert.ok(Date.now() - t0 >= 600);
      await valider().click();
      await attendre(async () => srv.corpsDe('POST /api/deviner/valider').length === 1);
      assert.deepEqual(o.erreurs, []);
    } finally {
      await o.fermer();
    }
  });
});

describe('au clavier, la main reste sur le visage choisi (revue de code du lot A, constat 4)', () => {
  test('un visage posé puis retiré à la touche Espace : la main reste dessus ; un autre, posé : la main le suit', async () => {
    const srv = serveur({ avant: aujourdhui(manche()) });
    const o = await ouvrirPage({ porte: 'web', api: srv.repondre, web: { jeton: 'C'.repeat(43), notifications: 'accordees' } });
    const main = async () => o.page.evaluate(`(() => { const e = document.activeElement;
      return { balise: e.tagName, nom: e.getAttribute('aria-label'), presse: e.getAttribute('aria-pressed') }; })()`);
    try {
      await attendreEcran(o.page, 'deviner');
      for (const [nom, presse] of [['Hugo', 'true'], ['Hugo', 'false'], ['Inès', 'true'], ['Thomas', 'true']] as const) {
        await carteNo(o.page, 'k1').getByRole('button', { name: nom, exact: true }).focus();
        await o.page.keyboard.press('Space');
        await attendre(async () => (await carteNo(o.page, 'k1').getByRole('button', { name: nom, exact: true }).getAttribute('aria-pressed')) === presse);
        await o.page.waitForTimeout(150);
        assert.deepEqual(await main(), { balise: 'BUTTON', nom, presse }, `${nom}, ${presse}`);
      }
      assert.deepEqual(o.erreurs, []);
    } finally {
      await o.fermer();
    }
  });
});

describe('Deviner, une réponse par écran, et la rangée des positions (D-112 ; D-114, point 2)', () => {
  // Les tailles de D-112, posées explicitement (le `iphoneSE` du harnais mesure 320 × 568).
  type Format = { nom: string; porte: 'app' | 'web'; ecran: { width: number; height: number }; zones: { top: number; bottom: number } | null };
  const SE: Format = { nom: 'iPhone SE 375 × 667', porte: 'app', ecran: { width: 375, height: 667 }, zones: { top: 20, bottom: 0 } };
  const I15: Format = { nom: 'iPhone 15 393 × 852', porte: 'app', ecran: { width: 393, height: 852 }, zones: { top: 59, bottom: 34 } };
  const A360: Format = { nom: 'Android 360 × 780', porte: 'web', ecran: { width: 360, height: 780 }, zones: null };
  /** Sous le minimum de D-112, mesuré à la demande d'UX. */
  const A640: Format = { nom: 'Android 360 × 640', porte: 'web', ecran: { width: 360, height: 640 }, zones: null };
  const ouvrirAu = async (f: Format, theme: Theme, api: (d: Demande) => unknown): Promise<PageOuverte> => {
    const repondre = api as Parameters<typeof ouvrirPage>[0]['api'];
    const o = f.porte === 'web'
      ? await ouvrirPage({ porte: 'web', taille: 'android360', theme, api: repondre, web: { jeton: 'C'.repeat(43), notifications: 'accordees' } })
      : await ouvrirPage({ taille: f === SE ? 'iphoneSE' : 'iphone15', theme, ecran: f.ecran, pont: { jeton: 'j'.repeat(43), accord: 'granted' }, api: repondre });
    if (f.porte === 'web') await o.page.setViewportSize(f.ecran);
    if (f.zones) {
      const cdp = await o.contexte.newCDPSession(o.page);
      await cdp.send('Emulation.setSafeAreaInsetsOverride' as never, { insets: f.zones } as never);
    }
    return o;
  };
  const pli = async (page: import('playwright-core').Page) => page.evaluate(`(() => {
    const c = document.querySelector('section.ecran > .corps');
    const fin = Math.min(window.innerHeight, c.getBoundingClientRect().top + c.clientHeight);
    const caches = [...document.querySelectorAll('section.ecran button')].filter((b) => {
      const r = b.getBoundingClientRect();
      return r.height > 0 && c.contains(b) && r.bottom > fin + 0.5;
    }).map((b) => (b.getAttribute('aria-label') || b.innerText).trim());
    return { deborde: c.scrollHeight - c.clientHeight, caches };
  })()`) as Promise<{ deborde: number; caches: string[] }>;
  // La ligne du haut, « Famille · 1 sur 2 · Hier : {titre} · Relire » (revue de code du lot A, constat 9 ;
  // lotA-revue-reponses-ux.md, partie 4) : sur une ligne, coupée dans cet ordre, le titre d'abord, le nom du cercle
  // seulement s'il ne tient pas seul, « 1 sur 2 » jamais ; « Relire » entier. Le texte entier reste dans la page.
  const ligneDuHaut = async (page: import('playwright-core').Page) => page.evaluate(`(() => {
    const l = document.querySelector('section.ecran .corps > .hier'); const morceau = (c) => l.querySelector('.' + c);
    const coupe = (e) => (e ? e.scrollWidth > e.clientWidth + 0.5 : null);
    const r = document.createRange(); r.selectNodeContents(l);
    return { cercle: coupe(morceau('hier-cercle')), rang: coupe(morceau('hier-rang')), rangTexte: morceau('hier-rang')?.textContent ?? null,
      titre: coupe(morceau('hier-titre')), titreLarge: Math.round(morceau('hier-titre').getBoundingClientRect().width),
      relire: (() => { const b = l.querySelector('.link'); const bb = b.getBoundingClientRect(); return b.scrollWidth <= b.clientWidth + 0.5 && bb.right <= l.getBoundingClientRect().right + 0.5; })(),
      // Une ligne : chaque morceau de texte (nœud texte) a son milieu à la même hauteur, à 2 px près.
      lignes: (() => { const w = document.createTreeWalker(l, NodeFilter.SHOW_TEXT); const m = [];
        for (let n = w.nextNode(); n; n = w.nextNode()) { const q = document.createRange(); q.selectNodeContents(n);
          for (const x of q.getClientRects()) if (x.width > 0) m.push(x.top + x.height / 2); }
        return Math.max(...m) - Math.min(...m) <= 2 ? 1 : 2; })(),
      texte: l.querySelector('.hier-ligne').textContent };
  })()`) as Promise<{ cercle: boolean; rang: boolean | null; rangTexte: string | null; titre: boolean; titreLarge: number; relire: boolean; lignes: number; texte: string }>;
  const T60 = 'Rémunération et statut des accompagnants d’élèves handicapés';
  const C40 = 'Les cousins de la branche Dupont-Lefebre';
  for (const f of [SE, A640]) {
    test(`${f.nom} : la ligne du haut, coupée dans l’ordre (le titre, puis le nom du cercle s’il ne tient pas seul, « 1 sur 2 » jamais)`, async (t) => {
      for (const [nom, total, titre, attendu] of [
        ['Famille', 1, HIER.titre, { cercle: false, titre: false }],
        ['Famille', 2, T60, { cercle: false, titre: true }],
        [C40, 1, T60, { cercle: false, titre: true }],
        // Un nom de 40 signes, le plafond du serveur, tient avec « 1 sur 2 » : il reste 32 px du titre en 375 et 17 en 360.
        [C40, 2, T60, { cercle: false, titre: true }],
        // Au-delà du plafond, pour voir l'ordre : le titre effacé, puis le nom coupé.
        [`${C40}, ${C40}`, 2, T60, { cercle: true, titre: true }],
      ] as const) {
        const srv = serveur({ avant: aujourdhui(manche({ cercle: { id: 'c-x', nom }, rang: 1, total, texteHier: { ...HIER, titre } }), { repere: { deviner: 'en_cours', repondre: 'a_venir', cercles: [] } }) });
        const o = await ouvrirAu(f, 'clair', srv.repondre);
        try {
          await attendreEcran(o.page, 'deviner');
          await o.page.evaluate('document.fonts.ready.then(() => undefined)');
          const m = await ligneDuHaut(o.page);
          t.diagnostic(`${nom.length} + ${total > 1 ? '« 1 sur 2 » + ' : ''}${titre.length} signes : nom ${m.cercle ? 'coupé' : 'entier'}, titre ${m.titre ? `coupé (${m.titreLarge} px)` : 'entier'}`);
          assert.equal(m.lignes, 1, 'une ligne');
          assert.equal(m.relire, true, '« Relire » entier');
          assert.equal(m.cercle, attendu.cercle, `${nom} : le nom`);
          assert.equal(m.titre, attendu.titre, `${titre} : le titre`);
          if (total > 1) assert.deepEqual([m.rang, m.rangTexte?.replace(/\s+/g, ' ').trim()], [false, '· 1 sur 2'], '« 1 sur 2 » jamais coupé');
          else assert.equal(m.rang, null);
          // Le nom ne se coupe que si le titre est déjà effacé.
          if (m.cercle) assert.ok(m.titreLarge <= 1, `le titre d’abord : ${m.titreLarge} px`);
          assert.ok(m.texte.includes(nom) && m.texte.includes(titre), 'le texte entier dans la page');
          assert.deepEqual(await verifierEcran(o.page), []);
        } finally {
          await o.fermer();
        }
      }
    });
  }

  /** Dans chaque colonne de la rangée : la position entière (jamais coupée), et le rond entier, dans la colonne. */
  const rangeeEntiere = async (page: import('playwright-core').Page) => page.evaluate(`[...document.querySelectorAll('nav.rangee > .page')].map((b) => {
    const p = b.querySelector('.pos-page'); const r = b.querySelector('.rond-page');
    const cb = b.getBoundingClientRect(); const rr = r.getBoundingClientRect();
    return p.scrollWidth <= p.clientWidth + 0.5 && p.scrollHeight <= p.clientHeight + 0.5 && rr.left >= cb.left - 0.5 && rr.right <= cb.right + 0.5 && rr.width > 0;
  })`) as Promise<boolean[]>;
  /** Le bouton principal au même endroit (repondre-deviner-construits-ux-da.md, point 2) : le dernier du bas, à 8 px
   *  des onglets, ou, sans onglets, de la zone sûre du bas. */
  const boutonEnBas = async (page: import('playwright-core').Page) => page.evaluate(`(() => {
    const bas = document.querySelector('section.ecran > .bas'); const b = bas.lastElementChild; const t = document.querySelector('.tabbar');
    const fin = t ? t.getBoundingClientRect().top : innerHeight - parseFloat(getComputedStyle(bas).paddingBottom) + 8;
    return { dernier: b.matches('.btn1[data-geste-principal]'), ecart: Math.round(fin - b.getBoundingClientRect().bottom) };
  })()`) as Promise<{ dernier: boolean; ecart: number }>;
  /** La languette de la carte (repondre-deviner-construits-ux-da.md, point 1) : son milieu sous le milieu du rond de la
   *  réponse montrée, à 1,5 px près ; sa pointe sous le rond, sa base sur le filet de la carte ; aucun halo sur le rond. */
  const languette = async (page: import('playwright-core').Page) => page.evaluate(`(() => {
    const carte = document.querySelector('section.ecran .guess');
    const s = getComputedStyle(carte, '::before');
    const rond = document.querySelector('nav.rangee > .page.courante .rond-page');
    if (s.content === 'none' || s.content === 'normal') return { languette: false, halo: rond ? getComputedStyle(rond).boxShadow : null };
    const c = carte.getBoundingClientRect(); const r = rond.getBoundingClientRect();
    const milieu = c.left + parseFloat(s.left) + 6; const pointe = c.top + 6 + parseFloat(s.top) + 6; const base = pointe + 6;
    return { languette: true, ecart: Math.round(Math.abs(milieu - (r.left + r.width / 2)) * 10) / 10, sousLeRond: pointe >= r.bottom - 0.5,
      surLeFilet: Math.abs(base - c.top) < 0.5, couleur: s.borderBottomColor, halo: getComputedStyle(rond).boxShadow };
  })()`) as Promise<{ languette: boolean; ecart?: number; sousLeRond?: boolean; surLeFilet?: boolean; couleur?: string; halo: string | null }>;

  // Le pire cas de l'arbitrage : neuf visages, des raisons de 110 signes, deux cercles, un titre d'hier de 60 signes ;
  // et trois positions longues dans la rangée.
  const R110 = (n: number) => `Raison numéro ${n} : une phrase longue qui remplit tout le format permis, cent dix signes au plus, pas un de plus.`.slice(0, 110);
  const NEUF = [THOMAS, HUGO, INES, PAUL, v('m-lea', 'Léa', 'L'), v('m-marc', 'Marc', 'M'), v('m-zoe', 'Zoé', 'Z'), v('m-jb', 'Jean-Baptiste', 'JB'), v('m-as', 'Anne-Sophie', 'AS')];
  const PIRE = aujourdhui(manche({
    rang: 1, total: 2, texteHier: { ...HIER, titre: 'Un titre aussi long que le format le permet, soixante signes' },
    cartes: [
      { id: 'k1', position: 1, raison: { rang: 1, texte: R110(1) }, pose: null, pourquoi: null, passee: false },
      { id: 'k2', position: 5, raison: { rang: 2, texte: R110(2) }, pose: null, pourquoi: null, passee: false },
      { id: 'k3', position: 1, raison: 'cachee', pose: null, pourquoi: null, passee: false },
    ],
    proposes: NEUF, raisonsHier: [1, 2, 3, 4].map((r) => ({ rang: r as 1 | 2 | 3 | 4, texte: R110(r) })),
  }), { repere: { deviner: 'en_cours', repondre: 'a_venir', cercles: [{ nom: 'Famille', etat: 'en_cours' }, { nom: 'Amis', etat: 'a_venir' }] } });
  for (const f of [SE, I15, A360]) {
    for (const theme of ['clair', 'sombre'] as Theme[]) {
      test(`${f.nom}, ${theme} : le pire cas tient sans défiler sur chaque réponse, la rangée entière ; la dernière avec « Devine aussi pourquoi »`, async () => {
        const srv = serveur({ avant: PIRE });
        const o = await ouvrirAu(f, theme, srv.repondre);
        try {
          await attendreEcran(o.page, 'deviner');
          await o.page.waitForSelector('nav.rangee');
          await o.page.evaluate('document.fonts.ready.then(() => undefined)');
          for (let n = 1; n <= 3; n++) {
            if (n > 1) await allerA(o.page, n);
            if (n === 3) {
              // Le visage posé fait paraître « Devine aussi pourquoi » : la dernière réponse à son plus haut.
              await carteNo(o.page, 'k3').getByRole('button', { name: 'Hugo' }).click();
              await o.page.getByRole('button', { name: 'Devine aussi pourquoi' }).waitFor();
            }
            await o.page.waitForTimeout(100);
            assert.deepEqual(await pli(o.page), { deborde: 0, caches: [] }, `réponse ${n}`);
            assert.deepEqual(await rangeeEntiere(o.page), [true, true, true], `réponse ${n}`);
            assert.deepEqual((await lireRangee(o.page)).positions, ['Très défavorable', 'Très favorable', 'Très défavorable']);
            const l = await languette(o.page);
            assert.ok(l.languette && (l.ecart ?? 9) <= 1.5 && l.sousLeRond && l.surLeFilet && l.halo === 'none', `réponse ${n} : ${JSON.stringify(l)}`);
            assert.deepEqual(await boutonEnBas(o.page), { dernier: true, ecart: 8 }, `réponse ${n}`);
            assert.deepEqual(await verifierEcran(o.page), [], `réponse ${n}`);
          }
          assert.deepEqual(o.erreurs, []);
        } finally {
          await o.fermer();
        }
      });
    }
  }

  // Les états du tableau d'UX (lotA-revue-reponses-ux.md, 2, « Ce que ça donne »), et le cas sans solution : un autre
  // cercle sans rien à deviner, avec deux cercles, puis trois. En 375 × 667 et 360 × 640, sur chaque réponse (la
  // dernière avec un visage posé, « Devine aussi pourquoi » paru) : rien ne défile, sauf le cas sans solution, qui ne
  // défile pas plus que mesuré ; le bouton principal se voit toujours, le dernier du bas.
  const R50 = (n: number) => `Une raison ordinaire de cinquante signes, numéro ${n}.`.slice(0, 50);
  const avecRaisons = (proposes: Visage[], r: (n: number) => string) => manche({
    rang: 1, total: 2, texteHier: { ...HIER, titre: 'Un titre aussi long que le format le permet, soixante signes' },
    cartes: [
      { id: 'k1', position: 1, raison: { rang: 1, texte: r(1) }, pose: null, pourquoi: null, passee: false },
      { id: 'k2', position: 5, raison: { rang: 2, texte: r(2) }, pose: null, pourquoi: null, passee: false },
      { id: 'k3', position: 1, raison: 'cachee', pose: null, pourquoi: null, passee: false },
    ],
    proposes, raisonsHier: [1, 2, 3, 4].map((n) => ({ rang: n as 1 | 2 | 3 | 4, texte: r(n) })),
  });
  const DEUX_CERCLES = { repere: { deviner: 'en_cours' as const, repondre: 'a_venir' as const, cercles: [{ nom: 'Famille', etat: 'en_cours' as const }, { nom: 'Amis', etat: 'a_venir' as const }] } };
  const UN_CERCLE = { repere: { deviner: 'en_cours' as const, repondre: 'a_venir' as const, cercles: [] } };
  const COMPOSES = ['Marie-Charlotte', 'Jean-Baptiste', 'Anne-Sophie', 'Pierre-Alexandre', 'Marie-Christine', 'Louis-Ferdinand'].map((p, i) => v(`c-${i}`, p, p.slice(0, 1) + p.split('-')[1]?.slice(0, 1)));
  const P24 = ['Marie-Charlotte Dupontel', 'Jean-Baptiste Lefebvrier', 'Anne-Sophie Vandenberghe', 'Pierre-Alexandre Morinea', 'Marie-Christine Beaumont',
    'Charles-Édouard Lambertt', 'Louis-Ferdinand Celinier', 'Anne-Catherine Montgolfi', 'Jean-Christophe Delacroi'].map((p, i) => v(`p-${i}`, p, p.slice(0, 1) + String.fromCharCode(65 + i)));
  const AVEC_DEFI: Etat = { ...ETAT, defi: { invitant: THOMAS, faits: 3 } };
  const ETATS_UX: { cas: string; a: Aujourdhui; etat?: Etat; horsLigne?: boolean; defile?: { se: number[]; a640: number[] } }[] = [
    { cas: 'le pire et « Revoir »', a: { ...PIRE, revoirRevelation: 'revoir' } },
    { cas: 'le pire et un défi', a: PIRE, etat: AVEC_DEFI },
    { cas: 'le pire, « Revoir » et un défi', a: { ...PIRE, revoirRevelation: 'revoir' }, etat: AVEC_DEFI },
    { cas: 'le pire et « Tu as rejoint Amis. »', a: { ...PIRE, arrivee: { cercle: AMIS } } },
    { cas: 'le pire, sans réseau', a: PIRE, horsLigne: true },
    { cas: 'une manche ordinaire, « Revoir », un défi, des raisons de 50 signes', a: aujourdhui(avecRaisons(NEUF.slice(0, 3), R50), { ...UN_CERCLE, revoirRevelation: 'revoir' }), etat: AVEC_DEFI },
    { cas: 'une manche ordinaire, « Revoir », un défi, des raisons de 110 signes', a: aujourdhui(avecRaisons(NEUF.slice(0, 3), R110), { ...UN_CERCLE, revoirRevelation: 'revoir' }), etat: AVEC_DEFI },
    { cas: 'neuf visages, « Revoir », des raisons de 50 signes', a: aujourdhui(avecRaisons(NEUF, R50), { ...UN_CERCLE, revoirRevelation: 'revoir' }) },
    { cas: 'sept visages, « Revoir », des raisons de 110 signes', a: aujourdhui(avecRaisons(NEUF.slice(0, 7), R110), { ...UN_CERCLE, revoirRevelation: 'revoir' }) },
    { cas: 'six prénoms composés, « Revoir », des raisons de 110 signes', a: aujourdhui(avecRaisons(COMPOSES, R110), { ...DEUX_CERCLES, revoirRevelation: 'revoir' }) },
    { cas: 'neuf pseudos de 24 signes', a: aujourdhui(avecRaisons(P24, R110), DEUX_CERCLES) },
    // Le pire, et un autre cercle sans rien à deviner : « Rien à deviner dans Voisins aujourd'hui. » a quitté le dessous de
    // la frise pour la ligne d'avis (lotA-trois-defilements-ux.md, cas 2). Il défilait de 23, 0 et 12 px en 375 × 667,
    // et de 25, 0 et 15 px en 360 × 640 ; plus rien ne défile, avec un nom de cercle de 40 signes aussi.
    { cas: 'le pire et un autre cercle sans rien à deviner (deux cercles)',
      a: aujourdhui({ ...avecRaisons(NEUF, R110), total: 1 }, { repere: { deviner: 'en_cours', repondre: 'a_venir', cercles: [{ nom: 'Famille', etat: 'en_cours' }, { nom: 'Voisins', etat: 'rien' }] } }) },
    { cas: 'le pire et un troisième cercle sans rien à deviner',
      a: aujourdhui(avecRaisons(NEUF, R110), { repere: { deviner: 'en_cours', repondre: 'a_venir', cercles: [...DEUX_CERCLES.repere.cercles, { nom: 'Voisins', etat: 'rien' }] } }) },
    { cas: 'le pire et un autre cercle de 40 signes sans rien à deviner',
      a: aujourdhui({ ...avecRaisons(NEUF, R110), total: 1 }, { repere: { deviner: 'en_cours', repondre: 'a_venir', cercles: [{ nom: 'Famille', etat: 'en_cours' }, { nom: 'Les cousins de la branche Dupont-Lefebre', etat: 'rien' }] } }) },
    { cas: 'le pire, « Revoir », un défi, et deux autres cercles de 40 signes sans rien à deviner',
      a: aujourdhui({ ...avecRaisons(NEUF, R110), total: 1 }, { revoirRevelation: 'revoir', repere: { deviner: 'en_cours', repondre: 'a_venir', cercles: [{ nom: 'Famille', etat: 'en_cours' },
        { nom: 'Les cousins de la branche Dupont-Lefebre', etat: 'rien' }, { nom: 'Amis du club de randonnée de la Vallée 1', etat: 'rien' }] } }), etat: AVEC_DEFI },
  ];
  for (const f of [SE, A640]) {
    test(`${f.nom} : les états du tableau d’UX, et le cas sans solution ; le bouton principal se voit toujours`, async (t) => {
      for (const x of ETATS_UX) {
        const srv = serveur({ avant: x.a, ...(x.etat ? { etat: x.etat } : {}) });
        const o = await ouvrirAu(f, 'clair', srv.repondre);
        try {
          await attendreEcran(o.page, 'deviner');
          await o.page.waitForSelector('nav.rangee');
          // À l'arrivée, la ligne d'avis porte « Rien à deviner… » s'il le faut : rien ne défile.
          await o.page.evaluate('document.fonts.ready.then(() => undefined)');
          await o.page.waitForTimeout(100);
          assert.deepEqual(await pli(o.page), { deborde: 0, caches: [] }, `${x.cas}, à l'arrivée`);
          // La dernière d'abord, un visage posé, en ligne ; puis la première et la deuxième.
          await allerA(o.page, 3);
          await carteNo(o.page, 'k3').locator('.face').nth(1).click();
          await o.page.getByRole('button', { name: 'Devine aussi pourquoi' }).waitFor();
          if (x.horsLigne) {
            await o.page.evaluate("Object.defineProperty(navigator, 'onLine', { configurable: true, get: () => false }); window.dispatchEvent(new Event('offline'))");
            await o.page.waitForSelector('.hd > .reseau-entete');
          }
          const vus: number[] = [];
          for (const n of [3, 1, 2]) {
            if (n !== 3) await allerA(o.page, n);
            await o.page.evaluate('document.fonts.ready.then(() => undefined)');
            await o.page.waitForTimeout(100);
            const p = await pli(o.page);
            vus[n - 1] = p.deborde;
            const attendu = (f === SE ? x.defile?.se : x.defile?.a640)?.[n - 1] ?? 0;
            if (x.defile === undefined) assert.deepEqual(p, { deborde: 0, caches: [] }, `${x.cas}, réponse ${n}`);
            else assert.ok(p.deborde <= attendu, `${x.cas}, réponse ${n} : ${p.deborde} px (mesuré ${attendu})`);
            assert.deepEqual(await boutonEnBas(o.page), { dernier: true, ecart: 8 }, `${x.cas}, réponse ${n}`);
            assert.deepEqual(await verifierEcran(o.page), [], `${x.cas}, réponse ${n}`);
          }
          t.diagnostic(`${x.cas} : défile de ${vus.join(' / ')} px`);
          assert.deepEqual(o.erreurs, [], x.cas);
        } finally {
          await o.fermer();
        }
      }
    });
  }

  // Les visages en cinq colonnes, le nom coupé à la place réelle (lotA-revue-reponses-ux.md, 2 d ; Vérificateur, consigne 3 ;
  // garde-passer-game-design.md, point 3).
  /** Ce que montre chaque visage : son nom visible, son pseudo entier (lu par VoiceOver), ses initiales, s'il déborde,
   *  et sa colonne. */
  // `deborde` : une ligne de trop, ou une lettre hors de la place du nom sans sa marge de 4 px de chaque côté
  // (lotA-captures-da.md, partie 3) ; `texte`, l'étendue des lettres ; `colle`, l'écart entre le rond et le nom.
  const lireVisages = async (page: import('playwright-core').Page) => page.evaluate(`[...document.querySelectorAll('.guess .faces > .face')].map((f) => {
    const n = f.querySelector('.nom'); const d = f.querySelector('.dot'); const s = getComputedStyle(n);
    const bord = n.getBoundingClientRect().left + n.clientLeft;
    const [gauche, droite] = [bord + parseFloat(s.paddingLeft), bord + n.clientWidth - parseFloat(s.paddingRight)];
    const r = document.createRange(); r.selectNodeContents(n); const rs = [...r.getClientRects()].filter((x) => x.width > 0);
    const texte = { gauche: Math.min(...rs.map((x) => x.left)), droite: Math.max(...rs.map((x) => x.right)) };
    return { vu: n.textContent, pseudo: f.getAttribute('aria-label'), rond: d.textContent, ligne: Math.round(f.getBoundingClientRect().top),
      largeur: Math.round(f.getBoundingClientRect().width * 10) / 10,
      lignes: Math.round((n.getBoundingClientRect().height - parseFloat(s.paddingTop) - parseFloat(s.paddingBottom)) / parseFloat(s.lineHeight)),
      deborde: n.scrollHeight > n.clientHeight + 0.5 || texte.gauche < gauche - 0.5 || texte.droite > droite + 0.5,
      texte, colle: Math.round((n.getBoundingClientRect().top - d.getBoundingClientRect().bottom) * 10) / 10,
      rondEntier: d.scrollWidth <= d.clientWidth + 0.5 };
  })`) as Promise<{ vu: string; pseudo: string; rond: string; ligne: number; largeur: number; lignes: number; deborde: boolean;
    texte: { gauche: number; droite: number }; colle: number; rondEntier: boolean }[]>;
  /** Entre deux noms voisins d'une même rangée, 7,5 px mesurés au moins pour 8 px dessinés ; chaque nom collé à son rond,
   *  à 0,5 px au plus (lotA-bande-details-da.md, partie 3). */
  const airEtColle = (l: Awaited<ReturnType<typeof lireVisages>>, cas: string) => {
    for (const [i, a] of l.entries()) {
      assert.ok(Math.abs(a.colle) <= 0.5, `${cas} : ${a.pseudo} à ${a.colle} px de son rond`);
      const b = l[i + 1];
      if (b !== undefined && b.ligne === a.ligne) assert.ok(b.texte.gauche - a.texte.droite >= 7.5, `${cas} : ${b.texte.gauche - a.texte.droite} px entre « ${a.vu} » et « ${b.vu} »`);
    }
  };
  /** Deux noms coupés se lisent pareil : le même, ou le même début à une lettre près (« Jean-Ba… », « Jean-Be… »). */
  const confondus = (a: string, b: string) => {
    if (a === b) return true;
    if (!a.endsWith('…') || !b.endsWith('…')) return false;
    const [x, y] = [a.slice(0, -1), b.slice(0, -1)];
    return x.slice(0, -1) === y.slice(0, -1) || x.startsWith(y) || y.startsWith(x);
  };
  const avecVisages = (pseudos: string[]) => aujourdhui(manche({ proposes: pseudos.map((p, i) => v(`m-${i}`, p, p.slice(0, 1) + String.fromCharCode(65 + i))) }));
  // Les deux prénoms composés de la consigne ; des noms qui ont le même début jusqu'à la coupe ; et des paires au même
  // début qui se séparent à chaque place possible de la coupe (« Jean-Ba… », « Jean-Be… »).
  const LONG = 'Marie-Christophine';
  const PAIRES = (de: number) => [de, de + 1, de + 2, de + 3].flatMap((k) => [`${LONG.slice(0, k)}ane`, `${LONG.slice(0, k)}ette`]);
  const JEUX = [
    ['Marie-Charlotte', 'Marie-Christine', 'Hugo', 'Inès', 'Paul', 'Léa'],
    ['Marie-Christine', 'Marie-Christelle', 'Jean-Baptiste Morel', 'Jean-Baptiste Moreau', 'Hugo', 'Inès'],
    [...PAIRES(6), 'Zoé'], [...PAIRES(10), 'Zoé'],
    // Le même début et la même fin, la différence au milieu (revue des tours 2 et 3, constat 2) : ni la coupe par la fin
    // ni la coupe au milieu ne les distinguent ; la fenêtre autour de la lettre qui diffère, si.
    ['Marie-Christine Durand', 'Marie-Christelle Durand', 'Marie-Christiane Durand', 'Hugo', 'Inès', 'Paul'],
  ];
  for (const f of [SE, A640]) {
    test(`${f.nom} : les visages en cinq colonnes égales, dans l’ordre d’arrivée ; à six et plus, deux noms coupés ne se lisent jamais pareil`, async () => {
      for (const pseudos of JEUX) {
        const srv = serveur({ avant: avecVisages(pseudos) });
        const o = await ouvrirAu(f, 'clair', srv.repondre);
        try {
          await attendreEcran(o.page, 'deviner');
          await o.page.waitForSelector('.guess .faces');
          await o.page.evaluate('document.fonts.ready.then(() => undefined)');
          await o.page.waitForTimeout(150);
          const l = await lireVisages(o.page);
          // L'ordre d'arrivée, le pseudo entier pour VoiceOver, les initiales entières, une ligne, rien qui déborde.
          assert.deepEqual(l.map((x) => x.pseudo), pseudos);
          for (const x of l) assert.ok(!x.deborde && x.rondEntier && x.lignes <= 1, `${pseudos.join(',')} : ${JSON.stringify(x)}`);
          airEtColle(l, pseudos.join(','));
          // Cinq colonnes égales : cinq visages sur la première rangée, tous de même largeur.
          assert.equal(l.filter((x) => x.ligne === l[0]?.ligne).length, 5, JSON.stringify(l));
          assert.equal(new Set(l.map((x) => x.largeur)).size, 1, JSON.stringify(l.map((x) => x.largeur)));
          // Un nom coupé l'est par « … » ; deux ne se lisent jamais pareil.
          for (const x of l) assert.ok(x.vu === x.pseudo || x.vu.includes('…'), JSON.stringify(x));
          for (const [i, a] of l.entries()) for (const b of l.slice(i + 1)) assert.ok(!confondus(a.vu, b.vu), `« ${a.vu} » et « ${b.vu} »`);
          assert.deepEqual(await verifierEcran(o.page), []);
        } finally {
          await o.fermer();
        }
      }
    });
  }

  test('cinq visages ou moins : le nom sur deux lignes au plus, sans mot coupé d’une ligne à l’autre', async () => {
    const pseudos = ['Marie-Charlotte Dupontel', 'Jean-Baptiste Lefebvrier', 'Anne-Sophie Vandenberghe', 'Hugo', 'Vandenberghe'];
    const srv = serveur({ avant: avecVisages(pseudos) });
    const o = await ouvrirAu(SE, 'clair', srv.repondre);
    try {
      await attendreEcran(o.page, 'deviner');
      await o.page.waitForSelector('.guess .faces');
      await o.page.evaluate('document.fonts.ready.then(() => undefined)');
      await o.page.waitForTimeout(150);
      const l = await lireVisages(o.page);
      assert.deepEqual(l.map((x) => x.pseudo), pseudos);
      for (const x of l) assert.ok(!x.deborde && x.lignes <= 2, JSON.stringify(x));
      airEtColle(l, pseudos.join(','));
      assert.equal(l.find((x) => x.pseudo === 'Hugo')?.vu, 'Hugo');
      // Chaque passage à la ligne tombe après une espace ou un trait d'union : aucun mot coupé d'une ligne à l'autre.
      const sauts = await o.page.evaluate(`[...document.querySelectorAll('.guess .faces .nom')].flatMap((n) => {
        const t = n.firstChild; if (!t) return []; const r = document.createRange(); const avant = [];
        for (let i = 1; i < t.length; i++) {
          r.setStart(t, i - 1); r.setEnd(t, i); const a = r.getBoundingClientRect().top;
          r.setStart(t, i); r.setEnd(t, i + 1); if (r.getBoundingClientRect().top > a + 2) avant.push(t.data[i - 1]);
        }
        return avant; })`) as string[];
      for (const c of sauts) assert.ok(c === ' ' || c === '-', `un saut après « ${c} »`);
    } finally {
      await o.fermer();
    }
  });

  // La phrase de retour d'un défi arrêté pendant qu'il était ouvert (D-117, point 3 d ; defi-arrete-sur-deviner-ux.md) :
  // écrite par l'écran du défi (lot 7, à l'intégration) ; ici, par le module lui-même, avec la clé d'essai.
  const annoncer = (page: import('playwright-core').Page) => page.evaluate(`Promise.all([import('./ecrans/deviner.js'), import('./textes.js')])
    .then(([m, x]) => m.annoncerSurDeviner(x.TEXTES.compte.essaiDefiArrete))`);
  const PHRASE = 'Ton défi s’arrête là. Il faudra une nouvelle invitation.';
  /** La ligne d'avis du bas : son texte, et si elle tient sur une ligne (sa hauteur réservée, rien qui dépasse). */
  const ligneDuBas = async (page: import('playwright-core').Page, ou = '.bas') => page.evaluate(`(() => {
    const p = document.querySelector('section.ecran ${ou} .avis-ligne'); const r = document.createRange(); r.selectNodeContents(p);
    const lignes = new Set([...r.getClientRects()].map((x) => Math.round(x.top))).size;
    return { texte: p.textContent.replace(/\\s+/g, ' ').trim(), uneLigne: lignes <= 1 && p.scrollWidth <= p.clientWidth + 0.5
      && p.getBoundingClientRect().height <= parseFloat(getComputedStyle(p).minHeight) + 0.5 };
  })()`) as Promise<{ texte: string; uneLigne: boolean }>;

  describe('« Rien à deviner dans {nom} aujourd’hui. » dans la ligne d’avis (lotA-trois-defilements-ux.md, cas 2)', () => {
    const C40 = 'Les cousins de la branche Dupont-Lefebre';
    const C40B = 'Amis du club de randonnée de la Vallée 1';
    const avec = (vides: string[]) => aujourdhui(manche(), { repere: { deviner: 'en_cours', repondre: 'a_venir',
      cercles: [{ nom: 'Famille', etat: 'en_cours' }, ...vides.map((nom) => ({ nom, etat: 'rien' as const }))] } });
    /** La ligne d'avis de l'écran : son texte (que VoiceOver lit), sa voix (gris, italique), une ligne, et les noms coupés. */
    const laLigne = (page: import('playwright-core').Page) => page.evaluate(`(() => {
      const p = document.querySelector('section.ecran .avis-ligne'); const s = getComputedStyle(p);
      const t = document.createElement('span'); t.style.color = 'var(--muted)'; document.body.append(t); const gris = getComputedStyle(t).color; t.remove();
      // Les lignes : les hauts des morceaux de texte (les boîtes des morceaux, elles, commencent plus haut).
      const w = document.createTreeWalker(p, NodeFilter.SHOW_TEXT); const hauts = new Set();
      for (let n = w.nextNode(); n; n = w.nextNode()) { const r = document.createRange(); r.selectNodeContents(n); for (const x of r.getClientRects()) if (x.width > 0) hauts.add(Math.round(x.top)); }
      return { texte: p.textContent.replace(/\\s+/g, ' '), rien: p.classList.contains('rien'), voix: s.color === gris && s.fontStyle === 'italic',
        uneLigne: p.getBoundingClientRect().height <= parseFloat(s.minHeight) + 0.5 && hauts.size <= 1
          && [...p.children].every((e) => e.getBoundingClientRect().right <= p.getBoundingClientRect().right + 0.5) && p.getBoundingClientRect().right <= innerWidth,
        coupes: [...p.querySelectorAll('.rien-nom')].filter((n) => n.scrollWidth > n.clientWidth + 0.5).length,
        sousLaFrise: [...document.querySelectorAll('section.ecran .corps *')].some((e) => e.children.length === 0 && e.textContent.startsWith('Rien à deviner')) };
    })()`) as Promise<{ texte: string; rien: boolean; voix: boolean; uneLigne: boolean; coupes: number; sousLaFrise: boolean }>;

    test('iPhone SE : elle paraît à l’arrivée, reste d’une réponse à l’autre, part au premier geste ; revient à l’arrivée suivante', async () => {
      const srv = serveur({ avant: avec(['Voisins']) });
      const o = await ouvrirPage({ taille: 'iphoneSE', pont: { jeton: 'j'.repeat(43) }, api: srv.repondre });
      const RIEN = 'Rien à deviner dans Voisins aujourd’hui.';
      try {
        await attendreEcran(o.page, 'deviner');
        await o.page.waitForSelector('nav.rangee');
        assert.deepEqual(await laLigne(o.page), { texte: RIEN, rien: true, voix: true, uneLigne: true, coupes: 0, sousLaFrise: false });
        await o.page.getByRole('button', { name: 'Réponse suivante' }).click();
        await attendre(async () => (await lireRangee(o.page)).courante === 1);
        assert.equal((await laLigne(o.page)).texte, RIEN, 'elle reste');
        // Le premier geste envoyé : elle part, et ne revient pas d'une réponse à l'autre.
        await carteNo(o.page, 'k2').getByRole('button', { name: 'Hugo' }).click();
        await attendre(async () => srv.corpsDe('POST /api/deviner/poser').length === 1);
        await attendre(async () => (await laLigne(o.page)).texte === '');
        await allerA(o.page, 1);
        assert.equal((await laLigne(o.page)).texte, '');
        // Une nouvelle arrivée : Le Cercle, puis Aujourd'hui.
        await o.page.click('.tabbar [data-onglet="cercle"]');
        await attendre(async () => (await o.page.locator('section.ecran').getAttribute('data-ecran')) !== 'deviner');
        await o.page.click('.tabbar [data-onglet="aujourdhui"]');
        await attendreEcran(o.page, 'deviner');
        await attendre(async () => (await laLigne(o.page)).texte === RIEN);
        assert.deepEqual(o.erreurs, []);
      } finally {
        await o.fermer();
      }
    });

    for (const f of [SE, A640]) {
      test(`${f.nom} : deux cercles vides, une phrase ; un nom de 40 signes se coupe seul, sur une ligne, VoiceOver lit le nom entier`, async () => {
        const CAS: [string[], string, number][] = [
          [['Voisins', 'Club'], 'Rien à deviner dans Voisins et Club aujourd’hui.', 0],
          [[C40], `Rien à deviner dans ${C40} aujourd’hui.`, 1],
          [[C40, C40B], `Rien à deviner dans ${C40} et ${C40B} aujourd’hui.`, 2],
        ];
        for (const [vides, texte, coupes] of CAS) {
          const srv = serveur({ avant: avec(vides) });
          const o = await ouvrirAu(f, 'clair', srv.repondre);
          try {
            await attendreEcran(o.page, 'deviner');
            await o.page.waitForSelector('nav.rangee');
            await o.page.evaluate('document.fonts.ready.then(() => undefined)');
            await o.page.waitForTimeout(100);
            assert.deepEqual(await laLigne(o.page), { texte, rien: true, voix: true, uneLigne: true, coupes, sousLaFrise: false }, texte);
            assert.deepEqual(await pli(o.page), { deborde: 0, caches: [] }, texte);
          } finally {
            await o.fermer();
          }
        }
      });
    }

    test('l’ordre de la ligne d’avis : le message d’un geste, puis la phrase de retour du défi, puis « Rien à deviner… »', async () => {
      // Revue de Cohérence, partie 2 : une règle, un test par conflit.
      const offerte = [{ fichier: 'ecrans/compte.js', de: 'export function prendreAvisDuRetour() {',
        par: `globalThis.__pris = 0;\nexport function prendreAvisDuRetour() { globalThis.__pris += 1; return globalThis.__pris === 1 ? ${JSON.stringify(PHRASE)} : null; }\nfunction prendreAvisDuRetourDuLot7() {` }];
      // La phrase de retour passe devant « Rien à deviner… » ; partie au premier geste, « Rien… » ne revient pas.
      const srv = serveur({ avant: avec(['Voisins']) });
      const o = await ouvrirPage({ taille: 'iphoneSE', pont: { jeton: 'j'.repeat(43) }, api: srv.repondre, remplacer: offerte });
      try {
        await attendreEcran(o.page, 'deviner');
        await attendre(async () => (await laLigne(o.page)).texte === PHRASE);
        assert.equal((await laLigne(o.page)).rien, false);
      } finally {
        await o.fermer();
      }
      // Le message d'un geste passe devant : un geste refusé (« Trop de demandes… »).
      const srv2 = serveur({ avant: avec(['Voisins']), geste: (_n, route) => (route === 'POST /api/deviner/poser' ? erreur('trop_de_demandes', 429) : undefined) });
      const o2 = await ouvrirPage({ taille: 'iphoneSE', pont: { jeton: 'j'.repeat(43) }, api: srv2.repondre });
      try {
        await attendreEcran(o2.page, 'deviner');
        await attendre(async () => (await laLigne(o2.page)).rien);
        await carteNo(o2.page, 'k1').getByRole('button', { name: 'Hugo' }).click();
        await attendre(async () => (await laLigne(o2.page)).texte.startsWith('Trop de demandes'));
        assert.equal((await laLigne(o2.page)).rien, false);
      } finally {
        await o2.fermer();
      }
      // Sans réseau, rien ne se dispute : le message dans la ligne de l'en-tête, « Rien à deviner… » dans la ligne d'avis.
      const srv3 = serveur({ avant: avec(['Voisins']) });
      const o3 = await ouvrirPage({ taille: 'iphoneSE', pont: { jeton: 'j'.repeat(43) }, api: srv3.repondre });
      try {
        await attendreEcran(o3.page, 'deviner');
        await attendre(async () => (await laLigne(o3.page)).rien);
        await o3.page.evaluate("Object.defineProperty(navigator, 'onLine', { configurable: true, get: () => false }); window.dispatchEvent(new Event('offline'))");
        await o3.page.waitForSelector('.hd > .reseau-entete');
        assert.equal(await o3.page.locator('.hd > .reseau-entete').innerText(), 'Pas de connexion. Elenchos réessaie tout seul.');
        const l = await laLigne(o3.page);
        assert.deepEqual([l.texte, l.rien], ['Rien à deviner dans Voisins aujourd’hui.', true]);
        assert.equal(await o3.page.locator('section.ecran .avis-ligne.reseau-sur-place').count(), 0);
      } finally {
        await o3.fermer();
      }
    });
  });

  const NON_OUVERTE = aujourdhui({ type: 'deviner', ouverte: false, cercle: FAMILLE, rang: 1, total: 2 }, { repere: PIRE.repere });
  for (const f of [SE, A640]) {
    test(`${f.nom} : la phrase de retour, au pire cas, survit à l’ouverture de la manche, tient sur une ligne, rien ne défile ; elle reste, puis part au premier geste`, async () => {
      const srv = serveur({ avant: NON_OUVERTE, ouverte: PIRE.etape as Extract<EtapeDeviner, { ouverte: true }> });
      let lacher = () => {};
      const tenue = new Promise<void>((r) => { lacher = r; });
      let ouvrir = () => {};
      const ouverture = new Promise<void>((r) => { ouvrir = r; });
      let premiere = true;
      const api = async (d: Demande) => {
        if (d.route === 'GET /api/aujourdhui' && premiere) { premiere = false; await tenue; }
        if (d.route === 'POST /api/deviner/ouvrir') await ouverture;
        return srv.repondre(d);
      };
      const o = await ouvrirAu(f, 'clair', api);
      try {
        await o.page.waitForSelector('section.ecran');
        await annoncer(o.page);
        lacher();
        // La manche pas encore ouverte : la ligne d'avis est dans le corps ; la phrase s'y écrit, sur une ligne.
        await attendreEcran(o.page, 'deviner');
        await attendre(async () => (await ligneDuBas(o.page, '.corps')).texte === PHRASE);
        assert.deepEqual(await ligneDuBas(o.page, '.corps'), { texte: PHRASE, uneLigne: true });
        ouvrir();
        await o.page.waitForSelector('.guess');
        await o.page.evaluate('document.fonts.ready.then(() => undefined)');
        assert.deepEqual(srv.corpsDe('POST /api/deviner/ouvrir'), [{ cercle: FAMILLE.id }]);
        await attendre(async () => (await ligneDuBas(o.page)).texte === PHRASE);
        for (const n of [1, 3]) {
          if (n > 1) await allerA(o.page, n);
          await o.page.waitForTimeout(100);
          assert.deepEqual(await ligneDuBas(o.page), { texte: PHRASE, uneLigne: true }, `réponse ${n}`);
          assert.deepEqual(await pli(o.page), { deborde: 0, caches: [] }, `réponse ${n}`);
          assert.deepEqual(await verifierEcran(o.page), [], `réponse ${n}`);
        }
        // Elle reste : « Réponse suivante », la rangée (au-dessus), « Relire », le retour au premier plan.
        await allerA(o.page, 1);
        await o.page.getByRole('button', { name: 'Réponse suivante' }).click();
        await attendre(async () => (await lireRangee(o.page)).courante === 1);
        await o.page.getByRole('button', { name: 'Relire' }).click();
        await o.page.waitForSelector('.feuille');
        await o.page.locator('.voile').click({ position: { x: 20, y: 20 } });
        await attendre(async () => (await o.page.locator('.feuille').count()) === 0);
        await apresLaFeuille(o.page);
        if (f.porte === 'app') await o.page.evaluate(`globalThis.__fauxPont.emettre('App', 'resume', {})`);
        else await o.page.evaluate(`document.dispatchEvent(new Event('visibilitychange'))`);
        await o.page.waitForTimeout(300);
        assert.equal((await ligneDuBas(o.page)).texte, PHRASE, 'elle reste');
        // Le premier geste envoyé : elle part.
        await carteNo(o.page, 'k2').getByRole('button', { name: 'Hugo' }).click();
        await attendre(async () => srv.corpsDe('POST /api/deviner/poser').length === 1);
        await attendre(async () => (await ligneDuBas(o.page)).texte === '');
        assert.deepEqual(o.erreurs, []);
      } finally {
        lacher();
        ouvrir();
        await o.fermer();
      }
    });
  }

  test('la phrase de retour part quand le joueur quitte Deviner, et le message d’un geste prend sa place', async () => {
    const srv = serveur({ avant: aujourdhui(manche()), geste: (_n, route) => (route === 'POST /api/deviner/passer' ? null : undefined) });
    const o = await ouvrirPage({ pont: { jeton: 'j'.repeat(43) }, api: srv.repondre });
    try {
      await attendreEcran(o.page, 'deviner');
      await annoncer(o.page);
      // Le prochain dessin la montre (ici, un retour au premier plan).
      await o.page.evaluate(`globalThis.__fauxPont.emettre('App', 'resume', {})`);
      await attendre(async () => (await ligneDuBas(o.page)).texte === PHRASE);
      await o.page.click('.tabbar [data-onglet="moi"]');
      await attendre(async () => (await o.page.locator('section.ecran[data-ecran="deviner"]').count()) === 0);
      await o.page.click('.tabbar [data-onglet="aujourdhui"]');
      await attendreEcran(o.page, 'deviner');
      await o.page.waitForTimeout(200);
      assert.equal((await ligneDuBas(o.page)).texte, '', 'partie avec Deviner');
      // De nouveau, puis « Passer » qui ne part pas : « Pas encore envoyé… » prend la ligne.
      await annoncer(o.page);
      await o.page.evaluate(`globalThis.__fauxPont.emettre('App', 'resume', {})`);
      await attendre(async () => (await ligneDuBas(o.page)).texte === PHRASE);
      await carteNo(o.page, 'k1').getByRole('button', { name: 'Passer' }).click();
      await attendre(async () => (await ligneDuBas(o.page)).texte.startsWith('Pas encore envoyé.'));
    } finally {
      await o.fermer();
    }
  });

  // Le branchement du lot 7 (lot7-ecrans-phase4-construit.md, partie 6) : `prendreAvisDuRetour()`, exportée par
  // ecrans/compte.js, rend la phrase une fois, puis null. Ici, le test la remplace dans le fichier servi par une
  // fonction qui la rend telle que le lot 7 la décrit, et compte ses appels ; la vraie, renommée, ne sert pas. Depuis
  // l'intégration 3, la vraie existe : le test ne l'ajoute plus, il la remplace (deux exports du même nom ne se
  // chargent pas).
  const avecLeLot7 = [{ fichier: 'ecrans/compte.js', de: 'export function prendreAvisDuRetour() {',
    par: `globalThis.__pris = 0;\nexport function prendreAvisDuRetour() { globalThis.__pris += 1; return globalThis.__pris === 1 ? ${JSON.stringify(PHRASE)} : null; }\nfunction prendreAvisDuRetourDuLot7() {` }];
  test('le lot 7 branché : la phrase prise une fois avant Deviner, gardée par Deviner, partie au premier geste ; Répondre ne la prend pas', async () => {
    const srv = serveur({ avant: aujourdhui(manche()) });
    const o = await ouvrirPage({ pont: { jeton: 'j'.repeat(43) }, api: srv.repondre, remplacer: avecLeLot7 });
    try {
      await attendreEcran(o.page, 'deviner');
      await attendre(async () => (await ligneDuBas(o.page)).texte === PHRASE);
      // Les dessins suivants la redemandent : elle est rendue null, Deviner la garde.
      await allerA(o.page, 2);
      await o.page.evaluate(`globalThis.__fauxPont.emettre('App', 'resume', {})`);
      await o.page.waitForTimeout(300);
      assert.equal((await ligneDuBas(o.page)).texte, PHRASE);
      assert.ok((await o.page.evaluate('globalThis.__pris')) as number >= 2, 'redemandée à chaque dessin de Deviner');
      // Le premier geste envoyé l'efface.
      await carteNo(o.page, 'k2').getByRole('button', { name: 'Hugo' }).click();
      await attendre(async () => (await ligneDuBas(o.page)).texte === '');
      assert.deepEqual(o.erreurs, []);
    } finally {
      await o.fermer();
    }
    // Sur Répondre, Aujourd'hui ne la prend pas : le lot 7 l'y écrit lui-même.
    const srv2 = serveur({ avant: aujourdhui({ type: 'repondre', rienADeviner: null, texte: { id: 'T05', titre: 'Un titre', lignes: ['Une.', 'Deux.', 'Trois.'], raisons: [...RAISONS] } },
      { repere: { deviner: 'fait', repondre: 'en_cours', cercles: [] } }) });
    const o2 = await ouvrirPage({ pont: { jeton: 'j'.repeat(43) }, api: srv2.repondre, remplacer: avecLeLot7 });
    try {
      await attendreEcran(o2.page, 'repondre');
      await o2.page.waitForTimeout(200);
      assert.equal(await o2.page.evaluate('globalThis.__pris'), 0);
    } finally {
      await o2.fermer();
    }
  });

  test('le lot 7 branché : pendant le refus après 18h, la phrase n’est pas prise ; elle l’est quand la manche se redessine', async () => {
    // Revue des tours 2 et 3, remarque 5 : prise seulement quand Deviner dessine une manche, jamais notée vue sans s'être
    // montrée.
    const offerte = [{ fichier: 'ecrans/compte.js', de: 'export function prendreAvisDuRetour() {',
      par: `globalThis.__pris = 0; globalThis.__offrir = false;\nexport function prendreAvisDuRetour() { if (!globalThis.__offrir || globalThis.__pris > 0) return null; globalThis.__pris += 1; return ${JSON.stringify(PHRASE)}; }\nfunction prendreAvisDuRetourDuLot7() {` }];
    let fermee = true;
    const srv = serveur({ avant: aujourdhui(manche()), geste: (_n, route) => (route === 'POST /api/deviner/poser' && fermee ? erreur('manche_fermee', 409) : undefined) });
    const o = await ouvrirPage({ pont: { jeton: 'j'.repeat(43) }, api: srv.repondre, remplacer: offerte });
    try {
      await attendreEcran(o.page, 'deviner');
      await carteNo(o.page, 'k1').getByRole('button', { name: 'Thomas' }).click();
      await attendreEcran(o.page, 'manche_fermee');
      // La phrase arrive pendant le refus ; un redessin (retour au premier plan) ne la prend pas.
      await o.page.evaluate('globalThis.__offrir = true');
      await o.page.evaluate(`globalThis.__fauxPont.emettre('App', 'resume', {})`);
      await o.page.waitForTimeout(400);
      assert.equal(await o.page.evaluate('globalThis.__pris'), 0, 'prise pendant le refus');
      await attendreEcran(o.page, 'manche_fermee');
      // « Continuer » : la manche se redessine, la phrase est prise et se montre.
      fermee = false;
      await o.page.getByRole('button', { name: 'Continuer' }).click();
      await attendreEcran(o.page, 'deviner');
      await attendre(async () => (await ligneDuBas(o.page)).texte === PHRASE);
      assert.equal(await o.page.evaluate('globalThis.__pris'), 1);
      // Une phrase du jeu : jamais le dessin du bandeau.
      assert.equal(await o.page.locator('.reseau-sur-place').count(), 0);
      assert.deepEqual(o.erreurs, []);
    } finally {
      await o.fermer();
    }
  });

  test('une carte passée : les visages gardent leur aspect (un visage posé ailleurs à 0,35), la raison passe en gris par sa couleur', async () => {
    // Direction artistique, lotA-captures-da.md, partie 1 : on estompe ce qu'on lit, jamais ce qu'on touche.
    const PASSEE = aujourdhui(manche({ cartes: cartes().map((k) => (k.id === 'k1' ? { ...k, passee: true } : k.id === 'k2' ? { ...k, pose: 'm-hugo' } : k)) }));
    for (const theme of ['clair', 'sombre'] as const) {
      const srv = serveur({ avant: PASSEE });
      const o = await ouvrirPage({ theme, pont: { jeton: 'j'.repeat(43) }, api: srv.repondre });
      try {
        await attendreEcran(o.page, 'deviner');
        await carteNo(o.page, 'k1').locator('.passee-mot').waitFor();
        const l = await o.page.evaluate(`(() => {
          const k = document.querySelector('.guess[data-carte="k1"]');
          const op = (e) => { let o = 1; for (let x = e; x && x !== document.body; x = x.parentElement) o *= Number(getComputedStyle(x).opacity); return Math.round(o * 100) / 100; };
          const t = document.createElement('span'); t.style.color = 'var(--muted)'; document.body.append(t); const gris = getComputedStyle(t).color; t.remove();
          const ans = k.querySelector('.ans');
          return { visages: [...k.querySelectorAll('.face')].map((f) => [f.getAttribute('aria-label'), op(f)]), raison: op(ans), gris: getComputedStyle(ans).color === gris,
            titre: op(k.querySelector('.pos')) };
        })()`);
        assert.deepEqual(l, { visages: [['Thomas', 1], ['Hugo', 0.35], ['Inès', 1], ['Paul', 1]], raison: 1, gris: true, titre: 1 }, theme);
      } finally {
        await o.fermer();
      }
    }
  });

  test('« Ça n’a pas marché », sur la ligne d’avis de Deviner : un état du système, avec la bande', async () => {
    // Elle n'apparaîtrait jamais quand le réseau, le serveur et l'envoi marchent (lotA-bande-details-da.md, partie 1).
    const srv = serveur({ avant: aujourdhui(manche()), geste: (_n, route) => (route === 'POST /api/deviner/passer' ? erreur('interne', 500) : undefined) });
    const o = await ouvrirPage({ taille: 'iphoneSE', pont: { jeton: 'j'.repeat(43) }, api: srv.repondre });
    try {
      await attendreEcran(o.page, 'deviner');
      await o.page.waitForTimeout(700);
      await carteNo(o.page, 'k1').getByRole('button', { name: 'Passer' }).click();
      await attendre(async () => (await o.page.locator('section.ecran .avis-ligne').innerText()).startsWith('Ça n’a pas marché'));
      assert.equal(await o.page.locator('section.ecran .avis-ligne.reseau-sur-place').count(), 1);
      assert.deepEqual(await verifierEcran(o.page), []);
    } finally {
      await o.fermer();
    }
  });

  test('un « Passer » qui échoue ne garde pas sa carte notée : quand elle paraît « Passée » plus tard, la main n’y saute pas', async () => {
    // Revue des tours 2 et 3, remarque 8.
    const srv = serveur({ avant: aujourdhui(manche()), geste: (_n, route) => (route === 'POST /api/deviner/passer' ? erreur('trop_de_demandes', 429) : undefined) });
    const o = await ouvrirPage({ pont: { jeton: 'j'.repeat(43) }, api: srv.repondre });
    try {
      await attendreEcran(o.page, 'deviner');
      await o.page.waitForTimeout(700);
      await carteNo(o.page, 'k1').getByRole('button', { name: 'Passer' }).click();
      await attendre(async () => (await o.page.locator('section.ecran .avis-ligne').innerText()).startsWith('Trop de demandes'));
      // Un état du système : le dessin du bandeau (lotA-captures-da.md, partie 2).
      assert.equal(await o.page.locator('section.ecran .avis-ligne.reseau-sur-place').count(), 1);
      // Plus tard, la réponse 1 est passée d'un autre appareil : le geste suivant, sur la réponse 2, le rapporte ; au
      // retour sur la réponse 1, « Passée » paraît, et la main va à la question, sans passer par « Passée ».
      const ouverte = aujourdhui(manche()).etape as Extract<EtapeDeviner, { ouverte: true }>;
      srv.remettre(aujourdhui({ ...ouverte, cartes: ouverte.cartes.map((k) => (k.id === 'k1' ? { ...k, pose: null, pourquoi: null, passee: true } : k)) }));
      await allerA(o.page, 2);
      await carteNo(o.page, 'k2').getByRole('button', { name: 'Hugo' }).click();
      await attendre(async () => (await lireRangee(o.page)).ronds[0] === '–');
      await o.page.evaluate(`globalThis.__mains = []; document.addEventListener('focusin', (ev) => globalThis.__mains.push(ev.target.className || ev.target.tagName))`);
      await allerA(o.page, 1);
      await carteNo(o.page, 'k1').locator('.passee-mot').waitFor();
      await o.page.waitForTimeout(300);
      // Le rond touché de la rangée, puis la question ; jamais « Passée ».
      assert.deepEqual(await o.page.evaluate('globalThis.__mains'), ['page passee', 'q']);
      assert.deepEqual(o.erreurs, []);
    } finally {
      await o.fermer();
    }
  });

  test('« Réponse suivante » et la rangée donnent la main à la question ; « Passer » sur la dernière y reste', async () => {
    const srv = serveur({ avant: aujourdhui(manche()) });
    const o = await ouvrirPage({ pont: { jeton: 'j'.repeat(43) }, api: srv.repondre });
    try {
      await attendreEcran(o.page, 'deviner');
      await o.page.getByRole('button', { name: 'Réponse suivante' }).click();
      await attendre(async () => un(await o.page.evaluate('document.activeElement?.textContent ?? ""') as string) === 'À qui est cette réponse ?');
      await allerA(o.page, 3);
      await attendre(async () => un(await o.page.evaluate('document.activeElement?.textContent ?? ""') as string) === 'À qui est cette réponse ?');
      await carteNo(o.page, 'k3').getByRole('button', { name: 'Passer' }).click();
      await attendre(async () => (await lireRangee(o.page)).ronds[2] === '–');
      assert.equal((await lireRangee(o.page)).courante, 2, 'la dernière, toujours');
      assert.equal(await o.page.getByRole('button', { name: 'Valider' }).count(), 1);
    } finally {
      await o.fermer();
    }
  });

  test('une seule réponse : ni rangée ni « Réponse suivante », « Valider » tout de suite', async () => {
    const srv = serveur({ avant: aujourdhui(manche({ cartes: cartes().slice(0, 1) })) });
    const o = await ouvrirPage({ pont: { jeton: 'j'.repeat(43) }, api: srv.repondre });
    try {
      await attendreEcran(o.page, 'deviner');
      await o.page.waitForSelector('.guess');
      assert.equal(await o.page.locator('nav.rangee').count(), 0);
      assert.equal(await o.page.getByRole('button', { name: 'Réponse suivante' }).count(), 0);
      assert.equal(await o.page.getByRole('button', { name: 'Valider' }).count(), 1);
      assert.equal((await languette(o.page)).languette, false, 'sans rangée, pas de languette');
    } finally {
      await o.fermer();
    }
  });

  // La garde de « Valider » et de « Passer » (revue de code du lot A, constat 1 ; lotA-revue-reponses-ux.md, 1) : 0,6 s
  // après l'arrivée, grisés, ils ne répondent pas. Les touchers sont posés à l'endroit du bouton, sans attendre qu'il
  // soit actif, comme un doigt.
  const centre = async (page: import('playwright-core').Page, nom: string) => {
    const b = await page.getByRole('button', { name: nom }).boundingBox();
    assert.ok(b, nom);
    return { x: b.x + b.width / 2, y: b.y + b.height / 2 };
  };
  const inactif = async (page: import('playwright-core').Page, nom: string) => (await page.getByRole('button', { name: nom }).getAttribute('aria-disabled')) === 'true';
  for (const sorte of ['deux touchers', 'un double clic'] as const) {
    test(`la garde : ${sorte} sur « Réponse suivante », avant la dernière, ne valide pas la manche`, async () => {
      const srv = serveur({ avant: aujourdhui(manche()) });
      const o = await ouvrirPage({ pont: { jeton: 'j'.repeat(43) }, api: srv.repondre });
      try {
        await attendreEcran(o.page, 'deviner');
        await allerA(o.page, 2);
        const { x, y } = await centre(o.page, 'Réponse suivante');
        if (sorte === 'deux touchers') {
          await o.page.mouse.click(x, y);
          await o.page.waitForTimeout(80);
          await o.page.mouse.click(x, y);
        } else {
          await o.page.mouse.dblclick(x, y);
        }
        assert.equal((await lireRangee(o.page)).courante, 2);
        assert.ok(await inactif(o.page, 'Valider'), 'Valider grisé pendant la garde');
        await o.page.waitForTimeout(300);
        assert.deepEqual(srv.corpsDe('POST /api/deviner/valider'), []);
        // La garde finie, « Valider » se touche, au même endroit.
        await attendre(async () => !(await inactif(o.page, 'Valider')), 1500);
        await o.page.mouse.click(x, y);
        await attendre(async () => srv.corpsDe('POST /api/deviner/valider').length === 1);
        assert.deepEqual(o.erreurs, []);
      } finally {
        await o.fermer();
      }
    });
  }

  // « Passer » reste sur la carte (passer-reste-sur-la-carte-ux.md, points 1 à 4 et 8).
  test('deux touchers rapides sur « Passer » de la réponse 1 ne passent qu’elle : l’écran reste dessus, la réponse 2 reste vide', async () => {
    const srv = serveur({ avant: aujourdhui(manche()) });
    const o = await ouvrirPage({ pont: { jeton: 'j'.repeat(43) }, api: srv.repondre });
    try {
      await attendreEcran(o.page, 'deviner');
      const tete = await carteNo(o.page, 'k1').locator('.tete-reponse').boundingBox();
      const visages = await carteNo(o.page, 'k1').locator('.faces').boundingBox();
      const { x, y } = await centre(o.page, 'Passer');
      await o.page.mouse.click(x, y);
      await o.page.waitForTimeout(80);
      await o.page.mouse.click(x, y);
      await attendre(async () => (await lireRangee(o.page)).ronds[0] === '–');
      // Le second toucher, après la réponse du serveur : « Passée » est un texte, il ne fait rien.
      await o.page.mouse.click(x, y);
      await o.page.waitForTimeout(300);
      assert.deepEqual(srv.corpsDe('POST /api/deviner/passer'), [{ carte: 'k1' }]);
      const r = await lireRangee(o.page);
      assert.deepEqual([r.courante, r.ronds], [0, ['–', '', '']]);
      assert.deepEqual((await carteNo(o.page, 'k1').locator('.tete-reponse > *').allInnerTexts()).map(un), ['Défavorable', 'Passée']);
      assert.equal(await carteNo(o.page, 'k1').getByRole('button', { name: 'Passer' }).count(), 0);
      // La même hauteur : ni la raison ni les visages ne bougent.
      assert.deepEqual(await carteNo(o.page, 'k1').locator('.tete-reponse').boundingBox(), tete);
      assert.deepEqual(await carteNo(o.page, 'k1').locator('.faces').boundingBox(), visages);
      assert.deepEqual(await verifierEcran(o.page), []);
    } finally {
      await o.fermer();
    }
  });

  test('au clavier, « Passer » : la main va sur « Passée », qui est lu', async () => {
    const srv = serveur({ avant: aujourdhui(manche()) });
    const o = await ouvrirPage({ pont: { jeton: 'j'.repeat(43) }, api: srv.repondre });
    try {
      await attendreEcran(o.page, 'deviner');
      await carteNo(o.page, 'k1').getByRole('button', { name: 'Passer' }).focus();
      await o.page.keyboard.press('Enter');
      await attendre(async () => (await lireRangee(o.page)).ronds[0] === '–');
      await attendre(async () => un(await o.page.evaluate('document.activeElement?.textContent ?? ""') as string) === 'Passée');
      assert.equal(await o.page.evaluate('document.activeElement.closest(".guess")?.getAttribute("data-carte")'), 'k1');
    } finally {
      await o.fermer();
    }
  });

  test('« Passer » qui ne part pas : l’écran reste sur la réponse, « Passer » reste, « Pas encore envoyé… » dans la ligne d’avis', async () => {
    const srv = serveur({ avant: aujourdhui(manche()), geste: (_n, route) => (route === 'POST /api/deviner/passer' ? null : undefined) });
    const o = await ouvrirPage({ pont: { jeton: 'j'.repeat(43) }, api: srv.repondre });
    try {
      await attendreEcran(o.page, 'deviner');
      await carteNo(o.page, 'k1').getByRole('button', { name: 'Passer' }).click();
      await attendre(async () => un(await o.page.locator('.bas .avis-ligne').innerText()).startsWith('Pas encore envoyé.'));
      assert.equal((await lireRangee(o.page)).courante, 0);
      assert.equal(await carteNo(o.page, 'k1').getByRole('button', { name: 'Passer' }).count(), 1);
      assert.deepEqual((await lireRangee(o.page)).ronds, ['', '', '']);
    } finally {
      await o.fermer();
    }
  });

  for (const avant of [3, 1]) {
    test(`la garde : après le « Valider » d’une manche de ${avant} réponse${avant > 1 ? 's' : ''}, celui d’une manche d’une seule réponse attend`, async () => {
      const amis = aujourdhui(manche({ cercle: AMIS, rang: 2, total: 2, cartes: cartes().slice(0, 1) }));
      const srv = serveur({ avant: aujourdhui(manche({ rang: 1, total: 2, cartes: cartes().slice(0, avant) })), apresValider: amis });
      const o = await ouvrirPage({ pont: { jeton: 'j'.repeat(43) }, api: srv.repondre });
      try {
        await attendreEcran(o.page, 'deviner');
        if (avant > 1) await allerA(o.page, avant);
        await attendre(async () => !(await inactif(o.page, 'Valider')), 1500);
        const { x, y } = await centre(o.page, 'Valider');
        await o.page.mouse.click(x, y);
        await attendre(async () => (await texte(o.page)).includes('Amis · 2 sur 2'));
        assert.ok(await inactif(o.page, 'Valider'), 'le « Valider » de la manche suivante grisé');
        await o.page.mouse.click(x, y);
        await o.page.waitForTimeout(300);
        assert.deepEqual(srv.corpsDe('POST /api/deviner/valider'), [{ cercle: FAMILLE.id }]);
        await attendre(async () => !(await inactif(o.page, 'Valider')), 1500);
      } finally {
        await o.fermer();
      }
    });
  }

  // La garde se lève sur place, sans redessin : la main de VoiceOver et de TalkBack reste sur le bouton (Vérificateur,
  // réponses d'UX à la revue du lot A, consigne 1).
  test('la garde se lève sans redessin : la main reste sur « Valider », le même bouton, avant et après les 0,6 s', async () => {
    const srv = serveur({ avant: aujourdhui(manche()) });
    const o = await ouvrirPage({ pont: { jeton: 'j'.repeat(43) }, api: srv.repondre });
    try {
      await attendreEcran(o.page, 'deviner');
      await allerA(o.page, 3);
      assert.ok(await inactif(o.page, 'Valider'), 'Valider grisé');
      await o.page.getByRole('button', { name: 'Valider' }).focus();
      assert.equal(await o.page.evaluate(`(globalThis.__avant = document.activeElement, document.activeElement.textContent.trim())`), 'Valider');
      await attendre(async () => !(await inactif(o.page, 'Valider')), 1500);
      assert.equal(await o.page.evaluate('document.activeElement === globalThis.__avant && globalThis.__avant.isConnected'), true, 'le même bouton, toujours là, a la main');
      // La garde levée, le geste part au clavier.
      await o.page.keyboard.press('Enter');
      await attendre(async () => srv.corpsDe('POST /api/deviner/valider').length === 1);
    } finally {
      await o.fermer();
    }
  });

  test('la garde : l’écran rouvert sur la dernière réponse la reprend ; poser un visage ne la relance pas', async () => {
    const srv = serveur({ avant: aujourdhui(manche()) });
    const o = await ouvrirPage({ pont: { jeton: 'j'.repeat(43) }, api: srv.repondre });
    try {
      await attendreEcran(o.page, 'deviner');
      await allerA(o.page, 3);
      await attendre(async () => !(await inactif(o.page, 'Valider')), 1500);
      await carteNo(o.page, 'k3').getByRole('button', { name: 'Hugo' }).click();
      await attendre(async () => (await carteNo(o.page, 'k3').getByRole('button', { name: 'Hugo' }).getAttribute('aria-pressed')) === 'true');
      assert.ok(!(await inactif(o.page, 'Valider')), 'poser ne relance pas la garde');
      await o.page.click('.tabbar [data-onglet="moi"]');
      await attendre(async () => (await o.page.locator('section.ecran[data-ecran="deviner"]').count()) === 0);
      await o.page.click('.tabbar [data-onglet="aujourdhui"]');
      await attendreEcran(o.page, 'deviner');
      assert.equal((await lireRangee(o.page)).courante, 2);
      assert.ok(await inactif(o.page, 'Valider'), 'rouvert sur la dernière réponse : « Valider » attend');
      await attendre(async () => !(await inactif(o.page, 'Valider')), 1500);
      assert.deepEqual(srv.corpsDe('POST /api/deviner/valider'), []);
    } finally {
      await o.fermer();
    }
  });

  // La réponse montrée est gardée par manche : son texte d'hier et son cercle (revue de code du lot A, constat 8 et la
  // contre-épreuve sans test) ; « Valider » efface l'entrée.
  test('la manche du second cercle s’ouvre sur sa première réponse, même après la dernière du premier', async () => {
    const amis = aujourdhui(manche({ cercle: AMIS, rang: 2, total: 2 }), { repere: { deviner: 'en_cours', repondre: 'a_venir', cercles: [{ nom: 'Famille', etat: 'fait' }, { nom: 'Amis', etat: 'en_cours' }] } });
    const srv = serveur({ avant: aujourdhui(manche({ rang: 1, total: 2 })), apresValider: amis });
    const o = await ouvrirPage({ pont: { jeton: 'j'.repeat(43) }, api: srv.repondre });
    try {
      await attendreEcran(o.page, 'deviner');
      await allerA(o.page, 3);
      await o.page.getByRole('button', { name: 'Valider' }).click();
      await attendre(async () => un(await o.page.locator('section.ecran .corps > .hier > span').first().innerText()).startsWith('Amis · 2 sur 2'));
      assert.equal((await lireRangee(o.page)).courante, 0);
      assert.equal(await o.page.getByRole('button', { name: 'Réponse suivante' }).count(), 1);
    } finally {
      await o.fermer();
    }
  });

  test('une autre semaine, le même jour : la manche d’un autre texte d’hier s’ouvre sur sa première réponse', async () => {
    let courant = aujourdhui(manche());
    const srv = serveur({ avant: courant });
    const api = (d: Demande) => (d.route === 'GET /api/aujourdhui' ? enveloppe(courant) : srv.repondre(d));
    const o = await ouvrirPage({ pont: { jeton: 'j'.repeat(43) }, api });
    try {
      await attendreEcran(o.page, 'deviner');
      await allerA(o.page, 3);
      // Sept jours plus tard, l'application jamais fermée : encore un jeudi, le même cercle, un autre texte d'hier.
      courant = aujourdhui(manche({ texteHier: { ...HIER, id: 'T11', titre: 'Le vélo à l’école' } }));
      await o.page.evaluate(`globalThis.__fauxPont.emettre('App', 'resume', {})`);
      await attendre(async () => (await texte(o.page)).includes('Hier : Le vélo à l’école'));
      assert.equal((await lireRangee(o.page)).courante, 0);
    } finally {
      await o.fermer();
    }
  });

  test('« Valider » efface la réponse montrée de sa manche : servie de nouveau, elle s’ouvre sur la première', async () => {
    // La même manche ne revient jamais après « Valider » ; le répondeur la sert de nouveau pour voir l'entrée effacée.
    const srv = serveur({ avant: aujourdhui(manche()), apresValider: aujourdhui(manche()) });
    const o = await ouvrirPage({ pont: { jeton: 'j'.repeat(43) }, api: srv.repondre });
    try {
      await attendreEcran(o.page, 'deviner');
      await allerA(o.page, 3);
      await o.page.getByRole('button', { name: 'Valider' }).click();
      await attendre(async () => srv.corpsDe('POST /api/deviner/valider').length === 1);
      await attendre(async () => (await lireRangee(o.page)).courante === 0);
    } finally {
      await o.fermer();
    }
  });

  test('la réponse montrée ne passe pas d’une session à la suivante : Léa commence à la première', async () => {
    let etat: Etat = ETAT;
    const srv = serveur({ avant: aujourdhui(manche()) });
    const api = (d: Demande) => (d.route === 'GET /api/etat' ? enveloppe(etat) : srv.repondre(d));
    const o = await ouvrirPage({ pont: { jeton: 'A'.repeat(43) }, api });
    const relire = () => o.page.evaluate(`globalThis.__fauxPont.emettre('App', 'resume', {})`);
    try {
      await attendreEcran(o.page, 'deviner');
      await allerA(o.page, 3);
      etat = { ...ETAT, session: 'aucune', parcours: { etape: 'dehors' } };
      await relire();
      await attendreEcran(o.page, 'accueil');
      etat = ETAT;
      await relire();
      await attendreEcran(o.page, 'deviner');
      await o.page.waitForSelector('nav.rangee');
      assert.equal((await lireRangee(o.page)).courante, 0);
    } finally {
      await o.fermer();
    }
  });
});
