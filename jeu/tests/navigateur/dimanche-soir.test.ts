// Le dimanche soir dans la révélation (lot 3 du jeu entier ; public/ecrans/revelation.js) : les badges rares (3.2) et la
// phrase de la semaine (3.3e), dans Chromium, avec un répondeur à la place du serveur :
// - les écrans de badge : « Badge rare · {cercle} », un titulaire (son visage en grand, sans nom), deux, trois ; le
//   pluriel (« … décrochent … » ; mots-jeu-entier.md, 9.2) ; la ligne sous la phrase, au singulier et au pluriel ;
// - l'écran de la phrase, avec son curseur, et sans curseur quand le portrait est encore flou (règle 18) ;
// - chaque étape signalée, dans l'ordre que donne le serveur (CONTRAT.md, 2.9) ; aux deux tailles, dans les trois
//   palettes, chaque écran passe les vérifications communes ;
// - le vote à deux cercles : un écran par cercle, le vote en tête de chacun, « Famille · cercle 1 sur 2 » (maquette UX/DA,
//   aujourdhui-revu-ux-da-2.md, 1.5) ;
// - aucune page ne défile (D-112) : chacun de ces écrans, avec ses textes aux longueurs maximales du format (pseudo de
//   24 signes, nom de cercle de 40, la plus longue phrase de la semaine, de un à dix titulaires, dont Le Fidèle à dix),
//   tient sans défiler en 375 × 667 (zone sûre de 20 en haut) et en 393 × 852 (59 et 34), le geste principal visible ;
//   un titre ou un badge garde la forme des maquettes tant qu'elle tient (dix pseudos courts), et ne se serre que s'il
//   le faut, le titre nommant toujours chacun.
// `ELENCHOS_CAPTURES=<dossier>` : les captures de ces écrans mesurés y sont écrites (comme porte-web.test.ts).

import assert from 'node:assert/strict';
import { join } from 'node:path';
import { after, describe, test } from 'node:test';
import type { Page } from 'playwright-core';
import type { CodeTension, CurseurAffiche, Etat, EtapeRevelation, Revelation, Visage } from '../../src/contrat.ts';
import { entreDeux } from '../../src/regles/phrases.ts';
import { motPole, ORDRE_TENSIONS } from '../../src/regles/tensions.ts';
import { typographier } from '../../src/serveur/phrases.ts';
import { attendreEcran, enveloppe, erreur, fermerLesNavigateurs, ouvrirPage, verifierEcran, type Demande, type OptionsPage, type Taille, type Theme } from './harnais.ts';

after(fermerLesNavigateurs);

const etat: Etat = {
  session: 'compte', parcours: { etape: 'jeu' }, accordAJour: true, revelationAOuvrir: true, annonces: [], defi: null,
  voies: { apple: true, google: false, email: false }, message: { disponible: true },
};
const FAMILLE = { id: 'c-famille', nom: 'Famille' };
const AMIS = { id: 'c-amis', nom: 'Amis' };
const v = (id: string, pseudo: string, rond: string): Visage => ({ id, pseudo, rond });
const THOMAS = v('m-thomas', 'Thomas', 'T');
const HUGO = v('m-hugo', 'Hugo', 'H');
const PAUL = v('m-paul', 'Paul', 'P');
const INES = v('m-ines', 'Inès', 'I');
const TEXTE = { id: 'T17', titre: 'Cantine gratuite en primaire' };
/** Le jour révélé (`Revelation.jour`), que l'application renvoie avec chaque étape vue. */
const JOUR = '2026-12-15';
const S: CurseurAffiche = { tension: 'S', net: true, centre: 167, largeur: 250 };

