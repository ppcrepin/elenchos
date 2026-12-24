// Ta journée, plus visuelle (Front-end, 23 décembre 2026 ; rapports docs/etape-6/rapports/premier-jour-ux.md, parties 2
// et 4, et premier-jour-direction-artistique.md, partie 1), dans Chromium, avec un répondeur à la place du serveur :
// - la frise du jour garde la même hauteur de Deviner à Répondre puis à En attendant, et ne se touche jamais ;
// - « Voir mon portrait › », sous la phrase du jour, ouvre Moi, avec le portrait (« Moi, réduit ») ;
// - le point de l'onglet Aujourd'hui : posé depuis Le Cercle et Moi tant que Répondre attend, lu « Aujourd'hui, à
//   faire », absent sur Aujourd'hui même et une fois Répondre fait ; une demande d'Aujourd'hui par état relu, jamais à
//   chaque dessin ; Le Cercle ne l'attend pas pour se dessiner ; un refus du serveur éteint le point sans relire
//   l'état, un silence du réseau le laisse tel quel ;
// - le créateur que « Plus tard » ou « Retour » ramène d'Inviter arrive sur Aujourd'hui, avec « Ton cercle {nom} est
//   créé. » dès le premier dessin, une fois ; depuis « + Créer un cercle » de 5.6, il revient sur Le Cercle, sans ce
//   bandeau.
// Ajouts de la revue de code du 23 décembre 2026 (docs/etape-6/rapports/premier-jour-revue-journee.md, constats 1, 2, 4,
// 5, 7 et 10).
// Les écrans passent les vérifications communes. Textes, cercles et proches inventés.

import assert from 'node:assert/strict';
import { after, describe, test } from 'node:test';
import type { Aujourdhui, Cercle, EcranInviter, Etat, EtapeRepondre, Reglages } from '../../src/contrat.ts';
import {
  attendreEcran, enveloppe, erreur, fermerLesNavigateurs, lireFrise, ouvrirPage, verifierEcran, type Demande, type Repondeur,
} from './harnais.ts';
import { MOI_DE_THOMAS } from './moi-donnees.ts';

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

/** Un serveur joué par le test. `aujourdhui` : ce que rend `GET /api/aujourdhui` (une fonction : il peut changer,
 *  tarder, ou se taire avec null) ; `cercle` : ce que rend `POST /api/cercle/voir`. */
