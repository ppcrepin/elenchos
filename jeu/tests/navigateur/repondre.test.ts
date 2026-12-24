// Répondre et l'attente de 18h (travail 2-6 ; public/ecrans/repondre.js), dans Chromium, avec un répondeur à la place
// du serveur : 2.3 puis 2.4 puis 2.5 aux deux tailles et dans les trois palettes ; 1.12 et 5.12 (rien à deviner) ;
// 1.13 (cercle incomplet, « Inviter un proche ») ; le refus après 18h ; la réponse prise en retard ; une réponse qui
// ne part pas (N18), renvoyée une fois au retour du réseau ; le bloc N10 du message de 18h ; un jour sans texte.
// Depuis le 23 décembre 2026 (docs/etape-6/rapports/premier-jour-ux.md, partie 2) : la frise du jour, la phrase de
// 5.12 revenue, « Voir mon portrait › » sur 2.5, la raison d'inviter sur 1.13. Depuis le 24 décembre (lot A ;
// aujourdhui-revu-ux-da.md, partie 1.4) : la carte du soir et sa question, « Hugo et Inès ont déjà joué. », la phrase
// courte du message de 18h ; les variantes, la frise, VoiceOver et l'écran d'un bloc sont dans aujourdhui-attente.test.ts.
// Chaque écran passe les vérifications communes (rien ne déborde, le geste principal se voit, 44 px, un nom pour chaque
// bouton, aucun « % ») ; rien ne part ailleurs que vers le serveur ; le compte à rebours ne lit que l'horloge du
// serveur ; les mots sont ceux de textes/.

import assert from 'node:assert/strict';
import { after, describe, test } from 'node:test';
import type { Aujourdhui, EtapeEnAttendant, EtapeRepondre, Etat, ReponseFaite } from '../../src/contrat.ts';
import {
  attendreEcran, enveloppe, erreur, fermerLesNavigateurs, lireFrise, ouvrirPage, verifierEcran, type Demande, type PageOuverte, type Taille,
  type Theme,
} from './harnais.ts';

after(fermerLesNavigateurs);

const ETAT: Etat = {
  session: 'compte', parcours: { etape: 'jeu' }, accordAJour: true, revelationAOuvrir: false, annonces: [], defi: null,
  voies: { apple: true, google: false, email: false }, message: { disponible: true },
};
const FAMILLE = { id: 'c-famille', nom: 'Famille' };
const v = (id: string, pseudo: string, rond: string) => ({ id, pseudo, rond });
const TEXTE: EtapeRepondre['texte'] = {
  id: 'T05', titre: 'Caméras intelligentes dans les gares',
  lignes: ['Les caméras des gares pourraient repérer seules un bagage abandonné ou une bagarre.', 'Un agent vérifierait chaque alerte.', 'L’essai durerait deux ans.'],
  raisons: [
    { rang: 1, texte: 'Une alerte plus rapide peut éviter un drame.' }, { rang: 2, texte: 'Les agents ne peuvent pas tout voir.' },
    { rang: 3, texte: 'Être filmé et analysé en permanence change la façon de se comporter.' }, { rang: 4, texte: 'L’essai coûterait cher.' },
  ],
};
const PHRASE = 'Aujourd’hui, tu as fait passer la sécurité avant la liberté.';

const aRepondre = (etape: Partial<EtapeRepondre> = {}, o: Partial<Aujourdhui> = {}): Aujourdhui => ({
  jour: 'jeudi', repere: { deviner: 'fait', repondre: 'en_cours', cercles: [] }, bandeau: null, arrivee: null, revoirRevelation: null,
  etape: { type: 'repondre', rienADeviner: null, texte: TEXTE, ...etape }, ...o,
});
const enAttendant = (etape: Partial<EtapeEnAttendant> = {}, o: Partial<Aujourdhui> = {}): Aujourdhui => ({
  jour: 'jeudi', repere: { deviner: 'fait', repondre: 'fait', cercles: [] }, bandeau: null, arrivee: null, revoirRevelation: null,
  etape: {
    type: 'en_attendant', phraseDuJour: PHRASE, compteARebours: 'revelation', ceSoir: 'cartes',
    dejaJoue: [{ cercle: 'Famille', visages: [v('m-hugo', 'Hugo', 'H'), v('m-ines', 'Inès', 'I')] }], ...etape,
  },
  ...o,
});

/** Un serveur joué par le test. `reponse` : ce que rend `POST /api/repondre` (null : rien ne revient, une coupure).
 *  Après une réponse prise, Aujourd'hui passe à `apres`. */
function serveur(o: {
  avant: Aujourdhui; apres?: Aujourdhui;
  reponse?: (n: number) => { statut: number; corps: unknown } | null;
  ouvrir?: { statut: number; corps: unknown };
  horloge?: { instant?: string; bascule?: string };
}) {
  const recus: { route: string; corps: unknown }[] = [];
  let courant = o.avant;
  let n = 0;
  const repondre = (d: Demande) => {
    recus.push({ route: d.route, corps: d.corps });
    switch (d.route) {
      case 'GET /api/etat': return enveloppe(ETAT, o.horloge);
      case 'GET /api/aujourdhui': return enveloppe(courant, o.horloge);
      case 'POST /api/repondre/ouvrir': return o.ouvrir ?? enveloppe({ note: true });
      case 'POST /api/repondre': {
        n += 1;
        const r = o.reponse ? o.reponse(n) : enveloppe({ aujourdhui: o.apres ?? courant, enRetard: null } satisfies ReponseFaite);
        if (r !== null && r.statut === 200 && o.apres) courant = o.apres;
        return r;
      }
      case 'POST /api/duree-raison': case 'POST /api/vu': case 'POST /api/geste': return enveloppe({ note: true });
      case 'POST /api/abonnement': return enveloppe({ abonne: true });
      case 'GET /api/cercles': return enveloppe({ cercles: [FAMILLE], peutCreer: true });
      case 'POST /api/inviter/voir': return enveloppe({
        cercle: FAMILLE, accord: { version: '1', phrase: 'Tu envoies tes 3 réponses à la personne que tu invites. Ce lien est pour elle seule.' },
        liensEnvoyes: 0, lance: false, complet: false, demonstration: false,
      });
      default: return erreur('introuvable', 404);
    }
  };
  return {
    repondre, recus,
    routes: () => recus.map((x) => x.route),
    corpsDe: (route: string) => recus.filter((x) => x.route === route).map((x) => x.corps),
  };
}

const texte = async (page: import('playwright-core').Page) => (await page.locator('#application').innerText()).replace(/\s+/g, ' ');
/** Un mot dans le texte de l'écran : les étiquettes sont en capitales par le style (`text-transform`), d'où la casse ignorée. */
/** Les espaces insécables de la typographie (composants.js, `typographier`) lus comme des espaces ordinaires. */
const un = (x: string) => x.replace(/\s+/g, ' ').trim();
const dedans = (tout: string, mot: string) => tout.toLocaleLowerCase('fr').includes(mot.replace(/\s+/g, ' ').toLocaleLowerCase('fr'));

/** Attend qu'une condition lue dans la page devienne vraie (on lit, on attend, on relit). */
async function attendre(condition: () => Promise<boolean>, delaiMs = 5000): Promise<void> {
  const fin = Date.now() + delaiMs;
  while (!(await condition())) {
    if (Date.now() > fin) throw new Error('condition jamais remplie');
    await new Promise((r) => setTimeout(r, 50));
  }
}