const VOTE: EtapeRevelation = {
  id: 'vote', type: 'vote', vote: { titre: 'Texte rejeté.', ligne: typographier('Le 9 octobre 2024, à l’Assemblée nationale. Le Sénat devait encore voter.') },
  avis: [
    { cercle: FAMILLE, avis: { ligne: typographier("Ton cercle, lui, l'aurait adopté."), comptes: [0, 1, 0, 3, 1], milieu: [4] } },
    { cercle: AMIS, avis: { ligne: typographier('Ton cercle, lui, était partagé.'), comptes: [0, 1, 1, 1, 0], milieu: [3] } },
  ],
};
const AUTEURS: EtapeRevelation = { id: 'auteurs', type: 'auteurs', auteurTexte: typographier('Proposé par Karim Benali, député, Groupe Exemple.'), taRaison: null };
const badge = (cercle: typeof FAMILLE, sorte: 'pas_de_cote' | 'sans_faute', titulaires: Visage[]): EtapeRevelation =>
  ({ id: `b-${cercle.id}-${sorte}`, type: 'badge', badge: sorte, cercle, titulaires });
const PHRASE: EtapeRevelation = { id: 'phrase', type: 'phrase_semaine',
  phrase: typographier('Cette semaine, entre sécurité et liberté, tu as le plus souvent choisi la sécurité.'), curseur: S };
const ETAPES: EtapeRevelation[] = [
  VOTE, AUTEURS,
  badge(FAMILLE, 'pas_de_cote', [PAUL]), badge(FAMILLE, 'sans_faute', [THOMAS, INES, PAUL]),
  badge(AMIS, 'pas_de_cote', [HUGO, PAUL]), badge(AMIS, 'sans_faute', [INES]),
  { id: `t-${FAMILLE.id}-devin`, type: 'titre', cercle: FAMILLE, titre: 'devin', titulaires: [INES] },
  PHRASE,
];
/** Les écrans : le vote à deux cercles en prend deux. */
const ECRANS: EtapeRevelation[] = ETAPES.flatMap((e): EtapeRevelation[] => (e.type === 'vote' ? e.avis.map(() => e) : [e]));

function serveur(rev: Revelation) {
  const signales: string[] = [];
  const repondre = (d: Demande) => {
    const c = (d.corps ?? {}) as Record<string, any>;
    switch (d.route) {
      case 'GET /api/etat': return enveloppe(etat);
      case 'GET /api/revelation': return enveloppe(rev);
      case 'POST /api/vu': return enveloppe({ note: true });
      case 'POST /api/revelation/etape': signales.push(c.etape); return enveloppe({ note: true });
      default: return erreur('introuvable', 404);
    }
  };
  return { repondre, signales };
}
const texte = async (page: Page) => (await page.locator('#application').innerText()).replace(/\s+/g, ' ');
/** Le texte tel qu'il est écrit, sans les capitales du style (les étiquettes). */
const contenu = async (page: Page) => ((await page.locator('#application').textContent()) ?? '').replace(/\s+/g, ' ');
/** Les repères en tête d'écran, espaces insécables (`remplir`, avant « · ») lus comme des espaces. */
const etiquettes = async (page: Page) => (await page.locator('.corps > .label').allTextContents()).map((t) => t.replace(/\s+/g, ' '));
async function attendre(condition: () => Promise<boolean>, delaiMs = 5000): Promise<void> {
  const fin = Date.now() + delaiMs;
  while (!(await condition())) {
    if (Date.now() > fin) throw new Error('condition jamais remplie');
    await new Promise((r) => setTimeout(r, 50));
  }
}
const suivant = (page: Page) => page.getByRole('button', { name: 'Suivant' }).click();

