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
  attendreEcran, enveloppe, erreur, fermerLesNavigateurs, lireFrise, ouvrirPage, verifierEcran, type Demande, type Taille, type Theme,
} from './harnais.ts';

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
function serveur(o: { avant: Aujourdhui; ouverte?: Extract<EtapeDeviner, { ouverte: true }>; apresValider?: Aujourdhui; geste?: (n: number, route: string) => { statut: number; corps: unknown } | null | undefined }) {
  const recus: { route: string; corps: unknown }[] = [];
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
      case 'GET /api/etat': return enveloppe(ETAT);
      case 'GET /api/aujourdhui': return enveloppe(courant);
      case 'POST /api/deviner/ouvrir':
        courant = { ...courant, etape: o.ouverte ?? manche() };
        return enveloppe(courant);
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
  return { repondre, recus, corpsDe: (route: string) => recus.filter((x) => x.route === route).map((x) => x.corps) };
}

const texte = async (page: import('playwright-core').Page) => (await page.locator('#application').innerText()).replace(/\s+/g, ' ');
async function attendre(condition: () => Promise<boolean>, delaiMs = 5000): Promise<void> {
  const fin = Date.now() + delaiMs;
  while (!(await condition())) {
    if (Date.now() > fin) throw new Error('condition jamais remplie');
    await new Promise((r) => setTimeout(r, 50));
  }
}
const carteNo = (page: import('playwright-core').Page, id: string) => page.locator(`.guess[data-carte="${id}"]`);

