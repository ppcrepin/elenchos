// Les légendes des captures de l'App Store, posées sur l'image (Front-end, 21 décembre 2026 ; D-075 ; rapport
// docs/etape-6/rapports/captures-legendes.md). Les légendes sont celles de la fiche
// (docs/etape-6/sortie/fiche-app-store-textes.md, partie 2), mot pour mot, avec la typographie française : l'espace fine
// insécable avant « ? », l'apostrophe courbe. L'outil refuse de composer si la fiche a changé sans que LEGENDES suive.
//
// Ce qu'il fait : pour chaque écran brut (<dossier>/ecrans/ecran-<nom>.png, fait par captures-app-store.ts), une page de
// 1290 × 2796 dans Chromium, à l'échelle 1 :
// - le fond de l'écran de l'application (--screen), dans la palette de l'écran montré : le jour (lin) pour Répondre et
//   Deviner, le soir (brou) pour la révélation et les titres du dimanche (D-012, D-014 : la révélation passe toujours
//   en palette du soir) ;
// - en haut, la légende : la ligne forte en Alegreya gras (--ft, --ink), la ligne plus petite en Alegreya Sans (--fb,
//   --muted), comme les titres et les petites lignes de l'application ;
// - dessous, l'écran brut, centré, aux coins arrondis, avec le filet (--line) et l'ombre douce (--shadow) des cartes de
//   l'application ; ni cadre d'appareil ni marque d'Apple (règles de la fiche de l'App Store).
// L'écran brut est pris en 414 × 736 points, la taille de l'iPhone 8 Plus, en 3× (`FORMAT`) : moins de vide, un texte
// plus grand d'un quart sur la planche (Direction artistique, 26 décembre 2026 :
// docs/etape-6/rapports/captures-jeu-complet-da.md, partie 3). Si un écran déborde à cette taille, toute la série
// revient au format d'avant (`FORMATS['iphone-6-7']`), jamais une seule image : un seul format vaut pour la série.
// Les couleurs et les polices ne sont pas recopiées ici : la page charge public/style.css et public/polices/, ceux de
// l'application. Rien d'autre n'est servi, et aucune requête ne sort.
//
// Usage (machine de l'équipe : PLAYWRIGHT_BROWSERS_PATH=/opt/pw-browsers), lancé dans jeu/ :
//   node outils/legendes-app-store.ts <dossier des captures>
// captures-app-store.ts l'appelle de lui-même après avoir pris les écrans. Seul, il recompose les légendes sans
// reprendre les écrans (après un changement de légende, par exemple).

