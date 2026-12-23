// Ta journée, plus visuelle (Front-end, 23 décembre 2026 ; rapports docs/etape-6/rapports/premier-jour-ux.md, parties 2
// et 4, et premier-jour-direction-artistique.md, partie 1), dans Chromium, avec un répondeur à la place du serveur :
// - la frise du jour garde la même hauteur de Deviner à Répondre puis à En attendant, et ne se touche jamais ;
// - « Voir mon portrait › », sous la phrase du jour, ouvre Moi ;
// - le point de l'onglet Aujourd'hui : posé depuis Le Cercle et Moi tant que Répondre attend, lu « Aujourd'hui, à
//   faire », absent sur Aujourd'hui même et une fois Répondre fait ; une demande d'Aujourd'hui par état relu, jamais à
//   chaque dessin ; un refus du serveur ne relit pas l'état ;
// - le créateur que « Plus tard » ou « Retour » ramène d'Inviter arrive sur Aujourd'hui, avec « Ton cercle {nom} est
//   créé. » une fois ; depuis « + Créer un cercle » de 5.6, il revient sur Le Cercle, sans ce bandeau.
// Les écrans passent les vérifications communes. Textes, cercles et proches inventés.

import assert from 'node:assert/strict';
import { after, describe, test } from 'node:test';
import type { Aujourdhui, Cercle, EcranInviter, Etat, EtapeRepondre, Reglages } from '../../src/contrat.ts';
import { attendreEcran, enveloppe, erreur, fermerLesNavigateurs, lireFrise, ouvrirPage, verifierEcran, type Demande } from './harnais.ts';

after(fermerLesNavigateurs);

const ETAT: Etat = {
  session: 'compte', parcours: { etape: 'jeu' }, accordAJour: true, revelationAOuvrir: false, annonces: [], defi: null,
  voies: { apple: true, google: false, email: false }, message: { disponible: true },
};
const MARTIN = { id: 'c-martin', nom: 'Les Martin' };
const v = (id: string, pseudo: string, rond: string) => ({ id, pseudo, rond });
const TEXTE: EtapeRepondre['texte'] = {
  id: 'T09', titre: 'Des bancs dans chaque parc',
  lignes: ['Chaque parc public aurait au moins dix bancs.', 'Les communes les installeraient.', 'La règle vaudrait dès 2028.'],
  raisons: [1, 2, 3, 4].map((rang) => ({ rang: rang as 1 | 2 | 3 | 4, texte: `Une raison inventée, la numéro ${rang}.` })),
};
const REPONDRE: Aujourdhui = {
  jour: 'mercredi', repere: { deviner: 'rien', repondre: 'en_cours', cercles: [] }, bandeau: 'cercle_incomplet', arrivee: null,
  revoirRevelation: null, etape: { type: 'repondre', rienADeviner: 'pour_l_instant_moins_de_trois', texte: TEXTE },
};
const DEVINER: Aujourdhui = {
  jour: 'mercredi', repere: { deviner: 'en_cours', repondre: 'a_venir', cercles: [] }, bandeau: null, arrivee: null, revoirRevelation: null,
  etape: {
    type: 'deviner', ouverte: true, cercle: MARTIN, rang: 1, total: 1, proposes: [v('m-hugo', 'Hugo', 'H'), v('m-ines', 'Inès', 'I')],
    texteHier: { id: 'T08', titre: 'Un texte d’hier inventé', lignes: ['Une ligne.', 'Une autre.', 'Une dernière.'] },
    raisonsHier: TEXTE.raisons,
    cartes: [{ id: 'k1', position: 2, raison: 'aucune', pose: null, pourquoi: null, passee: false }],
  },
};
const ATTENTE: Aujourdhui = {
  jour: 'mercredi', repere: { deviner: 'fait', repondre: 'fait', cercles: [] }, bandeau: null, arrivee: null, revoirRevelation: null,
  etape: { type: 'en_attendant', phraseDuJour: 'Aujourd’hui, tu as fait passer le commun avant le choix de chacun.', compteARebours: 'revelation', dejaJoue: [] },
};
const SEUL: Cercle = {
  cercle: MARTIN, membres: [{ visage: v('m-lucie', 'Lucie', 'L'), moi: true, distinctions: [] }], surpriseSemaine: null, barres: [],
  lance: false, complet: false, bandeau: 'cercle_incomplet', titresPasses: false,
};
const REGLAGES: Reglages = {
  pseudo: 'Lucie', voie: 'apple', cercles: [MARTIN], message: { actif: true }, mesures: { compter: true }, finDuTest: null,
};
const INVITER: EcranInviter = {
  cercle: MARTIN, accord: { version: '1', phrase: 'Tu envoies tes 3 réponses à la personne que tu invites. Ce lien est pour elle seule.' },
  liensEnvoyes: 0, lance: false, complet: false, demonstration: false,
};