/** Depuis le texte (trois écrans depuis le 24 décembre 2026, D-114, point 1) : « Donner mon avis », une position,
 *  « Suivant », puis une raison. Depuis l'écran de l'avis, les mêmes gestes sans le premier. */
async function choisir(page: import('playwright-core').Page, position: string, raison: string) {
  if (await page.locator('section.ecran[data-ecran="repondre"]').count() > 0) {
    await page.getByRole('button', { name: 'Donner mon avis' }).click();
    await attendreEcran(page, 'avis');
  }
  await page.getByRole('button', { name: position, exact: true }).click();
  await page.getByRole('button', { name: 'Suivant' }).click();
  await attendreEcran(page, 'raison');
  await page.getByRole('button', { name: raison }).click();
}

describe('Répondre (2.3, 2.4), puis En attendant (2.5)', () => {
  for (const taille of ['iphone15', 'iphoneSE'] as Taille[]) {
    for (const theme of ['clair', 'sombre', 'soir'] as Theme[]) {
      test(`${taille}, ${theme} : le texte, puis l’avis, puis la raison, « Valider », puis l’attente de 18h`, async () => {
        const srv = serveur({ avant: aRepondre(), apres: enAttendant() });
        const o = await ouvrirPage({ taille, theme, pont: { jeton: 'j'.repeat(43) }, api: srv.repondre });
        try {
          await attendreEcran(o.page, 'repondre');
          assert.deepEqual(await verifierEcran(o.page), []);
          const t23 = await texte(o.page);
          // Le premier écran : le texte seul, d'un bloc, puis « Donner mon avis » (D-114, point 1).
          for (const mot of ['Aujourd’hui · jeudi', 'Un vrai texte de l’Assemblée nationale · auteur masqué', TEXTE.titre, ...TEXTE.lignes,
            'Résumé et raisons rédigés avec une IA, d’après le texte et les débats.', 'Donner mon avis']) {
            assert.ok(dedans(t23, mot), `${mot} dans « ${t23} »`);
          }
          // La mention IA est sous les trois lignes (mots-etape2.md, partie 9) ; « Ton avis ? » est l'écran suivant.
          assert.ok(t23.indexOf('L’essai durerait deux ans.') < t23.indexOf('Résumé et raisons'));
          for (const mot of ['Ton avis ?', 'Très défavorable', 'Suivant']) assert.ok(!dedans(t23, mot), `${mot} pas sur l’écran du texte`);
          // L'écran Répondre est signalé une fois au serveur (règle 6).
          await attendre(async () => srv.corpsDe('POST /api/repondre/ouvrir').length === 1);
          assert.deepEqual(srv.corpsDe('POST /api/repondre/ouvrir'), [{ texte: 'T05' }]);

          // Le deuxième : « ← Relire le texte », la frise, le titre en rappel, « Ton avis ? », les cinq positions.
          await o.page.getByRole('button', { name: 'Donner mon avis' }).click();
          await attendreEcran(o.page, 'avis');
          assert.deepEqual(await verifierEcran(o.page), []);
          const tAvis = await texte(o.page);
          for (const mot of ['← Relire le texte', TEXTE.titre, 'Ton avis ?', 'Très défavorable', 'Défavorable', 'Neutre', 'Favorable', 'Très favorable']) {
            assert.ok(dedans(tAvis, mot), `${mot} dans « ${tAvis} »`);
          }
          for (const mot of [...TEXTE.lignes, 'Résumé et raisons']) assert.ok(!dedans(tAvis, mot), `${mot} pas sur l’écran de l’avis`);
          assert.equal(await o.page.locator('section.ecran .corps > .frise').count(), 1, 'la frise sur l’avis');
          assert.equal(await o.page.locator('section.ecran .corps > .titre-rappel').innerText(), TEXTE.titre);
          // « Suivant » attend une position.
          assert.equal(await o.page.getByRole('button', { name: 'Suivant' }).getAttribute('aria-disabled'), 'true');

          await o.page.getByRole('button', { name: 'Favorable', exact: true }).click();
          assert.equal(await o.page.getByRole('button', { name: 'Favorable', exact: true }).getAttribute('aria-pressed'), 'true');
          await o.page.getByRole('button', { name: 'Suivant' }).click();
          await attendreEcran(o.page, 'raison');
          assert.deepEqual(await verifierEcran(o.page), []);
          const t24 = await texte(o.page);
          for (const mot of ['Ton avis : Favorable', 'Changer', 'Qu’est-ce qui a le plus pesé ?',
            '« Une alerte plus rapide peut éviter un drame. »', 'Aucune de ces raisons', 'Ta réponse sera définitive.']) {
            assert.ok(dedans(t24, mot), `${mot} dans « ${t24} »`);
          }
          assert.ok(!t24.includes('Résumé et raisons'), 'pas de mention IA sur l’écran de la raison');
          // Un écran de passage (D-114, point 1) : ni frise ni titre ; l'avis et « Changer » sur une rangée ; en bas, « Ta
          // réponse sera définitive. », la ligne d'avis (vide, à sa place), puis « Valider », le dernier
          // (repondre-deviner-construits-ux-da.md, point 2).
          assert.equal(await o.page.locator('section.ecran .frise').count(), 0, 'pas de frise sur la raison');
          assert.ok(!dedans(t24, TEXTE.titre), 'pas de titre sur la raison');
          assert.deepEqual((await o.page.locator('.corps > .rappel > *').allInnerTexts()).map(un), ['Ton avis : Favorable', 'Changer']);
          assert.deepEqual(await o.page.locator('section.ecran .bas > *').evaluateAll((l) => l.map((e) => e.textContent)),
            ['Ta réponse sera définitive.', '', 'Valider']);
          assert.equal(await o.page.getByRole('button', { name: 'Valider' }).getAttribute('aria-disabled'), 'true');
          await o.page.getByRole('button', { name: '« Les agents ne peuvent pas tout voir. »' }).click();
          await o.page.getByRole('button', { name: 'Valider' }).click();

          await attendreEcran(o.page, 'en_attendant');
          assert.deepEqual(await verifierEcran(o.page), []);
          const t25 = await texte(o.page);
          for (const mot of ['Aujourd’hui · jeudi', 'Qui avait dit quoi ?', 'Révélation à 18h, dans 8 h 00', 'Recevoir le message de 18h',
            'Pas de relance. Ton iPhone va te demander ton accord.', PHRASE, 'Voir mon portrait ›', 'Hugo et Inès ont déjà joué.']) {
            assert.ok(dedans(t25, mot), `${mot} dans « ${t25} »`);
          }
          // Partis le 24 décembre 2026 (aujourdhui-revu-ux-da.md, partie 1.4) : le titre, l'étiquette de la phrase, celle
          // de « Déjà joué », le titre du bloc du message ; puis « Un message chaque soir. », quand la phrase qui prévient
          // de la fenêtre est revenue (accord-message-prevenir-ux.md).
          for (const mot of ['C’est fait pour aujourd’hui.', 'Ta phrase du jour', 'Déjà joué aujourd’hui', 'Un message chaque soir.']) {
            assert.ok(!dedans(t25, mot), `${mot} parti de « ${t25} »`);
          }
          assert.equal(await o.page.locator('section.ecran .corps :is(.label, .box, .banner)').count(), 0, 'ni étiquette ni cadre');
          // La frise, tout fait, 18h allumé ; dans l'ordre : la question, le compte à rebours, le bouton, la phrase du jour,
          // « Voir mon portrait › », qui a déjà joué.
          assert.deepEqual(await lireFrise(o.page), {
            stations: ['station fait', 'station fait', 'station soir prochaine'], ronds: ['', '', '18h'],
            lu: 'Ta journée. Deviner : fait. Répondre : fait. Révélation à 18h.',
          });
          const ordre = ['Qui avait dit quoi', 'Révélation à 18h', 'Recevoir le message', 'Pas de relance. Ton iPhone', 'Aujourd’hui, tu as',
            'Voir mon portrait', 'ont déjà joué'].map((x) => t25.indexOf(x));
          assert.deepEqual([...ordre].sort((x, y) => x - y), ordre, `${ordre.join(', ')} dans « ${t25} »`);
          assert.ok(ordre.every((i) => i >= 0), t25);
          // Les ronds de qui a joué, cachés à VoiceOver ; la phrase dit les noms, sans nom de cercle quand il n'y en a qu'un.
          assert.deepEqual(await o.page.locator('.deja .pile .dot').allInnerTexts(), ['H', 'I']);
          assert.equal(await o.page.locator('.deja .pile').getAttribute('aria-hidden'), 'true');
          assert.ok(!t25.includes('Famille'));
          // L'ordre des échanges : la réponse, puis la durée de la raison, puis l'état relu.
          const routes = srv.routes();
          const i = routes.indexOf('POST /api/repondre');
          assert.deepEqual(routes.slice(i, i + 4), ['POST /api/repondre', 'POST /api/duree-raison', 'GET /api/etat', 'GET /api/aujourdhui']);
          assert.deepEqual(srv.corpsDe('POST /api/repondre'), [{ texte: 'T05', position: 4, raison: 2 }]);
          const [duree] = srv.corpsDe('POST /api/duree-raison') as { secondes: number }[];
          assert.deepEqual(Object.keys(duree ?? {}), ['secondes']);
          assert.ok(Number.isInteger(duree?.secondes) && (duree?.secondes ?? -1) >= 0 && (duree?.secondes ?? 999) <= 600);
          assert.deepEqual(o.refusees, []);
          assert.deepEqual(o.erreurs, []);
        } finally {
          await o.fermer();
        }
      });
    }
  }

  test('« Changer » ramène à l’avis, le choix gardé ; « Relire le texte » aussi ; « Aucune de ces raisons » part comme « aucune »', async () => {
    const srv = serveur({ avant: aRepondre(), apres: enAttendant() });
    const o = await ouvrirPage({ taille: 'iphoneSE', pont: { jeton: 'j'.repeat(43) }, api: srv.repondre });
    try {
      await attendreEcran(o.page, 'repondre');
      await choisir(o.page, 'Neutre', 'Aucune de ces raisons');
      await o.page.getByRole('button', { name: 'Changer', exact: true }).click();
      await attendreEcran(o.page, 'avis');
      assert.equal(await o.page.getByRole('button', { name: 'Neutre', exact: true }).getAttribute('aria-pressed'), 'true');
      // « ← Relire le texte » mène au texte, et « Donner mon avis » rend la position choisie.
      await o.page.getByRole('button', { name: '← Relire le texte' }).click();
      await attendreEcran(o.page, 'repondre');
      await o.page.getByRole('button', { name: 'Donner mon avis' }).click();
      await attendreEcran(o.page, 'avis');
      assert.equal(await o.page.getByRole('button', { name: 'Neutre', exact: true }).getAttribute('aria-pressed'), 'true');
      await choisir(o.page, 'Très défavorable', 'Aucune de ces raisons');
      await o.page.getByRole('button', { name: 'Valider' }).click();
      await attendreEcran(o.page, 'en_attendant');
      assert.deepEqual(srv.corpsDe('POST /api/repondre'), [{ texte: 'T05', position: 1, raison: 'aucune' }]);
      // Revenir au texte ne le signale pas une seconde fois.
      assert.equal(srv.corpsDe('POST /api/repondre/ouvrir').length, 1);
    } finally {
      await o.fermer();
    }
  });
});

