// L'écran Aujourd'hui revu (lot A, 24 décembre 2026 ; docs/etape-6/rapports/aujourdhui-revu-ux-da.md, parties 1.2 à
// 1.5), dans Chromium, avec un répondeur à la place du serveur :
// - les variantes de l'attente de 18h (partie 1.4) : la question de la carte du soir, choisie par le serveur
//   (`EtapeEnAttendant.ceSoir`) ; sans le champ (un serveur plus ancien), aucune question ; le message de 18h à demander,
//   déjà accordé, juste après le toucher ; qui a déjà joué, en une phrase ;
// - la ligne « Défi de … à finir › » sous l'en-tête, la ligne de la révélation à sa droite ;
// - la frise : trois colonnes égales, les ronds à égale distance ; un seul rond allumé, celui de 18h seulement quand il
//   est le prochain ;
// - ce que lit VoiceOver, dans l'ordre ;
// - l'écran d'un bloc, sans défiler (D-112), sur l'iPhone SE (375 × 667, l'application, zone sûre de 20 px en haut),
//   l'iPhone 15 (393 × 852, zones sûres de 59 et 34 px) et un Android de 360 × 780 (la porte web, dans Chrome).
// Les zones sûres de l'iPhone sont celles de la mesure d'UX (docs/etape-6/captures/defilement/ux-mesure-defilement.ts),
// posées par le protocole d'outils de Chromium. Le reste de Répondre et d'En attendant est dans repondre.test.ts.

import assert from 'node:assert/strict';
import { after, describe, test } from 'node:test';
import type { Aujourdhui, EtapeEnAttendant, EtapeRepondre, Etat } from '../../src/contrat.ts';
import {
  attendreEcran, enveloppe, erreur, fermerLesNavigateurs, lireFrise, ouvrirPage, verifierEcran, type Demande, type PageOuverte,
  type ReglagesPont, type Theme,
} from './harnais.ts';

after(fermerLesNavigateurs);

type Page = import('playwright-core').Page;
/** Ce que rend le faux serveur : une enveloppe, ou rien (le serveur ne répond pas). */
type Reponse = ReturnType<typeof enveloppe> | null;
async function attendre(condition: () => Promise<boolean>, delaiMs = 5000): Promise<void> {
  const fin = Date.now() + delaiMs;
  while (!(await condition())) {
    if (Date.now() > fin) throw new Error('condition jamais remplie');
    await new Promise((r) => setTimeout(r, 50));
  }
}
const v = (id: string, pseudo: string, rond: string) => ({ id, pseudo, rond });
const MARTIN = { id: 'c-martin', nom: 'Les Martin' };
const THOMAS = v('m-thomas', 'Thomas', 'T');
/** La plus longue des phrases du jour des maquettes : deux lignes sur l'iPhone SE. */
/** La phrase du jour la plus longue, 100 signes (revue de code du lot A, constat 5). */
const PHRASE = 'Aujourd’hui, tu as donné du poids à la solidarité collective comme à la responsabilité individuelle.';
const DEUX = [v('m-hugo', 'Hugo', 'H'), v('m-ines', 'Inès', 'I')];
/** Des noms de cercle de 40 signes, le plafond du serveur. */
const C40 = 'Les cousins de la branche Dupont-Lefebre';
const C40B = 'Amis du club de randonnée de la Vallée 1';
const SIX = [v('a', 'Hugo', 'H'), v('b', 'Inès', 'I'), v('c', 'Paul', 'P'), v('d', 'Léa', 'L'), v('e', 'Marc', 'M'), v('f', 'Zoé', 'Z')];
const TEXTE: EtapeRepondre['texte'] = {
  id: 'T09', titre: 'Des bancs dans chaque parc',
  lignes: ['Chaque parc public aurait au moins dix bancs.', 'Les communes les installeraient.', 'La règle vaudrait dès 2028.'],
  raisons: [1, 2, 3, 4].map((rang) => ({ rang: rang as 1 | 2 | 3 | 4, texte: `Une raison inventée, la numéro ${rang}.` })),
};
const CLE_WEB = Buffer.from(Uint8Array.from({ length: 65 }, (_x, i) => (i === 0 ? 4 : i))).toString('base64url');

/** L'attente de 18h : des cartes ce soir, deux noms dans un cercle. */
const attente = (e: Partial<EtapeEnAttendant> = {}, o: Partial<Aujourdhui> = {}): Aujourdhui => ({
  jour: 'mercredi', repere: { deviner: 'fait', repondre: 'fait', cercles: [] }, bandeau: null, arrivee: null, revoirRevelation: null,
  etape: { type: 'en_attendant', phraseDuJour: PHRASE, compteARebours: 'revelation', ceSoir: 'cartes', dejaJoue: [{ cercle: 'Famille', visages: DEUX }], ...e },
  ...o,
});
/** 1.13 : aucun cercle n'a trois membres ; rien à deviner, et ce soir un nouveau texte seulement. */
const incomplet = (e: Partial<EtapeEnAttendant> = {}, o: Partial<Aujourdhui> = {}): Aujourdhui => attente(
  { compteARebours: 'nouveau_texte', ceSoir: null, dejaJoue: [{ cercle: 'Famille', visages: [THOMAS] }], ...e },
  { repere: { deviner: 'rien', repondre: 'fait', cercles: [] }, bandeau: 'cercle_incomplet', ...o },
);
const repondre = (o: Partial<Aujourdhui> = {}): Aujourdhui => ({
  jour: 'mercredi', repere: { deviner: 'fait', repondre: 'en_cours', cercles: [] }, bandeau: null, arrivee: null, revoirRevelation: null,
  etape: { type: 'repondre', rienADeviner: null, texte: TEXTE }, ...o,
});
const deviner = (o: Partial<Aujourdhui> = {}): Aujourdhui => ({
  jour: 'mercredi', repere: { deviner: 'en_cours', repondre: 'a_venir', cercles: [] }, bandeau: null, arrivee: null, revoirRevelation: null,
  etape: {
    type: 'deviner', ouverte: true, cercle: MARTIN, rang: 1, total: 1, proposes: DEUX,
    texteHier: { id: 'T08', titre: 'Un texte d’hier inventé', lignes: ['Une ligne.', 'Une autre.', 'Une dernière.'] },
    raisonsHier: TEXTE.raisons, cartes: [{ id: 'k1', position: 2, raison: 'aucune', pose: null, pourquoi: null, passee: false }],
  },
  ...o,
});

/** Les trois formats de D-112 : deux iPhone (l'application) et un Android (la porte web, la fenêtre de Chrome). */
type Format = { nom: string; porte: 'app' | 'web'; ecran: { width: number; height: number }; zones: { top: number; bottom: number } | null };
const SE: Format = { nom: 'iPhone SE 375 × 667', porte: 'app', ecran: { width: 375, height: 667 }, zones: { top: 20, bottom: 0 } };
const I15: Format = { nom: 'iPhone 15 393 × 852', porte: 'app', ecran: { width: 393, height: 852 }, zones: { top: 59, bottom: 34 } };
const A360: Format = { nom: 'Android 360 × 780', porte: 'web', ecran: { width: 360, height: 780 }, zones: null };
const FORMATS = [SE, I15, A360];
/** Sous le minimum de D-112, mesuré à la demande d'UX : un Android de 360 × 640, dans Chrome. */
const A640: Format = { nom: 'Android 360 × 640', porte: 'web', ecran: { width: 360, height: 640 }, zones: null };

/** Ouvre Aujourd'hui sur `a`. `accord` : l'accord d'iOS (ou de Chrome) pour le message de 18h, à demander par défaut ;
 *  `apresDemande` : la réponse de la fenêtre d'accord. */
async function ouvrir(a: Aujourdhui, o: { format?: Format; theme?: Theme; accord?: 'a_demander' | 'deja'; apresDemande?: 'accepte' | 'refuse'; defi?: boolean; journal?: string[]; coupees?: string[];
  abonnement?: (n: number) => Reponse | Promise<Reponse> } = {}): Promise<PageOuverte> {
  let abonnements = 0;
  const f = o.format ?? I15;
  const web = f.porte === 'web';
  const ETAT: Etat = {
    session: 'compte', parcours: { etape: 'jeu' }, accordAJour: true, revelationAOuvrir: false, annonces: [],
    defi: o.defi ? { invitant: THOMAS, faits: 3 } : null,
    voies: web ? { apple: false, google: true, email: false } : { apple: true, google: false, email: false },
    message: web ? { disponible: true, cleWeb: CLE_WEB } : { disponible: true },
  };
  const api = (d: Demande) => {
    o.journal?.push(d.route === 'POST /api/vu' ? `${d.route} ${JSON.stringify(d.corps)}` : d.route);
    // Une route coupée : le serveur ne répond pas.
    if (o.coupees?.includes(d.route)) return null;
    switch (d.route) {
      case 'GET /api/etat': return enveloppe(ETAT);
      case 'GET /api/aujourdhui': return enveloppe(a);
      case 'POST /api/abonnement': case 'POST /api/abonnement/web': abonnements += 1; return o.abonnement ? o.abonnement(abonnements) : enveloppe({ abonne: true });
      case 'POST /api/repondre/ouvrir': case 'POST /api/vu': case 'POST /api/geste': case 'POST /api/deviner/ouvrir': return enveloppe({ note: true });
      default: return erreur('introuvable', 404);
    }
  };
  const deja = o.accord === 'deja';
  const pont: ReglagesPont = {
    jeton: 'j'.repeat(43), accord: deja ? 'granted' : 'prompt',
    ...(o.apresDemande ? { accordApresDemande: o.apresDemande === 'accepte' ? 'granted' : 'denied' } : {}),
  };
  const p = web
    ? await ouvrirPage({ porte: 'web', taille: 'android360', theme: o.theme ?? 'clair', api,
      web: { jeton: 'C'.repeat(43), notifications: deja ? 'accordees' : o.apresDemande === 'refuse' ? 'refusees' : 'a_demander' } })
    : await ouvrirPage({ taille: f === SE ? 'iphoneSE' : 'iphone15', theme: o.theme ?? 'clair', ecran: f.ecran, pont, api });
  // La porte web refuse `ecran` (harnais.ts) : la fenêtre de Chrome est posée après l'ouverture.
  if (web) await p.page.setViewportSize(f.ecran);
  if (f.zones) {
    const cdp = await p.contexte.newCDPSession(p.page);
    await cdp.send('Emulation.setSafeAreaInsetsOverride' as never, { insets: f.zones } as never);
  }
  return p;
}

/** Les polices chargées, la mise en page posée. */
const posee = async (page: Page) => { await page.evaluate('document.fonts.ready.then(() => undefined)'); await page.waitForTimeout(100); };
const un = (x: string) => x.replace(/\s+/g, ' ').trim();

/** Ce qui dépasse sous le pli de la zone qui défile (0 : rien), et les boutons qu'on ne voit pas en entier. */
async function pli(page: Page): Promise<{ deborde: number; caches: string[] }> {
  return page.evaluate(`(() => {
    const c = document.querySelector('section.ecran > .corps');
    const fin = Math.min(window.innerHeight, c.getBoundingClientRect().top + c.clientHeight);
    const caches = [...document.querySelectorAll('section.ecran button')].filter((b) => {
      const r = b.getBoundingClientRect();
      return r.height > 0 && c.contains(b) && r.bottom > fin + 0.5;
    }).map((b) => (b.getAttribute('aria-label') || b.innerText).trim());
    return { deborde: c.scrollHeight - c.clientHeight, caches };
  })()`) as Promise<{ deborde: number; caches: string[] }>;
}