/** Un serveur joué par le test. `aujourdhui` : ce que rend `GET /api/aujourdhui` (une fonction : il peut changer). */
function serveur(o: { etat?: Etat; apresCreation?: Etat; aujourdhui: () => { statut: number; corps: unknown } }) {
  const recus: string[] = [];
  let etat = o.etat ?? ETAT;
  const repondre = (d: Demande) => {
    recus.push(d.route);
    switch (d.route) {
      case 'GET /api/etat': return enveloppe(etat);
      case 'GET /api/aujourdhui': return o.aujourdhui();
      case 'GET /api/cercles': return enveloppe({ cercles: [MARTIN], peutCreer: true });
      case 'POST /api/cercle/voir': return enveloppe(SEUL);
      case 'GET /api/reglages': return enveloppe(REGLAGES);
      case 'POST /api/inviter/voir': return enveloppe(INVITER);
      case 'POST /api/cercle': if (o.apresCreation) etat = o.apresCreation; return enveloppe({ cercle: { id: MARTIN.id, nom: 'Les Martin' } });
      case 'POST /api/repondre/ouvrir': case 'POST /api/vu': case 'POST /api/geste': case 'POST /api/deviner/ouvrir': return enveloppe({ note: true });
      default: return erreur('introuvable', 404);
    }
  };
  return { repondre, compte: (route: string) => recus.filter((x) => x === route).length };
}

type Page = import('playwright-core').Page;
const texte = async (page: Page) => (await page.locator('#application').innerText()).replace(/\s+/g, ' ');

/** Le point de l'onglet Aujourd'hui : posé ou non, et le nom que lit VoiceOver. */
async function point(page: Page): Promise<{ pose: boolean; nom: string }> {
  const onglet = page.locator('.tabbar [data-onglet="aujourdhui"]');
  const pose = await page.evaluate(`(() => {
    const e = document.querySelector('.tabbar [data-onglet="aujourdhui"]');
    return e.classList.contains('a-faire') && getComputedStyle(e, '::after').content !== 'none';
  })()`) as boolean;
  const nom = (await onglet.getAttribute('aria-label')) ?? (await onglet.innerText());
  return { pose, nom };
}

/** Attend qu'une condition lue dans la page devienne vraie (on lit, on attend, on relit). */
async function attendre(condition: () => Promise<boolean>, delaiMs = 5000): Promise<void> {
  const fin = Date.now() + delaiMs;
  while (!(await condition())) {
    if (Date.now() > fin) throw new Error('condition jamais remplie');
    await new Promise((r) => setTimeout(r, 50));
  }
}

describe('la frise du jour', () => {
  test('iPhone SE : la même hauteur sur Deviner, Répondre et En attendant ; rien ne s’y touche', async () => {
    const hauteurs: number[] = [];
    for (const [a, nom] of [[DEVINER, 'deviner'], [REPONDRE, 'repondre'], [ATTENTE, 'en_attendant']] as const) {
      const srv = serveur({ aujourdhui: () => enveloppe(a) });
      const o = await ouvrirPage({ taille: 'iphoneSE', pont: { jeton: 'j'.repeat(43), accord: 'granted' }, api: srv.repondre });
      try {
        await attendreEcran(o.page, nom);
        await o.page.waitForSelector('.frise');
        assert.deepEqual(await verifierEcran(o.page), []);
        hauteurs.push(await o.page.locator('.frise').evaluate((e) => Math.round(e.getBoundingClientRect().height)));
        assert.equal(await o.page.locator('.frise :is(button, a, input, [tabindex])').count(), 0);
        assert.equal(await o.page.locator('.frise .frise-etapes').getAttribute('aria-hidden'), 'true');
        assert.ok((await lireFrise(o.page))?.lu.startsWith('Ta journée.'));
        assert.deepEqual(o.erreurs, []);
      } finally {
        await o.fermer();
      }
    }
    assert.equal(new Set(hauteurs).size, 1, `hauteurs : ${hauteurs.join(', ')}`);
  });
});