describe('le dimanche soir : les badges rares et la phrase de la semaine (3.2, 3.3e ; lot 3)', () => {
  for (const taille of ['iphone15', 'iphoneSE'] as Taille[]) {
    for (const theme of ['clair', 'sombre', 'soir'] as Theme[]) {
      test(`${taille}, ${theme} : chaque écran du dimanche passe les vérifications communes, et chaque étape est signalée`, async () => {
        const srv = serveur({ texte: TEXTE, etapes: ETAPES, reprise: null, jour: JOUR });
        const o = await ouvrirPage({ taille, theme, pont: { jeton: 'j'.repeat(43) }, api: srv.repondre });
        try {
          await attendreEcran(o.page, 'revelation_vote');
          for (let i = 0; i < ECRANS.length; i++) {
            await attendre(async () => (await o.page.locator('.dots i').nth(i).getAttribute('class')) === 'on');
            assert.equal(await o.page.locator('.dots i').count(), ECRANS.length + 1, 'un point par écran, et la fin');
            assert.deepEqual(await verifierEcran(o.page), [], `${ECRANS[i]?.id}`);
            await suivant(o.page);
          }
          await attendreEcran(o.page, 'revelation_fin');
          await attendre(async () => srv.signales.at(-1) === 'fin');
          // Le vote, sur ses deux écrans, n'est signalé qu'une fois.
          assert.deepEqual(srv.signales, [...ETAPES.map((e) => e.id), 'fin']);
          assert.deepEqual(o.refusees, []);
          assert.deepEqual(o.erreurs, []);
        } finally {
          await o.fermer();
        }
      });
    }
  }

  test('les badges : un titulaire, deux, trois ; « Badge rare · {cercle} » ; le singulier et le pluriel', async () => {
    const srv = serveur({ texte: TEXTE, etapes: ETAPES.slice(2), reprise: null, jour: JOUR });
    const o = await ouvrirPage({ taille: 'iphoneSE', pont: { jeton: 'j'.repeat(43) }, api: srv.repondre });
    try {
      const attendus: [string, string, string, string[]][] = [
        ['Badge rare · Famille', 'Paul décroche Le Pas de Côté.', 'Une réponse nettement contre son penchant habituel.', []],
        ['Badge rare · Famille', 'Thomas, Inès et Paul décrochent Le Sans-Faute.', 'Une semaine sans erreur, sans rien passer.', ['Thomas', 'Inès', 'Paul']],
        ['Badge rare · Amis', 'Hugo et Paul décrochent Le Pas de Côté.', 'Des réponses nettement contre leurs penchants habituels.', ['Hugo', 'Paul']],
        ['Badge rare · Amis', 'Inès décroche Le Sans-Faute.', 'Une semaine sans erreur, sans rien passer.', []],
      ];
      for (const [i, [etiquette, phrase, ligne, nommes]] of attendus.entries()) {
        await attendreEcran(o.page, 'revelation_badge');
        await attendre(async () => (await texte(o.page)).includes(phrase));
        const t = await contenu(o.page);
        assert.ok(t.includes(etiquette) && t.includes(ligne), `${i} : ${t}`);
        // Une seule étiquette ; « Les titres de la semaine » n'y est plus (un Pas de Côté de mardi n'en est pas un).
        assert.deepEqual(await etiquettes(o.page), [etiquette]);
        assert.ok(!t.includes('Les titres de la semaine'), t);
        // Un titulaire : son visage en grand, sans nom (3.2) ; plusieurs : leurs visages, avec leur nom.
        assert.equal(await o.page.locator('.corps .face').count(), Math.max(1, nommes.length));
        for (const nom of nommes) assert.ok((await o.page.locator('.corps .face').allInnerTexts()).some((x) => x.includes(nom)), nom);
        // Le focus va au titre de l'étape (VoiceOver le lit en premier).
        assert.equal(await o.page.evaluate('document.activeElement?.textContent'), phrase);
        assert.deepEqual(await verifierEcran(o.page), []);
        await suivant(o.page);
      }
      assert.deepEqual(o.erreurs, []);
    } finally {
      await o.fermer();
    }
  });

  test('la phrase de la semaine : son curseur ; encore flou : sans curseur', async () => {
    for (const [etape, avecCurseur] of [[PHRASE, true], [{ ...PHRASE, phrase: 'Cette semaine, ton portrait est encore flou. Chaque réponse le précise.', curseur: null }, false]] as const) {
      const srv = serveur({ texte: TEXTE, etapes: [etape as EtapeRevelation], reprise: null, jour: JOUR });
      const o = await ouvrirPage({ taille: 'iphoneSE', pont: { jeton: 'j'.repeat(43) }, api: srv.repondre });
      try {
        await attendreEcran(o.page, 'revelation_phrase');
        const t = await contenu(o.page);
        assert.ok(t.includes('Pour toi, cette semaine') && t.includes((etape as { phrase: string }).phrase), t);
        assert.equal(await o.page.locator('.corps .curseur').count(), avecCurseur ? 1 : 0, t);
        assert.deepEqual(await verifierEcran(o.page), []);
        assert.deepEqual(o.erreurs, []);
      } finally {
        await o.fermer();
      }
    }
  });

  test('le vote à deux cercles : un écran par cercle, le vote en tête de chacun, « Famille · cercle 1 sur 2 », insécable, un graphique chacun', async () => {
    const srv = serveur({ texte: TEXTE, etapes: [VOTE, AUTEURS], reprise: null, jour: JOUR });
    const o = await ouvrirPage({ taille: 'iphoneSE', pont: { jeton: 'j'.repeat(43) }, api: srv.repondre });
    try {
      const ecrans: [string, string][] = [['Famille · cercle 1 sur 2', 'Ton cercle, lui, l’aurait adopté.'], ['Amis · cercle 2 sur 2', 'Ton cercle, lui, était partagé.']];
      for (const [i, [etiquette, ligne]] of ecrans.entries()) {
        await attendreEcran(o.page, 'revelation_vote');
        await attendre(async () => (await contenu(o.page)).includes(etiquette));
        const t = await texte(o.page);
        for (const mot of ['Et en vrai ?', 'Texte rejeté.', ligne]) assert.ok(t.includes(mot), `${i} : ${mot} dans « ${t} »`);
        assert.deepEqual(await etiquettes(o.page), [etiquette]);
        // « cercle 1 sur 2 » ne se coupe jamais : trois espaces insécables (mots-dimanche-soir-ux.md, point 4).
        const brut = await o.page.locator('.corps > .label').textContent();
        assert.match(brut ?? '', new RegExp(`· cercle\u00a0${i + 1}\u00a0sur\u00a02$`), JSON.stringify(brut));
        assert.equal(await o.page.locator('.avis').count(), 1);
        assert.deepEqual(await verifierEcran(o.page), []);
        await suivant(o.page);
      }
      await attendreEcran(o.page, 'revelation_auteurs');
      assert.deepEqual(srv.signales, ['vote', 'auteurs']);
      // Un seul cercle : son nom seul, sans repère.
      const seul = serveur({ texte: TEXTE, etapes: [{ ...VOTE, avis: VOTE.type === 'vote' ? VOTE.avis.slice(0, 1) : [] } as EtapeRevelation], reprise: null, jour: JOUR });
      const p = await ouvrirPage({ taille: 'iphoneSE', pont: { jeton: 'j'.repeat(43) }, api: seul.repondre });
      try {
        await attendreEcran(p.page, 'revelation_vote');
        assert.deepEqual(await etiquettes(p.page), ['Famille']);
      } finally {
        await p.fermer();
      }
      assert.deepEqual(o.erreurs, []);
    } finally {
      await o.fermer();
    }
  });
});