describe('au clavier, la main reste sur le choix fait (revue de code du lot A, constat 4)', () => {
  /** L'élément qui a la main : sa balise, son nom lu, et s'il est pressé. */
  const main = async (page: import('playwright-core').Page) => page.evaluate(`(() => {
    const e = document.activeElement;
    return { balise: e.tagName, nom: (e.getAttribute('aria-label') || e.textContent || '').trim(), presse: e.getAttribute('aria-pressed') };
  })()`) as Promise<{ balise: string; nom: string; presse: string | null }>;
  for (const porte of ['app', 'web'] as const) {
    test(`${porte === 'app' ? 'l’application' : 'Chrome'} : « Ton avis ? » puis la raison, chaque choix à la touche Espace, la main reste dessus`, async () => {
      const srv = serveur({ avant: aRepondre(), apres: enAttendant() });
      const o = porte === 'web'
        ? await ouvrirPage({ porte: 'web', api: srv.repondre, web: { jeton: 'C'.repeat(43), notifications: 'accordees' } })
        : await ouvrirPage({ pont: { jeton: 'j'.repeat(43) }, api: srv.repondre });
      try {
        await attendreEcran(o.page, 'repondre');
        await o.page.getByRole('button', { name: 'Donner mon avis' }).click();
        await attendreEcran(o.page, 'avis');
        for (const nom of ['Favorable', 'Défavorable']) {
          await o.page.getByRole('button', { name: nom, exact: true }).focus();
          await o.page.keyboard.press('Space');
          await o.page.waitForTimeout(150);
          assert.deepEqual(await main(o.page), { balise: 'BUTTON', nom, presse: 'true' }, `« ${nom} »`);
        }
        // Puis la raison : choisie à la touche Espace, la main y reste ; une autre aussi.
        await o.page.getByRole('button', { name: 'Suivant' }).click();
        await attendreEcran(o.page, 'raison');
        for (const r of [TEXTE.raisons[1]!.texte, TEXTE.raisons[3]!.texte]) {
          await o.page.getByRole('button', { name: r }).focus();
          await o.page.keyboard.press('Space');
          await o.page.waitForTimeout(150);
          const m = await main(o.page);
          assert.deepEqual([m.balise, m.nom.includes(r), m.presse], ['BUTTON', true, 'true'], `« ${r} » : ${JSON.stringify(m)}`);
        }
        // Un écran qui change garde sa règle : la main va à son titre.
        await o.page.getByRole('button', { name: 'Changer', exact: true }).click();
        await attendreEcran(o.page, 'avis');
        await o.page.waitForTimeout(150);
        assert.ok(['H1', 'H2'].includes((await main(o.page)).balise), 'le titre de l’écran');
        assert.deepEqual(o.erreurs, []);
      } finally {
        await o.fermer();
      }
    });
  }
});