describe('l’attente de 18h, revue (partie 1.4)', () => {
  // Les variantes de la carte du soir : la question vient du serveur ; le compte à rebours dit l'heure du rendez-vous ;
  // sans question, il passe en grand. La frise dit la même chose que le compte à rebours.
  const VARIANTES: { cas: string; etape: Partial<EtapeEnAttendant>; sansChamp?: true; repere?: Aujourdhui['repere']; question: string | null; rebours: string; soir: string }[] = [
    { cas: 'des cartes', etape: { ceSoir: 'cartes' }, question: 'Qui avait dit quoi ?', rebours: 'Révélation à 18h, dans 8 h 00', soir: 'Révélation' },
    { cas: 'le vote seul', etape: { ceSoir: 'vote' }, repere: { deviner: 'rien', repondre: 'fait', cercles: [] },
      question: 'Qu’a voté l’Assemblée ?', rebours: 'Révélation à 18h, dans 8 h 00', soir: 'Révélation' },
    { cas: 'les titres seuls', etape: { ceSoir: 'titres' }, repere: { deviner: 'rien', repondre: 'fait', cercles: [] },
      question: null, rebours: 'Révélation à 18h, dans 8 h 00', soir: 'Révélation' },
    { cas: 'rien ne se révèle', etape: { compteARebours: 'nouveau_texte', ceSoir: null }, repere: { deviner: 'rien', repondre: 'fait', cercles: [] },
      question: null, rebours: 'Nouveau texte à 18h, dans 8 h 00', soir: 'Nouveau texte' },
    { cas: 'un serveur sans le champ (une version d’avant)', etape: {}, sansChamp: true, question: null, rebours: 'Révélation à 18h, dans 8 h 00', soir: 'Révélation' },
  ];
  for (const x of VARIANTES) {
    test(`la carte du soir, ${x.cas} : ${x.question ?? 'pas de question'}, « ${x.rebours} »`, async () => {
      const a = attente(x.etape, x.repere ? { repere: x.repere } : {});
      if (x.sansChamp) delete (a.etape as { ceSoir?: unknown }).ceSoir;
      const o = await ouvrir(a);
      try {
        await attendreEcran(o.page, 'en_attendant');
        assert.deepEqual(await verifierEcran(o.page), []);
        const carte = o.page.locator('section.ecran .corps > .soiree');
        assert.equal(await carte.count(), 1);
        assert.deepEqual((await carte.locator('.accroche').allInnerTexts()).map(un), x.question === null ? [] : [x.question]);
        assert.equal(un(await carte.locator('[role="timer"]').innerText()), x.rebours);
        // Sans question, le compte à rebours passe en grand, dans la police des titres (partie 1.4).
        const taille = await o.page.evaluate("parseFloat(getComputedStyle(document.querySelector('.soiree .rebours')).fontSize)") as number;
        if (x.question === null) assert.ok(taille > 20, `${taille} px`); else assert.ok(taille <= 16.5, `${taille} px`);
        assert.equal((await carte.getAttribute('class'))?.includes('sans-accroche'), x.question === null);
        // La frise : « 18h » dans le rond, le même mot que le compte à rebours dessous, lu en une phrase.
        assert.equal((await o.page.locator('.frise .verbe').allInnerTexts())[2], x.soir);
        assert.ok((await lireFrise(o.page))?.lu.endsWith(`${x.soir} à 18h.`));
        assert.deepEqual(o.erreurs, []);
        assert.deepEqual(o.refusees, []);
      } finally {
        await o.fermer();
      }
    });
  }

  test('le message de 18h dans la carte : à demander, déjà accordé, puis accepté ou refusé au toucher', async () => {
    const dans = async (o: PageOuverte) => (await o.page.locator('.soiree').innerText()).replace(/\s+/g, ' ').trim();
    // À demander : le bouton, puis sa phrase, sous le compte à rebours ; ni titre, ni cadre à lui.
    let o = await ouvrir(attente(), { apresDemande: 'accepte' });
    try {
      await attendreEcran(o.page, 'en_attendant');
      assert.equal(await dans(o), 'Qui avait dit quoi ? Révélation à 18h, dans 8 h 00 Recevoir le message de 18h Pas de relance. Ton iPhone va te demander ton accord.');
      assert.equal(await o.page.locator('.soiree .soiree-message :is(h2, h3, .label, .box)').count(), 0);
      // VoiceOver lit la phrase avec le bouton, comme sa description : avant le toucher, pas après
      // (accord-message-prevenir-ux.md, partie 1.2). L'arbre d'accessibilité de Chromium, tel que le lit un lecteur d'écran.
      const cdp = await o.contexte.newCDPSession(o.page);
      const { nodes } = await cdp.send('Accessibility.getFullAXTree') as { nodes: { role?: { value?: string }; name?: { value?: string }; description?: { value?: string } }[] };
      const bouton = nodes.find((x) => x.role?.value === 'button' && x.name?.value === 'Recevoir le message de 18h');
      assert.equal(bouton?.description?.value, 'Pas de relance. Ton iPhone va te demander ton accord.');
      await o.page.getByRole('button', { name: 'Recevoir le message de 18h' }).click();
      await o.page.locator('.soiree-message', { hasText: 'C’est fait. À 18h.' }).waitFor();
      assert.equal(await o.page.locator('.soiree-message button').count(), 0);
      assert.deepEqual(await verifierEcran(o.page), []);
    } finally {
      await o.fermer();
    }
    // Refusé : la phrase de toujours, sans changement.
    o = await ouvrir(attente(), { apresDemande: 'refuse' });
    try {
      await attendreEcran(o.page, 'en_attendant');
      await o.page.getByRole('button', { name: 'Recevoir le message de 18h' }).click();
      await o.page.locator('.soiree-message', { hasText: 'Pas de message, c’est noté.' }).waitFor();
      assert.ok((await dans(o)).endsWith('Pas de message, c’est noté. Ouvre Elenchos après 18h pour la révélation. Pour changer d’avis : Réglages de l’iPhone › Notifications › Elenchos.'));
    } finally {
      await o.fermer();
    }
    // Déjà accordé : la carte ne garde que la question et le compte à rebours.
    o = await ouvrir(attente(), { accord: 'deja' });
    try {
      await attendreEcran(o.page, 'en_attendant');
      await o.page.waitForTimeout(300);
      assert.equal(await dans(o), 'Qui avait dit quoi ? Révélation à 18h, dans 8 h 00');
      assert.equal(await o.page.locator('.soiree-message').count(), 0);
    } finally {
      await o.fermer();
    }
  });

  test('qui a déjà joué : une phrase qui dit les noms, cinq ronds au plus, cachés à VoiceOver ; un cercle par ligne', async () => {
    const cas: [EtapeEnAttendant['dejaJoue'], string[], number[]][] = [
      [[{ cercle: 'Famille', visages: [THOMAS] }], ['Thomas a déjà joué.'], [1]],
      [[{ cercle: 'Famille', visages: DEUX }], ['Hugo et Inès ont déjà joué.'], [2]],
      [[{ cercle: 'Famille', visages: SIX.slice(0, 3) }], ['Hugo, Inès et Paul ont déjà joué.'], [3]],
      [[{ cercle: 'Famille', visages: SIX.slice(0, 4) }], ['Hugo, Inès, Paul et Léa ont déjà joué.'], [4]],
      [[{ cercle: 'Famille', visages: SIX }], ['Hugo, Inès, Paul et 3 autres ont déjà joué.'], [5]],
    ];
    for (const [dejaJoue, phrases, ronds] of cas) {
      const o = await ouvrir(attente({ dejaJoue }), { accord: 'deja' });
      try {
        await attendreEcran(o.page, 'en_attendant');
        assert.deepEqual((await o.page.locator('.deja > .p').allInnerTexts()).map(un), phrases);
        assert.deepEqual(await o.page.locator('.deja .pile').evaluateAll((l) => l.map((e) => e.children.length)), ronds);
        assert.ok(await o.page.locator('.deja .pile').evaluateAll((l) => l.every((e) => e.getAttribute('aria-hidden') === 'true')));
        // Les noms ne sont plus sous les ronds.
        assert.equal(await o.page.locator('.deja .nom, .faces').count(), 0);
      } finally {
        await o.fermer();
      }
    }
    // Plusieurs cercles : une phrase par cercle, son nom en tête, dans l'ordre du serveur.
    const o = await ouvrir(attente({ dejaJoue: [{ cercle: 'Famille', visages: SIX }, { cercle: 'Amis', visages: [v('g', 'Léa', 'L')] }] },
      { repere: { deviner: 'fait', repondre: 'fait', cercles: [{ nom: 'Famille', etat: 'fait' }, { nom: 'Amis', etat: 'fait' }] } }), { accord: 'deja' });
    try {
      await attendreEcran(o.page, 'en_attendant');
      assert.deepEqual((await o.page.locator('.deja > .p').allInnerTexts()).map(un),
        ['Famille · Hugo, Inès, Paul et 3 autres ont déjà joué.', 'Amis · Léa a déjà joué.']);
    } finally {
      await o.fermer();
    }
  });

  test('VoiceOver lit l’attente dans l’ordre : l’en-tête, la frise en une phrase, la question, le compte à rebours, le message, la phrase, qui a joué', async () => {
    const o = await ouvrir(attente({}, { revoirRevelation: 'revoir' }));
    try {
      await attendreEcran(o.page, 'en_attendant');
      const lu = await o.page.locator('section.ecran > .corps').ariaSnapshot();
      assert.equal(lu, [
        '- heading "Aujourd’hui · mercredi" [level=1]',
        '- button "Revoir la révélation ›"',
        // (entre apostrophes : le nom contient « : », que la forme de l'arbre met entre guillemets)
        `- 'img "Ta journée. Deviner : fait. Répondre : fait. Révélation à 18h."'`,
        '- heading "Qui avait dit quoi ?" [level=2]',
        '- timer: Révélation à 18h, dans 8 h 00',
        '- button "Recevoir le message de 18h"',
        '- text: Pas de relance. Ton iPhone va te demander ton accord.',
        '- status',
        `- paragraph: ${PHRASE}`,
        '- button "Voir mon portrait ›"',
        '- paragraph: Hugo et Inès ont déjà joué.',
      ].join('\n'));
      // Le compte à rebours ne parle pas tout seul chaque minute (un minuteur, sans annonce) ; la ligne d'avis, si.
      assert.equal(await o.page.locator('[role="timer"]').getAttribute('aria-live'), null);
    } finally {
      await o.fermer();
    }
  });
});

describe('l’en-tête d’Aujourd’hui : la ligne de la révélation à droite, celle du défi dessous (partie 1.6)', () => {
  // La ligne du défi sur Répondre et l'attente, plus sur Deviner (lotA-revue-reponses-ux.md, 2 b).
  test('deviner : « Finir la révélation › » sur la ligne de l’en-tête, et pas de ligne du défi', async () => {
    const o = await ouvrir(deviner({ revoirRevelation: 'finir' }), { format: SE, accord: 'deja', defi: true });
    try {
      await attendreEcran(o.page, 'deviner');
      await posee(o.page);
      assert.equal(un(await o.page.locator('.corps > .hd > .rouvrir').innerText()), 'Finir la révélation ›');
      assert.equal(await o.page.locator('[data-ligne="defi"]').count(), 0);
      assert.equal(await o.page.getByRole('button', { name: 'Finir le défi de Thomas' }).count(), 0);
      assert.deepEqual(await verifierEcran(o.page), []);
      assert.deepEqual(o.erreurs, []);
    } finally {
      await o.fermer();
    }
  });
  for (const [nom, a] of [['repondre', repondre({ revoirRevelation: 'finir' })], ['en_attendant', attente({}, { revoirRevelation: 'finir' })]] as const) {
    test(`${nom} : « Finir la révélation › » sur la ligne de l’en-tête, « Défi de Thomas à finir › » juste dessous`, async () => {
      const o = await ouvrir(a, { format: SE, accord: 'deja', defi: true });
      try {
        await attendreEcran(o.page, nom);
        await posee(o.page);
        assert.deepEqual(await verifierEcran(o.page), []);
        const enfants = await o.page.locator('section.ecran > .corps > *').evaluateAll((l) => l.slice(0, 3).map((e) => [e.className, e.getAttribute('data-ligne')]));
        assert.deepEqual(enfants, [['hd', null], ['rouvrir', 'defi'], ['frise', null]]);
        assert.equal(un(await o.page.locator('.corps > .hd > .rouvrir').innerText()), 'Finir la révélation ›');
        // Sur la même rangée que le titre : la ligne commence avant la fin du titre, à droite de lui.
        const [titre, ligne] = await Promise.all(['.corps > .hd > h1', '.corps > .hd > .rouvrir'].map((s) => o.page.locator(s).boundingBox()));
        assert.ok(titre && ligne && ligne.y < titre.y + titre.height && ligne.x >= titre.x + titre.width, JSON.stringify([titre, ligne]));
        assert.equal(un(await o.page.locator('[data-ligne="defi"]').innerText()), 'Défi de Thomas à finir ›');
        assert.deepEqual(o.erreurs, []);
      } finally {
        await o.fermer();
      }
    });
  }

  // La cible de 44 px de « Revoir / Finir la révélation › » déborde de la rangée sans la grandir : l'en-tête garde la
  // hauteur du titre (revue de code du lot A, constat 2 ; lotA-revue-reponses-ux.md, 2 a).
  for (const f of [SE, A640, A360]) {
    test(`${f.nom} : avec « Revoir la révélation › », l’en-tête garde la hauteur du titre, la cible ses 44 px, sur les trois écrans`, async () => {
      for (const [nom, a] of [['deviner', deviner({ revoirRevelation: 'revoir' })], ['repondre', repondre({ revoirRevelation: 'revoir' })],
        ['en_attendant', attente({}, { revoirRevelation: 'revoir' })]] as const) {
        const o = await ouvrir(a, { format: f, accord: 'deja' });
        try {
          await attendreEcran(o.page, nom);
          await posee(o.page);
          const [rangee, titre, lien] = await Promise.all(['.corps > .hd', '.corps > .hd > h1', '.corps > .hd > .rouvrir'].map((x) => o.page.locator(x).boundingBox()));
          assert.ok(rangee && titre && lien, nom);
          assert.equal(Math.round(rangee.height), Math.round(titre.height), `${nom} : la rangée ${rangee.height} px, le titre ${titre.height} px`);
          assert.ok(lien.height >= 44, `${nom} : la cible ${lien.height} px`);
          assert.deepEqual(await verifierEcran(o.page), [], nom);
          assert.deepEqual(o.erreurs, [], nom);
        } finally {
          await o.fermer();
        }
      }
    });
  }

  test('sans ligne de la révélation : l’en-tête seul sur sa ligne, la ligne du défi dessous', async () => {
    const o = await ouvrir(attente(), { accord: 'deja', defi: true });
    try {
      await attendreEcran(o.page, 'en_attendant');
      assert.deepEqual(await o.page.locator('section.ecran > .corps > *').evaluateAll((l) => l.slice(0, 2).map((e) => e.className)), ['hd', 'rouvrir']);
      assert.equal(await o.page.locator('.corps > .hd > .rouvrir').count(), 0);
    } finally {
      await o.fermer();
    }
  });
});

