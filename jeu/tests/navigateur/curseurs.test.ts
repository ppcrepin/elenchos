// Le dessin des curseurs (24 décembre 2026) : « La lampe qu'on baisse », l'option A de la Direction artistique
// (docs/etape-6/rapports/curseurs-dessin-direction-artistique.md, tableau 1.1 A et partie 1.4), recommandée aussi par
// Game design (curseurs-dessin-game-design.md), prise par délégation du porteur (D-102). Dans Chromium, avec un
// répondeur à la place du serveur, sur les trois écrans qui dessinent un curseur : le bilan d'entrée (1.7), Moi (4.1,
// 5.11) et la phrase de la semaine (3.3e, palette du soir). Ce qui est vérifié, mesuré dans la page :
// - les deux mots à 0,78 rem, en étain, de même graisse ; la piste de 18 px ; le trait de 1,5 px et les bornes de
//   1,5 × 10 px, en encre, par-dessus la bande (`::after`, après elle) ; rien au milieu ;
// - la bande : 8 px, centrée sur le trait, de la largeur que le serveur donne, rognée contre la borne, jamais décalée ;
//   son opacité ne dépend que de sa largeur (départ 0,75 en clair, 0,55 en sombre, 0,85 le soir ; 1 au net) ; un
//   fondu de 6 px de chaque côté, sauf contre une borne ; nette, des bords francs au rayon de 2 px, à angles droits
//   contre une borne (un curseur net rogné de chaque côté, ajouté après la revue de code) ;
// - la perle n'est plus sur aucun curseur ; rien n'est animé ;
// - un curseur sans réponse (variante « tous ») : le trait en pointillé, les bornes en étain, aucune bande ;
// - « Augmenter le contraste » : la bande opaque dès le départ, un fondu de 2 px, le pointillé en encre ; en clair, en
//   sombre et dans la palette du soir (3.3e), dont le départ de 0,85 cède aussi (ajouté après la revue de code) ;
// - VoiceOver : les mêmes mots qu'avant, pour chaque curseur (aucun mot ne change, DA 1.4) ;
// - le contraste réel de la bande la plus large sur son fond, lu dans la capture : 3:1 au moins, en clair et en sombre.
// Chaque écran passe aussi les vérifications communes. Joueurs, réponses et tensions inventés (moi-donnees.ts).
// Moi se montre par pages quand ses curseurs ne tiennent pas dans la hauteur visible (D-112 ; lot 6 du jeu entier) :
// ils y sont mesurés page après page.

import assert from 'node:assert/strict';
import { after, describe, test } from 'node:test';
import type { BilanEntree, CurseurAffiche, EcranCompte, Etat, Moi, Reglages, Revelation } from '../../src/contrat.ts';
import { attendreEcran, enveloppe, erreur, fermerLesNavigateurs, ouvrirPage, verifierEcran, type Demande, type PageOuverte, type Taille, type Theme } from './harnais.ts';
import { BILAN_NEUTRE, MOI_HUIT_SEMAINES, MOI_NETS_ROGNES, TOUS } from './moi-donnees.ts';
import { contraste, hex, lirePng, pixel, type Couleur } from './pixels.ts';

after(fermerLesNavigateurs);

const COMPTE: Etat = {
  session: 'compte', parcours: { etape: 'jeu' }, accordAJour: true, revelationAOuvrir: false, annonces: [], defi: null,
  voies: { apple: true, google: false, email: false }, message: { disponible: true },
};
const PROVISOIRE: Etat = { ...COMPTE, session: 'provisoire', parcours: { etape: 'entree_finie', mode: 'invite' } };
const ECRAN_COMPTE: EcranCompte = {
  but: 'creation', pour: 'invite', invitant: { id: 'm-thomas', pseudo: 'Thomas', rond: 'T' }, pseudo: null,
  voies: { apple: true, google: false, email: false }, cercleComplet: false,
};
const REGLAGES: Reglages = {
  pseudo: 'Thomas', voie: 'apple', cercles: [{ id: 'c-famille', nom: 'Famille' }], message: { actif: true }, mesures: { compter: true }, finDuTest: null,
};
/** 3.3e : un dimanche où seule la phrase de la semaine tombe, le curseur le plus large (des Neutre seulement). */
const PHRASE: Revelation = {
  texte: null, reprise: null, jour: '2026-12-15',
  etapes: [{ id: 'phrase', type: 'phrase_semaine', phrase: 'Entre précaution et innovation, tu ne tranches pas.', curseur: { tension: 'P', net: false, centre: 500, largeur: 950 } }],
};

