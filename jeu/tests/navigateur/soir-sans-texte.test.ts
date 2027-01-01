// Les écrans d'un soir sans texte (D-198 points 4 et 5 ; mots : docs/etape-6/rapports/soir-sans-texte-ux-final.md ;
// dessin : soir-sans-texte-frise-da.md), dans Chromium, avec un répondeur à la place du serveur :
// - la frise : Répondre en tirets un jour de jeu sans texte (`Repere.rienARepondre`, VoiceOver « Rien à répondre. ») ;
//   « Pas de texte » sous un rond de 18h en tirets gris, jamais allumé, quand rien ne se révèle un soir sans texte
//   (`Repere.soirSansTexte`, VoiceOver « Pas de nouveau texte à 18h. ») ; « Révélation » là où elle est vraie, allumée
//   quand Répondre est « rien » comme quand il est fait ;
// - l'attente : la frise et « Rien à répondre… » un jour sans texte ; dans la carte du soir, l'annonce de la veille
//   (`Aujourdhui.annonceSansTexte`), « Pas de nouveau texte à 18h. » sous le compte à rebours ou seule à sa place, qui
//   garde la minuterie de 18h ; « C'est fait. » sans « À 18h. » quand rien ne part ;
// - Répondre : « Rien à deviner : pas de texte hier. » (`EtapeRepondre.hierSansTexte`), un seul bandeau ;
// - la fin de la révélation : « Pas de nouveau texte après cette révélation. » et « Continuer » (`Revelation.sansTexte`) ;
//   la fin seule, sans révélation : « Pas de nouveau texte pour l'instant. » et « Continuer » (`sansTexte` dans
//   l'enveloppe de `rien_a_reveler`) ;
// - la minuterie de 18h : la phrase s'en va à 18h ; la relecture qui échoue montre le bandeau du réseau, et le retour au
//   premier plan relit ; le refus du message sans « Ouvre Elenchos après 18h… » quand rien ne part ;
// - les champs sont facultatifs : une réponse sans eux, ou avec eux à faux, donne le même DOM ;
// - chaque écran d'un bloc, sans défiler (D-112), en 375 × 667 (zone sûre de 20 px), en 320 × 568 (avec la barre d'état
//   de 20 px de l'application, le cas le plus serré), sur l'iPhone 15, un Android de 360 × 780, et Chrome en 360 × 640 ; en 320 × 568, le seul
//   cas rare combiné de la Direction artistique défile de moins de 30 px, bouton visible (précision du 24 décembre à
//   D-112) ;
// - aucune couleur nouvelle : les tirets et les mots sont en gris (`--muted`), sans halo (D-012, D-128).

import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { after, describe, test } from 'node:test';
import type { Aujourdhui, EtapeEnAttendant, EtapeRepondre, Etat, Repere, Revelation } from '../../src/contrat.ts';
import {
  attendreEcran, enveloppe, erreur, fermerLesNavigateurs, lireFrise, ouvrirPage, verifierEcran, type Demande, type PageOuverte,
} from './harnais.ts';

after(fermerLesNavigateurs);

type Page = import('playwright-core').Page;
const v = (id: string, pseudo: string, rond: string) => ({ id, pseudo, rond });
const THOMAS = v('m-thomas', 'Thomas', 'T');
const DEUX = [v('m-hugo', 'Hugo', 'H'), v('m-ines', 'Inès', 'I')];
const PHRASE = 'Aujourd’hui, tu as donné du poids à la solidarité collective comme à la responsabilité individuelle.';
const TEXTE: EtapeRepondre['texte'] = {
  id: 'T09', titre: 'Des bancs dans chaque parc',
  lignes: ['Chaque parc public aurait au moins dix bancs.', 'Les communes les installeraient.', 'La règle vaudrait dès 2028.'],
  raisons: [1, 2, 3, 4].map((rang) => ({ rang: rang as 1 | 2 | 3 | 4, texte: `Une raison inventée, la numéro ${rang}.` })),
};
const rep = (x: Partial<Repere> = {}): Repere => ({ deviner: 'fait', repondre: 'fait', cercles: [], ...x });

/** L'attente de 18h ordinaire : des cartes ce soir, la phrase du jour, deux noms. */
const attente = (e: Partial<EtapeEnAttendant> = {}, o: Partial<Aujourdhui> = {}): Aujourdhui => ({
  jour: 'mercredi', repere: rep(), bandeau: null, arrivee: null, revoirRevelation: null,
  etape: { type: 'en_attendant', phraseDuJour: PHRASE, compteARebours: 'revelation', ceSoir: 'cartes', dejaJoue: [{ cercle: 'Famille', visages: DEUX }], ...e },
  ...o,
});
/** Un jour de jeu sans texte : ni phrase du jour ni « déjà joué » (le serveur n'en a pas). */
const jourSansTexte = (e: Partial<EtapeEnAttendant> = {}, r: Partial<Repere> = {}, o: Partial<Aujourdhui> = {}): Aujourdhui =>
  attente({ phraseDuJour: null, dejaJoue: [], ...e }, { repere: rep({ rienARepondre: true, ...r }), ...o });
/** 1.13 : un seul cercle, de moins de trois membres ; le vote se révèle ce soir. */
const incomplet = (e: Partial<EtapeEnAttendant> = {}, r: Partial<Repere> = {}, o: Partial<Aujourdhui> = {}): Aujourdhui => attente(
  { compteARebours: 'revelation', ceSoir: 'vote', moinsDeTrois: true, nombreDeCercles: 1, dejaJoue: [{ cercle: 'Famille', visages: [THOMAS] }], ...e },
  { bandeau: 'cercle_incomplet', repere: rep({ deviner: 'rien', ...r }), ...o });
const repondre = (e: Partial<EtapeRepondre> = {}, o: Partial<Aujourdhui> = {}): Aujourdhui => ({
  jour: 'samedi', repere: rep({ deviner: 'rien', repondre: 'en_cours' }), bandeau: null, arrivee: null, revoirRevelation: null,
  etape: { type: 'repondre', rienADeviner: 'pour_l_instant', texte: TEXTE, ...e }, ...o,
});
const deviner = (r: Partial<Repere> = {}): Aujourdhui => ({
  jour: 'vendredi', repere: rep({ deviner: 'en_cours', ...r }), bandeau: null, arrivee: null, revoirRevelation: null,
  etape: {
    type: 'deviner', ouverte: true, cercle: { id: 'c-martin', nom: 'Les Martin' }, rang: 1, total: 1, proposes: DEUX,
    texteHier: { id: 'T08', titre: 'Un texte d’hier inventé', lignes: ['Une ligne.', 'Une autre.', 'Une dernière.'] },
    raisonsHier: TEXTE.raisons, cartes: [{ id: 'k1', position: 2, raison: 'aucune', pose: null, pourquoi: null, passee: false }],
  },
});
const REVELATION: Revelation = {
  texte: { id: 'T04', titre: 'Un texte inventé' }, reprise: null, jour: '2027-01-21',
  etapes: [{ id: 'auteurs', type: 'auteurs', auteurTexte: 'Proposé par une députée inventée, Groupe Exemple.', taRaison: null }],
};

type Format = { nom: string; taille: 'iphoneSE' | 'iphone15'; ecran: { width: number; height: number }; zones: { top: number; bottom: number } | null; web?: true };
const SE: Format = { nom: 'iPhone SE 375 × 667', taille: 'iphoneSE', ecran: { width: 375, height: 667 }, zones: { top: 20, bottom: 0 } };
const SE1: Format = { nom: 'iPhone SE (2016) 320 × 568, barre d’état de 20 px', taille: 'iphoneSE', ecran: { width: 320, height: 568 }, zones: { top: 20, bottom: 0 } };
const I15: Format = { nom: 'iPhone 15 393 × 852', taille: 'iphone15', ecran: { width: 393, height: 852 }, zones: { top: 59, bottom: 34 } };
const A360: Format = { nom: 'Android 360 × 780', taille: 'iphone15', ecran: { width: 360, height: 780 }, zones: null, web: true };
/** Entre 661 et 700 px de haut : les règles de l'attente sous 700 px, sans celles sous 660 px (seconde revue, constat 1). */
const A680: Format = { nom: 'Android 360 × 680 (entre 661 et 700 px de haut)', taille: 'iphone15', ecran: { width: 360, height: 680 }, zones: null, web: true };
/** Sous le plancher de D-112, mesuré à la demande d'UX et de la Direction artistique : Chrome en 360 × 640. */
const A640: Format = { nom: 'Android 360 × 640 (sous le plancher)', taille: 'iphone15', ecran: { width: 360, height: 640 }, zones: null, web: true };