function serveur(o: { etat?: Etat; apresCreation?: Etat; aujourdhui: () => ReturnType<Repondeur>; cercle?: () => Cercle }) {
  const recus: string[] = [];
  let etat = o.etat ?? ETAT;
  const repondre = (d: Demande) => {
    recus.push(d.route);
    switch (d.route) {
      case 'GET /api/etat': return enveloppe(etat);
      case 'GET /api/aujourdhui': return o.aujourdhui();
      case 'GET /api/cercles': return enveloppe({ cercles: [MARTIN], peutCreer: true });
      case 'POST /api/cercle/voir': return enveloppe(o.cercle?.() ?? SEUL);
      case 'GET /api/reglages': return enveloppe(REGLAGES);
      case 'GET /api/moi': return enveloppe(MOI_DE_THOMAS);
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

/** Une réponse retenue par le test : `attendre` ne rend la main qu'après `lacher()`. */
function retenue() {
  let lacher = () => {};
  const tenue = new Promise<void>((r) => { lacher = r; });
  return { attendre: () => tenue, lacher: () => lacher() };
}

/** Attend qu'une condition lue dans la page devienne vraie (on lit, on attend, on relit). */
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

  test('Répondre fait, Deviner en cours (le lendemain du dernier jour) : 18h ne s’allume pas avec Deviner ; une image pour VoiceOver', async () => {
    const lendemain: Aujourdhui = { ...DEVINER, repere: { deviner: 'en_cours', repondre: 'fait', cercles: [] } };
    const srv = serveur({ aujourdhui: () => enveloppe(lendemain) });
    const o = await ouvrirPage({ pont: { jeton: 'j'.repeat(43), accord: 'granted' }, api: srv.repondre });
    try {
      await attendreEcran(o.page, 'deviner');
      assert.deepEqual(await lireFrise(o.page), {
        stations: ['station en_cours', 'station fait', 'station soir'], ronds: ['1', '', '18h'],
        lu: 'Ta journée. Deviner : en cours. Répondre : fait. Révélation à 18h.',
      });
      assert.equal(await o.page.getByRole('img', { name: 'Ta journée. Deviner : en cours. Répondre : fait. Révélation à 18h.' }).count(), 1);
      assert.equal(await o.page.locator('.frise [role="group"]').count(), 0);
      assert.deepEqual(o.erreurs, []);
    } finally {
      await o.fermer();
    }
  });
});

describe('En attendant 18h (2.5)', () => {
  test('« Voir mon portrait › », sous la phrase du jour, ouvre Moi, avec le portrait', async () => {
    const srv = serveur({ aujourdhui: () => enveloppe(ATTENTE) });
    const o = await ouvrirPage({ pont: { jeton: 'j'.repeat(43), accord: 'granted' }, api: srv.repondre });
    try {
      await attendreEcran(o.page, 'en_attendant');
      // Sous la phrase du jour, sans cadre depuis le 24 décembre 2026 (lot A).
      const lien = o.page.locator('.phrase-du-jour').getByRole('button', { name: 'Voir mon portrait ›' });
      assert.equal(await lien.count(), 1);
      await lien.click();
      await attendreEcran(o.page, 'moi');
      assert.equal(await o.page.locator('.tabbar [data-onglet="moi"]').getAttribute('aria-current'), 'page');
      // Le portrait de Moi (« Moi, réduit », fusionné le 23 décembre 2026), pas le seul pseudo des Réglages.
      await o.page.locator('section[data-ecran="moi"] .portrait').waitFor();
      assert.ok((await texte(o.page)).includes('Ton portrait se dessine'));
      // La variante de Moi du code, « touches » (D-102, 24 décembre 2026) : les trois curseurs touchés de Thomas.
      assert.equal(await o.page.locator('.portrait .slider').count(), 3);
      assert.equal(srv.compte('GET /api/moi'), 1);
      assert.deepEqual(await verifierEcran(o.page), []);
      assert.deepEqual(o.erreurs, []);
    } finally {
      await o.fermer();
    }
  });
});

describe('le point de l’onglet Aujourd’hui', () => {
  for (const [a, etape] of [[REPONDRE, 'repondre'], [DEVINER, 'deviner']] as const) {
  test(`posé depuis Le Cercle et Moi tant que ${etape === 'repondre' ? 'Répondre' : 'Deviner'} attend, absent sur Aujourd’hui ; une demande par état relu`, async () => {
    const srv = serveur({ aujourdhui: () => enveloppe(a) });
    const o = await ouvrirPage({ pont: { jeton: 'j'.repeat(43) }, api: srv.repondre });
    try {
      await attendreEcran(o.page, etape);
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
  }

  test('Le Cercle se dessine sans attendre Aujourd’hui, qui répond tard ; le point suit à son retour', async () => {
    const tard = retenue();
    let n = 0;
    let vus = 0;
    const AVEC_HUGO: Cercle = { ...SEUL, membres: [...SEUL.membres, { visage: v('m-hugo', 'Hugo', 'H'), moi: false, distinctions: [] }] };
    const srv = serveur({
      aujourdhui: async () => { if (n++ === 0) return enveloppe(REPONDRE); await tard.attendre(); return enveloppe(ATTENTE); },
      cercle: () => (vus++ === 0 ? SEUL : AVEC_HUGO),
    });
    const o = await ouvrirPage({ pont: { jeton: 'j'.repeat(43), accord: 'granted' }, api: srv.repondre });
    try {
      await attendreEcran(o.page, 'repondre');
      await o.page.click('.tabbar [data-onglet="cercle"]');
      await o.page.waitForSelector('section.ecran[data-ecran="cercle"] .faces');
      assert.equal((await point(o.page)).pose, true);
      // Un état relu : Le Cercle est relu (Hugo est arrivé), Aujourd'hui aussi, mais il tarde.
      await o.page.evaluate(`window.dispatchEvent(new Event('online'))`);
      await o.page.locator('section.ecran[data-ecran="cercle"] .faces', { hasText: 'Hugo' }).waitFor({ timeout: 3000 });
      assert.equal(srv.compte('GET /api/aujourdhui'), 2, 'la demande du point est partie, sans réponse encore');
      assert.equal((await point(o.page)).pose, true, 'le dernier état connu, en attendant');
      tard.lacher();
      await attendre(async () => !(await point(o.page)).pose);
      assert.deepEqual(o.erreurs, []);
    } finally {
      tard.lacher();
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

  test('un refus d’Aujourd’hui depuis Le Cercle éteint le point, sans relire l’état', async () => {
    let n = 0;
    const srv = serveur({ aujourdhui: () => (n++ === 0 ? enveloppe(REPONDRE) : erreur('etape_incorrecte', 409)) });
    const o = await ouvrirPage({ pont: { jeton: 'j'.repeat(43), accord: 'granted' }, api: srv.repondre });
    try {
      await attendreEcran(o.page, 'repondre');
      await o.page.click('.tabbar [data-onglet="cercle"]');
      await o.page.waitForSelector('section.ecran[data-ecran="cercle"] .faces');
      assert.equal((await point(o.page)).pose, true);
      await o.page.evaluate(`window.dispatchEvent(new Event('online'))`);
      await attendre(async () => srv.compte('GET /api/aujourdhui') === 2);
      await attendre(async () => !(await point(o.page)).pose);
      assert.equal((await point(o.page)).nom, 'Aujourd’hui');
      await new Promise((r) => setTimeout(r, 400));
      assert.equal(srv.compte('GET /api/etat'), 2, 'l’état relu une fois par le retour du réseau, jamais par le refus');
      assert.equal(srv.compte('GET /api/aujourdhui'), 2);
      assert.deepEqual(o.erreurs, []);
    } finally {
      await o.fermer();
    }
  });

  test('sans réseau pour Aujourd’hui, le point garde le dernier état connu', async () => {
    let n = 0;
    const srv = serveur({ aujourdhui: () => (n++ === 0 ? enveloppe(REPONDRE) : null) });
    const o = await ouvrirPage({ pont: { jeton: 'j'.repeat(43), accord: 'granted' }, api: srv.repondre });
    try {
      await attendreEcran(o.page, 'repondre');
      await o.page.click('.tabbar [data-onglet="cercle"]');
      await o.page.waitForSelector('section.ecran[data-ecran="cercle"] .faces');
      await o.page.evaluate(`window.dispatchEvent(new Event('online'))`);
      await attendre(async () => srv.compte('GET /api/aujourdhui') === 2);
      await new Promise((r) => setTimeout(r, 400));
      assert.deepEqual(await point(o.page), { pose: true, nom: 'Aujourd’hui, à faire' });
      // La seule trace : la demande coupée, que le navigateur signale.
      assert.deepEqual(o.erreurs.filter((e) => !e.includes('net::ERR_CONNECTION_FAILED')), []);
    } finally {
      await o.fermer();
    }
  });
});

describe('le créateur, après Inviter (onboarding.md, étape 6)', () => {
  for (const [sortie, ensuite] of [['Plus tard', 'un autre onglet'], ['← Retour', 'un état relu']] as const) {
    test(`5.1, puis Inviter, puis « ${sortie} » : Aujourd’hui, avec « Ton cercle Les Martin est créé. » dès le premier dessin ; ${ensuite} l’efface`, async () => {
      // La première lecture d'Aujourd'hui (pour le point, depuis Inviter) répond ; celle de l'onglet tarde.
      const tard = retenue();
      let n = 0;
      const srv = serveur({
        etat: { ...ETAT, parcours: { etape: 'nommer_cercle', premierCercle: true } }, apresCreation: ETAT,
        aujourdhui: async () => { if (n++ > 0) await tard.attendre(); return enveloppe(REPONDRE); },
      });
      const o = await ouvrirPage({ taille: 'iphoneSE', pont: { jeton: 'j'.repeat(43) }, api: srv.repondre });
      try {
        await attendreEcran(o.page, 'nommer_cercle');
        await o.page.getByLabel('Nom du cercle').fill('Les Martin');
        await o.page.getByRole('button', { name: 'Créer le cercle' }).click();
        await o.page.waitForSelector('section[data-ecran="inviter"] b');
        await attendre(async () => srv.compte('GET /api/aujourdhui') === 1);
        await o.page.getByRole('button', { name: sortie, exact: true }).click();
        await attendreEcran(o.page, 'repondre');
        // Le premier dessin, avant la réponse de l'onglet : le bandeau est déjà là (constat 5).
        assert.equal(await o.page.locator('.band', { hasText: 'Ton cercle Les Martin est créé.' }).count(), 1);
        assert.equal(srv.compte('GET /api/aujourdhui'), 2);
        tard.lacher();
        await new Promise((r) => setTimeout(r, 200));
        assert.equal(await o.page.locator('.band', { hasText: 'Ton cercle Les Martin est créé.' }).count(), 1);
        assert.deepEqual(await verifierEcran(o.page), []);
        const tout = await texte(o.page);
        // En haut, sous la frise, puis le bandeau du cercle de moins de trois membres (1.12) et le texte du jour.
        assert.ok(tout.indexOf('Ton cercle Les Martin est créé.') < tout.indexOf('Il faut trois joueurs pour deviner.'), tout);
        // L'avis, puis le retour au texte, redessinent l'écran (trois écrans depuis le 24 décembre 2026, D-114) : le
        // bandeau reste.
        await o.page.getByRole('button', { name: 'Donner mon avis' }).click();
        await attendreEcran(o.page, 'avis');
        await o.page.getByRole('button', { name: 'Favorable', exact: true }).click();
        await o.page.getByRole('button', { name: '← Relire le texte' }).click();
        await attendreEcran(o.page, 'repondre');
        assert.equal(await o.page.locator('.band', { hasText: 'Ton cercle Les Martin est créé.' }).count(), 1);
        if (ensuite === 'un autre onglet') {
          // Un autre onglet, puis le retour : Aujourd'hui est relu, le bandeau ne revient pas.
          await o.page.click('.tabbar [data-onglet="moi"]');
          await attendreEcran(o.page, 'moi');
          await o.page.click('.tabbar [data-onglet="aujourdhui"]');
          await attendreEcran(o.page, 'repondre');
        } else {
          // Un état relu sur Aujourd'hui (le retour du réseau, comme le retour au premier plan) : le bandeau part.
          await o.page.evaluate(`window.dispatchEvent(new Event('online'))`);
        }
        await attendre(async () => srv.compte('GET /api/aujourdhui') >= 3);
        await attendre(async () => (await o.page.locator('.band', { hasText: 'est créé' }).count()) === 0);
        await new Promise((r) => setTimeout(r, 200));
        assert.equal(await o.page.locator('.band', { hasText: 'est créé' }).count(), 0);
        assert.deepEqual(o.erreurs, []);
      } finally {
        tard.lacher();
        await o.fermer();
      }
    });
  }

  // Aujourd'hui sur Deviner : le bandeau attend Répondre, puis vit le temps d'un Aujourd'hui (lotA-revue-reponses-ux.md, 2 c).
  test('5.1, puis Inviter, puis « Plus tard », Aujourd’hui sur Deviner : pas de bandeau ; il attend Répondre, puis part', async () => {
    let valide = false;
    const srv = serveur({
      etat: { ...ETAT, parcours: { etape: 'nommer_cercle', premierCercle: true } }, apresCreation: ETAT,
      aujourdhui: () => enveloppe(valide ? REPONDRE : DEVINER),
    });
    const api = (d: Demande) => {
      if (d.route !== 'POST /api/deviner/valider') return srv.repondre(d);
      valide = true;
      return enveloppe(REPONDRE);
    };
    const o = await ouvrirPage({ taille: 'iphoneSE', pont: { jeton: 'j'.repeat(43) }, api });
    try {
      await attendreEcran(o.page, 'nommer_cercle');
      await o.page.getByLabel('Nom du cercle').fill('Les Martin');
      await o.page.getByRole('button', { name: 'Créer le cercle' }).click();
      await o.page.waitForSelector('section[data-ecran="inviter"] b');
      await o.page.getByRole('button', { name: 'Plus tard', exact: true }).click();
      await attendreEcran(o.page, 'deviner');
      await o.page.waitForSelector('.guess');
      await new Promise((r) => setTimeout(r, 200));
      assert.equal(await o.page.locator('.band', { hasText: 'est créé' }).count(), 0, 'pas sur Deviner');
      // « Valider » : l'état relu, Aujourd'hui rechargé, Répondre ; le bandeau s'y affiche.
      await o.page.getByRole('button', { name: 'Valider' }).click();
      await attendreEcran(o.page, 'repondre');
      await attendre(async () => (await o.page.locator('.band', { hasText: 'Ton cercle Les Martin est créé.' }).count()) === 1);
      await o.page.getByRole('button', { name: 'Donner mon avis' }).click();
      await attendreEcran(o.page, 'avis');
      await o.page.getByRole('button', { name: '← Relire le texte' }).click();
      await attendreEcran(o.page, 'repondre');
      assert.equal(await o.page.locator('.band', { hasText: 'Ton cercle Les Martin est créé.' }).count(), 1, 'redessiné sans recharger : il reste');
      // Le chargement suivant l'efface.
      const avant = srv.compte('GET /api/aujourdhui');
      await o.page.evaluate(`window.dispatchEvent(new Event('online'))`);
      await attendre(async () => srv.compte('GET /api/aujourdhui') > avant);
      await attendre(async () => (await o.page.locator('.band', { hasText: 'est créé' }).count()) === 0);
      assert.deepEqual(o.erreurs, []);
    } finally {
      await o.fermer();
    }
  });

  // Sur l'attente, la phrase prend la ligne de l'en-tête, à la place de « Aujourd'hui · {jour} », caramel et gras
  // (lotA-trois-defilements-ux.md, cas 3 ; lotA-deux-coupes-da.md, cas 3) ; le titre reste pour VoiceOver. Elle vit
  // comme sur Répondre : le chargement suivant l'efface.
  test('5.1, puis Inviter, puis « Plus tard », Aujourd’hui sur l’attente : « Ton cercle Les Martin est créé. » dans la ligne de l’en-tête', async () => {
    const srv = serveur({ etat: { ...ETAT, parcours: { etape: 'nommer_cercle', premierCercle: true } }, apresCreation: ETAT, aujourdhui: () => enveloppe(ATTENTE) });
    const o = await ouvrirPage({ taille: 'iphoneSE', pont: { jeton: 'j'.repeat(43) }, api: srv.repondre });
    const enTete = () => o.page.evaluate(`(() => { const hd = document.querySelector('section.ecran .corps > .hd');
      const t = document.createElement('span'); t.style.color = 'var(--caramel)'; document.body.append(t); const caramel = getComputedStyle(t).color; t.remove();
      const a = hd.querySelector('.entete-arrivee');
      return { arrivee: a ? [a.textContent, getComputedStyle(a).color === caramel && getComputedStyle(a).fontWeight === '700'] : null,
        titreVu: !hd.querySelector('h1').classList.contains('cache-a-l-oeil'), bandes: document.querySelectorAll('section.ecran .band').length }; })()`);
    try {
      await attendreEcran(o.page, 'nommer_cercle');
      await o.page.getByLabel('Nom du cercle').fill('Les Martin');
      await o.page.getByRole('button', { name: 'Créer le cercle' }).click();
      await o.page.waitForSelector('section[data-ecran="inviter"] b');
      await o.page.getByRole('button', { name: 'Plus tard', exact: true }).click();
      await attendreEcran(o.page, 'en_attendant');
      await attendre(async () => (await o.page.locator('.hd > .entete-arrivee').count()) === 1);
      assert.deepEqual(await enTete(), { arrivee: ['Ton cercle Les Martin est créé.', true], titreVu: false, bandes: 0 });
      assert.deepEqual(await verifierEcran(o.page), []);
      // Le chargement suivant l'efface ; le titre revient.
      const avant = srv.compte('GET /api/aujourdhui');
      await o.page.evaluate(`window.dispatchEvent(new Event('online'))`);
      await attendre(async () => srv.compte('GET /api/aujourdhui') > avant);
      await attendre(async () => (await o.page.locator('.hd > .entete-arrivee').count()) === 0);
      assert.deepEqual(await enTete(), { arrivee: null, titreVu: true, bandes: 0 });
      assert.deepEqual(o.erreurs, []);
    } finally {
      await o.fermer();
    }
  });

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
      await apresLaFeuille(o.page);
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

// ---------------------------------------------------------------------------------------------------------------
// La session change : rien de l'ancienne (revue de code de « Ta journée et Moi », 23 décembre 2026, constat 1, la ligne
// rouge). Thomas joue sur l'iPhone ; sa session tombe (échue, effacée d'un autre appareil) ; Léa se connecte le même jour
// sur le même iPhone. Rien de ce que Thomas avait choisi, lu ou envoyé ne se montre, et rien ne repart sous la session
// de Léa. Les deux premiers tests sont les sondes du relecteur, telles quelles dans leur déroulé.

describe('la session change : rien de l’ancienne ne reste', () => {
  const FAMILLE = { id: 'c-famille', nom: 'Famille' };
  const HUGO = v('m-hugo', 'Hugo', 'H');
  const REVELATION = {
    texte: { id: 'T04', titre: 'Cantine gratuite en primaire' }, reprise: null,
    etapes: [
      { id: 'a-1', type: 'attribution', cercle: FAMILLE, rang: 1, total: 2,
        carte: { position: 2, raison: { rang: 2, texte: 'Ça coûte trop cher.' }, pari: null, auteur: HUGO, verdict: 'passe', saRaison: null }, points: null },
      { id: 'a-2', type: 'attribution', cercle: FAMILLE, rang: 2, total: 2,
        carte: { position: 4, raison: { rang: 1, texte: 'Aucun enfant.' }, pari: null, auteur: HUGO, verdict: 'passe', saRaison: null }, points: null },
    ],
  };
  const enAttendant = (revoir: 'revoir' | null): Aujourdhui => ({ ...ATTENTE, revoirRevelation: revoir });
  const DEHORS: Etat = { ...ETAT, session: 'aucune', parcours: { etape: 'dehors' } };
  /** L'état relu, par le retour au premier plan (le réseau, lui, ne bouge pas). */
  const relire = (page: import('playwright-core').Page) => page.evaluate(`globalThis.__fauxPont.emettre('App', 'resume', {})`);
  const tout = async (page: import('playwright-core').Page) => (await page.locator('#application').innerText()).replace(/\s+/g, ' ');

  test('sonde 1 : la révélation ouverte de Thomas ne s’affiche pas à Léa', async () => {
    let etat: Etat = ETAT;
    let qui: 'thomas' | 'lea' = 'thomas';
    const api = (d: Demande) => {
      switch (d.route) {
        case 'GET /api/etat': return enveloppe(etat);
        case 'GET /api/aujourdhui': return enveloppe(enAttendant(qui === 'thomas' ? 'revoir' : null));
        case 'GET /api/revelation': return qui === 'thomas' ? enveloppe(REVELATION) : erreur('rien_a_reveler', 409);
        case 'POST /api/vu': case 'POST /api/revelation/etape': return enveloppe({ note: true });
        default: return erreur('introuvable', 404);
      }
    };
    const o = await ouvrirPage({ pont: { jeton: 'A'.repeat(43) }, api });
    try {
      await attendreEcran(o.page, 'en_attendant');
      await o.page.getByRole('button', { name: /Revoir la révélation/ }).click();
      await attendreEcran(o.page, 'revelation_attribution');
      assert.ok((await tout(o.page)).includes('Cantine'), 'Thomas voit sa révélation');
      etat = DEHORS;
      await relire(o.page);
      await attendreEcran(o.page, 'accueil');
      qui = 'lea';
      etat = ETAT;
      await relire(o.page);
      await o.page.waitForSelector('section.ecran:not([data-ecran="accueil"])');
      await new Promise((r) => setTimeout(r, 500));
      const vu = await tout(o.page);
      assert.ok(!vu.includes('Cantine') && !vu.includes('Hugo') && !vu.includes('coûte'), `rien de Thomas : « ${vu} »`);
      assert.equal(await o.page.locator('[data-revelation]').count(), 0, 'la révélation est fermée');
      assert.equal(await o.page.evaluate('document.documentElement.dataset.palette ?? null'), null, 'la palette du soir est partie');
    } finally {
      await o.fermer();
    }
  });

  test('sonde 2 : la position choisie par Thomas, pas envoyée, n’est pas choisie pour Léa', async () => {
    let etat: Etat = ETAT;
    const api = (d: Demande) => {
      switch (d.route) {
        case 'GET /api/etat': return enveloppe(etat);
        case 'GET /api/aujourdhui': return enveloppe(REPONDRE);
        case 'POST /api/repondre/ouvrir': case 'POST /api/vu': return enveloppe({ note: true });
        default: return erreur('introuvable', 404);
      }
    };
    const o = await ouvrirPage({ pont: { jeton: 'A'.repeat(43) }, api });
    try {
      await attendreEcran(o.page, 'repondre');
      await o.page.getByRole('button', { name: 'Donner mon avis' }).click();
      await attendreEcran(o.page, 'avis');
      await o.page.getByRole('button', { name: 'Favorable', exact: true }).click();
      assert.equal(await o.page.locator('[aria-pressed="true"]').count(), 1);
      etat = DEHORS;
      await relire(o.page);
      await attendreEcran(o.page, 'accueil');
      etat = ETAT;
      await relire(o.page);
      // La session suivante repart du texte, et son avis n'a rien de choisi.
      await attendreEcran(o.page, 'repondre');
      await o.page.getByRole('button', { name: 'Donner mon avis' }).click();
      await attendreEcran(o.page, 'avis');
      await new Promise((r) => setTimeout(r, 300));
      assert.deepEqual(await o.page.locator('[aria-pressed="true"]').allInnerTexts(), [], 'rien de choisi');
    } finally {
      await o.fermer();
    }
  });

  test('la réponse de Thomas partie sans retour ne repart jamais sous la session de Léa (Répondre)', async () => {
    let etat: Etat = ETAT;
    const envois: unknown[] = [];
    const api = (d: Demande) => {
      switch (d.route) {
        case 'GET /api/etat': return enveloppe(etat);
        case 'GET /api/aujourdhui': return enveloppe(REPONDRE);
        case 'POST /api/repondre/ouvrir': case 'POST /api/vu': return enveloppe({ note: true });
        // Le réseau tombe pendant l'envoi de Thomas ; ensuite, tout envoi arriverait.
        case 'POST /api/repondre': envois.push(d.corps); return envois.length === 1 ? null : erreur('deja_repondu', 409);
        default: return erreur('introuvable', 404);
      }
    };
    const o = await ouvrirPage({ pont: { jeton: 'A'.repeat(43) }, api });
    try {
      await attendreEcran(o.page, 'repondre');
      await o.page.getByRole('button', { name: 'Donner mon avis' }).click();
      await attendreEcran(o.page, 'avis');
      await o.page.getByRole('button', { name: 'Favorable', exact: true }).click();
      await o.page.getByRole('button', { name: 'Suivant' }).click();
      await attendreEcran(o.page, 'raison');
      await o.page.locator('section.ecran .opt').first().click();
      await o.page.getByRole('button', { name: 'Valider' }).click();
      const fin = Date.now() + 3000;
      while (envois.length === 0 && Date.now() < fin) await new Promise((r) => setTimeout(r, 20));
      assert.equal(envois.length, 1, 'l’envoi de Thomas, sans retour');
      etat = DEHORS;
      await relire(o.page);
      await attendreEcran(o.page, 'accueil');
      etat = ETAT;
      await relire(o.page);
      await attendreEcran(o.page, 'repondre');
      // Le réseau revient : le renvoi de Thomas ne part pas.
      await o.page.evaluate(`window.dispatchEvent(new Event('online'))`);
      await new Promise((r) => setTimeout(r, 500));
      assert.equal(envois.length, 1, 'rien n’est reparti');
      await o.page.getByRole('button', { name: 'Donner mon avis' }).click();
      await attendreEcran(o.page, 'avis');
      assert.deepEqual(await o.page.locator('[aria-pressed="true"]').allInnerTexts(), []);
    } finally {
      await o.fermer();
    }
  });

  test('le geste de Thomas parti sans retour ne repart jamais sous la session de Léa (Deviner)', async () => {
    let etat: Etat = ETAT;
    let poses = 0;
    const api = (d: Demande) => {
      switch (d.route) {
        case 'GET /api/etat': return enveloppe(etat);
        case 'GET /api/aujourdhui': return enveloppe(DEVINER);
        case 'POST /api/deviner/ouvrir': case 'POST /api/vu': return enveloppe(DEVINER);
        case 'POST /api/deviner/poser': poses += 1; return poses === 1 ? null : enveloppe(DEVINER);
        default: return erreur('introuvable', 404);
      }
    };
    const o = await ouvrirPage({ pont: { jeton: 'A'.repeat(43) }, api });
    try {
      await attendreEcran(o.page, 'deviner');
      await o.page.getByRole('button', { name: 'Hugo' }).first().click();
      const fin = Date.now() + 3000;
      while (poses === 0 && Date.now() < fin) await new Promise((r) => setTimeout(r, 20));
      assert.equal(poses, 1, 'le geste de Thomas, sans retour');
      etat = DEHORS;
      await relire(o.page);
      await attendreEcran(o.page, 'accueil');
      etat = ETAT;
      await relire(o.page);
      await attendreEcran(o.page, 'deviner');
      await o.page.evaluate(`window.dispatchEvent(new Event('online'))`);
      await new Promise((r) => setTimeout(r, 500));
      assert.equal(poses, 1, 'rien n’est reparti');
      assert.equal(await o.page.locator('[aria-pressed="true"]').count(), 0, 'rien de posé');
    } finally {
      await o.fermer();
    }
  });
});