// ------------------------------------------------------------------------------------------------------------------
// D-112 : aucune page ne défile, aux longueurs maximales du format

/** Un pseudo de 24 signes (le plus long permis, migration 0001), large. */
const long = (i: number) => `Marie-Wilhelmine Ducro${String.fromCharCode(65 + i)}${String.fromCharCode(65 + i)}`;
const LONGS = Array.from({ length: 10 }, (_x, i) => v(`m-long-${i}`, long(i), String.fromCharCode(65 + i)));
/** Un nom de cercle de 40 signes (le plus long permis). */
const COURTS = ['Léa', 'Paul', 'Inès', 'Hugo', 'Zoé', 'Yann', 'Marc', 'Lou', 'Tom', 'Ana'].map((x, i) => v(`m-court-${i}`, x, x.charAt(0)));
const CERCLE_LONG = { id: 'c-long', nom: 'Les cousins de Montmorency-sur-Garonne W' };
/** La plus longue phrase de la semaine, toutes formes et toutes tensions (règle 18 ; src/regles/phrases.ts). */
const PHRASE_LA_PLUS_LONGUE = ORDRE_TENSIONS.flatMap((t: CodeTension) => [
  `Cette semaine, entre ${entreDeux(t)}, tu as penché autant d'un côté que de l'autre.`,
  `Cette semaine, entre ${entreDeux(t)}, tu as le plus souvent choisi ${motPole(t, 0)}.`,
  `Cette semaine, entre ${entreDeux(t)}, tu as le plus souvent choisi ${motPole(t, 1)}.`,
  `Entre ${entreDeux(t)}, tu choisis le plus souvent ${motPole(t, 0)}.`,
  `Entre ${entreDeux(t)}, tu choisis le plus souvent ${motPole(t, 1)}.`,
].map((phrase) => ({ phrase: typographier(phrase), tension: t }))).sort((a, b) => b.phrase.length - a.phrase.length)[0] as { phrase: string; tension: CodeTension };
const VOTE_LONG: EtapeRevelation = {
  id: 'vote', type: 'vote', vote: { titre: 'Texte adopté.', ligne: typographier('Le 9 octobre 2026, à l’Assemblée nationale. Le Sénat devait encore voter.') },
  avis: [CERCLE_LONG, { id: 'c-long-2', nom: 'Les amis du club de randonnée de Saint-Ét' }].map((cercle) =>
    ({ cercle, avis: { ligne: typographier('Ton cercle, lui, était partagé.'), comptes: [2, 2, 2, 2, 2], milieu: [3] } })),
};
const TEXTE_LONG = { id: 'T31', titre: 'Une consigne obligatoire sur les bouteilles en verre' };

