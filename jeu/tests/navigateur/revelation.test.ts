// La révélation de 18h, les titres du dimanche et la fiche d'un texte (travail 2-7 ; public/ecrans/revelation.js), dans
// Chromium, avec un répondeur à la place du serveur :
// - à la première ouverture après 18h (`revelationAOuvrir`), la révélation s'ouvre d'elle-même, en palette du soir, et
//   se lit d'un bout à l'autre, aux deux tailles et dans les trois palettes, chaque écran passant les vérifications
//   communes (rien ne déborde, le geste principal se voit, 44 px, un nom pour chaque bouton, aucun « % ») ;
// - la carte s'ouvre fermée et se retourne d'un toucher (E10) ; « Suivant » sur une carte fermée la retourne d'abord ;
//   le jumeau (D-024), « Sa raison » (R5), les points du jour et de la semaine, la carte d'un membre parti (D-067) ;
// - l'avis de chaque cercle : la barre en cinq nuances, sans chiffre, le milieu écrit, ce que VoiceOver en lit (D-130 ;
//   la barre en détail : avis-du-cercle.test.ts) ;
//   à deux cercles, un écran par cercle, le vote en tête de chacun (D-112 ; maquette UX/DA, aujourdhui-revu-ux-da-2.md) ;
// - « vu », chaque étape signalée, puis « fin » (E3) ; la croix et « Jouer » ramènent à Aujourd'hui ; « Finir la
//   révélation › » reprend à la dernière étape vue, « Revoir la révélation › » au début ;
// - la fiche d'un texte (5.4), avant et après 18h, ouverte depuis la surprise de la semaine et depuis la fin ;
// - rien ne part ailleurs que vers le serveur ; aucune erreur dans la page.

import assert from 'node:assert/strict';
import { after, describe, test } from 'node:test';
import type { Page } from 'playwright-core';
import type { Aujourdhui, CarteRevelee, Etat, EtapeRevelation, Fiche, Revelation, Visage } from '../../src/contrat.ts';
import { typographier } from '../../src/serveur/phrases.ts';
import { attendreEcran, enveloppe, erreur, fermerLesNavigateurs, ouvrirPage, verifierEcran, type Demande, type Taille, type Theme } from './harnais.ts';

after(fermerLesNavigateurs);

const etat = (revelationAOuvrir: boolean): Etat => ({
  session: 'compte', parcours: { etape: 'jeu' }, accordAJour: true, revelationAOuvrir, annonces: [], defi: null,
  voies: { apple: true, google: false, email: false }, message: { disponible: true },
});
const FAMILLE = { id: 'c-famille', nom: 'Famille' };
const AMIS = { id: 'c-amis', nom: 'Amis' };
const v = (id: string, pseudo: string, rond: string): Visage => ({ id, pseudo, rond });
const THOMAS = v('m-thomas', 'Thomas', 'T');
const HUGO = v('m-hugo', 'Hugo', 'H');
const PAUL = v('m-paul', 'Paul', 'P');
const INES = v('m-ines', 'Inès', 'I');
const R = (rang: 1 | 2 | 3 | 4) => ({ rang, texte: ['Aucun enfant ne devrait sauter le déjeuner.', 'Ça coûte trop cher.', 'Les familles aisées n’en ont pas besoin.', 'C’est aux communes de décider.'][rang - 1] as string });
const TEXTE = { id: 'T04', titre: 'Cantine gratuite en primaire' };
/** Le jour révélé (`Revelation.jour`), que l'application renvoie avec chaque étape vue. */
const JOUR = '2026-12-15';

const carte = (o: Partial<CarteRevelee>): CarteRevelee => ({ position: 2, raison: R(2), pari: null, auteur: HUGO, verdict: 'faux', saRaison: null, ...o });
const attribution = (id: string, cercle: typeof FAMILLE, rang: number, total: number, c: CarteRevelee, points: [number, number] | null = null): EtapeRevelation =>
  ({ id, type: 'attribution', cercle, rang, total, carte: c, points: points === null ? null : { aujourdhui: points[0], semaine: points[1] } });