describe('Rien à deviner (1.12, 5.12), un cercle incomplet (1.13), un jour sans texte', () => {
  test('1.12 : « Tu as rejoint Famille. », noté vu ; « Il faut trois joueurs pour deviner. » ; le repère dit « rien pour l’instant »', async () => {
    const a = aRepondre({ rienADeviner: 'pour_l_instant_moins_de_trois' }, {
      jour: 'mardi', repere: { deviner: 'rien', repondre: 'en_cours', cercles: [] }, bandeau: 'cercle_incomplet', arrivee: { cercle: FAMILLE },
    });
    const srv = serveur({ avant: a });
    const o = await ouvrirPage({ taille: 'iphoneSE', pont: { jeton: 'j'.repeat(43) }, api: srv.repondre });
    try {
      await attendreEcran(o.page, 'repondre');
      assert.deepEqual(await verifierEcran(o.page), []);
      const tout = await texte(o.page);
      for (const mot of ['Aujourd’hui · mardi', 'Tu as rejoint Famille.', 'Il faut trois joueurs pour deviner.']) {
        assert.ok(dedans(tout, mot), `${mot} dans « ${tout} »`);
      }
      // La frise : rien à deviner (rond en tirets, jamais barré), Répondre en cours ; rien à deviner : ce soir, l'écran
      // ne promet qu'un nouveau texte (ecrans/aujourdhui.js, `friseDuJour`).
      assert.deepEqual(await lireFrise(o.page), {
        stations: ['station rien', 'station en_cours', 'station soir'], ronds: ['–', '2', '18h'],
        lu: 'Ta journée. Rien à deviner. Répondre : en cours. Nouveau texte à 18h.',
      });
      // La phrase de la maquette 1.12 est partie le 24 décembre 2026 (mots-jeu-entier.md, partie 7) : « Il faut trois
      // joueurs pour deviner. » la remplace, une fois.
      assert.ok(!dedans(tout, 'dès que vous serez trois'), tout);
      assert.equal(tout.split('Il faut trois joueurs').length - 1, 1, tout);
      await attendre(async () => srv.corpsDe('POST /api/vu').length === 1);
      assert.deepEqual(srv.corpsDe('POST /api/vu'), [{ objet: 'arrivee', cercle: FAMILLE.id }]);
    } finally {
      await o.fermer();
    }
  });

  test('5.12 : personne n’a répondu hier ; la frise montre le rond en tirets, la phrase revient, sans cadre (premier-jour-ux.md, 2)', async () => {
    const srv = serveur({ avant: aRepondre({ rienADeviner: 'aujourd_hui' }, { repere: { deviner: 'rien', repondre: 'en_cours', cercles: [] } }) });
    const o = await ouvrirPage({ pont: { jeton: 'j'.repeat(43) }, api: srv.repondre });
    try {
      await attendreEcran(o.page, 'repondre');
      assert.deepEqual(await verifierEcran(o.page), []);
      assert.deepEqual((await lireFrise(o.page))?.stations, ['station rien', 'station en_cours', 'station soir']);
      assert.deepEqual(await o.page.locator('.rien-a-deviner').allInnerTexts(), ['Rien à deviner aujourd’hui.']);
      assert.equal(await o.page.locator('.banner').count(), 0, 'sans cadre depuis le 24 décembre 2026 (lot A)');
    } finally {
      await o.fermer();
    }
  });

  // Le cercle qui dort (règle 5 ; trois membres ou plus, moins de trois actifs ; lot 2, la pause et le sommeil) : le
  // serveur rend « rien à deviner » et « cercle incomplet » ensemble ; Répondre n'en montre qu'un, « Rien à deviner
  // aujourd'hui. », quel que soit le `rienADeviner` reçu (mots-jeu-entier.md, partie 7). L'attente garde la ligne de
  // 1.13 : rien ne lui dit que le cercle dort (limite nommée dans le rapport du lot A).
  const UN_BANDEAU = 'section.ecran :is(.banner, .band, .rien-a-deviner, .raison-inviter)';
  const lesBandeaux = async (page: import('playwright-core').Page) => (await page.locator(UN_BANDEAU).allInnerTexts()).map((x) => x.replace(/\s+/g, ' ').trim());
  for (const rien of ['aujourd_hui', 'pour_l_instant'] as const) {
    test(`5.10, le cercle dort (${rien} reçu) : un seul bandeau sur Répondre, « Rien à deviner aujourd’hui. », jamais « Il faut trois joueurs »`, async () => {
      const incomplet = { bandeau: 'cercle_incomplet' as const };
      const srv = serveur({
        avant: aRepondre({ rienADeviner: rien }, { repere: { deviner: 'rien', repondre: 'en_cours', cercles: [] }, ...incomplet }),
        apres: enAttendant({ compteARebours: 'nouveau_texte', ceSoir: null, dejaJoue: [] }, { repere: { deviner: 'rien', repondre: 'fait', cercles: [] }, ...incomplet }),
      });
      const o = await ouvrirPage({ pont: { jeton: 'j'.repeat(43), accord: 'granted' }, api: srv.repondre });
      try {
        await attendreEcran(o.page, 'repondre');
        assert.deepEqual(await verifierEcran(o.page), []);
        assert.deepEqual(await lesBandeaux(o.page), ['Rien à deviner aujourd’hui.']);
        for (const faux of ['Il faut trois joueurs', 'dès que vous serez trois', 'ton cercle pourra te deviner']) {
          assert.ok(!dedans(await texte(o.page), faux), `pas de « ${faux} »`);
        }
        await choisir(o.page, 'Favorable', TEXTE.raisons[0]?.texte ?? '');
        await o.page.getByRole('button', { name: 'Valider' }).click();
        await attendreEcran(o.page, 'en_attendant');
        assert.deepEqual(await lesBandeaux(o.page), ['Il faut trois joueurs pour deviner. Invite un proche : il essaiera de deviner tes 3 premières réponses.']);
        assert.ok(!dedans(await texte(o.page), 'Rien à deviner'));
        assert.deepEqual(o.erreurs, []);
      } finally {
        await o.fermer();
      }
    });
  }

  test('1.12, un cercle de moins de trois membres : un seul bandeau, « Il faut trois joueurs pour deviner. », à la place de la phrase de 1.12', async () => {
    const srv = serveur({ avant: aRepondre({ rienADeviner: 'pour_l_instant_moins_de_trois' },
      { repere: { deviner: 'rien', repondre: 'en_cours', cercles: [] }, bandeau: 'cercle_incomplet' }) });
    const o = await ouvrirPage({ pont: { jeton: 'j'.repeat(43), accord: 'granted' }, api: srv.repondre });
    try {
      await attendreEcran(o.page, 'repondre');
      assert.deepEqual(await lesBandeaux(o.page), ['Il faut trois joueurs pour deviner.']);
      assert.ok(!dedans(await texte(o.page), 'Rien à deviner'), 'pas la phrase de 1.12');
    } finally {
      await o.fermer();
    }
  });

  for (const taille of ['iphone15', 'iphoneSE'] as Taille[]) {
    test(`1.13, ${taille} : « Nouveau texte à 18h, dans … », « Il faut trois joueurs pour deviner. » et sa raison au-dessus d’« Inviter un proche », qui ouvre Inviter`, async () => {
      const a = enAttendant({ compteARebours: 'nouveau_texte', ceSoir: null, dejaJoue: [{ cercle: 'Famille', visages: [v('m-thomas', 'Thomas', 'T')] }] },
        { repere: { deviner: 'rien', repondre: 'fait', cercles: [] }, bandeau: 'cercle_incomplet' });
      const srv = serveur({ avant: a });
      const o = await ouvrirPage({ taille, pont: { jeton: 'j'.repeat(43) }, api: srv.repondre });
      try {
        await attendreEcran(o.page, 'en_attendant');
        assert.deepEqual(await verifierEcran(o.page), []);
        const tout = await texte(o.page);
        for (const mot of ['Nouveau texte à 18h, dans 8 h 00', 'Thomas a déjà joué.',
          'Il faut trois joueurs pour deviner. Invite un proche : il essaiera de deviner tes 3 premières réponses.']) {
          assert.ok(dedans(tout, mot), `${mot} dans « ${tout} »`);
        }
        // Rien ne se révèle ce soir : pas de question, et la frise dit « Nouveau texte ».
        assert.equal(await o.page.locator('.soiree .accroche').count(), 0);
        assert.deepEqual((await lireFrise(o.page))?.stations, ['station rien', 'station fait', 'station soir prochaine']);
        // La raison d'inviter est dans le bas de l'écran, juste au-dessus du bouton, sans cadre : elle se voit toujours,
        // à toutes les tailles, sans défiler (aujourdhui-revu-ux-da.md, partie 1.4).
        assert.deepEqual(await o.page.locator('section.ecran > .bas > *').evaluateAll((l) => l.map((e) => e.className)),
          ['small raison-inviter', 'btn1']);
        assert.equal(await o.page.locator('section.ecran .banner').count(), 0);
        await o.page.getByRole('button', { name: 'Inviter un proche' }).click();
        await attendreEcran(o.page, 'inviter');
        await o.page.getByRole('button', { name: '← Retour' }).click();
        await attendreEcran(o.page, 'en_attendant');
      } finally {
        await o.fermer();
      }
    });
  }

  test('plusieurs cercles : qui a déjà joué, une phrase par cercle, son nom en tête ; personne : la ligne disparaît (E10)', async () => {
    const deux = enAttendant({ dejaJoue: [{ cercle: 'Famille', visages: [v('m-hugo', 'Hugo', 'H')] }, { cercle: 'Amis', visages: [v('m-lea', 'Léa', 'L')] }] },
      { repere: { deviner: 'fait', repondre: 'fait', cercles: [{ nom: 'Famille', etat: 'fait' }, { nom: 'Amis', etat: 'fait' }] } });
    const srv = serveur({ avant: deux });
    const o = await ouvrirPage({ pont: { jeton: 'j'.repeat(43), accord: 'granted' }, api: srv.repondre });
    try {
      await attendreEcran(o.page, 'en_attendant');
      assert.deepEqual((await o.page.locator('.deja > .p').allInnerTexts()).map((x) => x.replace(/\s+/g, ' ')),
        ['Famille · Hugo a déjà joué.', 'Amis · Léa a déjà joué.']);
      // L'accord d'iOS est déjà donné : pas de bloc du message, pas de relance.
      await attendre(async () => srv.routes().includes('POST /api/abonnement'));
      assert.ok(!dedans(await texte(o.page), 'le message de 18h'));
      assert.equal(await o.page.locator('.soiree-message').count(), 0);
    } finally {
      await o.fermer();
    }
    const personne = serveur({ avant: enAttendant({ dejaJoue: [] }) });
    const p = await ouvrirPage({ pont: { jeton: 'j'.repeat(43) }, api: personne.repondre });
    try {
      await attendreEcran(p.page, 'en_attendant');
      assert.equal(await p.page.locator('.deja').count(), 0);
      assert.ok(!(await texte(p.page)).includes('déjà joué'));
    } finally {
      await p.fermer();
    }
  });

  test('un jour sans texte (avant le premier jour) : ni phrase ni repère, la carte du soir seule, « Nouveau texte à 18h, dans … »', async () => {
    const srv = serveur({ avant: enAttendant({ phraseDuJour: null, compteARebours: 'nouveau_texte', ceSoir: null, dejaJoue: [] }) });
    const o = await ouvrirPage({ pont: { jeton: 'j'.repeat(43) }, api: srv.repondre });
    try {
      await attendreEcran(o.page, 'en_attendant');
      assert.deepEqual(await verifierEcran(o.page), []);
      const tout = await texte(o.page);
      assert.ok(tout.includes('Nouveau texte à 18h, dans 8 h 00'), tout);
      assert.equal(await o.page.locator('.phrase-du-jour').count(), 0);
      assert.equal(await o.page.locator('.soiree .accroche').count(), 0);
      assert.equal(await lireFrise(o.page), null);
    } finally {
      await o.fermer();
    }
  });
});