describe('la frise (parties 1.2 et 1.3)', () => {
  for (const f of FORMATS) {
    test(`${f.nom} : trois colonnes égales, les ronds à 1/6, 1/2 et 5/6 de la largeur`, async () => {
      const o = await ouvrir(attente(), { format: f, accord: 'deja' });
      try {
        await attendreEcran(o.page, 'en_attendant');
        await posee(o.page);
        const m = await o.page.evaluate(`(() => {
          const ol = document.querySelector('.frise .frise-etapes').getBoundingClientRect();
          const st = [...document.querySelectorAll('.frise .station')].map((e) => e.getBoundingClientRect().width);
          const ronds = [...document.querySelectorAll('.frise .rond-etape')].map((e) => { const r = e.getBoundingClientRect(); return (r.left + r.width / 2 - ol.left) / ol.width; });
          return { st, ronds };
        })()`) as { st: number[]; ronds: number[] };
        assert.equal(m.st.length, 3);
        assert.ok(Math.max(...m.st) - Math.min(...m.st) < 0.5, `colonnes ${m.st.join(', ')}`);
        for (const [i, part] of [1 / 6, 1 / 2, 5 / 6].entries()) assert.ok(Math.abs((m.ronds[i] ?? 0) - part) < 0.004, `rond ${i + 1} à ${m.ronds[i]}`);
      } finally {
        await o.fermer();
      }
    });
  }

  // Un rond allumé à la fois, celui de maintenant ; le rond de 18h, en rond du soir, quand il est le prochain.
  const ALLUMAGES: { cas: string; ecran: string; a: Aujourdhui; stations: string[]; allume: number }[] = [
    { cas: 'Deviner en cours', ecran: 'deviner', a: deviner(), stations: ['station en_cours', 'station a_venir', 'station soir'], allume: 0 },
    { cas: 'Répondre après Deviner', ecran: 'repondre', a: repondre(), stations: ['station fait', 'station en_cours', 'station soir'], allume: 1 },
    { cas: 'Répondre, rien à deviner (1.12)', ecran: 'repondre',
      a: repondre({ repere: { deviner: 'rien', repondre: 'en_cours', cercles: [] }, etape: { type: 'repondre', rienADeviner: 'pour_l_instant', texte: TEXTE } }),
      stations: ['station rien', 'station en_cours', 'station soir'], allume: 1 },
    { cas: 'Deviner après une réponse (Répondre fait d’abord)', ecran: 'deviner', a: deviner({ repere: { deviner: 'en_cours', repondre: 'fait', cercles: [] } }),
      stations: ['station en_cours', 'station fait', 'station soir'], allume: 0 },
    { cas: 'En attendant (2.5)', ecran: 'en_attendant', a: attente(), stations: ['station fait', 'station fait', 'station soir prochaine'], allume: 2 },
    { cas: 'En attendant, rien à deviner (1.13)', ecran: 'en_attendant', a: incomplet(), stations: ['station rien', 'station fait', 'station soir prochaine'], allume: 2 },
  ];
  for (const x of ALLUMAGES) {
    test(`un seul rond allumé : ${x.cas}`, async () => {
      const o = await ouvrir(x.a, { format: SE, accord: 'deja' });
      try {
        await attendreEcran(o.page, x.ecran);
        await o.page.waitForSelector('.frise');
        assert.deepEqual((await lireFrise(o.page))?.stations, x.stations);
        assert.deepEqual((await lireFrise(o.page))?.ronds[2], '18h');
        // Allumé : le halo de miel autour du rond, et son verbe en gras. Un seul, à l'indice attendu.
        const allumes = await o.page.evaluate(`[...document.querySelectorAll('.frise .station')].map((e) =>
          getComputedStyle(e.querySelector('.rond-etape')).boxShadow !== 'none' && Number(getComputedStyle(e.querySelector('.verbe')).fontWeight) >= 700)`);
        assert.deepEqual(allumes, [0, 1, 2].map((i) => i === x.allume));
        // Le rond du soir, allumé, prend le brou de la révélation ; éteint, il reste creux, comme une étape à venir.
        const fond = await o.page.evaluate("getComputedStyle(document.querySelector('.frise .station.soir .rond-etape')).backgroundColor") as string;
        const ecran = await o.page.evaluate("getComputedStyle(document.querySelector('section.ecran')).backgroundColor") as string;
        if (x.allume === 2) assert.equal(fond, 'rgb(28, 22, 18)'); else assert.equal(fond, ecran);
      } finally {
        await o.fermer();
      }
    });
  }
});

describe('la carte du soir, quand l’abonnement ne part pas : l’état du système prend la ligne de « Pas de relance… »', () => {
  // Sans bande : dans la carte du soir, arrondie, elle débordait de 3 px de chaque côté (revue de code du quatrième tour du
  // lot A, constat 1). À l'encre claire de la carte, en romain 400, 0,85 rem, centré, dans la ligne sous le bouton, qui
  // reste (lotA-bande-details-da.md, partie 2 ; carte-du-soir-etat-systeme-ux.md). L'attente la plus chargée : 1.13, un
  // nom de 40 signes, « Finir la révélation », le vote, un défi, la phrase de 100 signes.
  const CHARGEE = incomplet({ compteARebours: 'revelation', ceSoir: 'vote' }, { arrivee: { cercle: { id: 'c-long', nom: C40 } }, revoirRevelation: 'finir' });
  const MUET = 'Elenchos ne répond pas. Réessaie dans un moment.';
  const BOUTON = 'Recevoir le message de 18h';
  const lire = (page: Page) => page.evaluate(`(() => {
    const c = document.querySelector('section.ecran .soiree'); const m = c.querySelector('.soiree-message');
    if (m === null) return { textes: [], carte: Math.round(c.getBoundingClientRect().height * 10) / 10, bouton: null, ligne: null };
    const t = document.createElement('span'); t.style.color = 'var(--ink)'; c.append(t); const encre = getComputedStyle(t).color; t.remove();
    const b = m.querySelector('button'); const l = document.getElementById('message-explication');
    const s = l ? getComputedStyle(l) : null; const r = l ? l.getBoundingClientRect() : null; const q = c.getBoundingClientRect();
    const g = document.createRange(); if (l) g.selectNodeContents(l);
    const a = document.activeElement;
    return { textes: [...m.children].map((x) => x.textContent.replace(/\\s+/g, ' ').trim()).filter((x) => x !== ''), carte: Math.round(q.height * 10) / 10,
      bouton: b ? { nom: b.textContent, decrit: b.getAttribute('aria-describedby'), inactif: b.getAttribute('aria-disabled') === 'true', main: a === b } : null,
      ligne: l ? { texte: l.textContent.replace(/\\s+/g, ' ').trim(), hauteur: Math.round(r.height * 10) / 10,
        lignes: new Set([...g.getClientRects()].filter((x) => x.width > 0).map((x) => Math.round(x.top))).size,
        encre: s.color === encre, style: s.fontStyle, poids: s.fontWeight, taille: s.fontSize, centre: s.textAlign, fond: s.backgroundColor,
        bande: l.classList.contains('reseau-sur-place') || s.outlineStyle !== 'none' || s.boxShadow !== 'none', dedans: r.left >= q.left && r.right <= q.right,
        statut: l.getAttribute('role') } : null };
  })()`) as Promise<{ textes: string[]; carte: number; bouton: null | { nom: string; decrit: string | null; inactif: boolean; main: boolean };
    ligne: null | { texte: string; hauteur: number; lignes: number; encre: boolean; style: string; poids: string; taille: string; centre: string; fond: string;
      bande: boolean; dedans: boolean; statut: string | null } }>;
  /** La description du bouton, telle que la lit un lecteur d'écran (l'arbre d'accessibilité de Chromium). */
  const description = async (o: PageOuverte) => {
    const cdp = await o.contexte.newCDPSession(o.page);
    const { nodes } = await cdp.send('Accessibility.getFullAXTree') as { nodes: { role?: { value?: string }; name?: { value?: string }; description?: { value?: string } }[] };
    await cdp.detach();
    return nodes.find((x) => x.role?.value === 'button' && x.name?.value === BOUTON)?.description?.value ?? null;
  };
  /** Un abonnement retenu : il attend `lacher`, puis rend `issue`. */
  const retenu = () => {
    let lacher: (r: Reponse) => void = () => {};
    const p = new Promise<Reponse>((r) => { lacher = r; });
    return { p, lacher: (r: Reponse) => lacher(r) };
  };
  for (const f of [SE, A640]) {
    const explication = f.porte === 'web' ? 'Pas de relance. Ton téléphone va te demander ton accord.' : 'Pas de relance. Ton iPhone va te demander ton accord.';
    for (const theme of ['clair', 'sombre'] as const) {
      test(`${f.nom}, ${theme} : le serveur muet après « ${BOUTON} » ; la phrase prend la ligne, une ligne, aucun défilement ; elle reste au compte à rebours ; le toucher suivant, la ligne vide, puis « C’est fait »`, async () => {
        const deuxieme = retenu();
        // Jusqu'au toucher suivant, le serveur ne répond pas (le premier abonnement, le renvoi sans bruit au retour du
        // réseau) ; le toucher suivant attend, puis passe.
        let phase: 'muet' | 'retenu' = 'muet';
        const o = await ouvrir(CHARGEE, { format: f, theme, defi: true, apresDemande: 'accepte',
          abonnement: () => (phase === 'muet' ? null : deuxieme.p) });
        try {
          await attendreEcran(o.page, 'en_attendant');
          await posee(o.page);
          const avant = await lire(o.page);
          assert.deepEqual(avant.textes, [BOUTON, explication]);
          await o.page.getByRole('button', { name: BOUTON }).click();
          await o.page.locator('#message-explication', { hasText: MUET }).waitFor();
          await posee(o.page);
          const muet = await lire(o.page);
          assert.deepEqual(muet.textes, [BOUTON, MUET], 'la phrase de l’iPhone remplacée, le bouton reste');
          assert.deepEqual(muet.ligne, { texte: MUET, hauteur: muet.ligne?.hauteur, lignes: 1, encre: true, style: 'normal', poids: '400', taille: '13.6px', centre: 'center',
            fond: 'rgba(0, 0, 0, 0)', bande: false, dedans: true, statut: 'status' });
          assert.deepEqual(muet.bouton, { nom: BOUTON, decrit: 'message-explication', inactif: false, main: true }, 'la main reste sur le bouton');
          assert.equal(await description(o), MUET, 'la phrase décrit le bouton');
          assert.ok(muet.carte <= avant.carte, `rien ne s’ajoute : ${muet.carte} px contre ${avant.carte} px`);
          assert.deepEqual(await pli(o.page), { deborde: 0, caches: [] }, 'aucun défilement');
          assert.deepEqual(await verifierEcran(o.page), []);
          // Le compte à rebours se redessine, puis l'écran entier (le réseau revient, l'état se relit, l'abonnement est
          // renvoyé sans bruit, et échoue) : la phrase reste.
          await o.page.waitForTimeout(2200);
          await o.page.evaluate("window.dispatchEvent(new Event('online'))");
          await o.page.waitForTimeout(800);
          assert.deepEqual((await lire(o.page)).textes, [BOUTON, MUET], 'la phrase reste');
          // Le toucher suivant : la ligne se vide, et l'iPhone a déjà dit oui, la phrase de l'iPhone ne revient pas ; vide,
          // la ligne garde sa hauteur.
          phase = 'retenu';
          await o.page.getByRole('button', { name: BOUTON }).click();
          await attendre(async () => (await lire(o.page)).ligne?.texte === '');
          const vide = await lire(o.page);
          assert.deepEqual(vide.textes, [BOUTON], 'ni la panne ni la phrase de l’iPhone');
          assert.ok((vide.ligne?.hauteur ?? 0) >= 19, `la ligne vide garde sa hauteur : ${vide.ligne?.hauteur} px`);
          assert.deepEqual(await pli(o.page), { deborde: 0, caches: [] });
          deuxieme.lacher(enveloppe({ abonne: true }));
          await o.page.locator('section.ecran .soiree-message', { hasText: 'C’est fait. À 18h.' }).waitFor();
          assert.deepEqual((await lire(o.page)).textes, ['C’est fait. À 18h.'], 'le succès après l’échec');
          assert.deepEqual(o.erreurs.filter((e) => !e.includes('Failed to load resource: net::')), []);
        } finally {
          await o.fermer();
        }
      });
    }

    test(`${f.nom} : un second échec est relu ; la ligne se vide au toucher, puis la phrase revient ; l’attente quittée, elle s’en va`, async () => {
      const deuxieme = retenu();
      let phase: 'muet' | 'retenu' = 'muet';
      const o = await ouvrir(CHARGEE, { format: f, defi: true, apresDemande: 'accepte', abonnement: () => (phase === 'muet' ? null : deuxieme.p) });
      try {
        await attendreEcran(o.page, 'en_attendant');
        await o.page.getByRole('button', { name: BOUTON }).click();
        await o.page.locator('#message-explication', { hasText: MUET }).waitFor();
        await o.page.waitForTimeout(300);
        phase = 'retenu';
        await o.page.getByRole('button', { name: BOUTON }).click();
        // Vidée au toucher : un texte identique resté en place ne serait pas relu par VoiceOver.
        await attendre(async () => (await lire(o.page)).ligne?.texte === '');
        deuxieme.lacher(null);
        await o.page.locator('#message-explication', { hasText: MUET }).waitFor();
        const l = await lire(o.page);
        assert.deepEqual([l.textes, l.ligne?.statut, l.bouton?.main], [[BOUTON, MUET], 'status', true]);
        // L'attente quittée (Le Cercle), puis retrouvée : la panne s'en est allée.
        await o.page.getByRole('button', { name: 'Le Cercle' }).click();
        await o.page.waitForSelector('section[data-ecran]:not([data-ecran="en_attendant"])');
        await o.page.getByRole('button', { name: 'Aujourd’hui' }).click();
        await attendreEcran(o.page, 'en_attendant');
        await o.page.waitForTimeout(300);
        assert.ok(!(await lire(o.page)).textes.includes(MUET), 'l’attente quittée, la phrase part');
      } finally {
        await o.fermer();
      }
    });
  }

  test('l’iPhone a dit oui, mais le serveur n’a rien enregistré : avant tout toucher, ni bouton ni phrase ; le renvoi sans bruit part à l’ouverture', async () => {
    const journal: string[] = [];
    const o = await ouvrir(CHARGEE, { format: SE, accord: 'deja', journal, abonnement: () => null });
    try {
      await attendreEcran(o.page, 'en_attendant');
      await attendre(async () => journal.includes('POST /api/abonnement'));
      await o.page.waitForTimeout(300);
      assert.equal(await o.page.locator('section.ecran .soiree-message').count(), 0, 'pas de bloc : la phrase de l’iPhone n’est pas montrée');
      assert.ok(!(await o.page.locator('section.ecran .soiree').innerText()).includes('Pas de relance'));
    } finally {
      await o.fermer();
    }
  });
});