const ETAPES: EtapeRevelation[] = [
  attribution('a-1', FAMILLE, 1, 3, carte({ pari: { visage: PAUL, pourquoi: null }, auteur: HUGO, verdict: 'faux' })),
  attribution('a-2', FAMILLE, 2, 3, carte({ position: 5, raison: 'cachee', pari: { visage: THOMAS, pourquoi: R(1) }, auteur: THOMAS, verdict: 'juste_et_raison' })),
  attribution('a-3', FAMILLE, 3, 3, carte({ position: 3, raison: R(3), pari: null, auteur: INES, verdict: 'passe' }), [1, 4]),
  attribution('a-4', AMIS, 1, 1, carte({ position: 4, raison: 'cachee', pari: { visage: PAUL, pourquoi: R(4) }, auteur: HUGO, verdict: 'jumeau', saRaison: R(1) }), [1, 1]),
  {
    id: 'vote', type: 'vote', vote: { titre: 'Texte rejeté.', ligne: typographier('Le 9 octobre 2024, à l’Assemblée nationale. Le Sénat devait encore voter.') },
    avis: [
      { cercle: FAMILLE, avis: { ligne: typographier("Ton cercle, lui, l'aurait adopté."), comptes: [0, 1, 0, 3, 1], milieu: [4] } },
      { cercle: AMIS, avis: { ligne: typographier('Ton cercle, lui, était partagé.'), comptes: [0, 1, 1, 1, 0], milieu: [3] } },
    ],
  },
  { id: 'auteurs', type: 'auteurs', auteurTexte: typographier('Proposé par Karim Benali, député, Groupe Exemple.'),
    taRaison: typographier("Ta raison, « Aucun enfant ne devrait sauter le déjeuner », était l'argument de Nadia Ferrand, députée, Groupe Exemple.") },
  { id: 't-devin', type: 'titre', cercle: FAMILLE, titre: 'devin', titulaires: [INES] },
  { id: 't-fidele', type: 'titre', cercle: FAMILLE, titre: 'fidele', titulaires: [THOMAS, INES] },
  { id: 's-famille', type: 'surprise_semaine', cercle: FAMILLE, texte: { id: 'T02', titre: 'Éoliennes en mer près des côtes' } },
];
const REVELATION: Revelation = { texte: TEXTE, etapes: ETAPES, reprise: null, jour: JOUR };
/** Les écrans : le vote à deux cercles en prend deux (D-112). */
const ECRANS: EtapeRevelation[] = ETAPES.flatMap((e): EtapeRevelation[] => (e.type === 'vote' ? e.avis.map(() => e) : [e]));
const LIGNES = ['Le repas de midi serait gratuit dans toutes les écoles primaires.', 'L’État rembourserait les communes.', 'Objectif : qu’aucun enfant ne saute le déjeuner.'] as const;
const FICHE_APRES: Fiche = {
  id: 'T04', titre: TEXTE.titre, lignes: LIGNES, taReponse: { position: 4, raison: R(1) },
  revelation: {
    faite: true, quand: 'révélé jeudi', vote: { titre: 'Texte rejeté.', ligne: typographier('Le 9 octobre 2024, à l’Assemblée nationale. Le Sénat devait encore voter.') },
    auteurTexte: typographier('Proposé par Karim Benali, député, Groupe Exemple.'),
    raisons: [1, 2, 3, 4].map((k) => ({ texte: R(k as 1).texte, depute: `Député ${k}, Groupe Exemple` })),
    lienScrutin: 'https://www.assemblee-nationale.fr/dyn/99/scrutins/104', erratum: typographier('Corrigé le 12 novembre : le vote a eu lieu le 3 juin, pas le 3 mai.'),
  },
};
const FICHE_AVANT: Fiche = { id: 'T09', titre: 'Un texte d’hier', lignes: LIGNES, taReponse: null,
  revelation: { faite: false, quand: typographier('Le vote et les auteurs : vendredi à 18h') } };