describe('Le compte à rebours ne lit que l’horloge du serveur (R10 ; CONTRAT.md, partie 3)', () => {
  test('quatre jours d’écart avec le téléphone : le temps qui reste est celui du serveur ; à zéro, l’état est relu une fois', async () => {
    // Le téléphone est au jour d'aujourd'hui ; le serveur dit 16 décembre 2026, 15h12, révélation à 18h.
    const srv = serveur({ avant: enAttendant(), horloge: { instant: '2026-12-16T14:12:00.000Z', bascule: '2026-12-16T17:00:00.000Z' } });
    const o = await ouvrirPage({ pont: { jeton: 'j'.repeat(43) }, api: srv.repondre });
    try {
      await attendreEcran(o.page, 'en_attendant');
      assert.ok((await texte(o.page)).includes('Révélation à 18h, dans 2 h 48'));
    } finally {
      await o.fermer();
    }
    // Une bascule déjà atteinte : l'état est relu, une fois, jamais en boucle.
    const zero = serveur({ avant: enAttendant(), horloge: { instant: '2026-12-16T17:00:00.000Z', bascule: '2026-12-16T17:00:00.000Z' } });
    const z = await ouvrirPage({ pont: { jeton: 'j'.repeat(43) }, api: zero.repondre });
    try {
      await attendreEcran(z.page, 'en_attendant');
      await new Promise((r) => setTimeout(r, 2500));
      const etats = zero.routes().filter((x) => x === 'GET /api/etat').length;
      assert.ok(etats >= 2 && etats <= 3, `${etats} lectures de l’état`);
    } finally {
      await z.fermer();
    }
  });
});

