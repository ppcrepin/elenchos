// L'avis du cercle sur les écrans du vote, dans Chromium, avec un répondeur à la place du serveur (D-128 ; D-130 ;
// public/ecrans/revelation.js, `graphiqueDeLAvis`, `legendeDeLAvis`, `dessinGrec`, `dessinSiLaPlace`, `avisLu`) :
// - la barre : un morceau par réponse donnée, dans l'ordre de Répondre, sa longueur selon le nombre de proches, des
//   fentes de 2 px, le trait au milieu, « le milieu du cercle » au-dessus, dessous la réponse où il tombe, ou, entre
//   deux réponses, le niveau que donne le tableau de D-134 (« Neutre » entre Défavorable et Favorable, comme entre
//   Neutre et Favorable), jamais « entre … et … » ; aucun chiffre, ni « contre » ni « pour » ;
// - la légende : les seules réponses données, dans l'ordre de la barre, une rangée jusqu'à trois, deux au-delà, chaque
//   nom d'un seul tenant (espaces insécables) ;
// - le dessin : sur chaque écran du vote quand tous gardent 112 px libres, sur aucun quand un seul en manque ; il suit
//   l'avis (UX, avis-cercle-dessin-sous-le-seuil-ux.md) : un vote sans avis n'a ni barre ni dessin, et un cercle sans
//   avis n'ôte pas le dessin à celui qui en a un ;
// - aucun défilement, en 375 × 667 et 360 × 640, palettes claire et sombre du téléphone, un, deux ou trois cercles, et
//   le pire cas de la troisième série (le titre long, l'amendement qui fait tomber le texte, deux noms de 42 signes,
//   cinq réponses), avec un troisième nom sur deux lignes depuis le resserrement du lot A (intégration 3) ;
// - les couleurs et les contrastes rendus, lus dans une capture (pixels.ts), et celui de « le milieu du cercle », lu
//   sous le mot lui-même, le texte rendu transparent ;
// - ce que lit VoiceOver, à la lettre d'UX, dans ses trois cas ; la ligne « aussi » ou « lui » à l'écran, qui suit le
//   mot sous le trait (D-134 point 5) ;
// - chaque comportement avec sa contre-épreuve : la même page, une ligne du code changée (`remplacer`), et le test qui
//   devait le voir le voit.
// `ELENCHOS_CAPTURES=<dossier>` : les captures des quatre cercles des images validées (famille, bureau, voisins, cousins),
// en 375 × 667, densité 1, y sont écrites.

import assert from 'node:assert/strict';
import { join } from 'node:path';
import { after, describe, test } from 'node:test';
import type { CarteRevelee, EtapeRevelation, Etat, Position, Revelation, VoteDuTexte } from '../../src/contrat.ts';
import { avisDuCercle } from '../../src/regles/revelation.ts';
import { typographier, voteAffiche } from '../../src/serveur/phrases.ts';
import { attendreEcran, enveloppe, erreur, fermerLesNavigateurs, ouvrirPage, verifierEcran, type Demande, type OptionsPage, type Theme } from './harnais.ts';
import { contraste, hex, lirePng, pixel, type Couleur } from './pixels.ts';

after(fermerLesNavigateurs);

const NBSP = '\u00a0';
const ETAT: Etat = {
  session: 'compte', parcours: { etape: 'jeu' }, accordAJour: true, revelationAOuvrir: true, annonces: [], defi: null,
  voies: { apple: true, google: false, email: false }, message: { disponible: true },
};
const vote = (objet: VoteDuTexte['objet'], issue: VoteDuTexte['issue'], etape: VoteDuTexte['etape'], date: string, suite: VoteDuTexte['suite'] = null): VoteDuTexte =>
  ({ objet, issue, etape, date, suite, rejetDeProcedure: false });
// Les textes des images validées (docs/etape-6/captures/barre-cinq-nuances/) et du pire cas de la troisième série.
const VELO = { titre: 'Le vélo remboursé pour aller au travail', vote: vote('texte', 'rejete', 'aucune', '2025-03-14') };
const SPORT = { titre: 'Une heure de sport de plus au collège', vote: vote('texte', 'adopte', 'definitif', '2025-06-05') };
const DIMANCHE = { titre: 'Les magasins ouverts tous les dimanches', vote: vote('texte', 'adopte', 'navette', '2025-11-20') };
const TITRE_LONG = 'Les trains régionaux gratuits pour les moins de vingt-six ans le week-end et pendant les vacances';
const LONG = { titre: TITRE_LONG, vote: vote('amendement', 'rejete', 'navette', '2025-11-20', 'texte_tombe') };
/** Le vote long sans sa suite, sous une forme que C9 permet (un amendement adopté, le Sénat encore à voter) : depuis que
 *  la ligne datée nomme l'Assemblée (27 décembre 2026, voie B de Juridique), sa ligne fait 150 signes, 23 de moins que
 *  celle de `LONG` avant ce changement (173), et 48 de moins que `LONG` aujourd'hui (198). */
const MOYEN = { titre: TITRE_LONG, vote: vote('amendement', 'adopte', 'navette', '2025-11-20') };

type Cercle = { readonly nom: string; readonly niveaux: readonly Position[] };
type Scenario = { readonly texte: { titre: string; vote: VoteDuTexte }; readonly cercles: readonly Cercle[]; readonly sansAvis?: readonly string[] };
const FAMILLE: Cercle = { nom: 'Famille', niveaux: [4, 5, 4, 2] };
const BUREAU: Cercle = { nom: 'Bureau', niveaux: [4, 1, 2] };
const VOISINS: Cercle = { nom: 'Voisins', niveaux: [4, 2, 4, 2] };
/** Un de chaque, sauf Neutre (les comptes [1, 1, 0, 1, 1]) : le trait sur la fente entre Défavorable et Favorable. */
const NEUTRE: Cercle = { nom: 'Voisins', niveaux: [1, 2, 4, 5] };
const COUSINS: Cercle = { nom: 'Cousins', niveaux: [4, 1, 2, 3, 4, 4, 5] };
// Deux noms de 42 signes, comme la maquette ; le jeu en refuse plus de 40 (`normaliserNom`) : c'est plus serré que le vrai.
const LONGS: readonly Cercle[] = [
  { nom: 'Les cousins de Saint-Malo et leurs voisins', niveaux: [5, 1, 5, 1] },
  { nom: 'Les anciens du lycée Jean-Moulin de Rennes', niveaux: [4, 1, 2, 3, 5] },
];
const SC = {
  famille: { texte: VELO, cercles: [FAMILLE] },
  bureau: { texte: DIMANCHE, cercles: [BUREAU] },
  voisins: { texte: SPORT, cercles: [VOISINS] },
  cousins: { texte: SPORT, cercles: [COUSINS] },
  neutre: { texte: SPORT, cercles: [NEUTRE] },
  deux: { texte: VELO, cercles: [FAMILLE, BUREAU] },
  trois: { texte: VELO, cercles: [FAMILLE, BUREAU, VOISINS] },
  // Le pire cas : le troisième cercle a lui aussi un nom sur deux lignes. Depuis le resserrement du lot A (.corps, 8 px ;
  // intégration 3), « Bureau », d'un nom court, gardait 122,8 px en 375 × 667 sous le titre long : ce n'était plus le
  // pire cas. Ses réponses restent celles de « Bureau ».
  pire: { texte: LONG, cercles: [...LONGS, { nom: 'Les collègues du bureau de Lyon-Part-Dieu', niveaux: BUREAU.niveaux }] },
  // Un soir à deux cercles : l'un garde 112 px, l'autre (un nom de 40 signes sur deux lignes, cinq réponses) non. Le
  // titre long et le vote long (l'amendement) : depuis le resserrement du lot A, avec un vote court, les deux écrans
  // gardaient 112 px (intégration 3 ; avant, le titre long et le vote du vélo). Depuis que la ligne datée nomme
  // l'Assemblée (27 décembre 2026), le vote long lui coûte une ligne de plus, et les deux écrans manquaient de place
  // (103,1 et 65 px) : le vote long sans sa suite (`MOYEN`) rend au premier sa place d'avant.
  mixte: { texte: MOYEN, cercles: [BUREAU, { nom: 'Les cousins de Montmorency-sur-Garonne W', niveaux: [4, 1, 2, 3, 5] }] },
  // Sous le seuil (règle 10) : aucun avis ; puis deux cercles, dont un seul a l'avis.
  aucun: { texte: VELO, cercles: [], sansAvis: ['Famille'] },
  unSurDeux: { texte: VELO, cercles: [FAMILLE], sansAvis: ['Amis'] },
} satisfies Record<string, Scenario>;