const aujourdhui = (revoirRevelation: Aujourdhui['revoirRevelation']): Aujourdhui => ({
  jour: 'jeudi', repere: { deviner: 'fait', repondre: 'fait', cercles: [] }, bandeau: null, arrivee: null, revoirRevelation,
  etape: { type: 'en_attendant', phraseDuJour: 'Aujourd’hui, tu as fait passer la sécurité avant la liberté.', compteARebours: 'revelation', dejaJoue: [] },
});

/** Un serveur joué par le test : la révélation à ouvrir, « vu », la reprise, la fiche. */
function serveur(o: { revelation?: Revelation | 'rien'; aOuvrir?: boolean } = {}) {
  const recus: { route: string; corps: unknown }[] = [];
  let aOuvrir = o.aOuvrir ?? true;
  let reprise: string | null = null;
  const rev = o.revelation ?? REVELATION;
  const repondre = (d: Demande) => {
    recus.push({ route: d.route, corps: d.corps });
    const c = (d.corps ?? {}) as Record<string, any>;
    switch (d.route) {
      case 'GET /api/etat': return enveloppe(etat(aOuvrir));
      case 'GET /api/aujourdhui': return enveloppe(aujourdhui(rev === 'rien' ? null : reprise === 'fin' ? 'revoir' : 'finir'));
      case 'GET /api/revelation': return rev === 'rien' ? erreur('rien_a_reveler', 409) : enveloppe({ ...rev, reprise: reprise === 'fin' ? null : reprise });
      case 'POST /api/vu': aOuvrir = false; return enveloppe({ note: true });
      case 'POST /api/revelation/etape': reprise = c.etape; return enveloppe({ note: true });
      case 'POST /api/fiche': return enveloppe(c.texte === 'T09' ? FICHE_AVANT : { ...FICHE_APRES, id: c.texte });
      default: return erreur('introuvable', 404);
    }
  };
  return { repondre, recus, corpsDe: (route: string) => recus.filter((x) => x.route === route).map((x) => x.corps), routes: () => recus.map((x) => x.route) };
}

const texte = async (page: Page) => (await page.locator('#application').innerText()).replace(/\s+/g, ' ');
/** Le texte tel qu'il est écrit, sans les capitales du style (les étiquettes), caché compris. */
const contenu = async (page: Page) => ((await page.locator('#application').textContent()) ?? '').replace(/\s+/g, ' ');
/** Les repères en tête d'écran, espaces insécables (`remplir`, avant « · ») lus comme des espaces. */
const etiquettes = async (page: Page) => (await page.locator('.corps > .label').allTextContents()).map((t) => t.replace(/\s+/g, ' '));
const palette = (page: Page) => page.evaluate('document.documentElement.dataset.palette ?? null') as Promise<string | null>;
async function attendre(condition: () => Promise<boolean>, delaiMs = 5000): Promise<void> {
  const fin = Date.now() + delaiMs;
  while (!(await condition())) {
    if (Date.now() > fin) throw new Error('condition jamais remplie');
    await new Promise((r) => setTimeout(r, 50));
  }
}
const suivant = (page: Page) => page.getByRole('button', { name: 'Suivant' }).click();
const ecranVu = async (page: Page) => page.locator('section.ecran').getAttribute('data-ecran');