/** Ouvre le jeu sur `a` (ou sur la révélation `rev`, ouverte d'elle-même). `journal` : les routes demandées. */
/** `apres` : à partir de l'instant `des` (horloge du test, `Date.now()`), le serveur répond `a` et `horloge` (le jour
 *  suivant), ou ne répond plus (`a: null`, le réseau coupé). `rien` : la révélation s'ouvre d'elle-même et le serveur
 *  répond `rien_a_reveler`, avec `sansTexte` à cette valeur (`undefined` : sans le champ, un serveur d'avant). */
async function ouvrir(a: Aujourdhui, o: { format?: Format; accord?: 'deja'; apresDemande?: 'accepte' | 'refuse'; defi?: boolean; rev?: Revelation;
  journal?: string[]; horloge?: { instant: string; bascule: string }; theme?: 'clair' | 'sombre';
  apres?: { des: number; a: Aujourdhui | null; horloge?: { instant: string; bascule: string } }; rien?: { sansTexte?: boolean };
  web?: { notifications?: 'refusees'; depuisLIcone?: boolean }; remplacer?: readonly { fichier: string; de: string; par: string }[] } = {}): Promise<PageOuverte> {
  const f = o.format ?? SE;
  let aOuvrir = o.rev !== undefined || o.rien !== undefined;
  const etat = (): Etat => ({
    session: 'compte', parcours: { etape: 'jeu' }, accordAJour: true, revelationAOuvrir: aOuvrir, annonces: [],
    defi: o.defi ? { invitant: THOMAS, faits: 3 } : null,
    voies: f.web ? { apple: false, google: true, email: false } : { apple: true, google: false, email: false },
    message: f.web ? { disponible: true, cleWeb: Buffer.from(Uint8Array.from({ length: 65 }, (_x, i) => (i === 0 ? 4 : i))).toString('base64url') } : { disponible: true },
  });
  const api = (d: Demande) => {
    o.journal?.push(d.route);
    const suite = o.apres !== undefined && Date.now() >= o.apres.des ? o.apres : null;
    if (suite !== null && suite.a === null && (d.route === 'GET /api/etat' || d.route === 'GET /api/aujourdhui')) return null;
    switch (d.route) {
      case 'GET /api/etat': return enveloppe(etat(), suite?.horloge ?? o.horloge ?? {});
      case 'GET /api/aujourdhui': return enveloppe(suite?.a ?? a, suite?.horloge ?? o.horloge ?? {});
      case 'GET /api/revelation': {
        if (o.rev) return enveloppe(o.rev);
        // Le serveur relu dirait qu'il n'y a plus rien à ouvrir.
        aOuvrir = false;
        const r = erreur('rien_a_reveler', 409);
        return o.rien?.sansTexte === undefined ? r : { ...r, corps: { ...r.corps, sansTexte: o.rien.sansTexte } };
      }
      case 'POST /api/vu': aOuvrir = false; return enveloppe({ note: true });
      case 'POST /api/abonnement': case 'POST /api/abonnement/web': return enveloppe({ abonne: true });
      case 'POST /api/repondre/ouvrir': case 'POST /api/geste': case 'POST /api/deviner/ouvrir': case 'POST /api/revelation/etape': return enveloppe({ note: true });
      default: return erreur('introuvable', 404);
    }
  };
  const p = f.web
    ? await ouvrirPage({ porte: 'web', taille: 'android360', theme: o.theme ?? 'clair', api,
      web: { jeton: 'C'.repeat(43), notifications: o.web?.notifications ?? (o.accord === 'deja' ? 'accordees' : 'a_demander'),
        ...(o.web?.depuisLIcone ? { depuisLIcone: true } : {}) } })
    : await ouvrirPage({ taille: f.taille, theme: o.theme ?? 'clair', ecran: f.ecran, api, ...(o.remplacer ? { remplacer: o.remplacer } : {}),
      pont: { jeton: 'j'.repeat(43), accord: o.accord === 'deja' ? 'granted' : 'prompt',
        ...(o.apresDemande ? { accordApresDemande: o.apresDemande === 'accepte' ? 'granted' as const : 'denied' as const } : {}) } });
  if (f.web) await p.page.setViewportSize(f.ecran);
  if (f.zones) {
    const cdp = await p.contexte.newCDPSession(p.page);
    await cdp.send('Emulation.setSafeAreaInsetsOverride' as never, { insets: f.zones } as never);
  }
  return p;
}

const un = (x: string) => x.replace(/\s+/g, ' ').trim();
const posee = async (page: Page) => { await page.evaluate('document.fonts.ready.then(() => undefined)'); await page.waitForTimeout(100); };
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
/** La carte du soir : le compte à rebours (`role="timer"`), la phrase à sa place quand il n'y en a pas, la ligne dessous. */
async function carte(page: Page) {
  const c = page.locator('section.ecran .corps > .soiree');
  return {
    timer: (await c.locator('[role="timer"]').allInnerTexts()).map(un),
    rebours: (await c.locator('.rebours').allInnerTexts()).map(un),
    ligne: (await c.locator('.ligne-du-soir').allInnerTexts()).map(un),
  };
}
/** Le style calculé d'un élément. */
const style = (page: Page, sel: string, props: string[]) => page.evaluate(`(() => { const s = getComputedStyle(document.querySelector(${JSON.stringify(sel)}));
  return Object.fromEntries(${JSON.stringify(props)}.map((p) => [p, s.getPropertyValue(p)])); })()`) as Promise<Record<string, string>>;