/** Les écrans à mesurer : l'étape, et l'écran attendu. */
const A_MESURER: { nom: string; ecran: string; etapes: EtapeRevelation[]; avance?: number; texte?: { id: string; titre: string } }[] = [
  { nom: 'pas-de-cote-un', ecran: 'revelation_badge', etapes: [badge(CERCLE_LONG, 'pas_de_cote', LONGS.slice(0, 1))] },
  { nom: 'pas-de-cote-deux', ecran: 'revelation_badge', etapes: [badge(CERCLE_LONG, 'pas_de_cote', LONGS.slice(0, 2))] },
  { nom: 'pas-de-cote-trois', ecran: 'revelation_badge', etapes: [badge(CERCLE_LONG, 'pas_de_cote', LONGS.slice(0, 3))] },
  { nom: 'sans-faute-un', ecran: 'revelation_badge', etapes: [badge(CERCLE_LONG, 'sans_faute', LONGS.slice(0, 1))] },
  { nom: 'sans-faute-cinq', ecran: 'revelation_badge', etapes: [badge(CERCLE_LONG, 'sans_faute', LONGS.slice(0, 5))] },
  { nom: 'sans-faute-dix', ecran: 'revelation_badge', etapes: [badge(CERCLE_LONG, 'sans_faute', LONGS)] },
  { nom: 'pas-de-cote-dix', ecran: 'revelation_badge', etapes: [badge(CERCLE_LONG, 'pas_de_cote', LONGS)] },
  ...[4, 6, 7, 8, 9].map((k) => ({ nom: `sans-faute-${k}`, ecran: 'revelation_badge', etapes: [badge(CERCLE_LONG, 'sans_faute', LONGS.slice(0, k))] })),
  { nom: 'sans-faute-dix-courts', ecran: 'revelation_badge', etapes: [badge(CERCLE_LONG, 'sans_faute', COURTS)] },
  { nom: 'fidele-dix', ecran: 'revelation_titre', etapes: [{ id: 't-c-long-fidele', type: 'titre', cercle: CERCLE_LONG, titre: 'fidele', titulaires: LONGS }] },
  { nom: 'phrase-la-plus-longue', ecran: 'revelation_phrase', etapes: [{ id: 'phrase', type: 'phrase_semaine', phrase: PHRASE_LA_PLUS_LONGUE.phrase,
    curseur: { tension: PHRASE_LA_PLUS_LONGUE.tension, net: false, centre: 500, largeur: 900 } }] },
  { nom: 'phrase-floue', ecran: 'revelation_phrase', etapes: [{ id: 'phrase', type: 'phrase_semaine',
    phrase: typographier('Cette semaine, ton portrait est encore flou. Chaque réponse le précise.'), curseur: null }] },
  { nom: 'vote-1-sur-2', ecran: 'revelation_vote', etapes: [VOTE_LONG] },
  { nom: 'vote-2-sur-2', ecran: 'revelation_vote', etapes: [VOTE_LONG], avance: 1 },
];
const TAILLES_D112 = [
  { cle: 'se', taille: 'iphoneSE' as Taille, ecran: { width: 375, height: 667 }, zones: { top: 20, bottom: 0 } },
  { cle: 'i15', taille: 'iphone15' as Taille, ecran: { width: 393, height: 852 }, zones: { top: 59, bottom: 34 } },
];
/** Plus petit que les tailles de D-112, pour la seule forme du dernier cran du serrage (plus de visages) : en 375 × 667,
 *  depuis le lot A, les dix visages tiennent (revue de la première partie de l'intégration 3, remarque 1). */