type Scene = { ecran: 'entree_bilan' | 'moi' | 'revelation_phrase'; bilan?: BilanEntree; moi?: Moi };
function repondeur(s: Scene) {
  return (d: Demande) => {
    switch (d.route) {
      case 'GET /api/etat': return enveloppe(s.ecran === 'entree_bilan' ? PROVISOIRE : { ...COMPTE, revelationAOuvrir: s.ecran === 'revelation_phrase' });
      case 'GET /api/entree': return enveloppe({ etat: 'finie' });
      case 'GET /api/entree/bilan': return s.bilan ? enveloppe(s.bilan) : erreur('etape_incorrecte', 409);
      case 'GET /api/compte': return enveloppe(ECRAN_COMPTE);
      case 'GET /api/moi': return s.moi ? enveloppe(s.moi) : erreur('etape_incorrecte', 409);
      case 'GET /api/reglages': return enveloppe(REGLAGES);
      case 'GET /api/revelation': return enveloppe(PHRASE);
      case 'POST /api/vu': case 'POST /api/revelation/etape': return enveloppe({ note: true });
      default: return erreur('introuvable', 404);
    }
  };
}

async function ouvrir(s: Scene, o: { taille?: Taille; theme?: Theme; plusDeContraste?: boolean; variante?: 'tous' } = {}): Promise<PageOuverte> {
  const p = await ouvrirPage({
    taille: o.taille, theme: o.theme, pont: { jeton: 'j'.repeat(43), accord: 'granted' }, api: repondeur(s),
    ...(o.variante === 'tous' ? { remplacer: TOUS } : {}),
  });
  if (o.plusDeContraste) await p.page.emulateMedia({ contrast: 'more' });
  if (s.ecran === 'moi') {
    await attendreEcran(p.page, 'aujourdhui');
    await p.page.getByRole('button', { name: 'Moi', exact: true }).click();
  }
  await p.page.waitForSelector(`section.ecran[data-ecran="${s.ecran}"]:not(:has([aria-busy="true"])) .slider.curseur`, { timeout: 10_000 });
  await p.page.evaluate('document.fonts.ready.then(() => undefined)');
  return p;
}

type Boite = { x: number; y: number; l: number; h: number };
type Mesure = {
  lu: string; classes: string; piste: Boite; vide: boolean; points: number;
  bande: null | { boite: Boite; classes: string; opacite: number; masque: string; rayons: string[]; transition: string; animation: string };
  apres: { top: string; hauteur: string; fond: string; taille: string; place: string; bordure: string };
  mots: { taille: string; couleur: string; graisse: string; haut: number; hauteur: number; interligne: number }[];
};