describe('Après 18h : le refus, la réponse en retard ; sans réseau (N18)', () => {
  test('le refus après 18h (`texte_ferme`) : sa phrase, puis « Continuer » relit l’état (la révélation)', async () => {
    const srv = serveur({ avant: aRepondre(), reponse: () => erreur('texte_ferme', 409) });
    const o = await ouvrirPage({ taille: 'iphoneSE', pont: { jeton: 'j'.repeat(43) }, api: srv.repondre });
    try {
      await attendreEcran(o.page, 'repondre');
      await choisir(o.page, 'Défavorable', 'Aucune de ces raisons');
      await o.page.getByRole('button', { name: 'Valider' }).click();
      await attendreEcran(o.page, 'texte_ferme');
      assert.deepEqual(await verifierEcran(o.page), []);
      assert.ok((await texte(o.page)).includes('Ce texte s’est fermé à 18h. Ta réponse n’a pas été prise.'));
      assert.ok(!srv.routes().includes('POST /api/duree-raison'), 'pas de durée pour une réponse refusée');
      const avant = srv.routes().filter((x) => x === 'GET /api/etat').length;
      await o.page.getByRole('button', { name: 'Continuer' }).click();
      await attendre(async () => srv.routes().filter((x) => x === 'GET /api/etat').length === avant + 1);
    } finally {
      await o.fermer();
    }
  });

  test('la réponse prise en retard : « Réponse prise, de justesse », sa phrase du jour, puis « Continuer »', async () => {
    const faite: ReponseFaite = { aujourdhui: aRepondre({ texte: { ...TEXTE, id: 'T06', titre: 'Un autre texte' } }), enRetard: { phraseDuJour: PHRASE } };
    const srv = serveur({ avant: aRepondre(), reponse: () => enveloppe(faite) });
    const o = await ouvrirPage({ pont: { jeton: 'j'.repeat(43) }, api: srv.repondre });
    try {
      await attendreEcran(o.page, 'repondre');
      await choisir(o.page, 'Très favorable', '« Une alerte plus rapide peut éviter un drame. »');
      await o.page.getByRole('button', { name: 'Valider' }).click();
      await attendreEcran(o.page, 'en_retard');
      assert.deepEqual(await verifierEcran(o.page), []);
      const tout = await texte(o.page);
      for (const mot of ['Réponse prise, de justesse', 'Elle est arrivée après 18h : elle compte pour ton portrait, mais tes proches ne la devineront pas.',
        'Ta phrase du jour', PHRASE]) {
        assert.ok(dedans(tout, mot), `${mot} dans « ${tout} »`);
      }
      assert.deepEqual(srv.corpsDe('POST /api/repondre'), [{ texte: 'T05', position: 5, raison: 1 }]);
      assert.equal(srv.corpsDe('POST /api/duree-raison').length, 1);
      const avant = srv.routes().filter((x) => x === 'GET /api/etat').length;
      await o.page.getByRole('button', { name: 'Continuer' }).click();
      await attendre(async () => srv.routes().filter((x) => x === 'GET /api/etat').length === avant + 1);
    } finally {
      await o.fermer();
    }
  });

  test('une réponse qui ne part pas : « Pas encore envoyé », le choix figé ; renvoyée une fois au retour du réseau', async () => {
    const srv = serveur({ avant: aRepondre(), apres: enAttendant(), reponse: (n) => (n === 1 ? null : enveloppe({ aujourdhui: enAttendant(), enRetard: null })) });
    const o = await ouvrirPage({ pont: { jeton: 'j'.repeat(43) }, api: srv.repondre });
    try {
      await attendreEcran(o.page, 'repondre');
      await choisir(o.page, 'Favorable', '« Les agents ne peuvent pas tout voir. »');
      await o.page.getByRole('button', { name: 'Valider' }).click();
      await attendre(async () => (await texte(o.page)).includes('Pas encore envoyé. Garde Elenchos ouvert : il réessaie.'));
      assert.deepEqual(await verifierEcran(o.page), []);
      // Le choix reste et ne peut plus changer ; « Valider » attend le renvoi.
      assert.equal(await o.page.getByRole('button', { name: 'Changer', exact: true }).count(), 0);
      assert.deepEqual((await o.page.locator('.corps > .rappel > *').allInnerTexts()).map(un), ['Ton avis : Favorable']);
      assert.equal(await o.page.getByRole('button', { name: 'Valider' }).getAttribute('aria-disabled'), 'true');
      await o.page.evaluate("window.dispatchEvent(new Event('online'))");
      await attendreEcran(o.page, 'en_attendant');
      assert.deepEqual(srv.corpsDe('POST /api/repondre'), [{ texte: 'T05', position: 4, raison: 2 }, { texte: 'T05', position: 4, raison: 2 }]);
      assert.equal(srv.corpsDe('POST /api/duree-raison').length, 1);
    } finally {
      await o.fermer();
    }
  });

  test('le renvoi échoue aussi : « Pas encore envoyé. Réessaie quand le réseau revient. », et « Valider » se touche de nouveau', async () => {
    const srv = serveur({ avant: aRepondre(), apres: enAttendant(), reponse: (n) => (n <= 2 ? null : enveloppe({ aujourdhui: enAttendant(), enRetard: null })) });
    const o = await ouvrirPage({ pont: { jeton: 'j'.repeat(43) }, api: srv.repondre });
    try {
      await attendreEcran(o.page, 'repondre');
      await choisir(o.page, 'Favorable', '« Les agents ne peuvent pas tout voir. »');
      await o.page.getByRole('button', { name: 'Valider' }).click();
      await attendre(async () => (await texte(o.page)).includes('Pas encore envoyé. Garde Elenchos ouvert : il réessaie.'));
      await o.page.evaluate("window.dispatchEvent(new Event('online'))");
      await attendre(async () => (await texte(o.page)).includes('Pas encore envoyé. Réessaie quand le réseau revient.'));
      assert.ok(!(await texte(o.page)).includes('il réessaie'), 'plus de promesse d’un renvoi');
      assert.deepEqual(await verifierEcran(o.page), []);
      // Le choix reste figé ; « Valider » se touche de nouveau.
      assert.equal(await o.page.getByRole('button', { name: 'Changer', exact: true }).count(), 0);
      assert.notEqual(await o.page.getByRole('button', { name: 'Valider' }).getAttribute('aria-disabled'), 'true');
      await o.page.getByRole('button', { name: 'Valider' }).click();
      await attendreEcran(o.page, 'en_attendant');
      assert.equal(srv.corpsDe('POST /api/repondre').length, 3);
    } finally {
      await o.fermer();
    }
  });

  test('déjà répondu ailleurs (`deja_repondu`) : l’état est relu, sans message', async () => {
    const srv = serveur({ avant: aRepondre(), reponse: () => erreur('deja_repondu', 409) });
    const o = await ouvrirPage({ pont: { jeton: 'j'.repeat(43) }, api: srv.repondre });
    try {
      await attendreEcran(o.page, 'repondre');
      await choisir(o.page, 'Neutre', 'Aucune de ces raisons');
      const avant = srv.routes().filter((x) => x === 'GET /api/etat').length;
      await o.page.getByRole('button', { name: 'Valider' }).click();
      await attendre(async () => srv.routes().filter((x) => x === 'GET /api/etat').length === avant + 1);
      await attendreEcran(o.page, 'repondre');
      assert.ok(!(await texte(o.page)).includes('Ça n’a pas marché'));
    } finally {
      await o.fermer();
    }
  });
});

describe('N10, le bloc du message de 18h, au compte à rebours (D-005, condition 1)', () => {
  for (const [accord, attendu] of [['granted', 'C’est fait. À 18h.'],
    ['denied', 'Pas de message, c’est noté. Ouvre Elenchos après 18h pour la révélation. Pour changer d’avis : Réglages de l’iPhone › Notifications › Elenchos.']] as const) {
    test(`un toucher, puis la demande d’iOS : ${accord}`, async () => {
      const srv = serveur({ avant: enAttendant() });
      const o = await ouvrirPage({ pont: { jeton: 'j'.repeat(43), accord: 'prompt', accordApresDemande: accord }, api: srv.repondre });
      try {
        await attendreEcran(o.page, 'en_attendant');
        await o.page.getByRole('button', { name: 'Recevoir le message de 18h' }).click();
        await attendre(async () => (await texte(o.page)).includes(attendu));
        assert.deepEqual(await verifierEcran(o.page), []);
        assert.equal(srv.routes().includes('POST /api/abonnement'), accord === 'granted');
        assert.equal(await o.page.getByRole('button', { name: 'Recevoir le message de 18h' }).count(), 0);
      } finally {
        await o.fermer();
      }
    });
  }
});