/** La révélation que le serveur enverrait : l'avis calculé par la règle 10 (`avisDuCercle`), la ligne typographiée. Un
 *  cercle sans avis n'a que ses cartes : le serveur n'envoie pas son avis (`sansAvis`). */
function revelationDe(s: Scenario): Revelation {
  const carte: CarteRevelee = { position: 2, raison: 'aucune', pari: null, auteur: { id: 'm-ana', pseudo: 'Ana', rond: 'A' }, verdict: 'passe', saRaison: null };
  const cartes: EtapeRevelation[] = [...s.cercles.map((k) => k.nom), ...(s.sansAvis ?? [])].map((nom, i) =>
    ({ id: `a-${i}`, type: 'attribution', cercle: { id: `c-${i}`, nom }, rang: 1, total: 1, carte, points: { aujourdhui: 0, semaine: 0 } }));
  const avis = s.cercles.map((k, i) => {
    const a = avisDuCercle(k.niveaux, s.texte.vote.issue);
    assert.ok(a !== null);
    return { cercle: { id: `c-${i}`, nom: k.nom }, avis: { ligne: typographier(a.phrase), comptes: a.comptes, milieu: a.milieu as Position[] } };
  });
  return {
    texte: { id: 'X01', titre: s.texte.titre }, jour: '2026-12-15', reprise: 'vote',
    etapes: [...cartes, { id: 'vote', type: 'vote', vote: voteAffiche(s.texte.vote), avis },
      { id: 'auteurs', type: 'auteurs', auteurTexte: 'Proposé par le Gouvernement.', taRaison: null }],
  };
}

const TAILLES = {
  '375x667': { ecran: { width: 375, height: 667 }, zones: { top: 20, bottom: 0 } },
  '360x640': { ecran: { width: 360, height: 640 }, zones: { top: 0, bottom: 0 } },
} as const;
type Mesure = {
  ligne: string | null; label: string | null; mots: string | null; nom: string | null; lu: string | null;
  morceaux: number[]; parts: number[]; rangees: string[][]; dessin: boolean; libre: number; libreSansDessin: number;
  deborde: number; dernier: string; defauts: string[]; couleurMots: string | null;
};

/** Ouvre la révélation à son vote et mesure chacun de ses écrans, un par cercle qui a un avis. */
async function ecransDuVote(s: Scenario, o: { taille?: keyof typeof TAILLES; theme?: Theme; remplacer?: OptionsPage['remplacer']; capture?: string; echelle?: number } = {}) {
  const rev = revelationDe(s);
  const api = (d: Demande) => {
    switch (d.route) {
      case 'GET /api/etat': return enveloppe(ETAT);
      case 'GET /api/revelation': return enveloppe(rev);
      case 'POST /api/vu': case 'POST /api/revelation/etape': return enveloppe({ note: true });
      default: return erreur('introuvable', 404);
    }
  };
  const t = TAILLES[o.taille ?? '375x667'];
  const p = await ouvrirPage({ taille: 'iphoneSE', theme: o.theme ?? 'soir', ecran: t.ecran, echelle: o.echelle ?? 1, pont: { jeton: 'j'.repeat(43) }, api,
    ...(o.remplacer ? { remplacer: o.remplacer } : {}) });
  const cdp = await p.contexte.newCDPSession(p.page);
  await cdp.send('Emulation.setSafeAreaInsetsOverride' as never, { insets: t.zones } as never);
  // La reprise est le vote : la révélation s'y rouvre (E3), au premier de ses écrans.
  await attendreEcran(p.page, 'revelation_vote');
  const mesures: Mesure[] = [];
  const pngs: Buffer[] = [];
  const points: Points[] = [];
  const nombre = Math.max(1, s.cercles.length);
  for (let k = 0; k < nombre; k++) {
    if (k > 0) {
      await p.page.getByRole('button', { name: 'Suivant' }).click();
      await p.page.locator('.corps > .label', { hasText: `cercle ${k + 1} sur` }).waitFor();
    }
    await p.page.evaluate('document.fonts.ready.then(() => new Promise((r) => requestAnimationFrame(() => r(undefined))))');
    const m = await p.page.evaluate(MESURE) as Mesure;
    m.defauts = await verifierEcran(p.page);
    mesures.push(m);
    points.push(await p.page.evaluate(POINTS) as Points);
    pngs.push(await p.page.screenshot(o.capture ? { path: `${o.capture}${nombre > 1 ? `-${k + 1}` : ''}.png` } : {}));
  }
  assert.deepEqual(p.erreurs, []);
  await p.fermer();
  return { mesures, pngs, points };
}

type Point = { x: number; y: number };
type Points = {
  morceaux: Point[]; fente: Point; trait: Point; liseré: Point; pastilles: Point[]; fondLegende: Point; caillou: Point | null; fondDessin: Point | null;
  mots: Point[]; legende: Point[]; dessin: Point[];
} | null;
/** Les points où lire les couleurs d'un écran du vote, en px CSS : le centre de chaque morceau, de la première fente,
 *  du trait et de son liseré, de chaque pastille ; le fond entre la première pastille et son nom ; le caillou ; un coin
 *  vide du dessin ; sous « le milieu du cercle », une grille sur l'étendue du texte (tous les 2 px, sur trois lignes),
 *  à lire le texte rendu transparent ; de même sous les noms de la légende, sans leur pastille ; et sur toute la boîte
 *  du dessin, tous les 2 px, à lire ses traits rendus transparents. À lire dans une capture en densité 2, où le liseré de 1 px fait deux pixels
 *  pleins. */
const POINTS = `(() => {
  if (document.querySelector('.avis') === null) return null;
  const c = (r) => ({ x: r.left + r.width / 2, y: r.top + r.height / 2 });
  const m = [...document.querySelectorAll('.avis-morceau')].map((e) => e.getBoundingClientRect());
  const t = document.querySelector('.avis-trait').getBoundingClientRect();
  const pastilles = [...document.querySelectorAll('.avis-pastille')].map((e) => e.getBoundingClientRect());
  const d = document.querySelector('.avis-dessin');
  const svg = d === null || d.hidden ? null : d.querySelector('svg').getBoundingClientRect();
  const etendue = document.createRange();
  etendue.selectNodeContents(document.querySelector('.avis-mots'));
  const g = etendue.getBoundingClientRect();
  const grille = (g) => {
    const l = [];
    for (let x = g.left + 1; x < g.right - 1; x += 2) for (const f of [0.25, 0.5, 0.75]) l.push({ x, y: g.top + g.height * f });
    return l;
  };
  const mots = grille(g);
  const legende = [...document.querySelectorAll('.avis-entree')].flatMap((e) => {
    const r = document.createRange();
    r.selectNode(e.lastChild);
    return grille(r.getBoundingClientRect());
  });
  const dessin = [];
  if (svg !== null) for (let x = svg.left + 1; x < svg.right; x += 2) for (let y = svg.top + 1; y < svg.bottom; y += 2) dessin.push({ x, y });
  return {
    morceaux: m.map(c), fente: { x: m[0].right + 1, y: c(m[0]).y }, trait: c(t), liseré: { x: t.left - 0.5, y: c(t).y },
    pastilles: pastilles.map(c), fondLegende: { x: pastilles[0].right + 3, y: c(pastilles[0]).y },
    caillou: svg === null ? null : { x: svg.left + 22, y: svg.top + 3.6 },
    fondDessin: svg === null ? null : { x: svg.left + 2, y: svg.top + 2 }, mots, legende, dessin,
  };
})()`;

/** Ce qu'on mesure d'un écran du vote, dans la page. `libreSansDessin` : la place sous le dernier bloc, le dessin
 *  caché le temps de la mesure (rien n'est peint entre deux). */