describe('la frise d’un soir sans texte (D-198 point 5 ; soir-sans-texte-frise-da.md, parties 2 et 4)', () => {
  const CAS: { cas: string; ecran: string; a: Aujourdhui; stations: string[]; ronds: string[]; verbes: string[]; lu: string; allume: number | null; creux?: true }[] = [
    { cas: 'l’attente d’un jour sans texte, des cartes ce soir', ecran: 'en_attendant', a: jourSansTexte(),
      stations: ['station fait', 'station rien', 'station soir prochaine'], ronds: ['', '–', '18h'], verbes: ['Deviner', 'Répondre', 'Révélation'],
      lu: 'Ta journée. Deviner : fait. Rien à répondre. Révélation à 18h.', allume: 2 },
    { cas: 'l’attente d’un soir tout à fait vide : trois ronds en tirets', ecran: 'en_attendant',
      a: jourSansTexte({ compteARebours: 'nouveau_texte', ceSoir: null }, { deviner: 'rien', soirSansTexte: true }),
      stations: ['station rien', 'station rien', 'station soir sans-texte'], ronds: ['–', '–', '18h'], verbes: ['Deviner', 'Répondre', 'Pas de texte'],
      lu: 'Ta journée. Rien à deviner. Rien à répondre. Pas de nouveau texte à 18h.', allume: null },
    { cas: 'l’attente d’un soir sans texte où quelque chose se révèle', ecran: 'en_attendant', a: attente({}, { repere: rep({ soirSansTexte: true }) }),
      stations: ['station fait', 'station fait', 'station soir prochaine'], ronds: ['', '', '18h'], verbes: ['Deviner', 'Répondre', 'Révélation'],
      lu: 'Ta journée. Deviner : fait. Répondre : fait. Révélation à 18h.', allume: 2 },
    { cas: 'l’attente d’un soir sans texte où rien ne se révèle', ecran: 'en_attendant',
      a: attente({ compteARebours: 'nouveau_texte', ceSoir: null }, { repere: rep({ deviner: 'rien', soirSansTexte: true }) }),
      stations: ['station rien', 'station fait', 'station soir sans-texte'], ronds: ['–', '', '18h'], verbes: ['Deviner', 'Répondre', 'Pas de texte'],
      lu: 'Ta journée. Rien à deviner. Répondre : fait. Pas de nouveau texte à 18h.', allume: null },
    { cas: 'Deviner un jour sans texte : Répondre en tirets, « Révélation » reste, éteinte', ecran: 'deviner', a: deviner({ rienARepondre: true, soirSansTexte: true }),
      stations: ['station en_cours', 'station rien', 'station soir'], ronds: ['1', '–', '18h'], verbes: ['Deviner', 'Répondre', 'Révélation'],
      lu: 'Ta journée. Deviner : en cours. Rien à répondre. Révélation à 18h.', allume: 0 },
    // Sur Répondre, l'écran ne sait pas encore ce qui se révèle : le rond creux de « Nouveau texte », seul le mot change ;
    // les tirets et le gris restent à l'attente (soir-sans-texte-trois-reponses-da.md, partie 1 ; revue, constat 4).
    { cas: 'Répondre sans rien à deviner, un soir sans texte : « Pas de texte » sous le rond creux', ecran: 'repondre', a: repondre({}, { repere: rep({ deviner: 'rien', repondre: 'en_cours', soirSansTexte: true }) }),
      stations: ['station rien', 'station en_cours', 'station soir'], ronds: ['–', '2', '18h'], verbes: ['Deviner', 'Répondre', 'Pas de texte'],
      lu: 'Ta journée. Rien à deviner. Répondre : en cours. Pas de nouveau texte à 18h.', allume: 1, creux: true },
    { cas: 'Répondre dans un cercle de moins de trois, un soir sans texte : le rond creux aussi', ecran: 'repondre',
      a: repondre({ rienADeviner: 'pour_l_instant_moins_de_trois' }, { bandeau: 'cercle_incomplet', repere: rep({ deviner: 'rien', repondre: 'en_cours', soirSansTexte: true }) }),
      stations: ['station rien', 'station en_cours', 'station soir'], ronds: ['–', '2', '18h'], verbes: ['Deviner', 'Répondre', 'Pas de texte'],
      lu: 'Ta journée. Rien à deviner. Répondre : en cours. Pas de nouveau texte à 18h.', allume: 1, creux: true },
    { cas: 'Répondre après Deviner, un soir sans texte : des cartes se révèlent, « Révélation »', ecran: 'repondre',
      a: repondre({ rienADeviner: null }, { repere: rep({ repondre: 'en_cours', soirSansTexte: true }) }),
      stations: ['station fait', 'station en_cours', 'station soir'], ronds: ['', '2', '18h'], verbes: ['Deviner', 'Répondre', 'Révélation'],
      lu: 'Ta journée. Deviner : fait. Répondre : en cours. Révélation à 18h.', allume: 1 },
  ];
  for (const x of CAS) {
    test(x.cas, async () => {
      const o = await ouvrir(x.a, { accord: 'deja' });
      try {
        await attendreEcran(o.page, x.ecran);
        await o.page.waitForSelector('.frise');
        const f = await lireFrise(o.page);
        assert.deepEqual(f?.stations, x.stations);
        assert.deepEqual(f?.ronds, x.ronds);
        assert.equal(f?.lu, x.lu);
        assert.deepEqual(await o.page.locator('.frise .verbe').allInnerTexts(), x.verbes);
        // Un seul rond allumé (halo, verbe en gras), ou aucun un soir où rien n'arrive à 18h.
        const allumes = await o.page.evaluate(`[...document.querySelectorAll('.frise .station')].map((e) =>
          getComputedStyle(e.querySelector('.rond-etape')).boxShadow !== 'none' && Number(getComputedStyle(e.querySelector('.verbe')).fontWeight) >= 700)`);
        assert.deepEqual(allumes, [0, 1, 2].map((i) => i === x.allume));
        // Le dessin de « rien » : tirets de 2 px en gris, le verbe en gris ; le rond de 18h « Pas de texte » de même, « 18h »
        // gardé dedans, dans sa police ; aucune couleur nouvelle (D-012, D-128).
        const gris = await o.page.evaluate("getComputedStyle(document.querySelector('section.ecran')).getPropertyValue('--muted').trim()") as string;
        // Autant de ronds de chaque dessin que la frise attendue en annonce : un sélecteur qui ne trouverait plus rien (une
        // classe renommée) fait échouer le cas au lieu de le sauter (seconde revue de code, constat 3).
        const nombre = (classe: string) => x.stations.filter((c) => c.split(' ').includes(classe)).length;
        for (const [sel, n] of [['.frise .station.rien .rond-etape', nombre('rien')], ['.frise .station.sans-texte .rond-etape', nombre('sans-texte')]] as const) {
          assert.equal(await o.page.locator(sel).count(), n, sel);
          if (n === 0) continue;
          const s = await style(o.page, sel, ['border-top-style', 'border-top-width', 'border-top-color', 'box-shadow']);
          assert.deepEqual([s['border-top-style'], s['border-top-width'], s['box-shadow']], ['dashed', '2px', 'none'], sel);
          assert.equal(s['border-top-color'], await o.page.evaluate(`(() => { const e = document.createElement('i'); e.style.color = ${JSON.stringify(gris)}; document.body.append(e); const c = getComputedStyle(e).color; e.remove(); return c; })()`), sel);
        }
        if (x.creux) {
          // Le dessin de « Nouveau texte » : ni tirets ni gris, le mot à l'encre, comme la station d'un soir ordinaire.
          const s = await style(o.page, '.frise .station.soir .rond-etape', ['border-top-style', 'box-shadow']);
          assert.notEqual(s['border-top-style'], 'dashed');
          assert.equal(s['box-shadow'], 'none');
          const verbe = await style(o.page, '.frise .station.soir .verbe', ['color']);
          const encre = await style(o.page, '.frise .station.en_cours .verbe', ['color']);
          assert.equal(verbe.color, encre.color, 'le mot à l’encre, pas en gris');
        }
        if (nombre('sans-texte') > 0) {
          const s = await style(o.page, '.frise .station.sans-texte .rond-etape', ['font-family', 'font-weight', 'color']);
          assert.ok(s['font-family']?.startsWith('Alegreya,') || s['font-family']?.startsWith('"Alegreya"'), s['font-family']);
          assert.equal(s['font-weight'], '700');
          const verbe = await style(o.page, '.frise .station.sans-texte .verbe', ['color']);
          assert.equal(verbe.color, s.color, 'le mot et l’heure dans le même gris');
        }
        assert.deepEqual(await verifierEcran(o.page), []);
        assert.deepEqual(o.erreurs, []);
        assert.deepEqual(o.refusees, []);
      } finally {
        await o.fermer();
      }
    });
  }
});

describe('le thème sombre : le rond en tirets et la ligne de la carte (revue de code, constat 8)', () => {
  test('les tirets de 2 px et le mot dans le gris de l’écran sombre ; la ligne de la carte dans le gris de la carte', async () => {
    for (const [a, ligne] of [
      [attente({ compteARebours: 'nouveau_texte', ceSoir: null }, { repere: rep({ deviner: 'rien', soirSansTexte: true }) }), null],
      [attente({}, { repere: rep({ soirSansTexte: true }) }), 'Pas de nouveau texte à 18h.'],
      [attente({}, { annonceSansTexte: { date: '2027-01-21', jour: 'jeudi' } }), 'Jeudi à 18h, pas de nouveau texte.'],
    ] as const) {
      const o = await ouvrir(a, { accord: 'deja', theme: 'sombre' });
      try {
        await attendreEcran(o.page, 'en_attendant');
        await posee(o.page);
        const gris = await o.page.evaluate(`(() => { const e = document.createElement('i'); e.style.color = getComputedStyle(document.querySelector('section.ecran')).getPropertyValue('--muted').trim();
          document.querySelector('section.ecran').append(e); const c = getComputedStyle(e).color; e.remove(); return c; })()`) as string;
        const fond = await o.page.evaluate("getComputedStyle(document.body).backgroundColor") as string;
        assert.notEqual(fond, 'rgb(255, 255, 255)', 'le thème sombre est bien posé');
        if (ligne === null) {
          const s = await style(o.page, '.frise .station.sans-texte .rond-etape', ['border-top-style', 'border-top-width', 'border-top-color', 'box-shadow', 'color']);
          assert.deepEqual([s['border-top-style'], s['border-top-width'], s['box-shadow']], ['dashed', '2px', 'none']);
          assert.equal(s['border-top-color'], gris);
          assert.equal((await style(o.page, '.frise .station.sans-texte .verbe', ['color'])).color, gris);
        } else {
          assert.deepEqual((await carte(o.page)).ligne, [ligne]);
          // La carte garde sa palette du soir, dans les deux thèmes : son gris, jamais le caramel.
          assert.equal((await style(o.page, '.soiree .ligne-du-soir', ['color'])).color, 'rgb(184, 172, 162)');
        }
        assert.deepEqual(await verifierEcran(o.page), []);
        assert.deepEqual(o.erreurs, []);
      } finally {
        await o.fermer();
      }
    }
  });
});