describe('En attendant 18h (2.5)', () => {
  test('« Voir mon portrait › », sous la phrase du jour, ouvre Moi', async () => {
    const srv = serveur({ aujourdhui: () => enveloppe(ATTENTE) });
    const o = await ouvrirPage({ pont: { jeton: 'j'.repeat(43), accord: 'granted' }, api: srv.repondre });
    try {
      await attendreEcran(o.page, 'en_attendant');
      const lien = o.page.locator('.box').getByRole('button', { name: 'Voir mon portrait ›' });
      assert.equal(await lien.count(), 1);
      await lien.click();
      await attendreEcran(o.page, 'moi');
      assert.equal(await o.page.locator('.tabbar [data-onglet="moi"]').getAttribute('aria-current'), 'page');
      assert.deepEqual(o.erreurs, []);
    } finally {
      await o.fermer();
    }
  });
});

describe('le point de l’onglet Aujourd’hui', () => {
  test('posé depuis Le Cercle et Moi tant que Répondre attend, absent sur Aujourd’hui ; une demande par état relu', async () => {
    const srv = serveur({ aujourdhui: () => enveloppe(REPONDRE) });
    const o = await ouvrirPage({ pont: { jeton: 'j'.repeat(43) }, api: srv.repondre });
    try {
      await attendreEcran(o.page, 'repondre');
      assert.deepEqual(await point(o.page), { pose: false, nom: 'Aujourd’hui' });
      await o.page.click('.tabbar [data-onglet="cercle"]');
      await o.page.waitForSelector('section.ecran[data-ecran="cercle"] .faces');
      assert.deepEqual(await point(o.page), { pose: true, nom: 'Aujourd’hui, à faire' });
      assert.deepEqual(await verifierEcran(o.page), []);
      await o.page.click('.tabbar [data-onglet="moi"]');
      await attendreEcran(o.page, 'moi');
      assert.deepEqual(await point(o.page), { pose: true, nom: 'Aujourd’hui, à faire' });
      // Aujourd'hui, déjà lu après l'état : ni Le Cercle ni Moi ne le redemandent.
      assert.equal(srv.compte('GET /api/aujourdhui'), 1);
      // Le texte affiché reste celui des onglets ; seul le nom lu change.
      assert.deepEqual(await o.page.locator('.tabbar button').allInnerTexts(), ['Aujourd’hui', 'Le Cercle', 'Moi']);
      assert.deepEqual(o.erreurs, []);
    } finally {
      await o.fermer();
    }
  });

  test('un état relu depuis Le Cercle redemande Aujourd’hui une fois ; Répondre fait, le point s’éteint', async () => {
    let a: Aujourdhui = REPONDRE;
    const srv = serveur({ aujourdhui: () => enveloppe(a) });
    const o = await ouvrirPage({ pont: { jeton: 'j'.repeat(43), accord: 'granted' }, api: srv.repondre });
    try {
      await attendreEcran(o.page, 'repondre');
      await o.page.click('.tabbar [data-onglet="cercle"]');
      await o.page.waitForSelector('section.ecran[data-ecran="cercle"] .faces');
      assert.equal((await point(o.page)).pose, true);
      // Répondu ailleurs (un autre appareil) : au retour du réseau, l'état est relu, et Aujourd'hui avec lui.
      a = ATTENTE;
      await o.page.evaluate(`window.dispatchEvent(new Event('online'))`);
      await attendre(async () => srv.compte('GET /api/aujourdhui') === 2);
      await attendre(async () => !(await point(o.page)).pose);
      assert.equal((await point(o.page)).nom, 'Aujourd’hui');
      // Plusieurs dessins (la feuille « Tes cercles » ouverte puis fermée) ne redemandent rien.
      await o.page.getByRole('button', { name: 'Les Martin' }).click();
      await o.page.waitForSelector('.feuille');
      await o.page.locator('.voile').click();
      await attendre(async () => (await o.page.locator('.feuille').count()) === 0);
      assert.equal(srv.compte('GET /api/aujourdhui'), 2);
    } finally {
      await o.fermer();
    }
  });

  test('un refus d’Aujourd’hui depuis Le Cercle ne relit pas l’état et ne pose rien', async () => {
    let n = 0;
    const srv = serveur({ aujourdhui: () => (n++ === 0 ? enveloppe(REPONDRE) : erreur('etape_incorrecte', 409)) });
    const o = await ouvrirPage({ pont: { jeton: 'j'.repeat(43), accord: 'granted' }, api: srv.repondre });
    try {
      await attendreEcran(o.page, 'repondre');
      await o.page.click('.tabbar [data-onglet="cercle"]');
      await o.page.waitForSelector('section.ecran[data-ecran="cercle"] .faces');
      await o.page.evaluate(`window.dispatchEvent(new Event('online'))`);
      await attendre(async () => srv.compte('GET /api/aujourdhui') === 2);
      await new Promise((r) => setTimeout(r, 400));
      assert.equal(srv.compte('GET /api/etat'), 2, 'l’état relu une fois par le retour du réseau, jamais par le refus');
      assert.equal(srv.compte('GET /api/aujourdhui'), 2);
      assert.deepEqual(o.erreurs, []);
    } finally {
      await o.fermer();
    }
  });
});