/** Chaque curseur de l'écran, mesuré dans la page. */
async function mesurer(p: PageOuverte): Promise<Mesure[]> {
  return p.page.evaluate(`[...document.querySelectorAll('section.ecran .slider.curseur')].map((s) => {
    const boite = (e) => { const r = e.getBoundingClientRect(); return { x: r.left, y: r.top, l: r.width, h: r.height }; };
    const piste = s.querySelector('.piste');
    const b = piste.querySelector('.bande');
    const cs = b ? getComputedStyle(b) : null;
    const ca = getComputedStyle(piste, '::after');
    return {
      lu: s.getAttribute('aria-label'), classes: s.className, piste: boite(piste), vide: piste.classList.contains('vide'),
      points: s.querySelectorAll('.pt, .haze, .perle').length,
      bande: b ? { boite: boite(b), classes: b.className, opacite: Number(cs.opacity), masque: cs.webkitMaskImage || cs.maskImage,
        rayons: [cs.borderTopLeftRadius, cs.borderTopRightRadius, cs.borderBottomRightRadius, cs.borderBottomLeftRadius],
        transition: cs.transitionDuration, animation: cs.animationName } : null,
      apres: { top: ca.top, hauteur: ca.height, fond: ca.backgroundImage, taille: ca.backgroundSize, place: ca.backgroundPosition,
        bordure: ca.borderLeftStyle + ca.borderRightStyle + ca.borderTopStyle },
      mots: [...s.querySelectorAll('.poles span')].map((m) => { const c = getComputedStyle(m); const r = m.getBoundingClientRect();
        return { taille: c.fontSize, couleur: c.color, graisse: c.fontWeight, haut: r.top, hauteur: r.height, interligne: parseFloat(c.lineHeight) }; }),
    };
  })`) as Promise<Mesure[]>;
}

const ENCRE = { clair: 'rgb(42, 33, 28)', sombre: 'rgb(242, 236, 227)', soir: 'rgb(242, 236, 227)' } as const;
const ETAIN = { clair: 'rgb(107, 95, 87)', sombre: 'rgb(184, 172, 162)', soir: 'rgb(184, 172, 162)' } as const;
const DEPART = { clair: 0.75, sombre: 0.55, soir: 0.85 } as const;
const proche = (a: number, b: number, tolerance = 0.51) => Math.abs(a - b) <= tolerance;

/** Ce qu'un curseur touché doit être, d'après ce que le serveur envoie. */
function verifierTouche(m: Mesure, c: CurseurAffiche, theme: Theme, plusDeContraste = false): void {
  const ici = m.lu;
  assert.equal(m.points, 0, `${ici} : ni perle, ni halo, ni point`);
  assert.equal(m.vide, false, ici);
  assert.ok(m.bande, `${ici} : une bande`);
  const b = m.bande;
  // La piste et la bande : 18 px, et 8 px centrés sur le trait (le centre de la piste).
  assert.ok(proche(m.piste.h, 18, 0.01), `${ici} : piste de ${m.piste.h} px`);
  assert.ok(proche(b.boite.h, 8, 0.01), `${ici} : bande de ${b.boite.h} px`);
  assert.ok(proche(b.boite.y + b.boite.h / 2, m.piste.y + 9, 0.01), `${ici} : bande centrée sur le trait`);
  // La largeur du serveur, rognée contre la borne, jamais décalée.
  const g = c.centre - c.largeur / 2;
  const d = c.centre + c.largeur / 2;
  assert.ok(proche(b.boite.x, m.piste.x + (m.piste.l * Math.max(0, g)) / 1000), `${ici} : bord gauche`);
  assert.ok(proche(b.boite.l, (m.piste.l * (Math.min(1000, d) - Math.max(0, g))) / 1000), `${ici} : largeur`);
  assert.equal(b.classes.includes('rogne-g'), g <= 0, `${ici} : rognée à gauche`);
  assert.equal(b.classes.includes('rogne-d'), d >= 1000, `${ici} : rognée à droite`);
  // L'opacité : la largeur seule (DA, 1.1 A).
  const depart = plusDeContraste ? 1 : DEPART[theme];
  const attendue = c.net ? 1 : depart + ((1 - depart) * (950 - c.largeur)) / 700;
  assert.ok(Math.abs(b.opacite - attendue) < 0.002, `${ici} : opacité ${b.opacite}, attendue ${attendue}`);
  // Les bords : francs au net (rayon 2 px, sans masque), un fondu sinon, coupé contre une borne.
  if (c.net) {
    assert.equal(b.masque, 'none', `${ici} : net, sans fondu`);
    assert.deepEqual(b.rayons, [g <= 0 ? '0px' : '2px', d >= 1000 ? '0px' : '2px', d >= 1000 ? '0px' : '2px', g <= 0 ? '0px' : '2px'], `${ici} : rayons`);
  } else {
    const fondu = plusDeContraste ? '2px' : '6px';
    assert.equal(b.masque, `linear-gradient(90deg, rgba(0, 0, 0, 0), rgb(0, 0, 0) ${g <= 0 ? '0px' : fondu}, rgb(0, 0, 0) ${d >= 1000 ? '100%' : `calc(100% - ${fondu})`}, rgba(0, 0, 0, 0))`, `${ici} : fondu`);
    assert.deepEqual(b.rayons, ['0px', '0px', '0px', '0px'], `${ici} : coins droits`);
  }
  // Rien n'est animé.
  assert.equal(b.transition, '0s', ici);
  assert.equal(b.animation, 'none', ici);
  // Le trait et les bornes, en encre, par-dessus la bande.
  verifierTrait(m, theme, 'plein');
}