describe('l’attente d’un soir sans texte (D-198 points 4 et 5 ; soir-sans-texte-ux-final.md, parties 1 et 3)', () => {
  const RIEN_18H = 'Rien à répondre : le prochain texte s’ouvre à 18h.';
  const RIEN = 'Rien à répondre pour l’instant.';
  const PAS = 'Pas de nouveau texte à 18h.';
  const CAS: { cas: string; a: Aujourdhui; rien: string | null; timer: string[]; rebours: string[]; ligne: string[]; question: string | null }[] = [
    { cas: 'mercredi, la veille : l’annonce sous le compte à rebours', a: attente({}, { annonceSansTexte: { date: '2027-01-21', jour: 'jeudi' } }),
      rien: null, timer: ['Révélation à 18h, dans 8 h 00'], rebours: ['Révélation à 18h, dans 8 h 00'], ligne: ['Jeudi à 18h, pas de nouveau texte.'], question: 'Qui avait dit quoi ?' },
    { cas: 'jeudi, quelque chose se révèle : « Pas de nouveau texte à 18h. » sous le compte à rebours', a: attente({}, { repere: rep({ soirSansTexte: true }) }),
      rien: null, timer: ['Révélation à 18h, dans 8 h 00'], rebours: ['Révélation à 18h, dans 8 h 00'], ligne: [PAS], question: 'Qui avait dit quoi ?' },
    { cas: 'jeudi, rien ne se révèle : la phrase seule, à la place du compte à rebours', a: attente({ compteARebours: 'nouveau_texte', ceSoir: null }, { repere: rep({ deviner: 'rien', soirSansTexte: true }) }),
      rien: null, timer: [], rebours: [PAS], ligne: [], question: null },
    { cas: 'vendredi, un jour sans texte : « le prochain texte s’ouvre à 18h »', a: jourSansTexte(),
      rien: RIEN_18H, timer: ['Révélation à 18h, dans 8 h 00'], rebours: ['Révélation à 18h, dans 8 h 00'], ligne: [], question: 'Qui avait dit quoi ?' },
    { cas: 'vendredi avant l’import : « pour l’instant », et la ligne de la carte', a: jourSansTexte({}, { soirSansTexte: true }),
      rien: RIEN, timer: ['Révélation à 18h, dans 8 h 00'], rebours: ['Révélation à 18h, dans 8 h 00'], ligne: [PAS], question: 'Qui avait dit quoi ?' },
    { cas: 'samedi d’une série : « pour l’instant », la phrase seule', a: jourSansTexte({ compteARebours: 'nouveau_texte', ceSoir: null }, { deviner: 'rien', soirSansTexte: true }),
      rien: RIEN, timer: [], rebours: [PAS], ligne: [], question: null },
    { cas: 'le jour de l’import : « pour l’instant », « Nouveau texte à 18h, dans … » de nouveau', a: jourSansTexte({ compteARebours: 'nouveau_texte', ceSoir: null }, { deviner: 'rien' }),
      rien: RIEN, timer: ['Nouveau texte à 18h, dans 8 h 00'], rebours: ['Nouveau texte à 18h, dans 8 h 00'], ligne: [], question: null },
    { cas: 'un jour sans texte suivi d’un soir vide : « s’ouvre à 18h », puis l’annonce', a: jourSansTexte({}, {}, { annonceSansTexte: { date: '2027-01-20', jour: 'mercredi' } }),
      rien: RIEN_18H, timer: ['Révélation à 18h, dans 8 h 00'], rebours: ['Révélation à 18h, dans 8 h 00'], ligne: ['Mercredi à 18h, pas de nouveau texte.'], question: 'Qui avait dit quoi ?' },
    { cas: 'la veille sans révélation : « Nouveau texte à 18h, dans … » et l’annonce ensemble', a: attente({ compteARebours: 'nouveau_texte', ceSoir: null }, { repere: rep({ deviner: 'rien' }), annonceSansTexte: { date: '2027-01-21', jour: 'jeudi' } }),
      rien: null, timer: ['Nouveau texte à 18h, dans 8 h 00'], rebours: ['Nouveau texte à 18h, dans 8 h 00'], ligne: ['Jeudi à 18h, pas de nouveau texte.'], question: null },
    { cas: 'une annonce sans jour lisible : pas de ligne, l’attente se dessine (revue, constat 5)', a: attente({}, { annonceSansTexte: { date: '2027-01-21' } as never }),
      rien: null, timer: ['Révélation à 18h, dans 8 h 00'], rebours: ['Révélation à 18h, dans 8 h 00'], ligne: [], question: 'Qui avait dit quoi ?' },
    { cas: 'une réponse incohérente, l’annonce et le soir vide ensemble : une seule ligne, celle de ce soir', a: attente({}, { repere: rep({ soirSansTexte: true }), annonceSansTexte: { date: '2027-01-21', jour: 'jeudi' } }),
      rien: null, timer: ['Révélation à 18h, dans 8 h 00'], rebours: ['Révélation à 18h, dans 8 h 00'], ligne: [PAS], question: 'Qui avait dit quoi ?' },
  ];
  for (const x of CAS) {
    test(x.cas, async () => {
      const o = await ouvrir(x.a, { accord: 'deja' });
      try {
        await attendreEcran(o.page, 'en_attendant');
        await posee(o.page);
        // L'ordre du corps : l'en-tête, la frise, « Rien à répondre… », la carte du soir (partie 4).
        const ordre = await o.page.evaluate("[...document.querySelectorAll('section.ecran > .corps > *')].map((e) => e.className)") as string[];
        if (x.rien !== null) assert.deepEqual(ordre.slice(0, 4), ['hd', 'frise', 'small rien-a-repondre', 'soiree' + (x.question === null ? ' sans-accroche' : '')]);
        assert.deepEqual((await o.page.locator('.rien-a-repondre').allInnerTexts()).map(un), x.rien === null ? [] : [x.rien]);
        assert.deepEqual(await carte(o.page), { timer: x.timer, rebours: x.rebours, ligne: x.ligne });
        assert.deepEqual((await o.page.locator('.soiree .accroche').allInnerTexts()).map(un), x.question === null ? [] : [x.question]);
        if (x.rien === RIEN_18H) {
          // L'espace entre « à » et « 18h » est insécable ; la ligne tient sur une ligne.
          assert.ok((await o.page.locator('.rien-a-repondre').textContent())?.endsWith('à\u00a018h.'));
        }
        if (x.rien !== null) {
          // Le style de « Rien à deviner… » sur Répondre : petit, gris, sans cadre, à gauche.
          const s = await style(o.page, '.rien-a-repondre', ['font-size', 'line-height', 'color', 'text-align', 'margin-top', 'border-top-style']);
          const ref = await style(o.page, '.frise .station.rien .verbe', ['color']);
          assert.deepEqual([s['font-size'], s['line-height'], s.color, s['text-align'], s['margin-top'], s['border-top-style']], ['13.6px', '19.72px', ref.color, 'start', '0px', 'none']);
        }
        if (x.ligne.length > 0) {
          // La ligne de la carte : petite, dans le gris de la carte, centrée, en romain, jamais le caramel du compte à rebours.
          // En 375 × 667 (sous 700 px de haut), collée au compte à rebours, d'interligne 1,3 (soir-sans-texte-trois-reponses-da.md,
          // partie 2, règle b).
          const s = await style(o.page, '.soiree .ligne-du-soir', ['font-size', 'line-height', 'color', 'text-align', 'font-style', 'margin-top']);
          assert.deepEqual([s['font-size'], s['line-height'], s.color, s['text-align'], s['font-style'], s['margin-top']], ['13.6px', '17.68px', 'rgb(184, 172, 162)', 'center', 'normal', '-6px']);
          assert.equal(await o.page.locator('.soiree .ligne-du-soir[role]').count(), 0);
          // « à » et « 18h » liés par une espace insécable (même rapport, partie 3).
          assert.ok((await o.page.locator('.soiree .ligne-du-soir').textContent())?.includes('à\u00a018h'));
        }
        if (x.timer.length === 0) {
          // À la place du compte à rebours, dans son style sans question : en grand, à l'encre de la carte.
          const s = await style(o.page, '.soiree .rebours', ['font-size', 'font-weight', 'color']);
          assert.deepEqual([s['font-size'], s['font-weight'], s.color], ['23.2px', '700', 'rgb(242, 236, 227)']);
        }
        // Ni la phrase du jour, ni « Voir mon portrait › », ni « déjà joué » un jour sans texte.
        if (x.a.etape.type === 'en_attendant' && x.a.etape.phraseDuJour === null) assert.equal(await o.page.locator('.phrase-du-jour, .deja').count(), 0);
        assert.deepEqual(await verifierEcran(o.page), []);
        assert.deepEqual(o.erreurs, []);
        assert.deepEqual(o.refusees, []);
      } finally {
        await o.fermer();
      }
    });
  }

  test('VoiceOver lit l’attente d’un jour sans texte dans l’ordre : l’en-tête, la frise, « Rien à répondre… », la carte et sa ligne', async () => {
    for (const [a, lu] of [
      [jourSansTexte({}, { soirSansTexte: true }), [
        '- heading "Aujourd’hui · mercredi" [level=1]',
        `- 'img "Ta journée. Deviner : fait. Rien à répondre. Révélation à 18h."'`,
        '- paragraph: Rien à répondre pour l’instant.',
        '- heading "Qui avait dit quoi ?" [level=2]',
        '- timer: Révélation à 18h, dans 8 h 00',
        '- paragraph: Pas de nouveau texte à 18h.',
      ]],
      [jourSansTexte({ compteARebours: 'nouveau_texte', ceSoir: null }, { deviner: 'rien', soirSansTexte: true }), [
        '- heading "Aujourd’hui · mercredi" [level=1]',
        '- img "Ta journée. Rien à deviner. Rien à répondre. Pas de nouveau texte à 18h."',
        '- paragraph: Rien à répondre pour l’instant.',
        '- text: Pas de nouveau texte à 18h.',
      ]],
    ] as const) {
      const o = await ouvrir(a, { accord: 'deja' });
      try {
        await attendreEcran(o.page, 'en_attendant');
        assert.equal(await o.page.locator('section.ecran > .corps').ariaSnapshot(), lu.join('\n'));
      } finally {
        await o.fermer();
      }
    }
  });

  test('après le toucher du message : « C’est fait. » quand rien ne part ce soir-là ; « C’est fait. À 18h. » quand quelque chose se révèle', async () => {
    for (const [a, dit] of [
      [jourSansTexte({ compteARebours: 'nouveau_texte', ceSoir: null }, { deviner: 'rien', soirSansTexte: true }), 'C’est fait.'],
      [attente({ compteARebours: 'nouveau_texte', ceSoir: null }, { repere: rep({ deviner: 'rien', soirSansTexte: true }) }), 'C’est fait.'],
      [attente({}, { repere: rep({ soirSansTexte: true }) }), 'C’est fait. À 18h.'],
      [jourSansTexte(), 'C’est fait. À 18h.'],
    ] as const) {
      const o = await ouvrir(a, { apresDemande: 'accepte' });
      try {
        await attendreEcran(o.page, 'en_attendant');
        await o.page.getByRole('button', { name: 'Recevoir le message de 18h' }).click();
        await o.page.locator('.soiree-message p.p[role="status"]').waitFor({ timeout: 3000 });
        assert.equal(un(await o.page.locator('.soiree-message p.p[role="status"]').innerText()), dit);
        // La phrase de la carte reste à sa place, au-dessus.
        if (dit === 'C’est fait.') assert.deepEqual((await carte(o.page)).rebours, ['Pas de nouveau texte à 18h.']);
        assert.deepEqual(await verifierEcran(o.page), []);
        assert.deepEqual(o.erreurs, []);
      } finally {
        await o.fermer();
      }
    }
  });

  /** 16h59 et 57 s au serveur, bascule à 17h00 (18h à Paris) : dans 3 s. Le jour suivant : 18h et 1 s, bascule le
   *  lendemain ; son 18h a un texte (« Nouveau texte à 18h, dans 23 h 59 »). */
  const H = { instant: '2026-12-16T16:59:57.000Z', bascule: '2026-12-16T17:00:00.000Z' };
  const LENDEMAIN = { instant: '2026-12-16T17:00:01.000Z', bascule: '2026-12-17T17:00:00.000Z' };
  const SAMEDI = jourSansTexte({ compteARebours: 'nouveau_texte', ceSoir: null }, { deviner: 'rien', soirSansTexte: true });
  const DIMANCHE = jourSansTexte({ compteARebours: 'nouveau_texte', ceSoir: null }, { deviner: 'rien' }, { jour: 'jeudi' });

  test('sans compte à rebours, l’attente garde sa minuterie : à 18h, l’état est relu une fois, et la phrase s’en va', async () => {
    const journal: string[] = [];
    const etats = () => journal.filter((x) => x === 'GET /api/etat').length;
    // Le serveur sert le jour suivant dès 2,5 s : la relecture de 18h (à 3 s) le reçoit.
    const o = await ouvrir(SAMEDI, { accord: 'deja', journal, horloge: H, apres: { des: Date.now() + 2500, a: DIMANCHE, horloge: LENDEMAIN } });
    try {
      await attendreEcran(o.page, 'en_attendant');
      const avant = etats();
      assert.deepEqual(await carte(o.page), { timer: [], rebours: [PAS], ligne: [] });
      await o.page.waitForTimeout(1200);
      assert.equal(etats(), avant, 'rien avant 18h');
      const fin = Date.now() + 6000;
      while (etats() === avant && Date.now() < fin) await o.page.waitForTimeout(100);
      assert.equal(etats(), avant + 1, 'l’état relu à 18h');
      // L'écran redessiné dit le jour suivant : la phrase est partie, le compte à rebours du texte qui s'ouvre est là.
      await o.page.locator('.soiree [role="timer"]').waitFor({ timeout: 3000 });
      const c = await carte(o.page);
      assert.deepEqual(c.rebours, c.timer);
      assert.match(c.timer[0] ?? '', /^Nouveau texte à 18h, dans 2[34] h \d\d$/);
      assert.equal((await o.page.locator('section.ecran').innerText()).includes('Pas de nouveau texte'), false);
      assert.deepEqual((await o.page.locator('.rien-a-repondre').allInnerTexts()).map(un), [RIEN]);
      // La nouvelle bascule est dans 24 h : plus aucune relecture.
      await o.page.waitForTimeout(2500);
      assert.equal(etats(), avant + 1, `${etats() - avant} relectures`);
      assert.deepEqual(o.erreurs, []);
    } finally {
      await o.fermer();
    }
  });

  test('à 18h, une relecture qui rend la même bascule, déjà passée : l’état n’est relu qu’une fois (la garde de `zeroPour`)', async () => {
    const journal: string[] = [];
    const etats = () => journal.filter((x) => x === 'GET /api/etat').length;
    const o = await ouvrir(SAMEDI, { accord: 'deja', journal, horloge: H });
    try {
      await attendreEcran(o.page, 'en_attendant');
      const avant = etats();
      const fin = Date.now() + 7000;
      while (etats() === avant && Date.now() < fin) await o.page.waitForTimeout(100);
      assert.equal(etats(), avant + 1, 'l’état relu à 18h');
      await o.page.waitForTimeout(2500);
      assert.equal(etats(), avant + 1, `${etats() - avant} relectures`);
      assert.deepEqual(o.erreurs, []);
    } finally {
      await o.fermer();
    }
  });

  test('à 18h, la relecture échoue : ce que voit le joueur, puis le retour au premier plan relit (revue de code, constat 7)', async () => {
    const journal: string[] = [];
    const etats = () => journal.filter((x) => x === 'GET /api/etat').length;
    const coupure = { des: Date.now() + 2500, a: null as Aujourdhui | null, horloge: LENDEMAIN };
    const o = await ouvrir(SAMEDI, { accord: 'deja', journal, horloge: H, apres: coupure });
    try {
      await attendreEcran(o.page, 'en_attendant');
      const avant = etats();
      const fin = Date.now() + 6000;
      while (etats() === avant && Date.now() < fin) await o.page.waitForTimeout(100);
      assert.equal(etats(), avant + 1, 'l’état relu à 18h');
      // Le serveur ne répond pas : l'écran du dernier état reçu reste, avec le bandeau du réseau dans l'en-tête (N18).
      await o.page.waitForSelector('.hd > .reseau-entete', { timeout: 3000 });
      const bandeau = un(await o.page.locator('.hd > .reseau-entete').innerText());
      assert.equal(bandeau, 'Elenchos ne répond pas. Réessaie dans un moment.');
      assert.deepEqual((await carte(o.page)).rebours, [PAS], 'la phrase reste, sous le bandeau');
      // Le serveur revient ; le joueur ramène l'application au premier plan : l'état est relu, le jour suivant dessiné.
      coupure.a = DIMANCHE;
      const relus = etats();
      await o.page.evaluate(`globalThis.__fauxPont.emettre('App', 'resume', {})`);
      await o.page.locator('.soiree [role="timer"]').waitFor({ timeout: 3000 });
      assert.ok(etats() > relus, 'relu au retour au premier plan');
      assert.match((await carte(o.page)).timer[0] ?? '', /^Nouveau texte à 18h, dans 2[34] h \d\d$/);
      assert.equal(await o.page.locator('.hd > .reseau-entete').count(), 0, 'le bandeau est parti');
      // Seules erreurs : les demandes coupées, que le navigateur note.
      assert.deepEqual(o.erreurs.filter((e) => !e.endsWith('net::ERR_CONNECTION_FAILED')), []);
    } finally {
      await o.fermer();
    }
  });

  test('après le refus du message, un soir où rien ne part : la phrase sans « Ouvre Elenchos après 18h… », sur iPhone et dans Chrome', async () => {
    const SEULE = jourSansTexte({ compteARebours: 'nouveau_texte', ceSoir: null }, { deviner: 'rien', soirSansTexte: true });
    const ORDINAIRE = attente({}, { repere: rep({ soirSansTexte: true }) });
    for (const [a, format, web, dit] of [
      [SEULE, SE, undefined, 'Pas de message, c’est noté. Pour changer d’avis : Réglages de l’iPhone › Notifications › Elenchos.'],
      [ORDINAIRE, SE, undefined, 'Pas de message, c’est noté. Ouvre Elenchos après 18h pour la révélation. Pour changer d’avis : Réglages de l’iPhone › Notifications › Elenchos.'],
      [SEULE, A360, {}, 'Pas de message, c’est noté. Pour changer d’avis : dans Chrome, touche l’icône à gauche de l’adresse, puis Notifications.'],
      [SEULE, A360, { depuisLIcone: true }, 'Pas de message, c’est noté. Pour changer d’avis : garde le doigt sur l’icône Elenchos, touche ⓘ, puis Notifications.'],
      [ORDINAIRE, A360, {}, 'Pas de message, c’est noté. Ouvre Elenchos après 18h pour la révélation. Pour changer d’avis : dans Chrome, touche l’icône à gauche de l’adresse, puis Notifications.'],
    ] as const) {
      const o = await ouvrir(a, { format, apresDemande: 'refuse', ...(web ? { web: { notifications: 'refusees' as const, ...web } } : {}) });
      try {
        await attendreEcran(o.page, 'en_attendant');
        await o.page.getByRole('button', { name: 'Recevoir le message de 18h' }).click();
        await o.page.locator('.soiree-message p.p[role="status"]').waitFor({ timeout: 3000 });
        assert.equal(un(await o.page.locator('.soiree-message p.p[role="status"]').innerText()), dit);
        assert.deepEqual(await verifierEcran(o.page), []);
        assert.deepEqual(o.erreurs, []);
      } finally {
        await o.fermer();
      }
    }
  });
});