describe('le créateur, après Inviter (onboarding.md, étape 6)', () => {
  for (const sortie of ['Plus tard', '← Retour']) {
    test(`5.1, puis Inviter, puis « ${sortie} » : Aujourd’hui, avec « Ton cercle Les Martin est créé. » une fois`, async () => {
      const srv = serveur({
        etat: { ...ETAT, parcours: { etape: 'nommer_cercle', premierCercle: true } }, apresCreation: ETAT, aujourdhui: () => enveloppe(REPONDRE),
      });
      const o = await ouvrirPage({ taille: 'iphoneSE', pont: { jeton: 'j'.repeat(43) }, api: srv.repondre });
      try {
        await attendreEcran(o.page, 'nommer_cercle');
        await o.page.getByLabel('Nom du cercle').fill('Les Martin');
        await o.page.getByRole('button', { name: 'Créer le cercle' }).click();
        await o.page.waitForSelector('section[data-ecran="inviter"] b');
        await o.page.getByRole('button', { name: sortie, exact: true }).click();
        await attendreEcran(o.page, 'repondre');
        await o.page.locator('.band', { hasText: 'Ton cercle Les Martin est créé.' }).waitFor();
        assert.deepEqual(await verifierEcran(o.page), []);
        const tout = await texte(o.page);
        // En haut, sous la frise, puis la bannière de 1.12 et le texte du jour.
        assert.ok(tout.indexOf('Ton cercle Les Martin est créé.') < tout.indexOf('Rien à deviner pour l’instant'), tout);
        // Un choix de position redessine l'écran : le bandeau reste.
        await o.page.getByRole('button', { name: 'Favorable', exact: true }).click();
        assert.equal(await o.page.locator('.band', { hasText: 'Ton cercle Les Martin est créé.' }).count(), 1);
        // Un autre onglet, puis le retour : Aujourd'hui est relu, le bandeau ne revient pas.
        await o.page.click('.tabbar [data-onglet="moi"]');
        await attendreEcran(o.page, 'moi');
        await o.page.click('.tabbar [data-onglet="aujourdhui"]');
        await attendreEcran(o.page, 'repondre');
        await attendre(async () => srv.compte('GET /api/aujourdhui') >= 3);
        await new Promise((r) => setTimeout(r, 200));
        assert.equal(await o.page.locator('.band', { hasText: 'est créé' }).count(), 0);
        assert.deepEqual(o.erreurs, []);
      } finally {
        await o.fermer();
      }
    });
  }

  test('« + Créer un cercle » de 5.6, puis « Plus tard » : retour sur Le Cercle, sans bandeau sur Aujourd’hui', async () => {
    const srv = serveur({ aujourdhui: () => enveloppe(REPONDRE) });
    const o = await ouvrirPage({ pont: { jeton: 'j'.repeat(43) }, api: srv.repondre });
    try {
      await attendreEcran(o.page, 'repondre');
      await o.page.click('.tabbar [data-onglet="cercle"]');
      await o.page.waitForSelector('section.ecran[data-ecran="cercle"] .faces');
      await o.page.getByRole('button', { name: 'Les Martin' }).click();
      await o.page.getByRole('button', { name: '+ Créer un cercle' }).click();
      await attendreEcran(o.page, 'nommer_cercle');
      await o.page.getByLabel('Nom du cercle').fill('Les Martin');
      await o.page.getByRole('button', { name: 'Créer le cercle' }).click();
      await o.page.waitForSelector('section[data-ecran="inviter"] b');
      await o.page.getByRole('button', { name: 'Plus tard', exact: true }).click();
      await attendreEcran(o.page, 'cercle');
      await o.page.click('.tabbar [data-onglet="aujourdhui"]');
      await attendreEcran(o.page, 'repondre');
      await new Promise((r) => setTimeout(r, 200));
      assert.equal(await o.page.locator('.band', { hasText: 'est créé' }).count(), 0);
    } finally {
      await o.fermer();
    }
  });
});