describe('Deviner (2.1, 2.2, 5.8)', () => {
  for (const taille of ['iphone15', 'iphoneSE'] as Taille[]) {
    for (const theme of ['clair', 'sombre', 'soir'] as Theme[]) {
      test(`2.1, ${taille}, ${theme} : la manche s’ouvre en s’affichant ; les cartes, les visages, la règle, Valider`, async () => {
        const srv = serveur({ avant: aujourdhui({ type: 'deviner', ouverte: false, cercle: FAMILLE, rang: 1, total: 1 }) });
        const o = await ouvrirPage({ taille, theme, pont: { jeton: 'j'.repeat(43) }, api: srv.repondre });
        try {
          await attendreEcran(o.page, 'deviner');
          await o.page.waitForSelector('.guess');
          assert.deepEqual(srv.corpsDe('POST /api/deviner/ouvrir'), [{ cercle: FAMILLE.id }], 'une ouverture, une seule');
          assert.deepEqual(await verifierEcran(o.page), []);
          const tout = await texte(o.page);
          assert.equal(await o.page.locator('section.ecran .corps .label').textContent(), 'Famille');
          for (const mot of ['Aujourd’hui · jeudi', 'Hier : Cantine gratuite en primaire', 'Relire', 'À qui sont ces réponses ?',
            'Un proche par réponse, chacun une fois. Si deux ont donné la même, l’un ou l’autre est juste.',
            'Défavorable · « Ça coûte trop cher. »', 'Neutre · aucune des quatre raisons', 'Très favorable · raison cachée',
            'Thomas', 'Hugo', 'Inès', 'Paul', 'Passer', 'Valider', 'Une fois validé, tu ne peux plus changer.']) {
            assert.ok(tout.includes(mot), `${mot} dans « ${tout} »`);
          }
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

  test('poser, retirer ; un visage posé se grise ailleurs ; la carte « qui et pourquoi » et sa feuille ; passer ; Valider', async () => {
    const srv = serveur({ avant: aujourdhui(manche()) });
    const o = await ouvrirPage({ taille: 'iphoneSE', pont: { jeton: 'j'.repeat(43) }, api: srv.repondre });
    try {
      await attendreEcran(o.page, 'deviner');
      await carteNo(o.page, 'k1').getByRole('button', { name: 'Hugo' }).click();
      await attendre(async () => (await carteNo(o.page, 'k1').getByRole('button', { name: 'Hugo' }).getAttribute('aria-pressed')) === 'true');
      assert.deepEqual(srv.corpsDe('POST /api/deviner/poser'), [{ carte: 'k1', visage: HUGO.id }]);
      assert.equal(await carteNo(o.page, 'k2').getByRole('button', { name: 'Hugo' }).getAttribute('aria-disabled'), 'true', 'une personne par réponse');
      // Le retoucher le retire.
      await carteNo(o.page, 'k1').getByRole('button', { name: 'Hugo' }).click();
      await attendre(async () => (await carteNo(o.page, 'k1').getByRole('button', { name: 'Hugo' }).getAttribute('aria-pressed')) === 'false');
      assert.deepEqual(srv.corpsDe('POST /api/deviner/poser').at(-1), { carte: 'k1', visage: null });
      // La carte cachée : un visage, puis « Devine aussi pourquoi » et la feuille 2.2.
      await carteNo(o.page, 'k3').getByRole('button', { name: 'Paul' }).click();
      await o.page.getByRole('button', { name: 'Devine aussi pourquoi' }).click();
      await o.page.waitForSelector('.feuille');
      assert.deepEqual(await verifierEcran(o.page), []);
      assert.equal((await o.page.locator('.feuille h2').innerText()).replace(/\s+/g, ' '), 'Pourquoi, d’après toi ?');
      assert.deepEqual((await o.page.locator('.feuille .opt').allInnerTexts()).map((x) => x.replace(/\s+/g, ' ')), RAISONS.map((r) => `« ${r.texte} »`));
      assert.equal(await o.page.getByRole('button', { name: 'Choisir' }).getAttribute('aria-disabled'), 'true');
      await o.page.locator('.feuille .opt').nth(0).click();
      await o.page.getByRole('button', { name: 'Choisir' }).click();
      await attendre(async () => (await o.page.locator('.feuille').count()) === 0);
      assert.deepEqual(srv.corpsDe('POST /api/deviner/pourquoi'), [{ carte: 'k3', raison: 1 }]);
      await attendre(async () => (await texte(o.page)).includes('Ta devinette : « Aucun enfant ne devrait sauter le déjeuner. »'));
      // Passer la deuxième carte.
      await carteNo(o.page, 'k2').getByRole('button', { name: 'Passer' }).click();
      await attendre(async () => (await carteNo(o.page, 'k2').getAttribute('class'))?.includes('passee') === true);
      assert.ok((await carteNo(o.page, 'k2').innerText()).includes('Passée'));
      assert.deepEqual(await verifierEcran(o.page), []);
      // Valider : l'étape suivante (ici, En attendant), l'état relu.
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

  test('« Relire » montre le texte d’hier dans une feuille, qui se referme', async () => {
    const srv = serveur({ avant: aujourdhui(manche()) });
    const o = await ouvrirPage({ pont: { jeton: 'j'.repeat(43) }, api: srv.repondre });
    try {
      await attendreEcran(o.page, 'deviner');
      await o.page.getByRole('button', { name: 'Relire' }).click();
      await o.page.waitForSelector('.feuille');
      const f = (await o.page.locator('.feuille').textContent() ?? '').replace(/\s+/g, ' ');
      for (const mot of ['Cantine gratuite en primaire', 'La cantine serait gratuite en primaire.', 'Un vrai texte de l’Assemblée nationale']) assert.ok(f.includes(mot), mot);
      await o.page.locator('.voile').click();
      await attendre(async () => (await o.page.locator('.feuille').count()) === 0);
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
      assert.equal((await o.page.locator('section.ecran .corps .label').textContent())?.replace(/\s+/g, ' '), 'Amis · 2 sur 2');
      for (const mot of ['Famille ✓', 'Rien à deviner dans Club aujourd’hui.', 'Léa', 'Sam']) assert.ok(tout.includes(mot), `${mot} dans « ${tout} »`);
      // La ligne des cercles reste sous la frise, hors de son image : VoiceOver la lit comme du texte (revue de code du
      // 23 décembre 2026, constat 7).
      assert.equal(await o.page.locator('.frise > .steps').count(), 1);
      assert.equal(await o.page.locator('.frise [role="img"] .steps').count(), 0);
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
});