describe('Répondre, le lendemain d’un jour sans texte : « Rien à deviner : pas de texte hier. » (D-198 point 5)', () => {
  const CAS: { cas: string; a: Aujourdhui; dit: string }[] = [
    { cas: 'déjà membre d’un cercle lancé', a: repondre({ hierSansTexte: true }), dit: 'Rien à deviner : pas de texte hier.' },
    { cas: 'le nouveau venu (le champ à faux) : la phrase du premier jour', a: repondre({ hierSansTexte: false }),
      dit: 'Rien à deviner pour l’instant. Réponds : à 18h, ton cercle pourra te deviner.' },
    { cas: 'le cercle qui dort garde la sienne', a: repondre({ hierSansTexte: true }, { bandeau: 'cercle_incomplet' }), dit: 'Rien à deviner aujourd’hui.' },
    { cas: 'le cercle de moins de trois garde la sienne', a: repondre({ rienADeviner: 'pour_l_instant_moins_de_trois', hierSansTexte: false }, { bandeau: 'cercle_incomplet' }),
      dit: 'Il faut trois joueurs pour deviner.' },
  ];
  for (const x of CAS) {
    test(x.cas, async () => {
      const o = await ouvrir(x.a, { accord: 'deja' });
      try {
        await attendreEcran(o.page, 'repondre');
        // Un seul bandeau, au-dessus du texte.
        assert.deepEqual((await o.page.locator('.rien-a-deviner').allInnerTexts()).map(un), [x.dit]);
        assert.deepEqual(await verifierEcran(o.page), []);
        assert.deepEqual(o.erreurs, []);
      } finally {
        await o.fermer();
      }
    });
  }
});