/** Le trait (plein ou en pointillé), les bornes et les deux mots. */
function verifierTrait(m: Mesure, theme: Theme, trait: 'plein' | 'pointille', plusDeContraste = false): void {
  const ici = m.lu;
  // Trois fonds : la borne de gauche, celle de droite (1,5 × 10 px), puis le trait (plein, 1,5 px ; ou des points de
  // 2 px au pas de 4 px). Aucune bordure : Chromium en ramènerait l'épaisseur à 1 px.
  const bornes = trait === 'plein' ? ENCRE[theme] : ETAIN[theme];
  const point = plusDeContraste ? ENCRE[theme] : ETAIN[theme];
  const uni = (c: string) => `linear-gradient(${c}, ${c})`;
  assert.equal(m.apres.top, '4px', ici);
  assert.equal(m.apres.hauteur, '10px', `${ici} : bornes de 10 px`);
  assert.equal(m.apres.bordure, 'nonenonenone', ici);
  assert.equal(m.apres.fond, [uni(bornes), uni(bornes), trait === 'plein' ? uni(ENCRE[theme]) : `radial-gradient(circle closest-side, ${point} 95%, rgba(0, 0, 0, 0))`].join(', '), `${ici} : ${trait}`);
  assert.equal(m.apres.taille, `1.5px 100%, 1.5px 100%, ${trait === 'plein' ? '100% 1.5px' : '4px 2px'}`, ici);
  assert.equal(m.apres.place, '0px 0px, 100% 0px, 0px 50%', ici);
  assert.equal(m.mots.length, 2, ici);
  for (const x of m.mots) {
    assert.equal(x.taille, '12.48px', `${ici} : les mots à 0,78 rem`);
    assert.equal(x.couleur, ETAIN[theme], `${ici} : les mots en étain`);
    assert.equal(x.graisse, '400', ici);
    // Sur une seule ligne, même à 320 points (l'iPhone SE des tests, `devices['iPhone SE']` : « Solidarité collective »
    // et « Responsabilité individuelle » y laissent 55 px ; demande de l'orchestrateur après la revue de code).
    assert.ok(x.hauteur <= x.interligne + 0.5, `${ici} : un mot passé à la ligne (${x.hauteur} px pour ${x.interligne})`);
  }
  assert.ok(Math.abs((m.mots[0]?.haut ?? 0) - (m.mots[1]?.haut ?? 0)) < 0.5, `${ici} : les deux mots sur la même ligne`);
}