const MESURE = `(() => {
  const corps = document.querySelector('section.ecran > .corps');
  const texte = (s) => document.querySelector(s)?.textContent ?? null;
  const place = () => {
    const blocs = [...corps.children].filter((x) => !x.hidden);
    return corps.getBoundingClientRect().bottom - parseFloat(getComputedStyle(corps).paddingBottom) - Math.max(...blocs.map((x) => x.getBoundingClientRect().bottom));
  };
  const d = document.querySelector('.avis-dessin');
  const dessin = d !== null && !d.hidden;
  const libre = place();
  if (d) d.hidden = true;
  const libreSansDessin = place();
  if (d) d.hidden = !dessin;
  const barre = document.querySelector('.avis-barre');
  const l = barre?.getBoundingClientRect().width ?? 1;
  const morceaux = [...document.querySelectorAll('.avis-morceau')];
  const visibles = [...corps.children].filter((x) => !x.hidden);
  return {
    ligne: texte('.corps > .ttl'), label: texte('.corps > .label'), mots: texte('.avis-mots'), nom: texte('.avis-nom'),
    lu: document.querySelector('.avis')?.getAttribute('aria-label') ?? null,
    morceaux: morceaux.map((m) => Number(m.dataset.position)),
    // la part de chaque morceau, sa fente comprise (1 px de chaque côté intérieur)
    parts: morceaux.map((m, i) => (m.getBoundingClientRect().width + (i > 0 ? 1 : 0) + (i < morceaux.length - 1 ? 1 : 0)) / l),
    rangees: [...document.querySelectorAll('.avis-rangee')].map((r) => [...r.querySelectorAll('.avis-entree')].map((e) => e.textContent)),
    dessin, libre: Math.round(libre * 10) / 10, libreSansDessin: Math.round(libreSansDessin * 10) / 10,
    deborde: corps.scrollHeight - corps.clientHeight, dernier: visibles[visibles.length - 1]?.className ?? '', defauts: [],
    couleurMots: document.querySelector('.avis-mots') === null ? null : getComputedStyle(document.querySelector('.avis-mots')).color,
  };
})()`;

const nb = (s: string) => s.replace(/ /g, NBSP);
const PALETTE = { 1: '#9A7640', 2: '#B38A48', 3: '#CD9F51', 4: '#E9B45A', 5: '#F2CF8E' } as const;
const LIT = '#1C1612';
/** Ce que les tests ont mesuré et qu'on veut lire (les contrastes de la légende et du dessin sur leur fond, où le halo
 *  du soir varie ; la place libre), écrit à la fin. */
const MESURES_DE_CONTRASTE: string[] = [];
after(() => { if (MESURES_DE_CONTRASTE.length > 0) console.log(`# mesures : ${MESURES_DE_CONTRASTE.join(' | ')}`); });