describe('Répondre se voit d’un bloc, sur chacun de ses trois écrans (D-112 ; D-114, point 1)', () => {
  // Les tailles de D-112, posées explicitement (le `iphoneSE` du harnais mesure 320 × 568).
  type Format = { nom: string; porte: 'app' | 'web'; ecran: { width: number; height: number }; zones: { top: number; bottom: number } | null };
  const SE: Format = { nom: 'iPhone SE 375 × 667', porte: 'app', ecran: { width: 375, height: 667 }, zones: { top: 20, bottom: 0 } };
  const I15: Format = { nom: 'iPhone 15 393 × 852', porte: 'app', ecran: { width: 393, height: 852 }, zones: { top: 59, bottom: 34 } };
  const A360: Format = { nom: 'Android 360 × 780', porte: 'web', ecran: { width: 360, height: 780 }, zones: null };
  const A640: Format = { nom: 'Android 360 × 640', porte: 'web', ecran: { width: 360, height: 640 }, zones: null };
  const ouvrirAu = async (f: Format, theme: Theme, a: Aujourdhui, defi: boolean): Promise<PageOuverte> => {
    const srv = serveur({ avant: a });
    const etat: Etat = { ...ETAT, defi: defi ? { invitant: v('m-thomas', 'Thomas', 'T'), faits: 3 } : null,
      ...(f.porte === 'web' ? { voies: { apple: false, google: true, email: false }, message: { disponible: false } } : {}) };
    const api = (d: Demande) => (d.route === 'GET /api/etat' ? enveloppe(etat) : srv.repondre(d));
    const o = f.porte === 'web'
      ? await ouvrirPage({ porte: 'web', taille: 'android360', theme, api, web: { jeton: 'C'.repeat(43), notifications: 'accordees' } })
      : await ouvrirPage({ taille: f === SE ? 'iphoneSE' : 'iphone15', theme, ecran: f.ecran, pont: { jeton: 'j'.repeat(43), accord: 'granted' }, api });
    if (f.porte === 'web') await o.page.setViewportSize(f.ecran);
    if (f.zones) {
      const cdp = await o.contexte.newCDPSession(o.page);
      await cdp.send('Emulation.setSafeAreaInsetsOverride' as never, { insets: f.zones } as never);
    }
    return o;
  };
  const pli = async (page: import('playwright-core').Page) => page.evaluate(`(() => {
    const c = document.querySelector('section.ecran > .corps');
    const fin = Math.min(window.innerHeight, c.getBoundingClientRect().top + c.clientHeight);
    const caches = [...document.querySelectorAll('section.ecran button')].filter((b) => {
      const r = b.getBoundingClientRect();
      return r.height > 0 && c.contains(b) && r.bottom > fin + 0.5;
    }).map((b) => (b.getAttribute('aria-label') || b.innerText).trim());
    return { deborde: c.scrollHeight - c.clientHeight, caches };
  })()`) as Promise<{ deborde: number; caches: string[] }>;
  /** Le bouton principal au même endroit (repondre-deviner-construits-ux-da.md, point 2) : le dernier du bas, à 8 px
   *  des onglets, ou, sans onglets, de la zone sûre du bas. */
  const boutonEnBas = async (page: import('playwright-core').Page) => page.evaluate(`(() => {
    const bas = document.querySelector('section.ecran > .bas'); const b = bas.lastElementChild; const t = document.querySelector('.tabbar');
    const fin = t ? t.getBoundingClientRect().top : innerHeight - parseFloat(getComputedStyle(bas).paddingBottom) + 8;
    return { dernier: b.matches('.btn1[data-geste-principal]'), ecart: Math.round(fin - b.getBoundingClientRect().bottom) };
  })()`) as Promise<{ dernier: boolean; ecart: number }>;
  // Le texte le plus long que le format permet : un titre de 60 signes, trois lignes de 90, quatre raisons de 110.
  const R110 = (n: number) => `Raison numéro ${n} : une phrase longue qui remplit tout le format permis, cent dix signes au plus, pas un de plus.`.slice(0, 110);
  const L90 = (n: number) => `Ligne ${n} du résumé, aussi longue que le format le permet : quatre-vingt-dix signes au plus.`.slice(0, 90);
  const LONG: EtapeRepondre['texte'] = {
    id: 'T06', titre: 'Un titre aussi long que le format le permet, soixante signes', lignes: [L90(1), L90(2), L90(3)],
    raisons: [1, 2, 3, 4].map((r) => ({ rang: r as 1 | 2 | 3 | 4, texte: R110(r) })),
  };
  const rien = { deviner: 'rien' as const, repondre: 'en_cours' as const, cercles: [] };
  const ETATS: { cas: string; a: Aujourdhui; defi?: boolean }[] = [
    { cas: 'un texte ordinaire', a: aRepondre() },
    { cas: 'le texte le plus long', a: aRepondre({ texte: LONG }) },
    { cas: 'le texte le plus long, 1.12 et « Tu as rejoint Famille. »',
      a: aRepondre({ rienADeviner: 'pour_l_instant_moins_de_trois', texte: LONG }, { repere: rien, bandeau: 'cercle_incomplet', arrivee: { cercle: FAMILLE } }) },
    { cas: 'le texte le plus long, « Revoir la révélation » et un défi à finir', a: aRepondre({ texte: LONG }, { revoirRevelation: 'revoir' }), defi: true },
    { cas: 'le texte le plus long, 5.12, « Revoir » et un défi', a: aRepondre({ rienADeviner: 'aujourd_hui', texte: LONG }, { repere: rien, revoirRevelation: 'revoir' }), defi: true },
    // Le pire : tout à la fois. Il tient depuis que le bandeau de 1.13 dit « Il faut trois joueurs pour deviner. » ; c'est
    // lui qui retire le cadre du texte sous 700 px de haut (repondre-deviner-construits-ux-da.md, point 3, le repli).
    { cas: 'le texte le plus long, 1.12, « Tu as rejoint Famille. », « Revoir » et un défi',
      a: aRepondre({ rienADeviner: 'pour_l_instant_moins_de_trois', texte: LONG }, { repere: rien, bandeau: 'cercle_incomplet', arrivee: { cercle: FAMILLE }, revoirRevelation: 'revoir' }), defi: true },
  ];
  /** Le texte du jour en carte (repondre-deviner-construits-ux-da.md, point 3) : son cadre ; ses marges, égales (au milieu
   *  de la place libre) ; et les lignes que ses 20 px de marge intérieure ajoutent, enfant par enfant (sans elle, le
   *  même bloc, à la même place). */
  const carteDuTexte = async (page: import('playwright-core').Page) => page.evaluate(`(() => {
    const b = document.querySelector('section.ecran .texte-du-jour'); const cs = getComputedStyle(b);
    const cadre = cs.borderTopStyle === 'double' && cs.backgroundColor !== 'rgba(0, 0, 0, 0)';
    // Au milieu : deux marges égales qui prennent toute la place libre (mesurée sans elles).
    const c = b.closest('.corps'); const fin = () => c.getBoundingClientRect().top + c.clientHeight - parseFloat(getComputedStyle(c).paddingBottom);
    const mt = parseFloat(cs.marginTop); const mb = parseFloat(cs.marginBottom);
    b.style.marginBlock = '0px'; const libre = Math.max(0, fin() - Math.max(...[...c.children].map((e) => e.getBoundingClientRect().bottom))); b.style.marginBlock = '';
    const centre = Math.abs(mt - mb) <= 1 && Math.abs(mt + mb - libre) <= 2;
    const hauteurs = () => [...b.children].map((e) => Math.round(e.getBoundingClientRect().height));
    const avec = hauteurs(); b.style.paddingInline = '0px'; const sans = hauteurs(); b.style.paddingInline = '';
    return { cadre, centre, lignesAjoutees: avec.flatMap((h, i) => (h > sans[i] + 1 ? [b.children[i].className || b.children[i].tagName] : [])) };
  })()`) as Promise<{ cadre: boolean; centre: boolean; lignesAjoutees: string[] }>;
  // Le titre en rappel sur « Ton avis ? » (revue de code du lot A, constat 9 ; lotA-revue-reponses-ux.md, partie 4) :
  // deux lignes au plus, puis « … » ; un titre de 60 signes, le plafond du serveur, s'y lit en entier. Le texte entier
  // reste dans la page. Mesuré le 24 décembre 2026, l'espace vraiment libre de l'écran, avec le titre de 60 signes aux
  // lettres larges : 95 px en 375 × 667 (il y tient sur une ligne), 70 en 360 × 640 et 200 en 360 × 780 (deux lignes,
  // 20 px de plus), 207 sur l'iPhone 15. Le titre ordinaire, sur une ligne, en laisse 95 et 90.
  const titreRappel = async (page: import('playwright-core').Page) => page.evaluate(`(() => {
    const p = document.querySelector('section.ecran .corps > .titre-rappel'); const bas = p.getBoundingClientRect().bottom;
    const r = document.createRange(); r.selectNodeContents(p);
    const lignes = new Set([...r.getClientRects()].filter((x) => x.width > 0 && x.top < bas - 1).map((x) => Math.round(x.top))).size;
    const c = document.querySelector('section.ecran > .corps');
    const fin = Math.min(innerHeight, c.getBoundingClientRect().top + c.clientHeight);
    const libre = Math.round(fin - parseFloat(getComputedStyle(c).paddingBottom) - Math.max(...[...c.children].map((e) => e.getBoundingClientRect().bottom)));
    return { lignes, entier: p.scrollHeight <= p.clientHeight + 1, texte: p.textContent, libre };
  })()`) as Promise<{ lignes: number; entier: boolean; texte: string; libre: number }>;
  const LARGE = 'Rémunération et statut des accompagnants d’élèves handicapés';
  const TROP = `${LARGE}, ${LARGE.toLowerCase()}, ${LARGE.toLowerCase()}`;
  for (const [f, libreMin] of [[SE, 95], [A640, 70], [A360, 200], [I15, 207]] as const) {
    test(`${f.nom} : le titre en rappel sur « Ton avis ? », deux lignes au plus puis « … », un titre de 60 signes en entier`, async (t) => {
      for (const [titre, lignes, entier] of [[LONG.titre, 2, true], [LARGE, 2, true], [TEXTE.titre, 1, true], [TROP, 2, false]] as const) {
        // Le pire de la liste : 1.12, « Tu as rejoint Famille. », « Revoir » et un défi.
        const o = await ouvrirAu(f, 'clair', aRepondre({ rienADeviner: 'pour_l_instant_moins_de_trois', texte: { ...LONG, titre } },
          { repere: rien, bandeau: 'cercle_incomplet', arrivee: { cercle: FAMILLE }, revoirRevelation: 'revoir' }), true);
        try {
          await attendreEcran(o.page, 'repondre');
          await o.page.getByRole('button', { name: 'Donner mon avis' }).click();
          await attendreEcran(o.page, 'avis');
          await o.page.evaluate('document.fonts.ready.then(() => undefined)');
          await o.page.waitForTimeout(100);
          const m = await titreRappel(o.page);
          t.diagnostic(`${titre.length} signes : ${m.lignes} ligne(s), ${m.entier ? 'en entier' : 'coupé'}, ${m.libre} px libres`);
          assert.ok(m.lignes <= lignes, `${titre} : ${m.lignes} lignes`);
          assert.equal(m.entier, entier, titre);
          assert.equal(m.texte, titre, 'le texte entier dans la page');
          if (titre.length === 60) assert.ok(m.libre >= libreMin, `${titre} : ${m.libre} px libres (mesuré ${libreMin})`);
          assert.deepEqual(await pli(o.page), { deborde: 0, caches: [] });
          assert.deepEqual(await verifierEcran(o.page), []);
        } finally {
          await o.fermer();
        }
      }
    });
  }

  for (const f of [SE, I15, A360]) {
    for (const theme of ['clair', 'sombre'] as Theme[]) {
      test(`${f.nom}, ${theme} : ${ETATS.length} états, le texte, l’avis, la raison, rien sous le pli`, async () => {
        for (const x of ETATS) {
          const o = await ouvrirAu(f, theme, x.a, x.defi ?? false);
          try {
            await attendreEcran(o.page, 'repondre');
            for (const [nom, geste] of [
              ['repondre', null],
              ['avis', async () => { await o.page.getByRole('button', { name: 'Donner mon avis' }).click(); }],
              ['raison', async () => { await o.page.getByRole('button', { name: 'Favorable', exact: true }).click(); await o.page.getByRole('button', { name: 'Suivant' }).click(); }],
            ] as const) {
              if (geste) await geste();
              await attendreEcran(o.page, nom);
              await o.page.evaluate('document.fonts.ready.then(() => undefined)');
              await o.page.waitForTimeout(100);
              assert.deepEqual(await pli(o.page), { deborde: 0, caches: [] }, `${x.cas}, ${nom}`);
              assert.deepEqual(await boutonEnBas(o.page), { dernier: true, ecart: 8 }, `${x.cas}, ${nom}`);
              if (nom === 'repondre') {
                // Une carte, sauf sous 700 px de haut (le repli) ; au milieu de la place libre. Le texte le plus long n'y
                // prend pas une ligne de plus en 360 × 780 (la vérification demandée). Ailleurs, la carte en ajoute une, et
                // l'écran tient quand même (plus de 90 px de reste) : en 360 × 780, le titre ordinaire de 36 signes ; en
                // 393 × 852, la mention de l'IA (rapport du lot A).
                const c = await carteDuTexte(o.page);
                assert.equal(c.cadre, f.ecran.height > 700, `${x.cas} : le cadre`);
                assert.ok(c.centre, `${x.cas} : au milieu`);
                if (f !== I15 && x.cas.startsWith('le texte le plus long')) assert.deepEqual(c.lignesAjoutees, [], `${x.cas} : aucune ligne ajoutée`);
              }
              assert.deepEqual(await verifierEcran(o.page), [], `${x.cas}, ${nom}`);
            }
            assert.deepEqual(o.erreurs, [], x.cas);
          } finally {
            await o.fermer();
          }
        }
      });
    }
  }
});