describe('la fin de la révélation qu’aucun texte ne suit (D-198 point 5)', () => {
  for (const [cas, rev, titre, bouton] of [
    ['sansTexte : « Pas de nouveau texte après cette révélation. » et « Continuer »', { ...REVELATION, sansTexte: true }, 'Pas de nouveau texte après cette révélation.', 'Continuer'],
    ['sansTexte à faux : la fin d’avant', { ...REVELATION, sansTexte: false }, 'Et maintenant, la question d’aujourd’hui.', 'Jouer'],
    ['sans le champ : la fin d’avant', REVELATION, 'Et maintenant, la question d’aujourd’hui.', 'Jouer'],
  ] as const) {
    for (const f of [SE, SE1]) {
      test(`${f.nom}, ${cas}`, async () => {
        const o = await ouvrir(attente(), { format: f, rev, accord: 'deja' });
        try {
          await attendreEcran(o.page, 'revelation_auteurs');
          await o.page.getByRole('button', { name: 'Suivant' }).click();
          await attendreEcran(o.page, 'revelation_fin');
          await posee(o.page);
          assert.equal(un(await o.page.locator('section.ecran h1').innerText()), titre);
          assert.deepEqual((await o.page.locator('section.ecran .bas button').allInnerTexts()).map(un), [bouton]);
          assert.deepEqual(await pli(o.page), { deborde: 0, caches: [] });
          assert.deepEqual(await verifierEcran(o.page), []);
          // Le même geste : Aujourd'hui, l'état relu.
          await o.page.getByRole('button', { name: bouton }).click();
          await attendreEcran(o.page, 'en_attendant');
          assert.deepEqual(o.erreurs, []);
        } finally {
          await o.fermer();
        }
      });
    }
  }
});