describe('l’avis du cercle : la barre en cinq nuances, sa légende, le dessin (D-128 ; D-130)', () => {
  test('la barre : un morceau par réponse donnée, dans l’ordre, à sa longueur ; le trait, le milieu, un seul mot ; aucun chiffre', async () => {
    const famille = (await ecransDuVote(SC.famille)).mesures[0]!;
    assert.deepEqual(famille.defauts, []);
    // Famille : Favorable deux fois, Défavorable et Très favorable une fois ; Très défavorable et Neutre, personne.
    assert.deepEqual(famille.morceaux, [2, 4, 5]);
    assert.deepEqual(famille.parts.map((x) => Math.round(x * 4 * 100) / 100), [1, 2, 1]);
    assert.equal(famille.mots, 'le milieu du cercle');
    assert.equal(famille.nom, 'Favorable');
    const voisins = (await ecransDuVote(SC.voisins)).mesures[0]!;
    assert.deepEqual(voisins.defauts, []);
    assert.deepEqual(voisins.morceaux, [2, 4]);
    // Entre Défavorable et Favorable, le niveau au milieu d'elles : Neutre (D-133 point 1). Le trait ne bouge pas : au
    // milieu de la barre, sur la fente (verifier-ecran.js, sans défaut).
    assert.equal(voisins.nom, 'Neutre');
    assert.equal(voisins.mots, 'le milieu du cercle');
    // [1, 1, 0, 1, 1] : « Neutre » sous le trait, et pas de Neutre dans la barre ni dans la légende (UX, milieu-neutre-ux.md).
    const neutre = (await ecransDuVote(SC.neutre)).mesures[0]!;
    assert.deepEqual(neutre.defauts, []);
    assert.deepEqual(neutre.morceaux, [1, 2, 4, 5]);
    assert.equal(neutre.nom, 'Neutre');
    assert.deepEqual(neutre.rangees, [[nb('Très défavorable'), 'Défavorable', 'Favorable'], [nb('Très favorable')]]);
    // Deux réponses voisines, aucun niveau entre elles : la plus près de Neutre (D-134 point 2), jamais « entre … et … ».
    // Le trait reste au milieu de la barre, sur la fente : seul le mot change (D-134).
    const voisines = (await ecransDuVote({ texte: SPORT, cercles: [{ nom: 'Voisins', niveaux: [3, 3, 4, 4] }] })).mesures[0]!;
    assert.deepEqual(voisines.defauts, []);
    assert.deepEqual(voisines.morceaux, [3, 4]);
    assert.equal(voisines.nom, 'Neutre');
    // Deux niveaux entre elles : Neutre (D-134 point 3) ; Très défavorable et Neutre : Défavorable (D-134 point 1).
    const ecartes = (await ecransDuVote({ texte: SPORT, cercles: [{ nom: 'Voisins', niveaux: [1, 1, 4, 4] }] })).mesures[0]!;
    assert.deepEqual(ecartes.defauts, []);
    assert.equal(ecartes.nom, 'Neutre');
    const prudents = (await ecransDuVote({ texte: SPORT, cercles: [{ nom: 'Voisins', niveaux: [1, 1, 3, 3] }] })).mesures[0]!;
    assert.deepEqual(prudents.defauts, []);
    assert.equal(prudents.nom, 'Défavorable');
    for (const m of [voisines, ecartes, prudents]) assert.ok(!/entre/.test(m.nom ?? ''), m.nom ?? '');
    const cousins = (await ecransDuVote(SC.cousins)).mesures[0]!;
    assert.deepEqual(cousins.defauts, []);
    assert.deepEqual(cousins.morceaux, [1, 2, 3, 4, 5]);
    assert.deepEqual(cousins.parts.map((x) => Math.round(x * 7 * 100) / 100), [1, 1, 1, 3, 1]);
    assert.equal(cousins.nom, 'Favorable');
    for (const m of [famille, voisins, cousins]) assert.ok(!/\d/.test(`${m.mots} ${m.nom} ${m.rangees.flat().join(' ')} ${m.lu}`));
  });

  test('contre-épreuve de la barre : un morceau pour une réponse que personne n’a donnée, le trait déplacé, un chiffre', async () => {
    const vide = (await ecransDuVote(SC.famille, { remplacer: [{ fichier: 'ecrans/revelation.js', de: 'if (n === 0 || total === 0) return;', par: 'if (total === 0) return;' }] })).mesures[0]!;
    assert.ok(vide.defauts.includes('un morceau sans largeur : 1'), vide.defauts.join(' ; '));
    const trait = (await ecransDuVote(SC.famille, { remplacer: [{ fichier: 'style.css', de: 'left: calc(50% - 1px)', par: 'left: calc(52% - 1px)' }] })).mesures[0]!;
    assert.ok(trait.defauts.includes('le trait hors du milieu de la barre'), trait.defauts.join(' ; '));
    const chiffre = (await ecransDuVote(SC.famille, { remplacer: [{ fichier: 'textes/revelation.js', de: "leMilieuDuCercle: 'le milieu du cercle'", par: "leMilieuDuCercle: 'le milieu du cercle (2)'" }] })).mesures[0]!;
    assert.ok(chiffre.defauts.includes('un chiffre dans l’avis du cercle'), chiffre.defauts.join(' ; '));
  });

  test('la légende : les seules réponses données, dans l’ordre de la barre ; une rangée jusqu’à trois, deux au-delà ; chaque nom d’un seul tenant', async () => {
    const famille = (await ecransDuVote(SC.famille)).mesures[0]!;
    assert.deepEqual(famille.rangees, [['Défavorable', 'Favorable', nb('Très favorable')]]);
    const bureau = (await ecransDuVote(SC.bureau)).mesures[0]!;
    assert.deepEqual(bureau.rangees, [[nb('Très défavorable'), 'Défavorable', 'Favorable']]);
    const voisins = (await ecransDuVote(SC.voisins)).mesures[0]!;
    assert.deepEqual(voisins.rangees, [['Défavorable', 'Favorable']]);
    const cousins = (await ecransDuVote(SC.cousins)).mesures[0]!;
    assert.deepEqual(cousins.rangees, [[nb('Très défavorable'), 'Défavorable', 'Neutre'], ['Favorable', nb('Très favorable')]]);
    for (const m of [famille, bureau, voisins, cousins]) assert.deepEqual(m.defauts, []);
    // Contre-épreuve : cinq entrées par rangée ; le vérificateur le voit, et la légende des cousins tient sur une rangée.
    const cinq = (await ecransDuVote(SC.cousins, { remplacer: [{ fichier: 'ecrans/revelation.js', de: 'k += 3) {', par: 'k += 5) {' }, { fichier: 'ecrans/revelation.js', de: 'donnees.slice(k, k + 3)', par: 'donnees.slice(k, k + 5)' }] })).mesures[0]!;
    assert.equal(cinq.rangees.length, 1);
    assert.ok(cinq.defauts.includes('plus de trois entrées sur une rangée'), cinq.defauts.join(' ; '));
    // Contre-épreuve : la légende dans l'ordre de Répondre à l'envers ; le vérificateur le voit.
    const envers = (await ecransDuVote(SC.famille, { remplacer: [{ fichier: 'ecrans/revelation.js', de: "(n > 0 ? [i] : []));\n  /** @type {HTMLElement[]} */", par: "(n > 0 ? [i] : [])).reverse();\n  /** @type {HTMLElement[]} */" }] })).mesures[0]!;
    assert.ok(envers.defauts.includes('une légende qui ne suit pas la barre'), envers.defauts.join(' ; '));
  });

  test('le dessin : sur chaque écran du vote quand tous gardent 112 px libres ; sur aucun quand un seul en manque', async () => {
    for (const taille of ['375x667', '360x640'] as const) {
      for (const s of [SC.famille, SC.cousins, SC.deux, SC.trois]) {
        const { mesures } = await ecransDuVote(s, { taille });
        for (const m of mesures) {
          assert.deepEqual(m.defauts, [], `${taille} ${m.label}`);
          assert.ok(m.libreSansDessin >= 112, `${taille} ${m.label} : ${m.libreSansDessin} px`);
          assert.equal(m.dessin, true, `${taille} ${m.label}`);
          assert.ok(m.libre >= 24, `${taille} ${m.label} : ${m.libre} px sous le dessin`);
        }
      }
    }
    // Le pire cas : aucun des trois écrans ne garde 112 px ; aucun ne montre le dessin.
    const pire = (await ecransDuVote(SC.pire)).mesures;
    assert.ok(pire.every((m) => m.libreSansDessin < 112), pire.map((m) => m.libreSansDessin).join(' '));
    assert.deepEqual(pire.map((m) => m.dessin), [false, false, false]);
    // Un soir où un seul des deux écrans manque de place : le dessin n'est sur aucun des deux.
    const mixte = (await ecransDuVote(SC.mixte)).mesures;
    assert.ok(mixte[0]!.libreSansDessin >= 112 && mixte[1]!.libreSansDessin < 112, mixte.map((m) => m.libreSansDessin).join(' '));
    assert.deepEqual(mixte.map((m) => m.dessin), [false, false]);
    MESURES_DE_CONTRASTE.push(`place sans dessin, pire cas : ${pire.map((m) => m.libreSansDessin).join(', ')} ; soir mixte : ${mixte.map((m) => m.libreSansDessin).join(', ')}`);
    for (const m of [...pire, ...mixte]) assert.deepEqual(m.defauts, [], `${m.label}`);
  });

  test('contre-épreuves du dessin : la règle mesurée sur le seul écran montré ; aucune place demandée', async () => {
    const seul = (await ecransDuVote(SC.mixte, { remplacer: [{ fichier: 'ecrans/revelation.js', de: 'dessin.hidden = !(Math.min(...places) >= PLACE_DU_DESSIN);', par: 'dessin.hidden = !(placeLibre(corps) >= PLACE_DU_DESSIN);' }] })).mesures;
    assert.deepEqual(seul.map((m) => m.dessin), [true, false]);
    // Sans la règle des 112 px, le pire cas défile, et le vérificateur le voit.
    const sansRegle = (await ecransDuVote(SC.pire, { taille: '360x640', remplacer: [{ fichier: 'ecrans/revelation.js', de: 'export const PLACE_DU_DESSIN = 112;', par: 'export const PLACE_DU_DESSIN = -1000;' }] })).mesures;
    assert.ok(sansRegle.some((m) => m.deborde > 0 || m.defauts.some((x) => x.includes('sous le dessin') || x.includes('défile'))), JSON.stringify(sansRegle.map((m) => [m.deborde, m.defauts])));
    MESURES_DE_CONTRASTE.push(`sans la règle, pire cas en 360 × 640 : ${JSON.stringify(sansRegle.map((m) => [m.deborde, m.defauts]))}`);
  });

  test('sous le seuil : un vote sans avis n’a ni barre ni dessin ; un cercle sans avis n’ôte pas le dessin à celui qui en a un', async () => {
    // Aucun cercle au seuil : le vote, sa ligne datée, puis rien jusqu'à « Suivant ».
    const aucun = (await ecransDuVote(SC.aucun)).mesures;
    assert.equal(aucun.length, 1);
    assert.deepEqual(aucun[0]!.defauts, []);
    assert.equal(aucun[0]!.lu, null);
    assert.equal(aucun[0]!.dessin, false);
    assert.equal(aucun[0]!.ligne, null);
    assert.equal(aucun[0]!.dernier, 'small');
    // Deux cercles, un seul au seuil : le serveur n'envoie que son avis ; un seul écran du vote, le sien, avec le dessin.
    const un = (await ecransDuVote(SC.unSurDeux)).mesures;
    assert.equal(un.length, 1);
    assert.deepEqual(un[0]!.defauts, []);
    assert.equal(un[0]!.label, 'Famille');
    assert.equal(un[0]!.dessin, true);
    // Contre-épreuve : le dessin sous un vote sans avis ; le vérificateur le voit.
    const seul = (await ecransDuVote(SC.aucun, { remplacer: [{ fichier: 'ecrans/revelation.js', de: 'ici.length === 0 ? null : [rule(), ...ici, dessin],', par: 'ici.length === 0 ? Object.assign(dessinGrec(), { hidden: false }) : [rule(), ...ici, dessin],' }] })).mesures;
    assert.equal(seul[0]!.dessin, true);
    assert.ok(seul[0]!.defauts.includes('le dessin sans l’avis du cercle'), seul[0]!.defauts.join(' ; '));
    // Contre-épreuve : le dessin refusé quand un cercle du soir n'a pas d'avis.
    const ote = (await ecransDuVote(SC.unSurDeux, { remplacer: [{ fichier: 'ecrans/revelation.js', de: 'if (dessin !== null) dessinSiLaPlace(',
      par: "if (dessin !== null && new Set(rev.etapes.flatMap((x) => (x.type === 'attribution' ? [x.cercle.id] : []))).size <= e.avis.length) dessinSiLaPlace(" }] })).mesures;
    assert.equal(ote[0]!.dessin, false);
  });

  test('aucun défilement : 375 × 667 et 360 × 640, palettes claire et sombre, un, deux, trois cercles et le pire cas', async () => {
    for (const taille of ['375x667', '360x640'] as const) {
      for (const theme of ['clair', 'sombre'] as const) {
        for (const [nom, s] of Object.entries({ un: SC.cousins, deux: SC.deux, trois: SC.trois, pire: SC.pire })) {
          const { mesures } = await ecransDuVote(s, { taille, theme });
          for (const [k, m] of mesures.entries()) {
            const ici = `${taille} ${theme} ${nom} écran ${k + 1}`;
            assert.deepEqual(m.defauts, [], ici);
            assert.ok(m.deborde <= 0, `${ici} : ${m.deborde} px de défilement`);
            assert.equal(m.dessin, nom !== 'pire', ici);
          }
        }
      }
    }
  });

  test('les couleurs et les contrastes rendus : les cinq nuances sur leur lit, le trait et son liseré, la légende, le dessin', async () => {
    const { pngs, points } = await ecransDuVote(SC.cousins, { echelle: 2 });
    const im = lirePng(pngs[0]!);
    const o = points[0]!;
    assert.ok(o !== null && o.caillou !== null && o.fondDessin !== null);
    const lire = (q: Point) => pixel(im, Math.floor(q.x * 2), Math.floor(q.y * 2));
    const lit = lire(o.fente);
    assert.equal(hex(lit), LIT);
    const nuances = o.morceaux.map(lire);
    assert.deepEqual(nuances.map(hex), Object.values(PALETTE));
    // Les contrastes de la Direction artistique, de Très défavorable à Très favorable, mesurés sur le lit.
    assert.deepEqual(nuances.map((c) => Math.round(contraste(c, lit) * 100) / 100), [4.3, 5.67, 7.4, 9.5, 12.01]);
    // Le trait d'encre, et son liseré de la couleur du lit qui le détache du morceau Favorable.
    assert.equal(hex(lire(o.trait)), '#F2ECE3');
    assert.equal(hex(lire(o.liseré)), LIT);
    // La légende : chaque pastille de sa nuance ; les mots en étain, sur le fond du soir à cet endroit.
    assert.deepEqual(o.pastilles.map((x) => hex(lire(x))), Object.values(PALETTE));
    const etain: Couleur = [0xb8, 0xac, 0xa2];
    const fondLegende = lire(o.fondLegende);
    assert.ok(contraste(etain, fondLegende) >= 4.5, `${hex(fondLegende)} : ${contraste(etain, fondLegende)}`);
    // Le dessin : le caillou plein, en étain ; le fond autour, assez loin de l'étain pour un trait (3:1 au moins).
    assert.equal(hex(lire(o.caillou)), '#B8ACA2');
    const fondDessin = lire(o.fondDessin);
    assert.ok(contraste(etain, fondDessin) >= 3, `${hex(fondDessin)} : ${contraste(etain, fondDessin)}`);
    MESURES_DE_CONTRASTE.push(`légende : étain sur ${hex(fondLegende)}, ${contraste(etain, fondLegende).toFixed(2)} ; dessin : étain sur ${hex(fondDessin)}, ${contraste(etain, fondDessin).toFixed(2)}`);
    // Contre-épreuve : sans lit sous la barre, la fente montre le halo du soir, et la mesure le voit.
    const sansLit = await ecransDuVote(SC.cousins, { echelle: 2, remplacer: [{ fichier: 'style.css', de: 'inset: -2px; border-radius: 9px; background: var(--screen);', par: 'inset: -2px; border-radius: 9px; background: transparent;' }] });
    assert.notEqual(hex(pixel(lirePng(sansLit.pngs[0]!), Math.floor(o.fente.x * 2), Math.floor(o.fente.y * 2))), LIT);
  });

  // « le milieu du cercle », au-dessus du trait : petit, centré, là où le halo du soir est le plus clair. Sa couleur, un
  // étain éclairci (#D8CEC4, la Direction artistique, milieu-du-cercle-contraste-da.md), mesurée contre le fond lu sous
  // le mot lui-même, le texte rendu transparent (la revue de code, lot-barre-tours1-2-revue-code.md, partie 4, point 2).
  // Le seuil était de 6 pour 1 : un objectif de goût, qui dépendait de la place du mot ; l'assemblage l'a fait monter de
  // quelques pixels vers le cœur du halo (5,79 et 5,56). La Direction artistique ramène le seuil à 4,5 sur toute la
  // mention, et c'est le calcul fixe, plus bas, qui garde sa promesse (milieu-du-cercle-contraste-assemblage-da.md ;
  // précision sous D-136).
  test('« le milieu du cercle » : 4,5 pour 1 au moins sous le mot, en 375 × 667 et 360 × 640, palette du soir ; 4,5 au cœur du halo, par le calcul', async () => {
    const vers = (c: string): Couleur => {
      const m = /^rgb\((\d+), (\d+), (\d+)\)$/.exec(c);
      assert.ok(m !== null, c);
      return [Number(m[1]), Number(m[2]), Number(m[3])];
    };
    const SANS_TEXTE = [{ fichier: 'style.css', de: 'line-height: 1.2; color: #D8CEC4; }', par: 'line-height: 1.2; color: transparent; }' }];
    const ETAIN = [{ fichier: 'style.css', de: 'line-height: 1.2; color: #D8CEC4; }', par: 'line-height: 1.2; color: var(--muted); }' }];
    /** Le fond sous le mot (le texte transparent, en densité 2), sur chaque écran du vote, et la couleur du mot : le
     *  rapport le plus faible. */
    const sousLeMot = async (s: Scenario, taille: keyof typeof TAILLES) => {
      const vu = await ecransDuVote(s, { taille });
      const etain = await ecransDuVote(s, { taille, remplacer: ETAIN });
      const fond = await ecransDuVote(s, { taille, echelle: 2, remplacer: SANS_TEXTE });
      const fonds = fond.points.flatMap((o, k) => {
        assert.ok(o !== null && o.mots.length > 100, `${taille} écran ${k + 1} : ${o?.mots.length} points`);
        const im = lirePng(fond.pngs[k]!);
        return o.mots.map((q) => pixel(im, Math.floor(q.x * 2), Math.floor(q.y * 2)));
      });
      const pire = (c: Couleur) => Math.min(...fonds.map((f) => contraste(c, f)));
      return { couleur: vers(vu.mesures[0]!.couleurMots!), etain: vers(etain.mesures[0]!.couleurMots!), pire, defauts: vu.mesures.flatMap((m) => m.defauts) };
    };
    const lus: string[] = [];
    const etains: number[] = [];
    for (const taille of ['375x667', '360x640'] as const) {
      for (const nom of ['famille', 'bureau', 'voisins', 'cousins', 'pire', 'mixte'] as const) {
        const m = await sousLeMot(SC[nom], taille);
        assert.deepEqual(m.defauts, [], `${taille} ${nom}`);
        assert.equal(hex(m.couleur), '#D8CEC4', `${taille} ${nom}`);
        assert.ok(m.pire(m.couleur) >= 4.5, `${taille} ${nom} : ${m.pire(m.couleur).toFixed(2)}`);
        // Contre-épreuve : l'ancien étain, au même endroit, plus faible partout.
        assert.equal(hex(m.etain), '#B8ACA2', `${taille} ${nom}`);
        assert.ok(m.pire(m.etain) < m.pire(m.couleur), `${taille} ${nom}, l’étain : ${m.pire(m.etain).toFixed(2)}`);
        etains.push(m.pire(m.etain));
        lus.push(`${taille} ${nom} ${m.pire(m.couleur).toFixed(2)} (étain ${m.pire(m.etain).toFixed(2)})`);
      }
      // L'ancien étain passe sous 4,5 dans au moins un des soirs, à chaque taille : il ferait tomber le test. Pas dans
      // tous : dans le pire cas, le mot est plus bas, loin du cœur du halo.
      assert.ok(Math.min(...etains) < 4.5, `${taille}, l’étain : ${etains.map((x) => x.toFixed(2)).join(', ')}`);
      etains.length = 0;
    }
    // Par le calcul : le cœur du halo, le fond le plus clair de l'écran (le fond du soir couvert à 38 % par le miel,
    // style.css, l. 63). #D8CEC4 y tient 4,5 pour 1 ; l'étain non.
    const couvert = (miel: number, fond: number) => Math.round(0.38 * miel + 0.62 * fond);
    const coeur: Couleur = [couvert(233, 0x1c), couvert(180, 0x16), couvert(90, 0x12)];
    assert.equal(hex(coeur), '#6A522D');
    assert.deepEqual(coeur, [106, 82, 45]);
    // Le calcul fixe de la Direction artistique : il ne dépend pas de la place du mot, et tombe si la couleur du mot,
    // l'opacité du halo ou le miel changent. 4,74 aujourd'hui.
    assert.ok(contraste([0xd8, 0xce, 0xc4], [106, 82, 45]) >= 4.5, contraste([0xd8, 0xce, 0xc4], [106, 82, 45]).toFixed(2));
    assert.equal(contraste([0xd8, 0xce, 0xc4], [106, 82, 45]).toFixed(2), '4.74');
    assert.ok(contraste([0xb8, 0xac, 0xa2], coeur) < 4.5, contraste([0xb8, 0xac, 0xa2], coeur).toFixed(2));
    MESURES_DE_CONTRASTE.push(`« le milieu du cercle », le plus faible sous le mot : ${lus.join(', ')} ; au cœur du halo, #D8CEC4 ${contraste([0xd8, 0xce, 0xc4], coeur).toFixed(2)}, étain ${contraste([0xb8, 0xac, 0xa2], coeur).toFixed(2)}`);
  });

  // La légende et l'amphore, en étain, ont pu monter vers le cœur du halo avec le resserrement de l'assemblage, comme
  // « le milieu du cercle » : l'étain n'y est pas protégé par construction (3,31 au cœur). La Direction artistique demande
  // de les mesurer, sous les noms de la légende (4,5 pour 1, un texte) et sur toute la boîte du dessin (3 pour 1, un
  // trait), en 375 × 667 et 360 × 640 (milieu-du-cercle-contraste-assemblage-da.md, « Un contrôle à ajouter »).
  test('la légende et l’amphore, en étain, après le resserrement : 4,5 pour 1 sous les noms, 3 pour 1 sur la boîte du dessin, en 375 × 667 et 360 × 640', async () => {
    const etain: Couleur = [0xb8, 0xac, 0xa2];
    const TRANSPARENT = [
      { fichier: 'style.css', de: 'line-height: 1.2; color: var(--muted); }', par: 'line-height: 1.2; color: transparent; }' },
      { fichier: 'style.css', de: 'stroke: var(--muted); stroke-width: 1.75', par: 'stroke: transparent; stroke-width: 1.75' },
      { fichier: 'style.css', de: '.avis-caillou { fill: var(--muted); stroke: none; }', par: '.avis-caillou { fill: transparent; stroke: none; }' },
    ];
    const lus: string[] = [];
    let dessins = 0;
    for (const taille of ['375x667', '360x640'] as const) {
      for (const nom of ['famille', 'bureau', 'voisins', 'cousins', 'pire', 'mixte'] as const) {
        const fond = await ecransDuVote(SC[nom], { taille, echelle: 2, remplacer: TRANSPARENT });
        let legende = Infinity;
        let dessin = Infinity;
        for (const [k, o] of fond.points.entries()) {
          assert.ok(o !== null && o.legende.length > 20, `${taille} ${nom} écran ${k + 1} : ${o?.legende.length} points`);
          const im = lirePng(fond.pngs[k]!);
          const lire = (q: Point) => pixel(im, Math.floor(q.x * 2), Math.floor(q.y * 2));
          legende = Math.min(legende, ...o.legende.map((q) => contraste(etain, lire(q))));
          if (o.dessin.length > 0) {
            dessins += 1;
            dessin = Math.min(dessin, ...o.dessin.map((q) => contraste(etain, lire(q))));
          }
        }
        assert.ok(legende >= 4.5, `${taille} ${nom}, la légende : ${legende.toFixed(2)}`);
        assert.ok(dessin >= 3, `${taille} ${nom}, le dessin : ${dessin.toFixed(2)}`);
        lus.push(`${taille} ${nom} légende ${legende.toFixed(2)}${dessin === Infinity ? '' : `, dessin ${dessin.toFixed(2)}`}`);
      }
    }
    assert.ok(dessins > 0, 'le dessin, mesuré au moins une fois');
    MESURES_DE_CONTRASTE.push(`étain, le plus faible : ${lus.join(', ')}`);
  });

  test('la croix, en 320 × 568, le corps défilé jusqu’au bout (le pire cas, deuxième cercle) : posée hors du corps, le filet du titre passe sous sa pastille, au fond de l’écran, et le titre garde ses mots ; au repos, la pastille ne se voit pas', async () => {
    // UX, 24 décembre, condition 5 (vote-petit-iphone-et-phrase-alerte-ux.md) : la croix ne défile pas et a le fond de
    // l'écran. En 320 × 568, le pire cas défile de 18 px (la limite nommée sous D-112) : le titre remonte sous la croix.
    const SANS_DESSIN = { fichier: 'style.css', de: '.croix { position: absolute;', par: '.croix { color: transparent; position: absolute;' };
    const SANS_PASTILLE = { fichier: 'style.css', de: 'background: radial-gradient(circle 0.36em, var(--screen) 0.31em, transparent 0.36em);', par: 'background: none;' };
    const LIRE = `(() => {
      const section = document.querySelector('section.ecran');
      const corps = section.querySelector(':scope > .corps');
      const croix = section.querySelector('.croix');
      const c = croix.getBoundingClientRect();
      const centre = { x: (c.left + c.right) / 2, y: (c.top + c.bottom) / 2 };
      const titre = corps.querySelector('.band');
      const r = document.createRange(); r.selectNodeContents(titre);
      const loin = Math.min(...[...r.getClientRects()].map((q) => Math.hypot(Math.max(q.left - centre.x, centre.x - q.right, 0), Math.max(q.top - centre.y, centre.y - q.bottom, 0))));
      return { parent: croix.parentElement === section, defileAvec: corps.contains(croix), position: getComputedStyle(croix).position,
        defile: corps.scrollHeight - corps.clientHeight, centre, bas: c.bottom, filet: titre.getBoundingClientRect().top, loin, fond: getComputedStyle(section).backgroundColor };
    })()`;
    const lire = async (remplacer: NonNullable<OptionsPage['remplacer']>) => {
      const p = await ouvrirPage({ taille: 'iphoneSE', theme: 'soir', ecran: { width: 320, height: 568 }, echelle: 2, pont: { jeton: 'j'.repeat(43) }, remplacer,
        api: (d: Demande) => d.route === 'GET /api/etat' ? enveloppe(ETAT) : d.route === 'GET /api/revelation' ? enveloppe(revelationDe(SC.pire))
          : d.route === 'POST /api/vu' || d.route === 'POST /api/revelation/etape' ? enveloppe({ note: true }) : erreur('introuvable', 404) });
      const cdp = await p.contexte.newCDPSession(p.page);
      await cdp.send('Emulation.setSafeAreaInsetsOverride' as never, { insets: { top: 20, bottom: 0 } } as never);
      await attendreEcran(p.page, 'revelation_vote');
      await p.page.getByRole('button', { name: 'Suivant' }).click();
      await p.page.locator('.corps > .label', { hasText: 'cercle 2 sur' }).waitFor();
      await p.page.evaluate('document.fonts.ready.then(() => new Promise((r) => requestAnimationFrame(() => r(undefined))))');
      const repos = { m: await p.page.evaluate(LIRE) as Lu, png: lirePng(await p.page.screenshot()) };
      await p.page.evaluate("(() => { const c = document.querySelector('section.ecran > .corps'); c.scrollTop = c.scrollHeight; })()");
      await p.page.evaluate('new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(() => r(undefined))))');
      const defile = { m: await p.page.evaluate(LIRE) as Lu, png: lirePng(await p.page.screenshot()) };
      assert.deepEqual(p.erreurs, []);
      await p.fermer();
      return { repos, defile };
    };
    type Lu = { parent: boolean; defileAvec: boolean; position: string; defile: number; centre: Point; bas: number; filet: number; loin: number; fond: string };
    /** Le plus grand écart au fond de l'écran, dans le disque de `rayon` px CSS autour du centre de la croix. */
    const ecartAuFond = (v: { m: Lu; png: ReturnType<typeof lirePng> }, rayon: number) => {
      const fond = v.m.fond.match(/\d+/g)!.slice(0, 3).map(Number);
      let pire = 0;
      for (let dx = -rayon; dx <= rayon; dx += 0.5) for (let dy = -rayon; dy <= rayon; dy += 0.5) {
        if (Math.hypot(dx, dy) > rayon) continue;
        const c = pixel(v.png, Math.round((v.m.centre.x + dx) * 2), Math.round((v.m.centre.y + dy) * 2));
        pire = Math.max(pire, ...c.map((k, i) => Math.abs(k - fond[i]!)));
      }
      return pire;
    };
    const tel = await lire([SANS_DESSIN]);
    const sans = await lire([SANS_DESSIN, SANS_PASTILLE]);
    // Le cas : le corps défile, et le filet du titre remonte sous la croix ; elle, posée sur l'écran, ne bouge pas.
    assert.ok(tel.defile.m.defile > 0, `le pire cas, en 320 × 568, ne défile plus (${tel.defile.m.defile} px) : ce test ne voit plus rien`);
    assert.ok(tel.defile.m.filet < tel.defile.m.bas, `le filet du titre (${tel.defile.m.filet}) ne passe plus sous la croix (${tel.defile.m.bas})`);
    assert.deepEqual([tel.defile.m.parent, tel.defile.m.defileAvec, tel.defile.m.position], [true, false, 'absolute']);
    assert.deepEqual(tel.defile.m.centre, tel.repos.m.centre);
    // Sous son dessin, le fond de l'écran, même quand le filet passe dessous ; sans la pastille, le filet la traverse.
    const avec = ecartAuFond(tel.defile, 6), traverse = ecartAuFond(sans.defile, 6);
    assert.ok(avec <= 3, `sous la croix, défilé : ${avec} d'écart au fond de l'écran`);
    assert.ok(traverse > 60, `contre-épreuve : sans la pastille, le filet devait traverser la croix (${traverse})`);
    // Le titre garde ses mots : aucun de ses rectangles de texte n'entre dans la pastille (0,36 em, 8 px de rayon ici).
    assert.ok(tel.defile.m.loin >= 8, `le texte du titre entre dans la pastille (${tel.defile.m.loin.toFixed(1)} px du centre)`);
    // Au repos, la pastille ne se voit pas : l'écran est le même, à un niveau près, avec ou sans elle.
    let auRepos = 0;
    for (let i = 0; i < tel.repos.png.octets.length; i++) auRepos = Math.max(auRepos, Math.abs(tel.repos.png.octets[i]! - sans.repos.png.octets[i]!));
    assert.ok(auRepos <= 2, `au repos, la pastille se voit (${auRepos})`);
  });

  test('la pastille de la croix suit la taille du texte : 0,36 em, 8 px à 16 px de base, le double à 32 px ; contre-épreuve, en pixels fixes, elle ne suit pas', async () => {
    // Revue des écrans de l'intégration 3, partie 3, remarque a : la croix mesure 1,4 rem ; une pastille de 8 px fixes,
    // dans un navigateur réglé sur un texte de 32 px, laisserait le dessin atteindre son bord.
    const EN_PIXELS = { fichier: 'style.css', de: 'radial-gradient(circle 0.36em, var(--screen) 0.31em, transparent 0.36em)', par: 'radial-gradient(circle 8px, var(--screen) 7px, transparent 8px)' };
    const LIRE = `(() => {
      const c = getComputedStyle(document.querySelector('section.ecran > .croix'));
      const [rayon, plein] = [...c.backgroundImage.matchAll(/([\\d.]+)px/g)].map((x) => Number(x[1]));
      return { taille: parseFloat(c.fontSize), rayon, plein };
    })()`;
    const mesurer = async (remplacer: NonNullable<OptionsPage['remplacer']>) => {
      const p = await ouvrirPage({ taille: 'iphoneSE', theme: 'soir', ecran: { width: 320, height: 568 }, pont: { jeton: 'j'.repeat(43) }, remplacer,
        api: (d: Demande) => d.route === 'GET /api/etat' ? enveloppe(ETAT) : d.route === 'GET /api/revelation' ? enveloppe(revelationDe(SC.pire))
          : d.route === 'POST /api/vu' || d.route === 'POST /api/revelation/etape' ? enveloppe({ note: true }) : erreur('introuvable', 404) });
      try {
        await attendreEcran(p.page, 'revelation_vote');
        const base = await p.page.evaluate(LIRE) as { taille: number; rayon: number; plein: number };
        // Un navigateur réglé sur un texte de 32 px : la taille de base de la page, celle que lit `rem`.
        await p.page.evaluate(`document.documentElement.style.fontSize = '32px'`);
        const grand = await p.page.evaluate(LIRE) as { taille: number; rayon: number; plein: number };
        assert.deepEqual(p.erreurs, []);
        return { base, grand };
      } finally {
        await p.fermer();
      }
    };
    const tel = await mesurer([]);
    assert.equal(tel.base.taille, 22.4, 'la croix, 1,4 rem');
    assert.ok(Math.abs(tel.base.rayon - 8.064) < 0.01 && Math.abs(tel.base.plein - 6.944) < 0.01, `à 16 px de base, 8 px de rayon : ${JSON.stringify(tel.base)}`);
    assert.equal(tel.grand.taille, 44.8, 'à 32 px de base, la croix double');
    assert.ok(Math.abs(tel.grand.rayon - 2 * tel.base.rayon) < 0.01 && Math.abs(tel.grand.plein - 2 * tel.base.plein) < 0.01, `la pastille double avec elle : ${JSON.stringify(tel.grand)}`);
    const avant = await mesurer([EN_PIXELS]);
    assert.deepEqual([avant.base.rayon, avant.grand.rayon], [8, 8], `contre-épreuve : en pixels fixes, la pastille ne suit pas la croix (${JSON.stringify(avant)})`);
  });

  test('la boîte de la croix, carrée : 44 × 44 à 16 px de base ; à 32 px, 44,8 × 44,8, elle contient son dessin ; contre-épreuve : fixée à 44 px, le dessin déborde', async () => {
    // Revue des écrans de l'intégration 3, partie 4, remarque d ; Direction artistique, iphone1-trois-valeurs-da.md, 3.
    const FIXEE = { fichier: 'style.css', de: 'width: max(44px, 1.4rem); height: max(44px, 1.4rem);', par: 'width: 44px; height: 44px;' };
    const LIRE = `(() => {
      const e = document.querySelector('section.ecran > .croix');
      const c = getComputedStyle(e);
      const r = e.getBoundingClientRect();
      return { large: r.width, haut: r.height, dessin: parseFloat(c.fontSize) * 1 };
    })()`;
    const mesurer = async (remplacer: NonNullable<OptionsPage['remplacer']>) => {
      const p = await ouvrirPage({ taille: 'iphoneSE', theme: 'soir', ecran: { width: 320, height: 568 }, pont: { jeton: 'j'.repeat(43) }, remplacer,
        api: (d: Demande) => d.route === 'GET /api/etat' ? enveloppe(ETAT) : d.route === 'GET /api/revelation' ? enveloppe(revelationDe(SC.pire))
          : d.route === 'POST /api/vu' || d.route === 'POST /api/revelation/etape' ? enveloppe({ note: true }) : erreur('introuvable', 404) });
      try {
        await attendreEcran(p.page, 'revelation_vote');
        const base = await p.page.evaluate(LIRE) as { large: number; haut: number; dessin: number };
        await p.page.evaluate(`document.documentElement.style.fontSize = '32px'`);
        const grand = await p.page.evaluate(LIRE) as { large: number; haut: number; dessin: number };
        assert.deepEqual(p.erreurs, []);
        return { base, grand };
      } finally {
        await p.fermer();
      }
    };
    const tel = await mesurer([]);
    assert.deepEqual([tel.base.large, tel.base.haut], [44, 44], `à 16 px de base, 44 × 44 : ${JSON.stringify(tel.base)}`);
    assert.equal(tel.grand.dessin, 44.8);
    assert.ok(Math.abs(tel.grand.haut - 44.8) < 0.01 && Math.abs(tel.grand.large - 44.8) < 0.01, `à 32 px, la boîte carrée contient son dessin : ${JSON.stringify(tel.grand)}`);
    const avant = await mesurer([FIXEE]);
    assert.ok(avant.grand.haut < avant.grand.dessin, `contre-épreuve : fixée, la boîte (${avant.grand.haut}) est plus petite que son dessin (${avant.grand.dessin})`);
  });

  test('ce que lit VoiceOver, à la lettre d’UX : une seule réponse ; toutes à parts égales ; sinon, l’ordre des parts', async () => {
    // Les espaces insécables de la typographie (avant « : ») se lisent comme des espaces.
    const lu = async (niveaux: Position[]) => (await ecransDuVote({ texte: VELO, cercles: [{ nom: 'Famille', niveaux }] })).mesures[0]!.lu?.replace(/\s+/g, ' ');
    assert.equal(await lu([4, 4, 4]), 'Au milieu du cercle : Favorable. Toutes les réponses : Favorable.');
    assert.equal(await lu([1, 2, 3, 4, 5]), 'Au milieu du cercle : Neutre. À parts égales : Très défavorable, Défavorable, Neutre, Favorable et Très favorable.');
    // Entre deux réponses, le seul mot sous le trait, sans « entre » (D-134 ; UX et Game design,
    // voiceover-barre-d134-ux.md, parties 2 et 3 : les cinq exemples, mot pour mot, ici et dans
    // tests/interface/avis-du-cercle.test.ts).
    assert.equal(await lu([1, 2, 4, 4, 4]), 'Au milieu du cercle : Favorable. Le plus souvent : Favorable ; puis Très défavorable et Défavorable, à égalité. Aucune réponse : Neutre, Très favorable.');
    assert.equal(await lu([1, 1, 4, 5]), 'Au milieu du cercle : Neutre. Le plus souvent : Très défavorable ; puis Favorable et Très favorable, à égalité. Aucune réponse : Défavorable, Neutre.');
    assert.equal(await lu([1, 2, 4, 5]), 'Au milieu du cercle : Neutre. À parts égales : Très défavorable, Défavorable, Favorable et Très favorable. Aucune réponse : Neutre.');
    assert.equal(await lu([4, 2, 4, 2]), 'Au milieu du cercle : Neutre. À parts égales : Défavorable et Favorable. Aucune réponse : Très défavorable, Neutre, Très favorable.');
    assert.equal(await lu([3, 3, 4, 4]), 'Au milieu du cercle : Neutre. À parts égales : Neutre et Favorable. Aucune réponse : Très défavorable, Défavorable, Très favorable.');
    assert.equal(await lu([1, 1, 3, 3]), 'Au milieu du cercle : Défavorable. À parts égales : Très défavorable et Neutre. Aucune réponse : Défavorable, Favorable, Très favorable.');
    for (const n of [[1, 2, 4, 5], [4, 2, 4, 2], [3, 3, 4, 4], [1, 1, 3, 3], [1, 1, 4, 4]] as Position[][]) assert.ok(!/entre/.test((await lu(n)) ?? ''), n.join(','));
    // Contre-épreuve : la phrase d'avant (« Neutre, entre Défavorable et Favorable ») se voit, ici et dans
    // verifier-ecran.js, qui veut sur chaque écran le mot sous le trait en tête de la lecture, sans « entre ».
    const avecEntre = (await ecransDuVote({ texte: VELO, cercles: [{ nom: 'Famille', niveaux: [1, 2, 4, 5] }] }, { remplacer: [{ fichier: 'ecrans/revelation.js',
      de: "{ milieu: mot === null ? '' : nom(mot - 1) }", par: "{ milieu: mot === null ? '' : nom(mot - 1) + ', entre Défavorable et Favorable' }" }] })).mesures[0]!;
    assert.match(avecEntre.lu ?? '', /Neutre, entre Défavorable et Favorable/);
    assert.ok(avecEntre.defauts.some((d) => d.startsWith('VoiceOver ne dit pas le mot sous le trait')), avecEntre.defauts.join(' | '));
    assert.equal(await lu([4, 5, 4, 2]), 'Au milieu du cercle : Favorable. Le plus souvent : Favorable ; puis Défavorable et Très favorable, à égalité. Aucune réponse : Très défavorable, Neutre.');
    // Contre-épreuve : sans le cas d'une seule réponse, la phrase dirait « Le plus souvent » et « Aucune réponse ».
    const sans = (await ecransDuVote({ texte: VELO, cercles: [{ nom: 'Famille', niveaux: [4, 4, 4] }] },
      { remplacer: [{ fichier: 'ecrans/revelation.js', de: 'if (donnees.length === 1) return', par: 'if (donnees.length === -1) return' }] })).mesures[0]!.lu?.replace(/\s+/g, ' ');
    assert.notEqual(sans, 'Au milieu du cercle : Favorable. Toutes les réponses : Favorable.');
  });

  test('la ligne au-dessus de la barre, à l’écran : « aussi » du côté du vote, « lui » de l’autre, « partagé »', async () => {
    const ligne = async (texte: Scenario['texte'], niveaux: Position[]) => (await ecransDuVote({ texte, cercles: [{ nom: 'Famille', niveaux }] })).mesures[0]!.ligne;
    assert.equal(await ligne(SPORT, [4, 1, 2, 3, 4, 4, 5]), typographier("Ton cercle aussi l'aurait adopté."));
    assert.equal(await ligne(VELO, [1, 2, 2]), typographier("Ton cercle aussi l'aurait rejeté."));
    assert.equal(await ligne(VELO, [4, 5, 4, 2]), typographier("Ton cercle, lui, l'aurait adopté."));
    assert.equal(await ligne(DIMANCHE, [4, 1, 2]), typographier("Ton cercle, lui, l'aurait rejeté."));
    assert.equal(await ligne(SPORT, [4, 2, 4, 2]), typographier('Ton cercle, lui, était partagé.'));
    assert.equal(await ligne(VELO, [4, 2, 4, 2]), typographier('Ton cercle, lui, était partagé.'));
  });

  test('la ligne suit le mot sous le trait (D-134 point 5) ; contre-épreuve : un mot qui ne suit plus la phrase se voit', async () => {
    const ecran = async (texte: Scenario['texte'], niveaux: Position[], remplacer?: OptionsPage['remplacer']) =>
      (await ecransDuVote({ texte, cercles: [{ nom: 'Famille', niveaux }] }, remplacer ? { remplacer } : {})).mesures[0]!;
    // Très défavorable et Neutre : Défavorable, « rejeté » ; Neutre et Très favorable : Favorable, « adopté » (avant
    // D-134, ces deux cercles disaient « partagé »). Neutre et Favorable : Neutre, « partagé ».
    const prudent = await ecran(VELO, [1, 1, 3, 3]);
    assert.deepEqual([prudent.nom, prudent.ligne, prudent.defauts], ['Défavorable', typographier("Ton cercle aussi l'aurait rejeté."), []]);
    const penche = await ecran(VELO, [3, 3, 5, 5]);
    assert.deepEqual([penche.nom, penche.ligne, penche.defauts], ['Favorable', typographier("Ton cercle, lui, l'aurait adopté."), []]);
    const voisines = await ecran(SPORT, [3, 3, 4, 4]);
    assert.deepEqual([voisines.nom, voisines.ligne, voisines.defauts], ['Neutre', typographier('Ton cercle, lui, était partagé.'), []]);
    // Contre-épreuve : l'écran qui écrirait Neutre entre Très défavorable et Neutre, sous la phrase « rejeté » de la règle.
    const faux = await ecran(VELO, [1, 1, 3, 3], [{ fichier: 'ecrans/revelation.js', de: "'1-3': 2, '2-4': 3,", par: "'1-3': 3, '2-4': 3," }]);
    assert.equal(faux.nom, 'Neutre');
    assert.ok(faux.defauts.some((d) => d.startsWith('la phrase du cercle ne suit pas le mot sous le trait')), faux.defauts.join(' | '));
  });

  test('les captures des images validées, dans le jeu construit (si ELENCHOS_CAPTURES)', { skip: !process.env.ELENCHOS_CAPTURES }, async () => {
    const dossier = process.env.ELENCHOS_CAPTURES as string;
    for (const nom of ['famille', 'bureau', 'voisins', 'cousins', 'neutre'] as const) {
      const { mesures } = await ecransDuVote(SC[nom], { capture: join(dossier, `${nom}-375x667`) });
      assert.deepEqual(mesures[0]!.defauts, []);
    }
  });
});