describe('le message de 18h réussi ou refusé : la ligne d’annonce de la carte le dit, et prend la main (revue de code du cinquième tour du lot A, constat 4)', () => {
  // Au succès, le bouton s'en va : la main tombait sur la page, et « C'est fait. À 18h. » était un paragraphe ordinaire,
  // que VoiceOver n'entendait pas. La ligne qui le dit est une ligne d'annonce, et prend la main du bouton parti.
  const lire = (page: Page) => page.evaluate(`(() => {
    const a = document.activeElement; const l = document.querySelector('section.ecran .soiree .soiree-message p[role="status"]');
    return { main: a === null || a === document.body ? 'la page' : a === l ? 'la ligne' : a.tagName + ' « ' + a.textContent.trim() + ' »',
      texte: l === null ? null : l.textContent.replace(/\\s+/g, ' ').trim(), contour: l === null ? null : getComputedStyle(l).outlineStyle,
      bouton: document.querySelectorAll('section.ecran .soiree-message button').length };
  })()`) as Promise<{ main: string; texte: string | null; contour: string | null; bouton: number }>;
  const BOUTON = 'Recevoir le message de 18h';
  test('iPhone SE : un toucher, qui ne donne pas la main sur iPhone ; « C’est fait. À 18h. » l’a ; refusé, « Pas de message, c’est noté. » l’a', async () => {
    for (const [apresDemande, dit] of [['accepte', 'C’est fait. À 18h.'], ['refuse', 'Pas de message, c’est noté. Ouvre Elenchos après 18h pour la révélation. Pour changer d’avis : Réglages de l’iPhone › Notifications › Elenchos.']] as const) {
      const o = await ouvrir(attente(), { format: SE, apresDemande });
      try {
        await attendreEcran(o.page, 'en_attendant');
        // Sur iPhone, toucher un bouton ne lui donne pas la main : le clic est donné sans elle.
        await o.page.evaluate(`(() => { document.activeElement?.blur?.(); [...document.querySelectorAll('section.ecran .soiree-message button')].find((b) => b.textContent.trim() === '${BOUTON}').click(); })()`);
        await o.page.locator('.soiree-message p[role="status"]', { hasText: dit.slice(0, 20) }).waitFor({ timeout: 3000 });
        await o.page.waitForTimeout(200);
        assert.deepEqual(await lire(o.page), { main: 'la ligne', texte: dit, contour: 'none', bouton: 0 }, apresDemande);
        assert.deepEqual(await verifierEcran(o.page), []);
        assert.deepEqual(o.erreurs, []);
      } finally {
        await o.fermer();
      }
    }
  });
  // Elle ne prend la main qu'à son apparition (revue de code du sixième tour du lot A, remarque 9) : un redessin ensuite
  // (le réseau revenu, l'état relu, comme au retour au premier plan) ne la lui rend pas, et VoiceOver ne la relit pas.
  for (const f of [SE, A640]) test(`${f.nom} : « C’est fait. À 18h. » prend la main à son apparition ; l’écran redessiné ensuite, elle ne la reprend pas`, async () => {
    const journal: string[] = [];
    const etats = () => journal.filter((x) => x === 'GET /api/etat').length;
    const o = await ouvrir(attente(), { format: f, apresDemande: 'accepte', journal });
    try {
      await attendreEcran(o.page, 'en_attendant');
      await o.page.evaluate(`window.__prises = 0; document.addEventListener('focusin', (e) => {
        if (e.target instanceof HTMLElement && e.target.matches('.soiree-message p[role="status"]')) window.__prises += 1; }, true)`);
      await o.page.getByRole('button', { name: BOUTON }).focus();
      await o.page.keyboard.press('Enter');
      await o.page.locator('.soiree-message p[role="status"]', { hasText: 'C’est fait. À 18h.' }).waitFor({ timeout: 3000 });
      await o.page.waitForTimeout(200);
      // À son apparition : la ligne a la main, une seule fois. Le geste ne dessine qu'à sa fin : l'abonnement qu'il envoie
      // ne dessine pas en plus (revue de code du septième tour du lot A, constat 1 : deux dessins de suite, deux prises).
      assert.equal((await lire(o.page)).main, 'la ligne');
      const prises = await o.page.evaluate('window.__prises') as number;
      assert.equal(prises, 1, 'une prise de main à son apparition, pas deux');
      // L'écran entier redessiné, plus tard : le réseau revient, l'état se relit (deux dessins, comme au retour au
      // premier plan). La ligne est toujours là, et ne reprend pas la main.
      const avant = etats();
      await o.page.evaluate("window.dispatchEvent(new Event('online'))");
      await attendre(async () => etats() > avant, 2000);
      await o.page.waitForTimeout(800);
      assert.equal((await lire(o.page)).texte, 'C’est fait. À 18h.');
      assert.equal(await o.page.evaluate('window.__prises'), prises, 'pas aux redessins suivants');
      assert.deepEqual(o.erreurs, []);
    } finally {
      await o.fermer();
    }
  });
  test('Android 360 × 640, dans Chrome : au clavier, Entrée sur le bouton ; « C’est fait. À 18h. » a la main, sans contour', async () => {
    const o = await ouvrir(attente(), { format: A640, apresDemande: 'accepte' });
    try {
      await attendreEcran(o.page, 'en_attendant');
      await o.page.getByRole('button', { name: BOUTON }).focus();
      await o.page.keyboard.press('Enter');
      await o.page.locator('.soiree-message p[role="status"]', { hasText: 'C’est fait. À 18h.' }).waitFor({ timeout: 3000 });
      await o.page.waitForTimeout(200);
      assert.deepEqual(await lire(o.page), { main: 'la ligne', texte: 'C’est fait. À 18h.', contour: 'none', bouton: 0 });
      assert.deepEqual(await verifierEcran(o.page), []);
      assert.deepEqual(o.erreurs, []);
    } finally {
      await o.fermer();
    }
  });
});