/** Le contraste réel d'une bande sur son fond, lu dans une capture, en trois points (au quart, au milieu, aux trois
 *  quarts) : la bande entre son haut et le trait, le fond juste au-dessus d'elle, dans la piste, à la même abscisse.
 *  Rend le plus faible. La bande doit être de la même couleur aux trois points, à `ecart` près sur chaque canal : une
 *  bande unie, sans centre foncé (l'ancien halo passait du miel au caramel, des dizaines d'écart). Le soir, la lueur
 *  sous la bande la teinte un peu : un écart de 12 y est permis, et le contraste change d'un point à l'autre. */
/** Moi se montre par pages quand ses curseurs ne tiennent pas dans la hauteur visible (D-112 ; « Moi en entier »,
 *  lot 6 du jeu entier) : chaque curseur mesuré sur sa page, dans l'ordre servi, et chaque page passe les vérifications
 *  communes. On finit sur la dernière page. */
async function mesurerMoi(p: PageOuverte): Promise<Mesure[]> {
  const tous: Mesure[] = [];
  for (let i = 0; i < 8; i += 1) {
    assert.deepEqual(await verifierEcran(p.page), [], `page ${i + 1}`);
    tous.push(...await mesurer(p));
    const suivante = p.page.locator('section[data-ecran="moi"] [data-page="suivante"]');
    if (await suivante.count() === 0) break;
    await suivante.click();
  }
  return tous;
}

/** Le contraste rendu d'un curseur de Moi, nommé par ce que VoiceOver en lit, sur la page où il se trouve. */
async function contrasteSurMoi(p: PageOuverte, lu: string): Promise<{ bande: Couleur; fond: Couleur; ratio: number }> {
  const precedente = p.page.locator('section[data-ecran="moi"] [data-page="precedente"]');
  while (await precedente.count() > 0) await precedente.click();
  for (let i = 0; i < 8; i += 1) {
    const index = (await mesurer(p)).findIndex((x) => x.lu.replace(/\u00a0/g, ' ') === lu);
    if (index >= 0) return contrasteRendu(p, index);
    await p.page.locator('section[data-ecran="moi"] [data-page="suivante"]').click();
  }
  return assert.fail(`${lu} : sur aucune page`);
}

async function contrasteRendu(p: PageOuverte, index: number, ecart = 4): Promise<{ bande: Couleur; fond: Couleur; ratio: number }> {
  const m = (await mesurer(p))[index];
  assert.ok(m?.bande);
  const b = m.bande.boite;
  const echelle = (await p.page.evaluate('window.devicePixelRatio')) as number;
  const im = lirePng(await p.page.screenshot());
  const points = [0.25, 0.5, 0.75].map((k) => {
    const x = (b.x + b.l * k) * echelle;
    const bande = pixel(im, x, (b.y + 1.5) * echelle);
    const fond = pixel(im, x, (m.piste.y + 1.5) * echelle);
    return { bande, fond, ratio: contraste(bande, fond) };
  });
  const [premier] = points;
  for (const x of points) {
    assert.ok(x.bande.every((v, k) => Math.abs(v - (premier?.bande[k] ?? 0)) <= ecart), `une bande unie, sans centre foncé : ${points.map((y) => hex(y.bande)).join(', ')}`);
  }
  return points.reduce((a, c) => (c.ratio < a.ratio ? c : a));
}