describe('la révélation de 18h (2.7a à 2.7f, 3.3a à 3.3d)', () => {
  for (const taille of ['iphone15', 'iphoneSE'] as Taille[]) {
    for (const theme of ['clair', 'sombre', 'soir'] as Theme[]) {
      test(`${taille}, ${theme} : elle s’ouvre d’elle-même, en palette du soir, et se lit d’un bout à l’autre`, async () => {
        const srv = serveur();
        const o = await ouvrirPage({ taille, theme, pont: { jeton: 'j'.repeat(43) }, api: srv.repondre });
        try {
          await attendreEcran(o.page, 'revelation_attribution');
          assert.equal(await palette(o.page), 'soir');
          for (let i = 0; i < ECRANS.length; i++) {
            await attendre(async () => (await o.page.locator('.dots i').nth(i).getAttribute('class')) === 'on');
            assert.deepEqual(await verifierEcran(o.page), [], `${ECRANS[i]?.id}`);
            if (ECRANS[i]?.type === 'attribution') {
              await o.page.locator('.rond-recto').click();
              await attendre(async () => (await o.page.locator('.rond.retourne').count()) === 1);
              assert.deepEqual(await verifierEcran(o.page), [], `${ECRANS[i]?.id}, retournée`);
            }
            await suivant(o.page);
          }
          await attendreEcran(o.page, 'revelation_fin');
          assert.deepEqual(await verifierEcran(o.page), []);
          await o.page.getByRole('button', { name: 'Jouer' }).click();
          await attendreEcran(o.page, 'en_attendant');
          // La palette du soir s'ôte en sortant. (En palette du soir, le harnais la pose lui-même, parfois après la révélation.)
          if (theme !== 'soir') assert.equal(await palette(o.page), null);
          assert.deepEqual(o.refusees, []);
          assert.deepEqual(o.erreurs, []);
        } finally {
          await o.fermer();
        }
      });
    }
  }

  test('les cartes : fermées, puis retournées ; le pari, le jumeau, « Sa raison », les points ; « vu » et chaque étape signalés', async () => {
    const srv = serveur();
    const o = await ouvrirPage({ taille: 'iphone15', pont: { jeton: 'j'.repeat(43) }, api: srv.repondre });
    try {
      await attendreEcran(o.page, 'revelation_attribution');
      await attendre(async () => srv.corpsDe('POST /api/revelation/etape').length === 1);
      assert.deepEqual(srv.corpsDe('POST /api/vu'), [{ objet: 'revelation', cercle: null }]);
      let tout = await texte(o.page);
      for (const mot of ['Famille · Cantine gratuite en primaire', 'Défavorable · « Ça coûte trop cher. »', 'Ton pari : Paul.']) assert.ok(tout.includes(mot), `${mot} dans « ${tout} »`);
      // Fermée : rien de ce qu'elle cache ne se lit, ni ne se voit.
      for (const mot of ['C’était', 'Ça alors', 'Tu connais']) assert.ok(!tout.includes(mot), mot);
      // « Suivant » sur une carte fermée la retourne d'abord.
      await suivant(o.page);
      await attendre(async () => (await texte(o.page)).includes('C’était Hugo.'));
      tout = await texte(o.page);
      assert.ok(tout.includes('Ça alors !'));
      assert.equal(await o.page.locator('.rond-verso').innerText(), 'H');
      // Le focus va à ce que la carte révèle (VoiceOver le lit).
      assert.equal(await o.page.evaluate('document.activeElement?.textContent'), 'C’était Hugo.');
      await suivant(o.page);
      await attendre(async () => srv.corpsDe('POST /api/revelation/etape').length === 2);
      tout = await texte(o.page);
      assert.ok(tout.includes('Très favorable · raison cachée'), tout);
      assert.ok(tout.includes('Ton pari : Thomas, parce que « Aucun enfant ne devrait sauter le déjeuner ».'), tout);
      await o.page.locator('.rond-recto').click();
      await attendre(async () => (await texte(o.page)).includes('Tu connais ton monde, et ses raisons.'));
      assert.ok(!(await texte(o.page)).includes('Sa raison'), 'la raison trouvée ne se redit pas (R5)');
      await suivant(o.page);
      await suivant(o.page);
      await attendre(async () => (await texte(o.page)).includes('C’était Inès.'));
      tout = await texte(o.page);
      assert.ok(tout.includes('Tu avais passé.') && tout.includes('1 point aujourd’hui · 4 cette semaine'), tout);
      // « Amis » : le jumeau (D-024), et sa raison.
      await suivant(o.page);
      await o.page.locator('.rond-recto').click();
      await attendre(async () => (await texte(o.page)).includes('Paul avait répondu la même chose.'));
      tout = await texte(o.page);
      for (const mot of ['Amis · Cantine gratuite en primaire', 'Tu connais ton monde.', 'C’était Hugo.', 'Sa raison : « Aucun enfant ne devrait sauter le déjeuner. »',
        '1 point aujourd’hui · 1 cette semaine']) assert.ok(tout.includes(mot), `${mot} dans « ${tout} »`);
      assert.deepEqual(srv.corpsDe('POST /api/revelation/etape'), ['a-1', 'a-2', 'a-3', 'a-4'].map((etape) => ({ etape, jour: JOUR })));
      assert.deepEqual(o.erreurs, []);
    } finally {
      await o.fermer();
    }
  });

  test('le vote et l’avis de chaque cercle : la barre sans chiffre, le milieu écrit, ce que lit VoiceOver ; les auteurs ; les titres', async () => {
    const srv = serveur({ revelation: { ...REVELATION, reprise: null } });
    const o = await ouvrirPage({ taille: 'iphoneSE', pont: { jeton: 'j'.repeat(43) }, api: srv.repondre });
    try {
      await attendreEcran(o.page, 'revelation_attribution');
      for (let i = 0; i < 4; i++) { await suivant(o.page); await suivant(o.page); }
      await attendreEcran(o.page, 'revelation_vote');
      let tout = await texte(o.page);
      for (const mot of ['Et en vrai ?', 'Texte rejeté.', 'Le 9 octobre 2024, à l’Assemblée nationale. Le Sénat devait encore voter.', 'Ton cercle, lui, l’aurait adopté.',
        'le milieu du cercle']) assert.ok(tout.includes(mot), `${mot} dans « ${tout} »`);
      // Un graphique par cercle, nommé, dans l'ordre d'entrée, un écran chacun, le vote en tête de chacun (D-112 ;
      // l'étiquette s'écrit en capitales par le style).
      assert.deepEqual(await etiquettes(o.page), ['Famille · cercle 1 sur 2']);
      const graphe = o.page.locator('.avis');
      assert.equal(await graphe.count(), 1);
      const lu = async () => (await graphe.getAttribute('aria-label'))?.replace(/\s+/g, ' ');
      assert.equal(await lu(), 'Au milieu du cercle : Favorable. Le plus souvent : Favorable ; puis Défavorable et Très favorable, à égalité. Aucune réponse : Très défavorable, Neutre.');
      // Un morceau par réponse donnée, dans l'ordre, sa longueur selon le nombre de proches ; aucun chiffre ; le nom sous
      // le trait (D-130 point 1 ; la barre elle-même : avis-du-cercle.test.ts).
      const parts = await graphe.locator('.avis-barre').evaluate((b) => {
        const l = b.getBoundingClientRect().width;
        // la part de chaque morceau, sa fente comprise (1 px de chaque côté intérieur), en cinquièmes
        return [...b.querySelectorAll('.avis-morceau')].map((e) => [e.getAttribute('data-position'),
          Math.round(((e.getBoundingClientRect().width + (e.previousElementSibling ? 1 : 0) + (e.nextElementSibling?.classList.contains('avis-morceau') ? 1 : 0)) / l) * 5 * 100) / 100]);
      });
      assert.deepEqual(parts, [['2', 1], ['4', 3], ['5', 1]]);
      assert.ok(!/\d/.test(await graphe.innerText()));
      assert.equal((await graphe.locator('.avis-nom').innerText()).trim(), 'Favorable');
      assert.deepEqual(await verifierEcran(o.page), []);
      await suivant(o.page);
      await attendre(async () => ((await etiquettes(o.page)).join('')) === 'Amis · cercle 2 sur 2');
      tout = await texte(o.page);
      for (const mot of ['Et en vrai ?', 'Texte rejeté.', 'Ton cercle, lui, était partagé.']) assert.ok(tout.includes(mot), `${mot} dans « ${tout} »`);
      assert.ok(!tout.includes('l’aurait adopté'), tout);
      assert.equal(await graphe.count(), 1);
      // Toutes à parts égales : « À parts égales : … », dans l'ordre de la barre (la lettre d'UX ; D-130 point 5).
      assert.equal(await lu(), 'Au milieu du cercle : Neutre. À parts égales : Défavorable, Neutre et Favorable. Aucune réponse : Très défavorable, Très favorable.');
      assert.deepEqual(await verifierEcran(o.page), []);
      await suivant(o.page);
      await attendreEcran(o.page, 'revelation_auteurs');
      assert.ok((await texte(o.page)).includes('Ta raison, « Aucun enfant ne devrait sauter le déjeuner », était l’argument de Nadia Ferrand'));
      await suivant(o.page);
      await attendreEcran(o.page, 'revelation_titre');
      let t = await contenu(o.page);
      assert.ok(t.includes('Les titres de la semaine · Famille') && t.includes('Le Devin : Inès') && t.includes('a le mieux deviné les autres cette semaine'), t);
      await suivant(o.page);
      await attendre(async () => (await texte(o.page)).includes('Le Fidèle : Thomas et Inès'));
      assert.ok((await texte(o.page)).includes('ont répondu à chaque texte cette semaine'));
      await suivant(o.page);
      await attendreEcran(o.page, 'revelation_surprise');
      t = await contenu(o.page);
      assert.ok(t.includes('La surprise de la semaine · Famille') && t.includes('Éoliennes en mer près des côtes') && t.includes('le texte qui a le plus trompé le cercle'), t);
      // « Voir le texte » : la fiche (5.4), hors de la palette du soir ; « ← Retour » ramène à la surprise.
      await o.page.getByRole('button', { name: 'Voir le texte' }).click();
      await attendreEcran(o.page, 'fiche');
      await attendre(async () => (await contenu(o.page)).includes('Les quatre raisons'));
      assert.deepEqual(srv.corpsDe('POST /api/fiche'), [{ texte: 'T02' }]);
      assert.equal(await palette(o.page), null);
      assert.deepEqual(await verifierEcran(o.page), []);
      await o.page.getByRole('button', { name: '← Retour' }).click();
      await attendreEcran(o.page, 'revelation_surprise');
      assert.equal(await palette(o.page), 'soir');
      await suivant(o.page);
      await attendreEcran(o.page, 'revelation_fin');
      await attendre(async () => srv.corpsDe('POST /api/revelation/etape').at(-1) !== undefined
        && (srv.corpsDe('POST /api/revelation/etape').at(-1) as { etape: string }).etape === 'fin');
      assert.ok((await texte(o.page)).includes('Et maintenant, la question d’aujourd’hui.'));
      assert.deepEqual(o.refusees, []);
      assert.deepEqual(o.erreurs, []);
    } finally {
      await o.fermer();
    }
  });

  test('la croix ramène à Aujourd’hui ; « Finir la révélation › » reprend à la dernière étape vue ; « Revoir » au début', async () => {
    const srv = serveur();
    const o = await ouvrirPage({ taille: 'iphone15', pont: { jeton: 'j'.repeat(43) }, api: srv.repondre });
    try {
      await attendreEcran(o.page, 'revelation_attribution');
      for (let i = 0; i < 4; i++) { await suivant(o.page); await suivant(o.page); }
      await attendreEcran(o.page, 'revelation_vote');
      await attendre(async () => srv.corpsDe('POST /api/revelation/etape').length === 5);
      await o.page.locator('button.croix').click();
      await attendreEcran(o.page, 'en_attendant');
      assert.equal(await palette(o.page), null);
      // La ligne, en haut d'Aujourd'hui (E3) : elle reprend au vote, la dernière étape vue. Depuis le 24 décembre 2026
      // (lot A), à droite, sur la ligne de l'en-tête : son dernier élément, en tête de l'écran.
      const ligne = o.page.getByRole('button', { name: 'Finir la révélation ›' });
      assert.equal(await ligne.count(), 1);
      assert.equal(await o.page.locator('.corps > *').first().getAttribute('class'), 'hd');
      assert.equal(await o.page.locator('.corps > .hd > :last-child').getAttribute('class'), 'rouvrir');
      assert.deepEqual(await verifierEcran(o.page), []);
      await ligne.click();
      await attendreEcran(o.page, 'revelation_vote');
      assert.equal(await palette(o.page), 'soir');
      // Jusqu'à la fin (le vote à deux cercles prend deux écrans) ; ensuite « Revoir », qui reprend au début.
      for (let i = 0; i < 6; i++) await suivant(o.page);
      await attendreEcran(o.page, 'revelation_fin');
      await o.page.getByRole('button', { name: 'Le texte et ses sources' }).click();
      await attendreEcran(o.page, 'fiche');
      await attendre(async () => (await texte(o.page)).includes('Voir le scrutin sur le site de l’Assemblée'));
      const f = await texte(o.page);
      for (const mot of ['révélé jeudi', 'Résumé et raisons rédigés avec une IA', 'Ta réponse : Favorable · « Aucun enfant ne devrait sauter le déjeuner. »',
        'Vote : Texte rejeté.', 'Proposé par Karim Benali', 'Corrigé le 12 novembre', 'Député 4, Groupe Exemple']) assert.ok(f.includes(mot), `${mot} dans « ${f} »`);
      assert.equal(await o.page.locator('a.btn1').getAttribute('href'), FICHE_APRES.revelation.faite ? FICHE_APRES.revelation.lienScrutin : null);
      assert.equal(await o.page.locator('a.btn1').getAttribute('rel'), 'noopener noreferrer');
      await o.page.getByRole('button', { name: '← Retour' }).click();
      await attendreEcran(o.page, 'revelation_fin');
      await o.page.getByRole('button', { name: 'Jouer' }).click();
      await attendreEcran(o.page, 'en_attendant');
      await o.page.getByRole('button', { name: 'Revoir la révélation ›' }).click();
      await attendreEcran(o.page, 'revelation_attribution');
      assert.ok((await texte(o.page)).includes('Ton pari : Paul.'), 'au début');
      assert.deepEqual(o.refusees, []);
      assert.deepEqual(o.erreurs, []);
    } finally {
      await o.fermer();
    }
  });

  test('un membre parti après 18h (D-067) : ni pari, ni jumeau, le verdict et « C’était … » ; rien à révéler : la fin, puis Aujourd’hui', async () => {
    const parti: Revelation = { texte: TEXTE, reprise: null, jour: JOUR, etapes: [
      attribution('a-1', FAMILLE, 1, 1, carte({ pari: 'parti', auteur: HUGO, verdict: 'juste' }), [1, 2]),
    ] };
    let srv = serveur({ revelation: parti });
    let o = await ouvrirPage({ taille: 'iphone15', pont: { jeton: 'j'.repeat(43) }, api: srv.repondre });
    try {
      await attendreEcran(o.page, 'revelation_attribution');
      assert.ok(!(await texte(o.page)).includes('Ton pari'));
      await o.page.locator('.rond-recto').click();
      await attendre(async () => (await texte(o.page)).includes('C’était Hugo.'));
      const t = await texte(o.page);
      assert.ok(t.includes('Tu connais ton monde.') && !t.includes('avait répondu la même chose') && !t.includes('ancien membre'), t);
    } finally {
      await o.fermer();
    }
    srv = serveur({ revelation: 'rien' });
    o = await ouvrirPage({ taille: 'iphone15', pont: { jeton: 'j'.repeat(43) }, api: srv.repondre });
    try {
      await attendreEcran(o.page, 'revelation_fin');
      assert.equal(await o.page.getByRole('button', { name: 'Le texte et ses sources' }).count(), 0);
      assert.deepEqual(srv.corpsDe('POST /api/vu'), []);
      await o.page.getByRole('button', { name: 'Jouer' }).click();
      await attendre(async () => srv.routes().filter((r) => r === 'GET /api/etat').length >= 2);
      assert.deepEqual(o.erreurs, []);
    } finally {
      await o.fermer();
    }
  });

  test('rouverte à 17h58, au premier plan après 18h : celle d’hier se ferme, celle du jour s’ouvre ; chaque étape part avec son jour', async () => {
    // Revue du lot 3, constat 2. Les heures sont celles du serveur (`horloge`), jamais celles du téléphone.
    const MARDI: Revelation = { ...REVELATION, texte: { id: 'T05', titre: 'Le texte de mardi' }, jour: '2026-12-16' };
    const avant = { instant: '2026-12-16T16:58:00.000Z', bascule: '2026-12-16T17:00:00.000Z' };
    const apres = { instant: '2026-12-16T17:00:30.000Z', bascule: '2026-12-17T17:00:00.000Z' };
    let heure = avant;
    let aOuvrir = true;
    const recus: { route: string; corps: unknown }[] = [];
    const corpsDe = (route: string) => recus.filter((x) => x.route === route).map((x) => x.corps);
    const repondre = (d: Demande) => {
      recus.push({ route: d.route, corps: d.corps });
      switch (d.route) {
        case 'GET /api/etat': return enveloppe(etat(aOuvrir), heure);
        case 'GET /api/aujourdhui': return enveloppe(aujourdhui('finir'), heure);
        case 'GET /api/revelation': return enveloppe(heure === avant ? REVELATION : MARDI, heure);
        case 'POST /api/vu': aOuvrir = false; return enveloppe({ note: true }, heure);
        case 'POST /api/revelation/etape': return enveloppe({ note: true }, heure);
        default: return erreur('introuvable', 404);
      }
    };
    const premierPlan = (page: Page) => page.evaluate(`globalThis.__fauxPont.emettre('App', 'resume', {})`);
    const o = await ouvrirPage({ taille: 'iphone15', pont: { jeton: 'j'.repeat(43) }, api: repondre });
    try {
      await attendreEcran(o.page, 'revelation_attribution');
      await attendre(async () => corpsDe('POST /api/revelation/etape').length === 1);
      // Au premier plan avant 18h : elle reste où elle était.
      const etats = corpsDe('GET /api/etat').length;
      await premierPlan(o.page);
      await attendre(async () => corpsDe('GET /api/etat').length === etats + 1);
      await suivant(o.page);
      await suivant(o.page);
      await attendre(async () => corpsDe('POST /api/revelation/etape').length === 2);
      assert.equal(corpsDe('GET /api/revelation').length, 1);
      // 18h passe : « Suivant » signale encore l'étape de la révélation d'hier, avec son jour.
      heure = apres;
      aOuvrir = true;
      await suivant(o.page);
      await suivant(o.page);
      await attendre(async () => corpsDe('POST /api/revelation/etape').length === 3);
      // Au premier plan, l'état relu dit 18h00:30 : celle d'hier se ferme, celle de mardi s'ouvre, au début.
      await premierPlan(o.page);
      await attendre(async () => (await texte(o.page)).includes('Le texte de mardi'));
      await attendreEcran(o.page, 'revelation_attribution');
      await attendre(async () => corpsDe('POST /api/revelation/etape').length === 4);
      assert.deepEqual(corpsDe('POST /api/revelation/etape'),
        [['a-1', JOUR], ['a-2', JOUR], ['a-3', JOUR], ['a-1', '2026-12-16']].map(([etape, jour]) => ({ etape, jour })));
      assert.equal(corpsDe('GET /api/revelation').length, 2);
      assert.equal(await palette(o.page), 'soir');
      assert.deepEqual(o.refusees, []);
      assert.deepEqual(o.erreurs, []);
    } finally {
      await o.fermer();
    }
  });

  test('la fiche avant 18h : le texte et la réponse, « Le vote et les auteurs : … à 18h », sans lien officiel', async () => {
    const srv = serveur({ revelation: { ...REVELATION, etapes: [{ id: 's-famille', type: 'surprise_semaine', cercle: FAMILLE, texte: { id: 'T09', titre: 'Un texte d’hier' } }] } });
    const o = await ouvrirPage({ taille: 'iphoneSE', pont: { jeton: 'j'.repeat(43) }, api: srv.repondre });
    try {
      await attendreEcran(o.page, 'revelation_surprise');
      await o.page.getByRole('button', { name: 'Voir le texte' }).click();
      await attendre(async () => (await texte(o.page)).includes('Le vote et les auteurs : vendredi à 18h'));
      const t = await texte(o.page);
      for (const mot of ['Vote', 'Proposé', 'scrutin', 'Les quatre raisons', 'Ta réponse']) assert.ok(!t.includes(mot), mot);
      assert.equal(await o.page.locator('a').count(), 0);
      assert.deepEqual(await verifierEcran(o.page), []);
    } finally {
      await o.fermer();
    }
  });
});