describe('sur l’attente, « Tu as rejoint {nom}. » prend la ligne de l’en-tête (lotA-trois-defilements-ux.md, cas 3)', () => {
  /** La ligne de l'en-tête : sa hauteur, le titre (lu par VoiceOver, vu ou non), la phrase d'arrivée (texte, voix,
   *  coupée, une ligne), « Revoir / Finir › » (sur la même ligne de base), et ce qui reste ailleurs. */
  const enTete = (page: Page) => page.evaluate(`(() => {
    const hd = document.querySelector('section.ecran .corps > .hd'); const h1 = hd.querySelector('h1'); const a = hd.querySelector('.entete-arrivee'); const r = hd.querySelector('.rouvrir');
    const t = document.createElement('span'); t.style.color = 'var(--caramel)'; document.body.append(t); const caramel = getComputedStyle(t).color; t.remove();
    const base = (e) => { if (!e) return null; let c = e; if (getComputedStyle(e).display.includes('flex')) { c = document.createElement('span'); c.append(...e.childNodes); e.append(c); }
      const z = document.createElement('span'); z.style.display = 'inline-block'; z.style.width = '0'; z.style.height = '0'; c.append(z); const y = z.getBoundingClientRect().bottom; z.remove(); return Math.round(y * 10) / 10; };
    const s = a ? getComputedStyle(a) : null;
    return { hd: Math.round(hd.getBoundingClientRect().height * 10) / 10, titre: h1.textContent.replace(/\\s+/g, ' '), titreVu: !h1.classList.contains('cache-a-l-oeil') && h1.getBoundingClientRect().width > 1,
      arrivee: a ? { texte: a.textContent, voix: s.color === caramel && s.fontWeight === '700' && s.fontStyle === 'normal', coupee: a.scrollWidth > a.clientWidth + 0.5,
        uneLigne: a.getBoundingClientRect().height <= parseFloat(s.lineHeight) + 0.5, bandeDuReseau: a.classList.contains('reseau-sur-place') || s.outlineStyle !== 'none' } : null,
      rouvrir: r ? { texte: r.textContent, aDroite: !a || r.getBoundingClientRect().left >= a.getBoundingClientRect().right, memeBase: !a || base(a) === base(r) } : null,
      ailleurs: [...document.querySelectorAll('section.ecran .band')].map((b) => b.textContent) };
  })()`) as Promise<{ hd: number; titre: string; titreVu: boolean; arrivee: null | { texte: string; voix: boolean; coupee: boolean; uneLigne: boolean; bandeDuReseau: boolean };
    rouvrir: null | { texte: string; aDroite: boolean; memeBase: boolean }; ailleurs: string[] }>;
  const FAMILLE = { cercle: { id: 'c-famille', nom: 'Famille' } };
  const LONG = { cercle: { id: 'c-long', nom: C40 } };
  for (const f of [SE, A640]) {
    for (const theme of ['clair', 'sombre'] as Theme[]) {
      test(`${f.nom}, ${theme} : à la place du titre, à sa hauteur ; le titre reste pour VoiceOver ; « Revoir › » à droite ; noté vu une fois`, async () => {
        const temoin = await ouvrir(incomplet(), { format: f, theme });
        let hd = 0;
        try {
          await attendreEcran(temoin.page, 'en_attendant');
          await posee(temoin.page);
          hd = (await enTete(temoin.page)).hd;
        } finally {
          await temoin.fermer();
        }
        const CAS: [Partial<Aujourdhui>, string, { coupee: boolean; rouvrir: string | null }][] = [
          [{ arrivee: FAMILLE }, 'Tu as rejoint Famille.', { coupee: false, rouvrir: null }],
          // Le nom de 40 signes tient en gras, sans « Revoir » : 293 px sur 328 (mesuré) ; le poids 400 n'est pas utile.
          [{ arrivee: LONG }, `Tu as rejoint ${C40}.`, { coupee: false, rouvrir: null }],
          [{ arrivee: FAMILLE, revoirRevelation: 'revoir' }, 'Tu as rejoint Famille.', { coupee: false, rouvrir: 'Revoir la révélation ›' }],
          [{ arrivee: LONG, revoirRevelation: 'finir' }, `Tu as rejoint ${C40}.`, { coupee: true, rouvrir: 'Finir la révélation ›' }],
        ];
        for (const [o, texte, x] of CAS) {
          const journal: string[] = [];
          const p = await ouvrir(incomplet({}, o), { format: f, theme, journal });
          try {
            await attendreEcran(p.page, 'en_attendant');
            await posee(p.page);
            const l = await enTete(p.page);
            assert.deepEqual(l, {
              hd, titre: 'Aujourd’hui · mercredi', titreVu: false,
              arrivee: { texte, voix: true, coupee: x.coupee, uneLigne: true, bandeDuReseau: false },
              rouvrir: x.rouvrir === null ? null : { texte: x.rouvrir, aDroite: true, memeBase: true }, ailleurs: [],
            }, texte);
            assert.deepEqual(journal.filter((r) => r.startsWith('POST /api/vu')), [`POST /api/vu {"objet":"arrivee","cercle":"${o.arrivee?.cercle.id}"}`], texte);
            assert.deepEqual(await verifierEcran(p.page), [], texte);
            assert.deepEqual(p.erreurs, [], texte);
          } finally {
            await p.fermer();
          }
        }
      });
    }
  }
});

describe('l’attente se voit d’un bloc, sans défiler (D-112)', () => {
  // Les états d'attente, du plus léger au plus chargé ; chacun aux trois formats, en clair et en sombre.
  const ETATS: { cas: string; a: Aujourdhui; accord?: 'deja'; defi?: boolean }[] = [
    { cas: '2.5, des cartes, le message à demander', a: attente() },
    { cas: '2.5, le message déjà accordé', a: attente(), accord: 'deja' },
    { cas: '2.5, le vote seul', a: attente({ ceSoir: 'vote' }, { repere: { deviner: 'rien', repondre: 'fait', cercles: [] } }) },
    { cas: '2.5, rien ne se révèle', a: attente({ compteARebours: 'nouveau_texte', ceSoir: null }, { repere: { deviner: 'rien', repondre: 'fait', cercles: [] } }) },
    { cas: '2.5, un jour sans texte', a: attente({ phraseDuJour: null, compteARebours: 'nouveau_texte', ceSoir: null, dejaJoue: [] }) },
    { cas: '2.5, « Revoir la révélation » et un défi à finir', a: attente({}, { revoirRevelation: 'revoir' }), defi: true },
    { cas: '2.5, le plus chargé : deux cercles, six noms, « Revoir », un défi, le message',
      a: attente({ dejaJoue: [{ cercle: 'Famille', visages: SIX }, { cercle: 'Amis', visages: [v('g', 'Léa', 'L')] }] },
        { revoirRevelation: 'revoir', repere: { deviner: 'fait', repondre: 'fait', cercles: [{ nom: 'Famille', etat: 'fait' }, { nom: 'Amis', etat: 'fait' }] } }),
      defi: true },
    { cas: '1.13, le message à demander', a: incomplet() },
    { cas: '1.13, le message déjà accordé', a: incomplet(), accord: 'deja' },
    { cas: '1.13, le vote d’hier ce soir', a: incomplet({ compteARebours: 'revelation', ceSoir: 'vote' }) },
    { cas: '1.13, « Revoir la révélation » et le défi d’un autre cercle à finir',
      a: incomplet({ compteARebours: 'revelation', ceSoir: 'vote' }, { revoirRevelation: 'revoir' }), defi: true },
    { cas: '1.13, deux cercles incomplets et « Revoir la révélation »',
      a: incomplet({ compteARebours: 'revelation', ceSoir: 'vote', dejaJoue: [{ cercle: 'Famille', visages: [THOMAS] }, { cercle: 'Amis', visages: [v('g', 'Léa', 'L')] }] },
        { revoirRevelation: 'revoir', repere: { deviner: 'rien', repondre: 'fait', cercles: [{ nom: 'Famille', etat: 'fait' }, { nom: 'Amis', etat: 'fait' }] } }) },
    // Hors de la liste, nommé dans le rapport du lot A : 1.13 avec deux cercles incomplets, « Revoir » ET le défi d'un
    // troisième cercle dépasse encore de 22 px sur l'iPhone SE (le cas le plus chargé qu'on sache construire).
    // Les plafonds du serveur : des pseudos de 24 signes, des noms de cercle de 40.
    { cas: '2.5, deux cercles aux noms de 40 signes, des pseudos de 24, « Revoir », un défi',
      a: attente({ dejaJoue: [{ cercle: C40, visages: [v('p1', 'Marie-Charlotte Dupontel', 'M'), v('p2', 'Jean-Baptiste Lefebvrier', 'J')] },
        { cercle: C40B, visages: [v('p3', 'Anne-Sophie Vandenberghe', 'A')] }] },
      { revoirRevelation: 'revoir', repere: { deviner: 'fait', repondre: 'fait', cercles: [{ nom: C40, etat: 'fait' }, { nom: C40B, etat: 'fait' }] } }), defi: true },
  ];
  // La revue de code du lot A (constat 5) : 1.13, « Tu as rejoint Famille. », le vote, le message à demander et un défi,
  // avec la phrase de 100 signes ; puis le nom de cercle le plus long (40 signes), le plafond du serveur, avec « Finir la
  // révélation › ». Il défilait de 8 px en 375 × 667 et de 11 px en 360 × 640 ; la phrase a pris la ligne de l'en-tête
  // (lotA-trois-defilements-ux.md, cas 3) : plus rien ne défile.
  const CHARGES = [
    incomplet({ compteARebours: 'revelation', ceSoir: 'vote' }, { arrivee: { cercle: { id: 'c-famille', nom: 'Famille' } } }),
    incomplet({ compteARebours: 'revelation', ceSoir: 'vote' }, { arrivee: { cercle: { id: 'c-long', nom: C40 } } }),
    incomplet({ compteARebours: 'revelation', ceSoir: 'vote' }, { arrivee: { cercle: { id: 'c-long', nom: C40 } }, revoirRevelation: 'finir' }),
  ];
  for (const f of [SE, A640, A360, I15]) {
    test(`${f.nom} : 1.13, « Tu as rejoint Famille. » (puis un nom de 40 signes), le vote, le message à demander, un défi, la phrase de 100 signes`, async (t) => {
      for (const [i, a] of CHARGES.entries()) {
        const o = await ouvrir(a, { format: f, defi: true });
        try {
          await attendreEcran(o.page, 'en_attendant');
          await posee(o.page);
          const p = await pli(o.page);
          t.diagnostic(`état ${i + 1} : défile de ${p.deborde} px`);
          assert.deepEqual(p, { deborde: 0, caches: [] }, `état ${i + 1}`);
          assert.deepEqual(await verifierEcran(o.page), []);
        } finally {
          await o.fermer();
        }
      }
    });
  }

  for (const f of FORMATS) {
    for (const theme of ['clair', 'sombre'] as Theme[]) {
      test(`${f.nom}, ${theme} : ${ETATS.length} états d’attente, rien sous le pli`, async () => {
        for (const x of ETATS) {
          const o = await ouvrir(x.a, { format: f, theme, ...(x.accord ? { accord: x.accord } : {}), ...(x.defi ? { defi: true } : {}) });
          try {
            await attendreEcran(o.page, 'en_attendant');
            await posee(o.page);
            assert.deepEqual(await pli(o.page), { deborde: 0, caches: [] }, x.cas);
            assert.deepEqual(await verifierEcran(o.page), [], x.cas);
            assert.deepEqual(o.erreurs, [], x.cas);
          } finally {
            await o.fermer();
          }
        }
      });
    }
  }
});

describe('l’attente d’un cercle qui dort et d’un cercle de moins de trois membres (5.10, 1.13 ; D-115 point 9)', () => {
  // Le serveur distingue les deux cas comme pour Répondre (`moinsDeTrois`) ; sans le champ, la raison reste (les tests
  // de 1.13 plus haut, et repondre.test.ts). cinq-ecarts-construits-ux.md, point 5.
  const RAISON = 'Invite un proche : il essaiera de deviner tes 3 premières réponses.';
  const leBas = (page: Page) => page.locator('section.ecran > .bas > *').evaluateAll((l) => l.map((e) => (e.textContent ?? '').replace(/\s+/g, ' ').trim()));
  for (const f of [SE, A360]) {
    for (const theme of ['clair', 'sombre'] as Theme[]) {
      test(`${f.nom}, ${theme} : un cercle qui dort dit « Il faut trois joueurs pour deviner. » et « Inviter un proche », sans la raison d’inviter`, async () => {
        const o = await ouvrir(incomplet({ moinsDeTrois: false, dejaJoue: [] }), { format: f, theme });
        try {
          await attendreEcran(o.page, 'en_attendant');
          await posee(o.page);
          assert.deepEqual(await leBas(o.page), ['Il faut trois joueurs pour deviner.', 'Inviter un proche']);
          assert.ok(!un(await o.page.locator('section.ecran').innerText()).includes(RAISON), 'pas de raison d’inviter');
          assert.deepEqual(await pli(o.page), { deborde: 0, caches: [] });
          assert.deepEqual(await verifierEcran(o.page), []);
          assert.deepEqual(o.erreurs, []);
        } finally {
          await o.fermer();
        }
      });

      test(`${f.nom}, ${theme} : un cercle de moins de trois membres garde la raison d’inviter sous « Il faut trois joueurs pour deviner. »`, async () => {
        const o = await ouvrir(incomplet({ moinsDeTrois: true }), { format: f, theme });
        try {
          await attendreEcran(o.page, 'en_attendant');
          await posee(o.page);
          assert.deepEqual(await leBas(o.page), [`Il faut trois joueurs pour deviner. ${RAISON}`, 'Inviter un proche']);
          assert.deepEqual(await pli(o.page), { deborde: 0, caches: [] });
          assert.deepEqual(await verifierEcran(o.page), []);
          assert.deepEqual(o.erreurs, []);
        } finally {
          await o.fermer();
        }
      });
    }
  }
});