const PLUS_PETIT: (typeof TAILLES_D112)[number] = { cle: '320', taille: 'iphoneSE' as Taille, ecran: { width: 320, height: 568 }, zones: { top: 20, bottom: 0 } };

/** Ouvre l'écran, zones sûres comprises, et rend ce qui passerait sous le pli (en px) et si le geste principal se voit. */
async function ouvrirEtMesurer(m: (typeof A_MESURER)[number], t: (typeof TAILLES_D112)[number], theme: Theme = 'soir') {
  const srv = serveur({ texte: m.texte ?? TEXTE_LONG, etapes: m.etapes, reprise: null, jour: JOUR });
  const options: OptionsPage = { taille: t.taille, theme, ecran: t.ecran, echelle: 1, pont: { jeton: 'j'.repeat(43) }, api: srv.repondre };
  const o = await ouvrirPage(options);
  const cdp = await o.contexte.newCDPSession(o.page);
  await cdp.send('Emulation.setSafeAreaInsetsOverride' as never, { insets: t.zones } as never);
  await attendreEcran(o.page, m.ecran);
  for (let i = 0; i < (m.avance ?? 0); i++) {
    await suivant(o.page);
    await attendre(async () => (await o.page.locator('.dots i').nth(i + 1).getAttribute('class')) === 'on');
  }
  await o.page.evaluate('document.fonts.ready.then(() => undefined)');
  await new Promise((r) => setTimeout(r, 300));
  const dossier = process.env.ELENCHOS_CAPTURES;
  if (dossier) await o.page.screenshot({ path: join(dossier, `dimanche-${m.nom}-${t.cle}.png`) });
  const mesure = await o.page.evaluate(`(() => {
    const corps = document.querySelector('section.ecran > .corps');
    const vh = window.innerHeight;
    const principal = [...document.querySelectorAll('[data-geste-principal]')].map((e) => { const q = e.getBoundingClientRect(); return q.top >= 0 && q.bottom <= vh + 0.5; });
    const titre = document.querySelector('section.ecran h1');
    const bande = document.querySelector('section.ecran .corps > .band');
    const repere = document.querySelector('section.ecran .corps > .label');
    const lignes = (e) => {
      if (!e) return null;
      const c = getComputedStyle(e);
      const bords = ['borderTopWidth', 'paddingTop', 'paddingBottom', 'borderBottomWidth'].reduce((x, k) => x + parseFloat(c[k]), 0);
      return Math.round((e.getBoundingClientRect().height - bords) / parseFloat(c.lineHeight));
    };
    const forme = { grands: document.querySelectorAll('.faces .face.L').length, petits: document.querySelectorAll('.faces .face.S').length,
      nommes: [...document.querySelectorAll('.faces .nom')].filter((x) => !x.hidden).length, titre: titre ? titre.className : null };
    return { deborde: corps.scrollHeight - corps.clientHeight, visible: corps.clientHeight, contenu: corps.scrollHeight, principal, forme,
      lignes: { bande: lignes(bande), repere: lignes(repere) },
      marge: Math.round(corps.getBoundingClientRect().bottom - parseFloat(getComputedStyle(corps).paddingBottom)
        - Math.max(...[...corps.children].map((x) => x.getBoundingClientRect().bottom))) };
  })()`) as { deborde: number; visible: number; contenu: number; principal: boolean[];
    forme: { grands: number; petits: number; nommes: number; titre: string | null }; lignes: { bande: number | null; repere: number | null }; marge: number };
  return { o, mesure };
}