describe('le bilan d’entrée (1.7) : la bande de la vidéo, Neutre compris', () => {
  for (const taille of ['iphoneSE', 'iphone15'] as Taille[]) {
    for (const theme of ['clair', 'sombre', 'soir'] as Theme[]) {
      test(`${taille}, ${theme}`, async () => {
        const p = await ouvrir({ ecran: 'entree_bilan', bilan: BILAN_NEUTRE }, { taille, theme });
        try {
          assert.deepEqual(await verifierEcran(p.page), []);
          const ms = await mesurer(p);
          assert.equal(ms.length, 3);
          // VoiceOver : les mots d'avant (DA 1.4 : aucun ne change).
          assert.deepEqual(ms.map((x) => x.lu.replace(/\u00a0/g, ' ')), [
            'Sécurité ou Liberté : encore flou, plutôt vers Liberté', 'État ou Privé : encore flou, plutôt vers État',
            'Précaution ou Innovation : encore flou, entre les deux']);
          BILAN_NEUTRE.curseurs.forEach((c, i) => verifierTouche(ms[i] as Mesure, c, theme));
          // Un par ligne, à 12 px l'un de l'autre, comme dans Moi.
          const ecarts = await p.page.evaluate(`[...document.querySelectorAll('.curseurs > .slider')].map((e, i, l) => i === 0 ? null
            : e.getBoundingClientRect().top - l[i - 1].getBoundingClientRect().bottom).slice(1)`) as number[];
          assert.deepEqual(ecarts.map((x) => Math.round(x * 100) / 100), [12, 12]);
          if (theme !== 'soir') {
            // La bande la plus large (le Neutre, 950) : 3:1 au moins sur le lin et sur le brou (DA : 3,2 et 3,7).
            const r = await contrasteRendu(p, 2);
            process.stdout.write(`# bilan, ${taille}, ${theme} : ${hex(r.bande)} sur ${hex(r.fond)}, ${r.ratio.toFixed(2)}:1\n`);
            assert.ok(r.ratio >= 3, `${hex(r.bande)} sur ${hex(r.fond)} : ${r.ratio.toFixed(2)}:1`);
          }
          assert.deepEqual(p.erreurs, []);
          assert.deepEqual(p.refusees, []);
        } finally {
          await p.fermer();
        }
      });
    }
  }
});