describe('la phrase « déjà joué » sur deux lignes au plus (derniers-defilements-ux.md, partie 1)', () => {
  // À partir de trois noms, si la phrase passe à trois lignes, elle ne nomme que le premier, puis « et {n} autres ». Le
  // seuil se mesure à la place réelle. Avec deux noms, la règle ne joue pas : deux pseudos de 24 signes tiennent d'ordinaire
  // en deux lignes, et au pire (24 capitales sans coupure) la phrase en prend trois, les deux noms gardés.
  const P24 = ['Marie-Charlotte Dupontel', 'Jean-Baptiste Lefebvrier', 'Anne-Sophie Vandenberghe', 'Pierre-Alexandre Morinea',
    'Marie-Christine Beaumont', 'Charles-Édouard Lambertt', 'Louis-Ferdinand Celinier', 'Anne-Catherine Montgolfi', 'Jean-Christophe Delacroi'];
  const V24 = P24.map((p, i) => v(`p-${i}`, p, p.slice(0, 1) + String.fromCharCode(65 + i)));
  const famille = (k: number) => [{ cercle: 'Famille', visages: V24.slice(0, k) }];
  const AMIS = { cercle: 'Amis', visages: [v('g', 'Léa', 'L')] };
  const deuxCercles = { repere: { deviner: 'fait' as const, repondre: 'fait' as const, cercles: [{ nom: 'Famille', etat: 'fait' as const }, { nom: 'Amis', etat: 'fait' as const }] } };
  const lesPhrases = (page: Page) => page.evaluate(`[...document.querySelectorAll('.deja > .p')].map((p) => {
    const r = document.createRange(); r.selectNodeContents(p);
    return { texte: p.textContent.replace(/\\s+/g, ' ').trim(), lignes: new Set([...r.getClientRects()].filter((x) => x.width > 0).map((x) => Math.round(x.top))).size };
  })`) as Promise<{ texte: string; lignes: number }[]>;
  const MCD = 'Marie-Charlotte Dupontel';
  const COMPOSES = [v('c-1', 'Marie-Charlotte', 'M'), v('c-2', 'Jean-Baptiste', 'J'), v('c-3', 'Anne-Sophie', 'A')];
  const CAS: { cas: string; a: Aujourdhui; defi?: boolean; phrases: string[]; lignes?: number }[] = [
    { cas: 'deux pseudos de 24 : tous deux nommés', a: attente({ dejaJoue: famille(2) }), phrases: [`${MCD} et Jean-Baptiste Lefebvrier ont déjà joué.`] },
    { cas: 'trois pseudos de 24', a: attente({ dejaJoue: famille(3) }), phrases: [`${MCD} et 2 autres ont déjà joué.`] },
    { cas: 'neuf pseudos de 24', a: attente({ dejaJoue: famille(9) }), phrases: [`${MCD} et 8 autres ont déjà joué.`] },
    { cas: 'trois pseudos de 24, « Revoir », un défi, le message', a: attente({ dejaJoue: famille(3) }, { revoirRevelation: 'revoir' }), defi: true, phrases: [`${MCD} et 2 autres ont déjà joué.`] },
    { cas: 'neuf pseudos de 24, « Revoir », un défi, le message', a: attente({ dejaJoue: famille(9) }, { revoirRevelation: 'revoir' }), defi: true, phrases: [`${MCD} et 8 autres ont déjà joué.`] },
    { cas: 'deux cercles, trois pseudos de 24 dans Famille', a: attente({ dejaJoue: [...famille(3), AMIS] }, deuxCercles),
      phrases: [`Famille · ${MCD} et 2 autres ont déjà joué.`, 'Amis · Léa a déjà joué.'] },
    { cas: 'deux cercles, deux pseudos de 24 dans Famille', a: attente({ dejaJoue: [...famille(2), AMIS] }, deuxCercles),
      phrases: [`Famille · ${MCD} et Jean-Baptiste Lefebvrier ont déjà joué.`, 'Amis · Léa a déjà joué.'] },
    { cas: 'aucun cercle de trois : trois cercles, un pseudo de 24 chacun, le vote, « Revoir », un défi, le message',
      a: incomplet({ compteARebours: 'revelation', ceSoir: 'vote', moinsDeTrois: true, nombreDeCercles: 3,
        dejaJoue: V24.slice(0, 3).map((x, i) => ({ cercle: ['Famille', 'Amis', 'Club'][i] ?? '', visages: [x] })) }, { revoirRevelation: 'revoir' }),
      defi: true, phrases: [`${MCD} et 2 autres ont déjà joué.`] },
    // Le cas extrême (revue des tours 2 et 3, constat 3) : deux pseudos de 24 capitales, sans espace ni trait d'union,
    // font trois lignes aux trois largeurs ; la règle ne joue pas, les deux noms restent.
    { cas: 'deux pseudos de 24 capitales sans coupure : trois lignes, tous deux nommés',
      a: attente({ dejaJoue: [{ cercle: 'Famille', visages: [v('w-1', 'MAXIMILIENWOLFGANGMOMMSW', 'M'), v('w-2', 'WILHELMINEMARGARETHEWIMM', 'W')] }] }),
      phrases: ['MAXIMILIENWOLFGANGMOMMSW et WILHELMINEMARGARETHEWIMM ont déjà joué.'], lignes: 3 },
    { cas: 'des noms courts : la phrase entière', a: attente({ dejaJoue: [{ cercle: 'Famille', visages: SIX }] }), phrases: ['Hugo, Inès, Paul et 3 autres ont déjà joué.'] },
    { cas: 'trois prénoms composés : deux lignes, la phrase entière', a: attente({ dejaJoue: [{ cercle: 'Famille', visages: COMPOSES }] }),
      phrases: ['Marie-Charlotte, Jean-Baptiste et Anne-Sophie ont déjà joué.'], lignes: 2 },
  ];
  for (const f of [SE, A640, A360]) {
    test(`${f.nom} : deux lignes au plus, le premier nom puis « et {n} autres » s’il le faut ; rien sous le pli`, async () => {
      for (const x of CAS) {
        const o = await ouvrir(x.a, { format: f, ...(x.defi ? { defi: true } : {}) });
        try {
          await attendreEcran(o.page, 'en_attendant');
          await posee(o.page);
          const l = await lesPhrases(o.page);
          assert.deepEqual(l.map((y) => y.texte), x.phrases, x.cas);
          for (const y of l) assert.ok(y.lignes <= Math.max(2, x.lignes ?? 2), `${x.cas} : ${JSON.stringify(y)}`);
          if (x.lignes !== undefined) assert.equal(l[0]?.lignes, x.lignes, x.cas);
          assert.deepEqual(await pli(o.page), { deborde: 0, caches: [] }, x.cas);
          assert.deepEqual(await verifierEcran(o.page), [], x.cas);
        } finally {
          await o.fermer();
        }
      }
    });
  }
});

describe('l’attente quand aucun cercle n’a trois membres, avec plusieurs cercles (quatre-derniers-defilements-ux.md, cas 1)', () => {
  // a) Une seule ligne « déjà joué » : les ronds côte à côte, une phrase sans nom de cercle ; un même pseudo, une fois.
  // b) Avec plusieurs cercles, le bas ne dit que « Il faut trois joueurs pour deviner. », puis « Inviter un proche » ;
  //    avec un seul, la raison d'inviter reste (le describe précédent). Le serveur dit le nombre de cercles
  //    (`nombreDeCercles`) : le repère ne le peut pas, un cercle endormi n'y figure pas.
  // Trois pseudos de 24 caractères, avec le vote, « Revoir », le défi et le message : le describe précédent (la phrase
  // « déjà joué » sur deux lignes au plus).
  const LEA = v('m-lea', 'Léa', 'L');
  const ZOE = v('m-zoe', 'Zoé', 'Z');
  const leBas = (page: Page) => page.locator('section.ecran > .bas > *').evaluateAll((l) => l.map((e) => (e.textContent ?? '').replace(/\s+/g, ' ').trim()));
  const lesDeja = (page: Page) => page.locator('section.ecran .deja').evaluateAll((l) => l.map((d) => ({
    ronds: [...d.querySelectorAll('.pile .dot')].map((r) => r.textContent),
    phrase: (d.querySelector('p')?.textContent ?? '').replace(/\s+/g, ' ').trim(),
  })));
  const lourd = { compteARebours: 'revelation' as const, ceSoir: 'vote' as const };
  const CAS: { cas: string; a: Aujourdhui; defi?: boolean; deja: { ronds: string[]; phrase: string }[] }[] = [
    { cas: 'deux cercles de moins de trois',
      a: incomplet({ nombreDeCercles: 2, moinsDeTrois: true, dejaJoue: [{ cercle: 'Famille', visages: [THOMAS] }, { cercle: 'Amis', visages: [LEA] }] }),
      deja: [{ ronds: ['T', 'L'], phrase: 'Thomas et Léa ont déjà joué.' }] },
    { cas: 'trois cercles de moins de trois, le vote, « Revoir la révélation », le défi et le message',
      a: incomplet({ ...lourd, nombreDeCercles: 3, moinsDeTrois: true, dejaJoue: [{ cercle: 'Famille', visages: [THOMAS] }, { cercle: 'Amis', visages: [LEA] }, { cercle: 'Club', visages: [ZOE] }] },
        { revoirRevelation: 'revoir' }),
      defi: true, deja: [{ ronds: ['T', 'L', 'Z'], phrase: 'Thomas, Léa et Zoé ont déjà joué.' }] },
    { cas: 'un cercle qui dort et un cercle de deux, le vote, « Revoir la révélation », le défi et le message',
      a: incomplet({ ...lourd, nombreDeCercles: 2, moinsDeTrois: false, dejaJoue: [{ cercle: 'Famille', visages: [THOMAS, LEA] }, { cercle: 'Duo', visages: [ZOE] }] },
        { revoirRevelation: 'revoir' }),
      defi: true, deja: [{ ronds: ['T', 'L', 'Z'], phrase: 'Thomas, Léa et Zoé ont déjà joué.' }] },
    { cas: 'Léa dans deux cercles : nommée une fois, un seul rond',
      a: incomplet({ nombreDeCercles: 2, moinsDeTrois: true, dejaJoue: [{ cercle: 'Famille', visages: [THOMAS, LEA] }, { cercle: 'Amis', visages: [v('m-lea-2', 'Léa', 'LE')] }] }),
      deja: [{ ronds: ['T', 'L'], phrase: 'Thomas et Léa ont déjà joué.' }] },
    { cas: 'deux cercles, personne n’a joué',
      a: incomplet({ nombreDeCercles: 2, moinsDeTrois: true, dejaJoue: [] }), deja: [] },
  ];
  for (const f of [SE, A640, A360]) {
    for (const theme of ['clair', 'sombre'] as Theme[]) {
      test(`${f.nom}, ${theme} : une ligne « déjà joué » sans nom de cercle, « Il faut trois joueurs pour deviner. » seule, rien sous le pli`, async () => {
        for (const x of CAS) {
          const o = await ouvrir(x.a, { format: f, theme, ...(x.defi ? { defi: true } : {}) });
          try {
            await attendreEcran(o.page, 'en_attendant');
            await posee(o.page);
            assert.deepEqual(await lesDeja(o.page), x.deja, x.cas);
            assert.deepEqual(await leBas(o.page), ['Il faut trois joueurs pour deviner.', 'Inviter un proche'], x.cas);
            const texte = un(await o.page.locator('section.ecran').innerText());
            for (const nom of ['Famille', 'Amis', 'Club', 'Duo']) assert.ok(!texte.includes(nom), `${x.cas} : pas de « ${nom} »`);
            assert.deepEqual(await pli(o.page), { deborde: 0, caches: [] }, x.cas);
            assert.deepEqual(await verifierEcran(o.page), [], x.cas);
            assert.deepEqual(o.erreurs, [], x.cas);
          } finally {
            await o.fermer();
          }
        }
      });
    }
  }

  test('iPhone 15, clair : avec un seul cercle, ou sans le champ (un serveur plus ancien), la raison d’inviter reste', async () => {
    const RAISON = 'Invite un proche : il essaiera de deviner tes 3 premières réponses.';
    for (const a of [
      incomplet({ nombreDeCercles: 1, moinsDeTrois: true }),
      incomplet({ moinsDeTrois: true, dejaJoue: [{ cercle: 'Famille', visages: [THOMAS] }, { cercle: 'Amis', visages: [LEA] }] }),
    ]) {
      const o = await ouvrir(a);
      try {
        await attendreEcran(o.page, 'en_attendant');
        assert.deepEqual(await leBas(o.page), [`Il faut trois joueurs pour deviner. ${RAISON}`, 'Inviter un proche']);
        assert.deepEqual(o.erreurs, []);
      } finally {
        await o.fermer();
      }
    }
  });
});