describe('aucune page ne défile (D-112) : les écrans du dimanche aux longueurs maximales', () => {
  // La forme des maquettes tant qu'elle tient ; serrée, un cran après l'autre, seulement s'il le faut : les visages
  // petits et sans nom, puis le titre plus petit, puis plus de visages (ecrans/revelation.js, `tenirSansDefiler`).
  const FORMES: [string, string, { grands: number; petits: number; nommes: number; titre: string }][] = [
    ['se', 'pas-de-cote-trois', { grands: 3, petits: 0, nommes: 3, titre: 'big' }],
    ['se', 'sans-faute-dix-courts', { grands: 10, petits: 0, nommes: 10, titre: 'big' }],
    ['i15', 'sans-faute-dix', { grands: 0, petits: 10, nommes: 0, titre: 'big' }],
    // Depuis le lot A (le resserrement général, style.css), l'iPhone SE a la place des dix petits visages sous le titre
    // plus petit : le serrage s'arrête à ce cran, sans retirer les visages (intégration 3 ; avant : aucun visage). Que
    // l'écran ne défile pas, c'est « se 375 × 667 : sans-faute-dix », plus bas.
    ['se', 'sans-faute-dix', { grands: 0, petits: 10, nommes: 0, titre: 'ttl' }],
    // Le troisième cran, qui retire les visages : seulement plus petit que les tailles de D-112 (`PLUS_PETIT`). Le titre
    // les nomme encore tous.
    ['320', 'sans-faute-dix', { grands: 0, petits: 0, nommes: 0, titre: 'ttl' }],
  ];
  test('la forme des maquettes tant qu’elle tient ; serrée seulement s’il le faut, le titre nommant toujours chacun', async () => {
    for (const [cle, nom, attendu] of FORMES) {
      const t = [...TAILLES_D112, PLUS_PETIT].find((x) => x.cle === cle) as (typeof TAILLES_D112)[number];
      const m = A_MESURER.find((x) => x.nom === nom) as (typeof A_MESURER)[number];
      const { o, mesure } = await ouvrirEtMesurer(m, t);
      try {
        assert.deepEqual(mesure.forme, attendu, `${cle} ${nom}`);
        const titulaires = (m.etapes[0] as Extract<EtapeRevelation, { type: 'badge' }>).titulaires;
        const titre = (await contenu(o.page));
        for (const x of titulaires) assert.ok(titre.includes(x.pseudo), `${cle} ${nom} : ${x.pseudo}`);
      } finally {
        await o.fermer();
      }
    }
  });

  test('serrée avant d’être peinte : juste après le dessin, sans attendre l’image suivante (revue du lot 3, constat 9)', async () => {
    const t = TAILLES_D112.find((x) => x.cle === 'se') as (typeof TAILLES_D112)[number];
    const m = A_MESURER.find((x) => x.nom === 'sans-faute-dix') as (typeof A_MESURER)[number];
    const srv = serveur({ texte: TEXTE_LONG, etapes: [AUTEURS, ...m.etapes], reprise: null, jour: JOUR });
    const o = await ouvrirPage({ taille: t.taille, theme: 'soir', ecran: t.ecran, echelle: 1, pont: { jeton: 'j'.repeat(43) }, api: srv.repondre });
    try {
      const cdp = await o.contexte.newCDPSession(o.page);
      await cdp.send('Emulation.setSafeAreaInsetsOverride' as never, { insets: t.zones } as never);
      await attendreEcran(o.page, 'revelation_auteurs');
      // Toutes les polices chargées d'avance, celles de l'écran suivant comprises : sa mesure au dessin est alors celle
      // de l'écran peint, et ne dépend pas de l'instant où une police arrive (intégration 3 : sans cela, l'écran suivant
      // se mesurait parfois avec une police de secours, plus haute, et se serrait d'un cran de trop).
      await o.page.evaluate('Promise.all([...document.fonts].map((f) => f.load())).then(() => document.fonts.ready).then(() => undefined)');
      // Plus aucune image suivante : ce qui ne se fait pas au dessin ne se fait plus.
      await o.page.evaluate('window.requestAnimationFrame = () => 0');
      await suivant(o.page);
      const forme = await o.page.evaluate(`(() => {
        const titre = document.querySelector('section.ecran h1');
        return { grands: document.querySelectorAll('.faces .face.L').length, petits: document.querySelectorAll('.faces .face.S').length,
          nommes: [...document.querySelectorAll('.faces .nom')].filter((x) => !x.hidden).length, titre: titre ? titre.className : null };
      })()`);
      // La forme de l'écran peint, dès le dessin : celle de « se, sans-faute-dix » dans `FORMES`, plus haut (depuis le lot A,
      // les dix petits visages sous le titre plus petit ; avant, aucun visage).
      assert.deepEqual(forme, { grands: 0, petits: 10, nommes: 0, titre: 'ttl' });
      assert.deepEqual(o.erreurs, []);
    } finally {
      await o.fermer();
    }
  });

  // Les mots du dimanche relus par UX (mots-dimanche-soir-ux.md, points 3 et 4), en 375 × 667, clair et sombre : Le Pas
  // de Côté à dix titulaires et sa nouvelle ligne ; le vote, un cercle de 40 signes, « cercle 1 sur 2 », le titre du
  // texte sur deux lignes.
  const TITRE_SUR_DEUX_LIGNES = { id: 'T32', titre: 'Une consigne obligatoire sur les bouteilles en verre et les emballages' };
  const MOTS_UX: (typeof A_MESURER)[number][] = [
    A_MESURER.find((x) => x.nom === 'pas-de-cote-dix') as (typeof A_MESURER)[number],
    { nom: 'vote-1-sur-2-titre-long', ecran: 'revelation_vote', etapes: [VOTE_LONG], texte: TITRE_SUR_DEUX_LIGNES },
  ];
  for (const theme of ['clair', 'sombre'] as Theme[]) {
    for (const m of MOTS_UX) {
      test(`se 375 × 667, ${theme} : ${m.nom}, avec les mots relus par UX`, async () => {
        const t = TAILLES_D112.find((x) => x.cle === 'se') as (typeof TAILLES_D112)[number];
        const { o, mesure } = await ouvrirEtMesurer(m, t, theme);
        try {
          const ligne = m.ecran === 'revelation_badge' ? 'Des réponses nettement contre leurs penchants habituels.' : 'cercle 1 sur 2';
          assert.ok((await contenu(o.page)).includes(ligne), ligne);
          if (m.ecran === 'revelation_vote') assert.equal(mesure.lignes.bande, 2, 'le titre du texte sur deux lignes');
          assert.ok(mesure.deborde <= 0, `déborde de ${mesure.deborde} px (${mesure.contenu} pour ${mesure.visible})`);
          assert.deepEqual(mesure.principal, [true], 'le geste principal se voit');
          assert.deepEqual(o.erreurs, []);
        } finally {
          await o.fermer();
        }
      });
    }
  }

  for (const t of TAILLES_D112) {
    for (const m of A_MESURER) {
      test(`${t.cle} ${t.ecran.width} × ${t.ecran.height} : ${m.nom}`, async () => {
        const { o, mesure } = await ouvrirEtMesurer(m, t);
        try {
          assert.ok(mesure.deborde <= 0, `déborde de ${mesure.deborde} px (${mesure.contenu} pour ${mesure.visible})`);
          assert.deepEqual(mesure.principal, [true], 'le geste principal se voit');
          assert.deepEqual(o.erreurs, []);
        } finally {
          await o.fermer();
        }
      });
    }
  }
});