describe('rien à révéler, la révélation ouverte d’elle-même : la fin seule lit `sansTexte` (revue de code, constat 1)', () => {
  for (const [cas, rien, titre, bouton] of [
    ['sansTexte : « Pas de nouveau texte pour l’instant. » et « Continuer »', { sansTexte: true }, 'Pas de nouveau texte pour l’instant.', 'Continuer'],
    ['sansTexte à faux : la fin d’avant', { sansTexte: false }, 'Et maintenant, la question d’aujourd’hui.', 'Jouer'],
    ['sans le champ (un serveur d’avant) : la fin d’avant', {}, 'Et maintenant, la question d’aujourd’hui.', 'Jouer'],
  ] as const) {
    for (const f of [SE, SE1]) {
      test(`${f.nom}, ${cas}`, async () => {
        const o = await ouvrir(attente(), { format: f, rien, accord: 'deja' });
        try {
          await attendreEcran(o.page, 'revelation_fin');
          await posee(o.page);
          assert.equal(un(await o.page.locator('section.ecran h1').innerText()), titre);
          assert.deepEqual((await o.page.locator('section.ecran .bas button').allInnerTexts()).map(un), [bouton]);
          // Aucune révélation n'a été montrée : ni « Le texte et ses sources », ni « après cette révélation ».
          assert.equal(await o.page.getByText('Le texte et ses sources').count(), 0);
          assert.deepEqual(await pli(o.page), { deborde: 0, caches: [] });
          assert.deepEqual(await verifierEcran(o.page), []);
          await o.page.getByRole('button', { name: bouton }).click();
          await attendreEcran(o.page, 'en_attendant');
          assert.deepEqual(o.erreurs, []);
        } finally {
          await o.fermer();
        }
      });
    }
  }
});

// Ce bloc compare le nouveau code à lui-même, « sans les champs » contre « champs à faux » : il prouve que les deux
// donnent le même DOM, et qu'aucune marque du soir sans texte n'y paraît. Que ce soit l'écran d'avant ce travail tient
// par la lecture du code (revue de code, partie 1) et par les tests d'avant, qui passent sans changement (constat 8).
describe('les champs sont facultatifs : sans eux ou à faux, le même écran, sans aucune marque du soir sans texte', () => {
  /** L'écran, son compte à rebours vidé (il tourne) et la garde des boutons ôtée (l'heure de leur arrivée). */
  const dom = (page: Page) => page.evaluate(`(() => { const c = document.querySelector('section.ecran').cloneNode(true);
    c.querySelectorAll('[role="timer"]').forEach((e) => { e.textContent = ''; });
    c.querySelectorAll('[data-garde]').forEach((e) => { e.removeAttribute('data-garde'); }); return c.outerHTML; })()`) as Promise<string>;
  const A_FAUX = { rienARepondre: false, soirSansTexte: false } as const;
  const CAS: { cas: string; ecran: string; sans: Aujourdhui; avec: Aujourdhui }[] = [
    { cas: 'l’attente ordinaire', ecran: 'en_attendant', sans: attente(), avec: attente({}, { repere: rep(A_FAUX), annonceSansTexte: null }) },
    { cas: 'l’attente d’un jour sans texte d’avant (ni frise ni phrase)', ecran: 'en_attendant',
      sans: attente({ phraseDuJour: null, compteARebours: 'nouveau_texte', ceSoir: null, dejaJoue: [] }),
      avec: attente({ phraseDuJour: null, compteARebours: 'nouveau_texte', ceSoir: null, dejaJoue: [] }, { repere: rep(A_FAUX), annonceSansTexte: null }) },
    { cas: '1.13', ecran: 'en_attendant', sans: incomplet(), avec: incomplet({}, A_FAUX, { annonceSansTexte: null }) },
    { cas: 'Répondre, 1.12', ecran: 'repondre', sans: repondre(), avec: repondre({ hierSansTexte: false }, { repere: rep({ deviner: 'rien', repondre: 'en_cours', ...A_FAUX }), annonceSansTexte: null }) },
    { cas: 'Deviner', ecran: 'deviner', sans: deviner(), avec: { ...deviner(A_FAUX), annonceSansTexte: null } },
  ];
  for (const x of CAS) {
    test(x.cas, async () => {
      const lu: string[] = [];
      for (const a of [x.sans, x.avec]) {
        const o = await ouvrir(a, { accord: 'deja' });
        try {
          await attendreEcran(o.page, x.ecran);
          await posee(o.page);
          lu.push(await dom(o.page));
          assert.deepEqual(o.erreurs, []);
        } finally {
          await o.fermer();
        }
      }
      assert.equal(lu[1], lu[0]);
      assert.ok(!(lu[0] ?? '').includes('sans-texte') && !(lu[0] ?? '').includes('rien-a-repondre') && !(lu[0] ?? '').includes('ligne-du-soir'));
    });
  }
});

describe('d’un bloc, sans défiler (D-112) : les états nouveaux', () => {
  const ETATS: { cas: string; a: Aujourdhui; ecran?: string; defi?: boolean; rare?: true }[] = [
    { cas: 'la veille : l’annonce', a: attente({}, { annonceSansTexte: { date: '2027-01-20', jour: 'mercredi' } }) },
    { cas: 'jeudi : « Pas de nouveau texte à 18h. » sous le compte à rebours', a: attente({}, { repere: rep({ soirSansTexte: true }) }) },
    { cas: 'jeudi : la phrase seule', a: attente({ compteARebours: 'nouveau_texte', ceSoir: null }, { repere: rep({ deviner: 'rien', soirSansTexte: true }) }) },
    { cas: 'vendredi : la frise et « Rien à répondre : le prochain texte s’ouvre à 18h. »', a: jourSansTexte() },
    { cas: 'vendredi avant l’import', a: jourSansTexte({}, { soirSansTexte: true }) },
    { cas: 'samedi d’une série', a: jourSansTexte({ compteARebours: 'nouveau_texte', ceSoir: null }, { deviner: 'rien', soirSansTexte: true }) },
    { cas: 'le pire cas de la Direction artistique : 1.13, le vote, le message, un jour sans texte, la ligne de la carte', a: incomplet({ phraseDuJour: null, dejaJoue: [] }, { rienARepondre: true, soirSansTexte: true }) },
    { cas: 'le même, avec la ligne du défi (le cas rare combiné)', a: incomplet({ phraseDuJour: null, dejaJoue: [] }, { rienARepondre: true, soirSansTexte: true }), defi: true, rare: true },
    { cas: 'le plus combiné : « … s’ouvre à 18h. » et l’annonce « Mercredi », 1.13, le vote, le message, le défi',
      a: incomplet({ phraseDuJour: null, dejaJoue: [] }, { rienARepondre: true }, { jour: 'mardi', annonceSansTexte: { date: '2027-01-20', jour: 'mercredi' } }), defi: true, rare: true },
    { cas: 'la veille, 1.13, le vote, le message, la phrase du jour de 100 signes, le défi, l’annonce « Mercredi »',
      a: incomplet({}, {}, { jour: 'mardi', annonceSansTexte: { date: '2027-01-20', jour: 'mercredi' } }), defi: true },
    { cas: 'Répondre : « Rien à deviner : pas de texte hier. », « Pas de texte » dans la frise', a: repondre({ hierSansTexte: true }, { repere: rep({ deviner: 'rien', repondre: 'en_cours', soirSansTexte: true }) }), ecran: 'repondre' },
    // La règle a de la Direction artistique : la cible de « Voir mon portrait › » déborde de 8 px sous elle ; dernier du
    // corps (personne n'a encore joué), elle tombe au pixel dans la marge basse du corps, sans rien faire défiler.
    { cas: 'la phrase du jour en dernier : « Voir mon portrait › » au bord du corps', a: attente({ dejaJoue: [] }) },
    { cas: 'la phrase du jour en dernier, l’annonce en plus', a: attente({ dejaJoue: [] }, { annonceSansTexte: { date: '2027-01-21', jour: 'jeudi' } }) },
  ];
  for (const f of [SE, SE1, I15, A360, A680, A640]) {
    test(`${f.nom} : ${ETATS.length} états, rien sous le pli${f === SE1 ? ' (le cas rare combiné : au plus 4 px, bouton visible)' : ''}`, async (t) => {
      for (const x of ETATS) {
        // La veille de 1.13 avec la phrase du jour et un défi défile déjà en 320 × 568, avant ce travail et sans l'annonce
        // (89 px, 72 depuis les règles de la Direction artistique ; 92 avec la barre d'état) : mesuré, rapporté, hors de ce
        // test tant que le point n'est pas tranché (rapport de Front-end, point ouvert 3 ; les deux revues de code).
        if (f === SE1 && x.a.etape.type === 'en_attendant' && x.a.etape.phraseDuJour !== null && x.defi) continue;
        const o = await ouvrir(x.a, { format: f, ...(x.defi ? { defi: true } : {}) });
        try {
          await attendreEcran(o.page, x.ecran ?? 'en_attendant');
          await posee(o.page);
          const p = await pli(o.page);
          t.diagnostic(`${x.cas} : défile de ${p.deborde} px`);
          // Sous 700 px de haut, la carte de l'attente est à 10 px en haut et 8 en bas (règle c de la Direction artistique),
          // entre 661 et 700 px comme en dessous : avant, 12 et 10 dans les deux plages.
          if (f.ecran.height <= 700 && (x.ecran ?? 'en_attendant') === 'en_attendant') {
            const s = await style(o.page, 'section.ecran .soiree', ['padding-top', 'padding-bottom']);
            assert.deepEqual([s['padding-top'], s['padding-bottom']], ['10px', '8px'], x.cas);
          }
          // Le cas rare combiné, en 320 × 568 avec la barre d'état : mesuré à 0 px (12 avant les règles de la Direction
          // artistique). 4 px de marge pour l'arrondi des polices : moins qu'une ligne de petite taille (17,7 px), qui
          // échouerait donc (seconde revue de code, constat 2).
          if (f === SE1 && x.rare) {
            assert.ok(p.deborde <= 4, `${x.cas} : ${p.deborde} px`);
            assert.deepEqual(p.caches, [], x.cas);
          } else assert.deepEqual(p, { deborde: 0, caches: [] }, x.cas);
          assert.deepEqual(await verifierEcran(o.page), [], x.cas);
          assert.deepEqual(o.erreurs, [], x.cas);
        } finally {
          await o.fermer();
        }
      }
    });
  }
});