describe('Aujourd’hui ne vient pas : l’état du système et « Réessayer », jamais « Bientôt ici » (revue de code du cinquième tour du lot A, remarque 7)', () => {
  const MUET = 'Elenchos ne répond pas. Réessaie dans un moment.';
  const ETAT: Etat = {
    session: 'compte', parcours: { etape: 'jeu' }, accordAJour: true, revelationAOuvrir: false, annonces: [], defi: null,
    voies: { apple: true, google: false, email: false }, message: { disponible: true },
  };
  const lire = (page: Page) => page.evaluate(`(() => {
    const s = document.querySelector('section.ecran'); const h = s.querySelector('h1'); const a = document.activeElement;
    const vus = [...s.querySelectorAll('*')].filter((x) => x.children.length === 0 && x.checkVisibility() && x.getBoundingClientRect().width > 1)
      .map((x) => x.textContent.replace(/\\s+/g, ' ').trim()).filter((x) => x !== '');
    return { ecran: s.getAttribute('data-ecran'), titre: h ? h.textContent.trim() : null, titreVu: h ? !h.classList.contains('cache-a-l-oeil') : null,
      vus: vus.filter((x) => !['Aujourd’hui', 'Le Cercle', 'Moi'].includes(x)), onglets: s.querySelectorAll('.tabbar button').length,
      bouton: [...s.querySelectorAll('button')].filter((b) => b.closest('.tabbar') === null).map((b) => b.textContent.trim() + (b.getAttribute('aria-disabled') === 'true' ? ' (gris)' : '')),
      main: a === h ? 'le titre' : a === document.body || a === null ? 'la page' : a.tagName };
  })()`) as Promise<{ ecran: string; titre: string | null; titreVu: boolean | null; vus: string[]; onglets: number; bouton: string[]; main: string }>;
  // Hors ligne, le message du réseau dit d'attendre, le titre de réessayer : seul le message se voit, le titre reste pour
  // VoiceOver, « Réessayer » reste (revue de code du sixième tour du lot A, constat 1).
  test('iPhone SE, le serveur muet, puis hors ligne : « Pas de connexion. Elenchos réessaie tout seul. » seul à se voir ; « Réessayer » reste', async () => {
    const api = (d: Demande) => {
      switch (d.route) {
        case 'GET /api/etat': return enveloppe(ETAT);
        case 'GET /api/aujourdhui': return null;
        default: return erreur('introuvable', 404);
      }
    };
    const o = await ouvrirPage({ taille: 'iphoneSE', pont: { jeton: 'j'.repeat(43), accord: 'granted' }, api });
    try {
      await o.page.locator('section.ecran[data-ecran="aujourdhui"] h1', { hasText: MUET }).waitFor({ timeout: 5000 });
      // Le téléphone perd le réseau : le navigateur le dit à la page (`offline`).
      await o.contexte.setOffline(true);
      assert.equal(await o.page.evaluate('navigator.onLine'), false);
      const HORS_LIGNE = 'Pas de connexion. Elenchos réessaie tout seul.';
      await o.page.locator('section.ecran .bandeau-reseau', { hasText: HORS_LIGNE }).waitFor({ timeout: 3000 });
      await o.page.waitForTimeout(300);
      const vu = await lire(o.page);
      assert.deepEqual([vu.titre, vu.titreVu, vu.vus, vu.bouton], [MUET, false, [HORS_LIGNE, 'Réessayer'], ['Réessayer']]);
      assert.deepEqual(await verifierEcran(o.page), []);
    } finally {
      await o.fermer();
    }
  });

  // Trop de demandes : la phrase prévue pour elles, et non celle du serveur muet (revue de code du sixième tour du lot A,
  // remarque 5). « Réessayer » reste : la phrase demande de réessayer plus tard, l'écran en offre le geste.
  test('iPhone SE, trop de demandes (429) : « Trop de demandes. Réessaie dans un quart d’heure. » pour titre, « Réessayer »', async () => {
    const TROP = 'Trop de demandes. Réessaie dans un quart d’heure.';
    let trop = true;
    const api = (d: Demande) => {
      switch (d.route) {
        case 'GET /api/etat': return enveloppe(ETAT);
        case 'GET /api/aujourdhui': return trop ? erreur('trop_de_demandes', 429) : enveloppe(attente());
        case 'POST /api/vu': case 'POST /api/geste': return enveloppe({ note: true });
        default: return erreur('introuvable', 404);
      }
    };
    const o = await ouvrirPage({ taille: 'iphoneSE', pont: { jeton: 'j'.repeat(43), accord: 'granted' }, api });
    try {
      await o.page.locator('section.ecran[data-ecran="aujourdhui"] h1', { hasText: TROP }).waitFor({ timeout: 5000 });
      await o.page.waitForTimeout(300);
      assert.deepEqual(await lire(o.page), { ecran: 'aujourdhui', titre: TROP, titreVu: true, vus: [TROP, 'Réessayer'], onglets: 3, bouton: ['Réessayer'], main: 'le titre' });
      assert.deepEqual(await verifierEcran(o.page), []);
      trop = false;
      await o.page.getByRole('button', { name: 'Réessayer' }).click();
      await attendreEcran(o.page, 'en_attendant');
      assert.deepEqual(o.erreurs.filter((e) => !e.includes('Failed to load resource')), []);
    } finally {
      await o.fermer();
    }
  });

  for (const cas of ['une erreur 500', 'le serveur muet'] as const) {
    test(`iPhone SE, ${cas} : la phrase pour titre, « Réessayer », les onglets ; le réseau tombé dit la phrase une fois ; « Réessayer » mène à l’attente`, async () => {
      let jour: 'panne' | 'ok' = 'panne';
      let etatMuet = false;
      let demandes = 0;
      const api = (d: Demande) => {
        switch (d.route) {
          case 'GET /api/etat': return etatMuet ? null : enveloppe(ETAT);
          case 'GET /api/aujourdhui': demandes += 1; return jour === 'ok' ? enveloppe(attente()) : cas === 'une erreur 500' ? erreur('erreur_serveur', 500) : null;
          case 'POST /api/vu': case 'POST /api/geste': return enveloppe({ note: true });
          default: return erreur('introuvable', 404);
        }
      };
      const o = await ouvrirPage({ taille: 'iphoneSE', pont: { jeton: 'j'.repeat(43), accord: 'granted' }, api });
      try {
        await o.page.locator('section.ecran[data-ecran="aujourdhui"] h1', { hasText: MUET }).waitFor({ timeout: 5000 });
        await o.page.waitForTimeout(300);
        assert.deepEqual(await lire(o.page), { ecran: 'aujourdhui', titre: MUET, titreVu: true, vus: [MUET, 'Réessayer'], onglets: 3, bouton: ['Réessayer'], main: 'le titre' });
        assert.deepEqual(await verifierEcran(o.page), []);
        // Le réseau tombe aussi : le message du réseau dit la même phrase, qui se voit une fois ; le titre reste pour
        // VoiceOver.
        etatMuet = true;
        await o.page.evaluate("window.dispatchEvent(new Event('online'))");
        await o.page.locator('section.ecran .bandeau-reseau', { hasText: MUET }).waitFor({ timeout: 3000 });
        await o.page.waitForTimeout(300);
        const tombe = await lire(o.page);
        assert.deepEqual([tombe.titre, tombe.titreVu, tombe.vus, tombe.bouton], [MUET, false, [MUET, 'Réessayer'], ['Réessayer']]);
        // « Réessayer » : l'état relu, puis Aujourd'hui, venu cette fois.
        etatMuet = false;
        jour = 'ok';
        const avant = demandes;
        await o.page.getByRole('button', { name: 'Réessayer' }).click();
        await attendreEcran(o.page, 'en_attendant');
        assert.ok(demandes > avant);
        assert.equal(await o.page.locator('section.ecran', { hasText: 'Bientôt ici' }).count(), 0);
        assert.deepEqual(o.erreurs.filter((e) => !e.includes('Failed to load resource')), []);
      } finally {
        await o.fermer();
      }
    });
  }

  // Un serveur incohérent : l'état dit « en jeu », Aujourd'hui le refuse toujours. Chaque refus relisait l'état, puis
  // Aujourd'hui, sans fin : environ 250 demandes en 2,5 s, l'écran vide (revue de code du septième tour du lot A,
  // remarque 3). Deux relectures à la suite au plus, puis la panne du serveur muet et « Réessayer », qui en rend deux.
  for (const [code, statut] of [['non_connecte', 401], ['etape_incorrecte', 409]] as const) {
    test(`iPhone SE, Aujourd’hui toujours refusé (${code}) quand l’état dit « en jeu » : trois demandes, pas une boucle ; la phrase du serveur muet, « Réessayer »`, async () => {
      let jour: 'refus' | 'ok' = 'refus';
      const compte = { etat: 0, jour: 0 };
      const api = (d: Demande) => {
        switch (d.route) {
          case 'GET /api/etat': compte.etat += 1; return enveloppe(ETAT);
          case 'GET /api/aujourdhui': compte.jour += 1; return jour === 'ok' ? enveloppe(attente()) : erreur(code, statut);
          case 'POST /api/vu': case 'POST /api/geste': return enveloppe({ note: true });
          default: return erreur('introuvable', 404);
        }
      };
      const o = await ouvrirPage({ taille: 'iphoneSE', pont: { jeton: 'j'.repeat(43), accord: 'granted' }, api });
      try {
        // 2,5 s depuis la première demande du jour, comme la revue : les demandes comptées, puis l'écran.
        await attendre(async () => compte.jour > 0, 5000);
        await o.page.waitForTimeout(2500);
        assert.deepEqual(compte, { etat: 3, jour: 3 }, 'l’ouverture, puis deux relectures');
        assert.deepEqual(await lire(o.page), { ecran: 'aujourdhui', titre: MUET, titreVu: true, vus: [MUET, 'Réessayer'], onglets: 3, bouton: ['Réessayer'], main: 'le titre' });
        assert.deepEqual(await verifierEcran(o.page), []);
        // « Réessayer », le serveur toujours incohérent : de nouveau trois demandes au plus, et la même panne.
        await o.page.getByRole('button', { name: 'Réessayer' }).click();
        await attendre(async () => compte.jour === 6, 3000);
        await o.page.waitForTimeout(1500);
        assert.deepEqual(compte, { etat: 6, jour: 6 }, '« Réessayer » : trois demandes de plus');
        assert.equal((await lire(o.page)).titre, MUET);
        // Le serveur redevenu cohérent : « Réessayer » mène à l'attente.
        jour = 'ok';
        await o.page.getByRole('button', { name: 'Réessayer' }).click();
        await attendreEcran(o.page, 'en_attendant');
        assert.deepEqual(o.erreurs.filter((e) => !e.includes('Failed to load resource')), []);
      } finally {
        await o.fermer();
      }
    });
  }
  // Une réponse gardée, puis les refus : la borne atteinte, la réponse gardée, qui n'est plus sûre, n'est plus montrée ;
  // l'écran de panne prend sa place.
  test('iPhone SE, l’attente montrée, puis Aujourd’hui toujours refusé (etape_incorrecte) : trois demandes, puis la panne à la place de l’attente', async () => {
    let jour: 'refus' | 'ok' = 'ok';
    const compte = { etat: 0, jour: 0 };
    const api = (d: Demande) => {
      switch (d.route) {
        case 'GET /api/etat': compte.etat += 1; return enveloppe(ETAT);
        case 'GET /api/aujourdhui': compte.jour += 1; return jour === 'ok' ? enveloppe(attente()) : erreur('etape_incorrecte', 409);
        case 'POST /api/vu': case 'POST /api/geste': return enveloppe({ note: true });
        default: return erreur('introuvable', 404);
      }
    };
    const o = await ouvrirPage({ taille: 'iphoneSE', pont: { jeton: 'j'.repeat(43), accord: 'granted' }, api });
    try {
      await attendreEcran(o.page, 'en_attendant');
      await o.page.waitForTimeout(300);
      const avant = { ...compte };
      jour = 'refus';
      // L'état se relit (le réseau revenu, comme au retour au premier plan) : Aujourd'hui est refusé, à chaque fois.
      await o.page.evaluate("window.dispatchEvent(new Event('online'))");
      await o.page.waitForTimeout(2500);
      assert.deepEqual({ etat: compte.etat - avant.etat, jour: compte.jour - avant.jour }, { etat: 3, jour: 3 }, 'la relecture, puis deux de plus');
      assert.deepEqual(await lire(o.page), { ecran: 'aujourdhui', titre: MUET, titreVu: true, vus: [MUET, 'Réessayer'], onglets: 3, bouton: ['Réessayer'], main: 'le titre' });
      assert.deepEqual(o.erreurs.filter((e) => !e.includes('Failed to load resource')), []);
    } finally {
      await o.fermer();
    }
  });
  // Le compte des relectures repart de zéro à toute réponse qui n'est pas un refus : une réponse normale, ou une coupure
  // (`ranger`). Sans cela, les refus se comptaient sur toute la vie de l'onglet, et le troisième refus légitime (une
  // session échue) montrait la panne au lieu de relire l'état (revue de code du huitième tour du lot A, constat 1).
  for (const milieu of ['servi', 'coupé'] as const) {
    test(`iPhone SE, Aujourd’hui refusé une fois, puis ${milieu} : deux demandes ; puis refusé sans fin, le réseau revenu : trois demandes de plus, le compte reparti de zéro`, async () => {
      const reponses: ('refus' | 'servi' | 'coupé')[] = ['refus', milieu];
      const compte = { etat: 0, jour: 0 };
      const api = (d: Demande) => {
        switch (d.route) {
          case 'GET /api/etat': compte.etat += 1; return enveloppe(ETAT);
          case 'GET /api/aujourdhui': {
            compte.jour += 1;
            const r = reponses.shift() ?? 'refus';
            return r === 'servi' ? enveloppe(attente()) : r === 'coupé' ? null : erreur('etape_incorrecte', 409);
          }
          case 'POST /api/vu': case 'POST /api/geste': return enveloppe({ note: true });
          default: return erreur('introuvable', 404);
        }
      };
      const o = await ouvrirPage({ taille: 'iphoneSE', pont: { jeton: 'j'.repeat(43), accord: 'granted' }, api });
      try {
        // Un refus, une relecture, puis la réponse du milieu : l'attente, ou la panne du serveur muet.
        if (milieu === 'servi') await attendreEcran(o.page, 'en_attendant');
        else await o.page.locator('section.ecran[data-ecran="aujourdhui"] h1', { hasText: MUET }).waitFor({ timeout: 5000 });
        await o.page.waitForTimeout(500);
        assert.deepEqual(compte, { etat: 2, jour: 2 }, 'un refus, une relecture');
        // Le réseau revenu, l'état se relit ; Aujourd'hui est refusé à chaque fois : deux relectures permises, pas une.
        await o.page.evaluate("window.dispatchEvent(new Event('online'))");
        await attendre(async () => compte.jour > 2, 3000);
        await o.page.waitForTimeout(2500);
        assert.deepEqual(compte, { etat: 5, jour: 5 }, 'trois demandes de plus : le compte est reparti de zéro');
        assert.deepEqual(await lire(o.page), { ecran: 'aujourdhui', titre: MUET, titreVu: true, vus: [MUET, 'Réessayer'], onglets: 3, bouton: ['Réessayer'], main: 'le titre' });
        assert.deepEqual(o.erreurs.filter((e) => !e.includes('Failed to load resource')), []);
      } finally {
        await o.fermer();
      }
    });
  }
  // Deux cas joués par la revue, que rien ne gardait (revue de code du huitième tour du lot A, remarque 5).
  // Une 429 au milieu de la boucle n'est pas un refus : rien ne se relit après elle, sa phrase est dite, et le compte repart
  // de zéro. Le réseau revenu, seule la 429 l'a remis à zéro : c'est ce qui garde cette remise (revue de code du neuvième
  // tour du lot A, remarque 1). Avec « Réessayer », qui remet aussi le compte à zéro, le geste est joué après la 429.
  for (const suite of ['le réseau revenu', 'Réessayer'] as const) test(`iPhone SE, un refus, puis une 429 : aucune relecture après elle, « Trop de demandes… » ; ${suite}, refusé sans fin : trois demandes, puis la panne`, async () => {
    const TROP = 'Trop de demandes. Réessaie dans un quart d’heure.';
    const reponses: ('refus' | 'trop')[] = ['refus', 'trop'];
    const compte = { etat: 0, jour: 0 };
    const api = (d: Demande) => {
      switch (d.route) {
        case 'GET /api/etat': compte.etat += 1; return enveloppe(ETAT);
        case 'GET /api/aujourdhui': compte.jour += 1; return (reponses.shift() ?? 'refus') === 'trop' ? erreur('trop_de_demandes', 429) : erreur('etape_incorrecte', 409);
        default: return erreur('introuvable', 404);
      }
    };
    const o = await ouvrirPage({ taille: 'iphoneSE', pont: { jeton: 'j'.repeat(43), accord: 'granted' }, api });
    try {
      await attendre(async () => compte.jour > 0, 5000);
      await o.page.waitForTimeout(2500);
      assert.deepEqual(compte, { etat: 2, jour: 2 }, 'le refus relit l’état ; la 429, non');
      assert.deepEqual(await lire(o.page), { ecran: 'aujourdhui', titre: TROP, titreVu: true, vus: [TROP, 'Réessayer'], onglets: 3, bouton: ['Réessayer'], main: 'le titre' });
      if (suite === 'Réessayer') await o.page.getByRole('button', { name: 'Réessayer' }).click();
      else await o.page.evaluate("window.dispatchEvent(new Event('online'))");
      await attendre(async () => compte.jour > 2, 3000);
      await o.page.waitForTimeout(2500);
      assert.deepEqual(compte, { etat: 5, jour: 5 }, `${suite} : trois demandes de plus, le compte reparti de zéro`);
      assert.equal((await lire(o.page)).titre, MUET);
      assert.deepEqual(o.erreurs.filter((e) => !e.includes('Failed to load resource')), []);
    } finally {
      await o.fermer();
    }
  });
  // « Réessayer », puis le réseau revenu dans la même tâche : deux relectures de l'état en même temps, mais un seul compte
  // de relectures, partagé. Quatre demandes de chaque, puis la panne. Un double toucher au doigt, lui, ne peut pas arriver :
  // le premier redessine l'écran, et le bouton est grisé dès lors (revue de code du neuvième tour du lot A, constat 1).
  test('iPhone SE, la panne de la borne, puis « Réessayer » et le réseau revenu dans la même tâche : quatre demandes de plus, un seul compte, puis la panne', async () => {
    const compte = { etat: 0, jour: 0 };
    const api = (d: Demande) => {
      switch (d.route) {
        case 'GET /api/etat': compte.etat += 1; return enveloppe(ETAT);
        case 'GET /api/aujourdhui': compte.jour += 1; return erreur('non_connecte', 401);
        default: return erreur('introuvable', 404);
      }
    };
    const o = await ouvrirPage({ taille: 'iphoneSE', pont: { jeton: 'j'.repeat(43), accord: 'granted' }, api });
    try {
      await attendre(async () => compte.jour > 0, 5000);
      await o.page.waitForTimeout(2500);
      assert.deepEqual(compte, { etat: 3, jour: 3 }, 'la borne');
      assert.equal((await lire(o.page)).titre, MUET);
      await o.page.evaluate(`(() => { const b = [...document.querySelectorAll('section.ecran button')].find((x) => x.textContent.trim() === 'Réessayer');
        b.click(); window.dispatchEvent(new Event('online')); })()`);
      await attendre(async () => compte.jour > 3, 3000);
      await o.page.waitForTimeout(2500);
      assert.deepEqual(compte, { etat: 7, jour: 7 }, 'deux lectures en même temps, puis les deux relectures d’un seul compte');
      assert.equal((await lire(o.page)).titre, MUET);
      assert.deepEqual(o.erreurs.filter((e) => !e.includes('Failed to load resource')), []);
    } finally {
      await o.fermer();
    }
  });
});