import { existsSync, readFileSync } from 'node:fs';
import { extname, join, normalize, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright-core';

const RACINE_PAGE = join(import.meta.dirname, '..', 'public');
export const FICHE = join(import.meta.dirname, '..', '..', 'docs', 'etape-6', 'sortie', 'fiche-app-store-textes.md');
export const SOUS_DOSSIER_ECRANS = 'ecrans';
const ADRESSE = 'http://localhost:8097';

export type Legende = { nom: string; palette: 'jour' | 'soir'; forte: string; petite: string | null };

// Dans l'ordre des captures, qui raconte une journée (fiche, partie 2). La capture 3 n'a pas de ligne plus petite tant
// que l'écran ne montre ni le vote ni l'auteur.
export const LEGENDES: readonly Legende[] = [
  { nom: '1-question-du-jour', palette: 'jour', forte: 'Chaque jour, une vraie proposition politique.', petite: 'Tu donnes ton avis.' },
  { nom: '2-deviner', palette: 'jour', forte: 'Qui, dans ton\u00A0cercle, a pensé ça\u202F?', petite: 'Le lendemain, tu devines.' },
  { nom: '3-revelation-18h', palette: 'soir', forte: 'À 18h, le cercle découvre qui avait dit quoi.', petite: null },
  { nom: '4-titres-du-dimanche', palette: 'soir', forte: 'Entre proches, de 3 à 10.', petite: 'Le dimanche, les titres de la semaine.' },
];

/** La typographie française d'une ligne : apostrophe courbe, espace fine insécable avant « ? », « ! » et « ; »,
 *  espace insécable avant « : ». */
export function typographier(ligne: string): string {
  return ligne.trim().replace(/'/g, '’').replace(/[ \u00A0\u202F]+([?!;])/g, '\u202F$1').replace(/[ \u00A0\u202F]+:/g, '\u00A0:');
}

/** Les légendes telles que la fiche les écrit (tableau de la partie 2), typographiées. Une cellule qui commence par
 *  « aucune » veut dire : pas de ligne plus petite. */
export function legendesDeLaFiche(md: string): Map<string, { forte: string; petite: string | null }> {
  const sortie = new Map<string, { forte: string; petite: string | null }>();
  for (const l of md.split('\n')) {
    const m = /^\|\s*`(\d-[a-z0-9-]+)`[^|]*\|([^|]*)\|([^|]*)\|\s*$/.exec(l);
    if (!m) continue;
    const petite = m[3]!.trim();
    sortie.set(m[1]!, { forte: typographier(m[2]!), petite: /^aucune\b/i.test(petite) ? null : typographier(petite) });
  }
  return sortie;
}

/** Les écarts entre LEGENDES et la fiche ; vide si tout concorde. */
export function ecartsAvecLaFiche(md: string): string[] {
  const fiche = legendesDeLaFiche(md);
  const ecarts: string[] = [];
  for (const l of LEGENDES) {
    const f = fiche.get(l.nom);
    if (!f) { ecarts.push(`${l.nom} : absente du tableau de la fiche`); continue; }
    if (f.forte !== l.forte) ecarts.push(`${l.nom} : ligne forte « ${f.forte} » dans la fiche, « ${l.forte} » ici`);
    if (f.petite !== l.petite) ecarts.push(`${l.nom} : ligne plus petite « ${f.petite ?? 'aucune'} » dans la fiche, « ${l.petite ?? 'aucune'} » ici`);
  }
  for (const nom of fiche.keys()) if (!LEGENDES.some((l) => l.nom === nom)) ecarts.push(`${nom} : dans la fiche, pas ici`);
  return ecarts;
}

/** Les deux formats de la série : la taille de l'écran brut, en points, la marge de l'écran sur la planche, et le haut
 *  de la légende. 'iphone-8-plus' : celui de la Direction artistique (captures-jeu-complet-da.md, partie 3).
 *  'iphone-6-7' : celui du 21 décembre 2026, l'écran entier de la planche, à reprendre pour toute la série si un écran
 *  déborde en 414 × 736. */
export const FORMATS = {
  'iphone-8-plus': { ecran: { largeur: 414, hauteur: 736 }, marge: 72, legendeHaut: 160 },
  'iphone-6-7': { ecran: { largeur: 430, hauteur: 932 }, marge: 168, legendeHaut: 132 },
} as const;
/** Le format de toute la série : les écrans bruts (captures-app-store.ts) et la planche (ici). */
export const FORMAT: (typeof FORMATS)[keyof typeof FORMATS] = FORMATS['iphone-8-plus'];
/** La densité de l'écran brut : 3 pixels par point, celle des iPhone. */
export const DENSITE = 3;
/** La taille de l'écran brut, en pixels. */
export const ECRAN_BRUT = { largeur: FORMAT.ecran.largeur * DENSITE, hauteur: FORMAT.ecran.hauteur * DENSITE };

// La planche : 1290 × 2796, le format d'Apple. L'écran garde les proportions de l'écran brut ; ses marges de côté et du
// bas sont égales. La légende a le haut de la planche jusqu'à ECART au-dessus de l'écran. En 'iphone-8-plus' : l'écran
// fait 1146 × 2037 et commence à 687 px.
export const PLANCHE = { largeur: 1290, hauteur: 2796 };
const MARGE_ECRAN = FORMAT.marge;
const ECRAN_LARGEUR = PLANCHE.largeur - 2 * MARGE_ECRAN;
const ECRAN_HAUTEUR = Math.round((ECRAN_LARGEUR * FORMAT.ecran.hauteur) / FORMAT.ecran.largeur);
const ECRAN_HAUT = PLANCHE.hauteur - MARGE_ECRAN - ECRAN_HAUTEUR;
const LEGENDE_HAUT = FORMAT.legendeHaut;
const LEGENDE_MARGE = 96;
const ECART = 72;
// Les pixels de planche par point de l'écran (2,768 en 'iphone-8-plus') : le rayon, le filet et l'ombre restent en
// points, ceux des cartes de l'application.
const ECHELLE = ECRAN_LARGEUR / FORMAT.ecran.largeur;

/** La taille d'une image PNG, lue dans son en-tête (IHDR). */
export function tailleDuPng(octets: Buffer): { largeur: number; hauteur: number } {
  if (octets.subarray(12, 16).toString('latin1') !== 'IHDR') throw new Error('pas une image PNG');
  return { largeur: octets.readUInt32BE(16), hauteur: octets.readUInt32BE(20) };
}

const html = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

function page(l: Legende): string {
  const px = (pt: number) => `${Math.round(pt * ECHELLE * 10) / 10}px`;
  return `<!doctype html>
<html lang="fr"${l.palette === 'soir' ? ' data-palette="soir"' : ''}>
<head>
<meta charset="utf-8">
<link rel="stylesheet" href="/style.css">
<style>
  html, body { width: ${PLANCHE.largeur}px; height: ${PLANCHE.hauteur}px; overflow: hidden; }
  .leg-legende { position: absolute; top: ${LEGENDE_HAUT}px; left: ${LEGENDE_MARGE}px; right: ${LEGENDE_MARGE}px; text-align: center; }
  .leg-forte { margin: 0; font-family: var(--ft); font-weight: 700; font-size: 104px; line-height: 1.1; color: var(--ink); text-wrap: balance; }
  .leg-petite { margin: 30px 0 0; font-family: var(--fb); font-weight: 400; font-size: 62px; line-height: 1.3; color: var(--muted); text-wrap: balance; }
  /* L'écran : les coins d'un écran de téléphone sans son cadre, le filet et l'ombre des cartes (.box, .guess). */
  .leg-ecran { position: absolute; left: ${MARGE_ECRAN}px; top: ${ECRAN_HAUT}px; width: ${ECRAN_LARGEUR}px; height: ${ECRAN_HAUTEUR}px;
    border-radius: ${px(36)}; overflow: hidden; background: var(--screen);
    box-shadow: 0 0 0 ${px(1)} var(--line), 0 ${px(1)} ${px(2)} var(--shadow), 0 ${px(6)} ${px(16)} var(--shadow); }
  .leg-ecran img { display: block; width: 100%; height: 100%; }
</style>
</head>
<body>
  <div class="leg-legende">
    <p class="leg-forte">${html(l.forte)}</p>${l.petite ? `\n    <p class="leg-petite">${html(l.petite)}</p>` : ''}
  </div>
  <div class="leg-ecran"><img src="/ecran.png" alt=""></div>
</body>
</html>`;
}

const TYPES: Record<string, string> = { '.css': 'text/css; charset=utf-8', '.woff2': 'font/woff2' };

/** Compose les quatre captures légendées dans <dossier>, à partir des écrans bruts de <dossier>/ecrans/. */
export async function composerLesCaptures(dossier: string): Promise<void> {
  const ecarts = existsSync(FICHE) ? ecartsAvecLaFiche(readFileSync(FICHE, 'utf8')) : [`fiche introuvable (${FICHE})`];
  if (ecarts.length > 0) throw new Error(`légendes : la fiche et l'outil ne concordent pas : ${ecarts.join(' ; ')}`);
  await composer(dossier, LEGENDES);
}

/** Pose chaque légende donnée sur son écran brut (<dossier>/ecrans/ecran-<nom>.png) et écrit <dossier>/<nom>.png. Les
 *  quatre captures passent par `composerLesCaptures`, qui vérifie d'abord la fiche ; les captures en option de
 *  captures-app-store.ts viennent ici directement, avec une légende de la fiche. */
export async function composer(dossier: string, legendes: readonly Legende[]): Promise<void> {
  const navigateur = await chromium.launch({ args: ['--font-render-hinting=none'] });
  try {
    for (const l of legendes) {
      const brut = join(dossier, SOUS_DOSSIER_ECRANS, `ecran-${l.nom}.png`);
      if (!existsSync(brut)) throw new Error(`${l.nom} : écran brut absent (${brut}) ; le refaire avec captures-app-store.ts`);
      const octets = readFileSync(brut);
      const t = tailleDuPng(octets);
      if (t.largeur !== ECRAN_BRUT.largeur || t.hauteur !== ECRAN_BRUT.hauteur) {
        throw new Error(`${l.nom} : écran brut de ${t.largeur} × ${t.hauteur}, pas ${ECRAN_BRUT.largeur} × ${ECRAN_BRUT.hauteur} (FORMAT) ; le refaire avec captures-app-store.ts`);
      }
      const contexte = await navigateur.newContext({
        viewport: { width: PLANCHE.largeur, height: PLANCHE.hauteur }, deviceScaleFactor: 1, colorScheme: 'light', locale: 'fr-FR', serviceWorkers: 'block',
      });
      try {
        const refusees: string[] = [];
        await contexte.route('**/*', async (route) => {
          const u = new URL(route.request().url());
          if (u.origin !== ADRESSE) { refusees.push(u.origin); return route.abort('blockedbyclient'); }
          if (u.pathname === '/') return route.fulfill({ status: 200, headers: { 'content-type': 'text/html; charset=utf-8' }, body: page(l) });
          if (u.pathname === '/ecran.png') return route.fulfill({ status: 200, headers: { 'content-type': 'image/png' }, body: octets });
          // De l'application, seulement sa feuille de style et ses polices.
          const relatif = normalize(decodeURIComponent(u.pathname)).replace(/^[/\\]+/, '');
          const permis = relatif === 'style.css' || (relatif.startsWith(`polices${sep}`) && extname(relatif) === '.woff2' && !relatif.includes('..'));
          if (!permis) { refusees.push(u.pathname); return route.fulfill({ status: 404, body: '' }); }
          return route.fulfill({ status: 200, headers: { 'content-type': TYPES[extname(relatif)]! }, body: readFileSync(join(RACINE_PAGE, relatif)) });
        });
        const p = await contexte.newPage();
        await p.goto(`${ADRESSE}/`);
        const mesure = await p.evaluate(`(async () => {
          await document.fonts.ready;
          await document.querySelector('.leg-ecran img').decode();
          const polices = [...document.fonts].filter((f) => f.status === 'loaded').map((f) => f.family.replace(/"/g, '') + ' ' + f.weight);
          const lignes = (el) => el ? Math.round(el.getBoundingClientRect().height / parseFloat(getComputedStyle(el).lineHeight)) : 0;
          const deborde = (el) => el ? el.scrollWidth > el.clientWidth : false;
          const forte = document.querySelector('.leg-forte');
          const petite = document.querySelector('.leg-petite');
          return {
            polices, lignesForte: lignes(forte), lignesPetite: lignes(petite), deborde: deborde(forte) || deborde(petite),
            basLegende: document.querySelector('.leg-legende').getBoundingClientRect().bottom,
            hautEcran: document.querySelector('.leg-ecran').getBoundingClientRect().top,
          };
        })()`) as { polices: string[]; lignesForte: number; lignesPetite: number; deborde: boolean; basLegende: number; hautEcran: number };
        const problemes: string[] = [];
        if (!mesure.polices.includes('Alegreya 700')) problemes.push('Alegreya gras non chargée');
        if (l.petite && !mesure.polices.includes('Alegreya Sans 400')) problemes.push('Alegreya Sans non chargée');
        if (mesure.lignesForte > 2) problemes.push(`ligne forte sur ${mesure.lignesForte} lignes (2 au plus)`);
        if (mesure.lignesPetite > 1) problemes.push(`ligne plus petite sur ${mesure.lignesPetite} lignes (1 au plus)`);
        if (mesure.deborde) problemes.push('la légende déborde sur les côtés');
        if (mesure.basLegende > mesure.hautEcran - ECART) problemes.push(`la légende descend jusqu'à ${Math.ceil(mesure.basLegende)} px, l'écran commence à ${Math.floor(mesure.hautEcran)} px`);
        if (refusees.length > 0) problemes.push(`demandes refusées : ${refusees.join(', ')}`);
        if (problemes.length > 0) throw new Error(`${l.nom} : ${problemes.join(' ; ')}`);
        // Chromium écrit un PNG en RVB, sans couche de transparence, quand le fond de la page est opaque (vérifié par
        // le rapport, avec PIL).
        await p.screenshot({ path: join(dossier, `${l.nom}.png`), fullPage: false });
        process.stdout.write(`${l.nom} : légendée (ligne forte sur ${mesure.lignesForte} ligne${mesure.lignesForte > 1 ? 's' : ''})\n`);
      } finally {
        await contexte.close();
      }
    }
  } finally {
    await navigateur.close();
  }
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  await composerLesCaptures(resolve(process.argv[2] ?? 'captures'));
}