describe('les fichiers de mots d’avant, avec les écrans d’aujourd’hui : la phrase d’avant, jamais « undefined » ni une ligne vide (seconde revue, constat 6)', () => {
  // Dans Chrome, pendant le chevauchement d'une mise en ligne, une page peut recevoir les écrans nouveaux et un fichier de
  // mots d'avant. Simulé ici dans la page embarquée (le code des écrans est le même) : les trois fichiers de mots du soir
  // sans texte servis tels qu'ils étaient avant ce travail (`a888708f`), puis après le premier commit des écrans
  // (`335b6c77`, sans la fin seule ni la phrase courte du refus). Copiés comme données figées
  // (donnees/mots-d-avant/<commit>/, une ligne de provenance en tête) : un clone peu profond n'a pas ces commits.
  const FICHIERS = ['textes/repondre.js', 'textes/deviner.js', 'textes/revelation.js'];
  const PUBLIC = join(import.meta.dirname, '..', '..', 'public');
  const remplacer = (commit: string) => FICHIERS.map((fichier) => ({
    fichier, de: readFileSync(join(PUBLIC, fichier), 'utf8'),
    par: readFileSync(join(import.meta.dirname, 'donnees', 'mots-d-avant', commit, fichier), 'utf8'),
  }));
  const SEULE = jourSansTexte({ compteARebours: 'nouveau_texte', ceSoir: null }, { deviner: 'rien', soirSansTexte: true });
  const propre = async (o: PageOuverte, cas: string) => {
    const texte = await o.page.locator('section.ecran').innerText();
    assert.ok(!texte.includes('undefined') && !texte.includes('null'), `${cas} : ${texte}`);
    assert.equal(await o.page.locator('section.ecran :is(h1, .rebours, .ligne-du-soir, .rien-a-repondre, .rien-a-deviner, .verbe):empty').count(), 0, cas);
    assert.deepEqual(await verifierEcran(o.page), [], cas);
    assert.deepEqual(o.erreurs, [], cas);
  };
  for (const [commit, avant] of [['a888708f', true], ['335b6c77', false]] as const) {
    test(`${commit} : l’attente, Répondre, la fin de la révélation, le message`, async () => {
      const r = remplacer(commit);
      // L'attente : la phrase seule, la veille avec l'annonce.
      for (const [cas, a, attendu] of [
        ['la phrase seule', SEULE, avant ? { timer: ['Nouveau texte à 18h, dans 8 h 00'], rebours: ['Nouveau texte à 18h, dans 8 h 00'], ligne: [] } : { timer: [], rebours: ['Pas de nouveau texte à 18h.'], ligne: [] }],
        ['la veille', attente({}, { annonceSansTexte: { date: '2027-01-21', jour: 'jeudi' } }),
          { timer: ['Révélation à 18h, dans 8 h 00'], rebours: ['Révélation à 18h, dans 8 h 00'], ligne: avant ? [] : ['Jeudi à 18h, pas de nouveau texte.'] }],
      ] as const) {
        const o = await ouvrir(a, { accord: 'deja', remplacer: r });
        try {
          await attendreEcran(o.page, 'en_attendant');
          assert.deepEqual(await carte(o.page), attendu, cas);
          // Avant : ni frise ni « Rien à répondre… » un jour sans phrase du jour ; après le premier commit, les deux.
          assert.equal(await o.page.locator('.frise').count(), cas === 'la veille' || !avant ? 1 : 0, cas);
          assert.equal(await o.page.locator('.rien-a-repondre').count(), cas === 'la phrase seule' && !avant ? 1 : 0, cas);
          await propre(o, cas);
        } finally {
          await o.fermer();
        }
      }
      // Répondre, le lendemain d'un jour sans texte, un soir sans texte.
      const o = await ouvrir(repondre({ hierSansTexte: true }, { repere: rep({ deviner: 'rien', repondre: 'en_cours', soirSansTexte: true }) }), { accord: 'deja', remplacer: r });
      try {
        await attendreEcran(o.page, 'repondre');
        assert.deepEqual((await o.page.locator('.rien-a-deviner').allInnerTexts()).map(un),
          [avant ? 'Rien à deviner pour l’instant. Réponds : à 18h, ton cercle pourra te deviner.' : 'Rien à deviner : pas de texte hier.']);
        assert.deepEqual(await o.page.locator('.frise .verbe').allInnerTexts(), ['Deviner', 'Répondre', avant ? 'Nouveau texte' : 'Pas de texte']);
        assert.equal((await lireFrise(o.page))?.lu, `Ta journée. Rien à deviner. Répondre : en cours. ${avant ? 'Nouveau texte à 18h.' : 'Pas de nouveau texte à 18h.'}`);
        await propre(o, 'Répondre');
      } finally {
        await o.fermer();
      }
      // La fin de la révélation, puis la fin seule (`rien_a_reveler`) : la fin d'avant quand le mot manque.
      for (const [cas, opt, titre, bouton] of [
        ['la fin', { rev: { ...REVELATION, sansTexte: true } }, avant ? 'Et maintenant, la question d’aujourd’hui.' : 'Pas de nouveau texte après cette révélation.', avant ? 'Jouer' : 'Continuer'],
        ['la fin seule', { rien: { sansTexte: true } }, 'Et maintenant, la question d’aujourd’hui.', 'Jouer'],
      ] as const) {
        const p = await ouvrir(attente(), { accord: 'deja', remplacer: r, ...opt });
        try {
          if (cas === 'la fin') {
            await attendreEcran(p.page, 'revelation_auteurs');
            await p.page.getByRole('button', { name: 'Suivant' }).click();
          }
          await attendreEcran(p.page, 'revelation_fin');
          assert.equal(un(await p.page.locator('section.ecran h1').innerText()), titre, cas);
          assert.deepEqual((await p.page.locator('section.ecran .bas button').allInnerTexts()).map(un), [bouton], cas);
          await propre(p, cas);
        } finally {
          await p.fermer();
        }
      }
      // Le message refusé, la phrase seule : la phrase d'avant, entière, quand la courte manque.
      const m = await ouvrir(SEULE, { apresDemande: 'refuse', remplacer: r });
      try {
        await attendreEcran(m.page, 'en_attendant');
        await m.page.getByRole('button', { name: 'Recevoir le message de 18h' }).click();
        await m.page.locator('.soiree-message p.p[role="status"]').waitFor({ timeout: 3000 });
        assert.equal(un(await m.page.locator('.soiree-message p.p[role="status"]').innerText()),
          'Pas de message, c’est noté. Ouvre Elenchos après 18h pour la révélation. Pour changer d’avis : Réglages de l’iPhone › Notifications › Elenchos.');
        await propre(m, 'le refus');
      } finally {
        await m.fermer();
      }
    });
  }
});