describe('Moi vers huit semaines : un curseur net, des stades divers, un Neutre', () => {
  for (const taille of ['iphoneSE', 'iphone15'] as Taille[]) {
    for (const theme of ['clair', 'sombre'] as Theme[]) {
      test(`${taille}, ${theme} : variante « touches »`, async () => {
        const p = await ouvrir({ ecran: 'moi', moi: MOI_HUIT_SEMAINES }, { taille, theme });
        try {
          assert.deepEqual(await verifierEcran(p.page), []);
          // La perle reste sur la barre, seule (la barre est en tête de la première page).
          assert.equal(await p.page.locator('.portrait .perle').count(), 1);
          assert.equal(await p.page.locator('.barre-portrait .perle').count(), 1);
          const touches = MOI_HUIT_SEMAINES.curseurs.filter((c) => c.touche);
          const ms = await mesurerMoi(p);
          assert.equal(ms.length, touches.length);
          assert.deepEqual(ms.map((x) => x.lu.replace(/\u00a0/g, ' ')), [
            'Précaution ou Innovation : net, vers Innovation', 'Sécurité ou Liberté : encore flou, plutôt vers Liberté',
            'Égalité ou Mérite : encore flou, plutôt vers Égalité', 'État ou Privé : encore flou, plutôt vers Privé',
            'Solidarité collective ou Responsabilité individuelle : encore flou, plutôt vers Responsabilité individuelle',
            'Indépendance ou Ouverture : encore flou, plutôt vers Indépendance', 'Décision locale ou Décision nationale : encore flou, entre les deux']);
          touches.forEach((c, i) => verifierTouche(ms[i] as Mesure, c, theme));
          // Le net : une bande aux bords francs, jamais un point.
          assert.ok(ms[0]?.bande?.classes.includes('net'));
          // Sept curseurs touchés : un texte du jour en a ouvert de nouveaux, la ligne est partie (Game design, partie 3).
          assert.equal(await p.page.getByText('Les prochains textes en ajouteront d’autres.').count(), 0);
          if (taille === 'iphone15') {
            // La bande la plus large (le Neutre de « Décision locale ou nationale »).
            const r = await contrasteSurMoi(p, 'Décision locale ou Décision nationale : encore flou, entre les deux');
            process.stdout.write(`# Moi, ${taille}, ${theme} : ${hex(r.bande)} sur ${hex(r.fond)}, ${r.ratio.toFixed(2)}:1\n`);
            assert.ok(r.ratio >= 3, `${hex(r.bande)} sur ${hex(r.fond)} : ${r.ratio.toFixed(2)}:1`);
            // Le net, à l'autre bout : opaque.
            const n = await contrasteSurMoi(p, 'Précaution ou Innovation : net, vers Innovation');
            process.stdout.write(`# Moi, le net, ${taille}, ${theme} : ${hex(n.bande)} sur ${hex(n.fond)}, ${n.ratio.toFixed(2)}:1\n`);
          }
          assert.deepEqual(p.erreurs, []);
        } finally {
          await p.fermer();
        }
      });
    }
  }

  for (const theme of ['clair', 'sombre'] as Theme[]) {
    test(`${theme} : variante « tous », le curseur sans réponse en pointillé, sans bande`, async () => {
      const p = await ouvrir({ ecran: 'moi', moi: MOI_HUIT_SEMAINES }, { theme, variante: 'tous' });
      try {
        assert.deepEqual(await verifierEcran(p.page), []);
        const ms = await mesurerMoi(p);
        assert.equal(ms.length, 8);
        const i = MOI_HUIT_SEMAINES.curseurs.findIndex((c) => !c.touche);
        const vide = ms[i] as Mesure;
        assert.equal(vide.lu.replace(/\u00a0/g, ' '), 'Tradition ou Changement : pas encore de réponse');
        assert.equal(vide.vide, true);
        assert.equal(vide.bande, null, 'aucune bande');
        assert.equal(vide.points, 0);
        verifierTrait(vide, theme, 'pointille');
        // Le Neutre, de même largeur : une bande, un trait plein.
        const neutre = ms[MOI_HUIT_SEMAINES.curseurs.findIndex((c) => c.tension === 'L')] as Mesure;
        verifierTouche(neutre, { tension: 'L', net: false, centre: 500, largeur: 950 }, theme);
      } finally {
        await p.fermer();
      }
    });
  }

  // Revue de code, constat 3 : un curseur net rogné contre une borne, de chaque côté. Sans fondu, au rayon de 2 px du
  // côté libre, à angles droits contre la borne ; opaque ; centré là où le serveur le dit, jamais décalé.
  for (const theme of ['clair', 'sombre'] as Theme[]) {
    test(`iphoneSE, ${theme} : des curseurs nets rognés contre « Mérite » et contre « Indépendance »`, async () => {
      const p = await ouvrir({ ecran: 'moi', moi: MOI_NETS_ROGNES }, { taille: 'iphoneSE', theme });
      try {
        assert.deepEqual(await verifierEcran(p.page), []);
        const touches = MOI_NETS_ROGNES.curseurs.filter((c) => c.touche);
        const ms = await mesurer(p);
        assert.equal(ms.length, 4);
        assert.deepEqual(ms.map((x) => x.lu.replace(/\u00a0/g, ' ')), [
          'Égalité ou Mérite : net, vers Mérite', 'Indépendance ou Ouverture : net, vers Indépendance',
          'Précaution ou Innovation : net, vers Innovation', 'Sécurité ou Liberté : encore flou, plutôt vers Liberté']);
        touches.forEach((c, i) => verifierTouche(ms[i] as Mesure, c, theme));
        assert.deepEqual(ms.map((x) => x.bande?.classes), ['bande net rogne-d', 'bande net rogne-g', 'bande net', 'bande']);
        assert.deepEqual(ms[0]?.bande?.rayons, ['2px', '0px', '0px', '2px'], 'rogné à droite : angles droits à droite');
        assert.deepEqual(ms[1]?.bande?.rayons, ['0px', '2px', '2px', '0px'], 'rogné à gauche : angles droits à gauche');
        assert.equal(await p.page.getByText('Les prochains textes en ajouteront d’autres.').count(), 0);
        assert.deepEqual(p.erreurs, []);
      } finally {
        await p.fermer();
      }
    });
  }
});