describe('le premier chargement d’Aujourd’hui : un écran vide, un titre pour VoiceOver seul, jamais « Bientôt ici » (revue de code du sixième tour du lot A, constat 2)', () => {
  const ETAT: Etat = {
    session: 'compte', parcours: { etape: 'jeu' }, accordAJour: true, revelationAOuvrir: false, annonces: [], defi: null,
    voies: { apple: true, google: false, email: false }, message: { disponible: true },
  };
  /** Chaque dessin de l'écran, tel qu'il se voit : son nom, ses mots visibles hors onglets, s'il est occupé, son titre
   *  et s'il se voit, et ce qui a la main. */
  const filmer = (page: Page) => page.evaluate(`(() => { const vus = globalThis.__dessins = [];
    const noter = () => { const e = document.querySelector('section.ecran'); if (e === null) return;
      const mots = [...e.querySelectorAll('*')].filter((x) => x.children.length === 0 && x.closest('.tabbar') === null && x.checkVisibility()
        && x.getBoundingClientRect().width > 1).map((x) => x.textContent.replace(/\\s+/g, ' ').trim()).filter((x) => x !== '').join(' / ');
      const t = e.querySelector('h1'); const a = document.activeElement;
      const x = { ecran: e.dataset.ecran, mots, occupe: e.querySelector('[aria-busy="true"]') !== null, titre: t ? t.textContent : null,
        titreVu: t ? !t.classList.contains('cache-a-l-oeil') : null, main: a === t && t !== null ? 'le titre' : a === document.body ? 'la page' : a?.tagName ?? null,
        bientot: e.textContent.includes('Bientôt ici') };
      const d = vus[vus.length - 1]; if (d === undefined || JSON.stringify(d) !== JSON.stringify(x)) vus.push(x); };
    noter(); new MutationObserver(noter).observe(document.getElementById('application'), { childList: true, subtree: true, attributes: true });
    document.addEventListener('focusin', noter, true); })()`);
  type Dessin = { ecran: string; mots: string; occupe: boolean; titre: string | null; titreVu: boolean | null; main: string | null; bientot: boolean };
  test('iPhone SE, un jour lent de 1,5 s : l’écran vide, « Aujourd’hui » lu par VoiceOver seul, puis l’attente, la main sur son titre ; jamais « Bientôt ici »', async () => {
    let lacher: () => void = () => {};
    const lent = new Promise<void>((r) => { lacher = r; });
    let tenu = false;
    const api = async (d: Demande) => {
      switch (d.route) {
        case 'GET /api/etat': return enveloppe(ETAT);
        case 'GET /api/aujourdhui': tenu = true; await lent; return enveloppe(attente());
        case 'POST /api/vu': case 'POST /api/geste': return enveloppe({ note: true });
        default: return erreur('introuvable', 404);
      }
    };
    const o = await ouvrirPage({ taille: 'iphoneSE', pont: { jeton: 'j'.repeat(43), accord: 'granted' }, api });
    try {
      await filmer(o.page);
      await attendre(async () => tenu, 5000);
      await o.page.locator('section.ecran[data-ecran="aujourdhui"] [aria-busy="true"]').waitFor({ state: 'attached', timeout: 3000 });
      await o.page.waitForTimeout(1500);
      // Pendant l'attente : rien à l'œil que les onglets ; le titre, caché, a la main ; aucun défaut commun.
      const pendant = await o.page.evaluate('globalThis.__dessins.at(-1)') as Dessin;
      assert.deepEqual(pendant, { ecran: 'aujourdhui', mots: '', occupe: true, titre: 'Aujourd’hui', titreVu: false, main: 'le titre', bientot: false });
      assert.deepEqual(await verifierEcran(o.page), []);
      lacher();
      await attendreEcran(o.page, 'en_attendant');
      await o.page.waitForTimeout(300);
      const dessins = await o.page.evaluate('globalThis.__dessins') as Dessin[];
      assert.deepEqual(dessins.filter((x) => x.bientot), [], 'jamais « Bientôt ici »');
      assert.deepEqual(dessins.filter((x) => x.ecran === 'aujourdhui' && (x.mots !== '' || !x.occupe)), [], JSON.stringify(dessins));
      const fin = dessins.at(-1);
      assert.equal(fin?.ecran, 'en_attendant');
      assert.equal(fin?.main, 'le titre', `la main sur le titre de l’attente : ${JSON.stringify(fin)}`);
      assert.deepEqual(o.erreurs, []);
    } finally {
      lacher();
      await o.fermer();
    }
  });
  test('iPhone SE, Aujourd’hui que le serveur ne sert pas encore (« introuvable ») : « Bientôt ici » reste', async () => {
    const api = (d: Demande) => (d.route === 'GET /api/etat' ? enveloppe(ETAT) : erreur('introuvable', 404));
    const o = await ouvrirPage({ taille: 'iphoneSE', pont: { jeton: 'j'.repeat(43), accord: 'granted' }, api });
    try {
      await o.page.locator('section.ecran[data-ecran="aujourdhui"] h1', { hasText: 'Bientôt ici' }).waitFor({ timeout: 5000 });
      assert.equal(await o.page.locator('section.ecran [aria-busy="true"]').count(), 0);
    } finally {
      await o.fermer();
    }
  });
});