describe('« Augmenter le contraste » (prefers-contrast: more, DA 1.4)', () => {
  // Revue de code, constat 4 : la palette du soir aussi. Son départ (0,85) est posé par un sélecteur plus fort que
  // `.curseur` ; la règle de « Augmenter le contraste » le répète, et c'est ce qui est vérifié ici : départ 1, fondu de
  // 2 px.
  for (const taille of ['iphoneSE', 'iphone15'] as Taille[]) {
    test(`${taille}, soir (3.3e) : la bande opaque dès le départ, un fondu de 2 px`, async () => {
      const p = await ouvrir({ ecran: 'revelation_phrase' }, { taille, plusDeContraste: true });
      try {
        assert.equal(await p.page.evaluate('document.documentElement.dataset.palette ?? null'), 'soir');
        assert.deepEqual(await verifierEcran(p.page), []);
        const ms = await mesurer(p);
        assert.equal(ms.length, 1);
        const c = (PHRASE.etapes[0]?.type === 'phrase_semaine' ? PHRASE.etapes[0].curseur : null) ?? assert.fail();
        verifierTouche(ms[0] as Mesure, c, 'soir', true);
        assert.equal(ms[0]?.bande?.opacite, 1);
        const r = await contrasteRendu(p, 0, 12);
        process.stdout.write(`# 3.3e, plus de contraste, ${taille} : ${hex(r.bande)} sur ${hex(r.fond)}, ${r.ratio.toFixed(2)}:1\n`);
      } finally {
        await p.fermer();
      }
    });
  }

  for (const theme of ['clair', 'sombre'] as Theme[]) {
    test(`${theme} : la bande opaque dès le départ, un fondu de 2 px, le pointillé en encre`, async () => {
      const p = await ouvrir({ ecran: 'moi', moi: MOI_HUIT_SEMAINES }, { theme, variante: 'tous', plusDeContraste: true });
      try {
        const ms = await mesurerMoi(p);
        MOI_HUIT_SEMAINES.curseurs.forEach((c, i) => {
          const m = ms[i] as Mesure;
          if (c.touche) verifierTouche(m, c, theme, true);
          else verifierTrait(m, theme, 'pointille', true);
        });
      } finally {
        await p.fermer();
      }
    });
  }
});

describe('la phrase de la semaine (3.3e) : la palette du soir, sur la lueur', () => {
  for (const taille of ['iphoneSE', 'iphone15'] as Taille[]) {
    test(`${taille} : le départ du soir (0,85), mesuré sur la lueur`, async () => {
      const p = await ouvrir({ ecran: 'revelation_phrase' }, { taille });
      try {
        assert.equal(await p.page.evaluate('document.documentElement.dataset.palette ?? null'), 'soir');
        assert.deepEqual(await verifierEcran(p.page), []);
        const ms = await mesurer(p);
        assert.equal(ms.length, 1);
        assert.equal(ms[0]?.lu.replace(/\u00a0/g, ' '), 'Précaution ou Innovation : encore flou, entre les deux');
        verifierTouche(ms[0] as Mesure, (PHRASE.etapes[0]?.type === 'phrase_semaine' ? PHRASE.etapes[0].curseur : null) ?? assert.fail(), 'soir');
        // Le contraste réel, au plus faible (au milieu de la lueur), écrit au journal du test : la Direction artistique
        // le demande « quand 3.3e sera posé ». 3:1 au moins là aussi.
        const r = await contrasteRendu(p, 0, 12);
        process.stdout.write(`# 3.3e, ${taille} : ${hex(r.bande)} sur ${hex(r.fond)}, ${r.ratio.toFixed(2)}:1\n`);
        assert.ok(r.ratio >= 3, `${hex(r.bande)} sur ${hex(r.fond)} : ${r.ratio.toFixed(2)}:1`);
      } finally {
        await p.fermer();
      }
    });
  }
});
